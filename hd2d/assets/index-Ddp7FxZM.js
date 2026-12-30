var vp=Object.defineProperty;var yp=(i,t,e)=>t in i?vp(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Jt=(i,t,e)=>yp(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const od="175",bp=0,$d=1,Sp=2,Vh=1,Gh=2,Ei=3,es=0,wn=1,An=2,ji=0,or=1,ic=2,Kd=3,jd=4,Mp=5,xs=100,wp=101,Ep=102,Tp=103,Ap=104,Rp=200,Cp=201,Pp=202,Lp=203,sc=204,rc=205,kp=206,Dp=207,Ip=208,zp=209,Up=210,Fp=211,Np=212,Bp=213,Op=214,oc=0,ac=1,lc=2,fr=3,cc=4,dc=5,uc=6,hc=7,Wh=0,Xp=1,Hp=2,Ji=0,Vp=1,Gp=2,Wp=3,Zh=4,Zp=5,Yp=6,qp=7,Yh=300,pr=301,mr=302,fc=303,pc=304,ka=306,$r=1e3,zn=1001,Kr=1002,ai=1003,$p=1004,yo=1005,fn=1006,Ya=1007,Ss=1008,Ii=1009,qh=1010,$h=1011,jr=1012,ad=1013,Ds=1014,Ri=1015,fo=1016,ld=1017,cd=1018,Jr=1020,Kh=35902,jh=1021,Jh=1022,si=1023,Qh=1024,tf=1025,Qr=1026,to=1027,ef=1028,dd=1029,nf=1030,ud=1031,hd=1033,ca=33776,da=33777,ua=33778,ha=33779,mc=35840,gc=35841,xc=35842,_c=35843,vc=36196,yc=37492,bc=37496,Sc=37808,Mc=37809,wc=37810,Ec=37811,Tc=37812,Ac=37813,Rc=37814,Cc=37815,Pc=37816,Lc=37817,kc=37818,Dc=37819,Ic=37820,zc=37821,fa=36492,Uc=36494,Fc=36495,sf=36283,Nc=36284,Bc=36285,Oc=36286,Kp=3200,jp=3201,rf=0,Jp=1,Yi="",$e="srgb",gr="srgb-linear",ba="linear",He="srgb",Ns=7680,Jd=519,Qp=512,t0=513,e0=514,of=515,n0=516,i0=517,s0=518,r0=519,Xc=35044,Qd="300 es",Ci=2e3,Sa=2001;class yr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tu=1234567;const ar=Math.PI/180,eo=180/Math.PI;function pi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function fd(i,t){return(i%t+t)%t}function o0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function a0(i,t,e){return i!==t?(e-i)/(t-i):0}function Vr(i,t,e){return(1-e)*i+e*t}function l0(i,t,e,n){return Vr(i,t,1-Math.exp(-e*n))}function c0(i,t=1){return t-Math.abs(fd(i,t*2)-t)}function d0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function u0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function h0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function f0(i,t){return i+Math.random()*(t-i)}function p0(i){return i*(.5-Math.random())}function m0(i){i!==void 0&&(tu=i);let t=tu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function g0(i){return i*ar}function x0(i){return i*eo}function _0(i){return(i&i-1)===0&&i!==0}function v0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function y0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function b0(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),d=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),m=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*d);break;case"YZY":i.set(c*f,a*u,c*h,a*d);break;case"ZXZ":i.set(c*h,c*f,a*u,a*d);break;case"XZX":i.set(a*u,c*g,c*m,a*d);break;case"YXY":i.set(c*m,a*u,c*g,a*d);break;case"ZYZ":i.set(c*g,c*m,a*u,a*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ni(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Zi={DEG2RAD:ar,RAD2DEG:eo,generateUUID:pi,clamp:Ae,euclideanModulo:fd,mapLinear:o0,inverseLerp:a0,lerp:Vr,damp:l0,pingpong:c0,smoothstep:d0,smootherstep:u0,randInt:h0,randFloat:f0,randFloatSpread:p0,seededRandom:m0,degToRad:g0,radToDeg:x0,isPowerOfTwo:_0,ceilPowerOfTwo:v0,floorPowerOfTwo:y0,setQuaternionFromProperEuler:b0,normalize:Xe,denormalize:ni};class Ft{constructor(t=0,e=0){Ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Se{constructor(t,e,n,s,r,o,a,c,d){Se.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,d)}set(t,e,n,s,r,o,a,c,d){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],d=n[1],u=n[4],h=n[7],f=n[2],m=n[5],g=n[8],_=s[0],x=s[3],p=s[6],w=s[1],A=s[4],b=s[7],U=s[2],D=s[5],k=s[8];return r[0]=o*_+a*w+c*U,r[3]=o*x+a*A+c*D,r[6]=o*p+a*b+c*k,r[1]=d*_+u*w+h*U,r[4]=d*x+u*A+h*D,r[7]=d*p+u*b+h*k,r[2]=f*_+m*w+g*U,r[5]=f*x+m*A+g*D,r[8]=f*p+m*b+g*k,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],d=t[7],u=t[8];return e*o*u-e*a*d-n*r*u+n*a*c+s*r*d-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],d=t[7],u=t[8],h=u*o-a*d,f=a*c-u*r,m=d*r-o*c,g=e*h+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*d-u*n)*_,t[2]=(a*n-s*o)*_,t[3]=f*_,t[4]=(u*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=m*_,t[7]=(n*c-d*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),d=Math.sin(r);return this.set(n*c,n*d,-n*(c*o+d*a)+o+t,-s*d,s*c,-s*(-d*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(qa.makeScale(t,e)),this}rotate(t){return this.premultiply(qa.makeRotation(-t)),this}translate(t,e){return this.premultiply(qa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const qa=new Se;function af(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function no(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function S0(){const i=no("canvas");return i.style.display="block",i}const eu={};function pa(i){i in eu||(eu[i]=!0,console.warn(i))}function M0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function w0(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function E0(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const nu=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T0(){const i={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===He&&(s.r=Li(s.r),s.g=Li(s.g),s.b=Li(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===He&&(s.r=lr(s.r),s.g=lr(s.g),s.b=lr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?ba:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gr]:{primaries:t,whitePoint:n,transfer:ba,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:n,transfer:He,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),i}const ze=T0();function Li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Bs;class A0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bs===void 0&&(Bs=no("canvas")),Bs.width=t.width,Bs.height=t.height;const s=Bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=no("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Li(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Li(e[n]/255)*255):e[n]=Li(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let R0=0;class pd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($a(s[o].image)):r.push($a(s[o]))}else r=$a(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function $a(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?A0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let C0=0;class yn extends yr{constructor(t=yn.DEFAULT_IMAGE,e=yn.DEFAULT_MAPPING,n=zn,s=zn,r=fn,o=Ss,a=si,c=Ii,d=yn.DEFAULT_ANISOTROPY,u=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=pi(),this.name="",this.source=new pd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=d,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $r:t.x=t.x-Math.floor(t.x);break;case zn:t.x=t.x<0?0:1;break;case Kr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $r:t.y=t.y-Math.floor(t.y);break;case zn:t.y=t.y<0?0:1;break;case Kr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Yh;yn.DEFAULT_ANISOTROPY=1;class Ve{constructor(t=0,e=0,n=0,s=1){Ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,d=c[0],u=c[4],h=c[8],f=c[1],m=c[5],g=c[9],_=c[2],x=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(g-x)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(g+x)<.1&&Math.abs(d+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const A=(d+1)/2,b=(m+1)/2,U=(p+1)/2,D=(u+f)/4,k=(h+_)/4,T=(g+x)/4;return A>b&&A>U?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=D/n,r=k/n):b>U?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=D/s,r=T/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=k/r,s=T/r),this.set(n,s,r,e),this}let w=Math.sqrt((x-g)*(x-g)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(x-g)/w,this.y=(h-_)/w,this.z=(f-u)/w,this.w=Math.acos((d+m+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class P0 extends yr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ve(0,0,t,e),this.scissorTest=!1,this.viewport=new Ve(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new yn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new pd(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Is extends P0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class lf extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class L0 extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ai,this.minFilter=ai,this.wrapR=zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class po{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],d=n[s+1],u=n[s+2],h=n[s+3];const f=r[o+0],m=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=d,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=g,t[e+3]=_;return}if(h!==_||c!==f||d!==m||u!==g){let x=1-a;const p=c*f+d*m+u*g+h*_,w=p>=0?1:-1,A=1-p*p;if(A>Number.EPSILON){const U=Math.sqrt(A),D=Math.atan2(U,p*w);x=Math.sin(x*D)/U,a=Math.sin(a*D)/U}const b=a*w;if(c=c*x+f*b,d=d*x+m*b,u=u*x+g*b,h=h*x+_*b,x===1-a){const U=1/Math.sqrt(c*c+d*d+u*u+h*h);c*=U,d*=U,u*=U,h*=U}}t[e]=c,t[e+1]=d,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],d=n[s+2],u=n[s+3],h=r[o],f=r[o+1],m=r[o+2],g=r[o+3];return t[e]=a*g+u*h+c*m-d*f,t[e+1]=c*g+u*f+d*h-a*m,t[e+2]=d*g+u*m+a*f-c*h,t[e+3]=u*g-a*h-c*f-d*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,d=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),m=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+d*m*g,this._y=d*m*h-f*u*g,this._z=d*u*g+f*m*h,this._w=d*u*h-f*m*g;break;case"YXZ":this._x=f*u*h+d*m*g,this._y=d*m*h-f*u*g,this._z=d*u*g-f*m*h,this._w=d*u*h+f*m*g;break;case"ZXY":this._x=f*u*h-d*m*g,this._y=d*m*h+f*u*g,this._z=d*u*g+f*m*h,this._w=d*u*h-f*m*g;break;case"ZYX":this._x=f*u*h-d*m*g,this._y=d*m*h+f*u*g,this._z=d*u*g-f*m*h,this._w=d*u*h+f*m*g;break;case"YZX":this._x=f*u*h+d*m*g,this._y=d*m*h+f*u*g,this._z=d*u*g-f*m*h,this._w=d*u*h-f*m*g;break;case"XZY":this._x=f*u*h-d*m*g,this._y=d*m*h-f*u*g,this._z=d*u*g+f*m*h,this._w=d*u*h+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],d=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-d)*m,this._z=(o-s)*m}else if(n>a&&n>h){const m=2*Math.sqrt(1+n-a-h);this._w=(u-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+d)/m}else if(a>h){const m=2*Math.sqrt(1+a-n-h);this._w=(r-d)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+h-n-a);this._w=(o-s)/m,this._x=(r+d)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,d=e._z,u=e._w;return this._x=n*u+o*a+s*d-r*c,this._y=s*u+o*c+r*a-n*d,this._z=r*u+o*d+n*c-s*a,this._w=o*u-n*a-s*c-r*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const d=Math.sqrt(c),u=Math.atan2(d,a),h=Math.sin((1-e)*u)/d,f=Math.sin(e*u)/d;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,n=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(su.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,d=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+c*d+o*h-a*u,this.y=n+c*u+a*d-r*h,this.z=s+c*h+r*u-o*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ka.copy(this).projectOnVector(t),this.sub(Ka)}reflect(t){return this.sub(Ka.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ka=new F,su=new po;class br{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(t.matrixWorld),this.union(bo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Tr),So.subVectors(this.max,Tr),Os.subVectors(t.a,Tr),Xs.subVectors(t.b,Tr),Hs.subVectors(t.c,Tr),Fi.subVectors(Xs,Os),Ni.subVectors(Hs,Xs),ls.subVectors(Os,Hs);let e=[0,-Fi.z,Fi.y,0,-Ni.z,Ni.y,0,-ls.z,ls.y,Fi.z,0,-Fi.x,Ni.z,0,-Ni.x,ls.z,0,-ls.x,-Fi.y,Fi.x,0,-Ni.y,Ni.x,0,-ls.y,ls.x,0];return!ja(e,Os,Xs,Hs,So)||(e=[1,0,0,0,1,0,0,0,1],!ja(e,Os,Xs,Hs,So))?!1:(Mo.crossVectors(Fi,Ni),e=[Mo.x,Mo.y,Mo.z],ja(e,Os,Xs,Hs,So))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const yi=[new F,new F,new F,new F,new F,new F,new F,new F],$n=new F,bo=new br,Os=new F,Xs=new F,Hs=new F,Fi=new F,Ni=new F,ls=new F,Tr=new F,So=new F,Mo=new F,cs=new F;function ja(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){cs.fromArray(i,r);const a=s.x*Math.abs(cs.x)+s.y*Math.abs(cs.y)+s.z*Math.abs(cs.z),c=t.dot(cs),d=e.dot(cs),u=n.dot(cs);if(Math.max(-Math.max(c,d,u),Math.min(c,d,u))>a)return!1}return!0}const k0=new br,Ar=new F,Ja=new F;class mo{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):k0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);const e=Ar.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ar,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ja.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(Ja)),this.expandByPoint(Ar.copy(t.center).sub(Ja))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bi=new F,Qa=new F,wo=new F,Bi=new F,tl=new F,Eo=new F,el=new F;class Da{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Qa.copy(t).add(e).multiplyScalar(.5),wo.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub(Qa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(wo),a=Bi.dot(this.direction),c=-Bi.dot(wo),d=Bi.lengthSq(),u=Math.abs(1-o*o);let h,f,m,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){const _=1/u;h*=_,f*=_,m=h*(h+o*f+2*a)+f*(o*h+f+2*c)+d}else f=r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+d;else f=-r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+d;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),m=-h*h+f*(f+2*c)+d):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+d):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),m=-h*h+f*(f+2*c)+d);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*c)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Qa).addScaledVector(wo,f),m}intersectSphere(t,e){bi.subVectors(t.center,this.origin);const n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const d=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return d>=0?(n=(t.min.x-f.x)*d,s=(t.max.x-f.x)*d):(n=(t.max.x-f.x)*d,s=(t.min.x-f.x)*d),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){tl.subVectors(e,t),Eo.subVectors(n,t),el.crossVectors(tl,Eo);let o=this.direction.dot(el),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,t);const c=a*this.direction.dot(Eo.crossVectors(Bi,Eo));if(c<0)return null;const d=a*this.direction.dot(tl.cross(Bi));if(d<0||c+d>o)return null;const u=-a*Bi.dot(el);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ge{constructor(t,e,n,s,r,o,a,c,d,u,h,f,m,g,_,x){Ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,d,u,h,f,m,g,_,x)}set(t,e,n,s,r,o,a,c,d,u,h,f,m,g,_,x){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=d,p[6]=u,p[10]=h,p[14]=f,p[3]=m,p[7]=g,p[11]=_,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),o=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),d=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,m=o*h,g=a*u,_=a*h;e[0]=c*u,e[4]=-c*h,e[8]=d,e[1]=m+g*d,e[5]=f-_*d,e[9]=-a*c,e[2]=_-f*d,e[6]=g+m*d,e[10]=o*c}else if(t.order==="YXZ"){const f=c*u,m=c*h,g=d*u,_=d*h;e[0]=f+_*a,e[4]=g*a-m,e[8]=o*d,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=m*a-g,e[6]=_+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*u,m=c*h,g=d*u,_=d*h;e[0]=f-_*a,e[4]=-o*h,e[8]=g+m*a,e[1]=m+g*a,e[5]=o*u,e[9]=_-f*a,e[2]=-o*d,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*u,m=o*h,g=a*u,_=a*h;e[0]=c*u,e[4]=g*d-m,e[8]=f*d+_,e[1]=c*h,e[5]=_*d+f,e[9]=m*d-g,e[2]=-d,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,m=o*d,g=a*c,_=a*d;e[0]=c*u,e[4]=_-f*h,e[8]=g*h+m,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-d*u,e[6]=m*h+g,e[10]=f-_*h}else if(t.order==="XZY"){const f=o*c,m=o*d,g=a*c,_=a*d;e[0]=c*u,e[4]=-h,e[8]=d*u,e[1]=f*h+_,e[5]=o*u,e[9]=m*h-g,e[2]=g*h-m,e[6]=a*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(D0,t,I0)}lookAt(t,e,n){const s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),Oi.crossVectors(n,Cn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),Oi.crossVectors(n,Cn)),Oi.normalize(),To.crossVectors(Cn,Oi),s[0]=Oi.x,s[4]=To.x,s[8]=Cn.x,s[1]=Oi.y,s[5]=To.y,s[9]=Cn.y,s[2]=Oi.z,s[6]=To.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],d=n[12],u=n[1],h=n[5],f=n[9],m=n[13],g=n[2],_=n[6],x=n[10],p=n[14],w=n[3],A=n[7],b=n[11],U=n[15],D=s[0],k=s[4],T=s[8],v=s[12],y=s[1],I=s[5],W=s[9],N=s[13],q=s[2],Z=s[6],J=s[10],it=s[14],st=s[3],bt=s[7],Bt=s[11],yt=s[15];return r[0]=o*D+a*y+c*q+d*st,r[4]=o*k+a*I+c*Z+d*bt,r[8]=o*T+a*W+c*J+d*Bt,r[12]=o*v+a*N+c*it+d*yt,r[1]=u*D+h*y+f*q+m*st,r[5]=u*k+h*I+f*Z+m*bt,r[9]=u*T+h*W+f*J+m*Bt,r[13]=u*v+h*N+f*it+m*yt,r[2]=g*D+_*y+x*q+p*st,r[6]=g*k+_*I+x*Z+p*bt,r[10]=g*T+_*W+x*J+p*Bt,r[14]=g*v+_*N+x*it+p*yt,r[3]=w*D+A*y+b*q+U*st,r[7]=w*k+A*I+b*Z+U*bt,r[11]=w*T+A*W+b*J+U*Bt,r[15]=w*v+A*N+b*it+U*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],d=t[13],u=t[2],h=t[6],f=t[10],m=t[14],g=t[3],_=t[7],x=t[11],p=t[15];return g*(+r*c*h-s*d*h-r*a*f+n*d*f+s*a*m-n*c*m)+_*(+e*c*m-e*d*f+r*o*f-s*o*m+s*d*u-r*c*u)+x*(+e*d*h-e*a*m-r*o*h+n*o*m+r*a*u-n*d*u)+p*(-s*a*u-e*c*h+e*a*f+s*o*h-n*o*f+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],d=t[7],u=t[8],h=t[9],f=t[10],m=t[11],g=t[12],_=t[13],x=t[14],p=t[15],w=h*x*d-_*f*d+_*c*m-a*x*m-h*c*p+a*f*p,A=g*f*d-u*x*d-g*c*m+o*x*m+u*c*p-o*f*p,b=u*_*d-g*h*d+g*a*m-o*_*m-u*a*p+o*h*p,U=g*h*c-u*_*c-g*a*f+o*_*f+u*a*x-o*h*x,D=e*w+n*A+s*b+r*U;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/D;return t[0]=w*k,t[1]=(_*f*r-h*x*r-_*s*m+n*x*m+h*s*p-n*f*p)*k,t[2]=(a*x*r-_*c*r+_*s*d-n*x*d-a*s*p+n*c*p)*k,t[3]=(h*c*r-a*f*r-h*s*d+n*f*d+a*s*m-n*c*m)*k,t[4]=A*k,t[5]=(u*x*r-g*f*r+g*s*m-e*x*m-u*s*p+e*f*p)*k,t[6]=(g*c*r-o*x*r-g*s*d+e*x*d+o*s*p-e*c*p)*k,t[7]=(o*f*r-u*c*r+u*s*d-e*f*d-o*s*m+e*c*m)*k,t[8]=b*k,t[9]=(g*h*r-u*_*r-g*n*m+e*_*m+u*n*p-e*h*p)*k,t[10]=(o*_*r-g*a*r+g*n*d-e*_*d-o*n*p+e*a*p)*k,t[11]=(u*a*r-o*h*r-u*n*d+e*h*d+o*n*m-e*a*m)*k,t[12]=U*k,t[13]=(u*_*s-g*h*s+g*n*f-e*_*f-u*n*x+e*h*x)*k,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*x-e*a*x)*k,t[15]=(o*h*s-u*a*s+u*n*c-e*h*c-o*n*f+e*a*f)*k,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,d=r*o,u=r*a;return this.set(d*o+n,d*a-s*c,d*c+s*a,0,d*a+s*c,u*a+n,u*c-s*o,0,d*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,d=r+r,u=o+o,h=a+a,f=r*d,m=r*u,g=r*h,_=o*u,x=o*h,p=a*h,w=c*d,A=c*u,b=c*h,U=n.x,D=n.y,k=n.z;return s[0]=(1-(_+p))*U,s[1]=(m+b)*U,s[2]=(g-A)*U,s[3]=0,s[4]=(m-b)*D,s[5]=(1-(f+p))*D,s[6]=(x+w)*D,s[7]=0,s[8]=(g+A)*k,s[9]=(x-w)*k,s[10]=(1-(f+_))*k,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Vs.set(s[0],s[1],s[2]).length();const o=Vs.set(s[4],s[5],s[6]).length(),a=Vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Kn.copy(this);const d=1/r,u=1/o,h=1/a;return Kn.elements[0]*=d,Kn.elements[1]*=d,Kn.elements[2]*=d,Kn.elements[4]*=u,Kn.elements[5]*=u,Kn.elements[6]*=u,Kn.elements[8]*=h,Kn.elements[9]*=h,Kn.elements[10]*=h,e.setFromRotationMatrix(Kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ci){const c=this.elements,d=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s);let m,g;if(a===Ci)m=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Sa)m=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ci){const c=this.elements,d=1/(e-t),u=1/(n-s),h=1/(o-r),f=(e+t)*d,m=(n+s)*u;let g,_;if(a===Ci)g=(o+r)*h,_=-2*h;else if(a===Sa)g=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Vs=new F,Kn=new Ge,D0=new F(0,0,0),I0=new F(1,1,1),Oi=new F,To=new F,Cn=new F,ru=new Ge,ou=new po;class gi{constructor(t=0,e=0,n=0,s=gi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],d=s[5],u=s[9],h=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(Ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,d),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ru,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gi.DEFAULT_ORDER="XYZ";class md{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let z0=0;const au=new F,Gs=new po,Si=new Ge,Ao=new F,Rr=new F,U0=new F,F0=new po,lu=new F(1,0,0),cu=new F(0,1,0),du=new F(0,0,1),uu={type:"added"},N0={type:"removed"},Ws={type:"childadded",child:null},nl={type:"childremoved",child:null};class sn extends yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=sn.DEFAULT_UP.clone();const t=new F,e=new gi,n=new po,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new Se}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new md,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(t,e){return Gs.setFromAxisAngle(t,e),this.quaternion.premultiply(Gs),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(cu,t)}rotateZ(t){return this.rotateOnAxis(du,t)}translateOnAxis(t,e){return au.copy(t).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(cu,t)}translateZ(t){return this.translateOnAxis(du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ao.copy(t):Ao.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Rr,Ao,this.up):Si.lookAt(Ao,Rr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Si),this.quaternion.premultiply(Gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(N0),nl.child=t,this.dispatchEvent(nl),nl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uu),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,t,U0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,F0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let d=0,u=c.length;d<u;d++){const h=c[d];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,d=this.material.length;c<d;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),d=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),m=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),d.length>0&&(n.textures=d),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const d in a){const u=a[d];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}sn.DEFAULT_UP=new F(0,1,0);sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const jn=new F,Mi=new F,il=new F,wi=new F,Zs=new F,Ys=new F,hu=new F,sl=new F,rl=new F,ol=new F,al=new Ve,ll=new Ve,cl=new Ve;class In{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Mi.subVectors(n,e),il.subVectors(t,e);const o=jn.dot(jn),a=jn.dot(Mi),c=jn.dot(il),d=Mi.dot(Mi),u=Mi.dot(il),h=o*d-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,m=(d*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,wi.x),c.addScaledVector(o,wi.y),c.addScaledVector(a,wi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return al.setScalar(0),ll.setScalar(0),cl.setScalar(0),al.fromBufferAttribute(t,e),ll.fromBufferAttribute(t,n),cl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(al,r.x),o.addScaledVector(ll,r.y),o.addScaledVector(cl,r.z),o}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Mi.subVectors(t,e),jn.cross(Mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),jn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return In.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return In.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return In.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return In.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return In.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Zs.subVectors(s,n),Ys.subVectors(r,n),sl.subVectors(t,n);const c=Zs.dot(sl),d=Ys.dot(sl);if(c<=0&&d<=0)return e.copy(n);rl.subVectors(t,s);const u=Zs.dot(rl),h=Ys.dot(rl);if(u>=0&&h<=u)return e.copy(s);const f=c*h-u*d;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(n).addScaledVector(Zs,o);ol.subVectors(t,r);const m=Zs.dot(ol),g=Ys.dot(ol);if(g>=0&&m<=g)return e.copy(r);const _=m*d-c*g;if(_<=0&&d>=0&&g<=0)return a=d/(d-g),e.copy(n).addScaledVector(Ys,a);const x=u*g-m*h;if(x<=0&&h-u>=0&&m-g>=0)return hu.subVectors(r,s),a=(h-u)/(h-u+(m-g)),e.copy(s).addScaledVector(hu,a);const p=1/(x+_+f);return o=_*p,a=f*p,e.copy(n).addScaledVector(Zs,o).addScaledVector(Ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const cf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xi={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function dl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ae{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ze.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ze.workingColorSpace){return this.r=t,this.g=e,this.b=n,ze.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ze.workingColorSpace){if(t=fd(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=dl(o,r,t+1/3),this.g=dl(o,r,t),this.b=dl(o,r,t-1/3)}return ze.toWorkingColorSpace(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const n=cf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Li(t.r),this.g=Li(t.g),this.b=Li(t.b),this}copyLinearToSRGB(t){return this.r=lr(t.r),this.g=lr(t.g),this.b=lr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return ze.fromWorkingColorSpace(xn.copy(this),t),Math.round(Ae(xn.r*255,0,255))*65536+Math.round(Ae(xn.g*255,0,255))*256+Math.round(Ae(xn.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ze.workingColorSpace){ze.fromWorkingColorSpace(xn.copy(this),e);const n=xn.r,s=xn.g,r=xn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,d;const u=(a+o)/2;if(a===o)c=0,d=0;else{const h=o-a;switch(d=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=d,t.l=u,t}getRGB(t,e=ze.workingColorSpace){return ze.fromWorkingColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=$e){ze.fromWorkingColorSpace(xn.copy(this),t);const e=xn.r,n=xn.g,s=xn.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xi),this.setHSL(Xi.h+t,Xi.s+e,Xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xi),t.getHSL(Ro);const n=Vr(Xi.h,Ro.h,e),s=Vr(Xi.s,Ro.s,e),r=Vr(Xi.l,Ro.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const xn=new ae;ae.NAMES=cf;let B0=0;class rs extends yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=or,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sc,this.blendDst=rc,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(n.blending=this.blending),this.side!==es&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sc&&(n.blendSrc=this.blendSrc),this.blendDst!==rc&&(n.blendDst=this.blendDst),this.blendEquation!==xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class qe extends rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Wh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const nn=new F,Co=new Ft;let O0=0;class Yn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xc,this.updateRanges=[],this.gpuType=Ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Co.fromBufferAttribute(this,e),Co.applyMatrix3(t),this.setXY(e,Co.x,Co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix3(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyMatrix4(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.applyNormalMatrix(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)nn.fromBufferAttribute(this,e),nn.transformDirection(t),this.setXYZ(e,nn.x,nn.y,nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ni(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ni(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ni(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ni(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ni(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),s=Xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),s=Xe(s,this.array),r=Xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xc&&(t.usage=this.usage),t}}class df extends Yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class uf extends Yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Be extends Yn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let X0=0;const Xn=new Ge,ul=new sn,qs=new F,Pn=new br,Cr=new br,dn=new F;class cn extends yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(af(t)?uf:df)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return ul.lookAt(t),ul.updateMatrix(),this.applyMatrix4(ul.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Be(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new br);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Cr.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(Pn.min,Cr.min),Pn.expandByPoint(dn),dn.addVectors(Pn.max,Cr.max),Pn.expandByPoint(dn)):(Pn.expandByPoint(Cr.min),Pn.expandByPoint(Cr.max))}Pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)dn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(dn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let d=0,u=a.count;d<u;d++)dn.fromBufferAttribute(a,d),c&&(qs.fromBufferAttribute(t,d),dn.add(qs)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new F,c[T]=new F;const d=new F,u=new F,h=new F,f=new Ft,m=new Ft,g=new Ft,_=new F,x=new F;function p(T,v,y){d.fromBufferAttribute(n,T),u.fromBufferAttribute(n,v),h.fromBufferAttribute(n,y),f.fromBufferAttribute(r,T),m.fromBufferAttribute(r,v),g.fromBufferAttribute(r,y),u.sub(d),h.sub(d),m.sub(f),g.sub(f);const I=1/(m.x*g.y-g.x*m.y);isFinite(I)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(I),x.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(I),a[T].add(_),a[v].add(_),a[y].add(_),c[T].add(x),c[v].add(x),c[y].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let T=0,v=w.length;T<v;++T){const y=w[T],I=y.start,W=y.count;for(let N=I,q=I+W;N<q;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const A=new F,b=new F,U=new F,D=new F;function k(T){U.fromBufferAttribute(s,T),D.copy(U);const v=a[T];A.copy(v),A.sub(U.multiplyScalar(U.dot(v))).normalize(),b.crossVectors(D,v);const I=b.dot(c[T])<0?-1:1;o.setXYZW(T,A.x,A.y,A.z,I)}for(let T=0,v=w.length;T<v;++T){const y=w[T],I=y.start,W=y.count;for(let N=I,q=I+W;N<q;N+=3)k(t.getX(N+0)),k(t.getX(N+1)),k(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new F,r=new F,o=new F,a=new F,c=new F,d=new F,u=new F,h=new F;if(t)for(let f=0,m=t.count;f<m;f+=3){const g=t.getX(f+0),_=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,x),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),d.fromBufferAttribute(n,x),a.add(u),c.add(u),d.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(x,d.x,d.y,d.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)dn.fromBufferAttribute(t,e),dn.normalize(),t.setXYZ(e,dn.x,dn.y,dn.z)}toNonIndexed(){function t(a,c){const d=a.array,u=a.itemSize,h=a.normalized,f=new d.constructor(c.length*u);let m=0,g=0;for(let _=0,x=c.length;_<x;_++){a.isInterleavedBufferAttribute?m=c[_]*a.data.stride+a.offset:m=c[_]*u;for(let p=0;p<u;p++)f[g++]=d[m++]}return new Yn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new cn,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],d=t(c,n);e.setAttribute(a,d)}const r=this.morphAttributes;for(const a in r){const c=[],d=r[a];for(let u=0,h=d.length;u<h;u++){const f=d[u],m=t(f,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const d=o[a];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const d in c)c[d]!==void 0&&(t[d]=c[d]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const d=n[c];t.data.attributes[c]=d.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const d=this.morphAttributes[c],u=[];for(let h=0,f=d.length;h<f;h++){const m=d[h];u.push(m.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const d in s){const u=s[d];this.setAttribute(d,u.clone(e))}const r=t.morphAttributes;for(const d in r){const u=[],h=r[d];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(e));this.morphAttributes[d]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let d=0,u=o.length;d<u;d++){const h=o[d];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const fu=new Ge,ds=new Da,Po=new mo,pu=new F,Lo=new F,ko=new F,Do=new F,hl=new F,Io=new F,mu=new F,zo=new F;class _e extends sn{constructor(t=new cn,e=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Io.set(0,0,0);for(let c=0,d=r.length;c<d;c++){const u=a[c],h=r[c];u!==0&&(hl.fromBufferAttribute(h,t),o?Io.addScaledVector(hl,u):Io.addScaledVector(hl.sub(e),u))}e.add(Io)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(r),ds.copy(t.ray).recast(t.near),!(Po.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Po,pu)===null||ds.origin.distanceToSquared(pu)>(t.far-t.near)**2))&&(fu.copy(r).invert(),ds.copy(t.ray).applyMatrix4(fu),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,d=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const x=f[g],p=o[x.materialIndex],w=Math.max(x.start,m.start),A=Math.min(a.count,Math.min(x.start+x.count,m.start+m.count));for(let b=w,U=A;b<U;b+=3){const D=a.getX(b),k=a.getX(b+1),T=a.getX(b+2);s=Uo(this,p,t,n,d,u,h,D,k,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let x=g,p=_;x<p;x+=3){const w=a.getX(x),A=a.getX(x+1),b=a.getX(x+2);s=Uo(this,o,t,n,d,u,h,w,A,b),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){const x=f[g],p=o[x.materialIndex],w=Math.max(x.start,m.start),A=Math.min(c.count,Math.min(x.start+x.count,m.start+m.count));for(let b=w,U=A;b<U;b+=3){const D=b,k=b+1,T=b+2;s=Uo(this,p,t,n,d,u,h,D,k,T),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let x=g,p=_;x<p;x+=3){const w=x,A=x+1,b=x+2;s=Uo(this,o,t,n,d,u,h,w,A,b),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}}function H0(i,t,e,n,s,r,o,a){let c;if(t.side===wn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===es,a),c===null)return null;zo.copy(a),zo.applyMatrix4(i.matrixWorld);const d=e.ray.origin.distanceTo(zo);return d<e.near||d>e.far?null:{distance:d,point:zo.clone(),object:i}}function Uo(i,t,e,n,s,r,o,a,c,d){i.getVertexPosition(a,Lo),i.getVertexPosition(c,ko),i.getVertexPosition(d,Do);const u=H0(i,t,e,n,Lo,ko,Do,mu);if(u){const h=new F;In.getBarycoord(mu,Lo,ko,Do,h),s&&(u.uv=In.getInterpolatedAttribute(s,a,c,d,h,new Ft)),r&&(u.uv1=In.getInterpolatedAttribute(r,a,c,d,h,new Ft)),o&&(u.normal=In.getInterpolatedAttribute(o,a,c,d,h,new F),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:d,normal:new F,materialIndex:0};In.getNormal(Lo,ko,Do,f.normal),u.face=f,u.barycoord=h}return u}class _i extends cn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],d=[],u=[],h=[];let f=0,m=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Be(d,3)),this.setAttribute("normal",new Be(u,3)),this.setAttribute("uv",new Be(h,2));function g(_,x,p,w,A,b,U,D,k,T,v){const y=b/k,I=U/T,W=b/2,N=U/2,q=D/2,Z=k+1,J=T+1;let it=0,st=0;const bt=new F;for(let Bt=0;Bt<J;Bt++){const yt=Bt*I-N;for(let Nt=0;Nt<Z;Nt++){const he=Nt*y-W;bt[_]=he*w,bt[x]=yt*A,bt[p]=q,d.push(bt.x,bt.y,bt.z),bt[_]=0,bt[x]=0,bt[p]=D>0?1:-1,u.push(bt.x,bt.y,bt.z),h.push(Nt/k),h.push(1-Bt/T),it+=1}}for(let Bt=0;Bt<T;Bt++)for(let yt=0;yt<k;yt++){const Nt=f+yt+Z*Bt,he=f+yt+Z*(Bt+1),gt=f+(yt+1)+Z*(Bt+1),Et=f+(yt+1)+Z*Bt;c.push(Nt,he,Et),c.push(he,gt,Et),st+=6}a.addGroup(m,st,v),m+=st,f+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function xr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Mn(i){const t={};for(let e=0;e<i.length;e++){const n=xr(i[e]);for(const s in n)t[s]=n[s]}return t}function V0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function hf(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ze.workingColorSpace}const G0={clone:xr,merge:Mn};var W0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Z0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ns extends rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=W0,this.fragmentShader=Z0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xr(t.uniforms),this.uniformsGroups=V0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ff extends sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Hi=new F,gu=new Ft,xu=new Ft;class Dn extends ff{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=eo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return eo*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-t/Hi.z)}getViewSize(t,e){return this.getViewBounds(t,gu,xu),e.subVectors(xu,gu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ar*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,d=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/d,s*=o.width/c,n*=o.height/d}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const $s=-90,Ks=1;class Y0 extends sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Dn($s,Ks,t,e);s.layers=this.layers,this.add(s);const r=new Dn($s,Ks,t,e);r.layers=this.layers,this.add(r);const o=new Dn($s,Ks,t,e);o.layers=this.layers,this.add(o);const a=new Dn($s,Ks,t,e);a.layers=this.layers,this.add(a);const c=new Dn($s,Ks,t,e);c.layers=this.layers,this.add(c);const d=new Dn($s,Ks,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const d of e)this.remove(d);if(t===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Sa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,d,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,d),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class pf extends yn{constructor(t=[],e=pr,n,s,r,o,a,c,d,u){super(t,e,n,s,r,o,a,c,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class q0 extends Is{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new pf(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _i(5,5,5),r=new ns({name:"CubemapFromEquirect",uniforms:xr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:ji});r.uniforms.tEquirect.value=e;const o=new _e(s,r),a=e.minFilter;return e.minFilter===Ss&&(e.minFilter=fn),new Y0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class oe extends sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $0={type:"move"};class fl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){o=!0;for(const _ of t.hand.values()){const x=e.getJointPose(_,n),p=this._getHandJoint(d,_);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const u=d.joints["index-finger-tip"],h=d.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,g=.005;d.inputState.pinching&&f>m+g?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&f<=m-g&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class gd{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ae(t),this.density=e}clone(){return new gd(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class K0 extends sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class j0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xc,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Sn=new F;class Ma{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ni(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Xe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ni(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ni(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ni(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ni(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),s=Xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),s=Xe(s,this.array),r=Xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Yn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ma(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class wa extends rs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let js;const Pr=new F,Js=new F,Qs=new F,tr=new Ft,Lr=new Ft,mf=new Ge,Fo=new F,kr=new F,No=new F,_u=new Ft,pl=new Ft,vu=new Ft;class io extends sn{constructor(t=new wa){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new cn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new j0(e,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new Ma(n,3,0,!1)),js.setAttribute("uv",new Ma(n,2,3,!1))}this.geometry=js,this.material=t,this.center=new Ft(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),mf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-Qs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Bo(Fo.set(-.5,-.5,0),Qs,o,Js,s,r),Bo(kr.set(.5,-.5,0),Qs,o,Js,s,r),Bo(No.set(.5,.5,0),Qs,o,Js,s,r),_u.set(0,0),pl.set(1,0),vu.set(1,1);let a=t.ray.intersectTriangle(Fo,kr,No,!1,Pr);if(a===null&&(Bo(kr.set(-.5,.5,0),Qs,o,Js,s,r),pl.set(0,1),a=t.ray.intersectTriangle(Fo,No,kr,!1,Pr),a===null))return;const c=t.ray.origin.distanceTo(Pr);c<t.near||c>t.far||e.push({distance:c,point:Pr.clone(),uv:In.getInterpolation(Pr,Fo,kr,No,_u,pl,vu,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Bo(i,t,e,n,s,r){tr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Lr.x=r*tr.x-s*tr.y,Lr.y=s*tr.x+r*tr.y):Lr.copy(tr),i.copy(t),i.x+=Lr.x,i.y+=Lr.y,i.applyMatrix4(mf)}const ml=new F,J0=new F,Q0=new Se;class ms{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ml.subVectors(n,e).cross(J0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ml),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Q0.getNormalMatrix(t),s=this.coplanarPoint(ml).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const us=new mo,Oo=new F;class xd{constructor(t=new ms,e=new ms,n=new ms,s=new ms,r=new ms,o=new ms){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ci){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],d=s[4],u=s[5],h=s[6],f=s[7],m=s[8],g=s[9],_=s[10],x=s[11],p=s[12],w=s[13],A=s[14],b=s[15];if(n[0].setComponents(c-r,f-d,x-m,b-p).normalize(),n[1].setComponents(c+r,f+d,x+m,b+p).normalize(),n[2].setComponents(c+o,f+u,x+g,b+w).normalize(),n[3].setComponents(c-o,f-u,x-g,b-w).normalize(),n[4].setComponents(c-a,f-h,x-_,b-A).normalize(),e===Ci)n[5].setComponents(c+a,f+h,x+_,b+A).normalize();else if(e===Sa)n[5].setComponents(a,h,_,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Oo.x=s.normal.x>0?t.max.x:t.min.x,Oo.y=s.normal.y>0?t.max.y:t.min.y,Oo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class _d extends rs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ea=new F,Ta=new F,yu=new Ge,Dr=new Da,Xo=new mo,gl=new F,bu=new F;class tm extends sn{constructor(t=new cn,e=new _d){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ea.fromBufferAttribute(e,s-1),Ta.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ea.distanceTo(Ta);t.setAttribute("lineDistance",new Be(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=r,t.ray.intersectsSphere(Xo)===!1)return;yu.copy(s).invert(),Dr.copy(t.ray).applyMatrix4(yu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,d=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let _=m,x=g-1;_<x;_+=d){const p=u.getX(_),w=u.getX(_+1),A=Ho(this,t,Dr,c,p,w,_);A&&e.push(A)}if(this.isLineLoop){const _=u.getX(g-1),x=u.getX(m),p=Ho(this,t,Dr,c,_,x,g-1);p&&e.push(p)}}else{const m=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=m,x=g-1;_<x;_+=d){const p=Ho(this,t,Dr,c,_,_+1,_);p&&e.push(p)}if(this.isLineLoop){const _=Ho(this,t,Dr,c,g-1,m,g-1);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ho(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(Ea.fromBufferAttribute(a,s),Ta.fromBufferAttribute(a,r),e.distanceSqToSegment(Ea,Ta,gl,bu)>n)return;gl.applyMatrix4(i.matrixWorld);const d=t.ray.origin.distanceTo(gl);if(!(d<t.near||d>t.far))return{distance:d,point:bu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Su=new F,Mu=new F;class gf extends tm{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Su.fromBufferAttribute(e,s),Mu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Su.distanceTo(Mu);t.setAttribute("lineDistance",new Be(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class xf extends rs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const wu=new Ge,Hc=new Da,Vo=new mo,Go=new F;class em extends sn{constructor(t=new cn,e=new xf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=r,t.ray.intersectsSphere(Vo)===!1)return;wu.copy(s).invert(),Hc.copy(t.ray).applyMatrix4(wu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,d=n.index,h=n.attributes.position;if(d!==null){const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let g=f,_=m;g<_;g++){const x=d.getX(g);Go.fromBufferAttribute(h,x),Eu(Go,x,c,s,t,e,this)}}else{const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=f,_=m;g<_;g++)Go.fromBufferAttribute(h,g),Eu(Go,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Eu(i,t,e,n,s,r,o){const a=Hc.distanceSqToPoint(i);if(a<e){const c=new F;Hc.closestPointToPoint(i,c),c.applyMatrix4(n);const d=s.ray.origin.distanceTo(c);if(d<s.near||d>s.far)return;r.push({distance:d,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Qi extends yn{constructor(t,e,n,s,r,o,a,c,d){super(t,e,n,s,r,o,a,c,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _f extends yn{constructor(t,e,n=Ds,s,r,o,a=ai,c=ai,d,u=Qr){if(u!==Qr&&u!==to)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,o,a,c,u,n,d),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new pd(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class vi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,d;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),d=n[s]-o,d<0)a=s+1;else if(d>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const u=n[s],f=n[s+1]-u,m=(o-u)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ft:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new F,s=[],r=[],o=[],a=new F,c=new Ge;for(let m=0;m<=t;m++){const g=m/t;s[m]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let d=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=d&&(d=u,n.set(1,0,0)),h<=d&&(d=h,n.set(0,1,0)),f<=d&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ae(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(a,g))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ae(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],m*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class vd extends vi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ft){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),d=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,m=d-this.aY;c=f*u-m*h+this.aX,d=f*h+m*u+this.aY}return n.set(c,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class nm extends vd{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function yd(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,d){s(o,a,d*(a-r),d*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,d,u,h){let f=(o-r)/d-(a-r)/(d+u)+(a-o)/u,m=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,m*=u,s(o,a,f,m)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Wo=new F,xl=new yd,_l=new yd,vl=new yd;class im extends vi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let d,u;this.closed||a>0?d=s[(a-1)%r]:(Wo.subVectors(s[0],s[1]).add(s[0]),d=Wo);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Wo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Wo),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(d.distanceToSquared(h),m),_=Math.pow(h.distanceToSquared(f),m),x=Math.pow(f.distanceToSquared(u),m);_<1e-4&&(_=1),g<1e-4&&(g=_),x<1e-4&&(x=_),xl.initNonuniformCatmullRom(d.x,h.x,f.x,u.x,g,_,x),_l.initNonuniformCatmullRom(d.y,h.y,f.y,u.y,g,_,x),vl.initNonuniformCatmullRom(d.z,h.z,f.z,u.z,g,_,x)}else this.curveType==="catmullrom"&&(xl.initCatmullRom(d.x,h.x,f.x,u.x,this.tension),_l.initCatmullRom(d.y,h.y,f.y,u.y,this.tension),vl.initCatmullRom(d.z,h.z,f.z,u.z,this.tension));return n.set(xl.calc(c),_l.calc(c),vl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Tu(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function sm(i,t){const e=1-i;return e*e*t}function rm(i,t){return 2*(1-i)*i*t}function om(i,t){return i*i*t}function Gr(i,t,e,n){return sm(i,t)+rm(i,e)+om(i,n)}function am(i,t){const e=1-i;return e*e*e*t}function lm(i,t){const e=1-i;return 3*e*e*i*t}function cm(i,t){return 3*(1-i)*i*i*t}function dm(i,t){return i*i*i*t}function Wr(i,t,e,n,s){return am(i,t)+lm(i,e)+cm(i,n)+dm(i,s)}class vf extends vi{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(t,s.x,r.x,o.x,a.x),Wr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class um extends vi{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(t,s.x,r.x,o.x,a.x),Wr(t,s.y,r.y,o.y,a.y),Wr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yf extends vi{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hm extends vi{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bf extends vi{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(t,s.x,r.x,o.x),Gr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fm extends vi{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Gr(t,s.x,r.x,o.x),Gr(t,s.y,r.y,o.y),Gr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sf extends vi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],d=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(Tu(a,c.x,d.x,u.x,h.x),Tu(a,c.y,d.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}}var Vc=Object.freeze({__proto__:null,ArcCurve:nm,CatmullRomCurve3:im,CubicBezierCurve:vf,CubicBezierCurve3:um,EllipseCurve:vd,LineCurve:yf,LineCurve3:hm,QuadraticBezierCurve:bf,QuadraticBezierCurve3:fm,SplineCurve:Sf});class pm extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),d=c===0?0:1-o/c;return a.getPointAt(d,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let d=0;d<c.length;d++){const u=c[d];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Vc[s.type]().fromJSON(s))}return this}}class Au extends pm{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new yf(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new bf(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new vf(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Sf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const d=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+d,e+u,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const d=new vd(t,e,n,s,r,o,a,c);if(this.curves.length>0){const h=d.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(d);const u=d.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class bd extends cn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],d=new F,u=new Ft;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const m=n+h/e*s;d.x=t*Math.cos(m),d.y=t*Math.sin(m),o.push(d.x,d.y,d.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,c.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(a,3)),this.setAttribute("uv",new Be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bd(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class is extends cn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const d=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],m=[];let g=0;const _=[],x=n/2;let p=0;w(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(u),this.setAttribute("position",new Be(h,3)),this.setAttribute("normal",new Be(f,3)),this.setAttribute("uv",new Be(m,2));function w(){const b=new F,U=new F;let D=0;const k=(e-t)/n;for(let T=0;T<=r;T++){const v=[],y=T/r,I=y*(e-t)+t;for(let W=0;W<=s;W++){const N=W/s,q=N*c+a,Z=Math.sin(q),J=Math.cos(q);U.x=I*Z,U.y=-y*n+x,U.z=I*J,h.push(U.x,U.y,U.z),b.set(Z,k,J).normalize(),f.push(b.x,b.y,b.z),m.push(N,1-y),v.push(g++)}_.push(v)}for(let T=0;T<s;T++)for(let v=0;v<r;v++){const y=_[v][T],I=_[v+1][T],W=_[v+1][T+1],N=_[v][T+1];(t>0||v!==0)&&(u.push(y,I,N),D+=3),(e>0||v!==r-1)&&(u.push(I,W,N),D+=3)}d.addGroup(p,D,0),p+=D}function A(b){const U=g,D=new Ft,k=new F;let T=0;const v=b===!0?t:e,y=b===!0?1:-1;for(let W=1;W<=s;W++)h.push(0,x*y,0),f.push(0,y,0),m.push(.5,.5),g++;const I=g;for(let W=0;W<=s;W++){const q=W/s*c+a,Z=Math.cos(q),J=Math.sin(q);k.x=v*J,k.y=x*y,k.z=v*Z,h.push(k.x,k.y,k.z),f.push(0,y,0),D.x=Z*.5+.5,D.y=J*.5*y+.5,m.push(D.x,D.y),g++}for(let W=0;W<s;W++){const N=U+W,q=I+W;b===!0?u.push(q,q+1,N):u.push(q+1,q,N),T+=3}d.addGroup(p,T,b===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new is(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ia extends is{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ia(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Sd extends cn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),d(n),u(),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(r.slice(),3)),this.setAttribute("uv",new Be(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(w){const A=new F,b=new F,U=new F;for(let D=0;D<e.length;D+=3)m(e[D+0],A),m(e[D+1],b),m(e[D+2],U),c(A,b,U,w)}function c(w,A,b,U){const D=U+1,k=[];for(let T=0;T<=D;T++){k[T]=[];const v=w.clone().lerp(b,T/D),y=A.clone().lerp(b,T/D),I=D-T;for(let W=0;W<=I;W++)W===0&&T===D?k[T][W]=v:k[T][W]=v.clone().lerp(y,W/I)}for(let T=0;T<D;T++)for(let v=0;v<2*(D-T)-1;v++){const y=Math.floor(v/2);v%2===0?(f(k[T][y+1]),f(k[T+1][y]),f(k[T][y])):(f(k[T][y+1]),f(k[T+1][y+1]),f(k[T+1][y]))}}function d(w){const A=new F;for(let b=0;b<r.length;b+=3)A.x=r[b+0],A.y=r[b+1],A.z=r[b+2],A.normalize().multiplyScalar(w),r[b+0]=A.x,r[b+1]=A.y,r[b+2]=A.z}function u(){const w=new F;for(let A=0;A<r.length;A+=3){w.x=r[A+0],w.y=r[A+1],w.z=r[A+2];const b=x(w)/2/Math.PI+.5,U=p(w)/Math.PI+.5;o.push(b,1-U)}g(),h()}function h(){for(let w=0;w<o.length;w+=6){const A=o[w+0],b=o[w+2],U=o[w+4],D=Math.max(A,b,U),k=Math.min(A,b,U);D>.9&&k<.1&&(A<.2&&(o[w+0]+=1),b<.2&&(o[w+2]+=1),U<.2&&(o[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function m(w,A){const b=w*3;A.x=t[b+0],A.y=t[b+1],A.z=t[b+2]}function g(){const w=new F,A=new F,b=new F,U=new F,D=new Ft,k=new Ft,T=new Ft;for(let v=0,y=0;v<r.length;v+=9,y+=6){w.set(r[v+0],r[v+1],r[v+2]),A.set(r[v+3],r[v+4],r[v+5]),b.set(r[v+6],r[v+7],r[v+8]),D.set(o[y+0],o[y+1]),k.set(o[y+2],o[y+3]),T.set(o[y+4],o[y+5]),U.copy(w).add(A).add(b).divideScalar(3);const I=x(U);_(D,y+0,w,I),_(k,y+2,A,I),_(T,y+4,b,I)}}function _(w,A,b,U){U<0&&w.x===1&&(o[A]=w.x-1),b.x===0&&b.z===0&&(o[A]=U/2/Math.PI+.5)}function x(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sd(t.vertices,t.indices,t.radius,t.details)}}class go extends Sd{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new go(t.radius,t.detail)}}const Zo=new F,Yo=new F,yl=new F,qo=new In;class mm extends cn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(ar*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,d=[0,0,0],u=["a","b","c"],h=new Array(3),f={},m=[];for(let g=0;g<c;g+=3){o?(d[0]=o.getX(g),d[1]=o.getX(g+1),d[2]=o.getX(g+2)):(d[0]=g,d[1]=g+1,d[2]=g+2);const{a:_,b:x,c:p}=qo;if(_.fromBufferAttribute(a,d[0]),x.fromBufferAttribute(a,d[1]),p.fromBufferAttribute(a,d[2]),qo.getNormal(yl),h[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,h[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let w=0;w<3;w++){const A=(w+1)%3,b=h[w],U=h[A],D=qo[u[w]],k=qo[u[A]],T=`${b}_${U}`,v=`${U}_${b}`;v in f&&f[v]?(yl.dot(f[v].normal)<=r&&(m.push(D.x,D.y,D.z),m.push(k.x,k.y,k.z)),f[v]=null):T in f||(f[T]={index0:d[w],index1:d[A],normal:yl.clone()})}}for(const g in f)if(f[g]){const{index0:_,index1:x}=f[g];Zo.fromBufferAttribute(a,_),Yo.fromBufferAttribute(a,x),m.push(Zo.x,Zo.y,Zo.z),m.push(Yo.x,Yo.y,Yo.z)}this.setAttribute("position",new Be(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Mf extends Au{constructor(t){super(t),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Au().fromJSON(s))}return this}}function gm(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=wf(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,d;if(n&&(r=bm(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let u=-1/0,h=-1/0;for(let f=e;f<s;f+=e){const m=i[f],g=i[f+1];m<a&&(a=m),g<c&&(c=g),m>u&&(u=m),g>h&&(h=g)}d=Math.max(u-a,h-c),d=d!==0?32767/d:0}return so(r,o,e,a,c,d,0),o}function wf(i,t,e,n,s){let r;if(s===km(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Ru(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Ru(o/n|0,i[o],i[o+1],r);return r&&_r(r,r.next)&&(oo(r),r=r.next),r}function zs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(_r(e,e.next)||Ke(e.prev,e,e.next)===0)){if(oo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function so(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Tm(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,d=i.next;if(r?_m(i,n,s,r):xm(i)){t.push(c.i,i.i,d.i),oo(i),i=d.next,a=d.next;continue}if(i=d,i===a){o?o===1?(i=vm(zs(i),t),so(i,t,e,n,s,r,2)):o===2&&ym(i,t,e,n,s,r):so(zs(i),t,e,n,s,r,1);break}}}function xm(i){const t=i.prev,e=i,n=i.next;if(Ke(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,d=n.y,u=Math.min(s,r,o),h=Math.min(a,c,d),f=Math.max(s,r,o),m=Math.max(a,c,d);let g=n.next;for(;g!==t;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=m&&Nr(s,a,r,c,o,d,g.x,g.y)&&Ke(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function _m(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ke(s,r,o)>=0)return!1;const a=s.x,c=r.x,d=o.x,u=s.y,h=r.y,f=o.y,m=Math.min(a,c,d),g=Math.min(u,h,f),_=Math.max(a,c,d),x=Math.max(u,h,f),p=Gc(m,g,t,e,n),w=Gc(_,x,t,e,n);let A=i.prevZ,b=i.nextZ;for(;A&&A.z>=p&&b&&b.z<=w;){if(A.x>=m&&A.x<=_&&A.y>=g&&A.y<=x&&A!==s&&A!==o&&Nr(a,u,c,h,d,f,A.x,A.y)&&Ke(A.prev,A,A.next)>=0||(A=A.prevZ,b.x>=m&&b.x<=_&&b.y>=g&&b.y<=x&&b!==s&&b!==o&&Nr(a,u,c,h,d,f,b.x,b.y)&&Ke(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;A&&A.z>=p;){if(A.x>=m&&A.x<=_&&A.y>=g&&A.y<=x&&A!==s&&A!==o&&Nr(a,u,c,h,d,f,A.x,A.y)&&Ke(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;b&&b.z<=w;){if(b.x>=m&&b.x<=_&&b.y>=g&&b.y<=x&&b!==s&&b!==o&&Nr(a,u,c,h,d,f,b.x,b.y)&&Ke(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function vm(i,t){let e=i;do{const n=e.prev,s=e.next.next;!_r(n,s)&&Tf(n,e,e.next,s)&&ro(n,s)&&ro(s,n)&&(t.push(n.i,e.i,s.i),oo(e),oo(e.next),e=i=s),e=e.next}while(e!==i);return zs(e)}function ym(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Cm(o,a)){let c=Af(o,a);o=zs(o,o.next),c=zs(c,c.next),so(o,t,e,n,s,r,0),so(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function bm(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,d=wf(i,a,c,n,!1);d===d.next&&(d.steiner=!0),s.push(Rm(d))}s.sort(Sm);for(let r=0;r<s.length;r++)e=Mm(s[r],e);return e}function Sm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Mm(i,t){const e=wm(i,t);if(!e)return t;const n=Af(e,i);return zs(n,n.next),zs(e,e.next)}function wm(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(_r(i,e))return e;do{if(_r(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,d=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Ef(s<d?n:r,s,c,d,s<d?r:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);ro(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&Em(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function Em(i,t){return Ke(i.prev,i,t.prev)<0&&Ke(t.next,i,i.next)<0}function Tm(i,t,e,n){let s=i;do s.z===0&&(s.z=Gc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Am(s)}function Am(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let d=0;d<e&&(a++,o=o.nextZ,!!o);d++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Gc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Rm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ef(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Nr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Ef(i,t,e,n,s,r,o,a)}function Cm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Pm(i,t)&&(ro(i,t)&&ro(t,i)&&Lm(i,t)&&(Ke(i.prev,i,t.prev)||Ke(i,t.prev,t))||_r(i,t)&&Ke(i.prev,i,i.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function _r(i,t){return i.x===t.x&&i.y===t.y}function Tf(i,t,e,n){const s=Ko(Ke(i,t,e)),r=Ko(Ke(i,t,n)),o=Ko(Ke(e,n,i)),a=Ko(Ke(e,n,t));return!!(s!==r&&o!==a||s===0&&$o(i,e,t)||r===0&&$o(i,n,t)||o===0&&$o(e,i,n)||a===0&&$o(e,t,n))}function $o(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ko(i){return i>0?1:i<0?-1:0}function Pm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Tf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ro(i,t){return Ke(i.prev,i,i.next)<0?Ke(i,t,i.next)>=0&&Ke(i,i.prev,t)>=0:Ke(i,t,i.prev)<0||Ke(i,i.next,t)<0}function Lm(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Af(i,t){const e=Wc(i.i,i.x,i.y),n=Wc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ru(i,t,e,n){const s=Wc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function oo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function km(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Dm{static triangulate(t,e,n=2){return gm(t,e,n)}}class Zr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Zr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Cu(t),Pu(n,t);let o=t.length;e.forEach(Cu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Pu(n,e[c]);const a=Dm.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Cu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Pu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Md extends cn{constructor(t=new Mf([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const d=t[a];o(d)}this.setAttribute("position",new Be(s,3)),this.setAttribute("uv",new Be(r,2)),this.computeVertexNormals();function o(a){const c=[],d=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:m-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:Im;let A,b=!1,U,D,k,T;p&&(A=p.getSpacedPoints(u),b=!0,f=!1,U=p.computeFrenetFrames(u,!1),D=new F,k=new F,T=new F),f||(x=0,m=0,g=0,_=0);const v=a.extractPoints(d);let y=v.shape;const I=v.holes;if(!Zr.isClockWise(y)){y=y.reverse();for(let xt=0,_t=I.length;xt<_t;xt++){const ht=I[xt];Zr.isClockWise(ht)&&(I[xt]=ht.reverse())}}function N(xt){const ht=10000000000000001e-36;let It=xt[0];for(let pt=1;pt<=xt.length;pt++){const L=pt%xt.length,S=xt[L],Q=S.x-It.x,dt=S.y-It.y,ct=Q*Q+dt*dt,ut=Math.max(Math.abs(S.x),Math.abs(S.y),Math.abs(It.x),Math.abs(It.y)),$t=ht*ut*ut;if(ct<=$t){xt.splice(L,1),pt--;continue}It=S}}N(y),I.forEach(N);const q=I.length,Z=y;for(let xt=0;xt<q;xt++){const _t=I[xt];y=y.concat(_t)}function J(xt,_t,ht){return _t||console.error("THREE.ExtrudeGeometry: vec does not exist"),xt.clone().addScaledVector(_t,ht)}const it=y.length;function st(xt,_t,ht){let It,pt,L;const S=xt.x-_t.x,Q=xt.y-_t.y,dt=ht.x-xt.x,ct=ht.y-xt.y,ut=S*S+Q*Q,$t=S*ct-Q*dt;if(Math.abs($t)>Number.EPSILON){const zt=Math.sqrt(ut),O=Math.sqrt(dt*dt+ct*ct),l=_t.x-Q/zt,M=_t.y+S/zt,E=ht.x-ct/O,B=ht.y+dt/O,V=((E-l)*ct-(B-M)*dt)/(S*ct-Q*dt);It=l+S*V-xt.x,pt=M+Q*V-xt.y;const $=It*It+pt*pt;if($<=2)return new Ft(It,pt);L=Math.sqrt($/2)}else{let zt=!1;S>Number.EPSILON?dt>Number.EPSILON&&(zt=!0):S<-Number.EPSILON?dt<-Number.EPSILON&&(zt=!0):Math.sign(Q)===Math.sign(ct)&&(zt=!0),zt?(It=-Q,pt=S,L=Math.sqrt(ut)):(It=S,pt=Q,L=Math.sqrt(ut/2))}return new Ft(It/L,pt/L)}const bt=[];for(let xt=0,_t=Z.length,ht=_t-1,It=xt+1;xt<_t;xt++,ht++,It++)ht===_t&&(ht=0),It===_t&&(It=0),bt[xt]=st(Z[xt],Z[ht],Z[It]);const Bt=[];let yt,Nt=bt.concat();for(let xt=0,_t=q;xt<_t;xt++){const ht=I[xt];yt=[];for(let It=0,pt=ht.length,L=pt-1,S=It+1;It<pt;It++,L++,S++)L===pt&&(L=0),S===pt&&(S=0),yt[It]=st(ht[It],ht[L],ht[S]);Bt.push(yt),Nt=Nt.concat(yt)}const he=[],gt=[];for(let xt=0;xt<x;xt++){const _t=xt/x,ht=m*Math.cos(_t*Math.PI/2),It=g*Math.sin(_t*Math.PI/2)+_;for(let pt=0,L=Z.length;pt<L;pt++){const S=J(Z[pt],bt[pt],It);nt(S.x,S.y,-ht),_t==0&&he.push(S)}for(let pt=0,L=q;pt<L;pt++){const S=I[pt];yt=Bt[pt];const Q=[];for(let dt=0,ct=S.length;dt<ct;dt++){const ut=J(S[dt],yt[dt],It);nt(ut.x,ut.y,-ht),_t==0&&Q.push(ut)}_t==0&&gt.push(Q)}}const Et=Zr.triangulateShape(he,gt),Ot=Et.length,Dt=g+_;for(let xt=0;xt<it;xt++){const _t=f?J(y[xt],Nt[xt],Dt):y[xt];b?(k.copy(U.normals[0]).multiplyScalar(_t.x),D.copy(U.binormals[0]).multiplyScalar(_t.y),T.copy(A[0]).add(k).add(D),nt(T.x,T.y,T.z)):nt(_t.x,_t.y,0)}for(let xt=1;xt<=u;xt++)for(let _t=0;_t<it;_t++){const ht=f?J(y[_t],Nt[_t],Dt):y[_t];b?(k.copy(U.normals[xt]).multiplyScalar(ht.x),D.copy(U.binormals[xt]).multiplyScalar(ht.y),T.copy(A[xt]).add(k).add(D),nt(T.x,T.y,T.z)):nt(ht.x,ht.y,h/u*xt)}for(let xt=x-1;xt>=0;xt--){const _t=xt/x,ht=m*Math.cos(_t*Math.PI/2),It=g*Math.sin(_t*Math.PI/2)+_;for(let pt=0,L=Z.length;pt<L;pt++){const S=J(Z[pt],bt[pt],It);nt(S.x,S.y,h+ht)}for(let pt=0,L=I.length;pt<L;pt++){const S=I[pt];yt=Bt[pt];for(let Q=0,dt=S.length;Q<dt;Q++){const ct=J(S[Q],yt[Q],It);b?nt(ct.x,ct.y+A[u-1].y,A[u-1].x+ht):nt(ct.x,ct.y,h+ht)}}}Pt(),Wt();function Pt(){const xt=s.length/3;if(f){let _t=0,ht=it*_t;for(let It=0;It<Ot;It++){const pt=Et[It];be(pt[2]+ht,pt[1]+ht,pt[0]+ht)}_t=u+x*2,ht=it*_t;for(let It=0;It<Ot;It++){const pt=Et[It];be(pt[0]+ht,pt[1]+ht,pt[2]+ht)}}else{for(let _t=0;_t<Ot;_t++){const ht=Et[_t];be(ht[2],ht[1],ht[0])}for(let _t=0;_t<Ot;_t++){const ht=Et[_t];be(ht[0]+it*u,ht[1]+it*u,ht[2]+it*u)}}n.addGroup(xt,s.length/3-xt,0)}function Wt(){const xt=s.length/3;let _t=0;Ht(Z,_t),_t+=Z.length;for(let ht=0,It=I.length;ht<It;ht++){const pt=I[ht];Ht(pt,_t),_t+=pt.length}n.addGroup(xt,s.length/3-xt,1)}function Ht(xt,_t){let ht=xt.length;for(;--ht>=0;){const It=ht;let pt=ht-1;pt<0&&(pt=xt.length-1);for(let L=0,S=u+x*2;L<S;L++){const Q=it*L,dt=it*(L+1),ct=_t+It+Q,ut=_t+pt+Q,$t=_t+pt+dt,zt=_t+It+dt;ge(ct,ut,$t,zt)}}}function nt(xt,_t,ht){c.push(xt),c.push(_t),c.push(ht)}function be(xt,_t,ht){H(xt),H(_t),H(ht);const It=s.length/3,pt=w.generateTopUV(n,s,It-3,It-2,It-1);Oe(pt[0]),Oe(pt[1]),Oe(pt[2])}function ge(xt,_t,ht,It){H(xt),H(_t),H(It),H(_t),H(ht),H(It);const pt=s.length/3,L=w.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);Oe(L[0]),Oe(L[1]),Oe(L[3]),Oe(L[1]),Oe(L[2]),Oe(L[3])}function H(xt){s.push(c[xt*3+0]),s.push(c[xt*3+1]),s.push(c[xt*3+2])}function Oe(xt){r.push(xt.x),r.push(xt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return zm(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Vc[s.type]().fromJSON(s)),new Md(n,t.options)}}const Im={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],d=t[s*3],u=t[s*3+1];return[new Ft(r,o),new Ft(a,c),new Ft(d,u)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],d=t[n*3],u=t[n*3+1],h=t[n*3+2],f=t[s*3],m=t[s*3+1],g=t[s*3+2],_=t[r*3],x=t[r*3+1],p=t[r*3+2];return Math.abs(a-u)<Math.abs(o-d)?[new Ft(o,1-c),new Ft(d,1-h),new Ft(f,1-g),new Ft(_,1-p)]:[new Ft(a,1-c),new Ft(u,1-h),new Ft(m,1-g),new Ft(x,1-p)]}};function zm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class xi extends cn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),d=a+1,u=c+1,h=t/a,f=e/c,m=[],g=[],_=[],x=[];for(let p=0;p<u;p++){const w=p*f-o;for(let A=0;A<d;A++){const b=A*h-r;g.push(b,-w,0),_.push(0,0,1),x.push(A/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<a;w++){const A=w+d*p,b=w+d*(p+1),U=w+1+d*(p+1),D=w+1+d*p;m.push(A,b,D),m.push(b,U,D)}this.setIndex(m),this.setAttribute("position",new Be(g,3)),this.setAttribute("normal",new Be(_,3)),this.setAttribute("uv",new Be(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xi(t.width,t.height,t.widthSegments,t.heightSegments)}}class xo extends cn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],d=[],u=[];let h=t;const f=(e-t)/s,m=new F,g=new Ft;for(let _=0;_<=s;_++){for(let x=0;x<=n;x++){const p=r+x/n*o;m.x=h*Math.cos(p),m.y=h*Math.sin(p),c.push(m.x,m.y,m.z),d.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,u.push(g.x,g.y)}h+=f}for(let _=0;_<s;_++){const x=_*(n+1);for(let p=0;p<n;p++){const w=p+x,A=w,b=w+n+1,U=w+n+2,D=w+1;a.push(A,b,D),a.push(b,U,D)}}this.setIndex(a),this.setAttribute("position",new Be(c,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class _o extends cn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let d=0;const u=[],h=new F,f=new F,m=[],g=[],_=[],x=[];for(let p=0;p<=n;p++){const w=[],A=p/n;let b=0;p===0&&o===0?b=.5/e:p===n&&c===Math.PI&&(b=-.5/e);for(let U=0;U<=e;U++){const D=U/e;h.x=-t*Math.cos(s+D*r)*Math.sin(o+A*a),h.y=t*Math.cos(o+A*a),h.z=t*Math.sin(s+D*r)*Math.sin(o+A*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),x.push(D+b,1-A),w.push(d++)}u.push(w)}for(let p=0;p<n;p++)for(let w=0;w<e;w++){const A=u[p][w+1],b=u[p][w],U=u[p+1][w],D=u[p+1][w+1];(p!==0||o>0)&&m.push(A,b,D),(p!==n-1||c<Math.PI)&&m.push(b,U,D)}this.setIndex(m),this.setAttribute("position",new Be(g,3)),this.setAttribute("normal",new Be(_,3)),this.setAttribute("uv",new Be(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _o(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ms extends cn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],d=[],u=new F,h=new F,f=new F;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){const _=g/s*r,x=m/n*Math.PI*2;h.x=(t+e*Math.cos(x))*Math.cos(_),h.y=(t+e*Math.cos(x))*Math.sin(_),h.z=e*Math.sin(x),a.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),f.subVectors(h,u).normalize(),c.push(f.x,f.y,f.z),d.push(g/s),d.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){const _=(s+1)*m+g-1,x=(s+1)*(m-1)+g-1,p=(s+1)*(m-1)+g,w=(s+1)*m+g;o.push(_,x,w),o.push(x,p,w)}this.setIndex(o),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ms(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class hi extends rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rf,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Um extends rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Fm extends rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Lu={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Nm{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return d.push(u,h),this},this.removeHandler=function(u){const h=d.indexOf(u);return h!==-1&&d.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=d.length;h<f;h+=2){const m=d[h],g=d[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null}}}const Bm=new Nm;class wd{constructor(t){this.manager=t!==void 0?t:Bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}wd.DEFAULT_MATERIAL_NAME="__DEFAULT";class Om extends wd{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Lu.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=no("img");function c(){u(),Lu.add(t,this),e&&e(this),r.manager.itemEnd(t)}function d(h){u(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",d,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",d,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class Rf extends wd{constructor(t){super(t)}load(t,e,n,s){const r=new yn,o=new Om(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Ed extends sn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Xm extends Ed{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const bl=new Ge,ku=new F,Du=new F;class Cf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xd,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new Ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ku.setFromMatrixPosition(t.matrixWorld),e.position.copy(ku),Du.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Du),e.updateMatrixWorld(),bl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Iu=new Ge,Ir=new F,Sl=new F;class Hm extends Cf{constructor(){super(new Dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ft(4,2),this._viewportCount=6,this._viewports=[new Ve(2,1,1,1),new Ve(0,1,1,1),new Ve(3,1,1,1),new Ve(1,1,1,1),new Ve(3,0,1,1),new Ve(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ir.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ir),Sl.copy(n.position),Sl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Sl),n.updateMatrixWorld(),s.makeTranslation(-Ir.x,-Ir.y,-Ir.z),Iu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Iu)}}class jo extends Ed{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Pf extends ff{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,o=r+d*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Vm extends Cf{constructor(){super(new Pf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gm extends Ed{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(sn.DEFAULT_UP),this.updateMatrix(),this.target=new sn,this.shadow=new Vm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Wm extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const zu=new Ge;class Zm{constructor(t,e,n=0,s=1/0){this.ray=new Da(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new md,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return zu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zu),this}intersectObject(t,e=!0,n=[]){return Zc(t,this,n,e),n.sort(Uu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Zc(t[s],this,n,e);return n.sort(Uu),n}}function Uu(i,t){return i.distance-t.distance}function Zc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Zc(r[o],t,e,!0)}}function Fu(i,t,e,n){const s=Ym(n);switch(e){case jh:return i*t;case Qh:return i*t;case tf:return i*t*2;case ef:return i*t/s.components*s.byteLength;case dd:return i*t/s.components*s.byteLength;case nf:return i*t*2/s.components*s.byteLength;case ud:return i*t*2/s.components*s.byteLength;case Jh:return i*t*3/s.components*s.byteLength;case si:return i*t*4/s.components*s.byteLength;case hd:return i*t*4/s.components*s.byteLength;case ca:case da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ua:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:case _c:return Math.max(i,16)*Math.max(t,8)/4;case mc:case xc:return Math.max(i,8)*Math.max(t,8)/2;case vc:case yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case kc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fa:case Uc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sf:case Nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Bc:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ym(i){switch(i){case Ii:case qh:return{byteLength:1,components:1};case jr:case $h:case fo:return{byteLength:2,components:1};case ld:case cd:return{byteLength:2,components:4};case Ds:case ad:case Ri:return{byteLength:4,components:1};case Kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:od}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=od);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Lf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function qm(i){const t=new WeakMap;function e(a,c){const d=a.array,u=a.usage,h=d.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,d,u),a.onUploadCallback();let m;if(d instanceof Float32Array)m=i.FLOAT;else if(d instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=i.SHORT;else if(d instanceof Uint32Array)m=i.UNSIGNED_INT;else if(d instanceof Int32Array)m=i.INT;else if(d instanceof Int8Array)m=i.BYTE;else if(d instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,d){const u=c.array,h=c.updateRanges;if(i.bindBuffer(d,a),h.length===0)i.bufferSubData(d,0,u);else{h.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<h.length;m++){const g=h[f],_=h[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,h[f]=_)}h.length=f+1;for(let m=0,g=h.length;m<g;m++){const _=h[m];i.bufferSubData(d,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const d=t.get(a);if(d===void 0)t.set(a,e(a,c));else if(d.version<a.version){if(d.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,a,c),d.version=a.version}}return{get:s,remove:r,update:o}}var $m=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Km=`#ifdef USE_ALPHAHASH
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
#endif`,jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eg=`#ifdef USE_AOMAP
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
#endif`,ng=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ig=`#ifdef USE_BATCHING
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
#endif`,sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ag=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lg=`#ifdef USE_IRIDESCENCE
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
#endif`,cg=`#ifdef USE_BUMPMAP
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
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_g=`#define PI 3.141592653589793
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
} // validated`,vg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yg=`vec3 transformedNormal = objectNormal;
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
#endif`,bg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ig=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ug=`#ifdef USE_GRADIENTMAP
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
}`,Fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Og=`uniform bool receiveShadow;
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
#endif`,Xg=`#ifdef USE_ENVMAP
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
#endif`,Hg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zg=`PhysicalMaterial material;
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
#endif`,Yg=`struct PhysicalMaterial {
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
}`,qg=`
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s1=`#if defined( USE_POINTS_UV )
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
#endif`,r1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,c1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d1=`#ifdef USE_MORPHTARGETS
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
#endif`,u1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,x1=`#ifdef USE_NORMALMAP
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
#endif`,_1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,M1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D1=`float getShadowMask() {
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
}`,I1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,z1=`#ifdef USE_SKINNING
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
#endif`,U1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F1=`#ifdef USE_SKINNING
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
#endif`,N1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H1=`#ifdef USE_TRANSMISSION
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
#endif`,V1=`#ifdef USE_TRANSMISSION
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
#endif`,G1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const q1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$1=`uniform sampler2D t2D;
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`#include <common>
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
}`,ex=`#if DEPTH_PACKING == 3200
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
}`,nx=`#define DISTANCE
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
}`,ix=`#define DISTANCE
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ox=`uniform float scale;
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
}`,ax=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,cx=`uniform vec3 diffuse;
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
}`,dx=`#define LAMBERT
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
}`,ux=`#define LAMBERT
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
}`,hx=`#define MATCAP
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
}`,fx=`#define MATCAP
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
}`,px=`#define NORMAL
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
}`,mx=`#define NORMAL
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
}`,gx=`#define PHONG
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
}`,xx=`#define PHONG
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
}`,_x=`#define STANDARD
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
}`,vx=`#define STANDARD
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
}`,yx=`#define TOON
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
}`,bx=`#define TOON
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
}`,Sx=`uniform float size;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,wx=`#include <common>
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
}`,Ex=`uniform vec3 color;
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
}`,Tx=`uniform float rotation;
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
}`,Ax=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:$m,alphahash_pars_fragment:Km,alphamap_fragment:jm,alphamap_pars_fragment:Jm,alphatest_fragment:Qm,alphatest_pars_fragment:tg,aomap_fragment:eg,aomap_pars_fragment:ng,batching_pars_vertex:ig,batching_vertex:sg,begin_vertex:rg,beginnormal_vertex:og,bsdfs:ag,iridescence_fragment:lg,bumpmap_pars_fragment:cg,clipping_planes_fragment:dg,clipping_planes_pars_fragment:ug,clipping_planes_pars_vertex:hg,clipping_planes_vertex:fg,color_fragment:pg,color_pars_fragment:mg,color_pars_vertex:gg,color_vertex:xg,common:_g,cube_uv_reflection_fragment:vg,defaultnormal_vertex:yg,displacementmap_pars_vertex:bg,displacementmap_vertex:Sg,emissivemap_fragment:Mg,emissivemap_pars_fragment:wg,colorspace_fragment:Eg,colorspace_pars_fragment:Tg,envmap_fragment:Ag,envmap_common_pars_fragment:Rg,envmap_pars_fragment:Cg,envmap_pars_vertex:Pg,envmap_physical_pars_fragment:Xg,envmap_vertex:Lg,fog_vertex:kg,fog_pars_vertex:Dg,fog_fragment:Ig,fog_pars_fragment:zg,gradientmap_pars_fragment:Ug,lightmap_pars_fragment:Fg,lights_lambert_fragment:Ng,lights_lambert_pars_fragment:Bg,lights_pars_begin:Og,lights_toon_fragment:Hg,lights_toon_pars_fragment:Vg,lights_phong_fragment:Gg,lights_phong_pars_fragment:Wg,lights_physical_fragment:Zg,lights_physical_pars_fragment:Yg,lights_fragment_begin:qg,lights_fragment_maps:$g,lights_fragment_end:Kg,logdepthbuf_fragment:jg,logdepthbuf_pars_fragment:Jg,logdepthbuf_pars_vertex:Qg,logdepthbuf_vertex:t1,map_fragment:e1,map_pars_fragment:n1,map_particle_fragment:i1,map_particle_pars_fragment:s1,metalnessmap_fragment:r1,metalnessmap_pars_fragment:o1,morphinstance_vertex:a1,morphcolor_vertex:l1,morphnormal_vertex:c1,morphtarget_pars_vertex:d1,morphtarget_vertex:u1,normal_fragment_begin:h1,normal_fragment_maps:f1,normal_pars_fragment:p1,normal_pars_vertex:m1,normal_vertex:g1,normalmap_pars_fragment:x1,clearcoat_normal_fragment_begin:_1,clearcoat_normal_fragment_maps:v1,clearcoat_pars_fragment:y1,iridescence_pars_fragment:b1,opaque_fragment:S1,packing:M1,premultiplied_alpha_fragment:w1,project_vertex:E1,dithering_fragment:T1,dithering_pars_fragment:A1,roughnessmap_fragment:R1,roughnessmap_pars_fragment:C1,shadowmap_pars_fragment:P1,shadowmap_pars_vertex:L1,shadowmap_vertex:k1,shadowmask_pars_fragment:D1,skinbase_vertex:I1,skinning_pars_vertex:z1,skinning_vertex:U1,skinnormal_vertex:F1,specularmap_fragment:N1,specularmap_pars_fragment:B1,tonemapping_fragment:O1,tonemapping_pars_fragment:X1,transmission_fragment:H1,transmission_pars_fragment:V1,uv_pars_fragment:G1,uv_pars_vertex:W1,uv_vertex:Z1,worldpos_vertex:Y1,background_vert:q1,background_frag:$1,backgroundCube_vert:K1,backgroundCube_frag:j1,cube_vert:J1,cube_frag:Q1,depth_vert:tx,depth_frag:ex,distanceRGBA_vert:nx,distanceRGBA_frag:ix,equirect_vert:sx,equirect_frag:rx,linedashed_vert:ox,linedashed_frag:ax,meshbasic_vert:lx,meshbasic_frag:cx,meshlambert_vert:dx,meshlambert_frag:ux,meshmatcap_vert:hx,meshmatcap_frag:fx,meshnormal_vert:px,meshnormal_frag:mx,meshphong_vert:gx,meshphong_frag:xx,meshphysical_vert:_x,meshphysical_frag:vx,meshtoon_vert:yx,meshtoon_frag:bx,points_vert:Sx,points_frag:Mx,shadow_vert:wx,shadow_frag:Ex,sprite_vert:Tx,sprite_frag:Ax},Vt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},ui={basic:{uniforms:Mn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:Mn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ae(0)}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:Mn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:Mn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:Mn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new ae(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:Mn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:Mn([Vt.points,Vt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:Mn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:Mn([Vt.common,Vt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:Mn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:Mn([Vt.sprite,Vt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distanceRGBA:{uniforms:Mn([Vt.common,Vt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distanceRGBA_vert,fragmentShader:Me.distanceRGBA_frag},shadow:{uniforms:Mn([Vt.lights,Vt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};ui.physical={uniforms:Mn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};const Jo={r:0,b:0,g:0},hs=new gi,Rx=new Ge;function Cx(i,t,e,n,s,r,o){const a=new ae(0);let c=r===!0?0:1,d,u,h=null,f=0,m=null;function g(A){let b=A.isScene===!0?A.background:null;return b&&b.isTexture&&(b=(A.backgroundBlurriness>0?e:t).get(b)),b}function _(A){let b=!1;const U=g(A);U===null?p(a,c):U&&U.isColor&&(p(U,1),b=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(A,b){const U=g(b);U&&(U.isCubeTexture||U.mapping===ka)?(u===void 0&&(u=new _e(new _i(1,1,1),new ns({name:"BackgroundCubeMaterial",uniforms:xr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,k,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),hs.copy(b.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),u.material.uniforms.envMap.value=U,u.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(hs)),u.material.toneMapped=ze.getTransfer(U.colorSpace)!==He,(h!==U||f!==U.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,h=U,f=U.version,m=i.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):U&&U.isTexture&&(d===void 0&&(d=new _e(new xi(2,2),new ns({name:"BackgroundMaterial",uniforms:xr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(d)),d.material.uniforms.t2D.value=U,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.toneMapped=ze.getTransfer(U.colorSpace)!==He,U.matrixAutoUpdate===!0&&U.updateMatrix(),d.material.uniforms.uvTransform.value.copy(U.matrix),(h!==U||f!==U.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,h=U,f=U.version,m=i.toneMapping),d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null))}function p(A,b){A.getRGB(Jo,hf(i)),n.buffers.color.setClear(Jo.r,Jo.g,Jo.b,b,o)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),c=b,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,p(a,c)},render:_,addToRenderList:x,dispose:w}}function Px(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(y,I,W,N,q){let Z=!1;const J=h(N,W,I);r!==J&&(r=J,d(r.object)),Z=m(y,N,W,q),Z&&g(y,N,W,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,b(y,I,W,N),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return i.createVertexArray()}function d(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,I,W){const N=W.wireframe===!0;let q=n[y.id];q===void 0&&(q={},n[y.id]=q);let Z=q[I.id];Z===void 0&&(Z={},q[I.id]=Z);let J=Z[N];return J===void 0&&(J=f(c()),Z[N]=J),J}function f(y){const I=[],W=[],N=[];for(let q=0;q<e;q++)I[q]=0,W[q]=0,N[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:W,attributeDivisors:N,object:y,attributes:{},index:null}}function m(y,I,W,N){const q=r.attributes,Z=I.attributes;let J=0;const it=W.getAttributes();for(const st in it)if(it[st].location>=0){const Bt=q[st];let yt=Z[st];if(yt===void 0&&(st==="instanceMatrix"&&y.instanceMatrix&&(yt=y.instanceMatrix),st==="instanceColor"&&y.instanceColor&&(yt=y.instanceColor)),Bt===void 0||Bt.attribute!==yt||yt&&Bt.data!==yt.data)return!0;J++}return r.attributesNum!==J||r.index!==N}function g(y,I,W,N){const q={},Z=I.attributes;let J=0;const it=W.getAttributes();for(const st in it)if(it[st].location>=0){let Bt=Z[st];Bt===void 0&&(st==="instanceMatrix"&&y.instanceMatrix&&(Bt=y.instanceMatrix),st==="instanceColor"&&y.instanceColor&&(Bt=y.instanceColor));const yt={};yt.attribute=Bt,Bt&&Bt.data&&(yt.data=Bt.data),q[st]=yt,J++}r.attributes=q,r.attributesNum=J,r.index=N}function _(){const y=r.newAttributes;for(let I=0,W=y.length;I<W;I++)y[I]=0}function x(y){p(y,0)}function p(y,I){const W=r.newAttributes,N=r.enabledAttributes,q=r.attributeDivisors;W[y]=1,N[y]===0&&(i.enableVertexAttribArray(y),N[y]=1),q[y]!==I&&(i.vertexAttribDivisor(y,I),q[y]=I)}function w(){const y=r.newAttributes,I=r.enabledAttributes;for(let W=0,N=I.length;W<N;W++)I[W]!==y[W]&&(i.disableVertexAttribArray(W),I[W]=0)}function A(y,I,W,N,q,Z,J){J===!0?i.vertexAttribIPointer(y,I,W,q,Z):i.vertexAttribPointer(y,I,W,N,q,Z)}function b(y,I,W,N){_();const q=N.attributes,Z=W.getAttributes(),J=I.defaultAttributeValues;for(const it in Z){const st=Z[it];if(st.location>=0){let bt=q[it];if(bt===void 0&&(it==="instanceMatrix"&&y.instanceMatrix&&(bt=y.instanceMatrix),it==="instanceColor"&&y.instanceColor&&(bt=y.instanceColor)),bt!==void 0){const Bt=bt.normalized,yt=bt.itemSize,Nt=t.get(bt);if(Nt===void 0)continue;const he=Nt.buffer,gt=Nt.type,Et=Nt.bytesPerElement,Ot=gt===i.INT||gt===i.UNSIGNED_INT||bt.gpuType===ad;if(bt.isInterleavedBufferAttribute){const Dt=bt.data,Pt=Dt.stride,Wt=bt.offset;if(Dt.isInstancedInterleavedBuffer){for(let Ht=0;Ht<st.locationSize;Ht++)p(st.location+Ht,Dt.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let Ht=0;Ht<st.locationSize;Ht++)x(st.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,he);for(let Ht=0;Ht<st.locationSize;Ht++)A(st.location+Ht,yt/st.locationSize,gt,Bt,Pt*Et,(Wt+yt/st.locationSize*Ht)*Et,Ot)}else{if(bt.isInstancedBufferAttribute){for(let Dt=0;Dt<st.locationSize;Dt++)p(st.location+Dt,bt.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=bt.meshPerAttribute*bt.count)}else for(let Dt=0;Dt<st.locationSize;Dt++)x(st.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,he);for(let Dt=0;Dt<st.locationSize;Dt++)A(st.location+Dt,yt/st.locationSize,gt,Bt,yt*Et,yt/st.locationSize*Dt*Et,Ot)}}else if(J!==void 0){const Bt=J[it];if(Bt!==void 0)switch(Bt.length){case 2:i.vertexAttrib2fv(st.location,Bt);break;case 3:i.vertexAttrib3fv(st.location,Bt);break;case 4:i.vertexAttrib4fv(st.location,Bt);break;default:i.vertexAttrib1fv(st.location,Bt)}}}}w()}function U(){T();for(const y in n){const I=n[y];for(const W in I){const N=I[W];for(const q in N)u(N[q].object),delete N[q];delete I[W]}delete n[y]}}function D(y){if(n[y.id]===void 0)return;const I=n[y.id];for(const W in I){const N=I[W];for(const q in N)u(N[q].object),delete N[q];delete I[W]}delete n[y.id]}function k(y){for(const I in n){const W=n[I];if(W[y.id]===void 0)continue;const N=W[y.id];for(const q in N)u(N[q].object),delete N[q];delete W[y.id]}}function T(){v(),o=!0,r!==s&&(r=s,d(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:v,dispose:U,releaseStatesOfGeometry:D,releaseStatesOfProgram:k,initAttributes:_,enableAttribute:x,disableUnusedAttributes:w}}function Lx(i,t,e){let n;function s(d){n=d}function r(d,u){i.drawArrays(n,d,u),e.update(u,n,1)}function o(d,u,h){h!==0&&(i.drawArraysInstanced(n,d,u,h),e.update(u,n,h))}function a(d,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];e.update(m,n,1)}function c(d,u,h,f){if(h===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<d.length;g++)o(d[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,d,0,u,0,f,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function kx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const k=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(k){return!(k!==si&&n.convert(k)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(k){const T=k===fo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(k!==Ii&&n.convert(k)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==Ri&&!T)}function c(k){if(k==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp";const u=c(d);u!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:d,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:b,vertexTextures:U,maxSamples:D}}function Dx(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new ms,a=new Se,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||n!==0||s;return s=f,n=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,m){const g=h.clippingPlanes,_=h.clipIntersection,x=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||r&&!x)r?u(null):d();else{const w=r?0:n,A=w*4;let b=p.clippingState||null;c.value=b,b=u(g,f,A,m);for(let U=0;U!==A;++U)b[U]=e[U];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function d(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,m,g){const _=h!==null?h.length:0;let x=null;if(_!==0){if(x=c.value,g!==!0||x===null){const p=m+_*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(x===null||x.length<p)&&(x=new Float32Array(p));for(let A=0,b=m;A!==_;++A,b+=4)o.copy(h[A]).applyMatrix4(w,a),o.normal.toArray(x,b),x[b+3]=o.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,x}}function Ix(i){let t=new WeakMap;function e(o,a){return a===fc?o.mapping=pr:a===pc&&(o.mapping=mr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===fc||a===pc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const d=new q0(c.height);return d.fromEquirectangularTexture(i,o),t.set(o,d),o.addEventListener("dispose",s),e(d.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ir=4,Nu=[.125,.215,.35,.446,.526,.582],_s=20,Ml=new Pf,Bu=new ae;let wl=null,El=0,Tl=0,Al=!1;const gs=(1+Math.sqrt(5))/2,er=1/gs,Ou=[new F(-gs,er,0),new F(gs,er,0),new F(-er,0,gs),new F(er,0,gs),new F(0,gs,-er),new F(0,gs,er),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],zx=new F;class Xu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=zx}=r;wl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wl,El,Tl),this._renderer.xr.enabled=Al,t.scissorTest=!1,Qo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===pr||t.mapping===mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wl=this._renderer.getRenderTarget(),El=this._renderer.getActiveCubeFace(),Tl=this._renderer.getActiveMipmapLevel(),Al=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:fo,format:si,colorSpace:gr,depthBuffer:!1},s=Hu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ux(r)),this._blurMaterial=Fx(r,t,e)}return s}_compileMaterial(t){const e=new _e(this._lodPlanes[0],t);this._renderer.compile(e,Ml)}_sceneToCubeUV(t,e,n,s,r){const c=new Dn(90,1,e,n),d=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,m=h.toneMapping;h.getClearColor(Bu),h.toneMapping=Ji,h.autoClear=!1;const g=new qe({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),_=new _e(new _i,g);let x=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,x=!0):(g.color.copy(Bu),x=!0);for(let w=0;w<6;w++){const A=w%3;A===0?(c.up.set(0,d[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+u[w],r.y,r.z)):A===1?(c.up.set(0,0,d[w]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+u[w],r.z)):(c.up.set(0,d[w],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+u[w]));const b=this._cubeSize;Qo(s,A*b,w>2?b:0,b,b),h.setRenderTarget(s),x&&h.render(_,c),h.render(t,c)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=m,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===pr||t.mapping===mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new _e(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Qo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ml)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ou[(s-r-1)%Ou.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,d=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new _e(this._lodPlanes[s],d),f=d.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*_s-1),_=r/g,x=isFinite(r)?1+Math.floor(u*_):_s;x>_s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${_s}`);const p=[];let w=0;for(let k=0;k<_s;++k){const T=k/_,v=Math.exp(-T*T/2);p.push(v),k===0?w+=v:k<x&&(w+=2*v)}for(let k=0;k<p.length;k++)p[k]=p[k]/w;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:A}=this;f.dTheta.value=g,f.mipInt.value=A-n;const b=this._sizeLods[s],U=3*b*(s>A-ir?s-A+ir:0),D=4*(this._cubeSize-b);Qo(e,U,D,3*b,2*b),c.setRenderTarget(e),c.render(h,Ml)}}function Ux(i){const t=[],e=[],n=[];let s=i;const r=i-ir+1+Nu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-ir?c=Nu[o-i+ir-1]:o===0&&(c=0),n.push(c);const d=1/(a-2),u=-d,h=1+d,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,_=3,x=2,p=1,w=new Float32Array(_*g*m),A=new Float32Array(x*g*m),b=new Float32Array(p*g*m);for(let D=0;D<m;D++){const k=D%3*2/3-1,T=D>2?0:-1,v=[k,T,0,k+2/3,T,0,k+2/3,T+1,0,k,T,0,k+2/3,T+1,0,k,T+1,0];w.set(v,_*g*D),A.set(f,x*g*D);const y=[D,D,D,D,D,D];b.set(y,p*g*D)}const U=new cn;U.setAttribute("position",new Yn(w,_)),U.setAttribute("uv",new Yn(A,x)),U.setAttribute("faceIndex",new Yn(b,p)),t.push(U),s>ir&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Hu(i,t,e){const n=new Is(i,t,e);return n.texture.mapping=ka,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Fx(i,t,e){const n=new Float32Array(_s),s=new F(0,1,0);return new ns({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Td(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Vu(){return new ns({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Td(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Gu(){return new ns({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Td(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Td(){return`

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
	`}function Nx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,d=c===fc||c===pc,u=c===pr||c===mr;if(d||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Xu(i)),h=d?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const m=a.image;return d&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new Xu(i)),h=d?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0;const d=6;for(let u=0;u<d;u++)a[u]!==void 0&&c++;return c===d}function r(a){const c=a.target;c.removeEventListener("dispose",r);const d=t.get(c);d!==void 0&&(t.delete(c),d.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Bx(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&pa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ox(i,t,e,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];const m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER)}function d(h){const f=[],m=h.index,g=h.attributes.position;let _=0;if(m!==null){const w=m.array;_=m.version;for(let A=0,b=w.length;A<b;A+=3){const U=w[A+0],D=w[A+1],k=w[A+2];f.push(U,D,D,k,k,U)}}else if(g!==void 0){const w=g.array;_=g.version;for(let A=0,b=w.length/3-1;A<b;A+=3){const U=A+0,D=A+1,k=A+2;f.push(U,D,D,k,k,U)}}else return;const x=new(af(f)?uf:df)(f,1);x.version=_;const p=r.get(h);p&&t.remove(p),r.set(h,x)}function u(h){const f=r.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&d(h)}else d(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Xx(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,m){i.drawElements(n,m,r,f*o),e.update(m,n,1)}function d(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,f*o,g),e.update(m,n,g))}function u(f,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let x=0;for(let p=0;p<g;p++)x+=m[p];e.update(x,n,1)}function h(f,m,g,_){if(g===0)return;const x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)d(f[p]/o,m[p],_[p]);else{x.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,_,0,g);let p=0;for(let w=0;w<g;w++)p+=m[w]*_[w];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Hx(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Vx(i,t,e){const n=new WeakMap,s=new Ve;function r(o,a,c){const d=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let y=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var m=y;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],A=a.morphAttributes.color||[];let b=0;g===!0&&(b=1),_===!0&&(b=2),x===!0&&(b=3);let U=a.attributes.position.count*b,D=1;U>t.maxTextureSize&&(D=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const k=new Float32Array(U*D*4*h),T=new lf(k,U,D,h);T.type=Ri,T.needsUpdate=!0;const v=b*4;for(let I=0;I<h;I++){const W=p[I],N=w[I],q=A[I],Z=U*D*4*I;for(let J=0;J<W.count;J++){const it=J*v;g===!0&&(s.fromBufferAttribute(W,J),k[Z+it+0]=s.x,k[Z+it+1]=s.y,k[Z+it+2]=s.z,k[Z+it+3]=0),_===!0&&(s.fromBufferAttribute(N,J),k[Z+it+4]=s.x,k[Z+it+5]=s.y,k[Z+it+6]=s.z,k[Z+it+7]=0),x===!0&&(s.fromBufferAttribute(q,J),k[Z+it+8]=s.x,k[Z+it+9]=s.y,k[Z+it+10]=s.z,k[Z+it+11]=q.itemSize===4?s.w:1)}}f={count:h,texture:T,size:new Ft(U,D)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let x=0;x<d.length;x++)g+=d[x];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",d)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Gx(i,t,e,n){let s=new WeakMap;function r(c){const d=n.render.frame,u=c.geometry,h=t.get(c,u);if(s.get(h)!==d&&(t.update(h),s.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==d&&(f.update(),s.set(f,d))}return h}function o(){s=new WeakMap}function a(c){const d=c.target;d.removeEventListener("dispose",a),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:r,dispose:o}}const kf=new yn,Wu=new _f(1,1),Df=new lf,If=new L0,zf=new pf,Zu=[],Yu=[],qu=new Float32Array(16),$u=new Float32Array(9),Ku=new Float32Array(4);function Sr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Zu[s];if(r===void 0&&(r=new Float32Array(s),Zu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function an(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function za(i,t){let e=Yu[t];e===void 0&&(e=new Int32Array(t),Yu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Wx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function Yx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(an(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function qx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function $x(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;Ku.set(n),i.uniformMatrix2fv(this.addr,!1,Ku),ln(e,n)}}function Kx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;$u.set(n),i.uniformMatrix3fv(this.addr,!1,$u),ln(e,n)}}function jx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(an(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(an(e,n))return;qu.set(n),i.uniformMatrix4fv(this.addr,!1,qu),ln(e,n)}}function Jx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function t2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function e2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function n2(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function i2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(an(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function s2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(an(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function r2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(an(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function o2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Wu.compareFunction=of,r=Wu):r=kf,e.setTexture2D(t||r,s)}function a2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||If,s)}function l2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||zf,s)}function c2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Df,s)}function d2(i){switch(i){case 5126:return Wx;case 35664:return Zx;case 35665:return Yx;case 35666:return qx;case 35674:return $x;case 35675:return Kx;case 35676:return jx;case 5124:case 35670:return Jx;case 35667:case 35671:return Qx;case 35668:case 35672:return t2;case 35669:case 35673:return e2;case 5125:return n2;case 36294:return i2;case 36295:return s2;case 36296:return r2;case 35678:case 36198:case 36298:case 36306:case 35682:return o2;case 35679:case 36299:case 36307:return a2;case 35680:case 36300:case 36308:case 36293:return l2;case 36289:case 36303:case 36311:case 36292:return c2}}function u2(i,t){i.uniform1fv(this.addr,t)}function h2(i,t){const e=Sr(t,this.size,2);i.uniform2fv(this.addr,e)}function f2(i,t){const e=Sr(t,this.size,3);i.uniform3fv(this.addr,e)}function p2(i,t){const e=Sr(t,this.size,4);i.uniform4fv(this.addr,e)}function m2(i,t){const e=Sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function g2(i,t){const e=Sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function x2(i,t){const e=Sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _2(i,t){i.uniform1iv(this.addr,t)}function v2(i,t){i.uniform2iv(this.addr,t)}function y2(i,t){i.uniform3iv(this.addr,t)}function b2(i,t){i.uniform4iv(this.addr,t)}function S2(i,t){i.uniform1uiv(this.addr,t)}function M2(i,t){i.uniform2uiv(this.addr,t)}function w2(i,t){i.uniform3uiv(this.addr,t)}function E2(i,t){i.uniform4uiv(this.addr,t)}function T2(i,t,e){const n=this.cache,s=t.length,r=za(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||kf,r[o])}function A2(i,t,e){const n=this.cache,s=t.length,r=za(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||If,r[o])}function R2(i,t,e){const n=this.cache,s=t.length,r=za(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||zf,r[o])}function C2(i,t,e){const n=this.cache,s=t.length,r=za(e,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Df,r[o])}function P2(i){switch(i){case 5126:return u2;case 35664:return h2;case 35665:return f2;case 35666:return p2;case 35674:return m2;case 35675:return g2;case 35676:return x2;case 5124:case 35670:return _2;case 35667:case 35671:return v2;case 35668:case 35672:return y2;case 35669:case 35673:return b2;case 5125:return S2;case 36294:return M2;case 36295:return w2;case 36296:return E2;case 35678:case 36198:case 36298:case 36306:case 35682:return T2;case 35679:case 36299:case 36307:return A2;case 35680:case 36300:case 36308:case 36293:return R2;case 36289:case 36303:case 36311:case 36292:return C2}}class L2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=d2(e.type)}}class k2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=P2(e.type)}}class D2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Rl=/(\w+)(\])?(\[|\.)?/g;function ju(i,t){i.seq.push(t),i.map[t.id]=t}function I2(i,t,e){const n=i.name,s=n.length;for(Rl.lastIndex=0;;){const r=Rl.exec(n),o=Rl.lastIndex;let a=r[1];const c=r[2]==="]",d=r[3];if(c&&(a=a|0),d===void 0||d==="["&&o+2===s){ju(e,d===void 0?new L2(a,i,t):new k2(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new D2(a),ju(e,h)),e=h}}}class ma{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);I2(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Ju(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const z2=37297;let U2=0;function F2(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Qu=new Se;function N2(i){ze._getMatrix(Qu,ze.workingColorSpace,i);const t=`mat3( ${Qu.elements.map(e=>e.toFixed(4))} )`;switch(ze.getTransfer(i)){case ba:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function th(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+F2(i.getShaderSource(t),o)}else return s}function B2(i,t){const e=N2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function O2(i,t){let e;switch(t){case Vp:e="Linear";break;case Gp:e="Reinhard";break;case Wp:e="Cineon";break;case Zh:e="ACESFilmic";break;case Yp:e="AgX";break;case qp:e="Neutral";break;case Zp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ta=new F;function X2(){ze.getLuminanceCoefficients(ta);const i=ta.x.toFixed(4),t=ta.y.toFixed(4),e=ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function V2(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function G2(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Br(i){return i!==""}function eh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const W2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yc(i){return i.replace(W2,Y2)}const Z2=new Map;function Y2(i,t){let e=Me[t];if(e===void 0){const n=Z2.get(t);if(n!==void 0)e=Me[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yc(e)}const q2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ih(i){return i.replace(q2,$2)}function $2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function K2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Vh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ei&&(t="SHADOWMAP_TYPE_VSM"),t}function j2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case pr:case mr:t="ENVMAP_TYPE_CUBE";break;case ka:t="ENVMAP_TYPE_CUBE_UV";break}return t}function J2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case mr:t="ENVMAP_MODE_REFRACTION";break}return t}function Q2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wh:t="ENVMAP_BLENDING_MULTIPLY";break;case Xp:t="ENVMAP_BLENDING_MIX";break;case Hp:t="ENVMAP_BLENDING_ADD";break}return t}function t_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function e_(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=K2(e),d=j2(e),u=J2(e),h=Q2(e),f=t_(e),m=H2(e),g=V2(r),_=s.createProgram();let x,p,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Br).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Br).join(`
`),p.length>0&&(p+=`
`)):(x=[sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),p=[sh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ji?"#define TONE_MAPPING":"",e.toneMapping!==Ji?Me.tonemapping_pars_fragment:"",e.toneMapping!==Ji?O2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,B2("linearToOutputTexel",e.outputColorSpace),X2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Br).join(`
`)),o=Yc(o),o=eh(o,e),o=nh(o,e),a=Yc(a),a=eh(a,e),a=nh(a,e),o=ih(o),a=ih(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,x=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const A=w+x+o,b=w+p+a,U=Ju(s,s.VERTEX_SHADER,A),D=Ju(s,s.FRAGMENT_SHADER,b);s.attachShader(_,U),s.attachShader(_,D),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function k(I){if(i.debug.checkShaderErrors){const W=s.getProgramInfoLog(_).trim(),N=s.getShaderInfoLog(U).trim(),q=s.getShaderInfoLog(D).trim();let Z=!0,J=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,U,D);else{const it=th(s,U,"vertex"),st=th(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+it+`
`+st)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(N===""||q==="")&&(J=!1);J&&(I.diagnostics={runnable:Z,programLog:W,vertexShader:{log:N,prefix:x},fragmentShader:{log:q,prefix:p}})}s.deleteShader(U),s.deleteShader(D),T=new ma(s,_),v=G2(s,_)}let T;this.getUniforms=function(){return T===void 0&&k(this),T};let v;this.getAttributes=function(){return v===void 0&&k(this),v};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,z2)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U2++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=U,this.fragmentShader=D,this}let n_=0;class i_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new s_(t),e.set(t,n)),n}}class s_{constructor(t){this.id=n_++,this.code=t,this.usedTimes=0}}function r_(i,t,e,n,s,r,o){const a=new md,c=new i_,d=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(v){return d.add(v),v===0?"uv":`uv${v}`}function x(v,y,I,W,N){const q=W.fog,Z=N.geometry,J=v.isMeshStandardMaterial?W.environment:null,it=(v.isMeshStandardMaterial?e:t).get(v.envMap||J),st=it&&it.mapping===ka?it.image.height:null,bt=g[v.type];v.precision!==null&&(m=s.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));const Bt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,yt=Bt!==void 0?Bt.length:0;let Nt=0;Z.morphAttributes.position!==void 0&&(Nt=1),Z.morphAttributes.normal!==void 0&&(Nt=2),Z.morphAttributes.color!==void 0&&(Nt=3);let he,gt,Et,Ot;if(bt){const vt=ui[bt];he=vt.vertexShader,gt=vt.fragmentShader}else he=v.vertexShader,gt=v.fragmentShader,c.update(v),Et=c.getVertexShaderID(v),Ot=c.getFragmentShaderID(v);const Dt=i.getRenderTarget(),Pt=i.state.buffers.depth.getReversed(),Wt=N.isInstancedMesh===!0,Ht=N.isBatchedMesh===!0,nt=!!v.map,be=!!v.matcap,ge=!!it,H=!!v.aoMap,Oe=!!v.lightMap,xt=!!v.bumpMap,_t=!!v.normalMap,ht=!!v.displacementMap,It=!!v.emissiveMap,pt=!!v.metalnessMap,L=!!v.roughnessMap,S=v.anisotropy>0,Q=v.clearcoat>0,dt=v.dispersion>0,ct=v.iridescence>0,ut=v.sheen>0,$t=v.transmission>0,zt=S&&!!v.anisotropyMap,O=Q&&!!v.clearcoatMap,l=Q&&!!v.clearcoatNormalMap,M=Q&&!!v.clearcoatRoughnessMap,E=ct&&!!v.iridescenceMap,B=ct&&!!v.iridescenceThicknessMap,V=ut&&!!v.sheenColorMap,$=ut&&!!v.sheenRoughnessMap,j=!!v.specularMap,lt=!!v.specularColorMap,ft=!!v.specularIntensityMap,z=$t&&!!v.transmissionMap,St=$t&&!!v.thicknessMap,rt=!!v.gradientMap,mt=!!v.alphaMap,R=v.alphaTest>0,P=!!v.alphaHash,Y=!!v.extensions;let K=Ji;v.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(K=i.toneMapping);const G={shaderID:bt,shaderType:v.type,shaderName:v.name,vertexShader:he,fragmentShader:gt,defines:v.defines,customVertexShaderID:Et,customFragmentShaderID:Ot,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,batching:Ht,batchingColor:Ht&&N._colorsTexture!==null,instancing:Wt,instancingColor:Wt&&N.instanceColor!==null,instancingMorph:Wt&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:gr,alphaToCoverage:!!v.alphaToCoverage,map:nt,matcap:be,envMap:ge,envMapMode:ge&&it.mapping,envMapCubeUVHeight:st,aoMap:H,lightMap:Oe,bumpMap:xt,normalMap:_t,displacementMap:f&&ht,emissiveMap:It,normalMapObjectSpace:_t&&v.normalMapType===Jp,normalMapTangentSpace:_t&&v.normalMapType===rf,metalnessMap:pt,roughnessMap:L,anisotropy:S,anisotropyMap:zt,clearcoat:Q,clearcoatMap:O,clearcoatNormalMap:l,clearcoatRoughnessMap:M,dispersion:dt,iridescence:ct,iridescenceMap:E,iridescenceThicknessMap:B,sheen:ut,sheenColorMap:V,sheenRoughnessMap:$,specularMap:j,specularColorMap:lt,specularIntensityMap:ft,transmission:$t,transmissionMap:z,thicknessMap:St,gradientMap:rt,opaque:v.transparent===!1&&v.blending===or&&v.alphaToCoverage===!1,alphaMap:mt,alphaTest:R,alphaHash:P,combine:v.combine,mapUv:nt&&_(v.map.channel),aoMapUv:H&&_(v.aoMap.channel),lightMapUv:Oe&&_(v.lightMap.channel),bumpMapUv:xt&&_(v.bumpMap.channel),normalMapUv:_t&&_(v.normalMap.channel),displacementMapUv:ht&&_(v.displacementMap.channel),emissiveMapUv:It&&_(v.emissiveMap.channel),metalnessMapUv:pt&&_(v.metalnessMap.channel),roughnessMapUv:L&&_(v.roughnessMap.channel),anisotropyMapUv:zt&&_(v.anisotropyMap.channel),clearcoatMapUv:O&&_(v.clearcoatMap.channel),clearcoatNormalMapUv:l&&_(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:M&&_(v.clearcoatRoughnessMap.channel),iridescenceMapUv:E&&_(v.iridescenceMap.channel),iridescenceThicknessMapUv:B&&_(v.iridescenceThicknessMap.channel),sheenColorMapUv:V&&_(v.sheenColorMap.channel),sheenRoughnessMapUv:$&&_(v.sheenRoughnessMap.channel),specularMapUv:j&&_(v.specularMap.channel),specularColorMapUv:lt&&_(v.specularColorMap.channel),specularIntensityMapUv:ft&&_(v.specularIntensityMap.channel),transmissionMapUv:z&&_(v.transmissionMap.channel),thicknessMapUv:St&&_(v.thicknessMap.channel),alphaMapUv:mt&&_(v.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(_t||S),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!Z.attributes.uv&&(nt||mt),fog:!!q,useFog:v.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Pt,skinning:N.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Nt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:K,decodeVideoTexture:nt&&v.map.isVideoTexture===!0&&ze.getTransfer(v.map.colorSpace)===He,decodeVideoTextureEmissive:It&&v.emissiveMap.isVideoTexture===!0&&ze.getTransfer(v.emissiveMap.colorSpace)===He,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===An,flipSided:v.side===wn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Y&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Y&&v.extensions.multiDraw===!0||Ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return G.vertexUv1s=d.has(1),G.vertexUv2s=d.has(2),G.vertexUv3s=d.has(3),d.clear(),G}function p(v){const y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(const I in v.defines)y.push(I),y.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(w(y,v),A(y,v),y.push(i.outputColorSpace)),y.push(v.customProgramCacheKey),y.join()}function w(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapCubeUVHeight),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.morphAttributeCount),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbes),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function A(v,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),v.push(a.mask)}function b(v){const y=g[v.type];let I;if(y){const W=ui[y];I=G0.clone(W.uniforms)}else I=v.uniforms;return I}function U(v,y){let I;for(let W=0,N=u.length;W<N;W++){const q=u[W];if(q.cacheKey===y){I=q,++I.usedTimes;break}}return I===void 0&&(I=new e_(i,y,v,r),u.push(I)),I}function D(v){if(--v.usedTimes===0){const y=u.indexOf(v);u[y]=u[u.length-1],u.pop(),v.destroy()}}function k(v){c.remove(v)}function T(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:b,acquireProgram:U,releaseProgram:D,releaseShaderCache:k,programs:u,dispose:T}}function o_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function a_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function rh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function oh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,m,g,_,x){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:m,groupOrder:g,renderOrder:h.renderOrder,z:_,group:x},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=m,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=x),t++,p}function a(h,f,m,g,_,x){const p=o(h,f,m,g,_,x);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):e.push(p)}function c(h,f,m,g,_,x){const p=o(h,f,m,g,_,x);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function d(h,f){e.length>1&&e.sort(h||a_),n.length>1&&n.sort(f||rh),s.length>1&&s.sort(f||rh)}function u(){for(let h=t,f=i.length;h<f;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:d}}function l_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new oh,i.set(n,[o])):s>=r.length?(o=new oh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function c_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new ae};break;case"SpotLight":e={position:new F,direction:new F,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function d_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let u_=0;function h_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function f_(i){const t=new c_,e=d_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new F);const s=new F,r=new Ge,o=new Ge;function a(d){let u=0,h=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let m=0,g=0,_=0,x=0,p=0,w=0,A=0,b=0,U=0,D=0,k=0;d.sort(h_);for(let v=0,y=d.length;v<y;v++){const I=d[v],W=I.color,N=I.intensity,q=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=W.r*N,h+=W.g*N,f+=W.b*N;else if(I.isLightProbe){for(let J=0;J<9;J++)n.probe[J].addScaledVector(I.sh.coefficients[J],N);k++}else if(I.isDirectionalLight){const J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const it=I.shadow,st=e.get(I);st.shadowIntensity=it.intensity,st.shadowBias=it.bias,st.shadowNormalBias=it.normalBias,st.shadowRadius=it.radius,st.shadowMapSize=it.mapSize,n.directionalShadow[m]=st,n.directionalShadowMap[m]=Z,n.directionalShadowMatrix[m]=I.shadow.matrix,w++}n.directional[m]=J,m++}else if(I.isSpotLight){const J=t.get(I);J.position.setFromMatrixPosition(I.matrixWorld),J.color.copy(W).multiplyScalar(N),J.distance=q,J.coneCos=Math.cos(I.angle),J.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),J.decay=I.decay,n.spot[_]=J;const it=I.shadow;if(I.map&&(n.spotLightMap[U]=I.map,U++,it.updateMatrices(I),I.castShadow&&D++),n.spotLightMatrix[_]=it.matrix,I.castShadow){const st=e.get(I);st.shadowIntensity=it.intensity,st.shadowBias=it.bias,st.shadowNormalBias=it.normalBias,st.shadowRadius=it.radius,st.shadowMapSize=it.mapSize,n.spotShadow[_]=st,n.spotShadowMap[_]=Z,b++}_++}else if(I.isRectAreaLight){const J=t.get(I);J.color.copy(W).multiplyScalar(N),J.halfWidth.set(I.width*.5,0,0),J.halfHeight.set(0,I.height*.5,0),n.rectArea[x]=J,x++}else if(I.isPointLight){const J=t.get(I);if(J.color.copy(I.color).multiplyScalar(I.intensity),J.distance=I.distance,J.decay=I.decay,I.castShadow){const it=I.shadow,st=e.get(I);st.shadowIntensity=it.intensity,st.shadowBias=it.bias,st.shadowNormalBias=it.normalBias,st.shadowRadius=it.radius,st.shadowMapSize=it.mapSize,st.shadowCameraNear=it.camera.near,st.shadowCameraFar=it.camera.far,n.pointShadow[g]=st,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=I.shadow.matrix,A++}n.point[g]=J,g++}else if(I.isHemisphereLight){const J=t.get(I);J.skyColor.copy(I.color).multiplyScalar(N),J.groundColor.copy(I.groundColor).multiplyScalar(N),n.hemi[p]=J,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const T=n.hash;(T.directionalLength!==m||T.pointLength!==g||T.spotLength!==_||T.rectAreaLength!==x||T.hemiLength!==p||T.numDirectionalShadows!==w||T.numPointShadows!==A||T.numSpotShadows!==b||T.numSpotMaps!==U||T.numLightProbes!==k)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=x,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=b+U-D,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=k,T.directionalLength=m,T.pointLength=g,T.spotLength=_,T.rectAreaLength=x,T.hemiLength=p,T.numDirectionalShadows=w,T.numPointShadows=A,T.numSpotShadows=b,T.numSpotMaps=U,T.numLightProbes=k,n.version=u_++)}function c(d,u){let h=0,f=0,m=0,g=0,_=0;const x=u.matrixWorldInverse;for(let p=0,w=d.length;p<w;p++){const A=d[p];if(A.isDirectionalLight){const b=n.directional[h];b.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),h++}else if(A.isSpotLight){const b=n.spot[m];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(x),b.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(x),m++}else if(A.isRectAreaLight){const b=n.rectArea[g];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(x),o.identity(),r.copy(A.matrixWorld),r.premultiply(x),o.extractRotation(r),b.halfWidth.set(A.width*.5,0,0),b.halfHeight.set(0,A.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(A.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(A.matrixWorld),b.position.applyMatrix4(x),f++}else if(A.isHemisphereLight){const b=n.hemi[_];b.direction.setFromMatrixPosition(A.matrixWorld),b.direction.transformDirection(x),_++}}}return{setup:a,setupView:c,state:n}}function ah(i){const t=new f_(i),e=[],n=[];function s(u){d.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function c(u){t.setupView(e,u)}const d={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:d,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function p_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new ah(i),t.set(s,[a])):r>=o.length?(a=new ah(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const m_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,g_=`uniform sampler2D shadow_pass;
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
}`;function x_(i,t,e){let n=new xd;const s=new Ft,r=new Ft,o=new Ve,a=new Um({depthPacking:jp}),c=new Fm,d={},u=e.maxTextureSize,h={[es]:wn,[wn]:es,[An]:An},f=new ns({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:m_,fragmentShader:g_}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const g=new cn;g.setAttribute("position",new Yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new _e(g,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vh;let p=this.type;this.render=function(D,k,T){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||D.length===0)return;const v=i.getRenderTarget(),y=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),W=i.state;W.setBlending(ji),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const N=p!==Ei&&this.type===Ei,q=p===Ei&&this.type!==Ei;for(let Z=0,J=D.length;Z<J;Z++){const it=D[Z],st=it.shadow;if(st===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(st.autoUpdate===!1&&st.needsUpdate===!1)continue;s.copy(st.mapSize);const bt=st.getFrameExtents();if(s.multiply(bt),r.copy(st.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/bt.x),s.x=r.x*bt.x,st.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/bt.y),s.y=r.y*bt.y,st.mapSize.y=r.y)),st.map===null||N===!0||q===!0){const yt=this.type!==Ei?{minFilter:ai,magFilter:ai}:{};st.map!==null&&st.map.dispose(),st.map=new Is(s.x,s.y,yt),st.map.texture.name=it.name+".shadowMap",st.camera.updateProjectionMatrix()}i.setRenderTarget(st.map),i.clear();const Bt=st.getViewportCount();for(let yt=0;yt<Bt;yt++){const Nt=st.getViewport(yt);o.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),W.viewport(o),st.updateMatrices(it,yt),n=st.getFrustum(),b(k,T,st.camera,it,this.type)}st.isPointLightShadow!==!0&&this.type===Ei&&w(st,T),st.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(v,y,I)};function w(D,k){const T=t.update(_);f.defines.VSM_SAMPLES!==D.blurSamples&&(f.defines.VSM_SAMPLES=D.blurSamples,m.defines.VSM_SAMPLES=D.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Is(s.x,s.y)),f.uniforms.shadow_pass.value=D.map.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(k,null,T,f,_,null),m.uniforms.shadow_pass.value=D.mapPass.texture,m.uniforms.resolution.value=D.mapSize,m.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(k,null,T,m,_,null)}function A(D,k,T,v){let y=null;const I=T.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(I!==void 0)y=I;else if(y=T.isPointLight===!0?c:a,i.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){const W=y.uuid,N=k.uuid;let q=d[W];q===void 0&&(q={},d[W]=q);let Z=q[N];Z===void 0&&(Z=y.clone(),q[N]=Z,k.addEventListener("dispose",U)),y=Z}if(y.visible=k.visible,y.wireframe=k.wireframe,v===Ei?y.side=k.shadowSide!==null?k.shadowSide:k.side:y.side=k.shadowSide!==null?k.shadowSide:h[k.side],y.alphaMap=k.alphaMap,y.alphaTest=k.alphaTest,y.map=k.map,y.clipShadows=k.clipShadows,y.clippingPlanes=k.clippingPlanes,y.clipIntersection=k.clipIntersection,y.displacementMap=k.displacementMap,y.displacementScale=k.displacementScale,y.displacementBias=k.displacementBias,y.wireframeLinewidth=k.wireframeLinewidth,y.linewidth=k.linewidth,T.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const W=i.properties.get(y);W.light=T}return y}function b(D,k,T,v,y){if(D.visible===!1)return;if(D.layers.test(k.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&y===Ei)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,D.matrixWorld);const N=t.update(D),q=D.material;if(Array.isArray(q)){const Z=N.groups;for(let J=0,it=Z.length;J<it;J++){const st=Z[J],bt=q[st.materialIndex];if(bt&&bt.visible){const Bt=A(D,bt,v,y);D.onBeforeShadow(i,D,k,T,N,Bt,st),i.renderBufferDirect(T,null,N,Bt,D,st),D.onAfterShadow(i,D,k,T,N,Bt,st)}}}else if(q.visible){const Z=A(D,q,v,y);D.onBeforeShadow(i,D,k,T,N,Z,null),i.renderBufferDirect(T,null,N,Z,D,null),D.onAfterShadow(i,D,k,T,N,Z,null)}}const W=D.children;for(let N=0,q=W.length;N<q;N++)b(W[N],k,T,v,y)}function U(D){D.target.removeEventListener("dispose",U);for(const T in d){const v=d[T],y=D.target.uuid;y in v&&(v[y].dispose(),delete v[y])}}}const __={[oc]:ac,[lc]:uc,[cc]:hc,[fr]:dc,[ac]:oc,[uc]:lc,[hc]:cc,[dc]:fr};function v_(i,t){function e(){let z=!1;const St=new Ve;let rt=null;const mt=new Ve(0,0,0,0);return{setMask:function(R){rt!==R&&!z&&(i.colorMask(R,R,R,R),rt=R)},setLocked:function(R){z=R},setClear:function(R,P,Y,K,G){G===!0&&(R*=K,P*=K,Y*=K),St.set(R,P,Y,K),mt.equals(St)===!1&&(i.clearColor(R,P,Y,K),mt.copy(St))},reset:function(){z=!1,rt=null,mt.set(-1,0,0,0)}}}function n(){let z=!1,St=!1,rt=null,mt=null,R=null;return{setReversed:function(P){if(St!==P){const Y=t.get("EXT_clip_control");P?Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.ZERO_TO_ONE_EXT):Y.clipControlEXT(Y.LOWER_LEFT_EXT,Y.NEGATIVE_ONE_TO_ONE_EXT),St=P;const K=R;R=null,this.setClear(K)}},getReversed:function(){return St},setTest:function(P){P?Dt(i.DEPTH_TEST):Pt(i.DEPTH_TEST)},setMask:function(P){rt!==P&&!z&&(i.depthMask(P),rt=P)},setFunc:function(P){if(St&&(P=__[P]),mt!==P){switch(P){case oc:i.depthFunc(i.NEVER);break;case ac:i.depthFunc(i.ALWAYS);break;case lc:i.depthFunc(i.LESS);break;case fr:i.depthFunc(i.LEQUAL);break;case cc:i.depthFunc(i.EQUAL);break;case dc:i.depthFunc(i.GEQUAL);break;case uc:i.depthFunc(i.GREATER);break;case hc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=P}},setLocked:function(P){z=P},setClear:function(P){R!==P&&(St&&(P=1-P),i.clearDepth(P),R=P)},reset:function(){z=!1,rt=null,mt=null,R=null,St=!1}}}function s(){let z=!1,St=null,rt=null,mt=null,R=null,P=null,Y=null,K=null,G=null;return{setTest:function(vt){z||(vt?Dt(i.STENCIL_TEST):Pt(i.STENCIL_TEST))},setMask:function(vt){St!==vt&&!z&&(i.stencilMask(vt),St=vt)},setFunc:function(vt,Ut,Ct){(rt!==vt||mt!==Ut||R!==Ct)&&(i.stencilFunc(vt,Ut,Ct),rt=vt,mt=Ut,R=Ct)},setOp:function(vt,Ut,Ct){(P!==vt||Y!==Ut||K!==Ct)&&(i.stencilOp(vt,Ut,Ct),P=vt,Y=Ut,K=Ct)},setLocked:function(vt){z=vt},setClear:function(vt){G!==vt&&(i.clearStencil(vt),G=vt)},reset:function(){z=!1,St=null,rt=null,mt=null,R=null,P=null,Y=null,K=null,G=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,d=new WeakMap;let u={},h={},f=new WeakMap,m=[],g=null,_=!1,x=null,p=null,w=null,A=null,b=null,U=null,D=null,k=new ae(0,0,0),T=0,v=!1,y=null,I=null,W=null,N=null,q=null;const Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let J=!1,it=0;const st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(st)[1]),J=it>=1):st.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),J=it>=2);let bt=null,Bt={};const yt=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),he=new Ve().fromArray(yt),gt=new Ve().fromArray(Nt);function Et(z,St,rt,mt){const R=new Uint8Array(4),P=i.createTexture();i.bindTexture(z,P),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Y=0;Y<rt;Y++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,R):i.texImage2D(St+Y,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,R);return P}const Ot={};Ot[i.TEXTURE_2D]=Et(i.TEXTURE_2D,i.TEXTURE_2D,1),Ot[i.TEXTURE_CUBE_MAP]=Et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ot[i.TEXTURE_2D_ARRAY]=Et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ot[i.TEXTURE_3D]=Et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Dt(i.DEPTH_TEST),o.setFunc(fr),xt(!1),_t($d),Dt(i.CULL_FACE),H(ji);function Dt(z){u[z]!==!0&&(i.enable(z),u[z]=!0)}function Pt(z){u[z]!==!1&&(i.disable(z),u[z]=!1)}function Wt(z,St){return h[z]!==St?(i.bindFramebuffer(z,St),h[z]=St,z===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=St),z===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=St),!0):!1}function Ht(z,St){let rt=m,mt=!1;if(z){rt=f.get(St),rt===void 0&&(rt=[],f.set(St,rt));const R=z.textures;if(rt.length!==R.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let P=0,Y=R.length;P<Y;P++)rt[P]=i.COLOR_ATTACHMENT0+P;rt.length=R.length,mt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,mt=!0);mt&&i.drawBuffers(rt)}function nt(z){return g!==z?(i.useProgram(z),g=z,!0):!1}const be={[xs]:i.FUNC_ADD,[wp]:i.FUNC_SUBTRACT,[Ep]:i.FUNC_REVERSE_SUBTRACT};be[Tp]=i.MIN,be[Ap]=i.MAX;const ge={[Rp]:i.ZERO,[Cp]:i.ONE,[Pp]:i.SRC_COLOR,[sc]:i.SRC_ALPHA,[Up]:i.SRC_ALPHA_SATURATE,[Ip]:i.DST_COLOR,[kp]:i.DST_ALPHA,[Lp]:i.ONE_MINUS_SRC_COLOR,[rc]:i.ONE_MINUS_SRC_ALPHA,[zp]:i.ONE_MINUS_DST_COLOR,[Dp]:i.ONE_MINUS_DST_ALPHA,[Fp]:i.CONSTANT_COLOR,[Np]:i.ONE_MINUS_CONSTANT_COLOR,[Bp]:i.CONSTANT_ALPHA,[Op]:i.ONE_MINUS_CONSTANT_ALPHA};function H(z,St,rt,mt,R,P,Y,K,G,vt){if(z===ji){_===!0&&(Pt(i.BLEND),_=!1);return}if(_===!1&&(Dt(i.BLEND),_=!0),z!==Mp){if(z!==x||vt!==v){if((p!==xs||b!==xs)&&(i.blendEquation(i.FUNC_ADD),p=xs,b=xs),vt)switch(z){case or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ic:i.blendFunc(i.ONE,i.ONE);break;case Kd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ic:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Kd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}w=null,A=null,U=null,D=null,k.set(0,0,0),T=0,x=z,v=vt}return}R=R||St,P=P||rt,Y=Y||mt,(St!==p||R!==b)&&(i.blendEquationSeparate(be[St],be[R]),p=St,b=R),(rt!==w||mt!==A||P!==U||Y!==D)&&(i.blendFuncSeparate(ge[rt],ge[mt],ge[P],ge[Y]),w=rt,A=mt,U=P,D=Y),(K.equals(k)===!1||G!==T)&&(i.blendColor(K.r,K.g,K.b,G),k.copy(K),T=G),x=z,v=!1}function Oe(z,St){z.side===An?Pt(i.CULL_FACE):Dt(i.CULL_FACE);let rt=z.side===wn;St&&(rt=!rt),xt(rt),z.blending===or&&z.transparent===!1?H(ji):H(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const mt=z.stencilWrite;a.setTest(mt),mt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),It(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Dt(i.SAMPLE_ALPHA_TO_COVERAGE):Pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(z){y!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),y=z)}function _t(z){z!==bp?(Dt(i.CULL_FACE),z!==I&&(z===$d?i.cullFace(i.BACK):z===Sp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pt(i.CULL_FACE),I=z}function ht(z){z!==W&&(J&&i.lineWidth(z),W=z)}function It(z,St,rt){z?(Dt(i.POLYGON_OFFSET_FILL),(N!==St||q!==rt)&&(i.polygonOffset(St,rt),N=St,q=rt)):Pt(i.POLYGON_OFFSET_FILL)}function pt(z){z?Dt(i.SCISSOR_TEST):Pt(i.SCISSOR_TEST)}function L(z){z===void 0&&(z=i.TEXTURE0+Z-1),bt!==z&&(i.activeTexture(z),bt=z)}function S(z,St,rt){rt===void 0&&(bt===null?rt=i.TEXTURE0+Z-1:rt=bt);let mt=Bt[rt];mt===void 0&&(mt={type:void 0,texture:void 0},Bt[rt]=mt),(mt.type!==z||mt.texture!==St)&&(bt!==rt&&(i.activeTexture(rt),bt=rt),i.bindTexture(z,St||Ot[z]),mt.type=z,mt.texture=St)}function Q(){const z=Bt[bt];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function dt(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ct(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ut(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function $t(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function O(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function l(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function M(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function E(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function B(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function V(z){he.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),he.copy(z))}function $(z){gt.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),gt.copy(z))}function j(z,St){let rt=d.get(St);rt===void 0&&(rt=new WeakMap,d.set(St,rt));let mt=rt.get(z);mt===void 0&&(mt=i.getUniformBlockIndex(St,z.name),rt.set(z,mt))}function lt(z,St){const mt=d.get(St).get(z);c.get(St)!==mt&&(i.uniformBlockBinding(St,mt,z.__bindingPointIndex),c.set(St,mt))}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},bt=null,Bt={},h={},f=new WeakMap,m=[],g=null,_=!1,x=null,p=null,w=null,A=null,b=null,U=null,D=null,k=new ae(0,0,0),T=0,v=!1,y=null,I=null,W=null,N=null,q=null,he.set(0,0,i.canvas.width,i.canvas.height),gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Dt,disable:Pt,bindFramebuffer:Wt,drawBuffers:Ht,useProgram:nt,setBlending:H,setMaterial:Oe,setFlipSided:xt,setCullFace:_t,setLineWidth:ht,setPolygonOffset:It,setScissorTest:pt,activeTexture:L,bindTexture:S,unbindTexture:Q,compressedTexImage2D:dt,compressedTexImage3D:ct,texImage2D:E,texImage3D:B,updateUBOMapping:j,uniformBlockBinding:lt,texStorage2D:l,texStorage3D:M,texSubImage2D:ut,texSubImage3D:$t,compressedTexSubImage2D:zt,compressedTexSubImage3D:O,scissor:V,viewport:$,reset:ft}}function y_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Ft,u=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,S){return m?new OffscreenCanvas(L,S):no("canvas")}function _(L,S,Q){let dt=1;const ct=pt(L);if((ct.width>Q||ct.height>Q)&&(dt=Q/Math.max(ct.width,ct.height)),dt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ut=Math.floor(dt*ct.width),$t=Math.floor(dt*ct.height);h===void 0&&(h=g(ut,$t));const zt=S?g(ut,$t):h;return zt.width=ut,zt.height=$t,zt.getContext("2d").drawImage(L,0,0,ut,$t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+ut+"x"+$t+")."),zt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),L;return L}function x(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(L,S,Q,dt,ct=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ut=S;if(S===i.RED&&(Q===i.FLOAT&&(ut=i.R32F),Q===i.HALF_FLOAT&&(ut=i.R16F),Q===i.UNSIGNED_BYTE&&(ut=i.R8)),S===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ut=i.R8UI),Q===i.UNSIGNED_SHORT&&(ut=i.R16UI),Q===i.UNSIGNED_INT&&(ut=i.R32UI),Q===i.BYTE&&(ut=i.R8I),Q===i.SHORT&&(ut=i.R16I),Q===i.INT&&(ut=i.R32I)),S===i.RG&&(Q===i.FLOAT&&(ut=i.RG32F),Q===i.HALF_FLOAT&&(ut=i.RG16F),Q===i.UNSIGNED_BYTE&&(ut=i.RG8)),S===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ut=i.RG8UI),Q===i.UNSIGNED_SHORT&&(ut=i.RG16UI),Q===i.UNSIGNED_INT&&(ut=i.RG32UI),Q===i.BYTE&&(ut=i.RG8I),Q===i.SHORT&&(ut=i.RG16I),Q===i.INT&&(ut=i.RG32I)),S===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),Q===i.UNSIGNED_INT&&(ut=i.RGB32UI),Q===i.BYTE&&(ut=i.RGB8I),Q===i.SHORT&&(ut=i.RGB16I),Q===i.INT&&(ut=i.RGB32I)),S===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),Q===i.UNSIGNED_INT&&(ut=i.RGBA32UI),Q===i.BYTE&&(ut=i.RGBA8I),Q===i.SHORT&&(ut=i.RGBA16I),Q===i.INT&&(ut=i.RGBA32I)),S===i.RGB&&Q===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),S===i.RGBA){const $t=ct?ba:ze.getTransfer(dt);Q===i.FLOAT&&(ut=i.RGBA32F),Q===i.HALF_FLOAT&&(ut=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(ut=$t===He?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function b(L,S){let Q;return L?S===null||S===Ds||S===Jr?Q=i.DEPTH24_STENCIL8:S===Ri?Q=i.DEPTH32F_STENCIL8:S===jr&&(Q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ds||S===Jr?Q=i.DEPTH_COMPONENT24:S===Ri?Q=i.DEPTH_COMPONENT32F:S===jr&&(Q=i.DEPTH_COMPONENT16),Q}function U(L,S){return x(L)===!0||L.isFramebufferTexture&&L.minFilter!==ai&&L.minFilter!==fn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function D(L){const S=L.target;S.removeEventListener("dispose",D),T(S),S.isVideoTexture&&u.delete(S)}function k(L){const S=L.target;S.removeEventListener("dispose",k),y(S)}function T(L){const S=n.get(L);if(S.__webglInit===void 0)return;const Q=L.source,dt=f.get(Q);if(dt){const ct=dt[S.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&v(L),Object.keys(dt).length===0&&f.delete(Q)}n.remove(L)}function v(L){const S=n.get(L);i.deleteTexture(S.__webglTexture);const Q=L.source,dt=f.get(Q);delete dt[S.__cacheKey],o.memory.textures--}function y(L){const S=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(S.__webglFramebuffer[dt]))for(let ct=0;ct<S.__webglFramebuffer[dt].length;ct++)i.deleteFramebuffer(S.__webglFramebuffer[dt][ct]);else i.deleteFramebuffer(S.__webglFramebuffer[dt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[dt])}else{if(Array.isArray(S.__webglFramebuffer))for(let dt=0;dt<S.__webglFramebuffer.length;dt++)i.deleteFramebuffer(S.__webglFramebuffer[dt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let dt=0;dt<S.__webglColorRenderbuffer.length;dt++)S.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[dt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const Q=L.textures;for(let dt=0,ct=Q.length;dt<ct;dt++){const ut=n.get(Q[dt]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),o.memory.textures--),n.remove(Q[dt])}n.remove(L)}let I=0;function W(){I=0}function N(){const L=I;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),I+=1,L}function q(L){const S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function Z(L,S){const Q=n.get(L);if(L.isVideoTexture&&ht(L),L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){const dt=L.image;if(dt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{gt(Q,L,S);return}}e.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+S)}function J(L,S){const Q=n.get(L);if(L.version>0&&Q.__version!==L.version){gt(Q,L,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+S)}function it(L,S){const Q=n.get(L);if(L.version>0&&Q.__version!==L.version){gt(Q,L,S);return}e.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+S)}function st(L,S){const Q=n.get(L);if(L.version>0&&Q.__version!==L.version){Et(Q,L,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+S)}const bt={[$r]:i.REPEAT,[zn]:i.CLAMP_TO_EDGE,[Kr]:i.MIRRORED_REPEAT},Bt={[ai]:i.NEAREST,[$p]:i.NEAREST_MIPMAP_NEAREST,[yo]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[Ya]:i.LINEAR_MIPMAP_NEAREST,[Ss]:i.LINEAR_MIPMAP_LINEAR},yt={[Qp]:i.NEVER,[r0]:i.ALWAYS,[t0]:i.LESS,[of]:i.LEQUAL,[e0]:i.EQUAL,[s0]:i.GEQUAL,[n0]:i.GREATER,[i0]:i.NOTEQUAL};function Nt(L,S){if(S.type===Ri&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===fn||S.magFilter===Ya||S.magFilter===yo||S.magFilter===Ss||S.minFilter===fn||S.minFilter===Ya||S.minFilter===yo||S.minFilter===Ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,bt[S.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,bt[S.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,bt[S.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Bt[S.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Bt[S.minFilter]),S.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,yt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ai||S.minFilter!==yo&&S.minFilter!==Ss||S.type===Ri&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function he(L,S){let Q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",D));const dt=S.source;let ct=f.get(dt);ct===void 0&&(ct={},f.set(dt,ct));const ut=q(S);if(ut!==L.__cacheKey){ct[ut]===void 0&&(ct[ut]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ct[ut].usedTimes++;const $t=ct[L.__cacheKey];$t!==void 0&&(ct[L.__cacheKey].usedTimes--,$t.usedTimes===0&&v(S)),L.__cacheKey=ut,L.__webglTexture=ct[ut].texture}return Q}function gt(L,S,Q){let dt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(dt=i.TEXTURE_3D);const ct=he(L,S),ut=S.source;e.bindTexture(dt,L.__webglTexture,i.TEXTURE0+Q);const $t=n.get(ut);if(ut.version!==$t.__version||ct===!0){e.activeTexture(i.TEXTURE0+Q);const zt=ze.getPrimaries(ze.workingColorSpace),O=S.colorSpace===Yi?null:ze.getPrimaries(S.colorSpace),l=S.colorSpace===Yi||zt===O?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,l);let M=_(S.image,!1,s.maxTextureSize);M=It(S,M);const E=r.convert(S.format,S.colorSpace),B=r.convert(S.type);let V=A(S.internalFormat,E,B,S.colorSpace,S.isVideoTexture);Nt(dt,S);let $;const j=S.mipmaps,lt=S.isVideoTexture!==!0,ft=$t.__version===void 0||ct===!0,z=ut.dataReady,St=U(S,M);if(S.isDepthTexture)V=b(S.format===to,S.type),ft&&(lt?e.texStorage2D(i.TEXTURE_2D,1,V,M.width,M.height):e.texImage2D(i.TEXTURE_2D,0,V,M.width,M.height,0,E,B,null));else if(S.isDataTexture)if(j.length>0){lt&&ft&&e.texStorage2D(i.TEXTURE_2D,St,V,j[0].width,j[0].height);for(let rt=0,mt=j.length;rt<mt;rt++)$=j[rt],lt?z&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,E,B,$.data):e.texImage2D(i.TEXTURE_2D,rt,V,$.width,$.height,0,E,B,$.data);S.generateMipmaps=!1}else lt?(ft&&e.texStorage2D(i.TEXTURE_2D,St,V,M.width,M.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,M.width,M.height,E,B,M.data)):e.texImage2D(i.TEXTURE_2D,0,V,M.width,M.height,0,E,B,M.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){lt&&ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,V,j[0].width,j[0].height,M.depth);for(let rt=0,mt=j.length;rt<mt;rt++)if($=j[rt],S.format!==si)if(E!==null)if(lt){if(z)if(S.layerUpdates.size>0){const R=Fu($.width,$.height,S.format,S.type);for(const P of S.layerUpdates){const Y=$.data.subarray(P*R/$.data.BYTES_PER_ELEMENT,(P+1)*R/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,P,$.width,$.height,1,E,Y)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,M.depth,E,$.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,rt,V,$.width,$.height,M.depth,0,$.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,rt,0,0,0,$.width,$.height,M.depth,E,B,$.data):e.texImage3D(i.TEXTURE_2D_ARRAY,rt,V,$.width,$.height,M.depth,0,E,B,$.data)}else{lt&&ft&&e.texStorage2D(i.TEXTURE_2D,St,V,j[0].width,j[0].height);for(let rt=0,mt=j.length;rt<mt;rt++)$=j[rt],S.format!==si?E!==null?lt?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,E,$.data):e.compressedTexImage2D(i.TEXTURE_2D,rt,V,$.width,$.height,0,$.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?z&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,$.width,$.height,E,B,$.data):e.texImage2D(i.TEXTURE_2D,rt,V,$.width,$.height,0,E,B,$.data)}else if(S.isDataArrayTexture)if(lt){if(ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,V,M.width,M.height,M.depth),z)if(S.layerUpdates.size>0){const rt=Fu(M.width,M.height,S.format,S.type);for(const mt of S.layerUpdates){const R=M.data.subarray(mt*rt/M.data.BYTES_PER_ELEMENT,(mt+1)*rt/M.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,M.width,M.height,1,E,B,R)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,M.width,M.height,M.depth,E,B,M.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,V,M.width,M.height,M.depth,0,E,B,M.data);else if(S.isData3DTexture)lt?(ft&&e.texStorage3D(i.TEXTURE_3D,St,V,M.width,M.height,M.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,M.width,M.height,M.depth,E,B,M.data)):e.texImage3D(i.TEXTURE_3D,0,V,M.width,M.height,M.depth,0,E,B,M.data);else if(S.isFramebufferTexture){if(ft)if(lt)e.texStorage2D(i.TEXTURE_2D,St,V,M.width,M.height);else{let rt=M.width,mt=M.height;for(let R=0;R<St;R++)e.texImage2D(i.TEXTURE_2D,R,V,rt,mt,0,E,B,null),rt>>=1,mt>>=1}}else if(j.length>0){if(lt&&ft){const rt=pt(j[0]);e.texStorage2D(i.TEXTURE_2D,St,V,rt.width,rt.height)}for(let rt=0,mt=j.length;rt<mt;rt++)$=j[rt],lt?z&&e.texSubImage2D(i.TEXTURE_2D,rt,0,0,E,B,$):e.texImage2D(i.TEXTURE_2D,rt,V,E,B,$);S.generateMipmaps=!1}else if(lt){if(ft){const rt=pt(M);e.texStorage2D(i.TEXTURE_2D,St,V,rt.width,rt.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,E,B,M)}else e.texImage2D(i.TEXTURE_2D,0,V,E,B,M);x(S)&&p(dt),$t.__version=ut.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Et(L,S,Q){if(S.image.length!==6)return;const dt=he(L,S),ct=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Q);const ut=n.get(ct);if(ct.version!==ut.__version||dt===!0){e.activeTexture(i.TEXTURE0+Q);const $t=ze.getPrimaries(ze.workingColorSpace),zt=S.colorSpace===Yi?null:ze.getPrimaries(S.colorSpace),O=S.colorSpace===Yi||$t===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);const l=S.isCompressedTexture||S.image[0].isCompressedTexture,M=S.image[0]&&S.image[0].isDataTexture,E=[];for(let mt=0;mt<6;mt++)!l&&!M?E[mt]=_(S.image[mt],!0,s.maxCubemapSize):E[mt]=M?S.image[mt].image:S.image[mt],E[mt]=It(S,E[mt]);const B=E[0],V=r.convert(S.format,S.colorSpace),$=r.convert(S.type),j=A(S.internalFormat,V,$,S.colorSpace),lt=S.isVideoTexture!==!0,ft=ut.__version===void 0||dt===!0,z=ct.dataReady;let St=U(S,B);Nt(i.TEXTURE_CUBE_MAP,S);let rt;if(l){lt&&ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,j,B.width,B.height);for(let mt=0;mt<6;mt++){rt=E[mt].mipmaps;for(let R=0;R<rt.length;R++){const P=rt[R];S.format!==si?V!==null?lt?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,R,0,0,P.width,P.height,V,P.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,R,j,P.width,P.height,0,P.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,R,0,0,P.width,P.height,V,$,P.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,R,j,P.width,P.height,0,V,$,P.data)}}}else{if(rt=S.mipmaps,lt&&ft){rt.length>0&&St++;const mt=pt(E[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,j,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(M){lt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,E[mt].width,E[mt].height,V,$,E[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,j,E[mt].width,E[mt].height,0,V,$,E[mt].data);for(let R=0;R<rt.length;R++){const Y=rt[R].image[mt].image;lt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,R+1,0,0,Y.width,Y.height,V,$,Y.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,R+1,j,Y.width,Y.height,0,V,$,Y.data)}}else{lt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,V,$,E[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,j,V,$,E[mt]);for(let R=0;R<rt.length;R++){const P=rt[R];lt?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,R+1,0,0,V,$,P.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,R+1,j,V,$,P.image[mt])}}}x(S)&&p(i.TEXTURE_CUBE_MAP),ut.__version=ct.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Ot(L,S,Q,dt,ct,ut){const $t=r.convert(Q.format,Q.colorSpace),zt=r.convert(Q.type),O=A(Q.internalFormat,$t,zt,Q.colorSpace),l=n.get(S),M=n.get(Q);if(M.__renderTarget=S,!l.__hasExternalTextures){const E=Math.max(1,S.width>>ut),B=Math.max(1,S.height>>ut);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,ut,O,E,B,S.depth,0,$t,zt,null):e.texImage2D(ct,ut,O,E,B,0,$t,zt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),_t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,ct,M.__webglTexture,0,xt(S)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,ct,M.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(L,S,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),S.depthBuffer){const dt=S.depthTexture,ct=dt&&dt.isDepthTexture?dt.type:null,ut=b(S.stencilBuffer,ct),$t=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=xt(S);_t(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,ut,S.width,S.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,ut,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ut,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,$t,i.RENDERBUFFER,L)}else{const dt=S.textures;for(let ct=0;ct<dt.length;ct++){const ut=dt[ct],$t=r.convert(ut.format,ut.colorSpace),zt=r.convert(ut.type),O=A(ut.internalFormat,$t,zt,ut.colorSpace),l=xt(S);Q&&_t(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,l,O,S.width,S.height):_t(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,l,O,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,O,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const dt=n.get(S.depthTexture);dt.__renderTarget=S,(!dt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z(S.depthTexture,0);const ct=dt.__webglTexture,ut=xt(S);if(S.depthTexture.format===Qr)_t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(S.depthTexture.format===to)_t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function Wt(L){const S=n.get(L),Q=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){const dt=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),dt){const ct=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,dt.removeEventListener("dispose",ct)};dt.addEventListener("dispose",ct),S.__depthDisposeCallback=ct}S.__boundDepthTexture=dt}if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");Pt(S.__webglFramebuffer,L)}else if(Q){S.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[dt]),S.__webglDepthbuffer[dt]===void 0)S.__webglDepthbuffer[dt]=i.createRenderbuffer(),Dt(S.__webglDepthbuffer[dt],L,!1);else{const ct=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=S.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,ut)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Dt(S.__webglDepthbuffer,L,!1);else{const dt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(L,S,Q){const dt=n.get(L);S!==void 0&&Ot(dt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&Wt(L)}function nt(L){const S=L.texture,Q=n.get(L),dt=n.get(S);L.addEventListener("dispose",k);const ct=L.textures,ut=L.isWebGLCubeRenderTarget===!0,$t=ct.length>1;if($t||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=S.version,o.memory.textures++),ut){Q.__webglFramebuffer=[];for(let zt=0;zt<6;zt++)if(S.mipmaps&&S.mipmaps.length>0){Q.__webglFramebuffer[zt]=[];for(let O=0;O<S.mipmaps.length;O++)Q.__webglFramebuffer[zt][O]=i.createFramebuffer()}else Q.__webglFramebuffer[zt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Q.__webglFramebuffer=[];for(let zt=0;zt<S.mipmaps.length;zt++)Q.__webglFramebuffer[zt]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if($t)for(let zt=0,O=ct.length;zt<O;zt++){const l=n.get(ct[zt]);l.__webglTexture===void 0&&(l.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&_t(L)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let zt=0;zt<ct.length;zt++){const O=ct[zt];Q.__webglColorRenderbuffer[zt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[zt]);const l=r.convert(O.format,O.colorSpace),M=r.convert(O.type),E=A(O.internalFormat,l,M,O.colorSpace,L.isXRRenderTarget===!0),B=xt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,B,E,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,Q.__webglColorRenderbuffer[zt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(Q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,S);for(let zt=0;zt<6;zt++)if(S.mipmaps&&S.mipmaps.length>0)for(let O=0;O<S.mipmaps.length;O++)Ot(Q.__webglFramebuffer[zt][O],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,O);else Ot(Q.__webglFramebuffer[zt],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0);x(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if($t){for(let zt=0,O=ct.length;zt<O;zt++){const l=ct[zt],M=n.get(l);e.bindTexture(i.TEXTURE_2D,M.__webglTexture),Nt(i.TEXTURE_2D,l),Ot(Q.__webglFramebuffer,L,l,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,0),x(l)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let zt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(zt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(zt,dt.__webglTexture),Nt(zt,S),S.mipmaps&&S.mipmaps.length>0)for(let O=0;O<S.mipmaps.length;O++)Ot(Q.__webglFramebuffer[O],L,S,i.COLOR_ATTACHMENT0,zt,O);else Ot(Q.__webglFramebuffer,L,S,i.COLOR_ATTACHMENT0,zt,0);x(S)&&p(zt),e.unbindTexture()}L.depthBuffer&&Wt(L)}function be(L){const S=L.textures;for(let Q=0,dt=S.length;Q<dt;Q++){const ct=S[Q];if(x(ct)){const ut=w(L),$t=n.get(ct).__webglTexture;e.bindTexture(ut,$t),p(ut),e.unbindTexture()}}}const ge=[],H=[];function Oe(L){if(L.samples>0){if(_t(L)===!1){const S=L.textures,Q=L.width,dt=L.height;let ct=i.COLOR_BUFFER_BIT;const ut=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$t=n.get(L),zt=S.length>1;if(zt)for(let O=0;O<S.length;O++)e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,$t.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let O=0;O<S.length;O++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),zt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,$t.__webglColorRenderbuffer[O]);const l=n.get(S[O]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,l,0)}i.blitFramebuffer(0,0,Q,dt,0,0,Q,dt,ct,i.NEAREST),c===!0&&(ge.length=0,H.length=0,ge.push(i.COLOR_ATTACHMENT0+O),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ge.push(ut),H.push(ut),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),zt)for(let O=0;O<S.length;O++){e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,$t.__webglColorRenderbuffer[O]);const l=n.get(S[O]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.TEXTURE_2D,l,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,$t.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const S=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function xt(L){return Math.min(s.maxSamples,L.samples)}function _t(L){const S=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ht(L){const S=o.render.frame;u.get(L)!==S&&(u.set(L,S),L.update())}function It(L,S){const Q=L.colorSpace,dt=L.format,ct=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Q!==gr&&Q!==Yi&&(ze.getTransfer(Q)===He?(dt!==si||ct!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),S}function pt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(d.width=L.naturalWidth||L.width,d.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(d.width=L.displayWidth,d.height=L.displayHeight):(d.width=L.width,d.height=L.height),d}this.allocateTextureUnit=N,this.resetTextureUnits=W,this.setTexture2D=Z,this.setTexture2DArray=J,this.setTexture3D=it,this.setTextureCube=st,this.rebindTextures=Ht,this.setupRenderTarget=nt,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=_t}function b_(i,t){function e(n,s=Yi){let r;const o=ze.getTransfer(s);if(n===Ii)return i.UNSIGNED_BYTE;if(n===ld)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cd)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===qh)return i.BYTE;if(n===$h)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===ad)return i.INT;if(n===Ds)return i.UNSIGNED_INT;if(n===Ri)return i.FLOAT;if(n===fo)return i.HALF_FLOAT;if(n===jh)return i.ALPHA;if(n===Jh)return i.RGB;if(n===si)return i.RGBA;if(n===Qh)return i.LUMINANCE;if(n===tf)return i.LUMINANCE_ALPHA;if(n===Qr)return i.DEPTH_COMPONENT;if(n===to)return i.DEPTH_STENCIL;if(n===ef)return i.RED;if(n===dd)return i.RED_INTEGER;if(n===nf)return i.RG;if(n===ud)return i.RG_INTEGER;if(n===hd)return i.RGBA_INTEGER;if(n===ca||n===da||n===ua||n===ha)if(o===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mc||n===gc||n===xc||n===_c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===_c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vc||n===yc||n===bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vc||n===yc)return o===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sc||n===Mc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc||n===kc||n===Dc||n===Ic||n===zc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Mc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ac)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===kc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ic)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===zc)return o===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fa||n===Uc||n===Fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fa)return o===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sf||n===Nc||n===Bc||n===Oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Jr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const S_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M_=`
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

}`;class w_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new yn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ns({vertexShader:S_,fragmentShader:M_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _e(new xi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class E_ extends yr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,d=null,u=null,h=null,f=null,m=null,g=null;const _=new w_,x=e.getContextAttributes();let p=null,w=null;const A=[],b=[],U=new Ft;let D=null;const k=new Dn;k.viewport=new Ve;const T=new Dn;T.viewport=new Ve;const v=[k,T],y=new Wm;let I=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(gt){let Et=A[gt];return Et===void 0&&(Et=new fl,A[gt]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function(gt){let Et=A[gt];return Et===void 0&&(Et=new fl,A[gt]=Et),Et.getGripSpace()},this.getHand=function(gt){let Et=A[gt];return Et===void 0&&(Et=new fl,A[gt]=Et),Et.getHandSpace()};function N(gt){const Et=b.indexOf(gt.inputSource);if(Et===-1)return;const Ot=A[Et];Ot!==void 0&&(Ot.update(gt.inputSource,gt.frame,d||o),Ot.dispatchEvent({type:gt.type,data:gt.inputSource}))}function q(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",Z);for(let gt=0;gt<A.length;gt++){const Et=b[gt];Et!==null&&(b[gt]=null,A[gt].disconnect(Et))}I=null,W=null,_.reset(),t.setRenderTarget(p),m=null,f=null,h=null,s=null,w=null,he.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(gt){r=gt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(gt){a=gt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(gt){d=gt},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(gt){if(s=gt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",q),s.addEventListener("inputsourceschange",Z),x.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(U),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ot=null,Dt=null,Pt=null;x.depth&&(Pt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ot=x.stencil?to:Qr,Dt=x.stencil?Jr:Ds);const Wt={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(Wt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new Is(f.textureWidth,f.textureHeight,{format:si,type:Ii,depthTexture:new _f(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,Ot),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Ot={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Ot),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Is(m.framebufferWidth,m.framebufferHeight,{format:si,type:Ii,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),d=null,o=await s.requestReferenceSpace(a),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(gt){for(let Et=0;Et<gt.removed.length;Et++){const Ot=gt.removed[Et],Dt=b.indexOf(Ot);Dt>=0&&(b[Dt]=null,A[Dt].disconnect(Ot))}for(let Et=0;Et<gt.added.length;Et++){const Ot=gt.added[Et];let Dt=b.indexOf(Ot);if(Dt===-1){for(let Wt=0;Wt<A.length;Wt++)if(Wt>=b.length){b.push(Ot),Dt=Wt;break}else if(b[Wt]===null){b[Wt]=Ot,Dt=Wt;break}if(Dt===-1)break}const Pt=A[Dt];Pt&&Pt.connect(Ot)}}const J=new F,it=new F;function st(gt,Et,Ot){J.setFromMatrixPosition(Et.matrixWorld),it.setFromMatrixPosition(Ot.matrixWorld);const Dt=J.distanceTo(it),Pt=Et.projectionMatrix.elements,Wt=Ot.projectionMatrix.elements,Ht=Pt[14]/(Pt[10]-1),nt=Pt[14]/(Pt[10]+1),be=(Pt[9]+1)/Pt[5],ge=(Pt[9]-1)/Pt[5],H=(Pt[8]-1)/Pt[0],Oe=(Wt[8]+1)/Wt[0],xt=Ht*H,_t=Ht*Oe,ht=Dt/(-H+Oe),It=ht*-H;if(Et.matrixWorld.decompose(gt.position,gt.quaternion,gt.scale),gt.translateX(It),gt.translateZ(ht),gt.matrixWorld.compose(gt.position,gt.quaternion,gt.scale),gt.matrixWorldInverse.copy(gt.matrixWorld).invert(),Pt[10]===-1)gt.projectionMatrix.copy(Et.projectionMatrix),gt.projectionMatrixInverse.copy(Et.projectionMatrixInverse);else{const pt=Ht+ht,L=nt+ht,S=xt-It,Q=_t+(Dt-It),dt=be*nt/L*pt,ct=ge*nt/L*pt;gt.projectionMatrix.makePerspective(S,Q,dt,ct,pt,L),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert()}}function bt(gt,Et){Et===null?gt.matrixWorld.copy(gt.matrix):gt.matrixWorld.multiplyMatrices(Et.matrixWorld,gt.matrix),gt.matrixWorldInverse.copy(gt.matrixWorld).invert()}this.updateCamera=function(gt){if(s===null)return;let Et=gt.near,Ot=gt.far;_.texture!==null&&(_.depthNear>0&&(Et=_.depthNear),_.depthFar>0&&(Ot=_.depthFar)),y.near=T.near=k.near=Et,y.far=T.far=k.far=Ot,(I!==y.near||W!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),I=y.near,W=y.far),k.layers.mask=gt.layers.mask|2,T.layers.mask=gt.layers.mask|4,y.layers.mask=k.layers.mask|T.layers.mask;const Dt=gt.parent,Pt=y.cameras;bt(y,Dt);for(let Wt=0;Wt<Pt.length;Wt++)bt(Pt[Wt],Dt);Pt.length===2?st(y,k,T):y.projectionMatrix.copy(k.projectionMatrix),Bt(gt,y,Dt)};function Bt(gt,Et,Ot){Ot===null?gt.matrix.copy(Et.matrixWorld):(gt.matrix.copy(Ot.matrixWorld),gt.matrix.invert(),gt.matrix.multiply(Et.matrixWorld)),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.updateMatrixWorld(!0),gt.projectionMatrix.copy(Et.projectionMatrix),gt.projectionMatrixInverse.copy(Et.projectionMatrixInverse),gt.isPerspectiveCamera&&(gt.fov=eo*2*Math.atan(1/gt.projectionMatrix.elements[5]),gt.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(gt){c=gt,f!==null&&(f.fixedFoveation=gt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=gt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let yt=null;function Nt(gt,Et){if(u=Et.getViewerPose(d||o),g=Et,u!==null){const Ot=u.views;m!==null&&(t.setRenderTargetFramebuffer(w,m.framebuffer),t.setRenderTarget(w));let Dt=!1;Ot.length!==y.cameras.length&&(y.cameras.length=0,Dt=!0);for(let Ht=0;Ht<Ot.length;Ht++){const nt=Ot[Ht];let be=null;if(m!==null)be=m.getViewport(nt);else{const H=h.getViewSubImage(f,nt);be=H.viewport,Ht===0&&(t.setRenderTargetTextures(w,H.colorTexture,H.depthStencilTexture),t.setRenderTarget(w))}let ge=v[Ht];ge===void 0&&(ge=new Dn,ge.layers.enable(Ht),ge.viewport=new Ve,v[Ht]=ge),ge.matrix.fromArray(nt.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(nt.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(be.x,be.y,be.width,be.height),Ht===0&&(y.matrix.copy(ge.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Dt===!0&&y.cameras.push(ge)}const Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){const Ht=h.getDepthInformation(Ot[0]);Ht&&Ht.isValid&&Ht.texture&&_.init(t,Ht,s.renderState)}}for(let Ot=0;Ot<A.length;Ot++){const Dt=b[Ot],Pt=A[Ot];Dt!==null&&Pt!==void 0&&Pt.update(Dt,Et,d||o)}yt&&yt(gt,Et),Et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Et}),g=null}const he=new Lf;he.setAnimationLoop(Nt),this.setAnimationLoop=function(gt){yt=gt},this.dispose=function(){}}}const fs=new gi,T_=new Ge;function A_(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,hf(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,w,A,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),h(x,p)):p.isMeshPhongMaterial?(r(x,p),u(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&m(x,p,b)):p.isMeshMatcapMaterial?(r(x,p),g(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),_(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,w,A):p.isSpriteMaterial?d(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===wn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===wn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const w=t.get(p),A=w.envMap,b=w.envMapRotation;A&&(x.envMap.value=A,fs.copy(b),fs.x*=-1,fs.y*=-1,fs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),x.envMapRotation.value.setFromMatrix4(T_.makeRotationFromEuler(fs)),x.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,w,A){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*w,x.scale.value=A*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function d(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function h(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function m(x,p,w){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=w.texture,x.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,p){p.matcap&&(x.matcap.value=p.matcap)}function _(x,p){const w=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(w.matrixWorld),x.nearDistance.value=w.shadow.camera.near,x.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function R_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,A){const b=A.program;n.uniformBlockBinding(w,b)}function d(w,A){let b=s[w.id];b===void 0&&(g(w),b=u(w),s[w.id]=b,w.addEventListener("dispose",x));const U=A.program;n.updateUBOMapping(w,U);const D=t.render.frame;r[w.id]!==D&&(f(w),r[w.id]=D)}function u(w){const A=h();w.__bindingPointIndex=A;const b=i.createBuffer(),U=w.__size,D=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,U,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,b),b}function h(){for(let w=0;w<a;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const A=s[w.id],b=w.uniforms,U=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let D=0,k=b.length;D<k;D++){const T=Array.isArray(b[D])?b[D]:[b[D]];for(let v=0,y=T.length;v<y;v++){const I=T[v];if(m(I,D,v,U)===!0){const W=I.__offset,N=Array.isArray(I.value)?I.value:[I.value];let q=0;for(let Z=0;Z<N.length;Z++){const J=N[Z],it=_(J);typeof J=="number"||typeof J=="boolean"?(I.__data[0]=J,i.bufferSubData(i.UNIFORM_BUFFER,W+q,I.__data)):J.isMatrix3?(I.__data[0]=J.elements[0],I.__data[1]=J.elements[1],I.__data[2]=J.elements[2],I.__data[3]=0,I.__data[4]=J.elements[3],I.__data[5]=J.elements[4],I.__data[6]=J.elements[5],I.__data[7]=0,I.__data[8]=J.elements[6],I.__data[9]=J.elements[7],I.__data[10]=J.elements[8],I.__data[11]=0):(J.toArray(I.__data,q),q+=it.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(w,A,b,U){const D=w.value,k=A+"_"+b;if(U[k]===void 0)return typeof D=="number"||typeof D=="boolean"?U[k]=D:U[k]=D.clone(),!0;{const T=U[k];if(typeof D=="number"||typeof D=="boolean"){if(T!==D)return U[k]=D,!0}else if(T.equals(D)===!1)return T.copy(D),!0}return!1}function g(w){const A=w.uniforms;let b=0;const U=16;for(let k=0,T=A.length;k<T;k++){const v=Array.isArray(A[k])?A[k]:[A[k]];for(let y=0,I=v.length;y<I;y++){const W=v[y],N=Array.isArray(W.value)?W.value:[W.value];for(let q=0,Z=N.length;q<Z;q++){const J=N[q],it=_(J),st=b%U,bt=st%it.boundary,Bt=st+bt;b+=bt,Bt!==0&&U-Bt<it.storage&&(b+=U-Bt),W.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=b,b+=it.storage}}}const D=b%U;return D>0&&(b+=U-D),w.__size=b,w.__cache={},this}function _(w){const A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=48,A.storage=48):w.isMatrix4?(A.boundary=64,A.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),A}function x(w){const A=w.target;A.removeEventListener("dispose",x);const b=o.indexOf(A.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(const w in s)i.deleteBuffer(s[w]);o=[],s={},r={}}return{bind:c,update:d,dispose:p}}class C_{constructor(t={}){const{canvas:e=S0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const g=new Uint32Array(4),_=new Int32Array(4);let x=null,p=null;const w=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let U=!1;this._outputColorSpace=$e;let D=0,k=0,T=null,v=-1,y=null;const I=new Ve,W=new Ve;let N=null;const q=new ae(0);let Z=0,J=e.width,it=e.height,st=1,bt=null,Bt=null;const yt=new Ve(0,0,J,it),Nt=new Ve(0,0,J,it);let he=!1;const gt=new xd;let Et=!1,Ot=!1;const Dt=new Ge,Pt=new Ge,Wt=new F,Ht=new Ve,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let be=!1;function ge(){return T===null?st:1}let H=n;function Oe(C,tt){return e.getContext(C,tt)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${od}`),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",R,!1),e.addEventListener("webglcontextcreationerror",P,!1),H===null){const tt="webgl2";if(H=Oe(tt,C),H===null)throw Oe(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let xt,_t,ht,It,pt,L,S,Q,dt,ct,ut,$t,zt,O,l,M,E,B,V,$,j,lt,ft,z;function St(){xt=new Bx(H),xt.init(),lt=new b_(H,xt),_t=new kx(H,xt,t,lt),ht=new v_(H,xt),_t.reverseDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),It=new Hx(H),pt=new o_,L=new y_(H,xt,ht,pt,_t,lt,It),S=new Ix(b),Q=new Nx(b),dt=new qm(H),ft=new Px(H,dt),ct=new Ox(H,dt,It,ft),ut=new Gx(H,ct,dt,It),V=new Vx(H,_t,L),M=new Dx(pt),$t=new r_(b,S,Q,xt,_t,ft,M),zt=new A_(b,pt),O=new l_,l=new p_(xt),B=new Cx(b,S,Q,ht,ut,m,c),E=new x_(b,ut,_t),z=new R_(H,It,_t,ht),$=new Lx(H,xt,It),j=new Xx(H,xt,It),It.programs=$t.programs,b.capabilities=_t,b.extensions=xt,b.properties=pt,b.renderLists=O,b.shadowMap=E,b.state=ht,b.info=It}St();const rt=new E_(b,H);this.xr=rt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const C=xt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=xt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(C){C!==void 0&&(st=C,this.setSize(J,it,!1))},this.getSize=function(C){return C.set(J,it)},this.setSize=function(C,tt,ot=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}J=C,it=tt,e.width=Math.floor(C*st),e.height=Math.floor(tt*st),ot===!0&&(e.style.width=C+"px",e.style.height=tt+"px"),this.setViewport(0,0,C,tt)},this.getDrawingBufferSize=function(C){return C.set(J*st,it*st).floor()},this.setDrawingBufferSize=function(C,tt,ot){J=C,it=tt,st=ot,e.width=Math.floor(C*ot),e.height=Math.floor(tt*ot),this.setViewport(0,0,C,tt)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(yt)},this.setViewport=function(C,tt,ot,at){C.isVector4?yt.set(C.x,C.y,C.z,C.w):yt.set(C,tt,ot,at),ht.viewport(I.copy(yt).multiplyScalar(st).round())},this.getScissor=function(C){return C.copy(Nt)},this.setScissor=function(C,tt,ot,at){C.isVector4?Nt.set(C.x,C.y,C.z,C.w):Nt.set(C,tt,ot,at),ht.scissor(W.copy(Nt).multiplyScalar(st).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(C){ht.setScissorTest(he=C)},this.setOpaqueSort=function(C){bt=C},this.setTransparentSort=function(C){Bt=C},this.getClearColor=function(C){return C.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(C=!0,tt=!0,ot=!0){let at=0;if(C){let et=!1;if(T!==null){const Lt=T.texture.format;et=Lt===hd||Lt===ud||Lt===dd}if(et){const Lt=T.texture.type,Gt=Lt===Ii||Lt===Ds||Lt===jr||Lt===Jr||Lt===ld||Lt===cd,Kt=B.getClearColor(),jt=B.getClearAlpha(),ye=Kt.r,xe=Kt.g,ce=Kt.b;Gt?(g[0]=ye,g[1]=xe,g[2]=ce,g[3]=jt,H.clearBufferuiv(H.COLOR,0,g)):(_[0]=ye,_[1]=xe,_[2]=ce,_[3]=jt,H.clearBufferiv(H.COLOR,0,_))}else at|=H.COLOR_BUFFER_BIT}tt&&(at|=H.DEPTH_BUFFER_BIT),ot&&(at|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",R,!1),e.removeEventListener("webglcontextcreationerror",P,!1),B.dispose(),O.dispose(),l.dispose(),pt.dispose(),S.dispose(),Q.dispose(),ut.dispose(),ft.dispose(),z.dispose(),$t.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Zt),rt.removeEventListener("sessionend",Tt),At.stop()};function mt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function R(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const C=It.autoReset,tt=E.enabled,ot=E.autoUpdate,at=E.needsUpdate,et=E.type;St(),It.autoReset=C,E.enabled=tt,E.autoUpdate=ot,E.needsUpdate=at,E.type=et}function P(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Y(C){const tt=C.target;tt.removeEventListener("dispose",Y),K(tt)}function K(C){G(C),pt.remove(C)}function G(C){const tt=pt.get(C).programs;tt!==void 0&&(tt.forEach(function(ot){$t.releaseProgram(ot)}),C.isShaderMaterial&&$t.releaseShaderCache(C))}this.renderBufferDirect=function(C,tt,ot,at,et,Lt){tt===null&&(tt=nt);const Gt=et.isMesh&&et.matrixWorld.determinant()<0,Kt=Re(C,tt,ot,at,et);ht.setMaterial(at,Gt);let jt=ot.index,ye=1;if(at.wireframe===!0){if(jt=ct.getWireframeAttribute(ot),jt===void 0)return;ye=2}const xe=ot.drawRange,ce=ot.attributes.position;let Pe=xe.start*ye,Fe=(xe.start+xe.count)*ye;Lt!==null&&(Pe=Math.max(Pe,Lt.start*ye),Fe=Math.min(Fe,(Lt.start+Lt.count)*ye)),jt!==null?(Pe=Math.max(Pe,0),Fe=Math.min(Fe,jt.count)):ce!=null&&(Pe=Math.max(Pe,0),Fe=Math.min(Fe,ce.count));const en=Fe-Pe;if(en<0||en===1/0)return;ft.setup(et,at,Kt,ot,jt);let je,De=$;if(jt!==null&&(je=dt.get(jt),De=j,De.setIndex(je)),et.isMesh)at.wireframe===!0?(ht.setLineWidth(at.wireframeLinewidth*ge()),De.setMode(H.LINES)):De.setMode(H.TRIANGLES);else if(et.isLine){let ue=at.linewidth;ue===void 0&&(ue=1),ht.setLineWidth(ue*ge()),et.isLineSegments?De.setMode(H.LINES):et.isLineLoop?De.setMode(H.LINE_LOOP):De.setMode(H.LINE_STRIP)}else et.isPoints?De.setMode(H.POINTS):et.isSprite&&De.setMode(H.TRIANGLES);if(et.isBatchedMesh)if(et._multiDrawInstances!==null)pa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),De.renderMultiDrawInstances(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount,et._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))De.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{const ue=et._multiDrawStarts,pn=et._multiDrawCounts,Ne=et._multiDrawCount,qn=jt?dt.get(jt).bytesPerElement:1,Fs=pt.get(at).currentProgram.getUniforms();for(let Rn=0;Rn<Ne;Rn++)Fs.setValue(H,"_gl_DrawID",Rn),De.render(ue[Rn]/qn,pn[Rn])}else if(et.isInstancedMesh)De.renderInstances(Pe,en,et.count);else if(ot.isInstancedBufferGeometry){const ue=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,pn=Math.min(ot.instanceCount,ue);De.renderInstances(Pe,en,pn)}else De.render(Pe,en)};function vt(C,tt,ot){C.transparent===!0&&C.side===An&&C.forceSinglePass===!1?(C.side=wn,C.needsUpdate=!0,me(C,tt,ot),C.side=es,C.needsUpdate=!0,me(C,tt,ot),C.side=An):me(C,tt,ot)}this.compile=function(C,tt,ot=null){ot===null&&(ot=C),p=l.get(ot),p.init(tt),A.push(p),ot.traverseVisible(function(et){et.isLight&&et.layers.test(tt.layers)&&(p.pushLight(et),et.castShadow&&p.pushShadow(et))}),C!==ot&&C.traverseVisible(function(et){et.isLight&&et.layers.test(tt.layers)&&(p.pushLight(et),et.castShadow&&p.pushShadow(et))}),p.setupLights();const at=new Set;return C.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;const Lt=et.material;if(Lt)if(Array.isArray(Lt))for(let Gt=0;Gt<Lt.length;Gt++){const Kt=Lt[Gt];vt(Kt,ot,et),at.add(Kt)}else vt(Lt,ot,et),at.add(Lt)}),p=A.pop(),at},this.compileAsync=function(C,tt,ot=null){const at=this.compile(C,tt,ot);return new Promise(et=>{function Lt(){if(at.forEach(function(Gt){pt.get(Gt).currentProgram.isReady()&&at.delete(Gt)}),at.size===0){et(C);return}setTimeout(Lt,10)}xt.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let Ut=null;function Ct(C){Ut&&Ut(C)}function Zt(){At.stop()}function Tt(){At.start()}const At=new Lf;At.setAnimationLoop(Ct),typeof self<"u"&&At.setContext(self),this.setAnimationLoop=function(C){Ut=C,rt.setAnimationLoop(C),C===null?At.stop():At.start()},rt.addEventListener("sessionstart",Zt),rt.addEventListener("sessionend",Tt),this.render=function(C,tt){if(tt!==void 0&&tt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(tt),tt=rt.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,tt,T),p=l.get(C,A.length),p.init(tt),A.push(p),Pt.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),gt.setFromProjectionMatrix(Pt),Ot=this.localClippingEnabled,Et=M.init(this.clippingPlanes,Ot),x=O.get(C,w.length),x.init(),w.push(x),rt.enabled===!0&&rt.isPresenting===!0){const Lt=b.xr.getDepthSensingMesh();Lt!==null&&de(Lt,tt,-1/0,b.sortObjects)}de(C,tt,0,b.sortObjects),x.finish(),b.sortObjects===!0&&x.sort(bt,Bt),be=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,be&&B.addToRenderList(x,C),this.info.render.frame++,Et===!0&&M.beginShadows();const ot=p.state.shadowsArray;E.render(ot,C,tt),Et===!0&&M.endShadows(),this.info.autoReset===!0&&this.info.reset();const at=x.opaque,et=x.transmissive;if(p.setupLights(),tt.isArrayCamera){const Lt=tt.cameras;if(et.length>0)for(let Gt=0,Kt=Lt.length;Gt<Kt;Gt++){const jt=Lt[Gt];Xt(at,et,C,jt)}be&&B.render(C);for(let Gt=0,Kt=Lt.length;Gt<Kt;Gt++){const jt=Lt[Gt];ve(x,C,jt,jt.viewport)}}else et.length>0&&Xt(at,et,C,tt),be&&B.render(C),ve(x,C,tt);T!==null&&k===0&&(L.updateMultisampleRenderTarget(T),L.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(b,C,tt),ft.resetDefaultState(),v=-1,y=null,A.pop(),A.length>0?(p=A[A.length-1],Et===!0&&M.setGlobalState(b.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?x=w[w.length-1]:x=null};function de(C,tt,ot,at){if(C.visible===!1)return;if(C.layers.test(tt.layers)){if(C.isGroup)ot=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(tt);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||gt.intersectsSprite(C)){at&&Ht.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Pt);const Gt=ut.update(C),Kt=C.material;Kt.visible&&x.push(C,Gt,Kt,ot,Ht.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||gt.intersectsObject(C))){const Gt=ut.update(C),Kt=C.material;if(at&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ht.copy(C.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),Ht.copy(Gt.boundingSphere.center)),Ht.applyMatrix4(C.matrixWorld).applyMatrix4(Pt)),Array.isArray(Kt)){const jt=Gt.groups;for(let ye=0,xe=jt.length;ye<xe;ye++){const ce=jt[ye],Pe=Kt[ce.materialIndex];Pe&&Pe.visible&&x.push(C,Gt,Pe,ot,Ht.z,ce)}}else Kt.visible&&x.push(C,Gt,Kt,ot,Ht.z,null)}}const Lt=C.children;for(let Gt=0,Kt=Lt.length;Gt<Kt;Gt++)de(Lt[Gt],tt,ot,at)}function ve(C,tt,ot,at){const et=C.opaque,Lt=C.transmissive,Gt=C.transparent;p.setupLightsView(ot),Et===!0&&M.setGlobalState(b.clippingPlanes,ot),at&&ht.viewport(I.copy(at)),et.length>0&&Yt(et,tt,ot),Lt.length>0&&Yt(Lt,tt,ot),Gt.length>0&&Yt(Gt,tt,ot),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Xt(C,tt,ot,at){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[at.id]===void 0&&(p.state.transmissionRenderTarget[at.id]=new Is(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?fo:Ii,minFilter:Ss,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace}));const Lt=p.state.transmissionRenderTarget[at.id],Gt=at.viewport||I;Lt.setSize(Gt.z*b.transmissionResolutionScale,Gt.w*b.transmissionResolutionScale);const Kt=b.getRenderTarget();b.setRenderTarget(Lt),b.getClearColor(q),Z=b.getClearAlpha(),Z<1&&b.setClearColor(16777215,.5),b.clear(),be&&B.render(ot);const jt=b.toneMapping;b.toneMapping=Ji;const ye=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),p.setupLightsView(at),Et===!0&&M.setGlobalState(b.clippingPlanes,at),Yt(C,ot,at),L.updateMultisampleRenderTarget(Lt),L.updateRenderTargetMipmap(Lt),xt.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let ce=0,Pe=tt.length;ce<Pe;ce++){const Fe=tt[ce],en=Fe.object,je=Fe.geometry,De=Fe.material,ue=Fe.group;if(De.side===An&&en.layers.test(at.layers)){const pn=De.side;De.side=wn,De.needsUpdate=!0,fe(en,ot,at,je,De,ue),De.side=pn,De.needsUpdate=!0,xe=!0}}xe===!0&&(L.updateMultisampleRenderTarget(Lt),L.updateRenderTargetMipmap(Lt))}b.setRenderTarget(Kt),b.setClearColor(q,Z),ye!==void 0&&(at.viewport=ye),b.toneMapping=jt}function Yt(C,tt,ot){const at=tt.isScene===!0?tt.overrideMaterial:null;for(let et=0,Lt=C.length;et<Lt;et++){const Gt=C[et],Kt=Gt.object,jt=Gt.geometry,ye=Gt.group;let xe=Gt.material;xe.allowOverride===!0&&at!==null&&(xe=at),Kt.layers.test(ot.layers)&&fe(Kt,tt,ot,jt,xe,ye)}}function fe(C,tt,ot,at,et,Lt){C.onBeforeRender(b,tt,ot,at,et,Lt),C.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),et.onBeforeRender(b,tt,ot,at,C,Lt),et.transparent===!0&&et.side===An&&et.forceSinglePass===!1?(et.side=wn,et.needsUpdate=!0,b.renderBufferDirect(ot,tt,at,et,C,Lt),et.side=es,et.needsUpdate=!0,b.renderBufferDirect(ot,tt,at,et,C,Lt),et.side=An):b.renderBufferDirect(ot,tt,at,et,C,Lt),C.onAfterRender(b,tt,ot,at,et,Lt)}function me(C,tt,ot){tt.isScene!==!0&&(tt=nt);const at=pt.get(C),et=p.state.lights,Lt=p.state.shadowsArray,Gt=et.state.version,Kt=$t.getParameters(C,et.state,Lt,tt,ot),jt=$t.getProgramCacheKey(Kt);let ye=at.programs;at.environment=C.isMeshStandardMaterial?tt.environment:null,at.fog=tt.fog,at.envMap=(C.isMeshStandardMaterial?Q:S).get(C.envMap||at.environment),at.envMapRotation=at.environment!==null&&C.envMap===null?tt.environmentRotation:C.envMapRotation,ye===void 0&&(C.addEventListener("dispose",Y),ye=new Map,at.programs=ye);let xe=ye.get(jt);if(xe!==void 0){if(at.currentProgram===xe&&at.lightsStateVersion===Gt)return mn(C,Kt),xe}else Kt.uniforms=$t.getUniforms(C),C.onBeforeCompile(Kt,b),xe=$t.acquireProgram(Kt,jt),ye.set(jt,xe),at.uniforms=Kt.uniforms;const ce=at.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ce.clippingPlanes=M.uniform),mn(C,Kt),at.needsLights=on(C),at.lightsStateVersion=Gt,at.needsLights&&(ce.ambientLightColor.value=et.state.ambient,ce.lightProbe.value=et.state.probe,ce.directionalLights.value=et.state.directional,ce.directionalLightShadows.value=et.state.directionalShadow,ce.spotLights.value=et.state.spot,ce.spotLightShadows.value=et.state.spotShadow,ce.rectAreaLights.value=et.state.rectArea,ce.ltc_1.value=et.state.rectAreaLTC1,ce.ltc_2.value=et.state.rectAreaLTC2,ce.pointLights.value=et.state.point,ce.pointLightShadows.value=et.state.pointShadow,ce.hemisphereLights.value=et.state.hemi,ce.directionalShadowMap.value=et.state.directionalShadowMap,ce.directionalShadowMatrix.value=et.state.directionalShadowMatrix,ce.spotShadowMap.value=et.state.spotShadowMap,ce.spotLightMatrix.value=et.state.spotLightMatrix,ce.spotLightMap.value=et.state.spotLightMap,ce.pointShadowMap.value=et.state.pointShadowMap,ce.pointShadowMatrix.value=et.state.pointShadowMatrix),at.currentProgram=xe,at.uniformsList=null,xe}function rn(C){if(C.uniformsList===null){const tt=C.currentProgram.getUniforms();C.uniformsList=ma.seqWithValue(tt.seq,C.uniforms)}return C.uniformsList}function mn(C,tt){const ot=pt.get(C);ot.outputColorSpace=tt.outputColorSpace,ot.batching=tt.batching,ot.batchingColor=tt.batchingColor,ot.instancing=tt.instancing,ot.instancingColor=tt.instancingColor,ot.instancingMorph=tt.instancingMorph,ot.skinning=tt.skinning,ot.morphTargets=tt.morphTargets,ot.morphNormals=tt.morphNormals,ot.morphColors=tt.morphColors,ot.morphTargetsCount=tt.morphTargetsCount,ot.numClippingPlanes=tt.numClippingPlanes,ot.numIntersection=tt.numClipIntersection,ot.vertexAlphas=tt.vertexAlphas,ot.vertexTangents=tt.vertexTangents,ot.toneMapping=tt.toneMapping}function Re(C,tt,ot,at,et){tt.isScene!==!0&&(tt=nt),L.resetTextureUnits();const Lt=tt.fog,Gt=at.isMeshStandardMaterial?tt.environment:null,Kt=T===null?b.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:gr,jt=(at.isMeshStandardMaterial?Q:S).get(at.envMap||Gt),ye=at.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,xe=!!ot.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),ce=!!ot.morphAttributes.position,Pe=!!ot.morphAttributes.normal,Fe=!!ot.morphAttributes.color;let en=Ji;at.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(en=b.toneMapping);const je=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,De=je!==void 0?je.length:0,ue=pt.get(at),pn=p.state.lights;if(Et===!0&&(Ot===!0||C!==y)){const bn=C===y&&at.id===v;M.setState(at,C,bn)}let Ne=!1;at.version===ue.__version?(ue.needsLights&&ue.lightsStateVersion!==pn.state.version||ue.outputColorSpace!==Kt||et.isBatchedMesh&&ue.batching===!1||!et.isBatchedMesh&&ue.batching===!0||et.isBatchedMesh&&ue.batchingColor===!0&&et.colorTexture===null||et.isBatchedMesh&&ue.batchingColor===!1&&et.colorTexture!==null||et.isInstancedMesh&&ue.instancing===!1||!et.isInstancedMesh&&ue.instancing===!0||et.isSkinnedMesh&&ue.skinning===!1||!et.isSkinnedMesh&&ue.skinning===!0||et.isInstancedMesh&&ue.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&ue.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&ue.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&ue.instancingMorph===!1&&et.morphTexture!==null||ue.envMap!==jt||at.fog===!0&&ue.fog!==Lt||ue.numClippingPlanes!==void 0&&(ue.numClippingPlanes!==M.numPlanes||ue.numIntersection!==M.numIntersection)||ue.vertexAlphas!==ye||ue.vertexTangents!==xe||ue.morphTargets!==ce||ue.morphNormals!==Pe||ue.morphColors!==Fe||ue.toneMapping!==en||ue.morphTargetsCount!==De)&&(Ne=!0):(Ne=!0,ue.__version=at.version);let qn=ue.currentProgram;Ne===!0&&(qn=me(at,tt,et));let Fs=!1,Rn=!1,Er=!1;const Ye=qn.getUniforms(),Bn=ue.uniforms;if(ht.useProgram(qn.program)&&(Fs=!0,Rn=!0,Er=!0),at.id!==v&&(v=at.id,Rn=!0),Fs||y!==C){ht.buffers.depth.getReversed()?(Dt.copy(C.projectionMatrix),w0(Dt),E0(Dt),Ye.setValue(H,"projectionMatrix",Dt)):Ye.setValue(H,"projectionMatrix",C.projectionMatrix),Ye.setValue(H,"viewMatrix",C.matrixWorldInverse);const En=Ye.map.cameraPosition;En!==void 0&&En.setValue(H,Wt.setFromMatrixPosition(C.matrixWorld)),_t.logarithmicDepthBuffer&&Ye.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&Ye.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),y!==C&&(y=C,Rn=!0,Er=!0)}if(et.isSkinnedMesh){Ye.setOptional(H,et,"bindMatrix"),Ye.setOptional(H,et,"bindMatrixInverse");const bn=et.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Ye.setValue(H,"boneTexture",bn.boneTexture,L))}et.isBatchedMesh&&(Ye.setOptional(H,et,"batchingTexture"),Ye.setValue(H,"batchingTexture",et._matricesTexture,L),Ye.setOptional(H,et,"batchingIdTexture"),Ye.setValue(H,"batchingIdTexture",et._indirectTexture,L),Ye.setOptional(H,et,"batchingColorTexture"),et._colorsTexture!==null&&Ye.setValue(H,"batchingColorTexture",et._colorsTexture,L));const On=ot.morphAttributes;if((On.position!==void 0||On.normal!==void 0||On.color!==void 0)&&V.update(et,ot,qn),(Rn||ue.receiveShadow!==et.receiveShadow)&&(ue.receiveShadow=et.receiveShadow,Ye.setValue(H,"receiveShadow",et.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(Bn.envMap.value=jt,Bn.flipEnvMap.value=jt.isCubeTexture&&jt.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&tt.environment!==null&&(Bn.envMapIntensity.value=tt.environmentIntensity),Rn&&(Ye.setValue(H,"toneMappingExposure",b.toneMappingExposure),ue.needsLights&&tn(Bn,Er),Lt&&at.fog===!0&&zt.refreshFogUniforms(Bn,Lt),zt.refreshMaterialUniforms(Bn,at,st,it,p.state.transmissionRenderTarget[C.id]),ma.upload(H,rn(ue),Bn,L)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(ma.upload(H,rn(ue),Bn,L),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&Ye.setValue(H,"center",et.center),Ye.setValue(H,"modelViewMatrix",et.modelViewMatrix),Ye.setValue(H,"normalMatrix",et.normalMatrix),Ye.setValue(H,"modelMatrix",et.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){const bn=at.uniformsGroups;for(let En=0,Za=bn.length;En<Za;En++){const as=bn[En];z.update(as,qn),z.bind(as,qn)}}return qn}function tn(C,tt){C.ambientLightColor.needsUpdate=tt,C.lightProbe.needsUpdate=tt,C.directionalLights.needsUpdate=tt,C.directionalLightShadows.needsUpdate=tt,C.pointLights.needsUpdate=tt,C.pointLightShadows.needsUpdate=tt,C.spotLights.needsUpdate=tt,C.spotLightShadows.needsUpdate=tt,C.rectAreaLights.needsUpdate=tt,C.hemisphereLights.needsUpdate=tt}function on(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,tt,ot){const at=pt.get(C);at.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,at.__autoAllocateDepthBuffer===!1&&(at.__useRenderToTexture=!1),pt.get(C.texture).__webglTexture=tt,pt.get(C.depthTexture).__webglTexture=at.__autoAllocateDepthBuffer?void 0:ot,at.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,tt){const ot=pt.get(C);ot.__webglFramebuffer=tt,ot.__useDefaultFramebuffer=tt===void 0};const Ue=H.createFramebuffer();this.setRenderTarget=function(C,tt=0,ot=0){T=C,D=tt,k=ot;let at=!0,et=null,Lt=!1,Gt=!1;if(C){const jt=pt.get(C);if(jt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(H.FRAMEBUFFER,null),at=!1;else if(jt.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(jt.__hasExternalTextures)L.rebindTextures(C,pt.get(C.texture).__webglTexture,pt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ce=C.depthTexture;if(jt.__boundDepthTexture!==ce){if(ce!==null&&pt.has(ce)&&(C.width!==ce.image.width||C.height!==ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}const ye=C.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(Gt=!0);const xe=pt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(xe[tt])?et=xe[tt][ot]:et=xe[tt],Lt=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?et=pt.get(C).__webglMultisampledFramebuffer:Array.isArray(xe)?et=xe[ot]:et=xe,I.copy(C.viewport),W.copy(C.scissor),N=C.scissorTest}else I.copy(yt).multiplyScalar(st).floor(),W.copy(Nt).multiplyScalar(st).floor(),N=he;if(ot!==0&&(et=Ue),ht.bindFramebuffer(H.FRAMEBUFFER,et)&&at&&ht.drawBuffers(C,et),ht.viewport(I),ht.scissor(W),ht.setScissorTest(N),Lt){const jt=pt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+tt,jt.__webglTexture,ot)}else if(Gt){const jt=pt.get(C.texture),ye=tt;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,jt.__webglTexture,ot,ye)}else if(C!==null&&ot!==0){const jt=pt.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,jt.__webglTexture,ot)}v=-1},this.readRenderTargetPixels=function(C,tt,ot,at,et,Lt,Gt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Kt=pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Gt!==void 0&&(Kt=Kt[Gt]),Kt){ht.bindFramebuffer(H.FRAMEBUFFER,Kt);try{const jt=C.texture,ye=jt.format,xe=jt.type;if(!_t.textureFormatReadable(ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=C.width-at&&ot>=0&&ot<=C.height-et&&H.readPixels(tt,ot,at,et,lt.convert(ye),lt.convert(xe),Lt)}finally{const jt=T!==null?pt.get(T).__webglFramebuffer:null;ht.bindFramebuffer(H.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(C,tt,ot,at,et,Lt,Gt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Kt=pt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Gt!==void 0&&(Kt=Kt[Gt]),Kt)if(tt>=0&&tt<=C.width-at&&ot>=0&&ot<=C.height-et){ht.bindFramebuffer(H.FRAMEBUFFER,Kt);const jt=C.texture,ye=jt.format,xe=jt.type;if(!_t.textureFormatReadable(ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ce=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ce),H.bufferData(H.PIXEL_PACK_BUFFER,Lt.byteLength,H.STREAM_READ),H.readPixels(tt,ot,at,et,lt.convert(ye),lt.convert(xe),0);const Pe=T!==null?pt.get(T).__webglFramebuffer:null;ht.bindFramebuffer(H.FRAMEBUFFER,Pe);const Fe=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await M0(H,Fe,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ce),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Lt),H.deleteBuffer(ce),H.deleteSync(Fe),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,tt=null,ot=0){const at=Math.pow(2,-ot),et=Math.floor(C.image.width*at),Lt=Math.floor(C.image.height*at),Gt=tt!==null?tt.x:0,Kt=tt!==null?tt.y:0;L.setTexture2D(C,0),H.copyTexSubImage2D(H.TEXTURE_2D,ot,0,0,Gt,Kt,et,Lt),ht.unbindTexture()};const Ze=H.createFramebuffer(),ci=H.createFramebuffer();this.copyTextureToTexture=function(C,tt,ot=null,at=null,et=0,Lt=null){Lt===null&&(et!==0?(pa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Lt=et,et=0):Lt=0);let Gt,Kt,jt,ye,xe,ce,Pe,Fe,en;const je=C.isCompressedTexture?C.mipmaps[Lt]:C.image;if(ot!==null)Gt=ot.max.x-ot.min.x,Kt=ot.max.y-ot.min.y,jt=ot.isBox3?ot.max.z-ot.min.z:1,ye=ot.min.x,xe=ot.min.y,ce=ot.isBox3?ot.min.z:0;else{const On=Math.pow(2,-et);Gt=Math.floor(je.width*On),Kt=Math.floor(je.height*On),C.isDataArrayTexture?jt=je.depth:C.isData3DTexture?jt=Math.floor(je.depth*On):jt=1,ye=0,xe=0,ce=0}at!==null?(Pe=at.x,Fe=at.y,en=at.z):(Pe=0,Fe=0,en=0);const De=lt.convert(tt.format),ue=lt.convert(tt.type);let pn;tt.isData3DTexture?(L.setTexture3D(tt,0),pn=H.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(L.setTexture2DArray(tt,0),pn=H.TEXTURE_2D_ARRAY):(L.setTexture2D(tt,0),pn=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,tt.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,tt.unpackAlignment);const Ne=H.getParameter(H.UNPACK_ROW_LENGTH),qn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Fs=H.getParameter(H.UNPACK_SKIP_PIXELS),Rn=H.getParameter(H.UNPACK_SKIP_ROWS),Er=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,je.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,je.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,ye),H.pixelStorei(H.UNPACK_SKIP_ROWS,xe),H.pixelStorei(H.UNPACK_SKIP_IMAGES,ce);const Ye=C.isDataArrayTexture||C.isData3DTexture,Bn=tt.isDataArrayTexture||tt.isData3DTexture;if(C.isDepthTexture){const On=pt.get(C),bn=pt.get(tt),En=pt.get(On.__renderTarget),Za=pt.get(bn.__renderTarget);ht.bindFramebuffer(H.READ_FRAMEBUFFER,En.__webglFramebuffer),ht.bindFramebuffer(H.DRAW_FRAMEBUFFER,Za.__webglFramebuffer);for(let as=0;as<jt;as++)Ye&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,pt.get(C).__webglTexture,et,ce+as),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,pt.get(tt).__webglTexture,Lt,en+as)),H.blitFramebuffer(ye,xe,Gt,Kt,Pe,Fe,Gt,Kt,H.DEPTH_BUFFER_BIT,H.NEAREST);ht.bindFramebuffer(H.READ_FRAMEBUFFER,null),ht.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(et!==0||C.isRenderTargetTexture||pt.has(C)){const On=pt.get(C),bn=pt.get(tt);ht.bindFramebuffer(H.READ_FRAMEBUFFER,Ze),ht.bindFramebuffer(H.DRAW_FRAMEBUFFER,ci);for(let En=0;En<jt;En++)Ye?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,On.__webglTexture,et,ce+En):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,On.__webglTexture,et),Bn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,bn.__webglTexture,Lt,en+En):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,bn.__webglTexture,Lt),et!==0?H.blitFramebuffer(ye,xe,Gt,Kt,Pe,Fe,Gt,Kt,H.COLOR_BUFFER_BIT,H.NEAREST):Bn?H.copyTexSubImage3D(pn,Lt,Pe,Fe,en+En,ye,xe,Gt,Kt):H.copyTexSubImage2D(pn,Lt,Pe,Fe,ye,xe,Gt,Kt);ht.bindFramebuffer(H.READ_FRAMEBUFFER,null),ht.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Bn?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(pn,Lt,Pe,Fe,en,Gt,Kt,jt,De,ue,je.data):tt.isCompressedArrayTexture?H.compressedTexSubImage3D(pn,Lt,Pe,Fe,en,Gt,Kt,jt,De,je.data):H.texSubImage3D(pn,Lt,Pe,Fe,en,Gt,Kt,jt,De,ue,je):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Lt,Pe,Fe,Gt,Kt,De,ue,je.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Lt,Pe,Fe,je.width,je.height,De,je.data):H.texSubImage2D(H.TEXTURE_2D,Lt,Pe,Fe,Gt,Kt,De,ue,je);H.pixelStorei(H.UNPACK_ROW_LENGTH,Ne),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,qn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Fs),H.pixelStorei(H.UNPACK_SKIP_ROWS,Rn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Er),Lt===0&&tt.generateMipmaps&&H.generateMipmap(pn),ht.unbindTexture()},this.copyTextureToTexture3D=function(C,tt,ot=null,at=null,et=0){return pa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,tt,ot,at,et)},this.initRenderTarget=function(C){pt.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),ht.unbindTexture()},this.resetState=function(){D=0,k=0,T=null,ht.reset(),ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(t),e.unpackColorSpace=ze._getUnpackColorSpace()}}function ea(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function te(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");return[e,n]}function ee(i,t,e,n,s=.08){for(let r=0;r<16;r++){const o=n()*t,a=n()*e,c=24+n()*(Math.min(t,e)*.28),d=i.createRadialGradient(o,a,2,o,a,c),u=n()>.45;d.addColorStop(0,u?`rgba(255, 244, 224, ${s*.85})`:`rgba(46, 32, 20, ${s*.7})`),d.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=d,i.fillRect(0,0,t,e)}for(let r=0;r<Math.floor(t*e/140);r++){const o=n()*t,a=n()*e,c=1+n()*1.8;i.fillStyle=n()>.5?`rgba(255,250,240,${s*.5})`:`rgba(42,28,16,${s*.48})`,i.fillRect(o,a,c,c)}}function ne(i,t=1,e=1,n=!1){const s=new Qi(i);return s.colorSpace=$e,s.wrapS=n?zn:$r,s.wrapT=n?zn:$r,s.repeat.set(t,e),s.anisotropy=4,s.needsUpdate=!0,s}function ps(i,t,e,n,s,r){const o=Math.floor(e*.68);i.fillStyle=n,i.fillRect(0,o,t,e-o);const a=16;for(let c=0;c<t;c+=a)i.fillStyle=s,i.fillRect(c,o,2,e-o),i.fillStyle="rgba(255, 250, 240, 0.25)",i.fillRect(c+2,o,2,e-o);i.fillStyle=r,i.fillRect(0,o-8,t,10),i.fillStyle="rgba(54, 34, 18, 0.42)",i.fillRect(0,o+2,t,3),i.fillRect(0,o-9,t,2),i.fillStyle="#6B4C30",i.fillRect(0,e-22,t,22),i.fillStyle="rgba(42, 26, 14, 0.48)",i.fillRect(0,e-23,t,2)}function P_(){const i=ea(4219),t=(()=>{const[O,l]=te(256,256);l.fillStyle="#8E3B2E",l.fillRect(0,0,256,256);const M=8,E=256/M;for(let B=0;B<M;B++){const V=(i()-.5)*18;l.fillStyle=`rgb(${142+V}, ${59+V*.45}, ${46+V*.35})`,l.fillRect(B*E,0,E-1,256),l.strokeStyle="rgba(54, 18, 12, 0.24)",l.lineWidth=1.1;for(let $=0;$<6;$++){const j=B*E+3+i()*(E-6);l.beginPath(),l.moveTo(j,0),l.bezierCurveTo(j+(i()-.5)*4,85,j+(i()-.5)*4,170,j,256),l.stroke()}l.fillStyle="rgba(42, 16, 12, 0.55)",l.fillRect(B*E+E-2,0,2,256)}return ee(l,256,256,i,.08),ne(O,2,1)})(),e=(()=>{const[O,l]=te(256,256);l.fillStyle="#C9BCA6",l.fillRect(0,0,256,256);for(let M=0;M<28;M++){const E=i()*256,B=i()*256,V=16+i()*48,$=l.createRadialGradient(E,B,2,E,B,V);$.addColorStop(0,i()>.4?"rgba(112, 96, 76, 0.24)":"rgba(222, 210, 188, 0.26)"),$.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=$,l.fillRect(0,0,256,256)}l.strokeStyle="rgba(84, 68, 52, 0.36)",l.lineWidth=1.1;for(let M=0;M<6;M++){let E=i()*256,B=i()*200;l.beginPath(),l.moveTo(E,B);for(let V=0;V<5;V++)E+=(i()-.5)*22,B+=8+i()*16,l.lineTo(E,B);l.stroke()}return l.fillStyle="#735C44",l.fillRect(0,236,256,20),ee(l,256,256,i,.11),ne(O,2,1)})(),n=(()=>{const[O,l]=te(256,256),M=l.createLinearGradient(0,0,0,256);return M.addColorStop(0,"#F0E4CE"),M.addColorStop(1,"#E2D2B4"),l.fillStyle=M,l.fillRect(0,0,256,256),l.fillStyle="#7D5C3C",l.fillRect(0,230,256,26),l.fillStyle="rgba(46, 30, 16, 0.4)",l.fillRect(0,229,256,2),ee(l,256,256,i,.08),ne(O,2,1)})(),s=(()=>{const[O,l]=te(512,512);l.fillStyle="#8F7B64",l.fillRect(0,0,512,512);const M=10,E=512/M;for(let B=0;B<M;B++){const V=B*E,$=(i()-.5)*18;l.fillStyle=`rgb(${142+$}, ${122+$*.8}, ${98+$*.6})`,l.fillRect(0,V,512,E-1),l.fillStyle="rgba(54, 42, 30, 0.5)",l.fillRect(0,V+E-2,512,2)}for(let B=0;B<36;B++){const V=i()*512,$=i()*512,j=18+i()*52,lt=l.createRadialGradient(V,$,2,V,$,j);lt.addColorStop(0,"rgba(196, 186, 168, 0.24)"),lt.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=lt,l.fillRect(0,0,512,512)}return ee(l,512,512,i,.1),ne(O,2,2)})(),r=(()=>{const[O,l]=te(256,128);l.fillStyle="#7C8E6E",l.fillRect(0,0,256,128);for(let M=0;M<3;M++){const E=10+M*82;l.fillStyle="#6B7D5E",l.fillRect(E,14,72,98),l.strokeStyle="#DFC89E",l.lineWidth=3,l.strokeRect(E+4,18,64,90),l.fillStyle="#D4A14E",l.beginPath(),l.moveTo(E+36,52),l.lineTo(E+44,63),l.lineTo(E+36,74),l.lineTo(E+28,63),l.closePath(),l.fill(),l.fillStyle="#523620",l.beginPath(),l.arc(E+60,62,4,0,Math.PI*2),l.fill()}return ee(l,256,128,i,.08),ne(O,1,1,!0)})(),o=(()=>{const[O,l]=te(256,128);l.fillStyle="#5B3E26",l.fillRect(0,0,256,128);const M=["#A44638","#4E6B7B","#C99B4E","#6B8254","#8B5A42","#D4B67A","#5E4B6B"];for(let E=0;E<2;E++){const B=E===0?58:118;l.fillStyle="#7A5434",l.fillRect(6,B,244,8);let V=12;for(;V<236;){const $=10+Math.floor(i()*11),j=32+Math.floor(i()*16);l.fillStyle=M[Math.floor(i()*M.length)],l.fillRect(V,B-j,$-1,j),l.strokeStyle="rgba(34, 22, 12, 0.5)",l.strokeRect(V,B-j,$-1,j),V+=$+1}}return ee(l,256,128,i,.07),ne(O,1,1,!0)})(),a=(()=>{const[O,l]=te(256,256);l.fillStyle="#F0E5CE",l.fillRect(0,0,256,256);const M=32;for(let E=0;E<256;E+=M){l.fillStyle="rgba(132, 149, 108, 0.26)",l.fillRect(E+4,0,12,176),l.fillStyle="rgba(196, 152, 86, 0.24)",l.fillRect(E+19,0,4,176);for(let B=18;B<168;B+=36)l.strokeStyle="rgba(92, 110, 68, 0.58)",l.lineWidth=1.4,l.beginPath(),l.moveTo(E+26,B+12),l.quadraticCurveTo(E+29,B,E+26,B-10),l.stroke(),l.fillStyle="rgba(104, 124, 74, 0.62)",l.beginPath(),l.ellipse(E+23,B+2,3.2,1.8,-.5,0,Math.PI*2),l.ellipse(E+29,B-3,3.2,1.8,.5,0,Math.PI*2),l.fill(),l.fillStyle="rgba(162, 68, 52, 0.72)",l.beginPath(),l.arc(E+26,B-10,2.2,0,Math.PI*2),l.fill()}return ps(l,256,256,"#D5D4BC","rgba(84, 88, 66, 0.34)","#B6A888"),ee(l,256,256,i,.07),ne(O,2,1)})(),c=(()=>{const[O,l]=te(256,256);l.fillStyle="#EFE4CF",l.fillRect(0,0,256,256),l.strokeStyle="rgba(108, 132, 148, 0.22)",l.lineWidth=1.4;for(let B=-256;B<512;B+=42)l.beginPath(),l.moveTo(B,0),l.lineTo(B+176,176),l.moveTo(B+176,0),l.lineTo(B,176),l.stroke();const M=6,E=4;for(let B=0;B<E;B++)for(let V=0;V<M;V++){const $=(V+B%2*.5)*(256/M),j=20+B*40;l.fillStyle="rgba(112, 130, 84, 0.65)",l.beginPath(),l.ellipse($-6,j+4,5,2.5,-.5,0,Math.PI*2),l.ellipse($+6,j+4,5,2.5,.5,0,Math.PI*2),l.fill();const lt=(B+V)%2===0?"rgba(98, 126, 148, 0.78)":"rgba(176, 98, 82, 0.72)";l.fillStyle=lt;for(let ft=0;ft<5;ft++){const z=ft/5*Math.PI*2;l.beginPath(),l.arc($+Math.cos(z)*4.2,j+Math.sin(z)*4.2,2.8,0,Math.PI*2),l.fill()}l.fillStyle="#D8A852",l.beginPath(),l.arc($,j,2.4,0,Math.PI*2),l.fill()}return ps(l,256,256,"#DECBA9","rgba(102, 78, 48, 0.34)","#A8865A"),ee(l,256,256,i,.07),ne(O,2,1)})(),d=(()=>{const[O,l]=te(256,256);l.fillStyle="#B89266",l.fillRect(0,0,256,256);const M=8,E=256/M;for(let B=0;B<M;B++){const V=(i()-.5)*22;l.fillStyle=`rgb(${182+V}, ${144+V*.8}, ${100+V*.6})`,l.fillRect(B*E,0,E-1,256),l.strokeStyle="rgba(72, 46, 22, 0.25)",l.lineWidth=1.1;for(let $=0;$<6;$++){const j=B*E+4+i()*(E-8);l.beginPath(),l.moveTo(j,0),l.quadraticCurveTo(j+(i()-.5)*5,128,j,256),l.stroke()}i()>.5&&(l.fillStyle="rgba(74, 46, 22, 0.38)",l.beginPath(),l.ellipse(B*E+E*.5,40+i()*170,3.5,6,0,0,Math.PI*2),l.fill()),l.fillStyle="rgba(54, 34, 16, 0.52)",l.fillRect(B*E+E-2,0,2,256)}return l.fillStyle="#624328",l.fillRect(0,232,256,24),ee(l,256,256,i,.08),ne(O,2,1)})(),u=(()=>{const[O,l]=te(256,256);l.fillStyle="#ECDDC2",l.fillRect(0,0,256,256);for(let M=16;M<170;M+=32)for(let E=16;E<256;E+=32)l.strokeStyle="rgba(154, 114, 62, 0.38)",l.lineWidth=1.4,l.beginPath(),l.moveTo(E,M-10),l.lineTo(E+10,M),l.lineTo(E,M+10),l.lineTo(E-10,M),l.closePath(),l.stroke(),l.fillStyle="rgba(148, 72, 54, 0.45)",l.beginPath(),l.arc(E,M,2.5,0,Math.PI*2),l.fill();return ps(l,256,256,"#D9C5A2","rgba(92, 68, 42, 0.34)","#9A784E"),ee(l,256,256,i,.07),ne(O,2,1)})(),h=(()=>{const[O,l]=te(512,512);l.fillStyle="#B48A5E",l.fillRect(0,0,512,512);const M=10,E=512/M;for(let B=0;B<M;B++){const V=B*E,$=(i()-.5)*20;l.fillStyle=`rgb(${178+$}, ${136+$*.8}, ${92+$*.6})`,l.fillRect(0,V,512,E-1);const j=60+i()*390;l.fillStyle="rgba(62, 38, 18, 0.48)",l.fillRect(j,V,2,E),l.strokeStyle="rgba(84, 54, 28, 0.2)",l.lineWidth=1.2;for(let lt=0;lt<5;lt++){const ft=V+6+i()*(E-12);l.beginPath(),l.moveTo(0,ft),l.quadraticCurveTo(256,ft+(i()-.5)*6,512,ft),l.stroke()}i()>.55&&(l.fillStyle="rgba(82, 50, 24, 0.36)",l.beginPath(),l.ellipse(40+i()*430,V+E*.5,6,3,0,0,Math.PI*2),l.fill()),l.fillStyle="rgba(58, 36, 18, 0.5)",l.fillRect(0,V+E-2,512,2)}return ee(l,512,512,i,.08),ne(O,3,2)})();function f(O){return(O+34)/68*1024}function m(O){return(O+29)/58*1024}function g(O){const[l,M]=te(1024,1024),E=ea(O?9921:7713);M.fillStyle=O?"#E4ECF0":"#6E804B",M.fillRect(0,0,1024,1024);for(let V=0;V<120;V++){const $=E()*1024,j=E()*1024,lt=45+E()*135,ft=M.createRadialGradient($,j,4,$,j,lt);if(O){const z=["rgba(202, 216, 228, 0.24)","rgba(252, 253, 255, 0.36)","rgba(182, 198, 212, 0.18)"];ft.addColorStop(0,z[Math.floor(E()*z.length)])}else{const z=["rgba(134, 150, 82, 0.26)","rgba(84, 102, 54, 0.28)","rgba(166, 150, 88, 0.22)","rgba(104, 124, 68, 0.22)"];ft.addColorStop(0,z[Math.floor(E()*z.length)])}ft.addColorStop(1,"rgba(0,0,0,0)"),M.fillStyle=ft,M.fillRect(0,0,1024,1024)}function B(V,$,j,lt,ft=.92){M.save(),M.translate(f(V),m($)),M.scale(1,lt/j*(68/58));const z=j/68*1024,St=M.createRadialGradient(0,0,z*.38,0,0,z);O?(St.addColorStop(0,`rgba(206, 212, 214, ${ft})`),St.addColorStop(.72,`rgba(216, 222, 226, ${ft*.72})`),St.addColorStop(1,"rgba(216, 222, 226, 0)")):(St.addColorStop(0,`rgba(192, 170, 138, ${ft})`),St.addColorStop(.7,`rgba(182, 160, 128, ${ft*.74})`),St.addColorStop(1,"rgba(182, 160, 128, 0)")),M.fillStyle=St,M.beginPath(),M.arc(0,0,z,0,Math.PI*2),M.fill(),M.restore()}B(.4,5.1,8.8,3.6,.95),B(.3,9.8,3.2,4.4,.85),B(-8.6,1,3.2,6.2,.92),B(-6.2,4.8,3.8,2.8,.85);for(let V=0;V<650;V++){const $=-10.5+E()*20.5,j=-2.5+E()*12;if(!(j>2.4&&j<8.4&&$>-8.5&&$<8.2||$>-10.8&&$<-6.4&&j>-3.5&&j<6.5))continue;const ft=f($),z=m(j),St=1+E()*2.2;M.fillStyle=O?E()>.5?"rgba(156, 164, 170, 0.42)":"rgba(245, 250, 254, 0.55)":E()>.5?"rgba(136, 114, 86, 0.45)":"rgba(222, 206, 178, 0.48)",M.beginPath(),M.ellipse(ft,z,St,St*.72,E()*Math.PI,0,Math.PI*2),M.fill()}for(let V=0;V<720;V++){const $=E()*1024,j=E()*1024;if(O)M.strokeStyle="rgba(148, 146, 138, 0.28)",M.lineWidth=1,M.beginPath(),M.moveTo($,j),M.lineTo($+(E()-.5)*4,j-3-E()*4),M.stroke();else if(M.strokeStyle=E()>.45?"rgba(66, 82, 40, 0.42)":"rgba(148, 164, 90, 0.42)",M.lineWidth=1.3,M.beginPath(),M.moveTo($,j),M.lineTo($+(E()-.5)*5,j-4-E()*6),M.stroke(),E()>.9){const lt=["#F6E6A2","#FAF6EC","#9AB4D2","#E29E84"][Math.floor(E()*4)];M.fillStyle=lt,M.beginPath(),M.arc($,j-5,1.8,0,Math.PI*2),M.fill()}}return ee(M,1024,1024,E,O?.05:.07),ne(l,1,1,!0)}const _=g(!1),x=g(!0),p=(()=>{const[O,l]=te(256,128);l.fillStyle="#534F47",l.fillRect(0,0,256,128);for(let M=0;M<3;M++){let E=M%2*-18;for(;E<256;){const B=28+i()*26,V=36+(i()-.5)*6,$=M*42+3,j=110+Math.floor((i()-.5)*34);l.fillStyle=`rgb(${j}, ${j-4}, ${j-10})`,l.beginPath(),l.roundRect(E+2,$,B-4,V,6),l.fill(),l.strokeStyle="rgba(38, 34, 28, 0.55)",l.lineWidth=2,l.stroke(),E+=B}}return ee(l,256,128,i,.07),ne(O,4,1)})(),w=(()=>{const[O,l]=te(256,128),M=["#9A4436","#E5D6BC","#4C5F6B","#C79B58","#E5D6BC","#7A8258","#9A4436"],E=256/16;for(let B=0;B<16;B++)l.fillStyle=M[B%M.length],l.fillRect(B*E,0,E+1,128);for(let B=0;B<128;B+=4)l.fillStyle=B%8===0?"rgba(255,248,236,0.18)":"rgba(42,28,18,0.16)",l.fillRect(0,B,256,2);return ee(l,256,128,i,.07),ne(O,1,1)})(),A=(()=>{const[O,l]=te(256,256);l.fillStyle="#966A42",l.fillRect(0,0,256,256);for(let M=0;M<42;M++){l.strokeStyle=i()>.5?"rgba(54, 34, 16, 0.28)":"rgba(192, 148, 100, 0.22)",l.lineWidth=1.5;const E=i()*256;l.beginPath(),l.moveTo(0,E),l.quadraticCurveTo(128,E+(i()-.5)*10,256,E),l.stroke()}return ee(l,256,256,i,.08),ne(O,1,1)})(),b=(()=>{const[O,l]=te(256,256);l.fillStyle="#5F422A",l.fillRect(0,0,256,256);for(let M=0;M<36;M++){l.strokeStyle="rgba(28, 16, 8, 0.32)",l.lineWidth=1.6;const E=i()*256;l.beginPath(),l.moveTo(0,E),l.lineTo(256,E+(i()-.5)*6),l.stroke()}return ee(l,256,256,i,.08),ne(O,1,1)})(),U=(()=>{const[O,l]=te(256,256),M=8,E=256/M,B=["#A54A3A","#EFE3CE","#C98A54","#E5D3B3"];for(let V=0;V<M;V++)for(let $=0;$<M;$++)l.fillStyle=($+V)%2===0?B[0]:B[($+V*2)%2===0?1:3],($*3+V)%5===0&&(l.fillStyle=B[2]),l.fillRect($*E,V*E,E,E),l.strokeStyle="rgba(65, 36, 24, 0.28)",l.strokeRect($*E,V*E,E,E);return ee(l,256,256,i,.07),ne(O,1,1)})(),D=(()=>{const[O,l]=te(128,128);l.fillStyle="#F5EBDA",l.fillRect(0,0,128,128),l.fillStyle="rgba(168, 66, 52, 0.65)";for(let M=0;M<128;M+=16)l.fillRect(M,0,8,128),l.fillRect(0,M,128,8);return ee(l,128,128,i,.06),ne(O,1,1)})(),k=(()=>{const[O,l]=te(128,256);l.fillStyle="#EAE4D8",l.fillRect(0,0,128,256);for(let M=0;M<48;M++){const E=i()*256,B=i()*110,V=10+i()*28;l.fillStyle=i()>.35?"rgba(54, 48, 42, 0.72)":"rgba(130, 114, 92, 0.45)",l.fillRect(B,E,V,2+i()*3)}return ee(l,128,256,i,.06),ne(O,1,2)})(),T=(()=>{const[O,l]=te(256,256);l.fillStyle="#6A7D43",l.fillRect(0,0,256,256);const M=["#7E934E","#B4A54E","#566835","#93A259","#C8AC54"];for(let E=0;E<240;E++)l.fillStyle=M[Math.floor(i()*M.length)],l.beginPath(),l.ellipse(i()*256,i()*256,6+i()*10,4+i()*7,i()*Math.PI,0,Math.PI*2),l.fill();return ee(l,256,256,i,.08),ne(O,1,1)})(),v=(()=>{const[O,l]=te(256,256);l.fillStyle="#CFD9DD",l.fillRect(0,0,256,256);const M=["#EBF2F6","#B7C6CE","#94A39B","#DCE6EB"];for(let E=0;E<200;E++)l.fillStyle=M[Math.floor(i()*M.length)],l.beginPath(),l.ellipse(i()*256,i()*256,7+i()*10,5+i()*7,i()*Math.PI,0,Math.PI*2),l.fill();return ee(l,256,256,i,.06),ne(O,1,1)})(),y=(()=>{const[O,l]=te(256,256);l.fillStyle="#364A34",l.fillRect(0,0,256,256);const M=["#2B3D2A","#445C3E","#4F6946","#253524"];for(let E=0;E<240;E++)l.fillStyle=M[Math.floor(i()*M.length)],l.beginPath(),l.ellipse(i()*256,i()*256,5+i()*9,3+i()*5,i()*Math.PI,0,Math.PI*2),l.fill();return ee(l,256,256,i,.07),ne(O,1,1)})(),I=(()=>{const[O,l]=te(256,256);l.fillStyle="#4B5E52",l.fillRect(0,0,256,256);const M=["#DCE6EC","#EFF5F8","#3B4F42","#BACAD2"];for(let E=0;E<240;E++)l.fillStyle=M[Math.floor(i()*M.length)],l.beginPath(),l.ellipse(i()*256,i()*256,6+i()*10,4+i()*6,i()*Math.PI,0,Math.PI*2),l.fill();return ee(l,256,256,i,.06),ne(O,1,1)})(),W=(()=>{const[O,l]=te(128,128);return l.fillStyle="#333438",l.fillRect(0,0,128,128),ee(l,128,128,i,.12),ne(O,1,1)})(),N=(()=>{const[O,l]=te(256,256);l.fillStyle="#4B3E35",l.fillRect(0,0,256,256);for(let M=0;M<8;M++){const E=M*32;for(let B=0;B<8;B++){const V=B*32+M%2*16-16,$=(i()-.5)*18;l.fillStyle=`rgb(${78+$}, ${64+$*.8}, ${55+$*.7})`,l.fillRect(V,E,30,30),l.strokeStyle="rgba(26, 20, 16, 0.52)",l.strokeRect(V,E,30,30)}}return ee(l,256,256,i,.08),ne(O,2,2)})(),q=(()=>{const[O,l]=te(256,256);return l.fillStyle="#E6EEF2",l.fillRect(0,0,256,256),ee(l,256,256,i,.06),ne(O,1,1)})(),Z=(()=>{const[O,l]=te(128,128);return l.fillStyle="#B89468",l.fillRect(0,0,128,128),l.fillStyle="#9C7A52",l.fillRect(0,58,128,12),l.strokeStyle="rgba(66, 46, 24, 0.48)",l.lineWidth=3,l.strokeRect(2,2,124,124),ee(l,128,128,i,.1),ne(O,1,1)})(),J=(()=>{const[O,l]=te(128,96);return l.fillStyle="#D9E4E8",l.fillRect(0,0,128,54),l.fillStyle="#849A5C",l.fillRect(0,54,128,42),l.fillStyle="#963C2E",l.fillRect(46,42,34,24),l.fillStyle="#4A3C32",l.beginPath(),l.moveTo(40,44),l.lineTo(63,26),l.lineTo(86,44),l.fill(),l.fillStyle="#F2E8D5",l.fillRect(58,50,8,8),ee(l,128,96,i,.08),ne(O,1,1,!0)})(),it=(()=>{const[O,l]=te(128,128),M=l.createRadialGradient(64,64,6,64,64,58);M.addColorStop(0,"rgba(28, 18, 10, 0.52)"),M.addColorStop(.6,"rgba(28, 18, 10, 0.24)"),M.addColorStop(1,"rgba(28, 18, 10, 0)"),l.fillStyle=M,l.fillRect(0,0,128,128);const E=new Qi(O);return E.colorSpace=$e,E})(),st=(()=>{const[O,l]=te(256,256);l.fillStyle="#8FA07F",l.fillRect(0,0,256,256),l.strokeStyle="#53432E",l.lineWidth=6,l.strokeRect(18,18,220,220),l.fillStyle="#D5B57B",l.fillRect(28,28,200,200),l.strokeStyle="#6E7F5E",l.lineWidth=4,l.strokeRect(36,36,184,184),l.strokeStyle="#4B3624",l.lineWidth=2.5,l.beginPath(),l.moveTo(128,198),l.quadraticCurveTo(116,140,128,72),l.stroke(),l.fillStyle="#5E784B";for(const[M,E,B]of[[104,154,-.6],[152,154,.6],[96,118,-.5],[160,118,.5]])l.save(),l.translate(M,E),l.rotate(B),l.beginPath(),l.ellipse(0,0,20,9,0,0,Math.PI*2),l.fill(),l.stroke(),l.restore();l.fillStyle="#B8543A";for(let M=0;M<6;M++){const E=M/6*Math.PI*2;l.beginPath(),l.arc(128+Math.cos(E)*16,86+Math.sin(E)*16,12,0,Math.PI*2),l.fill(),l.stroke()}return l.fillStyle="#E5B85B",l.beginPath(),l.arc(128,86,11,0,Math.PI*2),l.fill(),l.stroke(),l.fillStyle="#38312B",l.fillRect(4,52,30,10),l.fillRect(4,192,30,10),ee(l,256,256,i,.1),ne(O,1,1,!0)})(),bt=(()=>{const[O,l]=te(256,256);l.fillStyle="#B6844E",l.fillRect(0,0,256,256);for(let M=0;M<5;M++){const E=M*51;l.fillStyle=M%2===0?"rgba(138, 92, 46, 0.25)":"rgba(232, 188, 130, 0.18)",l.fillRect(0,E,256,51),l.strokeStyle="rgba(54, 34, 18, 0.55)",l.lineWidth=2,l.beginPath(),l.moveTo(0,E),l.lineTo(256,E),l.stroke();for(let B=0;B<6;B++){l.strokeStyle="rgba(66, 42, 20, 0.22)",l.lineWidth=1.2,l.beginPath();const V=E+8+B*7;l.moveTo(0,V),l.bezierCurveTo(85,V+(i()-.5)*8,170,V+(i()-.5)*8,256,V),l.stroke()}}for(const[M,E,B]of[[68,84,24],[185,166,18],[142,58,14]])l.strokeStyle="rgba(58, 36, 18, 0.34)",l.lineWidth=3,l.beginPath(),l.arc(M,E,B,0,Math.PI*2),l.stroke();for(let M=0;M<18;M++){l.strokeStyle="rgba(48, 28, 14, 0.38)",l.lineWidth=1.2;const E=20+i()*210,B=15+i()*220;l.beginPath(),l.moveTo(E,B),l.lineTo(E+(i()-.5)*28,B+(i()-.5)*14),l.stroke()}return ee(l,256,256,i,.11),ne(O,1,1)})(),Bt=(()=>{const[O,l]=te(256,256);l.fillStyle="#332E2A",l.fillRect(0,0,256,256),l.strokeStyle="#534B44",l.lineWidth=5,l.strokeRect(14,14,228,228),l.strokeStyle="#201C19",l.lineWidth=3,l.strokeRect(22,22,212,212);for(let M=0;M<420;M++)l.fillStyle=i()>.5?"rgba(110, 96, 84, 0.16)":"rgba(16, 12, 10, 0.28)",l.fillRect(i()*256,i()*256,2+i()*4,2+i()*4);return l.strokeStyle="rgba(118, 106, 94, 0.42)",l.lineWidth=2.5,l.beginPath(),l.ellipse(128,128,56,36,0,0,Math.PI*2),l.stroke(),ee(l,256,256,i,.08),ne(O,1,1,!0)})(),yt=(()=>{const[O,l]=te(256,160);l.fillStyle="#5B3A24",l.fillRect(0,0,256,160),l.strokeStyle="#2D1A0E",l.lineWidth=6,l.strokeRect(4,4,248,152),l.fillStyle="#D8C59E",l.fillRect(18,20,118,92),l.strokeStyle="rgba(92, 68, 42, 0.45)",l.lineWidth=2;for(let E=22;E<136;E+=6)l.beginPath(),l.moveTo(E,20),l.lineTo(E,112),l.stroke();for(let E=24;E<112;E+=6)l.beginPath(),l.moveTo(18,E),l.lineTo(136,E),l.stroke();const M=l.createLinearGradient(148,22,238,96);M.addColorStop(0,"#FFE394"),M.addColorStop(1,"#F2A83B"),l.fillStyle=M,l.fillRect(148,24,90,56),l.strokeStyle="#382212",l.lineWidth=3,l.strokeRect(148,24,90,56),l.strokeStyle="#4E2E14",l.lineWidth=1.5;for(let E=156;E<=230;E+=8)l.beginPath(),l.moveTo(E,48),l.lineTo(E,58),l.stroke();l.strokeStyle="#B83024",l.lineWidth=2.5,l.beginPath(),l.moveTo(192,26),l.lineTo(192,78),l.stroke();for(const E of[46,108,170,218])l.fillStyle="#C99A49",l.beginPath(),l.arc(E,134,11,0,Math.PI*2),l.fill(),l.strokeStyle="#3A2412",l.lineWidth=2,l.stroke();return ee(l,256,160,i,.06),ne(O,1,1,!0)})(),Nt=(()=>{const[O,l]=te(256,160);l.fillStyle="#5C7485",l.fillRect(0,0,256,160),l.strokeStyle="rgba(32, 42, 50, 0.45)",l.lineWidth=2;for(const M of[40,80,120])l.beginPath(),l.moveTo(0,M),l.lineTo(256,M),l.stroke();return l.strokeStyle="#D5BC88",l.lineWidth=3,l.strokeRect(16,16,224,128),l.fillStyle="#2B2622",l.fillRect(42,0,16,135),l.fillRect(198,0,16,135),l.beginPath(),l.arc(128,48,12,0,Math.PI*2),l.fill(),ee(l,256,160,i,.1),ne(O,1,1,!0)})(),he=(()=>{const[O,l]=te(256,160);l.fillStyle="#E6DAC4",l.fillRect(0,0,256,160);const M=[[14,10,"#C8B89E"],[28,6,"#8FA18B"],[38,12,"#DFD2BC"],[54,8,"#B8836E"],[66,28,"#E4D8C2"],[98,6,"#7E93A1"],[108,28,"#E4D8C2"],[140,8,"#B8836E"],[152,12,"#DFD2BC"],[168,6,"#8FA18B"],[178,10,"#C8B89E"],[194,48,"#E6DAC4"]];for(const[E,B,V]of M)l.fillStyle=V,l.fillRect(E,8,B,144);for(let E=10;E<150;E+=4)l.fillStyle=E%8===0?"rgba(84, 62, 42, 0.08)":"rgba(255, 250, 240, 0.14)",l.fillRect(10,E,236,1.5);l.fillStyle="#EFE6D5";for(let E=12;E<148;E+=6)l.fillRect(0,E,10,3),l.fillRect(246,E,10,3);return ee(l,256,160,i,.06),ne(O,1,1,!0)})(),gt=(()=>{const[O,l]=te(128,128);l.fillStyle="#9C4B3B",l.fillRect(0,0,128,128),l.strokeStyle="rgba(242, 224, 198, 0.45)",l.lineWidth=2;for(let M=8;M<128;M+=16)for(let E=0;E<128;E+=16)l.beginPath(),l.moveTo(E,M),l.lineTo(E+8,M+6),l.lineTo(E+16,M),l.stroke();return ee(l,128,128,i,.08),ne(O,2,2)})(),Et=(()=>{const[O,l]=te(128,160);l.fillStyle="#5C3D24",l.fillRect(0,0,128,160),l.fillStyle="#F2E8D2",l.fillRect(14,14,100,132),l.strokeStyle="#9B8768",l.lineWidth=2,l.strokeRect(20,20,88,120),l.strokeStyle="#4B633C",l.lineWidth=2.5,l.beginPath(),l.moveTo(64,132),l.quadraticCurveTo(56,86,66,38),l.stroke(),l.fillStyle="#658050";for(const[M,E,B]of[[50,102,-.6],[76,94,.6],[48,72,-.5],[78,66,.5]])l.save(),l.translate(M,E),l.rotate(B),l.beginPath(),l.ellipse(0,0,12,5,0,0,Math.PI*2),l.fill(),l.restore();l.fillStyle="#C4503B";for(const[M,E]of[[66,38],[54,48],[76,50],[62,58]])l.beginPath(),l.arc(M,E,6,0,Math.PI*2),l.fill();return ee(l,128,160,i,.08),ne(O,1,1,!0)})(),Ot=(()=>{const[O,l]=te(256,256);l.fillStyle="#6E695E",l.fillRect(0,0,256,256);for(let M=0;M<8;M++){const E=M*32,B=M%2*20;for(let V=-1;V<7;V++){const $=V*42+B,j=110+Math.floor(i()*44);l.fillStyle=`rgb(${j}, ${j-4}, ${j-10})`,l.beginPath(),l.roundRect($+2,E+2,38,28,6),l.fill(),l.strokeStyle="rgba(42, 36, 28, 0.55)",l.lineWidth=2,l.stroke(),i()>.65&&(l.fillStyle="rgba(92, 118, 62, 0.45)",l.beginPath(),l.arc($+12+i()*18,E+24,6+i()*6,0,Math.PI*2),l.fill())}}return ee(l,256,256,i,.1),ne(O,2,1)})(),Dt=(()=>{const[O,l]=te(64,64),M=l.createLinearGradient(0,0,0,64);M.addColorStop(0,"rgba(30, 18, 8, 0.42)"),M.addColorStop(.5,"rgba(30, 18, 8, 0.14)"),M.addColorStop(1,"rgba(30, 18, 8, 0)"),l.fillStyle=M,l.fillRect(0,0,64,64);const E=new Qi(O);return E.colorSpace=$e,E})(),Pt=(()=>{const[O,l]=te(128,128),M=l.createRadialGradient(64,64,2,64,64,60);M.addColorStop(0,"rgba(255, 240, 195, 0.95)"),M.addColorStop(.35,"rgba(255, 192, 92, 0.45)"),M.addColorStop(1,"rgba(255, 160, 60, 0)"),l.fillStyle=M,l.fillRect(0,0,128,128);const E=new Qi(O);return E.colorSpace=$e,E})(),Wt=(()=>{const[O,l]=te(512,512),M=l.createLinearGradient(0,0,512,512);M.addColorStop(0,"#BC8954"),M.addColorStop(.5,"#A97442"),M.addColorStop(1,"#986536"),l.fillStyle=M,l.fillRect(0,0,512,512);const E=4,B=512/E;for(let V=0;V<E;V++){const $=V*B;l.fillStyle=V%2===0?"rgba(255, 224, 172, 0.14)":"rgba(62, 34, 14, 0.11)",l.fillRect(0,$,512,B),l.strokeStyle="rgba(48, 28, 14, 0.48)",l.lineWidth=2.2,l.beginPath(),l.moveTo(0,$+1);for(let j=32;j<=512;j+=32)l.lineTo(j,$+1+(i()-.5)*2.2);l.stroke(),l.strokeStyle="rgba(248, 218, 168, 0.34)",l.lineWidth=1.4,l.beginPath(),l.moveTo(0,$+4),l.lineTo(512,$+4),l.stroke()}for(let V=0;V<68;V++){const $=i()*512,j=i()>.38;l.strokeStyle=j?"rgba(54, 30, 14, 0.28)":"rgba(242, 206, 152, 0.24)",l.lineWidth=j?1.2+i()*1.4:1+i()*1.2,l.beginPath(),l.moveTo(0,$),l.bezierCurveTo(170,$+(i()-.5)*18,340,$+(i()-.5)*18,512,$+(i()-.5)*8),l.stroke()}for(let V=0;V<5;V++){const $=54+i()*404,j=44+i()*424,lt=14+i()*16,ft=6+i()*6;for(let z=3;z>=1;z--)l.strokeStyle=z===1?"rgba(42, 22, 10, 0.58)":"rgba(66, 38, 18, 0.32)",l.lineWidth=1.5,l.beginPath(),l.ellipse($,j,lt*(z/3),ft*(z/3),(i()-.5)*.2,0,Math.PI*2),l.stroke()}return l.strokeStyle="rgba(48, 28, 14, 0.36)",l.lineWidth=6,l.strokeRect(3,3,506,506),ee(l,512,512,i,.09),ne(O,1,1)})(),Ht=(()=>{const[O,l]=te(512,512),M=l.createLinearGradient(0,0,512,512);M.addColorStop(0,"#E8DAC1"),M.addColorStop(.55,"#DECBA9"),M.addColorStop(1,"#CEB58E"),l.fillStyle=M,l.fillRect(0,0,512,512);for(let E=0;E<60;E++){const B=i()*512;l.strokeStyle=i()>.45?"rgba(138, 96, 56, 0.16)":"rgba(255, 248, 236, 0.26)",l.lineWidth=1.5+i()*2.5,l.beginPath(),l.moveTo(0,B),l.quadraticCurveTo(256,B+(i()-.5)*10,512,B),l.stroke()}return l.strokeStyle="rgba(56, 36, 20, 0.38)",l.lineWidth=5,l.strokeRect(4,4,504,504),ee(l,512,512,i,.08),ne(O,1,1)})(),nt=(()=>{const[O,l]=te(256,128);l.fillStyle="#C9954E",l.fillRect(0,0,256,128),l.fillStyle="#D7A862",l.fillRect(14,14,228,100),l.strokeStyle="#3C2414",l.lineWidth=3.5,l.strokeRect(6,6,244,116),l.strokeStyle="rgba(60, 36, 20, 0.65)",l.lineWidth=2,l.strokeRect(16,16,224,96);for(const[M,E]of[[30,30],[226,30],[30,98],[226,98]])l.fillStyle="#7A4B2E",l.beginPath(),l.arc(M,E,4.5,0,Math.PI*2),l.fill(),l.fillStyle="#F2E5C9",l.beginPath(),l.arc(M,E,2,0,Math.PI*2),l.fill();return ee(l,256,128,i,.08),ne(O,1,1,!0)})(),be=(()=>{const[O,l]=te(256,128);l.fillStyle="#788E6D",l.fillRect(0,0,256,128),l.fillStyle="#E8DAC0",l.fillRect(16,16,224,96),l.strokeStyle="#332012",l.lineWidth=3.8,l.strokeRect(5,5,246,118),l.strokeStyle="#4B321E",l.lineWidth=2.2,l.strokeRect(16,16,224,96);for(const M of[-1,1]){const E=128+M*66;l.strokeStyle="#536D48",l.lineWidth=2.4,l.beginPath(),l.moveTo(E-M*26,68),l.quadraticCurveTo(E,48,E+M*24,66),l.stroke(),l.fillStyle="#6B885A";for(const[B,V,$]of[[-12,-6,-.5],[10,-8,.5],[0,8,.1]])l.save(),l.translate(E+B*M,64+V),l.rotate($*M),l.beginPath(),l.ellipse(0,0,8,4,0,0,Math.PI*2),l.fill(),l.restore();l.fillStyle="#B84D38";for(let B=0;B<5;B++){const V=B/5*Math.PI*2;l.beginPath(),l.arc(E+Math.cos(V)*7,62+Math.sin(V)*7,4.5,0,Math.PI*2),l.fill()}l.fillStyle="#E6B655",l.beginPath(),l.arc(E,62,4.2,0,Math.PI*2),l.fill(),l.strokeStyle="#3B2414",l.lineWidth=1.2,l.stroke()}return ee(l,256,128,i,.08),ne(O,1,1,!0)})(),ge=(()=>{const[O,l]=te(512,512),M=6,E=5,B=512/M,V=512/E,$=["#7C9068","#C89B58","#6B828C","#DFD1B4","#94A37A","#B57B4C"];for(let j=0;j<E;j++)for(let lt=0;lt<M;lt++){const ft=lt*B,z=j*V,St=$[(j*3+lt*2+j%2)%$.length];l.fillStyle=St,l.fillRect(ft,z,B+1,V+1);const rt=l.createRadialGradient(ft+B*.45,z+V*.4,4,ft+B*.5,z+V*.5,B*.72);rt.addColorStop(0,"rgba(255, 248, 232, 0.18)"),rt.addColorStop(1,"rgba(48, 30, 16, 0.14)"),l.fillStyle=rt,l.fillRect(ft,z,B,V);const mt=(j+lt*2)%4;if(mt===0){l.strokeStyle="rgba(248, 238, 218, 0.28)",l.lineWidth=2;for(let R=ft+10;R<ft+B-6;R+=12)l.beginPath(),l.moveTo(R,z+6),l.lineTo(R,z+V-6),l.stroke()}else if(mt===1){l.fillStyle="rgba(252, 244, 224, 0.34)";for(let R=z+18;R<z+V-10;R+=22)for(let P=ft+16;P<ft+B-10;P+=22)l.beginPath(),l.arc(P,R,2.6,0,Math.PI*2),l.fill()}else mt===2&&(l.strokeStyle="rgba(54, 34, 18, 0.28)",l.lineWidth=1.6,l.beginPath(),l.moveTo(ft+B/2,z+18),l.lineTo(ft+B-18,z+V/2),l.lineTo(ft+B/2,z+V-18),l.lineTo(ft+18,z+V/2),l.closePath(),l.stroke());l.strokeStyle="rgba(52, 32, 18, 0.56)",l.lineWidth=2,l.strokeRect(ft,z,B,V),l.save(),l.setLineDash([5,5]),l.strokeStyle="rgba(246, 236, 212, 0.58)",l.lineWidth=1.6,l.strokeRect(ft+5,z+5,B-10,V-10),l.restore()}return l.strokeStyle="#566948",l.lineWidth=14,l.strokeRect(7,7,498,498),l.strokeStyle="#332012",l.lineWidth=4,l.strokeRect(2,2,508,508),ee(l,512,512,i,.09),ne(O,1,1,!0)})(),H=(()=>{const[O,l]=te(512,512),M=6,E=5,B=512/M,V=512/E,$=["#B34E39","#EDE0C8","#78916A","#D69F52","#C56A48","#E2CEAA"];for(let j=0;j<E;j++)for(let lt=0;lt<M;lt++){const ft=lt*B,z=j*V,St=(j*2+lt+(j%2===0?0:2))%$.length;l.fillStyle=$[St],l.fillRect(ft,z,B+1,V+1);const rt=l.createRadialGradient(ft+B*.44,z+V*.38,4,ft+B*.5,z+V*.5,B*.7);if(rt.addColorStop(0,"rgba(255, 250, 236, 0.24)"),rt.addColorStop(.75,"rgba(255, 240, 215, 0.0)"),rt.addColorStop(1,"rgba(54, 28, 16, 0.22)"),l.fillStyle=rt,l.fillRect(ft,z,B,V),St===1||St===5){const mt=ft+B/2,R=z+V/2;l.fillStyle="#B34E39";for(let P=0;P<6;P++){const Y=P/6*Math.PI*2;l.beginPath(),l.ellipse(mt+Math.cos(Y)*11,R+Math.sin(Y)*11,6,3.6,Y,0,Math.PI*2),l.fill()}l.fillStyle="#E0A84B",l.beginPath(),l.arc(mt,R,5.5,0,Math.PI*2),l.fill(),l.strokeStyle="rgba(58, 30, 16, 0.55)",l.lineWidth=1.2,l.stroke()}else if(St===0||St===2){const mt=ft+B/2,R=z+V/2;l.strokeStyle="rgba(248, 236, 212, 0.55)",l.lineWidth=2,l.beginPath(),l.moveTo(mt,R-16),l.lineTo(mt+16,R),l.lineTo(mt,R+16),l.lineTo(mt-16,R),l.closePath(),l.stroke(),l.fillStyle="rgba(248, 236, 212, 0.65)",l.beginPath(),l.arc(mt,R,3.2,0,Math.PI*2),l.fill()}l.strokeStyle="rgba(54, 28, 16, 0.62)",l.lineWidth=2.2,l.strokeRect(ft,z,B,V),l.save(),l.setLineDash([5,5]),l.strokeStyle="rgba(250, 240, 218, 0.65)",l.lineWidth=1.6,l.strokeRect(ft+6,z+6,B-12,V-12),l.restore()}return l.strokeStyle="#993E2D",l.lineWidth=16,l.strokeRect(8,8,496,496),l.strokeStyle="#331D11",l.lineWidth=4.5,l.strokeRect(2,2,508,508),ee(l,512,512,i,.09),ne(O,1,1,!0)})(),Oe=(()=>{const[O,l]=te(256,256),M=l.createRadialGradient(128,122,16,128,128,148);M.addColorStop(0,"#F7EFE0"),M.addColorStop(.72,"#EAE0CB"),M.addColorStop(1,"#D2C2A6"),l.fillStyle=M,l.fillRect(0,0,256,256),l.strokeStyle="rgba(130, 108, 82, 0.12)",l.lineWidth=1;for(let E=0;E<256;E+=6)l.beginPath(),l.moveTo(0,E),l.lineTo(256,E),l.stroke(),l.beginPath(),l.moveTo(E,0),l.lineTo(E,256),l.stroke();return l.strokeStyle="rgba(155, 76, 56, 0.42)",l.lineWidth=2.5,l.setLineDash([6,4]),l.strokeRect(18,18,220,220),l.setLineDash([]),l.strokeStyle="rgba(72, 50, 32, 0.22)",l.lineWidth=3,l.beginPath(),l.moveTo(64,124),l.quadraticCurveTo(128,138,192,122),l.stroke(),ee(l,256,256,i,.08),ne(O,1,1,!0)})(),xt=(()=>{const[O,l]=te(512,512),M=l.createLinearGradient(0,0,0,360);M.addColorStop(0,"#E3D4B4"),M.addColorStop(.5,"#EADEC2"),M.addColorStop(1,"#DCCAA6"),l.fillStyle=M,l.fillRect(0,0,512,512);for(let E=0;E<512;E+=32)l.fillStyle=E/32%2===0?"rgba(196, 174, 136, 0.16)":"rgba(255, 248, 232, 0.12)",l.fillRect(E,0,14,350);for(let E=0;E<4;E++)for(let B=0;B<6;B++){const V=B*86+(E%2===0?28:70),$=E*82+44;if(!($>325)){l.strokeStyle="rgba(104, 120, 86, 0.52)",l.lineWidth=1.8,l.beginPath(),l.moveTo(V,$+14),l.quadraticCurveTo(V-4,$,V+2,$-14),l.stroke(),l.fillStyle="rgba(116, 134, 96, 0.48)";for(const[j,lt,ft]of[[-6,2,-.5],[6,-2,.5]])l.save(),l.translate(V+j,$+lt),l.rotate(ft),l.beginPath(),l.ellipse(0,0,6,3,0,0,Math.PI*2),l.fill(),l.restore();l.fillStyle="rgba(184, 118, 62, 0.55)",l.beginPath(),l.arc(V+2,$-15,3.6,0,Math.PI*2),l.fill()}}return ps(l,512,512,"#CFC5AC","rgba(62, 44, 26, 0.32)","#8E6A45"),l.fillStyle="#7A5837",l.fillRect(0,0,512,12),l.fillStyle="rgba(42, 24, 12, 0.48)",l.fillRect(0,12,512,3),ee(l,512,512,i,.11),ne(O,1.4,1)})(),_t=(()=>{const[O,l]=te(512,256);l.clearRect(0,0,512,256);const M=44,E=26,B=424,V=204;l.strokeStyle="#DFD1B4",l.lineWidth=3;for(let lt=E+12;lt<=E+V-12;lt+=11){const ft=(i()-.5)*6;l.beginPath(),l.moveTo(M+2,lt),l.lineTo(M-28+ft,lt+(i()-.5)*5),l.stroke(),l.beginPath(),l.moveTo(M+B-2,lt),l.lineTo(M+B+28+ft,lt+(i()-.5)*5),l.stroke()}l.strokeStyle="rgba(54, 34, 18, 0.45)",l.lineWidth=1.2;for(let lt=E+12;lt<=E+V-12;lt+=11)l.beginPath(),l.moveTo(M-2,lt+1.5),l.lineTo(M-24,lt+1.5),l.stroke(),l.beginPath(),l.moveTo(M+B+2,lt+1.5),l.lineTo(M+B+24,lt+1.5),l.stroke();l.save(),l.beginPath(),l.roundRect(M,E,B,V,28),l.clip();const $=[{w:34,col:"#A84E3B"},{w:18,col:"#E5D5B6"},{w:28,col:"#778D64"},{w:16,col:"#D29A4E"},{w:40,col:"#DFCEAE"},{w:26,col:"#677E86"},{w:18,col:"#A84E3B"},{w:64,col:"#E4D4B4"},{w:18,col:"#A84E3B"},{w:26,col:"#677E86"},{w:40,col:"#DFCEAE"},{w:16,col:"#D29A4E"},{w:28,col:"#778D64"},{w:18,col:"#E5D5B6"},{w:44,col:"#A84E3B"}];let j=M;for(const lt of $){l.fillStyle=lt.col,l.fillRect(j,E,lt.w+1,V),l.strokeStyle="rgba(48, 30, 16, 0.22)",l.lineWidth=1.5;for(let ft=E+6;ft<E+V;ft+=9)l.beginPath(),l.moveTo(j,ft),l.lineTo(j+lt.w,ft+(i()-.5)*2.5),l.stroke();j+=lt.w}return ee(l,512,256,i,.08),l.restore(),l.strokeStyle="#3B2414",l.lineWidth=4,l.beginPath(),l.roundRect(M,E,B,V,28),l.stroke(),ne(O,1,1,!0)})(),ht=(()=>{const[O,l]=te(512,512),M=l.createLinearGradient(0,0,0,340);M.addColorStop(0,"#DFCDA8"),M.addColorStop(.55,"#E7D8B7"),M.addColorStop(1,"#D5BF96"),l.fillStyle=M,l.fillRect(0,0,512,512);for(let E=0;E<28;E++){const B=i()*512,V=i()*320,$=26+i()*44;l.fillStyle=E%2===0?"rgba(190, 152, 98, 0.11)":"rgba(255, 248, 232, 0.11)",l.beginPath(),l.arc(B,V,$,0,Math.PI*2),l.fill()}for(const E of[6,254,502])l.fillStyle="rgba(138, 98, 58, 0.28)",l.fillRect(E,14,10,326),l.strokeStyle="rgba(54, 34, 18, 0.26)",l.lineWidth=1.4,l.beginPath(),l.moveTo(E,14),l.lineTo(E,340),l.moveTo(E+10,14),l.lineTo(E+10,340),l.stroke();return ps(l,512,512,"#C8A572","rgba(58, 36, 18, 0.36)","#7C5532"),l.fillStyle="#734E2E",l.fillRect(0,0,512,14),l.fillStyle="rgba(42, 24, 12, 0.52)",l.fillRect(0,14,512,3),ee(l,512,512,i,.11),ne(O,1.4,1)})(),It=(()=>{const[O,l]=te(512,512),M=l.createLinearGradient(0,0,0,345);M.addColorStop(0,"#DFE0CE"),M.addColorStop(.5,"#E7E4D1"),M.addColorStop(1,"#D7D2BA"),l.fillStyle=M,l.fillRect(0,0,512,512);for(let E=0;E<512;E+=28)l.fillStyle=E/28%2===0?"rgba(136, 150, 120, 0.15)":"rgba(255, 250, 238, 0.14)",l.fillRect(E,12,12,336);for(let E=0;E<4;E++)for(let B=0;B<7;B++){const V=B*74+(E%2===0?22:58),$=E*76+48;$>320||(l.fillStyle="rgba(116, 134, 98, 0.42)",l.beginPath(),l.moveTo(V,$-6),l.lineTo(V+5,$),l.lineTo(V,$+6),l.lineTo(V-5,$),l.closePath(),l.fill(),l.fillStyle="rgba(176, 102, 62, 0.36)",l.beginPath(),l.arc(V,$,1.8,0,Math.PI*2),l.fill())}return ps(l,512,512,"#B6BE9F","rgba(48, 42, 28, 0.34)","#825D3B"),l.fillStyle="#755233",l.fillRect(0,0,512,13),l.fillStyle="rgba(42, 24, 12, 0.50)",l.fillRect(0,13,512,3),ee(l,512,512,i,.1),ne(O,1.3,1)})(),pt=(()=>{const[O,l]=te(512,256);l.clearRect(0,0,512,256);const M=38,E=22,B=436,V=212;l.strokeStyle="#D8C7A6",l.lineWidth=3;for(let lt=E+12;lt<=E+V-12;lt+=12){const ft=(i()-.5)*5;l.beginPath(),l.moveTo(M+2,lt),l.lineTo(M-22+ft,lt+(i()-.5)*4),l.stroke(),l.beginPath(),l.moveTo(M+B-2,lt),l.lineTo(M+B+22+ft,lt+(i()-.5)*4),l.stroke()}l.save(),l.beginPath(),l.roundRect(M,E,B,V,24),l.clip();const $=[{w:38,col:"#697D5B"},{w:16,col:"#DFCEAC"},{w:22,col:"#A34A38"},{w:16,col:"#D29B4F"},{w:54,col:"#778A68"},{w:18,col:"#DFCEAC"},{w:34,col:"#5E726B"},{w:40,col:"#7A8C6B"},{w:34,col:"#5E726B"},{w:18,col:"#DFCEAC"},{w:54,col:"#778A68"},{w:16,col:"#D29B4F"},{w:22,col:"#A34A38"},{w:16,col:"#DFCEAC"},{w:42,col:"#697D5B"}];let j=M;for(const lt of $){l.fillStyle=lt.col,l.fillRect(j,E,lt.w+1,V),l.strokeStyle="rgba(46, 28, 14, 0.22)",l.lineWidth=1.5;for(let ft=E+6;ft<E+V;ft+=9)l.beginPath(),l.moveTo(j,ft),l.lineTo(j+lt.w,ft+(i()-.5)*2.5),l.stroke();j+=lt.w}for(let lt=0;lt<40;lt++)l.fillStyle="rgba(228, 196, 140, 0.34)",l.beginPath(),l.arc(M+60+i()*(B-120),E+30+i()*(V-60),1.5+i()*2.2,0,Math.PI*2),l.fill();return ee(l,512,256,i,.08),l.restore(),l.strokeStyle="#382212",l.lineWidth=4,l.beginPath(),l.roundRect(M,E,B,V,24),l.stroke(),ne(O,1,1,!0)})(),L=(()=>{const[O,l]=te(256,256);l.fillStyle="#EFE3C6",l.fillRect(0,0,256,256),l.strokeStyle="rgba(90, 118, 132, 0.18)",l.lineWidth=1;for(let M=24;M<256;M+=24)l.beginPath(),l.moveTo(M,12),l.lineTo(M,244),l.stroke(),l.beginPath(),l.moveTo(12,M),l.lineTo(244,M),l.stroke();return l.strokeStyle="#4B321C",l.lineWidth=4,l.strokeRect(10,10,236,236),l.strokeStyle="#3B2718",l.lineWidth=3.5,l.beginPath(),l.moveTo(46,74),l.lineTo(46,200),l.moveTo(46,140),l.lineTo(108,140),l.lineTo(108,200),l.moveTo(46,92),l.lineTo(96,92),l.moveTo(46,114),l.lineTo(96,114),l.stroke(),l.beginPath(),l.moveTo(146,126),l.lineTo(182,86),l.lineTo(218,126),l.strokeRect(156,126,52,66),l.stroke(),l.beginPath(),l.arc(182,152,10,0,Math.PI*2),l.stroke(),l.lineWidth=2,l.beginPath(),l.moveTo(36,42),l.lineTo(132,42),l.moveTo(36,54),l.lineTo(102,54),l.stroke(),l.fillStyle="#B54032",l.beginPath(),l.arc(128,24,9,0,Math.PI*2),l.fill(),l.strokeStyle="#3B1E14",l.lineWidth=2,l.stroke(),ee(l,256,256,i,.09),ne(O,1,1)})(),S=(O,l,M=!1,E=!1)=>{const[B,V]=te(256,256);if(V.fillStyle=O,V.fillRect(0,0,256,256),E){for(let lt=0;lt<10;lt++){const ft=lt*22,z=lt%2*(46*.5);for(let St=-46;St<302;St+=46)V.fillStyle=i()>.5?"rgba(255,245,235,0.07)":"rgba(60,32,22,0.08)",V.fillRect(St+z+1,ft+1,44,20),V.strokeStyle=l,V.lineWidth=1,V.strokeRect(St+z,ft,46,22)}V.fillStyle="#8F8A80",V.fillRect(0,224,256,32)}else if(M){const j=28.444444444444443;for(let lt=0;lt<9;lt++)V.fillStyle=lt%2===0?"rgba(255,248,236,0.06)":"rgba(48,30,18,0.07)",V.fillRect(0,lt*j,256,j-2),V.fillStyle=l,V.fillRect(0,lt*j+j-2,256,2)}else for(let lt=0;lt<8;lt++)V.fillStyle=lt%2===0?"rgba(255,248,236,0.06)":"rgba(42,24,14,0.07)",V.fillRect(lt*32,0,30,256),V.fillStyle=l,V.fillRect(lt*32+32-2,0,2,256);return ee(V,256,256,i,.08),ne(B,2,1)},Q=(O,l)=>{const[M,E]=te(256,256);return E.fillStyle=O,E.fillRect(0,0,256,256),E.fillStyle="rgba(255, 250, 240, 0.45)",E.fillRect(0,0,256,12),E.fillStyle="rgba(54, 42, 32, 0.22)",E.fillRect(0,12,256,3),E.fillStyle=l,E.fillRect(0,224,256,32),E.fillStyle="rgba(42, 36, 30, 0.28)",E.fillRect(0,222,256,3),ee(E,256,256,i,.1),ne(M,2,1)},dt={farm_1_courtyard:t,farm_2_hillside:S("#8A6343","rgba(44, 26, 14, 0.46)",!0),farm_3_stream:S("#6E2824","rgba(34, 10, 10, 0.50)",!1),house_1_villa:S("#E5D5B5","rgba(112, 92, 64, 0.34)",!0),house_2_bungalow:S("#8F9E84","rgba(48, 60, 42, 0.38)",!1),house_3_veranda:S("#E2BC64","rgba(110, 82, 32, 0.36)",!1),urban_1_hall:Q("#DFBA84","#8E887E"),urban_2_lshape:S("#C67F68","rgba(72, 38, 28, 0.28)",!1,!0),urban_3_corridor:Q("#8DA2B2","#7C7E80")},ct=(O,l,M,E,B,V)=>{const[$,j]=te(256,256);j.fillStyle=O,j.fillRect(0,0,256,256);const lt=Math.floor(256*.68);if(l==="stripe"||l==="nordic_stripe"){const ft=l==="stripe"?24:20;for(let z=0;z<256;z+=ft)j.fillStyle=M,j.fillRect(z,0,ft*.42,lt),j.fillStyle=E,j.fillRect(z+ft*.56,0,2,lt)}else if(l==="trellis"){j.strokeStyle=M,j.lineWidth=1.4;for(let ft=-256;ft<512;ft+=32)j.beginPath(),j.moveTo(ft,0),j.lineTo(ft+lt,lt),j.stroke(),j.beginPath(),j.moveTo(ft,0),j.lineTo(ft-lt,lt),j.stroke();j.fillStyle=E;for(let ft=16;ft<lt;ft+=32)for(let z=16;z<256;z+=32)j.beginPath(),j.arc(z,ft,3.2,0,Math.PI*2),j.fill()}else if(l==="vine")for(let ft=24;ft<256;ft+=48){j.strokeStyle=M,j.lineWidth=1.8,j.beginPath(),j.moveTo(ft,0);for(let z=0;z<lt;z+=16)j.lineTo(ft+Math.sin(z*.12)*7,z);j.stroke(),j.fillStyle=E;for(let z=14;z<lt;z+=26)j.beginPath(),j.ellipse(ft+7,z,5,2.5,.5,0,Math.PI*2),j.fill(),j.beginPath(),j.ellipse(ft-7,z+12,5,2.5,-.5,0,Math.PI*2),j.fill()}else for(let ft=18;ft<lt-8;ft+=34)for(let z=Math.floor(ft/34)%2*18+16;z<250;z+=36)j.fillStyle=E,j.beginPath(),j.ellipse(z-5,ft+4,4.5,2.2,-.4,0,Math.PI*2),j.fill(),j.beginPath(),j.ellipse(z+5,ft+4,4.5,2.2,.4,0,Math.PI*2),j.fill(),j.fillStyle=M,j.beginPath(),j.arc(z,ft,l==="rose"?4.8:3.6,0,Math.PI*2),j.fill(),j.fillStyle="#F6E8C8",j.beginPath(),j.arc(z,ft,1.4,0,Math.PI*2),j.fill();return ps(j,256,256,B,"rgba(62, 46, 30, 0.24)",V),ee(j,256,256,i,.06),ne($,2,1)},ut={farm_1_courtyard:ct("#F3E8D2","floral","#B85442","#6C8458","#E5D3B3","#B48858"),farm_2_hillside:ct("#ECEAE0","stripe","rgba(130, 158, 178, 0.36)","rgba(194, 170, 128, 0.42)","#DCE2E4","#988062"),farm_3_stream:ct("#E8ECD9","vine","#68825A","#88A274","#E6E2D2","#8B7454"),house_1_villa:ct("#F6E6D4","meadow","#D6865A","#789264","#F4EFE4","#C8A67C"),house_2_bungalow:ct("#E4ECF0","sprig","#5F7F96","#7F9872","#E2D0B4","#A8865C"),house_3_veranda:ct("#F7EFC8","berry","#C45848","#6B8854","#F3ECD8","#B8925E"),urban_1_hall:ct("#F4EBDC","trellis","rgba(176, 146, 102, 0.34)","#B88454","#EDE4D4","#A27C52"),urban_2_lshape:ct("#F2E0DC","rose","#B86464","#728A62","#DCC8AC","#8C6240"),urban_3_corridor:ct("#E5EAE6","nordic_stripe","rgba(128, 148, 138, 0.30)","rgba(162, 174, 166, 0.45)","#F5F2EA","#9E9484")},$t=(()=>{const[O,l]=te(256,256),M=ea(8831);l.fillStyle="#9C5B39",l.fillRect(0,0,256,256);const E=8,B=256/E,V=["#A8633F","#965434","#B56E47","#8B4B2E","#A3613C","#9E5A38"];for(let $=0;$<E;$++){const j=$*B,lt=$%2*16,ft=8,z=256/ft;for(let St=-1;St<=ft;St++){const rt=St*z+lt;l.fillStyle=V[Math.floor(M()*V.length)],l.fillRect(rt+1,j+1,z-2,B-2),l.strokeStyle="rgba(58, 30, 16, 0.22)",l.lineWidth=1;for(let mt=0;mt<3;mt++){const R=rt+5+M()*(z-10);l.beginPath(),l.moveTo(R,j+2),l.lineTo(R,j+B-3),l.stroke()}l.fillStyle="rgba(244, 206, 158, 0.16)",l.fillRect(rt+1,j+1,z-2,3),l.strokeStyle="rgba(46, 24, 14, 0.52)",l.lineWidth=1.6,l.strokeRect(rt+.8,j+.8,z-1.6,B-1.6)}l.fillStyle="rgba(38, 18, 10, 0.34)",l.fillRect(0,j+B-4,256,4)}return ee(l,256,256,M,.05),ne(O,2,2)})(),zt=(()=>{const[O,l]=te(256,256),M=ea(9143);l.fillStyle="#D9B154",l.fillRect(0,0,256,256);const E=["#E6C468","#C99C3F","#F0D37E","#B88B32","#DFB858"];for(let B=0;B<420;B++){const V=M()*256,$=M()*256,j=18+M()*38,lt=(M()-.5)*7;l.strokeStyle=E[Math.floor(M()*E.length)],l.lineWidth=1.4+M()*1.6,l.beginPath(),l.moveTo(V,$),l.lineTo(V+j,$+lt),l.stroke()}for(let B=0;B<90;B++){const V=M()*256,$=M()*256;l.strokeStyle="rgba(92, 62, 18, 0.34)",l.lineWidth=1.1,l.beginPath(),l.moveTo(V,$),l.lineTo(V+22+M()*24,$+(M()-.5)*4),l.stroke()}return ee(l,256,256,M,.04),ne(O,2,1)})();return{faluRed:t,pettsonShingle:$t,hayBaleTex:zt,wornPlaster:e,cleanPlaster:n,dustyFloor:s,allmogeCupboard:r,bookshelfTex:o,kitchenWallpaper:a,bedroomWallpaper:c,workshopWall:d,entryWallpaper:u,pineFloor:h,summerTerrain:_,winterTerrain:x,stoneFoundation:p,ragRug:w,woodFurniture:A,darkWood:b,quilt:U,curtainCheck:D,birchBark:k,birchFoliage:T,snowFoliage:v,spruceFoliage:y,snowSpruce:I,castIron:W,roofShingle:N,snowRoof:q,cardboard:Z,cottageArt:J,contactShadow:it,allmogePanel:st,workbenchTop:bt,castIronRelief:Bt,radioFront:yt,hallChestBlue:Nt,braidedRug:he,knittedThrow:gt,botanicalPrint:Et,mossyStone:Ot,aoStrip:Dt,glowHalo:Pt,storybookPine:Wt,storybookBirch:Ht,storybookFolkDrawerT1:nt,storybookFolkDrawerT2:be,quiltT1Patchwork:ge,quiltT2Folk:H,pillowLinen:Oe,bedroomWallT1:xt,ragRugT1:_t,workshopWallT1:ht,hallWallT1:It,workshopMatT1:pt,blueprintPinTex:L,baseFacades:dt,baseWallpapers:ut}}class Ua{constructor(t,e,n,s,r,o=.52){Jt(this,"group",new oe);Jt(this,"mesh");Jt(this,"material");Jt(this,"shadowMesh");Jt(this,"shadowMat");Jt(this,"textures",new Map);Jt(this,"currentKey","");Jt(this,"frame",0);Jt(this,"accum",0);Jt(this,"flipX",!1);Jt(this,"playbackRate",1);Jt(this,"craftOnTop",!1);Jt(this,"seatSandwich",!1);Jt(this,"currentTint",new ae(16777215));for(const[u,h]of Object.entries(e)){const f=t.load(h.url);f.colorSpace=$e,f.wrapS=zn,f.wrapT=zn,f.minFilter=fn,f.magFilter=fn,f.generateMipmaps=!1;const m=.5/(h.frames*256);f.repeat.set(1/h.frames-m*2,1),f.offset.set(m,0),this.textures.set(u,{tex:f,def:h})}const a=new xi(s,s);a.translate(0,s*.43,0);const c=this.textures.get(n);this.currentKey=n,this.material=new qe({map:c.tex,color:16777215,alphaTest:.35,transparent:!0,depthWrite:!0,side:An}),this.material.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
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
          }`)},this.material.customProgramCacheKey=()=>"hd2d-upright-foot-depth",this.mesh=new _e(a,this.material),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.group.add(this.mesh);const d=new xi(o*2,o*1.38);d.rotateX(-Math.PI/2),this.shadowMat=new qe({map:r,transparent:!0,depthWrite:!1,opacity:.82,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.shadowMesh=new _e(d,this.shadowMat),this.shadowMesh.position.y=.014,this.group.add(this.shadowMesh)}setPlaybackRate(t){this.playbackRate=t}getAnim(){return this.currentKey}replaceStripTextures(t){for(const[e,n]of Object.entries(t)){const s=this.textures.get(e);if(!s)continue;const r=s.tex,o=new Qi(n);o.colorSpace=$e,o.wrapS=zn,o.wrapT=zn,o.minFilter=fn,o.magFilter=fn,o.generateMipmaps=!1;const a=s.def.frames,c=.5/(a*256);o.repeat.set(1/a-c*2,1);const d=e===this.currentKey?this.frame:0;o.offset.set(d/a+c,0),o.needsUpdate=!0,s.tex=o,e===this.currentKey&&(this.material.map=o),r!==o&&r.dispose()}this.material.needsUpdate=!0}getFrame(){return this.frame}setAnim(t){if(this.currentKey===t)return;const e=this.textures.get(t);e&&(this.currentKey=t,this.frame=0,this.accum=0,this.material.map=e.tex,this.applyUV())}setCraftOnTop(t,e=15){this.craftOnTop===t&&(!t||this.mesh.renderOrder===e)||(this.craftOnTop=t,t?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!0,this.mesh.renderOrder=e):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setSeatSandwichMode(t,e=20){this.seatSandwich===t&&(!t||this.mesh.renderOrder===e)||(this.seatSandwich=t,t?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!1,this.mesh.renderOrder=e):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setDrawOnTop(t){this.setSeatSandwichMode(t)}getFlipX(){return this.flipX}setShadowVisible(t){this.shadowMesh.visible=t}setBodyVisible(t){this.mesh.visible=t}isBodyVisible(){return this.mesh.visible}setFlipX(t){this.flipX!==t&&(this.flipX=t,this.mesh.scale.x=t?-1:1)}setLighting(t,e,n){const s=Math.min(1,n*6);this.currentTint.lerp(t,s),this.material.color.copy(this.currentTint),this.shadowMat.opacity+=(e-this.shadowMat.opacity)*s}applyUV(){const t=this.textures.get(this.currentKey);if(!t)return;const e=t.def.frames,n=.5/(e*256);t.tex.repeat.set(1/e-n*2,1),t.tex.offset.set(this.frame/e+n,0)}update(t,e){const n=this.textures.get(this.currentKey);if(n){this.accum+=t*this.playbackRate;const s=1/n.def.fps;this.accum>=s&&(this.accum%=s,!(n.def.loop!==!1)&&this.frame>=n.def.frames-1?this.frame=n.def.frames-1:(this.frame=(this.frame+1)%n.def.frames,this.applyUV()))}this.mesh.quaternion.copy(e.quaternion)}}function lh(i,t){i.setCraftOnTop(t)}const L_={craft_wood:{url:"./sprites/player-craft-wood-strip.webp",frames:4,fps:6.2},craft_electronics:{url:"./sprites/player-craft-electronics-strip.webp",frames:4,fps:5},craft_textile:{url:"./sprites/player-craft-textile-strip.webp",frames:4,fps:5.2},craft_items:{url:"./sprites/player-craft-items-strip.webp",frames:4,fps:5.4}},k_={ring:"#f2b53c",ringLight:"#ffe29a",inner:"#3a2a1c",portraitUrl:"",crop:{x:86,y:6,w:84,h:84},size:1.55},D_={ring:"#6f9a8c",ringLight:"#b9d6cb",inner:"#22302c",portraitUrl:"",crop:{x:82,y:6,w:88,h:88},size:1.38},Vi=256;class Uf{constructor(t,e){Jt(this,"group",new oe);Jt(this,"mesh");Jt(this,"material");Jt(this,"canvas");Jt(this,"ctx");Jt(this,"texture");Jt(this,"portrait",null);Jt(this,"facingLeft",!1);Jt(this,"drawnFacingLeft",null);Jt(this,"style");this.canvas=document.createElement("canvas"),this.canvas.width=Vi,this.canvas.height=Vi,this.ctx=this.canvas.getContext("2d"),this.texture=new Qi(this.canvas),this.texture.colorSpace=$e,this.texture.minFilter=fn,this.texture.magFilter=fn,this.texture.generateMipmaps=!1,this.draw(e),t.load(e.portraitUrl,n=>{const s=n.image;s&&(this.portrait=s,this.drawnFacingLeft=null,this.draw(e))}),this.material=new qe({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:An}),this.mesh=new _e(new xi(e.size,e.size),this.material),this.mesh.renderOrder=60,this.mesh.frustumCulled=!1,this.group.add(this.mesh),this.group.visible=!1,this.style=e}setFacingLeft(t){this.facingLeft=t}placeAt(t,e,n){this.group.position.set(t,n+.12,e)}update(t){this.group.visible&&(this.drawnFacingLeft!==this.facingLeft&&this.draw(this.style),this.mesh.quaternion.copy(t.quaternion))}draw(t){const e=this.ctx,n=Vi/2,s=92;e.clearRect(0,0,Vi,Vi),e.save(),e.shadowColor="rgba(0,0,0,0.55)",e.shadowBlur=18,e.shadowOffsetY=8,e.beginPath(),e.arc(n,n,s,0,Math.PI*2),e.fillStyle="#1b140e",e.fill(),e.restore(),e.beginPath(),e.arc(n,n,s,0,Math.PI*2),e.fillStyle="#1d1610",e.fill();const r=e.createLinearGradient(0,n-s,0,n+s);r.addColorStop(0,t.ringLight),r.addColorStop(.55,t.ring),r.addColorStop(1,t.ring),e.beginPath(),e.arc(n,n,s-6,0,Math.PI*2),e.fillStyle=r,e.fill();const o=s-20;if(e.save(),e.beginPath(),e.arc(n,n,o,0,Math.PI*2),e.clip(),e.fillStyle=t.inner,e.fillRect(0,0,Vi,Vi),this.portrait){const{x:d,y:u,w:h,h:f}=t.crop,m=o*2;e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",this.facingLeft&&(e.translate(Vi,0),e.scale(-1,1)),e.drawImage(this.portrait,d,u,h,f,n-o,n-o+4,m,m)}e.restore(),e.beginPath(),e.arc(n,n,o+1.5,0,Math.PI*2),e.lineWidth=3,e.strokeStyle="rgba(20,14,9,0.85)",e.stroke();const a=this.facingLeft?-1:1,c=n+a*(s-12);e.beginPath(),e.moveTo(c+a*9,n),e.lineTo(c-a*6,n-11),e.lineTo(c-a*6,n+11),e.closePath(),e.fillStyle="#fff6df",e.fill(),e.lineWidth=3,e.strokeStyle="#1d1610",e.stroke(),this.drawnFacingLeft=this.facingLeft,this.texture.needsUpdate=!0}}const Wn=[{key:"kitchen",label:"Kök & spis",icon:"🍳",maxTier:2,tierLabels:["Bas","T1 Enkel","T2 Elspis"],zone:"kitchen"},{key:"wash_sauna",label:"Tvätt & Bastu",icon:"🧖",maxTier:2,tierLabels:["Bas","T1 Balja","T2 Bastu"],zone:"yard"},{key:"barn_workshop",label:"Verkstad / Lada",icon:"🔨",maxTier:2,tierLabels:["Bas","T1 Bänk","T2 Smedja"],zone:"workshop"},{key:"crop_field",label:"Åker",icon:"🌾",maxTier:2,tierLabels:["Bas","T1 Spadvänd","T2 Plöjd"],zone:"yard"},{key:"cow_pasture",label:"Kohage",icon:"🐄",maxTier:2,tierLabels:["Bas","T1 Hage","T2 Ligghall"],zone:"yard"},{key:"horse_paddock",label:"Hästhage",icon:"🐴",maxTier:1,tierLabels:["Bas","T1 Vindskydd"],zone:"yard"},{key:"garden_greenhouse",label:"Trädgård / Växthus",icon:"🌱",maxTier:2,tierLabels:["Bas","T1 Lådor","T2 Växthus"],zone:"yard"},{key:"chicken_coop",label:"Hönsgård",icon:"🐔",maxTier:2,tierLabels:["Bas","T1 Bur","T2 Hönsgård"],zone:"yard"},{key:"well_water",label:"Brunn / Pump",icon:"💧",maxTier:2,tierLabels:["Bas","T1 Tunna","T2 Handpump"],zone:"yard"},{key:"root_cellar",label:"Jordkällare",icon:"🥔",maxTier:2,tierLabels:["Bas","T1 Torkställ","T2 Källare"],zone:"yard"},{key:"latrine",label:"Kompost",icon:"🌿",maxTier:2,tierLabels:["Bas","T1 Öppen binge","T2 Kompostbinge"],zone:"yard"},{key:"generator",label:"Elverk + kablar",icon:"⚡",maxTier:2,tierLabels:["Bas","T1 Elverk","T2 Kabelnät"],zone:"yard"},{key:"lookout",label:"Utkikspost",icon:"🔭",maxTier:2,tierLabels:["Bas","T1 Plattform","T2 Vakttorn"],zone:"yard"},{key:"fence_gate",label:"Staket & grind",icon:"🚧",maxTier:2,tierLabels:["Bas","T1 Pallar","T2 Trägrind"],zone:"yard"}],I_=["kitchen","wash_sauna","barn_workshop","crop_field","cow_pasture","horse_paddock","chicken_coop","well_water","root_cellar","latrine","generator","fence_gate"],Ad=["kitchen","wash_sauna","garden_greenhouse","chicken_coop","well_water","root_cellar","latrine","generator","lookout","fence_gate"],Rd=["kitchen","wash_sauna","garden_greenhouse","well_water","generator","fence_gate"];function Cd(i){const t=i.availableBuildings??I_,e=new Set(t);return Wn.filter(n=>e.has(n.key))}const qc=[{role:"empty",label:"Tomt rum",shortLabel:"Tomt",icon:"📦"},{role:"quarters",label:"Sovrum",shortLabel:"Sovrum",icon:"🛏️"},{role:"infirmary",label:"Sjukstuga",shortLabel:"Sjukstuga",icon:"🩺"},{role:"radio",label:"Radiohörna",shortLabel:"Radio",icon:"📻"},{role:"workshop",label:"Verkstad",shortLabel:"Verkstad",icon:"🔨"},{role:"storage_freezer",label:"Förråd + Frys",shortLabel:"Frys",icon:"❄️"}];function z_(i){return qc.find(t=>t.role===i)??qc[0]}function Vn(i=2){const t={};for(const e of Wn)t[e.key]=i>e.maxTier?e.maxTier:i;return t}const Pd={id:"farm_1_courtyard",name:"Kringbyggd gård",floorY:.28,wallHeight:2.85,yardBounds:{minX:-24,maxX:26,minZ:-18,maxZ:21.5},houseFootprints:[{minX:-8.2,maxX:5.2,minZ:-6.2,maxZ:.6},{minX:1.4,maxX:5.2,minZ:.4,maxZ:5.2}],wallColor:9383972,trimColor:15788248,roofColor:4931382,groundStyle:"meadow",rooms:[{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-8,maxX:-3.2,minZ:-6,maxZ:-2.4},floorStyle:"checkered",doorways:[{wall:"S",pos:-4.4,width:1.35},{wall:"E",pos:-4.2,width:1.2}]},{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-3.2,maxX:1.4,minZ:-6,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"W",pos:-4.2,width:1.2},{wall:"S",pos:-1,width:1.35},{wall:"E",pos:-4.2,width:1.2}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:1.4,maxX:5,minZ:-6,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"W",pos:-4.2,width:1.2},{wall:"S",pos:3.1,width:1.25}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-8,maxX:-3.6,minZ:-2.4,maxZ:.4},floorStyle:"tile",doorways:[{wall:"N",pos:-4.4,width:1.35},{wall:"E",pos:-1,width:1.2}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-3.6,maxX:1.4,minZ:-2.4,maxZ:.4},floorStyle:"wood",doorways:[{wall:"W",pos:-1,width:1.2},{wall:"N",pos:-1,width:1.35},{wall:"E",pos:-1,width:1.25},{wall:"S",pos:-1.1,width:1.5,isExterior:!0}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:1.4,maxX:5,minZ:-2.4,maxZ:.6},floorStyle:"wood",doorways:[{wall:"W",pos:-1,width:1.25},{wall:"N",pos:3.1,width:1.25},{wall:"S",pos:3.1,width:1.35}]},{id:"barn_wing",label:"Lada & Verkstad (L-flygel)",kind:"barn",defaultRole:"barn_workshop",zone:"workshop",bounds:{minX:1.4,maxX:5,minZ:.6,maxZ:5},floorStyle:"barn_plank",doorways:[{wall:"N",pos:3.1,width:1.35},{wall:"W",pos:2.8,width:1.6,isExterior:!0}]}],outdoor:{courtyardRect:{minX:-7.8,maxX:1.3,minZ:.6,maxZ:9.2},dirtLanes:[{minX:-2.4,maxX:1.2,minZ:9,maxZ:17.6}],cropField:{bounds:{minX:-17.6,maxX:-10.4,minZ:-10.2,maxZ:2.8},rows:8,rowAxis:"z"},cowPasture:{bounds:{minX:7.4,maxX:20.4,minZ:-13.7,maxZ:-4.5},shelterSide:"N"},horsePaddock:{bounds:{minX:10.1,maxX:17.9,minZ:-1.9,maxZ:3.7},shelterSide:"N"},chickenCoop:{x:14.8,z:10.6,rotY:-.15},sauna:{x:7.6,z:9.8,rotY:-.22},latrine:{x:-14.8,z:6.4,rotY:.12},rootCellar:{x:-12.2,z:11.4,rotY:.35,earthBanked:!0},well:{x:-2,z:6.6},generator:{x:-6.8,z:7.6},powerCables:[{id:"cable_kitchen",targetLabel:"Elverk → Kök",points:[{x:-6.2,z:7.2},{x:-5.4,z:1.2},{x:-7.8,z:1.2},{x:-7.8,z:-3.5}],wallPassThrough:{x:-7.8,z:.45}},{id:"cable_radio",targetLabel:"Elverk → Radiohörna",points:[{x:-6.2,z:7.2},{x:-3.8,z:4.2},{x:-1.1,z:4.2},{x:-1.1,z:.55},{x:1.5,z:-.8}],wallPassThrough:{x:-1.1,z:.45}},{id:"cable_freezer",targetLabel:"Elverk → Frys i Lada",points:[{x:-6.2,z:7.2},{x:-1.8,z:3.4},{x:1.35,z:3.4},{x:2.2,z:3.4}],wallPassThrough:{x:1.38,z:3.4}}],frontFence:{z:17.6,xMin:-20,xMax:22,gateX:-.6,gateWidth:3.6,leftReturnZ:-14.8,rightReturnZ:-14.8,backZ:-14.8},trees:[{x:-18.2,z:-12.6,kind:"spruce",scale:1.2},{x:-11.4,z:-12.8,kind:"birch",scale:1.05},{x:-2.2,z:-12.2,kind:"spruce",scale:1.2},{x:4.8,z:-12.5,kind:"birch",scale:1.05},{x:21.3,z:-13.9,kind:"spruce",scale:1.18},{x:20.5,z:5.8,kind:"birch",scale:1.12},{x:19.6,z:14.8,kind:"spruce",scale:1.15},{x:9.4,z:15,kind:"birch",scale:1.05},{x:-17.8,z:14.2,kind:"spruce",scale:1.15},{x:-18,z:7.4,kind:"birch",scale:1.08},{x:-6.8,z:14.8,kind:"birch",scale:1}]},spawns:{player:{x:-1.1,z:-1},erik:{x:-1.8,z:3.2},cat:{x:-4.8,z:-3.8},erikSpots:[{x:-1.8,z:3.2},{x:-3.8,z:3.6},{x:3,z:2.6},{x:-1.1,z:-1},{x:-5.4,z:-4},{x:3,z:-.8}]}},Ff={id:"farm_2_hillside",name:"Sluttande småbruk",floorY:.42,wallHeight:2.85,yardBounds:{minX:-23.5,maxX:25.5,minZ:-18,maxZ:22},houseFootprints:[{minX:-6.8,maxX:3.2,minZ:-7.6,maxZ:-1.2},{minX:3,maxX:6.4,minZ:-8.2,maxZ:-1.6}],wallColor:9055266,trimColor:15919833,roofColor:4340277,groundStyle:"hillside",rooms:[{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-6.6,maxX:-2.6,minZ:-7.4,maxZ:-4.4},floorStyle:"wood",doorways:[{wall:"E",pos:-5.9,width:1.2},{wall:"S",pos:-4.6,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-2.6,maxX:3,minZ:-7.4,maxZ:-4.2},floorStyle:"checkered",doorways:[{wall:"W",pos:-5.9,width:1.2},{wall:"S",pos:-.4,width:1.35},{wall:"E",pos:-5.6,width:1.25}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-6.6,maxX:-3.2,minZ:-4.4,maxZ:-2.8},floorStyle:"tile",doorways:[{wall:"N",pos:-4.6,width:1.2},{wall:"E",pos:-3.6,width:1.1}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6.6,maxX:-2.6,minZ:-2.8,maxZ:-1.35},floorStyle:"wood",doorways:[{wall:"E",pos:-2.05,width:1.15}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-2.6,maxX:.4,minZ:-4.2,maxZ:-1.35},floorStyle:"wood",doorways:[{wall:"N",pos:-.4,width:1.35},{wall:"W",pos:-3.6,width:1.1},{wall:"W",pos:-2.05,width:1.15},{wall:"E",pos:-2.6,width:1.2},{wall:"S",pos:-.9,width:1.5,isExterior:!0}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:.4,maxX:3,minZ:-4.2,maxZ:-1.35},floorStyle:"wood",doorways:[{wall:"W",pos:-2.6,width:1.2},{wall:"E",pos:-2.8,width:1.2}]},{id:"barn_wing",label:"Lång lada & Verkstad",kind:"barn",defaultRole:"barn_workshop",zone:"workshop",bounds:{minX:3,maxX:6.2,minZ:-8,maxZ:-1.8},floorStyle:"barn_plank",doorways:[{wall:"W",pos:-5.6,width:1.25},{wall:"W",pos:-2.8,width:1.2},{wall:"S",pos:4.6,width:1.7,isExterior:!0}]}],outdoor:{courtyardRect:{minX:-4.2,maxX:8.2,minZ:-1.2,maxZ:3.8},dirtLanes:[{minX:4.4,maxX:7.8,minZ:3.6,maxZ:18.4}],cropField:{bounds:{minX:-8.4,maxX:3.6,minZ:5.2,maxZ:13.8},rows:9,rowAxis:"x"},stoneTerraces:[{x1:-14.2,z1:3.8,x2:4,z2:3.8,height:.65},{x1:4,z1:3.8,x2:4,z2:14.2,height:.55},{x1:-14.2,z1:-3.6,x2:-14.2,z2:3.8,height:.65}],cowPasture:{bounds:{minX:7.4,maxX:20.4,minZ:-13.7,maxZ:-4.5},shelterSide:"N"},horsePaddock:{bounds:{minX:10.1,maxX:17.9,minZ:-1.9,maxZ:3.7},shelterSide:"N"},chickenCoop:{x:-12.6,z:-7.2,rotY:.22},rootCellar:{x:-11.2,z:.6,rotY:.42,earthBanked:!0},well:{x:-5.6,z:1.4},generator:{x:6.8,z:2.8},sauna:{x:11.8,z:9.4,rotY:-.35},latrine:{x:-13.6,z:8.8,rotY:.2},powerCables:[{id:"cable_kitchen_h2",targetLabel:"Elverk → Kök",points:[{x:6.8,z:2.8},{x:2.2,z:.4},{x:-.9,z:.4},{x:-.9,z:-5}],wallPassThrough:{x:-.9,z:-1.35}},{id:"cable_radio_h2",targetLabel:"Elverk → Radiohörna",points:[{x:6.8,z:2.8},{x:2.2,z:.4},{x:1.8,z:-1.35},{x:1.8,z:-2.6}],wallPassThrough:{x:1.8,z:-1.35}},{id:"cable_freezer_h2",targetLabel:"Elverk → Frys i Lada",points:[{x:6.8,z:2.8},{x:5.2,z:.4},{x:5.2,z:-2.4}],wallPassThrough:{x:5.2,z:-1.8}}],frontFence:{z:18.4,xMin:-19,xMax:21.5,gateX:6,gateWidth:3.6,leftReturnZ:-14.8,rightReturnZ:-14.8,backZ:-14.8},trees:[{x:-17.2,z:-12.4,kind:"spruce",scale:1.2},{x:-8.6,z:-12.6,kind:"birch",scale:1.1},{x:-1.8,z:-12.6,kind:"spruce",scale:1.15},{x:5.2,z:-12.6,kind:"birch",scale:1.05},{x:20,z:6.2,kind:"birch",scale:1.15},{x:18.8,z:13.8,kind:"spruce",scale:1.18},{x:11.4,z:15.4,kind:"birch",scale:1.05},{x:-16.8,z:5.4,kind:"birch",scale:1.1},{x:-16.4,z:14.2,kind:"spruce",scale:1.18}]},spawns:{player:{x:-.9,z:-2.6},erik:{x:1.6,z:1.6},cat:{x:-.2,z:-5.4},erikSpots:[{x:1.6,z:1.6},{x:-3.2,z:1.4},{x:4.6,z:-3.8},{x:-.9,z:-2.6},{x:1.8,z:-2.8},{x:5.6,z:5}]}},Nf={id:"farm_3_stream",name:"Gård vid vattendrag",floorY:.28,wallHeight:2.85,yardBounds:{minX:-22.5,maxX:25.5,minZ:-18,maxZ:21.5},houseFootprints:[{minX:-6.4,maxX:2.6,minZ:-6,maxZ:1.2},{minX:2.4,maxX:6.4,minZ:-6.8,maxZ:.6}],wallColor:9515046,trimColor:15787990,roofColor:4537655,groundStyle:"stream_meadow",rooms:[{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-6.2,maxX:-2,minZ:-5.8,maxZ:-2.6},floorStyle:"checkered",doorways:[{wall:"E",pos:-4.2,width:1.2},{wall:"S",pos:-3.2,width:1.2}]},{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-2,maxX:2.4,minZ:-5.8,maxZ:-2.6},floorStyle:"wood",doorways:[{wall:"W",pos:-4.2,width:1.2},{wall:"S",pos:.2,width:1.25},{wall:"E",pos:-4.2,width:1.25}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-6.2,maxX:-2.4,minZ:-2.6,maxZ:-.7},floorStyle:"tile",doorways:[{wall:"N",pos:-3.2,width:1.2},{wall:"E",pos:-1.65,width:1.1}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6.2,maxX:-2.4,minZ:-.7,maxZ:1},floorStyle:"wood",doorways:[{wall:"E",pos:.15,width:1.15}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-2.4,maxX:.4,minZ:-2.6,maxZ:1},floorStyle:"wood",doorways:[{wall:"N",pos:.2,width:1.25},{wall:"W",pos:-1.65,width:1.1},{wall:"W",pos:.15,width:1.15},{wall:"E",pos:-.9,width:1.2},{wall:"S",pos:-1,width:1.5,isExterior:!0}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:.4,maxX:2.4,minZ:-2.6,maxZ:1},floorStyle:"wood",doorways:[{wall:"W",pos:-.9,width:1.2},{wall:"E",pos:-.9,width:1.25}]},{id:"barn_wing",label:"Lada & Verkstad",kind:"barn",defaultRole:"barn_workshop",zone:"workshop",bounds:{minX:2.4,maxX:6.2,minZ:-6.6,maxZ:.4},floorStyle:"barn_plank",doorways:[{wall:"W",pos:-4.2,width:1.25},{wall:"W",pos:-.9,width:1.25},{wall:"S",pos:4.3,width:1.8,isExterior:!0}]}],outdoor:{courtyardRect:{minX:-5.5,maxX:8.2,minZ:1.2,maxZ:8.8},dirtLanes:[{minX:-2.8,maxX:1,minZ:8.5,maxZ:17.6}],streamCreek:{xMin:-17.5,xMax:-12.6,zMin:-14.2,zMax:16.8,deckPos:{x:-10.5,z:3.6}},cropField:{bounds:{minX:-11.8,maxX:-7.4,minZ:-10.8,maxZ:-1.2},rows:6,irrigated:!0,rowAxis:"z"},cowPasture:{bounds:{minX:7.4,maxX:20.4,minZ:-13.7,maxZ:-4.5},shelterSide:"N"},horsePaddock:{bounds:{minX:10.1,maxX:17.9,minZ:-1.9,maxZ:3.7},shelterSide:"N"},chickenCoop:{x:14.8,z:10.4,rotY:-.2},sauna:{x:8.4,z:11.6,rotY:-.32},latrine:{x:-8.8,z:9.8,rotY:.25},generator:{x:7.4,z:5.6},well:{x:1.2,z:5.6},rootCellar:{x:3.8,z:11.6,rotY:-.3,earthBanked:!0},powerCables:[{id:"cable_kitchen_f3",targetLabel:"Elverk → Kök",points:[{x:7.6,z:5.8},{x:3.2,z:2.8},{x:-1,z:2.8},{x:-1,z:1},{x:-3.2,z:-3.6}],wallPassThrough:{x:-1,z:1.05}},{id:"cable_radio_f3",targetLabel:"Elverk → Radiohörna",points:[{x:7.6,z:5.8},{x:3.2,z:2.8},{x:1.4,z:1},{x:1.4,z:-.8}],wallPassThrough:{x:1.4,z:1.05}},{id:"cable_freezer_f3",targetLabel:"Elverk → Frys i Lada",points:[{x:7.6,z:5.8},{x:5.4,z:2.4},{x:5.4,z:-.6}],wallPassThrough:{x:5.4,z:.45}}],frontFence:{z:17.6,xMin:-20.2,xMax:21.5,gateX:-1,gateWidth:3.6,leftReturnZ:-14.8,rightReturnZ:-14.8,backZ:-14.8},trees:[{x:-10.6,z:-12.8,kind:"birch",scale:1.1},{x:-4.2,z:-12.4,kind:"spruce",scale:1.2},{x:2.8,z:-12.6,kind:"birch",scale:1.05},{x:21.1,z:-13.9,kind:"spruce",scale:1.18},{x:20,z:5.6,kind:"birch",scale:1.1},{x:19.2,z:14.4,kind:"spruce",scale:1.18},{x:-9.8,z:14.4,kind:"birch",scale:1.08}]},spawns:{player:{x:-1,z:-.8},erik:{x:.5,z:3.4},cat:{x:-3.6,z:-4},erikSpots:[{x:.5,z:3.4},{x:-7.8,z:3.6},{x:4.3,z:-2.2},{x:-1,z:-.8},{x:1.4,z:-.8},{x:3.2,z:5.6}]}},Bf={id:"house_1_villa",name:"Fristående villa",floorY:.24,wallHeight:2.75,yardBounds:{minX:-14.2,maxX:17.2,minZ:-10.6,maxZ:12.6},wallColor:14271639,trimColor:16183780,roofColor:7551527,groundStyle:"suburban_lawn",availableBuildings:Ad,houseFootprints:[{minX:-10.5,maxX:1.8,minZ:-6.2,maxZ:3.4}],rooms:[{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-10.5,maxX:-6.2,minZ:-6.2,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"S",pos:-7,width:1.15}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6.2,maxX:-2.4,minZ:-6.2,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"S",pos:-4.3,width:1.15}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-2.4,maxX:1.8,minZ:-6.2,maxZ:-2.4},floorStyle:"checkered",doorways:[{wall:"S",pos:-.3,width:1.2},{wall:"E",pos:-4.3,width:1.25,isExterior:!0}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-10.5,maxX:-8,minZ:-2.4,maxZ:-.2},floorStyle:"tile",doorways:[{wall:"E",pos:-1.3,width:1.1}]},{id:"hallway",label:"Centralhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-8,maxX:1.8,minZ:-2.4,maxZ:-.2},floorStyle:"wood",doorways:[{wall:"W",pos:-1.3,width:1.1},{wall:"N",pos:-7,width:1.15},{wall:"N",pos:-4.3,width:1.15},{wall:"N",pos:-.3,width:1.2},{wall:"S",pos:-7.4,width:1.05},{wall:"S",pos:-5.8,width:1.2},{wall:"S",pos:-3.15,width:1.15},{wall:"S",pos:.15,width:1.15}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:-10.5,maxX:-6.8,minZ:-.2,maxZ:3.4},floorStyle:"wood",doorways:[{wall:"N",pos:-7.4,width:1.05},{wall:"E",pos:1.4,width:1.1}]},{id:"entry",label:"Entré (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-6.8,maxX:-4.8,minZ:-.2,maxZ:3.4},floorStyle:"tile",doorways:[{wall:"N",pos:-5.8,width:1.2},{wall:"W",pos:1.4,width:1.1},{wall:"S",pos:-5.8,width:1.35,isExterior:!0}]},{id:"flex_4",label:"Flexrum 4",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-4.8,maxX:-1.5,minZ:-.2,maxZ:3.4},floorStyle:"wood",doorways:[{wall:"N",pos:-3.15,width:1.15}]},{id:"flex_5",label:"Flexrum 5",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:-1.5,maxX:1.8,minZ:-.2,maxZ:3.4},floorStyle:"wood",doorways:[{wall:"N",pos:.15,width:1.15}]}],outdoor:{porch:{minX:-7,maxX:-4.6,minZ:3.4,maxZ:4.7},dirtLanes:[{minX:-6.5,maxX:-5.1,minZ:4.7,maxZ:8.4},{minX:1.9,maxX:3.8,minZ:-5.2,maxZ:6.8}],well:{x:9.8,z:-5.2},gardenGreenhouse:{bounds:{minX:4.6,maxX:12.6,minZ:-3.2,maxZ:-.4}},chickenCoop:{x:9.4,z:2.2},rootCellar:{x:5.4,z:5.2},latrine:{x:11.8,z:5.2},generator:{x:5.4,z:8.2},lookout:{x:12,z:8.2,rotY:-.25},powerCables:[],frontFence:{z:10.4,xMin:-12.4,xMax:14.8,gateX:-2.2,gateWidth:3.4},trees:[{x:-11.8,z:-7.8,kind:"birch",scale:1.1},{x:-5.2,z:-8.2,kind:"spruce",scale:1.05},{x:2.2,z:-8,kind:"birch",scale:1},{x:11.8,z:-6.8,kind:"birch",scale:1.12},{x:12.2,z:.8,kind:"spruce",scale:1.1},{x:-12,z:4.8,kind:"birch",scale:1}]},spawns:{player:{x:-5.8,z:-1.3},erik:{x:3.4,z:-3.2},cat:{x:-.4,z:-4.2},erikSpots:[{x:3.4,z:-3.2},{x:-5.8,z:-1.3},{x:6.8,z:-3.4},{x:-3.1,z:1.4},{x:.2,z:1.6},{x:-5.8,z:5.8}]}},Of={id:"house_2_bungalow",name:"L-formad bungalow",floorY:.24,wallHeight:2.75,yardBounds:{minX:-14.2,maxX:16.4,minZ:-10.6,maxZ:12.4},wallColor:10135185,trimColor:16052195,roofColor:4407613,groundStyle:"suburban_lawn",availableBuildings:Ad,houseFootprints:[{minX:-10.8,maxX:8.8,minZ:-6.8,maxZ:-3.2},{minX:-10.8,maxX:-1.2,minZ:-3.2,maxZ:-.6},{minX:-10.8,maxX:-3.6,minZ:-.6,maxZ:5.2}],rooms:[{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-10.8,maxX:-6,minZ:-6.8,maxZ:-3.2},floorStyle:"wood",doorways:[{wall:"E",pos:-5,width:1.15}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6,maxX:-1.2,minZ:-6.8,maxZ:-3.2},floorStyle:"wood",doorways:[{wall:"W",pos:-5,width:1.15},{wall:"E",pos:-5,width:1.15},{wall:"S",pos:-3.6,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-1.2,maxX:3.8,minZ:-6.8,maxZ:-3.2},floorStyle:"checkered",doorways:[{wall:"W",pos:-5,width:1.15},{wall:"E",pos:-5,width:1.15}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:3.8,maxX:8.8,minZ:-6.8,maxZ:-3.2},floorStyle:"wood",doorways:[{wall:"W",pos:-5,width:1.15}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-10.8,maxX:-6,minZ:-3.2,maxZ:-.6},floorStyle:"tile",doorways:[{wall:"E",pos:-1.9,width:1.15}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-6,maxX:-1.2,minZ:-3.2,maxZ:-.6},floorStyle:"wood",doorways:[{wall:"N",pos:-3.6,width:1.2},{wall:"W",pos:-1.9,width:1.15},{wall:"S",pos:-4.7,width:1.15},{wall:"E",pos:-1.9,width:1.35,isExterior:!0}]},{id:"side_hall",label:"Sidogång (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-5.8,maxX:-3.6,minZ:-.6,maxZ:5.2},floorStyle:"wood",doorways:[{wall:"N",pos:-4.7,width:1.15},{wall:"W",pos:.85,width:1.1},{wall:"W",pos:3.75,width:1.1}]},{id:"flex_4",label:"Flexrum 4",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-10.8,maxX:-5.8,minZ:-.6,maxZ:2.3},floorStyle:"wood",doorways:[{wall:"E",pos:.85,width:1.1}]},{id:"flex_5",label:"Flexrum 5",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:-10.8,maxX:-5.8,minZ:2.3,maxZ:5.2},floorStyle:"wood",doorways:[{wall:"E",pos:3.75,width:1.1}]}],outdoor:{courtyardRect:{minX:-3.3,maxX:13,minZ:-2.9,maxZ:9.6},generator:{x:4.3,z:-1.4},gardenGreenhouse:{bounds:{minX:-2.4,maxX:2.6,minZ:.6,maxZ:3.2}},chickenCoop:{x:9.6,z:1.8},well:{x:-1.2,z:6.8},rootCellar:{x:4,z:6.8},latrine:{x:8.8,z:6.8},lookout:{x:12,z:6.8,rotY:-.3},powerCables:[{id:"cable_kitchen_h2",targetLabel:"Elverk → Kök (Elspis)",points:[{x:4.3,z:-1.4},{x:2.5,z:-1.4},{x:2.5,z:-3.9}],wallPassThrough:{x:2.5,z:-3.2}},{id:"cable_radio_h2",targetLabel:"Elverk → Radiohörna",points:[{x:4.3,z:-1.4},{x:6.3,z:-1.4},{x:6.3,z:-3.9}],wallPassThrough:{x:6.3,z:-3.2}},{id:"cable_freezer_h2",targetLabel:"Elverk → Frys i Förråd",points:[{x:4.3,z:-1.4},{x:4.3,z:3.1},{x:-6.4,z:3.1},{x:-6.4,z:1.6}],wallPassThrough:{x:-3.6,z:3.1}}],frontFence:{z:9.8,xMin:-3.6,xMax:13.8,gateX:3.4,gateWidth:3.4},trees:[{x:-11.8,z:-8,kind:"spruce",scale:1.15},{x:-4.2,z:-8.4,kind:"birch",scale:1.05},{x:4.6,z:-8.2,kind:"spruce",scale:1.1},{x:10.8,z:-5.4,kind:"birch",scale:1.05},{x:-12,z:1.2,kind:"birch",scale:1.1},{x:-11.6,z:6.6,kind:"spruce",scale:1.05}]},spawns:{player:{x:-3.6,z:-1.9},erik:{x:.2,z:-.2},cat:{x:1.2,z:-4.8},erikSpots:[{x:.2,z:-.2},{x:-3.6,z:-1.9},{x:3.2,z:3.5},{x:6.2,z:-4.8},{x:-8,z:3.8},{x:-1.4,z:6.1}]}},Xf={id:"house_3_veranda",name:"Bred verandasstuga",floorY:.24,wallHeight:2.75,yardBounds:{minX:-14.8,maxX:18.8,minZ:-12.6,maxZ:16.4},wallColor:14464092,trimColor:16249575,roofColor:6044712,groundStyle:"suburban_lawn",availableBuildings:Ad,houseFootprints:[{minX:-6.8,maxX:10.2,minZ:-1.2,maxZ:5.8}],rooms:[{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-6.8,maxX:-1.4,minZ:-1.2,maxZ:2.2},floorStyle:"checkered",doorways:[{wall:"N",pos:-4.1,width:1.25,isExterior:!0},{wall:"S",pos:-2.2,width:1.15},{wall:"E",pos:.5,width:1.15}]},{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:-1.4,maxX:4.4,minZ:-1.2,maxZ:2.2},floorStyle:"wood",doorways:[{wall:"W",pos:.5,width:1.15},{wall:"E",pos:.5,width:1.15},{wall:"S",pos:-.3,width:1.15}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:4.4,maxX:10.2,minZ:-1.2,maxZ:2.2},floorStyle:"wood",doorways:[{wall:"W",pos:.5,width:1.15},{wall:"S",pos:5.6,width:1.15}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-6.8,maxX:-3.2,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"E",pos:4,width:1.1}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-3.2,maxX:.4,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.1},{wall:"N",pos:-2.2,width:1.15},{wall:"N",pos:-.3,width:1.15},{wall:"E",pos:4,width:1.1},{wall:"S",pos:-1.4,width:1.35,isExterior:!0}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:.4,maxX:3.6,minZ:2.2,maxZ:5.8},floorStyle:"tile",doorways:[{wall:"W",pos:4,width:1.1},{wall:"E",pos:4,width:1.1}]},{id:"flex_4",label:"Flexrum 4",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:3.6,maxX:6.9,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.1},{wall:"N",pos:5.6,width:1.15},{wall:"E",pos:4,width:1.1}]},{id:"flex_5",label:"Flexrum 5",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:6.9,maxX:10.2,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.1}]}],outdoor:{porch:{minX:-4.2,maxX:1.6,minZ:5.8,maxZ:7.1},dirtLanes:[{minX:-2.4,maxX:-.4,minZ:7.1,maxZ:14.6},{minX:-7.8,maxX:-3.6,minZ:-2.6,maxZ:-1.3}],well:{x:-7.6,z:10.4},gardenGreenhouse:{bounds:{minX:3,maxX:8.8,minZ:8.8,maxZ:12.2}},chickenCoop:{x:14.2,z:4.4},rootCellar:{x:14.6,z:-3.6},latrine:{x:14,z:.4},lookout:{x:14.4,z:8.6,rotY:.25},generator:{x:-9.6,z:2},powerCables:[{id:"cable_kitchen_radio_h3",targetLabel:"Elverk → Kök & Radio",points:[{x:-9.2,z:2},{x:-7.5,z:2},{x:-7.5,z:1},{x:-3.8,z:1},{x:1.6,z:1}],wallPassThrough:{x:-6.8,z:1}},{id:"cable_freezer_h3",targetLabel:"Elverk → Frys i Förråd",points:[{x:-9.2,z:2},{x:-7.5,z:2},{x:-7.5,z:4.8},{x:-4.8,z:4.8}],wallPassThrough:{x:-6.8,z:4.8}}],frontFence:{z:14.6,xMin:-12,xMax:10.4,gateX:-1.4,gateWidth:3.4,leftReturnZ:-2.2},trees:[{x:-13.2,z:-12.8,kind:"spruce",scale:1.15},{x:-4.2,z:-13.6,kind:"birch",scale:1.1},{x:5.2,z:-13.4,kind:"spruce",scale:1.12},{x:13.8,z:-11.2,kind:"birch",scale:1.08},{x:17.4,z:-8.6,kind:"birch",scale:1.05},{x:-11.6,z:6.2,kind:"spruce",scale:1}]},spawns:{player:{x:-1.4,z:4},erik:{x:-4.1,z:-2.4},cat:{x:1.4,z:.5},erikSpots:[{x:-4.1,z:-2.4},{x:-1.4,z:4},{x:1.4,z:.5},{x:-8.2,z:-5.2},{x:5.2,z:4},{x:-1.4,z:7.4}]}},Hf={id:"urban_1_hall",name:"Stadshus (Entréhall)",floorY:.22,wallHeight:2.75,yardBounds:{minX:-13.2,maxX:13.8,minZ:-12.2,maxZ:10.8},wallColor:14333568,trimColor:16249317,roofColor:8012846,groundStyle:"urban_cobble",availableBuildings:Rd,houseFootprints:[{minX:-9.6,maxX:-3.2,minZ:-6.6,maxZ:5.4},{minX:-3.2,maxX:9.2,minZ:-4.2,maxZ:5.4}],rooms:[{id:"flex_1",label:"Flexrum 1 (Sjukvrå)",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-9.6,maxX:-3.2,minZ:-6.6,maxZ:-.6},floorStyle:"wood",doorways:[{wall:"E",pos:-1.6,width:1.2}]},{id:"flex_2",label:"Flexrum 2 (Verkstad)",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:-9.6,maxX:-3.2,minZ:-.6,maxZ:5.4},floorStyle:"wood",doorways:[{wall:"E",pos:2.4,width:1.2}]},{id:"flex_3",label:"Flexrum 3 (Radio)",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:-3.2,maxX:3,minZ:-4.2,maxZ:.4},floorStyle:"wood",doorways:[{wall:"W",pos:-1.6,width:1.2},{wall:"N",pos:-.6,width:1.25,isExterior:!0},{wall:"E",pos:-1.2,width:1.2},{wall:"S",pos:-.1,width:1.25}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-3.2,maxX:3,minZ:.4,maxZ:5.4},floorStyle:"wood",doorways:[{wall:"N",pos:-.1,width:1.25},{wall:"W",pos:2.4,width:1.2},{wall:"E",pos:1.7,width:1.15},{wall:"E",pos:4.1,width:1.15},{wall:"S",pos:-.1,width:1.4,isExterior:!0}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:3,maxX:9.2,minZ:-4.2,maxZ:.4},floorStyle:"checkered",doorways:[{wall:"W",pos:-1.2,width:1.2}]},{id:"washroom",label:"Badrum (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:3,maxX:9.2,minZ:.4,maxZ:2.9},floorStyle:"tile",doorways:[{wall:"W",pos:1.7,width:1.15}]},{id:"flex_4",label:"Flexrum 4 (Förråd)",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:3,maxX:9.2,minZ:2.9,maxZ:5.4},floorStyle:"wood",doorways:[{wall:"W",pos:4.1,width:1.15}]}],outdoor:{urbanPatio:{minX:-3,maxX:11.6,minZ:-10.6,maxZ:-4.3},gardenGreenhouse:{bounds:{minX:-2,maxX:2.4,minZ:-9.8,maxZ:-7.6}},well:{x:4.8,z:-8.2},generator:{x:9.6,z:-8.2},powerCables:[{id:"cable_kitchen_u1",targetLabel:"Elverk → Kök",points:[{x:9.6,z:-8.2},{x:6.6,z:-8.2},{x:6.6,z:-2.5}],wallPassThrough:{x:6.6,z:-4.2}},{id:"cable_radio_u1",targetLabel:"Elverk → Radiohörna",points:[{x:9.6,z:-8.2},{x:1.6,z:-8.2},{x:1.6,z:-2.5}],wallPassThrough:{x:1.6,z:-4.2}}],frontFence:{z:8.8,xMin:-11.4,xMax:11.6,gateX:-.1,gateWidth:3.2},trees:[]},spawns:{player:{x:-.1,z:2.8},erik:{x:1.2,z:-5.5},cat:{x:5.4,z:-1.8},erikSpots:[{x:1.2,z:-5.5},{x:-.1,z:2.8},{x:.2,z:-1.8},{x:5.4,z:-1.8},{x:-6.2,z:2.4},{x:-.1,z:6.3}]}},Vf={id:"urban_2_lshape",name:"Stadshus (L-form)",floorY:.22,wallHeight:2.75,yardBounds:{minX:-13.6,maxX:15.4,minZ:-9.6,maxZ:10.8},wallColor:13208436,trimColor:16183268,roofColor:4933186,groundStyle:"urban_cobble",availableBuildings:Rd,houseFootprints:[{minX:-10.4,maxX:5.2,minZ:-6.4,maxZ:-1.4},{minX:-5.4,maxX:5.2,minZ:-1.4,maxZ:6.2}],rooms:[{id:"flex_1",label:"Flexrum 1 (Sjukvrå)",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-10.4,maxX:-5.4,minZ:-6.4,maxZ:-1.4},floorStyle:"wood",doorways:[{wall:"E",pos:-3.8,width:1.2}]},{id:"flex_2",label:"Flexrum 2 (Radio)",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:-5.4,maxX:0,minZ:-6.4,maxZ:-1.4},floorStyle:"wood",doorways:[{wall:"W",pos:-3.8,width:1.2},{wall:"E",pos:-3.8,width:1.2},{wall:"S",pos:-2.7,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:0,maxX:5.2,minZ:-6.4,maxZ:-1.4},floorStyle:"checkered",doorways:[{wall:"W",pos:-3.8,width:1.2},{wall:"E",pos:-4.2,width:1.25,isExterior:!0}]},{id:"hallway",label:"L-Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-5.4,maxX:0,minZ:-1.4,maxZ:1.8},floorStyle:"wood",doorways:[{wall:"W",pos:.2,width:1.35,isExterior:!0},{wall:"N",pos:-2.7,width:1.2},{wall:"E",pos:.2,width:1.15},{wall:"S",pos:-2.7,width:1.2}]},{id:"washroom",label:"Badrum (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:0,maxX:5.2,minZ:-1.4,maxZ:1.8},floorStyle:"tile",doorways:[{wall:"W",pos:.2,width:1.15}]},{id:"flex_3",label:"Flexrum 3 (Förråd)",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-5.4,maxX:0,minZ:1.8,maxZ:6.2},floorStyle:"wood",doorways:[{wall:"N",pos:-2.7,width:1.2},{wall:"E",pos:4,width:1.2}]},{id:"flex_4",label:"Flexrum 4 (Verkstad)",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:0,maxX:5.2,minZ:1.8,maxZ:6.2},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.2}]}],outdoor:{urbanPatio:{minX:5.3,maxX:13.4,minZ:-6.6,maxZ:3.2},gardenGreenhouse:{bounds:{minX:6.8,maxX:12.2,minZ:-6,maxZ:-3.8}},well:{x:10.8,z:-1.4},generator:{x:9.4,z:1.6},powerCables:[{id:"cable_kitchen_radio_u2",targetLabel:"Elverk → Kök & Radio",points:[{x:9.4,z:1.6},{x:7.4,z:1.6},{x:7.4,z:-3},{x:2.6,z:-3},{x:-2.7,z:-3}],wallPassThrough:{x:5.2,z:-3}}],frontFence:{z:9,xMin:-12,xMax:13.6,gateX:-7.8,gateWidth:3.2},trees:[]},spawns:{player:{x:-2.7,z:.2},erik:{x:6.6,z:-3.6},cat:{x:2.4,z:-3.8},erikSpots:[{x:6.6,z:-3.6},{x:-2.7,z:.2},{x:2.4,z:-3.8},{x:-2.7,z:-3.6},{x:2.4,z:4},{x:-7.6,z:1.8}]}},Gf={id:"urban_3_corridor",name:"Stadshus (Central hall)",floorY:.22,wallHeight:2.75,yardBounds:{minX:-13.8,maxX:15.4,minZ:-9.4,maxZ:10.8},wallColor:10136246,trimColor:16184042,roofColor:5391932,groundStyle:"urban_cobble",availableBuildings:Rd,houseFootprints:[{minX:-10.6,maxX:5.2,minZ:-6.2,maxZ:5.6}],rooms:[{id:"washroom",label:"Badrum (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-10.6,maxX:-5.4,minZ:-6.2,maxZ:-1.4},floorStyle:"tile",doorways:[{wall:"S",pos:-8,width:1.2}]},{id:"flex_1",label:"Flexrum 1 (Förråd)",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-5.4,maxX:0,minZ:-6.2,maxZ:-1.4},floorStyle:"wood",doorways:[{wall:"S",pos:-2.7,width:1.2}]},{id:"flex_2",label:"Flexrum 2 (Radio)",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:0,maxX:5.2,minZ:-6.2,maxZ:-1.4},floorStyle:"wood",doorways:[{wall:"S",pos:2.6,width:1.2},{wall:"E",pos:-3.8,width:1.25,isExterior:!0}]},{id:"hallway",label:"Centralhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-10.6,maxX:5.2,minZ:-1.4,maxZ:.8},floorStyle:"wood",doorways:[{wall:"W",pos:-.3,width:1.4,isExterior:!0},{wall:"N",pos:-8,width:1.2},{wall:"N",pos:-2.7,width:1.2},{wall:"N",pos:2.6,width:1.2},{wall:"S",pos:-8,width:1.2},{wall:"S",pos:-2.7,width:1.2},{wall:"S",pos:2.6,width:1.2}]},{id:"flex_3",label:"Flexrum 3 (Sjukvrå)",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-10.6,maxX:-5.4,minZ:.8,maxZ:5.6},floorStyle:"wood",doorways:[{wall:"N",pos:-8,width:1.2}]},{id:"flex_4",label:"Flexrum 4 (Verkstad)",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:-5.4,maxX:0,minZ:.8,maxZ:5.6},floorStyle:"wood",doorways:[{wall:"N",pos:-2.7,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:0,maxX:5.2,minZ:.8,maxZ:5.6},floorStyle:"checkered",doorways:[{wall:"N",pos:2.6,width:1.2}]}],outdoor:{urbanPatio:{minX:5.3,maxX:13.4,minZ:-6.4,maxZ:5.8},gardenGreenhouse:{bounds:{minX:6.8,maxX:12.2,minZ:-5.8,maxZ:-3.6}},well:{x:10.8,z:-.6},generator:{x:9.4,z:3.6},powerCables:[{id:"cable_kitchen_u3",targetLabel:"Elverk → Kök",points:[{x:9.4,z:3.6},{x:2.6,z:3.6}],wallPassThrough:{x:5.2,z:3.6}},{id:"cable_radio_u3",targetLabel:"Elverk → Radiohörna",points:[{x:9.4,z:3.6},{x:7.6,z:3.6},{x:7.6,z:-2.6},{x:2.6,z:-2.6}],wallPassThrough:{x:5.2,z:-2.6}}],frontFence:{z:9,xMin:-12.4,xMax:13.6,gateX:-8.6,gateWidth:3.2},trees:[]},spawns:{player:{x:-2.7,z:-.3},erik:{x:6.6,z:-2.8},cat:{x:2.6,z:3},erikSpots:[{x:6.6,z:-2.8},{x:-2.7,z:-.3},{x:2.6,z:3},{x:2.6,z:-3.6},{x:-2.7,z:3},{x:-8,z:-.3}]}},U_={farm_1_courtyard:Pd,farm_2_hillside:Ff,farm_3_stream:Nf,house_1_villa:Bf,house_2_bungalow:Of,house_3_veranda:Xf,urban_1_hall:Hf,urban_2_lshape:Vf,urban_3_corridor:Gf};function os(i){return U_[i]??Pd}const ts=[{id:"farm_1_courtyard",index:1,name:"Kringbyggd gård",shortName:"Kringbyggd gård",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster",icon:"🏡",ready:!0,tagline:"L-formad faluröd gård runt skyddad grusplan · Åker vänster · Kohage, hästhage, bastu & elverk",mirrorX:!1,yardButtonLabel:"Gård",features:{scale:"large",nearWater:!1,animalSlots:["kohage","hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["3 Flexrum","L-flygel Lada/Verkstad","Åker","Kohage","Hästhage","Hönsgård","Bastu","Jordkällare","Elverk + kablar"]},spawns:Pd.spawns,stationLabels:{wellLabel:"Stenbrunn",wellAction:"Hämta vatten",wellToast:"Pumpar upp friskt vatten ur stenbrunnen",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader"}},{id:"farm_2_hillside",index:2,name:"Sluttande småbruk",shortName:"Sluttande småbruk",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster",icon:"⛰️",ready:!0,tagline:"Boningshus på höjd med stenterrasser · Breda åkrar fram · Jordkällare i slänten · Bastu vid björkar",mirrorX:!1,yardButtonLabel:"Gård",features:{scale:"large",nearWater:!1,animalSlots:["kohage","hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["3 Flexrum","Lång lada bak/höger","Stenterrasser","Breda åkrar fram","Jordkällare i slänt","Kohage & Hästhage","Bastu vid björkar"]},spawns:Ff.spawns,stationLabels:{wellLabel:"Handpumpsbrunn",wellAction:"Hämta vatten",wellToast:"Pumpar vatten vid den övre terrassen",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader"}},{id:"farm_3_stream",index:3,name:"Gård vid vattendrag",shortName:"Gård vid vattendrag",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster · Nära vatten",icon:"🌊",ready:!0,tagline:"Glittrande bäck längs hela vänsterkanten · Vattenbrygga · Bevattnade åkrar · Lada & hagar höger",mirrorX:!1,yardButtonLabel:"Gård & Bäck",features:{scale:"large",nearWater:!0,animalSlots:["kohage","hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["3 Flexrum","Nordisk bäck & Vattenbrygga","Bevattnade åkrar","Lada/Verkstad","Kohage & Hästhage","Bastu","Elverk + kablar"]},spawns:Nf.spawns,stationLabels:{wellLabel:"Vattenbrygga & Brunn",wellAction:"Hämta råvatten",wellToast:"Hämtar råvatten från bäcken (kokas/filtreras)",wellCold:"Uppgradera Brunn/Pump till T1/T2 i Byggnader"}},{id:"house_1_villa",index:4,name:"Fristående villa",shortName:"Fristående villa",type:"hus",typeLabel:"Vanligt hus",region:"Samhället i mitten",icon:"🏠",ready:!0,tagline:"Central hall med 5 flexrum · Sidoträdgård höger med växthus, hönsgård, utkik & dold elverkskoppling",mirrorX:!1,yardButtonLabel:"Sidoträdgård",features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["5 Flexrum","Centralhall","Sidoträdgård","Växthus","Hönsgård","Utkikspost","Elverk"]},spawns:Bf.spawns,stationLabels:{wellLabel:"Regntunnor / Handpump",wellAction:"Hämta vatten",wellToast:"Pumpar upp vatten i sidoträdgården",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader"}},{id:"house_2_bungalow",index:5,name:"L-formad bungalow",shortName:"L-formad bungalow",type:"hus",typeLabel:"Vanligt hus",region:"Samhället i mitten",icon:"🏘️",ready:!0,tagline:"L-formad planlösning runt skyddad innergård · 5 flexrum · Orange elkablar till kök, radio & frys",mirrorX:!1,yardButtonLabel:"Innergård",features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["5 Flexrum","Skyddad L-innergård","Växthus","Hönsgård","Elverk + kablar","Utkikspost"]},spawns:Of.spawns,stationLabels:{wellLabel:"Regntunnor / Handpump",wellAction:"Hämta vatten",wellToast:"Pumpar vatten på den skyddade innergården",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader"}},{id:"house_3_veranda",index:6,name:"Bred verandasstuga",shortName:"Verandasstuga",type:"hus",typeLabel:"Vanligt hus",region:"Samhället i mitten",icon:"🌲",ready:!0,tagline:"Bred tvåradig stuga med vit farstukvist · Hel bakgård i norr · Elverk med kablar på vänster sida",mirrorX:!1,yardButtonLabel:"Bakgård",features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["5 Flexrum","Bakgård i norr","Veranda","Växthus","Hönsgård","Elverk + L-staket"]},spawns:Xf.spawns,stationLabels:{wellLabel:"Handpumpsbrunn",wellAction:"Hämta vatten",wellToast:"Pumpar upp kallt vatten i bakgården",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader"}},{id:"urban_1_hall",index:7,name:"Stadshus (Entréhall)",shortName:"Stadshus Entréhall",type:"stadshus",typeLabel:"Hus i staden",region:"Staden i nordost",icon:"🏙️",ready:!0,tagline:"Enplans stadshus i ockraputs · Entréhall till alla rum · Norr-uteplats med odlingslådor & elverk",mirrorX:!1,yardButtonLabel:"Uteplats",features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:["4 Flexrum","Entréhall","Uteplats i norr","Odlingslådor","Regntunnor","Elverk + kablar"]},spawns:Hf.spawns,stationLabels:{wellLabel:"Regntunnor / Vattendunkar",wellAction:"Hämta vatten",wellToast:"Tappar upp vatten på uteplatsen",wellCold:"Uppgradera Vatten i Byggnader"}},{id:"urban_2_lshape",index:8,name:"Stadshus (L-form)",shortName:"Stadshus L-form",type:"stadshus",typeLabel:"Hus i staden",region:"Staden i nordost",icon:"🏛️",ready:!0,tagline:"Enplans L-format hörnhus i terrakottaputs · Gatuentré i väster · Öster-sidoterrass med elverk & kablar",mirrorX:!1,yardButtonLabel:"Sidogård",features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:["4 Flexrum","L-formad planlösning","Sidoterrass","Odlingslådor","Regntunnor","Elverk + kablar"]},spawns:Vf.spawns,stationLabels:{wellLabel:"Regntunnor / Vattendunkar",wellAction:"Hämta vatten",wellToast:"Hämtar vatten från regntunnorna på sidoterrassen",wellCold:"Uppgradera Vatten i Byggnader"}},{id:"urban_3_corridor",index:9,name:"Stadshus (Central hall)",shortName:"Stadshus Central hall",type:"stadshus",typeLabel:"Hus i staden",region:"Staden i nordost",icon:"🏪",ready:!0,tagline:"Enplans stadshus i duvblå puts · Lång central hall (3+3 rum) · Stadsbakgård med odlingslådor & elverk",mirrorX:!1,yardButtonLabel:"Bakgård",features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:["4 Flexrum","Central hall (3+3 rum)","Stadsbakgård","Odlingslådor","Vattendunkar","Elverk + kablar"]},spawns:Gf.spawns,stationLabels:{wellLabel:"Regntunnor / Vattendunkar",wellAction:"Hämta vatten",wellToast:"Hämtar vatten från vattendunkarna på bakgården",wellCold:"Uppgradera Vatten i Byggnader"}}],ch=Object.fromEntries(ts.map(i=>[i.id,i]));function ao(i){return i&&i in ch?ch[i]:ts[0]}function Wf(i,t){const e=ts.filter(s=>s.ready);if(e.length===0)return ts[0];const n=Math.max(0,e.findIndex(s=>s.id===i));return e[(n+t+e.length)%e.length]}const F_=[{label:"Bondgård (3)",region:"Landsbygden i väster",bases:ts.filter(i=>i.type==="bondgard")},{label:"Vanligt hus (3)",region:"Samhället i mitten",bases:ts.filter(i=>i.type==="hus")},{label:"Hus i staden (3)",region:"Staden i nordost",bases:ts.filter(i=>i.type==="stadshus")}],Zf=10,N_=20,Yf=30,B_=31,O_=40,qf=10,X_=15,$f=18;function Ie(i){return Math.round(i*1e3)/1e3}function Aa(i){const t=[];let e=i;for(;e;)t.push(e),e=e.parent;for(let n=t.length-1;n>=0;n--)t[n].updateMatrix(),t[n].updateMatrixWorld(!0);return new br().setFromObject(i)}function Ld(i){return{minX:Ie(i.min.x),maxX:Ie(i.max.x),minY:Ie(i.min.y),maxY:Ie(i.max.y),minZ:Ie(i.min.z),maxZ:Ie(i.max.z)}}function vr(i,t,e=t){for(const n of i)n.traverse(s=>{if(s instanceof _e){const r=Array.isArray(s.material)?s.material[0]:s.material,o=!!(r&&r.transparent&&(!("alphaTest"in r)||r.alphaTest===0));s.renderOrder=o?e:t}else s instanceof io&&(s.renderOrder=e)})}function sr(i){const t=Aa(i.seatMesh),e={x:Ie((t.min.x+t.max.x)*.5),z:Ie((t.min.z+t.max.z)*.5)},n=Ie(t.max.y),s=Math.max(.25,t.max.x-t.min.x);let r,o=null;i.tableMesh?(o=Aa(i.tableMesh),r={x:Ie((o.min.x+o.max.x)*.5),z:Ie((o.min.z+o.max.z)*.5)}):i.tableCenter?r={x:Ie(i.tableCenter.x),z:Ie(i.tableCenter.z)}:r={x:Ie(e.x+1),z:e.z};const a=i.seatFacing??"side",c=r.x<e.x,d=c?-1:1;let u=0;if(a==="side"){const p=i.tuckFraction??.22;let w=s*p;if(o){const A=c?o.max.x:o.min.x,b=Math.abs(A-e.x);w=Math.min(w,Math.max(0,b-.26))}u=Ie(d*w)}const h=i.defaultHipOffset??.44,f=i.zBias??(a==="north"?-.04:.08),m={x:Ie(e.x+u),y:Ie(n-h),z:Ie(e.z+f)},g=i.backMeshes??[],_=i.tableTopMeshes??[];vr(g,a==="north"?O_:Zf),vr(_,Yf,B_);const x=a==="north"?{x:e.x,z:Ie(t.max.z+.16)}:{x:e.x,z:e.z};return{kind:"seat",id:i.id,tier:i.tier??0,seatFacing:a,seatCenter:e,seatTopY:n,tableCenter:r,facingFlipX:c,tuckOffsetX:u,anchorPos:m,standPos:x,faceTarget:{x:r.x,z:r.z},bounds:Ld(t),backMeshes:g,tableTopMeshes:_}}function ws(i){const t=Aa(i.worktopMesh),e={x:Ie((t.min.x+t.max.x)*.5),z:Ie((t.min.z+t.max.z)*.5)},n=Ie(t.max.y),s=i.standClearance??.62,r=i.lateralOffset??0;let o=e.x,a=e.z;switch(i.standSide){case"front":o=e.x+r,a=t.max.z+s;break;case"back":o=e.x+r,a=t.min.z-s;break;case"left":o=t.min.x-s,a=e.z+r;break;case"right":o=t.max.x+s,a=e.z+r;break}i.minStandZ!==void 0&&(a=Math.max(i.minStandZ,a)),i.maxStandZ!==void 0&&(a=Math.min(i.maxStandZ,a));const c={x:Ie(o),z:Ie(a)},d=e.x<c.x,u=i.activeRenderOrder??X_,h=i.backMeshes??[],f=i.frontMeshes??[];return vr(h,qf),vr(f,$f),{kind:"worktop",id:i.id,tier:i.tier??0,worktopCenter:e,worktopY:n,standSide:i.standSide,standPos:c,faceTarget:{x:e.x,z:e.z},facingFlipX:d,activeRenderOrder:u,bounds:Ld(t),backMeshes:h,frontMeshes:f}}class H_{constructor(){Jt(this,"seats",new Map);Jt(this,"worktops",new Map);Jt(this,"seatCache",new Map);Jt(this,"worktopCache",new Map);Jt(this,"activeTierBySurface",new Map);Jt(this,"beds",new Map);Jt(this,"bedCache",new Map)}registerSeatSurface(t){const e=t.tier??0;let n=this.seats.get(t.id);n||(n=new Map,this.seats.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=sr(t);return this.seatCache.set(`${t.id}:${e}`,s),s}registerWorktopSurface(t){const e=t.tier??0;let n=this.worktops.get(t.id);n||(n=new Map,this.worktops.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=ws(t);return this.worktopCache.set(`${t.id}:${e}`,s),s}setActiveTierForIds(t,e){for(const n of t){this.activeTierBySurface.set(n,e);const s=this.resolveSeatOpts(n,e);s&&this.seatCache.set(`${n}:${s.tier??0}`,sr(s));const r=this.resolveWorktopOpts(n,e);r&&this.worktopCache.set(`${n}:${r.tier??0}`,ws(r))}}resolveSeatOpts(t,e){const n=this.seats.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;if(n.has(s))return n.get(s);const r=[...n.keys()].sort((a,c)=>a-c);let o=r[0];for(const a of r)a<=s&&(o=a);return n.get(o)}resolveWorktopOpts(t,e){const n=this.worktops.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;if(n.has(s))return n.get(s);const r=[...n.keys()].sort((a,c)=>a-c);let o=r[0];for(const a of r)a<=s&&(o=a);return n.get(o)}getSeat(t,e){const n=this.resolveSeatOpts(t,e);if(!n)return null;const s=`${t}:${n.tier??0}`;let r=this.seatCache.get(s);return r||(r=sr(n),this.seatCache.set(s,r)),r}getWorktop(t,e){const n=this.resolveWorktopOpts(t,e);if(!n)return null;const s=`${t}:${n.tier??0}`;let r=this.worktopCache.get(s);return r||(r=ws(n),this.worktopCache.set(s,r)),r}refreshAll(){var t;for(const e of this.seats.keys()){const n=this.resolveSeatOpts(e);n&&this.seatCache.set(`${e}:${n.tier??0}`,sr(n))}for(const e of this.worktops.keys()){const n=this.resolveWorktopOpts(e);n&&this.worktopCache.set(`${e}:${n.tier??0}`,ws(n))}for(const e of this.beds.keys())this.bedCache.delete(`${e}:${((t=this.getBed(e))==null?void 0:t.tier)??0}`)}registerBedSurface(t){const e=t.tier??0;let n=this.beds.get(t.id);n||(n=new Map,this.beds.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=Kc(t);return this.bedCache.set(`${t.id}:${e}`,s),s}getBed(t,e){const n=this.beds.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;let r=n.get(s);if(!r){const c=[...n.keys()].sort((u,h)=>u-h);let d=c[0];for(const u of c)u<=s&&(d=u);r=n.get(d)}const o=`${t}:${r.tier??0}`;let a=this.bedCache.get(o);return a||(a=Kc(r),this.bedCache.set(o,a)),a}getDebugSummary(){const t={};for(const e of this.seats.keys()){const n=this.getSeat(e);n&&(t[e]={kind:"seat",id:n.id,tier:n.tier,seatTopY:n.seatTopY,anchorPos:{...n.anchorPos},standPos:{...n.standPos},facingFlipX:n.facingFlipX,tuckOffsetX:n.tuckOffsetX,bounds:{...n.bounds},layerOrders:{back:Zf,character:N_,front:Yf}})}for(const e of this.worktops.keys()){const n=this.getWorktop(e);n&&(t[e]={kind:"worktop",id:n.id,tier:n.tier,worktopY:n.worktopY,anchorPos:{x:n.standPos.x,y:n.worktopY,z:n.standPos.z},standPos:{...n.standPos},facingFlipX:n.facingFlipX,standSide:n.standSide,bounds:{...n.bounds},layerOrders:{back:qf,character:n.activeRenderOrder,front:$f}})}for(const e of this.beds.keys()){const n=this.getBed(e);n&&(t[e]={kind:"bed",id:n.id,tier:n.tier,seatTopY:n.mattressTopY,anchorPos:{x:n.mattressCenter.x,y:n.mattressTopY,z:n.mattressCenter.z},standPos:{...n.standPos},facingFlipX:n.headSide==="right",bounds:{...n.bounds},layerOrders:{back:$c,character:Kf,front:jf}})}return t}}const $c=10,Kf=20,jf=30;function Kc(i){const t=Aa(i.mattressMesh),e={x:Ie((t.min.x+t.max.x)*.5),z:Ie((t.min.z+t.max.z)*.5)},n=t.max.x-t.min.x,s=i.headSide??"right",r=s==="right"?-1:1,o=i.standLateral??r*n*.35,a=i.standClearance??.42;return vr(i.backMeshes??[],$c),vr([i.mattressMesh],$c),{kind:"bed",id:i.id,tier:i.tier??0,mattressCenter:e,mattressTopY:Ie(t.max.y),headSide:s,standPos:{x:Ie(e.x+o),z:Ie(t.max.z+a)},faceTarget:{...e},bounds:Ld(t),backMeshes:[i.mattressMesh,...i.backMeshes??[]],frontMeshes:i.frontMeshes??[]}}const na=new WeakMap,zr=new Map,Cl=new Map;function V_(i,t){for(const e of i)e.traverse(n=>{if(!(n instanceof _e)&&!(n instanceof io))return;const s=(Array.isArray(n.material)?n.material:[n.material]).filter(o=>!!o&&o.side!==wn);if(s.length===0)return;const r=na.has(n);if(t&&!r){na.set(n,n.renderOrder),n.renderOrder=jf;for(const o of s){const a=zr.get(o)??0;a===0&&Cl.set(o,o.depthTest),zr.set(o,a+1),o.depthTest=!1}}else if(!t&&r){n.renderOrder=na.get(n),na.delete(n);for(const o of s){const a=(zr.get(o)??1)-1;a<=0?(zr.delete(o),o.depthTest=Cl.get(o)??!0,Cl.delete(o)):zr.set(o,a)}}})}function G_(i,t,e,n){var a;if(t.setSeatSandwichMode(e,Kf),V_(i.frontMeshes,e),(a=t.setShadowVisible)==null||a.call(t,!e),!e)return;const s=1.88,o=(.3125-.5)*s+.43*s;t.group.position.set(Ie(i.mattressCenter.x+.06),Ie(i.mattressTopY-o-.08),Ie(i.mattressCenter.z+.34)),t.setFlipX(i.headSide==="right")}let mi=null,jc=new Map,Jc=new Map,vs=[],ga=[],kd=[];const Gi=.22;function Fa(i,t){return i.x>=t.minX&&i.x<=t.maxX&&i.z>=t.minZ&&i.z<=t.maxZ}function Qc(i,t){return{x:Math.max(t.minX,Math.min(t.maxX,i.x)),z:Math.max(t.minZ,Math.min(t.maxZ,i.z))}}function Jf(i,t){return Math.hypot(i.x-t.x,i.z-t.z)}function W_(i,t,e){let n=0,s=1;const r=t.x-i.x,o=t.z-i.z,a=[[-r,i.x-e.minX],[r,e.maxX-i.x],[-o,i.z-e.minZ],[o,e.maxZ-i.z]];for(const[c,d]of a)if(Math.abs(c)<1e-8){if(d<0)return!1}else{const u=d/c;if(c<0){if(u>s)return!1;u>n&&(n=u)}else{if(u<n)return!1;u<s&&(s=u)}}return n<=s}function ia(i,t,e){let n=[[i,t]];for(const s of e){const r=s.pos-s.width*.5-.08,o=s.pos+s.width*.5+.08,a=[];for(const[c,d]of n)o<=c||r>=d?a.push([c,d]):(r>c+.12&&a.push([c,r]),o<d-.12&&a.push([o,d]));n=a}return n}function Z_(i){if(mi=i,jc=new Map,Jc=new Map,vs=[],ga=[],kd=[],!i)return;for(const e of i.rooms){jc.set(e.id,e);const n=Math.min(.42,(e.bounds.maxX-e.bounds.minX)*.22),s=Math.min(.55,(e.bounds.maxZ-e.bounds.minZ)*.24),r=Math.min(.36,(e.bounds.maxZ-e.bounds.minZ)*.2);Jc.set(e.id,{minX:e.bounds.minX+n,maxX:e.bounds.maxX-n,minZ:e.bounds.minZ+s,maxZ:e.bounds.maxZ-r});const o=e.doorways.filter(u=>u.wall==="N");for(const[u,h]of ia(e.bounds.minX,e.bounds.maxX,o))vs.push({name:e.id+"-wall-N",rect:{minX:u,maxX:h,minZ:e.bounds.minZ-Gi,maxZ:e.bounds.minZ+Gi}});const a=e.doorways.filter(u=>u.wall==="S");for(const[u,h]of ia(e.bounds.minX,e.bounds.maxX,a))vs.push({name:e.id+"-wall-S",rect:{minX:u,maxX:h,minZ:e.bounds.maxZ-Gi,maxZ:e.bounds.maxZ+Gi}});const c=e.doorways.filter(u=>u.wall==="W");for(const[u,h]of ia(e.bounds.minZ,e.bounds.maxZ,c))vs.push({name:e.id+"-wall-W",rect:{minX:e.bounds.minX-Gi,maxX:e.bounds.minX+Gi,minZ:u,maxZ:h}});const d=e.doorways.filter(u=>u.wall==="E");for(const[u,h]of ia(e.bounds.minZ,e.bounds.maxZ,d))vs.push({name:e.id+"-wall-E",rect:{minX:e.bounds.maxX-Gi,maxX:e.bounds.maxX+Gi,minZ:u,maxZ:h}})}const t=new Set;for(const e of i.rooms)for(const n of e.doorways){let s,r,o;const c=n.isExterior?1.15:.55;if(n.wall==="N"?(s={x:n.pos,z:e.bounds.minZ},r={x:n.pos,z:e.bounds.minZ+.55},o={x:n.pos,z:e.bounds.minZ-c}):n.wall==="S"?(s={x:n.pos,z:e.bounds.maxZ},r={x:n.pos,z:e.bounds.maxZ-.55},o={x:n.pos,z:e.bounds.maxZ+c}):n.wall==="W"?(s={x:e.bounds.minX,z:n.pos},r={x:e.bounds.minX+.55,z:n.pos},o={x:e.bounds.minX-c,z:n.pos}):(s={x:e.bounds.maxX,z:n.pos},r={x:e.bounds.maxX-.55,z:n.pos},o={x:e.bounds.maxX+c,z:n.pos}),n.isExterior)ga.push({roomA:e.id,roomB:"yard",pointA:r,mid:s,pointB:o});else{const d=Dd(o);if(d&&d!==e.id){const u=[e.id,d].sort().join("|")+"@"+Math.round(s.x*10)+","+Math.round(s.z*10);t.has(u)||(t.add(u),ga.push({roomA:e.id,roomB:d,pointA:r,mid:s,pointB:o}))}}}}function Y_(i){kd=i}function Dd(i){if(!mi)return null;for(const t of mi.rooms)if(Fa(i,t.bounds))return t.id;return null}function Na(i){const t=Dd(i);if(t){const e=jc.get(t);if(e)return e.zone}return"yard"}function dh(i){for(const t of vs)if(Fa(i,t.rect))return t.name;return null}function lo(i,t=!1){let e=i.x,n=i.z;for(const s of vs){const r=s.rect;if(e>=r.minX&&e<=r.maxX&&n>=r.minZ&&n<=r.maxZ){const o=Math.abs(e-r.minX),a=Math.abs(r.maxX-e),c=Math.abs(n-r.minZ),d=Math.abs(r.maxZ-n),u=Math.min(o,a,c,d);u===d?n=r.maxZ+.05:u===c?n=r.minZ-.05:u===o?e=r.minX-.05:e=r.maxX+.05}}for(const s of kd)if(e>=s.minX&&e<=s.maxX&&n>=s.minZ&&n<=s.maxZ){const r=Math.abs(e-s.minX),o=Math.abs(s.maxX-e),a=Math.abs(n-s.minZ),c=Math.abs(s.maxZ-n),d=Math.min(r,o,a,c);d===c?n=s.maxZ+.05:d===a?n=s.minZ-.05:d===r?e=s.minX-.05:e=s.maxX+.05}return{x:e,z:n}}function uh(i,t,e){for(const n of e)if(W_(i,t,n))return!0;return!1}function Pl(i,t){if(!mi)return[t];const e=mi.houseFootprints;if(!uh(i,t,e))return[t];const n=[],s=.95;for(const f of e){const m=[{x:f.minX-s,z:f.minZ-s},{x:f.maxX+s,z:f.minZ-s},{x:f.minX-s,z:f.maxZ+s},{x:f.maxX+s,z:f.maxZ+s}];for(const g of m)e.some(_=>Fa(g,_))||n.push(Qc(g,mi.yardBounds))}const r=[i,...n,t],o=r.length,a=new Array(o).fill(1/0),c=new Array(o).fill(-1),d=new Array(o).fill(!1);a[0]=0;for(let f=0;f<o;f++){let m=-1;for(let g=0;g<o;g++)!d[g]&&(m===-1||a[g]<a[m])&&(m=g);if(m===-1||a[m]===1/0)break;d[m]=!0;for(let g=0;g<o;g++){if(d[g]||m===g||uh(r[m],r[g],e))continue;const _=a[m]+Jf(r[m],r[g]);_<a[g]&&(a[g]=_,c[g]=m)}}if(c[o-1]===-1)return[t];const u=[];let h=o-1;for(;h!==0&&h!==-1;)u.push(r[h]),h=c[h];return u.reverse(),u}function hh(i){if(!mi)return{point:i,nodeId:"yard"};const t=Dd(i);if(t){const n=Jc.get(t);return{point:lo(Qc(i,n)),nodeId:t}}let e=Qc(i,mi.yardBounds);for(const n of mi.houseFootprints)if(Fa(e,n)){const s=Math.abs(e.x-n.minX),r=Math.abs(n.maxX-e.x),o=Math.abs(e.z-n.minZ),a=Math.abs(n.maxZ-e.z),c=Math.min(s,r,o,a);c===s?e.x=n.minX-.35:c===r?e.x=n.maxX+.35:c===o?e.z=n.minZ-.35:e.z=n.maxZ+.35}return{point:lo(e),nodeId:"yard"}}function q_(i,t,e=!1){if(!mi)return[t];const n=hh(i),s=hh(t);if(n.nodeId===s.nodeId)return n.nodeId==="yard"?Pl(n.point,s.point):[s.point];const r=[{node:n.nodeId,steps:[]}],o=new Set([n.nodeId]);let a=null;for(;r.length>0;){const f=r.shift();if(f.node===s.nodeId){a=f.steps;break}for(const m of ga){let g=null,_=!0;m.roomA===f.node?(g=m.roomB,_=!0):m.roomB===f.node&&(g=m.roomA,_=!1),g&&!o.has(g)&&(o.add(g),r.push({node:g,steps:[...f.steps,{portal:m,forward:_}]}))}}if(!a)return[s.point];const c=[];let d=n.point,u=n.nodeId;for(const f of a){const m=f.forward?f.portal.pointA:f.portal.pointB,g=f.forward?f.portal.pointB:f.portal.pointA;u==="yard"?c.push(...Pl(d,m)):c.push(m),c.push(f.portal.mid),c.push(g),d=g,u=f.forward?f.portal.roomB:f.portal.roomA}s.nodeId==="yard"?c.push(...Pl(d,s.point)):c.push(s.point);const h=[];for(const f of c){const m=h[h.length-1];(!m||Jf(m,f)>.08)&&h.push(f)}return h.length>0?h:[s.point]}const qi=q_,Ur=new F;function Hn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ur.copy(t),Ur[n]=0,Ur.normalize();const d=.5*o/(o+a),u=1-Ur.angleTo(i)/c;return Math.sign(Ur[e])===1?u*d:a/(o+a)+d+d*(1-u)}class $_ extends _i{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new F,c=new F,d=new F(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,g=new F,_=.5/s;for(let x=0,p=0;x<u.length;x+=3,p+=2)switch(a.fromArray(u,x),c.copy(a),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),u[x+0]=d.x*Math.sign(a.x)+c.x*r,u[x+1]=d.y*Math.sign(a.y)+c.y*r,u[x+2]=d.z*Math.sign(a.z)+c.z*r,h[x+0]=c.x,h[x+1]=c.y,h[x+2]=c.z,Math.floor(x/m)){case 0:g.set(1,0,0),f[p+0]=Hn(g,c,"z","y",r,n),f[p+1]=1-Hn(g,c,"y","z",r,e);break;case 1:g.set(-1,0,0),f[p+0]=1-Hn(g,c,"z","y",r,n),f[p+1]=1-Hn(g,c,"y","z",r,e);break;case 2:g.set(0,1,0),f[p+0]=1-Hn(g,c,"x","z",r,t),f[p+1]=Hn(g,c,"z","x",r,n);break;case 3:g.set(0,-1,0),f[p+0]=1-Hn(g,c,"x","z",r,t),f[p+1]=1-Hn(g,c,"z","x",r,n);break;case 4:g.set(0,0,1),f[p+0]=1-Hn(g,c,"x","y",r,t),f[p+1]=1-Hn(g,c,"y","x",r,e);break;case 5:g.set(0,0,-1),f[p+0]=Hn(g,c,"x","y",r,t),f[p+1]=1-Hn(g,c,"y","x",r,e);break}}}new _d({color:3876632,transparent:!0,opacity:.22});function Mt(i,t=16777215,e=.88,n=.04){return new hi({map:i??void 0,color:t,roughness:e,metalness:n})}function X(i,t,e,n,s=0,r=0,o=0,a,c=!0,d=!0){const u=Math.min(i,t,e),h=Math.min(a??u*.14,u*.35),f=h>.008?new $_(i,t,e,2,h):new _i(i,t,e),m=new _e(f,n);return m.position.set(s,r,o),m.castShadow=c,m.receiveShadow=d,m}function re(i,t,e,n,s,r=0,o=0,a=0,c=!0){const d=new _e(new is(i,t,e,n),s);return d.position.set(r,o,a),d.castShadow=c,d.receiveShadow=!0,d}function Je(i,t,e=0,n=0,s=0,r=1,o=1,a=1,c=!0){const d=new _e(new _o(i,12,10),t);return d.position.set(e,n,s),d.scale.set(r,o,a),d.castShadow=c,d.receiveShadow=!0,d}function K_(i,t=1.25,e=1.05,n=!0){const s=new oe,r=Mt(i.cleanPlaster,16249574,.82),o=new hi({color:14676216,emissive:16770216,emissiveIntensity:.35,roughness:.2,metalness:.08}),a=Mt(i.curtainCheck,16777215,.92),c=Mt(i.woodFurniture,13082220,.85);s.add(X(t-.12,e-.12,.04,o,0,0,0,.01,!1,!1));const d=.08;if(s.add(X(t,d,.12,r,0,e*.5,.02,.015,!1)),s.add(X(t+.08,d*1.15,.18,c,0,-e*.5,.04,.015,!1)),s.add(X(d,e,.12,r,-t*.5,0,.02,.015,!1)),s.add(X(d,e,.12,r,t*.5,0,.02,.015,!1)),s.add(X(.04,e-.08,.07,r,0,0,.025,.008,!1)),s.add(X(t-.08,.04,.07,r,0,.05,.025,.008,!1)),n){const u=Mt(i.darkWood,6044708,.85);s.add(re(.022,.022,t+.32,8,u,0,e*.5+.08,.09,!1).rotateZ(Math.PI/2));for(const g of[-1,1]){const _=X(t*.24,e*.92,.05,a,g*(t*.41),-.02,.09,.02,!1);s.add(_)}const h=Mt(null,12081722,.86),f=Mt(null,4749884,.9),m=Mt(null,14170930,.82);s.add(re(.07,.055,.1,8,h,0,-e*.5+.08,.11,!1)),s.add(Je(.085,f,0,-e*.5+.16,.11,1.3,.8,1,!1)),s.add(Je(.042,m,-.04,-e*.5+.22,.12,1,1,1,!1)),s.add(Je(.042,m,.045,-e*.5+.21,.1,1,1,1,!1))}return s}function j_(i,t,e=.72,n=.56){const s=new oe,r=Mt(i.darkWood,7030312,.82),o=Mt(t==="cottage"?i.cottageArt:i.botanicalPrint,16777215,.9);return s.add(X(e+.09,n+.09,.04,r,0,0,0,.012,!1)),s.add(X(e,n,.02,o,0,0,.022,.005,!1,!1)),s}function J_(i,t,e,n,s,r){const o=new oe;o.position.set(t,e,n);const a=Mt(i.castIronRelief,3882304,.62,.38),c=Mt(null,13935690,.35,.65),d=Mt(null,12084794,.4,.55),u=X(1.12,.88,.74,a,0,.44,0,.05);o.add(u),o.add(X(1.18,.07,.78,a,0,.89,0,.025));const h=re(.018,.018,1.06,8,c,0,.82,.42,!1);h.rotation.z=Math.PI/2,o.add(h),o.add(X(.42,.36,.05,a,.22,.46,.37,.02,!1)),o.add(X(.32,.22,.05,a,-.26,.54,.37,.015,!1)),o.add(re(.095,.11,2.05,10,a,-.28,1.92,-.2));for(const[f,m,g]of[[-.24,.02,.17],[.24,-.04,.15]])o.add(re(g,g,.025,12,Mt(null,s?r?16750648:15229984:2500651,.5),f,.935,m,!1));return s&&(o.add(X(.24,.1,.04,new qe({color:r?16754754:16739876}),-.26,.54,.39,.01,!1,!1)),o.add(Je(.14,d,.24,1.04,-.04,1,.82,1)),o.add(re(.17,.15,.2,12,Mt(i.castIron,3487804,.55,.35),-.24,1.04,.02))),{group:o,bodyMesh:u}}function Ll(i,t,e,n,s=1){const r=new oe;r.position.set(t,e,n),r.scale.setScalar(s);const o=Mt(null,10251836,.5,.35),a=new hi({color:16771256,emissive:16758872,emissiveIntensity:.75,roughness:.75});r.add(re(.055,.075,.18,10,o,0,.09,0,!1)),r.add(re(.085,.15,.18,12,a,0,.25,0,!1));const c=new _e(new xi(.65,.65),new qe({map:i.glowHalo,color:16764802,transparent:!0,opacity:.36,depthWrite:!1,blending:ic}));return c.position.set(0,.24,.04),r.add(c),r}function Q_(i,t,e){const n=new oe;n.position.set(t,.12,e);const s=Mt(i.castIron,2895668,.55,.45),r=Mt(null,12859943,.38,.22),o=Mt(i.castIron,5659746,.5,.5),a=Mt(null,13935690,.32,.68),c=Mt(null,10377784,.42,.55),d=Mt(null,1974050,.92,.05),u=.94,h=.66,f=.62;for(const[x,p]of[[-u*.5,-f*.5],[u*.5,-f*.5],[-u*.5,f*.5],[u*.5,f*.5]])n.add(re(.024,.024,h,8,s,x,h*.5+.08,p));for(const x of[.1,h+.06]){for(const p of[-f*.5,f*.5]){const w=re(.022,.022,u,8,s,0,x,p,!1);w.rotation.z=Math.PI/2,n.add(w)}for(const p of[-u*.5,u*.5]){const w=re(.022,.022,f,8,s,p,x,0,!1);w.rotation.x=Math.PI/2,n.add(w)}}n.add(X(.84,.22,.52,r,0,.58,0,.08)),n.add(re(.055,.06,.06,10,a,-.18,.72,.04,!1));const m=re(.18,.19,.42,12,o,-.14,.3,-.02);m.rotation.z=Math.PI/2,n.add(m);const g=re(.14,.14,.09,12,r,-.37,.3,.02);g.rotation.z=Math.PI/2,n.add(g),n.add(X(.04,.09,.04,d,-.43,.36,.08,.01,!1)),n.add(re(.055,.06,.24,10,c,-.26,.46,-.24)),n.add(re(.032,.036,.36,8,s,-.26,.7,-.26)),n.add(X(.32,.34,.08,s,.28,.3,.26,.02)),n.add(re(.055,.055,.025,12,Mt(null,15920088,.4),.22,.36,.31,!1).rotateX(Math.PI/2)),n.add(X(.06,.04,.03,new qe({color:5046120}),.36,.38,.31,.008,!1,!1)),n.add(re(.035,.035,.04,8,a,.32,.22,.31,!1).rotateX(Math.PI/2));for(const x of[-.33,.33]){const p=re(.14,.14,.07,14,d,.34,.14,x);p.rotation.x=Math.PI/2,n.add(p);const w=re(.055,.055,.08,10,a,.34,.14,x,!1);w.rotation.x=Math.PI/2,n.add(w)}for(const x of[-.26,.26])n.add(re(.045,.05,.09,8,d,-.38,.045,x,!1));const _=re(.02,.02,.44,8,d,-.62,.56,0,!1);return _.rotation.x=Math.PI/2,n.add(_),n}function tv(i,t,e,n=0,s=2){const r=new oe;r.position.set(t,0,e),r.rotation.y=n;const o=Mt(i.woodFurniture,13804394,.86),a=Mt(i.woodFurniture,12488022,.88),c=Mt(i.darkWood,9068088,.88),d=Mt(null,4074012,.98),u=Mt(null,5913894,.97),h=[Mt(null,7311166,.92),Mt(null,10135114,.92),Mt(null,11897404,.92)],f=Mt(null,14204010,.94),m=Mt(i.castIron,12107974,.35,.7),g=Mt(i.cardboard,12755050,.96),_=s>=2,x=_?1.9:1.05,p=1,w=.86,A=.09,b=_?[-x/2,0,x/2]:[-x/2,x/2];for(const W of b)for(const N of[-p/2,p/2])r.add(X(A,w+.1,A,c,W,(w+.1)/2,N,.02));const U=.12,D=4;for(let W=0;W<D;W++){const N=.09+W*.2,q=W%2===0?o:a;for(const Z of[-p/2-.012,p/2+.012])r.add(X(x+A,U,.045,q,0,N,Z,.018));for(const Z of[-x/2-.012,x/2+.012])r.add(X(.045,U,p+A,q,Z,N,0,.018));_&&r.add(X(.04,U,p,a,0,N,0,.014,!1))}const k=_?[-x/4,x/4]:[0],T=_?x/2:x;if(k.forEach((W,N)=>{const q=N===0?.78:.66;r.add(Je(.42,d,W,q-.08,0,T*.95/.84,.55,p*.8/.84)),r.add(Je(.2,u,W+.1,q+.08,.08,1.3,.5,1,!1));for(let Z=0;Z<7;Z++){const J=W+Math.sin(Z*2.3+N)*T*.34,it=Math.cos(Z*1.7+N*.8)*p*.28,st=X(.13,.018,.08,Z%3===0?f:h[Z%3],J,q+.12+Z%2*.02,it,.006,!1,!1);st.rotation.set(Z%3*.25,Z*.9,Z%2*.3-.15),r.add(st)}}),_){const W=new oe;W.position.set(-x/4,w+.08,-p/2-.02),W.rotation.x=-1.05;for(let N=0;N<4;N++)W.add(X(x/2-.06,.035,.22,N%2?a:o,0,.02,.14+N*.24,.012));W.add(X(.06,.04,p-.02,c,-x/4+.1,.045,p/2,.01,!1)),W.add(X(.06,.04,p-.02,c,x/4-.1,.045,p/2,.01,!1)),r.add(W);for(const N of[-x/4-.25,-x/4+.25])r.add(re(.025,.025,.1,8,Mt(null,12884552,.35,.6),N,w+.08,-p/2-.03,!1).rotateZ(Math.PI/2))}const v=new oe;v.position.set(x/2+.16,0,.22),v.rotation.z=-.26,v.rotation.x=.08,v.add(re(.02,.024,1.35,8,o,0,.72,0)),v.add(X(.16,.05,.04,m,0,.1,0,.012,!1));for(const W of[-.06,-.02,.02,.06])v.add(re(.008,.012,.26,6,m,W,.02,0,!1));v.add(X(.12,.035,.035,c,0,1.42,0,.012,!1)),r.add(v);const y=Je(.26,g,-x/2-.28,.24,p/2-.05,1,.95,.9);r.add(y),r.add(re(.07,.11,.12,8,g,-x/2-.28,.5,p/2-.05,!1));const I=re(.075,.075,.025,8,c,-x/2-.28,.47,p/2-.05,!1);return r.add(I),r.add(Je(.07,d,-x/2-.2,.03,p/2+.2,1.4,.35,1.1,!1)),r}function fh(i,t,e,n,s=0,r=2){const o=new oe;o.position.set(t,e,n),o.rotation.y=s;const a=Mt(i.storybookPine,14859654,.84),c=Mt(i.storybookPine,13146722,.86),d=Mt(i.workbenchTop,15981746,.78),u=Mt(i.woodFurniture,13212258,.86),h=Mt(i.castIron,5210022,.42,.45),f=Mt(null,14081506,.28,.8),m=Mt(i.darkWood,11038782,.8),g=Mt(null,14270602,.95),_=Mt(i.storybookPine,15255702,.84),x=1.5,p=.07;o.add(X(x+.08,.1,.05,c,0,1.78,.04,.02,!1));for(const N of[1.62,1.28]){o.add(X(x,.075,.06,a,0,N,p,.02,!1));for(const q of[-.6,-.3,0,.3,.6]){const Z=re(.014,.014,.07,6,c,q,N,p+.05,!1);Z.rotation.x=Math.PI/2,o.add(Z)}}for(const N of[-x/2,x/2])o.add(X(.06,.62,.045,c,N,1.46,.04,.015,!1));const w=new oe;w.position.set(-.46,1.6,p+.07),w.rotation.z=-.08;const A=X(.56,.13,.014,f,.06,-.2,0,.004,!1);w.add(A);for(let N=0;N<9;N++)w.add(X(.025,.025,.012,f,-.18+N*.058,-.275,0,.003,!1,!1));w.add(X(.1,.2,.035,m,-.27,-.17,.004,.02,!1)),w.add(X(.05,.08,.04,Mt(null,3811868,.8),-.27,-.17,.006,.01,!1,!1)),o.add(w);const b=new oe;b.position.set(-.02,1.6,p+.07),b.add(X(.035,.36,.03,m,0,-.2,0,.01,!1)),b.add(X(.2,.065,.06,Mt(i.castIron,6975608,.4,.6),.01,-.02,0,.015,!1)),o.add(b);const U=new oe;U.position.set(.28,1.6,p+.07),U.rotation.z=.12,U.add(X(.04,.32,.02,f,0,-.19,0,.006,!1)),U.add(X(.1,.08,.025,f,0,-.02,0,.012,!1)),U.add(X(.08,.06,.025,f,0,-.36,0,.012,!1)),o.add(U);const D=new _e(new Ms(.11,.032,8,18),g);D.position.set(.58,1.42,p+.08),D.castShadow=!0,o.add(D);const k=new _e(new Ms(.075,.026,8,16),g);k.position.set(.58,1.42,p+.1),o.add(k),o.add(re(.012,.012,.16,6,g,.6,1.2,p+.09,!1));for(const[N,q]of[[-.5,13208138],[-.36,11892284]])o.add(X(.035,.12,.03,Mt(null,q,.8),N,1.2,p+.07,.008,!1)),o.add(X(.022,.14,.012,f,N,1.07,p+.07,.004,!1));o.add(X(.24,.07,.08,c,.02,1.12,p+.08,.02,!1));const T=.84,v=X(1.62,.13,.7,d,0,T,.5,.03);v.castShadow=!1,o.add(v);for(const N of[.32,.5,.68])o.add(X(1.58,.006,.012,c,0,T+.066,N,.002,!1,!1));const y=Mt(i.darkWood,9067060,.86);for(const N of[-.62,.62]){for(const q of[.24,.76]){const Z=X(.11,T-.05,.11,y,N+(N<0?-.04:.04)*(q>.5?1:.4),(T-.05)/2,q,.025);Z.rotation.x=q>.5?-.1:.1,Z.rotation.z=N<0?.08:-.08,o.add(Z)}for(const q of[-1,1]){const Z=X(.05,.62,.045,y,N,.4,.5,.012);Z.rotation.x=q*.72,o.add(Z)}o.add(X(.12,.06,.66,y,N,.05,.5,.015))}o.add(X(1.24,.07,.08,y,0,.16,.5,.018)),o.add(X(.26,.2,.07,h,-.52,T-.1,.88,.02)),o.add(X(.26,.16,.06,h,-.52,T+0,.93,.02));const I=re(.018,.018,.2,8,f,-.52,T-.08,.98,!1);I.rotation.x=Math.PI/2,o.add(I);const W=re(.012,.012,.26,8,f,-.52,T-.08,1.07,!1);W.rotation.z=Math.PI/2,o.add(W);for(const N of[-.65,-.39])o.add(Je(.025,m,N,T-.08,1.07,1,1,1,!1));if(o.add(X(.5,.06,.16,_,.18,T+.095,.46,.012)),o.add(X(.16,.05,.07,c,.52,T+.09,.66,.015,!1)),r>=1){for(let q=0;q<3;q++){const Z=X(.16,1.25-q*.08,.035,q%2?_:a,1.02+q*.05,(1.25-q*.08)/2,.2+q*.06,.008);Z.rotation.x=-.2,Z.rotation.z=-.06,o.add(Z)}o.add(X(.42,.2,.24,c,-1.02,.1,.62,.02)),o.add(X(.44,.04,.26,a,-1.02,.22,.62,.012));const N=new _e(new Ms(.07,.012,6,12,Math.PI),u);N.position.set(-1.02,.24,.62),o.add(N);for(let q=0;q<7;q++){const Z=new _e(new Ms(.035+q%3*.012,.009,5,10,Math.PI*1.4),Mt(null,q%2?15850672:15124624,.9));Z.position.set(-.3+q*.13,.012,1+Math.sin(q*1.9)*.16),Z.rotation.set(Math.PI/2,0,q*.8),o.add(Z)}}return{group:o,bench:v}}function ev(i,t,e,n){const s=new oe,r=t.maxX-t.minX,o=t.maxZ-t.minZ,a=(t.minX+t.maxX)*.5,c=(t.minZ+t.maxZ)*.5,d=Math.max(.16,e*.85),u=r<3.4,h=Mt(i.storybookPine,14725232,.82),f=Mt(i.storybookPine,13671516,.84),m=Mt(i.storybookPine,12157516,.86),g=Mt(null,16315626,.62),_=Mt(null,7312296,.7),x=Mt(null,15853260,.72),p=Mt(null,12608826,.86),w=Mt(null,4862498,.98),A=Mt(null,5209402,.9),b=Mt(null,14168618,.78),U=Mt(null,13935690,.32,.68),D=new hi({color:16770736,emissive:16757844,emissiveIntensity:.9,roughness:.35}),k=Mt(null,13218958,.95),T=X(r,d,o,h,a,d/2,c,.03);s.add(T);const v=Math.max(3,Math.round(o/.22));for(let Pt=1;Pt<v;Pt++){const Wt=t.minZ+o*Pt/v;s.add(X(r-.06,.008,.018,f,a,d+.003,Wt,.002,!1,!1))}s.add(X(r+.04,.06,.07,m,a,d-.03,t.maxZ+.01,.015,!1));const y=u?1.25:1.9,I=3;for(let Pt=0;Pt<I;Pt++){const Wt=d*((I-Pt)/I),Ht=t.maxZ+.16+Pt*.3;s.add(X(y-Pt*0,Wt,.3,Pt%2?f:h,n,Wt/2,Ht,.025))}const W=.92,N=(Pt,Wt,Ht=!1)=>{const nt=Ht?W+.12:W;s.add(X(.11,nt,.11,g,Pt,d+nt/2,Wt,.025)),s.add(Je(.075,g,Pt,d+nt+.06,Wt)),s.add(X(.15,.04,.15,g,Pt,d+.02,Wt,.01,!1))},q=(Pt,Wt,Ht,nt)=>{const be=Math.hypot(Ht-Pt,nt-Wt);if(be<.25)return;const ge=Math.abs(Ht-Pt)>Math.abs(nt-Wt),H=(Pt+Ht)/2,Oe=(Wt+nt)/2;for(const[_t,ht]of[[W-.02,.07],[.16,.05]])s.add(ge?X(be,ht,.06,g,H,d+_t,Oe,.015,!1):X(.06,ht,be,g,H,d+_t,Oe,.015,!1));const xt=Math.max(1,Math.floor(be/.2));for(let _t=1;_t<xt;_t++){const ht=_t/xt,It=Pt+(Ht-Pt)*ht,pt=Wt+(nt-Wt)*ht;s.add(X(.045,W-.2,.045,g,It,d+.16+(W-.2)/2,pt,.012,!1)),_t%2===0&&s.add(Je(.035,g,It,d+W*.55,pt,1,1.3,1,!1))}},Z=.1,J=t.minX+Z,it=t.maxX-Z,st=t.minZ+Z,bt=t.maxZ-Z;N(J,st),N(J,bt,!0),N(it,st),N(it,bt,!0),q(J,st,J,bt),q(it,st,it,bt);const Bt=y/2+.12,yt=n-Bt,Nt=n+Bt;yt-J>.3&&(N(yt,bt,!0),q(J,bt,yt,bt)),it-Nt>.3&&(N(Nt,bt,!0),q(Nt,bt,it,bt));const he=u?a:Math.max(t.minX+.95,yt-1.05);if(!u){const Wt=t.minZ+.42;s.add(X(1.35,.08,.42,_,he,d+.42,Wt,.025));for(const nt of[-1.35/2+.08,1.35/2-.08])s.add(X(.06,.4,.38,x,he+nt,d+.2,Wt,.015));s.add(X(1.35,.07,.05,x,he,d+.86,Wt-.18,.015,!1)),s.add(X(1.35,.06,.05,_,he,d+.62,Wt-.18,.015,!1));const Ht=Math.max(3,Math.round(1.35/.16));for(let nt=0;nt<=Ht;nt++){const be=he-.675+.06+1.23*nt/Ht;s.add(re(.018,.022,.4,6,x,be,d+.64,Wt-.18,!1))}for(const nt of[-1.35/2+.04,1.35/2-.04])s.add(X(.05,.5,.05,_,he+nt,d+.66,Wt-.18,.012,!1))}if(u){const Pt=t.minX+.42,Wt=c;s.add(X(.34,.07,.78,_,Pt,d+.4,Wt,.02));for(const Ht of[-.3,.3])s.add(X(.3,.38,.05,x,Pt,d+.19,Wt+Ht,.012));s.add(X(.05,.42,.78,x,Pt-.15,d+.64,Wt,.012,!1)),s.add(X(.05,.06,.8,_,Pt-.15,d+.86,Wt,.012,!1))}const gt=(Pt,Wt)=>{s.add(re(.16,.12,.24,10,p,Pt,d+.12,Wt)),s.add(re(.175,.175,.05,10,p,Pt,d+.25,Wt,!1)),s.add(re(.14,.14,.02,10,w,Pt,d+.27,Wt,!1)),s.add(Je(.17,A,Pt,d+.36,Wt,1.1,.7,1.1));for(let Ht=0;Ht<5;Ht++){const nt=Ht*1.3;s.add(Je(.055,b,Pt+Math.cos(nt)*.11,d+.44+Ht%2*.03,Wt+Math.sin(nt)*.11,1,.8,1,!1))}};gt(yt-.28,bt-.3),gt(Nt+.28,bt-.3);const Et=u?.8:1.05;s.add(X(Et,.018,.46,k,n,d+.012,t.minZ+.42,.006,!1,!0));for(const Pt of[-.14,0,.14])s.add(X(Et-.12,.006,.05,Mt(null,Pt===0?9194042:7307148,.95),n,d+.024,t.minZ+.34+Pt,.002,!1,!1));const Ot=it-.32,Dt=bt-.22;return s.add(re(.035,.045,1.55,8,Mt(i.darkWood,4863012,.8),Ot,d+.78,Dt)),s.add(X(.2,.04,.2,U,Ot,d+1.56,Dt,.01,!1)),s.add(X(.17,.24,.17,D,Ot,d+1.7,Dt,.03,!1)),s.add(X(.22,.05,.22,U,Ot,d+1.84,Dt,.012,!1)),s.add(Je(.035,U,Ot,d+1.9,Dt,1,1,1,!1)),{group:s,deck:T}}function fi(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453;return e-Math.floor(e)}function nv(i,t,e,n){const s=new Mf;s.moveTo(-i*.5,0),s.lineTo(i*.5,0),s.lineTo(0,t),s.closePath();const r=new Md(s,{depth:e,bevelEnabled:!1});r.translate(0,0,-e*.5);const o=new _e(r,n);return o.castShadow=!0,o.receiveShadow=!0,o}function Ra(i,t,e,n,s,r,o,a,c,d,u){const h=new oe,f=t*.5,m=Math.atan2(n,f),g=Math.hypot(f+r,n*((f+r)/f)),_=i+s*2,x=.09;for(const A of[-1,1]){const b=nv(t-.04,n,.14,a);b.rotation.y=Math.PI/2,b.position.set(A*(i*.5-.07),e,0),h.add(b)}const p=(f+r)*.5,w=e+n-Math.sin(m)*(g*.5)+.05;for(const A of[-1,1]){const b=X(_,x,g,o,0,w,A*p,.015,!0,!0);b.rotation.x=A*m,h.add(b),u==null||u.push(b);for(const T of[-1,1]){const v=X(.08,.15,g+.04,c,T*(_*.5-.01),w-.02,A*p,.01,!0,!1);v.rotation.x=A*m,h.add(v)}const U=A*(f+r-.03),D=e+n-Math.tan(m)*(f+r);h.add(X(_+.04,.11,.05,c,0,D+.01,U,.008,!1,!1));const k=Math.max(3,Math.round(i/.85));for(let T=0;T<=k;T++){const v=-i*.46+i*.92*T/k,y=X(.07,.09,r+.25,d,v,e-.05,A*(f+r*.35),.008,!1,!1);y.rotation.x=A*m,h.add(y)}}return h.add(X(_+.12,.12,.14,d,0,e+n+.07,0,.02,!0,!1)),h}function td(i,t,e,n,s=0,r=!1){const o=new oe;o.position.set(t,e,n),o.rotation.y=s;const a=Mt(i.hayBaleTex,16180920,.94),c=Mt(null,7030564,.92);if(r){const d=re(.46,.46,.96,16,a,0,.46,0);d.rotation.z=Math.PI/2,o.add(d);for(const u of[-.26,.26]){const h=re(.472,.472,.035,16,c,u,.46,0,!1);h.rotation.z=Math.PI/2,o.add(h)}}else{o.add(X(.92,.44,.54,a,0,.22,0,.04));for(const d of[-.26,.26])o.add(X(.03,.46,.56,c,d,.22,0,.005,!1,!1))}return o}function sa(i,t,e){const n=new oe;n.position.set(i,0,t);const s=Mt(null,6063160,.9),r=Mt(null,7773766,.9);for(let u=0;u<4;u++){const h=u/4*Math.PI*2+e*1.7,f=.16+fi(e,u)*.1,m=new _e(new _i(.035,f,.015),u%2===0?s:r);m.position.set(Math.cos(h)*.06,f*.45,Math.sin(h)*.06),m.rotation.y=h,m.rotation.z=.22,n.add(m)}const o=[16776176,16174918,15243952],a=o[Math.floor(fi(e,9)*o.length)],c=Mt(null,a,.78),d=Mt(null,15247400,.8);for(let u=0;u<2;u++){const h=(fi(e,u+3)-.5)*.22,f=(fi(e,u+6)-.5)*.22,m=.17+fi(e,u+12)*.08,g=new _e(new is(.055,.055,.016,7),c);if(g.position.set(h,m,f),n.add(g),a===16776176){const _=new _e(new is(.022,.022,.022,6),d);_.position.set(h,m+.004,f),n.add(_)}}return n}function Ca(i,t,e){const n=new oe,s=(e==null?void 0:e.gapSide)??"S",r=(e==null?void 0:e.gapWidth)??1.85,o=(e==null?void 0:e.postHeight)??1.12,a=(e==null?void 0:e.rails)??3,c=Mt(t.darkWood,(e==null?void 0:e.woodTint)??10253388,.9),d=Mt(t.storybookPine,e!=null&&e.woodTint?e.woodTint+1052680:12095328,.88),u=Mt(t.castIron,3487804,.65,.35),h=a===3?[.28,.6,.92]:[.36,.78],f=(m,g,_,x,p)=>{const w=Math.hypot(_-m,x-g),b=Math.max(2,Math.round(w/1.65)),U=Math.atan2(x-g,_-m);for(let k=0;k<=b;k++){const T=k/b,v=m+(_-m)*T,y=g+(x-g)*T;if(p&&Math.abs(T-.5)*w<r*.5-.08)continue;const I=(fi(v,y)-.5)*.1,W=(fi(y,v)-.5)*.045,N=(fi(v+3,y+7)-.5)*.045,q=o+I,Z=X(.12,q,.12,c,v,q*.5,y,.018,!0,!0);Z.rotation.set(W,0,N),n.add(Z),n.add(X(.135,.04,.135,d,v,q+.015,y,.01,!1,!1)),k%2===0&&k>0&&k<b&&n.add(sa(v+(fi(v,k)-.5)*.3,y+(fi(y,k)-.5)*.3,v*3+y))}const D=(k,T)=>{const v=m+(_-m)*((k+T)*.5),y=g+(x-g)*((k+T)*.5),I=w*(T-k);if(!(I<.25)){for(const W of h){const N=X(I,.085,.055,d,v,W,y,.01,!1,!0);N.rotation.y=-U,n.add(N)}if(I>2.2){const W=X(.06,.95,.06,c,m+(_-m)*(k+.08),.5,g+(x-g)*(k+.08),.008,!1,!1);W.rotation.y=-U,W.rotation.z=.52,n.add(W)}}};if(p&&w>r+.5){const k=r*.5/w;D(0,.5-k),D(.5+k,1);const T=m+(_-m)*(.5-k),v=g+(x-g)*(.5-k),y=m+(_-m)*(.5+k),I=g+(x-g)*(.5+k);for(const[it,st]of[[T,v],[y,I]])n.add(X(.16,o+.22,.16,c,it,(o+.22)*.5,st,.02,!0,!0)),n.add(X(.19,.05,.19,d,it,o+.24,st,.01,!1,!1));const W=new oe;W.position.set(T,0,v),W.rotation.y=-U+.34;const N=r*.92,q=o*.84;W.add(X(.08,q,.06,d,.08,q*.5+.12,0,.01,!0,!1)),W.add(X(.08,q,.06,d,N-.06,q*.5+.12,0,.01,!0,!1));for(const it of[.24,q*.5+.12,q+.06])W.add(X(N-.04,.08,.05,d,N*.5,it,0,.01,!0,!1));const Z=Math.hypot(N-.16,q-.16),J=X(Z,.07,.045,c,N*.5,q*.5+.12,.03,.008,!1,!1);J.rotation.z=Math.atan2(q-.16,N-.16),W.add(J);for(const it of[.24,q+.06])W.add(X(.28,.04,.07,u,.16,it,0,.005,!1,!1));W.add(X(.12,.05,.08,u,N-.05,q*.5+.12,0,.005,!1,!1)),n.add(W)}else D(0,1)};return f(i.minX,i.minZ,i.maxX,i.minZ,s==="N"),f(i.minX,i.maxZ,i.maxX,i.maxZ,s==="S"),f(i.minX,i.minZ,i.minX,i.maxZ,s==="W"),f(i.maxX,i.minZ,i.maxX,i.maxZ,s==="E"),n.add(sa(i.minX+.35,i.maxZ-.35,11)),n.add(sa(i.maxX-.35,i.maxZ-.35,23)),n.add(sa(i.maxX-.35,i.minZ+.35,37)),n}function iv(i,t,e){const n=new oe,s=Mt(null,9334602,.96),r=Mt(i.faluRed,16777215,.88),o=Mt(i.cleanPlaster,16183266,.84),a=Mt(i.storybookPine,13080932,.86),c=Mt(i.darkWood,8082998,.88),d=Mt(i.pettsonShingle,16777215,.88),u=Mt(i.stoneFoundation,10262155,.94),h=Mt(i.castIron,3488062,.62,.38),f=Mt(i.hayBaleTex,15716470,.92),m=Mt(null,5676480,.25,.08);if(t===0){n.add(X(2.2,.05,1.8,s,0,.025,0,.02,!1,!0));for(const[Z,J]of[[-1,-.8],[1,-.8],[-1,.8],[1,.8]])n.add(X(.09,.58,.09,c,Z,.29,J,.01,!1,!1));return n}if(t===1){const Z=new oe;Z.position.set(-.65,0,-.55);const J=1.35,it=1.05,st=.22,bt=.85;for(const[yt,Nt]of[[-J*.44,-it*.42],[J*.44,-it*.42],[-J*.44,it*.42],[J*.44,it*.42]])Z.add(X(.1,st+.04,.1,c,yt,st*.5,Nt,.01));Z.add(X(J,bt,it,a,0,st+bt*.5,0,.02));for(const yt of[-J*.49,J*.49])for(const Nt of[-it*.49,it*.49])Z.add(X(.07,bt+.02,.07,c,yt,st+bt*.5,Nt,.01,!1));Z.add(Ra(J,it,st+bt,.48,.16,.18,d,a,o,c,e)),Z.add(X(.32,.38,.06,Mt(null,2497042,.96),0,st+.2,it*.5+.01,.02,!1));const Bt=X(.34,.04,.68,a,0,st*.52,it*.5+.32,.008,!0,!0);return Bt.rotation.x=.34,Z.add(Bt),n.add(Z),n.add(X(.68,.16,.22,a,.85,.08,-.55,.015)),n.add(X(.58,.05,.14,f,.85,.16,-.55,.01,!1)),n.add(re(.14,.16,.1,12,h,1.3,.05,-.25)),n.add(re(.11,.11,.03,12,m,1.3,.095,-.25,!1)),n.add(Ca({minX:-1.8,maxX:2,minZ:-1.5,maxZ:1.8},i,{gapSide:"S",gapWidth:1,postHeight:.9,rails:2})),n}const g=new oe;g.position.set(-.92,0,-.78);const _=1.85,x=1.45,p=.24,w=1.15;for(const[Z,J]of[[-_*.44,-x*.42],[_*.44,-x*.42],[-_*.44,x*.42],[_*.44,x*.42]])g.add(X(.24,p,.24,u,Z,p*.5,J,.03));g.add(X(_+.08,.1,x+.08,c,0,p+.03,0,.015)),g.add(X(_,w,x,r,0,p+w*.5,0,.02));for(const Z of[-_*.495,_*.495])for(const J of[-x*.495,x*.495])g.add(X(.1,w+.04,.1,o,Z,p+w*.5,J,.01,!1));g.add(X(_+.06,.07,x+.06,o,0,p+w-.03,0,.01,!1)),g.add(Ra(_,x,p+w,.68,.22,.24,d,r,o,c,e));const A=new oe;A.position.set(.45,p+w+.42,-.22),A.rotation.z=-.09,A.add(re(.065,.072,.58,10,h,0,.29,0));const b=new _e(new Ia(.14,.09,10),h);b.position.set(0,.64,0),A.add(b),g.add(A);const U=-.36,D=x*.5;g.add(X(.42,.48,.05,o,U,p+.26,D+.015,.02,!1)),g.add(X(.32,.4,.06,Mt(null,2365456,.96),U,p+.23,D+.025,.02,!1));const k=re(.16,.16,.06,12,Mt(null,2365456,.96),U,p+.42,D+.025,!1);k.rotation.x=Math.PI/2,g.add(k);const T=new oe;T.position.set(U,p+.04,D+.04),T.rotation.x=.34,T.add(X(.38,.045,.86,a,0,-.02,.42,.008,!0,!0));for(let Z=0;Z<5;Z++)T.add(X(.35,.03,.035,c,0,.015,.12+Z*.16,.005,!1,!1));g.add(T);const v=.4,y=p+.64;g.add(X(.52,.5,.06,o,v,y,D+.015,.012,!1)),g.add(X(.42,.4,.05,Mt(i.curtainCheck,16774632,.72),v,y,D+.025,.008,!1)),g.add(X(.035,.42,.06,o,v,y,D+.035,.004,!1)),g.add(X(.44,.035,.06,o,v,y,D+.035,.004,!1)),g.add(X(.54,.11,.14,a,v,y-.3,D+.08,.012,!1));for(const Z of[-.14,0,.14]){const J=new _e(new is(.048,.048,.03,7),Mt(null,14174264,.8));J.position.set(v+Z,y-.22,D+.09),g.add(J)}const I=new oe;I.position.set(_*.5+.28,p+.26,-.05),I.add(X(.54,.48,.96,r,0,0,0,.02)),I.add(X(.56,.06,1,o,0,-.22,0,.01,!1));const W=X(.66,.06,1.06,d,.02,.28,0,.012);W.rotation.z=-.24,I.add(W);for(const Z of[-.28,.28])I.add(X(.18,.025,.05,h,-.18,.35,Z,.004,!1));g.add(I),n.add(g);const N=new oe;N.position.set(1.05,0,-.95),N.add(X(.88,.18,.26,a,0,.1,0,.015)),N.add(X(.78,.06,.18,f,0,.18,0,.01,!1)),N.add(X(.06,.3,.06,c,-.4,.16,0,.008,!1)),N.add(X(.06,.3,.06,c,.4,.16,0,.008,!1)),N.add(X(.86,.04,.04,c,0,.3,0,.006,!1)),n.add(N),n.add(re(.18,.2,.1,14,h,1.62,.05,-.42)),n.add(re(.15,.15,.03,14,m,1.62,.095,-.42,!1)),n.add(re(.09,.11,.24,12,Mt(null,14209734,.55,.2),1.62,.2,-.42));const q=new oe;return q.position.set(1.48,0,.92),q.add(X(.07,.48,.07,c,-.34,.24,0,.008)),q.add(X(.07,.48,.07,c,.34,.24,0,.008)),q.add(re(.035,.035,.88,8,a,0,.44,0,!0)),q.children[2].rotation.z=Math.PI/2,n.add(q),n.add(Ca({minX:-2.2,maxX:2.3,minZ:-1.9,maxZ:2.1},i,{gapSide:"S",gapWidth:1.15,postHeight:.98,rails:2})),n}function sv(i,t,e,n){const s=new oe,r=Mt(t.darkWood,8017464,.88),o=Mt(t.storybookPine,12883294,.86),a=Mt(t.faluRed,15259848,.88),c=Mt(t.cleanPlaster,16117472,.85),d=Mt(t.pettsonShingle,16777215,.88),u=Mt(t.castIron,3488062,.65,.35),h=Mt(null,4953272,.22,.08),f=Mt(t.hayBaleTex,16180920,.94);if(e===0){for(const[w,A]of[[i.minX,i.minZ],[i.maxX,i.minZ],[i.minX,i.maxZ],[i.maxX,i.maxZ]])s.add(X(.13,.78,.13,r,w,.39,A,.015,!1));return s}s.add(Ca(i,t,{gapSide:"S",gapWidth:2.1,postHeight:1.15,rails:3,woodTint:9727560}));const m=i.maxX-1.55,g=i.minZ+1.45,_=new oe;_.position.set(m,0,g);for(const[w,A]of[[-.58,-.22],[.58,-.22],[-.58,.22],[.58,.22]])_.add(X(.09,.32,.09,r,w,.16,A,.01));_.add(X(1.42,.36,.62,r,0,.42,0,.02)),_.add(X(1.28,.07,.48,h,0,.57,0,.01,!1));for(const w of[-.66,.66])_.add(X(.04,.38,.64,u,w,.42,0,.005,!1));s.add(_);const x=i.minX+1.25,p=i.minZ+1.35;if(s.add(re(.08,.1,.92,8,r,x,.46,p)),s.add(X(.24,.22,.24,c,x,1.02,p,.02)),e>=2){const w=(i.minX+i.maxX)*.5-.55,A=i.minZ+1.45,b=4.2,U=2.25,D=1.95,k=new oe;k.position.set(w,0,A),k.add(X(b,D,.16,a,0,D*.5,-U*.5,.02)),k.add(X(.16,D,U,a,-b*.5,D*.5,0,.02)),k.add(X(.16,D,U,a,b*.5,D*.5,0,.02));for(const v of[-b*.5,b*.5])k.add(X(.1,D+.02,.1,c,v,D*.5,-U*.5,.01,!1));for(const v of[-b*.48,0,b*.48])k.add(X(.16,D,.16,r,v,D*.5,U*.48,.02));k.add(X(b+.16,.15,.16,r,0,D-.04,U*.48,.02));for(const[v,y]of[[-b*.48+.34,1],[b*.48-.34,-1]]){const I=X(.62,.1,.1,r,v,D-.34,U*.48,.012,!1);I.rotation.z=y*.75,k.add(I)}k.add(Ra(b,U,D,.88,.28,.3,d,a,c,r,n));const T=new oe;T.position.set(-.65,.88,-U*.5+.34),T.add(X(1.75,.55,.38,f,0,.04,-.05,.03)),T.add(X(1.86,.07,.07,o,0,.36,.18,.008,!1)),T.add(X(1.86,.07,.07,o,0,-.26,.02,.008,!1));for(let v=0;v<9;v++){const y=X(.045,.68,.04,o,-.8+v*.2,.05,.1,.005,!1);y.rotation.x=.26,T.add(y)}k.add(T),k.add(td(t,1.05,0,-.35,.08,!1)),k.add(td(t,1.02,.44,-.38,-.06,!1)),s.add(k)}return s}function rv(i,t,e,n){const s=new oe,r=Mt(t.darkWood,7754292,.88),o=Mt(t.storybookPine,13146724,.86),a=Mt(t.faluRed,16777215,.88),c=Mt(t.cleanPlaster,16249058,.84),d=Mt(t.pettsonShingle,16777215,.88),u=Mt(t.castIron,3422269,.62,.38),h=Mt(null,4953272,.22,.08),f=Mt(t.hayBaleTex,14204552,.92);if(e===0){for(const[J,it]of[[i.minX,i.minZ],[i.maxX,i.minZ],[i.minX,i.maxZ],[i.maxX,i.maxZ]])s.add(X(.13,.78,.13,r,J,.39,it,.015,!1));return s}s.add(Ca(i,t,{gapSide:"S",gapWidth:1.6,postHeight:1.2,rails:3,woodTint:11042386}));const m=i.minX+2.65,g=i.minZ+1.48,_=3.85,x=2.35,p=2.08,w=new oe;w.position.set(m,0,g),w.add(X(_,p,.16,a,0,p*.5,-x*.5,.02)),w.add(X(.16,p,x,a,-_*.5,p*.5,0,.02)),w.add(X(.16,p,x,a,_*.5,p*.5,0,.02));for(const J of[-_*.5,_*.5])for(const it of[-x*.5,x*.5])w.add(X(.12,p+.04,.12,c,J,p*.5,it,.012,!1));w.add(X(.16,p,.16,r,-.05,p*.5,x*.48,.02)),w.add(X(_+.14,.15,.16,r,0,p-.04,x*.48,.02));for(const[J,it]of[[-_*.5+.36,1],[_*.5-.36,-1]]){const st=X(.58,.095,.095,r,J,p-.32,x*.48,.01,!1);st.rotation.z=it*.75,w.add(st)}const A=_*.45,b=1.12,U=-_*.255,D=x*.48;w.add(X(A,b,.08,o,U,b*.5,D,.015)),w.add(X(A+.04,.09,.1,c,U,b+.02,D,.01,!1));const k=X(Math.hypot(A-.2,b-.2),.07,.05,r,U,b*.5,D+.04,.006,!1);k.rotation.z=Math.atan2(b-.2,A-.2),w.add(k);for(const J of[.28,b-.22])w.add(X(.32,.045,.06,u,U-A*.38,J,D+.03,.004,!1));w.add(X(.06,.56,.62,c,_*.5+.02,1.32,0,.012,!1)),w.add(X(.05,.44,.5,Mt(null,3886682,.35),_*.5+.03,1.32,0,.008,!1)),w.add(X(.07,.46,.04,c,_*.5+.04,1.32,0,.004,!1)),w.add(X(.07,.04,.52,c,_*.5+.04,1.32,0,.004,!1)),w.add(Ra(_,x,p,.9,.28,.32,d,a,c,r,n)),s.add(w),s.add(td(t,i.minX+5.3,0,i.minZ+.88,.22,!0));const T=i.maxX-.4,v=i.minZ+1.48,y=new oe;y.position.set(T,0,v),y.rotation.y=Math.PI/2,y.scale.set(.85,1,1),y.add(re(.075,.09,1.08,10,r,-.9,.54,0)),y.add(re(.075,.09,1.08,10,r,.9,.54,0));const I=re(.055,.055,2.08,10,o,0,.92,0);I.rotation.z=Math.PI/2,y.add(I);const W=new _e(new Ms(.11,.025,8,14),f);W.position.set(-.42,.88,.06),W.rotation.y=.2,y.add(W),s.add(y);const N=i.minX+5.48,q=i.minZ+2.18,Z=new oe;Z.position.set(N,0,q),Z.add(X(1.18,.42,.54,r,0,.26,0,.02)),Z.add(X(1.04,.07,.4,h,0,.45,0,.01,!1));for(const J of[-.55,.55])Z.add(X(.04,.44,.56,u,J,.26,0,.005,!1));return Z.add(re(.28,.25,.68,14,o,.82,.34,-.05)),Z.add(re(.29,.29,.04,14,u,.82,.18,-.05,!1)),Z.add(re(.29,.29,.04,14,u,.82,.52,-.05,!1)),Z.add(re(.23,.23,.03,14,h,.82,.67,-.05,!1)),s.add(Z),s}const ed=new _d({color:3876632,transparent:!0,opacity:.24});function kt(i,t=16777215,e=.9,n=.04){return new hi({map:i??void 0,color:t,roughness:e,metalness:n})}function Rt(i,t,e,n,s=0,r=0,o=0,a=!0,c=!0,d=!0){const u=new _i(i,t,e),h=new _e(u,n);return h.position.set(s,r,o),h.castShadow=c,h.receiveShadow=d,a&&h.add(new gf(new mm(u),ed)),h}function Ce(i,t,e,n,s,r=0,o=0,a=0,c=!0){const d=new _e(new is(i,t,e,n),s);return d.position.set(r,o,a),d.castShadow=c,d.receiveShadow=!0,d}function kl(i){const t=new Set;for(i.traverse(e=>{if(e instanceof _e||e instanceof gf){e.geometry&&e.geometry.dispose();const n=e.material;Array.isArray(n)?n.forEach(s=>{s!==ed&&t.add(s)}):n&&n!==ed&&t.add(n)}}),t.forEach(e=>e.dispose());i.children.length>0;)i.remove(i.children[0])}function ph(i,t,e){let n=[[i,t]];for(const s of e){const r=s.pos-s.width*.5,o=s.pos+s.width*.5,a=[];for(const[c,d]of n)o<=c||r>=d?a.push([c,d]):(r>c+.06&&a.push([c,r]),o<d-.06&&a.push([o,d]));n=a}return n}function ov(i,t,e,n,s=1,r){const o=new oe;if(o.position.set(t,0,e),o.scale.setScalar(s),n==="spruce"){o.add(Ce(.14,.22,1.8,7,kt(i.darkWood,6045224),0,.9,0));const a=kt(i.spruceFoliage,4943433,.94);for(let c=0;c<3;c++){const d=new _e(new Ia(1.45-c*.32,1.85-c*.2,8),a);d.position.y=1.9+c*1.1,d.castShadow=!0,d.receiveShadow=!0,o.add(d),r.push({mesh:d,kind:"spruce"})}}else{o.add(Ce(.11,.16,2.5,7,kt(i.birchBark,15920610),0,1.25,0));const a=kt(i.birchFoliage,8299094,.92);for(const[c,d,u,h]of[[0,3,0,1.25],[-.65,2.55,.35,.85],[.6,2.6,-.25,.9]]){const f=new _e(new go(h,1),a);f.position.set(c,d,u),f.castShadow=!0,f.receiveShadow=!0,o.add(f),r.push({mesh:f,kind:"birch"})}}return o}function av(i,t,e="farm_1_courtyard",n,s){const r=os(e),o=ao(e),a=new oe;a.name="BlueprintWorld_"+r.id,Z_(r);const c=[],d=[],u=[],h=new Map,f=new Map,m=new H_,g=new Map,_=new Map,x=new Map,p={},w=new Set,A=[],b=[],U=[];let D=null,k=null,T=null,v=[],y=0;const I={...Vn(2),...n??{}},W=new Map;for(const R of r.rooms)if(R.kind==="flex"){const P=s==null?void 0:s[R.id];W.set(R.id,{role:(P==null?void 0:P.role)??R.defaultRole,tier:(P==null?void 0:P.tier)??2})}const N=r.groundStyle==="urban_cobble",q=N?kt(i.stoneFoundation,10196363,.95):kt(i.summerTerrain,r.groundStyle==="suburban_lawn"?14213828:16777215,.96),Z=i.baseFacades[r.id]??i.faluRed,J=kt(Z,16777215,.88),it=kt(i.cleanPlaster,r.trimColor,.84);kt(i.kitchenWallpaper,15391942,.9);const st=r.groundStyle==="suburban_lawn"||N?13939346:13215882,bt=kt(i.roofShingle,st,.88),Bt=kt(i.stoneFoundation,11051156,.94),yt=kt(i.woodFurniture,13212776,.86),Nt=kt(i.darkWood,10121288,.88),he=kt(i.castIron,3750976,.65,.35),gt=kt(null,12098676,.96),Et=kt(null,9334602,.96),Ot=kt(null,6045222,.98),Dt=kt(null,6196282,.92),Pt=new hi({color:15755288,roughness:.55,metalness:.1,emissive:3674624,emissiveIntensity:.35}),Wt=new xi(N?78:390,N?68:340);if(!N){const R=Wt.attributes.uv;for(let P=0;P<R.count;P++)R.setXY(P,.5+(R.getX(P)-.5)*5,.5+(R.getY(P)-.5)*5);for(const P of[i.summerTerrain,i.winterTerrain])P.wrapS=Kr,P.wrapT=Kr,P.needsUpdate=!0}const Ht=new _e(Wt,q);if(Ht.rotation.x=-Math.PI/2,Ht.position.y=0,Ht.receiveShadow=!0,Ht.name="ground-plane",a.add(Ht),c.push(Ht),r.outdoor.courtyardRect){const R=r.outdoor.courtyardRect,P=R.maxX-R.minX,Y=R.maxZ-R.minZ,K=r.groundStyle==="hillside"?.14:.02,G=Rt(P,.04,Y,gt,(R.minX+R.maxX)*.5,K,(R.minZ+R.maxZ)*.5,!1,!1,!0);a.add(G),c.push(G)}if(r.outdoor.porch){const R=r.outdoor.porch,P=R.maxX-R.minX,Y=R.maxZ-R.minZ,K=(R.minX+R.maxX)*.5,G=(R.minZ+R.maxZ)*.5,vt=Rt(P,r.floorY*.85,Y,yt,K,r.floorY*.425,G,!0);a.add(vt),c.push(vt);const Ut=r.id==="house_3_veranda"?-1.4:K,Ct=ev(i,R,r.floorY,Ut);a.add(Ct.group)}if(r.groundStyle==="suburban_lawn"){const R=r.outdoor.frontFence.z+1.8;a.add(Rt(48,.03,2.6,kt(null,7105124,.94),0,.015,R,!1,!1,!0))}if(N){const R=r.outdoor.frontFence.z+2.2;a.add(Rt(52,.03,3.4,kt(null,6052696,.94),0,.015,R,!1,!1,!0)),a.add(Rt(52,.05,1.3,kt(i.stoneFoundation,12104100,.92),0,.025,r.outdoor.frontFence.z+.65,!1,!1,!0));for(const G of[-10.6,10.6])a.add(Ce(.06,.09,3.3,8,he,G,1.65,r.outdoor.frontFence.z+.75)),a.add(Je(.2,new hi({color:16771252,emissive:16758861,emissiveIntensity:.85,roughness:.4}),G,3.42,r.outdoor.frontFence.z+.75,1,1.15,1,!1));const P=kt(i.cleanPlaster,12089954,.9),Y=kt(i.cleanPlaster,13087882,.9);a.add(X(4.2,4.4,16,P,-19.2,2.2,-1.2,.06)),a.add(X(4.6,.25,16.5,bt,-19.2,4.5,-1.2,.04)),a.add(X(4.2,4.2,16,Y,19.2,2.1,-1.2,.06)),a.add(X(4.6,.25,16.5,bt,19.2,4.3,-1.2,.04));const K=Math.min(-11.4,r.yardBounds.minZ-.6);for(let G=-12;G<=12;G+=3)a.add(Je(.75,kt(null,4943426,.94),G,.55,K,1.4,.9,.85))}if(r.outdoor.urbanPatio){const R=r.outdoor.urbanPatio,P=R.maxX-R.minX,Y=R.maxZ-R.minZ,K=(R.minX+R.maxX)*.5,G=(R.minZ+R.maxZ)*.5,vt=X(P,.14,Y,kt(i.storybookPine,12754548,.88),K,.07,G,.03,!1,!0);a.add(vt),c.push(vt);const Ut=.72,Ct=(Zt,Tt,At,de)=>{const ve=Math.hypot(At-Zt,de-Tt),Xt=Math.atan2(de-Tt,At-Zt),Yt=Rt(ve,.06,.06,he,(Zt+At)*.5,Ut,(Tt+de)*.5,!1);Yt.rotation.y=-Xt,a.add(Yt);const fe=Math.max(2,Math.round(ve/1.4));for(let me=0;me<=fe;me++){const rn=me/fe;a.add(Rt(.05,Ut,.05,he,Zt+(At-Zt)*rn,Ut*.5,Tt+(de-Tt)*rn,!1))}};Ct(R.minX,R.minZ,R.maxX,R.minZ),Ct(R.maxX,R.minZ,R.maxX,R.maxZ)}for(const R of r.outdoor.dirtLanes??[]){const P=R.maxX-R.minX,Y=R.maxZ-R.minZ,K=Rt(P,.03,Y,Et,(R.minX+R.maxX)*.5,.015,(R.minZ+R.maxZ)*.5,!1,!1,!0);a.add(K),c.push(K)}if(r.groundStyle==="hillside"){const R=Rt(24,.18,15.5,kt(i.summerTerrain,14209716,.96),-.5,.09,-4,!1,!1,!0);a.add(R),c.push(R)}if(r.outdoor.stoneTerraces){const R=kt(i.mossyStone,9407101,.95);for(const P of r.outdoor.stoneTerraces){const Y=Math.hypot(P.x2-P.x1,P.z2-P.z1),K=Math.atan2(P.z2-P.z1,P.x2-P.x1),G=Rt(Y,P.height,.55,R,(P.x1+P.x2)*.5,P.height*.5,(P.z1+P.z2)*.5,!0);G.rotation.y=-K,a.add(G)}}if(r.outdoor.streamCreek){const R=r.outdoor.streamCreek,P=R.xMax-R.xMin,Y=R.zMax-R.zMin,K=(R.xMin+R.xMax)*.5,G=(R.zMin+R.zMax)*.5;a.add(Rt(P+1,.06,Y,kt(i.mossyStone,6056024,.95),K,.01,G,!1,!1,!0));const vt=new hi({color:3900584,roughness:.22,metalness:.18,emissive:1060932,emissiveIntensity:.3});D=new _e(new xi(P,Y),vt),D.rotation.x=-Math.PI/2,D.position.set(K,.06,G),a.add(D);for(let Ut=0;Ut<14;Ut++){const Ct=R.zMin+1.5+Ut*2,Zt=R.xMax-.15+(Ut%3-1)*.22,Tt=new _e(new go(.28+Ut%3*.08,0),kt(i.mossyStone,8882562));Tt.position.set(Zt,.12,Ct),Tt.scale.set(1.2,.55,1),a.add(Tt)}}for(const R of r.outdoor.trees)a.add(ov(i,R.x,R.z,R.kind,R.scale??1,A));const nt=r.floorY,be=r.wallHeight,ge=.22;for(const R of r.houseFootprints){const P=R.maxX-R.minX+.35,Y=R.maxZ-R.minZ+.35;a.add(Rt(P,nt,Y,Bt,(R.minX+R.maxX)*.5,nt*.5,(R.minZ+R.maxZ)*.5,!0))}const H=(R,P)=>{const Y=R.bounds,K=(Y.minX+Y.maxX)*.5,G=(Y.minZ+Y.maxZ)*.5,vt=P==="N"?{x:K,z:Y.minZ-.35}:P==="S"?{x:K,z:Y.maxZ+.35}:P==="W"?{x:Y.minX-.35,z:G}:{x:Y.maxX+.35,z:G};return r.rooms.some(Ut=>Ut.id!==R.id&&vt.x>=Ut.bounds.minX&&vt.x<=Ut.bounds.maxX&&vt.z>=Ut.bounds.minZ&&vt.z<=Ut.bounds.maxZ)},Oe={wood:kt(i.pineFloor,15258804,.88),checkered:kt(i.pineFloor,14206630,.85),tile:kt(i.stoneFoundation,13225928,.82),barn_plank:kt(i.dustyFloor,12097128,.94)},xt=i.baseWallpapers[r.id]??i.bedroomWallpaper,_t=R=>R.kind==="barn"||R.defaultRole==="workshop"?kt(i.workshopWall,15919318,.9):kt(xt,16777215,.88),ht=new Set;for(const R of r.rooms){const P=R.bounds,Y=P.maxX-P.minX,K=P.maxZ-P.minZ,G=(P.minX+P.maxX)*.5,vt=(P.minZ+P.maxZ)*.5,Ut=Rt(Y,.06,K,Oe[R.floorStyle],G,nt,vt,!1,!1,!0);if(Ut.name="floor-"+R.id,a.add(Ut),c.push(Ut),R.floorStyle==="checkered"){const Tt=X(Math.min(2.6,Y*.58),.016,Math.min(1.6,K*.44),kt(i.ragRug,16777215,.95),G,nt+.038,vt+.28,.008,!1,!0);a.add(Tt)}const Ct=_t(R),Zt=Tt=>{const At=H(R,Tt);if(At&&(Tt==="S"||Tt==="E"))return;const de=Tt==="N"?P.minZ:Tt==="S"?P.maxZ:Tt==="W"?P.minX:P.maxX,ve=Tt+"_"+Math.round(de*10)+"_"+R.id;if(ht.has(ve))return;ht.add(ve);const Xt=R.doorways.filter(me=>me.wall===Tt),Yt=!At&&Tt==="S",fe=Yt?.62:At?2.05:be;if(Tt==="N"||Tt==="S"){const me=Tt==="N"?P.minZ:P.maxZ,rn=ph(P.minX,P.maxX,Xt),mn=At?[it,it,it,it,Ct,Ct]:Tt==="N"?[J,J,it,J,Ct,J]:[J,J,it,J,J,Ct];for(const[Re,tn]of rn){const on=tn-Re;if(on<.08)continue;const Ue=(Re+tn)*.5;if(a.add(Rt(on,fe,ge,mn,Ue,nt+fe*.5,me,!0)),Yt)a.add(X(on,.08,ge+.06,it,Ue,nt+fe+.03,me,.02,!1));else if(!At&&Tt==="N"&&on>=2){const Ze=K_(i,Math.min(1.25,on*.44),1.02,R.kind!=="barn");Ze.position.set(Ue,nt+fe*.58,me+ge*.42),a.add(Ze)}else if(At&&Tt==="N"&&on>=1.8&&R.kind!=="barn"){const Ze=j_(i,R.defaultRole==="kitchen"?"cottage":"botanical",.68,.52);Ze.position.set(Ue,nt+1.48,me+ge*.52),a.add(Ze)}}for(const Re of Xt)Re.isExterior&&Tt==="S"&&(a.add(X(Re.width+.45,nt*.55,.55,Nt,Re.pos,nt*.28,me+.32,.03)),a.add(X(Re.width+.55,nt*.28,.38,Nt,Re.pos,nt*.14,me+.72,.025)))}else{const me=Tt==="W"?P.minX:P.maxX,rn=ph(P.minZ,P.maxZ,Xt),mn=At?[Ct,Ct,it,it,it,it]:Tt==="W"?[Ct,J,it,J,J,J]:[J,Ct,it,J,J,J];for(const[Re,tn]of rn){const on=tn-Re;on<.08||a.add(Rt(ge,fe,on,mn,me,nt+fe*.5,(Re+tn)*.5,!0))}}};Zt("N"),Zt("S"),Zt("W"),Zt("E")}for(const R of r.houseFootprints){const P=R.maxX-R.minX;for(const[K,G,vt]of[[R.minX,R.minZ,be],[R.maxX,R.minZ,be],[R.minX,R.maxZ,.75],[R.maxX,R.maxZ,.75]])a.add(Rt(.18,vt,.18,it,K,nt+vt*.5,G,!1));if(!r.houseFootprints.some(K=>K!==R&&Math.abs(K.maxZ-R.minZ)<.25&&K.maxX>R.minX+.2&&K.minX<R.maxX-.2)){const K=Rt(P+.7,.16,1.45,bt,(R.minX+R.maxX)*.5,nt+be+.32,R.minZ-.15,!0);K.rotation.x=-.35,a.add(K),b.push(K)}}const It=new Map;for(const R of Wn){const P=new oe;P.name="bldg-"+R.key,a.add(P),It.set(R.key,P)}const pt=r.rooms.find(R=>R.id==="kitchen"),L=r.rooms.find(R=>R.id==="washroom"),S=r.rooms.find(R=>R.id==="hallway"),Q=r.rooms.find(R=>R.id==="barn_wing"),dt=new Set(Cd(r).map(R=>R.key));function ct(R){const P=It.get(R);if(!P||(kl(P),!dt.has(R)))return;const Y=I[R];if(R==="kitchen"){const K=pt.bounds,G=(K.minX+K.maxX)*.5,vt=(K.minZ+K.maxZ)*.5,Ut=I.generator>=1,Ct=K.minX+1.05,Zt=K.minZ+.58,Tt=Y>=1&&(Y===1||Ut),{group:At,bodyMesh:de}=J_(i,Ct,nt,Zt,Tt,Y===2);P.add(At);const ve=K.minX+2.55,Xt=K.minZ+.55,Yt=X(1.48,.84,.68,kt(i.storybookPine,13212776,.84),ve,nt+.42,Xt,.04);P.add(Yt),P.add(X(1.54,.07,.72,kt(i.woodFurniture,14201214,.8),ve,nt+.85,Xt,.02)),Y>=1&&(P.add(X(.52,.045,.36,kt(null,14860170),ve-.18,nt+.9,Xt+.04,.015,!1)),P.add(Ce(.08,.1,.22,10,kt(null,14214378,.4),ve+.42,nt+.98,Xt-.08)),P.add(Ce(.06,.06,.14,8,kt(null,13125686,.5),ve+.22,nt+.95,Xt-.14))),Y>=2&&P.add(X(1.44,.92,.38,kt(i.allmogeCupboard,16777215,.82),ve,nt+1.92,K.minZ+.28,.04));const fe=G+.25,me=vt+.55,rn=X(1.58,.1,.94,kt(i.storybookPine,13146724,.82),fe,nt+.72,me,.03);P.add(rn),P.add(X(1.56,.018,.34,kt(i.curtainCheck,16777215,.92),fe,nt+.775,me,.008,!1));for(const[Ue,Ze]of[[-.64,-.34],[.64,-.34],[-.64,.34],[.64,.34]])P.add(Ce(.045,.038,.72,8,Nt,fe+Ue,nt+.36,me+Ze,!1));T=new oe,T.add(Ce(.22,.18,.18,12,kt(null,12081202,.65),fe,nt+.87,me)),T.add(Ce(.14,.12,.05,12,kt(null,16116952,.45),fe-.42,nt+.8,me+.1)),T.add(Ce(.14,.12,.05,12,kt(null,16116952,.45),fe+.42,nt+.8,me-.08)),T.visible=!1,P.add(T);const mn=[{id:"kitchen_chair_left",ox:-1.05,side:"L"},{id:"kitchen_chair_right",ox:1.05,side:"R"}];for(const Ue of mn){const Ze=X(.44,.07,.44,yt,fe+Ue.ox,nt+.44,me,.025),ci=fe+Ue.ox+(Ue.side==="L"?-.18:.18),C=X(.06,.14,.44,Nt,ci,nt+.9,me,.02);P.add(Ze,C);for(const tt of[-.15,-.05,.05,.15])P.add(Ce(.016,.018,.44,6,Nt,ci,nt+.66,me+tt,!1));for(const[tt,ot]of[[-.16,-.16],[.16,-.16],[-.16,.16],[.16,.16]])P.add(Ce(.024,.02,.44,6,Nt,fe+Ue.ox+tt,nt+.22,me+ot,!1));P.updateMatrixWorld(!0),g.set(Ue.id,sr({id:Ue.id,tier:Y,seatMesh:Ze,backMeshes:[C],tableTopMeshes:[rn,T],tableMesh:rn,seatFacing:"side"}))}v=[];for(let Ue=0;Ue<2;Ue++){const Ze=new oe,ci=Ue===0?-.35:.35,C=Rt(.42,.07,.42,yt,fe+ci,nt+.44,me+.72,!0),tt=Rt(.42,.5,.07,Nt,fe+ci,nt+.7,me+.9,!0);Ze.add(C,tt),Ze.visible=Ue<y,P.add(Ze),v.push(Ze)}P.updateMatrixWorld(!0),_.set("stove",ws({id:"stove",tier:Y,worktopMesh:de,standSide:"front",standClearance:.58})),_.set("counter",ws({id:"counter",tier:Y,worktopMesh:Yt,standSide:"front",standClearance:.58}));const Re=S.bounds,tn=(Re.minX+Re.maxX)*.5,on=(Re.minZ+Re.maxZ)*.5;P.add(X(1.08,.56,.54,kt(i.hallChestBlue,16777215,.84),Re.minX+.82,nt+.28,Re.minZ+.46,.04)),P.add(X(.95,.08,.24,Nt,Re.minX+.82,nt+1.68,Re.minZ+.24,.02,!1)),P.add(X(Math.min(2.1,(Re.maxX-Re.minX)*.56),.016,Math.min(1.15,(Re.maxZ-Re.minZ)*.48),kt(i.braidedRug,16777215,.95),tn,nt+.038,on,.008,!1,!0))}if(R==="wash_sauna"){const K=L.bounds,G=(K.minX+K.maxX)*.5,vt=(K.minZ+K.maxZ)*.5;if(Y===0)P.add(Ce(.22,.18,.32,10,yt,G,nt+.16,vt));else if(Y===1)P.add(Rt(.85,.52,.52,yt,G,nt+.26,K.minZ+.45,!0)),P.add(Ce(.24,.2,.18,12,kt(null,14213348),G,nt+.58,K.minZ+.45));else{const Ct=Math.min(1.48,(K.maxX-K.minX)*.72),Zt=kt(null,15920868,.38,.08),Tt=kt(null,13935690,.35,.65);P.add(X(Ct,.54,.74,Zt,G,nt+.31,K.minZ+.58,.16)),P.add(X(Ct-.18,.08,.54,kt(null,7057612,.22),G,nt+.54,K.minZ+.58,.06,!1)),P.add(Ce(.03,.035,.22,8,Tt,G-Ct*.42,nt+.66,K.minZ+.58,!1))}const Ut=r.outdoor.sauna;if(Ut){const Ct=new oe;if(Ct.position.set(Ut.x,0,Ut.z),Ct.rotation.y=Ut.rotY??0,Y===0)Ct.add(Rt(2,.06,1.8,Et,0,.03,0,!1));else if(Y===1)Ct.add(Rt(1.6,.08,1.4,yt,0,.04,0,!0)),Ct.add(Rt(1.2,.45,.42,yt,0,.26,-.25,!0)),Ct.add(Ce(.24,.2,.35,10,kt(null,4945046),-.35,.65,-.25));else{Ct.add(Rt(2.6,1.95,2.2,Nt,0,.98,0,!0));const Zt=Rt(3,.16,2.6,bt,0,2.15,0,!0);Zt.rotation.x=.18,Ct.add(Zt),b.push(Zt),Ct.add(Rt(.68,1.35,.08,yt,0,.68,1.12,!0)),Ct.add(Rt(.45,1.2,.45,Bt,.78,2.45,-.45,!0)),Ct.add(Rt(.48,.42,.06,new qe({color:16761963}),-.78,1.15,1.12,!1))}P.add(Ct)}else if(Y===2&&!N){const Ct=kt(null,13076812,.85);P.add(Rt(Math.min(1.4,(K.maxX-K.minX)*.55),.42,.48,Ct,G,nt+.21,K.maxZ-.45,!0)),P.add(Ce(.24,.26,.58,10,Bt,K.minX+.42,nt+.29,K.maxZ-.45)),P.add(Ce(.18,.18,.08,10,new qe({color:16747576}),K.minX+.42,nt+.6,K.maxZ-.45))}}if(R==="barn_workshop"&&Q){const K=Q.bounds,G=(K.minX+K.maxX)*.5,vt=(K.minZ+K.maxZ)*.5,Ut=kt(null,14201430,.95);if(P.add(Rt(.95,.55,.62,Ut,K.maxX-.72,nt+.28,K.minZ+.65,!0)),Y>=1){const Ct=fh(i,K.maxX-.1,nt,vt+.2,-Math.PI/2,Y);P.add(Ct.group);const Zt=Ct.bench;P.updateMatrixWorld(!0),_.set("workbench",ws({id:"workbench",tier:Y,worktopMesh:Zt,standSide:"left",standClearance:.62}))}if(Y>=2){P.add(Rt(.55,.52,.42,he,G-.55,nt+.26,K.minZ+.72,!0));const Ct=K.minX+.72,Zt=K.maxZ-.85;P.add(Rt(1.18,.82,.72,kt(null,15659765,.35),Ct,nt+.41,Zt,!0));const Tt=I.generator>=1?3729663:5592405;P.add(Rt(.12,.06,.04,new qe({color:Tt}),Ct+.35,nt+.72,Zt+.38,!1))}}if(R==="crop_field"&&r.outdoor.cropField){const K=r.outdoor.cropField,G=K.bounds,vt=G.maxX-G.minX,Ut=G.maxZ-G.minZ,Ct=(G.minX+G.maxX)*.5,Zt=(G.minZ+G.maxZ)*.5;for(const[Tt,At]of[[G.minX,G.minZ],[G.maxX,G.minZ],[G.minX,G.maxZ],[G.maxX,G.maxZ]])P.add(Rt(.1,.65,.1,Nt,Tt,.32,At,!1));if(Y>=1){const Tt=Y===1?.55:1;P.add(Rt(vt*Tt,.06,Ut*Tt,Ot,Ct,.03,Zt,!1,!1,!0));const At=Y===1?Math.max(3,Math.floor(K.rows*.5)):K.rows,de=K.rowAxis==="x";for(let ve=0;ve<At;ve++){const Xt=(ve+.5)/At-.5;if(de){const Yt=Zt+Xt*Ut*Tt*.88;P.add(Rt(vt*Tt*.9,.14,.36,Ot,Ct,.09,Yt,!1)),P.add(Rt(vt*Tt*.86,Y===2?.24:.12,.22,Dt,Ct,.2,Yt,!1))}else{const Yt=Ct+Xt*vt*Tt*.88;P.add(Rt(.36,.14,Ut*Tt*.9,Ot,Yt,.09,Zt,!1)),P.add(Rt(.22,Y===2?.24:.12,Ut*Tt*.86,Dt,Yt,.2,Zt,!1))}}if(Y===2&&K.irrigated){const ve=kt(null,3900584,.3);P.add(Rt(.24,.05,Ut*.95,ve,G.minX+.15,.04,Zt,!1)),P.add(Rt(vt*.92,.05,.22,ve,Ct,.04,Zt,!1))}}}if(R==="cow_pasture"&&r.outdoor.cowPasture&&P.add(sv(r.outdoor.cowPasture.bounds,i,Y,b)),R==="horse_paddock"&&r.outdoor.horsePaddock&&P.add(rv(r.outdoor.horsePaddock.bounds,i,Y,b)),R==="garden_greenhouse"&&r.outdoor.gardenGreenhouse){const G=r.outdoor.gardenGreenhouse.bounds,vt=G.maxX-G.minX,Ut=G.maxZ-G.minZ,Ct=(G.minX+G.maxX)*.5,Zt=(G.minZ+G.maxZ)*.5;if(Y===0){P.add(Rt(vt*.92,.05,Ut*.9,Ot,Ct,.025,Zt,!1));for(const[Tt,At]of[[G.minX+.1,G.minZ+.1],[G.maxX-.1,G.minZ+.1],[G.minX+.1,G.maxZ-.1],[G.maxX-.1,G.maxZ-.1]])P.add(Rt(.09,.55,.09,yt,Tt,.28,At,!1))}else if(Y===1){const Tt=vt>=4.2?3:2,At=(vt-.5)/Tt-.28;for(let de=0;de<Tt;de++){const ve=G.minX+.35+At*.5+de*(At+.28);P.add(Rt(At,.34,Ut*.82,yt,ve,.17,Zt,!0)),P.add(Rt(At-.14,.08,Ut*.72,Ot,ve,.33,Zt,!1)),P.add(Rt(At-.24,.2,Ut*.62,Dt,ve,.44,Zt,!1))}}else if(N){const Tt=vt>=3.2?2:1,At=(vt-.3)/Tt-.22,de=new hi({color:13954792,roughness:.2,transparent:!0,opacity:.48});for(let ve=0;ve<Tt;ve++){const Xt=G.minX+.25+At*.5+ve*(At+.22);P.add(X(At,.42,Ut*.86,yt,Xt,.21,Zt,.03)),P.add(X(At-.14,.1,Ut*.72,Ot,Xt,.4,Zt,.02,!1)),P.add(X(At-.22,.26,Ut*.62,Dt,Xt,.54,Zt,.05,!1));const Yt=X(At-.06,.05,Ut*.8,de,Xt,.72,Zt,.015,!1);Yt.rotation.x=.18,P.add(Yt)}}else{const Tt=Math.min(vt*.94,5.4),At=Math.min(Ut*.92,2.5),de=new hi({color:13363426,roughness:.18,metalness:.1,transparent:!0,opacity:.52});P.add(Rt(Tt,.32,At,Nt,Ct,.16,Zt,!0)),P.add(Rt(Tt*.84,.22,At*.32,Ot,Ct,.28,Zt-At*.22,!1)),P.add(Rt(Tt*.8,.26,At*.26,Dt,Ct,.46,Zt-At*.22,!1)),P.add(Rt(Tt*.84,.22,At*.32,Ot,Ct,.28,Zt+At*.22,!1)),P.add(Rt(Tt*.8,.26,At*.26,Dt,Ct,.46,Zt+At*.22,!1)),P.add(Rt(Tt-.12,1.35,At-.12,de,Ct,.98,Zt,!1));const ve=Rt(Tt+.14,.08,At*.58,de,Ct,1.88,Zt-At*.24,!1);ve.rotation.x=-.34;const Xt=Rt(Tt+.14,.08,At*.58,de,Ct,1.88,Zt+At*.24,!1);Xt.rotation.x=.34,P.add(ve,Xt);for(const Yt of[Ct-Tt*.48,Ct,Ct+Tt*.48])for(const fe of[Zt-At*.48,Zt+At*.48])P.add(Rt(.09,1.65,.09,it,Yt,.85,fe,!1));P.add(Rt(Tt+.1,.09,.09,it,Ct,2.08,Zt,!1))}}if(R==="chicken_coop"&&r.outdoor.chickenCoop){const K=r.outdoor.chickenCoop,G=iv(i,Y,b);G.position.set(K.x,0,K.z),G.rotation.y=K.rotY??0,P.add(G)}if(R==="well_water"){const K=r.outdoor.well;if(Y===0)P.add(Ce(.22,.18,.35,10,yt,K.x,.18,K.z));else if(Y===1){const G=kt(null,3040394,.65);P.add(Ce(.38,.36,.88,12,G,K.x-.42,.44,K.z)),P.add(Ce(.38,.36,.88,12,G,K.x+.42,.44,K.z))}else P.add(Ce(.82,.88,.72,14,kt(i.mossyStone,9604741),K.x,.36,K.z)),P.add(Ce(.62,.62,.08,14,kt(null,3040384,.25),K.x,.68,K.z)),P.add(Ce(.1,.13,.95,8,he,K.x+.18,1.12,K.z)),P.add(Rt(.55,.08,.08,he,K.x+.42,1.38,K.z,!1)),P.add(Ce(.2,.16,.32,10,yt,K.x-.55,.16,K.z+.65));if(r.outdoor.streamCreek){const G=r.outdoor.streamCreek.deckPos,vt=Y>=2?2.6:1.8,Ut=Y>=2?2.2:1.6;P.add(Rt(vt,.14,Ut,yt,G.x-.8,.24,G.z,!0));for(const[Ct,Zt]of[[-1.9,-.9],[-1.9,.9],[.2,-.9],[.2,.9]])P.add(Ce(.08,.09,.6,6,Nt,G.x+Ct,.15,G.z+Zt));Y>=2&&(P.add(Rt(.14,1.65,.14,Nt,G.x-1.5,1.05,G.z-.75,!1)),P.add(Rt(.14,1.65,.14,Nt,G.x-1.5,1.05,G.z+.75,!1)),P.add(Rt(.16,.16,1.75,Nt,G.x-1.5,1.82,G.z,!1)),P.add(Ce(.22,.18,.34,10,yt,G.x-1.4,.48,G.z)))}}if(R==="root_cellar"&&r.outdoor.rootCellar){const K=r.outdoor.rootCellar,G=new oe;if(G.position.set(K.x,0,K.z),G.rotation.y=K.rotY??0,Y===0)G.add(Rt(1.6,.05,1.4,Et,0,.025,0,!1));else if(Y===1){G.add(Rt(.12,1.4,.12,yt,-.8,.7,0,!1)),G.add(Rt(.12,1.4,.12,yt,.8,.7,0,!1)),G.add(Rt(1.8,.1,.1,yt,0,1.32,0,!1));for(const vt of[-.45,0,.45])G.add(Rt(.18,.36,.1,kt(null,9190440),vt,1.05,0,!1))}else{const vt=new _e(new _o(1.55,12,8,0,Math.PI*2,0,Math.PI*.5),kt(i.summerTerrain,7308360,.96));vt.scale.set(1.25,.82,1.05),vt.castShadow=!0,vt.receiveShadow=!0,G.add(vt),G.add(Rt(1.15,1.15,.32,Nt,0,.58,1.25,!0)),G.add(Rt(.82,.95,.12,yt,0,.5,1.4,!0))}P.add(G)}if(R==="latrine"&&r.outdoor.latrine){const K=r.outdoor.latrine;if(Y===0){const G=new oe;G.position.set(K.x,0,K.z),G.rotation.y=K.rotY??0,G.add(Je(.42,Et,0,.08,0,1.3,.35,1,!1)),G.add(Je(.16,kt(null,7311166,.92),.12,.2,.05,1.2,.4,1,!1)),P.add(G)}else P.add(tv(i,K.x,K.z,K.rotY??0,Y))}if(R==="generator"){const K=r.outdoor.generator;if(k=null,P.add(Rt(1.45,.12,1.15,Bt,K.x,.06,K.z,!0)),Y>=1){const G=Q_(i,K.x,K.z);P.add(G),k=G}if(Y>=2)for(const G of r.outdoor.powerCables){for(let vt=0;vt<G.points.length-1;vt++){const Ut=G.points[vt],Ct=G.points[vt+1],Zt=Math.hypot(Ct.x-Ut.x,Ct.z-Ut.z);if(Zt<.05)continue;const Tt=Math.atan2(Ct.z-Ut.z,Ct.x-Ut.x),At=N?.18:r.groundStyle==="hillside"?.22:.06,de=Rt(Zt,.08,.08,Pt,(Ut.x+Ct.x)*.5,At,(Ut.z+Ct.z)*.5,!1,!1,!0);de.rotation.y=-Tt,P.add(de),vt>0&&P.add(Ce(.08,.08,.09,8,he,Ut.x,At+.005,Ut.z,!1))}G.wallPassThrough&&P.add(Ce(.11,.11,.22,8,he,G.wallPassThrough.x,.16,G.wallPassThrough.z))}}if(R==="lookout"&&r.outdoor.lookout){const K=r.outdoor.lookout,G=new oe;if(G.position.set(K.x,0,K.z),G.rotation.y=K.rotY??0,Y===0)G.add(Rt(1.3,.05,1.3,Et,0,.025,0,!1));else if(Y===1){G.add(Rt(1.45,.25,1.45,yt,0,.13,0,!0));for(const[vt,Ut]of[[-.64,-.64],[.64,-.64],[-.64,.64],[.64,.64]])G.add(Rt(.1,1.1,.1,Nt,vt,.65,Ut,!1));G.add(Rt(1.35,.08,.08,yt,0,1.05,.64,!1)),G.add(Rt(.08,.08,1.35,yt,.64,1.05,0,!1))}else{for(const[Ut,Ct]of[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]])G.add(Rt(.13,3.05,.13,Nt,Ut,1.52,Ct,!0));G.add(Rt(1.65,.16,1.65,yt,0,1.55,0,!0)),G.add(Rt(1.55,.58,.08,yt,0,1.92,.72,!0)),G.add(Rt(1.55,.58,.08,yt,0,1.92,-.72,!0)),G.add(Rt(.08,.58,1.55,yt,.72,1.92,0,!0)),G.add(Rt(.08,.58,1.55,yt,-.72,1.92,0,!0));const vt=Rt(1.95,.12,1.95,bt,0,3.12,0,!0);vt.rotation.x=.16,G.add(vt),b.push(vt),G.add(Rt(.07,1.65,.07,Nt,-.22,.82,.84,!1)),G.add(Rt(.07,1.65,.07,Nt,.22,.82,.84,!1));for(let Ut=0;Ut<5;Ut++)G.add(Rt(.46,.05,.05,yt,0,.26+Ut*.3,.84,!1))}P.add(G)}if(R==="fence_gate"){const K=r.outdoor.frontFence;if(Y>=1){const G=Y===1?yt:Nt,vt=K.gateX-K.gateWidth*.5,Ut=K.gateX+K.gateWidth*.5,Ct=(Tt,At)=>{const de=At-Tt;if(de<.4)return;const ve=Math.max(2,Math.round(de/1.8));for(let Xt=0;Xt<=ve;Xt++){const Yt=Tt+de*Xt/ve;P.add(Rt(.12,Y===2?1.15:.92,.12,G,Yt,.55,K.z,!1))}for(const Xt of[.38,.78])P.add(Rt(de,.09,.06,G,(Tt+At)*.5,Xt,K.z,!1))},Zt=(Tt,At,de)=>{const ve=Math.abs(de-At);if(ve<.4)return;const Xt=Math.min(At,de),Yt=Math.max(2,Math.round(ve/1.8));for(let fe=0;fe<=Yt;fe++){const me=Xt+ve*fe/Yt;P.add(Rt(.12,Y===2?1.15:.92,.12,G,Tt,.55,me,!1))}for(const fe of[.38,.78])P.add(Rt(.06,.09,ve,G,Tt,fe,(At+de)*.5,!1))};if(Ct(K.xMin,vt),Ct(Ut,K.xMax),K.leftReturnZ!==void 0&&Zt(K.xMin,K.leftReturnZ,K.z),K.rightReturnZ!==void 0&&Zt(K.xMax,K.rightReturnZ,K.z),K.backZ!==void 0){const Tt=K.xMax-K.xMin,At=Math.max(2,Math.round(Tt/1.8));for(let de=0;de<=At;de++){const ve=K.xMin+Tt*de/At;P.add(Rt(.12,Y===2?1.15:.92,.12,G,ve,.55,K.backZ,!1))}for(const de of[.38,.78])P.add(Rt(Tt,.09,.06,G,(K.xMin+K.xMax)*.5,de,K.backZ,!1))}if(P.add(Rt(.22,1.48,.22,Nt,vt,.74,K.z,!0)),P.add(Rt(.22,1.48,.22,Nt,Ut,.74,K.z,!0)),Y===2){const Tt=K.gateWidth*.46,At=Rt(Tt,.95,.08,yt,vt+Tt*.42,.58,K.z-.35,!0);At.rotation.y=.55;const de=Rt(Tt,.95,.08,yt,Ut-Tt*.42,.58,K.z-.35,!0);de.rotation.y=-.55,P.add(At,de)}}}}const ut=new Map;for(const R of r.rooms)if(R.kind==="flex"){const P=new oe;P.name="flex-"+R.id,a.add(P),ut.set(R.id,P)}function $t(){const R=[];for(const P of f.values())R.push(...P);Y_(R)}function zt(R){const P=r.rooms.find(Xt=>Xt.id===R),Y=ut.get(R),K=W.get(R);if(!P||!Y||!K)return;kl(Y);const G=P.bounds,vt=(G.minX+G.maxX)*.5,Ut=(G.minZ+G.maxZ)*.5,Ct=G.maxX-G.minX,Zt=G.maxZ-G.minZ,{role:Tt,tier:At}=K,de=[],ve=[];if(Tt==="empty")Y.add(X(.55,.44,.52,kt(i.cardboard,13149298),G.minX+.55,nt+.22,G.minZ+.55,.03)),Y.add(X(.42,.32,.42,kt(i.cardboard,12096096),G.minX+.58,nt+.6,G.minZ+.52,.03));else if(Tt==="quarters"){const Xt=vt+Math.min(.42,Ct*.11),Yt=G.minZ+Math.min(1.02,Zt*.36),fe=Math.min(1.58,Ct*.46),me=Math.min(1.26,Zt*.42),rn=At===2?i.quiltT2Folk:At===1?i.quiltT1Patchwork:i.quilt,mn=X(fe,At===0?.22:.4,me,kt(i.storybookPine,12158804,.84),Xt,nt+(At===0?.11:.2),Yt,.04),Re=X(fe-.1,.2,me-.1,kt(rn,16777215,.92),Xt,nt+(At===0?.25:.46),Yt,.08),tn=Je(.22,kt(i.pillowLinen,16446955,.9),Xt,nt+(At===0?.37:.58),Yt-me*.3,fe*.28/.22,.45,.72);if(Y.add(mn,Re,tn),At>=1){Y.add(X(fe+.06,.78,.09,Nt,Xt,nt+.56,Yt-me*.5,.03));for(const Ze of[Xt-fe*.5,Xt+fe*.5])Y.add(Je(.065,Nt,Ze,nt+.98,Yt-me*.5));const Ue=Math.max(G.minX+.42,Xt-fe*.5-.36);Y.add(X(.48,.54,.44,kt(i.storybookFolkDrawerT2,16777215,.85),Ue,nt+.27,Yt-.22,.03)),Y.add(Ll(i,Ue,nt+.54,Yt-.22,.95)),Y.add(X(Math.min(1.9,Ct*.56),.016,Math.min(1.25,Zt*.36),kt(i.ragRug,16777215,.95),vt,nt+.036,Ut+.36,.008,!1,!0))}At>=2&&Y.add(X(.92,1.48,.36,kt(i.bookshelfTex,16777215,.86),G.minX+.62,nt+.74,G.minZ+.3,.03)),Y.updateMatrixWorld(!0);const on=Kc({id:"bed",tier:At,mattressMesh:Re,backMeshes:[mn],frontMeshes:[tn],headSide:"left"});x.set("bed",on),de.push({id:"bed",baseId:r.id,buildingId:R,zone:"bedroom",minTier:0,verb:"rest",icon:"rest",label:"Säng ("+P.label+")",actionLabel:()=>"Vila i sängen",activeToast:()=>"Vilar ut i "+P.label+"...",coldMessage:"Sängen är redo",standPos:{x:Xt,z:Math.min(G.maxZ-.45,Yt+me*.5+.45)},faceTarget:{x:Xt,z:Yt},iconPos:{x:Xt,y:nt+1.4,z:Yt},hitMeshes:[mn,Re],occupantId:null})}else if(Tt==="infirmary"){const Xt=vt-.3,Yt=G.minZ+Math.min(.96,Zt*.35),fe=X(1.38,.34,.82,yt,Xt,nt+.17,Yt,.03),me=X(1.3,.18,.74,kt(null,15922418,.88),Xt,nt+.41,Yt,.07),rn=Je(.18,kt(i.pillowLinen,16777215,.9),Xt-.42,nt+.52,Yt,.9,.45,1.35),mn=X(.28,.025,.08,new qe({color:13118246}),Xt+.12,nt+.51,Yt,.008,!1),Re=X(.08,.025,.28,new qe({color:13118246}),Xt+.12,nt+.51,Yt,.008,!1);if(Y.add(fe,me,rn,mn,Re),At>=1){const tn=G.maxX-.65;Y.add(X(.86,1.25,.34,kt(null,15265e3,.75),tn,nt+.63,G.minZ+.3,.03)),Y.add(Ce(.045,.045,.14,8,kt(null,12085284,.35),tn-.16,nt+1.32,G.minZ+.3,!1)),Y.add(Ce(.045,.045,.16,8,kt(null,3897938,.35),tn+.02,nt+1.33,G.minZ+.3,!1)),Y.add(Ll(i,tn+.22,nt+1.26,G.minZ+.3,.85)),Y.add(X(Math.min(1.6,Ct*.5),.015,Math.min(1.1,Zt*.34),kt(i.ragRugT1,16777215,.95),vt,nt+.036,Ut+.38,.008,!1,!0))}At>=2&&Y.add(X(.08,1.38,1.15,kt(i.pillowLinen,16183524,.9),Math.min(G.maxX-.35,Xt+.95),nt+.69,Yt+.15,.02)),de.push({id:"bed",baseId:r.id,buildingId:R,zone:"bedroom",minTier:0,verb:"rest",icon:"rest",label:"Sjukstuga ("+P.label+")",actionLabel:()=>"Vila & plåstra om",activeToast:()=>"Vilar & läker i sjukstugan...",coldMessage:"Sjukstugan är redo",standPos:{x:Xt,z:Math.min(G.maxZ-.45,Yt+.78)},faceTarget:{x:Xt,z:Yt},iconPos:{x:Xt,y:nt+1.4,z:Yt},hitMeshes:[me,fe],occupantId:null})}else if(Tt==="radio"){const Xt=vt,Yt=G.minZ+.56,fe=X(1.32,.08,.6,kt(i.storybookPine,12751454,.84),Xt,nt+.72,Yt,.025);for(const[Ue,Ze]of[[-.56,-.22],[.56,-.22],[-.56,.22],[.56,.22]])Y.add(Ce(.032,.026,.72,8,Nt,Xt+Ue,nt+.36,Yt+Ze,!1));const me=X(.58,.36,.3,kt(i.radioFront,16777215,.78),Xt,nt+.94,Yt-.08,.04),rn=Ce(.012,.018,.78,6,he,Xt+.23,nt+1.42,Yt-.12,!1),mn=X(.24,.075,.02,new qe({color:At>=1?16763490:6049602}),Xt,nt+.94,Yt+.065,.008,!1,!1);Y.add(X(.32,.24,.22,he,Xt-.42,nt+.12,Yt,.02)),At>=1&&(Y.add(X(.58,.36,.04,kt(null,2374492,.25,.45),Xt-.48,nt+1.38,G.minZ+.16,.01,!1)),Y.add(X(Math.min(1.85,Ct*.52),.016,Math.min(1.15,Zt*.36),kt(i.braidedRug,16777215,.95),Xt,nt+.036,Yt+.78,.008,!1,!0))),Y.add(fe,me,rn,mn);const Re=new _e(new xo(.12,.16,20),new qe({color:16767083,transparent:!0,opacity:At>=1?.52:0,side:An}));Re.position.set(Xt+.23,nt+1.8,Yt-.12),Y.add(Re),U.push(Re);const tn=X(.42,.07,.42,yt,Xt,nt+.44,Yt+.62,.025);for(const[Ue,Ze]of[[-.15,-.15],[.15,-.15],[-.15,.15],[.15,.15]])Y.add(Ce(.022,.018,.44,6,Nt,Xt+Ue,nt+.22,Yt+.62+Ze,!1));Y.add(tn);const on=[];if(At>=2){const Ue=X(.44,.14,.06,Nt,Xt,nt+.88,Yt+.8,.02);Y.add(Ue),on.push(Ue);for(const Ze of[-.14,-.05,.05,.14]){const ci=Ce(.015,.017,.42,6,Nt,Xt+Ze,nt+.66,Yt+.8,!1);Y.add(ci),on.push(ci)}}Y.updateMatrixWorld(!0),g.set("radio_seat",sr({id:"radio_seat",tier:At,seatMesh:tn,backMeshes:on,tableTopMeshes:[fe],tableMesh:fe,seatFacing:"north"})),de.push({id:"radio",baseId:r.id,buildingId:R,zone:"bedroom",minTier:0,verb:"radio",icon:"radio",label:"Radio ("+P.label+")",actionLabel:()=>"Lyssna på radion",activeToast:()=>"Skruvar in kortvågsradion...",coldMessage:"Radion är redo",standPos:{x:Xt,z:Math.min(G.maxZ-.42,Yt+.88)},faceTarget:{x:Xt,z:Yt},iconPos:{x:Xt,y:nt+1.6,z:Yt},hitMeshes:[fe,me],occupantId:null})}else if(Tt==="storage_freezer"){const Xt=X(1.32,1.56,.44,kt(i.bookshelfTex,16777215,.86),G.minX+.86,nt+.78,G.minZ+.4,.03),Yt=X(1.18,.82,.68,kt(null,15922936,.32,.12),G.maxX-.84,nt+.41,G.minZ+.56,.06),fe=X(.36,.04,.06,kt(null,12107972,.3,.7),G.maxX-.84,nt+.78,G.minZ+.91,.01,!1),me=X(.12,.05,.03,new qe({color:I.generator>=1?3729663:5592405}),G.maxX-.48,nt+.72,G.minZ+.91,.008,!1);Y.add(Xt,Yt,fe,me),At>=1&&(Y.add(Je(.28,kt(null,13215861,.94),vt-.25,nt+.26,Ut+.38,1,1.15,.9)),Y.add(Ce(.26,.22,.34,12,kt(i.woodFurniture,11830354,.9),vt+.32,nt+.17,Ut+.42)))}else if(Tt==="workshop"){const Xt=fh(i,vt-.1,nt,G.minZ+.1,0,At);Y.add(Xt.group);const Yt=Xt.bench;Y.add(Ll(i,Math.min(G.maxX-.3,vt+.72),nt+.9,G.minZ+.5,.9)),At>=1&&(Y.add(X(Math.min(1.65,Ct*.52),.015,Math.min(1,Zt*.32),kt(i.workshopMatT1,16777215,.95),vt,nt+.036,G.minZ+1.25,.008,!1,!0)),Y.add(Ce(.28,.26,.62,12,kt(i.woodFurniture,9396794,.88),G.minX+.48,nt+.31,G.minZ+.62))),de.push({id:"workbench",baseId:r.id,buildingId:R,zone:"workshop",minTier:0,verb:"tinker",icon:"tools",label:"Arbetsbänk ("+P.label+")",actionLabel:()=>"Snickra",activeToast:()=>"Snickrar i "+P.label+"...",coldMessage:"Arbetsbänken är redo",standPos:{x:vt,z:Math.min(G.maxZ-.42,G.minZ+1.25)},faceTarget:{x:vt,z:G.minZ+.52},iconPos:{x:vt,y:nt+1.5,z:G.minZ+.52},hitMeshes:[Yt],occupantId:null})}h.set(R,de),f.set(R,ve),$t()}for(const R of Wn)ct(R.key);for(const R of ut.keys())zt(R);const O=pt.bounds;if(u.push({id:"stove",baseId:r.id,buildingId:"kitchen",zone:"kitchen",minTier:0,verb:"cook",icon:"pot",label:"Köksspis",actionLabel:()=>"Laga mat",activeToast:()=>"Lagar varm mat vid köksspisen...",coldMessage:"Spisen behöver ved eller elverk",standPos:{x:O.minX+1.05,z:O.minZ+1.35},faceTarget:{x:O.minX+1.05,z:O.minZ+.55},iconPos:{x:O.minX+1.05,y:nt+1.6,z:O.minZ+.55},hitMeshes:[It.get("kitchen")],occupantId:null}),u.push({id:"counter",baseId:r.id,buildingId:"kitchen",zone:"kitchen",minTier:0,verb:"chop",icon:"chop",label:"Köksbänk",actionLabel:()=>"Hacka råvaror",activeToast:()=>"Hackar grönsaker vid köksbänken...",coldMessage:"Köksbänken är redo",standPos:{x:O.minX+2.55,z:O.minZ+1.35},faceTarget:{x:O.minX+2.55,z:O.minZ+.55},iconPos:{x:O.minX+2.55,y:nt+1.6,z:O.minZ+.55},hitMeshes:[It.get("kitchen")],occupantId:null}),u.push({id:"table_seat_left",baseId:r.id,buildingId:"kitchen",zone:"kitchen",minTier:0,verb:"eat",icon:"meal",label:"Köksbord",actionLabel:()=>"Ät måltid",activeToast:()=>"Sätter sig vid köksbordet...",coldMessage:"Laga mat först",standPos:{x:(O.minX+O.maxX)*.5-.8,z:(O.minZ+O.maxZ)*.5+.55},faceTarget:{x:(O.minX+O.maxX)*.5+.25,z:(O.minZ+O.maxZ)*.5+.55},iconPos:{x:(O.minX+O.maxX)*.5+.25,y:nt+1.5,z:(O.minZ+O.maxZ)*.5+.55},hitMeshes:[It.get("kitchen")],occupantId:null}),Q){const R=Q.bounds;u.push({id:"workbench",baseId:r.id,buildingId:"barn_wing",zone:"workshop",minTier:0,verb:"tinker",icon:"tools",label:"Verkstad i Ladan",actionLabel:()=>"Snickra",activeToast:()=>"Arbetar vid arbetsbänken i ladan...",coldMessage:"Uppgradera Verkstad i Byggnader",standPos:{x:R.maxX-1.35,z:(R.minZ+R.maxZ)*.5+.2},faceTarget:{x:R.maxX-.55,z:(R.minZ+R.maxZ)*.5+.2},iconPos:{x:R.maxX-.65,y:nt+1.6,z:(R.minZ+R.maxZ)*.5+.2},hitMeshes:[It.get("barn_workshop")],occupantId:null})}const l=r.outdoor.well;u.push({id:"well",baseId:r.id,buildingId:"yard",zone:"yard",minTier:0,verb:"warm",icon:"water",label:o.stationLabels.wellLabel,actionLabel:()=>o.stationLabels.wellAction,activeToast:()=>o.stationLabels.wellToast,coldMessage:o.stationLabels.wellCold,standPos:{x:l.x,z:l.z+1.35},faceTarget:{x:l.x,z:l.z},iconPos:{x:l.x,y:1.6,z:l.z},hitMeshes:[It.get("well_water")],occupantId:null});const M=new jo(16761976,1.9,11);M.position.set((O.minX+O.maxX)*.5,nt+2.2,(O.minZ+O.maxZ)*.5),a.add(M),d.push({light:M,baseIntensity:1.9,flicker:.1,zone:"kitchen",minTier:0});const E=new jo(16764808,1.6,12);E.position.set((S.bounds.minX+S.bounds.maxX)*.5,nt+2.2,(S.bounds.minZ+S.bounds.maxZ)*.5),a.add(E),d.push({light:E,baseIntensity:1.6,flicker:.06,zone:"kitchen",minTier:0});const B=r.rooms.find(R=>R.kind==="flex");if(B){const R=new jo(16763522,1.5,11);R.position.set((B.bounds.minX+B.bounds.maxX)*.5,nt+2.1,(B.bounds.minZ+B.bounds.maxZ)*.5),a.add(R),d.push({light:R,baseIntensity:1.5,flicker:.08,zone:"bedroom",minTier:0})}const V=new jo(16753746,1.2,10);V.position.set(l.x,1.8,l.z),a.add(V),d.push({light:V,baseIntensity:1.2,flicker:.18,zone:"yard",minTier:1});const $=new oe;$.visible=!1,a.add($);const j=new oe;$.add(j);function lt(){const R=[...u];for(const P of h.values())R.push(...P);return R}const ft=Q??r.rooms.find(R=>R.defaultRole==="workshop")??S,z=r.rooms.find(R=>R.defaultRole==="quarters")??S,St=ft.bounds,rt=z.bounds,mt={kitchen:new F((O.minX+O.maxX)*.5,nt+.5,(O.minZ+O.maxZ)*.5),workshop:new F((St.minX+St.maxX)*.5,nt+.5,(St.minZ+St.maxZ)*.5),bedroom:new F((rt.minX+rt.maxX)*.5,nt+.5,(rt.minZ+rt.maxZ)*.5),yard:new F(l.x,.5,l.z)};return{baseId:o.id,root:a,dispose(){kl(a)},walkableMeshes:c,get anchors(){return lt()},warmLights:d,tacticalGroup:$,sightConePivot:j,setZoneTier(R,P){for(const Y of Wn)if(Y.zone===R){const K=P>Y.maxTier?Y.maxTier:P;I[Y.key]!==K&&(I[Y.key]=K,ct(Y.key))}if(R==="bedroom")for(const[Y,K]of W.entries())K.tier!==P&&(W.set(Y,{...K,tier:P}),zt(Y))},setBuildingTier(R,P){const Y=Wn.find(vt=>vt.key===R),K=Y?Y.maxTier:2,G=Math.max(0,Math.min(K,P));if(I[R]=G,ct(R),R==="generator"){ct("kitchen"),ct("barn_workshop");for(const[vt,Ut]of W.entries())Ut.role==="storage_freezer"&&zt(vt)}},setAllBuildingTiers(R){for(const P of Wn)I[P.key]=R>P.maxTier?P.maxTier:R,ct(P.key);for(const[P,Y]of W.entries())W.set(P,{...Y,tier:R}),zt(P)},setFlexRoom(R,P,Y){W.has(R)&&(W.set(R,{role:P,tier:Y}),zt(R))},setSnow(R){q.map=N?i.stoneFoundation:R?i.winterTerrain:i.summerTerrain,q.color.setHex(N?R?14473940:10196363:r.groundStyle==="suburban_lawn"&&!R?14213828:16777215),q.needsUpdate=!0;for(const P of b){const Y=P.material;P.userData.summerMap===void 0&&(P.userData.summerMap=Y.map,P.userData.summerColor=Y.color.getHex()),Y.map=R?i.snowRoof:P.userData.summerMap,Y.color.setHex(R?15660024:P.userData.summerColor),Y.needsUpdate=!0}for(const P of A){const Y=P.mesh.material;P.kind==="spruce"?(Y.map=R?i.snowSpruce:i.spruceFoliage,Y.color.setHex(R?13293266:4943433)):(Y.map=R?i.snowFoliage:i.birchFoliage,Y.color.setHex(R?14410988:8299094)),Y.needsUpdate=!0}},setNight(R){},setActiveStations(R){w.clear();for(const P of R)w.add(P)},setMealServed(R){T&&(T.visible=R)},setCraftedChairs(R){y=Math.max(0,Math.min(2,R)),v.forEach((P,Y)=>{P.visible=Y<y})},getCraftedChairs(){return y},setCraftStored(R){},setCraftCategoryProps(R,P){},setWorkbenchCrafting(R){},setStationOccupied(R,P){p[R]=P},getStationStates(){return{...p}},setSeatedBodiesHidden(R){},getSeatedPositions(){return{}},updateStationStates(R,P,Y){},updateProps(R,P){if(D){const Y=D.material;Y.emissiveIntensity=.25+Math.sin(R*2.2)*.08}k&&(k.position.y=.12+Math.sin(R*32)*.008);for(const Y of U){Y.quaternion.copy(P.quaternion);const K=1+Math.sin(R*3.2)*.22;Y.scale.setScalar(K)}},getSeatSurface(R){return g.get(R)??null},getWorktopSurface(R){return _.get(R)??null},getBedSurface(R="bed"){return x.get(R)??null},applyBedRest(R,P,Y="bed"){const K=x.get(Y);return!K||!R.setSeatSandwichMode?!1:(G_(K,R,P),!0)},getSurfacesSummary(){return m.getDebugSummary()},zoneCenters:mt}}function Qf(i,t,e="farm_1_courtyard",n,s){return av(i,t,e,n,s)}const tp=["table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right"];function _n(i){return i==="table_seat"||i==="table_seat_left"||i==="table_seat_right"||i==="table_seat_front_left"||i==="table_seat_front_right"}const rr={wood:{id:"wood",shortLabel:"Trä",label:"Trä & Snickeri",icon:"🪚",benchPropHint:"Plankor, hammare & såg",animKey:"craft_wood",xp:24,rewardText:"Virke",startToast:"Går till hyvelbänken för att snickra...",workToast:"Hamrar & sågar vid hyvelbänken",carryToast:"Bär färdigt snickeri till hallkistan...",doneToast:"Snickeri klart & undanställt!"},electronics:{id:"electronics",shortLabel:"Elektronik",label:"Elektronik",icon:"📻",benchPropHint:"Kretskort, radiodelar & lödkolv",animKey:"craft_electronics",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att löda elektronik...",workToast:"Löder & kopplar radiodelar vid bänken",carryToast:"Bär den färdiga elektroniken till hallkistan...",doneToast:"Elektronik klar & undanställd!"},textile:{id:"textile",shortLabel:"Kläder",label:"Kläder & Textil",icon:"🧵",benchPropHint:"Vikt ylletyg & trådrulle",animKey:"craft_textile",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att sy kläder...",workToast:"Syr & lappar tyg vid bänken",carryToast:"Bär de färdiga kläderna till hallkistan...",doneToast:"Kläder klara & undanställda!"},items:{id:"items",shortLabel:"Prylar",label:"Prylar & Verktyg",icon:"🏮",benchPropHint:"Lykta, läderremmar & bryne",animKey:"craft_items",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att fixa prylar...",workToast:"Sätter ihop & slipar prylar vid bänken",carryToast:"Bär de färdiga prylarna till hallkistan...",doneToast:"Prylar klara & undanställda!"}},lv=["wood","electronics","textile","items"];function ep(i){return i==="wood"||i==="electronics"||i==="textile"||i==="items"}function ra(i,t,e){var d;const n=e==null?void 0:e.tier,s=e==null?void 0:e.anchor,r=(e==null?void 0:e.baseId)??(s==null?void 0:s.baseId)??"bondgarden",o=(e==null?void 0:e.buildingId)??(s==null?void 0:s.buildingId)??((s==null?void 0:s.zone)==="yard"?"yard":"torp");if(n!==void 0&&((d=s==null?void 0:s.animOverrides)!=null&&d[n])){const u=s.animOverrides[n];if(t.has(u))return u}if(n!==void 0){const u=`${r}_${o}_${i}_t${n}`;if(t.has(u))return u}const a=`${o}_${i}`;if(t.has(a))return a;const c=e==null?void 0:e.craftCategory;if(i==="tinker"&&c){if(n!==void 0){const f=`${r}_${o}_craft_${c}_t${n}`;if(t.has(f))return f}const u=`${o}_craft_${c}`;if(t.has(u))return u;const h=`craft_${c}`;if(t.has(h))return h}return i==="chop"&&t.has("chop")?"chop":i==="tinker"&&t.has("craft_wood")?"craft_wood":i==="cook"&&t.has("cook")?"cook":i==="tinker"&&t.has("craft")?"craft":i==="radio"&&t.has("radio")?"radio":i==="eat"&&t.has("eat")?"eat":i==="rest"&&t.has("sleep")?"sleep":"idle"}function mh(i){return i.faceTarget.x<i.standPos.x-.05}function cv(i){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,34,64,64,60);if(n.addColorStop(0,"rgba(255, 224, 158, 0.42)"),n.addColorStop(1,"rgba(255, 224, 158, 0)"),e.fillStyle=n,e.beginPath(),e.arc(64,64,60,0,Math.PI*2),e.fill(),e.fillStyle="#f6ecd6",e.strokeStyle="#4a321f",e.lineWidth=4.5,e.beginPath(),e.arc(64,58,39,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="rgba(168, 126, 76, 0.45)",e.lineWidth=2,e.beginPath(),e.arc(64,58,33,0,Math.PI*2),e.stroke(),e.lineCap="round",e.lineJoin="round",i==="chop")e.fillStyle="#c89b62",e.strokeStyle="#4a301a",e.lineWidth=3,e.beginPath(),e.roundRect(42,62,44,16,4),e.fill(),e.stroke(),e.fillStyle="#d96b27",e.beginPath(),e.arc(54,62,5,0,Math.PI*2),e.fill(),e.fillStyle="#5c8c42",e.beginPath(),e.arc(64,61,4.5,0,Math.PI*2),e.fill(),e.fillStyle="#cbd2d6",e.strokeStyle="#3b2818",e.beginPath(),e.moveTo(54,54),e.lineTo(79,40),e.lineTo(82,46),e.lineTo(58,59),e.closePath(),e.fill(),e.stroke();else if(i==="meal"){e.fillStyle="#b95c34",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.arc(64,58,20,0,Math.PI),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#e09b4a",e.beginPath(),e.ellipse(64,58,19,6,0,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=2.8;for(const r of[56,65,73])e.beginPath(),e.moveTo(r,48),e.quadraticCurveTo(r-3,41,r+2,35),e.stroke()}else if(i==="pot"||i==="warm"){e.fillStyle="#b96534",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.roundRect(44,56,40,22,7),e.fill(),e.stroke(),e.beginPath(),e.moveTo(41,56),e.lineTo(87,56),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=3;for(const r of[54,64,74])e.beginPath(),e.moveTo(r,49),e.quadraticCurveTo(r-4,42,r+2,35),e.stroke()}else if(i==="tools")e.strokeStyle="#5a3a22",e.lineWidth=5,e.beginPath(),e.moveTo(47,74),e.lineTo(75,46),e.stroke(),e.fillStyle="#6b6762",e.strokeStyle="#3b2818",e.lineWidth=3,e.save(),e.translate(73,48),e.rotate(Math.PI/4),e.beginPath(),e.roundRect(-13,-7,26,13,3),e.fill(),e.stroke(),e.restore(),e.strokeStyle="#c28d4b",e.lineWidth=3,e.beginPath(),e.arc(54,46,7,.3,Math.PI*1.6),e.stroke();else if(i==="radio"){e.fillStyle="#c97b2c",e.beginPath(),e.arc(64,66,6,0,Math.PI*2),e.fill(),e.strokeStyle="#8c521c",e.lineWidth=3.4;for(const r of[14,23,31])e.beginPath(),e.arc(64,66,r,-Math.PI*.78,-Math.PI*.22),e.stroke()}else i==="water"?(e.fillStyle="#5b96b8",e.strokeStyle="#2d4b5e",e.lineWidth=3.2,e.beginPath(),e.moveTo(64,34),e.bezierCurveTo(80,54,82,74,64,77),e.bezierCurveTo(46,74,48,54,64,34),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.65)",e.beginPath(),e.ellipse(58,58,3.5,6,-.3,0,Math.PI*2),e.fill()):i==="rest"&&(e.fillStyle="#73829e",e.strokeStyle="#364154",e.lineWidth=3,e.beginPath(),e.arc(60,58,17,.4,Math.PI*1.75),e.quadraticCurveTo(54,58,66,44),e.fill(),e.stroke(),e.fillStyle="#524030",e.font="bold 20px Georgia, serif",e.fillText("z",72,54));const s=new Qi(t);return s.colorSpace=$e,s.needsUpdate=!0,s}class dv{constructor(){Jt(this,"fxGroup",new oe);Jt(this,"anchors",new Map);Jt(this,"iconSprites",new Map);Jt(this,"iconTextures",new Map);Jt(this,"particles",[]);Jt(this,"radioRings",[]);Jt(this,"sawdustGeo",new _i(.055,.025,.035));Jt(this,"dropletGeo",new _o(.042,6,5));Jt(this,"ringGeo",new xo(.1,.145,22));Jt(this,"radioNoteTex",null);Jt(this,"radioNoteFlip",0);Jt(this,"fxTimers",{counter:0,workbench:0,radio:0,well:0});Jt(this,"craftCategory","wood")}getRadioNoteTexture(){if(this.radioNoteTex)return this.radioNoteTex;const t=document.createElement("canvas");t.width=96,t.height=96;const e=t.getContext("2d"),n=e.createRadialGradient(48,48,6,48,48,44);n.addColorStop(0,"rgba(255, 236, 170, 0.92)"),n.addColorStop(.6,"rgba(248, 206, 112, 0.35)"),n.addColorStop(1,"rgba(248, 206, 112, 0)"),e.fillStyle=n,e.beginPath(),e.arc(48,48,44,0,Math.PI*2),e.fill(),e.strokeStyle="#5c3c22",e.lineWidth=4.5,e.lineCap="round",e.fillStyle="#fff5cc";for(const r of[16,25])e.beginPath(),e.arc(54,42,r,-Math.PI*.42,Math.PI*.08),e.stroke();e.beginPath(),e.moveTo(42,62),e.lineTo(42,28),e.lineTo(58,24),e.stroke(),e.beginPath(),e.ellipse(36,63,8.5,6.2,-.35,0,Math.PI*2),e.fill(),e.stroke();const s=new Qi(t);return s.colorSpace=$e,this.radioNoteTex=s,s}setCraftCategory(t){this.craftCategory=t}clear(){for(const t of this.iconSprites.values())this.fxGroup.remove(t),t.material.dispose();this.iconSprites.clear(),this.anchors.clear();for(const t of this.particles)this.fxGroup.remove(t.mesh),t.mesh.material.dispose();this.particles.length=0;for(const t of this.radioRings)this.fxGroup.remove(t.mesh),t.mesh.material.dispose();this.radioRings.length=0}register(t){this.anchors.set(t.id,t);let e=this.iconTextures.get(t.icon);e||(e=cv(t.icon),this.iconTextures.set(t.icon,e));const n=new wa({map:e,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),s=new io(n);s.position.set(t.iconPos.x,t.iconPos.y,t.iconPos.z),s.scale.set(.68,.68,1),s.renderOrder=10,this.fxGroup.add(s),this.iconSprites.set(t.id,s)}get(t){return this.anchors.get(t)}all(){return[...this.anchors.values()]}isUnlocked(t,e){const n=this.anchors.get(t);return n?e[n.zone]>=n.minTier:!1}reserve(t,e){const n=this.anchors.get(t);return!n||n.occupantId&&n.occupantId!==e?!1:(this.releaseByOccupant(e),n.occupantId=e,!0)}releaseByOccupant(t){for(const e of this.anchors.values())e.occupantId===t&&(e.occupantId=null)}getAnchorOf(t){for(const e of this.anchors.values())if(e.occupantId===t)return e;return null}getActiveStationIds(){const t=new Set;for(const e of this.anchors.values())e.occupantId&&t.add(e.id);return t}pickNpcAnchor(t,e,n){const s=[];for(const r of n){const o=this.anchors.get(r);o&&(e[o.zone]<o.minTier||o.occupantId&&o.occupantId!==t||s.push(o))}return s.length===0?null:s[Math.floor(Math.random()*s.length)]}update(t,e,n){for(const c of this.anchors.values()){const d=this.iconSprites.get(c.id);if(!d)continue;const u=c.occupantId!==null&&n[c.zone]>=c.minTier,h=d.material,f=u?.94:0;h.opacity+=(f-h.opacity)*Math.min(1,t*7),d.visible=h.opacity>.02,d.visible&&(d.position.y=c.iconPos.y+Math.sin(e*3.1+c.iconPos.x)*.09)}const s=this.anchors.get("counter");if(s&&s.occupantId&&n[s.zone]>=s.minTier&&(this.fxTimers.counter+=t,this.fxTimers.counter>=.22)){this.fxTimers.counter=0;const c=[14709803,6066498,15913364];for(let d=0;d<2;d++){const u=new qe({color:c[Math.floor(Math.random()*c.length)],transparent:!0,opacity:.94}),h=new _e(this.sawdustGeo,u);h.position.set(s.faceTarget.x-.05+(Math.random()-.5)*.24,1.23,s.faceTarget.z+.06+(Math.random()-.5)*.16),this.fxGroup.add(h),this.particles.push({mesh:h,vel:new F((Math.random()-.5)*.9,.85+Math.random()*.55,(Math.random()-.5)*.6),age:0,maxAge:.55+Math.random()*.2,kind:"sawdust"})}}const r=this.anchors.get("workbench");if(r&&r.occupantId&&n[r.zone]>=r.minTier&&(this.fxTimers.workbench+=t,this.fxTimers.workbench>=.24)){this.fxTimers.workbench=0;for(let c=0;c<2;c++){const d=r.occupantId==="erik"?"wood":this.craftCategory,u={wood:[15056514,13211220],electronics:[16757575,16769162],textile:[14272419,11030591],items:[14212578,11569738]},h=new qe({color:u[d][c%2],transparent:!0,opacity:.92}),f=new _e(d==="electronics"?this.dropletGeo:this.sawdustGeo,h);d==="electronics"&&f.scale.setScalar(.55+Math.random()*.35),f.position.set(r.faceTarget.x+(Math.random()-.5)*.7,1.15,r.faceTarget.z+(Math.random()-.5)*.4),f.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.fxGroup.add(f),this.particles.push({mesh:f,vel:d==="electronics"?new F((Math.random()-.5)*1.4,1.3+Math.random()*.8,(Math.random()-.5)*1):new F((Math.random()-.5)*1.1,.9+Math.random()*.65,(Math.random()-.5)*.8),age:0,maxAge:d==="electronics"?.4+Math.random()*.2:.65+Math.random()*.25,kind:"sawdust"})}}const o=this.anchors.get("radio");if(o&&o.occupantId&&n[o.zone]>=o.minTier&&(this.fxTimers.radio+=t,this.fxTimers.radio>=.45)){this.fxTimers.radio=0;const c=new qe({color:16766586,transparent:!0,opacity:.88,side:An,depthWrite:!1,depthTest:!1}),d=new _e(this.ringGeo,c);if(d.position.set(o.faceTarget.x-.14,1.66,o.faceTarget.z+.08),d.rotation.x=-.35,d.renderOrder=45,this.fxGroup.add(d),this.particles.push({mesh:d,vel:new F(0,.34,.05),age:0,maxAge:1.05,kind:"ring"}),this.radioNoteFlip++,this.radioNoteFlip%2===1){const u=new wa({map:this.getRadioNoteTexture(),transparent:!0,opacity:.92,depthWrite:!1,depthTest:!1}),h=new io(u),f=(this.radioNoteFlip%4===1?1:-1)*.11;h.position.set(o.faceTarget.x-.14+f*.5,1.72,o.faceTarget.z+.1),h.scale.set(.32,.32,1),h.renderOrder=46,this.fxGroup.add(h),this.particles.push({mesh:h,vel:new F(f,.42,.04),age:0,maxAge:1.45,kind:"note"})}}const a=this.anchors.get("well");if(a&&a.occupantId&&n[a.zone]>=a.minTier&&(this.fxTimers.well+=t,this.fxTimers.well>=.28)){this.fxTimers.well=0;for(let c=0;c<2;c++){const d=new qe({color:10147051,transparent:!0,opacity:.88}),u=new _e(this.dropletGeo,d);u.position.set(a.faceTarget.x+(Math.random()-.5)*.45,1.15,a.faceTarget.z+(Math.random()-.5)*.45),this.fxGroup.add(u),this.particles.push({mesh:u,vel:new F((Math.random()-.5)*.8,1.15+Math.random()*.55,(Math.random()-.5)*.8),age:0,maxAge:.65,kind:"droplet"})}}for(let c=this.particles.length-1;c>=0;c--){const d=this.particles[c];if(d.age+=t,d.age>=d.maxAge){this.fxGroup.remove(d.mesh),d.mesh.material.dispose(),this.particles.splice(c,1);continue}const u=d.age/d.maxAge;if(d.mesh.position.addScaledVector(d.vel,t),d.kind==="sawdust"||d.kind==="droplet"||d.kind==="chop")d.vel.y-=3.6*t;else if(d.kind==="ring")d.mesh.scale.setScalar(.55+u*1.45);else if(d.kind==="note"){const h=.28+Math.sin(u*Math.PI)*.14;d.mesh.scale.set(h,h,1)}d.mesh.material.opacity=Math.max(0,(1-u)*.92)}}}const Jn=["player","erik"],np=["gear","boots","bottom","top","head"],Ps={"player-starter-jacket":{id:"player-starter-jacket",name:"Lappad olivjacka",icon:"🧥",slot:"top",warmth:2,staminaBonus:0,carryBonus:0,visual:{layer:"starter-top",z:40},characters:["player"]},"erik-starter-shirt":{id:"erik-starter-shirt",name:"Brun arbetsskjorta",icon:"👕",slot:"top",warmth:1,staminaBonus:0,carryBonus:0,visual:{layer:"starter-top",z:40},characters:["erik"]},"wool-sweater":{id:"wool-sweater",name:"Stickad ulltröja",icon:"🧶",slot:"top",warmth:3,staminaBonus:1,carryBonus:0,visual:{layer:"wool-sweater",z:40},characters:Jn},"rain-jacket":{id:"rain-jacket",name:"Gul regnjacka",icon:"🌧️",slot:"top",warmth:2,staminaBonus:0,carryBonus:0,visual:{layer:"rain-jacket",z:40},characters:Jn},"flannel-shirt":{id:"flannel-shirt",name:"Grön flanellskjorta",icon:"👔",slot:"top",warmth:2,staminaBonus:0,carryBonus:0,visual:{layer:"flannel-shirt",z:40},characters:Jn},"winter-coat":{id:"winter-coat",name:"Varm vinterrock",icon:"🧥",slot:"top",warmth:4,staminaBonus:0,carryBonus:0,visual:{layer:"winter-coat",z:40},characters:Jn},"player-starter-trousers":{id:"player-starter-trousers",name:"Lappade arbetsbyxor",icon:"👖",slot:"bottom",warmth:1,staminaBonus:0,carryBonus:0,visual:{layer:"starter-bottom",z:30},characters:["player"]},"erik-starter-overalls":{id:"erik-starter-overalls",name:"Blå hängselbyxor",icon:"👖",slot:"bottom",warmth:2,staminaBonus:0,carryBonus:1,visual:{layer:"starter-bottom",z:45,overTop:!0},characters:["erik"]},"wool-trousers":{id:"wool-trousers",name:"Vadderade yllebyxor",icon:"👖",slot:"bottom",warmth:3,staminaBonus:0,carryBonus:0,visual:{layer:"wool-trousers",z:30},characters:Jn},"work-trousers":{id:"work-trousers",name:"Grå arbetsbyxor",icon:"👖",slot:"bottom",warmth:1,staminaBonus:1,carryBonus:0,visual:{layer:"work-trousers",z:30},characters:Jn},"player-starter-boots":{id:"player-starter-boots",name:"Bruna kängor",icon:"🥾",slot:"boots",warmth:1,staminaBonus:1,carryBonus:0,visual:{layer:"starter-boots",z:20},characters:["player"]},"erik-starter-boots":{id:"erik-starter-boots",name:"Gröna gummistövlar",icon:"🥾",slot:"boots",warmth:1,staminaBonus:0,carryBonus:0,visual:{layer:"starter-boots",z:20},characters:["erik"]},"winter-boots":{id:"winter-boots",name:"Pälsfodrade vinterkängor",icon:"🥾",slot:"boots",warmth:3,staminaBonus:0,carryBonus:0,visual:{layer:"winter-boots",z:20},characters:Jn},"rubber-boots":{id:"rubber-boots",name:"Mörka gummistövlar",icon:"🥾",slot:"boots",warmth:1,staminaBonus:0,carryBonus:0,visual:{layer:"rubber-boots",z:20},characters:Jn},"knit-cap":{id:"knit-cap",name:"Stickad mössa",icon:"🧢",slot:"head",warmth:2,staminaBonus:0,carryBonus:0,visual:{layer:"knit-cap",z:70},characters:Jn},"fur-hat":{id:"fur-hat",name:"Pälsmössa",icon:"🎩",slot:"head",warmth:3,staminaBonus:0,carryBonus:0,visual:{layer:"fur-hat",z:70},characters:Jn},cap:{id:"cap",name:"Tygkeps",icon:"🧢",slot:"head",warmth:1,staminaBonus:0,carryBonus:0,visual:{layer:"cap",z:70},characters:Jn},"player-starter-pack":{id:"player-starter-pack",name:"Brun canvasryggsäck",icon:"🎒",slot:"gear",warmth:0,staminaBonus:0,carryBonus:2,visual:{layer:"starter-gear",z:-10},characters:["player"]},"hiking-pack":{id:"hiking-pack",name:"Grön vandringsryggsäck",icon:"🎒",slot:"gear",warmth:0,staminaBonus:1,carryBonus:3,visual:{layer:"hiking-pack",z:-10},characters:["player"]}};function Pa(i){return i==="erik"?{top:"erik-starter-shirt",bottom:"erik-starter-overalls",boots:"erik-starter-boots",head:null,gear:null}:{top:"player-starter-jacket",bottom:"player-starter-trousers",boots:"player-starter-boots",head:null,gear:"player-starter-pack"}}function uv(){return{top:null,bottom:null,boots:null,head:null,gear:null}}function hv(i){const t={warmth:0,staminaBonus:0,carryBonus:0};for(const e of np){const n=i[e];if(!n)continue;const s=Ps[n];s&&(t.warmth+=s.warmth,t.staminaBonus+=s.staminaBonus,t.carryBonus+=s.carryBonus)}return t}const fv=[{pose:"idle",folder:"idle",frames:6,fps:4.5,loop:!0},{pose:"walk",folder:"walk",frames:6,fps:8,loop:!0},{pose:"sit",folder:"eat",frames:4,fps:3.6,loop:!0},{pose:"eat",folder:"eat",frames:4,fps:3.6,loop:!0},{pose:"sleep",folder:"sleep",frames:4,fps:1.6,loop:!0},{pose:"carry",folder:"carry",frames:4,fps:7.5,loop:!0},{pose:"carry_slow",folder:"carry",frames:4,fps:5.4,loop:!0},{pose:"carry_box",folder:"carry_box",frames:8,fps:6.5,loop:!0},{pose:"place_box",folder:"place_box",frames:6,fps:3.6,loop:!1},{pose:"chop",folder:"chop",frames:4,fps:6.5,loop:!0},{pose:"cook",folder:"cook",frames:4,fps:4.8,loop:!0},{pose:"craft",folder:"craft",frames:4,fps:5.5,loop:!0},{pose:"craft_wood",folder:"craft_wood",frames:4,fps:6.2,loop:!0},{pose:"craft_electronics",folder:"craft_electronics",frames:4,fps:5,loop:!0},{pose:"craft_textile",folder:"craft_textile",frames:4,fps:5.2,loop:!0},{pose:"craft_items",folder:"craft_items",frames:4,fps:5.4,loop:!0},{pose:"radio",folder:"radio",frames:4,fps:4.2,loop:!0}],pv=[{pose:"idle",folder:"idle",frames:6,fps:4.5,loop:!0},{pose:"walk",folder:"walk",frames:6,fps:8,loop:!0},{pose:"sit",folder:"eat",frames:4,fps:3.8,loop:!0},{pose:"eat",folder:"eat",frames:4,fps:3.8,loop:!0},{pose:"craft",folder:"craft",frames:4,fps:5.5,loop:!0}],Id={player:fv,erik:pv};function ip(i,t){return Id[i].find(e=>e.pose===t)??null}function gh(i,t,e,n="./sprites/clothing"){const s=ip(i,t);return s?`${n}/${i}/${s.folder}/${e}.webp`:null}const xh=new Map;function nd(i){const t=xh.get(i);if(t)return t;const e=new Promise((n,s)=>{const r=new Image;r.onload=()=>n(r),r.onerror=()=>s(new Error("Kunde inte ladda "+i)),r.src=i});return xh.set(i,e),e}function mv(i){const t=[];for(const e of np){const n=i[e];if(!n)continue;const s=Ps[n];if(!s||s.slot!==e)continue;let r=s.visual.z;e==="bottom"&&s.visual.overTop&&(r=45),t.push({slot:e,id:n,z:r,layer:s.visual.layer})}return t.sort((e,n)=>e.z-n.z),t}function gv(i,t){const e=i.data,n=t.data;for(let s=0;s<n.length;s+=4)n[s+3]!==0&&(e[s]=n[s],e[s+1]=n[s+1],e[s+2]=n[s+2],e[s+3]=n[s+3])}function _h(i,t,e){const n=document.createElement("canvas");n.width=t,n.height=e;const s=n.getContext("2d",{willReadFrequently:!0});if(!s)throw new Error("Canvas saknas");return s.drawImage(i,0,0),s.getImageData(0,0,t,e)}async function xv(i){const{baseId:t,loadout:e,pose:n}=i,s=i.assetBase??"./sprites/clothing",r=ip(t,n);if(!r)throw new Error(`Posen ${n} finns inte för ${t}`);const o=gh(t,n,"base",s);if(!o)throw new Error("Saknar bas");const a=await nd(o),c=a.naturalWidth||r.frames*256,d=a.naturalHeight||256,u=[];for(const g of mv(e)){const _=gh(t,n,g.layer,s);if(_)try{const x=await nd(_);u.push({z:g.z,image:x})}catch{}}u.sort((g,_)=>g.z-_.z);const h=document.createElement("canvas");h.width=c,h.height=d;const f=h.getContext("2d",{willReadFrequently:!0});if(!f)throw new Error("Canvas saknas");const m=_h(a,c,d);for(const g of u)gv(m,_h(g.image,c,d));return f.putImageData(m,0,0),h}function _v(i){return Id[i].slice()}const vh=new Map;function vv(i){return[i.gear,i.boots,i.bottom,i.top,i.head].map(t=>t??"-").join("|")}function yv(i){const t=`${i.baseId}:${i.pose}:${vv(i.loadout)}:${i.assetBase??""}`,e=vh.get(t);if(e)return e;const n=xv(i);return vh.set(t,n),n}async function bv(i="./sprites/clothing"){const t=[];for(const e of["player","erik"]){const n=new Set(Id[e].map(r=>r.folder)),s=new Set(["base"]);for(const r of Object.values(Ps))r.characters.includes(e)&&s.add(r.visual.layer);for(const r of n)for(const o of s)t.push(nd(`${i}/${e}/${r}/${o}.webp`).catch(()=>null))}await Promise.all(t)}const Es=2,La={kitchen:{1:{virke:3,ved:2},2:{virke:6,ved:4,vatten:2}},workshop:{1:{virke:4,ved:2},2:{virke:7,ved:4}},bedroom:{1:{virke:3,ved:2},2:{virke:6,ved:3}},yard:{1:{virke:4,ved:3},2:{virke:8,ved:4,vatten:3}}},yh="solstorm_hd2d_state_v9_blueprint";function un(i){return Math.max(0,Math.min(100,Math.round(i)))}function Sv(i){return typeof i=="string"&&ts.some(t=>t.id===i)}function xa(i,t=2){const e=os(i),n={};for(const s of e.rooms)s.kind==="flex"&&(n[s.id]={role:s.defaultRole,tier:t});return n}function Dl(i,t){const e=Pa(t);if(!i||typeof i!="object")return e;const n=i,s={...e};for(const r of["top","bottom","boots","head","gear"]){if(!(r in n))continue;const o=n[r];if(o===null){s[r]=null;continue}typeof o=="string"&&Ps[o]&&Ps[o].slot===r&&Ps[o].characters.includes(t)&&(s[r]=o)}return s}function oa(){return{playerLoadout:Pa("player"),erikLoadout:Pa("erik"),currentBaseId:"farm_1_courtyard",day:1,freeUpgrades:!0,tableMealServed:!1,mealsCookedTotal:0,craftedChairs:0,resources:{ved:10,ravaror:6,vatten:8,virke:6,maltider:2,radioSignal:0},zoneTiers:{kitchen:2,workshop:2,bedroom:2,yard:2},buildingTiers:{farm_1_courtyard:Vn(2),farm_2_hillside:Vn(2),farm_3_stream:Vn(2),house_1_villa:Vn(2),house_2_bungalow:Vn(2),house_3_veranda:Vn(2),urban_1_hall:Vn(2),urban_2_lshape:Vn(2),urban_3_corridor:Vn(2)},flexRooms:{farm_1_courtyard:xa("farm_1_courtyard",2),farm_2_hillside:xa("farm_2_hillside",2),farm_3_stream:xa("farm_3_stream",2)},characters:{player:{id:"player",name:"Spelaren",role:"Överlevare · Gård",portraitUrl:"../assets/animations/life/player-idle-strip.webp",needs:{hunger:76,energi:84,varme:74,humor:78},skills:{matlagning:{level:1,xp:15,xpToNext:100},snickeri:{level:1,xp:10,xpToNext:100},overlevnad:{level:1,xp:20,xpToNext:100}},equipment:[{id:"knife",name:"Skärkniv",slot:"Verktyg",bonus:"+15% matlagning",icon:"🔪"},{id:"sweater",name:"Ylletröja",slot:"Kläder",bonus:"+12 värme",icon:"🧶"},{id:"pack",name:"Fältryggsäck",slot:"Bärsäck",bonus:"+4 bärkapacitet",icon:"🎒"}]},erik:{id:"erik",name:"Erik",role:"Gårdshjälp · Snickare",portraitUrl:"../assets/animations/life/erik-idle-strip.webp",needs:{hunger:56,energi:76,varme:70,humor:72},skills:{matlagning:{level:1,xp:5,xpToNext:100},snickeri:{level:2,xp:35,xpToNext:140},overlevnad:{level:1,xp:40,xpToNext:100}},equipment:[{id:"belt",name:"Snickarbälte",slot:"Verktyg",bonus:"+15% snickeri",icon:"🔨"},{id:"boots",name:"Gummistövlar",slot:"Skor",bonus:"Tålig på gården",icon:"🥾"}]}}}}class sp{constructor(){Jt(this,"state");Jt(this,"listeners",new Set);this.state=this.load()}load(){var t,e;try{const n=window.localStorage.getItem(yh);if(!n)return oa();const s=JSON.parse(n),r=oa();return{currentBaseId:Sv(s.currentBaseId)&&ao(s.currentBaseId).ready?s.currentBaseId:r.currentBaseId,day:typeof s.day=="number"?s.day:r.day,freeUpgrades:typeof s.freeUpgrades=="boolean"?s.freeUpgrades:!0,tableMealServed:typeof s.tableMealServed=="boolean"?s.tableMealServed:!1,mealsCookedTotal:typeof s.mealsCookedTotal=="number"?s.mealsCookedTotal:0,craftedChairs:typeof s.craftedChairs=="number"?Math.max(0,Math.min(Es,Math.round(s.craftedChairs))):0,resources:{...r.resources,...s.resources||{}},zoneTiers:{...r.zoneTiers,...s.zoneTiers||{}},buildingTiers:{...r.buildingTiers,...s.buildingTiers||{}},flexRooms:{...r.flexRooms,...s.flexRooms||{}},characters:{player:(t=s.characters)!=null&&t.player?{...r.characters.player,...s.characters.player}:r.characters.player,erik:(e=s.characters)!=null&&e.erik?{...r.characters.erik,...s.characters.erik}:r.characters.erik},playerLoadout:Dl(s.playerLoadout,"player"),erikLoadout:Dl(s.erikLoadout,"erik")}}catch{return oa()}}save(){try{window.localStorage.setItem(yh,JSON.stringify(this.state))}catch{}for(const t of this.listeners)t()}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}get(){return this.state}getLoadout(t){return t==="erik"?{...this.state.erikLoadout}:{...this.state.playerLoadout}}setLoadout(t,e){const n=Dl(e,t);t==="erik"?this.state.erikLoadout=n:this.state.playerLoadout=n,this.save()}reset(){this.state=oa(),this.save()}getBaseId(){return this.state.currentBaseId}setBaseId(t){ao(t).ready&&(this.state.currentBaseId=t,this.save())}getBuildingTiers(t=this.state.currentBaseId){return this.state.buildingTiers[t]||(this.state.buildingTiers[t]=Vn(2)),this.state.buildingTiers[t]}getBuildingTier(t,e=this.state.currentBaseId){return this.getBuildingTiers(e)[t]??2}setBuildingTier(t,e,n=this.state.currentBaseId){const s=Wn.find(c=>c.key===t),r=s?s.maxTier:2,o=Math.max(0,Math.min(r,e)),a=this.getBuildingTiers(n);return a[t]=o,this.save(),o}setAllBuildingTiers(t,e=this.state.currentBaseId){this.state.buildingTiers[e]=Vn(t);const n=this.getFlexRooms(e);for(const s of Object.keys(n))n[s]={...n[s],tier:t};this.state.zoneTiers={kitchen:t,workshop:t,bedroom:t,yard:t},this.save()}getFlexRooms(t=this.state.currentBaseId){return this.state.flexRooms[t]||(this.state.flexRooms[t]=xa(t,2)),this.state.flexRooms[t]}getFlexRoom(t,e=this.state.currentBaseId){const n=this.getFlexRooms(e);if(!n[t]){const r=os(e).rooms.find(o=>o.id===t);n[t]={role:(r==null?void 0:r.defaultRole)??"empty",tier:2}}return n[t]}setFlexRoom(t,e,n=this.state.currentBaseId){const s=this.getFlexRoom(t,n),r={role:e.role??s.role,tier:e.tier??s.tier};return this.getFlexRooms(n)[t]=r,this.save(),r}setFreeUpgrades(t){this.state.freeUpgrades=t,this.save()}setTableMealServed(t){this.state.tableMealServed=t,this.save()}setZoneTier(t,e){this.state.zoneTiers[t]=e;const n=this.getBuildingTiers(this.state.currentBaseId);for(const s of Wn)s.zone===t&&(n[s.key]=e>s.maxTier?s.maxTier:e);if(t==="bedroom"){const s=this.getFlexRooms(this.state.currentBaseId);for(const r of Object.keys(s))s[r]={...s[r],tier:e}}this.save()}canAffordUpgrade(t,e){if(this.state.freeUpgrades||e===0)return!0;const n=La[t][e],s=this.state.resources;return s.virke>=n.virke&&s.ved>=n.ved&&s.vatten>=(n.vatten??0)}payUpgradeIfEnabled(t,e){if(this.state.freeUpgrades||e===0)return!0;if(!this.canAffordUpgrade(t,e))return!1;const n=La[t][e];return this.state.resources.virke-=n.virke,this.state.resources.ved-=n.ved,n.vatten&&(this.state.resources.vatten-=n.vatten),this.save(),!0}addXp(t,e,n){const s=this.state.characters[t].skills[e];s.xp+=n;let r=!1;for(;s.xp>=s.xpToNext;)s.xp-=s.xpToNext,s.level+=1,s.xpToNext=Math.round(s.xpToNext*1.38),r=!0;return r}completeMealCook(t){const e=this.state.resources;e.ravaror>0&&(e.ravaror-=1),e.vatten>0&&(e.vatten-=1),e.ved>0&&(e.ved-=1);const n=this.state.characters.player.skills.matlagning.level>=2?1:0,s=(t===0?1:t===1?2:3)+n;e.maltider+=s,this.state.mealsCookedTotal+=1,this.state.tableMealServed=!0;const r=this.state.characters.player.needs;r.varme=un(r.varme+8),r.humor=un(r.humor+6),r.energi=un(r.energi-4);const o=this.addXp("player","matlagning",28);return this.save(),{yieldMeals:s,leveledUp:o}}eatTableMeal(t,e=!0){e&&this.state.resources.maltider>0&&(this.state.resources.maltider-=1),e&&(this.state.tableMealServed=!1);const n=this.state.characters[t].needs,s=n.hunger,r=n.humor;return n.hunger=un(n.hunger+34),n.humor=un(n.humor+18),n.energi=un(n.energi+10),n.varme=un(n.varme+8),this.save(),{hungerGain:n.hunger-s,humorGain:n.humor-r}}completeWellDraw(t,e){const n=e===2?4:e===1?3:2;this.state.resources.vatten+=n,this.state.characters[t].needs.energi=un(this.state.characters[t].needs.energi-4);const s=this.addXp(t,"overlevnad",18);return this.save(),{waterGain:n,leveledUp:s}}completeWorkbenchCraft(t,e){const n=this.state.characters.player.equipment.some(c=>c.id==="toolbox"),s=(e===2?4:e===1?3:2)+(n?1:0);this.state.resources.virke+=s,this.state.characters[t].needs.energi=un(this.state.characters[t].needs.energi-5);const r=this.addXp(t,"snickeri",24);let o=null;const a=this.state.characters.player.equipment;return e>=1&&!n&&(a.push({id:"toolbox",name:"Verktygslåda",slot:"Verktyg",bonus:"+1 Virke vid snickeri",icon:"🧰"}),o="Verktygslåda"),this.save(),{virkeGain:s,leveledUp:r,unlockedGear:o}}completeRadioScan(t){this.state.resources.radioSignal+=1,this.state.characters[t].needs.humor=un(this.state.characters[t].needs.humor+10);const e=this.addXp(t,"overlevnad",25);return this.save(),{signals:this.state.resources.radioSignal,leveledUp:e}}completeBedRest(t,e){const n=this.state.characters[t].needs;n.energi=un(n.energi+(e===2?32:e===1?24:18)),n.varme=un(n.varme+(e===2?14:8)),n.humor=un(n.humor+8),this.save()}advanceDay(t){this.state.day+=1;const e=this.state.resources,n=this.state.zoneTiers,s=Math.max(1,3-n.kitchen+(t?1:0));e.ved=Math.max(0,e.ved-s),e.vatten=Math.max(0,e.vatten-2),e.maltider>0&&(e.maltider-=1);const r=n.yard===2?4:n.yard===1?2:0,o=n.yard===2?2:1;e.ravaror+=r,e.ved+=o;for(const c of["player","erik"]){const d=this.state.characters[c].needs;d.hunger=un(d.hunger-14),d.energi=un(d.energi+10);const u=(n.kitchen+n.bedroom)*3-(t?12:4);d.varme=un(d.varme+u),d.humor=un(d.humor+(n.kitchen>=2?4:0)-(d.hunger<30?8:0))}this.save();const a=r>0?" · +"+r+" Råvaror från gården":"";return{summary:"Dag "+this.state.day+" · -"+s+" Ved, -2 Vatten"+a}}getCraftedChairs(){return this.state.craftedChairs}setCraftedChairs(t){const e=Math.max(0,Math.min(Es,Math.round(t)));return this.state.craftedChairs=e,this.save(),e}completeChairCraft(t){const e=Math.min(Es,this.state.craftedChairs+1);this.state.craftedChairs=e,this.state.characters[t].needs.energi=un(this.state.characters[t].needs.energi-4);const n=this.addXp(t,"snickeri",26);return this.save(),{craftedChairs:e,maxChairs:Es,xp:26,leveledUp:n}}getMilestones(){const t=this.state.zoneTiers,e=[{title:"Kök & matlagning (T2)",done:t.kitchen>=2,progressText:"T"+t.kitchen+"/2"},{title:"Lada & verkstad (T2)",done:t.workshop>=2,progressText:"T"+t.workshop+"/2"},{title:"Flexrum utbyggda (T2)",done:t.bedroom>=2,progressText:"T"+t.bedroom+"/2"},{title:"Gård & utestationer (T2)",done:t.yard>=2,progressText:"T"+t.yard+"/2"},{title:"Laga en måltid",done:this.state.mealsCookedTotal>=1,progressText:this.state.mealsCookedTotal+"/1"}],n=e.filter(s=>s.done).length;return{milestones:e,readinessPct:Math.round(n/e.length*100)}}}new sp;const bh={ox:0,oz:0,cos:1,sin:0};function Il(i,t,e){return{x:i.ox+t*i.cos+e*i.sin,z:i.oz-t*i.sin+e*i.cos}}function zd(i,t,e){return i>=e.minX&&i<=e.maxX&&t>=e.minZ&&t<=e.maxZ}function aa(i,t,e,n){let s=Math.max(e.minX,Math.min(e.maxX,i)),r=Math.max(e.minZ,Math.min(e.maxZ,t));for(let o=0;o<3;o++){let a=!1;for(const c of n){if(!zd(s,r,c))continue;const d=s-c.minX,u=c.maxX-s,h=r-c.minZ,f=c.maxZ-r,m=Math.min(d,u,h,f);m===f?r=c.maxZ+.04:m===u?s=c.maxX+.04:m===d?s=c.minX-.04:r=c.minZ-.04,s=Math.max(e.minX,Math.min(e.maxX,s)),r=Math.max(e.minZ,Math.min(e.maxZ,r)),a=!0}if(!a)break}return{x:s,z:r}}function _a(i,t,e,n){if(i<e.minX||i>e.maxX||t<e.minZ||t>e.maxZ)return!1;for(const s of n)if(zd(i,t,s))return!1;return!0}function Sh(i,t,e,n,s,r){for(let a=1;a<6;a++){const c=a/6;if(!_a(i+(e-i)*c,t+(n-t)*c,s,r))return!1}return!0}const Mv=new Rf,Mh=new Map;function wv(i){let t=Mh.get(i);return t||(t=Mv.load(i),t.colorSpace=$e,t.minFilter=fn,t.magFilter=fn,t.generateMipmaps=!1,Mh.set(i,t)),t}const Ev=new bd(.5,18),Tv=new qe({color:1906191,transparent:!0,opacity:.26,depthWrite:!1});class Av{constructor(){Jt(this,"group",new oe);Jt(this,"animals",[]);Jt(this,"signature","");Jt(this,"simTime",0);Jt(this,"updates",0);this.group.name="AnimalSprites"}sync(t,e){const n=t.id+"|"+JSON.stringify(e);if(n===this.signature)return;this.signature=n;for(const a of this.animals)this.group.remove(a.sprite,a.shadow),a.sprite.material.dispose();this.animals=[];const s=e.cow_pasture??0;if(t.outdoor.cowPasture&&s>=1){const a=t.outdoor.cowPasture.bounds,c=(a.minX+a.maxX)*.5-.55,d={minX:a.minX+1.15,maxX:a.maxX-1.15,minZ:s>=2?a.minZ+3.45:a.minZ+2.35,maxZ:a.maxZ-.95},u=[{minX:a.maxX-2.95,maxX:a.maxX,minZ:a.minZ,maxZ:a.minZ+2.55},{minX:a.minX,maxX:a.minX+2.25,minZ:a.minZ,maxZ:a.minZ+2.35}];s>=2&&u.push({minX:c-3.05,maxX:c+3.05,minZ:a.minZ,maxZ:a.minZ+3.4});const h=s>=2?3:1;for(let f=0;f<h;f++)this.spawn("cow",d,u,bh,f,h)}const r=e.horse_paddock??0;if(t.outdoor.horsePaddock&&r>=1){const a=t.outdoor.horsePaddock.bounds,c={minX:a.minX+.95,maxX:a.maxX-.95,minZ:a.minZ+3.4,maxZ:a.maxZ-.75},d=[{minX:a.minX,maxX:a.minX+4.9,minZ:a.minZ,maxZ:a.minZ+3.1},{minX:a.minX+4.65,maxX:a.minX+5.95,minZ:a.minZ,maxZ:a.minZ+1.65},{minX:a.minX+4.8,maxX:a.minX+6.75,minZ:a.minZ+1.7,maxZ:a.minZ+2.85},{minX:a.maxX-.75,maxX:a.maxX,minZ:a.minZ,maxZ:a.minZ+2.85}];this.spawn("horse",c,d,bh,0,1)}const o=e.chicken_coop??0;if(t.outdoor.chickenCoop&&o>=1){const a=t.outdoor.chickenCoop,c=a.rotY??0,d={ox:a.x,oz:a.z,cos:Math.cos(c),sin:Math.sin(c)},u=o>=2?{minX:-1.72,maxX:1.82,minZ:-1.35,maxZ:1.62}:{minX:-1.38,maxX:1.56,minZ:-1.08,maxZ:1.38},h=o>=2?[{minX:-2.25,maxX:.65,minZ:-1.95,maxZ:.85},{minX:.35,maxX:2.15,minZ:-1.55,maxZ:.05},{minX:.95,maxX:2.05,minZ:.45,maxZ:1.35}]:[{minX:-1.65,maxX:.35,minZ:-1.45,maxZ:.68},{minX:.35,maxX:1.75,minZ:-1.05,maxZ:.15}],f=o>=2?4:2;for(let m=0;m<f;m++)this.spawn("hen",u,h,d,m,f)}}spawn(t,e,n,s,r,o){const c=wv(t==="cow"?"./sprites/animal-cow.webp":t==="horse"?"./sprites/animal-horse.webp":"./sprites/animal-hens.webp").clone();c.needsUpdate=!0;const d=2,u=t==="hen"?3:1,h=t==="hen"?r%3:0;c.repeat.set(1/d,1/u),c.offset.set(0,1-(h+1)/u);const f=new wa({map:c,transparent:!0,alphaTest:.08,depthWrite:!1});t==="horse"&&(f.onBeforeCompile=T=>{T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vAnimalWorld;
varying float vAnimalFootZ; varying mat4 vAnimalView; varying mat4 vAnimalProj;`).replace("#include <logdepthbuf_vertex>",`
            vAnimalWorld = (transpose(viewMatrix) * vec4(mvPosition.xyz - viewMatrix[3].xyz, 0.0)).xyz + cameraPosition;
            vAnimalFootZ = modelMatrix[3].z; vAnimalView = viewMatrix; vAnimalProj = projectionMatrix;
            #include <logdepthbuf_vertex>`),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vAnimalWorld;
varying float vAnimalFootZ; varying mat4 vAnimalView; varying mat4 vAnimalProj;`).replace("#include <fog_fragment>",`
            #include <fog_fragment>
            {
              float denom = vAnimalWorld.z - cameraPosition.z;
              if (abs(denom) > 0.0001) {
                float t = (vAnimalFootZ - cameraPosition.z) / denom;
                vec3 q = cameraPosition + t * (vAnimalWorld - cameraPosition);
                vec4 clip = vAnimalProj * vAnimalView * vec4(q, 1.0);
                gl_FragDepth = (clip.z / clip.w) * 0.5 + 0.5;
              }
            }`)},f.customProgramCacheKey=()=>"hd2d-horse-upright-foot-depth");const m=new io(f),g=t==="cow"?1.55:t==="horse"?1.95:.62,_=t==="hen"?1:320/240;m.scale.set(g*_,g,1),m.center.set(.5,.02),m.renderOrder=2;const x=new _e(Ev,Tv);x.rotation.x=-Math.PI/2;const p=t==="cow"?1.7:t==="horse"?1.8:.5;x.scale.set(p,p*.55,1),x.position.y=.015,x.renderOrder=1;const w=(r+.5)/o;let A=e.minX+(e.maxX-e.minX)*w,b=t==="hen"?e.maxZ-.35-r%2*.28:e.minZ+(e.maxZ-e.minZ)*(.35+.45*(r*2%3)/2);const U=aa(A,b,e,n);A=U.x,b=U.z;const D={kind:t,sprite:m,shadow:x,pen:e,keepOuts:n,xf:s,x:A,z:b,tx:A,tz:b,speed:t==="hen"?1.05:t==="horse"?1.35:.78,wait:.05+r*.08,mode:"pause",grazing:!1,face:r%2===0?1:-1,phase:Math.random()*6,baseScale:g,aspect:_,stride:0,henRow:h,shadowW:p},k=Il(s,A,b);m.position.set(k.x,0,k.z),x.position.set(k.x,.015,k.z),this.group.add(x,m),this.animals.push(D)}pickSafeWaypoint(t){const e=t.pen.maxX-t.pen.minX,n=t.pen.maxZ-t.pen.minZ,s=t.kind==="hen"?.55:Math.min(2.4,Math.max(1.2,Math.min(e,n)*.45));let r=null,o=-1;for(let a=0;a<28;a++){const c=t.pen.minX+Math.random()*e,d=t.pen.minZ+Math.random()*n;if(!_a(c,d,t.pen,t.keepOuts)||!Sh(t.x,t.z,c,d,t.pen,t.keepOuts))continue;const u=Math.hypot(c-t.x,d-t.z);if(u>o&&(o=u,r={x:c,z:d}),u>=s&&a>6)break}return r&&o>.25?r:aa(t.x+(Math.random()-.5)*.8,t.z+(Math.random()-.5)*.8,t.pen,t.keepOuts)}startWalk(t){const e=this.pickSafeWaypoint(t);t.tx=e.x,t.tz=e.z,t.mode="walk",t.grazing=!1,t.stride=0}beginPause(t){t.mode="pause",t.kind==="cow"?(t.wait=1.8+Math.random()*1.7,t.grazing=!0):t.kind==="horse"?(t.wait=1.5+Math.random()*1.5,t.grazing=!0):(t.wait=.8+Math.random()*1.2,t.grazing=!0)}update(t,e){this.simTime+=t,this.updates+=1;for(const n of this.animals){n.mode==="pause"&&(n.wait-=t,n.wait<=0&&this.startWalk(n));let s=!1;if(n.mode==="walk"){const g=n.tx-n.x,_=n.tz-n.z,x=Math.hypot(g,_);if(x<.08)this.beginPause(n);else{const p=Math.min(x,n.speed*t),w=n.x+g/x*p,A=n.z+_/x*p;if(!_a(w,A,n.pen,n.keepOuts)||!Sh(n.x,n.z,w,A,n.pen,n.keepOuts)){const U=aa(w,A,n.pen,n.keepOuts);n.x=U.x,n.z=U.z,this.beginPause(n)}else n.x=w,n.z=A,n.stride+=p,s=!0;const b=g*n.xf.cos+_*n.xf.sin;Math.abs(b)>.04&&(n.face=b>0?1:-1)}}this.separate(n);const r=aa(n.x,n.z,n.pen,n.keepOuts);n.x=r.x,n.z=r.z;let o=0,a=0,c=0,d=1,u=1;if(n.kind==="cow")if(s){const g=n.stride*5.2+n.phase;a=Math.abs(Math.sin(g))*.07,c=Math.sin(g)*.045,u=1+Math.sin(g*2)*.025,o=0}else n.grazing&&(o=1,a=Math.sin(e*7.5+n.phase)*.025,c=.02+Math.sin(e*6.2+n.phase)*.03);else if(n.kind==="horse"){if(s){const g=n.stride*4.4+n.phase;o=Math.sin(g)>0?1:0,a=Math.abs(Math.sin(g))*.11,c=Math.sin(g)*.06,u=1+Math.abs(Math.sin(g))*.035}else if(n.grazing){o=0;const g=Math.sin(e*3.4+n.phase);c=.08+g*.07,a=-.02+g*.02,u=.98}}else if(s){const g=n.stride*11+n.phase;a=Math.abs(Math.sin(g))*.09,c=Math.sin(g)*.12,d=1+Math.sin(g)*.06,u=1-Math.sin(g)*.05,o=0}else if(n.grazing){const g=Math.sin(e*14+n.phase);o=g>-.15?1:0,a=g>0?-.015:.01,c=o===1?.16:-.04}const h=n.sprite.material.map;n.kind==="hen"?h.offset.set(o/2,1-(n.henRow+1)/3):h.offset.set(o/2,0),n.sprite.material.rotation=c*n.face;const f=Il(n.xf,n.x,n.z);n.sprite.position.set(f.x,Math.max(0,a),f.z),n.sprite.scale.set(n.baseScale*n.aspect*n.face*d,n.baseScale*u,1),n.shadow.position.set(f.x,.015,f.z+.05);const m=1-Math.min(.18,Math.max(0,a)*.8);n.shadow.scale.set(n.shadowW*m,n.shadowW*.55*m,1)}}separate(t){const e=t.kind==="cow"?1.85:t.kind==="hen"?.48:0;if(!(e<=0))for(const n of this.animals){if(n===t||n.kind!==t.kind||n.xf.ox!==t.xf.ox||n.xf.oz!==t.xf.oz)continue;let s=t.x-n.x,r=t.z-n.z,o=Math.hypot(s,r);if(o>=e)continue;o<.001&&(s=Math.cos(t.phase),r=Math.sin(t.phase),o=1);const a=(e-o)*.55,c=t.x+s/o*a,d=t.z+r/o*a;_a(c,d,t.pen,t.keepOuts)&&(t.x=c,t.z=d)}}snapshot(){const t=this.animals.map(e=>{const n=Il(e.xf,e.x,e.z),s=e.sprite.material.map,r=Math.round(s.offset.x/.5);let o=!1;for(const c of e.keepOuts)zd(e.x,e.z,c)&&(o=!0);const a=e.x>=e.pen.minX&&e.x<=e.pen.maxX&&e.z>=e.pen.minZ&&e.z<=e.pen.maxZ;return{kind:e.kind,x:n.x,z:n.z,localX:e.x,localZ:e.z,mode:e.mode,grazing:e.grazing,frame:r,insidePen:a,insideKeepOut:o}});return t.simTime=this.simTime,t.updates=this.updates,t}get count(){return this.animals.length}}const Rv={matlagning:{name:"Matlagning",ico:"🍲"},snickeri:{name:"Snickeri",ico:"🪚"},overlevnad:{name:"Överlevnad",ico:"🧭"}},Cv={kitchen:"Köket",workshop:"Verkstaden",bedroom:"Sovrum & Radio",yard:"Gården"};function la(i,t,e,n){return'<div class="need-row'+(e<35?" need-low":"")+'"><div class="need-head"><span>'+t+" "+i+"</span><strong>"+e+'%</strong></div><div class="bar-track"><div class="bar-fill '+n+'" style="width:'+e+'%"></div></div></div>'}function Pv(i){const t=["matlagning","snickeri","overlevnad"].map(n=>{const s=i.skills[n],r=Math.min(100,Math.round(s.xp/Math.max(1,s.xpToNext)*100)),o=Rv[n];return'<div class="skill-row"><div class="skill-head"><span>'+o.ico+" "+o.name+'</span><span class="lv-pill">Nivå '+s.level+" · "+s.xp+"/"+s.xpToNext+' XP</span></div><div class="bar-track xp-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></div>'}).join(""),e=i.equipment.map(n=>'<div class="gear-card"><span class="gear-ico">'+n.icon+'</span><div class="gear-meta"><strong>'+n.name+"</strong><span>"+n.slot+" · "+n.bonus+"</span></div></div>").join("");return'<div class="char-hero"><div class="char-portrait" style="background-image:url('+i.portraitUrl+')"></div><div class="char-intro"><h3>'+i.name+"</h3><p>"+i.role+'</p></div></div><section class="sheet-sec"><h4>Behov</h4><div class="needs-grid">'+la("Hunger","🍲",i.needs.hunger,"fill-hunger")+la("Energi","⚡",i.needs.energi,"fill-energy")+la("Värme","🔥",i.needs.varme,"fill-warmth")+la("Humör","☀",i.needs.humor,"fill-morale")+'</div></section><section class="sheet-sec"><h4>Färdigheter</h4>'+t+'</section><section class="sheet-sec"><h4>Utrustning</h4><div class="gear-grid">'+e+"</div></section>"}class Lv{constructor(t,e){Jt(this,"activeTab","player");Jt(this,"isOpen",!1);Jt(this,"resBarEl");Jt(this,"dayBadgeEl");Jt(this,"modalEl");Jt(this,"bodyEl");Jt(this,"tabBtns");var n,s;this.store=t,this.cb=e,this.resBarEl=document.getElementById("res-bar"),this.dayBadgeEl=document.getElementById("day-badge"),this.modalEl=document.getElementById("sheet-modal"),this.bodyEl=document.getElementById("sheet-body"),this.tabBtns=document.querySelectorAll(".sheet-tab"),(n=document.getElementById("btn-sheet"))==null||n.addEventListener("click",()=>this.open("player")),(s=document.getElementById("sheet-close"))==null||s.addEventListener("click",()=>this.close()),this.modalEl.addEventListener("click",r=>{r.target===this.modalEl&&this.close()}),this.tabBtns.forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.tab;o&&this.setTab(o)})}),this.store.subscribe(()=>this.render()),this.render()}open(t="player"){this.isOpen=!0,this.activeTab=t,this.modalEl.classList.remove("hidden"),this.render()}close(){this.isOpen=!1,this.modalEl.classList.add("hidden")}setTab(t){this.activeTab=t,this.render()}isDrawerOpen(){return this.isOpen}render(){var c,d,u;const t=this.store.get(),e=t.resources;this.dayBadgeEl.textContent="Dag "+t.day;const n=t.tableMealServed?'<span class="res-chip res-waiting" title="Mat står på bordet">🍽 På bordet</span>':"";if(this.resBarEl.innerHTML='<span class="res-chip" title="Ved">🪵 <b>'+e.ved+'</b><small>Ved</small></span><span class="res-chip" title="Råvaror">🥕 <b>'+e.ravaror+'</b><small>Råv</small></span><span class="res-chip" title="Vatten">💧 <b>'+e.vatten+'</b><small>Vat</small></span><span class="res-chip" title="Virke">🪚 <b>'+e.virke+'</b><small>Virke</small></span><span class="res-chip" title="Måltider">🍲 <b>'+e.maltider+"</b><small>Mat</small></span>"+n+'<button id="btn-next-day" class="next-day-btn" type="button">+1 Dag</button>',(c=document.getElementById("btn-next-day"))==null||c.addEventListener("click",()=>this.cb.onAdvanceDay()),!this.isOpen)return;if(this.tabBtns.forEach(h=>h.classList.toggle("active",h.dataset.tab===this.activeTab)),this.activeTab==="player"||this.activeTab==="erik"){this.bodyEl.innerHTML=Pv(t.characters[this.activeTab]);return}const{milestones:s,readinessPct:r}=this.store.getMilestones(),o=s.map(h=>'<div class="ms-row'+(h.done?" ms-done":"")+'"><span class="ms-check">'+(h.done?"✓":"○")+'</span><span class="ms-title">'+h.title+'</span><span class="ms-prog">'+h.progressText+"</span></div>").join(""),a=["kitchen","workshop","bedroom","yard"].map(h=>{const f=t.zoneTiers[h],m=f===0?"Bas":"T"+f,g=La[h][1],_=La[h][2],x=f===2?"Fullt utbyggd (T2)":(()=>{const p=f===0?g:_,w=p.vatten?", "+p.vatten+" Vatten":"";return"Nästa (T"+(f+1)+"): "+p.virke+" Virke, "+p.ved+" Ved"+w})();return'<div class="cost-row"><div><strong>'+Cv[h]+'</strong> <span class="tier-tag">'+m+'</span><div class="cost-sub">'+x+'</div></div><span class="free-badge">'+(t.freeUpgrades?"Gratis i testläge":"Kostnad aktiv")+"</span></div>"}).join("");this.bodyEl.innerHTML='<div class="base-banner"><div><strong>Bas 1: Bondgården</strong><span>1 / 9 baser · Radiosignaler: '+e.radioSignal+'</span></div><span class="free-badge big">'+(t.freeUpgrades?"Gratis i testläge":"Betalningsläge")+'</span></div><section class="sheet-sec"><div class="need-head"><span>Bas-beredskap</span><strong>'+r+'%</strong></div><div class="bar-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></section><section class="sheet-sec"><h4>Milstolpar</h4>'+o+'</section><section class="sheet-sec"><h4>Planerade uppgraderingskostnader</h4>'+a+'</section><div class="sheet-footer"><label class="free-toggle"><input id="chk-free-upg" type="checkbox" '+(t.freeUpgrades?"checked":"")+' /> Gratis uppgraderingar (testläge)</label><button id="btn-reset-save" class="reset-btn" type="button">Nollställ</button></div>',(d=document.getElementById("chk-free-upg"))==null||d.addEventListener("change",h=>{this.store.setFreeUpgrades(h.target.checked)}),(u=document.getElementById("btn-reset-save"))==null||u.addEventListener("click",()=>this.cb.onResetState())}}class kv{constructor(t,e){Jt(this,"root");Jt(this,"selected","wood");Jt(this,"visible",!1);Jt(this,"chairBtn");const n=document.createElement("div");n.id="craft-picker",n.className="craft-picker hidden",n.setAttribute("role","toolbar"),n.setAttribute("aria-label","Välj vad du vill tillverka");const s=document.createElement("span");s.className="craft-picker-title",s.textContent="Tillverka",n.appendChild(s);for(const o of lv){const a=rr[o],c=document.createElement("button");c.type="button",c.className="craft-cat-btn"+(o===this.selected?" active":""),c.dataset.craft=o,c.title=a.label+" · "+a.benchPropHint,c.setAttribute("aria-label",a.label),c.innerHTML='<span class="craft-cat-ico">'+a.icon+'</span><span class="craft-cat-lbl">'+a.shortLabel+"</span>",c.addEventListener("click",d=>{d.stopPropagation(),t(o)}),n.appendChild(c)}const r=document.createElement("button");r.type="button",r.id="craft-chair-btn",r.className="craft-cat-btn craft-chair-btn",r.dataset.action="craft-chair",r.title="Snickra en köksstol som placeras framför köksbordet (Gratis i testläge)",r.setAttribute("aria-label","Snickra stol"),r.innerHTML='<span class="craft-cat-ico">🪑</span><span class="craft-cat-lbl">Snickra stol</span><span class="craft-chair-badge">Gratis · 0/2</span>',r.addEventListener("click",o=>{o.stopPropagation(),e&&e()}),n.appendChild(r),this.chairBtn=r;for(const o of["pointerdown","pointerup","click"])n.addEventListener(o,a=>a.stopPropagation());document.getElementById("app").appendChild(n),this.root=n}setChairProgress(t,e,n=!1){const s=this.chairBtn.querySelector(".craft-chair-badge"),r=t>=e;s&&(s.textContent=r?t+"/"+e+" Klar":"Gratis · "+t+"/"+e),this.chairBtn.classList.toggle("done",r),this.chairBtn.classList.toggle("active",n&&!r)}setSelected(t){this.selected=t,this.root.querySelectorAll(".craft-cat-btn[data-craft]").forEach(e=>{const n=e.dataset.craft===t;e.classList.toggle("active",n),e.setAttribute("aria-pressed",n?"true":"false")})}getSelected(){return this.selected}setVisible(t){t!==this.visible&&(this.visible=t,this.root.classList.toggle("hidden",!t))}isVisible(){return this.visible}}const ss="../assets/animations/",zi=document.getElementById("scene"),Ui=new C_({canvas:zi,antialias:!0,powerPreference:"high-performance"});Ui.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Ui.setSize(window.innerWidth,window.innerHeight);Ui.outputColorSpace=$e;Ui.toneMapping=Zh;Ui.toneMappingExposure=1.06;Ui.shadowMap.enabled=!0;Ui.shadowMap.type=Gh;const Qe=new K0,rp=new ae("#d8cdb8"),Dv=new ae("#cfdbe3"),Iv=new ae("#121b2a");Qe.background=rp.clone();Qe.fog=new gd("#d8cdb8",.0018);const Tn=new Dn(34,window.innerWidth/window.innerHeight,.5,400),op=new Xm(16774366,7037e3,.92);Qe.add(op);const Nn=new Gm(16770749,1.55);Nn.position.set(14,21,12);Nn.castShadow=!0;Nn.shadow.mapSize.set(1024,1024);Nn.shadow.camera.left=-18;Nn.shadow.camera.right=18;Nn.shadow.camera.top=16;Nn.shadow.camera.bottom=-16;Nn.shadow.camera.near=2;Nn.shadow.camera.far=52;Nn.shadow.bias=-8e-4;Qe.add(Nn);const ie=new sp,Ts=ie.get();let le=ao(Ts.currentBaseId);le.mirrorX;const Us=new Rf,vo=P_();let Qt=Qf(vo,Us,le.id,ie.getBuildingTiers(le.id),ie.getFlexRooms(le.id));Qe.add(Qt.root);const cr=new Av;Qe.add(cr.group);const we=new dv;for(const i of Qt.anchors)we.register(i);Qe.add(we.fxGroup);const wh=new Set(["idle","walk","sleep","chop","cook","carry","carry_slow","carry_box","place_box","eat","craft","radio","craft_wood","craft_electronics","craft_textile","craft_items"]),Eh=new Set(["idle","walk","eat","craft"]),qt=new Ua(Us,{idle:{url:ss+"life/player-idle-strip.webp",frames:6,fps:4.5},walk:{url:ss+"life/player-walk-strip.webp",frames:6,fps:8},chop:{url:"./sprites/player-chop-strip.webp",frames:4,fps:6.5},cook:{url:"./sprites/player-stove-strip.webp",frames:4,fps:4.8},carry:{url:"./sprites/player-carry-strip.webp",frames:4,fps:7.5},carry_slow:{url:"./sprites/player-carry-strip.webp",frames:4,fps:5.4},carry_box:{url:"./sprites/player-carry-box-strip.webp",frames:8,fps:6.5},place_box:{url:"./sprites/player-place-box-strip.webp",frames:6,fps:3.6,loop:!1},eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6},craft:{url:"./sprites/player-workshop-strip.webp",frames:4,fps:5.5},...L_,radio:{url:"./sprites/player-radio-strip.webp",frames:4,fps:4.2},sleep:{url:"./sprites/player-sleep-strip.webp",frames:4,fps:1.6}},"idle",1.88,vo.contactShadow,.54);qt.group.position.set(le.spawns.player.x,.28,le.spawns.player.z);Qe.add(qt.group);const se=new Ua(Us,{idle:{url:ss+"life/erik-idle-strip.webp",frames:6,fps:4.5},walk:{url:ss+"life/erik-walk-strip.webp",frames:6,fps:8},eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8},craft:{url:"./sprites/erik-workshop-strip.webp",frames:4,fps:5.5}},"idle",1.92,vo.contactShadow,.54);se.group.position.set(le.spawns.erik.x,0,le.spawns.erik.z);Qe.add(se.group);const di=new Ua(Us,{idle:{url:ss+"life/cat-tabby-idle-strip.webp",frames:6,fps:3.5},walk:{url:ss+"life/cat-tabby-roam-strip.webp",frames:8,fps:8}},"idle",.86,vo.contactShadow,.28);di.group.position.set(le.spawns.cat.x,.28,le.spawns.cat.z);Qe.add(di.group);const $i=new Uf(Us,{...k_,portraitUrl:ss+"life/player-idle-strip.webp"}),Ki=new Uf(Us,{...D_,portraitUrl:ss+"life/erik-idle-strip.webp"});Qe.add($i.group);Qe.add(Ki.group);function zv(){var s,r,o,a;const i=ei;if($i.group.visible=i,Ki.group.visible=i,(s=qt.setBodyVisible)==null||s.call(qt,!i),(r=se.setBodyVisible)==null||r.call(se,!i),Qt.setSeatedBodiesHidden(i),!i)return;const t=Qt.getSeatedPositions(),e=t.player??{x:qt.group.position.x,z:qt.group.position.z},n=t.erik??{x:se.group.position.x,z:se.group.position.z};$i.placeAt(e.x,e.z,.28),Ki.placeAt(n.x,n.z,.28),$i.setFacingLeft(((o=qt.getFlipX)==null?void 0:o.call(qt))??!1),Ki.setFacingLeft(((a=se.getFlipX)==null?void 0:a.call(se))??!1),$i.update(Tn),Ki.update(Tn)}const ki=new _e(new xo(.18,.34,24),new qe({color:16770227,transparent:!0,opacity:0,side:An,depthWrite:!1}));ki.rotation.x=-Math.PI/2;ki.visible=!1;Qe.add(ki);let Or=99;function Uv(i,t,e){ki.position.set(i,t+.04,e),ki.scale.setScalar(.5),ki.visible=!0,Or=0}const va=[],Fv=new go(.12,0);function ap(i){const t=[16768931,15906155,16774624,14187594];for(let e=0;e<16;e++){const n=new _e(Fv,new qe({color:t[e%t.length],transparent:!0,opacity:.9})),s=e/16*Math.PI*2+Math.random()*.4,r=1.4+Math.random()*2.1;n.position.copy(i).add(new F((Math.random()-.5)*1.6,.2,(Math.random()-.5)*1.6)),Qe.add(n),va.push({mesh:n,vel:new F(Math.cos(s)*r,1.8+Math.random()*1.8,Math.sin(s)*r),life:0,maxLife:.65+Math.random()*.35})}}const Ba=260,ya=new Float32Array(Ba*3),lp=new Float32Array(Ba);for(let i=0;i<Ba;i++)ya[i*3]=(Math.random()-.5)*32,ya[i*3+1]=Math.random()*14,ya[i*3+2]=(Math.random()-.5)*28,lp[i]=1.1+Math.random()*1.3;const Ud=new cn;Ud.setAttribute("position",new Yn(ya,3));const Fd=new em(Ud,new xf({color:16251903,size:.22,transparent:!0,opacity:.85,depthWrite:!1}));Fd.visible=!1;Qe.add(Fd);let ys=!1,kn=!1,ei=!1,Yr=!1,vn=0,zl=0;const Te={kitchen:Ts.zoneTiers.kitchen,workshop:Ts.zoneTiers.workshop,bedroom:Ts.zoneTiers.bedroom,yard:Ts.zoneTiers.yard},id=["Base","T1","T2"],Nv={kitchen:"Kitchen",workshop:"Workshop",bedroom:"Bedroom & Radio",yard:"Yard"},Ul=document.getElementById("toast"),cp=document.getElementById("hint"),Xr=document.getElementById("btn-action");let Th=0;function Ee(i){Ul.textContent=i,Ul.classList.add("show"),cp.classList.add("faded"),window.clearTimeout(Th),Th=window.setTimeout(()=>Ul.classList.remove("show"),2e3)}function dp(){document.querySelectorAll(".upg-btn").forEach(i=>{const t=i.dataset.zone,e=Te[t];Qt.setZoneTier(t,e),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=id[e])})}const Oa=new Lv(ie,{onAdvanceDay:()=>{const{summary:i}=ie.advanceDay(kn);Ee(i)},onResetState:()=>{ie.reset();const i=ie.get();for(const t of["kitchen","workshop","bedroom","yard"])Te[t]=i.zoneTiers[t];Ai=!1,ii=!1,Qt.setMealServed(!1),Mr(),dp(),Ee("Testdata nollställd (Dag 1)")}}),dr=new kv(i=>{Hd(i)},()=>{hp()});function Mr(i){const t=ie.getCraftedChairs();Qt.setCraftedChairs(t);const e=i!==void 0?i:We==="craft_chair";dr.setChairProgress(t,Es,e)}dp();Qt.setMealServed(Ts.tableMealServed);Mr(!1);document.querySelectorAll(".upg-btn").forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.zone,e=(Te[t]+1)%3;if(!ie.payUpgradeIfEnabled(t,e)){Ee("För lite resurser (slå på Gratis i testläge i Bas-fliken)");return}Te[t]=e,ie.setZoneTier(t,e),Qt.setZoneTier(t,e),wt&&wt.zone===t&&e<wt.minTier&&(we.releaseByOccupant("player"),wt=null,qt.setAnim("idle")),Le&&Le.zone===t&&e<Le.minTier&&(Le=null),pe&&pe.zone===t&&e<pe.minTier&&(we.releaseByOccupant("erik"),pe=null,se.setAnim("idle")),ke&&ke.zone===t&&e<ke.minTier&&(ke=null),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=id[e]),ap(Qt.zoneCenters[t]),Ee(`${Nv[t]} → ${id[e]}`)})});const Fl=document.getElementById("btn-night"),Nl=document.getElementById("btn-snow"),Bl=document.getElementById("btn-cam");Fl.addEventListener("click",()=>{ys=!ys,Fl.setAttribute("aria-pressed",String(ys)),Fl.innerHTML=ys?'<span class="ico">☾</span><span class="lbl">Night</span>':'<span class="ico">☀</span><span class="lbl">Day</span>',Ee(ys?"Night · Warm lanterns lit":"Swedish afternoon sun")});Nl.addEventListener("click",()=>{kn=!kn,Nl.setAttribute("aria-pressed",String(kn)),Nl.innerHTML=kn?'<span class="ico">❄</span><span class="lbl">Winter</span>':'<span class="ico">❄</span><span class="lbl">Summer</span>',Qt.setSnow(kn),Fd.visible=kn,Ee(kn?"Winter snow settled":"Summer meadow restored")});Bl.addEventListener("click",()=>{ei=!ei,Bl.setAttribute("aria-pressed",String(ei)),Bl.innerHTML=ei?'<span class="ico">◎</span><span class="lbl">Tactical</span>':'<span class="ico">⌂</span><span class="lbl">Base Cam</span>',Qt.tacticalGroup.visible=ei,Ee(ei?"Tactical Cam · Sight cone & cover":"Base Cam · 2.5D cutaway")});let Gn=[],Le=null,wt=null;const Ah=3.6;let hn="none",bs=0,Ai=Ts.tableMealServed,ii=!1,As=0;const Bv=2.8,sd=4.5;let Pi=0;const Rh=["P4 Beredskap: Solstormen bedarrar över Närke — klart och lugnt väder väntas imorgon.","Kortvåg: En gård nära Hallsberg meddelar att vägen söderut är farbar.","Kortvåg: Sprakig dragspelsmusik från en amatörradio i Örebro — stämningen stiger!","P4 Beredskap: Håll ved och vatten redo, nattfrosten dröjer sig kvar över slätten."],wr=document.createElement("div");wr.id="radio-progress";wr.style.cssText="position:fixed;left:50%;bottom:88px;transform:translateX(-50%);z-index:25;display:none;align-items:center;gap:10px;padding:7px 14px;border-radius:999px;background:rgba(42,30,20,0.88);border:1px solid rgba(235,186,102,0.55);color:#f8edd8;font:600 13px/1.2 system-ui,-apple-system,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,0.35);pointer-events:none;backdrop-filter:blur(4px);";wr.innerHTML='<span>📻 Lyssnar på radion</span><span style="width:92px;height:7px;border-radius:999px;background:rgba(255,240,200,0.18);overflow:hidden;display:inline-block;"><span id="radio-progress-fill" style="display:block;height:100%;width:0%;background:linear-gradient(90deg,#e6a84a,#ffe596);border-radius:999px;transition:width 80ms linear;"></span></span>';document.body.appendChild(wr);const Ov=wr.querySelector("#radio-progress-fill");function ur(){const i=(wt==null?void 0:wt.id)==="radio"&&Gn.length===0&&Pi>0;if(wr.style.display=i?"flex":"none",i){const t=Math.max(0,Math.min(100,(sd-Pi)/sd*100));Ov.style.width=t.toFixed(1)+"%"}}function Xv(){Pi=0,ur();const i=ie.completeRadioScan("player"),t=Rh[(i.signals-1)%Rh.length],e=i.leveledUp?" · Överlevnad NIVÅ UPP!":"";Ee(`📻 ${t} (+10 Humör · +25 XP)${e}`),we.releaseByOccupant("player"),wt=null,Qt.setStationOccupied("radio",null),qt.group.visible=!0,qt.setAnim("idle")}let We="none",Rs=0,Qn="wood",Ol="wood",Fr=0,co=[...le.spawns.erikSpots];const Hv=["workbench","well"],Vv=.72,Gv=2.5;let Ln=[],ke=null,pe=null,Ti=1.6,Ls=0;function Nd(i){((pe==null?void 0:pe.id)===i||(ke==null?void 0:ke.id)===i)&&(we.releaseByOccupant("erik"),pe=null,ke=null,Ls=(Ls+1)%co.length,Ln=qi({x:se.group.position.x,z:se.group.position.z},co[Ls]),Ti=2.6)}function Bd(i){return i==="table_seat_front_left"?ie.getCraftedChairs()>=1:i==="table_seat_front_right"?ie.getCraftedChairs()>=2:!0}function Od(i,t){let e=null,n=1/0;for(const s of tp){if(!Bd(s))continue;const r=we.get(s);if(!r)continue;const o=t!=="player"&&((wt==null?void 0:wt.id)===s||(Le==null?void 0:Le.id)===s),a=t!=="erik"&&((pe==null?void 0:pe.id)===s||(ke==null?void 0:ke.id)===s);if(o||a)continue;const c=Math.hypot(i.x-r.standPos.x,i.z-r.standPos.z);c<n&&(n=c,e=r)}return e}function Wv(){return _n(pe==null?void 0:pe.id)||_n(ke==null?void 0:ke.id)}function Zv(){const i=Od({x:se.group.position.x,z:se.group.position.z},"erik");i&&(we.releaseByOccupant("erik"),pe=null,ke=i,Ln=qi({x:se.group.position.x,z:se.group.position.z},i.standPos))}function up(){if(ie.get().tableMealServed||Ai)return Ee("Mat står redan på bordet — ät upp den först!"),!1;const i=we.get("counter");return i?(hn="chop",bs=0,Fn(i.standPos,i,!0),Ee("Går till bänken för att laga mat..."),!0):!1}function Xd(i){Qn=i,dr.setSelected(i)}function Hd(i){i&&ep(i)&&Xd(i);const t=we.get("workbench");return t?Te[t.zone]<t.minTier?(Fn(t.standPos,null),Ee(t.coldMessage),!1):(We="craft",Rs=0,Fn(t.standPos,t,!1,!0),Mr(),Ee(rr[Qn].startToast),!0):!1}function hp(){if(ie.getCraftedChairs()>=Es)return Ee("Köksbordet har redan 2 snickrade stolar framför bordet (2/2)"),!1;const i=we.get("workbench");return i?Te[i.zone]<i.minTier?(Fn(i.standPos,null),Ee("Uppgradera Verkstad till T1 (gratis) för att snickra stolar"),!1):(Xd("wood"),We="craft_chair",Rs=0,Fn(i.standPos,i,!1,!0),Mr(),Ee("Går till arbetsbänken för att snickra en köksstol (Gratis)..."),!0):!1}function Vd(){return Ai||ie.get().tableMealServed}function Yv(i){if(!Vd())return!1;if(ii&&(!i||(wt==null?void 0:wt.id)===i||(Le==null?void 0:Le.id)===i))return!0;let t=null;if(i&&_n(i)&&Bd(i)&&(t=we.get(i)??null),t||(t=Od({x:qt.group.position.x,z:qt.group.position.z},"player")),!t){if(t=we.get("table_seat_left")??null,!t)return!1;Nd(t.id)}return Fn(t.standPos,t),ii=!0,As=0,Ee("Sätter sig och äter varm gryta"),!0}function qv(){if(ii=!1,As=0,Pi=0,ur(),Vd()){const i=Wv();ie.eatTableMeal("player",!i),i||(Ai=!1,Qt.setMealServed(!1)),Ee("Mätt & varm (+Hunger, +Energi)")}we.releaseByOccupant("player"),wt=null,qt.setAnim("idle")}function Fn(i,t=null,e=!1,n=!1){ii=!1,As=0,e||(hn="none",bs=0),n||(We="none",Rs=0),we.releaseByOccupant("player"),wt=null,Le=t,t&&Nd(t.id);const s=(t==null?void 0:t.id)==="counter"||(t==null?void 0:t.id)==="stove";Gn=qi({x:qt.group.position.x,z:qt.group.position.z},i,s);const r=Na(i)==="yard"?0:.28;Uv(i.x,r,i.z),cp.classList.add("faded")}function Gd(i){if(i==="counter"||i==="stove")return up();if(i==="workbench")return Hd();if(_n(i)&&!Bd(i))return Ee("Snickra en stol vid arbetsbänken först"),!1;if((i==="table_serve"||_n(i))&&Vd())return Yv(_n(i)?i:void 0);const t=we.get(i);return t?Te[t.zone]<t.minTier?(Fn(t.standPos,null),Ee(t.coldMessage),!1):(Fn(t.standPos,t),Ee(`Walking to ${t.label}`),!0):!1}let ti=null;Xr.addEventListener("click",()=>{ti&&Gd(ti.id)});const Ch=[{x:-3.2,z:-.7},{x:4.1,z:-1.7},{x:1.8,z:.8},{x:-1.4,z:3.9}];let Xl=[],Hl=1.6,Vl=0;function Ph(){const i=(wt==null?void 0:wt.id)??(Le==null?void 0:Le.id);return i==="counter"||i==="stove"}function Gl(i,t,e,n,s=!1){if(t.length===0)return!1;const r=t[0],o=r.x-i.group.position.x,a=r.z-i.group.position.z,c=Math.hypot(o,a);Math.abs(o)>.04&&i.setFlipX(o<0),c<=e*n+.04?(i.group.position.x=r.x,i.group.position.z=r.z,t.shift()):(i.group.position.x+=o/c*e*n,i.group.position.z+=a/c*e*n);const d=lo({x:i.group.position.x,z:i.group.position.z},s);i.group.position.x=d.x,i.group.position.z=d.z;const u=Na(d)==="yard"?0:.28;return i.group.position.y+=(u-i.group.position.y)*Math.min(1,n*12),t.length>0}const Un=new F(0,.4,-.4);let li=window.innerWidth<520?1.78:1.48;function uo(){Un.x=Math.max(-26,Math.min(26,Un.x)),Un.z=Math.max(-20,Math.min(22,Un.z)),li=Math.max(.62,Math.min(3.2,li))}function fp(i){zl+=((ei?1:0)-zl)*Math.min(1,i*5.5);const e=new F(0,14.5,16.5),n=new F(0,22,6.2),s=e.lerp(n,zl).multiplyScalar(li);Tn.position.copy(Un).add(s),Tn.lookAt(Un.x,.2,Un.z)}const Wl=new Zm,Zl=new Ft,ri=new Map;let ks=null,Cs=null,ho=!1,hr=0;function $v(i,t){const e=zi.getBoundingClientRect();Zl.x=(i-e.left)/e.width*2-1,Zl.y=-((t-e.top)/e.height)*2+1,Wl.setFromCamera(Zl,Tn);const n=[];for(const o of we.all())for(const a of o.hitMeshes){let c=!0,d=a;for(;d;){if(!d.visible){c=!1;break}d=d.parent}c&&n.push(a)}const s=Wl.intersectObjects(n,!1);if(s.length>0){const o=s[0].object.userData.station;if(we.get(o)){Gd(o);return}}const r=Wl.intersectObjects(Qt.walkableMeshes,!1);if(r.length>0){const o=r[0].point;Fn({x:o.x,z:o.z},null)}}zi.addEventListener("pointerdown",i=>{if(!Oa.isDrawerOpen()){if(zi.setPointerCapture(i.pointerId),ri.set(i.pointerId,{x:i.clientX,y:i.clientY}),ri.size===1)ks={x:i.clientX,y:i.clientY},Cs={x:i.clientX,y:i.clientY},ho=!1;else if(ri.size===2){const t=[...ri.values()];hr=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y),ho=!0}}});zi.addEventListener("pointermove",i=>{if(ri.has(i.pointerId)){if(ri.set(i.pointerId,{x:i.clientX,y:i.clientY}),ri.size===2){const t=[...ri.values()],e=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y);hr>0&&(li*=hr/Math.max(10,e),uo()),hr=e;return}if(ks&&Cs){if(Math.hypot(i.clientX-ks.x,i.clientY-ks.y)>9&&(ho=!0),ho){const e=i.clientX-Cs.x,n=i.clientY-Cs.y,s=.024*li;Un.x-=e*s,Un.z-=n*s,uo()}Cs={x:i.clientX,y:i.clientY}}}});zi.addEventListener("pointerup",i=>{ri.delete(i.pointerId),ri.size===0&&(!ho&&ks&&$v(i.clientX,i.clientY),ks=null,Cs=null,hr=0)});zi.addEventListener("pointercancel",i=>{ri.delete(i.pointerId),ks=null,Cs=null,hr=0});zi.addEventListener("wheel",i=>{i.preventDefault(),li*=i.deltaY>0?1.07:.93,uo()},{passive:!1});window.addEventListener("resize",()=>{Tn.aspect=window.innerWidth/window.innerHeight,Tn.updateProjectionMatrix(),Ui.setSize(window.innerWidth,window.innerHeight)});const Kv={0:new ae(11708828),1:new ae(14143166),2:new ae(15590095)},jv={0:new ae(4871531),1:new ae(6581373),2:new ae(8156786)},Jv=new ae(16578282),Qv=new ae(14542576),ty=new ae(6190745),ey=new ae(16754773),ny=new ae(16743994),Yl=new ae,Lh=new ae;function pp(i,t,e){const n=Na({x:i,z:t});if(n==="yard")Yl.copy(kn?Qv:Jv).lerp(ty,vn);else{const o=Te[n];Yl.copy(Kv[o]).lerp(jv[o],vn)}let s=0,r=!1;for(const o of Qt.warmLights){if(o.light.intensity<=.05||o.light.parent&&!o.light.parent.visible||o.zone==="yard"!==(n==="yard"))continue;const c=i-o.light.position.x,d=t-o.light.position.z,u=c*c+d*d,h=Math.max(3.2,o.light.distance*.85);if(u<h*h){const f=Math.sqrt(u),g=Math.pow(1-f/h,1.5)*Math.min(1,o.light.intensity/3);o.zone==="kitchen"&&Te.kitchen===0&&g>s&&(r=!0),s=Math.min(.78,s+g*(.42+vn*.36))}}if(e.copy(Yl),s>.01){const o=r?ny:ey;e.lerp(o,s*.55),e.r=Math.min(1.08,e.r+s*.22),e.g=Math.min(1.02,e.g+s*.13),e.b=Math.min(.96,e.b+s*.04)}return n==="yard"?Zi.lerp(.78,.42,vn):Zi.lerp(.72,.48,vn)}function iy(i,t){return pp(i.x,i.z,t)}function ql(i,t){const e=pp(i.group.position.x,i.group.position.z,Lh);i.setLighting(Lh,e,t)}let kh=performance.now(),Wi=0;const $l=new ae;function mp(i){var D,k;requestAnimationFrame(mp);const t=(i-kh)/1e3,e=Math.min(.05,t);kh=i,Wi+=e,fp(e),cr.sync(os(le.id),ie.getBuildingTiers(le.id)),cr.update(Math.min(.4,Math.max(0,t)),Wi),vn+=((ys?1:0)-vn)*Math.min(1,e*3.8);const s=kn?Dv:rp;$l.copy(s).lerp(Iv,vn),Qe.background.copy($l),Qe.fog.color.copy($l),Nn.intensity=Zi.lerp(kn?1.45:1.55,.14,vn),Nn.color.setRGB(Zi.lerp(1,.48,vn),Zi.lerp(.9,.58,vn),Zi.lerp(.75,.85,vn)),op.intensity=Zi.lerp(.92,.21,vn),Qt.setNight(vn);const r=we.getActiveStationIds();Qt.setActiveStations(r);const o=r.has("stove"),a=r.has("workbench");for(const T of Qt.warmLights){const y=(!T.light.parent||T.light.parent.visible)&&Te[T.zone]>=T.minTier,I=1+Math.sin(Wi*7.5+T.light.position.x*2)*T.flicker*.25+Math.sin(Wi*13.2)*T.flicker*.12,W=T.zone==="kitchen"?Te.kitchen===0?.48:Te.kitchen===1?.54:.6:T.zone==="workshop"&&a?.55:.18,N=Zi.lerp(W,1.35,vn);let q=1;T.zone==="kitchen"&&o&&(q=Te.kitchen===0?1.48:1.25),T.zone==="workshop"&&a&&(q=1.38),T.light.intensity=y?T.baseIntensity*N*I*q:0}const c=We==="carry_store";if(Gl(qt,Gn,c?Ah*Vv:Ah,e,Ph()))qt.setAnim(c?"carry_box":hn==="carry_serve"?"carry":"walk");else if(Le)if(Te[Le.zone]>=Le.minTier)if(Nd(Le.id),we.reserve(Le.id,"player"),wt=Le,Le=null,qt.setFlipX(mh(wt)),qt.setAnim(ra(wt.verb,wh,{tier:Te[wt.zone],anchor:wt,craftCategory:Qn})),Ee(wt.id==="workbench"?We==="craft_chair"?"Snickrar en ny köksstol vid arbetsbänken...":rr[Qn].workToast:wt.activeToast(Te[wt.zone])),hn==="chop"&&wt.id==="counter")bs=3.4;else if(hn==="cook"&&wt.id==="stove")bs=3.8;else if(ii&&_n(wt.id))As=Bv,qt.setAnim("eat");else if(hn==="carry_serve"&&wt.id==="table_serve"){const T=ie.completeMealCook(Te.kitchen);Ai=!0,Qt.setMealServed(!0);const v=T.leveledUp?" · Matlagning NIVA UPP!":"";Ee(`Mat serverad! +${T.yieldMeals} Måltid (+28 XP)${v}`),Zv(),hn="served_pause",bs=1.1}else if((We==="craft"||We==="craft_chair")&&wt.id==="workbench")Rs=We==="craft_chair"?3.2:3.6;else if(We==="carry_store"&&wt.id==="hall_storage"){const T=ie.completeWorkbenchCraft("player",Te.workshop);Qt.setCraftStored(!1),qt.setAnim("place_box");const v=T.unlockedGear?` · Ny: ${T.unlockedGear}!`:"";Ee(`${rr[Qn].doneToast} +${T.virkeGain} Virke (+${rr[Qn].xp} XP)${v}`),We="stored_pause",Rs=Gv}else wt.id==="radio"?(Pi=sd,ur()):(wt.id==="well"||wt.id==="bed")&&(Fr=2.8);else Ee(Le.coldMessage),Le=null,wt=null,hn="none",qt.setAnim("idle");else if(wt)if(Te[wt.zone]>=wt.minTier){if(We==="stored_pause"&&wt.id==="hall_storage"?qt.setAnim("place_box"):qt.setAnim(ii&&_n(wt.id)?"eat":ra(wt.verb,wh,{tier:Te[wt.zone],anchor:wt,craftCategory:Qn})),ii&&_n(wt.id)&&(As-=e,As<=0&&qv()),wt.id==="radio"&&Pi>0&&(Pi-=e,ur(),Pi<=0&&Xv()),Fr>0&&(Fr-=e,Fr<=0&&wt)){const T=wt.id;if(T==="workbench"){const v=ie.completeWorkbenchCraft("player",Te.workshop),y=v.unlockedGear?` · Ny: ${v.unlockedGear}!`:"";Ee(`+${v.virkeGain} Virke (+24 Snickeri XP)${y}`)}else if(T==="well"){const v=ie.completeWellDraw("player",Te.yard);Ee(`+${v.waterGain} Vatten (+18 Överlevnad XP)`)}else if(T==="radio"){const v=ie.completeRadioScan("player");Ee(`Radiosignal #${v.signals} mottagen! (+25 Överlevnad XP)`)}else T==="bed"&&(ie.completeBedRest("player",Te.bedroom),Ee("Utvilad! +Energi & +Värme"));Fr=4.2}if(hn!=="none"&&(bs-=e,bs<=0))if(hn==="chop"){const T=we.get("stove");T&&(hn="cook",Fn(T.standPos,T,!0))}else if(hn==="cook"){const T=we.get("table_serve");T&&(hn="carry_serve",Fn(T.standPos,T,!0),Ee("Carrying hot stew to the kitchen table..."))}else hn==="served_pause"&&(we.releaseByOccupant("player"),wt=null,hn="none",qt.setAnim("idle"));if(We!=="none"&&(Rs-=e,Rs<=0))if(We==="craft"){const T=we.get("hall_storage");T&&(We="carry_store",Fn(T.standPos,T,!1,!0),Ee(rr[Qn].carryToast))}else if(We==="craft_chair"){const T=ie.completeChairCraft("player");We="none",we.releaseByOccupant("player"),wt=null,qt.setAnim("idle"),Mr();const v=T.craftedChairs===1?"table_seat_front_left":"table_seat_front_right",y=Qt.getSeatSurface(v);y&&ap(new F(y.seatCenter.x,y.seatTopY+.35,y.seatCenter.z));const I=T.leveledUp?" · Snickeri NIVÅ UPP!":"";Ee("Ny köksstol placerad framför bordet! ("+T.craftedChairs+"/"+T.maxChairs+" · +"+T.xp+" XP)"+I)}else We==="stored_pause"&&(Qt.setCraftStored(!0),we.releaseByOccupant("player"),wt=null,We="none",qt.setAnim("idle"))}else we.releaseByOccupant("player"),wt=null,hn="none",qt.setAnim("idle");else qt.setAnim("idle");{const T=we.get("workbench"),v=!!T&&Te[T.zone]>=T.minTier,y=(wt==null?void 0:wt.id)==="workbench"||(Le==null?void 0:Le.id)==="workbench",I=(pe==null?void 0:pe.id)==="workbench",W=(ti==null?void 0:ti.id)==="workbench",N=We==="craft"||We==="craft_chair",q=v&&!Oa.isDrawerOpen()&&(W||y||N);dr.setVisible(q),dr.setChairProgress(ie.getCraftedChairs(),Es,We==="craft_chair");const Z=y||N?Qn:I?Ol:Qn,J=(wt==null?void 0:wt.id)==="workbench"||(pe==null?void 0:pe.id)==="workbench";Qt.setCraftCategoryProps(Z,v&&J),Qt.setWorkbenchCrafting(v&&J),we.setCraftCategory(Z)}let u=null,h=2.45;for(const T of we.all()){if(_n(T.id)||T.id==="table_serve"||Te[T.zone]<T.minTier)continue;const v=Math.hypot(qt.group.position.x-T.standPos.x,qt.group.position.z-T.standPos.z);v<h&&(h=v,u=T)}if(ti=u,ti&&!wt?((ti.id==="counter"||ti.id==="stove")&&(ie.get().tableMealServed||Ai)?Xr.textContent="Mat står på bordet":Xr.textContent=ti.actionLabel(Te[ti.zone]),Xr.classList.remove("hidden")):Xr.classList.add("hidden"),Ln.length>0){const T=_n(ke==null?void 0:ke.id)?2.85:1.85;Gl(se,Ln,T,e),se.setAnim("walk")}else if(ke)if(_n(ke.id)&&((wt==null?void 0:wt.id)===ke.id||(Le==null?void 0:Le.id)===ke.id)){const T=Od({x:se.group.position.x,z:se.group.position.z},"erik");T?(ke=T,Ln=qi({x:se.group.position.x,z:se.group.position.z},T.standPos)):(ke=null,Ti=1.5)}else Te[ke.zone]>=ke.minTier&&we.reserve(ke.id,"erik")?(pe=ke,ke=null,se.setFlipX(mh(pe)),se.setAnim(ra(pe.verb,Eh,{tier:Te[pe.zone],anchor:pe,craftCategory:Ol})),_n(pe.id)?(Ti=9.5,Ee("Erik sat down to enjoy the warm stew!")):Ti=5.5+Math.random()*2.5):(ke=null,Ti=1.2);else if(se.setAnim(pe?ra(pe.verb,Eh,{tier:Te[pe.zone],anchor:pe,craftCategory:Ol}):"idle"),Ti-=e,Ti<=0){if(pe){if(_n(pe.id)&&(Ai||ie.get().tableMealServed)){const v=ii||_n(wt==null?void 0:wt.id)||_n(Le==null?void 0:Le.id),y=ie.eatTableMeal("erik",!v);v||(Ai=!1,Qt.setMealServed(!1)),Ee(`Erik åt upp grytan! +${y.hungerGain} Hunger, +${y.humorGain} Humör`)}else if(pe.id==="workbench"){const v=ie.completeWorkbenchCraft("erik",Te.workshop);Ee(`Erik snickrade: +${v.virkeGain} Virke`)}else if(pe.id==="well"){const v=ie.completeWellDraw("erik",Te.yard);Ee(`Erik hämtade vatten: +${v.waterGain} Vatten`)}we.releaseByOccupant("erik"),pe=null}const T=Math.random()<.72?we.pickNpcAnchor("erik",Te,Hv):null;T?(ke=T,Ln=qi({x:se.group.position.x,z:se.group.position.z},T.standPos)):(Ls=(Ls+1)%co.length,Ln=qi({x:se.group.position.x,z:se.group.position.z},co[Ls]),Ti=3+Math.random()*2.2)}We==="stored_pause"&&(wt==null?void 0:wt.id)==="hall_storage"?(qt.setAnim("place_box"),qt.setPlaybackRate(1),qt.getFrame()>=3&&Qt.setCraftStored(!0)):qt.setPlaybackRate(1),Qt.setStationOccupied("workbench",null);let f=!1,m=!1;for(const T of tp){const v=(wt==null?void 0:wt.id)===T&&Gn.length===0?{occupant:"player",variant:"eat"}:(pe==null?void 0:pe.id)===T&&Ln.length===0?{occupant:"erik",variant:"eat"}:null;Qt.setStationOccupied(T,v),(v==null?void 0:v.occupant)==="player"&&(f=!0),(v==null?void 0:v.occupant)==="erik"&&(m=!0)}const g=(wt==null?void 0:wt.id)==="radio"&&Gn.length===0&&Te.bedroom>=1?{occupant:"player",variant:"radio"}:null;Qt.setStationOccupied("radio",g),g&&(f=!0),ur(),qt.group.visible=!f,se.group.visible=!m;const _=Gn.length===0&&wt?Qt.getWorktopSurface(wt.id):null,x=Ln.length===0&&pe?Qt.getWorktopSurface(pe.id):null,p=(wt==null?void 0:wt.id)==="workbench"&&Gn.length===0,w=(pe==null?void 0:pe.id)==="workbench"&&Ln.length===0,A=We==="stored_pause"&&(wt==null?void 0:wt.id)==="hall_storage"&&Gn.length===0,b=((wt==null?void 0:wt.id)==="counter"||(wt==null?void 0:wt.id)==="stove")&&Gn.length===0;lh(qt,p||A||b),lh(se,w),_&&(p||A||(wt==null?void 0:wt.id)==="counter"||(wt==null?void 0:wt.id)==="stove")&&(qt.group.position.x=_.standPos.x,qt.group.position.z=_.standPos.z,qt.setFlipX(_.facingFlipX)),x&&w&&(se.group.position.x=x.standPos.x,se.group.position.z=x.standPos.z,se.setFlipX(x.facingFlipX));{const T=qt.group.position,v=se.group.position,y=v.x-T.x,I=v.z-T.z,W=Math.hypot(y,I);if(W>.001&&W<.72&&Gn.length===0&&Ln.length===0){const Z=(.72-W)*.5,J=y/W,it=I/W;pe?wt||(T.x-=J*Z,T.z-=it*Z):(v.x+=J*Z,v.z+=it*Z)}const N=lo({x:T.x,z:T.z},Ph());T.x=N.x,T.z=N.z;const q=lo({x:v.x,z:v.z});v.x=q.x,v.z=q.z}if(!f&&Gn.length===0&&(wt==null?void 0:wt.id)==="bed"?(qt.setAnim("sleep"),Qt.applyBedRest(qt,!0),Yr=!0):Yr&&(Qt.applyBedRest(qt,!1),Yr=!1,qt.group.position.y=Na({x:qt.group.position.x,z:qt.group.position.z})==="yard"?0:.28,qt.getAnim()==="sleep"&&qt.setAnim("idle")),Xl.length>0?(Gl(di,Xl,1.45,e),di.setAnim("walk")):(di.setAnim("idle"),Hl-=e,Hl<=0&&(Vl=(Vl+1)%Ch.length,Xl=qi({x:di.group.position.x,z:di.group.position.z},Ch[Vl]),Hl=2.8+Math.random()*3)),ql(qt,e),ql(se,e),ql(di,e),qt.update(e,Tn),se.update(e,Tn),di.update(e,Tn),Qt.updateStationStates(e,Tn,iy),Qt.updateProps(Wi,Tn),we.update(e,Wi,Te),window.__hd2dState={currentBaseId:le.id,currentBaseName:le.name,playerAnim:qt.getAnim(),playerFrame:qt.getFrame(),playerPos:{x:+qt.group.position.x.toFixed(2),z:+qt.group.position.z.toFixed(2)},playerWallViolation:dh({x:qt.group.position.x,z:qt.group.position.z}),erikPos:{x:+se.group.position.x.toFixed(2),z:+se.group.position.z.toFixed(2)},erikWallViolation:dh({x:se.group.position.x,z:se.group.position.z}),zoneTiers:{...Te},isNight:ys,workingStation:(wt==null?void 0:wt.id)??null,erikStation:(pe==null?void 0:pe.id)??null,erikAnim:se.getAnim(),mealStep:hn,mealServed:Ai,playerEatingMeal:ii,playerEatTimer:+As.toFixed(2),workshopStep:We,craftCategory:Qn,craftedChairs:ie.getCraftedChairs(),craftPickerVisible:dr.isVisible(),activeStations:[...r],stationStates:Qt.getStationStates(),playerVisible:qt.group.visible,erikVisible:se.group.visible,isTactical:ei,playerIconVisible:$i.group.visible,erikIconVisible:Ki.group.visible,playerBodyVisible:qt.group.visible&&(((D=qt.isBodyVisible)==null?void 0:D.call(qt))??!0),erikBodyVisible:se.group.visible&&(((k=se.isBodyVisible)==null?void 0:k.call(se))??!0),playerIconPos:{x:+$i.group.position.x.toFixed(2),z:+$i.group.position.z.toFixed(2)},erikIconPos:{x:+Ki.group.position.x.toFixed(2),z:+Ki.group.position.z.toFixed(2)},surfaces:Qt.getSurfacesSummary()},ei&&(Qt.sightConePivot.rotation.y=Math.PI*.85+Math.sin(Wi*.75)*.52),Or<.55){Or+=e;const T=Or/.55;ki.scale.setScalar(.6+T*1.45),ki.material.opacity=(1-T)*.85,Or>=.55&&(ki.visible=!1)}for(let T=va.length-1;T>=0;T--){const v=va[T];if(v.life+=e,v.life>=v.maxLife){Qe.remove(v.mesh),v.mesh.material.dispose(),va.splice(T,1);continue}v.vel.y-=4.2*e,v.mesh.position.addScaledVector(v.vel,e);const y=v.life/v.maxLife;v.mesh.scale.setScalar(1-y*.7),v.mesh.material.opacity=(1-y)*.9}if(kn){const T=Ud.attributes.position;for(let v=0;v<Ba;v++){let y=T.getY(v)-lp[v]*e,I=T.getX(v)+Math.sin(Wi*1.2+v)*.35*e;y<.1&&(y=13.5,I=(Math.random()-.5)*32),T.setXY(v,I,y)}T.needsUpdate=!0}zv(),Ui.render(Qe,Tn)}window.__hd2dScene=Qe;window.__hd2dGoToStation=i=>Gd(i);window.__hd2dStartMealFlow=()=>up();window.__hd2dProject=(i,t,e)=>{const n=new F(i,t,e).project(Tn),s=zi.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}};window.__hd2dStartWorkshopFlow=i=>Hd(i);window.__hd2dStartChairCraftFlow=()=>hp();window.__hd2dSetCraftedChairs=i=>{const t=ie.setCraftedChairs(i);return Mr(),t};window.__hd2dSetCraftCategory=i=>ep(i)?(Xd(i),!0):!1;window.__hd2dWalkPlayerTo=(i,t)=>Fn({x:i,z:t},null);window.__hd2dGameState=()=>ie.get();window.__hd2dOpenSheet=i=>Oa.open(i);window.__hd2dCloseSheet=()=>Oa.close();window.__hd2dAssignErik=i=>{const t=we.get(i);return!t||Te[t.zone]<t.minTier?!1:(we.releaseByOccupant("erik"),pe=null,ke=t,Ln=qi({x:se.group.position.x,z:se.group.position.z},t.standPos),!0)};const Kl=document.getElementById("btn-base-prev"),jl=document.getElementById("btn-base-next"),Di=document.getElementById("btn-base-picker"),Dh=document.getElementById("base-ico"),Ih=document.getElementById("base-idx"),zh=document.getElementById("base-name"),oi=document.getElementById("base-modal"),Jl=document.getElementById("base-modal-body"),Ql=document.getElementById("base-modal-close"),sy={kitchen:"Kök",wash_sauna:"Bastu",barn_workshop:"Verkstad",crop_field:"Åker",cow_pasture:"Kohage",horse_paddock:"Hästhage",garden_greenhouse:"Växthus",chicken_coop:"Hönsgård",well_water:"Brunn",root_cellar:"Jordkällare",latrine:"Kompost",generator:"Elverk",lookout:"Utkik",fence_gate:"Staket"};function ry(i){const e=os(le.id).outdoor,n=s=>({x:(s.minX+s.maxX)*.5,z:(s.minZ+s.maxZ)*.5});return i==="crop_field"&&e.cropField?n(e.cropField.bounds):i==="cow_pasture"&&e.cowPasture?n(e.cowPasture.bounds):i==="horse_paddock"&&e.horsePaddock?n(e.horsePaddock.bounds):i==="garden_greenhouse"&&e.gardenGreenhouse?n(e.gardenGreenhouse.bounds):i==="chicken_coop"&&e.chickenCoop?{x:e.chickenCoop.x,z:e.chickenCoop.z}:i==="wash_sauna"&&e.sauna?{x:e.sauna.x,z:e.sauna.z}:i==="latrine"&&e.latrine?{x:e.latrine.x,z:e.latrine.z}:i==="root_cellar"&&e.rootCellar?{x:e.rootCellar.x,z:e.rootCellar.z}:i==="well_water"?{x:e.well.x,z:e.well.z}:i==="generator"?{x:e.generator.x,z:e.generator.z}:i==="lookout"&&e.lookout?{x:e.lookout.x,z:e.lookout.z}:i==="fence_gate"?{x:e.frontFence.gateX,z:e.frontFence.z}:i==="kitchen"?{x:Qt.zoneCenters.kitchen.x,z:Qt.zoneCenters.kitchen.z}:i==="barn_workshop"?{x:Qt.zoneCenters.workshop.x,z:Qt.zoneCenters.workshop.z}:i==="wash_sauna"?{x:Qt.zoneCenters.kitchen.x,z:Qt.zoneCenters.kitchen.z}:{x:0,z:0}}function Wd(){const i=le.id,t=window.innerWidth<520;i==="house_3_veranda"?(Un.set(2.4,.4,3),li=t?2.15:1.92):i==="farm_1_courtyard"||i==="farm_2_hillside"||i==="farm_3_stream"?(Un.set(.6,.4,1.2),li=t?3.15:2.72):(Un.set(0,0,0),li=t?1.78:1.48),uo()}function Xa(){const i=document.getElementById("bldg-scroll");if(!i)return;const t=os(le.id),e=ie.getBuildingTiers(le.id);i.innerHTML=Cd(t).map(n=>{const s=e[n.key]??0,r=s===0?"Av":"T"+s,o=sy[n.key]??n.label;return`<div class="bldg-pill" data-tier="${s}" data-bldg-pill="${n.key}">
      <button class="bldg-step" type="button" data-bldg-step="${n.key}" data-dir="-1" aria-label="Sänk ${o}" ${s<=0?"disabled":""}>−</button>
      <button class="bldg-focus" type="button" data-bldg-focus="${n.key}" title="${n.label}">
        <span class="bldg-ico">${n.icon}</span>
        <span class="bldg-name">${o}</span>
        <span class="bldg-badge">${r}</span>
      </button>
      <button class="bldg-step" type="button" data-bldg-step="${n.key}" data-dir="1" aria-label="Höj ${o}" ${s>=n.maxTier?"disabled":""}>+</button>
    </div>`}).join("")}function gp(){Dh&&(Dh.textContent=le.icon),Ih&&(Ih.textContent=`${le.index}/9`),zh&&(zh.textContent=le.name);const i=document.querySelector('.upg-btn[data-zone="yard"] .upg-name');i&&(i.textContent=le.yardButtonLabel??"Yard"),Xa()}function oy(){Jl&&(Jl.innerHTML=F_.map(i=>{const t=i.bases.map(e=>{const n=e.id===le.id,s=n?'<span class="base-badge active">Aktiv</span>':e.ready?'<span class="base-badge ready">Redo</span>':'<span class="base-badge soon">Kommer snart</span>';return`<button class="base-item${n?" active":""}" type="button" data-base-id="${e.id}"${e.ready?"":" disabled"}>
          <span class="base-item-ico">${e.icon}</span>
          <span class="base-item-main">
            <span class="base-item-row">
              <span class="base-item-name">${e.index}. ${e.name}</span>
              ${s}
            </span>
            <span class="base-item-tag">${e.tagline}</span>
          </span>
        </button>`}).join("");return`<section class="base-group">
      <div class="base-group-head">
        <span class="base-group-title">${i.label}</span>
        <span class="base-group-region">${i.region}</span>
      </div>
      <div class="base-list">${t}</div>
    </section>`}).join(""),Jl.querySelectorAll(".base-item[data-base-id]").forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.baseId;t&&(Va(t),Ha())})}))}function ay(){oi&&(oy(),oi.classList.remove("hidden"),Di==null||Di.setAttribute("aria-expanded","true"))}function Ha(){oi&&(oi.classList.add("hidden"),Di==null||Di.setAttribute("aria-expanded","false"))}function Va(i){const t=ao(i);if(!t.ready)return!1;if(t.id===le.id)return!0;Yr&&(Qt.applyBedRest(qt,!1,"bed"),Yr=!1),Gn=[],Le=null,wt=null,hn="none",ii=!1,Pi=0,ur(),We="none",dr.setVisible(!1),Ln=[],ke=null,pe=null,Ti=1.8,we.clear(),Qe.remove(Qt.root),Qt.dispose(),le=t,ie.setBaseId(le.id),le.mirrorX,co=[...le.spawns.erikSpots],Ls=0,Qt=Qf(vo,Us,le.id,ie.getBuildingTiers(le.id),ie.getFlexRooms(le.id)),Qe.add(Qt.root);for(const e of Qt.anchors)we.register(e);for(const e of["kitchen","workshop","bedroom","yard"])Qt.setZoneTier(e,Te[e]);return Qt.setSnow(kn),Qt.setNight(vn),Qt.tacticalGroup.visible=ei,Qt.setCraftedChairs(ie.getCraftedChairs()),Qt.setMealServed(ie.get().tableMealServed),qt.group.visible=!0,qt.setAnim("idle"),qt.group.position.set(le.spawns.player.x,.28,le.spawns.player.z),se.group.visible=!0,se.setAnim("idle"),se.group.position.set(le.spawns.erik.x,0,le.spawns.erik.z),di.group.position.set(le.spawns.cat.x,.28,le.spawns.cat.z),Wd(),gp(),Ee(`${le.icon} Bytte bas till ${le.name}`),!0}Kl==null||Kl.addEventListener("click",i=>{i.stopPropagation(),Va(Wf(le.id,-1).id)});jl==null||jl.addEventListener("click",i=>{i.stopPropagation(),Va(Wf(le.id,1).id)});Di==null||Di.addEventListener("click",i=>{i.stopPropagation(),oi!=null&&oi.classList.contains("hidden")?ay():Ha()});Ql==null||Ql.addEventListener("click",()=>Ha());oi==null||oi.addEventListener("click",i=>{i.target===oi&&Ha()});gp();window.__hd2dSwitchBase=i=>Va(i);window.__hd2dAnimals=()=>({list:cr.snapshot(),simTime:cr.simTime,updates:cr.updates});const tc=document.getElementById("btn-buildings"),Zn=document.getElementById("buildings-modal"),Uh=document.getElementById("buildings-modal-title"),nr=document.getElementById("buildings-modal-body"),ec=document.getElementById("buildings-modal-close");function Zd(){we.clear();for(const i of Qt.anchors)we.register(i)}function rd(i,t,e){const n=ie.setFlexRoom(i,{role:t,tier:e},le.id);Qt.setFlexRoom(i,n.role,n.tier),Zd();const s=z_(n.role),o=os(le.id).rooms.find(a=>a.id===i);Ee(`🧩 ${(o==null?void 0:o.label)??i}: ${s.icon} ${s.label} (T${n.tier})`),Ga()}function Yd(i,t){const e=ie.setBuildingTier(i,t,le.id);Qt.setBuildingTier(i,e),Zd();const n=Wn.find(r=>r.key===i),s=(n==null?void 0:n.tierLabels[e])??"T"+e;Ee(`${(n==null?void 0:n.icon)??"🧱"} ${(n==null?void 0:n.label)??i}: ${s}`),Ga(),Xa()}function xp(i){ie.setAllBuildingTiers(i,le.id);for(const t of["kitchen","workshop","bedroom","yard"])Te[t]=i;Qt.setAllBuildingTiers(i),Zd(),Ee(i===0?"🧱 Alla byggnader & flexrum satta till Bas":`🧱 Alla byggnader & flexrum satta till T${i}`),Ga(),Xa()}function Ga(){if(!nr)return;const i=os(le.id);Uh&&(Uh.textContent=`Byggnader & Flexrum · ${le.name}`);const t=i.rooms.filter(o=>o.kind==="flex"),e=ie.getFlexRooms(le.id),n=ie.getBuildingTiers(le.id),s=t.map(o=>{const a=e[o.id]??{role:o.defaultRole,tier:2},c=qc.map(h=>`<button class="flex-role-pill${h.role===a.role?" active":""}" type="button" data-flex-room="${o.id}" data-flex-role="${h.role}">${h.icon} ${h.shortLabel}</button>`).join(""),d=a.tier===2?"t2":a.tier===1?"t1":"",u=a.tier===0?"Bas":"T"+a.tier;return`<div class="flex-room-card">
      <div class="flex-room-head">
        <span class="flex-room-name">🧩 ${o.label}</span>
        <button class="tier-pill ${d}" type="button" data-flex-tier-room="${o.id}" title="Byt tier (Bas → T1 → T2)">${u} ↻</button>
      </div>
      <div class="flex-role-pills">${c}</div>
    </div>`}).join(""),r=Cd(i).map(o=>{const a=n[o.key]??0,c=a===2?"t2":a===1?"t1":"",d=o.tierLabels[a]??"T"+a;return`<button class="bldg-row" type="button" data-bldg-key="${o.key}">
      <span class="bldg-row-left"><span>${o.icon}</span><span>${o.label}</span></span>
      <span class="tier-pill ${c}">${d}</span>
    </button>`}).join("");nr.innerHTML=`
    <div class="bldg-shortcuts">
      <button class="bldg-shortcut-btn" type="button" data-all-tier="0">Alla Bas</button>
      <button class="bldg-shortcut-btn" type="button" data-all-tier="1">Alla T1</button>
      <button class="bldg-shortcut-btn primary" type="button" data-all-tier="2">Alla T2</button>
    </div>
    <div class="bldg-sec-title">Flexrum (välj funktion &amp; tier)</div>
    ${s}
    <div class="bldg-sec-title">Byggnader &amp; Utestationer (tryck för Bas → T1 → T2)</div>
    <div class="bldg-grid">${r}</div>
  `,nr.querySelectorAll("[data-all-tier]").forEach(o=>{o.addEventListener("click",()=>{const a=Number(o.dataset.allTier);xp(a)})}),nr.querySelectorAll("[data-flex-room][data-flex-role]").forEach(o=>{o.addEventListener("click",()=>{rd(o.dataset.flexRoom,o.dataset.flexRole)})}),nr.querySelectorAll("[data-flex-tier-room]").forEach(o=>{o.addEventListener("click",()=>{const a=o.dataset.flexTierRoom,c=ie.getFlexRoom(a,le.id),d=(c.tier+1)%3;rd(a,c.role,d)})}),nr.querySelectorAll("[data-bldg-key]").forEach(o=>{o.addEventListener("click",()=>{const a=o.dataset.bldgKey,c=Wn.find(f=>f.key===a),d=ie.getBuildingTier(a,le.id),u=c?c.maxTier:2,h=(d+1)%(u+1);Yd(a,h)})})}function _p(){Zn&&(Ga(),Zn.classList.remove("hidden"))}function Wa(){Zn==null||Zn.classList.add("hidden")}tc==null||tc.addEventListener("click",i=>{i.stopPropagation(),Zn!=null&&Zn.classList.contains("hidden")?_p():Wa()});ec==null||ec.addEventListener("click",()=>Wa());Zn==null||Zn.addEventListener("click",i=>{i.target===Zn&&Wa()});var Nh;(Nh=document.getElementById("bldg-scroll"))==null||Nh.addEventListener("click",i=>{const t=i.target.closest("button");if(!t)return;const e=t.getAttribute("data-bldg-focus");if(e){const s=ry(e);Un.set(s.x,.4,s.z),li=Math.min(li,window.innerWidth<520?1.35:1.15),uo();return}const n=t.getAttribute("data-bldg-step");if(n){const s=Number(t.getAttribute("data-dir")||"0"),r=Wn.find(c=>c.key===n),o=ie.getBuildingTier(n,le.id),a=Math.max(0,Math.min((r==null?void 0:r.maxTier)??2,o+s));a!==o&&Yd(n,a)}});var Bh;(Bh=document.getElementById("btn-overview"))==null||Bh.addEventListener("click",()=>Wd());Xa();Wd();window.__hd2dSetFlexRoom=(i,t,e)=>rd(i,t,e);window.__hd2dSetBuildingTier=(i,t)=>Yd(i,t);window.__hd2dSetAllBuildingTiers=i=>xp(i);window.__hd2dOpenBuildings=()=>_p();window.__hd2dCloseBuildings=()=>Wa();fp(1);requestAnimationFrame(mp);{const i=document.querySelector(".top-bar"),t=document.getElementById("res-bar"),e=document.getElementById("hint"),n=document.getElementById("toast"),s=()=>{if(!(!i||!t||!e||!n))if(window.matchMedia("(max-width: 640px)").matches){const o=i.getBoundingClientRect().bottom+6;t.style.top=o+"px";const a=t.getBoundingClientRect().bottom+6;e.style.top=a+"px",n.style.top=a+"px"}else t.style.removeProperty("top"),e.style.removeProperty("top"),n.style.removeProperty("top")},r=new ResizeObserver(s);i&&r.observe(i),t&&r.observe(t),window.addEventListener("resize",s),s()}const Fh={player:0,erik:0};async function qr(i){const t=++Fh[i],e=ie.getLoadout(i),n=i==="erik"?se:qt;if(!(n instanceof Ua))return;const s={};await Promise.all(_v(i).map(async r=>{const o=await yv({baseId:i,loadout:e,pose:r.pose});s[r.pose]=o})),t===Fh[i]&&n.replaceStripTextures(s)}let nc="player";function ly(i){const t={top:"winter-coat",bottom:"wool-trousers",boots:"winter-boots",head:"fur-hat",gear:i==="player"?"player-starter-pack":null},e={top:"rain-jacket",bottom:"work-trousers",boots:"rubber-boots",head:"cap",gear:i==="player"?"hiking-pack":null};return[{id:"starter",label:"Startkläder",loadout:Pa(i)},{id:"underwear",label:"Underkläder (ta av allt)",loadout:uv()},{id:"winter",label:"Vinter",loadout:t},{id:"rain",label:"Regn & Arbete",loadout:e}]}function cy(i,t){return i.top===t.top&&i.bottom===t.bottom&&i.boots===t.boots&&i.head===t.head&&i.gear===t.gear}function Hr(){const i=document.getElementById("wardrobe-body");if(!i)return;const t=nc,e=ie.getLoadout(t),n=hv(e),s=[{slot:"top",label:"Överdel"},{slot:"bottom",label:"Byxor"},{slot:"boots",label:"Skor"},{slot:"head",label:"Huvudbonad"},{slot:"gear",label:"Ryggsäck / Utrustning"}];i.innerHTML="";const r=document.createElement("div");r.className="wardrobe-tabs";for(const[c,d]of[["player","Spelare"],["erik","Erik"]]){const u=document.createElement("button");u.type="button",u.textContent=d,u.dataset.wardrobeWho=c,u.setAttribute("aria-pressed",nc===c?"true":"false"),u.addEventListener("click",()=>{nc=c,Hr()}),r.appendChild(u)}i.appendChild(r);const o=document.createElement("div");o.className="wardrobe-presets";for(const c of ly(t)){const d=document.createElement("button");d.type="button",d.textContent=c.label,d.dataset.preset=c.id,d.setAttribute("aria-pressed",cy(e,c.loadout)?"true":"false"),d.addEventListener("click",()=>{ie.setLoadout(t,c.loadout),qr(t),Hr()}),o.appendChild(d)}i.appendChild(o);const a=document.createElement("div");a.className="wardrobe-stats",a.innerHTML="<span>Köldtålighet "+n.warmth+"</span><span>Ork +"+n.staminaBonus+"</span><span>Bärförmåga +"+n.carryBonus+"</span>",i.appendChild(a);for(const{slot:c,label:d}of s){const u=document.createElement("div");u.className="wardrobe-slot";const h=document.createElement("h3");h.textContent=d,u.appendChild(h);const f=document.createElement("div");f.className="wardrobe-options";const m=document.createElement("button");m.type="button",m.textContent="Ingen (underkläder)",m.dataset.slot=c,m.dataset.item="",m.setAttribute("aria-pressed",e[c]?"false":"true"),m.addEventListener("click",()=>{const g=ie.getLoadout(t);g[c]=null,ie.setLoadout(t,g),qr(t),Hr()}),f.appendChild(m);for(const g of Object.values(Ps)){if(g.slot!==c||!g.characters.includes(t))continue;const _=document.createElement("button");_.type="button",_.textContent=g.icon+" "+g.name,_.dataset.slot=c,_.dataset.item=g.id,_.setAttribute("aria-pressed",e[c]===g.id?"true":"false"),_.addEventListener("click",()=>{const x=ie.getLoadout(t);x[c]=g.id,ie.setLoadout(t,x),qr(t),Hr()}),f.appendChild(_)}u.appendChild(f),i.appendChild(u)}}function qd(i){const t=document.getElementById("wardrobe-modal"),e=document.getElementById("btn-wardrobe");t&&(t.classList.toggle("hidden",!i),e==null||e.setAttribute("aria-expanded",i?"true":"false"),i&&Hr())}var Oh;(Oh=document.getElementById("btn-wardrobe"))==null||Oh.addEventListener("click",()=>{const i=document.getElementById("wardrobe-modal");qd(!!(i!=null&&i.classList.contains("hidden")))});var Xh;(Xh=document.getElementById("wardrobe-close"))==null||Xh.addEventListener("click",()=>qd(!1));var Hh;(Hh=document.getElementById("wardrobe-modal"))==null||Hh.addEventListener("click",i=>{i.target===i.currentTarget&&qd(!1)});bv().then(()=>Promise.all([qr("player"),qr("erik")])).catch(i=>console.warn("Klädlager kunde inte laddas",i));
