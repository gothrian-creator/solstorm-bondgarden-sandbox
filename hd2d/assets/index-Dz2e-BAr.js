var xp=Object.defineProperty;var Mp=(i,t,e)=>t in i?xp(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var ee=(i,t,e)=>Mp(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qc="175",yp=0,Xh=1,Sp=2,yu=1,Su=2,Ti=3,es=0,In=1,En=2,Qi=0,gr=1,ya=2,Yh=3,qh=4,bp=5,Ms=100,Ep=101,wp=102,Tp=103,Ap=104,Rp=200,Cp=201,Pp=202,Lp=203,Jl=204,jl=205,Dp=206,Ip=207,Up=208,Np=209,Fp=210,Op=211,Bp=212,zp=213,kp=214,Ql=0,tc=1,ec=2,yr=3,nc=4,ic=5,sc=6,rc=7,bu=0,Hp=1,Gp=2,ts=0,Vp=1,Wp=2,Xp=3,Eu=4,Yp=5,qp=6,Zp=7,wu=300,Sr=301,br=302,oc=303,ac=304,Ia=306,Cs=1e3,ni=1001,lc=1002,ri=1003,$p=1004,To=1005,pn=1006,$a=1007,Es=1008,Ni=1009,Tu=1010,Au=1011,io=1012,Zc=1013,Ps=1014,Pi=1015,mo=1016,$c=1017,Kc=1018,so=1020,Ru=35902,Cu=1021,Pu=1022,ii=1023,Lu=1024,Du=1025,ro=1026,oo=1027,Iu=1028,Jc=1029,Uu=1030,jc=1031,Qc=1033,ua=33776,fa=33777,pa=33778,ma=33779,cc=35840,hc=35841,dc=35842,uc=35843,fc=36196,pc=37492,mc=37496,gc=37808,_c=37809,vc=37810,xc=37811,Mc=37812,yc=37813,Sc=37814,bc=37815,Ec=37816,wc=37817,Tc=37818,Ac=37819,Rc=37820,Cc=37821,ga=36492,Pc=36494,Lc=36495,Nu=36283,Dc=36284,Ic=36285,Uc=36286,Kp=3200,Jp=3201,Fu=0,jp=1,$i="",Ye="srgb",Er="srgb-linear",Sa="linear",Ve="srgb",Ys=7680,Zh=519,Qp=512,t0=513,e0=514,Ou=515,n0=516,i0=517,s0=518,r0=519,Nc=35044,$h="300 es",Li=2e3,ba=2001;class Rr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Kh=1234567;const _r=Math.PI/180,ao=180/Math.PI;function ui(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function Se(i,t,e){return Math.max(t,Math.min(e,i))}function th(i,t){return(i%t+t)%t}function o0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function a0(i,t,e){return i!==t?(e-i)/(t-i):0}function Qr(i,t,e){return(1-e)*i+e*t}function l0(i,t,e,n){return Qr(i,t,1-Math.exp(-e*n))}function c0(i,t=1){return t-Math.abs(th(i,t*2)-t)}function h0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function d0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function u0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function f0(i,t){return i+Math.random()*(t-i)}function p0(i){return i*(.5-Math.random())}function m0(i){i!==void 0&&(Kh=i);let t=Kh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function g0(i){return i*_r}function _0(i){return i*ao}function v0(i){return(i&i-1)===0&&i!==0}function x0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function M0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function y0(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),m=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*_,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*_,a*c);break;case"ZYZ":i.set(l*_,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ei(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ge(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const qi={DEG2RAD:_r,RAD2DEG:ao,generateUUID:ui,clamp:Se,euclideanModulo:th,mapLinear:o0,inverseLerp:a0,lerp:Qr,damp:l0,pingpong:c0,smoothstep:h0,smootherstep:d0,randInt:u0,randFloat:f0,randFloatSpread:p0,seededRandom:m0,degToRad:g0,radToDeg:_0,isPowerOfTwo:v0,ceilPowerOfTwo:x0,floorPowerOfTwo:M0,setQuaternionFromProperEuler:y0,normalize:Ge,denormalize:ei};class Bt{constructor(t=0,e=0){Bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _e{constructor(t,e,n,s,r,o,a,l,c){_e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],m=n[5],_=n[8],x=s[0],g=s[3],p=s[6],R=s[1],A=s[4],y=s[7],F=s[2],D=s[5],T=s[8];return r[0]=o*x+a*R+l*F,r[3]=o*g+a*A+l*D,r[6]=o*p+a*y+l*T,r[1]=c*x+h*R+d*F,r[4]=c*g+h*A+d*D,r[7]=c*p+h*y+d*T,r[2]=f*x+m*R+_*F,r[5]=f*g+m*A+_*D,r[8]=f*p+m*y+_*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,m=c*r-o*l,_=e*d+n*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return t[0]=d*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ka.makeScale(t,e)),this}rotate(t){return this.premultiply(Ka.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ka=new _e;function Bu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function S0(){const i=lo("canvas");return i.style.display="block",i}const Jh={};function _a(i){i in Jh||(Jh[i]=!0,console.warn(i))}function b0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function E0(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function w0(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const jh=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qh=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T0(){const i={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ve&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ve&&(s.r=vr(s.r),s.g=vr(s.g),s.b=vr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?Sa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Er]:{primaries:t,whitePoint:n,transfer:Sa,toXYZ:jh,fromXYZ:Qh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ye},outputColorSpaceConfig:{drawingBufferColorSpace:Ye}},[Ye]:{primaries:t,whitePoint:n,transfer:Ve,toXYZ:jh,fromXYZ:Qh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ye}}}),i}const Oe=T0();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let qs;class A0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{qs===void 0&&(qs=lo("canvas")),qs.width=t.width,qs.height=t.height;const s=qs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=qs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=lo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let R0=0;class eh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:R0++}),this.uuid=ui(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ja(s[o].image)):r.push(Ja(s[o]))}else r=Ja(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?A0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let C0=0;class wn extends Rr{constructor(t=wn.DEFAULT_IMAGE,e=wn.DEFAULT_MAPPING,n=ni,s=ni,r=pn,o=Es,a=ii,l=Ni,c=wn.DEFAULT_ANISOTROPY,h=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C0++}),this.uuid=ui(),this.name="",this.source=new eh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Cs:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case lc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Cs:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case lc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=wu;wn.DEFAULT_ANISOTROPY=1;class We{constructor(t=0,e=0,n=0,s=1){We.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],m=l[5],_=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(_+g)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const A=(c+1)/2,y=(m+1)/2,F=(p+1)/2,D=(h+f)/4,T=(d+x)/4,P=(_+g)/4;return A>y&&A>F?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=D/n,r=T/n):y>F?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=D/s,r=P/s):F<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),n=T/r,s=P/r),this.set(n,s,r,e),this}let R=Math.sqrt((g-_)*(g-_)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(R)<.001&&(R=1),this.x=(g-_)/R,this.y=(d-x)/R,this.z=(f-h)/R,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class P0 extends Rr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new wn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new eh(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ls extends P0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class zu extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ri,this.minFilter=ri,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class L0 extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ri,this.minFilter=ri,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class go{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const f=r[o+0],m=r[o+1],_=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=_,t[e+3]=x;return}if(d!==x||l!==f||c!==m||h!==_){let g=1-a;const p=l*f+c*m+h*_+d*x,R=p>=0?1:-1,A=1-p*p;if(A>Number.EPSILON){const F=Math.sqrt(A),D=Math.atan2(F,p*R);g=Math.sin(g*D)/F,a=Math.sin(a*D)/F}const y=a*R;if(l=l*g+f*y,c=c*g+m*y,h=h*g+_*y,d=d*g+x*y,g===1-a){const F=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=F,c*=F,h*=F,d*=F}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],m=r[o+2],_=r[o+3];return t[e]=a*_+h*d+l*m-c*f,t[e+1]=l*_+h*f+c*d-a*m,t[e+2]=c*_+h*m+a*f-l*d,t[e+3]=h*_-a*d-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),m=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*m*_,this._y=c*m*d-f*h*_,this._z=c*h*_+f*m*d,this._w=c*h*d-f*m*_;break;case"YXZ":this._x=f*h*d+c*m*_,this._y=c*m*d-f*h*_,this._z=c*h*_-f*m*d,this._w=c*h*d+f*m*_;break;case"ZXY":this._x=f*h*d-c*m*_,this._y=c*m*d+f*h*_,this._z=c*h*_+f*m*d,this._w=c*h*d-f*m*_;break;case"ZYX":this._x=f*h*d-c*m*_,this._y=c*m*d+f*h*_,this._z=c*h*_-f*m*d,this._w=c*h*d+f*m*_;break;case"YZX":this._x=f*h*d+c*m*_,this._y=c*m*d+f*h*_,this._z=c*h*_-f*m*d,this._w=c*h*d-f*m*_;break;case"XZY":this._x=f*h*d-c*m*_,this._y=c*m*d-f*h*_,this._z=c*h*_+f*m*d,this._w=c*h*d+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>d){const m=2*Math.sqrt(1+n-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>d){const m=2*Math.sqrt(1+a-n-d);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(td.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(td.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ja.copy(this).projectOnVector(t),this.sub(ja)}reflect(t){return this.sub(ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ja=new I,td=new go;class Cr{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Or),Ro.subVectors(this.max,Or),Zs.subVectors(t.a,Or),$s.subVectors(t.b,Or),Ks.subVectors(t.c,Or),zi.subVectors($s,Zs),ki.subVectors(Ks,$s),hs.subVectors(Zs,Ks);let e=[0,-zi.z,zi.y,0,-ki.z,ki.y,0,-hs.z,hs.y,zi.z,0,-zi.x,ki.z,0,-ki.x,hs.z,0,-hs.x,-zi.y,zi.x,0,-ki.y,ki.x,0,-hs.y,hs.x,0];return!Qa(e,Zs,$s,Ks,Ro)||(e=[1,0,0,0,1,0,0,0,1],!Qa(e,Zs,$s,Ks,Ro))?!1:(Co.crossVectors(zi,ki),e=[Co.x,Co.y,Co.z],Qa(e,Zs,$s,Ks,Ro))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const yi=[new I,new I,new I,new I,new I,new I,new I,new I],$n=new I,Ao=new Cr,Zs=new I,$s=new I,Ks=new I,zi=new I,ki=new I,hs=new I,Or=new I,Ro=new I,Co=new I,ds=new I;function Qa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ds.fromArray(i,r);const a=s.x*Math.abs(ds.x)+s.y*Math.abs(ds.y)+s.z*Math.abs(ds.z),l=t.dot(ds),c=e.dot(ds),h=n.dot(ds);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const D0=new Cr,Br=new I,tl=new I;class _o{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):D0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Br.subVectors(t,this.center);const e=Br.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Br,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Br.copy(t.center).add(tl)),this.expandByPoint(Br.copy(t.center).sub(tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Si=new I,el=new I,Po=new I,Hi=new I,nl=new I,Lo=new I,il=new I;class Ua{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){el.copy(t).add(e).multiplyScalar(.5),Po.copy(e).sub(t).normalize(),Hi.copy(this.origin).sub(el);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Po),a=Hi.dot(this.direction),l=-Hi.dot(Po),c=Hi.lengthSq(),h=Math.abs(1-o*o);let d,f,m,_;if(h>0)if(d=o*l-a,f=o*a-l,_=r*h,d>=0)if(f>=-_)if(f<=_){const x=1/h;d*=x,f*=x,m=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(el).addScaledVector(Po,f),m}intersectSphere(t,e){Si.subVectors(t.center,this.origin);const n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,n,s,r){nl.subVectors(e,t),Lo.subVectors(n,t),il.crossVectors(nl,Lo);let o=this.direction.dot(il),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hi.subVectors(this.origin,t);const l=a*this.direction.dot(Lo.crossVectors(Hi,Lo));if(l<0)return null;const c=a*this.direction.dot(nl.cross(Hi));if(c<0||l+c>o)return null;const h=-a*Hi.dot(il);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xe{constructor(t,e,n,s,r,o,a,l,c,h,d,f,m,_,x,g){Xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,f,m,_,x,g)}set(t,e,n,s,r,o,a,l,c,h,d,f,m,_,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=m,p[7]=_,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Js.setFromMatrixColumn(t,0).length(),r=1/Js.setFromMatrixColumn(t,1).length(),o=1/Js.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=o*h,m=o*d,_=a*h,x=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+_*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=_+m*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,m=l*d,_=c*h,x=c*d;e[0]=f+x*a,e[4]=_*a-m,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=m*a-_,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,m=l*d,_=c*h,x=c*d;e[0]=f-x*a,e[4]=-o*d,e[8]=_+m*a,e[1]=m+_*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,m=o*d,_=a*h,x=a*d;e[0]=l*h,e[4]=_*c-m,e[8]=f*c+x,e[1]=l*d,e[5]=x*c+f,e[9]=m*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,m=o*c,_=a*l,x=a*c;e[0]=l*h,e[4]=x-f*d,e[8]=_*d+m,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*d+_,e[10]=f-x*d}else if(t.order==="XZY"){const f=o*l,m=o*c,_=a*l,x=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+x,e[5]=o*h,e[9]=m*d-_,e[2]=_*d-m,e[6]=a*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(I0,t,U0)}lookAt(t,e,n){const s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Gi.crossVectors(n,Nn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Gi.crossVectors(n,Nn)),Gi.normalize(),Do.crossVectors(Nn,Gi),s[0]=Gi.x,s[4]=Do.x,s[8]=Nn.x,s[1]=Gi.y,s[5]=Do.y,s[9]=Nn.y,s[2]=Gi.z,s[6]=Do.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],m=n[13],_=n[2],x=n[6],g=n[10],p=n[14],R=n[3],A=n[7],y=n[11],F=n[15],D=s[0],T=s[4],P=s[8],w=s[12],b=s[1],N=s[5],$=s[9],Y=s[13],nt=s[2],ct=s[6],st=s[10],pt=s[14],et=s[3],Rt=s[7],zt=s[11],Jt=s[15];return r[0]=o*D+a*b+l*nt+c*et,r[4]=o*T+a*N+l*ct+c*Rt,r[8]=o*P+a*$+l*st+c*zt,r[12]=o*w+a*Y+l*pt+c*Jt,r[1]=h*D+d*b+f*nt+m*et,r[5]=h*T+d*N+f*ct+m*Rt,r[9]=h*P+d*$+f*st+m*zt,r[13]=h*w+d*Y+f*pt+m*Jt,r[2]=_*D+x*b+g*nt+p*et,r[6]=_*T+x*N+g*ct+p*Rt,r[10]=_*P+x*$+g*st+p*zt,r[14]=_*w+x*Y+g*pt+p*Jt,r[3]=R*D+A*b+y*nt+F*et,r[7]=R*T+A*N+y*ct+F*Rt,r[11]=R*P+A*$+y*st+F*zt,r[15]=R*w+A*Y+y*pt+F*Jt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],m=t[14],_=t[3],x=t[7],g=t[11],p=t[15];return _*(+r*l*d-s*c*d-r*a*f+n*c*f+s*a*m-n*l*m)+x*(+e*l*m-e*c*f+r*o*f-s*o*m+s*c*h-r*l*h)+g*(+e*c*d-e*a*m-r*o*d+n*o*m+r*a*h-n*c*h)+p*(-s*a*h-e*l*d+e*a*f+s*o*d-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],m=t[11],_=t[12],x=t[13],g=t[14],p=t[15],R=d*g*c-x*f*c+x*l*m-a*g*m-d*l*p+a*f*p,A=_*f*c-h*g*c-_*l*m+o*g*m+h*l*p-o*f*p,y=h*x*c-_*d*c+_*a*m-o*x*m-h*a*p+o*d*p,F=_*d*l-h*x*l-_*a*f+o*x*f+h*a*g-o*d*g,D=e*R+n*A+s*y+r*F;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/D;return t[0]=R*T,t[1]=(x*f*r-d*g*r-x*s*m+n*g*m+d*s*p-n*f*p)*T,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*T,t[3]=(d*l*r-a*f*r-d*s*c+n*f*c+a*s*m-n*l*m)*T,t[4]=A*T,t[5]=(h*g*r-_*f*r+_*s*m-e*g*m-h*s*p+e*f*p)*T,t[6]=(_*l*r-o*g*r-_*s*c+e*g*c+o*s*p-e*l*p)*T,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*m+e*l*m)*T,t[8]=y*T,t[9]=(_*d*r-h*x*r-_*n*m+e*x*m+h*n*p-e*d*p)*T,t[10]=(o*x*r-_*a*r+_*n*c-e*x*c-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*m-e*a*m)*T,t[12]=F*T,t[13]=(h*x*s-_*d*s+_*n*f-e*x*f-h*n*g+e*d*g)*T,t[14]=(_*a*s-o*x*s-_*n*l+e*x*l+o*n*g-e*a*g)*T,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*f+e*a*f)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,m=r*h,_=r*d,x=o*h,g=o*d,p=a*d,R=l*c,A=l*h,y=l*d,F=n.x,D=n.y,T=n.z;return s[0]=(1-(x+p))*F,s[1]=(m+y)*F,s[2]=(_-A)*F,s[3]=0,s[4]=(m-y)*D,s[5]=(1-(f+p))*D,s[6]=(g+R)*D,s[7]=0,s[8]=(_+A)*T,s[9]=(g-R)*T,s[10]=(1-(f+x))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Js.set(s[0],s[1],s[2]).length();const o=Js.set(s[4],s[5],s[6]).length(),a=Js.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Kn.copy(this);const c=1/r,h=1/o,d=1/a;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=d,Kn.elements[9]*=d,Kn.elements[10]*=d,e.setFromRotationMatrix(Kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Li){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let m,_;if(a===Li)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ba)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Li){const l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),f=(e+t)*c,m=(n+s)*h;let _,x;if(a===Li)_=(o+r)*d,x=-2*d;else if(a===ba)_=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Js=new I,Kn=new Xe,I0=new I(0,0,0),U0=new I(1,1,1),Gi=new I,Do=new I,Nn=new I,ed=new Xe,nd=new go;class pi{constructor(t=0,e=0,n=0,s=pi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ed.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ed,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return nd.setFromEuler(this),this.setFromQuaternion(nd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}pi.DEFAULT_ORDER="XYZ";class nh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let N0=0;const id=new I,js=new go,bi=new Xe,Io=new I,zr=new I,F0=new I,O0=new go,sd=new I(1,0,0),rd=new I(0,1,0),od=new I(0,0,1),ad={type:"added"},B0={type:"removed"},Qs={type:"childadded",child:null},sl={type:"childremoved",child:null};class an extends Rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=ui(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=an.DEFAULT_UP.clone();const t=new I,e=new pi,n=new go,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xe},normalMatrix:{value:new _e}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=an.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.multiply(js),this}rotateOnWorldAxis(t,e){return js.setFromAxisAngle(t,e),this.quaternion.premultiply(js),this}rotateX(t){return this.rotateOnAxis(sd,t)}rotateY(t){return this.rotateOnAxis(rd,t)}rotateZ(t){return this.rotateOnAxis(od,t)}translateOnAxis(t,e){return id.copy(t).applyQuaternion(this.quaternion),this.position.add(id.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(sd,t)}translateY(t){return this.translateOnAxis(rd,t)}translateZ(t){return this.translateOnAxis(od,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Io.copy(t):Io.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(zr,Io,this.up):bi.lookAt(Io,zr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),js.setFromRotationMatrix(bi),this.quaternion.premultiply(js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ad),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(B0),sl.child=t,this.dispatchEvent(sl),sl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ad),Qs.child=t,this.dispatchEvent(Qs),Qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,t,F0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zr,O0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),m=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}an.DEFAULT_UP=new I(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new I,Ei=new I,rl=new I,wi=new I,tr=new I,er=new I,ld=new I,ol=new I,al=new I,ll=new I,cl=new We,hl=new We,dl=new We;class kn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Jn.subVectors(t,e),s.cross(Jn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Jn.subVectors(s,e),Ei.subVectors(n,e),rl.subVectors(t,e);const o=Jn.dot(Jn),a=Jn.dot(Ei),l=Jn.dot(rl),c=Ei.dot(Ei),h=Ei.dot(rl),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,m=(c*l-a*h)*f,_=(o*h-a*l)*f;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return cl.setScalar(0),hl.setScalar(0),dl.setScalar(0),cl.fromBufferAttribute(t,e),hl.fromBufferAttribute(t,n),dl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(cl,r.x),o.addScaledVector(hl,r.y),o.addScaledVector(dl,r.z),o}static isFrontFacing(t,e,n,s){return Jn.subVectors(n,e),Ei.subVectors(t,e),Jn.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Jn.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return kn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;tr.subVectors(s,n),er.subVectors(r,n),ol.subVectors(t,n);const l=tr.dot(ol),c=er.dot(ol);if(l<=0&&c<=0)return e.copy(n);al.subVectors(t,s);const h=tr.dot(al),d=er.dot(al);if(h>=0&&d<=h)return e.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(tr,o);ll.subVectors(t,r);const m=tr.dot(ll),_=er.dot(ll);if(_>=0&&m<=_)return e.copy(r);const x=m*c-l*_;if(x<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(er,a);const g=h*_-m*d;if(g<=0&&d-h>=0&&m-_>=0)return ld.subVectors(r,s),a=(d-h)/(d-h+(m-_)),e.copy(s).addScaledVector(ld,a);const p=1/(g+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(tr,o).addScaledVector(er,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ku={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Uo={h:0,s:0,l:0};function ul(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Oe.workingColorSpace){if(t=th(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ul(o,r,t+1/3),this.g=ul(o,r,t),this.b=ul(o,r,t-1/3)}return Oe.toWorkingColorSpace(this,s),this}setStyle(t,e=Ye){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){const n=ku[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=vr(t.r),this.g=vr(t.g),this.b=vr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return Oe.fromWorkingColorSpace(bn.copy(this),t),Math.round(Se(bn.r*255,0,255))*65536+Math.round(Se(bn.g*255,0,255))*256+Math.round(Se(bn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.fromWorkingColorSpace(bn.copy(this),e);const n=bn.r,s=bn.g,r=bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Oe.workingColorSpace){return Oe.fromWorkingColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=Ye){Oe.fromWorkingColorSpace(bn.copy(this),t);const e=bn.r,n=bn.g,s=bn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL(Uo);const n=Qr(Vi.h,Uo.h,e),s=Qr(Vi.s,Uo.s,e),r=Qr(Vi.l,Uo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bn=new Zt;Zt.NAMES=ku;let z0=0;class rs extends Rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=ui(),this.name="",this.type="Material",this.blending=gr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jl,this.blendDst=jl,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gr&&(n.blending=this.blending),this.side!==es&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Jl&&(n.blendSrc=this.blendSrc),this.blendDst!==jl&&(n.blendDst=this.blendDst),this.blendEquation!==Ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==yr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ys&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ys&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ys&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Be extends rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.combine=bu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const on=new I,No=new Bt;let k0=0;class Un{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:k0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nc,this.updateRanges=[],this.gpuType=Pi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)No.fromBufferAttribute(this,e),No.applyMatrix3(t),this.setXY(e,No.x,No.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ei(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ei(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ei(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ei(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nc&&(t.usage=this.usage),t}}class Hu extends Un{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Gu extends Un{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ze extends Un{constructor(t,e,n){super(new Float32Array(t),e,n)}}let H0=0;const Xn=new Xe,fl=new an,nr=new I,Fn=new Cr,kr=new Cr,un=new I;class nn extends Rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=ui(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Bu(t)?Gu:Hu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new _e().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return fl.lookAt(t),fl.updateMatrix(),this.applyMatrix4(fl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(un.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(un),un.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(un)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _o);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];kr.setFromBufferAttribute(a),this.morphTargetsRelative?(un.addVectors(Fn.min,kr.min),Fn.expandByPoint(un),un.addVectors(Fn.max,kr.max),Fn.expandByPoint(un)):(Fn.expandByPoint(kr.min),Fn.expandByPoint(kr.max))}Fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)un.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(un));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)un.fromBufferAttribute(a,c),l&&(nr.fromBufferAttribute(t,c),un.add(nr)),s=Math.max(s,n.distanceToSquared(un))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Un(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new I,l[P]=new I;const c=new I,h=new I,d=new I,f=new Bt,m=new Bt,_=new Bt,x=new I,g=new I;function p(P,w,b){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,b),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,w),_.fromBufferAttribute(r,b),h.sub(c),d.sub(c),m.sub(f),_.sub(f);const N=1/(m.x*_.y-_.x*m.y);isFinite(N)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(N),g.copy(d).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(N),a[P].add(x),a[w].add(x),a[b].add(x),l[P].add(g),l[w].add(g),l[b].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let P=0,w=R.length;P<w;++P){const b=R[P],N=b.start,$=b.count;for(let Y=N,nt=N+$;Y<nt;Y+=3)p(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}const A=new I,y=new I,F=new I,D=new I;function T(P){F.fromBufferAttribute(s,P),D.copy(F);const w=a[P];A.copy(w),A.sub(F.multiplyScalar(F.dot(w))).normalize(),y.crossVectors(D,w);const N=y.dot(l[P])<0?-1:1;o.setXYZW(P,A.x,A.y,A.z,N)}for(let P=0,w=R.length;P<w;++P){const b=R[P],N=b.start,$=b.count;for(let Y=N,nt=N+$;Y<nt;Y+=3)T(t.getX(Y+0)),T(t.getX(Y+1)),T(t.getX(Y+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,h=new I,d=new I;if(t)for(let f=0,m=t.count;f<m;f+=3){const _=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)un.fromBufferAttribute(t,e),un.normalize(),t.setXYZ(e,un.x,un.y,un.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h);let m=0,_=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*h;for(let p=0;p<h;p++)f[_++]=c[m++]}return new Un(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new nn,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const f=c[h],m=t(f,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cd=new Xe,us=new Ua,Fo=new _o,hd=new I,Oo=new I,Bo=new I,zo=new I,pl=new I,ko=new I,dd=new I,Ho=new I;class Tt extends an{constructor(t=new nn,e=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){ko.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(pl.fromBufferAttribute(d,t),o?ko.addScaledVector(pl,h):ko.addScaledVector(pl.sub(e),h))}e.add(ko)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fo.copy(n.boundingSphere),Fo.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(Fo.containsPoint(us.origin)===!1&&(us.intersectSphere(Fo,hd)===null||us.origin.distanceToSquared(hd)>(t.far-t.near)**2))&&(cd.copy(r).invert(),us.copy(t.ray).applyMatrix4(cd),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=f.length;_<x;_++){const g=f[_],p=o[g.materialIndex],R=Math.max(g.start,m.start),A=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let y=R,F=A;y<F;y+=3){const D=a.getX(y),T=a.getX(y+1),P=a.getX(y+2);s=Go(this,p,t,n,c,h,d,D,T,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let g=_,p=x;g<p;g+=3){const R=a.getX(g),A=a.getX(g+1),y=a.getX(g+2);s=Go(this,o,t,n,c,h,d,R,A,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,x=f.length;_<x;_++){const g=f[_],p=o[g.materialIndex],R=Math.max(g.start,m.start),A=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let y=R,F=A;y<F;y+=3){const D=y,T=y+1,P=y+2;s=Go(this,p,t,n,c,h,d,D,T,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let g=_,p=x;g<p;g+=3){const R=g,A=g+1,y=g+2;s=Go(this,o,t,n,c,h,d,R,A,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function G0(i,t,e,n,s,r,o,a){let l;if(t.side===In?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===es,a),l===null)return null;Ho.copy(a),Ho.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Ho);return c<e.near||c>e.far?null:{distance:c,point:Ho.clone(),object:i}}function Go(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Oo),i.getVertexPosition(l,Bo),i.getVertexPosition(c,zo);const h=G0(i,t,e,n,Oo,Bo,zo,dd);if(h){const d=new I;kn.getBarycoord(dd,Oo,Bo,zo,d),s&&(h.uv=kn.getInterpolatedAttribute(s,a,l,c,d,new Bt)),r&&(h.uv1=kn.getInterpolatedAttribute(r,a,l,c,d,new Bt)),o&&(h.normal=kn.getInterpolatedAttribute(o,a,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new I,materialIndex:0};kn.getNormal(Oo,Bo,zo,f.normal),h.face=f,h.barycoord=d}return h}class Is extends nn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let f=0,m=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(d,2));function _(x,g,p,R,A,y,F,D,T,P,w){const b=y/T,N=F/P,$=y/2,Y=F/2,nt=D/2,ct=T+1,st=P+1;let pt=0,et=0;const Rt=new I;for(let zt=0;zt<st;zt++){const Jt=zt*N-Y;for(let gt=0;gt<ct;gt++){const te=gt*b-$;Rt[x]=te*R,Rt[g]=Jt*A,Rt[p]=nt,c.push(Rt.x,Rt.y,Rt.z),Rt[x]=0,Rt[g]=0,Rt[p]=D>0?1:-1,h.push(Rt.x,Rt.y,Rt.z),d.push(gt/T),d.push(1-zt/P),pt+=1}}for(let zt=0;zt<P;zt++)for(let Jt=0;Jt<T;Jt++){const gt=f+Jt+ct*zt,te=f+Jt+ct*(zt+1),G=f+(Jt+1)+ct*(zt+1),Mt=f+(Jt+1)+ct*zt;l.push(gt,te,Mt),l.push(te,G,Mt),et+=6}a.addGroup(m,et,w),m+=et,f+=pt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Is(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function wr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Cn(i){const t={};for(let e=0;e<i.length;e++){const n=wr(i[e]);for(const s in n)t[s]=n[s]}return t}function V0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}const W0={clone:wr,merge:Cn};var X0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ns extends rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X0,this.fragmentShader=Y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=wr(t.uniforms),this.uniformsGroups=V0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Wu extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Li}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wi=new I,ud=new Bt,fd=new Bt;class zn extends Wu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ao*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,ud,fd),e.subVectors(fd,ud)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(_r*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ir=-90,sr=1;class q0 extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new zn(ir,sr,t,e);s.layers=this.layers,this.add(s);const r=new zn(ir,sr,t,e);r.layers=this.layers,this.add(r);const o=new zn(ir,sr,t,e);o.layers=this.layers,this.add(o);const a=new zn(ir,sr,t,e);a.layers=this.layers,this.add(a);const l=new zn(ir,sr,t,e);l.layers=this.layers,this.add(l);const c=new zn(ir,sr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Li)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Xu extends wn{constructor(t=[],e=Sr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Z0 extends Ls{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:pn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Is(5,5,5),r=new ns({name:"CubemapFromEquirect",uniforms:wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:Qi});r.uniforms.tEquirect.value=e;const o=new Tt(s,r),a=e.minFilter;return e.minFilter===Es&&(e.minFilter=pn),new q0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class ae extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $0={type:"move"};class ml{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class ih{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Zt(t),this.density=e}clone(){return new ih(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class K0 extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new pi,this.environmentIntensity=1,this.environmentRotation=new pi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class J0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Nc,this.updateRanges=[],this.version=0,this.uuid=ui()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ui()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Rn=new I;class Ea{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ei(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ge(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ge(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ei(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ei(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ei(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ei(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ge(e,this.array),n=Ge(n,this.array),s=Ge(s,this.array),r=Ge(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ea(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class sh extends rs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let rr;const Hr=new I,or=new I,ar=new I,lr=new Bt,Gr=new Bt,Yu=new Xe,Vo=new I,Vr=new I,Wo=new I,pd=new Bt,gl=new Bt,md=new Bt;class Na extends an{constructor(t=new sh){if(super(),this.isSprite=!0,this.type="Sprite",rr===void 0){rr=new nn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new J0(e,5);rr.setIndex([0,1,2,0,2,3]),rr.setAttribute("position",new Ea(n,3,0,!1)),rr.setAttribute("uv",new Ea(n,2,3,!1))}this.geometry=rr,this.material=t,this.center=new Bt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),or.setFromMatrixScale(this.matrixWorld),Yu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ar.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&or.multiplyScalar(-ar.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Xo(Vo.set(-.5,-.5,0),ar,o,or,s,r),Xo(Vr.set(.5,-.5,0),ar,o,or,s,r),Xo(Wo.set(.5,.5,0),ar,o,or,s,r),pd.set(0,0),gl.set(1,0),md.set(1,1);let a=t.ray.intersectTriangle(Vo,Vr,Wo,!1,Hr);if(a===null&&(Xo(Vr.set(-.5,.5,0),ar,o,or,s,r),gl.set(0,1),a=t.ray.intersectTriangle(Vo,Wo,Vr,!1,Hr),a===null))return;const l=t.ray.origin.distanceTo(Hr);l<t.near||l>t.far||e.push({distance:l,point:Hr.clone(),uv:kn.getInterpolation(Hr,Vo,Vr,Wo,pd,gl,md,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Xo(i,t,e,n,s,r){lr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Gr.x=r*lr.x-s*lr.y,Gr.y=s*lr.x+r*lr.y):Gr.copy(lr),i.copy(t),i.x+=Gr.x,i.y+=Gr.y,i.applyMatrix4(Yu)}const _l=new I,j0=new I,Q0=new _e;class _s{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=_l.subVectors(n,e).cross(j0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(_l),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Q0.getNormalMatrix(t),s=this.coplanarPoint(_l).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fs=new _o,Yo=new I;class rh{constructor(t=new _s,e=new _s,n=new _s,s=new _s,r=new _s,o=new _s){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Li){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],m=s[8],_=s[9],x=s[10],g=s[11],p=s[12],R=s[13],A=s[14],y=s[15];if(n[0].setComponents(l-r,f-c,g-m,y-p).normalize(),n[1].setComponents(l+r,f+c,g+m,y+p).normalize(),n[2].setComponents(l+o,f+h,g+_,y+R).normalize(),n[3].setComponents(l-o,f-h,g-_,y-R).normalize(),n[4].setComponents(l-a,f-d,g-x,y-A).normalize(),e===Li)n[5].setComponents(l+a,f+d,g+x,y+A).normalize();else if(e===ba)n[5].setComponents(a,d,x,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(t){return fs.center.set(0,0,0),fs.radius=.7071067811865476,fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Yo.x=s.normal.x>0?t.max.x:t.min.x,Yo.y=s.normal.y>0?t.max.y:t.min.y,Yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class oh extends rs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const wa=new I,Ta=new I,gd=new Xe,Wr=new Ua,qo=new _o,vl=new I,_d=new I;class qu extends an{constructor(t=new nn,e=new oh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)wa.fromBufferAttribute(e,s-1),Ta.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=wa.distanceTo(Ta);t.setAttribute("lineDistance",new ze(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qo.copy(n.boundingSphere),qo.applyMatrix4(s),qo.radius+=r,t.ray.intersectsSphere(qo)===!1)return;gd.copy(s).invert(),Wr.copy(t.ray).applyMatrix4(gd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const m=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let x=m,g=_-1;x<g;x+=c){const p=h.getX(x),R=h.getX(x+1),A=Zo(this,t,Wr,l,p,R,x);A&&e.push(A)}if(this.isLineLoop){const x=h.getX(_-1),g=h.getX(m),p=Zo(this,t,Wr,l,x,g,_-1);p&&e.push(p)}}else{const m=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let x=m,g=_-1;x<g;x+=c){const p=Zo(this,t,Wr,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=Zo(this,t,Wr,l,_-1,m,_-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Zo(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(wa.fromBufferAttribute(a,s),Ta.fromBufferAttribute(a,r),e.distanceSqToSegment(wa,Ta,vl,_d)>n)return;vl.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(vl);if(!(c<t.near||c>t.far))return{distance:c,point:_d.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const vd=new I,xd=new I;class Zu extends qu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)vd.fromBufferAttribute(e,s),xd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+vd.distanceTo(xd);t.setAttribute("lineDistance",new ze(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class tm extends qu{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Aa extends rs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Md=new Xe,Fc=new Ua,$o=new _o,Ko=new I;class Oc extends an{constructor(t=new nn,e=new Aa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(s),$o.radius+=r,t.ray.intersectsSphere($o)===!1)return;Md.copy(s).invert(),Fc.copy(t.ray).applyMatrix4(Md);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let _=f,x=m;_<x;_++){const g=c.getX(_);Ko.fromBufferAttribute(d,g),yd(Ko,g,l,s,t,e,this)}}else{const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,x=m;_<x;_++)Ko.fromBufferAttribute(d,_),yd(Ko,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function yd(i,t,e,n,s,r,o){const a=Fc.distanceSqToPoint(i);if(a<e){const l=new I;Fc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ws extends wn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class $u extends wn{constructor(t,e,n=Ps,s,r,o,a=ri,l=ri,c,h=ro){if(h!==ro&&h!==oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new eh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class mi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,m=(o-h)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Bt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,s=[],r=[],o=[],a=new I,l=new Xe;for(let m=0;m<=t;m++){const _=m/t;s[m]=this.getTangentAt(_,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(Se(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,_))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Se(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ah extends mi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Bt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*d+this.aX,c=f*d+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class em extends ah{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function lh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,m*=h,s(o,a,f,m)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Jo=new I,xl=new lh,Ml=new lh,yl=new lh;class nm extends mi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Jo.subVectors(s[0],s[1]).add(s[0]),c=Jo);const d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Jo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Jo),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(d),m),x=Math.pow(d.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(h),m);x<1e-4&&(x=1),_<1e-4&&(_=x),g<1e-4&&(g=x),xl.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,_,x,g),Ml.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,_,x,g),yl.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,_,x,g)}else this.curveType==="catmullrom"&&(xl.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Ml.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),yl.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(xl.calc(l),Ml.calc(l),yl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Sd(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function im(i,t){const e=1-i;return e*e*t}function sm(i,t){return 2*(1-i)*i*t}function rm(i,t){return i*i*t}function to(i,t,e,n){return im(i,t)+sm(i,e)+rm(i,n)}function om(i,t){const e=1-i;return e*e*e*t}function am(i,t){const e=1-i;return 3*e*e*i*t}function lm(i,t){return 3*(1-i)*i*i*t}function cm(i,t){return i*i*i*t}function eo(i,t,e,n,s){return om(i,t)+am(i,e)+lm(i,n)+cm(i,s)}class Ku extends mi{constructor(t=new Bt,e=new Bt,n=new Bt,s=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Bt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(eo(t,s.x,r.x,o.x,a.x),eo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hm extends mi{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(eo(t,s.x,r.x,o.x,a.x),eo(t,s.y,r.y,o.y,a.y),eo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ju extends mi{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dm extends mi{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ju extends mi{constructor(t=new Bt,e=new Bt,n=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Bt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(to(t,s.x,r.x,o.x),to(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class um extends mi{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(to(t,s.x,r.x,o.x),to(t,s.y,r.y,o.y),to(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qu extends mi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Sd(a,l.x,c.x,h.x,d.x),Sd(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Bt().fromArray(s))}return this}}var bd=Object.freeze({__proto__:null,ArcCurve:em,CatmullRomCurve3:nm,CubicBezierCurve:Ku,CubicBezierCurve3:hm,EllipseCurve:ah,LineCurve:Ju,LineCurve3:dm,QuadraticBezierCurve:ju,QuadraticBezierCurve3:um,SplineCurve:Qu});class fm extends mi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new bd[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new bd[s.type]().fromJSON(s))}return this}}class Ed extends fm{constructor(t){super(),this.type="Path",this.currentPoint=new Bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ju(this.currentPoint.clone(),new Bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new ju(this.currentPoint.clone(),new Bt(t,e),new Bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Ku(this.currentPoint.clone(),new Bt(t,e),new Bt(n,s),new Bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Qu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new ah(t,e,n,s,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ra extends nn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new I,h=new Bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const m=n+d/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(a,3)),this.setAttribute("uv",new ze(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ra(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Fa extends nn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],m=[];let _=0;const x=[],g=n/2;let p=0;R(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new ze(d,3)),this.setAttribute("normal",new ze(f,3)),this.setAttribute("uv",new ze(m,2));function R(){const y=new I,F=new I;let D=0;const T=(e-t)/n;for(let P=0;P<=r;P++){const w=[],b=P/r,N=b*(e-t)+t;for(let $=0;$<=s;$++){const Y=$/s,nt=Y*l+a,ct=Math.sin(nt),st=Math.cos(nt);F.x=N*ct,F.y=-b*n+g,F.z=N*st,d.push(F.x,F.y,F.z),y.set(ct,T,st).normalize(),f.push(y.x,y.y,y.z),m.push(Y,1-b),w.push(_++)}x.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){const b=x[w][P],N=x[w+1][P],$=x[w+1][P+1],Y=x[w][P+1];(t>0||w!==0)&&(h.push(b,N,Y),D+=3),(e>0||w!==r-1)&&(h.push(N,$,Y),D+=3)}c.addGroup(p,D,0),p+=D}function A(y){const F=_,D=new Bt,T=new I;let P=0;const w=y===!0?t:e,b=y===!0?1:-1;for(let $=1;$<=s;$++)d.push(0,g*b,0),f.push(0,b,0),m.push(.5,.5),_++;const N=_;for(let $=0;$<=s;$++){const nt=$/s*l+a,ct=Math.cos(nt),st=Math.sin(nt);T.x=w*st,T.y=g*b,T.z=w*ct,d.push(T.x,T.y,T.z),f.push(0,b,0),D.x=ct*.5+.5,D.y=st*.5*b+.5,m.push(D.x,D.y),_++}for(let $=0;$<s;$++){const Y=F+$,nt=N+$;y===!0?h.push(nt,nt+1,Y):h.push(nt+1,nt,Y),P+=3}c.addGroup(p,P,y===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fa(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zi extends Fa{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Zi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ch extends nn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(r.slice(),3)),this.setAttribute("uv",new ze(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(R){const A=new I,y=new I,F=new I;for(let D=0;D<e.length;D+=3)m(e[D+0],A),m(e[D+1],y),m(e[D+2],F),l(A,y,F,R)}function l(R,A,y,F){const D=F+1,T=[];for(let P=0;P<=D;P++){T[P]=[];const w=R.clone().lerp(y,P/D),b=A.clone().lerp(y,P/D),N=D-P;for(let $=0;$<=N;$++)$===0&&P===D?T[P][$]=w:T[P][$]=w.clone().lerp(b,$/N)}for(let P=0;P<D;P++)for(let w=0;w<2*(D-P)-1;w++){const b=Math.floor(w/2);w%2===0?(f(T[P][b+1]),f(T[P+1][b]),f(T[P][b])):(f(T[P][b+1]),f(T[P+1][b+1]),f(T[P+1][b]))}}function c(R){const A=new I;for(let y=0;y<r.length;y+=3)A.x=r[y+0],A.y=r[y+1],A.z=r[y+2],A.normalize().multiplyScalar(R),r[y+0]=A.x,r[y+1]=A.y,r[y+2]=A.z}function h(){const R=new I;for(let A=0;A<r.length;A+=3){R.x=r[A+0],R.y=r[A+1],R.z=r[A+2];const y=g(R)/2/Math.PI+.5,F=p(R)/Math.PI+.5;o.push(y,1-F)}_(),d()}function d(){for(let R=0;R<o.length;R+=6){const A=o[R+0],y=o[R+2],F=o[R+4],D=Math.max(A,y,F),T=Math.min(A,y,F);D>.9&&T<.1&&(A<.2&&(o[R+0]+=1),y<.2&&(o[R+2]+=1),F<.2&&(o[R+4]+=1))}}function f(R){r.push(R.x,R.y,R.z)}function m(R,A){const y=R*3;A.x=t[y+0],A.y=t[y+1],A.z=t[y+2]}function _(){const R=new I,A=new I,y=new I,F=new I,D=new Bt,T=new Bt,P=new Bt;for(let w=0,b=0;w<r.length;w+=9,b+=6){R.set(r[w+0],r[w+1],r[w+2]),A.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),D.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),P.set(o[b+4],o[b+5]),F.copy(R).add(A).add(y).divideScalar(3);const N=g(F);x(D,b+0,R,N),x(T,b+2,A,N),x(P,b+4,y,N)}}function x(R,A,y,F){F<0&&R.x===1&&(o[A]=R.x-1),y.x===0&&y.z===0&&(o[A]=F/2/Math.PI+.5)}function g(R){return Math.atan2(R.z,-R.x)}function p(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ch(t.vertices,t.indices,t.radius,t.details)}}class li extends ch{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new li(t.radius,t.detail)}}const jo=new I,Qo=new I,Sl=new I,ta=new kn;class tf extends nn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(_r*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),f={},m=[];for(let _=0;_<l;_+=3){o?(c[0]=o.getX(_),c[1]=o.getX(_+1),c[2]=o.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);const{a:x,b:g,c:p}=ta;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),ta.getNormal(Sl),d[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let R=0;R<3;R++){const A=(R+1)%3,y=d[R],F=d[A],D=ta[h[R]],T=ta[h[A]],P=`${y}_${F}`,w=`${F}_${y}`;w in f&&f[w]?(Sl.dot(f[w].normal)<=r&&(m.push(D.x,D.y,D.z),m.push(T.x,T.y,T.z)),f[w]=null):P in f||(f[P]={index0:c[R],index1:c[A],normal:Sl.clone()})}}for(const _ in f)if(f[_]){const{index0:x,index1:g}=f[_];jo.fromBufferAttribute(a,x),Qo.fromBufferAttribute(a,g),m.push(jo.x,jo.y,jo.z),m.push(Qo.x,Qo.y,Qo.z)}this.setAttribute("position",new ze(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class ef extends Ed{constructor(t){super(t),this.uuid=ui(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Ed().fromJSON(s))}return this}}function pm(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=nf(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=xm(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,d=-1/0;for(let f=e;f<s;f+=e){const m=i[f],_=i[f+1];m<a&&(a=m),_<l&&(l=_),m>h&&(h=m),_>d&&(d=_)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return co(r,o,e,a,l,c,0),o}function nf(i,t,e,n,s){let r;if(s===Pm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=wd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=wd(o/n|0,i[o],i[o+1],r);return r&&Tr(r,r.next)&&(uo(r),r=r.next),r}function Ds(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Tr(e,e.next)||en(e.prev,e,e.next)===0)){if(uo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function co(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Em(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?gm(i,n,s,r):mm(i)){t.push(l.i,i.i,c.i),uo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=_m(Ds(i),t),co(i,t,e,n,s,r,2)):o===2&&vm(i,t,e,n,s,r):co(Ds(i),t,e,n,s,r,1);break}}}function mm(i){const t=i.prev,e=i,n=i.next;if(en(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),f=Math.max(s,r,o),m=Math.max(a,l,c);let _=n.next;for(;_!==t;){if(_.x>=h&&_.x<=f&&_.y>=d&&_.y<=m&&Zr(s,a,r,l,o,c,_.x,_.y)&&en(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function gm(i,t,e,n){const s=i.prev,r=i,o=i.next;if(en(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,f=o.y,m=Math.min(a,l,c),_=Math.min(h,d,f),x=Math.max(a,l,c),g=Math.max(h,d,f),p=Bc(m,_,t,e,n),R=Bc(x,g,t,e,n);let A=i.prevZ,y=i.nextZ;for(;A&&A.z>=p&&y&&y.z<=R;){if(A.x>=m&&A.x<=x&&A.y>=_&&A.y<=g&&A!==s&&A!==o&&Zr(a,h,l,d,c,f,A.x,A.y)&&en(A.prev,A,A.next)>=0||(A=A.prevZ,y.x>=m&&y.x<=x&&y.y>=_&&y.y<=g&&y!==s&&y!==o&&Zr(a,h,l,d,c,f,y.x,y.y)&&en(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;A&&A.z>=p;){if(A.x>=m&&A.x<=x&&A.y>=_&&A.y<=g&&A!==s&&A!==o&&Zr(a,h,l,d,c,f,A.x,A.y)&&en(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;y&&y.z<=R;){if(y.x>=m&&y.x<=x&&y.y>=_&&y.y<=g&&y!==s&&y!==o&&Zr(a,h,l,d,c,f,y.x,y.y)&&en(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function _m(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Tr(n,s)&&rf(n,e,e.next,s)&&ho(n,s)&&ho(s,n)&&(t.push(n.i,e.i,s.i),uo(e),uo(e.next),e=i=s),e=e.next}while(e!==i);return Ds(e)}function vm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Am(o,a)){let l=of(o,a);o=Ds(o,o.next),l=Ds(l,l.next),co(o,t,e,n,s,r,0),co(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function xm(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=nf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Tm(c))}s.sort(Mm);for(let r=0;r<s.length;r++)e=ym(s[r],e);return e}function Mm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function ym(i,t){const e=Sm(i,t);if(!e)return t;const n=of(e,i);return Ds(n,n.next),Ds(e,e.next)}function Sm(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Tr(i,e))return e;do{if(Tr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&sf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const d=Math.abs(s-e.y)/(n-e.x);ho(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&bm(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function bm(i,t){return en(i.prev,i,t.prev)<0&&en(t.next,i,i.next)<0}function Em(i,t,e,n){let s=i;do s.z===0&&(s.z=Bc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,wm(s)}function wm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Bc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Tm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function sf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Zr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&sf(i,t,e,n,s,r,o,a)}function Am(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Rm(i,t)&&(ho(i,t)&&ho(t,i)&&Cm(i,t)&&(en(i.prev,i,t.prev)||en(i,t.prev,t))||Tr(i,t)&&en(i.prev,i,i.next)>0&&en(t.prev,t,t.next)>0)}function en(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Tr(i,t){return i.x===t.x&&i.y===t.y}function rf(i,t,e,n){const s=na(en(i,t,e)),r=na(en(i,t,n)),o=na(en(e,n,i)),a=na(en(e,n,t));return!!(s!==r&&o!==a||s===0&&ea(i,e,t)||r===0&&ea(i,n,t)||o===0&&ea(e,i,n)||a===0&&ea(e,t,n))}function ea(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function na(i){return i>0?1:i<0?-1:0}function Rm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&rf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ho(i,t){return en(i.prev,i,i.next)<0?en(i,t,i.next)>=0&&en(i,i.prev,t)>=0:en(i,t,i.prev)<0||en(i,i.next,t)<0}function Cm(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function of(i,t){const e=zc(i.i,i.x,i.y),n=zc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function wd(i,t,e,n){const s=zc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function uo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Lm{static triangulate(t,e,n=2){return pm(t,e,n)}}class no{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return no.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Td(t),Ad(n,t);let o=t.length;e.forEach(Td);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Ad(n,e[l]);const a=Lm.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Td(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ad(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class fn extends nn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,m=[],_=[],x=[],g=[];for(let p=0;p<h;p++){const R=p*f-o;for(let A=0;A<c;A++){const y=A*d-r;_.push(y,-R,0),x.push(0,0,1),g.push(A/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let R=0;R<a;R++){const A=R+c*p,y=R+c*(p+1),F=R+1+c*(p+1),D=R+1+c*p;m.push(A,y,D),m.push(y,F,D)}this.setIndex(m),this.setAttribute("position",new ze(_,3)),this.setAttribute("normal",new ze(x,3)),this.setAttribute("uv",new ze(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.width,t.height,t.widthSegments,t.heightSegments)}}class vo extends nn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let d=t;const f=(e-t)/s,m=new I,_=new Bt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){const p=r+g/n*o;m.x=d*Math.cos(p),m.y=d*Math.sin(p),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,h.push(_.x,_.y)}d+=f}for(let x=0;x<s;x++){const g=x*(n+1);for(let p=0;p<n;p++){const R=p+g,A=R,y=R+n+1,F=R+n+2,D=R+1;a.push(A,y,D),a.push(y,F,D)}}this.setIndex(a),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class hh extends nn{constructor(t=new ef([new Bt(0,.5),new Bt(-.5,-.5),new Bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ze(s,3)),this.setAttribute("normal",new ze(r,3)),this.setAttribute("uv",new ze(o,2));function c(h){const d=s.length/3,f=h.extractPoints(e);let m=f.shape;const _=f.holes;no.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,p=_.length;g<p;g++){const R=_[g];no.isClockWise(R)===!0&&(_[g]=R.reverse())}const x=no.triangulateShape(m,_);for(let g=0,p=_.length;g<p;g++){const R=_[g];m=m.concat(R)}for(let g=0,p=m.length;g<p;g++){const R=m[g];s.push(R.x,R.y,0),r.push(0,0,1),o.push(R.x,R.y)}for(let g=0,p=x.length;g<p;g++){const R=x[g],A=R[0]+d,y=R[1]+d,F=R[2]+d;n.push(A,y,F),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Dm(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new hh(n,t.curveSegments)}}function Dm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Je extends nn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new I,f=new I,m=[],_=[],x=[],g=[];for(let p=0;p<=n;p++){const R=[],A=p/n;let y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let F=0;F<=e;F++){const D=F/e;d.x=-t*Math.cos(s+D*r)*Math.sin(o+A*a),d.y=t*Math.cos(o+A*a),d.z=t*Math.sin(s+D*r)*Math.sin(o+A*a),_.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),g.push(D+y,1-A),R.push(c++)}h.push(R)}for(let p=0;p<n;p++)for(let R=0;R<e;R++){const A=h[p][R+1],y=h[p][R],F=h[p+1][R],D=h[p+1][R+1];(p!==0||o>0)&&m.push(A,y,D),(p!==n-1||l<Math.PI)&&m.push(y,F,D)}this.setIndex(m),this.setAttribute("position",new ze(_,3)),this.setAttribute("normal",new ze(x,3)),this.setAttribute("uv",new ze(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Je(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class On extends nn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new I,d=new I,f=new I;for(let m=0;m<=n;m++)for(let _=0;_<=s;_++){const x=_/s*r,g=m/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(_/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=s;_++){const x=(s+1)*m+_-1,g=(s+1)*(m-1)+_-1,p=(s+1)*(m-1)+_,R=(s+1)*m+_;o.push(x,g,R),o.push(g,p,R)}this.setIndex(o),this.setAttribute("position",new ze(a,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new On(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class vs extends rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fu,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new pi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Im extends rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Um extends rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Rd={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Nm{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const m=c[d],_=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null}}}const Fm=new Nm;class dh{constructor(t){this.manager=t!==void 0?t:Fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}dh.DEFAULT_MATERIAL_NAME="__DEFAULT";class Om extends dh{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Rd.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=lo("img");function l(){h(),Rd.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class Bm extends dh{constructor(t){super(t)}load(t,e,n,s){const r=new wn,o=new Om(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class uh extends an{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class zm extends uh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const bl=new Xe,Cd=new I,Pd=new I;class af{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rh,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Cd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cd),Pd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pd),e.updateMatrixWorld(),bl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(bl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ld=new Xe,Xr=new I,El=new I;class km extends af{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Bt(4,2),this._viewportCount=6,this._viewports=[new We(2,1,1,1),new We(0,1,1,1),new We(3,1,1,1),new We(1,1,1,1),new We(3,0,1,1),new We(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Xr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xr),El.copy(n.position),El.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(El),n.updateMatrixWorld(),s.makeTranslation(-Xr.x,-Xr.y,-Xr.z),Ld.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ld)}}class Hm extends uh{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new km}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class lf extends Wu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Gm extends af{constructor(){super(new lf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Vm extends uh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Gm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Wm extends zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const Dd=new Xe;class Xm{constructor(t,e,n=0,s=1/0){this.ray=new Ua(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new nh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Dd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dd),this}intersectObject(t,e=!0,n=[]){return kc(t,this,n,e),n.sort(Id),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)kc(t[s],this,n,e);return n.sort(Id),n}}function Id(i,t){return i.distance-t.distance}function kc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)kc(r[o],t,e,!0)}}function Ud(i,t,e,n){const s=Ym(n);switch(e){case Cu:return i*t;case Lu:return i*t;case Du:return i*t*2;case Iu:return i*t/s.components*s.byteLength;case Jc:return i*t/s.components*s.byteLength;case Uu:return i*t*2/s.components*s.byteLength;case jc:return i*t*2/s.components*s.byteLength;case Pu:return i*t*3/s.components*s.byteLength;case ii:return i*t*4/s.components*s.byteLength;case Qc:return i*t*4/s.components*s.byteLength;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:case uc:return Math.max(i,16)*Math.max(t,8)/4;case cc:case dc:return Math.max(i,8)*Math.max(t,8)/2;case fc:case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ga:case Pc:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nu:case Dc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ic:case Uc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ym(i){switch(i){case Ni:case Tu:return{byteLength:1,components:1};case io:case Au:case mo:return{byteLength:2,components:1};case $c:case Kc:return{byteLength:2,components:4};case Ps:case Zc:case Pi:return{byteLength:4,components:1};case Ru:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function cf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function qm(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<d.length;m++){const _=d[f],x=d[m];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,d[f]=x)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){const x=d[m];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$m=`#ifdef USE_ALPHAHASH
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
#endif`,Km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tg=`#ifdef USE_AOMAP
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
#endif`,eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ng=`#ifdef USE_BATCHING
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
#endif`,ig=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,sg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,og=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ag=`#ifdef USE_IRIDESCENCE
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
#endif`,lg=`#ifdef USE_BUMPMAP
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xg=`vec3 transformedNormal = objectNormal;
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
#endif`,Mg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eg="gl_FragColor = linearToOutputTexel( gl_FragColor );",wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Lg=`#ifdef USE_FOG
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
#endif`,Ug=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ng=`#ifdef USE_GRADIENTMAP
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
#endif`,Og=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zg=`uniform bool receiveShadow;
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
#endif`,kg=`#ifdef USE_ENVMAP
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
material.diffuseColor = diffuseColor.rgb;`,Gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Vg=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xg=`PhysicalMaterial material;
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
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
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
#endif`,$g=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,n_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,i_=`#if defined( USE_POINTS_UV )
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
#endif`,s_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,a_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,l_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c_=`#ifdef USE_MORPHTARGETS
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
#endif`,h_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,f_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,g_=`#ifdef USE_NORMALMAP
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
#endif`,__=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,y_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D_=`float getShadowMask() {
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
}`,I_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U_=`#ifdef USE_SKINNING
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
#endif`,N_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F_=`#ifdef USE_SKINNING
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
#endif`,B_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,z_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,k_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H_=`#ifdef USE_TRANSMISSION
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
#endif`,G_=`#ifdef USE_TRANSMISSION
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
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;const q_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z_=`uniform sampler2D t2D;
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q_=`#include <common>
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
}`,tv=`#if DEPTH_PACKING == 3200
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
}`,ev=`#define DISTANCE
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
}`,nv=`#define DISTANCE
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
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`uniform float scale;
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
}`,ov=`uniform vec3 diffuse;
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
}`,av=`#include <common>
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
}`,lv=`uniform vec3 diffuse;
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
}`,cv=`#define LAMBERT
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
}`,hv=`#define LAMBERT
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
}`,dv=`#define MATCAP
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
}`,uv=`#define MATCAP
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
}`,fv=`#define NORMAL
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
}`,pv=`#define NORMAL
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
}`,mv=`#define PHONG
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
}`,gv=`#define PHONG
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
}`,_v=`#define STANDARD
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
}`,vv=`#define STANDARD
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
}`,xv=`#define TOON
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
}`,Mv=`#define TOON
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
}`,yv=`uniform float size;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,bv=`#include <common>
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
}`,Ev=`uniform vec3 color;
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
}`,wv=`uniform float rotation;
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
}`,Tv=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:Zm,alphahash_pars_fragment:$m,alphamap_fragment:Km,alphamap_pars_fragment:Jm,alphatest_fragment:jm,alphatest_pars_fragment:Qm,aomap_fragment:tg,aomap_pars_fragment:eg,batching_pars_vertex:ng,batching_vertex:ig,begin_vertex:sg,beginnormal_vertex:rg,bsdfs:og,iridescence_fragment:ag,bumpmap_pars_fragment:lg,clipping_planes_fragment:cg,clipping_planes_pars_fragment:hg,clipping_planes_pars_vertex:dg,clipping_planes_vertex:ug,color_fragment:fg,color_pars_fragment:pg,color_pars_vertex:mg,color_vertex:gg,common:_g,cube_uv_reflection_fragment:vg,defaultnormal_vertex:xg,displacementmap_pars_vertex:Mg,displacementmap_vertex:yg,emissivemap_fragment:Sg,emissivemap_pars_fragment:bg,colorspace_fragment:Eg,colorspace_pars_fragment:wg,envmap_fragment:Tg,envmap_common_pars_fragment:Ag,envmap_pars_fragment:Rg,envmap_pars_vertex:Cg,envmap_physical_pars_fragment:kg,envmap_vertex:Pg,fog_vertex:Lg,fog_pars_vertex:Dg,fog_fragment:Ig,fog_pars_fragment:Ug,gradientmap_pars_fragment:Ng,lightmap_pars_fragment:Fg,lights_lambert_fragment:Og,lights_lambert_pars_fragment:Bg,lights_pars_begin:zg,lights_toon_fragment:Hg,lights_toon_pars_fragment:Gg,lights_phong_fragment:Vg,lights_phong_pars_fragment:Wg,lights_physical_fragment:Xg,lights_physical_pars_fragment:Yg,lights_fragment_begin:qg,lights_fragment_maps:Zg,lights_fragment_end:$g,logdepthbuf_fragment:Kg,logdepthbuf_pars_fragment:Jg,logdepthbuf_pars_vertex:jg,logdepthbuf_vertex:Qg,map_fragment:t_,map_pars_fragment:e_,map_particle_fragment:n_,map_particle_pars_fragment:i_,metalnessmap_fragment:s_,metalnessmap_pars_fragment:r_,morphinstance_vertex:o_,morphcolor_vertex:a_,morphnormal_vertex:l_,morphtarget_pars_vertex:c_,morphtarget_vertex:h_,normal_fragment_begin:d_,normal_fragment_maps:u_,normal_pars_fragment:f_,normal_pars_vertex:p_,normal_vertex:m_,normalmap_pars_fragment:g_,clearcoat_normal_fragment_begin:__,clearcoat_normal_fragment_maps:v_,clearcoat_pars_fragment:x_,iridescence_pars_fragment:M_,opaque_fragment:y_,packing:S_,premultiplied_alpha_fragment:b_,project_vertex:E_,dithering_fragment:w_,dithering_pars_fragment:T_,roughnessmap_fragment:A_,roughnessmap_pars_fragment:R_,shadowmap_pars_fragment:C_,shadowmap_pars_vertex:P_,shadowmap_vertex:L_,shadowmask_pars_fragment:D_,skinbase_vertex:I_,skinning_pars_vertex:U_,skinning_vertex:N_,skinnormal_vertex:F_,specularmap_fragment:O_,specularmap_pars_fragment:B_,tonemapping_fragment:z_,tonemapping_pars_fragment:k_,transmission_fragment:H_,transmission_pars_fragment:G_,uv_pars_fragment:V_,uv_pars_vertex:W_,uv_vertex:X_,worldpos_vertex:Y_,background_vert:q_,background_frag:Z_,backgroundCube_vert:$_,backgroundCube_frag:K_,cube_vert:J_,cube_frag:j_,depth_vert:Q_,depth_frag:tv,distanceRGBA_vert:ev,distanceRGBA_frag:nv,equirect_vert:iv,equirect_frag:sv,linedashed_vert:rv,linedashed_frag:ov,meshbasic_vert:av,meshbasic_frag:lv,meshlambert_vert:cv,meshlambert_frag:hv,meshmatcap_vert:dv,meshmatcap_frag:uv,meshnormal_vert:fv,meshnormal_frag:pv,meshphong_vert:mv,meshphong_frag:gv,meshphysical_vert:_v,meshphysical_frag:vv,meshtoon_vert:xv,meshtoon_frag:Mv,points_vert:yv,points_frag:Sv,shadow_vert:bv,shadow_frag:Ev,sprite_vert:wv,sprite_frag:Tv},Nt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},ci={basic:{uniforms:Cn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Cn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Cn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Cn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Cn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Cn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Cn([Nt.points,Nt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Cn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Cn([Nt.common,Nt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Cn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Cn([Nt.sprite,Nt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Cn([Nt.common,Nt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Cn([Nt.lights,Nt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};ci.physical={uniforms:Cn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const ia={r:0,b:0,g:0},ps=new pi,Av=new Xe;function Rv(i,t,e,n,s,r,o){const a=new Zt(0);let l=r===!0?0:1,c,h,d=null,f=0,m=null;function _(A){let y=A.isScene===!0?A.background:null;return y&&y.isTexture&&(y=(A.backgroundBlurriness>0?e:t).get(y)),y}function x(A){let y=!1;const F=_(A);F===null?p(a,l):F&&F.isColor&&(p(F,1),y=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(A,y){const F=_(y);F&&(F.isCubeTexture||F.mapping===Ia)?(h===void 0&&(h=new Tt(new Is(1,1,1),new ns({name:"BackgroundCubeMaterial",uniforms:wr(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ps.copy(y.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,F.isCubeTexture&&F.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),h.material.uniforms.envMap.value=F,h.material.uniforms.flipEnvMap.value=F.isCubeTexture&&F.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Av.makeRotationFromEuler(ps)),h.material.toneMapped=Oe.getTransfer(F.colorSpace)!==Ve,(d!==F||f!==F.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=F,f=F.version,m=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):F&&F.isTexture&&(c===void 0&&(c=new Tt(new fn(2,2),new ns({name:"BackgroundMaterial",uniforms:wr(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=F,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Oe.getTransfer(F.colorSpace)!==Ve,F.matrixAutoUpdate===!0&&F.updateMatrix(),c.material.uniforms.uvTransform.value.copy(F.matrix),(d!==F||f!==F.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=F,f=F.version,m=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function p(A,y){A.getRGB(ia,Vu(i)),n.buffers.color.setClear(ia.r,ia.g,ia.b,y,o)}function R(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,y=1){a.set(A),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,p(a,l)},render:x,addToRenderList:g,dispose:R}}function Cv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(b,N,$,Y,nt){let ct=!1;const st=d(Y,$,N);r!==st&&(r=st,c(r.object)),ct=m(b,Y,$,nt),ct&&_(b,Y,$,nt),nt!==null&&t.update(nt,i.ELEMENT_ARRAY_BUFFER),(ct||o)&&(o=!1,y(b,N,$,Y),nt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function d(b,N,$){const Y=$.wireframe===!0;let nt=n[b.id];nt===void 0&&(nt={},n[b.id]=nt);let ct=nt[N.id];ct===void 0&&(ct={},nt[N.id]=ct);let st=ct[Y];return st===void 0&&(st=f(l()),ct[Y]=st),st}function f(b){const N=[],$=[],Y=[];for(let nt=0;nt<e;nt++)N[nt]=0,$[nt]=0,Y[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:$,attributeDivisors:Y,object:b,attributes:{},index:null}}function m(b,N,$,Y){const nt=r.attributes,ct=N.attributes;let st=0;const pt=$.getAttributes();for(const et in pt)if(pt[et].location>=0){const zt=nt[et];let Jt=ct[et];if(Jt===void 0&&(et==="instanceMatrix"&&b.instanceMatrix&&(Jt=b.instanceMatrix),et==="instanceColor"&&b.instanceColor&&(Jt=b.instanceColor)),zt===void 0||zt.attribute!==Jt||Jt&&zt.data!==Jt.data)return!0;st++}return r.attributesNum!==st||r.index!==Y}function _(b,N,$,Y){const nt={},ct=N.attributes;let st=0;const pt=$.getAttributes();for(const et in pt)if(pt[et].location>=0){let zt=ct[et];zt===void 0&&(et==="instanceMatrix"&&b.instanceMatrix&&(zt=b.instanceMatrix),et==="instanceColor"&&b.instanceColor&&(zt=b.instanceColor));const Jt={};Jt.attribute=zt,zt&&zt.data&&(Jt.data=zt.data),nt[et]=Jt,st++}r.attributes=nt,r.attributesNum=st,r.index=Y}function x(){const b=r.newAttributes;for(let N=0,$=b.length;N<$;N++)b[N]=0}function g(b){p(b,0)}function p(b,N){const $=r.newAttributes,Y=r.enabledAttributes,nt=r.attributeDivisors;$[b]=1,Y[b]===0&&(i.enableVertexAttribArray(b),Y[b]=1),nt[b]!==N&&(i.vertexAttribDivisor(b,N),nt[b]=N)}function R(){const b=r.newAttributes,N=r.enabledAttributes;for(let $=0,Y=N.length;$<Y;$++)N[$]!==b[$]&&(i.disableVertexAttribArray($),N[$]=0)}function A(b,N,$,Y,nt,ct,st){st===!0?i.vertexAttribIPointer(b,N,$,nt,ct):i.vertexAttribPointer(b,N,$,Y,nt,ct)}function y(b,N,$,Y){x();const nt=Y.attributes,ct=$.getAttributes(),st=N.defaultAttributeValues;for(const pt in ct){const et=ct[pt];if(et.location>=0){let Rt=nt[pt];if(Rt===void 0&&(pt==="instanceMatrix"&&b.instanceMatrix&&(Rt=b.instanceMatrix),pt==="instanceColor"&&b.instanceColor&&(Rt=b.instanceColor)),Rt!==void 0){const zt=Rt.normalized,Jt=Rt.itemSize,gt=t.get(Rt);if(gt===void 0)continue;const te=gt.buffer,G=gt.type,Mt=gt.bytesPerElement,Gt=G===i.INT||G===i.UNSIGNED_INT||Rt.gpuType===Zc;if(Rt.isInterleavedBufferAttribute){const It=Rt.data,re=It.stride,it=Rt.offset;if(It.isInstancedInterleavedBuffer){for(let u=0;u<et.locationSize;u++)p(et.location+u,It.meshPerAttribute);b.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let u=0;u<et.locationSize;u++)g(et.location+u);i.bindBuffer(i.ARRAY_BUFFER,te);for(let u=0;u<et.locationSize;u++)A(et.location+u,Jt/et.locationSize,G,zt,re*Mt,(it+Jt/et.locationSize*u)*Mt,Gt)}else{if(Rt.isInstancedBufferAttribute){for(let It=0;It<et.locationSize;It++)p(et.location+It,Rt.meshPerAttribute);b.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let It=0;It<et.locationSize;It++)g(et.location+It);i.bindBuffer(i.ARRAY_BUFFER,te);for(let It=0;It<et.locationSize;It++)A(et.location+It,Jt/et.locationSize,G,zt,Jt*Mt,Jt/et.locationSize*It*Mt,Gt)}}else if(st!==void 0){const zt=st[pt];if(zt!==void 0)switch(zt.length){case 2:i.vertexAttrib2fv(et.location,zt);break;case 3:i.vertexAttrib3fv(et.location,zt);break;case 4:i.vertexAttrib4fv(et.location,zt);break;default:i.vertexAttrib1fv(et.location,zt)}}}}R()}function F(){P();for(const b in n){const N=n[b];for(const $ in N){const Y=N[$];for(const nt in Y)h(Y[nt].object),delete Y[nt];delete N[$]}delete n[b]}}function D(b){if(n[b.id]===void 0)return;const N=n[b.id];for(const $ in N){const Y=N[$];for(const nt in Y)h(Y[nt].object),delete Y[nt];delete N[$]}delete n[b.id]}function T(b){for(const N in n){const $=n[N];if($[b.id]===void 0)continue;const Y=$[b.id];for(const nt in Y)h(Y[nt].object),delete Y[nt];delete $[b.id]}}function P(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:w,dispose:F,releaseStatesOfGeometry:D,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:R}}function Pv(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_];e.update(m,n,1)}function l(c,h,d,f){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)o(c[_],h[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let _=0;for(let x=0;x<d;x++)_+=h[x]*f[x];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Lv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==ii&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const P=T===mo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Ni&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Pi&&!P)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),F=_>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:R,maxVaryings:A,maxFragmentUniforms:y,vertexTextures:F,maxSamples:D}}function Dv(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new _s,a=new _e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,m){const _=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||_===null||_.length===0||r&&!g)r?h(null):c();else{const R=r?0:n,A=R*4;let y=p.clippingState||null;l.value=y,y=h(_,f,A,m);for(let F=0;F!==A;++F)y[F]=e[F];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=R}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,m,_){const x=d!==null?d.length:0;let g=null;if(x!==0){if(g=l.value,_!==!0||g===null){const p=m+x*4,R=f.matrixWorldInverse;a.getNormalMatrix(R),(g===null||g.length<p)&&(g=new Float32Array(p));for(let A=0,y=m;A!==x;++A,y+=4)o.copy(d[A]).applyMatrix4(R,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Iv(i){let t=new WeakMap;function e(o,a){return a===oc?o.mapping=Sr:a===ac&&(o.mapping=br),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===oc||a===ac)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Z0(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const ur=4,Nd=[.125,.215,.35,.446,.526,.582],ys=20,wl=new lf,Fd=new Zt;let Tl=null,Al=0,Rl=0,Cl=!1;const xs=(1+Math.sqrt(5))/2,cr=1/xs,Od=[new I(-xs,cr,0),new I(xs,cr,0),new I(-cr,0,xs),new I(cr,0,xs),new I(0,xs,-cr),new I(0,xs,cr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Uv=new I;class Bd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Uv}=r;Tl=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Tl,Al,Rl),this._renderer.xr.enabled=Cl,t.scissorTest=!1,sa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Sr||t.mapping===br?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Tl=this._renderer.getRenderTarget(),Al=this._renderer.getActiveCubeFace(),Rl=this._renderer.getActiveMipmapLevel(),Cl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:pn,minFilter:pn,generateMipmaps:!1,type:mo,format:ii,colorSpace:Er,depthBuffer:!1},s=zd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zd(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nv(r)),this._blurMaterial=Fv(r,t,e)}return s}_compileMaterial(t){const e=new Tt(this._lodPlanes[0],t);this._renderer.compile(e,wl)}_sceneToCubeUV(t,e,n,s,r){const l=new zn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,m=d.toneMapping;d.getClearColor(Fd),d.toneMapping=ts,d.autoClear=!1;const _=new Be({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),x=new Tt(new Is,_);let g=!1;const p=t.background;p?p.isColor&&(_.color.copy(p),t.background=null,g=!0):(_.color.copy(Fd),g=!0);for(let R=0;R<6;R++){const A=R%3;A===0?(l.up.set(0,c[R],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[R],r.y,r.z)):A===1?(l.up.set(0,0,c[R]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[R],r.z)):(l.up.set(0,c[R],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[R]));const y=this._cubeSize;sa(s,A*y,R>2?y:0,y,y),d.setRenderTarget(s),g&&d.render(x,l),d.render(t,l)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=m,d.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Sr||t.mapping===br;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=kd());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;sa(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,wl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Od[(s-r-1)%Od.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Tt(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ys-1),x=r/_,g=isFinite(r)?1+Math.floor(h*x):ys;g>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ys}`);const p=[];let R=0;for(let T=0;T<ys;++T){const P=T/x,w=Math.exp(-P*P/2);p.push(w),T===0?R+=w:T<g&&(R+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/R;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:A}=this;f.dTheta.value=_,f.mipInt.value=A-n;const y=this._sizeLods[s],F=3*y*(s>A-ur?s-A+ur:0),D=4*(this._cubeSize-y);sa(e,F,D,3*y,2*y),l.setRenderTarget(e),l.render(d,wl)}}function Nv(i){const t=[],e=[],n=[];let s=i;const r=i-ur+1+Nd.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ur?l=Nd[o-i+ur-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,_=6,x=3,g=2,p=1,R=new Float32Array(x*_*m),A=new Float32Array(g*_*m),y=new Float32Array(p*_*m);for(let D=0;D<m;D++){const T=D%3*2/3-1,P=D>2?0:-1,w=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];R.set(w,x*_*D),A.set(f,g*_*D);const b=[D,D,D,D,D,D];y.set(b,p*_*D)}const F=new nn;F.setAttribute("position",new Un(R,x)),F.setAttribute("uv",new Un(A,g)),F.setAttribute("faceIndex",new Un(y,p)),t.push(F),s>ur&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function zd(i,t,e){const n=new Ls(i,t,e);return n.texture.mapping=Ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function sa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Fv(i,t,e){const n=new Float32Array(ys),s=new I(0,1,0);return new ns({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fh(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function kd(){return new ns({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fh(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Hd(){return new ns({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function fh(){return`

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
	`}function Ov(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===oc||l===ac,h=l===Sr||l===br;if(c||h){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Bd(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Bd(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Bv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&_a("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function zv(i,t,e,n){const s={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete s[f.id];const m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER)}function c(d){const f=[],m=d.index,_=d.attributes.position;let x=0;if(m!==null){const R=m.array;x=m.version;for(let A=0,y=R.length;A<y;A+=3){const F=R[A+0],D=R[A+1],T=R[A+2];f.push(F,D,D,T,T,F)}}else if(_!==void 0){const R=_.array;x=_.version;for(let A=0,y=R.length/3-1;A<y;A+=3){const F=A+0,D=A+1,T=A+2;f.push(F,D,D,T,T,F)}}else return;const g=new(Bu(f)?Gu:Hu)(f,1);g.version=x;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){const f=r.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function kv(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*o),e.update(m,n,1)}function c(f,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,f*o,_),e.update(m,n,_))}function h(f,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,_);let g=0;for(let p=0;p<_;p++)g+=m[p];e.update(g,n,1)}function d(f,m,_,x){if(_===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,m[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,x,0,_);let p=0;for(let R=0;R<_;R++)p+=m[R]*x[R];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Hv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gv(i,t,e){const n=new WeakMap,s=new We;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let b=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var m=b;f!==void 0&&f.texture.dispose();const _=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],R=a.morphAttributes.normal||[],A=a.morphAttributes.color||[];let y=0;_===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let F=a.attributes.position.count*y,D=1;F>t.maxTextureSize&&(D=Math.ceil(F/t.maxTextureSize),F=t.maxTextureSize);const T=new Float32Array(F*D*4*d),P=new zu(T,F,D,d);P.type=Pi,P.needsUpdate=!0;const w=y*4;for(let N=0;N<d;N++){const $=p[N],Y=R[N],nt=A[N],ct=F*D*4*N;for(let st=0;st<$.count;st++){const pt=st*w;_===!0&&(s.fromBufferAttribute($,st),T[ct+pt+0]=s.x,T[ct+pt+1]=s.y,T[ct+pt+2]=s.z,T[ct+pt+3]=0),x===!0&&(s.fromBufferAttribute(Y,st),T[ct+pt+4]=s.x,T[ct+pt+5]=s.y,T[ct+pt+6]=s.z,T[ct+pt+7]=0),g===!0&&(s.fromBufferAttribute(nt,st),T[ct+pt+8]=s.x,T[ct+pt+9]=s.y,T[ct+pt+10]=s.z,T[ct+pt+11]=nt.itemSize===4?s.w:1)}}f={count:d,texture:P,size:new Bt(F,D)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let _=0;for(let g=0;g<c.length;g++)_+=c[g];const x=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Vv(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const hf=new wn,Gd=new $u(1,1),df=new zu,uf=new L0,ff=new Xu,Vd=[],Wd=[],Xd=new Float32Array(16),Yd=new Float32Array(9),qd=new Float32Array(4);function Pr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Vd[s];if(r===void 0&&(r=new Float32Array(s),Vd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function hn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function dn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oa(i,t){let e=Wd[t];e===void 0&&(e=new Int32Array(t),Wd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Wv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Xv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2fv(this.addr,t),dn(e,t)}}function Yv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;i.uniform3fv(this.addr,t),dn(e,t)}}function qv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4fv(this.addr,t),dn(e,t)}}function Zv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(hn(e,n))return;qd.set(n),i.uniformMatrix2fv(this.addr,!1,qd),dn(e,n)}}function $v(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(hn(e,n))return;Yd.set(n),i.uniformMatrix3fv(this.addr,!1,Yd),dn(e,n)}}function Kv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(hn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(hn(e,n))return;Xd.set(n),i.uniformMatrix4fv(this.addr,!1,Xd),dn(e,n)}}function Jv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function jv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2iv(this.addr,t),dn(e,t)}}function Qv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3iv(this.addr,t),dn(e,t)}}function t1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4iv(this.addr,t),dn(e,t)}}function e1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function n1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;i.uniform2uiv(this.addr,t),dn(e,t)}}function i1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;i.uniform3uiv(this.addr,t),dn(e,t)}}function s1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;i.uniform4uiv(this.addr,t),dn(e,t)}}function r1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Gd.compareFunction=Ou,r=Gd):r=hf,e.setTexture2D(t||r,s)}function o1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||uf,s)}function a1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ff,s)}function l1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||df,s)}function c1(i){switch(i){case 5126:return Wv;case 35664:return Xv;case 35665:return Yv;case 35666:return qv;case 35674:return Zv;case 35675:return $v;case 35676:return Kv;case 5124:case 35670:return Jv;case 35667:case 35671:return jv;case 35668:case 35672:return Qv;case 35669:case 35673:return t1;case 5125:return e1;case 36294:return n1;case 36295:return i1;case 36296:return s1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return o1;case 35680:case 36300:case 36308:case 36293:return a1;case 36289:case 36303:case 36311:case 36292:return l1}}function h1(i,t){i.uniform1fv(this.addr,t)}function d1(i,t){const e=Pr(t,this.size,2);i.uniform2fv(this.addr,e)}function u1(i,t){const e=Pr(t,this.size,3);i.uniform3fv(this.addr,e)}function f1(i,t){const e=Pr(t,this.size,4);i.uniform4fv(this.addr,e)}function p1(i,t){const e=Pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function m1(i,t){const e=Pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function g1(i,t){const e=Pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _1(i,t){i.uniform1iv(this.addr,t)}function v1(i,t){i.uniform2iv(this.addr,t)}function x1(i,t){i.uniform3iv(this.addr,t)}function M1(i,t){i.uniform4iv(this.addr,t)}function y1(i,t){i.uniform1uiv(this.addr,t)}function S1(i,t){i.uniform2uiv(this.addr,t)}function b1(i,t){i.uniform3uiv(this.addr,t)}function E1(i,t){i.uniform4uiv(this.addr,t)}function w1(i,t,e){const n=this.cache,s=t.length,r=Oa(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||hf,r[o])}function T1(i,t,e){const n=this.cache,s=t.length,r=Oa(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||uf,r[o])}function A1(i,t,e){const n=this.cache,s=t.length,r=Oa(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ff,r[o])}function R1(i,t,e){const n=this.cache,s=t.length,r=Oa(e,s);hn(n,r)||(i.uniform1iv(this.addr,r),dn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||df,r[o])}function C1(i){switch(i){case 5126:return h1;case 35664:return d1;case 35665:return u1;case 35666:return f1;case 35674:return p1;case 35675:return m1;case 35676:return g1;case 5124:case 35670:return _1;case 35667:case 35671:return v1;case 35668:case 35672:return x1;case 35669:case 35673:return M1;case 5125:return y1;case 36294:return S1;case 36295:return b1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return w1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return A1;case 36289:case 36303:case 36311:case 36292:return R1}}class P1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=c1(e.type)}}class L1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=C1(e.type)}}class D1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Pl=/(\w+)(\])?(\[|\.)?/g;function Zd(i,t){i.seq.push(t),i.map[t.id]=t}function I1(i,t,e){const n=i.name,s=n.length;for(Pl.lastIndex=0;;){const r=Pl.exec(n),o=Pl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Zd(e,c===void 0?new P1(a,i,t):new L1(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new D1(a),Zd(e,d)),e=d}}}class va{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);I1(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function $d(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const U1=37297;let N1=0;function F1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Kd=new _e;function O1(i){Oe._getMatrix(Kd,Oe.workingColorSpace,i);const t=`mat3( ${Kd.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(i)){case Sa:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jd(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+F1(i.getShaderSource(t),o)}else return s}function B1(i,t){const e=O1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function z1(i,t){let e;switch(t){case Vp:e="Linear";break;case Wp:e="Reinhard";break;case Xp:e="Cineon";break;case Eu:e="ACESFilmic";break;case qp:e="AgX";break;case Zp:e="Neutral";break;case Yp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ra=new I;function k1(){Oe.getLuminanceCoefficients(ra);const i=ra.x.toFixed(4),t=ra.y.toFixed(4),e=ra.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function G1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function V1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function $r(i){return i!==""}function jd(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Qd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const W1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(i){return i.replace(W1,Y1)}const X1=new Map;function Y1(i,t){let e=xe[t];if(e===void 0){const n=X1.get(t);if(n!==void 0)e=xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Hc(e)}const q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tu(i){return i.replace(q1,Z1)}function Z1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function $1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===yu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Su?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ti&&(t="SHADOWMAP_TYPE_VSM"),t}function K1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Sr:case br:t="ENVMAP_TYPE_CUBE";break;case Ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function J1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case br:t="ENVMAP_MODE_REFRACTION";break}return t}function j1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bu:t="ENVMAP_BLENDING_MULTIPLY";break;case Hp:t="ENVMAP_BLENDING_MIX";break;case Gp:t="ENVMAP_BLENDING_ADD";break}return t}function Q1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function tx(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=$1(e),c=K1(e),h=J1(e),d=j1(e),f=Q1(e),m=H1(e),_=G1(r),x=s.createProgram();let g,p,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter($r).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter($r).join(`
`),p.length>0&&(p+=`
`)):(g=[eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),p=[eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ts?"#define TONE_MAPPING":"",e.toneMapping!==ts?xe.tonemapping_pars_fragment:"",e.toneMapping!==ts?z1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,B1("linearToOutputTexel",e.outputColorSpace),k1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($r).join(`
`)),o=Hc(o),o=jd(o,e),o=Qd(o,e),a=Hc(a),a=jd(a,e),a=Qd(a,e),o=tu(o),a=tu(a),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===$h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const A=R+g+o,y=R+p+a,F=$d(s,s.VERTEX_SHADER,A),D=$d(s,s.FRAGMENT_SHADER,y);s.attachShader(x,F),s.attachShader(x,D),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(N){if(i.debug.checkShaderErrors){const $=s.getProgramInfoLog(x).trim(),Y=s.getShaderInfoLog(F).trim(),nt=s.getShaderInfoLog(D).trim();let ct=!0,st=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(ct=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,F,D);else{const pt=Jd(s,F,"vertex"),et=Jd(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+$+`
`+pt+`
`+et)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(Y===""||nt==="")&&(st=!1);st&&(N.diagnostics={runnable:ct,programLog:$,vertexShader:{log:Y,prefix:g},fragmentShader:{log:nt,prefix:p}})}s.deleteShader(F),s.deleteShader(D),P=new va(s,x),w=V1(s,x)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,U1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=N1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=F,this.fragmentShader=D,this}let ex=0;class nx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ix(t),e.set(t,n)),n}}class ix{constructor(t){this.id=ex++,this.code=t,this.usedTimes=0}}function sx(i,t,e,n,s,r,o){const a=new nh,l=new nx,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,b,N,$,Y){const nt=$.fog,ct=Y.geometry,st=w.isMeshStandardMaterial?$.environment:null,pt=(w.isMeshStandardMaterial?e:t).get(w.envMap||st),et=pt&&pt.mapping===Ia?pt.image.height:null,Rt=_[w.type];w.precision!==null&&(m=s.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));const zt=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Jt=zt!==void 0?zt.length:0;let gt=0;ct.morphAttributes.position!==void 0&&(gt=1),ct.morphAttributes.normal!==void 0&&(gt=2),ct.morphAttributes.color!==void 0&&(gt=3);let te,G,Mt,Gt;if(Rt){const Re=ci[Rt];te=Re.vertexShader,G=Re.fragmentShader}else te=w.vertexShader,G=w.fragmentShader,l.update(w),Mt=l.getVertexShaderID(w),Gt=l.getFragmentShaderID(w);const It=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),it=Y.isInstancedMesh===!0,u=Y.isBatchedMesh===!0,z=!!w.map,O=!!w.matcap,j=!!pt,C=!!w.aoMap,St=!!w.lightMap,vt=!!w.bumpMap,Qt=!!w.normalMap,wt=!!w.displacementMap,Vt=!!w.emissiveMap,Wt=!!w.metalnessMap,L=!!w.roughnessMap,S=w.anisotropy>0,q=w.clearcoat>0,ht=w.dispersion>0,mt=w.iridescence>0,rt=w.sheen>0,$t=w.transmission>0,Et=S&&!!w.anisotropyMap,bt=q&&!!w.clearcoatMap,he=q&&!!w.clearcoatNormalMap,yt=q&&!!w.clearcoatRoughnessMap,Ft=mt&&!!w.iridescenceMap,le=mt&&!!w.iridescenceThicknessMap,pe=rt&&!!w.sheenColorMap,qt=rt&&!!w.sheenRoughnessMap,ye=!!w.specularMap,fe=!!w.specularColorMap,Ae=!!w.specularIntensityMap,k=$t&&!!w.transmissionMap,Ot=$t&&!!w.thicknessMap,tt=!!w.gradientMap,lt=!!w.alphaMap,Lt=w.alphaTest>0,At=!!w.alphaHash,me=!!w.extensions;let qe=ts;w.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(qe=i.toneMapping);const sn={shaderID:Rt,shaderType:w.type,shaderName:w.name,vertexShader:te,fragmentShader:G,defines:w.defines,customVertexShaderID:Mt,customFragmentShaderID:Gt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:u,batchingColor:u&&Y._colorsTexture!==null,instancing:it,instancingColor:it&&Y.instanceColor!==null,instancingMorph:it&&Y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Er,alphaToCoverage:!!w.alphaToCoverage,map:z,matcap:O,envMap:j,envMapMode:j&&pt.mapping,envMapCubeUVHeight:et,aoMap:C,lightMap:St,bumpMap:vt,normalMap:Qt,displacementMap:f&&wt,emissiveMap:Vt,normalMapObjectSpace:Qt&&w.normalMapType===jp,normalMapTangentSpace:Qt&&w.normalMapType===Fu,metalnessMap:Wt,roughnessMap:L,anisotropy:S,anisotropyMap:Et,clearcoat:q,clearcoatMap:bt,clearcoatNormalMap:he,clearcoatRoughnessMap:yt,dispersion:ht,iridescence:mt,iridescenceMap:Ft,iridescenceThicknessMap:le,sheen:rt,sheenColorMap:pe,sheenRoughnessMap:qt,specularMap:ye,specularColorMap:fe,specularIntensityMap:Ae,transmission:$t,transmissionMap:k,thicknessMap:Ot,gradientMap:tt,opaque:w.transparent===!1&&w.blending===gr&&w.alphaToCoverage===!1,alphaMap:lt,alphaTest:Lt,alphaHash:At,combine:w.combine,mapUv:z&&x(w.map.channel),aoMapUv:C&&x(w.aoMap.channel),lightMapUv:St&&x(w.lightMap.channel),bumpMapUv:vt&&x(w.bumpMap.channel),normalMapUv:Qt&&x(w.normalMap.channel),displacementMapUv:wt&&x(w.displacementMap.channel),emissiveMapUv:Vt&&x(w.emissiveMap.channel),metalnessMapUv:Wt&&x(w.metalnessMap.channel),roughnessMapUv:L&&x(w.roughnessMap.channel),anisotropyMapUv:Et&&x(w.anisotropyMap.channel),clearcoatMapUv:bt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:he&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:le&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:qt&&x(w.sheenRoughnessMap.channel),specularMapUv:ye&&x(w.specularMap.channel),specularColorMapUv:fe&&x(w.specularColorMap.channel),specularIntensityMapUv:Ae&&x(w.specularIntensityMap.channel),transmissionMapUv:k&&x(w.transmissionMap.channel),thicknessMapUv:Ot&&x(w.thicknessMap.channel),alphaMapUv:lt&&x(w.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(Qt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!ct.attributes.uv&&(z||lt),fog:!!nt,useFog:w.fog===!0,fogExp2:!!nt&&nt.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:re,skinning:Y.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:Jt,morphTextureStride:gt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:z&&w.map.isVideoTexture===!0&&Oe.getTransfer(w.map.colorSpace)===Ve,decodeVideoTextureEmissive:Vt&&w.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(w.emissiveMap.colorSpace)===Ve,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===En,flipSided:w.side===In,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:me&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&w.extensions.multiDraw===!0||u)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return sn.vertexUv1s=c.has(1),sn.vertexUv2s=c.has(2),sn.vertexUv3s=c.has(3),c.clear(),sn}function p(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const N in w.defines)b.push(N),b.push(w.defines[N]);return w.isRawShaderMaterial===!1&&(R(b,w),A(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function R(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function A(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){const b=_[w.type];let N;if(b){const $=ci[b];N=W0.clone($.uniforms)}else N=w.uniforms;return N}function F(w,b){let N;for(let $=0,Y=h.length;$<Y;$++){const nt=h[$];if(nt.cacheKey===b){N=nt,++N.usedTimes;break}}return N===void 0&&(N=new tx(i,b,w,r),h.push(N)),N}function D(w){if(--w.usedTimes===0){const b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function T(w){l.remove(w)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:F,releaseProgram:D,releaseShaderCache:T,programs:h,dispose:P}}function rx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ox(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function nu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function iu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,m,_,x,g){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:m,groupOrder:_,renderOrder:d.renderOrder,z:x,group:g},i[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=m,p.groupOrder=_,p.renderOrder=d.renderOrder,p.z=x,p.group=g),t++,p}function a(d,f,m,_,x,g){const p=o(d,f,m,_,x,g);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):e.push(p)}function l(d,f,m,_,x,g){const p=o(d,f,m,_,x,g);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||ox),n.length>1&&n.sort(f||nu),s.length>1&&s.sort(f||nu)}function h(){for(let d=t,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function ax(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new iu,i.set(n,[o])):s>=r.length?(o=new iu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function lx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Zt};break;case"SpotLight":e={position:new I,direction:new I,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function cx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let hx=0;function dx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ux(i){const t=new lx,e=cx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,r=new Xe,o=new Xe;function a(c){let h=0,d=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let m=0,_=0,x=0,g=0,p=0,R=0,A=0,y=0,F=0,D=0,T=0;c.sort(dx);for(let w=0,b=c.length;w<b;w++){const N=c[w],$=N.color,Y=N.intensity,nt=N.distance,ct=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)h+=$.r*Y,d+=$.g*Y,f+=$.b*Y;else if(N.isLightProbe){for(let st=0;st<9;st++)n.probe[st].addScaledVector(N.sh.coefficients[st],Y);T++}else if(N.isDirectionalLight){const st=t.get(N);if(st.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const pt=N.shadow,et=e.get(N);et.shadowIntensity=pt.intensity,et.shadowBias=pt.bias,et.shadowNormalBias=pt.normalBias,et.shadowRadius=pt.radius,et.shadowMapSize=pt.mapSize,n.directionalShadow[m]=et,n.directionalShadowMap[m]=ct,n.directionalShadowMatrix[m]=N.shadow.matrix,R++}n.directional[m]=st,m++}else if(N.isSpotLight){const st=t.get(N);st.position.setFromMatrixPosition(N.matrixWorld),st.color.copy($).multiplyScalar(Y),st.distance=nt,st.coneCos=Math.cos(N.angle),st.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),st.decay=N.decay,n.spot[x]=st;const pt=N.shadow;if(N.map&&(n.spotLightMap[F]=N.map,F++,pt.updateMatrices(N),N.castShadow&&D++),n.spotLightMatrix[x]=pt.matrix,N.castShadow){const et=e.get(N);et.shadowIntensity=pt.intensity,et.shadowBias=pt.bias,et.shadowNormalBias=pt.normalBias,et.shadowRadius=pt.radius,et.shadowMapSize=pt.mapSize,n.spotShadow[x]=et,n.spotShadowMap[x]=ct,y++}x++}else if(N.isRectAreaLight){const st=t.get(N);st.color.copy($).multiplyScalar(Y),st.halfWidth.set(N.width*.5,0,0),st.halfHeight.set(0,N.height*.5,0),n.rectArea[g]=st,g++}else if(N.isPointLight){const st=t.get(N);if(st.color.copy(N.color).multiplyScalar(N.intensity),st.distance=N.distance,st.decay=N.decay,N.castShadow){const pt=N.shadow,et=e.get(N);et.shadowIntensity=pt.intensity,et.shadowBias=pt.bias,et.shadowNormalBias=pt.normalBias,et.shadowRadius=pt.radius,et.shadowMapSize=pt.mapSize,et.shadowCameraNear=pt.camera.near,et.shadowCameraFar=pt.camera.far,n.pointShadow[_]=et,n.pointShadowMap[_]=ct,n.pointShadowMatrix[_]=N.shadow.matrix,A++}n.point[_]=st,_++}else if(N.isHemisphereLight){const st=t.get(N);st.skyColor.copy(N.color).multiplyScalar(Y),st.groundColor.copy(N.groundColor).multiplyScalar(Y),n.hemi[p]=st,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==m||P.pointLength!==_||P.spotLength!==x||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==R||P.numPointShadows!==A||P.numSpotShadows!==y||P.numSpotMaps!==F||P.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=g,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=y+F-D,n.spotLightMap.length=F,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=T,P.directionalLength=m,P.pointLength=_,P.spotLength=x,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=R,P.numPointShadows=A,P.numSpotShadows=y,P.numSpotMaps=F,P.numLightProbes=T,n.version=hx++)}function l(c,h){let d=0,f=0,m=0,_=0,x=0;const g=h.matrixWorldInverse;for(let p=0,R=c.length;p<R;p++){const A=c[p];if(A.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(A.isSpotLight){const y=n.spot[m];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),m++}else if(A.isRectAreaLight){const y=n.rectArea[_];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(A.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(A.width*.5,0,0),y.halfHeight.set(0,A.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(A.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(g),f++}else if(A.isHemisphereLight){const y=n.hemi[x];y.direction.setFromMatrixPosition(A.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function su(i){const t=new ux(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function fx(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new su(i),t.set(s,[a])):r>=o.length?(a=new su(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mx=`uniform sampler2D shadow_pass;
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
}`;function gx(i,t,e){let n=new rh;const s=new Bt,r=new Bt,o=new We,a=new Im({depthPacking:Jp}),l=new Um,c={},h=e.maxTextureSize,d={[es]:In,[In]:es,[En]:En},f=new ns({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:px,fragmentShader:mx}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new nn;_.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Tt(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yu;let p=this.type;this.render=function(D,T,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||D.length===0)return;const w=i.getRenderTarget(),b=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),$=i.state;$.setBlending(Qi),$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const Y=p!==Ti&&this.type===Ti,nt=p===Ti&&this.type!==Ti;for(let ct=0,st=D.length;ct<st;ct++){const pt=D[ct],et=pt.shadow;if(et===void 0){console.warn("THREE.WebGLShadowMap:",pt,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);const Rt=et.getFrameExtents();if(s.multiply(Rt),r.copy(et.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Rt.x),s.x=r.x*Rt.x,et.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Rt.y),s.y=r.y*Rt.y,et.mapSize.y=r.y)),et.map===null||Y===!0||nt===!0){const Jt=this.type!==Ti?{minFilter:ri,magFilter:ri}:{};et.map!==null&&et.map.dispose(),et.map=new Ls(s.x,s.y,Jt),et.map.texture.name=pt.name+".shadowMap",et.camera.updateProjectionMatrix()}i.setRenderTarget(et.map),i.clear();const zt=et.getViewportCount();for(let Jt=0;Jt<zt;Jt++){const gt=et.getViewport(Jt);o.set(r.x*gt.x,r.y*gt.y,r.x*gt.z,r.y*gt.w),$.viewport(o),et.updateMatrices(pt,Jt),n=et.getFrustum(),y(T,P,et.camera,pt,this.type)}et.isPointLightShadow!==!0&&this.type===Ti&&R(et,P),et.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,b,N)};function R(D,T){const P=t.update(x);f.defines.VSM_SAMPLES!==D.blurSamples&&(f.defines.VSM_SAMPLES=D.blurSamples,m.defines.VSM_SAMPLES=D.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Ls(s.x,s.y)),f.uniforms.shadow_pass.value=D.map.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(T,null,P,f,x,null),m.uniforms.shadow_pass.value=D.mapPass.texture,m.uniforms.resolution.value=D.mapSize,m.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(T,null,P,m,x,null)}function A(D,T,P,w){let b=null;const N=P.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(N!==void 0)b=N;else if(b=P.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const $=b.uuid,Y=T.uuid;let nt=c[$];nt===void 0&&(nt={},c[$]=nt);let ct=nt[Y];ct===void 0&&(ct=b.clone(),nt[Y]=ct,T.addEventListener("dispose",F)),b=ct}if(b.visible=T.visible,b.wireframe=T.wireframe,w===Ti?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:d[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const $=i.properties.get(b);$.light=P}return b}function y(D,T,P,w,b){if(D.visible===!1)return;if(D.layers.test(T.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&b===Ti)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,D.matrixWorld);const Y=t.update(D),nt=D.material;if(Array.isArray(nt)){const ct=Y.groups;for(let st=0,pt=ct.length;st<pt;st++){const et=ct[st],Rt=nt[et.materialIndex];if(Rt&&Rt.visible){const zt=A(D,Rt,w,b);D.onBeforeShadow(i,D,T,P,Y,zt,et),i.renderBufferDirect(P,null,Y,zt,D,et),D.onAfterShadow(i,D,T,P,Y,zt,et)}}}else if(nt.visible){const ct=A(D,nt,w,b);D.onBeforeShadow(i,D,T,P,Y,ct,null),i.renderBufferDirect(P,null,Y,ct,D,null),D.onAfterShadow(i,D,T,P,Y,ct,null)}}const $=D.children;for(let Y=0,nt=$.length;Y<nt;Y++)y($[Y],T,P,w,b)}function F(D){D.target.removeEventListener("dispose",F);for(const P in c){const w=c[P],b=D.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const _x={[Ql]:tc,[ec]:sc,[nc]:rc,[yr]:ic,[tc]:Ql,[sc]:ec,[rc]:nc,[ic]:yr};function vx(i,t){function e(){let k=!1;const Ot=new We;let tt=null;const lt=new We(0,0,0,0);return{setMask:function(Lt){tt!==Lt&&!k&&(i.colorMask(Lt,Lt,Lt,Lt),tt=Lt)},setLocked:function(Lt){k=Lt},setClear:function(Lt,At,me,qe,sn){sn===!0&&(Lt*=qe,At*=qe,me*=qe),Ot.set(Lt,At,me,qe),lt.equals(Ot)===!1&&(i.clearColor(Lt,At,me,qe),lt.copy(Ot))},reset:function(){k=!1,tt=null,lt.set(-1,0,0,0)}}}function n(){let k=!1,Ot=!1,tt=null,lt=null,Lt=null;return{setReversed:function(At){if(Ot!==At){const me=t.get("EXT_clip_control");At?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),Ot=At;const qe=Lt;Lt=null,this.setClear(qe)}},getReversed:function(){return Ot},setTest:function(At){At?It(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(At){tt!==At&&!k&&(i.depthMask(At),tt=At)},setFunc:function(At){if(Ot&&(At=_x[At]),lt!==At){switch(At){case Ql:i.depthFunc(i.NEVER);break;case tc:i.depthFunc(i.ALWAYS);break;case ec:i.depthFunc(i.LESS);break;case yr:i.depthFunc(i.LEQUAL);break;case nc:i.depthFunc(i.EQUAL);break;case ic:i.depthFunc(i.GEQUAL);break;case sc:i.depthFunc(i.GREATER);break;case rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=At}},setLocked:function(At){k=At},setClear:function(At){Lt!==At&&(Ot&&(At=1-At),i.clearDepth(At),Lt=At)},reset:function(){k=!1,tt=null,lt=null,Lt=null,Ot=!1}}}function s(){let k=!1,Ot=null,tt=null,lt=null,Lt=null,At=null,me=null,qe=null,sn=null;return{setTest:function(Re){k||(Re?It(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(Re){Ot!==Re&&!k&&(i.stencilMask(Re),Ot=Re)},setFunc:function(Re,Tn,Gn){(tt!==Re||lt!==Tn||Lt!==Gn)&&(i.stencilFunc(Re,Tn,Gn),tt=Re,lt=Tn,Lt=Gn)},setOp:function(Re,Tn,Gn){(At!==Re||me!==Tn||qe!==Gn)&&(i.stencilOp(Re,Tn,Gn),At=Re,me=Tn,qe=Gn)},setLocked:function(Re){k=Re},setClear:function(Re){sn!==Re&&(i.clearStencil(Re),sn=Re)},reset:function(){k=!1,Ot=null,tt=null,lt=null,Lt=null,At=null,me=null,qe=null,sn=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,m=[],_=null,x=!1,g=null,p=null,R=null,A=null,y=null,F=null,D=null,T=new Zt(0,0,0),P=0,w=!1,b=null,N=null,$=null,Y=null,nt=null;const ct=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let st=!1,pt=0;const et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(et)[1]),st=pt>=1):et.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),st=pt>=2);let Rt=null,zt={};const Jt=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),te=new We().fromArray(Jt),G=new We().fromArray(gt);function Mt(k,Ot,tt,lt){const Lt=new Uint8Array(4),At=i.createTexture();i.bindTexture(k,At),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<tt;me++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Ot,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(Ot+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return At}const Gt={};Gt[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Gt[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Gt[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),It(i.DEPTH_TEST),o.setFunc(yr),vt(!1),Qt(Xh),It(i.CULL_FACE),C(Qi);function It(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function re(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function it(k,Ot){return d[k]!==Ot?(i.bindFramebuffer(k,Ot),d[k]=Ot,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ot),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ot),!0):!1}function u(k,Ot){let tt=m,lt=!1;if(k){tt=f.get(Ot),tt===void 0&&(tt=[],f.set(Ot,tt));const Lt=k.textures;if(tt.length!==Lt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let At=0,me=Lt.length;At<me;At++)tt[At]=i.COLOR_ATTACHMENT0+At;tt.length=Lt.length,lt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,lt=!0);lt&&i.drawBuffers(tt)}function z(k){return _!==k?(i.useProgram(k),_=k,!0):!1}const O={[Ms]:i.FUNC_ADD,[Ep]:i.FUNC_SUBTRACT,[wp]:i.FUNC_REVERSE_SUBTRACT};O[Tp]=i.MIN,O[Ap]=i.MAX;const j={[Rp]:i.ZERO,[Cp]:i.ONE,[Pp]:i.SRC_COLOR,[Jl]:i.SRC_ALPHA,[Fp]:i.SRC_ALPHA_SATURATE,[Up]:i.DST_COLOR,[Dp]:i.DST_ALPHA,[Lp]:i.ONE_MINUS_SRC_COLOR,[jl]:i.ONE_MINUS_SRC_ALPHA,[Np]:i.ONE_MINUS_DST_COLOR,[Ip]:i.ONE_MINUS_DST_ALPHA,[Op]:i.CONSTANT_COLOR,[Bp]:i.ONE_MINUS_CONSTANT_COLOR,[zp]:i.CONSTANT_ALPHA,[kp]:i.ONE_MINUS_CONSTANT_ALPHA};function C(k,Ot,tt,lt,Lt,At,me,qe,sn,Re){if(k===Qi){x===!0&&(re(i.BLEND),x=!1);return}if(x===!1&&(It(i.BLEND),x=!0),k!==bp){if(k!==g||Re!==w){if((p!==Ms||y!==Ms)&&(i.blendEquation(i.FUNC_ADD),p=Ms,y=Ms),Re)switch(k){case gr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ya:i.blendFunc(i.ONE,i.ONE);break;case Yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case gr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ya:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}R=null,A=null,F=null,D=null,T.set(0,0,0),P=0,g=k,w=Re}return}Lt=Lt||Ot,At=At||tt,me=me||lt,(Ot!==p||Lt!==y)&&(i.blendEquationSeparate(O[Ot],O[Lt]),p=Ot,y=Lt),(tt!==R||lt!==A||At!==F||me!==D)&&(i.blendFuncSeparate(j[tt],j[lt],j[At],j[me]),R=tt,A=lt,F=At,D=me),(qe.equals(T)===!1||sn!==P)&&(i.blendColor(qe.r,qe.g,qe.b,sn),T.copy(qe),P=sn),g=k,w=!1}function St(k,Ot){k.side===En?re(i.CULL_FACE):It(i.CULL_FACE);let tt=k.side===In;Ot&&(tt=!tt),vt(tt),k.blending===gr&&k.transparent===!1?C(Qi):C(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const lt=k.stencilWrite;a.setTest(lt),lt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Vt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?It(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(k){b!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),b=k)}function Qt(k){k!==yp?(It(i.CULL_FACE),k!==N&&(k===Xh?i.cullFace(i.BACK):k===Sp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),N=k}function wt(k){k!==$&&(st&&i.lineWidth(k),$=k)}function Vt(k,Ot,tt){k?(It(i.POLYGON_OFFSET_FILL),(Y!==Ot||nt!==tt)&&(i.polygonOffset(Ot,tt),Y=Ot,nt=tt)):re(i.POLYGON_OFFSET_FILL)}function Wt(k){k?It(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function L(k){k===void 0&&(k=i.TEXTURE0+ct-1),Rt!==k&&(i.activeTexture(k),Rt=k)}function S(k,Ot,tt){tt===void 0&&(Rt===null?tt=i.TEXTURE0+ct-1:tt=Rt);let lt=zt[tt];lt===void 0&&(lt={type:void 0,texture:void 0},zt[tt]=lt),(lt.type!==k||lt.texture!==Ot)&&(Rt!==tt&&(i.activeTexture(tt),Rt=tt),i.bindTexture(k,Ot||Gt[k]),lt.type=k,lt.texture=Ot)}function q(){const k=zt[Rt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ht(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function mt(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function $t(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function bt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ft(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(k){te.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),te.copy(k))}function qt(k){G.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),G.copy(k))}function ye(k,Ot){let tt=c.get(Ot);tt===void 0&&(tt=new WeakMap,c.set(Ot,tt));let lt=tt.get(k);lt===void 0&&(lt=i.getUniformBlockIndex(Ot,k.name),tt.set(k,lt))}function fe(k,Ot){const lt=c.get(Ot).get(k);l.get(Ot)!==lt&&(i.uniformBlockBinding(Ot,lt,k.__bindingPointIndex),l.set(Ot,lt))}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Rt=null,zt={},d={},f=new WeakMap,m=[],_=null,x=!1,g=null,p=null,R=null,A=null,y=null,F=null,D=null,T=new Zt(0,0,0),P=0,w=!1,b=null,N=null,$=null,Y=null,nt=null,te.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:It,disable:re,bindFramebuffer:it,drawBuffers:u,useProgram:z,setBlending:C,setMaterial:St,setFlipSided:vt,setCullFace:Qt,setLineWidth:wt,setPolygonOffset:Vt,setScissorTest:Wt,activeTexture:L,bindTexture:S,unbindTexture:q,compressedTexImage2D:ht,compressedTexImage3D:mt,texImage2D:Ft,texImage3D:le,updateUBOMapping:ye,uniformBlockBinding:fe,texStorage2D:he,texStorage3D:yt,texSubImage2D:rt,texSubImage3D:$t,compressedTexSubImage2D:Et,compressedTexSubImage3D:bt,scissor:pe,viewport:qt,reset:Ae}}function xx(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,S){return m?new OffscreenCanvas(L,S):lo("canvas")}function x(L,S,q){let ht=1;const mt=Wt(L);if((mt.width>q||mt.height>q)&&(ht=q/Math.max(mt.width,mt.height)),ht<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const rt=Math.floor(ht*mt.width),$t=Math.floor(ht*mt.height);d===void 0&&(d=_(rt,$t));const Et=S?_(rt,$t):d;return Et.width=rt,Et.height=$t,Et.getContext("2d").drawImage(L,0,0,rt,$t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+rt+"x"+$t+")."),Et}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(L,S,q,ht,mt=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let rt=S;if(S===i.RED&&(q===i.FLOAT&&(rt=i.R32F),q===i.HALF_FLOAT&&(rt=i.R16F),q===i.UNSIGNED_BYTE&&(rt=i.R8)),S===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(rt=i.R8UI),q===i.UNSIGNED_SHORT&&(rt=i.R16UI),q===i.UNSIGNED_INT&&(rt=i.R32UI),q===i.BYTE&&(rt=i.R8I),q===i.SHORT&&(rt=i.R16I),q===i.INT&&(rt=i.R32I)),S===i.RG&&(q===i.FLOAT&&(rt=i.RG32F),q===i.HALF_FLOAT&&(rt=i.RG16F),q===i.UNSIGNED_BYTE&&(rt=i.RG8)),S===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(rt=i.RG8UI),q===i.UNSIGNED_SHORT&&(rt=i.RG16UI),q===i.UNSIGNED_INT&&(rt=i.RG32UI),q===i.BYTE&&(rt=i.RG8I),q===i.SHORT&&(rt=i.RG16I),q===i.INT&&(rt=i.RG32I)),S===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),q===i.UNSIGNED_INT&&(rt=i.RGB32UI),q===i.BYTE&&(rt=i.RGB8I),q===i.SHORT&&(rt=i.RGB16I),q===i.INT&&(rt=i.RGB32I)),S===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),q===i.UNSIGNED_INT&&(rt=i.RGBA32UI),q===i.BYTE&&(rt=i.RGBA8I),q===i.SHORT&&(rt=i.RGBA16I),q===i.INT&&(rt=i.RGBA32I)),S===i.RGB&&q===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),S===i.RGBA){const $t=mt?Sa:Oe.getTransfer(ht);q===i.FLOAT&&(rt=i.RGBA32F),q===i.HALF_FLOAT&&(rt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(rt=$t===Ve?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function y(L,S){let q;return L?S===null||S===Ps||S===so?q=i.DEPTH24_STENCIL8:S===Pi?q=i.DEPTH32F_STENCIL8:S===io&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ps||S===so?q=i.DEPTH_COMPONENT24:S===Pi?q=i.DEPTH_COMPONENT32F:S===io&&(q=i.DEPTH_COMPONENT16),q}function F(L,S){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==ri&&L.minFilter!==pn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function D(L){const S=L.target;S.removeEventListener("dispose",D),P(S),S.isVideoTexture&&h.delete(S)}function T(L){const S=L.target;S.removeEventListener("dispose",T),b(S)}function P(L){const S=n.get(L);if(S.__webglInit===void 0)return;const q=L.source,ht=f.get(q);if(ht){const mt=ht[S.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&w(L),Object.keys(ht).length===0&&f.delete(q)}n.remove(L)}function w(L){const S=n.get(L);i.deleteTexture(S.__webglTexture);const q=L.source,ht=f.get(q);delete ht[S.__cacheKey],o.memory.textures--}function b(L){const S=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(S.__webglFramebuffer[ht]))for(let mt=0;mt<S.__webglFramebuffer[ht].length;mt++)i.deleteFramebuffer(S.__webglFramebuffer[ht][mt]);else i.deleteFramebuffer(S.__webglFramebuffer[ht]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ht])}else{if(Array.isArray(S.__webglFramebuffer))for(let ht=0;ht<S.__webglFramebuffer.length;ht++)i.deleteFramebuffer(S.__webglFramebuffer[ht]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ht=0;ht<S.__webglColorRenderbuffer.length;ht++)S.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ht]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const q=L.textures;for(let ht=0,mt=q.length;ht<mt;ht++){const rt=n.get(q[ht]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),o.memory.textures--),n.remove(q[ht])}n.remove(L)}let N=0;function $(){N=0}function Y(){const L=N;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),N+=1,L}function nt(L){const S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function ct(L,S){const q=n.get(L);if(L.isVideoTexture&&wt(L),L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){const ht=L.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(q,L,S);return}}e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+S)}function st(L,S){const q=n.get(L);if(L.version>0&&q.__version!==L.version){G(q,L,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+S)}function pt(L,S){const q=n.get(L);if(L.version>0&&q.__version!==L.version){G(q,L,S);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+S)}function et(L,S){const q=n.get(L);if(L.version>0&&q.__version!==L.version){Mt(q,L,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+S)}const Rt={[Cs]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[lc]:i.MIRRORED_REPEAT},zt={[ri]:i.NEAREST,[$p]:i.NEAREST_MIPMAP_NEAREST,[To]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[$a]:i.LINEAR_MIPMAP_NEAREST,[Es]:i.LINEAR_MIPMAP_LINEAR},Jt={[Qp]:i.NEVER,[r0]:i.ALWAYS,[t0]:i.LESS,[Ou]:i.LEQUAL,[e0]:i.EQUAL,[s0]:i.GEQUAL,[n0]:i.GREATER,[i0]:i.NOTEQUAL};function gt(L,S){if(S.type===Pi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===pn||S.magFilter===$a||S.magFilter===To||S.magFilter===Es||S.minFilter===pn||S.minFilter===$a||S.minFilter===To||S.minFilter===Es)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Rt[S.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Rt[S.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Rt[S.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,zt[S.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,zt[S.minFilter]),S.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Jt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ri||S.minFilter!==To&&S.minFilter!==Es||S.type===Pi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function te(L,S){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",D));const ht=S.source;let mt=f.get(ht);mt===void 0&&(mt={},f.set(ht,mt));const rt=nt(S);if(rt!==L.__cacheKey){mt[rt]===void 0&&(mt[rt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),mt[rt].usedTimes++;const $t=mt[L.__cacheKey];$t!==void 0&&(mt[L.__cacheKey].usedTimes--,$t.usedTimes===0&&w(S)),L.__cacheKey=rt,L.__webglTexture=mt[rt].texture}return q}function G(L,S,q){let ht=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ht=i.TEXTURE_3D);const mt=te(L,S),rt=S.source;e.bindTexture(ht,L.__webglTexture,i.TEXTURE0+q);const $t=n.get(rt);if(rt.version!==$t.__version||mt===!0){e.activeTexture(i.TEXTURE0+q);const Et=Oe.getPrimaries(Oe.workingColorSpace),bt=S.colorSpace===$i?null:Oe.getPrimaries(S.colorSpace),he=S.colorSpace===$i||Et===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let yt=x(S.image,!1,s.maxTextureSize);yt=Vt(S,yt);const Ft=r.convert(S.format,S.colorSpace),le=r.convert(S.type);let pe=A(S.internalFormat,Ft,le,S.colorSpace,S.isVideoTexture);gt(ht,S);let qt;const ye=S.mipmaps,fe=S.isVideoTexture!==!0,Ae=$t.__version===void 0||mt===!0,k=rt.dataReady,Ot=F(S,yt);if(S.isDepthTexture)pe=y(S.format===oo,S.type),Ae&&(fe?e.texStorage2D(i.TEXTURE_2D,1,pe,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,pe,yt.width,yt.height,0,Ft,le,null));else if(S.isDataTexture)if(ye.length>0){fe&&Ae&&e.texStorage2D(i.TEXTURE_2D,Ot,pe,ye[0].width,ye[0].height);for(let tt=0,lt=ye.length;tt<lt;tt++)qt=ye[tt],fe?k&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,qt.width,qt.height,Ft,le,qt.data):e.texImage2D(i.TEXTURE_2D,tt,pe,qt.width,qt.height,0,Ft,le,qt.data);S.generateMipmaps=!1}else fe?(Ae&&e.texStorage2D(i.TEXTURE_2D,Ot,pe,yt.width,yt.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt.width,yt.height,Ft,le,yt.data)):e.texImage2D(i.TEXTURE_2D,0,pe,yt.width,yt.height,0,Ft,le,yt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){fe&&Ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,pe,ye[0].width,ye[0].height,yt.depth);for(let tt=0,lt=ye.length;tt<lt;tt++)if(qt=ye[tt],S.format!==ii)if(Ft!==null)if(fe){if(k)if(S.layerUpdates.size>0){const Lt=Ud(qt.width,qt.height,S.format,S.type);for(const At of S.layerUpdates){const me=qt.data.subarray(At*Lt/qt.data.BYTES_PER_ELEMENT,(At+1)*Lt/qt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,At,qt.width,qt.height,1,Ft,me)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,qt.width,qt.height,yt.depth,Ft,qt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,pe,qt.width,qt.height,yt.depth,0,qt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,qt.width,qt.height,yt.depth,Ft,le,qt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,pe,qt.width,qt.height,yt.depth,0,Ft,le,qt.data)}else{fe&&Ae&&e.texStorage2D(i.TEXTURE_2D,Ot,pe,ye[0].width,ye[0].height);for(let tt=0,lt=ye.length;tt<lt;tt++)qt=ye[tt],S.format!==ii?Ft!==null?fe?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,qt.width,qt.height,Ft,qt.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,pe,qt.width,qt.height,0,qt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?k&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,qt.width,qt.height,Ft,le,qt.data):e.texImage2D(i.TEXTURE_2D,tt,pe,qt.width,qt.height,0,Ft,le,qt.data)}else if(S.isDataArrayTexture)if(fe){if(Ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,pe,yt.width,yt.height,yt.depth),k)if(S.layerUpdates.size>0){const tt=Ud(yt.width,yt.height,S.format,S.type);for(const lt of S.layerUpdates){const Lt=yt.data.subarray(lt*tt/yt.data.BYTES_PER_ELEMENT,(lt+1)*tt/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,yt.width,yt.height,1,Ft,le,Lt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Ft,le,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,pe,yt.width,yt.height,yt.depth,0,Ft,le,yt.data);else if(S.isData3DTexture)fe?(Ae&&e.texStorage3D(i.TEXTURE_3D,Ot,pe,yt.width,yt.height,yt.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Ft,le,yt.data)):e.texImage3D(i.TEXTURE_3D,0,pe,yt.width,yt.height,yt.depth,0,Ft,le,yt.data);else if(S.isFramebufferTexture){if(Ae)if(fe)e.texStorage2D(i.TEXTURE_2D,Ot,pe,yt.width,yt.height);else{let tt=yt.width,lt=yt.height;for(let Lt=0;Lt<Ot;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,pe,tt,lt,0,Ft,le,null),tt>>=1,lt>>=1}}else if(ye.length>0){if(fe&&Ae){const tt=Wt(ye[0]);e.texStorage2D(i.TEXTURE_2D,Ot,pe,tt.width,tt.height)}for(let tt=0,lt=ye.length;tt<lt;tt++)qt=ye[tt],fe?k&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Ft,le,qt):e.texImage2D(i.TEXTURE_2D,tt,pe,Ft,le,qt);S.generateMipmaps=!1}else if(fe){if(Ae){const tt=Wt(yt);e.texStorage2D(i.TEXTURE_2D,Ot,pe,tt.width,tt.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ft,le,yt)}else e.texImage2D(i.TEXTURE_2D,0,pe,Ft,le,yt);g(S)&&p(ht),$t.__version=rt.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Mt(L,S,q){if(S.image.length!==6)return;const ht=te(L,S),mt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+q);const rt=n.get(mt);if(mt.version!==rt.__version||ht===!0){e.activeTexture(i.TEXTURE0+q);const $t=Oe.getPrimaries(Oe.workingColorSpace),Et=S.colorSpace===$i?null:Oe.getPrimaries(S.colorSpace),bt=S.colorSpace===$i||$t===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const he=S.isCompressedTexture||S.image[0].isCompressedTexture,yt=S.image[0]&&S.image[0].isDataTexture,Ft=[];for(let lt=0;lt<6;lt++)!he&&!yt?Ft[lt]=x(S.image[lt],!0,s.maxCubemapSize):Ft[lt]=yt?S.image[lt].image:S.image[lt],Ft[lt]=Vt(S,Ft[lt]);const le=Ft[0],pe=r.convert(S.format,S.colorSpace),qt=r.convert(S.type),ye=A(S.internalFormat,pe,qt,S.colorSpace),fe=S.isVideoTexture!==!0,Ae=rt.__version===void 0||ht===!0,k=mt.dataReady;let Ot=F(S,le);gt(i.TEXTURE_CUBE_MAP,S);let tt;if(he){fe&&Ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ye,le.width,le.height);for(let lt=0;lt<6;lt++){tt=Ft[lt].mipmaps;for(let Lt=0;Lt<tt.length;Lt++){const At=tt[Lt];S.format!==ii?pe!==null?fe?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt,0,0,At.width,At.height,pe,At.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt,ye,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt,0,0,At.width,At.height,pe,qt,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt,ye,At.width,At.height,0,pe,qt,At.data)}}}else{if(tt=S.mipmaps,fe&&Ae){tt.length>0&&Ot++;const lt=Wt(Ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,ye,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(yt){fe?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Ft[lt].width,Ft[lt].height,pe,qt,Ft[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ye,Ft[lt].width,Ft[lt].height,0,pe,qt,Ft[lt].data);for(let Lt=0;Lt<tt.length;Lt++){const me=tt[Lt].image[lt].image;fe?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt+1,0,0,me.width,me.height,pe,qt,me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt+1,ye,me.width,me.height,0,pe,qt,me.data)}}else{fe?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,pe,qt,Ft[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ye,pe,qt,Ft[lt]);for(let Lt=0;Lt<tt.length;Lt++){const At=tt[Lt];fe?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt+1,0,0,pe,qt,At.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Lt+1,ye,pe,qt,At.image[lt])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),rt.__version=mt.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Gt(L,S,q,ht,mt,rt){const $t=r.convert(q.format,q.colorSpace),Et=r.convert(q.type),bt=A(q.internalFormat,$t,Et,q.colorSpace),he=n.get(S),yt=n.get(q);if(yt.__renderTarget=S,!he.__hasExternalTextures){const Ft=Math.max(1,S.width>>rt),le=Math.max(1,S.height>>rt);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,rt,bt,Ft,le,S.depth,0,$t,Et,null):e.texImage2D(mt,rt,bt,Ft,le,0,$t,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Qt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,mt,yt.__webglTexture,0,vt(S)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,mt,yt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(L,S,q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),S.depthBuffer){const ht=S.depthTexture,mt=ht&&ht.isDepthTexture?ht.type:null,rt=y(S.stencilBuffer,mt),$t=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=vt(S);Qt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,rt,S.width,S.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,rt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,rt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,$t,i.RENDERBUFFER,L)}else{const ht=S.textures;for(let mt=0;mt<ht.length;mt++){const rt=ht[mt],$t=r.convert(rt.format,rt.colorSpace),Et=r.convert(rt.type),bt=A(rt.internalFormat,$t,Et,rt.colorSpace),he=vt(S);q&&Qt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,bt,S.width,S.height):Qt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,bt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,bt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ht=n.get(S.depthTexture);ht.__renderTarget=S,(!ht.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),ct(S.depthTexture,0);const mt=ht.__webglTexture,rt=vt(S);if(S.depthTexture.format===ro)Qt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(S.depthTexture.format===oo)Qt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function it(L){const S=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){const ht=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ht){const mt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ht.removeEventListener("dispose",mt)};ht.addEventListener("dispose",mt),S.__depthDisposeCallback=mt}S.__boundDepthTexture=ht}if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");re(S.__webglFramebuffer,L)}else if(q){S.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ht]),S.__webglDepthbuffer[ht]===void 0)S.__webglDepthbuffer[ht]=i.createRenderbuffer(),It(S.__webglDepthbuffer[ht],L,!1);else{const mt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),It(S.__webglDepthbuffer,L,!1);else{const ht=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function u(L,S,q){const ht=n.get(L);S!==void 0&&Gt(ht.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&it(L)}function z(L){const S=L.texture,q=n.get(L),ht=n.get(S);L.addEventListener("dispose",T);const mt=L.textures,rt=L.isWebGLCubeRenderTarget===!0,$t=mt.length>1;if($t||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=S.version,o.memory.textures++),rt){q.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer[Et]=[];for(let bt=0;bt<S.mipmaps.length;bt++)q.__webglFramebuffer[Et][bt]=i.createFramebuffer()}else q.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){q.__webglFramebuffer=[];for(let Et=0;Et<S.mipmaps.length;Et++)q.__webglFramebuffer[Et]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if($t)for(let Et=0,bt=mt.length;Et<bt;Et++){const he=n.get(mt[Et]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&Qt(L)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Et=0;Et<mt.length;Et++){const bt=mt[Et];q.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[Et]);const he=r.convert(bt.format,bt.colorSpace),yt=r.convert(bt.type),Ft=A(bt.internalFormat,he,yt,bt.colorSpace,L.isXRRenderTarget===!0),le=vt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,Ft,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,q.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),It(q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),gt(i.TEXTURE_CUBE_MAP,S);for(let Et=0;Et<6;Et++)if(S.mipmaps&&S.mipmaps.length>0)for(let bt=0;bt<S.mipmaps.length;bt++)Gt(q.__webglFramebuffer[Et][bt],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,bt);else Gt(q.__webglFramebuffer[Et],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if($t){for(let Et=0,bt=mt.length;Et<bt;Et++){const he=mt[Et],yt=n.get(he);e.bindTexture(i.TEXTURE_2D,yt.__webglTexture),gt(i.TEXTURE_2D,he),Gt(q.__webglFramebuffer,L,he,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,0),g(he)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Et=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,ht.__webglTexture),gt(Et,S),S.mipmaps&&S.mipmaps.length>0)for(let bt=0;bt<S.mipmaps.length;bt++)Gt(q.__webglFramebuffer[bt],L,S,i.COLOR_ATTACHMENT0,Et,bt);else Gt(q.__webglFramebuffer,L,S,i.COLOR_ATTACHMENT0,Et,0);g(S)&&p(Et),e.unbindTexture()}L.depthBuffer&&it(L)}function O(L){const S=L.textures;for(let q=0,ht=S.length;q<ht;q++){const mt=S[q];if(g(mt)){const rt=R(L),$t=n.get(mt).__webglTexture;e.bindTexture(rt,$t),p(rt),e.unbindTexture()}}}const j=[],C=[];function St(L){if(L.samples>0){if(Qt(L)===!1){const S=L.textures,q=L.width,ht=L.height;let mt=i.COLOR_BUFFER_BIT;const rt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$t=n.get(L),Et=S.length>1;if(Et)for(let bt=0;bt<S.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,$t.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,$t.__webglFramebuffer);for(let bt=0;bt<S.length;bt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,$t.__webglColorRenderbuffer[bt]);const he=n.get(S[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,q,ht,0,0,q,ht,mt,i.NEAREST),l===!0&&(j.length=0,C.length=0,j.push(i.COLOR_ATTACHMENT0+bt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(j.push(rt),C.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let bt=0;bt<S.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,$t.__webglColorRenderbuffer[bt]);const he=n.get(S[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,$t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,he,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,$t.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const S=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function vt(L){return Math.min(s.maxSamples,L.samples)}function Qt(L){const S=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function wt(L){const S=o.render.frame;h.get(L)!==S&&(h.set(L,S),L.update())}function Vt(L,S){const q=L.colorSpace,ht=L.format,mt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Er&&q!==$i&&(Oe.getTransfer(q)===Ve?(ht!==ii||mt!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),S}function Wt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=$,this.setTexture2D=ct,this.setTexture2DArray=st,this.setTexture3D=pt,this.setTextureCube=et,this.rebindTextures=u,this.setupRenderTarget=z,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Gt,this.useMultisampledRTT=Qt}function Mx(i,t){function e(n,s=$i){let r;const o=Oe.getTransfer(s);if(n===Ni)return i.UNSIGNED_BYTE;if(n===$c)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Kc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tu)return i.BYTE;if(n===Au)return i.SHORT;if(n===io)return i.UNSIGNED_SHORT;if(n===Zc)return i.INT;if(n===Ps)return i.UNSIGNED_INT;if(n===Pi)return i.FLOAT;if(n===mo)return i.HALF_FLOAT;if(n===Cu)return i.ALPHA;if(n===Pu)return i.RGB;if(n===ii)return i.RGBA;if(n===Lu)return i.LUMINANCE;if(n===Du)return i.LUMINANCE_ALPHA;if(n===ro)return i.DEPTH_COMPONENT;if(n===oo)return i.DEPTH_STENCIL;if(n===Iu)return i.RED;if(n===Jc)return i.RED_INTEGER;if(n===Uu)return i.RG;if(n===jc)return i.RG_INTEGER;if(n===Qc)return i.RGBA_INTEGER;if(n===ua||n===fa||n===pa||n===ma)if(o===Ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cc||n===hc||n===dc||n===uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fc||n===pc)return o===Ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gc||n===_c||n===vc||n===xc||n===Mc||n===yc||n===Sc||n===bc||n===Ec||n===wc||n===Tc||n===Ac||n===Rc||n===Cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_c)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ec)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ac)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ga||n===Pc||n===Lc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ga)return o===Ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nu||n===Dc||n===Ic||n===Uc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ga)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===so?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const yx=`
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

}`;class bx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new wn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ns({vertexShader:yx,fragmentShader:Sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Tt(new fn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ex extends Rr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,m=null,_=null;const x=new bx,g=e.getContextAttributes();let p=null,R=null;const A=[],y=[],F=new Bt;let D=null;const T=new zn;T.viewport=new We;const P=new zn;P.viewport=new We;const w=[T,P],b=new Wm;let N=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Mt=A[G];return Mt===void 0&&(Mt=new ml,A[G]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(G){let Mt=A[G];return Mt===void 0&&(Mt=new ml,A[G]=Mt),Mt.getGripSpace()},this.getHand=function(G){let Mt=A[G];return Mt===void 0&&(Mt=new ml,A[G]=Mt),Mt.getHandSpace()};function Y(G){const Mt=y.indexOf(G.inputSource);if(Mt===-1)return;const Gt=A[Mt];Gt!==void 0&&(Gt.update(G.inputSource,G.frame,c||o),Gt.dispatchEvent({type:G.type,data:G.inputSource}))}function nt(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",ct);for(let G=0;G<A.length;G++){const Mt=y[G];Mt!==null&&(y[G]=null,A[G].disconnect(Mt))}N=null,$=null,x.reset(),t.setRenderTarget(p),m=null,f=null,d=null,s=null,R=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(F.width,F.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",ct),g.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(F),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Gt=null,It=null,re=null;g.depth&&(re=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Gt=g.stencil?oo:ro,It=g.stencil?so:Ps);const it={colorFormat:e.RGBA8,depthFormat:re,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(it),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),R=new Ls(f.textureWidth,f.textureHeight,{format:ii,type:Ni,depthTexture:new $u(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Gt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Gt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Gt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),R=new Ls(m.framebufferWidth,m.framebufferHeight,{format:ii,type:Ni,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ct(G){for(let Mt=0;Mt<G.removed.length;Mt++){const Gt=G.removed[Mt],It=y.indexOf(Gt);It>=0&&(y[It]=null,A[It].disconnect(Gt))}for(let Mt=0;Mt<G.added.length;Mt++){const Gt=G.added[Mt];let It=y.indexOf(Gt);if(It===-1){for(let it=0;it<A.length;it++)if(it>=y.length){y.push(Gt),It=it;break}else if(y[it]===null){y[it]=Gt,It=it;break}if(It===-1)break}const re=A[It];re&&re.connect(Gt)}}const st=new I,pt=new I;function et(G,Mt,Gt){st.setFromMatrixPosition(Mt.matrixWorld),pt.setFromMatrixPosition(Gt.matrixWorld);const It=st.distanceTo(pt),re=Mt.projectionMatrix.elements,it=Gt.projectionMatrix.elements,u=re[14]/(re[10]-1),z=re[14]/(re[10]+1),O=(re[9]+1)/re[5],j=(re[9]-1)/re[5],C=(re[8]-1)/re[0],St=(it[8]+1)/it[0],vt=u*C,Qt=u*St,wt=It/(-C+St),Vt=wt*-C;if(Mt.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Vt),G.translateZ(wt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),re[10]===-1)G.projectionMatrix.copy(Mt.projectionMatrix),G.projectionMatrixInverse.copy(Mt.projectionMatrixInverse);else{const Wt=u+wt,L=z+wt,S=vt-Vt,q=Qt+(It-Vt),ht=O*z/L*Wt,mt=j*z/L*Wt;G.projectionMatrix.makePerspective(S,q,ht,mt,Wt,L),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function Rt(G,Mt){Mt===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Mt.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let Mt=G.near,Gt=G.far;x.texture!==null&&(x.depthNear>0&&(Mt=x.depthNear),x.depthFar>0&&(Gt=x.depthFar)),b.near=P.near=T.near=Mt,b.far=P.far=T.far=Gt,(N!==b.near||$!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),N=b.near,$=b.far),T.layers.mask=G.layers.mask|2,P.layers.mask=G.layers.mask|4,b.layers.mask=T.layers.mask|P.layers.mask;const It=G.parent,re=b.cameras;Rt(b,It);for(let it=0;it<re.length;it++)Rt(re[it],It);re.length===2?et(b,T,P):b.projectionMatrix.copy(T.projectionMatrix),zt(G,b,It)};function zt(G,Mt,Gt){Gt===null?G.matrix.copy(Mt.matrixWorld):(G.matrix.copy(Gt.matrixWorld),G.matrix.invert(),G.matrix.multiply(Mt.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Mt.projectionMatrix),G.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ao*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=G)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let Jt=null;function gt(G,Mt){if(h=Mt.getViewerPose(c||o),_=Mt,h!==null){const Gt=h.views;m!==null&&(t.setRenderTargetFramebuffer(R,m.framebuffer),t.setRenderTarget(R));let It=!1;Gt.length!==b.cameras.length&&(b.cameras.length=0,It=!0);for(let u=0;u<Gt.length;u++){const z=Gt[u];let O=null;if(m!==null)O=m.getViewport(z);else{const C=d.getViewSubImage(f,z);O=C.viewport,u===0&&(t.setRenderTargetTextures(R,C.colorTexture,C.depthStencilTexture),t.setRenderTarget(R))}let j=w[u];j===void 0&&(j=new zn,j.layers.enable(u),j.viewport=new We,w[u]=j),j.matrix.fromArray(z.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(z.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(O.x,O.y,O.width,O.height),u===0&&(b.matrix.copy(j.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),It===!0&&b.cameras.push(j)}const re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const u=d.getDepthInformation(Gt[0]);u&&u.isValid&&u.texture&&x.init(t,u,s.renderState)}}for(let Gt=0;Gt<A.length;Gt++){const It=y[Gt],re=A[Gt];It!==null&&re!==void 0&&re.update(It,Mt,c||o)}Jt&&Jt(G,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),_=null}const te=new cf;te.setAnimationLoop(gt),this.setAnimationLoop=function(G){Jt=G},this.dispose=function(){}}}const ms=new pi,wx=new Xe;function Tx(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Vu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,R,A,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,R,A):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===In&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===In&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const R=t.get(p),A=R.envMap,y=R.envMapRotation;A&&(g.envMap.value=A,ms.copy(y),ms.x*=-1,ms.y*=-1,ms.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),g.envMapRotation.value.setFromMatrix4(wx.makeRotationFromEuler(ms)),g.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,R,A){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*R,g.scale.value=A*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,R){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===In&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=R.texture,g.transmissionSamplerSize.value.set(R.width,R.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const R=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(R.matrixWorld),g.nearDistance.value=R.shadow.camera.near,g.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ax(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(R,A){const y=A.program;n.uniformBlockBinding(R,y)}function c(R,A){let y=s[R.id];y===void 0&&(_(R),y=h(R),s[R.id]=y,R.addEventListener("dispose",g));const F=A.program;n.updateUBOMapping(R,F);const D=t.render.frame;r[R.id]!==D&&(f(R),r[R.id]=D)}function h(R){const A=d();R.__bindingPointIndex=A;const y=i.createBuffer(),F=R.__size,D=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,F,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,y),y}function d(){for(let R=0;R<a;R++)if(o.indexOf(R)===-1)return o.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(R){const A=s[R.id],y=R.uniforms,F=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let D=0,T=y.length;D<T;D++){const P=Array.isArray(y[D])?y[D]:[y[D]];for(let w=0,b=P.length;w<b;w++){const N=P[w];if(m(N,D,w,F)===!0){const $=N.__offset,Y=Array.isArray(N.value)?N.value:[N.value];let nt=0;for(let ct=0;ct<Y.length;ct++){const st=Y[ct],pt=x(st);typeof st=="number"||typeof st=="boolean"?(N.__data[0]=st,i.bufferSubData(i.UNIFORM_BUFFER,$+nt,N.__data)):st.isMatrix3?(N.__data[0]=st.elements[0],N.__data[1]=st.elements[1],N.__data[2]=st.elements[2],N.__data[3]=0,N.__data[4]=st.elements[3],N.__data[5]=st.elements[4],N.__data[6]=st.elements[5],N.__data[7]=0,N.__data[8]=st.elements[6],N.__data[9]=st.elements[7],N.__data[10]=st.elements[8],N.__data[11]=0):(st.toArray(N.__data,nt),nt+=pt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(R,A,y,F){const D=R.value,T=A+"_"+y;if(F[T]===void 0)return typeof D=="number"||typeof D=="boolean"?F[T]=D:F[T]=D.clone(),!0;{const P=F[T];if(typeof D=="number"||typeof D=="boolean"){if(P!==D)return F[T]=D,!0}else if(P.equals(D)===!1)return P.copy(D),!0}return!1}function _(R){const A=R.uniforms;let y=0;const F=16;for(let T=0,P=A.length;T<P;T++){const w=Array.isArray(A[T])?A[T]:[A[T]];for(let b=0,N=w.length;b<N;b++){const $=w[b],Y=Array.isArray($.value)?$.value:[$.value];for(let nt=0,ct=Y.length;nt<ct;nt++){const st=Y[nt],pt=x(st),et=y%F,Rt=et%pt.boundary,zt=et+Rt;y+=Rt,zt!==0&&F-zt<pt.storage&&(y+=F-zt),$.__data=new Float32Array(pt.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=y,y+=pt.storage}}}const D=y%F;return D>0&&(y+=F-D),R.__size=y,R.__cache={},this}function x(R){const A={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(A.boundary=4,A.storage=4):R.isVector2?(A.boundary=8,A.storage=8):R.isVector3||R.isColor?(A.boundary=16,A.storage=12):R.isVector4?(A.boundary=16,A.storage=16):R.isMatrix3?(A.boundary=48,A.storage=48):R.isMatrix4?(A.boundary=64,A.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),A}function g(R){const A=R.target;A.removeEventListener("dispose",g);const y=o.indexOf(A.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(const R in s)i.deleteBuffer(s[R]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Rx{constructor(t={}){const{canvas:e=S0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const _=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const R=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let F=!1;this._outputColorSpace=Ye;let D=0,T=0,P=null,w=-1,b=null;const N=new We,$=new We;let Y=null;const nt=new Zt(0);let ct=0,st=e.width,pt=e.height,et=1,Rt=null,zt=null;const Jt=new We(0,0,st,pt),gt=new We(0,0,st,pt);let te=!1;const G=new rh;let Mt=!1,Gt=!1;const It=new Xe,re=new Xe,it=new I,u=new We,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let O=!1;function j(){return P===null?et:1}let C=n;function St(E,H){return e.getContext(E,H)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${qc}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",At,!1),C===null){const H="webgl2";if(C=St(H,E),C===null)throw St(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let vt,Qt,wt,Vt,Wt,L,S,q,ht,mt,rt,$t,Et,bt,he,yt,Ft,le,pe,qt,ye,fe,Ae,k;function Ot(){vt=new Bv(C),vt.init(),fe=new Mx(C,vt),Qt=new Lv(C,vt,t,fe),wt=new vx(C,vt),Qt.reverseDepthBuffer&&f&&wt.buffers.depth.setReversed(!0),Vt=new Hv(C),Wt=new rx,L=new xx(C,vt,wt,Wt,Qt,fe,Vt),S=new Iv(y),q=new Ov(y),ht=new qm(C),Ae=new Cv(C,ht),mt=new zv(C,ht,Vt,Ae),rt=new Vv(C,mt,ht,Vt),pe=new Gv(C,Qt,L),yt=new Dv(Wt),$t=new sx(y,S,q,vt,Qt,Ae,yt),Et=new Tx(y,Wt),bt=new ax,he=new fx(vt),le=new Rv(y,S,q,wt,rt,m,l),Ft=new gx(y,rt,Qt),k=new Ax(C,Vt,Qt,wt),qt=new Pv(C,vt,Vt),ye=new kv(C,vt,Vt),Vt.programs=$t.programs,y.capabilities=Qt,y.extensions=vt,y.properties=Wt,y.renderLists=bt,y.shadowMap=Ft,y.state=wt,y.info=Vt}Ot();const tt=new Ex(y,C);this.xr=tt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const E=vt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=vt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(E){E!==void 0&&(et=E,this.setSize(st,pt,!1))},this.getSize=function(E){return E.set(st,pt)},this.setSize=function(E,H,Z=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}st=E,pt=H,e.width=Math.floor(E*et),e.height=Math.floor(H*et),Z===!0&&(e.style.width=E+"px",e.style.height=H+"px"),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(st*et,pt*et).floor()},this.setDrawingBufferSize=function(E,H,Z){st=E,pt=H,et=Z,e.width=Math.floor(E*Z),e.height=Math.floor(H*Z),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(N)},this.getViewport=function(E){return E.copy(Jt)},this.setViewport=function(E,H,Z,J){E.isVector4?Jt.set(E.x,E.y,E.z,E.w):Jt.set(E,H,Z,J),wt.viewport(N.copy(Jt).multiplyScalar(et).round())},this.getScissor=function(E){return E.copy(gt)},this.setScissor=function(E,H,Z,J){E.isVector4?gt.set(E.x,E.y,E.z,E.w):gt.set(E,H,Z,J),wt.scissor($.copy(gt).multiplyScalar(et).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(E){wt.setScissorTest(te=E)},this.setOpaqueSort=function(E){Rt=E},this.setTransparentSort=function(E){zt=E},this.getClearColor=function(E){return E.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor(...arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,Z=!0){let J=0;if(E){let W=!1;if(P!==null){const _t=P.texture.format;W=_t===Qc||_t===jc||_t===Jc}if(W){const _t=P.texture.type,Dt=_t===Ni||_t===Ps||_t===io||_t===so||_t===$c||_t===Kc,kt=le.getClearColor(),Xt=le.getClearAlpha(),ie=kt.r,Ht=kt.g,Yt=kt.b;Dt?(_[0]=ie,_[1]=Ht,_[2]=Yt,_[3]=Xt,C.clearBufferuiv(C.COLOR,0,_)):(x[0]=ie,x[1]=Ht,x[2]=Yt,x[3]=Xt,C.clearBufferiv(C.COLOR,0,x))}else J|=C.COLOR_BUFFER_BIT}H&&(J|=C.DEPTH_BUFFER_BIT),Z&&(J|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),le.dispose(),bt.dispose(),he.dispose(),Wt.dispose(),S.dispose(),q.dispose(),rt.dispose(),Ae.dispose(),k.dispose(),$t.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",os),tt.removeEventListener("sessionend",Us),Vn.stop()};function lt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),F=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),F=!1;const E=Vt.autoReset,H=Ft.enabled,Z=Ft.autoUpdate,J=Ft.needsUpdate,W=Ft.type;Ot(),Vt.autoReset=E,Ft.enabled=H,Ft.autoUpdate=Z,Ft.needsUpdate=J,Ft.type=W}function At(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function me(E){const H=E.target;H.removeEventListener("dispose",me),qe(H)}function qe(E){sn(E),Wt.remove(E)}function sn(E){const H=Wt.get(E).programs;H!==void 0&&(H.forEach(function(Z){$t.releaseProgram(Z)}),E.isShaderMaterial&&$t.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,Z,J,W,_t){H===null&&(H=z);const Dt=W.isMesh&&W.matrixWorld.determinant()<0,kt=Bs(E,H,Z,J,W);wt.setMaterial(J,Dt);let Xt=Z.index,ie=1;if(J.wireframe===!0){if(Xt=mt.getWireframeAttribute(Z),Xt===void 0)return;ie=2}const Ht=Z.drawRange,Yt=Z.attributes.position;let Me=Ht.start*ie,ge=(Ht.start+Ht.count)*ie;_t!==null&&(Me=Math.max(Me,_t.start*ie),ge=Math.min(ge,(_t.start+_t.count)*ie)),Xt!==null?(Me=Math.max(Me,0),ge=Math.min(ge,Xt.count)):Yt!=null&&(Me=Math.max(Me,0),ge=Math.min(ge,Yt.count));const Ze=ge-Me;if(Ze<0||Ze===1/0)return;Ae.setup(W,J,kt,Z,Xt);let $e,be=qt;if(Xt!==null&&($e=ht.get(Xt),be=ye,be.setIndex($e)),W.isMesh)J.wireframe===!0?(wt.setLineWidth(J.wireframeLinewidth*j()),be.setMode(C.LINES)):be.setMode(C.TRIANGLES);else if(W.isLine){let ne=J.linewidth;ne===void 0&&(ne=1),wt.setLineWidth(ne*j()),W.isLineSegments?be.setMode(C.LINES):W.isLineLoop?be.setMode(C.LINE_LOOP):be.setMode(C.LINE_STRIP)}else W.isPoints?be.setMode(C.POINTS):W.isSprite&&be.setMode(C.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)_a("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))be.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const ne=W._multiDrawStarts,rn=W._multiDrawCounts,Ie=W._multiDrawCount,Ln=Xt?ht.get(Xt).bytesPerElement:1,_i=Wt.get(J).currentProgram.getUniforms();for(let mn=0;mn<Ie;mn++)_i.setValue(C,"_gl_DrawID",mn),be.render(ne[mn]/Ln,rn[mn])}else if(W.isInstancedMesh)be.renderInstances(Me,Ze,W.count);else if(Z.isInstancedBufferGeometry){const ne=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,rn=Math.min(Z.instanceCount,ne);be.renderInstances(Me,Ze,rn)}else be.render(Me,Ze)};function Re(E,H,Z){E.transparent===!0&&E.side===En&&E.forceSinglePass===!1?(E.side=In,E.needsUpdate=!0,Zn(E,H,Z),E.side=es,E.needsUpdate=!0,Zn(E,H,Z),E.side=En):Zn(E,H,Z)}this.compile=function(E,H,Z=null){Z===null&&(Z=E),p=he.get(Z),p.init(H),A.push(p),Z.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),E!==Z&&E.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();const J=new Set;return E.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const _t=W.material;if(_t)if(Array.isArray(_t))for(let Dt=0;Dt<_t.length;Dt++){const kt=_t[Dt];Re(kt,Z,W),J.add(kt)}else Re(_t,Z,W),J.add(_t)}),p=A.pop(),J},this.compileAsync=function(E,H,Z=null){const J=this.compile(E,H,Z);return new Promise(W=>{function _t(){if(J.forEach(function(Dt){Wt.get(Dt).currentProgram.isReady()&&J.delete(Dt)}),J.size===0){W(E);return}setTimeout(_t,10)}vt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Tn=null;function Gn(E){Tn&&Tn(E)}function os(){Vn.stop()}function Us(){Vn.start()}const Vn=new cf;Vn.setAnimationLoop(Gn),typeof self<"u"&&Vn.setContext(self),this.setAnimationLoop=function(E){Tn=E,tt.setAnimationLoop(E),E===null?Vn.stop():Vn.start()},tt.addEventListener("sessionstart",os),tt.addEventListener("sessionend",Us),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(H),H=tt.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,H,P),p=he.get(E,A.length),p.init(H),A.push(p),re.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),G.setFromProjectionMatrix(re),Gt=this.localClippingEnabled,Mt=yt.init(this.clippingPlanes,Gt),g=bt.get(E,R.length),g.init(),R.push(g),tt.enabled===!0&&tt.isPresenting===!0){const _t=y.xr.getDepthSensingMesh();_t!==null&&as(_t,H,-1/0,y.sortObjects)}as(E,H,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Rt,zt),O=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,O&&le.addToRenderList(g,E),this.info.render.frame++,Mt===!0&&yt.beginShadows();const Z=p.state.shadowsArray;Ft.render(Z,E,H),Mt===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=g.opaque,W=g.transmissive;if(p.setupLights(),H.isArrayCamera){const _t=H.cameras;if(W.length>0)for(let Dt=0,kt=_t.length;Dt<kt;Dt++){const Xt=_t[Dt];Fs(J,W,E,Xt)}O&&le.render(E);for(let Dt=0,kt=_t.length;Dt<kt;Dt++){const Xt=_t[Dt];Ns(g,E,Xt,Xt.viewport)}}else W.length>0&&Fs(J,W,E,H),O&&le.render(E),Ns(g,E,H);P!==null&&T===0&&(L.updateMultisampleRenderTarget(P),L.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(y,E,H),Ae.resetDefaultState(),w=-1,b=null,A.pop(),A.length>0?(p=A[A.length-1],Mt===!0&&yt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,R.pop(),R.length>0?g=R[R.length-1]:g=null};function as(E,H,Z,J){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||G.intersectsSprite(E)){J&&u.setFromMatrixPosition(E.matrixWorld).applyMatrix4(re);const Dt=rt.update(E),kt=E.material;kt.visible&&g.push(E,Dt,kt,Z,u.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||G.intersectsObject(E))){const Dt=rt.update(E),kt=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),u.copy(E.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),u.copy(Dt.boundingSphere.center)),u.applyMatrix4(E.matrixWorld).applyMatrix4(re)),Array.isArray(kt)){const Xt=Dt.groups;for(let ie=0,Ht=Xt.length;ie<Ht;ie++){const Yt=Xt[ie],Me=kt[Yt.materialIndex];Me&&Me.visible&&g.push(E,Dt,Me,Z,u.z,Yt)}}else kt.visible&&g.push(E,Dt,kt,Z,u.z,null)}}const _t=E.children;for(let Dt=0,kt=_t.length;Dt<kt;Dt++)as(_t[Dt],H,Z,J)}function Ns(E,H,Z,J){const W=E.opaque,_t=E.transmissive,Dt=E.transparent;p.setupLightsView(Z),Mt===!0&&yt.setGlobalState(y.clippingPlanes,Z),J&&wt.viewport(N.copy(J)),W.length>0&&ut(W,H,Z),_t.length>0&&ut(_t,H,Z),Dt.length>0&&ut(Dt,H,Z),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function Fs(E,H,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Ls(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?mo:Ni,minFilter:Es,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const _t=p.state.transmissionRenderTarget[J.id],Dt=J.viewport||N;_t.setSize(Dt.z*y.transmissionResolutionScale,Dt.w*y.transmissionResolutionScale);const kt=y.getRenderTarget();y.setRenderTarget(_t),y.getClearColor(nt),ct=y.getClearAlpha(),ct<1&&y.setClearColor(16777215,.5),y.clear(),O&&le.render(Z);const Xt=y.toneMapping;y.toneMapping=ts;const ie=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),Mt===!0&&yt.setGlobalState(y.clippingPlanes,J),ut(E,Z,J),L.updateMultisampleRenderTarget(_t),L.updateRenderTargetMipmap(_t),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let Yt=0,Me=H.length;Yt<Me;Yt++){const ge=H[Yt],Ze=ge.object,$e=ge.geometry,be=ge.material,ne=ge.group;if(be.side===En&&Ze.layers.test(J.layers)){const rn=be.side;be.side=In,be.needsUpdate=!0,Os(Ze,Z,J,$e,be,ne),be.side=rn,be.needsUpdate=!0,Ht=!0}}Ht===!0&&(L.updateMultisampleRenderTarget(_t),L.updateRenderTargetMipmap(_t))}y.setRenderTarget(kt),y.setClearColor(nt,ct),ie!==void 0&&(J.viewport=ie),y.toneMapping=Xt}function ut(E,H,Z){const J=H.isScene===!0?H.overrideMaterial:null;for(let W=0,_t=E.length;W<_t;W++){const Dt=E[W],kt=Dt.object,Xt=Dt.geometry,ie=Dt.group;let Ht=Dt.material;Ht.allowOverride===!0&&J!==null&&(Ht=J),kt.layers.test(Z.layers)&&Os(kt,H,Z,Xt,Ht,ie)}}function Os(E,H,Z,J,W,_t){E.onBeforeRender(y,H,Z,J,W,_t),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),W.onBeforeRender(y,H,Z,J,E,_t),W.transparent===!0&&W.side===En&&W.forceSinglePass===!1?(W.side=In,W.needsUpdate=!0,y.renderBufferDirect(Z,H,J,W,E,_t),W.side=es,W.needsUpdate=!0,y.renderBufferDirect(Z,H,J,W,E,_t),W.side=En):y.renderBufferDirect(Z,H,J,W,E,_t),E.onAfterRender(y,H,Z,J,W,_t)}function Zn(E,H,Z){H.isScene!==!0&&(H=z);const J=Wt.get(E),W=p.state.lights,_t=p.state.shadowsArray,Dt=W.state.version,kt=$t.getParameters(E,W.state,_t,H,Z),Xt=$t.getProgramCacheKey(kt);let ie=J.programs;J.environment=E.isMeshStandardMaterial?H.environment:null,J.fog=H.fog,J.envMap=(E.isMeshStandardMaterial?q:S).get(E.envMap||J.environment),J.envMapRotation=J.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,ie===void 0&&(E.addEventListener("dispose",me),ie=new Map,J.programs=ie);let Ht=ie.get(Xt);if(Ht!==void 0){if(J.currentProgram===Ht&&J.lightsStateVersion===Dt)return Wn(E,kt),Ht}else kt.uniforms=$t.getUniforms(E),E.onBeforeCompile(kt,y),Ht=$t.acquireProgram(kt,Xt),ie.set(Xt,Ht),J.uniforms=kt.uniforms;const Yt=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Yt.clippingPlanes=yt.uniform),Wn(E,kt),J.needsLights=ks(E),J.lightsStateVersion=Dt,J.needsLights&&(Yt.ambientLightColor.value=W.state.ambient,Yt.lightProbe.value=W.state.probe,Yt.directionalLights.value=W.state.directional,Yt.directionalLightShadows.value=W.state.directionalShadow,Yt.spotLights.value=W.state.spot,Yt.spotLightShadows.value=W.state.spotShadow,Yt.rectAreaLights.value=W.state.rectArea,Yt.ltc_1.value=W.state.rectAreaLTC1,Yt.ltc_2.value=W.state.rectAreaLTC2,Yt.pointLights.value=W.state.point,Yt.pointLightShadows.value=W.state.pointShadow,Yt.hemisphereLights.value=W.state.hemi,Yt.directionalShadowMap.value=W.state.directionalShadowMap,Yt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Yt.spotShadowMap.value=W.state.spotShadowMap,Yt.spotLightMatrix.value=W.state.spotLightMatrix,Yt.spotLightMap.value=W.state.spotLightMap,Yt.pointShadowMap.value=W.state.pointShadowMap,Yt.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=Ht,J.uniformsList=null,Ht}function Mn(E){if(E.uniformsList===null){const H=E.currentProgram.getUniforms();E.uniformsList=va.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function Wn(E,H){const Z=Wt.get(E);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function Bs(E,H,Z,J,W){H.isScene!==!0&&(H=z),L.resetTextureUnits();const _t=H.fog,Dt=J.isMeshStandardMaterial?H.environment:null,kt=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Er,Xt=(J.isMeshStandardMaterial?q:S).get(J.envMap||Dt),ie=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ht=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Yt=!!Z.morphAttributes.position,Me=!!Z.morphAttributes.normal,ge=!!Z.morphAttributes.color;let Ze=ts;J.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ze=y.toneMapping);const $e=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,be=$e!==void 0?$e.length:0,ne=Wt.get(J),rn=p.state.lights;if(Mt===!0&&(Gt===!0||E!==b)){const ln=E===b&&J.id===w;yt.setState(J,E,ln)}let Ie=!1;J.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==rn.state.version||ne.outputColorSpace!==kt||W.isBatchedMesh&&ne.batching===!1||!W.isBatchedMesh&&ne.batching===!0||W.isBatchedMesh&&ne.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&ne.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&ne.instancing===!1||!W.isInstancedMesh&&ne.instancing===!0||W.isSkinnedMesh&&ne.skinning===!1||!W.isSkinnedMesh&&ne.skinning===!0||W.isInstancedMesh&&ne.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&ne.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&ne.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&ne.instancingMorph===!1&&W.morphTexture!==null||ne.envMap!==Xt||J.fog===!0&&ne.fog!==_t||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==yt.numPlanes||ne.numIntersection!==yt.numIntersection)||ne.vertexAlphas!==ie||ne.vertexTangents!==Ht||ne.morphTargets!==Yt||ne.morphNormals!==Me||ne.morphColors!==ge||ne.toneMapping!==Ze||ne.morphTargetsCount!==be)&&(Ie=!0):(Ie=!0,ne.__version=J.version);let Ln=ne.currentProgram;Ie===!0&&(Ln=Zn(J,H,W));let _i=!1,mn=!1,vi=!1;const Ke=Ln.getUniforms(),yn=ne.uniforms;if(wt.useProgram(Ln.program)&&(_i=!0,mn=!0,vi=!0),J.id!==w&&(w=J.id,mn=!0),_i||b!==E){wt.buffers.depth.getReversed()?(It.copy(E.projectionMatrix),E0(It),w0(It),Ke.setValue(C,"projectionMatrix",It)):Ke.setValue(C,"projectionMatrix",E.projectionMatrix),Ke.setValue(C,"viewMatrix",E.matrixWorldInverse);const gn=Ke.map.cameraPosition;gn!==void 0&&gn.setValue(C,it.setFromMatrixPosition(E.matrixWorld)),Qt.logarithmicDepthBuffer&&Ke.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ke.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,mn=!0,vi=!0)}if(W.isSkinnedMesh){Ke.setOptional(C,W,"bindMatrix"),Ke.setOptional(C,W,"bindMatrixInverse");const ln=W.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Ke.setValue(C,"boneTexture",ln.boneTexture,L))}W.isBatchedMesh&&(Ke.setOptional(C,W,"batchingTexture"),Ke.setValue(C,"batchingTexture",W._matricesTexture,L),Ke.setOptional(C,W,"batchingIdTexture"),Ke.setValue(C,"batchingIdTexture",W._indirectTexture,L),Ke.setOptional(C,W,"batchingColorTexture"),W._colorsTexture!==null&&Ke.setValue(C,"batchingColorTexture",W._colorsTexture,L));const An=Z.morphAttributes;if((An.position!==void 0||An.normal!==void 0||An.color!==void 0)&&pe.update(W,Z,Ln),(mn||ne.receiveShadow!==W.receiveShadow)&&(ne.receiveShadow=W.receiveShadow,Ke.setValue(C,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(yn.envMap.value=Xt,yn.flipEnvMap.value=Xt.isCubeTexture&&Xt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&H.environment!==null&&(yn.envMapIntensity.value=H.environmentIntensity),mn&&(Ke.setValue(C,"toneMappingExposure",y.toneMappingExposure),ne.needsLights&&zs(yn,vi),_t&&J.fog===!0&&Et.refreshFogUniforms(yn,_t),Et.refreshMaterialUniforms(yn,J,et,pt,p.state.transmissionRenderTarget[E.id]),va.upload(C,Mn(ne),yn,L)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(va.upload(C,Mn(ne),yn,L),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ke.setValue(C,"center",W.center),Ke.setValue(C,"modelViewMatrix",W.modelViewMatrix),Ke.setValue(C,"normalMatrix",W.normalMatrix),Ke.setValue(C,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const ln=J.uniformsGroups;for(let gn=0,Dr=ln.length;gn<Dr;gn++){const xi=ln[gn];k.update(xi,Ln),k.bind(xi,Ln)}}return Ln}function zs(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function ks(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,H,Z){const J=Wt.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Wt.get(E.texture).__webglTexture=H,Wt.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){const Z=Wt.get(E);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0};const Hs=C.createFramebuffer();this.setRenderTarget=function(E,H=0,Z=0){P=E,D=H,T=Z;let J=!0,W=null,_t=!1,Dt=!1;if(E){const Xt=Wt.get(E);if(Xt.__useDefaultFramebuffer!==void 0)wt.bindFramebuffer(C.FRAMEBUFFER,null),J=!1;else if(Xt.__webglFramebuffer===void 0)L.setupRenderTarget(E);else if(Xt.__hasExternalTextures)L.rebindTextures(E,Wt.get(E.texture).__webglTexture,Wt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Yt=E.depthTexture;if(Xt.__boundDepthTexture!==Yt){if(Yt!==null&&Wt.has(Yt)&&(E.width!==Yt.image.width||E.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(E)}}const ie=E.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(Dt=!0);const Ht=Wt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ht[H])?W=Ht[H][Z]:W=Ht[H],_t=!0):E.samples>0&&L.useMultisampledRTT(E)===!1?W=Wt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ht)?W=Ht[Z]:W=Ht,N.copy(E.viewport),$.copy(E.scissor),Y=E.scissorTest}else N.copy(Jt).multiplyScalar(et).floor(),$.copy(gt).multiplyScalar(et).floor(),Y=te;if(Z!==0&&(W=Hs),wt.bindFramebuffer(C.FRAMEBUFFER,W)&&J&&wt.drawBuffers(E,W),wt.viewport(N),wt.scissor($),wt.setScissorTest(Y),_t){const Xt=Wt.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+H,Xt.__webglTexture,Z)}else if(Dt){const Xt=Wt.get(E.texture),ie=H;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Xt.__webglTexture,Z,ie)}else if(E!==null&&Z!==0){const Xt=Wt.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Xt.__webglTexture,Z)}w=-1},this.readRenderTargetPixels=function(E,H,Z,J,W,_t,Dt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Dt!==void 0&&(kt=kt[Dt]),kt){wt.bindFramebuffer(C.FRAMEBUFFER,kt);try{const Xt=E.texture,ie=Xt.format,Ht=Xt.type;if(!Qt.textureFormatReadable(ie)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qt.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-J&&Z>=0&&Z<=E.height-W&&C.readPixels(H,Z,J,W,fe.convert(ie),fe.convert(Ht),_t)}finally{const Xt=P!==null?Wt.get(P).__webglFramebuffer:null;wt.bindFramebuffer(C.FRAMEBUFFER,Xt)}}},this.readRenderTargetPixelsAsync=async function(E,H,Z,J,W,_t,Dt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Dt!==void 0&&(kt=kt[Dt]),kt)if(H>=0&&H<=E.width-J&&Z>=0&&Z<=E.height-W){wt.bindFramebuffer(C.FRAMEBUFFER,kt);const Xt=E.texture,ie=Xt.format,Ht=Xt.type;if(!Qt.textureFormatReadable(ie))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qt.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Yt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Yt),C.bufferData(C.PIXEL_PACK_BUFFER,_t.byteLength,C.STREAM_READ),C.readPixels(H,Z,J,W,fe.convert(ie),fe.convert(Ht),0);const Me=P!==null?Wt.get(P).__webglFramebuffer:null;wt.bindFramebuffer(C.FRAMEBUFFER,Me);const ge=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await b0(C,ge,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Yt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,_t),C.deleteBuffer(Yt),C.deleteSync(ge),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,H=null,Z=0){const J=Math.pow(2,-Z),W=Math.floor(E.image.width*J),_t=Math.floor(E.image.height*J),Dt=H!==null?H.x:0,kt=H!==null?H.y:0;L.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,Z,0,0,Dt,kt,W,_t),wt.unbindTexture()};const ls=C.createFramebuffer(),gi=C.createFramebuffer();this.copyTextureToTexture=function(E,H,Z=null,J=null,W=0,_t=null){_t===null&&(W!==0?(_a("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=W,W=0):_t=0);let Dt,kt,Xt,ie,Ht,Yt,Me,ge,Ze;const $e=E.isCompressedTexture?E.mipmaps[_t]:E.image;if(Z!==null)Dt=Z.max.x-Z.min.x,kt=Z.max.y-Z.min.y,Xt=Z.isBox3?Z.max.z-Z.min.z:1,ie=Z.min.x,Ht=Z.min.y,Yt=Z.isBox3?Z.min.z:0;else{const An=Math.pow(2,-W);Dt=Math.floor($e.width*An),kt=Math.floor($e.height*An),E.isDataArrayTexture?Xt=$e.depth:E.isData3DTexture?Xt=Math.floor($e.depth*An):Xt=1,ie=0,Ht=0,Yt=0}J!==null?(Me=J.x,ge=J.y,Ze=J.z):(Me=0,ge=0,Ze=0);const be=fe.convert(H.format),ne=fe.convert(H.type);let rn;H.isData3DTexture?(L.setTexture3D(H,0),rn=C.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(L.setTexture2DArray(H,0),rn=C.TEXTURE_2D_ARRAY):(L.setTexture2D(H,0),rn=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,H.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,H.unpackAlignment);const Ie=C.getParameter(C.UNPACK_ROW_LENGTH),Ln=C.getParameter(C.UNPACK_IMAGE_HEIGHT),_i=C.getParameter(C.UNPACK_SKIP_PIXELS),mn=C.getParameter(C.UNPACK_SKIP_ROWS),vi=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,$e.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,$e.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,ie),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ht),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Yt);const Ke=E.isDataArrayTexture||E.isData3DTexture,yn=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){const An=Wt.get(E),ln=Wt.get(H),gn=Wt.get(An.__renderTarget),Dr=Wt.get(ln.__renderTarget);wt.bindFramebuffer(C.READ_FRAMEBUFFER,gn.__webglFramebuffer),wt.bindFramebuffer(C.DRAW_FRAMEBUFFER,Dr.__webglFramebuffer);for(let xi=0;xi<Xt;xi++)Ke&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Wt.get(E).__webglTexture,W,Yt+xi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Wt.get(H).__webglTexture,_t,Ze+xi)),C.blitFramebuffer(ie,Ht,Dt,kt,Me,ge,Dt,kt,C.DEPTH_BUFFER_BIT,C.NEAREST);wt.bindFramebuffer(C.READ_FRAMEBUFFER,null),wt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(W!==0||E.isRenderTargetTexture||Wt.has(E)){const An=Wt.get(E),ln=Wt.get(H);wt.bindFramebuffer(C.READ_FRAMEBUFFER,ls),wt.bindFramebuffer(C.DRAW_FRAMEBUFFER,gi);for(let gn=0;gn<Xt;gn++)Ke?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,An.__webglTexture,W,Yt+gn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,An.__webglTexture,W),yn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ln.__webglTexture,_t,Ze+gn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ln.__webglTexture,_t),W!==0?C.blitFramebuffer(ie,Ht,Dt,kt,Me,ge,Dt,kt,C.COLOR_BUFFER_BIT,C.NEAREST):yn?C.copyTexSubImage3D(rn,_t,Me,ge,Ze+gn,ie,Ht,Dt,kt):C.copyTexSubImage2D(rn,_t,Me,ge,ie,Ht,Dt,kt);wt.bindFramebuffer(C.READ_FRAMEBUFFER,null),wt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else yn?E.isDataTexture||E.isData3DTexture?C.texSubImage3D(rn,_t,Me,ge,Ze,Dt,kt,Xt,be,ne,$e.data):H.isCompressedArrayTexture?C.compressedTexSubImage3D(rn,_t,Me,ge,Ze,Dt,kt,Xt,be,$e.data):C.texSubImage3D(rn,_t,Me,ge,Ze,Dt,kt,Xt,be,ne,$e):E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,_t,Me,ge,Dt,kt,be,ne,$e.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,_t,Me,ge,$e.width,$e.height,be,$e.data):C.texSubImage2D(C.TEXTURE_2D,_t,Me,ge,Dt,kt,be,ne,$e);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ie),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ln),C.pixelStorei(C.UNPACK_SKIP_PIXELS,_i),C.pixelStorei(C.UNPACK_SKIP_ROWS,mn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,vi),_t===0&&H.generateMipmaps&&C.generateMipmap(rn),wt.unbindTexture()},this.copyTextureToTexture3D=function(E,H,Z=null,J=null,W=0){return _a('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,H,Z,J,W)},this.initRenderTarget=function(E){Wt.get(E).__webglFramebuffer===void 0&&L.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?L.setTextureCube(E,0):E.isData3DTexture?L.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?L.setTexture2DArray(E,0):L.setTexture2D(E,0),wt.unbindTexture()},this.resetState=function(){D=0,T=0,P=null,wt.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}}function ru(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function ve(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");return[e,n]}function we(i,t,e,n,s=.08){for(let r=0;r<16;r++){const o=n()*t,a=n()*e,l=24+n()*(Math.min(t,e)*.28),c=i.createRadialGradient(o,a,2,o,a,l),h=n()>.45;c.addColorStop(0,h?`rgba(255, 244, 224, ${s*.85})`:`rgba(46, 32, 20, ${s*.7})`),c.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=c,i.fillRect(0,0,t,e)}for(let r=0;r<Math.floor(t*e/140);r++){const o=n()*t,a=n()*e,l=1+n()*1.8;i.fillStyle=n()>.5?`rgba(255,250,240,${s*.5})`:`rgba(42,28,16,${s*.48})`,i.fillRect(o,a,l,l)}}function Te(i,t=1,e=1,n=!1){const s=new ws(i);return s.colorSpace=Ye,s.wrapS=n?ni:Cs,s.wrapT=n?ni:Cs,s.repeat.set(t,e),s.anisotropy=4,s.needsUpdate=!0,s}function Ll(i,t,e,n,s,r){const o=Math.floor(e*.68);i.fillStyle=n,i.fillRect(0,o,t,e-o);const a=16;for(let l=0;l<t;l+=a)i.fillStyle=s,i.fillRect(l,o,2,e-o),i.fillStyle="rgba(255, 250, 240, 0.25)",i.fillRect(l+2,o,2,e-o);i.fillStyle=r,i.fillRect(0,o-8,t,10),i.fillStyle="rgba(54, 34, 18, 0.42)",i.fillRect(0,o+2,t,3),i.fillRect(0,o-9,t,2),i.fillStyle="#6B4C30",i.fillRect(0,e-22,t,22),i.fillStyle="rgba(42, 26, 14, 0.48)",i.fillRect(0,e-23,t,2)}function Cx(){const i=ru(4219),t=(()=>{const[it,u]=ve(256,256);u.fillStyle="#8E3B2E",u.fillRect(0,0,256,256);const z=8,O=256/z;for(let j=0;j<z;j++){const C=(i()-.5)*18;u.fillStyle=`rgb(${142+C}, ${59+C*.45}, ${46+C*.35})`,u.fillRect(j*O,0,O-1,256),u.strokeStyle="rgba(54, 18, 12, 0.24)",u.lineWidth=1.1;for(let St=0;St<6;St++){const vt=j*O+3+i()*(O-6);u.beginPath(),u.moveTo(vt,0),u.bezierCurveTo(vt+(i()-.5)*4,85,vt+(i()-.5)*4,170,vt,256),u.stroke()}u.fillStyle="rgba(42, 16, 12, 0.55)",u.fillRect(j*O+O-2,0,2,256)}return we(u,256,256,i,.08),Te(it,2,1)})(),e=(()=>{const[it,u]=ve(256,256);u.fillStyle="#C9BCA6",u.fillRect(0,0,256,256);for(let z=0;z<28;z++){const O=i()*256,j=i()*256,C=16+i()*48,St=u.createRadialGradient(O,j,2,O,j,C);St.addColorStop(0,i()>.4?"rgba(112, 96, 76, 0.24)":"rgba(222, 210, 188, 0.26)"),St.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=St,u.fillRect(0,0,256,256)}u.strokeStyle="rgba(84, 68, 52, 0.36)",u.lineWidth=1.1;for(let z=0;z<6;z++){let O=i()*256,j=i()*200;u.beginPath(),u.moveTo(O,j);for(let C=0;C<5;C++)O+=(i()-.5)*22,j+=8+i()*16,u.lineTo(O,j);u.stroke()}return u.fillStyle="#735C44",u.fillRect(0,236,256,20),we(u,256,256,i,.11),Te(it,2,1)})(),n=(()=>{const[it,u]=ve(256,256),z=u.createLinearGradient(0,0,0,256);return z.addColorStop(0,"#F0E4CE"),z.addColorStop(1,"#E2D2B4"),u.fillStyle=z,u.fillRect(0,0,256,256),u.fillStyle="#7D5C3C",u.fillRect(0,230,256,26),u.fillStyle="rgba(46, 30, 16, 0.4)",u.fillRect(0,229,256,2),we(u,256,256,i,.08),Te(it,2,1)})(),s=(()=>{const[it,u]=ve(512,512);u.fillStyle="#8F7B64",u.fillRect(0,0,512,512);const z=10,O=512/z;for(let j=0;j<z;j++){const C=j*O,St=(i()-.5)*18;u.fillStyle=`rgb(${142+St}, ${122+St*.8}, ${98+St*.6})`,u.fillRect(0,C,512,O-1),u.fillStyle="rgba(54, 42, 30, 0.5)",u.fillRect(0,C+O-2,512,2)}for(let j=0;j<36;j++){const C=i()*512,St=i()*512,vt=18+i()*52,Qt=u.createRadialGradient(C,St,2,C,St,vt);Qt.addColorStop(0,"rgba(196, 186, 168, 0.24)"),Qt.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=Qt,u.fillRect(0,0,512,512)}return we(u,512,512,i,.1),Te(it,2,2)})(),r=(()=>{const[it,u]=ve(256,128);u.fillStyle="#7C8E6E",u.fillRect(0,0,256,128);for(let z=0;z<3;z++){const O=10+z*82;u.fillStyle="#6B7D5E",u.fillRect(O,14,72,98),u.strokeStyle="#DFC89E",u.lineWidth=3,u.strokeRect(O+4,18,64,90),u.fillStyle="#D4A14E",u.beginPath(),u.moveTo(O+36,52),u.lineTo(O+44,63),u.lineTo(O+36,74),u.lineTo(O+28,63),u.closePath(),u.fill(),u.fillStyle="#523620",u.beginPath(),u.arc(O+60,62,4,0,Math.PI*2),u.fill()}return we(u,256,128,i,.08),Te(it,1,1,!0)})(),o=(()=>{const[it,u]=ve(256,128);u.fillStyle="#5B3E26",u.fillRect(0,0,256,128);const z=["#A44638","#4E6B7B","#C99B4E","#6B8254","#8B5A42","#D4B67A","#5E4B6B"];for(let O=0;O<2;O++){const j=O===0?58:118;u.fillStyle="#7A5434",u.fillRect(6,j,244,8);let C=12;for(;C<236;){const St=10+Math.floor(i()*11),vt=32+Math.floor(i()*16);u.fillStyle=z[Math.floor(i()*z.length)],u.fillRect(C,j-vt,St-1,vt),u.strokeStyle="rgba(34, 22, 12, 0.5)",u.strokeRect(C,j-vt,St-1,vt),C+=St+1}}return we(u,256,128,i,.07),Te(it,1,1,!0)})(),a=(()=>{const[it,u]=ve(256,256);u.fillStyle="#F0E5CE",u.fillRect(0,0,256,256);const z=32;for(let O=0;O<256;O+=z){u.fillStyle="rgba(132, 149, 108, 0.26)",u.fillRect(O+4,0,12,176),u.fillStyle="rgba(196, 152, 86, 0.24)",u.fillRect(O+19,0,4,176);for(let j=18;j<168;j+=36)u.strokeStyle="rgba(92, 110, 68, 0.58)",u.lineWidth=1.4,u.beginPath(),u.moveTo(O+26,j+12),u.quadraticCurveTo(O+29,j,O+26,j-10),u.stroke(),u.fillStyle="rgba(104, 124, 74, 0.62)",u.beginPath(),u.ellipse(O+23,j+2,3.2,1.8,-.5,0,Math.PI*2),u.ellipse(O+29,j-3,3.2,1.8,.5,0,Math.PI*2),u.fill(),u.fillStyle="rgba(162, 68, 52, 0.72)",u.beginPath(),u.arc(O+26,j-10,2.2,0,Math.PI*2),u.fill()}return Ll(u,256,256,"#D5D4BC","rgba(84, 88, 66, 0.34)","#B6A888"),we(u,256,256,i,.07),Te(it,2,1)})(),l=(()=>{const[it,u]=ve(256,256);u.fillStyle="#EFE4CF",u.fillRect(0,0,256,256),u.strokeStyle="rgba(108, 132, 148, 0.22)",u.lineWidth=1.4;for(let j=-256;j<512;j+=42)u.beginPath(),u.moveTo(j,0),u.lineTo(j+176,176),u.moveTo(j+176,0),u.lineTo(j,176),u.stroke();const z=6,O=4;for(let j=0;j<O;j++)for(let C=0;C<z;C++){const St=(C+j%2*.5)*(256/z),vt=20+j*40;u.fillStyle="rgba(112, 130, 84, 0.65)",u.beginPath(),u.ellipse(St-6,vt+4,5,2.5,-.5,0,Math.PI*2),u.ellipse(St+6,vt+4,5,2.5,.5,0,Math.PI*2),u.fill();const Qt=(j+C)%2===0?"rgba(98, 126, 148, 0.78)":"rgba(176, 98, 82, 0.72)";u.fillStyle=Qt;for(let wt=0;wt<5;wt++){const Vt=wt/5*Math.PI*2;u.beginPath(),u.arc(St+Math.cos(Vt)*4.2,vt+Math.sin(Vt)*4.2,2.8,0,Math.PI*2),u.fill()}u.fillStyle="#D8A852",u.beginPath(),u.arc(St,vt,2.4,0,Math.PI*2),u.fill()}return Ll(u,256,256,"#DECBA9","rgba(102, 78, 48, 0.34)","#A8865A"),we(u,256,256,i,.07),Te(it,2,1)})(),c=(()=>{const[it,u]=ve(256,256);u.fillStyle="#B89266",u.fillRect(0,0,256,256);const z=8,O=256/z;for(let j=0;j<z;j++){const C=(i()-.5)*22;u.fillStyle=`rgb(${182+C}, ${144+C*.8}, ${100+C*.6})`,u.fillRect(j*O,0,O-1,256),u.strokeStyle="rgba(72, 46, 22, 0.25)",u.lineWidth=1.1;for(let St=0;St<6;St++){const vt=j*O+4+i()*(O-8);u.beginPath(),u.moveTo(vt,0),u.quadraticCurveTo(vt+(i()-.5)*5,128,vt,256),u.stroke()}i()>.5&&(u.fillStyle="rgba(74, 46, 22, 0.38)",u.beginPath(),u.ellipse(j*O+O*.5,40+i()*170,3.5,6,0,0,Math.PI*2),u.fill()),u.fillStyle="rgba(54, 34, 16, 0.52)",u.fillRect(j*O+O-2,0,2,256)}return u.fillStyle="#624328",u.fillRect(0,232,256,24),we(u,256,256,i,.08),Te(it,2,1)})(),h=(()=>{const[it,u]=ve(256,256);u.fillStyle="#ECDDC2",u.fillRect(0,0,256,256);for(let z=16;z<170;z+=32)for(let O=16;O<256;O+=32)u.strokeStyle="rgba(154, 114, 62, 0.38)",u.lineWidth=1.4,u.beginPath(),u.moveTo(O,z-10),u.lineTo(O+10,z),u.lineTo(O,z+10),u.lineTo(O-10,z),u.closePath(),u.stroke(),u.fillStyle="rgba(148, 72, 54, 0.45)",u.beginPath(),u.arc(O,z,2.5,0,Math.PI*2),u.fill();return Ll(u,256,256,"#D9C5A2","rgba(92, 68, 42, 0.34)","#9A784E"),we(u,256,256,i,.07),Te(it,2,1)})(),d=(()=>{const[it,u]=ve(512,512);u.fillStyle="#B48A5E",u.fillRect(0,0,512,512);const z=10,O=512/z;for(let j=0;j<z;j++){const C=j*O,St=(i()-.5)*20;u.fillStyle=`rgb(${178+St}, ${136+St*.8}, ${92+St*.6})`,u.fillRect(0,C,512,O-1);const vt=60+i()*390;u.fillStyle="rgba(62, 38, 18, 0.48)",u.fillRect(vt,C,2,O),u.strokeStyle="rgba(84, 54, 28, 0.2)",u.lineWidth=1.2;for(let Qt=0;Qt<5;Qt++){const wt=C+6+i()*(O-12);u.beginPath(),u.moveTo(0,wt),u.quadraticCurveTo(256,wt+(i()-.5)*6,512,wt),u.stroke()}i()>.55&&(u.fillStyle="rgba(82, 50, 24, 0.36)",u.beginPath(),u.ellipse(40+i()*430,C+O*.5,6,3,0,0,Math.PI*2),u.fill()),u.fillStyle="rgba(58, 36, 18, 0.5)",u.fillRect(0,C+O-2,512,2)}return we(u,512,512,i,.08),Te(it,3,2)})();function f(it){return(it+34)/68*1024}function m(it){return(it+29)/58*1024}function _(it){const[u,z]=ve(1024,1024),O=ru(it?9921:7713);z.fillStyle=it?"#E4ECF0":"#6E804B",z.fillRect(0,0,1024,1024);for(let C=0;C<120;C++){const St=O()*1024,vt=O()*1024,Qt=45+O()*135,wt=z.createRadialGradient(St,vt,4,St,vt,Qt);if(it){const Vt=["rgba(202, 216, 228, 0.24)","rgba(252, 253, 255, 0.36)","rgba(182, 198, 212, 0.18)"];wt.addColorStop(0,Vt[Math.floor(O()*Vt.length)])}else{const Vt=["rgba(134, 150, 82, 0.26)","rgba(84, 102, 54, 0.28)","rgba(166, 150, 88, 0.22)","rgba(104, 124, 68, 0.22)"];wt.addColorStop(0,Vt[Math.floor(O()*Vt.length)])}wt.addColorStop(1,"rgba(0,0,0,0)"),z.fillStyle=wt,z.fillRect(0,0,1024,1024)}function j(C,St,vt,Qt,wt=.92){z.save(),z.translate(f(C),m(St)),z.scale(1,Qt/vt*(68/58));const Vt=vt/68*1024,Wt=z.createRadialGradient(0,0,Vt*.38,0,0,Vt);it?(Wt.addColorStop(0,`rgba(206, 212, 214, ${wt})`),Wt.addColorStop(.72,`rgba(216, 222, 226, ${wt*.72})`),Wt.addColorStop(1,"rgba(216, 222, 226, 0)")):(Wt.addColorStop(0,`rgba(192, 170, 138, ${wt})`),Wt.addColorStop(.7,`rgba(182, 160, 128, ${wt*.74})`),Wt.addColorStop(1,"rgba(182, 160, 128, 0)")),z.fillStyle=Wt,z.beginPath(),z.arc(0,0,Vt,0,Math.PI*2),z.fill(),z.restore()}j(.4,5.1,8.8,3.6,.95),j(.3,9.8,3.2,4.4,.85),j(-8.6,1,3.2,6.2,.92),j(-6.2,4.8,3.8,2.8,.85);for(let C=0;C<650;C++){const St=-10.5+O()*20.5,vt=-2.5+O()*12;if(!(vt>2.4&&vt<8.4&&St>-8.5&&St<8.2||St>-10.8&&St<-6.4&&vt>-3.5&&vt<6.5))continue;const wt=f(St),Vt=m(vt),Wt=1+O()*2.2;z.fillStyle=it?O()>.5?"rgba(156, 164, 170, 0.42)":"rgba(245, 250, 254, 0.55)":O()>.5?"rgba(136, 114, 86, 0.45)":"rgba(222, 206, 178, 0.48)",z.beginPath(),z.ellipse(wt,Vt,Wt,Wt*.72,O()*Math.PI,0,Math.PI*2),z.fill()}for(let C=0;C<720;C++){const St=O()*1024,vt=O()*1024;if(it)z.strokeStyle="rgba(148, 146, 138, 0.28)",z.lineWidth=1,z.beginPath(),z.moveTo(St,vt),z.lineTo(St+(O()-.5)*4,vt-3-O()*4),z.stroke();else if(z.strokeStyle=O()>.45?"rgba(66, 82, 40, 0.42)":"rgba(148, 164, 90, 0.42)",z.lineWidth=1.3,z.beginPath(),z.moveTo(St,vt),z.lineTo(St+(O()-.5)*5,vt-4-O()*6),z.stroke(),O()>.9){const Qt=["#F6E6A2","#FAF6EC","#9AB4D2","#E29E84"][Math.floor(O()*4)];z.fillStyle=Qt,z.beginPath(),z.arc(St,vt-5,1.8,0,Math.PI*2),z.fill()}}return we(z,1024,1024,O,it?.05:.07),Te(u,1,1,!0)}const x=_(!1),g=_(!0),p=(()=>{const[it,u]=ve(256,128);u.fillStyle="#534F47",u.fillRect(0,0,256,128);for(let z=0;z<3;z++){let O=z%2*-18;for(;O<256;){const j=28+i()*26,C=36+(i()-.5)*6,St=z*42+3,vt=110+Math.floor((i()-.5)*34);u.fillStyle=`rgb(${vt}, ${vt-4}, ${vt-10})`,u.beginPath(),u.roundRect(O+2,St,j-4,C,6),u.fill(),u.strokeStyle="rgba(38, 34, 28, 0.55)",u.lineWidth=2,u.stroke(),O+=j}}return we(u,256,128,i,.07),Te(it,4,1)})(),R=(()=>{const[it,u]=ve(256,128),z=["#9A4436","#E5D6BC","#4C5F6B","#C79B58","#E5D6BC","#7A8258","#9A4436"],O=256/16;for(let j=0;j<16;j++)u.fillStyle=z[j%z.length],u.fillRect(j*O,0,O+1,128);for(let j=0;j<128;j+=4)u.fillStyle=j%8===0?"rgba(255,248,236,0.18)":"rgba(42,28,18,0.16)",u.fillRect(0,j,256,2);return we(u,256,128,i,.07),Te(it,1,1)})(),A=(()=>{const[it,u]=ve(256,256);u.fillStyle="#966A42",u.fillRect(0,0,256,256);for(let z=0;z<42;z++){u.strokeStyle=i()>.5?"rgba(54, 34, 16, 0.28)":"rgba(192, 148, 100, 0.22)",u.lineWidth=1.5;const O=i()*256;u.beginPath(),u.moveTo(0,O),u.quadraticCurveTo(128,O+(i()-.5)*10,256,O),u.stroke()}return we(u,256,256,i,.08),Te(it,1,1)})(),y=(()=>{const[it,u]=ve(256,256);u.fillStyle="#5F422A",u.fillRect(0,0,256,256);for(let z=0;z<36;z++){u.strokeStyle="rgba(28, 16, 8, 0.32)",u.lineWidth=1.6;const O=i()*256;u.beginPath(),u.moveTo(0,O),u.lineTo(256,O+(i()-.5)*6),u.stroke()}return we(u,256,256,i,.08),Te(it,1,1)})(),F=(()=>{const[it,u]=ve(256,256),z=8,O=256/z,j=["#A54A3A","#EFE3CE","#C98A54","#E5D3B3"];for(let C=0;C<z;C++)for(let St=0;St<z;St++)u.fillStyle=(St+C)%2===0?j[0]:j[(St+C*2)%2===0?1:3],(St*3+C)%5===0&&(u.fillStyle=j[2]),u.fillRect(St*O,C*O,O,O),u.strokeStyle="rgba(65, 36, 24, 0.28)",u.strokeRect(St*O,C*O,O,O);return we(u,256,256,i,.07),Te(it,1,1)})(),D=(()=>{const[it,u]=ve(128,128);u.fillStyle="#F5EBDA",u.fillRect(0,0,128,128),u.fillStyle="rgba(168, 66, 52, 0.65)";for(let z=0;z<128;z+=16)u.fillRect(z,0,8,128),u.fillRect(0,z,128,8);return we(u,128,128,i,.06),Te(it,1,1)})(),T=(()=>{const[it,u]=ve(128,256);u.fillStyle="#EAE4D8",u.fillRect(0,0,128,256);for(let z=0;z<48;z++){const O=i()*256,j=i()*110,C=10+i()*28;u.fillStyle=i()>.35?"rgba(54, 48, 42, 0.72)":"rgba(130, 114, 92, 0.45)",u.fillRect(j,O,C,2+i()*3)}return we(u,128,256,i,.06),Te(it,1,2)})(),P=(()=>{const[it,u]=ve(256,256);u.fillStyle="#6A7D43",u.fillRect(0,0,256,256);const z=["#7E934E","#B4A54E","#566835","#93A259","#C8AC54"];for(let O=0;O<240;O++)u.fillStyle=z[Math.floor(i()*z.length)],u.beginPath(),u.ellipse(i()*256,i()*256,6+i()*10,4+i()*7,i()*Math.PI,0,Math.PI*2),u.fill();return we(u,256,256,i,.08),Te(it,1,1)})(),w=(()=>{const[it,u]=ve(256,256);u.fillStyle="#CFD9DD",u.fillRect(0,0,256,256);const z=["#EBF2F6","#B7C6CE","#94A39B","#DCE6EB"];for(let O=0;O<200;O++)u.fillStyle=z[Math.floor(i()*z.length)],u.beginPath(),u.ellipse(i()*256,i()*256,7+i()*10,5+i()*7,i()*Math.PI,0,Math.PI*2),u.fill();return we(u,256,256,i,.06),Te(it,1,1)})(),b=(()=>{const[it,u]=ve(256,256);u.fillStyle="#364A34",u.fillRect(0,0,256,256);const z=["#2B3D2A","#445C3E","#4F6946","#253524"];for(let O=0;O<240;O++)u.fillStyle=z[Math.floor(i()*z.length)],u.beginPath(),u.ellipse(i()*256,i()*256,5+i()*9,3+i()*5,i()*Math.PI,0,Math.PI*2),u.fill();return we(u,256,256,i,.07),Te(it,1,1)})(),N=(()=>{const[it,u]=ve(256,256);u.fillStyle="#4B5E52",u.fillRect(0,0,256,256);const z=["#DCE6EC","#EFF5F8","#3B4F42","#BACAD2"];for(let O=0;O<240;O++)u.fillStyle=z[Math.floor(i()*z.length)],u.beginPath(),u.ellipse(i()*256,i()*256,6+i()*10,4+i()*6,i()*Math.PI,0,Math.PI*2),u.fill();return we(u,256,256,i,.06),Te(it,1,1)})(),$=(()=>{const[it,u]=ve(128,128);return u.fillStyle="#333438",u.fillRect(0,0,128,128),we(u,128,128,i,.12),Te(it,1,1)})(),Y=(()=>{const[it,u]=ve(256,256);u.fillStyle="#4B3E35",u.fillRect(0,0,256,256);for(let z=0;z<8;z++){const O=z*32;for(let j=0;j<8;j++){const C=j*32+z%2*16-16,St=(i()-.5)*18;u.fillStyle=`rgb(${78+St}, ${64+St*.8}, ${55+St*.7})`,u.fillRect(C,O,30,30),u.strokeStyle="rgba(26, 20, 16, 0.52)",u.strokeRect(C,O,30,30)}}return we(u,256,256,i,.08),Te(it,2,2)})(),nt=(()=>{const[it,u]=ve(256,256);return u.fillStyle="#E6EEF2",u.fillRect(0,0,256,256),we(u,256,256,i,.06),Te(it,1,1)})(),ct=(()=>{const[it,u]=ve(128,128);return u.fillStyle="#B89468",u.fillRect(0,0,128,128),u.fillStyle="#9C7A52",u.fillRect(0,58,128,12),u.strokeStyle="rgba(66, 46, 24, 0.48)",u.lineWidth=3,u.strokeRect(2,2,124,124),we(u,128,128,i,.1),Te(it,1,1)})(),st=(()=>{const[it,u]=ve(128,96);return u.fillStyle="#D9E4E8",u.fillRect(0,0,128,54),u.fillStyle="#849A5C",u.fillRect(0,54,128,42),u.fillStyle="#963C2E",u.fillRect(46,42,34,24),u.fillStyle="#4A3C32",u.beginPath(),u.moveTo(40,44),u.lineTo(63,26),u.lineTo(86,44),u.fill(),u.fillStyle="#F2E8D5",u.fillRect(58,50,8,8),we(u,128,96,i,.08),Te(it,1,1,!0)})(),pt=(()=>{const[it,u]=ve(128,128),z=u.createRadialGradient(64,64,6,64,64,58);z.addColorStop(0,"rgba(28, 18, 10, 0.52)"),z.addColorStop(.6,"rgba(28, 18, 10, 0.24)"),z.addColorStop(1,"rgba(28, 18, 10, 0)"),u.fillStyle=z,u.fillRect(0,0,128,128);const O=new ws(it);return O.colorSpace=Ye,O})(),et=(()=>{const[it,u]=ve(256,256);u.fillStyle="#8FA07F",u.fillRect(0,0,256,256),u.strokeStyle="#53432E",u.lineWidth=6,u.strokeRect(18,18,220,220),u.fillStyle="#D5B57B",u.fillRect(28,28,200,200),u.strokeStyle="#6E7F5E",u.lineWidth=4,u.strokeRect(36,36,184,184),u.strokeStyle="#4B3624",u.lineWidth=2.5,u.beginPath(),u.moveTo(128,198),u.quadraticCurveTo(116,140,128,72),u.stroke(),u.fillStyle="#5E784B";for(const[z,O,j]of[[104,154,-.6],[152,154,.6],[96,118,-.5],[160,118,.5]])u.save(),u.translate(z,O),u.rotate(j),u.beginPath(),u.ellipse(0,0,20,9,0,0,Math.PI*2),u.fill(),u.stroke(),u.restore();u.fillStyle="#B8543A";for(let z=0;z<6;z++){const O=z/6*Math.PI*2;u.beginPath(),u.arc(128+Math.cos(O)*16,86+Math.sin(O)*16,12,0,Math.PI*2),u.fill(),u.stroke()}return u.fillStyle="#E5B85B",u.beginPath(),u.arc(128,86,11,0,Math.PI*2),u.fill(),u.stroke(),u.fillStyle="#38312B",u.fillRect(4,52,30,10),u.fillRect(4,192,30,10),we(u,256,256,i,.1),Te(it,1,1,!0)})(),Rt=(()=>{const[it,u]=ve(256,256);u.fillStyle="#B6844E",u.fillRect(0,0,256,256);for(let z=0;z<5;z++){const O=z*51;u.fillStyle=z%2===0?"rgba(138, 92, 46, 0.25)":"rgba(232, 188, 130, 0.18)",u.fillRect(0,O,256,51),u.strokeStyle="rgba(54, 34, 18, 0.55)",u.lineWidth=2,u.beginPath(),u.moveTo(0,O),u.lineTo(256,O),u.stroke();for(let j=0;j<6;j++){u.strokeStyle="rgba(66, 42, 20, 0.22)",u.lineWidth=1.2,u.beginPath();const C=O+8+j*7;u.moveTo(0,C),u.bezierCurveTo(85,C+(i()-.5)*8,170,C+(i()-.5)*8,256,C),u.stroke()}}for(const[z,O,j]of[[68,84,24],[185,166,18],[142,58,14]])u.strokeStyle="rgba(58, 36, 18, 0.34)",u.lineWidth=3,u.beginPath(),u.arc(z,O,j,0,Math.PI*2),u.stroke();for(let z=0;z<18;z++){u.strokeStyle="rgba(48, 28, 14, 0.38)",u.lineWidth=1.2;const O=20+i()*210,j=15+i()*220;u.beginPath(),u.moveTo(O,j),u.lineTo(O+(i()-.5)*28,j+(i()-.5)*14),u.stroke()}return we(u,256,256,i,.11),Te(it,1,1)})(),zt=(()=>{const[it,u]=ve(256,256);u.fillStyle="#332E2A",u.fillRect(0,0,256,256),u.strokeStyle="#534B44",u.lineWidth=5,u.strokeRect(14,14,228,228),u.strokeStyle="#201C19",u.lineWidth=3,u.strokeRect(22,22,212,212);for(let z=0;z<420;z++)u.fillStyle=i()>.5?"rgba(110, 96, 84, 0.16)":"rgba(16, 12, 10, 0.28)",u.fillRect(i()*256,i()*256,2+i()*4,2+i()*4);return u.strokeStyle="rgba(118, 106, 94, 0.42)",u.lineWidth=2.5,u.beginPath(),u.ellipse(128,128,56,36,0,0,Math.PI*2),u.stroke(),we(u,256,256,i,.08),Te(it,1,1,!0)})(),Jt=(()=>{const[it,u]=ve(256,160);u.fillStyle="#5B3A24",u.fillRect(0,0,256,160),u.strokeStyle="#2D1A0E",u.lineWidth=6,u.strokeRect(4,4,248,152),u.fillStyle="#D8C59E",u.fillRect(18,20,118,92),u.strokeStyle="rgba(92, 68, 42, 0.45)",u.lineWidth=2;for(let O=22;O<136;O+=6)u.beginPath(),u.moveTo(O,20),u.lineTo(O,112),u.stroke();for(let O=24;O<112;O+=6)u.beginPath(),u.moveTo(18,O),u.lineTo(136,O),u.stroke();const z=u.createLinearGradient(148,22,238,96);z.addColorStop(0,"#FFE394"),z.addColorStop(1,"#F2A83B"),u.fillStyle=z,u.fillRect(148,24,90,56),u.strokeStyle="#382212",u.lineWidth=3,u.strokeRect(148,24,90,56),u.strokeStyle="#4E2E14",u.lineWidth=1.5;for(let O=156;O<=230;O+=8)u.beginPath(),u.moveTo(O,48),u.lineTo(O,58),u.stroke();u.strokeStyle="#B83024",u.lineWidth=2.5,u.beginPath(),u.moveTo(192,26),u.lineTo(192,78),u.stroke();for(const O of[46,108,170,218])u.fillStyle="#C99A49",u.beginPath(),u.arc(O,134,11,0,Math.PI*2),u.fill(),u.strokeStyle="#3A2412",u.lineWidth=2,u.stroke();return we(u,256,160,i,.06),Te(it,1,1,!0)})(),gt=(()=>{const[it,u]=ve(256,160);u.fillStyle="#5C7485",u.fillRect(0,0,256,160),u.strokeStyle="rgba(32, 42, 50, 0.45)",u.lineWidth=2;for(const z of[40,80,120])u.beginPath(),u.moveTo(0,z),u.lineTo(256,z),u.stroke();return u.strokeStyle="#D5BC88",u.lineWidth=3,u.strokeRect(16,16,224,128),u.fillStyle="#2B2622",u.fillRect(42,0,16,135),u.fillRect(198,0,16,135),u.beginPath(),u.arc(128,48,12,0,Math.PI*2),u.fill(),we(u,256,160,i,.1),Te(it,1,1,!0)})(),te=(()=>{const[it,u]=ve(256,160);u.clearRect(0,0,256,160);const z=["#8F3B2E","#D5B57B","#5E7552","#4F697A","#C88D48","#E2D4B8","#8F3B2E","#5E7552"];for(let j=0;j<z.length;j++){const C=120-j*13,St=72-j*7.8;if(C<=6||St<=4)break;u.fillStyle=z[j],u.beginPath(),u.ellipse(128,80,C,St,0,0,Math.PI*2),u.fill(),u.strokeStyle="rgba(54, 34, 18, 0.42)",u.lineWidth=2,u.setLineDash([5,3]),u.stroke(),u.setLineDash([])}const O=new ws(it);return O.colorSpace=Ye,O.needsUpdate=!0,O})(),G=(()=>{const[it,u]=ve(128,128);u.fillStyle="#9C4B3B",u.fillRect(0,0,128,128),u.strokeStyle="rgba(242, 224, 198, 0.45)",u.lineWidth=2;for(let z=8;z<128;z+=16)for(let O=0;O<128;O+=16)u.beginPath(),u.moveTo(O,z),u.lineTo(O+8,z+6),u.lineTo(O+16,z),u.stroke();return we(u,128,128,i,.08),Te(it,2,2)})(),Mt=(()=>{const[it,u]=ve(128,160);u.fillStyle="#5C3D24",u.fillRect(0,0,128,160),u.fillStyle="#F2E8D2",u.fillRect(14,14,100,132),u.strokeStyle="#9B8768",u.lineWidth=2,u.strokeRect(20,20,88,120),u.strokeStyle="#4B633C",u.lineWidth=2.5,u.beginPath(),u.moveTo(64,132),u.quadraticCurveTo(56,86,66,38),u.stroke(),u.fillStyle="#658050";for(const[z,O,j]of[[50,102,-.6],[76,94,.6],[48,72,-.5],[78,66,.5]])u.save(),u.translate(z,O),u.rotate(j),u.beginPath(),u.ellipse(0,0,12,5,0,0,Math.PI*2),u.fill(),u.restore();u.fillStyle="#C4503B";for(const[z,O]of[[66,38],[54,48],[76,50],[62,58]])u.beginPath(),u.arc(z,O,6,0,Math.PI*2),u.fill();return we(u,128,160,i,.08),Te(it,1,1,!0)})(),Gt=(()=>{const[it,u]=ve(256,256);u.fillStyle="#6E695E",u.fillRect(0,0,256,256);for(let z=0;z<8;z++){const O=z*32,j=z%2*20;for(let C=-1;C<7;C++){const St=C*42+j,vt=110+Math.floor(i()*44);u.fillStyle=`rgb(${vt}, ${vt-4}, ${vt-10})`,u.beginPath(),u.roundRect(St+2,O+2,38,28,6),u.fill(),u.strokeStyle="rgba(42, 36, 28, 0.55)",u.lineWidth=2,u.stroke(),i()>.65&&(u.fillStyle="rgba(92, 118, 62, 0.45)",u.beginPath(),u.arc(St+12+i()*18,O+24,6+i()*6,0,Math.PI*2),u.fill())}}return we(u,256,256,i,.1),Te(it,2,1)})(),It=(()=>{const[it,u]=ve(64,64),z=u.createLinearGradient(0,0,0,64);z.addColorStop(0,"rgba(30, 18, 8, 0.42)"),z.addColorStop(.5,"rgba(30, 18, 8, 0.14)"),z.addColorStop(1,"rgba(30, 18, 8, 0)"),u.fillStyle=z,u.fillRect(0,0,64,64);const O=new ws(it);return O.colorSpace=Ye,O})(),re=(()=>{const[it,u]=ve(128,128),z=u.createRadialGradient(64,64,2,64,64,60);z.addColorStop(0,"rgba(255, 240, 195, 0.95)"),z.addColorStop(.35,"rgba(255, 192, 92, 0.45)"),z.addColorStop(1,"rgba(255, 160, 60, 0)"),u.fillStyle=z,u.fillRect(0,0,128,128);const O=new ws(it);return O.colorSpace=Ye,O})();return{faluRed:t,wornPlaster:e,cleanPlaster:n,dustyFloor:s,allmogeCupboard:r,bookshelfTex:o,kitchenWallpaper:a,bedroomWallpaper:l,workshopWall:c,entryWallpaper:h,pineFloor:d,summerTerrain:x,winterTerrain:g,stoneFoundation:p,ragRug:R,woodFurniture:A,darkWood:y,quilt:F,curtainCheck:D,birchBark:T,birchFoliage:P,snowFoliage:w,spruceFoliage:b,snowSpruce:N,castIron:$,roofShingle:Y,snowRoof:nt,cardboard:ct,cottageArt:st,contactShadow:pt,allmogePanel:et,workbenchTop:Rt,castIronRelief:zt,radioFront:Jt,hallChestBlue:gt,braidedRug:te,knittedThrow:G,botanicalPrint:Mt,mossyStone:Gt,aoStrip:It,glowHalo:re}}class fo{constructor(t,e,n,s,r,o=.52){ee(this,"group",new ae);ee(this,"mesh");ee(this,"material");ee(this,"shadowMesh");ee(this,"shadowMat");ee(this,"textures",new Map);ee(this,"currentKey","");ee(this,"frame",0);ee(this,"accum",0);ee(this,"flipX",!1);ee(this,"playbackRate",1);ee(this,"craftOnTop",!1);ee(this,"seatSandwich",!1);ee(this,"currentTint",new Zt(16777215));for(const[h,d]of Object.entries(e)){const f=t.load(d.url);f.colorSpace=Ye,f.wrapS=ni,f.wrapT=ni,f.minFilter=pn,f.magFilter=pn,f.generateMipmaps=!1;const m=.5/(d.frames*256);f.repeat.set(1/d.frames-m*2,1),f.offset.set(m,0),this.textures.set(h,{tex:f,def:d})}const a=new fn(s,s);a.translate(0,s*.43,0);const l=this.textures.get(n);this.currentKey=n,this.material=new Be({map:l.tex,color:16777215,alphaTest:.35,transparent:!0,depthWrite:!0,side:En}),this.material.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vDepthWorldPos;
varying float vDepthFootZ;
varying mat4 vDepthView;
varying mat4 vDepthProj;`).replace("#include <project_vertex>",`#include <project_vertex>
          vDepthWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
          vDepthFootZ = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).z;
          vDepthView = viewMatrix;
          vDepthProj = projectionMatrix;`),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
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
          }`)},this.material.customProgramCacheKey=()=>"hd2d-upright-foot-depth",this.mesh=new Tt(a,this.material),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.group.add(this.mesh);const c=new fn(o*2,o*1.38);c.rotateX(-Math.PI/2),this.shadowMat=new Be({map:r,transparent:!0,depthWrite:!1,opacity:.82,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.shadowMesh=new Tt(c,this.shadowMat),this.shadowMesh.position.y=.014,this.group.add(this.shadowMesh)}setPlaybackRate(t){this.playbackRate=t}getAnim(){return this.currentKey}getFrame(){return this.frame}setAnim(t){if(this.currentKey===t)return;const e=this.textures.get(t);e&&(this.currentKey=t,this.frame=0,this.accum=0,this.material.map=e.tex,this.applyUV())}setCraftOnTop(t,e=15){this.craftOnTop===t&&(!t||this.mesh.renderOrder===e)||(this.craftOnTop=t,t?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!0,this.mesh.renderOrder=e):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setSeatSandwichMode(t,e=20){this.seatSandwich===t&&(!t||this.mesh.renderOrder===e)||(this.seatSandwich=t,t?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!1,this.mesh.renderOrder=e):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setDrawOnTop(t){this.setSeatSandwichMode(t)}getFlipX(){return this.flipX}setShadowVisible(t){this.shadowMesh.visible=t}setBodyVisible(t){this.mesh.visible=t}isBodyVisible(){return this.mesh.visible}setFlipX(t){this.flipX!==t&&(this.flipX=t,this.mesh.scale.x=t?-1:1)}setLighting(t,e,n){const s=Math.min(1,n*6);this.currentTint.lerp(t,s),this.material.color.copy(this.currentTint),this.shadowMat.opacity+=(e-this.shadowMat.opacity)*s}applyUV(){const t=this.textures.get(this.currentKey);if(!t)return;const e=t.def.frames,n=.5/(e*256);t.tex.repeat.set(1/e-n*2,1),t.tex.offset.set(this.frame/e+n,0)}update(t,e){const n=this.textures.get(this.currentKey);if(n){this.accum+=t*this.playbackRate;const s=1/n.def.fps;this.accum>=s&&(this.accum%=s,!(n.def.loop!==!1)&&this.frame>=n.def.frames-1?this.frame=n.def.frames-1:(this.frame=(this.frame+1)%n.def.frames,this.applyUV()))}this.mesh.quaternion.copy(e.quaternion)}}function ou(i,t){i.setCraftOnTop(t)}const Px={craft_wood:{url:"./sprites/player-craft-wood-strip.webp",frames:4,fps:6.2},craft_electronics:{url:"./sprites/player-craft-electronics-strip.webp",frames:4,fps:5},craft_textile:{url:"./sprites/player-craft-textile-strip.webp",frames:4,fps:5.2},craft_items:{url:"./sprites/player-craft-items-strip.webp",frames:4,fps:5.4}},Lx={ring:"#f2b53c",ringLight:"#ffe29a",inner:"#3a2a1c",portraitUrl:"",crop:{x:86,y:6,w:84,h:84},size:1.55},Dx={ring:"#6f9a8c",ringLight:"#b9d6cb",inner:"#22302c",portraitUrl:"",crop:{x:82,y:6,w:88,h:88},size:1.38},Xi=256;class pf{constructor(t,e){ee(this,"group",new ae);ee(this,"mesh");ee(this,"material");ee(this,"canvas");ee(this,"ctx");ee(this,"texture");ee(this,"portrait",null);ee(this,"facingLeft",!1);ee(this,"drawnFacingLeft",null);ee(this,"style");this.canvas=document.createElement("canvas"),this.canvas.width=Xi,this.canvas.height=Xi,this.ctx=this.canvas.getContext("2d"),this.texture=new ws(this.canvas),this.texture.colorSpace=Ye,this.texture.minFilter=pn,this.texture.magFilter=pn,this.texture.generateMipmaps=!1,this.draw(e),t.load(e.portraitUrl,n=>{const s=n.image;s&&(this.portrait=s,this.drawnFacingLeft=null,this.draw(e))}),this.material=new Be({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:En}),this.mesh=new Tt(new fn(e.size,e.size),this.material),this.mesh.renderOrder=60,this.mesh.frustumCulled=!1,this.group.add(this.mesh),this.group.visible=!1,this.style=e}setFacingLeft(t){this.facingLeft=t}placeAt(t,e,n){this.group.position.set(t,n+.12,e)}update(t){this.group.visible&&(this.drawnFacingLeft!==this.facingLeft&&this.draw(this.style),this.mesh.quaternion.copy(t.quaternion))}draw(t){const e=this.ctx,n=Xi/2,s=92;e.clearRect(0,0,Xi,Xi),e.save(),e.shadowColor="rgba(0,0,0,0.55)",e.shadowBlur=18,e.shadowOffsetY=8,e.beginPath(),e.arc(n,n,s,0,Math.PI*2),e.fillStyle="#1b140e",e.fill(),e.restore(),e.beginPath(),e.arc(n,n,s,0,Math.PI*2),e.fillStyle="#1d1610",e.fill();const r=e.createLinearGradient(0,n-s,0,n+s);r.addColorStop(0,t.ringLight),r.addColorStop(.55,t.ring),r.addColorStop(1,t.ring),e.beginPath(),e.arc(n,n,s-6,0,Math.PI*2),e.fillStyle=r,e.fill();const o=s-20;if(e.save(),e.beginPath(),e.arc(n,n,o,0,Math.PI*2),e.clip(),e.fillStyle=t.inner,e.fillRect(0,0,Xi,Xi),this.portrait){const{x:c,y:h,w:d,h:f}=t.crop,m=o*2;e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",this.facingLeft&&(e.translate(Xi,0),e.scale(-1,1)),e.drawImage(this.portrait,c,h,d,f,n-o,n-o+4,m,m)}e.restore(),e.beginPath(),e.arc(n,n,o+1.5,0,Math.PI*2),e.lineWidth=3,e.strokeStyle="rgba(20,14,9,0.85)",e.stroke();const a=this.facingLeft?-1:1,l=n+a*(s-12);e.beginPath(),e.moveTo(l+a*9,n),e.lineTo(l-a*6,n-11),e.lineTo(l-a*6,n+11),e.closePath(),e.fillStyle="#fff6df",e.fill(),e.lineWidth=3,e.strokeStyle="#1d1610",e.stroke(),this.drawnFacingLeft=this.facingLeft,this.texture.needsUpdate=!0}}const ph=10,mf=20,mh=30,gf=31,_f=10,Ix=15,vf=18;function De(i){return Math.round(i*1e3)/1e3}function Ca(i){const t=[];let e=i;for(;e;)t.push(e),e=e.parent;for(let n=t.length-1;n>=0;n--)t[n].updateMatrix(),t[n].updateMatrixWorld(!0);return new Cr().setFromObject(i)}function gh(i){return{minX:De(i.min.x),maxX:De(i.max.x),minY:De(i.min.y),maxY:De(i.max.y),minZ:De(i.min.z),maxZ:De(i.max.z)}}function is(i,t,e=t){for(const n of i)n.traverse(s=>{if(s instanceof Tt){const r=Array.isArray(s.material)?s.material[0]:s.material,o=!!(r&&r.transparent&&(!("alphaTest"in r)||r.alphaTest===0));s.renderOrder=o?e:t}else s instanceof Na&&(s.renderOrder=e)})}function oa(i){const t=Ca(i.seatMesh),e={x:De((t.min.x+t.max.x)*.5),z:De((t.min.z+t.max.z)*.5)},n=De(t.max.y),s=Math.max(.25,t.max.x-t.min.x);let r,o=null;i.tableMesh?(o=Ca(i.tableMesh),r={x:De((o.min.x+o.max.x)*.5),z:De((o.min.z+o.max.z)*.5)}):i.tableCenter?r={x:De(i.tableCenter.x),z:De(i.tableCenter.z)}:r={x:De(e.x+1),z:e.z};const a=r.x<e.x,l=a?-1:1,c=i.tuckFraction??.22;let h=s*c;if(o){const p=a?o.max.x:o.min.x,R=Math.abs(p-e.x);h=Math.min(h,Math.max(0,R-.26))}const d=De(l*h),f=i.defaultHipOffset??.44,m=i.zBias??.08,_={x:De(e.x+d),y:De(n-f),z:De(e.z+m)},x=i.backMeshes??[],g=i.tableTopMeshes??[];return is(x,ph),is(g,mh,gf),{kind:"seat",id:i.id,tier:i.tier??0,seatCenter:e,seatTopY:n,tableCenter:r,facingFlipX:a,tuckOffsetX:d,anchorPos:_,standPos:{x:e.x,z:e.z},faceTarget:{x:r.x,z:r.z},bounds:gh(t),backMeshes:x,tableTopMeshes:g}}function hr(i,t,e,n){if(is(i.backMeshes,ph),is(i.tableTopMeshes,mh,gf),t.setSeatSandwichMode(e,mf),!e)return;const s=i.facingFlipX?-1:1,r=(n==null?void 0:n.hipOffset)??.44,o=((n==null?void 0:n.extraTuckX)??0)*s,a=((n==null?void 0:n.backrestRevealX)??0)*s,l=(n==null?void 0:n.extraZ)??0;t.group.position.set(De(i.seatCenter.x+i.tuckOffsetX+o+a),De(i.seatTopY-r),De(i.anchorPos.z+l)),t.setFlipX(i.facingFlipX)}function aa(i){const t=Ca(i.worktopMesh),e={x:De((t.min.x+t.max.x)*.5),z:De((t.min.z+t.max.z)*.5)},n=De(t.max.y),s=i.standClearance??.62,r=i.lateralOffset??0;let o=e.x,a=e.z;switch(i.standSide){case"front":o=e.x+r,a=t.max.z+s;break;case"back":o=e.x+r,a=t.min.z-s;break;case"left":o=t.min.x-s,a=e.z+r;break;case"right":o=t.max.x+s,a=e.z+r;break}i.minStandZ!==void 0&&(a=Math.max(i.minStandZ,a)),i.maxStandZ!==void 0&&(a=Math.min(i.maxStandZ,a));const l={x:De(o),z:De(a)},c=e.x<l.x,h=i.activeRenderOrder??Ix,d=i.backMeshes??[],f=i.frontMeshes??[];return is(d,_f),is(f,vf),{kind:"worktop",id:i.id,tier:i.tier??0,worktopCenter:e,worktopY:n,standSide:i.standSide,standPos:l,faceTarget:{x:e.x,z:e.z},facingFlipX:c,activeRenderOrder:h,bounds:gh(t),backMeshes:d,frontMeshes:f}}class Ux{constructor(){ee(this,"seats",new Map);ee(this,"worktops",new Map);ee(this,"seatCache",new Map);ee(this,"worktopCache",new Map);ee(this,"activeTierBySurface",new Map);ee(this,"beds",new Map);ee(this,"bedCache",new Map)}registerSeatSurface(t){const e=t.tier??0;let n=this.seats.get(t.id);n||(n=new Map,this.seats.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=oa(t);return this.seatCache.set(`${t.id}:${e}`,s),s}registerWorktopSurface(t){const e=t.tier??0;let n=this.worktops.get(t.id);n||(n=new Map,this.worktops.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=aa(t);return this.worktopCache.set(`${t.id}:${e}`,s),s}setActiveTierForIds(t,e){for(const n of t){this.activeTierBySurface.set(n,e);const s=this.resolveSeatOpts(n,e);s&&this.seatCache.set(`${n}:${s.tier??0}`,oa(s));const r=this.resolveWorktopOpts(n,e);r&&this.worktopCache.set(`${n}:${r.tier??0}`,aa(r))}}resolveSeatOpts(t,e){const n=this.seats.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;if(n.has(s))return n.get(s);const r=[...n.keys()].sort((a,l)=>a-l);let o=r[0];for(const a of r)a<=s&&(o=a);return n.get(o)}resolveWorktopOpts(t,e){const n=this.worktops.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;if(n.has(s))return n.get(s);const r=[...n.keys()].sort((a,l)=>a-l);let o=r[0];for(const a of r)a<=s&&(o=a);return n.get(o)}getSeat(t,e){const n=this.resolveSeatOpts(t,e);if(!n)return null;const s=`${t}:${n.tier??0}`;let r=this.seatCache.get(s);return r||(r=oa(n),this.seatCache.set(s,r)),r}getWorktop(t,e){const n=this.resolveWorktopOpts(t,e);if(!n)return null;const s=`${t}:${n.tier??0}`;let r=this.worktopCache.get(s);return r||(r=aa(n),this.worktopCache.set(s,r)),r}refreshAll(){var t;for(const e of this.seats.keys()){const n=this.resolveSeatOpts(e);n&&this.seatCache.set(`${e}:${n.tier??0}`,oa(n))}for(const e of this.worktops.keys()){const n=this.resolveWorktopOpts(e);n&&this.worktopCache.set(`${e}:${n.tier??0}`,aa(n))}for(const e of this.beds.keys())this.bedCache.delete(`${e}:${((t=this.getBed(e))==null?void 0:t.tier)??0}`)}registerBedSurface(t){const e=t.tier??0;let n=this.beds.get(t.id);n||(n=new Map,this.beds.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=au(t);return this.bedCache.set(`${t.id}:${e}`,s),s}getBed(t,e){const n=this.beds.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;let r=n.get(s);if(!r){const l=[...n.keys()].sort((h,d)=>h-d);let c=l[0];for(const h of l)h<=s&&(c=h);r=n.get(c)}const o=`${t}:${r.tier??0}`;let a=this.bedCache.get(o);return a||(a=au(r),this.bedCache.set(o,a)),a}getDebugSummary(){const t={};for(const e of this.seats.keys()){const n=this.getSeat(e);n&&(t[e]={kind:"seat",id:n.id,tier:n.tier,seatTopY:n.seatTopY,anchorPos:{...n.anchorPos},standPos:{...n.standPos},facingFlipX:n.facingFlipX,tuckOffsetX:n.tuckOffsetX,bounds:{...n.bounds},layerOrders:{back:ph,character:mf,front:mh}})}for(const e of this.worktops.keys()){const n=this.getWorktop(e);n&&(t[e]={kind:"worktop",id:n.id,tier:n.tier,worktopY:n.worktopY,anchorPos:{x:n.standPos.x,y:n.worktopY,z:n.standPos.z},standPos:{...n.standPos},facingFlipX:n.facingFlipX,standSide:n.standSide,bounds:{...n.bounds},layerOrders:{back:_f,character:n.activeRenderOrder,front:vf}})}for(const e of this.beds.keys()){const n=this.getBed(e);n&&(t[e]={kind:"bed",id:n.id,tier:n.tier,seatTopY:n.mattressTopY,anchorPos:{x:n.mattressCenter.x,y:n.mattressTopY,z:n.mattressCenter.z},standPos:{...n.standPos},facingFlipX:n.headSide==="right",bounds:{...n.bounds},layerOrders:{back:Gc,character:xf,front:Mf}})}return t}}const Gc=10,xf=20,Mf=30;function au(i){const t=Ca(i.mattressMesh),e={x:De((t.min.x+t.max.x)*.5),z:De((t.min.z+t.max.z)*.5)},n=t.max.x-t.min.x,s=i.headSide??"right",r=s==="right"?-1:1,o=i.standLateral??r*n*.35,a=i.standClearance??.42;return is(i.backMeshes??[],Gc),is([i.mattressMesh],Gc),{kind:"bed",id:i.id,tier:i.tier??0,mattressCenter:e,mattressTopY:De(t.max.y),headSide:s,standPos:{x:De(e.x+o),z:De(t.max.z+a)},faceTarget:{...e},bounds:gh(t),backMeshes:[i.mattressMesh,...i.backMeshes??[]],frontMeshes:i.frontMeshes??[]}}const la=new WeakMap,Yr=new Map,Dl=new Map;function Nx(i,t){for(const e of i)e.traverse(n=>{if(!(n instanceof Tt)&&!(n instanceof Na)&&!(n instanceof Zu))return;const s=(Array.isArray(n.material)?n.material:[n.material]).filter(Boolean),r=la.has(n);if(t&&!r){la.set(n,n.renderOrder),n.renderOrder=Mf;for(const o of s){const a=Yr.get(o)??0;a===0&&Dl.set(o,o.depthTest),Yr.set(o,a+1),o.depthTest=!1}}else if(!t&&r){n.renderOrder=la.get(n),la.delete(n);for(const o of s){const a=(Yr.get(o)??1)-1;a<=0?(Yr.delete(o),o.depthTest=Dl.get(o)??!0,Dl.delete(o)):Yr.set(o,a)}}})}function Fx(i,t,e,n){var a;if(t.setSeatSandwichMode(e,xf),Nx(i.frontMeshes,e),(a=t.setShadowVisible)==null||a.call(t,!e),!e)return;const s=n==null?void 0:n.worldHeight,o=((n==null?void 0:n.bodyBottomFrac)-.5)*s+.43*s;t.group.position.set(De(i.mattressCenter.x+((n==null?void 0:n.extraX)??0)),De(i.mattressTopY-o-((n==null?void 0:n.sink)??.02)),De(i.mattressCenter.z+((n==null?void 0:n.extraZ)??.06))),t.setFlipX(i.headSide==="right")}const Ox=new oh({color:3876632,transparent:!0,opacity:.34});function Pt(i,t=16777215,e=.92,n=.02){return new vs({map:i??void 0,color:t,roughness:e,metalness:n})}function U(i,t,e,n,s=0,r=0,o=0,a=!0,l=!0,c=!0){const h=new Is(i,t,e),d=new Tt(h,n);return d.position.set(s,r,o),d.castShadow=l,d.receiveShadow=c,a&&d.add(new Zu(new tf(h),Ox)),d}function at(i,t,e,n,s,r=0,o=0,a=0,l=!0){const c=new Tt(new Fa(i,t,e,n),s);return c.position.set(r,o,a),c.castShadow=l,c.receiveShadow=!0,c}function Bx(i,t){const e=new ae,n=[],s=[],r=[],o=[],a=[],l=[];let c=null,h=null;const d=[],f=[],m=[],_=[];let x=new Set,g=0,p=0;const R=[];let A=0;function y(M,B=1,v=1){const V=t.load(M);return V.colorSpace=Ye,V.wrapS=Cs,V.wrapT=Cs,V.repeat.set(B,v),V.anisotropy=4,V}function F(M,B,v,V,K,X,dt,Ct=0){const ot=t.load(B);ot.colorSpace=Ye,ot.minFilter=pn,ot.magFilter=pn;const Q=new Tt(new fn(X,dt),new vs({map:ot,alphaTest:.25,transparent:!0,roughness:.88,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2}));Q.position.set(v,V,K),Q.rotation.y=Ct,M.add(Q)}const D=y("./sprites/rooms/floor-base.webp",2.4,2.4),T=y("./sprites/rooms/floor-upgraded.webp",2.4,2.4),P=y("./sprites/rooms/wall-base.webp",1.4,1),w=y("./sprites/rooms/wall-t1.webp",1.4,1),b=y("./sprites/rooms/wall-kitchen-t2.webp",1.5,1),N=y("./sprites/rooms/wall-bedroom-t2.webp",1.6,1),$=y("./sprites/rooms/wall-workshop-t2.webp",1.5,1),Y=y("./sprites/rooms/wall-hall-t2.webp",1.3,1),nt=y("./sprites/rooms/wall-exterior-falu.webp",2.2,1),ct=t.load("./sprites/props/trasmatta.webp");ct.colorSpace=Ye;const st=new vs({map:ct,alphaTest:.2,transparent:!1,roughness:.95,metalness:0}),pt=Pt(i.summerTerrain,16777215,.96,0),et=Pt(i.stoneFoundation,16777215,.95,0),Rt=Pt(nt,16777215,.92,0),zt=Pt(null,15722197,.9,0),Jt=Pt(i.woodFurniture,14204569,.92,0),gt=Pt(i.woodFurniture,16777215,.9,.02),te=Pt(i.woodFurniture,12100488,.94,0),G=Pt(i.darkWood,16777215,.92,.02),Mt=Pt(i.woodFurniture,10070411,.9,0),Gt=Pt(i.hallChestBlue,16777215,.9,0),It=Pt(i.allmogePanel,16777215,.88,.02),re=Pt(i.workbenchTop,16777215,.9,.02),it=Pt(i.castIronRelief,16777215,.82,.12);Pt(i.radioFront,16777215,.82,.04);const u=Pt(i.knittedThrow,16777215,.96,0),z=Pt(i.botanicalPrint,16777215,.88,0),O=Pt(i.mossyStone,16777215,.95,0),j=new vs({map:i.braidedRug,alphaTest:.15,transparent:!0,roughness:.95}),C=new Be({map:i.aoStrip,transparent:!0,depthWrite:!1,opacity:.85});function St(M,B,v,V,K,X,dt=.56){const Ct=new Tt(new fn(K*2,X*2),new Be({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:dt}));Ct.rotation.x=-Math.PI/2,Ct.position.set(B,v+.01,V),M.add(Ct)}function vt(M,B,v,V,K,X,dt,Ct=!1,ot){const Q=Ct?.3:.42,ft=new Be({color:Ct?13946308:16446955,transparent:!0,opacity:Q,depthWrite:!1});for(let Ut=0;Ut<K;Ut++){const se=new Tt(new Je(X*(.75+Ut*.12),8,6),ft.clone());se.position.set(B,v,V),M.add(se),l.push({mesh:se,baseX:B,baseY:v,baseZ:V,phase:Ut*(1/K),speed:Ct?.24:.38,maxRise:dt,baseOpacity:Q,tag:ot})}}function Qt(M,B,v,V,K=1.6){const X=new Na(new sh({map:i.glowHalo,transparent:!0,blending:ya,depthWrite:!1,opacity:0}));X.position.set(B,v,V),X.scale.set(K,K,1),M.add(X),R.push(X)}const wt=Pt(i.woodFurniture,13806702,.9,0),Vt=Pt(i.castIron,16777215,.84,.1),Wt=Pt(i.castIron,9341830,.92,.06),L=Pt(i.quilt,16777215,.94,0),S=Pt(i.curtainCheck,16777215,.92,0),q=Pt(i.birchBark,16777215,.92,0),ht=Pt(i.birchFoliage,16777215,.94,0),mt=Pt(i.spruceFoliage,16777215,.94,0),rt=Pt(i.roofShingle,16777215,.93,0),$t=Pt(null,12086587,.68,.18),Et=Pt(null,9344668,.72,.18),bt=Pt(null,13212748,.62,.22),he=Pt(null,15919576,.94,0),yt=Pt(null,9209724,.96,0),Ft=Pt(null,7570532,.95,0),le=Pt(null,8360297,.96,0),pe=Pt(null,6715471,.96,0),qt=Pt(null,12174287,.95,0),ye=Pt(null,15326402,.96,0),fe=Pt(null,11952190,.88,.02),Ae=Pt(null,4549501,.45,.12),k=Pt(null,10369582,.84,.08),Ot=new vs({color:8825018,roughness:.45,metalness:.04,transparent:!0,opacity:.82}),tt=Pt(P,16777215,.94,0),lt=Pt(P,16777215,.94,0),Lt=Pt(P,16777215,.94,0),At=Pt(P,16777215,.94,0),me=Pt(D,16777215,.94,0),qe=Pt(D,16777215,.94,0),sn=Pt(D,16777215,.94,0),Re=new Tt(new fn(68,58),pt);Re.rotation.x=-Math.PI/2,Re.receiveShadow=!0,Re.userData.walkable=!0,e.add(Re),n.push(Re);const Tn=t.load("./sprites/horizon-summer.webp");Tn.colorSpace=Ye;const Gn=t.load("./sprites/horizon-winter.webp");Gn.colorSpace=Ye;const os=new Be({map:Tn,fog:!1,color:16777215}),Us=new Tt(new fn(88,34),os);Us.position.set(0,5.2,-24.5),Us.rotation.x=.16,e.add(Us);const Vn=Pt(null,7307854,.96,0),as=new Tt(new Je(18,20,12),Vn);as.scale.set(2,.26,.9),as.position.set(-19,-1.5,-20),e.add(as);const Ns=new Tt(new Je(20,20,12),Vn);Ns.scale.set(2.1,.25,.95),Ns.position.set(0,-1.7,-21.5),e.add(Ns);const Fs=new Tt(new Je(19,20,12),Vn);Fs.scale.set(2,.27,.9),Fs.position.set(19,-1.5,-20.5),e.add(Fs);const ut=.28;e.add(U(13.3,ut,6.7,et,0,ut/2,-1,!0,!0,!0));function Os(M,B,v,V,K){const X=new Tt(new fn(M,B),K);X.rotation.x=-Math.PI/2,X.position.set(v,ut+.005,V),X.receiveShadow=!0,X.userData.walkable=!0,e.add(X),n.push(X)}Os(6,6.3,-3.5,-1,me),Os(7,3.6,3,-2.4,qe),Os(7,2.8,3,.8,sn);function Zn(M,B,v,V=0){const K=new Tt(new fn(M,.48),C);K.rotation.x=-Math.PI/2,K.rotation.z=V,K.position.set(B,ut+.012,v),e.add(K)}Zn(12.8,0,-3.86,0),Zn(6,-6.16,-1,Math.PI/2),Zn(6,6.16,-1,-Math.PI/2),Zn(12.6,0,1.88,Math.PI),Zn(5.6,-.78,-.9,-Math.PI/2),Zn(5.6,-.22,-.9,Math.PI/2),e.add(U(1.5,.14,.55,G,2.9,.07,2.65)),e.add(U(1.4,.24,.35,gt,2.9,.12,2.38)),e.add(U(.55,.14,1.5,G,-6.95,.07,-.8)),e.add(U(.35,.24,1.4,gt,-6.68,.12,-.8));const Mn=.22;function Wn(M,B,v,V,K,X,dt){const ot=U(M,B,v,[X==="east"?Rt:dt,X==="west"?Rt:dt,Jt,G,X==="south"?Rt:dt,X==="north"?Rt:dt],V,ut+B/2,K,!0,!0,!0);X==="south"&&(ot.renderOrder=25,ot.traverse(Q=>{Q.renderOrder=25})),e.add(ot)}function Bs(M,B,v,V,K,X,dt,Ct,ot){e.add(U(M,B,v,[X,dt,Jt,G,Ct,ot],V,ut+B/2,K,!0,!0,!0))}Wn(6,2.48,Mn,-3.5,-4.2,"north",tt),Wn(7,2.48,Mn,3,-4.2,"north",lt),Wn(Mn,2.28,2.6,-6.5,-2.9,"west",tt),Wn(Mn,2.28,2.2,-6.5,1.1,"west",tt),Wn(Mn,2.28,3.6,6.5,-2.4,"east",lt),Wn(Mn,2.28,2.8,6.5,.8,"east",Lt),Wn(6,.94,Mn,-3.5,2.2,"south",tt),Wn(2.7,.94,Mn,.85,2.2,"south",At),Wn(2.9,.94,Mn,5.05,2.2,"south",Lt);for(const[M,B,v]of[[-6.56,-4.26,2.54],[6.56,-4.26,2.54],[-6.56,2.26,1.02],[6.56,2.26,1.02]])e.add(U(.18,v,.18,zt,M,ut+v/2,B));for(const[M,B]of[[2.2,2.2],[3.6,2.2]]){const v=U(.14,1.04,.28,zt,M,ut+.52,B);v.renderOrder=25,v.traverse(V=>{V.renderOrder=25}),e.add(v)}Bs(Mn,2.15,1.8,-.5,-3.3,lt,tt,lt,lt),Bs(Mn,1.95,3,-.5,.7,At,tt,At,At),e.add(U(.26,2.1,.1,G,-.5,ut+1.05,-2.4)),e.add(U(.26,1.96,.1,G,-.5,ut+.98,-.8)),Bs(2.1,1.85,Mn,.55,-.6,At,At,At,lt),Bs(3.3,1.85,Mn,4.85,-.6,Lt,Lt,Lt,lt),e.add(U(.1,1.86,.26,G,1.6,ut+.93,-.6)),e.add(U(.1,1.86,.26,G,3.2,ut+.93,-.6));function zs(M,B,v=1){const V=new ae;V.position.set(M,0,B),V.add(at(.13*v,.2*v,3.5*v,8,q,0,1.75*v,0));const K=[[0,3.6*v,0,1.4*v],[-.78*v,3.15*v,.42*v,1.05*v],[.75*v,3.2*v,-.35*v,1.1*v],[.15*v,4.35*v,.15*v,.92*v]];for(const[X,dt,Ct,ot]of K){const Q=new Tt(new li(ot,1),ht);Q.position.set(X,dt,Ct),Q.scale.set(1.08,.84,1.02),Q.castShadow=!0,V.add(Q)}o.push({group:V,phase:M*.7+B*.5}),e.add(V)}function ks(M,B,v=1){const V=new ae;V.position.set(M,0,B),V.add(at(.12*v,.2*v,1.2*v,7,G,0,.6*v,0));const K=[[1.45*v,1.7*v,1.55*v],[1.15*v,1.55*v,2.55*v],[.82*v,1.35*v,3.45*v],[.48*v,1.05*v,4.18*v]];for(const[X,dt,Ct]of K){const ot=new Tt(new Zi(X,dt,8),mt);ot.position.y=Ct,ot.castShadow=!0,V.add(ot)}o.push({group:V,phase:M*.5+B*.8}),e.add(V)}zs(-10.5,-9,1.15),zs(10.2,-8.5,1.08),zs(-12.2,6.2,.98),zs(13.2,3.4,.96),ks(-14.5,-13.5,1.25),ks(-6.2,-13.8,1.15),ks(5.6,-14.2,1.2),ks(14.8,-12.8,1.28);function Hs(M,B,v,V){const K=v-M,X=V-B,dt=Math.hypot(K,X),Ct=Math.atan2(K,X),ot=new ae;ot.position.set((M+v)/2,0,(B+V)/2),ot.rotation.y=Ct;const Q=Math.max(2,Math.round(dt/2.2)+1);for(let ft=0;ft<Q;ft++){const Ut=-dt/2+dt*ft/(Q-1);ot.add(U(.11,.95,.11,G,0,.475,Ut))}ot.add(U(.06,.08,dt,gt,.05,.72,0)),ot.add(U(.06,.08,dt,gt,.05,.38,0)),e.add(ot)}Hs(-13,8.8,-2,8.8),Hs(3.8,8.8,13.5,8.8),Hs(-13,-7.8,-13,8.8),Hs(13.5,-7.8,13.5,8.8);const ls=t.load("./sprites/chickens-sheet.webp");ls.colorSpace=Ye,ls.minFilter=pn,ls.magFilter=pn,ls.generateMipmaps=!1;function gi(M,B,v,V,K=!1,X=.88){const dt=ls.clone();dt.needsUpdate=!0,dt.repeat.set(.25,1),dt.offset.set(V%4*.25,0),K&&(dt.repeat.x=-.25,dt.offset.x=(V%4+1)*.25);const Ct=new ae;Ct.position.set(B,0,v);const ot=new fn(.76*X,.76*X);ot.translate(0,.35*X,0);const Q=new Tt(ot,new vs({map:dt,alphaTest:.35,transparent:!0,depthWrite:!0,side:En,roughness:.92}));Ct.add(Q);const ft=new fn(.56*X,.38*X);ft.rotateX(-Math.PI/2);const Ut=new Tt(ft,new Be({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:.7}));Ut.position.y=.015,Ct.add(Ut),M.add(Ct),r.push({mesh:Q,baseY:0,phase:V*1.7+B})}const E={kitchen:[new ae,new ae,new ae],workshop:[new ae,new ae,new ae],bedroom:[new ae,new ae,new ae],yard:[new ae,new ae,new ae]};for(const M of Object.keys(E))for(const B of E[M])e.add(B);const H=[],Z=[],J=[],W=[],_t=[],Dt=[],kt=[],Xt=[];function ie(M,B,v,V,K,X,dt,Ct,ot,Q,ft){const Ut=new Hm(K,0,dt,1.6);Ut.position.set(B,v,V),M.add(Ut),s.push({light:Ut,baseIntensity:X,flicker:Ct,zone:ot,minTier:Q,glowMesh:ft})}const Ht=new Ux,Yt=new ae,Me=new ae,ge=new ae;function Ze(M,B,v,V,K=0,X=!1){const dt=new ae;dt.position.set(B,v,V),dt.rotation.y=K;const Ct=X?te:gt,ot=[],Q=U(.46,.055,.44,Ct,0,.44,0);dt.add(Q);for(const[jt,de]of[[-.17,-.16],[.17,-.16],[-.17,.16],[.17,.16]]){const Ue=at(.024,.018,.44,7,G,jt,.22,de);dt.add(Ue),de<0&&ot.push(Ue)}const ft=at(.014,.014,.34,6,G,0,.16,-.16);dt.add(ft),ot.push(ft);const Ut=at(.014,.014,.32,6,G,-.17,.16,0);Ut.rotation.x=Math.PI/2,dt.add(Ut);const se=at(.014,.014,.32,6,G,.17,.16,0);se.rotation.x=Math.PI/2,dt.add(se);for(const jt of[-.18,.18]){const de=at(.022,.024,.54,7,G,jt,.7,-.19);de.rotation.x=-.1,dt.add(de),ot.push(de)}const oe=U(.44,.08,.045,Ct,0,.94,-.22);oe.rotation.x=-.1,dt.add(oe),ot.push(oe);for(const jt of[-.09,0,.09]){const de=at(.012,.012,.46,6,Ct,jt,.68,-.19);de.rotation.x=-.1,dt.add(de),ot.push(de)}return M.add(dt),{group:dt,seatMesh:Q,backMeshes:ot}}function $e(M,B){const v=new ae;v.position.set(-4.65,ut,-3.45);const V=B===0?Wt:it;St(v,0,0,.05,.95,.68,.58),v.add(U(1.56,.05,1.08,et,0,.025,.02));for(const[Ee,Qe]of[[-.56,-.34],[.56,-.34],[-.56,.34],[.56,.34]]){const ai=at(.055,.036,.24,7,V,Ee,.14,Qe);ai.rotation.z=Ee<0?.14:-.14,v.add(ai)}v.add(U(1.24,.08,.82,V,0,.25,0));const K=U(1.18,.56,.78,V,0,.56,0);K.userData.station="stove",H.push(K),v.add(K);const X=U(1.3,.07,.88,V,0,.87,0);X.userData.station="stove",H.push(X),v.add(X),v.add(U(.42,.34,.04,V,.26,.56,.4)),v.add(U(.04,.12,.05,B===2?bt:V,.09,.56,.42,!1)),v.add(U(.38,.24,.04,V,-.26,.62,.4)),v.add(U(.36,.12,.04,V,-.26,.4,.4));for(const[Ee,Qe,ai]of[[-.28,.04,.18],[.24,-.04,.15]])v.add(at(ai,ai+.015,.02,14,V,Ee,.915,Qe,!1));const dt=B===0?1.15:1.78,Ct=at(.085,.095,dt,12,V,-.36,.9+dt/2,-.22),ot=at(.13,.13,.05,12,B===2?bt:V,-.36,.93,-.22,!1);v.add(Ct),v.add(ot);const Q=[Ct,ot],ft=B===0?13124630:B===1?15232040:16749629,Ut=new Be({color:ft});B===0&&(c=Ut),B===1&&(h=Ut);const se=U(.28,.15,.03,Ut,-.26,.62,.425,!1,!1,!1);v.add(se);for(const Ee of[-.33,-.26,-.19])v.add(U(.018,.16,.035,V,Ee,.62,.435,!1,!1,!1));if(ie(M,-4.65,ut+.85,-2.75,B===0?16738342:B===1?16743984:16749115,B===0?1.65:B===1?2.85:4.4,B===0?4.8:B===1?6.5:8.4,B===0?.24:B===1?.34:.44,"kitchen",B,se),B===0&&(vt(v,-.36,2.06,-.22,4,.08,1.15,!0,"base-stove"),vt(v,-.26,.96,.12,3,.048,.58,!0,"base-stove")),B>=1){const Ee=B===2?$t:Et,Qe=new Tt(new Je(.16,12,10),Ee);Qe.scale.set(1,.78,1),Qe.position.set(-.26,1.03,.04),Qe.castShadow=!0,Qe.userData.station="stove",H.push(Qe),d.push({mesh:Qe,baseY:1.03}),v.add(Qe),v.add(at(.05,.08,.05,10,Ee,-.26,1.15,.04,!1));const ai=new Tt(new Je(.025,8,6),G);ai.position.set(-.26,1.19,.04),v.add(ai);const Xs=at(.018,.03,.16,8,Ee,-.1,1.08,.04,!1);Xs.rotation.z=-.85,v.add(Xs);const Gh=new Tt(new On(.14,.015,6,14,Math.PI),G);Gh.position.set(-.26,1.1,.04),v.add(Gh),B===1?(vt(v,-.34,2.66,-.22,4,.08,1.25,!0,"t1-stove"),vt(v,-.16,1.06,.08,3,.05,.65,!0,"t1-stove")):vt(v,-.1,1.18,.04,4,.065,.95,!1,"t2-stove");const Vh=B===2?.92:-.92;v.add(U(.46,.3,.42,B===2?gt:G,Vh,.15,.05));for(const[_p,vp]of[[-.1,.32],[.02,.33],[.12,.31],[-.04,.39],[.07,.38]]){const Wh=at(.045,.048,.36,8,q,Vh+_p,vp,.05);Wh.rotation.x=Math.PI/2,v.add(Wh)}}const oe=.22,jt=.12,de=at(.165,.145,.17,14,Vt,oe,1.005,jt);de.userData.station="stove",H.push(de),v.add(de),v.add(at(.176,.17,.024,14,Vt,oe,1.088,jt,!1));for(const Ee of[-.175,.175])v.add(U(.055,.024,.045,Vt,oe+Ee,1.05,jt,!1));const Ue=Pt(null,13134374,.42,.05);v.add(at(.145,.145,.016,12,Ue,oe,1.082,jt,!1));const Le=Pt(null,15242298,.65,0),je=Pt(null,5211194,.75,0);for(const[Ee,Qe]of[[-.04,.03],[.05,-.02],[-.01,-.05]])v.add(at(.022,.022,.014,7,Le,oe+Ee,1.092,jt+Qe,!1));for(const[Ee,Qe]of[[.03,.04],[-.05,-.02]])v.add(U(.032,.012,.02,je,oe+Ee,1.093,jt+Qe,!1));if(vt(v,oe,1.13,jt,4,.055,.78,!1,"stove-pot"),B===2){const Ee=at(.014,.014,1.24,8,bt,0,.85,.48,!1);Ee.rotation.z=Math.PI/2,v.add(Ee),v.add(at(.14,.125,.045,14,Vt,-.02,.932,-.22));const Qe=U(.22,.024,.038,Vt,.17,.95,-.25,!1);Qe.rotation.y=.22,v.add(Qe),v.add(U(.22,.28,.025,S,.34,.72,.5,!1)),Qt(v,-.26,.62,.48,1.35)}M.add(v),Ht.registerWorktopSurface({id:"stove",tier:B,worktopMesh:X,backMeshes:Q,standSide:"front",standClearance:.14,lateralOffset:.64})}function be(M,B){const v=new ae;v.position.set(-2.15,ut,-3.55);let V;const K=[];if(B===0){for(const[oe,jt]of[[-.78,-.28],[.78,-.28],[-.78,.28],[.78,.28]])v.add(U(.08,.12,.08,G,oe,.06,jt));v.add(U(1.75,.72,.68,te,0,.48,0));const ft=U(1.84,.07,.74,G,0,.86,0);ft.userData.station="counter",Z.push(ft),v.add(ft),V=ft,v.add(U(.68,.56,.03,te,-.42,.48,.35));const Ut=U(.68,.56,.03,te,.46,.48,.4);Ut.rotation.y=.22,v.add(Ut);const se=new vs({color:8825018,roughness:.45,metalness:.04});v.add(at(.07,.07,.18,10,se,.68,.98,-.18,!1))}else if(B===1){for(const[se,oe]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])v.add(U(.09,.12,.09,G,se,.06,oe));v.add(U(1.9,.74,.72,gt,0,.49,0));const ft=U(2,.075,.78,G,0,.88,0);ft.userData.station="counter",Z.push(ft),v.add(ft),V=ft;for(const se of[-.58,0,.58]){v.add(U(.52,.56,.03,gt,se,.49,.37));const oe=new Tt(new Je(.025,8,6),Vt);oe.position.set(se+.16,.52,.4),v.add(oe)}v.add(U(.46,.035,.3,te,-.4,.935,.05)),v.add(at(.08,.12,.28,12,he,.58,1.05,-.05));const Ut=new Tt(new On(.07,.014,6,10,Math.PI),he);Ut.position.set(.68,1.06,-.05),Ut.rotation.z=-Math.PI/2,v.add(Ut)}else{for(const[oe,jt]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])v.add(at(.06,.04,.14,8,G,oe,.07,jt));v.add(U(1.9,.78,.72,Mt,0,.52,0));const ft=U(2.02,.08,.78,gt,0,.93,0);ft.userData.station="counter",Z.push(ft),v.add(ft),V=ft,St(v,0,0,.02,1.12,.5,.52);for(const oe of[-.52,.52]){v.add(U(.76,.58,.035,It,oe,.52,.37));const jt=new Tt(new Je(.03,8,6),bt);jt.position.set(oe>0?.22:-.22,.55,.41),v.add(jt)}const Ut=U(1.84,1.12,.06,Mt,0,1.52,-.3);v.add(Ut),K.push(Ut),v.add(U(.08,1.12,.36,Mt,-.88,1.52,-.15)),v.add(U(.08,1.12,.36,Mt,.88,1.52,-.15)),v.add(U(1.76,.05,.34,gt,0,1.38,-.15)),v.add(U(1.76,.05,.34,gt,0,1.76,-.15)),v.add(U(2.02,.12,.44,Mt,0,2.1,-.15)),v.add(U(2.08,.05,.48,wt,0,2.18,-.15));for(const oe of[-.58,-.2,.18,.56]){const jt=at(.14,.14,.025,14,he,oe,1.92,-.24,!1);jt.rotation.x=Math.PI/2-.15,v.add(jt);const de=at(.09,.09,.028,12,Ae,oe,1.92,-.235,!1);de.rotation.x=Math.PI/2-.15,v.add(de)}[12143160,14194232,7048022,12143160,13139250].forEach((oe,jt)=>{const de=-.64+jt*.31;v.add(at(.065,.068,.16,10,Pt(null,oe,.4,.05),de,1.49,-.12,!1)),v.add(at(.055,.055,.03,10,he,de,1.58,-.12,!1))}),v.add(at(.12,.11,.15,12,$t,-.58,1.04,.05)),v.add(at(.13,.08,.1,12,fe,.45,1.02,.08))}const X=B===0?.905:.935,dt=U(.46,.03,.3,gt,-.05,X,.12);dt.userData.station="counter",Z.push(dt),v.add(dt);const Ct=Pt(null,14511656,.88,0),ot=Pt(null,5210683,.9,0);for(const[ft,Ut]of[[-.14,.1],[-.08,.15],[-.02,.09]])v.add(at(.028,.028,.022,8,Ct,ft,X+.026,Ut,!1));for(const[ft,Ut]of[[.05,.14],[.1,.1]])v.add(U(.06,.018,.03,ot,ft,X+.024,Ut,!1));const Q=U(.24,.022,.045,Et,.02,X+.035,.12,!1);Q.rotation.y=.25,f.push({mesh:Q,baseY:X+.035}),v.add(Q),M.add(v),Ht.registerWorktopSurface({id:"counter",tier:B,worktopMesh:V,backMeshes:[...K,dt,Q],standSide:"front",standClearance:.16,lateralOffset:-.38})}const ne=[],rn=[],Ie=[],Ln=[],_i=[];function mn(M,B){const v=new ae;v.position.set(-3.35,ut,.78);const V=B===0?te:gt,K=B===0?1.48:1.66,X=B===0?.84:.98;for(const[jt,de]of[[-K/2+.11,-X/2+.1],[K/2-.11,-X/2+.1],[-K/2+.11,X/2-.1],[K/2-.11,X/2-.1]])v.add(at(.044,.03,.7,8,G,jt,.35,de));v.add(U(K-.2,.09,X-.2,G,0,.65,0,!1)),St(v,0,0,0,K*.56,X*.58,.45);const dt=U(K,.075,X,V,0,.72,0);dt.userData.station="table_serve",J.push(dt),v.add(dt);const Ct=Ze(M,-4.46,ut,.78,Math.PI/2,B===0),ot=Ze(M,-4.53,ut,.81,Math.PI/2-.12,B===0);ot.group.visible=!1,ne.push(Ct.group),rn.push(ot.group);const Q=Ze(M,-2.24,ut,.78,-Math.PI/2,B===0),ft=Ze(M,-2.17,ut,.81,-Math.PI/2+.12,B===0);if(ft.group.visible=!1,Ie.push(Q.group),Ln.push(ft.group),B>=1){const jt=new Tt(new fn(2.55,1.55),st);jt.rotation.x=-Math.PI/2,jt.position.set(.05,.018,-.72),v.add(jt)}const Ut=v.children.length;if(B===2){v.add(U(.56,.015,X+.04,S,0,.765,0,!1)),v.add(U(.56,.18,.015,S,0,.67,X/2+.015,!1)),v.add(U(.56,.18,.015,S,0,.67,-X/2-.015,!1)),v.add(at(.07,.105,.22,12,Ae,.16,.87,-.05));const jt=new Tt(new Je(.02,8,6),Vt);jt.position.set(.16,.99,-.05),v.add(jt);const de=at(.014,.024,.12,8,Ae,.27,.91,-.05,!1);de.rotation.z=-.8,v.add(de);const Ue=new Tt(new On(.06,.012,6,10,Math.PI),Vt);Ue.position.set(.07,.88,-.05),Ue.rotation.z=Math.PI/2,v.add(Ue),v.add(U(.38,.025,.24,te,-.26,.775,.06));const Le=new Tt(new Je(.13,10,8),Pt(null,12221506,.92,0));Le.scale.set(1.35,.65,.88),Le.position.set(-.26,.84,.06),Le.castShadow=!0,v.add(Le),v.add(at(.085,.055,.06,12,he,.44,.79,.16,!1)),v.add(at(.085,.055,.06,12,he,-.54,.79,-.14,!1)),v.add(U(.16,.05,.11,wt,.1,.79,.24,!1)),v.add(U(.24,.015,.03,Et,-.04,.775,.18,!1)),v.add(at(.042,.038,.08,10,Ae,.56,.8,-.08,!1)),v.add(at(.042,.038,.08,10,fe,-.58,.8,.14,!1))}M.add(v);const se=B===2?v.children.slice(Ut):[],oe=[dt,...se,Yt];Ht.registerSeatSurface({id:"table_seat_left",tier:B,seatMesh:ot.seatMesh,backMeshes:ot.backMeshes,tableTopMeshes:oe,tableMesh:dt,tuckFraction:.24,defaultHipOffset:.465,zBias:.14}),Ht.registerSeatSurface({id:"table_seat_right",tier:B,seatMesh:ft.seatMesh,backMeshes:ft.backMeshes,tableTopMeshes:oe,tableMesh:dt,tuckFraction:.24,defaultHipOffset:.465,zBias:.14})}function vi(M,B){const v=new ae;v.position.set(5.35,ut,.8);let V;if(B===0){for(const dt of[-.62,.62]){const Ct=U(.08,.78,.08,te,-.28,.38,dt);Ct.rotation.z=-.16,v.add(Ct);const ot=U(.08,.78,.08,te,.28,.38,dt);ot.rotation.z=.16,v.add(ot)}const K=U(.92,.08,1.78,te,0,.76,0);K.userData.station="workbench",W.push(K),v.add(K),V=K;const X=U(.06,1.15,.24,gt,-.58,.52,-.35);X.rotation.z=.32,v.add(X),v.add(U(.48,.24,.26,k,-.35,.12,.55)),v.add(U(.22,.04,.03,Vt,-.35,.26,.55,!1))}else{for(const[ot,Q]of[[-.4,-.82],[.4,-.82],[-.4,.82],[.4,.82]])v.add(U(.1,.82,.1,G,ot,.41,Q));v.add(U(.84,.06,1.66,gt,0,.22,0)),St(v,0,0,0,.68,1.12,.52);const K=U(1.06,.1,2.02,re,0,.84,0);K.userData.station="workbench",W.push(K),v.add(K),V=K,v.add(U(.18,.16,.28,Vt,-.56,.79,.58));const X=at(.016,.016,.28,8,Vt,-.68,.79,.58,!1);X.rotation.x=Math.PI/2,v.add(X);const dt=new ae;dt.add(U(.12,.02,.55,Et,-.15,.9,-.25,!1)),dt.add(U(.1,.05,.14,G,-.15,.91,-.54));const Ct=at(.018,.018,.28,6,gt,.12,.91,.35,!1);if(Ct.rotation.z=Math.PI/2,dt.add(Ct),dt.add(U(.09,.09,.14,G,.26,.92,.35)),v.add(dt),_i.push(dt),B===1){const ot=at(.07,.07,.18,10,new Be({color:16762990}),.22,1,-.72,!1);v.add(ot),v.add(at(.09,.11,.04,10,bt,.22,.91,-.72,!1)),v.add(at(.04,.11,.06,10,bt,.22,1.11,-.72,!1)),Qt(v,.22,1.02,-.72,1.05),ie(M,5.1,ut+1.25,.15,16757076,3.2,6.8,.2,"workshop",1,ot),v.add(U(.32,.18,.36,wt,.06,.98,.08)),v.add(U(.28,.04,.32,te,.06,1.08,.08,!1)),v.add(at(.055,.06,.11,10,k,-.22,.94,.44,!1));for(const[ft,Ut,se]of[[-.82,.42,.4],[-.94,-.14,1.2],[-.76,.84,2.1],[-1.1,.26,.8]]){const oe=new Tt(new On(.042,.013,5,8,Math.PI*1.4),te);oe.rotation.x=Math.PI/2,oe.rotation.z=se,oe.position.set(ft,.018,Ut),v.add(oe)}const Q=U(.92,.02,1.56,Ft,-.95,.012,.12,!1,!0);v.add(Q),v.add(U(.4,.1,1.15,te,.08,.3,-.05));for(let ft=0;ft<3;ft++){const Ut=U(.06,1.08,.22,gt,6.02+ft*.1,ut+.52,1.9);Ut.rotation.x=-.22,M.add(Ut)}M.add(U(.06,.84,1.62,G,6.35,ut+1.46,.8)),M.add(U(.07,.72,1.48,te,6.33,ut+1.46,.8,!1));for(let ft=0;ft<4;ft++){const Ut=.28+ft*.34;M.add(U(.04,.36,.06,Vt,6.27,ut+1.46,Ut,!1)),M.add(U(.05,.11,.13,gt,6.27,ut+1.62,Ut,!1))}}else{const ot=new ae;ot.position.set(.05,.89,.08),ot.rotation.y=-.35,ot.add(U(.28,.28,.26,wt,0,.14,0));const Q=U(.24,.03,.34,G,-.09,.32,0);Q.rotation.z=.6,ot.add(Q);const ft=U(.24,.03,.34,G,.09,.32,0);ft.rotation.z=-.6,ot.add(ft);const Ut=at(.045,.045,.03,10,Vt,-.14,.16,0,!1);Ut.rotation.z=Math.PI/2,ot.add(Ut),v.add(ot),v.add(at(.09,.11,.04,10,bt,.26,.91,-.72));const se=at(.018,.018,.42,8,bt,.26,1.11,-.72);se.rotation.z=.22,v.add(se);const oe=at(.05,.16,.14,12,bt,.12,1.28,-.68);oe.rotation.z=.45,v.add(oe);const jt=new Tt(new Je(.06,8,6),new Be({color:16765562}));jt.position.set(.11,1.23,-.66),v.add(jt),ie(M,5.15,ut+1.48,.2,16758876,4,7.8,.12,"workshop",2,jt),Qt(v,.11,1.22,-.66,1.25),v.add(at(.055,.065,.12,10,k,-.22,.95,.42,!1)),v.add(at(.008,.018,.12,6,bt,-.22,1.06,.42,!1)),v.add(at(.06,.06,.11,10,Mt,.26,.94,.48,!1));for(const[Ue,Le,je]of[[-.85,.45,.4],[-.95,-.15,1.2],[-.75,.88,2.1],[-1.15,.22,.8],[-.82,-.65,1.7]]){const Ee=new Tt(new On(.045,.014,5,8,Math.PI*1.4),te);Ee.rotation.x=Math.PI/2,Ee.rotation.z=je,Ee.position.set(Ue,.018,Le),v.add(Ee)}const de=new Tt(new On(.16,.038,7,14),te);de.rotation.x=Math.PI/2,de.position.set(-.78,.04,-.92),v.add(de),v.add(U(.46,.22,.28,gt,-.82,.11,.92)),v.add(U(.05,.28,.05,Vt,-.72,.24,.88,!1));for(let Ue=0;Ue<3;Ue++){const Le=U(.06,1.15,.22,gt,6.02+Ue*.1,ut+.54,1.9);Le.rotation.x=-.22,M.add(Le)}v.add(U(.42,.12,1.2,te,.1,.31,-.1)),v.add(at(.08,.08,.18,10,k,-.22,.34,.45)),v.add(at(.075,.075,.16,10,Mt,-.22,.33,.65)),M.add(U(.06,.96,1.88,G,6.35,ut+1.48,.8)),M.add(U(.07,.84,1.74,te,6.33,ut+1.48,.8,!1));for(let Ue=0;Ue<5;Ue++){const Le=.16+Ue*.32;M.add(U(.04,.42,.06,Vt,6.27,ut+1.48,Le,!1)),M.add(U(.05,.12,.14,gt,6.27,ut+1.66,Le,!1))}}}M.add(v),Ht.registerWorktopSurface({id:"workbench",tier:B,worktopMesh:V,frontMeshes:[Me],standSide:"left",standClearance:.36,lateralOffset:.3,minStandZ:.96})}function Ke(M){const B=new ae;B.position.set(.55,ut,-.12),St(B,0,0,0,.72,.36,.48),B.add(U(1.12,.44,.48,Gt,0,.22,0));const v=U(1.18,.06,.52,gt,0,.46,0);B.add(v),B.add(U(.06,.2,.48,Gt,-.54,.54,0)),B.add(U(.06,.2,.48,Gt,.54,.54,0));for(const X of[.72,.86])B.add(at(.052,.055,.28,8,Ft,X,.14,.06)),B.add(U(.09,.07,.16,Ft,X,.035,.11,!1));M.add(B),M.add(U(.92,.12,.05,G,.35,ut+1.28,-.46));for(let X=0;X<4;X++){const dt=at(.016,.016,.09,6,bt,.02+X*.22,ut+1.26,-.42,!1);dt.rotation.x=Math.PI/2,M.add(dt)}M.add(U(.44,.58,.05,G,1.15,ut+1.32,-.46)),M.add(U(.34,.46,.06,Ot,1.15,ut+1.32,-.45,!1)),M.add(U(.28,.62,.1,Ft,.06,ut+.96,-.38)),M.add(U(.11,.48,.06,k,.32,ut+1.02,-.37,!1));const V=at(.18,.18,.02,12,wt,.66,ut+1.24,-.36,!1);V.rotation.x=Math.PI/2,M.add(V);const K=at(.09,.1,.08,10,wt,.66,ut+1.24,-.32,!1);K.rotation.x=Math.PI/2,M.add(K),M.add(U(1.15,.02,.58,te,2.9,ut+.015,1.65,!1)),Ht.registerWorktopSurface({id:"hall_storage",tier:2,worktopMesh:v,frontMeshes:[ge],standSide:"front",standClearance:.88,lateralOffset:.16,minStandZ:.96})}function yn(M,B){const v=new ae;v.position.set(4.7,ut,-3.05);const V=[],K=[];let X=null;if(B===0){const dt=U(1.92,.13,.96,yt,0,.065,0);dt.userData.station="bed",Dt.push(dt),v.add(dt),X=dt;const Ct=U(.9,.06,.98,Ft,-.45,.15,0);v.add(Ct),K.push(Ct);const ot=new Tt(new Je(.24,10,8),he);ot.scale.set(.85,.32,1.4),ot.position.set(.68,.17,0),v.add(ot),V.push(ot)}else if(B===1){const dt=[[-1.04,-.6,.66],[-1.04,.6,.66],[1.04,-.6,1.08],[1.04,.6,1.08]];for(const[je,Ee,Qe]of dt){V.push(at(.05,.058,Qe,10,G,je,Qe/2,Ee));const ai=at(.066,.066,.035,10,gt,je,Qe-.1,Ee,!1);V.push(ai);const Xs=new Tt(new Je(.072,10,8),gt);Xs.position.set(je,Qe+.05,Ee),Xs.castShadow=!0,V.push(Xs)}V.push(U(2.08,.16,1.2,gt,0,.3,0)),V.push(U(.07,.1,1.2,gt,1.04,1,0)),V.push(U(.06,.07,1.2,gt,1.04,.6,0));for(const je of[-.36,0,.36])V.push(U(.045,.36,.16,wt,1.04,.8,je,!1));V.push(U(.07,.34,1.2,gt,-1.04,.5,0)),V.push(U(.09,.05,1.22,G,-1.04,.68,0,!1)),V.push(U(2,.14,.06,gt,0,.36,-.6)),St(v,0,0,0,1.25,.78,.5);const Ct=U(1.96,.2,1.1,he,0,.48,0);Ct.userData.station="bed",Dt.push(Ct),X=Ct,v.add(Ct),v.add(U(1.965,.035,1.105,qt,0,.44,0,!1)),v.add(U(.2,.215,1.14,he,.5,.515,0,!1));const ot=U(1.36,.2,1.15,le,-.28,.52,0);v.add(ot),K.push(ot);for(const je of[-.72,-.3,.1]){const Ee=U(.05,.025,1.15,pe,je,.625,0,!1);v.add(Ee),K.push(Ee)}const Q=U(1.36,.16,.035,le,-.28,.45,.585,!1);v.add(Q),K.push(Q);const ft=U(.34,.07,1.16,ye,-.78,.655,0);v.add(ft),K.push(ft);const Ut=new Tt(new Je(.27,12,9),he);Ut.scale.set(.86,.42,1.5),Ut.position.set(.72,.64,0),Ut.castShadow=!0,v.add(Ut),V.push(Ut);const se=new Tt(new On(.25,.018,6,18),ye);se.rotation.x=Math.PI/2,se.scale.set(.9,1.5,.5),se.position.set(.72,.64,0),v.add(se);const oe=U(2,.16,.06,gt,0,.33,.6);v.add(oe),K.push(oe);const jt=-1.5,de=-.34;for(const[je,Ee]of[[-.22,-.18],[.22,-.18],[-.22,.18],[.22,.18]])v.add(at(.028,.02,.5,8,G,jt+je,.25,de+Ee));v.add(U(.56,.3,.48,gt,jt,.56,de)),v.add(U(.62,.045,.54,G,jt,.73,de)),v.add(U(.5,.035,.42,te,jt,.2,de,!1)),v.add(U(.44,.13,.02,wt,jt,.6,de+.245,!1));const Ue=new Tt(new Je(.024,8,6),bt);Ue.position.set(jt,.6,de+.265),v.add(Ue),v.add(at(.07,.085,.04,10,bt,jt,.775,de,!1)),v.add(at(.055,.07,.1,10,fe,jt,.845,de,!1));const Le=at(.045,.06,.2,10,new Be({color:16766346}),jt,.99,de,!1);v.add(Le),v.add(at(.05,.04,.03,10,bt,jt,1.1,de,!1)),ie(M,3.2,ut+1,-3.3,16760166,2.8,6.6,.16,"bedroom",1,Le),Qt(v,jt,.99,de,1.15),v.add(U(.2,.03,.15,Gt,jt+.02,.215,de+.02,!1)),v.add(at(.04,.036,.07,10,Ae,jt-.18,.79,de+.14,!1))}else{for(const[Ue,Le,je]of[[-1.08,-.62,.72],[-1.08,.62,.72],[1.08,-.62,1.12],[1.08,.62,1.12]]){v.add(at(.048,.052,je,8,G,Ue,je/2,Le));const Ee=new Tt(new Je(.065,8,6),bt);Ee.position.set(Ue,je+.05,Le),v.add(Ee)}v.add(U(2.14,.2,1.24,gt,0,.34,0)),v.add(U(.09,.72,1.22,gt,1.08,.72,0));const dt=at(.48,.48,.09,14,gt,1.08,1.02,0);dt.rotation.z=Math.PI/2,dt.scale.set(.45,1,1.15),v.add(dt),v.add(U(.08,.38,1.22,gt,-1.08,.52,0)),St(v,0,0,0,1.25,.78,.52);const Ct=U(2.02,.22,1.14,he,0,.52,0);v.add(Ct),X=Ct;const ot=U(1.52,.24,1.22,L,-.24,.56,0);K.push(ot),ot.userData.station="bed",Dt.push(ot),v.add(ot);const Q=U(.48,.26,1.26,u,-.78,.57,0);v.add(Q),K.push(Q);for(const Ue of[-.28,.28]){const Le=new Tt(new Je(.24,10,8),he);Le.scale.set(.85,.42,1.1),Le.position.set(.72,.68,Ue),v.add(Le),V.push(Le)}v.add(U(.54,.56,.52,gt,-1.48,.28,-.34)),v.add(U(.44,.16,.03,wt,-1.48,.4,-.07,!1));const ft=new Tt(new Je(.022,8,6),bt);ft.position.set(-1.48,.4,-.04),v.add(ft),v.add(at(.04,.075,.2,10,fe,-1.48,.66,-.34));const Ut=at(.11,.2,.22,14,new Be({color:16769180}),-1.48,.84,-.34,!1);v.add(Ut),ie(M,3.25,ut+1.05,-3.15,16760166,3.8,7.6,.08,"bedroom",2,Ut),Qt(v,-1.48,.84,-.34,1.25),v.add(at(.04,.036,.075,10,Ae,-1.32,.6,-.18,!1)),v.add(U(.2,.025,.14,he,-1.62,.575,-.18,!1));const se=new ae;se.position.set(2.85,ut,-3.88),se.add(U(1.22,.96,.32,gt,0,.48,0)),se.add(U(1.3,.06,.36,G,0,.98,0));const oe=[10108466,4943487,13079110,6061138,8211554,12085306,4152171];for(const Ue of[.28,.66]){se.add(U(1.12,.04,.28,G,0,Ue-.12,.02,!1));for(let Le=0;Le<9;Le++){const je=.2+Le*7%4*.025;se.add(U(.09,je,.22,Pt(null,oe[Le%oe.length],.9,0),-.46+Le*.115,Ue-.1+je/2,.04,!1))}}M.add(se);const jt=new Tt(new fn(2,1.25),j);jt.rotation.x=-Math.PI/2,jt.position.set(4.15,ut+.018,-1.65),M.add(jt),M.add(at(.055,.075,.18,10,Ae,3.22,ut+1.09,-3.86,!1));const de=new Tt(new li(.11,0),Pt(null,14195778,.9,0));de.position.set(3.22,ut+1.24,-3.86),M.add(de),M.add(U(.52,.64,.04,z,2.85,ut+1.66,-4.06,!0,!1,!1))}for(const dt of V)v.add(dt);M.add(v),X&&Ht.registerBedSurface({id:"bed",tier:B,mattressMesh:X,backMeshes:V,frontMeshes:K,headSide:"right"})}function An(M,B){const v=new ae;v.position.set(1.35,ut,-3.45);for(const[K,X]of[[-.58,-.26],[.58,-.26],[-.58,.26],[.58,.26]])v.add(at(.036,.024,.72,8,G,K,.36,X));v.add(U(1.24,.12,.58,gt,0,.65,0));const V=U(1.36,.06,.68,G,0,.74,0);if(V.userData.station="radio",_t.push(V),v.add(V),B===1){const K=U(.42,.24,.24,Ft,-.18,.89,-.05);K.userData.station="radio",_t.push(K),v.add(K);const X=new Be({color:15119450});m.push(X),v.add(U(.16,.08,.02,X,-.18,.91,.08,!1,!1,!1)),v.add(U(.24,.03,.3,he,.32,.785,.06))}else{v.add(U(.54,.32,.28,G,-.22,.93,-.08)),v.add(U(.46,.04,.24,gt,-.22,1.1,-.08,!1));const K=new Be({color:16762467});m.push(K);const X=U(.24,.1,.02,K,-.22,.97,.07,!1,!1,!1);X.userData.station="radio",_t.push(X),v.add(X);for(const Ct of[-.36,-.08]){const ot=at(.026,.026,.03,8,bt,Ct,.86,.07,!1);ot.rotation.x=Math.PI/2,v.add(ot)}const dt=at(.008,.012,.68,6,Vt,-.44,1.38,-.14,!1);dt.rotation.z=.12,v.add(dt),v.add(U(.38,.03,.28,he,.3,.785,.06)),v.add(at(.032,.038,.06,8,bt,.54,.8,-.08,!1)),Ze(M,1.35,ut,-2.55,Math.PI)}M.add(v)}function ln(M,B,v,V){const K=new ae;K.position.set(B,v,V),K.add(U(.56,.44,.48,te,0,.22,0));const X=U(.42,.34,.4,G,.46,.17,.18);X.rotation.y=.35,K.add(X);const dt=at(.09,.09,.85,10,yt,-.34,.38,-.12);dt.rotation.z=.28,K.add(dt),M.add(K)}function gn(M,B,v,V,K){const X=new ae;X.position.set(B,0,v),X.add(at(.24,.3,.16,8,et,0,.08,0)),X.add(U(.18,2.55,.18,G,0,1.4,0));const dt=U(.12,.85,.12,gt,.32,.48,0);dt.rotation.z=.68,X.add(dt);const Ct=new Tt(new Zi(.17,.16,4),G);Ct.position.set(0,2.75,0),X.add(Ct),X.add(U(.76,.055,.055,Vt,-.38,2.46,0));const ot=new Tt(new On(.22,.022,6,14,Math.PI*.85),Vt);ot.position.set(-.24,2.24,0),ot.rotation.z=.15,X.add(ot);const Q=-.68;X.add(at(.015,.015,.16,6,Vt,Q,2.36,0,!1));const ft=new Tt(new Zi(.23,.18,4),$t);ft.position.set(Q,2.24,0),X.add(ft);const Ut=at(.16,.12,.32,4,new Be({color:16765562}),Q,2.02,0,!1);Ut.rotation.y=Math.PI/4,X.add(Ut);const se=at(.14,.09,.08,4,Vt,Q,1.84,0,!1);if(se.rotation.y=Math.PI/4,X.add(se),V){X.add(U(.78,.3,.44,k,-.38,.15,.24));const oe=Pt(null,4943420,.94,0),jt=Pt(null,13187890,.88,0);for(const[de,Ue]of[[-.6,.24],[-.38,.22],[-.16,.26],[-.48,.34],[-.26,.16]]){const Le=new Tt(new li(.14,1),oe);Le.position.set(de,.34,Ue),X.add(Le);const je=new Tt(new li(.075,0),jt);je.position.set(de,.46,Ue),X.add(je)}}M.add(X),ie(M,B-.68,2.02,v,16757324,V?4.8:2.8,V?10:7,.22,"yard",K,Ut)}function Dr(M,B,v){const V=new ae;V.position.set(B,0,v),St(V,0,0,0,1.15,1.05,.52);const K=at(.86,.92,.92,14,O,0,.46,0);K.userData.station="well",kt.push(K),V.add(K),V.add(at(.94,.94,.12,14,et,0,.95,0)),V.add(at(.72,.72,.06,12,Pt(null,2504770,.35,.05),0,.98,0,!1));for(const Q of[-.74,.74])V.add(U(.12,1.48,.12,G,Q,1.66,0));const X=U(1.88,.08,.98,rt,0,2.52,-.38);X.rotation.x=-.62,V.add(X);const dt=U(1.88,.08,.98,rt,0,2.52,.38);dt.rotation.x=.62,V.add(dt);const Ct=at(.06,.06,1.48,10,gt,0,1.72,0);Ct.rotation.z=Math.PI/2,V.add(Ct),V.add(at(.014,.014,.46,6,te,0,1.46,0,!1));const ot=at(.18,.14,.28,10,gt,0,1.18,0);ot.userData.station="well",kt.push(ot),_.push({mesh:ot,baseY:1.18}),V.add(ot),M.add(V)}function xi(M,B,v){const V=new ae;V.position.set(B,0,v),V.add(U(.62,.46,.52,gt,0,.23,0));const K=U(.5,.38,.46,te,-.45,.19,.32);K.rotation.y=.38,V.add(K);const X=new Tt(new Je(.28,10,8),Pt(null,11046760,.96,0));X.scale.set(.95,1.15,.95),X.position.set(.45,.28,.24),X.castShadow=!0,V.add(X),V.add(at(.14,.16,.52,12,Et,.78,.26,-.1)),V.add(at(.09,.12,.14,10,Et,.78,.58,-.1)),M.add(V)}{const M=E.kitchen[0];F(M,"./sprites/props/window-base.webp",-3.55,ut+1.48,-4.06,1.18,1.38,0),$e(M,0),be(M,0),mn(M,0),ln(M,-5.25,ut,.95)}{const M=E.kitchen[1];F(M,"./sprites/props/window-base.webp",-3.55,ut+1.48,-4.06,1.18,1.38,0),$e(M,1),be(M,1),mn(M,1)}{const M=E.kitchen[2];F(M,"./sprites/props/window-t2.webp",-3.55,ut+1.48,-4.06,1.24,1.44,0),$e(M,2),be(M,2),mn(M,2),M.add(U(.05,.05,1.35,Vt,-6.34,ut+1.65,-2.55,!1));for(let v=0;v<3;v++){const V=-2.95+v*.4,K=at(.14-v*.015,.14-v*.015,.03,12,$t,-6.3,ut+1.38,V,!1);K.rotation.z=Math.PI/2,M.add(K),M.add(U(.03,.22,.03,Vt,-6.3,ut+1.54,V,!1))}for(const[v,V]of[[-5.75,-4.04],[-5.45,-4.04]]){const K=new Tt(new Zi(.09,.34,7),Ft);K.position.set(v,ut+1.72,V),M.add(K)}M.add(U(.24,.05,.95,gt,-6.24,ut+1.15,-2.6)),[13191736,14393404,6061128,4943490].forEach((v,V)=>{M.add(at(.045,.048,.13,8,Pt(null,v,.5,.05),-6.24,ut+1.24,-2.9+V*.2,!1))}),M.add(U(.56,.68,.04,z,-1.05,ut+1.62,-4.06,!0,!1,!1)),M.add(at(.11,.13,.06,12,fe,-1.15,ut+.03,-2.75,!1)),M.add(at(.11,.13,.06,12,Ae,-.88,ut+.03,-2.68,!1)),M.add(U(.45,.02,.85,te,-6.05,ut+.015,-.8,!1))}ge.position.set(.55,ut+.48,-.14),ge.add(U(.38,.22,.28,wt,-.14,.11,0)),ge.add(U(.4,.04,.3,G,-.14,.23,0));const Gs=new ae;Gs.position.set(.24,0,.02),Gs.rotation.y=-.35,Gs.add(U(.22,.24,.2,Mt,0,.12,0));const Eh=U(.2,.03,.26,G,-.07,.27,0);Eh.rotation.z=.58,Gs.add(Eh);const wh=U(.2,.03,.26,G,.07,.27,0);wh.rotation.z=-.58,Gs.add(wh),ge.add(Gs),ge.visible=!1,e.add(ge);function Nf(M){ge.visible=M}Me.position.set(5.35,ut+.895,.8),e.add(Me);const Vs={wood:new ae,electronics:new ae,textile:new ae,items:new ae};for(const M of Object.values(Vs))M.visible=!1,Me.add(M);const Th=Pt(i.woodFurniture,14728582,.9,0),Ff=Pt(null,3107653,.7,.05),Ha=Pt(null,13073221,.5,.35),Ah=Pt(null,9321266,.98,0),Of=Pt(null,14206880,.98,0),Bf=Pt(null,15853256,.9,0),zf=Pt(null,8014376,.9,0),kf=Pt(null,9276036,.95,0),Hf=new Be({color:16762990}),Gf=new Be({color:16751164});{const M=Vs.wood;M.add(U(.34,.035,.9,Th,-.22,.018,-.05)),M.add(U(.3,.035,.82,te,-.2,.053,-.02)),M.add(U(.26,.035,.7,Th,-.18,.088,0));const B=at(.016,.018,.34,6,gt,.2,.02,.42,!1);B.rotation.x=Math.PI/2,M.add(B),M.add(U(.06,.05,.16,Vt,.2,.025,.6,!1)),M.add(U(.1,.018,.5,Et,.22,.012,-.42,!1)),M.add(U(.09,.04,.13,G,.22,.022,-.7,!1))}{const M=Vs.electronics;M.add(U(.42,.02,.34,Ff,-.12,.01,.02));for(const[K,X]of[[-.22,-.06],[-.08,.08],[0,-.04],[-.16,.1]])M.add(U(.05,.035,.04,Vt,K,.035,X,!1));M.add(at(.035,.035,.06,10,Ha,-.02,.04,.12,!1)),M.add(U(.2,.12,.16,gt,.26,.06,-.36)),M.add(at(.045,.045,.02,12,bt,.26,.125,-.36,!1));const B=new Tt(new On(.06,.018,6,14),Ha);B.rotation.x=Math.PI/2,B.position.set(.24,.02,.3),M.add(B);const v=at(.018,.022,.3,8,Et,.2,.025,.02,!1);v.rotation.x=Math.PI/2,v.rotation.z=.5,M.add(v);const V=at(.006,.012,.08,6,Gf,.1,.025,-.12,!1);V.rotation.x=Math.PI/2,V.rotation.z=.5,M.add(V);for(const[K,X,dt]of[[-.3,.3,11549230],[-.26,.36,2899536],[-.2,.32,13937722]]){const Ct=at(.008,.008,.22,5,Pt(null,dt,.8,0),K,.012,X,!1);Ct.rotation.x=Math.PI/2,Ct.rotation.z=K*3,M.add(Ct)}}{const M=Vs.textile;M.add(U(.46,.04,.4,Ah,-.14,.02,-.02)),M.add(U(.42,.035,.36,Ah,-.13,.057,-.01)),M.add(U(.36,.03,.3,Of,-.12,.09,0)),M.add(at(.05,.05,.12,12,Bf,.24,.06,.32,!1)),M.add(at(.065,.065,.012,12,gt,.24,.006,.32,!1)),M.add(at(.065,.065,.012,12,gt,.24,.12,.32,!1)),M.add(at(.045,.045,.1,12,Ha,.26,.05,-.36,!1));const B=U(.025,.008,.22,Et,.2,.008,-.02,!1);B.rotation.y=.25,M.add(B);const v=U(.025,.008,.22,Et,.24,.008,-.02,!1);v.rotation.y=-.25,M.add(v)}{const M=Vs.items;M.add(at(.085,.1,.03,10,bt,-.12,.015,0,!1)),M.add(at(.07,.07,.16,10,Hf,-.12,.11,0,!1)),M.add(at(.05,.09,.05,10,bt,-.12,.215,0,!1));const B=new Tt(new On(.06,.008,5,12,Math.PI),bt);B.position.set(-.12,.24,0),M.add(B);for(const[V,K]of[[.36,.2],[.46,-.35]]){const X=U(.5,.012,.06,zf,.12,.008,V,!1);X.rotation.y=K,M.add(X)}M.add(U(.12,.035,.3,kf,.22,.018,-.34,!1));const v=U(.035,.01,.26,Et,.22,.04,-.36,!1);v.rotation.y=.15,M.add(v),M.add(U(.03,.025,.1,G,.25,.04,-.2,!1))}const cs=new ae;cs.visible=!1,e.add(cs);const Vf=Pt(i.woodFurniture,15123594,.92,0);Pt(null,14135930,.96,0);function Ws(M,B,v,V,K=1){const X=new Tt(new On(.038*K,.011*K,5,8,Math.PI*1.45),Vf);X.rotation.x=Math.PI/2,X.rotation.z=V,X.position.set(M,B,v),cs.add(X)}Ws(4.98,ut+.905,1.55,.5,1.05),Ws(5.08,ut+.905,1.42,1.7,.85),Ws(4.9,ut+.905,1.68,2.4,.75),Ws(4.42,ut+.028,1.22,.3,1.1),Ws(4.28,ut+.028,.98,1.4,.9),Ws(4.52,ut+.028,1.42,2.2,.8);const Ga=new Tt(new Ra(.16,12),new Be({color:14267772,transparent:!0,opacity:.38,depthWrite:!1}));Ga.rotation.x=-Math.PI/2,Ga.position.set(4.4,ut+.022,1.18),cs.add(Ga);const Va=new Tt(new Ra(.11,12),new Be({color:14729354,transparent:!0,opacity:.34,depthWrite:!1}));Va.rotation.x=-Math.PI/2,Va.position.set(5,ut+.898,1.52),cs.add(Va);let Rh=!1,Ch=!1;function Wf(M){Rh=M,M?(Ch=!0,cs.visible=!0):Ch&&(cs.visible=!0)}function Xf(M,B){for(const[v,V]of Object.entries(Vs))V.visible=B&&v===M}const Bi=new Map,Ir=new I,Ph=new Zt;Bi.set("workbench",{id:"workbench",state:null,apply(){this.state=null;for(const M of _i)M.visible=!0},update(){}});let Wa=!1;const Mo=[];function Lh(){for(const M of Mo){const B=Bi.get(M.seatId),v=!!(B!=null&&B.state)&&B.state.occupant===M.occupant;M.sprite.group.visible=v&&!Wa}}function Yf(M){Wa!==M&&(Wa=M,Lh())}function qf(){const M={};for(const B of Mo){const v=Bi.get(B.seatId);v!=null&&v.state&&v.state.occupant===B.occupant&&(B.sprite.group.getWorldPosition(Ir),M[B.occupant]={x:Ir.x,z:Ir.z})}return M}function Dh(M,B,v){const V=new ae;V.visible=!1,e.add(V);const K=new fo(t,{eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6}},"eat",1.88,i.contactShadow,.54);K.group.visible=!1,V.add(K.group);const X=new fo(t,{eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8}},"eat",1.92,i.contactShadow,.54);X.group.visible=!1,V.add(X.group),Mo.push({seatId:M,occupant:"player",sprite:K}),Mo.push({seatId:M,occupant:"erik",sprite:X});const dt=Ct=>{const ot=Ht.getSeat(M);if(ot){if(!Ct){hr(ot,K,!1),hr(ot,X,!1);return}Ct.occupant==="player"?(hr(ot,X,!1),hr(ot,K,!0,{hipOffset:.465,extraTuckX:.04,extraZ:.1})):(hr(ot,K,!1),hr(ot,X,!0,{hipOffset:.625,extraTuckX:.02,backrestRevealX:.12,extraZ:0}))}};Bi.set(M,{id:M,state:null,apply(Ct){const ot=Ct!==null;for(const Q of B)Q.visible=!ot;for(const Q of v)Q.visible=ot;if(V.visible=ot,!Ct){K.group.visible=!1,X.group.visible=!1,dt(null);return}Ct.occupant==="player"?(K.group.visible=!0,X.group.visible=!1,K.setAnim("eat")):(K.group.visible=!1,X.group.visible=!0,X.setAnim("eat")),dt(Ct),Lh()},update(Ct,ot,Q){if(!this.state)return;const ft=this.state.occupant==="player"?K:X;ft.group.getWorldPosition(Ir);const Ut=Q(Ir,Ph);ft.setLighting(Ph,Ut,Ct),ft.update(Ct,ot)}})}Dh("table_seat_left",ne,rn),Dh("table_seat_right",Ie,Ln);function Zf(M,B){return M===B?!0:!M||!B?!1:M.occupant===B.occupant&&(M.variant??"")===(B.variant??"")}function $f(M,B){const v=M==="table_seat"?"table_seat_left":M,V=Bi.get(v);V&&(Zf(V.state,B)||(V.state=B?{occupant:B.occupant,variant:B.variant}:null,V.apply(V.state)))}function Kf(){const M={};for(const[B,v]of Bi.entries())M[B]=v.state?{occupant:v.state.occupant,variant:v.state.variant}:null;return M}function Jf(M,B,v){for(const V of Bi.values())V.state&&V.update(M,B,v)}{const M=E.workshop[0];vi(M,0),ln(M,.65,ut,1.1)}{const M=E.workshop[1];vi(M,1),M.add(U(1.06,.44,.46,Gt,.55,ut+.22,-.15));const B=U(1.12,.06,.5,gt,.55,ut+.46,-.15);M.add(B),Ht.registerWorktopSurface({id:"hall_storage",tier:1,worktopMesh:B,frontMeshes:[ge],standSide:"front",standClearance:.92,lateralOffset:.16,minStandZ:.96}),M.add(U(.84,.1,.05,G,.52,ut+1.24,-.46));for(const v of[1.22,1.36])M.add(at(.05,.052,.26,8,Ft,v,ut+.13,-.08))}{const M=E.workshop[2];vi(M,2),Ke(M)}{const M=E.bedroom[0];F(M,"./sprites/props/window-base.webp",1.3,ut+1.48,-4.06,1.16,1.36,0),F(M,"./sprites/props/window-base.webp",4.6,ut+1.48,-4.06,1.16,1.36,0),F(M,"./sprites/props/window-base.webp",6.36,ut+1.38,-2.3,1.08,1.28,-Math.PI/2),yn(M,0),ln(M,.75,ut,-3.3)}{const M=E.bedroom[1];F(M,"./sprites/props/window-base.webp",1.3,ut+1.48,-4.06,1.16,1.36,0),F(M,"./sprites/props/window-base.webp",4.6,ut+1.48,-4.06,1.16,1.36,0),F(M,"./sprites/props/window-base.webp",6.36,ut+1.38,-2.3,1.08,1.28,-Math.PI/2),yn(M,1),An(M,1);const B=new Tt(new fn(1.15,.78),st);B.rotation.x=-Math.PI/2,B.rotation.z=0,B.position.set(2.62,ut+.016,-2.32),B.receiveShadow=!0,M.add(B);for(const K of[3.02,3.22]){const X=new Tt(new Je(.075,10,8),fe);X.scale.set(1.5,.45,.8),X.position.set(K,ut+.035,-2.02),X.rotation.y=.25,X.castShadow=!0,M.add(X)}const v=new ae;v.position.set(2.95,ut+1.42,-4.02),v.add(U(.86,.045,.2,gt,0,0,0)),v.add(U(.05,.16,.16,G,-.32,-.09,-.01,!1)),v.add(U(.05,.16,.16,G,.32,-.09,-.01,!1));const V=[10108466,4943487,13079110,6061138];for(let K=0;K<4;K++){const X=.2+K%2*.03;v.add(U(.055,X,.14,Pt(null,V[K],.9,0),-.26+K*.065,.022+X/2,0,!1))}v.add(at(.035,.035,.11,8,ye,.24,.078,0,!1)),M.add(v),M.add(U(.34,.28,.03,G,2.95,ut+1.86,-4.07,!0,!1,!1)),M.add(U(.27,.21,.035,z,2.95,ut+1.86,-4.065,!1,!1,!1))}{const M=E.bedroom[2];F(M,"./sprites/props/window-t2.webp",1.3,ut+1.48,-4.06,1.22,1.42,0),F(M,"./sprites/props/window-t2.webp",4.6,ut+1.48,-4.06,1.22,1.42,0),F(M,"./sprites/props/window-t2.webp",6.36,ut+1.38,-2.3,1.12,1.32,-Math.PI/2),yn(M,2),An(M,2)}{const M=E.yard[1];gn(M,1.15,5.2,!1,1),M.add(U(1.5,.08,.42,gt,.5,.44,2.72)),M.add(U(.12,.44,.36,G,-.1,.22,2.72)),M.add(U(.12,.44,.36,G,1.1,.22,2.72));const B=U(1.5,.85,.95,et,-9.8,.425,-2);B.userData.station="utekok",Xt.push(B),M.add(B),M.add(at(.11,.12,1.5,10,Vt,-10.1,1.55,-2.2)),M.add(U(1.6,1.25,1.4,Rt,9.6,.625,-1.8));const v=new Tt(new Zi(1.42,.78,4),rt);v.rotation.y=Math.PI/4,v.position.set(9.6,1.62,-1.8),v.castShadow=!0,M.add(v),gi(M,8.2,-.4,0,!1,.92),gi(M,9.3,.1,1,!0,.88),gi(M,10.2,-.6,2,!1,.86),M.add(U(2.1,.35,1.05,G,8.8,.175,4.4)),M.add(U(1.9,.37,.88,Pt(null,4930348,.96,0),8.8,.18,4.4,!1))}{const M=E.yard[2];gn(M,1.15,5.2,!0,2),Dr(M,-9.4,4.6),xi(M,-3.4,5.3),M.add(U(1.6,.08,.45,gt,.5,.46,2.75)),M.add(U(1.6,.42,.08,gt,.5,.72,2.55)),M.add(U(.12,.46,.38,G,-.15,.23,2.75)),M.add(U(.12,.46,.38,G,1.15,.23,2.75));const B=U(2.1,.95,1.35,O,-9.8,.475,-2);B.userData.station="utekok",Xt.push(B),M.add(B),vt(M,-9.3,1.28,-2,4,.08,1.1,!1,"utekok"),vt(M,-10.1,3.6,-2.2,5,.16,2.2,!0,"utekok"),Qt(M,-9.8,.55,-1.25,1.3);const v=U(.45,.25,.05,new Be({color:16749112}),-9.8,.5,-1.31,!1,!1,!1);M.add(v),ie(M,-9.8,1.1,-1.2,16747318,3.6,7.6,.42,"yard",2,v),M.add(at(.24,.2,.3,12,$t,-9.3,1.1,-2));for(const[ot,Q]of[[-11,-3.1],[-8.5,-3.1],[-11,-.9],[-8.5,-.9]])M.add(U(.14,2.35,.14,G,ot,1.175,Q));const V=U(3,.16,2.8,rt,-9.75,2.4,-2);V.rotation.z=.06,M.add(V),M.add(at(.13,.14,1.2,10,Vt,-10.1,2.95,-2.2)),M.add(U(2,1.6,1.5,G,-9,.8,-5)),M.add(U(2.3,.15,1.8,rt,-9,1.68,-5)),M.add(U(2.2,1.45,1.75,Rt,9.6,.725,-2));const K=new Tt(new Zi(1.9,.92,4),rt);K.rotation.y=Math.PI/4,K.position.set(9.6,1.9,-2),K.castShadow=!0,M.add(K);const X=U(.45,.08,.9,gt,9.6,.25,-.82);X.rotation.x=.45,M.add(X),gi(M,7.8,-.5,0,!1,.96),gi(M,9.1,.2,1,!0,.9),gi(M,10.6,.5,2,!1,.92),gi(M,8.7,.95,3,!0,.86);for(const[ot,Q]of[[8.8,3.6],[9.4,5.4]]){M.add(U(2.3,.4,1.15,G,ot,.2,Q)),M.add(U(2.1,.42,.98,Pt(null,4930348,.96,0),ot,.21,Q,!1));for(let ft=-1;ft<=1;ft++){const Ut=new Tt(new li(.24,0),Pt(null,6061128,.92,0));Ut.position.set(ot+ft*.65,.52,Q),Ut.scale.set(1.1,.78,1),M.add(Ut)}}for(const ot of[7.8,9.8])M.add(U(.08,1.4,.08,gt,ot,.7,2.95));M.add(U(2.1,.06,.06,gt,8.8,1.32,2.95)),M.add(at(.14,.16,.34,12,Et,7.2,.17,4.1));const dt=at(.02,.035,.32,8,Et,7.42,.25,4.1,!1);dt.rotation.z=-.8,M.add(dt);for(const[ot,Q,ft]of[[2.85,3.5,.42],[2.45,4.5,.38],[2.75,5.5,.44],[2.25,6.5,.4]])M.add(at(ft,ft*1.05,.05,9,O,ot,.025,Q,!1));const Ct=[15123277,13193796,15262416,9282768];for(const[ot,Q,ft]of[[-5.6,3.2,0],[-4.9,3.5,1],[5.8,3.3,2],[6.4,3.1,0],[7.3,2.6,3],[-7.2,1.8,0]]){const Ut=new Tt(new li(.15,0),Ft);Ut.position.set(ot,.08,Q),Ut.scale.set(1.2,.65,1.2),M.add(Ut);const se=new Tt(new li(.06,0),Pt(null,Ct[ft],.9,0));se.position.set(ot,.17,Q),M.add(se)}for(let ot=0;ot<3;ot++)for(let Q=0;Q<5;Q++){const ft=at(.055,.058,.48,8,q,-5.8+Q*.13,.12+ot*.11,2.55);ft.rotation.x=Math.PI/2,M.add(ft)}}const Ur=new ae;Ur.visible=!1,e.add(Ur);const Nr=new ae;Nr.position.set(-7.5,.08,6);const yo=new ef;yo.moveTo(0,0);const jf=8.4,Ih=.38;yo.absarc(0,0,jf,-Ih,Ih,!1),yo.lineTo(0,0);const Xa=new hh(yo,18);Xa.rotateX(-Math.PI/2);const Qf=new Tt(Xa,new Be({color:15100482,transparent:!0,opacity:.24,side:En,depthWrite:!1}));Nr.add(Qf);const tp=new tm(new tf(Xa),new oh({color:16027752,transparent:!0,opacity:.75}));Nr.add(tp),Ur.add(Nr);const ep=new Be({color:6731992,transparent:!0,opacity:.55,side:En,depthWrite:!1});for(const[M,B]of[[-4.8,2.6],[.5,3.3],[6.8,2.8],[-7.2,-1.8]]){const v=new Tt(new vo(.45,.62,18),ep);v.rotation.x=-Math.PI/2,v.position.set(M,.09,B),Ur.add(v)}let Uh=!1;function Nh(){if(!Uh)return;for(const v of Hh){const V=Ht.getSeat(v.id);if(V){v.standPos.x=V.standPos.x,v.standPos.z=V.standPos.z,v.faceTarget.x=V.faceTarget.x,v.faceTarget.z=V.faceTarget.z;continue}const K=Ht.getWorktop(v.id);K&&(v.standPos.x=K.standPos.x,v.standPos.z=K.standPos.z,v.faceTarget.x=K.faceTarget.x,v.faceTarget.z=K.faceTarget.z)}const M=Ht.getWorktop("workbench");M&&Me.position.set(M.worktopCenter.x,M.worktopY+.005,M.worktopCenter.z);const B=Ht.getWorktop("hall_storage");B&&ge.position.set(B.worktopCenter.x,B.worktopY,B.worktopCenter.z);for(const v of["table_seat_left","table_seat_right"]){const V=Bi.get(v);V!=null&&V.state&&V.apply(V.state)}}function Fr(M,B){E[M].forEach((v,V)=>{v.visible=V===B}),M==="kitchen"?(tt.map=B===0?P:B===1?w:b,tt.needsUpdate=!0,me.map=B===0?D:T,me.needsUpdate=!0,Ht.setActiveTierForIds(["counter","stove","table_seat_left","table_seat_right"],B)):M==="bedroom"?(lt.map=B===0?P:B===1?w:N,lt.needsUpdate=!0,qe.map=B===0?D:T,qe.needsUpdate=!0,Ht.setActiveTierForIds(["bed"],B)):M==="workshop"&&(Lt.map=B===0?P:B===1?w:$,Lt.needsUpdate=!0,At.map=B===0?P:B===1?w:Y,At.needsUpdate=!0,sn.map=B===0?D:T,sn.needsUpdate=!0,Ht.setActiveTierForIds(["workbench","hall_storage"],B)),Nh()}Fr("kitchen",0),Fr("workshop",0),Fr("bedroom",0),Fr("yard",0);function np(M){pt.map=M?i.winterTerrain:i.summerTerrain,pt.needsUpdate=!0,ht.map=M?i.snowFoliage:i.birchFoliage,ht.needsUpdate=!0,mt.map=M?i.snowSpruce:i.spruceFoliage,mt.needsUpdate=!0,rt.map=M?i.snowRoof:i.roofShingle,rt.needsUpdate=!0,Vn.color.setHex(M?14279656:7307854),os.map=M?Gn:Tn,os.needsUpdate=!0}const So=38,bo=new Float32Array(So*3),Fh=new Float32Array(So);for(let M=0;M<So;M++)bo[M*3]=(Math.random()-.5)*11.5,bo[M*3+1]=ut+.5+Math.random()*1.9,bo[M*3+2]=-3.6+Math.random()*5.2,Fh[M]=Math.random()*Math.PI*2;const Ya=new nn;Ya.setAttribute("position",new Un(bo,3));const Oh=new Aa({color:16774096,size:.09,transparent:!0,opacity:.55,depthWrite:!1}),ip=new Oc(Ya,Oh);e.add(ip);const Eo=18,wo=new Float32Array(Eo*3),Mi=new Float32Array(Eo*3);for(let M=0;M<Eo;M++)Mi[M*3]=(Math.random()-.5)*18,Mi[M*3+1]=.5+Math.random()*1.8,Mi[M*3+2]=3+Math.random()*5.5,wo[M*3]=Mi[M*3],wo[M*3+1]=Mi[M*3+1],wo[M*3+2]=Mi[M*3+2];const qa=new nn;qa.setAttribute("position",new Un(wo,3));const Bh=new Aa({color:16770168,size:.16,transparent:!0,opacity:0,blending:ya,depthWrite:!1}),sp=new Oc(qa,Bh);e.add(sp);const zh=new Zt,rp=new Zt(13124630),op=new Zt(16743726),ap=new Zt(15232040),lp=new Zt(16753738),cp=new Zt(15119450),hp=new Zt(16773286);Yt.position.set(-3.35,ut+.76,.78),Yt.visible=!1;const kh=Pt(null,13136942,.75,0),dp=Pt(null,15918799,.72,.05),Za=new Tt(new Je(.145,12,10),fe);Za.scale.set(1,.72,1),Za.position.set(.08,.09,-.06),Yt.add(Za),Yt.add(at(.11,.11,.03,12,kh,.08,.16,-.06,!1));for(const[M,B]of[[-.42,.02],[.42,.06]]){Yt.add(at(.115,.072,.08,12,dp,M,.042,B)),Yt.add(at(.095,.095,.018,12,kh,M,.076,B,!1));const v=U(.16,.016,.026,gt,M+.08,.09,B+.05,!1);v.rotation.y=.45,v.rotation.z=.18,Yt.add(v)}vt(Yt,-.42,.14,.02,3,.055,.62,!1,"served-meal"),vt(Yt,.08,.22,-.06,3,.062,.72,!1,"served-meal"),vt(Yt,.42,.14,.06,3,.052,.58,!1,"served-meal"),e.add(Yt);function up(M){Yt.visible=M}function fp(M){x=M}function pp(M){A=M,os.color.setRGB(1-M*.65,1-M*.62,1-M*.45),zh.setRGB(1-M*.55,.98-M*.48,.95-M*.3);for(const B of r)B.mesh.material.color.copy(zh);Oh.opacity=(1-M)*.52,Bh.opacity=M*.85;for(const B of R)B.material.opacity=M*.55}function mp(M,B){for(const Q of r)Q.mesh.quaternion.copy(B.quaternion),Q.mesh.position.y=Q.baseY+Math.max(0,Math.sin(M*4.2+Q.phase))*.04;for(const Q of o)Q.group.rotation.z=Math.sin(M*.9+Q.phase)*.018,Q.group.rotation.x=Math.cos(M*.7+Q.phase)*.012;for(const Q of a)Q.group.rotation.z=Math.sin(M*1.3+Q.phase)*.035;for(const Q of s){if(Q.zone!=="workshop"||!Q.glowMesh)continue;const ft=Q.glowMesh.material;Q.glowMesh.userData.baseGlow||(Q.glowMesh.userData.baseGlow=ft.color.clone(),Q.glowMesh.userData.baseScale=Q.glowMesh.scale.x);const Ut=Q.glowMesh.userData.baseGlow,se=Q.glowMesh.userData.baseScale;if(Rh){const oe=.5+.5*Math.sin(M*3.4);ft.color.copy(Ut).lerp(new Zt(1,.92,.62),.18+oe*.28),Q.glowMesh.scale.setScalar(se*(1+oe*.08))}else ft.color.copy(Ut),Q.glowMesh.scale.setScalar(se)}const v=x.has("stove"),V=x.has("utekok"),K=x.has("radio"),X=x.has("well");g+=((v?1:0)-g)*.08,p+=((V?1:0)-p)*.08;const dt=.5+.5*Math.sin(M*4.2);c&&c.color.copy(rp).lerp(op,Math.min(1,g*.82+dt*.18)),h&&h.color.copy(ap).lerp(lp,Math.min(1,g*.72+dt*.2));const Ct=x.has("counter");for(const Q of f)Q.mesh.visible=!Ct,Q.mesh.position.y=Q.baseY,Q.mesh.rotation.z=0;for(const Q of d)Q.mesh.position.y=Q.baseY+(g>.05?Math.abs(Math.sin(M*14))*.016*g:0);const ot=K?.45+.55*(.5+.5*Math.sin(M*6.5)):.15;for(const Q of m)Q.color.copy(cp).lerp(hp,ot);for(const Q of _){const ft=Q.baseY+(X?Math.sin(M*3.8)*.16:0);Q.mesh.position.y+=(ft-Q.mesh.position.y)*.12}for(const Q of l){const ft=Q.tag==="base-stove"||Q.tag==="t1-stove"||Q.tag==="t2-stove"||Q.tag==="stove-pot"?g:Q.tag==="utekok"?p:0,Ut=Q.tag==="served-meal"?.22:0,se=(M*(Q.speed+ft*.1)+Q.phase)%1;Q.mesh.position.set(Q.baseX+Math.sin(se*Math.PI*2+Q.phase*6)*.14*se,Q.baseY+se*Q.maxRise*(1+ft*.25),Q.baseZ+Math.cos(se*Math.PI*2+Q.phase*5)*.08*se);const oe=(.65+se*1.35)*(1+ft*.28);Q.mesh.scale.setScalar(oe),Q.mesh.material.opacity=Math.sin(se*Math.PI)*(Q.baseOpacity+ft*.18+Ut)}if(A<.95){const Q=Ya.attributes.position;for(let ft=0;ft<So;ft++)Q.setY(ft,ut+.55+(Fh[ft]+M*.08)%1.8);Q.needsUpdate=!0}if(A>.05){const Q=qa.attributes.position;for(let ft=0;ft<Eo;ft++)Q.setXYZ(ft,Mi[ft*3]+Math.sin(M*.8+ft*1.7)*.55,Mi[ft*3+1]+Math.sin(M*1.5+ft*2.3)*.28,Mi[ft*3+2]+Math.cos(M*.7+ft*1.3)*.45);Q.needsUpdate=!0}}const Hh=[{id:"counter",zone:"kitchen",minTier:0,label:"Kitchen Counter",actionLabel:()=>"Prepare Meal",activeToast:()=>"Chopping ingredients at the counter",coldMessage:"Kitchen counter",verb:"chop",icon:"chop",standPos:{x:-2.42,z:-2.28},faceTarget:{x:-2.05,z:-3.55},iconPos:{x:-2.15,y:2.45,z:-3.45},hitMeshes:Z,occupantId:null},{id:"stove",zone:"kitchen",minTier:0,label:"Stove",actionLabel:()=>"Prepare Meal",activeToast:M=>M===0?"Cooking over the low stove embers":M===1?"Cooking at the hearth stove":"Cooking at the cozy stove",coldMessage:"Stove embers",verb:"cook",icon:"pot",standPos:{x:-4.22,z:-2.18},faceTarget:{x:-4.75,z:-3.45},iconPos:{x:-4.65,y:2.55,z:-3.35},hitMeshes:H,occupantId:null},{id:"table_serve",zone:"kitchen",minTier:0,label:"Kitchen Table",actionLabel:()=>"Serve Meal",activeToast:()=>"Meal served on the kitchen table!",coldMessage:"Kitchen table",verb:"warm",icon:"meal",standPos:{x:-3.35,z:-.25},faceTarget:{x:-3.35,z:.78},iconPos:{x:-3.35,y:2.15,z:.78},hitMeshes:J,occupantId:null},{id:"table_seat_left",zone:"kitchen",minTier:0,label:"Kitchen Chair (Left)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-4.46,z:.78},faceTarget:{x:-3.35,z:.78},iconPos:{x:-4.12,y:2.35,z:.78},hitMeshes:[],occupantId:null},{id:"table_seat_right",zone:"kitchen",minTier:0,label:"Kitchen Chair (Right)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-2.24,z:.78},faceTarget:{x:-3.35,z:.78},iconPos:{x:-2.58,y:2.35,z:.78},hitMeshes:[],occupantId:null},{id:"workbench",zone:"workshop",minTier:1,label:"Workbench",actionLabel:()=>"Tinker at Bench",activeToast:()=>"Sawing & crafting at the workbench",coldMessage:"Battered sawhorse — upgrade Workshop to T1 to craft",verb:"tinker",icon:"tools",standPos:{x:4.18,z:1.08},faceTarget:{x:5.25,z:.85},iconPos:{x:5.05,y:2.45,z:.72},hitMeshes:W,occupantId:null},{id:"hall_storage",zone:"workshop",minTier:1,label:"Hallway Chest",actionLabel:()=>"Store Crafted Goods",activeToast:()=>"Storing finished woodworking on the hall chest",coldMessage:"Upgrade Workshop to T1 to store crafted goods",verb:"warm",icon:"tools",standPos:{x:.72,z:1.02},faceTarget:{x:.55,z:-.15},iconPos:{x:.55,y:2.15,z:-.15},hitMeshes:[],occupantId:null},{id:"radio",zone:"bedroom",minTier:1,label:"Vintage Radio",actionLabel:()=>"Tune Radio",activeToast:()=>"Tuning the Swedish shortwave radio",coldMessage:"No radio yet — upgrade Bedroom to T1",verb:"radio",icon:"radio",standPos:{x:1.72,z:-2.42},faceTarget:{x:1.15,z:-3.35},iconPos:{x:1.25,y:2.48,z:-3.35},hitMeshes:_t,occupantId:null},{id:"bed",zone:"bedroom",minTier:0,label:"Bed",actionLabel:()=>"Rest in Bed",activeToast:()=>"Resting in bed...",coldMessage:"Simple floor mattress",verb:"rest",icon:"rest",standPos:{x:3.35,z:-2.15},faceTarget:{x:4.7,z:-3.05},iconPos:{x:4.4,y:2.15,z:-3},hitMeshes:Dt,occupantId:null},{id:"well",zone:"yard",minTier:2,label:"Stone Well",actionLabel:()=>"Draw Water",activeToast:()=>"Drawing fresh water from the stone well",coldMessage:"Upgrade Yard to T2 to build the stone well",verb:"warm",icon:"water",standPos:{x:-7.95,z:4.65},faceTarget:{x:-9.4,z:4.6},iconPos:{x:-9.4,y:3.15,z:4.6},hitMeshes:kt,occupantId:null},{id:"utekok",zone:"yard",minTier:1,label:"Outdoor Kitchen",actionLabel:()=>"Cook Outdoors",activeToast:()=>"Simmering soup at the outdoor kitchen",coldMessage:"Upgrade Yard to T1 to build the outdoor kitchen",verb:"cook",icon:"pot",standPos:{x:-8.15,z:-1.65},faceTarget:{x:-9.8,z:-2},iconPos:{x:-9.6,y:2.75,z:-2},hitMeshes:Xt,occupantId:null}];Uh=!0,Nh();const gp={kitchen:new I(-3.5,1,-1),workshop:new I(4.5,1,.8),bedroom:new I(3.2,1,-2.5),yard:new I(.5,.8,5.2)};return{root:e,walkableMeshes:n,anchors:Hh,warmLights:s,tacticalGroup:Ur,sightConePivot:Nr,setZoneTier:Fr,setSnow:np,setNight:pp,setActiveStations:fp,setMealServed:up,setCraftStored:Nf,setCraftCategoryProps:Xf,setWorkbenchCrafting:Wf,setStationOccupied:$f,setSeatedBodiesHidden:Yf,getSeatedPositions:qf,getStationStates:Kf,updateStationStates:Jf,updateProps:mp,getSeatSurface:M=>Ht.getSeat(M),getWorktopSurface:M=>Ht.getWorktop(M),getBedSurface:(M="bed")=>Ht.getBed(M),applyBedRest:(M,B,v="bed")=>{const V=Ht.getBed(v);return V?(Fx(V,M,B,{worldHeight:1.88,bodyBottomFrac:.3125}),!0):!1},getSurfacesSummary:()=>Ht.getDebugSummary(),zoneCenters:gp}}const yf=["table_seat_left","table_seat_right"];function Bn(i){return i==="table_seat"||i==="table_seat_left"||i==="table_seat_right"}const fr={wood:{id:"wood",shortLabel:"Trä",label:"Trä & Snickeri",icon:"🪚",benchPropHint:"Plankor, hammare & såg",animKey:"craft_wood",xp:24,rewardText:"Virke",startToast:"Går till hyvelbänken för att snickra...",workToast:"Hamrar & sågar vid hyvelbänken",carryToast:"Bär färdigt snickeri till hallkistan...",doneToast:"Snickeri klart & undanställt!"},electronics:{id:"electronics",shortLabel:"Elektronik",label:"Elektronik",icon:"📻",benchPropHint:"Kretskort, radiodelar & lödkolv",animKey:"craft_electronics",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att löda elektronik...",workToast:"Löder & kopplar radiodelar vid bänken",carryToast:"Bär den färdiga elektroniken till hallkistan...",doneToast:"Elektronik klar & undanställd!"},textile:{id:"textile",shortLabel:"Kläder",label:"Kläder & Textil",icon:"🧵",benchPropHint:"Vikt ylletyg & trådrulle",animKey:"craft_textile",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att sy kläder...",workToast:"Syr & lappar tyg vid bänken",carryToast:"Bär de färdiga kläderna till hallkistan...",doneToast:"Kläder klara & undanställda!"},items:{id:"items",shortLabel:"Prylar",label:"Prylar & Verktyg",icon:"🏮",benchPropHint:"Lykta, läderremmar & bryne",animKey:"craft_items",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att fixa prylar...",workToast:"Sätter ihop & slipar prylar vid bänken",carryToast:"Bär de färdiga prylarna till hallkistan...",doneToast:"Prylar klara & undanställda!"}},zx=["wood","electronics","textile","items"];function Sf(i){return i==="wood"||i==="electronics"||i==="textile"||i==="items"}function ca(i,t,e){var c;const n=e==null?void 0:e.tier,s=e==null?void 0:e.anchor,r=(e==null?void 0:e.baseId)??(s==null?void 0:s.baseId)??"bondgarden",o=(e==null?void 0:e.buildingId)??(s==null?void 0:s.buildingId)??((s==null?void 0:s.zone)==="yard"?"yard":"torp");if(n!==void 0&&((c=s==null?void 0:s.animOverrides)!=null&&c[n])){const h=s.animOverrides[n];if(t.has(h))return h}if(n!==void 0){const h=`${r}_${o}_${i}_t${n}`;if(t.has(h))return h}const a=`${o}_${i}`;if(t.has(a))return a;const l=e==null?void 0:e.craftCategory;if(i==="tinker"&&l){if(n!==void 0){const f=`${r}_${o}_craft_${l}_t${n}`;if(t.has(f))return f}const h=`${o}_craft_${l}`;if(t.has(h))return h;const d=`craft_${l}`;if(t.has(d))return d}return i==="chop"&&t.has("chop")?"chop":i==="tinker"&&t.has("craft_wood")?"craft_wood":i==="cook"&&t.has("cook")?"cook":i==="tinker"&&t.has("craft")?"craft":i==="radio"&&t.has("radio")?"radio":i==="eat"&&t.has("eat")?"eat":i==="rest"&&t.has("sleep")?"sleep":"idle"}function lu(i){return i.faceTarget.x<i.standPos.x-.05}function kx(i){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,34,64,64,60);if(n.addColorStop(0,"rgba(255, 224, 158, 0.42)"),n.addColorStop(1,"rgba(255, 224, 158, 0)"),e.fillStyle=n,e.beginPath(),e.arc(64,64,60,0,Math.PI*2),e.fill(),e.fillStyle="#f6ecd6",e.strokeStyle="#4a321f",e.lineWidth=4.5,e.beginPath(),e.arc(64,58,39,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="rgba(168, 126, 76, 0.45)",e.lineWidth=2,e.beginPath(),e.arc(64,58,33,0,Math.PI*2),e.stroke(),e.lineCap="round",e.lineJoin="round",i==="chop")e.fillStyle="#c89b62",e.strokeStyle="#4a301a",e.lineWidth=3,e.beginPath(),e.roundRect(42,62,44,16,4),e.fill(),e.stroke(),e.fillStyle="#d96b27",e.beginPath(),e.arc(54,62,5,0,Math.PI*2),e.fill(),e.fillStyle="#5c8c42",e.beginPath(),e.arc(64,61,4.5,0,Math.PI*2),e.fill(),e.fillStyle="#cbd2d6",e.strokeStyle="#3b2818",e.beginPath(),e.moveTo(54,54),e.lineTo(79,40),e.lineTo(82,46),e.lineTo(58,59),e.closePath(),e.fill(),e.stroke();else if(i==="meal"){e.fillStyle="#b95c34",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.arc(64,58,20,0,Math.PI),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#e09b4a",e.beginPath(),e.ellipse(64,58,19,6,0,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=2.8;for(const r of[56,65,73])e.beginPath(),e.moveTo(r,48),e.quadraticCurveTo(r-3,41,r+2,35),e.stroke()}else if(i==="pot"||i==="warm"){e.fillStyle="#b96534",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.roundRect(44,56,40,22,7),e.fill(),e.stroke(),e.beginPath(),e.moveTo(41,56),e.lineTo(87,56),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=3;for(const r of[54,64,74])e.beginPath(),e.moveTo(r,49),e.quadraticCurveTo(r-4,42,r+2,35),e.stroke()}else if(i==="tools")e.strokeStyle="#5a3a22",e.lineWidth=5,e.beginPath(),e.moveTo(47,74),e.lineTo(75,46),e.stroke(),e.fillStyle="#6b6762",e.strokeStyle="#3b2818",e.lineWidth=3,e.save(),e.translate(73,48),e.rotate(Math.PI/4),e.beginPath(),e.roundRect(-13,-7,26,13,3),e.fill(),e.stroke(),e.restore(),e.strokeStyle="#c28d4b",e.lineWidth=3,e.beginPath(),e.arc(54,46,7,.3,Math.PI*1.6),e.stroke();else if(i==="radio"){e.fillStyle="#c97b2c",e.beginPath(),e.arc(64,66,6,0,Math.PI*2),e.fill(),e.strokeStyle="#8c521c",e.lineWidth=3.4;for(const r of[14,23,31])e.beginPath(),e.arc(64,66,r,-Math.PI*.78,-Math.PI*.22),e.stroke()}else i==="water"?(e.fillStyle="#5b96b8",e.strokeStyle="#2d4b5e",e.lineWidth=3.2,e.beginPath(),e.moveTo(64,34),e.bezierCurveTo(80,54,82,74,64,77),e.bezierCurveTo(46,74,48,54,64,34),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.65)",e.beginPath(),e.ellipse(58,58,3.5,6,-.3,0,Math.PI*2),e.fill()):i==="rest"&&(e.fillStyle="#73829e",e.strokeStyle="#364154",e.lineWidth=3,e.beginPath(),e.arc(60,58,17,.4,Math.PI*1.75),e.quadraticCurveTo(54,58,66,44),e.fill(),e.stroke(),e.fillStyle="#524030",e.font="bold 20px Georgia, serif",e.fillText("z",72,54));const s=new ws(t);return s.colorSpace=Ye,s.needsUpdate=!0,s}class Hx{constructor(){ee(this,"fxGroup",new ae);ee(this,"anchors",new Map);ee(this,"iconSprites",new Map);ee(this,"iconTextures",new Map);ee(this,"particles",[]);ee(this,"radioRings",[]);ee(this,"sawdustGeo",new Is(.055,.025,.035));ee(this,"dropletGeo",new Je(.042,6,5));ee(this,"ringGeo",new vo(.1,.145,22));ee(this,"fxTimers",{counter:0,workbench:0,radio:0,well:0});ee(this,"craftCategory","wood")}setCraftCategory(t){this.craftCategory=t}register(t){this.anchors.set(t.id,t);let e=this.iconTextures.get(t.icon);e||(e=kx(t.icon),this.iconTextures.set(t.icon,e));const n=new sh({map:e,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),s=new Na(n);s.position.set(t.iconPos.x,t.iconPos.y,t.iconPos.z),s.scale.set(.68,.68,1),s.renderOrder=10,this.fxGroup.add(s),this.iconSprites.set(t.id,s)}get(t){return this.anchors.get(t)}all(){return[...this.anchors.values()]}isUnlocked(t,e){const n=this.anchors.get(t);return n?e[n.zone]>=n.minTier:!1}reserve(t,e){const n=this.anchors.get(t);return!n||n.occupantId&&n.occupantId!==e?!1:(this.releaseByOccupant(e),n.occupantId=e,!0)}releaseByOccupant(t){for(const e of this.anchors.values())e.occupantId===t&&(e.occupantId=null)}getAnchorOf(t){for(const e of this.anchors.values())if(e.occupantId===t)return e;return null}getActiveStationIds(){const t=new Set;for(const e of this.anchors.values())e.occupantId&&t.add(e.id);return t}pickNpcAnchor(t,e,n){const s=[];for(const r of n){const o=this.anchors.get(r);o&&(e[o.zone]<o.minTier||o.occupantId&&o.occupantId!==t||s.push(o))}return s.length===0?null:s[Math.floor(Math.random()*s.length)]}update(t,e,n){for(const l of this.anchors.values()){const c=this.iconSprites.get(l.id);if(!c)continue;const h=l.occupantId!==null&&n[l.zone]>=l.minTier,d=c.material,f=h?.94:0;d.opacity+=(f-d.opacity)*Math.min(1,t*7),c.visible=d.opacity>.02,c.visible&&(c.position.y=l.iconPos.y+Math.sin(e*3.1+l.iconPos.x)*.09)}const s=this.anchors.get("counter");if(s&&s.occupantId&&n[s.zone]>=s.minTier&&(this.fxTimers.counter+=t,this.fxTimers.counter>=.22)){this.fxTimers.counter=0;const l=[14709803,6066498,15913364];for(let c=0;c<2;c++){const h=new Be({color:l[Math.floor(Math.random()*l.length)],transparent:!0,opacity:.94}),d=new Tt(this.sawdustGeo,h);d.position.set(s.faceTarget.x-.05+(Math.random()-.5)*.24,1.23,s.faceTarget.z+.06+(Math.random()-.5)*.16),this.fxGroup.add(d),this.particles.push({mesh:d,vel:new I((Math.random()-.5)*.9,.85+Math.random()*.55,(Math.random()-.5)*.6),age:0,maxAge:.55+Math.random()*.2,kind:"sawdust"})}}const r=this.anchors.get("workbench");if(r&&r.occupantId&&n[r.zone]>=r.minTier&&(this.fxTimers.workbench+=t,this.fxTimers.workbench>=.24)){this.fxTimers.workbench=0;for(let l=0;l<2;l++){const c=r.occupantId==="erik"?"wood":this.craftCategory,h={wood:[15056514,13211220],electronics:[16757575,16769162],textile:[14272419,11030591],items:[14212578,11569738]},d=new Be({color:h[c][l%2],transparent:!0,opacity:.92}),f=new Tt(c==="electronics"?this.dropletGeo:this.sawdustGeo,d);c==="electronics"&&f.scale.setScalar(.55+Math.random()*.35),f.position.set(r.faceTarget.x+(Math.random()-.5)*.7,1.15,r.faceTarget.z+(Math.random()-.5)*.4),f.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.fxGroup.add(f),this.particles.push({mesh:f,vel:c==="electronics"?new I((Math.random()-.5)*1.4,1.3+Math.random()*.8,(Math.random()-.5)*1):new I((Math.random()-.5)*1.1,.9+Math.random()*.65,(Math.random()-.5)*.8),age:0,maxAge:c==="electronics"?.4+Math.random()*.2:.65+Math.random()*.25,kind:"sawdust"})}}const o=this.anchors.get("radio");if(o&&o.occupantId&&n[o.zone]>=o.minTier&&(this.fxTimers.radio+=t,this.fxTimers.radio>=.45)){this.fxTimers.radio=0;const l=new Be({color:16766586,transparent:!0,opacity:.85,side:En,depthWrite:!1}),c=new Tt(this.ringGeo,l);c.position.set(o.faceTarget.x,1.55,o.faceTarget.z+.08),c.rotation.x=-.35,this.fxGroup.add(c),this.particles.push({mesh:c,vel:new I(0,.32,.05),age:0,maxAge:1.05,kind:"ring"})}const a=this.anchors.get("well");if(a&&a.occupantId&&n[a.zone]>=a.minTier&&(this.fxTimers.well+=t,this.fxTimers.well>=.28)){this.fxTimers.well=0;for(let l=0;l<2;l++){const c=new Be({color:10147051,transparent:!0,opacity:.88}),h=new Tt(this.dropletGeo,c);h.position.set(a.faceTarget.x+(Math.random()-.5)*.45,1.15,a.faceTarget.z+(Math.random()-.5)*.45),this.fxGroup.add(h),this.particles.push({mesh:h,vel:new I((Math.random()-.5)*.8,1.15+Math.random()*.55,(Math.random()-.5)*.8),age:0,maxAge:.65,kind:"droplet"})}}for(let l=this.particles.length-1;l>=0;l--){const c=this.particles[l];if(c.age+=t,c.age>=c.maxAge){this.fxGroup.remove(c.mesh),c.mesh.material.dispose(),this.particles.splice(l,1);continue}const h=c.age/c.maxAge;c.mesh.position.addScaledVector(c.vel,t),c.kind==="sawdust"||c.kind==="droplet"||c.kind==="chop"?c.vel.y-=3.6*t:c.kind==="ring"&&c.mesh.scale.setScalar(1+h*2.8),c.mesh.material.opacity=Math.max(0,(1-h)*.9)}}}const Gx={kitchen:{minX:-5.55,maxX:-1.15,minZ:-3.05,maxZ:1.42},bedroom:{minX:.25,maxX:5.45,minZ:-3.05,maxZ:-1.28},workshop:{minX:.25,maxX:5.35,minZ:.92,maxZ:1.48}},dr={minX:-.55,maxX:1.68,minZ:-.75,maxZ:.88},Kr={minX:-6.65,maxX:-.5,minZ:-4.55,maxZ:-3.035},Il=-2.15,Vx=-2.55,Wx=-2.55,Xx={minX:-1.72,maxX:-.45,minZ:-4.55,maxZ:-2.2},Yx=-1.8,qx={minX:-6.65,maxX:-5.12,minZ:-4.55,maxZ:-2.2},Zx=-5.04,bf={minX:-.5,maxX:6.65,minZ:-4.55,maxZ:-2.13},$x=-2.1;function Kx(i){return i.x>-.5&&i.x<=6.65&&fi(i,bf)?{x:i.x,z:$x}:i}function Jx(i,t=!1){let{x:e,z:n}=i;return fi({x:e,z:n},Kr)?n=Il:!t&&e>=Kr.minX&&e<=Kr.maxX&&n>=Kr.minZ&&n<Vx&&(n=Wx),fi({x:e,z:n},Xx)&&(e=Yx,n=Math.max(n,Il)),fi({x:e,z:n},qx)&&(e=Zx,n=Math.max(n,Il)),{x:e,z:n}}const Ef=[{name:"workshop-north-wall-east",rect:{minX:3.05,maxX:6.65,minZ:-.95,maxZ:.78}},{name:"workshop-north-wall-west",rect:{minX:-.65,maxX:1.75,minZ:-.95,maxZ:.78}},{name:"kitchen-divider-south",rect:{minX:-1.02,maxX:.08,minZ:-.92,maxZ:2.35}},{name:"kitchen-divider-north",rect:{minX:-1.02,maxX:.08,minZ:-4.35,maxZ:-2.28}},{name:"ext-north-wall",rect:{minX:-6.65,maxX:6.65,minZ:-4.55,maxZ:-3.22}},{name:"ext-east-wall",rect:{minX:5.65,maxX:6.85,minZ:-4.35,maxZ:2.35}},{name:"ext-south-wall-west",rect:{minX:-6.95,maxX:2.25,minZ:1.65,maxZ:3.78}},{name:"ext-south-wall-east",rect:{minX:3.55,maxX:6.95,minZ:1.65,maxZ:3.78}}],jn={minX:-6.95,maxX:6.95,minZ:-4.65,maxZ:3.85},jx={minX:-12,maxX:11.8,minZ:-7.5,maxZ:9},Qx=[{id:"kitchen-bedroom",a:"kitchen",b:"bedroom",pointA:{x:-1.25,z:-1.65},mid:{x:-.5,z:-1.65},pointB:{x:.32,z:-1.65}},{id:"bedroom-workshop",a:"bedroom",b:"workshop",pointA:{x:2.4,z:-1.32},mid:{x:2.4,z:-.6},pointB:{x:2.4,z:.96}},{id:"kitchen-yard",a:"kitchen",b:"yard",pointA:{x:-5.55,z:-.8},mid:{x:-6.5,z:-.8},pointB:{x:-7.5,z:-.8}},{id:"workshop-yard",a:"workshop",b:"yard",pointA:{x:2.9,z:1.45},mid:{x:2.9,z:2.2},pointB:{x:2.9,z:3.92}}];function fi(i,t){return i.x>=t.minX&&i.x<=t.maxX&&i.z>=t.minZ&&i.z<=t.maxZ}function cu(i,t){return{x:Math.max(t.minX,Math.min(t.maxX,i.x)),z:Math.max(t.minZ,Math.min(t.maxZ,i.z))}}function Vc(i,t,e){for(let n=1;n<16;n++){const s=n/16;if(fi({x:i.x+(t.x-i.x)*s,z:i.z+(t.z-i.z)*s},e))return!0}return!1}function xo(i){return i.x>=-6.5&&i.x<=-.5&&i.z>=-4.2&&i.z<=2.2?"kitchen":i.x>-.5&&i.x<=6.5&&i.z>=-4.2&&i.z<=-.6?"bedroom":i.x>-.5&&i.x<=6.5&&i.z>-.6&&i.z<=2.2?"workshop":"yard"}function hu(i){for(const t of Ef)if(fi(i,t.rect))return t.name;return fi(i,Kr)?"kitchen-back-furniture":i.x>-.5&&i.x<=6.65&&fi(i,bf)?"bedroom-back-furniture":null}function Pa(i,t=!1){let e=i.x,n=i.z;for(const s of Ef){const r=s.rect;if(e>=r.minX&&e<=r.maxX&&n>=r.minZ&&n<=r.maxZ){const o=Math.abs(e-r.minX),a=Math.abs(r.maxX-e),l=Math.abs(n-r.minZ),c=Math.abs(r.maxZ-n),h=Math.min(o,a,l,c);h===c?n=r.maxZ+.04:h===l?n=r.minZ-.04:h===o?e=r.minX-.04:e=r.maxX+.04}}return Kx(Jx({x:e,z:n},t))}function du(i,t=!1){const e=xo(i);if(e!=="yard"){let s=cu(i,Gx[e]);if(e==="workshop"&&fi(s,dr)){const r=Math.abs(dr.maxX-s.x);Math.abs(dr.maxZ-s.z)<=r?s.z=dr.maxZ+.06:s.x=dr.maxX+.06}return s=Pa(s,t),{point:s,region:e}}const n=cu(i,jx);if(fi(n,jn)){const s=Math.abs(n.x-jn.minX),r=Math.abs(jn.maxX-n.x),o=Math.abs(n.z-jn.minZ),a=Math.abs(jn.maxZ-n.z),l=Math.min(s,r,o,a);l===s?n.x=jn.minX-.1:l===r?n.x=jn.maxX+.1:l===o?n.z=jn.minZ-.1:n.z=jn.maxZ+.1}return{point:n,region:"yard"}}function t2(i,t){if(!Vc(i,t,jn))return[t];const n=[i,...[{x:-7.5,z:-5.2},{x:7.5,z:-5.2},{x:-7.5,z:4.05},{x:7.5,z:4.05}],t],s=n.length,r=new Array(s).fill(1/0),o=new Array(s).fill(-1),a=new Array(s).fill(!1);r[0]=0;for(let h=0;h<s;h++){let d=-1;for(let f=0;f<s;f++)!a[f]&&(d===-1||r[f]<r[d])&&(d=f);if(d===-1||r[d]===1/0)break;a[d]=!0;for(let f=0;f<s;f++){if(a[f]||d===f||Vc(n[d],n[f],jn))continue;const m=Math.hypot(n[d].x-n[f].x,n[d].z-n[f].z);r[d]+m<r[f]&&(r[f]=r[d]+m,o[f]=d)}}if(o[s-1]===-1)return[t];const l=[];let c=s-1;for(;c!==0&&c!==-1;)l.push(n[c]),c=o[c];return l.reverse()}function Ul(i,t,e,n){if(n==="yard"){i.push(...t2(t,e));return}n==="workshop"&&Vc(t,e,dr)&&i.push({x:1.95,z:1.15}),i.push(e)}function Ki(i,t,e=!1){const n=du(i,e),s=du(t,e),r=n.point,o=s.point;if(n.region===s.region){const m=[];return Ul(m,r,o,n.region),m}const a=[{region:n.region,portals:[]}],l=new Set([n.region]);let c=null;for(;a.length>0;){const m=a.shift();for(const _ of Qx){let x=null,g=!0;if(_.a===m.region?(x=_.b,g=!0):_.b===m.region&&(x=_.a,g=!1),!x||l.has(x))continue;const p=[...m.portals,{portal:_,forward:g}];if(x===s.region){c=p;break}l.add(x),a.push({region:x,portals:p})}if(c)break}if(!c)return[o];const h=[];let d=r,f=n.region;for(const m of c){const _=m.forward?m.portal.pointA:m.portal.pointB,x=m.forward?m.portal.pointB:m.portal.pointA;Ul(h,d,_,f),h.push(m.portal.mid),h.push(x),d=x,f=m.forward?m.portal.b:m.portal.a}return Ul(h,d,o,f),h}const La={kitchen:{1:{virke:4,ved:3},2:{virke:8,ved:6}},workshop:{1:{virke:5,ved:2},2:{virke:10,ved:4}},bedroom:{1:{virke:4,ved:3},2:{virke:8,ved:5}},yard:{1:{virke:5,ved:2,vatten:2},2:{virke:10,ved:5,vatten:4}}},uu="solstorm_hd2d_state_v2";function _n(i){return Math.max(0,Math.min(100,Math.round(i)))}function ha(){return{day:1,freeUpgrades:!0,tableMealServed:!1,mealsCookedTotal:0,resources:{ved:10,ravaror:6,vatten:8,virke:6,maltider:2,radioSignal:0},zoneTiers:{kitchen:0,workshop:0,bedroom:0,yard:0},characters:{player:{id:"player",name:"Spelaren",role:"Överlevare · Bas 1",portraitUrl:"../assets/animations/life/player-idle-strip.webp",needs:{hunger:76,energi:84,varme:74,humor:78},skills:{matlagning:{level:1,xp:15,xpToNext:100},snickeri:{level:1,xp:10,xpToNext:100},overlevnad:{level:1,xp:20,xpToNext:100}},equipment:[{id:"knife",name:"Skärkniv",slot:"Verktyg",bonus:"+15% matlagning",icon:"🔪"},{id:"sweater",name:"Ylletröja",slot:"Kläder",bonus:"+12 värme",icon:"🧶"},{id:"pack",name:"Fältryggsäck",slot:"Bärsäck",bonus:"+4 bärkapacitet",icon:"🎒"}]},erik:{id:"erik",name:"Erik",role:"Gårdshjälp · Snickare",portraitUrl:"../assets/animations/life/erik-idle-strip.webp",needs:{hunger:56,energi:76,varme:70,humor:72},skills:{matlagning:{level:1,xp:5,xpToNext:100},snickeri:{level:2,xp:35,xpToNext:140},overlevnad:{level:1,xp:40,xpToNext:100}},equipment:[{id:"belt",name:"Snickarbälte",slot:"Verktyg",bonus:"+15% snickeri",icon:"🔨"},{id:"boots",name:"Gummistövlar",slot:"Skor",bonus:"Tålig på gården",icon:"🥾"}]}}}}class e2{constructor(){ee(this,"state");ee(this,"listeners",new Set);this.state=this.load()}load(){var t,e;try{const n=window.localStorage.getItem(uu);if(!n)return ha();const s=JSON.parse(n),r=ha();return{day:typeof s.day=="number"?s.day:r.day,freeUpgrades:typeof s.freeUpgrades=="boolean"?s.freeUpgrades:!0,tableMealServed:typeof s.tableMealServed=="boolean"?s.tableMealServed:!1,mealsCookedTotal:typeof s.mealsCookedTotal=="number"?s.mealsCookedTotal:0,resources:{...r.resources,...s.resources||{}},zoneTiers:{...r.zoneTiers,...s.zoneTiers||{}},characters:{player:(t=s.characters)!=null&&t.player?{...r.characters.player,...s.characters.player}:r.characters.player,erik:(e=s.characters)!=null&&e.erik?{...r.characters.erik,...s.characters.erik}:r.characters.erik}}}catch{return ha()}}save(){try{window.localStorage.setItem(uu,JSON.stringify(this.state))}catch{}for(const t of this.listeners)t()}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}get(){return this.state}reset(){this.state=ha(),this.save()}setFreeUpgrades(t){this.state.freeUpgrades=t,this.save()}setTableMealServed(t){this.state.tableMealServed=t,this.save()}setZoneTier(t,e){this.state.zoneTiers[t]=e,this.save()}canAffordUpgrade(t,e){if(this.state.freeUpgrades||e===0)return!0;const n=La[t][e],s=this.state.resources;return s.virke>=n.virke&&s.ved>=n.ved&&s.vatten>=(n.vatten??0)}payUpgradeIfEnabled(t,e){if(this.state.freeUpgrades||e===0)return!0;if(!this.canAffordUpgrade(t,e))return!1;const n=La[t][e];return this.state.resources.virke-=n.virke,this.state.resources.ved-=n.ved,n.vatten&&(this.state.resources.vatten-=n.vatten),this.save(),!0}addXp(t,e,n){const s=this.state.characters[t].skills[e];s.xp+=n;let r=!1;for(;s.xp>=s.xpToNext;)s.xp-=s.xpToNext,s.level+=1,s.xpToNext=Math.round(s.xpToNext*1.38),r=!0;return r}completeMealCook(t){const e=this.state.resources;e.ravaror>0&&(e.ravaror-=1),e.vatten>0&&(e.vatten-=1),e.ved>0&&(e.ved-=1);const n=this.state.characters.player.skills.matlagning.level>=2?1:0,s=(t===0?1:t===1?2:3)+n;e.maltider+=s,this.state.mealsCookedTotal+=1,this.state.tableMealServed=!0;const r=this.state.characters.player.needs;r.varme=_n(r.varme+8),r.humor=_n(r.humor+6),r.energi=_n(r.energi-4);const o=this.addXp("player","matlagning",28);return this.save(),{yieldMeals:s,leveledUp:o}}eatTableMeal(t,e=!0){e&&this.state.resources.maltider>0&&(this.state.resources.maltider-=1),e&&(this.state.tableMealServed=!1);const n=this.state.characters[t].needs,s=n.hunger,r=n.humor;return n.hunger=_n(n.hunger+34),n.humor=_n(n.humor+18),n.energi=_n(n.energi+10),n.varme=_n(n.varme+8),this.save(),{hungerGain:n.hunger-s,humorGain:n.humor-r}}completeWellDraw(t,e){const n=e===2?4:e===1?3:2;this.state.resources.vatten+=n,this.state.characters[t].needs.energi=_n(this.state.characters[t].needs.energi-4);const s=this.addXp(t,"overlevnad",18);return this.save(),{waterGain:n,leveledUp:s}}completeWorkbenchCraft(t,e){const n=this.state.characters.player.equipment.some(l=>l.id==="toolbox"),s=(e===2?4:e===1?3:2)+(n?1:0);this.state.resources.virke+=s,this.state.characters[t].needs.energi=_n(this.state.characters[t].needs.energi-5);const r=this.addXp(t,"snickeri",24);let o=null;const a=this.state.characters.player.equipment;return e>=1&&!n&&(a.push({id:"toolbox",name:"Verktygslåda",slot:"Verktyg",bonus:"+1 Virke vid snickeri",icon:"🧰"}),o="Verktygslåda"),this.save(),{virkeGain:s,leveledUp:r,unlockedGear:o}}completeRadioScan(t){this.state.resources.radioSignal+=1,this.state.characters[t].needs.humor=_n(this.state.characters[t].needs.humor+10);const e=this.addXp(t,"overlevnad",25);return this.save(),{signals:this.state.resources.radioSignal,leveledUp:e}}completeBedRest(t,e){const n=this.state.characters[t].needs;n.energi=_n(n.energi+(e===2?32:e===1?24:18)),n.varme=_n(n.varme+(e===2?14:8)),n.humor=_n(n.humor+8),this.save()}advanceDay(t){this.state.day+=1;const e=this.state.resources,n=this.state.zoneTiers,s=Math.max(1,3-n.kitchen+(t?1:0));e.ved=Math.max(0,e.ved-s),e.vatten=Math.max(0,e.vatten-2),e.maltider>0&&(e.maltider-=1);const r=n.yard===2?4:n.yard===1?2:0,o=n.yard===2?2:1;e.ravaror+=r,e.ved+=o;for(const l of["player","erik"]){const c=this.state.characters[l].needs;c.hunger=_n(c.hunger-14),c.energi=_n(c.energi+10);const h=(n.kitchen+n.bedroom)*3-(t?12:4);c.varme=_n(c.varme+h),c.humor=_n(c.humor+(n.kitchen>=2?4:0)-(c.hunger<30?8:0))}this.save();const a=r>0?" · +"+r+" Råvaror från gården":"";return{summary:"Dag "+this.state.day+" · -"+s+" Ved, -2 Vatten"+a}}getMilestones(){const t=this.state,e=t.zoneTiers,n=t.resources,s=["kitchen","workshop","bedroom","yard"].filter(a=>e[a]===2).length,r=[{id:"m1",title:"Laga första måltiden i köket",done:t.mealsCookedTotal>=1,progressText:Math.min(1,t.mealsCookedTotal)+"/1"},{id:"m2",title:"Uppgradera Köket till T1",done:e.kitchen>=1,progressText:e.kitchen>=1?"Klar":"Bas"},{id:"m3",title:"Samla förråd (10 Vatten & 8 Virke)",done:n.vatten>=10&&n.virke>=8,progressText:n.vatten+"/10 V · "+n.virke+"/8 Vi"},{id:"m4",title:"Lyssna på radion (1 signal)",done:n.radioSignal>=1,progressText:Math.min(1,n.radioSignal)+"/1"},{id:"m5",title:"Bygg ut hela Bondgården (alla 4 rum T2)",done:s===4,progressText:s+"/4 T2"}],o=r.filter(a=>a.done).length;return{milestones:r,readinessPct:Math.round(o/r.length*100)}}}const n2={matlagning:{name:"Matlagning",ico:"🍲"},snickeri:{name:"Snickeri",ico:"🪚"},overlevnad:{name:"Överlevnad",ico:"🧭"}},i2={kitchen:"Köket",workshop:"Verkstaden",bedroom:"Sovrum & Radio",yard:"Gården"};function da(i,t,e,n){return'<div class="need-row'+(e<35?" need-low":"")+'"><div class="need-head"><span>'+t+" "+i+"</span><strong>"+e+'%</strong></div><div class="bar-track"><div class="bar-fill '+n+'" style="width:'+e+'%"></div></div></div>'}function s2(i){const t=["matlagning","snickeri","overlevnad"].map(n=>{const s=i.skills[n],r=Math.min(100,Math.round(s.xp/Math.max(1,s.xpToNext)*100)),o=n2[n];return'<div class="skill-row"><div class="skill-head"><span>'+o.ico+" "+o.name+'</span><span class="lv-pill">Nivå '+s.level+" · "+s.xp+"/"+s.xpToNext+' XP</span></div><div class="bar-track xp-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></div>'}).join(""),e=i.equipment.map(n=>'<div class="gear-card"><span class="gear-ico">'+n.icon+'</span><div class="gear-meta"><strong>'+n.name+"</strong><span>"+n.slot+" · "+n.bonus+"</span></div></div>").join("");return'<div class="char-hero"><div class="char-portrait" style="background-image:url('+i.portraitUrl+')"></div><div class="char-intro"><h3>'+i.name+"</h3><p>"+i.role+'</p></div></div><section class="sheet-sec"><h4>Behov</h4><div class="needs-grid">'+da("Hunger","🍲",i.needs.hunger,"fill-hunger")+da("Energi","⚡",i.needs.energi,"fill-energy")+da("Värme","🔥",i.needs.varme,"fill-warmth")+da("Humör","☀",i.needs.humor,"fill-morale")+'</div></section><section class="sheet-sec"><h4>Färdigheter</h4>'+t+'</section><section class="sheet-sec"><h4>Utrustning</h4><div class="gear-grid">'+e+"</div></section>"}class r2{constructor(t,e){ee(this,"activeTab","player");ee(this,"isOpen",!1);ee(this,"resBarEl");ee(this,"dayBadgeEl");ee(this,"modalEl");ee(this,"bodyEl");ee(this,"tabBtns");var n,s;this.store=t,this.cb=e,this.resBarEl=document.getElementById("res-bar"),this.dayBadgeEl=document.getElementById("day-badge"),this.modalEl=document.getElementById("sheet-modal"),this.bodyEl=document.getElementById("sheet-body"),this.tabBtns=document.querySelectorAll(".sheet-tab"),(n=document.getElementById("btn-sheet"))==null||n.addEventListener("click",()=>this.open("player")),(s=document.getElementById("sheet-close"))==null||s.addEventListener("click",()=>this.close()),this.modalEl.addEventListener("click",r=>{r.target===this.modalEl&&this.close()}),this.tabBtns.forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.tab;o&&this.setTab(o)})}),this.store.subscribe(()=>this.render()),this.render()}open(t="player"){this.isOpen=!0,this.activeTab=t,this.modalEl.classList.remove("hidden"),this.render()}close(){this.isOpen=!1,this.modalEl.classList.add("hidden")}setTab(t){this.activeTab=t,this.render()}isDrawerOpen(){return this.isOpen}render(){var l,c,h;const t=this.store.get(),e=t.resources;this.dayBadgeEl.textContent="Dag "+t.day;const n=t.tableMealServed?'<span class="res-chip res-waiting" title="Mat står på bordet">🍽 På bordet</span>':"";if(this.resBarEl.innerHTML='<span class="res-chip" title="Ved">🪵 <b>'+e.ved+'</b><small>Ved</small></span><span class="res-chip" title="Råvaror">🥕 <b>'+e.ravaror+'</b><small>Råv</small></span><span class="res-chip" title="Vatten">💧 <b>'+e.vatten+'</b><small>Vat</small></span><span class="res-chip" title="Virke">🪚 <b>'+e.virke+'</b><small>Virke</small></span><span class="res-chip" title="Måltider">🍲 <b>'+e.maltider+"</b><small>Mat</small></span>"+n+'<button id="btn-next-day" class="next-day-btn" type="button">+1 Dag</button>',(l=document.getElementById("btn-next-day"))==null||l.addEventListener("click",()=>this.cb.onAdvanceDay()),!this.isOpen)return;if(this.tabBtns.forEach(d=>d.classList.toggle("active",d.dataset.tab===this.activeTab)),this.activeTab==="player"||this.activeTab==="erik"){this.bodyEl.innerHTML=s2(t.characters[this.activeTab]);return}const{milestones:s,readinessPct:r}=this.store.getMilestones(),o=s.map(d=>'<div class="ms-row'+(d.done?" ms-done":"")+'"><span class="ms-check">'+(d.done?"✓":"○")+'</span><span class="ms-title">'+d.title+'</span><span class="ms-prog">'+d.progressText+"</span></div>").join(""),a=["kitchen","workshop","bedroom","yard"].map(d=>{const f=t.zoneTiers[d],m=f===0?"Bas":"T"+f,_=La[d][1],x=La[d][2],g=f===2?"Fullt utbyggd (T2)":(()=>{const p=f===0?_:x,R=p.vatten?", "+p.vatten+" Vatten":"";return"Nästa (T"+(f+1)+"): "+p.virke+" Virke, "+p.ved+" Ved"+R})();return'<div class="cost-row"><div><strong>'+i2[d]+'</strong> <span class="tier-tag">'+m+'</span><div class="cost-sub">'+g+'</div></div><span class="free-badge">'+(t.freeUpgrades?"Gratis i testläge":"Kostnad aktiv")+"</span></div>"}).join("");this.bodyEl.innerHTML='<div class="base-banner"><div><strong>Bas 1: Bondgården</strong><span>1 / 9 baser · Radiosignaler: '+e.radioSignal+'</span></div><span class="free-badge big">'+(t.freeUpgrades?"Gratis i testläge":"Betalningsläge")+'</span></div><section class="sheet-sec"><div class="need-head"><span>Bas-beredskap</span><strong>'+r+'%</strong></div><div class="bar-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></section><section class="sheet-sec"><h4>Milstolpar</h4>'+o+'</section><section class="sheet-sec"><h4>Planerade uppgraderingskostnader</h4>'+a+'</section><div class="sheet-footer"><label class="free-toggle"><input id="chk-free-upg" type="checkbox" '+(t.freeUpgrades?"checked":"")+' /> Gratis uppgraderingar (testläge)</label><button id="btn-reset-save" class="reset-btn" type="button">Nollställ</button></div>',(c=document.getElementById("chk-free-upg"))==null||c.addEventListener("change",d=>{this.store.setFreeUpgrades(d.target.checked)}),(h=document.getElementById("btn-reset-save"))==null||h.addEventListener("click",()=>this.cb.onResetState())}}class o2{constructor(t){ee(this,"root");ee(this,"selected","wood");ee(this,"visible",!1);const e=document.createElement("div");e.id="craft-picker",e.className="craft-picker hidden",e.setAttribute("role","toolbar"),e.setAttribute("aria-label","Välj vad du vill tillverka");const n=document.createElement("span");n.className="craft-picker-title",n.textContent="Tillverka",e.appendChild(n);for(const s of zx){const r=fr[s],o=document.createElement("button");o.type="button",o.className="craft-cat-btn"+(s===this.selected?" active":""),o.dataset.craft=s,o.title=r.label+" · "+r.benchPropHint,o.setAttribute("aria-label",r.label),o.innerHTML='<span class="craft-cat-ico">'+r.icon+'</span><span class="craft-cat-lbl">'+r.shortLabel+"</span>",o.addEventListener("click",a=>{a.stopPropagation(),t(s)}),e.appendChild(o)}for(const s of["pointerdown","pointerup","click"])e.addEventListener(s,r=>r.stopPropagation());document.getElementById("app").appendChild(e),this.root=e}setSelected(t){this.selected=t,this.root.querySelectorAll(".craft-cat-btn").forEach(e=>{const n=e.dataset.craft===t;e.classList.toggle("active",n),e.setAttribute("aria-pressed",n?"true":"false")})}getSelected(){return this.selected}setVisible(t){t!==this.visible&&(this.visible=t,this.root.classList.toggle("hidden",!t))}isVisible(){return this.visible}}const ss="../assets/animations/",Fi=document.getElementById("scene"),Oi=new Rx({canvas:Fi,antialias:!0,powerPreference:"high-performance"});Oi.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Oi.setSize(window.innerWidth,window.innerHeight);Oi.outputColorSpace=Ye;Oi.toneMapping=Eu;Oi.toneMappingExposure=1.06;Oi.shadowMap.enabled=!0;Oi.shadowMap.type=Su;const cn=new K0,wf=new Zt("#d8cdb8"),a2=new Zt("#cfdbe3"),l2=new Zt("#121b2a");cn.background=wf.clone();cn.fog=new ih("#d8cdb8",.014);const Dn=new zn(34,window.innerWidth/window.innerHeight,.5,95),Tf=new zm(16774366,7037e3,.92);cn.add(Tf);const Hn=new Vm(16770749,1.55);Hn.position.set(14,21,12);Hn.castShadow=!0;Hn.shadow.mapSize.set(1024,1024);Hn.shadow.camera.left=-18;Hn.shadow.camera.right=18;Hn.shadow.camera.top=16;Hn.shadow.camera.bottom=-16;Hn.shadow.camera.near=2;Hn.shadow.camera.far=52;Hn.shadow.bias=-8e-4;cn.add(Hn);const Lr=new Bm,Ba=Cx(),Pe=Bx(Ba,Lr);cn.add(Pe.root);const Fe=new Hx;for(const i of Pe.anchors)Fe.register(i);cn.add(Fe.fxGroup);const fu=new Set(["idle","walk","sleep","chop","cook","carry","carry_slow","carry_box","place_box","eat","craft","radio","craft_wood","craft_electronics","craft_textile","craft_items"]),pu=new Set(["idle","walk","eat","craft"]),Kt=new fo(Lr,{idle:{url:ss+"life/player-idle-strip.webp",frames:6,fps:4.5},walk:{url:ss+"life/player-walk-strip.webp",frames:6,fps:8},chop:{url:"./sprites/player-chop-strip.webp",frames:4,fps:6.5},cook:{url:"./sprites/player-stove-strip.webp",frames:4,fps:4.8},carry:{url:"./sprites/player-carry-strip.webp",frames:4,fps:7.5},carry_slow:{url:"./sprites/player-carry-strip.webp",frames:4,fps:5.4},carry_box:{url:"./sprites/player-carry-box-strip.webp",frames:8,fps:6.5},place_box:{url:"./sprites/player-place-box-strip.webp",frames:6,fps:3.6,loop:!1},eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6},craft:{url:"./sprites/player-workshop-strip.webp",frames:4,fps:5.5},...Px,radio:{url:"./sprites/player-radio-strip.webp",frames:4,fps:4.2},sleep:{url:"./sprites/player-sleep-strip.webp",frames:4,fps:1.6}},"idle",1.88,Ba.contactShadow,.54);Kt.group.position.set(-3.1,.28,-1.35);cn.add(Kt.group);const ce=new fo(Lr,{idle:{url:ss+"life/erik-idle-strip.webp",frames:6,fps:4.5},walk:{url:ss+"life/erik-walk-strip.webp",frames:6,fps:8},eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8},craft:{url:"./sprites/erik-workshop-strip.webp",frames:4,fps:5.5}},"idle",1.92,Ba.contactShadow,.54);ce.group.position.set(1.2,0,5.2);cn.add(ce.group);const Ri=new fo(Lr,{idle:{url:ss+"life/cat-tabby-idle-strip.webp",frames:6,fps:3.5},walk:{url:ss+"life/cat-tabby-roam-strip.webp",frames:8,fps:8}},"idle",.86,Ba.contactShadow,.28);Ri.group.position.set(2.4,.28,-1.8);cn.add(Ri.group);const Ji=new pf(Lr,{...Lx,portraitUrl:ss+"life/player-idle-strip.webp"}),ji=new pf(Lr,{...Dx,portraitUrl:ss+"life/erik-idle-strip.webp"});cn.add(Ji.group);cn.add(ji.group);function c2(){var s,r,o,a;const i=hi;if(Ji.group.visible=i,ji.group.visible=i,(s=Kt.setBodyVisible)==null||s.call(Kt,!i),(r=ce.setBodyVisible)==null||r.call(ce,!i),Pe.setSeatedBodiesHidden(i),!i)return;const t=Pe.getSeatedPositions(),e=t.player??{x:Kt.group.position.x,z:Kt.group.position.z},n=t.erik??{x:ce.group.position.x,z:ce.group.position.z};Ji.placeAt(e.x,e.z,.28),ji.placeAt(n.x,n.z,.28),Ji.setFacingLeft(((o=Kt.getFlipX)==null?void 0:o.call(Kt))??!1),ji.setFacingLeft(((a=ce.getFlipX)==null?void 0:a.call(ce))??!1),Ji.update(Dn),ji.update(Dn)}const Ui=new Tt(new vo(.18,.34,24),new Be({color:16770227,transparent:!0,opacity:0,side:En,depthWrite:!1}));Ui.rotation.x=-Math.PI/2;Ui.visible=!1;cn.add(Ui);let Jr=99;function h2(i,t,e){Ui.position.set(i,t+.04,e),Ui.scale.setScalar(.5),Ui.visible=!0,Jr=0}const xa=[],d2=new li(.12,0);function u2(i){const t=[16768931,15906155,16774624,14187594];for(let e=0;e<16;e++){const n=new Tt(d2,new Be({color:t[e%t.length],transparent:!0,opacity:.9})),s=e/16*Math.PI*2+Math.random()*.4,r=1.4+Math.random()*2.1;n.position.copy(i).add(new I((Math.random()-.5)*1.6,.2,(Math.random()-.5)*1.6)),cn.add(n),xa.push({mesh:n,vel:new I(Math.cos(s)*r,1.8+Math.random()*1.8,Math.sin(s)*r),life:0,maxLife:.65+Math.random()*.35})}}const za=260,Ma=new Float32Array(za*3),Af=new Float32Array(za);for(let i=0;i<za;i++)Ma[i*3]=(Math.random()-.5)*32,Ma[i*3+1]=Math.random()*14,Ma[i*3+2]=(Math.random()-.5)*28,Af[i]=1.1+Math.random()*1.3;const _h=new nn;_h.setAttribute("position",new Un(Ma,3));const vh=new Oc(_h,new Aa({color:16251903,size:.22,transparent:!0,opacity:.85,depthWrite:!1}));vh.visible=!1;cn.add(vh);let Ss=!1,qn=!1,hi=!1,Nl=!1,Pn=0,Fl=0;const tn=new e2,pr=tn.get(),Ce={kitchen:pr.zoneTiers.kitchen,workshop:pr.zoneTiers.workshop,bedroom:pr.zoneTiers.bedroom,yard:pr.zoneTiers.yard},Wc=["Base","T1","T2"],f2={kitchen:"Kitchen",workshop:"Workshop",bedroom:"Bedroom & Radio",yard:"Yard"},Ol=document.getElementById("toast"),Rf=document.getElementById("hint"),jr=document.getElementById("btn-action");let mu=0;function ke(i){Ol.textContent=i,Ol.classList.add("show"),Rf.classList.add("faded"),window.clearTimeout(mu),mu=window.setTimeout(()=>Ol.classList.remove("show"),2e3)}function Cf(){document.querySelectorAll(".upg-btn").forEach(i=>{const t=i.dataset.zone,e=Ce[t];Pe.setZoneTier(t,e),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=Wc[e])})}const ka=new r2(tn,{onAdvanceDay:()=>{const{summary:i}=tn.advanceDay(qn);ke(i)},onResetState:()=>{tn.reset();const i=tn.get();for(const t of["kitchen","workshop","bedroom","yard"])Ce[t]=i.zoneTiers[t];Ci=!1,di=!1,Pe.setMealServed(!1),Cf(),ke("Testdata nollställd (Dag 1)")}}),Xc=new o2(i=>{yh(i)});Cf();Pe.setMealServed(pr.tableMealServed);document.querySelectorAll(".upg-btn").forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.zone,e=(Ce[t]+1)%3;if(!tn.payUpgradeIfEnabled(t,e)){ke("För lite resurser (slå på Gratis i testläge i Bas-fliken)");return}Ce[t]=e,tn.setZoneTier(t,e),Pe.setZoneTier(t,e),xt&&xt.zone===t&&e<xt.minTier&&(Fe.releaseByOccupant("player"),xt=null,Kt.setAnim("idle")),He&&He.zone===t&&e<He.minTier&&(He=null),ue&&ue.zone===t&&e<ue.minTier&&(Fe.releaseByOccupant("erik"),ue=null,ce.setAnim("idle")),Ne&&Ne.zone===t&&e<Ne.minTier&&(Ne=null),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=Wc[e]),u2(Pe.zoneCenters[t]),ke(`${f2[t]} → ${Wc[e]}`)})});const Bl=document.getElementById("btn-night"),zl=document.getElementById("btn-snow"),kl=document.getElementById("btn-cam");Bl.addEventListener("click",()=>{Ss=!Ss,Bl.setAttribute("aria-pressed",String(Ss)),Bl.innerHTML=Ss?'<span class="ico">☾</span><span class="lbl">Night</span>':'<span class="ico">☀</span><span class="lbl">Day</span>',ke(Ss?"Night · Warm lanterns lit":"Swedish afternoon sun")});zl.addEventListener("click",()=>{qn=!qn,zl.setAttribute("aria-pressed",String(qn)),zl.innerHTML=qn?'<span class="ico">❄</span><span class="lbl">Winter</span>':'<span class="ico">❄</span><span class="lbl">Summer</span>',Pe.setSnow(qn),vh.visible=qn,ke(qn?"Winter snow settled":"Summer meadow restored")});kl.addEventListener("click",()=>{hi=!hi,kl.setAttribute("aria-pressed",String(hi)),kl.innerHTML=hi?'<span class="ico">◎</span><span class="lbl">Tactical</span>':'<span class="ico">⌂</span><span class="lbl">Base Cam</span>',Pe.tacticalGroup.visible=hi,ke(hi?"Tactical Cam · Sight cone & cover":"Base Cam · 2.5D cutaway")});let Ai=[],He=null,xt=null;const gu=3.6;let vn="none",bs=0,Ci=pr.tableMealServed,di=!1,Ts=0;const p2=2.8;let xn="none",mr=0,Qn="wood",Hl="wood",qr=0;const Da=[{x:1.4,z:5.2},{x:-2.2,z:4.5},{x:6.2,z:4.6},{x:-4.2,z:4.2}],m2=["workbench","well","utekok"],g2=.72,_2=2.5;let Yn=[],Ne=null,ue=null,Yi=1.6,xr=0;function xh(i){((ue==null?void 0:ue.id)===i||(Ne==null?void 0:Ne.id)===i)&&(Fe.releaseByOccupant("erik"),ue=null,Ne=null,xr=(xr+1)%Da.length,Yn=Ki({x:ce.group.position.x,z:ce.group.position.z},Da[xr]),Yi=2.6)}function Mh(i,t){let e=null,n=1/0;for(const s of yf){const r=Fe.get(s);if(!r)continue;const o=t!=="player"&&((xt==null?void 0:xt.id)===s||(He==null?void 0:He.id)===s),a=t!=="erik"&&((ue==null?void 0:ue.id)===s||(Ne==null?void 0:Ne.id)===s);if(o||a)continue;const l=Math.hypot(i.x-r.standPos.x,i.z-r.standPos.z);l<n&&(n=l,e=r)}return e}function v2(){return Bn(ue==null?void 0:ue.id)||Bn(Ne==null?void 0:Ne.id)}function x2(){const i=Mh({x:ce.group.position.x,z:ce.group.position.z},"erik");i&&(Fe.releaseByOccupant("erik"),ue=null,Ne=i,Yn=Ki({x:ce.group.position.x,z:ce.group.position.z},i.standPos))}function Pf(){if(tn.get().tableMealServed||Ci)return ke("Mat står redan på bordet — ät upp den först!"),!1;const i=Fe.get("counter");return i?(vn="chop",bs=0,oi(i.standPos,i,!0),ke("Går till bänken för att laga mat..."),!0):!1}function Lf(i){Qn=i,Xc.setSelected(i)}function yh(i){i&&Sf(i)&&Lf(i);const t=Fe.get("workbench");return t?Ce[t.zone]<t.minTier?(oi(t.standPos,null),ke(t.coldMessage),!1):(xn="craft",mr=0,oi(t.standPos,t,!1,!0),ke(fr[Qn].startToast),!0):!1}function Sh(){return Ci||tn.get().tableMealServed}function M2(){if(!Sh())return!1;if(di)return!0;let i=Mh({x:Kt.group.position.x,z:Kt.group.position.z},"player");if(!i){if(i=Fe.get("table_seat_left")??null,!i)return!1;xh(i.id)}return oi(i.standPos,i),di=!0,Ts=0,ke("Sätter sig och äter varm gryta"),!0}function y2(){if(di=!1,Ts=0,Sh()){const i=v2();tn.eatTableMeal("player",!i),i||(Ci=!1,Pe.setMealServed(!1)),ke("Mätt & varm (+Hunger, +Energi)")}Fe.releaseByOccupant("player"),xt=null,Kt.setAnim("idle")}function oi(i,t=null,e=!1,n=!1){di=!1,Ts=0,e||(vn="none",bs=0),n||(xn="none",mr=0),Fe.releaseByOccupant("player"),xt=null,He=t,t&&xh(t.id);const s=(t==null?void 0:t.id)==="counter"||(t==null?void 0:t.id)==="stove";Ai=Ki({x:Kt.group.position.x,z:Kt.group.position.z},i,s);const r=xo(i)==="yard"?0:.28;h2(i.x,r,i.z),Rf.classList.add("faded")}function bh(i){if(i==="counter"||i==="stove")return Pf();if(i==="workbench")return yh();if((i==="table_serve"||Bn(i))&&Sh())return M2();const t=Fe.get(i);return t?Ce[t.zone]<t.minTier?(oi(t.standPos,null),ke(t.coldMessage),!1):(oi(t.standPos,t),ke(`Walking to ${t.label}`),!0):!1}let ti=null;jr.addEventListener("click",()=>{ti&&bh(ti.id)});const _u=[{x:-3.2,z:-.7},{x:4.1,z:-1.7},{x:1.8,z:.8},{x:-1.4,z:3.9}];let Gl=[],Vl=1.6,Wl=0;function vu(){const i=(xt==null?void 0:xt.id)??(He==null?void 0:He.id);return i==="counter"||i==="stove"}function Xl(i,t,e,n,s=!1){if(t.length===0)return!1;const r=t[0],o=r.x-i.group.position.x,a=r.z-i.group.position.z,l=Math.hypot(o,a);Math.abs(o)>.04&&i.setFlipX(o<0),l<=e*n+.04?(i.group.position.x=r.x,i.group.position.z=r.z,t.shift()):(i.group.position.x+=o/l*e*n,i.group.position.z+=a/l*e*n);const c=Pa({x:i.group.position.x,z:i.group.position.z},s);i.group.position.x=c.x,i.group.position.z=c.z;const h=xo(c)==="yard"?0:.28;return i.group.position.y+=(h-i.group.position.y)*Math.min(1,n*12),t.length>0}const Di=new I(0,.4,.3);let Ar=window.innerWidth<520?1.38:.96;function Yc(){Di.x=Math.max(-7.5,Math.min(7.5,Di.x)),Di.z=Math.max(-5,Math.min(6.5,Di.z)),Ar=Math.max(.68,Math.min(1.9,Ar))}function Df(i){Fl+=((hi?1:0)-Fl)*Math.min(1,i*5.5);const e=new I(0,14.5,16.5),n=new I(0,22,6.2),s=e.lerp(n,Fl).multiplyScalar(Ar);Dn.position.copy(Di).add(s),Dn.lookAt(Di.x,.2,Di.z)}const Yl=new Xm,ql=new Bt,si=new Map;let Rs=null,As=null,po=!1,Mr=0;function S2(i,t){const e=Fi.getBoundingClientRect();ql.x=(i-e.left)/e.width*2-1,ql.y=-((t-e.top)/e.height)*2+1,Yl.setFromCamera(ql,Dn);const n=[];for(const o of Fe.all())for(const a of o.hitMeshes){let l=!0,c=a;for(;c;){if(!c.visible){l=!1;break}c=c.parent}l&&n.push(a)}const s=Yl.intersectObjects(n,!1);if(s.length>0){const o=s[0].object.userData.station;if(Fe.get(o)){bh(o);return}}const r=Yl.intersectObjects(Pe.walkableMeshes,!1);if(r.length>0){const o=r[0].point;oi({x:o.x,z:o.z},null)}}Fi.addEventListener("pointerdown",i=>{if(!ka.isDrawerOpen()){if(Fi.setPointerCapture(i.pointerId),si.set(i.pointerId,{x:i.clientX,y:i.clientY}),si.size===1)Rs={x:i.clientX,y:i.clientY},As={x:i.clientX,y:i.clientY},po=!1;else if(si.size===2){const t=[...si.values()];Mr=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y),po=!0}}});Fi.addEventListener("pointermove",i=>{if(si.has(i.pointerId)){if(si.set(i.pointerId,{x:i.clientX,y:i.clientY}),si.size===2){const t=[...si.values()],e=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y);Mr>0&&(Ar*=Mr/Math.max(10,e),Yc()),Mr=e;return}if(Rs&&As){if(Math.hypot(i.clientX-Rs.x,i.clientY-Rs.y)>9&&(po=!0),po){const e=i.clientX-As.x,n=i.clientY-As.y,s=.024*Ar;Di.x-=e*s,Di.z-=n*s,Yc()}As={x:i.clientX,y:i.clientY}}}});Fi.addEventListener("pointerup",i=>{si.delete(i.pointerId),si.size===0&&(!po&&Rs&&S2(i.clientX,i.clientY),Rs=null,As=null,Mr=0)});Fi.addEventListener("pointercancel",i=>{si.delete(i.pointerId),Rs=null,As=null,Mr=0});Fi.addEventListener("wheel",i=>{i.preventDefault(),Ar*=i.deltaY>0?1.07:.93,Yc()},{passive:!1});window.addEventListener("resize",()=>{Dn.aspect=window.innerWidth/window.innerHeight,Dn.updateProjectionMatrix(),Oi.setSize(window.innerWidth,window.innerHeight)});const b2={0:new Zt(11708828),1:new Zt(14143166),2:new Zt(15590095)},E2={0:new Zt(4871531),1:new Zt(6581373),2:new Zt(8156786)},w2=new Zt(16578282),T2=new Zt(14542576),A2=new Zt(6190745),R2=new Zt(16754773),C2=new Zt(16743994),Zl=new Zt,xu=new Zt;function If(i,t,e){const n=xo({x:i,z:t});if(n==="yard")Zl.copy(qn?T2:w2).lerp(A2,Pn);else{const o=Ce[n];Zl.copy(b2[o]).lerp(E2[o],Pn)}let s=0,r=!1;for(const o of Pe.warmLights){if(o.light.intensity<=.05||o.light.parent&&!o.light.parent.visible||o.zone==="yard"!==(n==="yard"))continue;const l=i-o.light.position.x,c=t-o.light.position.z,h=l*l+c*c,d=Math.max(3.2,o.light.distance*.85);if(h<d*d){const f=Math.sqrt(h),_=Math.pow(1-f/d,1.5)*Math.min(1,o.light.intensity/3);o.zone==="kitchen"&&Ce.kitchen===0&&_>s&&(r=!0),s=Math.min(.78,s+_*(.42+Pn*.36))}}if(e.copy(Zl),s>.01){const o=r?C2:R2;e.lerp(o,s*.55),e.r=Math.min(1.08,e.r+s*.22),e.g=Math.min(1.02,e.g+s*.13),e.b=Math.min(.96,e.b+s*.04)}return n==="yard"?qi.lerp(.78,.42,Pn):qi.lerp(.72,.48,Pn)}function P2(i,t){return If(i.x,i.z,t)}function $l(i,t){const e=If(i.group.position.x,i.group.position.z,xu);i.setLighting(xu,e,t)}let Mu=performance.now(),gs=0;const Kl=new Zt;function Uf(i){var F,D;requestAnimationFrame(Uf);const t=Math.min(.05,(i-Mu)/1e3);Mu=i,gs+=t,Df(t),Pn+=((Ss?1:0)-Pn)*Math.min(1,t*3.8);const n=qn?a2:wf;Kl.copy(n).lerp(l2,Pn),cn.background.copy(Kl),cn.fog.color.copy(Kl),Hn.intensity=qi.lerp(qn?1.45:1.55,.14,Pn),Hn.color.setRGB(qi.lerp(1,.48,Pn),qi.lerp(.9,.58,Pn),qi.lerp(.75,.85,Pn)),Tf.intensity=qi.lerp(.92,.21,Pn),Pe.setNight(Pn);const s=Fe.getActiveStationIds();Pe.setActiveStations(s);const r=s.has("stove"),o=s.has("workbench"),a=s.has("utekok");for(const T of Pe.warmLights){const w=(!T.light.parent||T.light.parent.visible)&&Ce[T.zone]>=T.minTier,b=1+Math.sin(gs*7.5+T.light.position.x*2)*T.flicker*.25+Math.sin(gs*13.2)*T.flicker*.12,N=T.zone==="kitchen"?Ce.kitchen===0?.48:Ce.kitchen===1?.54:.6:T.zone==="workshop"&&o?.55:.18,$=qi.lerp(N,1.35,Pn);let Y=1;T.zone==="kitchen"&&r&&(Y=Ce.kitchen===0?1.48:1.25),T.zone==="workshop"&&o&&(Y=1.38),T.zone==="yard"&&a&&T.light.position.x<-5&&(Y=1.32),T.light.intensity=w?T.baseIntensity*$*b*Y:0}const l=xn==="carry_store";if(Xl(Kt,Ai,l?gu*g2:gu,t,vu()))Kt.setAnim(l?"carry_box":vn==="carry_serve"?"carry":"walk");else if(He)if(Ce[He.zone]>=He.minTier)if(xh(He.id),Fe.reserve(He.id,"player"),xt=He,He=null,Kt.setFlipX(lu(xt)),Kt.setAnim(ca(xt.verb,fu,{tier:Ce[xt.zone],anchor:xt,craftCategory:Qn})),ke(xt.id==="workbench"?fr[Qn].workToast:xt.activeToast(Ce[xt.zone])),vn==="chop"&&xt.id==="counter")bs=3.4;else if(vn==="cook"&&xt.id==="stove")bs=3.8;else if(di&&Bn(xt.id))Ts=p2,Kt.setAnim("eat");else if(vn==="carry_serve"&&xt.id==="table_serve"){const T=tn.completeMealCook(Ce.kitchen);Ci=!0,Pe.setMealServed(!0);const P=T.leveledUp?" · Matlagning NIVA UPP!":"";ke(`Mat serverad! +${T.yieldMeals} Måltid (+28 XP)${P}`),x2(),vn="served_pause",bs=1.1}else if(xn==="craft"&&xt.id==="workbench")mr=3.6;else if(xn==="carry_store"&&xt.id==="hall_storage"){const T=tn.completeWorkbenchCraft("player",Ce.workshop);Pe.setCraftStored(!1),Kt.setAnim("place_box");const P=T.unlockedGear?` · Ny: ${T.unlockedGear}!`:"";ke(`${fr[Qn].doneToast} +${T.virkeGain} Virke (+${fr[Qn].xp} XP)${P}`),xn="stored_pause",mr=_2}else(xt.id==="well"||xt.id==="radio"||xt.id==="bed"||xt.id==="utekok")&&(qr=2.8);else ke(He.coldMessage),He=null,xt=null,vn="none",Kt.setAnim("idle");else if(xt)if(Ce[xt.zone]>=xt.minTier){if(xn==="stored_pause"&&xt.id==="hall_storage"?Kt.setAnim("place_box"):Kt.setAnim(di&&Bn(xt.id)?"eat":ca(xt.verb,fu,{tier:Ce[xt.zone],anchor:xt,craftCategory:Qn})),di&&Bn(xt.id)&&(Ts-=t,Ts<=0&&y2()),qr>0&&(qr-=t,qr<=0&&xt)){const T=xt.id;if(T==="workbench"){const P=tn.completeWorkbenchCraft("player",Ce.workshop),w=P.unlockedGear?` · Ny: ${P.unlockedGear}!`:"";ke(`+${P.virkeGain} Virke (+24 Snickeri XP)${w}`)}else if(T==="well"){const P=tn.completeWellDraw("player",Ce.yard);ke(`+${P.waterGain} Vatten (+18 Överlevnad XP)`)}else if(T==="radio"){const P=tn.completeRadioScan("player");ke(`Radiosignal #${P.signals} mottagen! (+25 Överlevnad XP)`)}else if(T==="bed")tn.completeBedRest("player",Ce.bedroom),ke("Utvilad! +Energi & +Värme");else if(T==="utekok"){const P=tn.completeMealCook(Ce.yard);ke(`Utekök klart! +${P.yieldMeals} Måltider (+28 XP)`)}qr=4.2}if(vn!=="none"&&(bs-=t,bs<=0))if(vn==="chop"){const T=Fe.get("stove");T&&(vn="cook",oi(T.standPos,T,!0))}else if(vn==="cook"){const T=Fe.get("table_serve");T&&(vn="carry_serve",oi(T.standPos,T,!0),ke("Carrying hot stew to the kitchen table..."))}else vn==="served_pause"&&(Fe.releaseByOccupant("player"),xt=null,vn="none",Kt.setAnim("idle"));if(xn!=="none"&&(mr-=t,mr<=0))if(xn==="craft"){const T=Fe.get("hall_storage");T&&(xn="carry_store",oi(T.standPos,T,!1,!0),ke(fr[Qn].carryToast))}else xn==="stored_pause"&&(Pe.setCraftStored(!0),Fe.releaseByOccupant("player"),xt=null,xn="none",Kt.setAnim("idle"))}else Fe.releaseByOccupant("player"),xt=null,vn="none",Kt.setAnim("idle");else Kt.setAnim("idle");{const T=Fe.get("workbench"),P=!!T&&Ce[T.zone]>=T.minTier,w=(xt==null?void 0:xt.id)==="workbench"||(He==null?void 0:He.id)==="workbench",b=(ue==null?void 0:ue.id)==="workbench",N=(ti==null?void 0:ti.id)==="workbench",$=P&&!ka.isDrawerOpen()&&(N||w||xn==="craft");Xc.setVisible($);const Y=w||xn==="craft"?Qn:b?Hl:Qn,nt=(xt==null?void 0:xt.id)==="workbench"||(ue==null?void 0:ue.id)==="workbench";Pe.setCraftCategoryProps(Y,P&&nt),Pe.setWorkbenchCrafting(P&&nt),Fe.setCraftCategory(Y)}let h=null,d=2.45;for(const T of Fe.all()){if(Bn(T.id)||T.id==="table_serve"||Ce[T.zone]<T.minTier)continue;const P=Math.hypot(Kt.group.position.x-T.standPos.x,Kt.group.position.z-T.standPos.z);P<d&&(d=P,h=T)}if(ti=h,ti&&!xt?((ti.id==="counter"||ti.id==="stove")&&(tn.get().tableMealServed||Ci)?jr.textContent="Mat står på bordet":jr.textContent=ti.actionLabel(Ce[ti.zone]),jr.classList.remove("hidden")):jr.classList.add("hidden"),Yn.length>0){const T=Bn(Ne==null?void 0:Ne.id)?2.85:1.85;Xl(ce,Yn,T,t),ce.setAnim("walk")}else if(Ne)if(Bn(Ne.id)&&((xt==null?void 0:xt.id)===Ne.id||(He==null?void 0:He.id)===Ne.id)){const T=Mh({x:ce.group.position.x,z:ce.group.position.z},"erik");T?(Ne=T,Yn=Ki({x:ce.group.position.x,z:ce.group.position.z},T.standPos)):(Ne=null,Yi=1.5)}else Ce[Ne.zone]>=Ne.minTier&&Fe.reserve(Ne.id,"erik")?(ue=Ne,Ne=null,ce.setFlipX(lu(ue)),ce.setAnim(ca(ue.verb,pu,{tier:Ce[ue.zone],anchor:ue,craftCategory:Hl})),Bn(ue.id)?(Yi=9.5,ke("Erik sat down to enjoy the warm stew!")):Yi=5.5+Math.random()*2.5):(Ne=null,Yi=1.2);else if(ce.setAnim(ue?ca(ue.verb,pu,{tier:Ce[ue.zone],anchor:ue,craftCategory:Hl}):"idle"),Yi-=t,Yi<=0){if(ue){if(Bn(ue.id)&&(Ci||tn.get().tableMealServed)){const P=di||Bn(xt==null?void 0:xt.id)||Bn(He==null?void 0:He.id),w=tn.eatTableMeal("erik",!P);P||(Ci=!1,Pe.setMealServed(!1)),ke(`Erik åt upp grytan! +${w.hungerGain} Hunger, +${w.humorGain} Humör`)}else if(ue.id==="workbench"){const P=tn.completeWorkbenchCraft("erik",Ce.workshop);ke(`Erik snickrade: +${P.virkeGain} Virke`)}else if(ue.id==="well"){const P=tn.completeWellDraw("erik",Ce.yard);ke(`Erik hämtade vatten: +${P.waterGain} Vatten`)}Fe.releaseByOccupant("erik"),ue=null}const T=Math.random()<.72?Fe.pickNpcAnchor("erik",Ce,m2):null;T?(Ne=T,Yn=Ki({x:ce.group.position.x,z:ce.group.position.z},T.standPos)):(xr=(xr+1)%Da.length,Yn=Ki({x:ce.group.position.x,z:ce.group.position.z},Da[xr]),Yi=3+Math.random()*2.2)}xn==="stored_pause"&&(xt==null?void 0:xt.id)==="hall_storage"?(Kt.setAnim("place_box"),Kt.setPlaybackRate(1),Kt.getFrame()>=3&&Pe.setCraftStored(!0)):Kt.setPlaybackRate(1),Pe.setStationOccupied("workbench",null);let f=!1,m=!1;for(const T of yf){const P=(xt==null?void 0:xt.id)===T&&Ai.length===0?{occupant:"player",variant:"eat"}:(ue==null?void 0:ue.id)===T&&Yn.length===0?{occupant:"erik",variant:"eat"}:null;Pe.setStationOccupied(T,P),(P==null?void 0:P.occupant)==="player"&&(f=!0),(P==null?void 0:P.occupant)==="erik"&&(m=!0)}Kt.group.visible=!f,ce.group.visible=!m;const _=Ai.length===0&&xt?Pe.getWorktopSurface(xt.id):null,x=Yn.length===0&&ue?Pe.getWorktopSurface(ue.id):null,g=(xt==null?void 0:xt.id)==="workbench"&&Ai.length===0,p=(ue==null?void 0:ue.id)==="workbench"&&Yn.length===0,R=xn==="stored_pause"&&(xt==null?void 0:xt.id)==="hall_storage"&&Ai.length===0,A=((xt==null?void 0:xt.id)==="counter"||(xt==null?void 0:xt.id)==="stove")&&Ai.length===0;ou(Kt,g||R||A),ou(ce,p),_&&(g||R||(xt==null?void 0:xt.id)==="counter"||(xt==null?void 0:xt.id)==="stove")&&(Kt.group.position.x=_.standPos.x,Kt.group.position.z=_.standPos.z,Kt.setFlipX(_.facingFlipX)),x&&p&&(ce.group.position.x=x.standPos.x,ce.group.position.z=x.standPos.z,ce.setFlipX(x.facingFlipX));{const T=Kt.group.position,P=ce.group.position,w=P.x-T.x,b=P.z-T.z,N=Math.hypot(w,b);if(N>.001&&N<.72&&Ai.length===0&&Yn.length===0){const nt=(.72-N)*.5,ct=w/N,st=b/N;ue?xt||(T.x-=ct*nt,T.z-=st*nt):(P.x+=ct*nt,P.z+=st*nt)}const $=Pa({x:T.x,z:T.z},vu());T.x=$.x,T.z=$.z;const Y=Pa({x:P.x,z:P.z});P.x=Y.x,P.z=Y.z}if(!f&&Ai.length===0&&(xt==null?void 0:xt.id)==="bed"?(Kt.setAnim("sleep"),Pe.applyBedRest(Kt,!0),Nl=!0):Nl&&(Pe.applyBedRest(Kt,!1),Nl=!1,Kt.group.position.y=xo({x:Kt.group.position.x,z:Kt.group.position.z})==="yard"?0:.28,Kt.getAnim()==="sleep"&&Kt.setAnim("idle")),Gl.length>0?(Xl(Ri,Gl,1.45,t),Ri.setAnim("walk")):(Ri.setAnim("idle"),Vl-=t,Vl<=0&&(Wl=(Wl+1)%_u.length,Gl=Ki({x:Ri.group.position.x,z:Ri.group.position.z},_u[Wl]),Vl=2.8+Math.random()*3)),$l(Kt,t),$l(ce,t),$l(Ri,t),Kt.update(t,Dn),ce.update(t,Dn),Ri.update(t,Dn),Pe.updateStationStates(t,Dn,P2),Pe.updateProps(gs,Dn),Fe.update(t,gs,Ce),window.__hd2dState={playerAnim:Kt.getAnim(),playerFrame:Kt.getFrame(),playerPos:{x:+Kt.group.position.x.toFixed(2),z:+Kt.group.position.z.toFixed(2)},playerWallViolation:hu({x:Kt.group.position.x,z:Kt.group.position.z}),erikPos:{x:+ce.group.position.x.toFixed(2),z:+ce.group.position.z.toFixed(2)},erikWallViolation:hu({x:ce.group.position.x,z:ce.group.position.z}),zoneTiers:{...Ce},isNight:Ss,workingStation:(xt==null?void 0:xt.id)??null,erikStation:(ue==null?void 0:ue.id)??null,erikAnim:ce.getAnim(),mealStep:vn,mealServed:Ci,playerEatingMeal:di,playerEatTimer:+Ts.toFixed(2),workshopStep:xn,craftCategory:Qn,craftPickerVisible:Xc.isVisible(),activeStations:[...s],stationStates:Pe.getStationStates(),playerVisible:Kt.group.visible,erikVisible:ce.group.visible,isTactical:hi,playerIconVisible:Ji.group.visible,erikIconVisible:ji.group.visible,playerBodyVisible:Kt.group.visible&&(((F=Kt.isBodyVisible)==null?void 0:F.call(Kt))??!0),erikBodyVisible:ce.group.visible&&(((D=ce.isBodyVisible)==null?void 0:D.call(ce))??!0),playerIconPos:{x:+Ji.group.position.x.toFixed(2),z:+Ji.group.position.z.toFixed(2)},erikIconPos:{x:+ji.group.position.x.toFixed(2),z:+ji.group.position.z.toFixed(2)},surfaces:Pe.getSurfacesSummary()},hi&&(Pe.sightConePivot.rotation.y=Math.PI*.85+Math.sin(gs*.75)*.52),Jr<.55){Jr+=t;const T=Jr/.55;Ui.scale.setScalar(.6+T*1.45),Ui.material.opacity=(1-T)*.85,Jr>=.55&&(Ui.visible=!1)}for(let T=xa.length-1;T>=0;T--){const P=xa[T];if(P.life+=t,P.life>=P.maxLife){cn.remove(P.mesh),P.mesh.material.dispose(),xa.splice(T,1);continue}P.vel.y-=4.2*t,P.mesh.position.addScaledVector(P.vel,t);const w=P.life/P.maxLife;P.mesh.scale.setScalar(1-w*.7),P.mesh.material.opacity=(1-w)*.9}if(qn){const T=_h.attributes.position;for(let P=0;P<za;P++){let w=T.getY(P)-Af[P]*t,b=T.getX(P)+Math.sin(gs*1.2+P)*.35*t;w<.1&&(w=13.5,b=(Math.random()-.5)*32),T.setXY(P,b,w)}T.needsUpdate=!0}c2(),Oi.render(cn,Dn)}window.__hd2dScene=cn;window.__hd2dGoToStation=i=>bh(i);window.__hd2dStartMealFlow=()=>Pf();window.__hd2dProject=(i,t,e)=>{const n=new I(i,t,e).project(Dn),s=Fi.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}};window.__hd2dStartWorkshopFlow=i=>yh(i);window.__hd2dSetCraftCategory=i=>Sf(i)?(Lf(i),!0):!1;window.__hd2dWalkPlayerTo=(i,t)=>oi({x:i,z:t},null);window.__hd2dGameState=()=>tn.get();window.__hd2dOpenSheet=i=>ka.open(i);window.__hd2dCloseSheet=()=>ka.close();window.__hd2dAssignErik=i=>{const t=Fe.get(i);return!t||Ce[t.zone]<t.minTier?!1:(Fe.releaseByOccupant("erik"),ue=null,Ne=t,Yn=Ki({x:ce.group.position.x,z:ce.group.position.z},t.standPos),!0)};Df(1);requestAnimationFrame(Uf);
