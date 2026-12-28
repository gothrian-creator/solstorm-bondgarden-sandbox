var Bp=Object.defineProperty;var zp=(i,t,e)=>t in i?Bp(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var ie=(i,t,e)=>zp(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const th="175",kp=0,id=1,Hp=2,Iu=1,Uu=2,Ai=3,ns=0,Nn=1,En=2,ts=0,vr=1,wo=2,sd=3,rd=4,Gp=5,ys=100,Vp=101,Wp=102,Xp=103,Yp=104,qp=200,Zp=201,$p=202,Kp=203,rc=204,ac=205,Jp=206,jp=207,Qp=208,t0=209,e0=210,n0=211,i0=212,s0=213,r0=214,oc=0,lc=1,cc=2,br=3,hc=4,dc=5,uc=6,fc=7,Nu=0,a0=1,o0=2,es=0,l0=1,c0=2,h0=3,Fu=4,d0=5,u0=6,f0=7,Ou=300,Er=301,wr=302,pc=303,mc=304,Oo=306,Ds=1e3,si=1001,gc=1002,oi=1003,p0=1004,Ca=1005,gn=1006,il=1007,ws=1008,Fi=1009,Bu=1010,zu=1011,aa=1012,eh=1013,Is=1014,Li=1015,_a=1016,nh=1017,ih=1018,oa=1020,ku=35902,Hu=1021,Gu=1022,ri=1023,Vu=1024,Wu=1025,la=1026,ca=1027,Xu=1028,sh=1029,Yu=1030,rh=1031,ah=1033,go=33776,_o=33777,vo=33778,xo=33779,_c=35840,vc=35841,xc=35842,Mc=35843,yc=36196,Sc=37492,bc=37496,Ec=37808,wc=37809,Tc=37810,Ac=37811,Rc=37812,Cc=37813,Pc=37814,Lc=37815,Dc=37816,Ic=37817,Uc=37818,Nc=37819,Fc=37820,Oc=37821,Mo=36492,Bc=36494,zc=36495,qu=36283,kc=36284,Hc=36285,Gc=36286,m0=3200,g0=3201,Zu=0,_0=1,Ki="",je="srgb",Tr="srgb-linear",To="linear",qe="srgb",Ks=7680,ad=519,v0=512,x0=513,M0=514,$u=515,y0=516,S0=517,b0=518,E0=519,Vc=35044,od="300 es",Di=2e3,Ao=2001;class Pr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ld=1234567;const xr=Math.PI/180,ha=180/Math.PI;function pi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]+"-"+yn[t&255]+yn[t>>8&255]+"-"+yn[t>>16&15|64]+yn[t>>24&255]+"-"+yn[e&63|128]+yn[e>>8&255]+"-"+yn[e>>16&255]+yn[e>>24&255]+yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function oh(i,t){return(i%t+t)%t}function w0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function T0(i,t,e){return i!==t?(e-i)/(t-i):0}function ea(i,t,e){return(1-e)*i+e*t}function A0(i,t,e,n){return ea(i,t,1-Math.exp(-e*n))}function R0(i,t=1){return t-Math.abs(oh(i,t*2)-t)}function C0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function P0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function L0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function D0(i,t){return i+Math.random()*(t-i)}function I0(i){return i*(.5-Math.random())}function U0(i){i!==void 0&&(ld=i);let t=ld+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function N0(i){return i*xr}function F0(i){return i*ha}function O0(i){return(i&i-1)===0&&i!==0}function B0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function z0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function k0(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),f=a((t-n)/2),m=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ii(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Zi={DEG2RAD:xr,RAD2DEG:ha,generateUUID:pi,clamp:Ee,euclideanModulo:oh,mapLinear:w0,inverseLerp:T0,lerp:ea,damp:A0,pingpong:R0,smoothstep:C0,smootherstep:P0,randInt:L0,randFloat:D0,randFloatSpread:I0,seededRandom:U0,degToRad:N0,radToDeg:F0,isPowerOfTwo:O0,ceilPowerOfTwo:B0,floorPowerOfTwo:z0,setQuaternionFromProperEuler:k0,normalize:Ye,denormalize:ii};class zt{constructor(t=0,e=0){zt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xe{constructor(t,e,n,s,r,a,o,l,c){xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],m=n[5],_=n[8],M=s[0],g=s[3],p=s[6],R=s[1],A=s[4],y=s[7],O=s[2],D=s[5],T=s[8];return r[0]=a*M+o*R+l*O,r[3]=a*g+o*A+l*D,r[6]=a*p+o*y+l*T,r[1]=c*M+h*R+d*O,r[4]=c*g+h*A+d*D,r[7]=c*p+h*y+d*T,r[2]=f*M+m*R+_*O,r[5]=f*g+m*A+_*D,r[8]=f*p+m*y+_*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,m=c*r-a*l,_=e*d+n*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return t[0]=d*M,t[1]=(s*c-h*n)*M,t[2]=(o*n-s*a)*M,t[3]=f*M,t[4]=(h*e-s*l)*M,t[5]=(s*r-o*e)*M,t[6]=m*M,t[7]=(n*l-c*e)*M,t[8]=(a*e-n*r)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(sl.makeScale(t,e)),this}rotate(t){return this.premultiply(sl.makeRotation(-t)),this}translate(t,e){return this.premultiply(sl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const sl=new xe;function Ku(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function H0(){const i=da("canvas");return i.style.display="block",i}const cd={};function yo(i){i in cd||(cd[i]=!0,console.warn(i))}function G0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function V0(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function W0(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const hd=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dd=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function X0(){const i={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===qe&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===qe&&(s.r=Mr(s.r),s.g=Mr(s.g),s.b=Mr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?To:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tr]:{primaries:t,whitePoint:n,transfer:To,toXYZ:hd,fromXYZ:dd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:t,whitePoint:n,transfer:qe,toXYZ:hd,fromXYZ:dd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:je}}}),i}const ke=X0();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Js;class Y0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Js===void 0&&(Js=da("canvas")),Js.width=t.width,Js.height=t.height;const s=Js.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Js}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=da("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ui(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ui(e[n]/255)*255):e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let q0=0;class lh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(rl(s[a].image)):r.push(rl(s[a]))}else r=rl(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function rl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Y0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Z0=0;class wn extends Pr{constructor(t=wn.DEFAULT_IMAGE,e=wn.DEFAULT_MAPPING,n=si,s=si,r=gn,a=ws,o=ri,l=Fi,c=wn.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=pi(),this.name="",this.source=new lh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ds:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case gc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ds:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case gc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Ou;wn.DEFAULT_ANISOTROPY=1;class Ze{constructor(t=0,e=0,n=0,s=1){Ze.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],m=l[5],_=l[9],M=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+M)<.1&&Math.abs(_+g)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const A=(c+1)/2,y=(m+1)/2,O=(p+1)/2,D=(h+f)/4,T=(d+M)/4,P=(_+g)/4;return A>y&&A>O?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=D/n,r=T/n):y>O?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=D/s,r=P/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=T/r,s=P/r),this.set(n,s,r,e),this}let R=Math.sqrt((g-_)*(g-_)+(d-M)*(d-M)+(f-h)*(f-h));return Math.abs(R)<.001&&(R=1),this.x=(g-_)/R,this.y=(d-M)/R,this.z=(f-h)/R,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $0 extends Pr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ze(0,0,t,e),this.scissorTest=!1,this.viewport=new Ze(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new wn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new lh(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Us extends $0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ju extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class K0 extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=oi,this.minFilter=oi,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class va{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const f=r[a+0],m=r[a+1],_=r[a+2],M=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=_,t[e+3]=M;return}if(d!==M||l!==f||c!==m||h!==_){let g=1-o;const p=l*f+c*m+h*_+d*M,R=p>=0?1:-1,A=1-p*p;if(A>Number.EPSILON){const O=Math.sqrt(A),D=Math.atan2(O,p*R);g=Math.sin(g*D)/O,o=Math.sin(o*D)/O}const y=o*R;if(l=l*g+f*y,c=c*g+m*y,h=h*g+_*y,d=d*g+M*y,g===1-o){const O=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=O,c*=O,h*=O,d*=O}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],f=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+h*d+l*m-c*f,t[e+1]=l*_+h*f+c*d-o*m,t[e+2]=c*_+h*m+o*f-l*d,t[e+3]=h*_-o*d-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),f=l(n/2),m=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*m*_,this._y=c*m*d-f*h*_,this._z=c*h*_+f*m*d,this._w=c*h*d-f*m*_;break;case"YXZ":this._x=f*h*d+c*m*_,this._y=c*m*d-f*h*_,this._z=c*h*_-f*m*d,this._w=c*h*d+f*m*_;break;case"ZXY":this._x=f*h*d-c*m*_,this._y=c*m*d+f*h*_,this._z=c*h*_+f*m*d,this._w=c*h*d-f*m*_;break;case"ZYX":this._x=f*h*d-c*m*_,this._y=c*m*d+f*h*_,this._z=c*h*_-f*m*d,this._w=c*h*d+f*m*_;break;case"YZX":this._x=f*h*d+c*m*_,this._y=c*m*d+f*h*_,this._z=c*h*_-f*m*d,this._w=c*h*d-f*m*_;break;case"XZY":this._x=f*h*d-c*m*_,this._y=c*m*d-f*h*_,this._z=c*h*_+f*m*d,this._w=c*h*d+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>d){const m=2*Math.sqrt(1+n-o-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){const m=2*Math.sqrt(1+o-n-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+d-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ud.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ud.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Ee(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return al.copy(this).projectOnVector(t),this.sub(al)}reflect(t){return this.sub(al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const al=new I,ud=new va;class Lr{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(t.matrixWorld),this.union(Pa)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zr),La.subVectors(this.max,zr),js.subVectors(t.a,zr),Qs.subVectors(t.b,zr),tr.subVectors(t.c,zr),ki.subVectors(Qs,js),Hi.subVectors(tr,Qs),ds.subVectors(js,tr);let e=[0,-ki.z,ki.y,0,-Hi.z,Hi.y,0,-ds.z,ds.y,ki.z,0,-ki.x,Hi.z,0,-Hi.x,ds.z,0,-ds.x,-ki.y,ki.x,0,-Hi.y,Hi.x,0,-ds.y,ds.x,0];return!ol(e,js,Qs,tr,La)||(e=[1,0,0,0,1,0,0,0,1],!ol(e,js,Qs,tr,La))?!1:(Da.crossVectors(ki,Hi),e=[Da.x,Da.y,Da.z],ol(e,js,Qs,tr,La))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Si=[new I,new I,new I,new I,new I,new I,new I,new I],Jn=new I,Pa=new Lr,js=new I,Qs=new I,tr=new I,ki=new I,Hi=new I,ds=new I,zr=new I,La=new I,Da=new I,us=new I;function ol(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){us.fromArray(i,r);const o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=t.dot(us),c=e.dot(us),h=n.dot(us);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const J0=new Lr,kr=new I,ll=new I;class xa{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):J0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);const e=kr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ll.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(ll)),this.expandByPoint(kr.copy(t.center).sub(ll))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bi=new I,cl=new I,Ia=new I,Gi=new I,hl=new I,Ua=new I,dl=new I;class Bo{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){cl.copy(t).add(e).multiplyScalar(.5),Ia.copy(e).sub(t).normalize(),Gi.copy(this.origin).sub(cl);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Ia),o=Gi.dot(this.direction),l=-Gi.dot(Ia),c=Gi.lengthSq(),h=Math.abs(1-a*a);let d,f,m,_;if(h>0)if(d=a*l-o,f=a*o-l,_=r*h,d>=0)if(f>=-_)if(f<=_){const M=1/h;d*=M,f*=M,m=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(cl).addScaledVector(Ia,f),m}intersectSphere(t,e){bi.subVectors(t.center,this.origin);const n=bi.dot(this.direction),s=bi.dot(bi)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,n,s,r){hl.subVectors(e,t),Ua.subVectors(n,t),dl.crossVectors(hl,Ua);let a=this.direction.dot(dl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gi.subVectors(this.origin,t);const l=o*this.direction.dot(Ua.crossVectors(Gi,Ua));if(l<0)return null;const c=o*this.direction.dot(hl.cross(Gi));if(c<0||l+c>a)return null;const h=-o*Gi.dot(dl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $e{constructor(t,e,n,s,r,a,o,l,c,h,d,f,m,_,M,g){$e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,f,m,_,M,g)}set(t,e,n,s,r,a,o,l,c,h,d,f,m,_,M,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=m,p[7]=_,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $e().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/er.setFromMatrixColumn(t,0).length(),r=1/er.setFromMatrixColumn(t,1).length(),a=1/er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=a*h,m=a*d,_=o*h,M=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+_*c,e[5]=f-M*c,e[9]=-o*l,e[2]=M-f*c,e[6]=_+m*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,m=l*d,_=c*h,M=c*d;e[0]=f+M*o,e[4]=_*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-_,e[6]=M+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,m=l*d,_=c*h,M=c*d;e[0]=f-M*o,e[4]=-a*d,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*h,e[9]=M-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,m=a*d,_=o*h,M=o*d;e[0]=l*h,e[4]=_*c-m,e[8]=f*c+M,e[1]=l*d,e[5]=M*c+f,e[9]=m*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,m=a*c,_=o*l,M=o*c;e[0]=l*h,e[4]=M-f*d,e[8]=_*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=m*d+_,e[10]=f-M*d}else if(t.order==="XZY"){const f=a*l,m=a*c,_=o*l,M=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+M,e[5]=a*h,e[9]=m*d-_,e[2]=_*d-m,e[6]=o*h,e[10]=M*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(j0,t,Q0)}lookAt(t,e,n){const s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),Vi.crossVectors(n,On),Vi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Vi.crossVectors(n,On)),Vi.normalize(),Na.crossVectors(On,Vi),s[0]=Vi.x,s[4]=Na.x,s[8]=On.x,s[1]=Vi.y,s[5]=Na.y,s[9]=On.y,s[2]=Vi.z,s[6]=Na.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],m=n[13],_=n[2],M=n[6],g=n[10],p=n[14],R=n[3],A=n[7],y=n[11],O=n[15],D=s[0],T=s[4],P=s[8],w=s[12],b=s[1],F=s[5],Z=s[9],X=s[13],nt=s[2],lt=s[6],st=s[10],ft=s[14],et=s[3],Ct=s[7],Ht=s[11],ee=s[15];return r[0]=a*D+o*b+l*nt+c*et,r[4]=a*T+o*F+l*lt+c*Ct,r[8]=a*P+o*Z+l*st+c*Ht,r[12]=a*w+o*X+l*ft+c*ee,r[1]=h*D+d*b+f*nt+m*et,r[5]=h*T+d*F+f*lt+m*Ct,r[9]=h*P+d*Z+f*st+m*Ht,r[13]=h*w+d*X+f*ft+m*ee,r[2]=_*D+M*b+g*nt+p*et,r[6]=_*T+M*F+g*lt+p*Ct,r[10]=_*P+M*Z+g*st+p*Ht,r[14]=_*w+M*X+g*ft+p*ee,r[3]=R*D+A*b+y*nt+O*et,r[7]=R*T+A*F+y*lt+O*Ct,r[11]=R*P+A*Z+y*st+O*Ht,r[15]=R*w+A*X+y*ft+O*ee,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],m=t[14],_=t[3],M=t[7],g=t[11],p=t[15];return _*(+r*l*d-s*c*d-r*o*f+n*c*f+s*o*m-n*l*m)+M*(+e*l*m-e*c*f+r*a*f-s*a*m+s*c*h-r*l*h)+g*(+e*c*d-e*o*m-r*a*d+n*a*m+r*o*h-n*c*h)+p*(-s*o*h-e*l*d+e*o*f+s*a*d-n*a*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],m=t[11],_=t[12],M=t[13],g=t[14],p=t[15],R=d*g*c-M*f*c+M*l*m-o*g*m-d*l*p+o*f*p,A=_*f*c-h*g*c-_*l*m+a*g*m+h*l*p-a*f*p,y=h*M*c-_*d*c+_*o*m-a*M*m-h*o*p+a*d*p,O=_*d*l-h*M*l-_*o*f+a*M*f+h*o*g-a*d*g,D=e*R+n*A+s*y+r*O;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/D;return t[0]=R*T,t[1]=(M*f*r-d*g*r-M*s*m+n*g*m+d*s*p-n*f*p)*T,t[2]=(o*g*r-M*l*r+M*s*c-n*g*c-o*s*p+n*l*p)*T,t[3]=(d*l*r-o*f*r-d*s*c+n*f*c+o*s*m-n*l*m)*T,t[4]=A*T,t[5]=(h*g*r-_*f*r+_*s*m-e*g*m-h*s*p+e*f*p)*T,t[6]=(_*l*r-a*g*r-_*s*c+e*g*c+a*s*p-e*l*p)*T,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*m+e*l*m)*T,t[8]=y*T,t[9]=(_*d*r-h*M*r-_*n*m+e*M*m+h*n*p-e*d*p)*T,t[10]=(a*M*r-_*o*r+_*n*c-e*M*c-a*n*p+e*o*p)*T,t[11]=(h*o*r-a*d*r-h*n*c+e*d*c+a*n*m-e*o*m)*T,t[12]=O*T,t[13]=(h*M*s-_*d*s+_*n*f-e*M*f-h*n*g+e*d*g)*T,t[14]=(_*o*s-a*M*s-_*n*l+e*M*l+a*n*g-e*o*g)*T,t[15]=(a*d*s-h*o*s+h*n*l-e*d*l-a*n*f+e*o*f)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,m=r*h,_=r*d,M=a*h,g=a*d,p=o*d,R=l*c,A=l*h,y=l*d,O=n.x,D=n.y,T=n.z;return s[0]=(1-(M+p))*O,s[1]=(m+y)*O,s[2]=(_-A)*O,s[3]=0,s[4]=(m-y)*D,s[5]=(1-(f+p))*D,s[6]=(g+R)*D,s[7]=0,s[8]=(_+A)*T,s[9]=(g-R)*T,s[10]=(1-(f+M))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=er.set(s[0],s[1],s[2]).length();const a=er.set(s[4],s[5],s[6]).length(),o=er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],jn.copy(this);const c=1/r,h=1/a,d=1/o;return jn.elements[0]*=c,jn.elements[1]*=c,jn.elements[2]*=c,jn.elements[4]*=h,jn.elements[5]*=h,jn.elements[6]*=h,jn.elements[8]*=d,jn.elements[9]*=d,jn.elements[10]*=d,e.setFromRotationMatrix(jn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Di){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let m,_;if(o===Di)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ao)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Di){const l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(a-r),f=(e+t)*c,m=(n+s)*h;let _,M;if(o===Di)_=(a+r)*d,M=-2*d;else if(o===Ao)_=r*d,M=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=M,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const er=new I,jn=new $e,j0=new I(0,0,0),Q0=new I(1,1,1),Vi=new I,Na=new I,On=new I,fd=new $e,pd=new va;class gi{constructor(t=0,e=0,n=0,s=gi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pd.setFromEuler(this),this.setFromQuaternion(pd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gi.DEFAULT_ORDER="XYZ";class ch{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let tm=0;const md=new I,nr=new va,Ei=new $e,Fa=new I,Hr=new I,em=new I,nm=new va,gd=new I(1,0,0),_d=new I(0,1,0),vd=new I(0,0,1),xd={type:"added"},im={type:"removed"},ir={type:"childadded",child:null},ul={type:"childremoved",child:null};class ln extends Pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ln.DEFAULT_UP.clone();const t=new I,e=new gi,n=new va,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new xe}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ch,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(gd,t)}rotateY(t){return this.rotateOnAxis(_d,t)}rotateZ(t){return this.rotateOnAxis(vd,t)}translateOnAxis(t,e){return md.copy(t).applyQuaternion(this.quaternion),this.position.add(md.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gd,t)}translateY(t){return this.translateOnAxis(_d,t)}translateZ(t){return this.translateOnAxis(vd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fa.copy(t):Fa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Hr,Fa,this.up):Ei.lookAt(Fa,Hr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(Ei),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(xd),ir.child=t,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(im),ul.child=t,this.dispatchEvent(ul),ul.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(xd),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,t,em),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,nm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ln.DEFAULT_UP=new I(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qn=new I,wi=new I,fl=new I,Ti=new I,sr=new I,rr=new I,Md=new I,pl=new I,ml=new I,gl=new I,_l=new Ze,vl=new Ze,xl=new Ze;class Hn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Qn.subVectors(t,e),s.cross(Qn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Qn.subVectors(s,e),wi.subVectors(n,e),fl.subVectors(t,e);const a=Qn.dot(Qn),o=Qn.dot(wi),l=Qn.dot(fl),c=wi.dot(wi),h=wi.dot(fl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const f=1/d,m=(c*l-o*h)*f,_=(a*h-o*l)*f;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(a,Ti.y),l.addScaledVector(o,Ti.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return _l.setScalar(0),vl.setScalar(0),xl.setScalar(0),_l.fromBufferAttribute(t,e),vl.fromBufferAttribute(t,n),xl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_l,r.x),a.addScaledVector(vl,r.y),a.addScaledVector(xl,r.z),a}static isFrontFacing(t,e,n,s){return Qn.subVectors(n,e),wi.subVectors(t,e),Qn.cross(wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Qn.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Hn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;sr.subVectors(s,n),rr.subVectors(r,n),pl.subVectors(t,n);const l=sr.dot(pl),c=rr.dot(pl);if(l<=0&&c<=0)return e.copy(n);ml.subVectors(t,s);const h=sr.dot(ml),d=rr.dot(ml);if(h>=0&&d<=h)return e.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(sr,a);gl.subVectors(t,r);const m=sr.dot(gl),_=rr.dot(gl);if(_>=0&&m<=_)return e.copy(r);const M=m*c-l*_;if(M<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(rr,o);const g=h*_-m*d;if(g<=0&&d-h>=0&&m-_>=0)return Md.subVectors(r,s),o=(d-h)/(d-h+(m-_)),e.copy(s).addScaledVector(Md,o);const p=1/(g+M+f);return a=M*p,o=f*p,e.copy(n).addScaledVector(sr,a).addScaledVector(rr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Oa={h:0,s:0,l:0};function Ml(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ke.workingColorSpace){return this.r=t,this.g=e,this.b=n,ke.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ke.workingColorSpace){if(t=oh(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ml(a,r,t+1/3),this.g=Ml(a,r,t),this.b=Ml(a,r,t-1/3)}return ke.toWorkingColorSpace(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){const n=ju[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=Mr(t.r),this.g=Mr(t.g),this.b=Mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return ke.fromWorkingColorSpace(Sn.copy(this),t),Math.round(Ee(Sn.r*255,0,255))*65536+Math.round(Ee(Sn.g*255,0,255))*256+Math.round(Ee(Sn.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ke.workingColorSpace){ke.fromWorkingColorSpace(Sn.copy(this),e);const n=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ke.workingColorSpace){return ke.fromWorkingColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=je){ke.fromWorkingColorSpace(Sn.copy(this),t);const e=Sn.r,n=Sn.g,s=Sn.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(Oa);const n=ea(Wi.h,Oa.h,e),s=ea(Wi.s,Oa.s,e),r=ea(Wi.l,Oa.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Sn=new Kt;Kt.NAMES=ju;let sm=0;class as extends Pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=vr,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=ac,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ks,this.stencilZFail=Ks,this.stencilZPass=Ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==vr&&(n.blending=this.blending),this.side!==ns&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==rc&&(n.blendSrc=this.blendSrc),this.blendDst!==ac&&(n.blendDst=this.blendDst),this.blendEquation!==ys&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==br&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ad&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class He extends as{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Nu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const on=new I,Ba=new zt;let rm=0;class Fn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Vc,this.updateRanges=[],this.gpuType=Li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ba.fromBufferAttribute(this,e),Ba.applyMatrix3(t),this.setXY(e,Ba.x,Ba.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ii(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ii(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ii(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ii(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ii(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Vc&&(t.usage=this.usage),t}}class Qu extends Fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class tf extends Fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ve extends Fn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let am=0;const qn=new $e,yl=new ln,ar=new I,Bn=new Lr,Gr=new Lr,pn=new I;class rn extends Pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ku(t)?tf:Qu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return yl.lookAt(t),yl.updateMatrix(),this.applyMatrix4(yl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ar).negate(),this.translate(ar.x,ar.y,ar.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(pn.addVectors(Bn.min,Gr.min),Bn.expandByPoint(pn),pn.addVectors(Bn.max,Gr.max),Bn.expandByPoint(pn)):(Bn.expandByPoint(Gr.min),Bn.expandByPoint(Gr.max))}Bn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(pn));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)pn.fromBufferAttribute(o,c),l&&(ar.fromBufferAttribute(t,c),pn.add(ar)),s=Math.max(s,n.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new I,l[P]=new I;const c=new I,h=new I,d=new I,f=new zt,m=new zt,_=new zt,M=new I,g=new I;function p(P,w,b){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,b),f.fromBufferAttribute(r,P),m.fromBufferAttribute(r,w),_.fromBufferAttribute(r,b),h.sub(c),d.sub(c),m.sub(f),_.sub(f);const F=1/(m.x*_.y-_.x*m.y);isFinite(F)&&(M.copy(h).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(F),g.copy(d).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(F),o[P].add(M),o[w].add(M),o[b].add(M),l[P].add(g),l[w].add(g),l[b].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let P=0,w=R.length;P<w;++P){const b=R[P],F=b.start,Z=b.count;for(let X=F,nt=F+Z;X<nt;X+=3)p(t.getX(X+0),t.getX(X+1),t.getX(X+2))}const A=new I,y=new I,O=new I,D=new I;function T(P){O.fromBufferAttribute(s,P),D.copy(O);const w=o[P];A.copy(w),A.sub(O.multiplyScalar(O.dot(w))).normalize(),y.crossVectors(D,w);const F=y.dot(l[P])<0?-1:1;a.setXYZW(P,A.x,A.y,A.z,F)}for(let P=0,w=R.length;P<w;++P){const b=R[P],F=b.start,Z=b.count;for(let X=F,nt=F+Z;X<nt;X+=3)T(t.getX(X+0)),T(t.getX(X+1)),T(t.getX(X+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(t)for(let f=0,m=t.count;f<m;f+=3){const _=t.getX(f+0),M=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pn.fromBufferAttribute(t,e),pn.normalize(),t.setXYZ(e,pn.x,pn.y,pn.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let m=0,_=0;for(let M=0,g=l.length;M<g;M++){o.isInterleavedBufferAttribute?m=l[M]*o.data.stride+o.offset:m=l[M]*h;for(let p=0;p<h;p++)f[_++]=c[m++]}return new Fn(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new rn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],m=t(f,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yd=new $e,fs=new Bo,za=new xa,Sd=new I,ka=new I,Ha=new I,Ga=new I,Sl=new I,Va=new I,bd=new I,Wa=new I;class At extends ln{constructor(t=new rn,e=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(Sl.fromBufferAttribute(d,t),a?Va.addScaledVector(Sl,h):Va.addScaledVector(Sl.sub(e),h))}e.add(Va)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(r),fs.copy(t.ray).recast(t.near),!(za.containsPoint(fs.origin)===!1&&(fs.intersectSphere(za,Sd)===null||fs.origin.distanceToSquared(Sd)>(t.far-t.near)**2))&&(yd.copy(r).invert(),fs.copy(t.ray).applyMatrix4(yd),!(n.boundingBox!==null&&fs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,M=f.length;_<M;_++){const g=f[_],p=a[g.materialIndex],R=Math.max(g.start,m.start),A=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let y=R,O=A;y<O;y+=3){const D=o.getX(y),T=o.getX(y+1),P=o.getX(y+2);s=Xa(this,p,t,n,c,h,d,D,T,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),M=Math.min(o.count,m.start+m.count);for(let g=_,p=M;g<p;g+=3){const R=o.getX(g),A=o.getX(g+1),y=o.getX(g+2);s=Xa(this,a,t,n,c,h,d,R,A,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,M=f.length;_<M;_++){const g=f[_],p=a[g.materialIndex],R=Math.max(g.start,m.start),A=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let y=R,O=A;y<O;y+=3){const D=y,T=y+1,P=y+2;s=Xa(this,p,t,n,c,h,d,D,T,P),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let g=_,p=M;g<p;g+=3){const R=g,A=g+1,y=g+2;s=Xa(this,a,t,n,c,h,d,R,A,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function om(i,t,e,n,s,r,a,o){let l;if(t.side===Nn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ns,o),l===null)return null;Wa.copy(o),Wa.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Wa);return c<e.near||c>e.far?null:{distance:c,point:Wa.clone(),object:i}}function Xa(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ka),i.getVertexPosition(l,Ha),i.getVertexPosition(c,Ga);const h=om(i,t,e,n,ka,Ha,Ga,bd);if(h){const d=new I;Hn.getBarycoord(bd,ka,Ha,Ga,d),s&&(h.uv=Hn.getInterpolatedAttribute(s,o,l,c,d,new zt)),r&&(h.uv1=Hn.getInterpolatedAttribute(r,o,l,c,d,new zt)),a&&(h.normal=Hn.getInterpolatedAttribute(a,o,l,c,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new I,materialIndex:0};Hn.getNormal(ka,Ha,Ga,f.normal),h.face=f,h.barycoord=d}return h}class Fs extends rn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let f=0,m=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(d,2));function _(M,g,p,R,A,y,O,D,T,P,w){const b=y/T,F=O/P,Z=y/2,X=O/2,nt=D/2,lt=T+1,st=P+1;let ft=0,et=0;const Ct=new I;for(let Ht=0;Ht<st;Ht++){const ee=Ht*F-X;for(let gt=0;gt<lt;gt++){const se=gt*b-Z;Ct[M]=se*R,Ct[g]=ee*A,Ct[p]=nt,c.push(Ct.x,Ct.y,Ct.z),Ct[M]=0,Ct[g]=0,Ct[p]=D>0?1:-1,h.push(Ct.x,Ct.y,Ct.z),d.push(gt/T),d.push(1-Ht/P),ft+=1}}for(let Ht=0;Ht<P;Ht++)for(let ee=0;ee<T;ee++){const gt=f+ee+lt*Ht,se=f+ee+lt*(Ht+1),G=f+(ee+1)+lt*(Ht+1),Mt=f+(ee+1)+lt*Ht;l.push(gt,se,Mt),l.push(se,G,Mt),et+=6}o.addGroup(m,et,w),m+=et,f+=ft}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ar(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ln(i){const t={};for(let e=0;e<i.length;e++){const n=Ar(i[e]);for(const s in n)t[s]=n[s]}return t}function lm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ef(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ke.workingColorSpace}const cm={clone:Ar,merge:Ln};var hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class is extends as{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hm,this.fragmentShader=dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ar(t.uniforms),this.uniformsGroups=lm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class nf extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=Di}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xi=new I,Ed=new zt,wd=new zt;class kn extends nf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ha*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ha*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,Ed,wd),e.subVectors(wd,Ed)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(xr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const or=-90,lr=1;class um extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new kn(or,lr,t,e);s.layers=this.layers,this.add(s);const r=new kn(or,lr,t,e);r.layers=this.layers,this.add(r);const a=new kn(or,lr,t,e);a.layers=this.layers,this.add(a);const o=new kn(or,lr,t,e);o.layers=this.layers,this.add(o);const l=new kn(or,lr,t,e);l.layers=this.layers,this.add(l);const c=new kn(or,lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ao)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class sf extends wn{constructor(t=[],e=Er,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class fm extends Us{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new sf(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fs(5,5,5),r=new is({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:ts});r.uniforms.tEquirect.value=e;const a=new At(s,r),o=e.minFilter;return e.minFilter===ws&&(e.minFilter=gn),new um(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class oe extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const pm={type:"move"};class bl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const M of t.hand.values()){const g=e.getJointPose(M,n),p=this._getHandJoint(c,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class hh{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new hh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class mm extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class gm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Vc,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Pn=new I;class Ro{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix4(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyNormalMatrix(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.transformDirection(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ii(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ii(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ii(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ii(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ii(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array),r=Ye(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ro(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class dh extends as{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let cr;const Vr=new I,hr=new I,dr=new I,ur=new zt,Wr=new zt,rf=new $e,Ya=new I,Xr=new I,qa=new I,Td=new zt,El=new zt,Ad=new zt;class zo extends ln{constructor(t=new dh){if(super(),this.isSprite=!0,this.type="Sprite",cr===void 0){cr=new rn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gm(e,5);cr.setIndex([0,1,2,0,2,3]),cr.setAttribute("position",new Ro(n,3,0,!1)),cr.setAttribute("uv",new Ro(n,2,3,!1))}this.geometry=cr,this.material=t,this.center=new zt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hr.setFromMatrixScale(this.matrixWorld),rf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),dr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hr.multiplyScalar(-dr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Za(Ya.set(-.5,-.5,0),dr,a,hr,s,r),Za(Xr.set(.5,-.5,0),dr,a,hr,s,r),Za(qa.set(.5,.5,0),dr,a,hr,s,r),Td.set(0,0),El.set(1,0),Ad.set(1,1);let o=t.ray.intersectTriangle(Ya,Xr,qa,!1,Vr);if(o===null&&(Za(Xr.set(-.5,.5,0),dr,a,hr,s,r),El.set(0,1),o=t.ray.intersectTriangle(Ya,qa,Xr,!1,Vr),o===null))return;const l=t.ray.origin.distanceTo(Vr);l<t.near||l>t.far||e.push({distance:l,point:Vr.clone(),uv:Hn.getInterpolation(Vr,Ya,Xr,qa,Td,El,Ad,new zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Za(i,t,e,n,s,r){ur.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Wr.x=r*ur.x-s*ur.y,Wr.y=s*ur.x+r*ur.y):Wr.copy(ur),i.copy(t),i.x+=Wr.x,i.y+=Wr.y,i.applyMatrix4(rf)}const wl=new I,_m=new I,vm=new xe;class vs{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=wl.subVectors(n,e).cross(_m.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(wl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||vm.getNormalMatrix(t),s=this.coplanarPoint(wl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ps=new xa,$a=new I;class uh{constructor(t=new vs,e=new vs,n=new vs,s=new vs,r=new vs,a=new vs){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Di){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],m=s[8],_=s[9],M=s[10],g=s[11],p=s[12],R=s[13],A=s[14],y=s[15];if(n[0].setComponents(l-r,f-c,g-m,y-p).normalize(),n[1].setComponents(l+r,f+c,g+m,y+p).normalize(),n[2].setComponents(l+a,f+h,g+_,y+R).normalize(),n[3].setComponents(l-a,f-h,g-_,y-R).normalize(),n[4].setComponents(l-o,f-d,g-M,y-A).normalize(),e===Di)n[5].setComponents(l+o,f+d,g+M,y+A).normalize();else if(e===Ao)n[5].setComponents(o,d,M,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(t){return ps.center.set(0,0,0),ps.radius=.7071067811865476,ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if($a.x=s.normal.x>0?t.max.x:t.min.x,$a.y=s.normal.y>0?t.max.y:t.min.y,$a.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint($a)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class fh extends as{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Co=new I,Po=new I,Rd=new $e,Yr=new Bo,Ka=new xa,Tl=new I,Cd=new I;class af extends ln{constructor(t=new rn,e=new fh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Co.fromBufferAttribute(e,s-1),Po.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Co.distanceTo(Po);t.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ka.copy(n.boundingSphere),Ka.applyMatrix4(s),Ka.radius+=r,t.ray.intersectsSphere(Ka)===!1)return;Rd.copy(s).invert(),Yr.copy(t.ray).applyMatrix4(Rd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const m=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let M=m,g=_-1;M<g;M+=c){const p=h.getX(M),R=h.getX(M+1),A=Ja(this,t,Yr,l,p,R,M);A&&e.push(A)}if(this.isLineLoop){const M=h.getX(_-1),g=h.getX(m),p=Ja(this,t,Yr,l,M,g,_-1);p&&e.push(p)}}else{const m=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let M=m,g=_-1;M<g;M+=c){const p=Ja(this,t,Yr,l,M,M+1,M);p&&e.push(p)}if(this.isLineLoop){const M=Ja(this,t,Yr,l,_-1,m,_-1);M&&e.push(M)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ja(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(Co.fromBufferAttribute(o,s),Po.fromBufferAttribute(o,r),e.distanceSqToSegment(Co,Po,Tl,Cd)>n)return;Tl.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Tl);if(!(c<t.near||c>t.far))return{distance:c,point:Cd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const Pd=new I,Ld=new I;class of extends af{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Pd.fromBufferAttribute(e,s),Ld.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Pd.distanceTo(Ld);t.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class xm extends af{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Lo extends as{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Dd=new $e,Wc=new Bo,ja=new xa,Qa=new I;class Xc extends ln{constructor(t=new rn,e=new Lo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(s),ja.radius+=r,t.ray.intersectsSphere(ja)===!1)return;Dd.copy(s).invert(),Wc.copy(t.ray).applyMatrix4(Dd);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let _=f,M=m;_<M;_++){const g=c.getX(_);Qa.fromBufferAttribute(d,g),Id(Qa,g,l,s,t,e,this)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=f,M=m;_<M;_++)Qa.fromBufferAttribute(d,_),Id(Qa,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Id(i,t,e,n,s,r,a){const o=Wc.distanceSqToPoint(i);if(o<e){const l=new I;Wc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Ts extends wn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class lf extends wn{constructor(t,e,n=Is,s,r,a,o=oi,l=oi,c,h=la){if(h!==la&&h!==ca)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class _i{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,m=(a-h)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new zt:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,s=[],r=[],a=[],o=new I,l=new $e;for(let m=0;m<=t;m++){const _=m/t;s[m]=this.getTangentAt(_,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();const _=Math.acos(Ee(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,_))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ee(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ph extends _i{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new zt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*d+this.aX,c=f*d+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Mm extends ph{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function mh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+d)+(l-o)/d;f*=h,m*=h,s(a,o,f,m)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const to=new I,Al=new mh,Rl=new mh,Cl=new mh;class ym extends _i{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(to.subVectors(s[0],s[1]).add(s[0]),c=to);const d=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(to.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=to),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(d),m),M=Math.pow(d.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(h),m);M<1e-4&&(M=1),_<1e-4&&(_=M),g<1e-4&&(g=M),Al.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,_,M,g),Rl.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,_,M,g),Cl.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,_,M,g)}else this.curveType==="catmullrom"&&(Al.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Rl.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Cl.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Al.calc(l),Rl.calc(l),Cl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ud(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Sm(i,t){const e=1-i;return e*e*t}function bm(i,t){return 2*(1-i)*i*t}function Em(i,t){return i*i*t}function na(i,t,e,n){return Sm(i,t)+bm(i,e)+Em(i,n)}function wm(i,t){const e=1-i;return e*e*e*t}function Tm(i,t){const e=1-i;return 3*e*e*i*t}function Am(i,t){return 3*(1-i)*i*i*t}function Rm(i,t){return i*i*i*t}function ia(i,t,e,n,s){return wm(i,t)+Tm(i,e)+Am(i,n)+Rm(i,s)}class cf extends _i{constructor(t=new zt,e=new zt,n=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new zt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ia(t,s.x,r.x,a.x,o.x),ia(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Cm extends _i{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ia(t,s.x,r.x,a.x,o.x),ia(t,s.y,r.y,a.y,o.y),ia(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class hf extends _i{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Pm extends _i{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class df extends _i{constructor(t=new zt,e=new zt,n=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new zt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(na(t,s.x,r.x,a.x),na(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lm extends _i{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(na(t,s.x,r.x,a.x),na(t,s.y,r.y,a.y),na(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class uf extends _i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Ud(o,l.x,c.x,h.x,d.x),Ud(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new zt().fromArray(s))}return this}}var Nd=Object.freeze({__proto__:null,ArcCurve:Mm,CatmullRomCurve3:ym,CubicBezierCurve:cf,CubicBezierCurve3:Cm,EllipseCurve:ph,LineCurve:hf,LineCurve3:Pm,QuadraticBezierCurve:df,QuadraticBezierCurve3:Lm,SplineCurve:uf});class Dm extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nd[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Nd[s.type]().fromJSON(s))}return this}}class Fd extends Dm{constructor(t){super(),this.type="Path",this.currentPoint=new zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new hf(this.currentPoint.clone(),new zt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new df(this.currentPoint.clone(),new zt(t,e),new zt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new cf(this.currentPoint.clone(),new zt(t,e),new zt(n,s),new zt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new uf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new ph(t,e,n,s,r,a,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Do extends rn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new I,h=new zt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const m=n+d/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(o,3)),this.setAttribute("uv",new Ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Do(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ko extends rn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],m=[];let _=0;const M=[],g=n/2;let p=0;R(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Ve(d,3)),this.setAttribute("normal",new Ve(f,3)),this.setAttribute("uv",new Ve(m,2));function R(){const y=new I,O=new I;let D=0;const T=(e-t)/n;for(let P=0;P<=r;P++){const w=[],b=P/r,F=b*(e-t)+t;for(let Z=0;Z<=s;Z++){const X=Z/s,nt=X*l+o,lt=Math.sin(nt),st=Math.cos(nt);O.x=F*lt,O.y=-b*n+g,O.z=F*st,d.push(O.x,O.y,O.z),y.set(lt,T,st).normalize(),f.push(y.x,y.y,y.z),m.push(X,1-b),w.push(_++)}M.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){const b=M[w][P],F=M[w+1][P],Z=M[w+1][P+1],X=M[w][P+1];(t>0||w!==0)&&(h.push(b,F,X),D+=3),(e>0||w!==r-1)&&(h.push(F,Z,X),D+=3)}c.addGroup(p,D,0),p+=D}function A(y){const O=_,D=new zt,T=new I;let P=0;const w=y===!0?t:e,b=y===!0?1:-1;for(let Z=1;Z<=s;Z++)d.push(0,g*b,0),f.push(0,b,0),m.push(.5,.5),_++;const F=_;for(let Z=0;Z<=s;Z++){const nt=Z/s*l+o,lt=Math.cos(nt),st=Math.sin(nt);T.x=w*st,T.y=g*b,T.z=w*lt,d.push(T.x,T.y,T.z),f.push(0,b,0),D.x=lt*.5+.5,D.y=st*.5*b+.5,m.push(D.x,D.y),_++}for(let Z=0;Z<s;Z++){const X=O+Z,nt=F+Z;y===!0?h.push(nt,nt+1,X):h.push(nt+1,nt,X),P+=3}c.addGroup(p,P,y===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ko(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $i extends ko{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new $i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class gh extends rn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(r.slice(),3)),this.setAttribute("uv",new Ve(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(R){const A=new I,y=new I,O=new I;for(let D=0;D<e.length;D+=3)m(e[D+0],A),m(e[D+1],y),m(e[D+2],O),l(A,y,O,R)}function l(R,A,y,O){const D=O+1,T=[];for(let P=0;P<=D;P++){T[P]=[];const w=R.clone().lerp(y,P/D),b=A.clone().lerp(y,P/D),F=D-P;for(let Z=0;Z<=F;Z++)Z===0&&P===D?T[P][Z]=w:T[P][Z]=w.clone().lerp(b,Z/F)}for(let P=0;P<D;P++)for(let w=0;w<2*(D-P)-1;w++){const b=Math.floor(w/2);w%2===0?(f(T[P][b+1]),f(T[P+1][b]),f(T[P][b])):(f(T[P][b+1]),f(T[P+1][b+1]),f(T[P+1][b]))}}function c(R){const A=new I;for(let y=0;y<r.length;y+=3)A.x=r[y+0],A.y=r[y+1],A.z=r[y+2],A.normalize().multiplyScalar(R),r[y+0]=A.x,r[y+1]=A.y,r[y+2]=A.z}function h(){const R=new I;for(let A=0;A<r.length;A+=3){R.x=r[A+0],R.y=r[A+1],R.z=r[A+2];const y=g(R)/2/Math.PI+.5,O=p(R)/Math.PI+.5;a.push(y,1-O)}_(),d()}function d(){for(let R=0;R<a.length;R+=6){const A=a[R+0],y=a[R+2],O=a[R+4],D=Math.max(A,y,O),T=Math.min(A,y,O);D>.9&&T<.1&&(A<.2&&(a[R+0]+=1),y<.2&&(a[R+2]+=1),O<.2&&(a[R+4]+=1))}}function f(R){r.push(R.x,R.y,R.z)}function m(R,A){const y=R*3;A.x=t[y+0],A.y=t[y+1],A.z=t[y+2]}function _(){const R=new I,A=new I,y=new I,O=new I,D=new zt,T=new zt,P=new zt;for(let w=0,b=0;w<r.length;w+=9,b+=6){R.set(r[w+0],r[w+1],r[w+2]),A.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),D.set(a[b+0],a[b+1]),T.set(a[b+2],a[b+3]),P.set(a[b+4],a[b+5]),O.copy(R).add(A).add(y).divideScalar(3);const F=g(O);M(D,b+0,R,F),M(T,b+2,A,F),M(P,b+4,y,F)}}function M(R,A,y,O){O<0&&R.x===1&&(a[A]=R.x-1),y.x===0&&y.z===0&&(a[A]=O/2/Math.PI+.5)}function g(R){return Math.atan2(R.z,-R.x)}function p(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gh(t.vertices,t.indices,t.radius,t.details)}}class hi extends gh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new hi(t.radius,t.detail)}}const eo=new I,no=new I,Pl=new I,io=new Hn;class ff extends rn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(xr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),f={},m=[];for(let _=0;_<l;_+=3){a?(c[0]=a.getX(_),c[1]=a.getX(_+1),c[2]=a.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);const{a:M,b:g,c:p}=io;if(M.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),io.getNormal(Pl),d[0]=`${Math.round(M.x*s)},${Math.round(M.y*s)},${Math.round(M.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let R=0;R<3;R++){const A=(R+1)%3,y=d[R],O=d[A],D=io[h[R]],T=io[h[A]],P=`${y}_${O}`,w=`${O}_${y}`;w in f&&f[w]?(Pl.dot(f[w].normal)<=r&&(m.push(D.x,D.y,D.z),m.push(T.x,T.y,T.z)),f[w]=null):P in f||(f[P]={index0:c[R],index1:c[A],normal:Pl.clone()})}}for(const _ in f)if(f[_]){const{index0:M,index1:g}=f[_];eo.fromBufferAttribute(o,M),no.fromBufferAttribute(o,g),m.push(eo.x,eo.y,eo.z),m.push(no.x,no.y,no.z)}this.setAttribute("position",new Ve(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class pf extends Fd{constructor(t){super(t),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Fd().fromJSON(s))}return this}}function Im(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=mf(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Bm(i,t,r,e)),i.length>80*e){o=1/0,l=1/0;let h=-1/0,d=-1/0;for(let f=e;f<s;f+=e){const m=i[f],_=i[f+1];m<o&&(o=m),_<l&&(l=_),m>h&&(h=m),_>d&&(d=_)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ua(r,a,e,o,l,c,0),a}function mf(i,t,e,n,s){let r;if(s===$m(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Od(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Od(a/n|0,i[a],i[a+1],r);return r&&Rr(r,r.next)&&(pa(r),r=r.next),r}function Ns(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Rr(e,e.next)||sn(e.prev,e,e.next)===0)){if(pa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ua(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Vm(i,n,s,r);let o=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?Nm(i,n,s,r):Um(i)){t.push(l.i,i.i,c.i),pa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Fm(Ns(i),t),ua(i,t,e,n,s,r,2)):a===2&&Om(i,t,e,n,s,r):ua(Ns(i),t,e,n,s,r,1);break}}}function Um(i){const t=i.prev,e=i,n=i.next;if(sn(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),f=Math.max(s,r,a),m=Math.max(o,l,c);let _=n.next;for(;_!==t;){if(_.x>=h&&_.x<=f&&_.y>=d&&_.y<=m&&Kr(s,o,r,l,a,c,_.x,_.y)&&sn(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function Nm(i,t,e,n){const s=i.prev,r=i,a=i.next;if(sn(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,f=a.y,m=Math.min(o,l,c),_=Math.min(h,d,f),M=Math.max(o,l,c),g=Math.max(h,d,f),p=Yc(m,_,t,e,n),R=Yc(M,g,t,e,n);let A=i.prevZ,y=i.nextZ;for(;A&&A.z>=p&&y&&y.z<=R;){if(A.x>=m&&A.x<=M&&A.y>=_&&A.y<=g&&A!==s&&A!==a&&Kr(o,h,l,d,c,f,A.x,A.y)&&sn(A.prev,A,A.next)>=0||(A=A.prevZ,y.x>=m&&y.x<=M&&y.y>=_&&y.y<=g&&y!==s&&y!==a&&Kr(o,h,l,d,c,f,y.x,y.y)&&sn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;A&&A.z>=p;){if(A.x>=m&&A.x<=M&&A.y>=_&&A.y<=g&&A!==s&&A!==a&&Kr(o,h,l,d,c,f,A.x,A.y)&&sn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;y&&y.z<=R;){if(y.x>=m&&y.x<=M&&y.y>=_&&y.y<=g&&y!==s&&y!==a&&Kr(o,h,l,d,c,f,y.x,y.y)&&sn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Fm(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Rr(n,s)&&_f(n,e,e.next,s)&&fa(n,s)&&fa(s,n)&&(t.push(n.i,e.i,s.i),pa(e),pa(e.next),e=i=s),e=e.next}while(e!==i);return Ns(e)}function Om(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ym(a,o)){let l=vf(a,o);a=Ns(a,a.next),l=Ns(l,l.next),ua(a,t,e,n,s,r,0),ua(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Bm(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=mf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Xm(c))}s.sort(zm);for(let r=0;r<s.length;r++)e=km(s[r],e);return e}function zm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function km(i,t){const e=Hm(i,t);if(!e)return t;const n=vf(e,i);return Ns(n,n.next),Ns(e,e.next)}function Hm(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(Rr(i,e))return e;do{if(Rr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&gf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const d=Math.abs(s-e.y)/(n-e.x);fa(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Gm(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Gm(i,t){return sn(i.prev,i,t.prev)<0&&sn(t.next,i,i.next)<0}function Vm(i,t,e,n){let s=i;do s.z===0&&(s.z=Yc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Wm(s)}function Wm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Yc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Xm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function gf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Kr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&gf(i,t,e,n,s,r,a,o)}function Ym(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!qm(i,t)&&(fa(i,t)&&fa(t,i)&&Zm(i,t)&&(sn(i.prev,i,t.prev)||sn(i,t.prev,t))||Rr(i,t)&&sn(i.prev,i,i.next)>0&&sn(t.prev,t,t.next)>0)}function sn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Rr(i,t){return i.x===t.x&&i.y===t.y}function _f(i,t,e,n){const s=ro(sn(i,t,e)),r=ro(sn(i,t,n)),a=ro(sn(e,n,i)),o=ro(sn(e,n,t));return!!(s!==r&&a!==o||s===0&&so(i,e,t)||r===0&&so(i,n,t)||a===0&&so(e,i,n)||o===0&&so(e,t,n))}function so(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ro(i){return i>0?1:i<0?-1:0}function qm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&_f(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function fa(i,t){return sn(i.prev,i,i.next)<0?sn(i,t,i.next)>=0&&sn(i,i.prev,t)>=0:sn(i,t,i.prev)<0||sn(i,i.next,t)<0}function Zm(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function vf(i,t){const e=qc(i.i,i.x,i.y),n=qc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Od(i,t,e,n){const s=qc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function pa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function qc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function $m(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class Km{static triangulate(t,e,n=2){return Im(t,e,n)}}class sa{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return sa.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Bd(t),zd(n,t);let a=t.length;e.forEach(Bd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,zd(n,e[l]);const o=Km.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Bd(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class mn extends rn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,f=e/l,m=[],_=[],M=[],g=[];for(let p=0;p<h;p++){const R=p*f-a;for(let A=0;A<c;A++){const y=A*d-r;_.push(y,-R,0),M.push(0,0,1),g.push(A/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let R=0;R<o;R++){const A=R+c*p,y=R+c*(p+1),O=R+1+c*(p+1),D=R+1+c*p;m.push(A,y,D),m.push(y,O,D)}this.setIndex(m),this.setAttribute("position",new Ve(_,3)),this.setAttribute("normal",new Ve(M,3)),this.setAttribute("uv",new Ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ma extends rn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=t;const f=(e-t)/s,m=new I,_=new zt;for(let M=0;M<=s;M++){for(let g=0;g<=n;g++){const p=r+g/n*a;m.x=d*Math.cos(p),m.y=d*Math.sin(p),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,h.push(_.x,_.y)}d+=f}for(let M=0;M<s;M++){const g=M*(n+1);for(let p=0;p<n;p++){const R=p+g,A=R,y=R+n+1,O=R+n+2,D=R+1;o.push(A,y,D),o.push(y,O,D)}}this.setIndex(o),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ma(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class _h extends rn{constructor(t=new pf([new zt(0,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ve(s,3)),this.setAttribute("normal",new Ve(r,3)),this.setAttribute("uv",new Ve(a,2));function c(h){const d=s.length/3,f=h.extractPoints(e);let m=f.shape;const _=f.holes;sa.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,p=_.length;g<p;g++){const R=_[g];sa.isClockWise(R)===!0&&(_[g]=R.reverse())}const M=sa.triangulateShape(m,_);for(let g=0,p=_.length;g<p;g++){const R=_[g];m=m.concat(R)}for(let g=0,p=m.length;g<p;g++){const R=m[g];s.push(R.x,R.y,0),r.push(0,0,1),a.push(R.x,R.y)}for(let g=0,p=M.length;g<p;g++){const R=M[g],A=R[0]+d,y=R[1]+d,O=R[2]+d;n.push(A,y,O),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Jm(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const a=e[t.shapes[s]];n.push(a)}return new _h(n,t.curveSegments)}}function Jm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class nn extends rn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new I,f=new I,m=[],_=[],M=[],g=[];for(let p=0;p<=n;p++){const R=[],A=p/n;let y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let O=0;O<=e;O++){const D=O/e;d.x=-t*Math.cos(s+D*r)*Math.sin(a+A*o),d.y=t*Math.cos(a+A*o),d.z=t*Math.sin(s+D*r)*Math.sin(a+A*o),_.push(d.x,d.y,d.z),f.copy(d).normalize(),M.push(f.x,f.y,f.z),g.push(D+y,1-A),R.push(c++)}h.push(R)}for(let p=0;p<n;p++)for(let R=0;R<e;R++){const A=h[p][R+1],y=h[p][R],O=h[p+1][R],D=h[p+1][R+1];(p!==0||a>0)&&m.push(A,y,D),(p!==n-1||l<Math.PI)&&m.push(y,O,D)}this.setIndex(m),this.setAttribute("position",new Ve(_,3)),this.setAttribute("normal",new Ve(M,3)),this.setAttribute("uv",new Ve(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class zn extends rn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new I,d=new I,f=new I;for(let m=0;m<=n;m++)for(let _=0;_<=s;_++){const M=_/s*r,g=m/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(M),d.y=(t+e*Math.cos(g))*Math.sin(M),d.z=e*Math.sin(g),o.push(d.x,d.y,d.z),h.x=t*Math.cos(M),h.y=t*Math.sin(M),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(_/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=s;_++){const M=(s+1)*m+_-1,g=(s+1)*(m-1)+_-1,p=(s+1)*(m-1)+_,R=(s+1)*m+_;a.push(M,g,R),a.push(g,p,R)}this.setIndex(a),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class xs extends as{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Zu,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class jm extends as{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=m0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Qm extends as{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const kd={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class tg{constructor(t,e,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const m=c[d],_=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null}}}const eg=new tg;class vh{constructor(t){this.manager=t!==void 0?t:eg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}vh.DEFAULT_MATERIAL_NAME="__DEFAULT";class ng extends vh{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=kd.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=da("img");function l(){h(),kd.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class ig extends vh{constructor(t){super(t)}load(t,e,n,s){const r=new wn,a=new ng(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class xh extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class sg extends xh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ll=new $e,Hd=new I,Gd=new I;class xf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uh,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new Ze(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Hd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hd),Gd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gd),e.updateMatrixWorld(),Ll.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ll),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Vd=new $e,qr=new I,Dl=new I;class rg extends xf{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new zt(4,2),this._viewportCount=6,this._viewports=[new Ze(2,1,1,1),new Ze(0,1,1,1),new Ze(3,1,1,1),new Ze(1,1,1,1),new Ze(3,0,1,1),new Ze(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),qr.setFromMatrixPosition(t.matrixWorld),n.position.copy(qr),Dl.copy(n.position),Dl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Dl),n.updateMatrixWorld(),s.makeTranslation(-qr.x,-qr.y,-qr.z),Vd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vd)}}class ag extends xh{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Mf extends nf{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class og extends xf{constructor(){super(new Mf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class lg extends xh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new og}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class cg extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const Wd=new $e;class hg{constructor(t,e,n=0,s=1/0){this.ray=new Bo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ch,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Wd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Wd),this}intersectObject(t,e=!0,n=[]){return Zc(t,this,n,e),n.sort(Xd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Zc(t[s],this,n,e);return n.sort(Xd),n}}function Xd(i,t){return i.distance-t.distance}function Zc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Zc(r[a],t,e,!0)}}function Yd(i,t,e,n){const s=dg(n);switch(e){case Hu:return i*t;case Vu:return i*t;case Wu:return i*t*2;case Xu:return i*t/s.components*s.byteLength;case sh:return i*t/s.components*s.byteLength;case Yu:return i*t*2/s.components*s.byteLength;case rh:return i*t*2/s.components*s.byteLength;case Gu:return i*t*3/s.components*s.byteLength;case ri:return i*t*4/s.components*s.byteLength;case ah:return i*t*4/s.components*s.byteLength;case go:case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vo:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:case Mc:return Math.max(i,16)*Math.max(t,8)/4;case _c:case xc:return Math.max(i,8)*Math.max(t,8)/2;case yc:case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Mo:case Bc:case zc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qu:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Hc:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dg(i){switch(i){case Fi:case Bu:return{byteLength:1,components:1};case aa:case zu:case _a:return{byteLength:2,components:1};case nh:case ih:return{byteLength:2,components:4};case Is:case eh:case Li:return{byteLength:4,components:1};case ku:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:th}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=th);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function yf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ug(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,o),d.length===0)i.bufferSubData(c,0,h);else{d.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<d.length;m++){const _=d[f],M=d[m];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++f,d[f]=M)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){const M=d[m];i.bufferSubData(c,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var fg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pg=`#ifdef USE_ALPHAHASH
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
#endif`,mg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_g=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xg=`#ifdef USE_AOMAP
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
#endif`,Mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yg=`#ifdef USE_BATCHING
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
#endif`,Sg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Eg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Tg=`#ifdef USE_IRIDESCENCE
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
#endif`,Ag=`#ifdef USE_BUMPMAP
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
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ig=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ug=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ng=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fg=`#define PI 3.141592653589793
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
} // validated`,Og=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bg=`vec3 transformedNormal = objectNormal;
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
#endif`,zg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,qg=`#ifdef USE_ENVMAP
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
#endif`,Zg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$g=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t_=`#ifdef USE_GRADIENTMAP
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
}`,e_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,n_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,s_=`uniform bool receiveShadow;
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
#endif`,r_=`#ifdef USE_ENVMAP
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
#endif`,a_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,c_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,h_=`PhysicalMaterial material;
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
#endif`,d_=`struct PhysicalMaterial {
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
}`,u_=`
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
#endif`,f_=`#if defined( RE_IndirectDiffuse )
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
#endif`,p_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,m_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,__=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,S_=`#if defined( USE_POINTS_UV )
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
#endif`,b_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R_=`#ifdef USE_MORPHTARGETS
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
#endif`,C_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,L_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,D_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,N_=`#ifdef USE_NORMALMAP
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
#endif`,F_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,H_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,V_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Y_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,K_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,J_=`float getShadowMask() {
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
}`,j_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q_=`#ifdef USE_SKINNING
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
#endif`,tv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ev=`#ifdef USE_SKINNING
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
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
#endif`,lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const uv=`varying vec2 vUv;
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
}`,mv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_v=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vv=`#include <common>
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
}`,xv=`#if DEPTH_PACKING == 3200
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
}`,Mv=`#define DISTANCE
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
}`,yv=`#define DISTANCE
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
}`,Sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ev=`uniform float scale;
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
}`,Tv=`#include <common>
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
}`,Av=`uniform vec3 diffuse;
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
}`,Lv=`#define MATCAP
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
}`,Dv=`#define NORMAL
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
}`,Iv=`#define NORMAL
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
}`,Uv=`#define PHONG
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
}`,Ov=`#define STANDARD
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
}`,Bv=`#define TOON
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
}`,zv=`#define TOON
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
}`,kv=`uniform float size;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,Gv=`#include <common>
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
}`,Xv=`uniform vec3 diffuse;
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
}`,ye={alphahash_fragment:fg,alphahash_pars_fragment:pg,alphamap_fragment:mg,alphamap_pars_fragment:gg,alphatest_fragment:_g,alphatest_pars_fragment:vg,aomap_fragment:xg,aomap_pars_fragment:Mg,batching_pars_vertex:yg,batching_vertex:Sg,begin_vertex:bg,beginnormal_vertex:Eg,bsdfs:wg,iridescence_fragment:Tg,bumpmap_pars_fragment:Ag,clipping_planes_fragment:Rg,clipping_planes_pars_fragment:Cg,clipping_planes_pars_vertex:Pg,clipping_planes_vertex:Lg,color_fragment:Dg,color_pars_fragment:Ig,color_pars_vertex:Ug,color_vertex:Ng,common:Fg,cube_uv_reflection_fragment:Og,defaultnormal_vertex:Bg,displacementmap_pars_vertex:zg,displacementmap_vertex:kg,emissivemap_fragment:Hg,emissivemap_pars_fragment:Gg,colorspace_fragment:Vg,colorspace_pars_fragment:Wg,envmap_fragment:Xg,envmap_common_pars_fragment:Yg,envmap_pars_fragment:qg,envmap_pars_vertex:Zg,envmap_physical_pars_fragment:r_,envmap_vertex:$g,fog_vertex:Kg,fog_pars_vertex:Jg,fog_fragment:jg,fog_pars_fragment:Qg,gradientmap_pars_fragment:t_,lightmap_pars_fragment:e_,lights_lambert_fragment:n_,lights_lambert_pars_fragment:i_,lights_pars_begin:s_,lights_toon_fragment:a_,lights_toon_pars_fragment:o_,lights_phong_fragment:l_,lights_phong_pars_fragment:c_,lights_physical_fragment:h_,lights_physical_pars_fragment:d_,lights_fragment_begin:u_,lights_fragment_maps:f_,lights_fragment_end:p_,logdepthbuf_fragment:m_,logdepthbuf_pars_fragment:g_,logdepthbuf_pars_vertex:__,logdepthbuf_vertex:v_,map_fragment:x_,map_pars_fragment:M_,map_particle_fragment:y_,map_particle_pars_fragment:S_,metalnessmap_fragment:b_,metalnessmap_pars_fragment:E_,morphinstance_vertex:w_,morphcolor_vertex:T_,morphnormal_vertex:A_,morphtarget_pars_vertex:R_,morphtarget_vertex:C_,normal_fragment_begin:P_,normal_fragment_maps:L_,normal_pars_fragment:D_,normal_pars_vertex:I_,normal_vertex:U_,normalmap_pars_fragment:N_,clearcoat_normal_fragment_begin:F_,clearcoat_normal_fragment_maps:O_,clearcoat_pars_fragment:B_,iridescence_pars_fragment:z_,opaque_fragment:k_,packing:H_,premultiplied_alpha_fragment:G_,project_vertex:V_,dithering_fragment:W_,dithering_pars_fragment:X_,roughnessmap_fragment:Y_,roughnessmap_pars_fragment:q_,shadowmap_pars_fragment:Z_,shadowmap_pars_vertex:$_,shadowmap_vertex:K_,shadowmask_pars_fragment:J_,skinbase_vertex:j_,skinning_pars_vertex:Q_,skinning_vertex:tv,skinnormal_vertex:ev,specularmap_fragment:nv,specularmap_pars_fragment:iv,tonemapping_fragment:sv,tonemapping_pars_fragment:rv,transmission_fragment:av,transmission_pars_fragment:ov,uv_pars_fragment:lv,uv_pars_vertex:cv,uv_vertex:hv,worldpos_vertex:dv,background_vert:uv,background_frag:fv,backgroundCube_vert:pv,backgroundCube_frag:mv,cube_vert:gv,cube_frag:_v,depth_vert:vv,depth_frag:xv,distanceRGBA_vert:Mv,distanceRGBA_frag:yv,equirect_vert:Sv,equirect_frag:bv,linedashed_vert:Ev,linedashed_frag:wv,meshbasic_vert:Tv,meshbasic_frag:Av,meshlambert_vert:Rv,meshlambert_frag:Cv,meshmatcap_vert:Pv,meshmatcap_frag:Lv,meshnormal_vert:Dv,meshnormal_frag:Iv,meshphong_vert:Uv,meshphong_frag:Nv,meshphysical_vert:Fv,meshphysical_frag:Ov,meshtoon_vert:Bv,meshtoon_frag:zv,points_vert:kv,points_frag:Hv,shadow_vert:Gv,shadow_frag:Vv,sprite_vert:Wv,sprite_frag:Xv},Ut={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},di={basic:{uniforms:Ln([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ye.meshbasic_vert,fragmentShader:ye.meshbasic_frag},lambert:{uniforms:Ln([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ye.meshlambert_vert,fragmentShader:ye.meshlambert_frag},phong:{uniforms:Ln([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:ye.meshphong_vert,fragmentShader:ye.meshphong_frag},standard:{uniforms:Ln([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag},toon:{uniforms:Ln([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ye.meshtoon_vert,fragmentShader:ye.meshtoon_frag},matcap:{uniforms:Ln([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ye.meshmatcap_vert,fragmentShader:ye.meshmatcap_frag},points:{uniforms:Ln([Ut.points,Ut.fog]),vertexShader:ye.points_vert,fragmentShader:ye.points_frag},dashed:{uniforms:Ln([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ye.linedashed_vert,fragmentShader:ye.linedashed_frag},depth:{uniforms:Ln([Ut.common,Ut.displacementmap]),vertexShader:ye.depth_vert,fragmentShader:ye.depth_frag},normal:{uniforms:Ln([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ye.meshnormal_vert,fragmentShader:ye.meshnormal_frag},sprite:{uniforms:Ln([Ut.sprite,Ut.fog]),vertexShader:ye.sprite_vert,fragmentShader:ye.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ye.background_vert,fragmentShader:ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:ye.backgroundCube_vert,fragmentShader:ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ye.cube_vert,fragmentShader:ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ye.equirect_vert,fragmentShader:ye.equirect_frag},distanceRGBA:{uniforms:Ln([Ut.common,Ut.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ye.distanceRGBA_vert,fragmentShader:ye.distanceRGBA_frag},shadow:{uniforms:Ln([Ut.lights,Ut.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:ye.shadow_vert,fragmentShader:ye.shadow_frag}};di.physical={uniforms:Ln([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:ye.meshphysical_vert,fragmentShader:ye.meshphysical_frag};const ao={r:0,b:0,g:0},ms=new gi,Yv=new $e;function qv(i,t,e,n,s,r,a){const o=new Kt(0);let l=r===!0?0:1,c,h,d=null,f=0,m=null;function _(A){let y=A.isScene===!0?A.background:null;return y&&y.isTexture&&(y=(A.backgroundBlurriness>0?e:t).get(y)),y}function M(A){let y=!1;const O=_(A);O===null?p(o,l):O&&O.isColor&&(p(O,1),y=!0);const D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(A,y){const O=_(y);O&&(O.isCubeTexture||O.mapping===Oo)?(h===void 0&&(h=new At(new Fs(1,1,1),new is({name:"BackgroundCubeMaterial",uniforms:Ar(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,T,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ms.copy(y.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),h.material.uniforms.envMap.value=O,h.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yv.makeRotationFromEuler(ms)),h.material.toneMapped=ke.getTransfer(O.colorSpace)!==qe,(d!==O||f!==O.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=O,f=O.version,m=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):O&&O.isTexture&&(c===void 0&&(c=new At(new mn(2,2),new is({name:"BackgroundMaterial",uniforms:Ar(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=O,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ke.getTransfer(O.colorSpace)!==qe,O.matrixAutoUpdate===!0&&O.updateMatrix(),c.material.uniforms.uvTransform.value.copy(O.matrix),(d!==O||f!==O.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=O,f=O.version,m=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function p(A,y){A.getRGB(ao,ef(i)),n.buffers.color.setClear(ao.r,ao.g,ao.b,y,a)}function R(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(A,y=1){o.set(A),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,p(o,l)},render:M,addToRenderList:g,dispose:R}}function Zv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(b,F,Z,X,nt){let lt=!1;const st=d(X,Z,F);r!==st&&(r=st,c(r.object)),lt=m(b,X,Z,nt),lt&&_(b,X,Z,nt),nt!==null&&t.update(nt,i.ELEMENT_ARRAY_BUFFER),(lt||a)&&(a=!1,y(b,F,Z,X),nt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function d(b,F,Z){const X=Z.wireframe===!0;let nt=n[b.id];nt===void 0&&(nt={},n[b.id]=nt);let lt=nt[F.id];lt===void 0&&(lt={},nt[F.id]=lt);let st=lt[X];return st===void 0&&(st=f(l()),lt[X]=st),st}function f(b){const F=[],Z=[],X=[];for(let nt=0;nt<e;nt++)F[nt]=0,Z[nt]=0,X[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Z,attributeDivisors:X,object:b,attributes:{},index:null}}function m(b,F,Z,X){const nt=r.attributes,lt=F.attributes;let st=0;const ft=Z.getAttributes();for(const et in ft)if(ft[et].location>=0){const Ht=nt[et];let ee=lt[et];if(ee===void 0&&(et==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),et==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor)),Ht===void 0||Ht.attribute!==ee||ee&&Ht.data!==ee.data)return!0;st++}return r.attributesNum!==st||r.index!==X}function _(b,F,Z,X){const nt={},lt=F.attributes;let st=0;const ft=Z.getAttributes();for(const et in ft)if(ft[et].location>=0){let Ht=lt[et];Ht===void 0&&(et==="instanceMatrix"&&b.instanceMatrix&&(Ht=b.instanceMatrix),et==="instanceColor"&&b.instanceColor&&(Ht=b.instanceColor));const ee={};ee.attribute=Ht,Ht&&Ht.data&&(ee.data=Ht.data),nt[et]=ee,st++}r.attributes=nt,r.attributesNum=st,r.index=X}function M(){const b=r.newAttributes;for(let F=0,Z=b.length;F<Z;F++)b[F]=0}function g(b){p(b,0)}function p(b,F){const Z=r.newAttributes,X=r.enabledAttributes,nt=r.attributeDivisors;Z[b]=1,X[b]===0&&(i.enableVertexAttribArray(b),X[b]=1),nt[b]!==F&&(i.vertexAttribDivisor(b,F),nt[b]=F)}function R(){const b=r.newAttributes,F=r.enabledAttributes;for(let Z=0,X=F.length;Z<X;Z++)F[Z]!==b[Z]&&(i.disableVertexAttribArray(Z),F[Z]=0)}function A(b,F,Z,X,nt,lt,st){st===!0?i.vertexAttribIPointer(b,F,Z,nt,lt):i.vertexAttribPointer(b,F,Z,X,nt,lt)}function y(b,F,Z,X){M();const nt=X.attributes,lt=Z.getAttributes(),st=F.defaultAttributeValues;for(const ft in lt){const et=lt[ft];if(et.location>=0){let Ct=nt[ft];if(Ct===void 0&&(ft==="instanceMatrix"&&b.instanceMatrix&&(Ct=b.instanceMatrix),ft==="instanceColor"&&b.instanceColor&&(Ct=b.instanceColor)),Ct!==void 0){const Ht=Ct.normalized,ee=Ct.itemSize,gt=t.get(Ct);if(gt===void 0)continue;const se=gt.buffer,G=gt.type,Mt=gt.bytesPerElement,Vt=G===i.INT||G===i.UNSIGNED_INT||Ct.gpuType===eh;if(Ct.isInterleavedBufferAttribute){const It=Ct.data,ae=It.stride,it=Ct.offset;if(It.isInstancedInterleavedBuffer){for(let u=0;u<et.locationSize;u++)p(et.location+u,It.meshPerAttribute);b.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let u=0;u<et.locationSize;u++)g(et.location+u);i.bindBuffer(i.ARRAY_BUFFER,se);for(let u=0;u<et.locationSize;u++)A(et.location+u,ee/et.locationSize,G,Ht,ae*Mt,(it+ee/et.locationSize*u)*Mt,Vt)}else{if(Ct.isInstancedBufferAttribute){for(let It=0;It<et.locationSize;It++)p(et.location+It,Ct.meshPerAttribute);b.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let It=0;It<et.locationSize;It++)g(et.location+It);i.bindBuffer(i.ARRAY_BUFFER,se);for(let It=0;It<et.locationSize;It++)A(et.location+It,ee/et.locationSize,G,Ht,ee*Mt,ee/et.locationSize*It*Mt,Vt)}}else if(st!==void 0){const Ht=st[ft];if(Ht!==void 0)switch(Ht.length){case 2:i.vertexAttrib2fv(et.location,Ht);break;case 3:i.vertexAttrib3fv(et.location,Ht);break;case 4:i.vertexAttrib4fv(et.location,Ht);break;default:i.vertexAttrib1fv(et.location,Ht)}}}}R()}function O(){P();for(const b in n){const F=n[b];for(const Z in F){const X=F[Z];for(const nt in X)h(X[nt].object),delete X[nt];delete F[Z]}delete n[b]}}function D(b){if(n[b.id]===void 0)return;const F=n[b.id];for(const Z in F){const X=F[Z];for(const nt in X)h(X[nt].object),delete X[nt];delete F[Z]}delete n[b.id]}function T(b){for(const F in n){const Z=n[F];if(Z[b.id]===void 0)continue;const X=Z[b.id];for(const nt in X)h(X[nt].object),delete X[nt];delete Z[b.id]}}function P(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:O,releaseStatesOfGeometry:D,releaseStatesOfProgram:T,initAttributes:M,enableAttribute:g,disableUnusedAttributes:R}}function $v(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function o(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_];e.update(m,n,1)}function l(c,h,d,f){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)a(c[_],h[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let _=0;for(let M=0;M<d;M++)_+=h[M]*f[M];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Kv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==ri&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const P=T===_a&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Fi&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Li&&!P)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=_>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:R,maxVaryings:A,maxFragmentUniforms:y,vertexTextures:O,maxSamples:D}}function Jv(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new vs,o=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,m){const _=d.clippingPlanes,M=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||_===null||_.length===0||r&&!g)r?h(null):c();else{const R=r?0:n,A=R*4;let y=p.clippingState||null;l.value=y,y=h(_,f,A,m);for(let O=0;O!==A;++O)y[O]=e[O];p.clippingState=y,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=R}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,m,_){const M=d!==null?d.length:0;let g=null;if(M!==0){if(g=l.value,_!==!0||g===null){const p=m+M*4,R=f.matrixWorldInverse;o.getNormalMatrix(R),(g===null||g.length<p)&&(g=new Float32Array(p));for(let A=0,y=m;A!==M;++A,y+=4)a.copy(d[A]).applyMatrix4(R,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}function jv(i){let t=new WeakMap;function e(a,o){return o===pc?a.mapping=Er:o===mc&&(a.mapping=wr),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===pc||o===mc)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new fm(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const mr=4,qd=[.125,.215,.35,.446,.526,.582],Ss=20,Il=new Mf,Zd=new Kt;let Ul=null,Nl=0,Fl=0,Ol=!1;const Ms=(1+Math.sqrt(5))/2,fr=1/Ms,$d=[new I(-Ms,fr,0),new I(Ms,fr,0),new I(-fr,0,Ms),new I(fr,0,Ms),new I(0,Ms,-fr),new I(0,Ms,fr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],Qv=new I;class Kd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=Qv}=r;Ul=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Fl=this._renderer.getActiveMipmapLevel(),Ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ul,Nl,Fl),this._renderer.xr.enabled=Ol,t.scissorTest=!1,oo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Er||t.mapping===wr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ul=this._renderer.getRenderTarget(),Nl=this._renderer.getActiveCubeFace(),Fl=this._renderer.getActiveMipmapLevel(),Ol=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:_a,format:ri,colorSpace:Tr,depthBuffer:!1},s=Jd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jd(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=t1(r)),this._blurMaterial=e1(r,t,e)}return s}_compileMaterial(t){const e=new At(this._lodPlanes[0],t);this._renderer.compile(e,Il)}_sceneToCubeUV(t,e,n,s,r){const l=new kn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,m=d.toneMapping;d.getClearColor(Zd),d.toneMapping=es,d.autoClear=!1;const _=new He({name:"PMREM.Background",side:Nn,depthWrite:!1,depthTest:!1}),M=new At(new Fs,_);let g=!1;const p=t.background;p?p.isColor&&(_.color.copy(p),t.background=null,g=!0):(_.color.copy(Zd),g=!0);for(let R=0;R<6;R++){const A=R%3;A===0?(l.up.set(0,c[R],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[R],r.y,r.z)):A===1?(l.up.set(0,0,c[R]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[R],r.z)):(l.up.set(0,c[R],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[R]));const y=this._cubeSize;oo(s,A*y,R>2?y:0,y,y),d.setRenderTarget(s),g&&d.render(M,l),d.render(t,l)}M.geometry.dispose(),M.material.dispose(),d.toneMapping=m,d.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Er||t.mapping===wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jd());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new At(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;oo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Il)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=$d[(s-r-1)%$d.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new At(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ss-1),M=r/_,g=isFinite(r)?1+Math.floor(h*M):Ss;g>Ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ss}`);const p=[];let R=0;for(let T=0;T<Ss;++T){const P=T/M,w=Math.exp(-P*P/2);p.push(w),T===0?R+=w:T<g&&(R+=2*w)}for(let T=0;T<p.length;T++)p[T]=p[T]/R;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:A}=this;f.dTheta.value=_,f.mipInt.value=A-n;const y=this._sizeLods[s],O=3*y*(s>A-mr?s-A+mr:0),D=4*(this._cubeSize-y);oo(e,O,D,3*y,2*y),l.setRenderTarget(e),l.render(d,Il)}}function t1(i){const t=[],e=[],n=[];let s=i;const r=i-mr+1+qd.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-mr?l=qd[a-i+mr-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,_=6,M=3,g=2,p=1,R=new Float32Array(M*_*m),A=new Float32Array(g*_*m),y=new Float32Array(p*_*m);for(let D=0;D<m;D++){const T=D%3*2/3-1,P=D>2?0:-1,w=[T,P,0,T+2/3,P,0,T+2/3,P+1,0,T,P,0,T+2/3,P+1,0,T,P+1,0];R.set(w,M*_*D),A.set(f,g*_*D);const b=[D,D,D,D,D,D];y.set(b,p*_*D)}const O=new rn;O.setAttribute("position",new Fn(R,M)),O.setAttribute("uv",new Fn(A,g)),O.setAttribute("faceIndex",new Fn(y,p)),t.push(O),s>mr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jd(i,t,e){const n=new Us(i,t,e);return n.texture.mapping=Oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function oo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function e1(i,t,e){const n=new Float32Array(Ss),s=new I(0,1,0);return new is({name:"SphericalGaussianBlur",defines:{n:Ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Mh(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function jd(){return new is({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mh(),fragmentShader:`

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
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Qd(){return new is({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ts,depthTest:!1,depthWrite:!1})}function Mh(){return`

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
	`}function n1(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===pc||l===mc,h=l===Er||l===wr;if(c||h){let d=t.get(o);const f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Kd(i)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{const m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Kd(i)),d=c?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function i1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&yo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function s1(i,t,e,n){const s={},r=new WeakMap;function a(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);f.removeEventListener("dispose",a),delete s[f.id];const m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER)}function c(d){const f=[],m=d.index,_=d.attributes.position;let M=0;if(m!==null){const R=m.array;M=m.version;for(let A=0,y=R.length;A<y;A+=3){const O=R[A+0],D=R[A+1],T=R[A+2];f.push(O,D,D,T,T,O)}}else if(_!==void 0){const R=_.array;M=_.version;for(let A=0,y=R.length/3-1;A<y;A+=3){const O=A+0,D=A+1,T=A+2;f.push(O,D,D,T,T,O)}}else return;const g=new(Ku(f)?tf:Qu)(f,1);g.version=M;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){const f=r.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function r1(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*a),e.update(m,n,1)}function c(f,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,f*a,_),e.update(m,n,_))}function h(f,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,_);let g=0;for(let p=0;p<_;p++)g+=m[p];e.update(g,n,1)}function d(f,m,_,M){if(_===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/a,m[p],M[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,M,0,_);let p=0;for(let R=0;R<_;R++)p+=m[R]*M[R];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function a1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function o1(i,t,e){const n=new WeakMap,s=new Ze;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==d){let b=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",b)};var m=b;f!==void 0&&f.texture.dispose();const _=o.morphAttributes.position!==void 0,M=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],R=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let y=0;_===!0&&(y=1),M===!0&&(y=2),g===!0&&(y=3);let O=o.attributes.position.count*y,D=1;O>t.maxTextureSize&&(D=Math.ceil(O/t.maxTextureSize),O=t.maxTextureSize);const T=new Float32Array(O*D*4*d),P=new Ju(T,O,D,d);P.type=Li,P.needsUpdate=!0;const w=y*4;for(let F=0;F<d;F++){const Z=p[F],X=R[F],nt=A[F],lt=O*D*4*F;for(let st=0;st<Z.count;st++){const ft=st*w;_===!0&&(s.fromBufferAttribute(Z,st),T[lt+ft+0]=s.x,T[lt+ft+1]=s.y,T[lt+ft+2]=s.z,T[lt+ft+3]=0),M===!0&&(s.fromBufferAttribute(X,st),T[lt+ft+4]=s.x,T[lt+ft+5]=s.y,T[lt+ft+6]=s.z,T[lt+ft+7]=0),g===!0&&(s.fromBufferAttribute(nt,st),T[lt+ft+8]=s.x,T[lt+ft+9]=s.y,T[lt+ft+10]=s.z,T[lt+ft+11]=nt.itemSize===4?s.w:1)}}f={count:d,texture:P,size:new zt(O,D)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let _=0;for(let g=0;g<c.length;g++)_+=c[g];const M=o.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function l1(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}const Sf=new wn,tu=new lf(1,1),bf=new Ju,Ef=new K0,wf=new sf,eu=[],nu=[],iu=new Float32Array(16),su=new Float32Array(9),ru=new Float32Array(4);function Dr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=eu[s];if(r===void 0&&(r=new Float32Array(s),eu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function dn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ho(i,t){let e=nu[t];e===void 0&&(e=new Int32Array(t),nu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function c1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function h1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2fv(this.addr,t),un(e,t)}}function d1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(dn(e,t))return;i.uniform3fv(this.addr,t),un(e,t)}}function u1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4fv(this.addr,t),un(e,t)}}function f1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(dn(e,n))return;ru.set(n),i.uniformMatrix2fv(this.addr,!1,ru),un(e,n)}}function p1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(dn(e,n))return;su.set(n),i.uniformMatrix3fv(this.addr,!1,su),un(e,n)}}function m1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(dn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(dn(e,n))return;iu.set(n),i.uniformMatrix4fv(this.addr,!1,iu),un(e,n)}}function g1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2iv(this.addr,t),un(e,t)}}function v1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3iv(this.addr,t),un(e,t)}}function x1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4iv(this.addr,t),un(e,t)}}function M1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function y1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(dn(e,t))return;i.uniform2uiv(this.addr,t),un(e,t)}}function S1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(dn(e,t))return;i.uniform3uiv(this.addr,t),un(e,t)}}function b1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(dn(e,t))return;i.uniform4uiv(this.addr,t),un(e,t)}}function E1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(tu.compareFunction=$u,r=tu):r=Sf,e.setTexture2D(t||r,s)}function w1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ef,s)}function T1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||wf,s)}function A1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bf,s)}function R1(i){switch(i){case 5126:return c1;case 35664:return h1;case 35665:return d1;case 35666:return u1;case 35674:return f1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return g1;case 35667:case 35671:return _1;case 35668:case 35672:return v1;case 35669:case 35673:return x1;case 5125:return M1;case 36294:return y1;case 36295:return S1;case 36296:return b1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return A1}}function C1(i,t){i.uniform1fv(this.addr,t)}function P1(i,t){const e=Dr(t,this.size,2);i.uniform2fv(this.addr,e)}function L1(i,t){const e=Dr(t,this.size,3);i.uniform3fv(this.addr,e)}function D1(i,t){const e=Dr(t,this.size,4);i.uniform4fv(this.addr,e)}function I1(i,t){const e=Dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function U1(i,t){const e=Dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function N1(i,t){const e=Dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function F1(i,t){i.uniform1iv(this.addr,t)}function O1(i,t){i.uniform2iv(this.addr,t)}function B1(i,t){i.uniform3iv(this.addr,t)}function z1(i,t){i.uniform4iv(this.addr,t)}function k1(i,t){i.uniform1uiv(this.addr,t)}function H1(i,t){i.uniform2uiv(this.addr,t)}function G1(i,t){i.uniform3uiv(this.addr,t)}function V1(i,t){i.uniform4uiv(this.addr,t)}function W1(i,t,e){const n=this.cache,s=t.length,r=Ho(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Sf,r[a])}function X1(i,t,e){const n=this.cache,s=t.length,r=Ho(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ef,r[a])}function Y1(i,t,e){const n=this.cache,s=t.length,r=Ho(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||wf,r[a])}function q1(i,t,e){const n=this.cache,s=t.length,r=Ho(e,s);dn(n,r)||(i.uniform1iv(this.addr,r),un(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||bf,r[a])}function Z1(i){switch(i){case 5126:return C1;case 35664:return P1;case 35665:return L1;case 35666:return D1;case 35674:return I1;case 35675:return U1;case 35676:return N1;case 5124:case 35670:return F1;case 35667:case 35671:return O1;case 35668:case 35672:return B1;case 35669:case 35673:return z1;case 5125:return k1;case 36294:return H1;case 36295:return G1;case 36296:return V1;case 35678:case 36198:case 36298:case 36306:case 35682:return W1;case 35679:case 36299:case 36307:return X1;case 35680:case 36300:case 36308:case 36293:return Y1;case 36289:case 36303:case 36311:case 36292:return q1}}class $1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=R1(e.type)}}class K1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Z1(e.type)}}class J1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Bl=/(\w+)(\])?(\[|\.)?/g;function au(i,t){i.seq.push(t),i.map[t.id]=t}function j1(i,t,e){const n=i.name,s=n.length;for(Bl.lastIndex=0;;){const r=Bl.exec(n),a=Bl.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){au(e,c===void 0?new $1(o,i,t):new K1(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new J1(o),au(e,d)),e=d}}}class So{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);j1(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function ou(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Q1=37297;let tx=0;function ex(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const lu=new xe;function nx(i){ke._getMatrix(lu,ke.workingColorSpace,i);const t=`mat3( ${lu.elements.map(e=>e.toFixed(4))} )`;switch(ke.getTransfer(i)){case To:return[t,"LinearTransferOETF"];case qe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ex(i.getShaderSource(t),a)}else return s}function ix(i,t){const e=nx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function sx(i,t){let e;switch(t){case l0:e="Linear";break;case c0:e="Reinhard";break;case h0:e="Cineon";break;case Fu:e="ACESFilmic";break;case u0:e="AgX";break;case f0:e="Neutral";break;case d0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const lo=new I;function rx(){ke.getLuminanceCoefficients(lo);const i=lo.x.toFixed(4),t=lo.y.toFixed(4),e=lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ax(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jr).join(`
`)}function ox(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function lx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Jr(i){return i!==""}function hu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function du(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function $c(i){return i.replace(cx,dx)}const hx=new Map;function dx(i,t){let e=ye[t];if(e===void 0){const n=hx.get(t);if(n!==void 0)e=ye[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $c(e)}const ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uu(i){return i.replace(ux,fx)}function fx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function px(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Iu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Uu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ai&&(t="SHADOWMAP_TYPE_VSM"),t}function mx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Er:case wr:t="ENVMAP_TYPE_CUBE";break;case Oo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function gx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case wr:t="ENVMAP_MODE_REFRACTION";break}return t}function _x(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Nu:t="ENVMAP_BLENDING_MULTIPLY";break;case a0:t="ENVMAP_BLENDING_MIX";break;case o0:t="ENVMAP_BLENDING_ADD";break}return t}function vx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function xx(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=px(e),c=mx(e),h=gx(e),d=_x(e),f=vx(e),m=ax(e),_=ox(r),M=s.createProgram();let g,p,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Jr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Jr).join(`
`),p.length>0&&(p+=`
`)):(g=[fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jr).join(`
`),p=[fu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?ye.tonemapping_pars_fragment:"",e.toneMapping!==es?sx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ye.colorspace_pars_fragment,ix("linearToOutputTexel",e.outputColorSpace),rx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jr).join(`
`)),a=$c(a),a=hu(a,e),a=du(a,e),o=$c(o),o=hu(o,e),o=du(o,e),a=uu(a),o=uu(o),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===od?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const A=R+g+a,y=R+p+o,O=ou(s,s.VERTEX_SHADER,A),D=ou(s,s.FRAGMENT_SHADER,y);s.attachShader(M,O),s.attachShader(M,D),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function T(F){if(i.debug.checkShaderErrors){const Z=s.getProgramInfoLog(M).trim(),X=s.getShaderInfoLog(O).trim(),nt=s.getShaderInfoLog(D).trim();let lt=!0,st=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(lt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,O,D);else{const ft=cu(s,O,"vertex"),et=cu(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+Z+`
`+ft+`
`+et)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(X===""||nt==="")&&(st=!1);st&&(F.diagnostics={runnable:lt,programLog:Z,vertexShader:{log:X,prefix:g},fragmentShader:{log:nt,prefix:p}})}s.deleteShader(O),s.deleteShader(D),P=new So(s,M),w=lx(s,M)}let P;this.getUniforms=function(){return P===void 0&&T(this),P};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(M,Q1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tx++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=O,this.fragmentShader=D,this}let Mx=0;class yx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Sx(t),e.set(t,n)),n}}class Sx{constructor(t){this.id=Mx++,this.code=t,this.usedTimes=0}}function bx(i,t,e,n,s,r,a){const o=new ch,l=new yx,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,b,F,Z,X){const nt=Z.fog,lt=X.geometry,st=w.isMeshStandardMaterial?Z.environment:null,ft=(w.isMeshStandardMaterial?e:t).get(w.envMap||st),et=ft&&ft.mapping===Oo?ft.image.height:null,Ct=_[w.type];w.precision!==null&&(m=s.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));const Ht=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,ee=Ht!==void 0?Ht.length:0;let gt=0;lt.morphAttributes.position!==void 0&&(gt=1),lt.morphAttributes.normal!==void 0&&(gt=2),lt.morphAttributes.color!==void 0&&(gt=3);let se,G,Mt,Vt;if(Ct){const Le=di[Ct];se=Le.vertexShader,G=Le.fragmentShader}else se=w.vertexShader,G=w.fragmentShader,l.update(w),Mt=l.getVertexShaderID(w),Vt=l.getFragmentShaderID(w);const It=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),it=X.isInstancedMesh===!0,u=X.isBatchedMesh===!0,z=!!w.map,B=!!w.matcap,j=!!ft,C=!!w.aoMap,St=!!w.lightMap,xt=!!w.bumpMap,ne=!!w.normalMap,Tt=!!w.displacementMap,Wt=!!w.emissiveMap,Xt=!!w.metalnessMap,L=!!w.roughnessMap,S=w.anisotropy>0,Y=w.clearcoat>0,ht=w.dispersion>0,pt=w.iridescence>0,rt=w.sheen>0,Jt=w.transmission>0,wt=S&&!!w.anisotropyMap,Et=Y&&!!w.clearcoatMap,he=Y&&!!w.clearcoatNormalMap,yt=Y&&!!w.clearcoatRoughnessMap,Nt=pt&&!!w.iridescenceMap,le=pt&&!!w.iridescenceThicknessMap,pe=rt&&!!w.sheenColorMap,Zt=rt&&!!w.sheenRoughnessMap,be=!!w.specularMap,ue=!!w.specularColorMap,Pe=!!w.specularIntensityMap,k=Jt&&!!w.transmissionMap,Ft=Jt&&!!w.thicknessMap,tt=!!w.gradientMap,ct=!!w.alphaMap,Lt=w.alphaTest>0,Rt=!!w.alphaHash,me=!!w.extensions;let Qe=es;w.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(Qe=i.toneMapping);const an={shaderID:Ct,shaderType:w.type,shaderName:w.name,vertexShader:se,fragmentShader:G,defines:w.defines,customVertexShaderID:Mt,customFragmentShaderID:Vt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:u,batchingColor:u&&X._colorsTexture!==null,instancing:it,instancingColor:it&&X.instanceColor!==null,instancingMorph:it&&X.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:Tr,alphaToCoverage:!!w.alphaToCoverage,map:z,matcap:B,envMap:j,envMapMode:j&&ft.mapping,envMapCubeUVHeight:et,aoMap:C,lightMap:St,bumpMap:xt,normalMap:ne,displacementMap:f&&Tt,emissiveMap:Wt,normalMapObjectSpace:ne&&w.normalMapType===_0,normalMapTangentSpace:ne&&w.normalMapType===Zu,metalnessMap:Xt,roughnessMap:L,anisotropy:S,anisotropyMap:wt,clearcoat:Y,clearcoatMap:Et,clearcoatNormalMap:he,clearcoatRoughnessMap:yt,dispersion:ht,iridescence:pt,iridescenceMap:Nt,iridescenceThicknessMap:le,sheen:rt,sheenColorMap:pe,sheenRoughnessMap:Zt,specularMap:be,specularColorMap:ue,specularIntensityMap:Pe,transmission:Jt,transmissionMap:k,thicknessMap:Ft,gradientMap:tt,opaque:w.transparent===!1&&w.blending===vr&&w.alphaToCoverage===!1,alphaMap:ct,alphaTest:Lt,alphaHash:Rt,combine:w.combine,mapUv:z&&M(w.map.channel),aoMapUv:C&&M(w.aoMap.channel),lightMapUv:St&&M(w.lightMap.channel),bumpMapUv:xt&&M(w.bumpMap.channel),normalMapUv:ne&&M(w.normalMap.channel),displacementMapUv:Tt&&M(w.displacementMap.channel),emissiveMapUv:Wt&&M(w.emissiveMap.channel),metalnessMapUv:Xt&&M(w.metalnessMap.channel),roughnessMapUv:L&&M(w.roughnessMap.channel),anisotropyMapUv:wt&&M(w.anisotropyMap.channel),clearcoatMapUv:Et&&M(w.clearcoatMap.channel),clearcoatNormalMapUv:he&&M(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&M(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&M(w.iridescenceMap.channel),iridescenceThicknessMapUv:le&&M(w.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&M(w.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&M(w.sheenRoughnessMap.channel),specularMapUv:be&&M(w.specularMap.channel),specularColorMapUv:ue&&M(w.specularColorMap.channel),specularIntensityMapUv:Pe&&M(w.specularIntensityMap.channel),transmissionMapUv:k&&M(w.transmissionMap.channel),thicknessMapUv:Ft&&M(w.thicknessMap.channel),alphaMapUv:ct&&M(w.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(ne||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!lt.attributes.uv&&(z||ct),fog:!!nt,useFog:w.fog===!0,fogExp2:!!nt&&nt.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ae,skinning:X.isSkinnedMesh===!0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:gt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,decodeVideoTexture:z&&w.map.isVideoTexture===!0&&ke.getTransfer(w.map.colorSpace)===qe,decodeVideoTextureEmissive:Wt&&w.emissiveMap.isVideoTexture===!0&&ke.getTransfer(w.emissiveMap.colorSpace)===qe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===En,flipSided:w.side===Nn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:me&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&w.extensions.multiDraw===!0||u)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return an.vertexUv1s=c.has(1),an.vertexUv2s=c.has(2),an.vertexUv3s=c.has(3),c.clear(),an}function p(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const F in w.defines)b.push(F),b.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(R(b,w),A(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function R(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function A(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){const b=_[w.type];let F;if(b){const Z=di[b];F=cm.clone(Z.uniforms)}else F=w.uniforms;return F}function O(w,b){let F;for(let Z=0,X=h.length;Z<X;Z++){const nt=h[Z];if(nt.cacheKey===b){F=nt,++F.usedTimes;break}}return F===void 0&&(F=new xx(i,b,w,r),h.push(F)),F}function D(w){if(--w.usedTimes===0){const b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function T(w){l.remove(w)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:O,releaseProgram:D,releaseShaderCache:T,programs:h,dispose:P}}function Ex(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function wx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function pu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,m,_,M,g){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:m,groupOrder:_,renderOrder:d.renderOrder,z:M,group:g},i[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=m,p.groupOrder=_,p.renderOrder=d.renderOrder,p.z=M,p.group=g),t++,p}function o(d,f,m,_,M,g){const p=a(d,f,m,_,M,g);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):e.push(p)}function l(d,f,m,_,M,g){const p=a(d,f,m,_,M,g);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||wx),n.length>1&&n.sort(f||pu),s.length>1&&s.sort(f||pu)}function h(){for(let d=t,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Tx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new mu,i.set(n,[a])):s>=r.length?(a=new mu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ax(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Kt};break;case"SpotLight":e={position:new I,direction:new I,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Rx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Cx=0;function Px(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Lx(i){const t=new Ax,e=Rx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,r=new $e,a=new $e;function o(c){let h=0,d=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let m=0,_=0,M=0,g=0,p=0,R=0,A=0,y=0,O=0,D=0,T=0;c.sort(Px);for(let w=0,b=c.length;w<b;w++){const F=c[w],Z=F.color,X=F.intensity,nt=F.distance,lt=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=Z.r*X,d+=Z.g*X,f+=Z.b*X;else if(F.isLightProbe){for(let st=0;st<9;st++)n.probe[st].addScaledVector(F.sh.coefficients[st],X);T++}else if(F.isDirectionalLight){const st=t.get(F);if(st.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const ft=F.shadow,et=e.get(F);et.shadowIntensity=ft.intensity,et.shadowBias=ft.bias,et.shadowNormalBias=ft.normalBias,et.shadowRadius=ft.radius,et.shadowMapSize=ft.mapSize,n.directionalShadow[m]=et,n.directionalShadowMap[m]=lt,n.directionalShadowMatrix[m]=F.shadow.matrix,R++}n.directional[m]=st,m++}else if(F.isSpotLight){const st=t.get(F);st.position.setFromMatrixPosition(F.matrixWorld),st.color.copy(Z).multiplyScalar(X),st.distance=nt,st.coneCos=Math.cos(F.angle),st.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),st.decay=F.decay,n.spot[M]=st;const ft=F.shadow;if(F.map&&(n.spotLightMap[O]=F.map,O++,ft.updateMatrices(F),F.castShadow&&D++),n.spotLightMatrix[M]=ft.matrix,F.castShadow){const et=e.get(F);et.shadowIntensity=ft.intensity,et.shadowBias=ft.bias,et.shadowNormalBias=ft.normalBias,et.shadowRadius=ft.radius,et.shadowMapSize=ft.mapSize,n.spotShadow[M]=et,n.spotShadowMap[M]=lt,y++}M++}else if(F.isRectAreaLight){const st=t.get(F);st.color.copy(Z).multiplyScalar(X),st.halfWidth.set(F.width*.5,0,0),st.halfHeight.set(0,F.height*.5,0),n.rectArea[g]=st,g++}else if(F.isPointLight){const st=t.get(F);if(st.color.copy(F.color).multiplyScalar(F.intensity),st.distance=F.distance,st.decay=F.decay,F.castShadow){const ft=F.shadow,et=e.get(F);et.shadowIntensity=ft.intensity,et.shadowBias=ft.bias,et.shadowNormalBias=ft.normalBias,et.shadowRadius=ft.radius,et.shadowMapSize=ft.mapSize,et.shadowCameraNear=ft.camera.near,et.shadowCameraFar=ft.camera.far,n.pointShadow[_]=et,n.pointShadowMap[_]=lt,n.pointShadowMatrix[_]=F.shadow.matrix,A++}n.point[_]=st,_++}else if(F.isHemisphereLight){const st=t.get(F);st.skyColor.copy(F.color).multiplyScalar(X),st.groundColor.copy(F.groundColor).multiplyScalar(X),n.hemi[p]=st,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const P=n.hash;(P.directionalLength!==m||P.pointLength!==_||P.spotLength!==M||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==R||P.numPointShadows!==A||P.numSpotShadows!==y||P.numSpotMaps!==O||P.numLightProbes!==T)&&(n.directional.length=m,n.spot.length=M,n.rectArea.length=g,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=y+O-D,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=T,P.directionalLength=m,P.pointLength=_,P.spotLength=M,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=R,P.numPointShadows=A,P.numSpotShadows=y,P.numSpotMaps=O,P.numLightProbes=T,n.version=Cx++)}function l(c,h){let d=0,f=0,m=0,_=0,M=0;const g=h.matrixWorldInverse;for(let p=0,R=c.length;p<R;p++){const A=c[p];if(A.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(A.isSpotLight){const y=n.spot[m];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),m++}else if(A.isRectAreaLight){const y=n.rectArea[_];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(A.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(A.width*.5,0,0),y.halfHeight.set(0,A.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),_++}else if(A.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(g),f++}else if(A.isHemisphereLight){const y=n.hemi[M];y.direction.setFromMatrixPosition(A.matrixWorld),y.direction.transformDirection(g),M++}}}return{setup:o,setupView:l,state:n}}function gu(i){const t=new Lx(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Dx(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new gu(i),t.set(s,[o])):r>=a.length?(o=new gu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const Ix=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ux=`uniform sampler2D shadow_pass;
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
}`;function Nx(i,t,e){let n=new uh;const s=new zt,r=new zt,a=new Ze,o=new jm({depthPacking:g0}),l=new Qm,c={},h=e.maxTextureSize,d={[ns]:Nn,[Nn]:ns,[En]:En},f=new is({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:Ix,fragmentShader:Ux}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new rn;_.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new At(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Iu;let p=this.type;this.render=function(D,T,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||D.length===0)return;const w=i.getRenderTarget(),b=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(ts),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const X=p!==Ai&&this.type===Ai,nt=p===Ai&&this.type!==Ai;for(let lt=0,st=D.length;lt<st;lt++){const ft=D[lt],et=ft.shadow;if(et===void 0){console.warn("THREE.WebGLShadowMap:",ft,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);const Ct=et.getFrameExtents();if(s.multiply(Ct),r.copy(et.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Ct.x),s.x=r.x*Ct.x,et.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Ct.y),s.y=r.y*Ct.y,et.mapSize.y=r.y)),et.map===null||X===!0||nt===!0){const ee=this.type!==Ai?{minFilter:oi,magFilter:oi}:{};et.map!==null&&et.map.dispose(),et.map=new Us(s.x,s.y,ee),et.map.texture.name=ft.name+".shadowMap",et.camera.updateProjectionMatrix()}i.setRenderTarget(et.map),i.clear();const Ht=et.getViewportCount();for(let ee=0;ee<Ht;ee++){const gt=et.getViewport(ee);a.set(r.x*gt.x,r.y*gt.y,r.x*gt.z,r.y*gt.w),Z.viewport(a),et.updateMatrices(ft,ee),n=et.getFrustum(),y(T,P,et.camera,ft,this.type)}et.isPointLightShadow!==!0&&this.type===Ai&&R(et,P),et.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,b,F)};function R(D,T){const P=t.update(M);f.defines.VSM_SAMPLES!==D.blurSamples&&(f.defines.VSM_SAMPLES=D.blurSamples,m.defines.VSM_SAMPLES=D.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Us(s.x,s.y)),f.uniforms.shadow_pass.value=D.map.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(T,null,P,f,M,null),m.uniforms.shadow_pass.value=D.mapPass.texture,m.uniforms.resolution.value=D.mapSize,m.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(T,null,P,m,M,null)}function A(D,T,P,w){let b=null;const F=P.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(F!==void 0)b=F;else if(b=P.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const Z=b.uuid,X=T.uuid;let nt=c[Z];nt===void 0&&(nt={},c[Z]=nt);let lt=nt[X];lt===void 0&&(lt=b.clone(),nt[X]=lt,T.addEventListener("dispose",O)),b=lt}if(b.visible=T.visible,b.wireframe=T.wireframe,w===Ai?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:d[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const Z=i.properties.get(b);Z.light=P}return b}function y(D,T,P,w,b){if(D.visible===!1)return;if(D.layers.test(T.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&b===Ai)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,D.matrixWorld);const X=t.update(D),nt=D.material;if(Array.isArray(nt)){const lt=X.groups;for(let st=0,ft=lt.length;st<ft;st++){const et=lt[st],Ct=nt[et.materialIndex];if(Ct&&Ct.visible){const Ht=A(D,Ct,w,b);D.onBeforeShadow(i,D,T,P,X,Ht,et),i.renderBufferDirect(P,null,X,Ht,D,et),D.onAfterShadow(i,D,T,P,X,Ht,et)}}}else if(nt.visible){const lt=A(D,nt,w,b);D.onBeforeShadow(i,D,T,P,X,lt,null),i.renderBufferDirect(P,null,X,lt,D,null),D.onAfterShadow(i,D,T,P,X,lt,null)}}const Z=D.children;for(let X=0,nt=Z.length;X<nt;X++)y(Z[X],T,P,w,b)}function O(D){D.target.removeEventListener("dispose",O);for(const P in c){const w=c[P],b=D.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const Fx={[oc]:lc,[cc]:uc,[hc]:fc,[br]:dc,[lc]:oc,[uc]:cc,[fc]:hc,[dc]:br};function Ox(i,t){function e(){let k=!1;const Ft=new Ze;let tt=null;const ct=new Ze(0,0,0,0);return{setMask:function(Lt){tt!==Lt&&!k&&(i.colorMask(Lt,Lt,Lt,Lt),tt=Lt)},setLocked:function(Lt){k=Lt},setClear:function(Lt,Rt,me,Qe,an){an===!0&&(Lt*=Qe,Rt*=Qe,me*=Qe),Ft.set(Lt,Rt,me,Qe),ct.equals(Ft)===!1&&(i.clearColor(Lt,Rt,me,Qe),ct.copy(Ft))},reset:function(){k=!1,tt=null,ct.set(-1,0,0,0)}}}function n(){let k=!1,Ft=!1,tt=null,ct=null,Lt=null;return{setReversed:function(Rt){if(Ft!==Rt){const me=t.get("EXT_clip_control");Rt?me.clipControlEXT(me.LOWER_LEFT_EXT,me.ZERO_TO_ONE_EXT):me.clipControlEXT(me.LOWER_LEFT_EXT,me.NEGATIVE_ONE_TO_ONE_EXT),Ft=Rt;const Qe=Lt;Lt=null,this.setClear(Qe)}},getReversed:function(){return Ft},setTest:function(Rt){Rt?It(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(Rt){tt!==Rt&&!k&&(i.depthMask(Rt),tt=Rt)},setFunc:function(Rt){if(Ft&&(Rt=Fx[Rt]),ct!==Rt){switch(Rt){case oc:i.depthFunc(i.NEVER);break;case lc:i.depthFunc(i.ALWAYS);break;case cc:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case hc:i.depthFunc(i.EQUAL);break;case dc:i.depthFunc(i.GEQUAL);break;case uc:i.depthFunc(i.GREATER);break;case fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Rt}},setLocked:function(Rt){k=Rt},setClear:function(Rt){Lt!==Rt&&(Ft&&(Rt=1-Rt),i.clearDepth(Rt),Lt=Rt)},reset:function(){k=!1,tt=null,ct=null,Lt=null,Ft=!1}}}function s(){let k=!1,Ft=null,tt=null,ct=null,Lt=null,Rt=null,me=null,Qe=null,an=null;return{setTest:function(Le){k||(Le?It(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(Le){Ft!==Le&&!k&&(i.stencilMask(Le),Ft=Le)},setFunc:function(Le,Tn,Wn){(tt!==Le||ct!==Tn||Lt!==Wn)&&(i.stencilFunc(Le,Tn,Wn),tt=Le,ct=Tn,Lt=Wn)},setOp:function(Le,Tn,Wn){(Rt!==Le||me!==Tn||Qe!==Wn)&&(i.stencilOp(Le,Tn,Wn),Rt=Le,me=Tn,Qe=Wn)},setLocked:function(Le){k=Le},setClear:function(Le){an!==Le&&(i.clearStencil(Le),an=Le)},reset:function(){k=!1,Ft=null,tt=null,ct=null,Lt=null,Rt=null,me=null,Qe=null,an=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,m=[],_=null,M=!1,g=null,p=null,R=null,A=null,y=null,O=null,D=null,T=new Kt(0,0,0),P=0,w=!1,b=null,F=null,Z=null,X=null,nt=null;const lt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let st=!1,ft=0;const et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(et)[1]),st=ft>=1):et.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),st=ft>=2);let Ct=null,Ht={};const ee=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),se=new Ze().fromArray(ee),G=new Ze().fromArray(gt);function Mt(k,Ft,tt,ct){const Lt=new Uint8Array(4),Rt=i.createTexture();i.bindTexture(k,Rt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let me=0;me<tt;me++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Ft,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(Ft+me,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Rt}const Vt={};Vt[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),It(i.DEPTH_TEST),a.setFunc(br),xt(!1),ne(id),It(i.CULL_FACE),C(ts);function It(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function ae(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function it(k,Ft){return d[k]!==Ft?(i.bindFramebuffer(k,Ft),d[k]=Ft,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Ft),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Ft),!0):!1}function u(k,Ft){let tt=m,ct=!1;if(k){tt=f.get(Ft),tt===void 0&&(tt=[],f.set(Ft,tt));const Lt=k.textures;if(tt.length!==Lt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let Rt=0,me=Lt.length;Rt<me;Rt++)tt[Rt]=i.COLOR_ATTACHMENT0+Rt;tt.length=Lt.length,ct=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,ct=!0);ct&&i.drawBuffers(tt)}function z(k){return _!==k?(i.useProgram(k),_=k,!0):!1}const B={[ys]:i.FUNC_ADD,[Vp]:i.FUNC_SUBTRACT,[Wp]:i.FUNC_REVERSE_SUBTRACT};B[Xp]=i.MIN,B[Yp]=i.MAX;const j={[qp]:i.ZERO,[Zp]:i.ONE,[$p]:i.SRC_COLOR,[rc]:i.SRC_ALPHA,[e0]:i.SRC_ALPHA_SATURATE,[Qp]:i.DST_COLOR,[Jp]:i.DST_ALPHA,[Kp]:i.ONE_MINUS_SRC_COLOR,[ac]:i.ONE_MINUS_SRC_ALPHA,[t0]:i.ONE_MINUS_DST_COLOR,[jp]:i.ONE_MINUS_DST_ALPHA,[n0]:i.CONSTANT_COLOR,[i0]:i.ONE_MINUS_CONSTANT_COLOR,[s0]:i.CONSTANT_ALPHA,[r0]:i.ONE_MINUS_CONSTANT_ALPHA};function C(k,Ft,tt,ct,Lt,Rt,me,Qe,an,Le){if(k===ts){M===!0&&(ae(i.BLEND),M=!1);return}if(M===!1&&(It(i.BLEND),M=!0),k!==Gp){if(k!==g||Le!==w){if((p!==ys||y!==ys)&&(i.blendEquation(i.FUNC_ADD),p=ys,y=ys),Le)switch(k){case vr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wo:i.blendFunc(i.ONE,i.ONE);break;case sd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case vr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case sd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}R=null,A=null,O=null,D=null,T.set(0,0,0),P=0,g=k,w=Le}return}Lt=Lt||Ft,Rt=Rt||tt,me=me||ct,(Ft!==p||Lt!==y)&&(i.blendEquationSeparate(B[Ft],B[Lt]),p=Ft,y=Lt),(tt!==R||ct!==A||Rt!==O||me!==D)&&(i.blendFuncSeparate(j[tt],j[ct],j[Rt],j[me]),R=tt,A=ct,O=Rt,D=me),(Qe.equals(T)===!1||an!==P)&&(i.blendColor(Qe.r,Qe.g,Qe.b,an),T.copy(Qe),P=an),g=k,w=!1}function St(k,Ft){k.side===En?ae(i.CULL_FACE):It(i.CULL_FACE);let tt=k.side===Nn;Ft&&(tt=!tt),xt(tt),k.blending===vr&&k.transparent===!1?C(ts):C(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);const ct=k.stencilWrite;o.setTest(ct),ct&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Wt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?It(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function xt(k){b!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),b=k)}function ne(k){k!==kp?(It(i.CULL_FACE),k!==F&&(k===id?i.cullFace(i.BACK):k===Hp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),F=k}function Tt(k){k!==Z&&(st&&i.lineWidth(k),Z=k)}function Wt(k,Ft,tt){k?(It(i.POLYGON_OFFSET_FILL),(X!==Ft||nt!==tt)&&(i.polygonOffset(Ft,tt),X=Ft,nt=tt)):ae(i.POLYGON_OFFSET_FILL)}function Xt(k){k?It(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function L(k){k===void 0&&(k=i.TEXTURE0+lt-1),Ct!==k&&(i.activeTexture(k),Ct=k)}function S(k,Ft,tt){tt===void 0&&(Ct===null?tt=i.TEXTURE0+lt-1:tt=Ct);let ct=Ht[tt];ct===void 0&&(ct={type:void 0,texture:void 0},Ht[tt]=ct),(ct.type!==k||ct.texture!==Ft)&&(Ct!==tt&&(i.activeTexture(tt),Ct=tt),i.bindTexture(k,Ft||Vt[k]),ct.type=k,ct.texture=Ft)}function Y(){const k=Ht[Ct];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ht(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Jt(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(k){se.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),se.copy(k))}function Zt(k){G.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),G.copy(k))}function be(k,Ft){let tt=c.get(Ft);tt===void 0&&(tt=new WeakMap,c.set(Ft,tt));let ct=tt.get(k);ct===void 0&&(ct=i.getUniformBlockIndex(Ft,k.name),tt.set(k,ct))}function ue(k,Ft){const ct=c.get(Ft).get(k);l.get(Ft)!==ct&&(i.uniformBlockBinding(Ft,ct,k.__bindingPointIndex),l.set(Ft,ct))}function Pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Ct=null,Ht={},d={},f=new WeakMap,m=[],_=null,M=!1,g=null,p=null,R=null,A=null,y=null,O=null,D=null,T=new Kt(0,0,0),P=0,w=!1,b=null,F=null,Z=null,X=null,nt=null,se.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:It,disable:ae,bindFramebuffer:it,drawBuffers:u,useProgram:z,setBlending:C,setMaterial:St,setFlipSided:xt,setCullFace:ne,setLineWidth:Tt,setPolygonOffset:Wt,setScissorTest:Xt,activeTexture:L,bindTexture:S,unbindTexture:Y,compressedTexImage2D:ht,compressedTexImage3D:pt,texImage2D:Nt,texImage3D:le,updateUBOMapping:be,uniformBlockBinding:ue,texStorage2D:he,texStorage3D:yt,texSubImage2D:rt,texSubImage3D:Jt,compressedTexSubImage2D:wt,compressedTexSubImage3D:Et,scissor:pe,viewport:Zt,reset:Pe}}function Bx(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new zt,h=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,S){return m?new OffscreenCanvas(L,S):da("canvas")}function M(L,S,Y){let ht=1;const pt=Xt(L);if((pt.width>Y||pt.height>Y)&&(ht=Y/Math.max(pt.width,pt.height)),ht<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const rt=Math.floor(ht*pt.width),Jt=Math.floor(ht*pt.height);d===void 0&&(d=_(rt,Jt));const wt=S?_(rt,Jt):d;return wt.width=rt,wt.height=Jt,wt.getContext("2d").drawImage(L,0,0,rt,Jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+rt+"x"+Jt+")."),wt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(L,S,Y,ht,pt=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let rt=S;if(S===i.RED&&(Y===i.FLOAT&&(rt=i.R32F),Y===i.HALF_FLOAT&&(rt=i.R16F),Y===i.UNSIGNED_BYTE&&(rt=i.R8)),S===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.R8UI),Y===i.UNSIGNED_SHORT&&(rt=i.R16UI),Y===i.UNSIGNED_INT&&(rt=i.R32UI),Y===i.BYTE&&(rt=i.R8I),Y===i.SHORT&&(rt=i.R16I),Y===i.INT&&(rt=i.R32I)),S===i.RG&&(Y===i.FLOAT&&(rt=i.RG32F),Y===i.HALF_FLOAT&&(rt=i.RG16F),Y===i.UNSIGNED_BYTE&&(rt=i.RG8)),S===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RG16UI),Y===i.UNSIGNED_INT&&(rt=i.RG32UI),Y===i.BYTE&&(rt=i.RG8I),Y===i.SHORT&&(rt=i.RG16I),Y===i.INT&&(rt=i.RG32I)),S===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RGB16UI),Y===i.UNSIGNED_INT&&(rt=i.RGB32UI),Y===i.BYTE&&(rt=i.RGB8I),Y===i.SHORT&&(rt=i.RGB16I),Y===i.INT&&(rt=i.RGB32I)),S===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(rt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(rt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(rt=i.RGBA32UI),Y===i.BYTE&&(rt=i.RGBA8I),Y===i.SHORT&&(rt=i.RGBA16I),Y===i.INT&&(rt=i.RGBA32I)),S===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(rt=i.RGB9_E5),S===i.RGBA){const Jt=pt?To:ke.getTransfer(ht);Y===i.FLOAT&&(rt=i.RGBA32F),Y===i.HALF_FLOAT&&(rt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(rt=Jt===qe?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(rt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(rt=i.RGB5_A1)}return(rt===i.R16F||rt===i.R32F||rt===i.RG16F||rt===i.RG32F||rt===i.RGBA16F||rt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function y(L,S){let Y;return L?S===null||S===Is||S===oa?Y=i.DEPTH24_STENCIL8:S===Li?Y=i.DEPTH32F_STENCIL8:S===aa&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Is||S===oa?Y=i.DEPTH_COMPONENT24:S===Li?Y=i.DEPTH_COMPONENT32F:S===aa&&(Y=i.DEPTH_COMPONENT16),Y}function O(L,S){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==oi&&L.minFilter!==gn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function D(L){const S=L.target;S.removeEventListener("dispose",D),P(S),S.isVideoTexture&&h.delete(S)}function T(L){const S=L.target;S.removeEventListener("dispose",T),b(S)}function P(L){const S=n.get(L);if(S.__webglInit===void 0)return;const Y=L.source,ht=f.get(Y);if(ht){const pt=ht[S.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&w(L),Object.keys(ht).length===0&&f.delete(Y)}n.remove(L)}function w(L){const S=n.get(L);i.deleteTexture(S.__webglTexture);const Y=L.source,ht=f.get(Y);delete ht[S.__cacheKey],a.memory.textures--}function b(L){const S=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(S.__webglFramebuffer[ht]))for(let pt=0;pt<S.__webglFramebuffer[ht].length;pt++)i.deleteFramebuffer(S.__webglFramebuffer[ht][pt]);else i.deleteFramebuffer(S.__webglFramebuffer[ht]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ht])}else{if(Array.isArray(S.__webglFramebuffer))for(let ht=0;ht<S.__webglFramebuffer.length;ht++)i.deleteFramebuffer(S.__webglFramebuffer[ht]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ht=0;ht<S.__webglColorRenderbuffer.length;ht++)S.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ht]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const Y=L.textures;for(let ht=0,pt=Y.length;ht<pt;ht++){const rt=n.get(Y[ht]);rt.__webglTexture&&(i.deleteTexture(rt.__webglTexture),a.memory.textures--),n.remove(Y[ht])}n.remove(L)}let F=0;function Z(){F=0}function X(){const L=F;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),F+=1,L}function nt(L){const S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function lt(L,S){const Y=n.get(L);if(L.isVideoTexture&&Tt(L),L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){const ht=L.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(Y,L,S);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+S)}function st(L,S){const Y=n.get(L);if(L.version>0&&Y.__version!==L.version){G(Y,L,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+S)}function ft(L,S){const Y=n.get(L);if(L.version>0&&Y.__version!==L.version){G(Y,L,S);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+S)}function et(L,S){const Y=n.get(L);if(L.version>0&&Y.__version!==L.version){Mt(Y,L,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+S)}const Ct={[Ds]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[gc]:i.MIRRORED_REPEAT},Ht={[oi]:i.NEAREST,[p0]:i.NEAREST_MIPMAP_NEAREST,[Ca]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[il]:i.LINEAR_MIPMAP_NEAREST,[ws]:i.LINEAR_MIPMAP_LINEAR},ee={[v0]:i.NEVER,[E0]:i.ALWAYS,[x0]:i.LESS,[$u]:i.LEQUAL,[M0]:i.EQUAL,[b0]:i.GEQUAL,[y0]:i.GREATER,[S0]:i.NOTEQUAL};function gt(L,S){if(S.type===Li&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===gn||S.magFilter===il||S.magFilter===Ca||S.magFilter===ws||S.minFilter===gn||S.minFilter===il||S.minFilter===Ca||S.minFilter===ws)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Ct[S.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Ct[S.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Ct[S.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Ht[S.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Ht[S.minFilter]),S.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,ee[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===oi||S.minFilter!==Ca&&S.minFilter!==ws||S.type===Li&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function se(L,S){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",D));const ht=S.source;let pt=f.get(ht);pt===void 0&&(pt={},f.set(ht,pt));const rt=nt(S);if(rt!==L.__cacheKey){pt[rt]===void 0&&(pt[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),pt[rt].usedTimes++;const Jt=pt[L.__cacheKey];Jt!==void 0&&(pt[L.__cacheKey].usedTimes--,Jt.usedTimes===0&&w(S)),L.__cacheKey=rt,L.__webglTexture=pt[rt].texture}return Y}function G(L,S,Y){let ht=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ht=i.TEXTURE_3D);const pt=se(L,S),rt=S.source;e.bindTexture(ht,L.__webglTexture,i.TEXTURE0+Y);const Jt=n.get(rt);if(rt.version!==Jt.__version||pt===!0){e.activeTexture(i.TEXTURE0+Y);const wt=ke.getPrimaries(ke.workingColorSpace),Et=S.colorSpace===Ki?null:ke.getPrimaries(S.colorSpace),he=S.colorSpace===Ki||wt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let yt=M(S.image,!1,s.maxTextureSize);yt=Wt(S,yt);const Nt=r.convert(S.format,S.colorSpace),le=r.convert(S.type);let pe=A(S.internalFormat,Nt,le,S.colorSpace,S.isVideoTexture);gt(ht,S);let Zt;const be=S.mipmaps,ue=S.isVideoTexture!==!0,Pe=Jt.__version===void 0||pt===!0,k=rt.dataReady,Ft=O(S,yt);if(S.isDepthTexture)pe=y(S.format===ca,S.type),Pe&&(ue?e.texStorage2D(i.TEXTURE_2D,1,pe,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,pe,yt.width,yt.height,0,Nt,le,null));else if(S.isDataTexture)if(be.length>0){ue&&Pe&&e.texStorage2D(i.TEXTURE_2D,Ft,pe,be[0].width,be[0].height);for(let tt=0,ct=be.length;tt<ct;tt++)Zt=be[tt],ue?k&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Zt.width,Zt.height,Nt,le,Zt.data):e.texImage2D(i.TEXTURE_2D,tt,pe,Zt.width,Zt.height,0,Nt,le,Zt.data);S.generateMipmaps=!1}else ue?(Pe&&e.texStorage2D(i.TEXTURE_2D,Ft,pe,yt.width,yt.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt.width,yt.height,Nt,le,yt.data)):e.texImage2D(i.TEXTURE_2D,0,pe,yt.width,yt.height,0,Nt,le,yt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ue&&Pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,pe,be[0].width,be[0].height,yt.depth);for(let tt=0,ct=be.length;tt<ct;tt++)if(Zt=be[tt],S.format!==ri)if(Nt!==null)if(ue){if(k)if(S.layerUpdates.size>0){const Lt=Yd(Zt.width,Zt.height,S.format,S.type);for(const Rt of S.layerUpdates){const me=Zt.data.subarray(Rt*Lt/Zt.data.BYTES_PER_ELEMENT,(Rt+1)*Lt/Zt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,Rt,Zt.width,Zt.height,1,Nt,me)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,Zt.width,Zt.height,yt.depth,Nt,Zt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,pe,Zt.width,Zt.height,yt.depth,0,Zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,Zt.width,Zt.height,yt.depth,Nt,le,Zt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,pe,Zt.width,Zt.height,yt.depth,0,Nt,le,Zt.data)}else{ue&&Pe&&e.texStorage2D(i.TEXTURE_2D,Ft,pe,be[0].width,be[0].height);for(let tt=0,ct=be.length;tt<ct;tt++)Zt=be[tt],S.format!==ri?Nt!==null?ue?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,Zt.width,Zt.height,Nt,Zt.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,pe,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?k&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Zt.width,Zt.height,Nt,le,Zt.data):e.texImage2D(i.TEXTURE_2D,tt,pe,Zt.width,Zt.height,0,Nt,le,Zt.data)}else if(S.isDataArrayTexture)if(ue){if(Pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ft,pe,yt.width,yt.height,yt.depth),k)if(S.layerUpdates.size>0){const tt=Yd(yt.width,yt.height,S.format,S.type);for(const ct of S.layerUpdates){const Lt=yt.data.subarray(ct*tt/yt.data.BYTES_PER_ELEMENT,(ct+1)*tt/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,yt.width,yt.height,1,Nt,le,Lt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Nt,le,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,pe,yt.width,yt.height,yt.depth,0,Nt,le,yt.data);else if(S.isData3DTexture)ue?(Pe&&e.texStorage3D(i.TEXTURE_3D,Ft,pe,yt.width,yt.height,yt.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Nt,le,yt.data)):e.texImage3D(i.TEXTURE_3D,0,pe,yt.width,yt.height,yt.depth,0,Nt,le,yt.data);else if(S.isFramebufferTexture){if(Pe)if(ue)e.texStorage2D(i.TEXTURE_2D,Ft,pe,yt.width,yt.height);else{let tt=yt.width,ct=yt.height;for(let Lt=0;Lt<Ft;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,pe,tt,ct,0,Nt,le,null),tt>>=1,ct>>=1}}else if(be.length>0){if(ue&&Pe){const tt=Xt(be[0]);e.texStorage2D(i.TEXTURE_2D,Ft,pe,tt.width,tt.height)}for(let tt=0,ct=be.length;tt<ct;tt++)Zt=be[tt],ue?k&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Nt,le,Zt):e.texImage2D(i.TEXTURE_2D,tt,pe,Nt,le,Zt);S.generateMipmaps=!1}else if(ue){if(Pe){const tt=Xt(yt);e.texStorage2D(i.TEXTURE_2D,Ft,pe,tt.width,tt.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,le,yt)}else e.texImage2D(i.TEXTURE_2D,0,pe,Nt,le,yt);g(S)&&p(ht),Jt.__version=rt.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Mt(L,S,Y){if(S.image.length!==6)return;const ht=se(L,S),pt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Y);const rt=n.get(pt);if(pt.version!==rt.__version||ht===!0){e.activeTexture(i.TEXTURE0+Y);const Jt=ke.getPrimaries(ke.workingColorSpace),wt=S.colorSpace===Ki?null:ke.getPrimaries(S.colorSpace),Et=S.colorSpace===Ki||Jt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const he=S.isCompressedTexture||S.image[0].isCompressedTexture,yt=S.image[0]&&S.image[0].isDataTexture,Nt=[];for(let ct=0;ct<6;ct++)!he&&!yt?Nt[ct]=M(S.image[ct],!0,s.maxCubemapSize):Nt[ct]=yt?S.image[ct].image:S.image[ct],Nt[ct]=Wt(S,Nt[ct]);const le=Nt[0],pe=r.convert(S.format,S.colorSpace),Zt=r.convert(S.type),be=A(S.internalFormat,pe,Zt,S.colorSpace),ue=S.isVideoTexture!==!0,Pe=rt.__version===void 0||ht===!0,k=pt.dataReady;let Ft=O(S,le);gt(i.TEXTURE_CUBE_MAP,S);let tt;if(he){ue&&Pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,be,le.width,le.height);for(let ct=0;ct<6;ct++){tt=Nt[ct].mipmaps;for(let Lt=0;Lt<tt.length;Lt++){const Rt=tt[Lt];S.format!==ri?pe!==null?ue?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt,0,0,Rt.width,Rt.height,pe,Rt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt,be,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt,0,0,Rt.width,Rt.height,pe,Zt,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt,be,Rt.width,Rt.height,0,pe,Zt,Rt.data)}}}else{if(tt=S.mipmaps,ue&&Pe){tt.length>0&&Ft++;const ct=Xt(Nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ft,be,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(yt){ue?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Nt[ct].width,Nt[ct].height,pe,Zt,Nt[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,be,Nt[ct].width,Nt[ct].height,0,pe,Zt,Nt[ct].data);for(let Lt=0;Lt<tt.length;Lt++){const me=tt[Lt].image[ct].image;ue?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt+1,0,0,me.width,me.height,pe,Zt,me.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt+1,be,me.width,me.height,0,pe,Zt,me.data)}}else{ue?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,pe,Zt,Nt[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,be,pe,Zt,Nt[ct]);for(let Lt=0;Lt<tt.length;Lt++){const Rt=tt[Lt];ue?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt+1,0,0,pe,Zt,Rt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt+1,be,pe,Zt,Rt.image[ct])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),rt.__version=pt.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Vt(L,S,Y,ht,pt,rt){const Jt=r.convert(Y.format,Y.colorSpace),wt=r.convert(Y.type),Et=A(Y.internalFormat,Jt,wt,Y.colorSpace),he=n.get(S),yt=n.get(Y);if(yt.__renderTarget=S,!he.__hasExternalTextures){const Nt=Math.max(1,S.width>>rt),le=Math.max(1,S.height>>rt);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,rt,Et,Nt,le,S.depth,0,Jt,wt,null):e.texImage2D(pt,rt,Et,Nt,le,0,Jt,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),ne(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,pt,yt.__webglTexture,0,xt(S)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,pt,yt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(L,S,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,L),S.depthBuffer){const ht=S.depthTexture,pt=ht&&ht.isDepthTexture?ht.type:null,rt=y(S.stencilBuffer,pt),Jt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=xt(S);ne(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,rt,S.width,S.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,rt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,rt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Jt,i.RENDERBUFFER,L)}else{const ht=S.textures;for(let pt=0;pt<ht.length;pt++){const rt=ht[pt],Jt=r.convert(rt.format,rt.colorSpace),wt=r.convert(rt.type),Et=A(rt.internalFormat,Jt,wt,rt.colorSpace),he=xt(S);Y&&ne(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,he,Et,S.width,S.height):ne(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he,Et,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Et,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ae(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ht=n.get(S.depthTexture);ht.__renderTarget=S,(!ht.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),lt(S.depthTexture,0);const pt=ht.__webglTexture,rt=xt(S);if(S.depthTexture.format===la)ne(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0);else if(S.depthTexture.format===ca)ne(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0,rt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function it(L){const S=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){const ht=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ht){const pt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ht.removeEventListener("dispose",pt)};ht.addEventListener("dispose",pt),S.__depthDisposeCallback=pt}S.__boundDepthTexture=ht}if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");ae(S.__webglFramebuffer,L)}else if(Y){S.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ht]),S.__webglDepthbuffer[ht]===void 0)S.__webglDepthbuffer[ht]=i.createRenderbuffer(),It(S.__webglDepthbuffer[ht],L,!1);else{const pt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=S.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,rt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),It(S.__webglDepthbuffer,L,!1);else{const ht=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function u(L,S,Y){const ht=n.get(L);S!==void 0&&Vt(ht.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&it(L)}function z(L){const S=L.texture,Y=n.get(L),ht=n.get(S);L.addEventListener("dispose",T);const pt=L.textures,rt=L.isWebGLCubeRenderTarget===!0,Jt=pt.length>1;if(Jt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=S.version,a.memory.textures++),rt){Y.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer[wt]=[];for(let Et=0;Et<S.mipmaps.length;Et++)Y.__webglFramebuffer[wt][Et]=i.createFramebuffer()}else Y.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let wt=0;wt<S.mipmaps.length;wt++)Y.__webglFramebuffer[wt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Jt)for(let wt=0,Et=pt.length;wt<Et;wt++){const he=n.get(pt[wt]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&ne(L)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let wt=0;wt<pt.length;wt++){const Et=pt[wt];Y.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[wt]);const he=r.convert(Et.format,Et.colorSpace),yt=r.convert(Et.type),Nt=A(Et.internalFormat,he,yt,Et.colorSpace,L.isXRRenderTarget===!0),le=xt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,le,Nt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),It(Y.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),gt(i.TEXTURE_CUBE_MAP,S);for(let wt=0;wt<6;wt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Et=0;Et<S.mipmaps.length;Et++)Vt(Y.__webglFramebuffer[wt][Et],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Et);else Vt(Y.__webglFramebuffer[wt],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Jt){for(let wt=0,Et=pt.length;wt<Et;wt++){const he=pt[wt],yt=n.get(he);e.bindTexture(i.TEXTURE_2D,yt.__webglTexture),gt(i.TEXTURE_2D,he),Vt(Y.__webglFramebuffer,L,he,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,0),g(he)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(wt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,ht.__webglTexture),gt(wt,S),S.mipmaps&&S.mipmaps.length>0)for(let Et=0;Et<S.mipmaps.length;Et++)Vt(Y.__webglFramebuffer[Et],L,S,i.COLOR_ATTACHMENT0,wt,Et);else Vt(Y.__webglFramebuffer,L,S,i.COLOR_ATTACHMENT0,wt,0);g(S)&&p(wt),e.unbindTexture()}L.depthBuffer&&it(L)}function B(L){const S=L.textures;for(let Y=0,ht=S.length;Y<ht;Y++){const pt=S[Y];if(g(pt)){const rt=R(L),Jt=n.get(pt).__webglTexture;e.bindTexture(rt,Jt),p(rt),e.unbindTexture()}}}const j=[],C=[];function St(L){if(L.samples>0){if(ne(L)===!1){const S=L.textures,Y=L.width,ht=L.height;let pt=i.COLOR_BUFFER_BIT;const rt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Jt=n.get(L),wt=S.length>1;if(wt)for(let Et=0;Et<S.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Et=0;Et<S.length;Et++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Jt.__webglColorRenderbuffer[Et]);const he=n.get(S[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,Y,ht,0,0,Y,ht,pt,i.NEAREST),l===!0&&(j.length=0,C.length=0,j.push(i.COLOR_ATTACHMENT0+Et),L.depthBuffer&&L.resolveDepthBuffer===!1&&(j.push(rt),C.push(rt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let Et=0;Et<S.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Jt.__webglColorRenderbuffer[Et]);const he=n.get(S[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,he,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Jt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const S=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function xt(L){return Math.min(s.maxSamples,L.samples)}function ne(L){const S=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Tt(L){const S=a.render.frame;h.get(L)!==S&&(h.set(L,S),L.update())}function Wt(L,S){const Y=L.colorSpace,ht=L.format,pt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==Tr&&Y!==Ki&&(ke.getTransfer(Y)===qe?(ht!==ri||pt!==Fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),S}function Xt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=Z,this.setTexture2D=lt,this.setTexture2DArray=st,this.setTexture3D=ft,this.setTextureCube=et,this.rebindTextures=u,this.setupRenderTarget=z,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=Vt,this.useMultisampledRTT=ne}function zx(i,t){function e(n,s=Ki){let r;const a=ke.getTransfer(s);if(n===Fi)return i.UNSIGNED_BYTE;if(n===nh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ih)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ku)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bu)return i.BYTE;if(n===zu)return i.SHORT;if(n===aa)return i.UNSIGNED_SHORT;if(n===eh)return i.INT;if(n===Is)return i.UNSIGNED_INT;if(n===Li)return i.FLOAT;if(n===_a)return i.HALF_FLOAT;if(n===Hu)return i.ALPHA;if(n===Gu)return i.RGB;if(n===ri)return i.RGBA;if(n===Vu)return i.LUMINANCE;if(n===Wu)return i.LUMINANCE_ALPHA;if(n===la)return i.DEPTH_COMPONENT;if(n===ca)return i.DEPTH_STENCIL;if(n===Xu)return i.RED;if(n===sh)return i.RED_INTEGER;if(n===Yu)return i.RG;if(n===rh)return i.RG_INTEGER;if(n===ah)return i.RGBA_INTEGER;if(n===go||n===_o||n===vo||n===xo)if(a===qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===vo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_c||n===vc||n===xc||n===Mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_c)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===yc||n===Sc||n===bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===yc||n===Sc)return a===qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ec||n===wc||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Lc||n===Dc||n===Ic||n===Uc||n===Nc||n===Fc||n===Oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ec)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ac)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Pc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ic)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Uc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oc)return a===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Mo||n===Bc||n===zc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Mo)return a===qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qu||n===kc||n===Hc||n===Gc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===kc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===oa?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hx=`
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

}`;class Gx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new wn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new is({vertexShader:kx,fragmentShader:Hx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new At(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Vx extends Pr{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,m=null,_=null;const M=new Gx,g=e.getContextAttributes();let p=null,R=null;const A=[],y=[],O=new zt;let D=null;const T=new kn;T.viewport=new Ze;const P=new kn;P.viewport=new Ze;const w=[T,P],b=new cg;let F=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let Mt=A[G];return Mt===void 0&&(Mt=new bl,A[G]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(G){let Mt=A[G];return Mt===void 0&&(Mt=new bl,A[G]=Mt),Mt.getGripSpace()},this.getHand=function(G){let Mt=A[G];return Mt===void 0&&(Mt=new bl,A[G]=Mt),Mt.getHandSpace()};function X(G){const Mt=y.indexOf(G.inputSource);if(Mt===-1)return;const Vt=A[Mt];Vt!==void 0&&(Vt.update(G.inputSource,G.frame,c||a),Vt.dispatchEvent({type:G.type,data:G.inputSource}))}function nt(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",lt);for(let G=0;G<A.length;G++){const Mt=y[G];Mt!==null&&(y[G]=null,A[G].disconnect(Mt))}F=null,Z=null,M.reset(),t.setRenderTarget(p),m=null,f=null,d=null,s=null,R=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",lt),g.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(O),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Vt=null,It=null,ae=null;g.depth&&(ae=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Vt=g.stencil?ca:la,It=g.stencil?oa:Is);const it={colorFormat:e.RGBA8,depthFormat:ae,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(it),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),R=new Us(f.textureWidth,f.textureHeight,{format:ri,type:Fi,depthTexture:new lf(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Vt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Vt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Vt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),R=new Us(m.framebufferWidth,m.framebufferHeight,{format:ri,type:Fi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function lt(G){for(let Mt=0;Mt<G.removed.length;Mt++){const Vt=G.removed[Mt],It=y.indexOf(Vt);It>=0&&(y[It]=null,A[It].disconnect(Vt))}for(let Mt=0;Mt<G.added.length;Mt++){const Vt=G.added[Mt];let It=y.indexOf(Vt);if(It===-1){for(let it=0;it<A.length;it++)if(it>=y.length){y.push(Vt),It=it;break}else if(y[it]===null){y[it]=Vt,It=it;break}if(It===-1)break}const ae=A[It];ae&&ae.connect(Vt)}}const st=new I,ft=new I;function et(G,Mt,Vt){st.setFromMatrixPosition(Mt.matrixWorld),ft.setFromMatrixPosition(Vt.matrixWorld);const It=st.distanceTo(ft),ae=Mt.projectionMatrix.elements,it=Vt.projectionMatrix.elements,u=ae[14]/(ae[10]-1),z=ae[14]/(ae[10]+1),B=(ae[9]+1)/ae[5],j=(ae[9]-1)/ae[5],C=(ae[8]-1)/ae[0],St=(it[8]+1)/it[0],xt=u*C,ne=u*St,Tt=It/(-C+St),Wt=Tt*-C;if(Mt.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(Wt),G.translateZ(Tt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ae[10]===-1)G.projectionMatrix.copy(Mt.projectionMatrix),G.projectionMatrixInverse.copy(Mt.projectionMatrixInverse);else{const Xt=u+Tt,L=z+Tt,S=xt-Wt,Y=ne+(It-Wt),ht=B*z/L*Xt,pt=j*z/L*Xt;G.projectionMatrix.makePerspective(S,Y,ht,pt,Xt,L),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function Ct(G,Mt){Mt===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(Mt.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let Mt=G.near,Vt=G.far;M.texture!==null&&(M.depthNear>0&&(Mt=M.depthNear),M.depthFar>0&&(Vt=M.depthFar)),b.near=P.near=T.near=Mt,b.far=P.far=T.far=Vt,(F!==b.near||Z!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),F=b.near,Z=b.far),T.layers.mask=G.layers.mask|2,P.layers.mask=G.layers.mask|4,b.layers.mask=T.layers.mask|P.layers.mask;const It=G.parent,ae=b.cameras;Ct(b,It);for(let it=0;it<ae.length;it++)Ct(ae[it],It);ae.length===2?et(b,T,P):b.projectionMatrix.copy(T.projectionMatrix),Ht(G,b,It)};function Ht(G,Mt,Vt){Vt===null?G.matrix.copy(Mt.matrixWorld):(G.matrix.copy(Vt.matrixWorld),G.matrix.invert(),G.matrix.multiply(Mt.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(Mt.projectionMatrix),G.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=ha*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(G){l=G,f!==null&&(f.fixedFoveation=G),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=G)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(b)};let ee=null;function gt(G,Mt){if(h=Mt.getViewerPose(c||a),_=Mt,h!==null){const Vt=h.views;m!==null&&(t.setRenderTargetFramebuffer(R,m.framebuffer),t.setRenderTarget(R));let It=!1;Vt.length!==b.cameras.length&&(b.cameras.length=0,It=!0);for(let u=0;u<Vt.length;u++){const z=Vt[u];let B=null;if(m!==null)B=m.getViewport(z);else{const C=d.getViewSubImage(f,z);B=C.viewport,u===0&&(t.setRenderTargetTextures(R,C.colorTexture,C.depthStencilTexture),t.setRenderTarget(R))}let j=w[u];j===void 0&&(j=new kn,j.layers.enable(u),j.viewport=new Ze,w[u]=j),j.matrix.fromArray(z.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(z.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(B.x,B.y,B.width,B.height),u===0&&(b.matrix.copy(j.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),It===!0&&b.cameras.push(j)}const ae=s.enabledFeatures;if(ae&&ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const u=d.getDepthInformation(Vt[0]);u&&u.isValid&&u.texture&&M.init(t,u,s.renderState)}}for(let Vt=0;Vt<A.length;Vt++){const It=y[Vt],ae=A[Vt];It!==null&&ae!==void 0&&ae.update(It,Mt,c||a)}ee&&ee(G,Mt),Mt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Mt}),_=null}const se=new yf;se.setAnimationLoop(gt),this.setAnimationLoop=function(G){ee=G},this.dispose=function(){}}}const gs=new gi,Wx=new $e;function Xx(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,ef(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,R,A,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),M(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,R,A):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Nn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Nn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const R=t.get(p),A=R.envMap,y=R.envMapRotation;A&&(g.envMap.value=A,gs.copy(y),gs.x*=-1,gs.y*=-1,gs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),g.envMapRotation.value.setFromMatrix4(Wx.makeRotationFromEuler(gs)),g.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,R,A){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*R,g.scale.value=A*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,R){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Nn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=R.texture,g.transmissionSamplerSize.value.set(R.width,R.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){const R=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(R.matrixWorld),g.nearDistance.value=R.shadow.camera.near,g.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Yx(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(R,A){const y=A.program;n.uniformBlockBinding(R,y)}function c(R,A){let y=s[R.id];y===void 0&&(_(R),y=h(R),s[R.id]=y,R.addEventListener("dispose",g));const O=A.program;n.updateUBOMapping(R,O);const D=t.render.frame;r[R.id]!==D&&(f(R),r[R.id]=D)}function h(R){const A=d();R.__bindingPointIndex=A;const y=i.createBuffer(),O=R.__size,D=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,O,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,y),y}function d(){for(let R=0;R<o;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(R){const A=s[R.id],y=R.uniforms,O=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let D=0,T=y.length;D<T;D++){const P=Array.isArray(y[D])?y[D]:[y[D]];for(let w=0,b=P.length;w<b;w++){const F=P[w];if(m(F,D,w,O)===!0){const Z=F.__offset,X=Array.isArray(F.value)?F.value:[F.value];let nt=0;for(let lt=0;lt<X.length;lt++){const st=X[lt],ft=M(st);typeof st=="number"||typeof st=="boolean"?(F.__data[0]=st,i.bufferSubData(i.UNIFORM_BUFFER,Z+nt,F.__data)):st.isMatrix3?(F.__data[0]=st.elements[0],F.__data[1]=st.elements[1],F.__data[2]=st.elements[2],F.__data[3]=0,F.__data[4]=st.elements[3],F.__data[5]=st.elements[4],F.__data[6]=st.elements[5],F.__data[7]=0,F.__data[8]=st.elements[6],F.__data[9]=st.elements[7],F.__data[10]=st.elements[8],F.__data[11]=0):(st.toArray(F.__data,nt),nt+=ft.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Z,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(R,A,y,O){const D=R.value,T=A+"_"+y;if(O[T]===void 0)return typeof D=="number"||typeof D=="boolean"?O[T]=D:O[T]=D.clone(),!0;{const P=O[T];if(typeof D=="number"||typeof D=="boolean"){if(P!==D)return O[T]=D,!0}else if(P.equals(D)===!1)return P.copy(D),!0}return!1}function _(R){const A=R.uniforms;let y=0;const O=16;for(let T=0,P=A.length;T<P;T++){const w=Array.isArray(A[T])?A[T]:[A[T]];for(let b=0,F=w.length;b<F;b++){const Z=w[b],X=Array.isArray(Z.value)?Z.value:[Z.value];for(let nt=0,lt=X.length;nt<lt;nt++){const st=X[nt],ft=M(st),et=y%O,Ct=et%ft.boundary,Ht=et+Ct;y+=Ct,Ht!==0&&O-Ht<ft.storage&&(y+=O-Ht),Z.__data=new Float32Array(ft.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=y,y+=ft.storage}}}const D=y%O;return D>0&&(y+=O-D),R.__size=y,R.__cache={},this}function M(R){const A={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(A.boundary=4,A.storage=4):R.isVector2?(A.boundary=8,A.storage=8):R.isVector3||R.isColor?(A.boundary=16,A.storage=12):R.isVector4?(A.boundary=16,A.storage=16):R.isMatrix3?(A.boundary=48,A.storage=48):R.isMatrix4?(A.boundary=64,A.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),A}function g(R){const A=R.target;A.removeEventListener("dispose",g);const y=a.indexOf(A.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(const R in s)i.deleteBuffer(s[R]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class qx{constructor(t={}){const{canvas:e=H0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const _=new Uint32Array(4),M=new Int32Array(4);let g=null,p=null;const R=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let O=!1;this._outputColorSpace=je;let D=0,T=0,P=null,w=-1,b=null;const F=new Ze,Z=new Ze;let X=null;const nt=new Kt(0);let lt=0,st=e.width,ft=e.height,et=1,Ct=null,Ht=null;const ee=new Ze(0,0,st,ft),gt=new Ze(0,0,st,ft);let se=!1;const G=new uh;let Mt=!1,Vt=!1;const It=new $e,ae=new $e,it=new I,u=new Ze,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let B=!1;function j(){return P===null?et:1}let C=n;function St(E,H){return e.getContext(E,H)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${th}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),C===null){const H="webgl2";if(C=St(H,E),C===null)throw St(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let xt,ne,Tt,Wt,Xt,L,S,Y,ht,pt,rt,Jt,wt,Et,he,yt,Nt,le,pe,Zt,be,ue,Pe,k;function Ft(){xt=new i1(C),xt.init(),ue=new zx(C,xt),ne=new Kv(C,xt,t,ue),Tt=new Ox(C,xt),ne.reverseDepthBuffer&&f&&Tt.buffers.depth.setReversed(!0),Wt=new a1(C),Xt=new Ex,L=new Bx(C,xt,Tt,Xt,ne,ue,Wt),S=new jv(y),Y=new n1(y),ht=new ug(C),Pe=new Zv(C,ht),pt=new s1(C,ht,Wt,Pe),rt=new l1(C,pt,ht,Wt),pe=new o1(C,ne,L),yt=new Jv(Xt),Jt=new bx(y,S,Y,xt,ne,Pe,yt),wt=new Xx(y,Xt),Et=new Tx,he=new Dx(xt),le=new qv(y,S,Y,Tt,rt,m,l),Nt=new Nx(y,rt,ne),k=new Yx(C,Wt,ne,Tt),Zt=new $v(C,xt,Wt),be=new r1(C,xt,Wt),Wt.programs=Jt.programs,y.capabilities=ne,y.extensions=xt,y.properties=Xt,y.renderLists=Et,y.shadowMap=Nt,y.state=Tt,y.info=Wt}Ft();const tt=new Vx(y,C);this.xr=tt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const E=xt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=xt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(E){E!==void 0&&(et=E,this.setSize(st,ft,!1))},this.getSize=function(E){return E.set(st,ft)},this.setSize=function(E,H,$=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}st=E,ft=H,e.width=Math.floor(E*et),e.height=Math.floor(H*et),$===!0&&(e.style.width=E+"px",e.style.height=H+"px"),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(st*et,ft*et).floor()},this.setDrawingBufferSize=function(E,H,$){st=E,ft=H,et=$,e.width=Math.floor(E*$),e.height=Math.floor(H*$),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(F)},this.getViewport=function(E){return E.copy(ee)},this.setViewport=function(E,H,$,J){E.isVector4?ee.set(E.x,E.y,E.z,E.w):ee.set(E,H,$,J),Tt.viewport(F.copy(ee).multiplyScalar(et).round())},this.getScissor=function(E){return E.copy(gt)},this.setScissor=function(E,H,$,J){E.isVector4?gt.set(E.x,E.y,E.z,E.w):gt.set(E,H,$,J),Tt.scissor(Z.copy(gt).multiplyScalar(et).round())},this.getScissorTest=function(){return se},this.setScissorTest=function(E){Tt.setScissorTest(se=E)},this.setOpaqueSort=function(E){Ct=E},this.setTransparentSort=function(E){Ht=E},this.getClearColor=function(E){return E.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor(...arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,$=!0){let J=0;if(E){let V=!1;if(P!==null){const _t=P.texture.format;V=_t===ah||_t===rh||_t===sh}if(V){const _t=P.texture.type,Dt=_t===Fi||_t===Is||_t===aa||_t===oa||_t===nh||_t===ih,Gt=le.getClearColor(),Yt=le.getClearAlpha(),re=Gt.r,kt=Gt.g,qt=Gt.b;Dt?(_[0]=re,_[1]=kt,_[2]=qt,_[3]=Yt,C.clearBufferuiv(C.COLOR,0,_)):(M[0]=re,M[1]=kt,M[2]=qt,M[3]=Yt,C.clearBufferiv(C.COLOR,0,M))}else J|=C.COLOR_BUFFER_BIT}H&&(J|=C.DEPTH_BUFFER_BIT),$&&(J|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),le.dispose(),Et.dispose(),he.dispose(),Xt.dispose(),S.dispose(),Y.dispose(),rt.dispose(),Pe.dispose(),k.dispose(),Jt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",os),tt.removeEventListener("sessionend",Os),Xn.stop()};function ct(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const E=Wt.autoReset,H=Nt.enabled,$=Nt.autoUpdate,J=Nt.needsUpdate,V=Nt.type;Ft(),Wt.autoReset=E,Nt.enabled=H,Nt.autoUpdate=$,Nt.needsUpdate=J,Nt.type=V}function Rt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function me(E){const H=E.target;H.removeEventListener("dispose",me),Qe(H)}function Qe(E){an(E),Xt.remove(E)}function an(E){const H=Xt.get(E).programs;H!==void 0&&(H.forEach(function($){Jt.releaseProgram($)}),E.isShaderMaterial&&Jt.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,$,J,V,_t){H===null&&(H=z);const Dt=V.isMesh&&V.matrixWorld.determinant()<0,Gt=Hs(E,H,$,J,V);Tt.setMaterial(J,Dt);let Yt=$.index,re=1;if(J.wireframe===!0){if(Yt=pt.getWireframeAttribute($),Yt===void 0)return;re=2}const kt=$.drawRange,qt=$.attributes.position;let Se=kt.start*re,_e=(kt.start+kt.count)*re;_t!==null&&(Se=Math.max(Se,_t.start*re),_e=Math.min(_e,(_t.start+_t.count)*re)),Yt!==null?(Se=Math.max(Se,0),_e=Math.min(_e,Yt.count)):qt!=null&&(Se=Math.max(Se,0),_e=Math.min(_e,qt.count));const We=_e-Se;if(We<0||We===1/0)return;Pe.setup(V,J,Gt,$,Yt);let tn,Te=Zt;if(Yt!==null&&(tn=ht.get(Yt),Te=be,Te.setIndex(tn)),V.isMesh)J.wireframe===!0?(Tt.setLineWidth(J.wireframeLinewidth*j()),Te.setMode(C.LINES)):Te.setMode(C.TRIANGLES);else if(V.isLine){let Qt=J.linewidth;Qt===void 0&&(Qt=1),Tt.setLineWidth(Qt*j()),V.isLineSegments?Te.setMode(C.LINES):V.isLineLoop?Te.setMode(C.LINE_LOOP):Te.setMode(C.LINE_STRIP)}else V.isPoints?Te.setMode(C.POINTS):V.isSprite&&Te.setMode(C.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)yo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Te.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(xt.get("WEBGL_multi_draw"))Te.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Qt=V._multiDrawStarts,ge=V._multiDrawCounts,De=V._multiDrawCount,In=Yt?ht.get(Yt).bytesPerElement:1,xi=Xt.get(J).currentProgram.getUniforms();for(let Mn=0;Mn<De;Mn++)xi.setValue(C,"_gl_DrawID",Mn),Te.render(Qt[Mn]/In,ge[Mn])}else if(V.isInstancedMesh)Te.renderInstances(Se,We,V.count);else if($.isInstancedBufferGeometry){const Qt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,ge=Math.min($.instanceCount,Qt);Te.renderInstances(Se,We,ge)}else Te.render(Se,We)};function Le(E,H,$){E.transparent===!0&&E.side===En&&E.forceSinglePass===!1?(E.side=Nn,E.needsUpdate=!0,Kn(E,H,$),E.side=ns,E.needsUpdate=!0,Kn(E,H,$),E.side=En):Kn(E,H,$)}this.compile=function(E,H,$=null){$===null&&($=E),p=he.get($),p.init(H),A.push(p),$.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),E!==$&&E.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const J=new Set;return E.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const _t=V.material;if(_t)if(Array.isArray(_t))for(let Dt=0;Dt<_t.length;Dt++){const Gt=_t[Dt];Le(Gt,$,V),J.add(Gt)}else Le(_t,$,V),J.add(_t)}),p=A.pop(),J},this.compileAsync=function(E,H,$=null){const J=this.compile(E,H,$);return new Promise(V=>{function _t(){if(J.forEach(function(Dt){Xt.get(Dt).currentProgram.isReady()&&J.delete(Dt)}),J.size===0){V(E);return}setTimeout(_t,10)}xt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let Tn=null;function Wn(E){Tn&&Tn(E)}function os(){Xn.stop()}function Os(){Xn.start()}const Xn=new yf;Xn.setAnimationLoop(Wn),typeof self<"u"&&Xn.setContext(self),this.setAnimationLoop=function(E){Tn=E,tt.setAnimationLoop(E),E===null?Xn.stop():Xn.start()},tt.addEventListener("sessionstart",os),tt.addEventListener("sessionend",Os),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(H),H=tt.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,H,P),p=he.get(E,A.length),p.init(H),A.push(p),ae.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),G.setFromProjectionMatrix(ae),Vt=this.localClippingEnabled,Mt=yt.init(this.clippingPlanes,Vt),g=Et.get(E,R.length),g.init(),R.push(g),tt.enabled===!0&&tt.isPresenting===!0){const _t=y.xr.getDepthSensingMesh();_t!==null&&ls(_t,H,-1/0,y.sortObjects)}ls(E,H,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Ct,Ht),B=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,B&&le.addToRenderList(g,E),this.info.render.frame++,Mt===!0&&yt.beginShadows();const $=p.state.shadowsArray;Nt.render($,E,H),Mt===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=g.opaque,V=g.transmissive;if(p.setupLights(),H.isArrayCamera){const _t=H.cameras;if(V.length>0)for(let Dt=0,Gt=_t.length;Dt<Gt;Dt++){const Yt=_t[Dt];zs(J,V,E,Yt)}B&&le.render(E);for(let Dt=0,Gt=_t.length;Dt<Gt;Dt++){const Yt=_t[Dt];Bs(g,E,Yt,Yt.viewport)}}else V.length>0&&zs(J,V,E,H),B&&le.render(E),Bs(g,E,H);P!==null&&T===0&&(L.updateMultisampleRenderTarget(P),L.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(y,E,H),Pe.resetDefaultState(),w=-1,b=null,A.pop(),A.length>0?(p=A[A.length-1],Mt===!0&&yt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,R.pop(),R.length>0?g=R[R.length-1]:g=null};function ls(E,H,$,J){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||G.intersectsSprite(E)){J&&u.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ae);const Dt=rt.update(E),Gt=E.material;Gt.visible&&g.push(E,Dt,Gt,$,u.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||G.intersectsObject(E))){const Dt=rt.update(E),Gt=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),u.copy(E.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),u.copy(Dt.boundingSphere.center)),u.applyMatrix4(E.matrixWorld).applyMatrix4(ae)),Array.isArray(Gt)){const Yt=Dt.groups;for(let re=0,kt=Yt.length;re<kt;re++){const qt=Yt[re],Se=Gt[qt.materialIndex];Se&&Se.visible&&g.push(E,Dt,Se,$,u.z,qt)}}else Gt.visible&&g.push(E,Dt,Gt,$,u.z,null)}}const _t=E.children;for(let Dt=0,Gt=_t.length;Dt<Gt;Dt++)ls(_t[Dt],H,$,J)}function Bs(E,H,$,J){const V=E.opaque,_t=E.transmissive,Dt=E.transparent;p.setupLightsView($),Mt===!0&&yt.setGlobalState(y.clippingPlanes,$),J&&Tt.viewport(F.copy(J)),V.length>0&&dt(V,H,$),_t.length>0&&dt(_t,H,$),Dt.length>0&&dt(Dt,H,$),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function zs(E,H,$,J){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Us(1,1,{generateMipmaps:!0,type:xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float")?_a:Fi,minFilter:ws,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ke.workingColorSpace}));const _t=p.state.transmissionRenderTarget[J.id],Dt=J.viewport||F;_t.setSize(Dt.z*y.transmissionResolutionScale,Dt.w*y.transmissionResolutionScale);const Gt=y.getRenderTarget();y.setRenderTarget(_t),y.getClearColor(nt),lt=y.getClearAlpha(),lt<1&&y.setClearColor(16777215,.5),y.clear(),B&&le.render($);const Yt=y.toneMapping;y.toneMapping=es;const re=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),Mt===!0&&yt.setGlobalState(y.clippingPlanes,J),dt(E,$,J),L.updateMultisampleRenderTarget(_t),L.updateRenderTargetMipmap(_t),xt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let qt=0,Se=H.length;qt<Se;qt++){const _e=H[qt],We=_e.object,tn=_e.geometry,Te=_e.material,Qt=_e.group;if(Te.side===En&&We.layers.test(J.layers)){const ge=Te.side;Te.side=Nn,Te.needsUpdate=!0,ks(We,$,J,tn,Te,Qt),Te.side=ge,Te.needsUpdate=!0,kt=!0}}kt===!0&&(L.updateMultisampleRenderTarget(_t),L.updateRenderTargetMipmap(_t))}y.setRenderTarget(Gt),y.setClearColor(nt,lt),re!==void 0&&(J.viewport=re),y.toneMapping=Yt}function dt(E,H,$){const J=H.isScene===!0?H.overrideMaterial:null;for(let V=0,_t=E.length;V<_t;V++){const Dt=E[V],Gt=Dt.object,Yt=Dt.geometry,re=Dt.group;let kt=Dt.material;kt.allowOverride===!0&&J!==null&&(kt=J),Gt.layers.test($.layers)&&ks(Gt,H,$,Yt,kt,re)}}function ks(E,H,$,J,V,_t){E.onBeforeRender(y,H,$,J,V,_t),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(y,H,$,J,E,_t),V.transparent===!0&&V.side===En&&V.forceSinglePass===!1?(V.side=Nn,V.needsUpdate=!0,y.renderBufferDirect($,H,J,V,E,_t),V.side=ns,V.needsUpdate=!0,y.renderBufferDirect($,H,J,V,E,_t),V.side=En):y.renderBufferDirect($,H,J,V,E,_t),E.onAfterRender(y,H,$,J,V,_t)}function Kn(E,H,$){H.isScene!==!0&&(H=z);const J=Xt.get(E),V=p.state.lights,_t=p.state.shadowsArray,Dt=V.state.version,Gt=Jt.getParameters(E,V.state,_t,H,$),Yt=Jt.getProgramCacheKey(Gt);let re=J.programs;J.environment=E.isMeshStandardMaterial?H.environment:null,J.fog=H.fog,J.envMap=(E.isMeshStandardMaterial?Y:S).get(E.envMap||J.environment),J.envMapRotation=J.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,re===void 0&&(E.addEventListener("dispose",me),re=new Map,J.programs=re);let kt=re.get(Yt);if(kt!==void 0){if(J.currentProgram===kt&&J.lightsStateVersion===Dt)return Yn(E,Gt),kt}else Gt.uniforms=Jt.getUniforms(E),E.onBeforeCompile(Gt,y),kt=Jt.acquireProgram(Gt,Yt),re.set(Yt,kt),J.uniforms=Gt.uniforms;const qt=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(qt.clippingPlanes=yt.uniform),Yn(E,Gt),J.needsLights=Vs(E),J.lightsStateVersion=Dt,J.needsLights&&(qt.ambientLightColor.value=V.state.ambient,qt.lightProbe.value=V.state.probe,qt.directionalLights.value=V.state.directional,qt.directionalLightShadows.value=V.state.directionalShadow,qt.spotLights.value=V.state.spot,qt.spotLightShadows.value=V.state.spotShadow,qt.rectAreaLights.value=V.state.rectArea,qt.ltc_1.value=V.state.rectAreaLTC1,qt.ltc_2.value=V.state.rectAreaLTC2,qt.pointLights.value=V.state.point,qt.pointLightShadows.value=V.state.pointShadow,qt.hemisphereLights.value=V.state.hemi,qt.directionalShadowMap.value=V.state.directionalShadowMap,qt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,qt.spotShadowMap.value=V.state.spotShadowMap,qt.spotLightMatrix.value=V.state.spotLightMatrix,qt.spotLightMap.value=V.state.spotLightMap,qt.pointShadowMap.value=V.state.pointShadowMap,qt.pointShadowMatrix.value=V.state.pointShadowMatrix),J.currentProgram=kt,J.uniformsList=null,kt}function xn(E){if(E.uniformsList===null){const H=E.currentProgram.getUniforms();E.uniformsList=So.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function Yn(E,H){const $=Xt.get(E);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function Hs(E,H,$,J,V){H.isScene!==!0&&(H=z),L.resetTextureUnits();const _t=H.fog,Dt=J.isMeshStandardMaterial?H.environment:null,Gt=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Tr,Yt=(J.isMeshStandardMaterial?Y:S).get(J.envMap||Dt),re=J.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,kt=!!$.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),qt=!!$.morphAttributes.position,Se=!!$.morphAttributes.normal,_e=!!$.morphAttributes.color;let We=es;J.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(We=y.toneMapping);const tn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Te=tn!==void 0?tn.length:0,Qt=Xt.get(J),ge=p.state.lights;if(Mt===!0&&(Vt===!0||E!==b)){const fn=E===b&&J.id===w;yt.setState(J,E,fn)}let De=!1;J.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==ge.state.version||Qt.outputColorSpace!==Gt||V.isBatchedMesh&&Qt.batching===!1||!V.isBatchedMesh&&Qt.batching===!0||V.isBatchedMesh&&Qt.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Qt.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Qt.instancing===!1||!V.isInstancedMesh&&Qt.instancing===!0||V.isSkinnedMesh&&Qt.skinning===!1||!V.isSkinnedMesh&&Qt.skinning===!0||V.isInstancedMesh&&Qt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Qt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Qt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Qt.instancingMorph===!1&&V.morphTexture!==null||Qt.envMap!==Yt||J.fog===!0&&Qt.fog!==_t||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==yt.numPlanes||Qt.numIntersection!==yt.numIntersection)||Qt.vertexAlphas!==re||Qt.vertexTangents!==kt||Qt.morphTargets!==qt||Qt.morphNormals!==Se||Qt.morphColors!==_e||Qt.toneMapping!==We||Qt.morphTargetsCount!==Te)&&(De=!0):(De=!0,Qt.__version=J.version);let In=Qt.currentProgram;De===!0&&(In=Kn(J,H,V));let xi=!1,Mn=!1,zi=!1;const Ke=In.getUniforms(),An=Qt.uniforms;if(Tt.useProgram(In.program)&&(xi=!0,Mn=!0,zi=!0),J.id!==w&&(w=J.id,Mn=!0),xi||b!==E){Tt.buffers.depth.getReversed()?(It.copy(E.projectionMatrix),V0(It),W0(It),Ke.setValue(C,"projectionMatrix",It)):Ke.setValue(C,"projectionMatrix",E.projectionMatrix),Ke.setValue(C,"viewMatrix",E.matrixWorldInverse);const _n=Ke.map.cameraPosition;_n!==void 0&&_n.setValue(C,it.setFromMatrixPosition(E.matrixWorld)),ne.logarithmicDepthBuffer&&Ke.setValue(C,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ke.setValue(C,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,Mn=!0,zi=!0)}if(V.isSkinnedMesh){Ke.setOptional(C,V,"bindMatrix"),Ke.setOptional(C,V,"bindMatrixInverse");const fn=V.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ke.setValue(C,"boneTexture",fn.boneTexture,L))}V.isBatchedMesh&&(Ke.setOptional(C,V,"batchingTexture"),Ke.setValue(C,"batchingTexture",V._matricesTexture,L),Ke.setOptional(C,V,"batchingIdTexture"),Ke.setValue(C,"batchingIdTexture",V._indirectTexture,L),Ke.setOptional(C,V,"batchingColorTexture"),V._colorsTexture!==null&&Ke.setValue(C,"batchingColorTexture",V._colorsTexture,L));const Rn=$.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&pe.update(V,$,In),(Mn||Qt.receiveShadow!==V.receiveShadow)&&(Qt.receiveShadow=V.receiveShadow,Ke.setValue(C,"receiveShadow",V.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(An.envMap.value=Yt,An.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&H.environment!==null&&(An.envMapIntensity.value=H.environmentIntensity),Mn&&(Ke.setValue(C,"toneMappingExposure",y.toneMappingExposure),Qt.needsLights&&Gs(An,zi),_t&&J.fog===!0&&wt.refreshFogUniforms(An,_t),wt.refreshMaterialUniforms(An,J,et,ft,p.state.transmissionRenderTarget[E.id]),So.upload(C,xn(Qt),An,L)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(So.upload(C,xn(Qt),An,L),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ke.setValue(C,"center",V.center),Ke.setValue(C,"modelViewMatrix",V.modelViewMatrix),Ke.setValue(C,"normalMatrix",V.normalMatrix),Ke.setValue(C,"modelMatrix",V.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const fn=J.uniformsGroups;for(let _n=0,Xs=fn.length;_n<Xs;_n++){const li=fn[_n];k.update(li,In),k.bind(li,In)}}return In}function Gs(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function Vs(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,H,$){const J=Xt.get(E);J.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Xt.get(E.texture).__webglTexture=H,Xt.get(E.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:$,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){const $=Xt.get(E);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0};const Ws=C.createFramebuffer();this.setRenderTarget=function(E,H=0,$=0){P=E,D=H,T=$;let J=!0,V=null,_t=!1,Dt=!1;if(E){const Yt=Xt.get(E);if(Yt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(C.FRAMEBUFFER,null),J=!1;else if(Yt.__webglFramebuffer===void 0)L.setupRenderTarget(E);else if(Yt.__hasExternalTextures)L.rebindTextures(E,Xt.get(E.texture).__webglTexture,Xt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const qt=E.depthTexture;if(Yt.__boundDepthTexture!==qt){if(qt!==null&&Xt.has(qt)&&(E.width!==qt.image.width||E.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(E)}}const re=E.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Dt=!0);const kt=Xt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(kt[H])?V=kt[H][$]:V=kt[H],_t=!0):E.samples>0&&L.useMultisampledRTT(E)===!1?V=Xt.get(E).__webglMultisampledFramebuffer:Array.isArray(kt)?V=kt[$]:V=kt,F.copy(E.viewport),Z.copy(E.scissor),X=E.scissorTest}else F.copy(ee).multiplyScalar(et).floor(),Z.copy(gt).multiplyScalar(et).floor(),X=se;if($!==0&&(V=Ws),Tt.bindFramebuffer(C.FRAMEBUFFER,V)&&J&&Tt.drawBuffers(E,V),Tt.viewport(F),Tt.scissor(Z),Tt.setScissorTest(X),_t){const Yt=Xt.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+H,Yt.__webglTexture,$)}else if(Dt){const Yt=Xt.get(E.texture),re=H;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Yt.__webglTexture,$,re)}else if(E!==null&&$!==0){const Yt=Xt.get(E.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Yt.__webglTexture,$)}w=-1},this.readRenderTargetPixels=function(E,H,$,J,V,_t,Dt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Dt!==void 0&&(Gt=Gt[Dt]),Gt){Tt.bindFramebuffer(C.FRAMEBUFFER,Gt);try{const Yt=E.texture,re=Yt.format,kt=Yt.type;if(!ne.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-J&&$>=0&&$<=E.height-V&&C.readPixels(H,$,J,V,ue.convert(re),ue.convert(kt),_t)}finally{const Yt=P!==null?Xt.get(P).__webglFramebuffer:null;Tt.bindFramebuffer(C.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(E,H,$,J,V,_t,Dt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=Xt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Dt!==void 0&&(Gt=Gt[Dt]),Gt)if(H>=0&&H<=E.width-J&&$>=0&&$<=E.height-V){Tt.bindFramebuffer(C.FRAMEBUFFER,Gt);const Yt=E.texture,re=Yt.format,kt=Yt.type;if(!ne.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qt=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,qt),C.bufferData(C.PIXEL_PACK_BUFFER,_t.byteLength,C.STREAM_READ),C.readPixels(H,$,J,V,ue.convert(re),ue.convert(kt),0);const Se=P!==null?Xt.get(P).__webglFramebuffer:null;Tt.bindFramebuffer(C.FRAMEBUFFER,Se);const _e=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await G0(C,_e,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,qt),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,_t),C.deleteBuffer(qt),C.deleteSync(_e),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,H=null,$=0){const J=Math.pow(2,-$),V=Math.floor(E.image.width*J),_t=Math.floor(E.image.height*J),Dt=H!==null?H.x:0,Gt=H!==null?H.y:0;L.setTexture2D(E,0),C.copyTexSubImage2D(C.TEXTURE_2D,$,0,0,Dt,Gt,V,_t),Tt.unbindTexture()};const cs=C.createFramebuffer(),vi=C.createFramebuffer();this.copyTextureToTexture=function(E,H,$=null,J=null,V=0,_t=null){_t===null&&(V!==0?(yo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_t=V,V=0):_t=0);let Dt,Gt,Yt,re,kt,qt,Se,_e,We;const tn=E.isCompressedTexture?E.mipmaps[_t]:E.image;if($!==null)Dt=$.max.x-$.min.x,Gt=$.max.y-$.min.y,Yt=$.isBox3?$.max.z-$.min.z:1,re=$.min.x,kt=$.min.y,qt=$.isBox3?$.min.z:0;else{const Rn=Math.pow(2,-V);Dt=Math.floor(tn.width*Rn),Gt=Math.floor(tn.height*Rn),E.isDataArrayTexture?Yt=tn.depth:E.isData3DTexture?Yt=Math.floor(tn.depth*Rn):Yt=1,re=0,kt=0,qt=0}J!==null?(Se=J.x,_e=J.y,We=J.z):(Se=0,_e=0,We=0);const Te=ue.convert(H.format),Qt=ue.convert(H.type);let ge;H.isData3DTexture?(L.setTexture3D(H,0),ge=C.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(L.setTexture2DArray(H,0),ge=C.TEXTURE_2D_ARRAY):(L.setTexture2D(H,0),ge=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,H.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,H.unpackAlignment);const De=C.getParameter(C.UNPACK_ROW_LENGTH),In=C.getParameter(C.UNPACK_IMAGE_HEIGHT),xi=C.getParameter(C.UNPACK_SKIP_PIXELS),Mn=C.getParameter(C.UNPACK_SKIP_ROWS),zi=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,tn.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,tn.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,re),C.pixelStorei(C.UNPACK_SKIP_ROWS,kt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,qt);const Ke=E.isDataArrayTexture||E.isData3DTexture,An=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){const Rn=Xt.get(E),fn=Xt.get(H),_n=Xt.get(Rn.__renderTarget),Xs=Xt.get(fn.__renderTarget);Tt.bindFramebuffer(C.READ_FRAMEBUFFER,_n.__webglFramebuffer),Tt.bindFramebuffer(C.DRAW_FRAMEBUFFER,Xs.__webglFramebuffer);for(let li=0;li<Yt;li++)Ke&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Xt.get(E).__webglTexture,V,qt+li),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Xt.get(H).__webglTexture,_t,We+li)),C.blitFramebuffer(re,kt,Dt,Gt,Se,_e,Dt,Gt,C.DEPTH_BUFFER_BIT,C.NEAREST);Tt.bindFramebuffer(C.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(V!==0||E.isRenderTargetTexture||Xt.has(E)){const Rn=Xt.get(E),fn=Xt.get(H);Tt.bindFramebuffer(C.READ_FRAMEBUFFER,cs),Tt.bindFramebuffer(C.DRAW_FRAMEBUFFER,vi);for(let _n=0;_n<Yt;_n++)Ke?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Rn.__webglTexture,V,qt+_n):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Rn.__webglTexture,V),An?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,fn.__webglTexture,_t,We+_n):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,fn.__webglTexture,_t),V!==0?C.blitFramebuffer(re,kt,Dt,Gt,Se,_e,Dt,Gt,C.COLOR_BUFFER_BIT,C.NEAREST):An?C.copyTexSubImage3D(ge,_t,Se,_e,We+_n,re,kt,Dt,Gt):C.copyTexSubImage2D(ge,_t,Se,_e,re,kt,Dt,Gt);Tt.bindFramebuffer(C.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else An?E.isDataTexture||E.isData3DTexture?C.texSubImage3D(ge,_t,Se,_e,We,Dt,Gt,Yt,Te,Qt,tn.data):H.isCompressedArrayTexture?C.compressedTexSubImage3D(ge,_t,Se,_e,We,Dt,Gt,Yt,Te,tn.data):C.texSubImage3D(ge,_t,Se,_e,We,Dt,Gt,Yt,Te,Qt,tn):E.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,_t,Se,_e,Dt,Gt,Te,Qt,tn.data):E.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,_t,Se,_e,tn.width,tn.height,Te,tn.data):C.texSubImage2D(C.TEXTURE_2D,_t,Se,_e,Dt,Gt,Te,Qt,tn);C.pixelStorei(C.UNPACK_ROW_LENGTH,De),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,In),C.pixelStorei(C.UNPACK_SKIP_PIXELS,xi),C.pixelStorei(C.UNPACK_SKIP_ROWS,Mn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,zi),_t===0&&H.generateMipmaps&&C.generateMipmap(ge),Tt.unbindTexture()},this.copyTextureToTexture3D=function(E,H,$=null,J=null,V=0){return yo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,H,$,J,V)},this.initRenderTarget=function(E){Xt.get(E).__webglFramebuffer===void 0&&L.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?L.setTextureCube(E,0):E.isData3DTexture?L.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?L.setTexture2DArray(E,0):L.setTexture2D(E,0),Tt.unbindTexture()},this.resetState=function(){D=0,T=0,P=null,Tt.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(t),e.unpackColorSpace=ke._getUnpackColorSpace()}}function _u(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Me(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");return[e,n]}function Ae(i,t,e,n,s=.08){for(let r=0;r<16;r++){const a=n()*t,o=n()*e,l=24+n()*(Math.min(t,e)*.28),c=i.createRadialGradient(a,o,2,a,o,l),h=n()>.45;c.addColorStop(0,h?`rgba(255, 244, 224, ${s*.85})`:`rgba(46, 32, 20, ${s*.7})`),c.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=c,i.fillRect(0,0,t,e)}for(let r=0;r<Math.floor(t*e/140);r++){const a=n()*t,o=n()*e,l=1+n()*1.8;i.fillStyle=n()>.5?`rgba(255,250,240,${s*.5})`:`rgba(42,28,16,${s*.48})`,i.fillRect(a,o,l,l)}}function Re(i,t=1,e=1,n=!1){const s=new Ts(i);return s.colorSpace=je,s.wrapS=n?si:Ds,s.wrapT=n?si:Ds,s.repeat.set(t,e),s.anisotropy=4,s.needsUpdate=!0,s}function zl(i,t,e,n,s,r){const a=Math.floor(e*.68);i.fillStyle=n,i.fillRect(0,a,t,e-a);const o=16;for(let l=0;l<t;l+=o)i.fillStyle=s,i.fillRect(l,a,2,e-a),i.fillStyle="rgba(255, 250, 240, 0.25)",i.fillRect(l+2,a,2,e-a);i.fillStyle=r,i.fillRect(0,a-8,t,10),i.fillStyle="rgba(54, 34, 18, 0.42)",i.fillRect(0,a+2,t,3),i.fillRect(0,a-9,t,2),i.fillStyle="#6B4C30",i.fillRect(0,e-22,t,22),i.fillStyle="rgba(42, 26, 14, 0.48)",i.fillRect(0,e-23,t,2)}function Zx(){const i=_u(4219),t=(()=>{const[it,u]=Me(256,256);u.fillStyle="#8E3B2E",u.fillRect(0,0,256,256);const z=8,B=256/z;for(let j=0;j<z;j++){const C=(i()-.5)*18;u.fillStyle=`rgb(${142+C}, ${59+C*.45}, ${46+C*.35})`,u.fillRect(j*B,0,B-1,256),u.strokeStyle="rgba(54, 18, 12, 0.24)",u.lineWidth=1.1;for(let St=0;St<6;St++){const xt=j*B+3+i()*(B-6);u.beginPath(),u.moveTo(xt,0),u.bezierCurveTo(xt+(i()-.5)*4,85,xt+(i()-.5)*4,170,xt,256),u.stroke()}u.fillStyle="rgba(42, 16, 12, 0.55)",u.fillRect(j*B+B-2,0,2,256)}return Ae(u,256,256,i,.08),Re(it,2,1)})(),e=(()=>{const[it,u]=Me(256,256);u.fillStyle="#C9BCA6",u.fillRect(0,0,256,256);for(let z=0;z<28;z++){const B=i()*256,j=i()*256,C=16+i()*48,St=u.createRadialGradient(B,j,2,B,j,C);St.addColorStop(0,i()>.4?"rgba(112, 96, 76, 0.24)":"rgba(222, 210, 188, 0.26)"),St.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=St,u.fillRect(0,0,256,256)}u.strokeStyle="rgba(84, 68, 52, 0.36)",u.lineWidth=1.1;for(let z=0;z<6;z++){let B=i()*256,j=i()*200;u.beginPath(),u.moveTo(B,j);for(let C=0;C<5;C++)B+=(i()-.5)*22,j+=8+i()*16,u.lineTo(B,j);u.stroke()}return u.fillStyle="#735C44",u.fillRect(0,236,256,20),Ae(u,256,256,i,.11),Re(it,2,1)})(),n=(()=>{const[it,u]=Me(256,256),z=u.createLinearGradient(0,0,0,256);return z.addColorStop(0,"#F0E4CE"),z.addColorStop(1,"#E2D2B4"),u.fillStyle=z,u.fillRect(0,0,256,256),u.fillStyle="#7D5C3C",u.fillRect(0,230,256,26),u.fillStyle="rgba(46, 30, 16, 0.4)",u.fillRect(0,229,256,2),Ae(u,256,256,i,.08),Re(it,2,1)})(),s=(()=>{const[it,u]=Me(512,512);u.fillStyle="#8F7B64",u.fillRect(0,0,512,512);const z=10,B=512/z;for(let j=0;j<z;j++){const C=j*B,St=(i()-.5)*18;u.fillStyle=`rgb(${142+St}, ${122+St*.8}, ${98+St*.6})`,u.fillRect(0,C,512,B-1),u.fillStyle="rgba(54, 42, 30, 0.5)",u.fillRect(0,C+B-2,512,2)}for(let j=0;j<36;j++){const C=i()*512,St=i()*512,xt=18+i()*52,ne=u.createRadialGradient(C,St,2,C,St,xt);ne.addColorStop(0,"rgba(196, 186, 168, 0.24)"),ne.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=ne,u.fillRect(0,0,512,512)}return Ae(u,512,512,i,.1),Re(it,2,2)})(),r=(()=>{const[it,u]=Me(256,128);u.fillStyle="#7C8E6E",u.fillRect(0,0,256,128);for(let z=0;z<3;z++){const B=10+z*82;u.fillStyle="#6B7D5E",u.fillRect(B,14,72,98),u.strokeStyle="#DFC89E",u.lineWidth=3,u.strokeRect(B+4,18,64,90),u.fillStyle="#D4A14E",u.beginPath(),u.moveTo(B+36,52),u.lineTo(B+44,63),u.lineTo(B+36,74),u.lineTo(B+28,63),u.closePath(),u.fill(),u.fillStyle="#523620",u.beginPath(),u.arc(B+60,62,4,0,Math.PI*2),u.fill()}return Ae(u,256,128,i,.08),Re(it,1,1,!0)})(),a=(()=>{const[it,u]=Me(256,128);u.fillStyle="#5B3E26",u.fillRect(0,0,256,128);const z=["#A44638","#4E6B7B","#C99B4E","#6B8254","#8B5A42","#D4B67A","#5E4B6B"];for(let B=0;B<2;B++){const j=B===0?58:118;u.fillStyle="#7A5434",u.fillRect(6,j,244,8);let C=12;for(;C<236;){const St=10+Math.floor(i()*11),xt=32+Math.floor(i()*16);u.fillStyle=z[Math.floor(i()*z.length)],u.fillRect(C,j-xt,St-1,xt),u.strokeStyle="rgba(34, 22, 12, 0.5)",u.strokeRect(C,j-xt,St-1,xt),C+=St+1}}return Ae(u,256,128,i,.07),Re(it,1,1,!0)})(),o=(()=>{const[it,u]=Me(256,256);u.fillStyle="#F0E5CE",u.fillRect(0,0,256,256);const z=32;for(let B=0;B<256;B+=z){u.fillStyle="rgba(132, 149, 108, 0.26)",u.fillRect(B+4,0,12,176),u.fillStyle="rgba(196, 152, 86, 0.24)",u.fillRect(B+19,0,4,176);for(let j=18;j<168;j+=36)u.strokeStyle="rgba(92, 110, 68, 0.58)",u.lineWidth=1.4,u.beginPath(),u.moveTo(B+26,j+12),u.quadraticCurveTo(B+29,j,B+26,j-10),u.stroke(),u.fillStyle="rgba(104, 124, 74, 0.62)",u.beginPath(),u.ellipse(B+23,j+2,3.2,1.8,-.5,0,Math.PI*2),u.ellipse(B+29,j-3,3.2,1.8,.5,0,Math.PI*2),u.fill(),u.fillStyle="rgba(162, 68, 52, 0.72)",u.beginPath(),u.arc(B+26,j-10,2.2,0,Math.PI*2),u.fill()}return zl(u,256,256,"#D5D4BC","rgba(84, 88, 66, 0.34)","#B6A888"),Ae(u,256,256,i,.07),Re(it,2,1)})(),l=(()=>{const[it,u]=Me(256,256);u.fillStyle="#EFE4CF",u.fillRect(0,0,256,256),u.strokeStyle="rgba(108, 132, 148, 0.22)",u.lineWidth=1.4;for(let j=-256;j<512;j+=42)u.beginPath(),u.moveTo(j,0),u.lineTo(j+176,176),u.moveTo(j+176,0),u.lineTo(j,176),u.stroke();const z=6,B=4;for(let j=0;j<B;j++)for(let C=0;C<z;C++){const St=(C+j%2*.5)*(256/z),xt=20+j*40;u.fillStyle="rgba(112, 130, 84, 0.65)",u.beginPath(),u.ellipse(St-6,xt+4,5,2.5,-.5,0,Math.PI*2),u.ellipse(St+6,xt+4,5,2.5,.5,0,Math.PI*2),u.fill();const ne=(j+C)%2===0?"rgba(98, 126, 148, 0.78)":"rgba(176, 98, 82, 0.72)";u.fillStyle=ne;for(let Tt=0;Tt<5;Tt++){const Wt=Tt/5*Math.PI*2;u.beginPath(),u.arc(St+Math.cos(Wt)*4.2,xt+Math.sin(Wt)*4.2,2.8,0,Math.PI*2),u.fill()}u.fillStyle="#D8A852",u.beginPath(),u.arc(St,xt,2.4,0,Math.PI*2),u.fill()}return zl(u,256,256,"#DECBA9","rgba(102, 78, 48, 0.34)","#A8865A"),Ae(u,256,256,i,.07),Re(it,2,1)})(),c=(()=>{const[it,u]=Me(256,256);u.fillStyle="#B89266",u.fillRect(0,0,256,256);const z=8,B=256/z;for(let j=0;j<z;j++){const C=(i()-.5)*22;u.fillStyle=`rgb(${182+C}, ${144+C*.8}, ${100+C*.6})`,u.fillRect(j*B,0,B-1,256),u.strokeStyle="rgba(72, 46, 22, 0.25)",u.lineWidth=1.1;for(let St=0;St<6;St++){const xt=j*B+4+i()*(B-8);u.beginPath(),u.moveTo(xt,0),u.quadraticCurveTo(xt+(i()-.5)*5,128,xt,256),u.stroke()}i()>.5&&(u.fillStyle="rgba(74, 46, 22, 0.38)",u.beginPath(),u.ellipse(j*B+B*.5,40+i()*170,3.5,6,0,0,Math.PI*2),u.fill()),u.fillStyle="rgba(54, 34, 16, 0.52)",u.fillRect(j*B+B-2,0,2,256)}return u.fillStyle="#624328",u.fillRect(0,232,256,24),Ae(u,256,256,i,.08),Re(it,2,1)})(),h=(()=>{const[it,u]=Me(256,256);u.fillStyle="#ECDDC2",u.fillRect(0,0,256,256);for(let z=16;z<170;z+=32)for(let B=16;B<256;B+=32)u.strokeStyle="rgba(154, 114, 62, 0.38)",u.lineWidth=1.4,u.beginPath(),u.moveTo(B,z-10),u.lineTo(B+10,z),u.lineTo(B,z+10),u.lineTo(B-10,z),u.closePath(),u.stroke(),u.fillStyle="rgba(148, 72, 54, 0.45)",u.beginPath(),u.arc(B,z,2.5,0,Math.PI*2),u.fill();return zl(u,256,256,"#D9C5A2","rgba(92, 68, 42, 0.34)","#9A784E"),Ae(u,256,256,i,.07),Re(it,2,1)})(),d=(()=>{const[it,u]=Me(512,512);u.fillStyle="#B48A5E",u.fillRect(0,0,512,512);const z=10,B=512/z;for(let j=0;j<z;j++){const C=j*B,St=(i()-.5)*20;u.fillStyle=`rgb(${178+St}, ${136+St*.8}, ${92+St*.6})`,u.fillRect(0,C,512,B-1);const xt=60+i()*390;u.fillStyle="rgba(62, 38, 18, 0.48)",u.fillRect(xt,C,2,B),u.strokeStyle="rgba(84, 54, 28, 0.2)",u.lineWidth=1.2;for(let ne=0;ne<5;ne++){const Tt=C+6+i()*(B-12);u.beginPath(),u.moveTo(0,Tt),u.quadraticCurveTo(256,Tt+(i()-.5)*6,512,Tt),u.stroke()}i()>.55&&(u.fillStyle="rgba(82, 50, 24, 0.36)",u.beginPath(),u.ellipse(40+i()*430,C+B*.5,6,3,0,0,Math.PI*2),u.fill()),u.fillStyle="rgba(58, 36, 18, 0.5)",u.fillRect(0,C+B-2,512,2)}return Ae(u,512,512,i,.08),Re(it,3,2)})();function f(it){return(it+34)/68*1024}function m(it){return(it+29)/58*1024}function _(it){const[u,z]=Me(1024,1024),B=_u(it?9921:7713);z.fillStyle=it?"#E4ECF0":"#6E804B",z.fillRect(0,0,1024,1024);for(let C=0;C<120;C++){const St=B()*1024,xt=B()*1024,ne=45+B()*135,Tt=z.createRadialGradient(St,xt,4,St,xt,ne);if(it){const Wt=["rgba(202, 216, 228, 0.24)","rgba(252, 253, 255, 0.36)","rgba(182, 198, 212, 0.18)"];Tt.addColorStop(0,Wt[Math.floor(B()*Wt.length)])}else{const Wt=["rgba(134, 150, 82, 0.26)","rgba(84, 102, 54, 0.28)","rgba(166, 150, 88, 0.22)","rgba(104, 124, 68, 0.22)"];Tt.addColorStop(0,Wt[Math.floor(B()*Wt.length)])}Tt.addColorStop(1,"rgba(0,0,0,0)"),z.fillStyle=Tt,z.fillRect(0,0,1024,1024)}function j(C,St,xt,ne,Tt=.92){z.save(),z.translate(f(C),m(St)),z.scale(1,ne/xt*(68/58));const Wt=xt/68*1024,Xt=z.createRadialGradient(0,0,Wt*.38,0,0,Wt);it?(Xt.addColorStop(0,`rgba(206, 212, 214, ${Tt})`),Xt.addColorStop(.72,`rgba(216, 222, 226, ${Tt*.72})`),Xt.addColorStop(1,"rgba(216, 222, 226, 0)")):(Xt.addColorStop(0,`rgba(192, 170, 138, ${Tt})`),Xt.addColorStop(.7,`rgba(182, 160, 128, ${Tt*.74})`),Xt.addColorStop(1,"rgba(182, 160, 128, 0)")),z.fillStyle=Xt,z.beginPath(),z.arc(0,0,Wt,0,Math.PI*2),z.fill(),z.restore()}j(.4,5.1,8.8,3.6,.95),j(.3,9.8,3.2,4.4,.85),j(-8.6,1,3.2,6.2,.92),j(-6.2,4.8,3.8,2.8,.85);for(let C=0;C<650;C++){const St=-10.5+B()*20.5,xt=-2.5+B()*12;if(!(xt>2.4&&xt<8.4&&St>-8.5&&St<8.2||St>-10.8&&St<-6.4&&xt>-3.5&&xt<6.5))continue;const Tt=f(St),Wt=m(xt),Xt=1+B()*2.2;z.fillStyle=it?B()>.5?"rgba(156, 164, 170, 0.42)":"rgba(245, 250, 254, 0.55)":B()>.5?"rgba(136, 114, 86, 0.45)":"rgba(222, 206, 178, 0.48)",z.beginPath(),z.ellipse(Tt,Wt,Xt,Xt*.72,B()*Math.PI,0,Math.PI*2),z.fill()}for(let C=0;C<720;C++){const St=B()*1024,xt=B()*1024;if(it)z.strokeStyle="rgba(148, 146, 138, 0.28)",z.lineWidth=1,z.beginPath(),z.moveTo(St,xt),z.lineTo(St+(B()-.5)*4,xt-3-B()*4),z.stroke();else if(z.strokeStyle=B()>.45?"rgba(66, 82, 40, 0.42)":"rgba(148, 164, 90, 0.42)",z.lineWidth=1.3,z.beginPath(),z.moveTo(St,xt),z.lineTo(St+(B()-.5)*5,xt-4-B()*6),z.stroke(),B()>.9){const ne=["#F6E6A2","#FAF6EC","#9AB4D2","#E29E84"][Math.floor(B()*4)];z.fillStyle=ne,z.beginPath(),z.arc(St,xt-5,1.8,0,Math.PI*2),z.fill()}}return Ae(z,1024,1024,B,it?.05:.07),Re(u,1,1,!0)}const M=_(!1),g=_(!0),p=(()=>{const[it,u]=Me(256,128);u.fillStyle="#534F47",u.fillRect(0,0,256,128);for(let z=0;z<3;z++){let B=z%2*-18;for(;B<256;){const j=28+i()*26,C=36+(i()-.5)*6,St=z*42+3,xt=110+Math.floor((i()-.5)*34);u.fillStyle=`rgb(${xt}, ${xt-4}, ${xt-10})`,u.beginPath(),u.roundRect(B+2,St,j-4,C,6),u.fill(),u.strokeStyle="rgba(38, 34, 28, 0.55)",u.lineWidth=2,u.stroke(),B+=j}}return Ae(u,256,128,i,.07),Re(it,4,1)})(),R=(()=>{const[it,u]=Me(256,128),z=["#9A4436","#E5D6BC","#4C5F6B","#C79B58","#E5D6BC","#7A8258","#9A4436"],B=256/16;for(let j=0;j<16;j++)u.fillStyle=z[j%z.length],u.fillRect(j*B,0,B+1,128);for(let j=0;j<128;j+=4)u.fillStyle=j%8===0?"rgba(255,248,236,0.18)":"rgba(42,28,18,0.16)",u.fillRect(0,j,256,2);return Ae(u,256,128,i,.07),Re(it,1,1)})(),A=(()=>{const[it,u]=Me(256,256);u.fillStyle="#966A42",u.fillRect(0,0,256,256);for(let z=0;z<42;z++){u.strokeStyle=i()>.5?"rgba(54, 34, 16, 0.28)":"rgba(192, 148, 100, 0.22)",u.lineWidth=1.5;const B=i()*256;u.beginPath(),u.moveTo(0,B),u.quadraticCurveTo(128,B+(i()-.5)*10,256,B),u.stroke()}return Ae(u,256,256,i,.08),Re(it,1,1)})(),y=(()=>{const[it,u]=Me(256,256);u.fillStyle="#5F422A",u.fillRect(0,0,256,256);for(let z=0;z<36;z++){u.strokeStyle="rgba(28, 16, 8, 0.32)",u.lineWidth=1.6;const B=i()*256;u.beginPath(),u.moveTo(0,B),u.lineTo(256,B+(i()-.5)*6),u.stroke()}return Ae(u,256,256,i,.08),Re(it,1,1)})(),O=(()=>{const[it,u]=Me(256,256),z=8,B=256/z,j=["#A54A3A","#EFE3CE","#C98A54","#E5D3B3"];for(let C=0;C<z;C++)for(let St=0;St<z;St++)u.fillStyle=(St+C)%2===0?j[0]:j[(St+C*2)%2===0?1:3],(St*3+C)%5===0&&(u.fillStyle=j[2]),u.fillRect(St*B,C*B,B,B),u.strokeStyle="rgba(65, 36, 24, 0.28)",u.strokeRect(St*B,C*B,B,B);return Ae(u,256,256,i,.07),Re(it,1,1)})(),D=(()=>{const[it,u]=Me(128,128);u.fillStyle="#F5EBDA",u.fillRect(0,0,128,128),u.fillStyle="rgba(168, 66, 52, 0.65)";for(let z=0;z<128;z+=16)u.fillRect(z,0,8,128),u.fillRect(0,z,128,8);return Ae(u,128,128,i,.06),Re(it,1,1)})(),T=(()=>{const[it,u]=Me(128,256);u.fillStyle="#EAE4D8",u.fillRect(0,0,128,256);for(let z=0;z<48;z++){const B=i()*256,j=i()*110,C=10+i()*28;u.fillStyle=i()>.35?"rgba(54, 48, 42, 0.72)":"rgba(130, 114, 92, 0.45)",u.fillRect(j,B,C,2+i()*3)}return Ae(u,128,256,i,.06),Re(it,1,2)})(),P=(()=>{const[it,u]=Me(256,256);u.fillStyle="#6A7D43",u.fillRect(0,0,256,256);const z=["#7E934E","#B4A54E","#566835","#93A259","#C8AC54"];for(let B=0;B<240;B++)u.fillStyle=z[Math.floor(i()*z.length)],u.beginPath(),u.ellipse(i()*256,i()*256,6+i()*10,4+i()*7,i()*Math.PI,0,Math.PI*2),u.fill();return Ae(u,256,256,i,.08),Re(it,1,1)})(),w=(()=>{const[it,u]=Me(256,256);u.fillStyle="#CFD9DD",u.fillRect(0,0,256,256);const z=["#EBF2F6","#B7C6CE","#94A39B","#DCE6EB"];for(let B=0;B<200;B++)u.fillStyle=z[Math.floor(i()*z.length)],u.beginPath(),u.ellipse(i()*256,i()*256,7+i()*10,5+i()*7,i()*Math.PI,0,Math.PI*2),u.fill();return Ae(u,256,256,i,.06),Re(it,1,1)})(),b=(()=>{const[it,u]=Me(256,256);u.fillStyle="#364A34",u.fillRect(0,0,256,256);const z=["#2B3D2A","#445C3E","#4F6946","#253524"];for(let B=0;B<240;B++)u.fillStyle=z[Math.floor(i()*z.length)],u.beginPath(),u.ellipse(i()*256,i()*256,5+i()*9,3+i()*5,i()*Math.PI,0,Math.PI*2),u.fill();return Ae(u,256,256,i,.07),Re(it,1,1)})(),F=(()=>{const[it,u]=Me(256,256);u.fillStyle="#4B5E52",u.fillRect(0,0,256,256);const z=["#DCE6EC","#EFF5F8","#3B4F42","#BACAD2"];for(let B=0;B<240;B++)u.fillStyle=z[Math.floor(i()*z.length)],u.beginPath(),u.ellipse(i()*256,i()*256,6+i()*10,4+i()*6,i()*Math.PI,0,Math.PI*2),u.fill();return Ae(u,256,256,i,.06),Re(it,1,1)})(),Z=(()=>{const[it,u]=Me(128,128);return u.fillStyle="#333438",u.fillRect(0,0,128,128),Ae(u,128,128,i,.12),Re(it,1,1)})(),X=(()=>{const[it,u]=Me(256,256);u.fillStyle="#4B3E35",u.fillRect(0,0,256,256);for(let z=0;z<8;z++){const B=z*32;for(let j=0;j<8;j++){const C=j*32+z%2*16-16,St=(i()-.5)*18;u.fillStyle=`rgb(${78+St}, ${64+St*.8}, ${55+St*.7})`,u.fillRect(C,B,30,30),u.strokeStyle="rgba(26, 20, 16, 0.52)",u.strokeRect(C,B,30,30)}}return Ae(u,256,256,i,.08),Re(it,2,2)})(),nt=(()=>{const[it,u]=Me(256,256);return u.fillStyle="#E6EEF2",u.fillRect(0,0,256,256),Ae(u,256,256,i,.06),Re(it,1,1)})(),lt=(()=>{const[it,u]=Me(128,128);return u.fillStyle="#B89468",u.fillRect(0,0,128,128),u.fillStyle="#9C7A52",u.fillRect(0,58,128,12),u.strokeStyle="rgba(66, 46, 24, 0.48)",u.lineWidth=3,u.strokeRect(2,2,124,124),Ae(u,128,128,i,.1),Re(it,1,1)})(),st=(()=>{const[it,u]=Me(128,96);return u.fillStyle="#D9E4E8",u.fillRect(0,0,128,54),u.fillStyle="#849A5C",u.fillRect(0,54,128,42),u.fillStyle="#963C2E",u.fillRect(46,42,34,24),u.fillStyle="#4A3C32",u.beginPath(),u.moveTo(40,44),u.lineTo(63,26),u.lineTo(86,44),u.fill(),u.fillStyle="#F2E8D5",u.fillRect(58,50,8,8),Ae(u,128,96,i,.08),Re(it,1,1,!0)})(),ft=(()=>{const[it,u]=Me(128,128),z=u.createRadialGradient(64,64,6,64,64,58);z.addColorStop(0,"rgba(28, 18, 10, 0.52)"),z.addColorStop(.6,"rgba(28, 18, 10, 0.24)"),z.addColorStop(1,"rgba(28, 18, 10, 0)"),u.fillStyle=z,u.fillRect(0,0,128,128);const B=new Ts(it);return B.colorSpace=je,B})(),et=(()=>{const[it,u]=Me(256,256);u.fillStyle="#8FA07F",u.fillRect(0,0,256,256),u.strokeStyle="#53432E",u.lineWidth=6,u.strokeRect(18,18,220,220),u.fillStyle="#D5B57B",u.fillRect(28,28,200,200),u.strokeStyle="#6E7F5E",u.lineWidth=4,u.strokeRect(36,36,184,184),u.strokeStyle="#4B3624",u.lineWidth=2.5,u.beginPath(),u.moveTo(128,198),u.quadraticCurveTo(116,140,128,72),u.stroke(),u.fillStyle="#5E784B";for(const[z,B,j]of[[104,154,-.6],[152,154,.6],[96,118,-.5],[160,118,.5]])u.save(),u.translate(z,B),u.rotate(j),u.beginPath(),u.ellipse(0,0,20,9,0,0,Math.PI*2),u.fill(),u.stroke(),u.restore();u.fillStyle="#B8543A";for(let z=0;z<6;z++){const B=z/6*Math.PI*2;u.beginPath(),u.arc(128+Math.cos(B)*16,86+Math.sin(B)*16,12,0,Math.PI*2),u.fill(),u.stroke()}return u.fillStyle="#E5B85B",u.beginPath(),u.arc(128,86,11,0,Math.PI*2),u.fill(),u.stroke(),u.fillStyle="#38312B",u.fillRect(4,52,30,10),u.fillRect(4,192,30,10),Ae(u,256,256,i,.1),Re(it,1,1,!0)})(),Ct=(()=>{const[it,u]=Me(256,256);u.fillStyle="#B6844E",u.fillRect(0,0,256,256);for(let z=0;z<5;z++){const B=z*51;u.fillStyle=z%2===0?"rgba(138, 92, 46, 0.25)":"rgba(232, 188, 130, 0.18)",u.fillRect(0,B,256,51),u.strokeStyle="rgba(54, 34, 18, 0.55)",u.lineWidth=2,u.beginPath(),u.moveTo(0,B),u.lineTo(256,B),u.stroke();for(let j=0;j<6;j++){u.strokeStyle="rgba(66, 42, 20, 0.22)",u.lineWidth=1.2,u.beginPath();const C=B+8+j*7;u.moveTo(0,C),u.bezierCurveTo(85,C+(i()-.5)*8,170,C+(i()-.5)*8,256,C),u.stroke()}}for(const[z,B,j]of[[68,84,24],[185,166,18],[142,58,14]])u.strokeStyle="rgba(58, 36, 18, 0.34)",u.lineWidth=3,u.beginPath(),u.arc(z,B,j,0,Math.PI*2),u.stroke();for(let z=0;z<18;z++){u.strokeStyle="rgba(48, 28, 14, 0.38)",u.lineWidth=1.2;const B=20+i()*210,j=15+i()*220;u.beginPath(),u.moveTo(B,j),u.lineTo(B+(i()-.5)*28,j+(i()-.5)*14),u.stroke()}return Ae(u,256,256,i,.11),Re(it,1,1)})(),Ht=(()=>{const[it,u]=Me(256,256);u.fillStyle="#332E2A",u.fillRect(0,0,256,256),u.strokeStyle="#534B44",u.lineWidth=5,u.strokeRect(14,14,228,228),u.strokeStyle="#201C19",u.lineWidth=3,u.strokeRect(22,22,212,212);for(let z=0;z<420;z++)u.fillStyle=i()>.5?"rgba(110, 96, 84, 0.16)":"rgba(16, 12, 10, 0.28)",u.fillRect(i()*256,i()*256,2+i()*4,2+i()*4);return u.strokeStyle="rgba(118, 106, 94, 0.42)",u.lineWidth=2.5,u.beginPath(),u.ellipse(128,128,56,36,0,0,Math.PI*2),u.stroke(),Ae(u,256,256,i,.08),Re(it,1,1,!0)})(),ee=(()=>{const[it,u]=Me(256,160);u.fillStyle="#5B3A24",u.fillRect(0,0,256,160),u.strokeStyle="#2D1A0E",u.lineWidth=6,u.strokeRect(4,4,248,152),u.fillStyle="#D8C59E",u.fillRect(18,20,118,92),u.strokeStyle="rgba(92, 68, 42, 0.45)",u.lineWidth=2;for(let B=22;B<136;B+=6)u.beginPath(),u.moveTo(B,20),u.lineTo(B,112),u.stroke();for(let B=24;B<112;B+=6)u.beginPath(),u.moveTo(18,B),u.lineTo(136,B),u.stroke();const z=u.createLinearGradient(148,22,238,96);z.addColorStop(0,"#FFE394"),z.addColorStop(1,"#F2A83B"),u.fillStyle=z,u.fillRect(148,24,90,56),u.strokeStyle="#382212",u.lineWidth=3,u.strokeRect(148,24,90,56),u.strokeStyle="#4E2E14",u.lineWidth=1.5;for(let B=156;B<=230;B+=8)u.beginPath(),u.moveTo(B,48),u.lineTo(B,58),u.stroke();u.strokeStyle="#B83024",u.lineWidth=2.5,u.beginPath(),u.moveTo(192,26),u.lineTo(192,78),u.stroke();for(const B of[46,108,170,218])u.fillStyle="#C99A49",u.beginPath(),u.arc(B,134,11,0,Math.PI*2),u.fill(),u.strokeStyle="#3A2412",u.lineWidth=2,u.stroke();return Ae(u,256,160,i,.06),Re(it,1,1,!0)})(),gt=(()=>{const[it,u]=Me(256,160);u.fillStyle="#5C7485",u.fillRect(0,0,256,160),u.strokeStyle="rgba(32, 42, 50, 0.45)",u.lineWidth=2;for(const z of[40,80,120])u.beginPath(),u.moveTo(0,z),u.lineTo(256,z),u.stroke();return u.strokeStyle="#D5BC88",u.lineWidth=3,u.strokeRect(16,16,224,128),u.fillStyle="#2B2622",u.fillRect(42,0,16,135),u.fillRect(198,0,16,135),u.beginPath(),u.arc(128,48,12,0,Math.PI*2),u.fill(),Ae(u,256,160,i,.1),Re(it,1,1,!0)})(),se=(()=>{const[it,u]=Me(256,160);u.clearRect(0,0,256,160);const z=["#8F3B2E","#D5B57B","#5E7552","#4F697A","#C88D48","#E2D4B8","#8F3B2E","#5E7552"];for(let j=0;j<z.length;j++){const C=120-j*13,St=72-j*7.8;if(C<=6||St<=4)break;u.fillStyle=z[j],u.beginPath(),u.ellipse(128,80,C,St,0,0,Math.PI*2),u.fill(),u.strokeStyle="rgba(54, 34, 18, 0.42)",u.lineWidth=2,u.setLineDash([5,3]),u.stroke(),u.setLineDash([])}const B=new Ts(it);return B.colorSpace=je,B.needsUpdate=!0,B})(),G=(()=>{const[it,u]=Me(128,128);u.fillStyle="#9C4B3B",u.fillRect(0,0,128,128),u.strokeStyle="rgba(242, 224, 198, 0.45)",u.lineWidth=2;for(let z=8;z<128;z+=16)for(let B=0;B<128;B+=16)u.beginPath(),u.moveTo(B,z),u.lineTo(B+8,z+6),u.lineTo(B+16,z),u.stroke();return Ae(u,128,128,i,.08),Re(it,2,2)})(),Mt=(()=>{const[it,u]=Me(128,160);u.fillStyle="#5C3D24",u.fillRect(0,0,128,160),u.fillStyle="#F2E8D2",u.fillRect(14,14,100,132),u.strokeStyle="#9B8768",u.lineWidth=2,u.strokeRect(20,20,88,120),u.strokeStyle="#4B633C",u.lineWidth=2.5,u.beginPath(),u.moveTo(64,132),u.quadraticCurveTo(56,86,66,38),u.stroke(),u.fillStyle="#658050";for(const[z,B,j]of[[50,102,-.6],[76,94,.6],[48,72,-.5],[78,66,.5]])u.save(),u.translate(z,B),u.rotate(j),u.beginPath(),u.ellipse(0,0,12,5,0,0,Math.PI*2),u.fill(),u.restore();u.fillStyle="#C4503B";for(const[z,B]of[[66,38],[54,48],[76,50],[62,58]])u.beginPath(),u.arc(z,B,6,0,Math.PI*2),u.fill();return Ae(u,128,160,i,.08),Re(it,1,1,!0)})(),Vt=(()=>{const[it,u]=Me(256,256);u.fillStyle="#6E695E",u.fillRect(0,0,256,256);for(let z=0;z<8;z++){const B=z*32,j=z%2*20;for(let C=-1;C<7;C++){const St=C*42+j,xt=110+Math.floor(i()*44);u.fillStyle=`rgb(${xt}, ${xt-4}, ${xt-10})`,u.beginPath(),u.roundRect(St+2,B+2,38,28,6),u.fill(),u.strokeStyle="rgba(42, 36, 28, 0.55)",u.lineWidth=2,u.stroke(),i()>.65&&(u.fillStyle="rgba(92, 118, 62, 0.45)",u.beginPath(),u.arc(St+12+i()*18,B+24,6+i()*6,0,Math.PI*2),u.fill())}}return Ae(u,256,256,i,.1),Re(it,2,1)})(),It=(()=>{const[it,u]=Me(64,64),z=u.createLinearGradient(0,0,0,64);z.addColorStop(0,"rgba(30, 18, 8, 0.42)"),z.addColorStop(.5,"rgba(30, 18, 8, 0.14)"),z.addColorStop(1,"rgba(30, 18, 8, 0)"),u.fillStyle=z,u.fillRect(0,0,64,64);const B=new Ts(it);return B.colorSpace=je,B})(),ae=(()=>{const[it,u]=Me(128,128),z=u.createRadialGradient(64,64,2,64,64,60);z.addColorStop(0,"rgba(255, 240, 195, 0.95)"),z.addColorStop(.35,"rgba(255, 192, 92, 0.45)"),z.addColorStop(1,"rgba(255, 160, 60, 0)"),u.fillStyle=z,u.fillRect(0,0,128,128);const B=new Ts(it);return B.colorSpace=je,B})();return{faluRed:t,wornPlaster:e,cleanPlaster:n,dustyFloor:s,allmogeCupboard:r,bookshelfTex:a,kitchenWallpaper:o,bedroomWallpaper:l,workshopWall:c,entryWallpaper:h,pineFloor:d,summerTerrain:M,winterTerrain:g,stoneFoundation:p,ragRug:R,woodFurniture:A,darkWood:y,quilt:O,curtainCheck:D,birchBark:T,birchFoliage:P,snowFoliage:w,spruceFoliage:b,snowSpruce:F,castIron:Z,roofShingle:X,snowRoof:nt,cardboard:lt,cottageArt:st,contactShadow:ft,allmogePanel:et,workbenchTop:Ct,castIronRelief:Ht,radioFront:ee,hallChestBlue:gt,braidedRug:se,knittedThrow:G,botanicalPrint:Mt,mossyStone:Vt,aoStrip:It,glowHalo:ae}}class ma{constructor(t,e,n,s,r,a=.52){ie(this,"group",new oe);ie(this,"mesh");ie(this,"material");ie(this,"shadowMesh");ie(this,"shadowMat");ie(this,"textures",new Map);ie(this,"currentKey","");ie(this,"frame",0);ie(this,"accum",0);ie(this,"flipX",!1);ie(this,"playbackRate",1);ie(this,"craftOnTop",!1);ie(this,"seatSandwich",!1);ie(this,"currentTint",new Kt(16777215));for(const[h,d]of Object.entries(e)){const f=t.load(d.url);f.colorSpace=je,f.wrapS=si,f.wrapT=si,f.minFilter=gn,f.magFilter=gn,f.generateMipmaps=!1;const m=.5/(d.frames*256);f.repeat.set(1/d.frames-m*2,1),f.offset.set(m,0),this.textures.set(h,{tex:f,def:d})}const o=new mn(s,s);o.translate(0,s*.43,0);const l=this.textures.get(n);this.currentKey=n,this.material=new He({map:l.tex,color:16777215,alphaTest:.35,transparent:!0,depthWrite:!0,side:En}),this.material.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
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
          }`)},this.material.customProgramCacheKey=()=>"hd2d-upright-foot-depth",this.mesh=new At(o,this.material),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.group.add(this.mesh);const c=new mn(a*2,a*1.38);c.rotateX(-Math.PI/2),this.shadowMat=new He({map:r,transparent:!0,depthWrite:!1,opacity:.82,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.shadowMesh=new At(c,this.shadowMat),this.shadowMesh.position.y=.014,this.group.add(this.shadowMesh)}setPlaybackRate(t){this.playbackRate=t}getAnim(){return this.currentKey}getFrame(){return this.frame}setAnim(t){if(this.currentKey===t)return;const e=this.textures.get(t);e&&(this.currentKey=t,this.frame=0,this.accum=0,this.material.map=e.tex,this.applyUV())}setCraftOnTop(t,e=15){this.craftOnTop===t&&(!t||this.mesh.renderOrder===e)||(this.craftOnTop=t,t?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!0,this.mesh.renderOrder=e):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setSeatSandwichMode(t,e=20){this.seatSandwich===t&&(!t||this.mesh.renderOrder===e)||(this.seatSandwich=t,t?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!1,this.mesh.renderOrder=e):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setDrawOnTop(t){this.setSeatSandwichMode(t)}getFlipX(){return this.flipX}setShadowVisible(t){this.shadowMesh.visible=t}setBodyVisible(t){this.mesh.visible=t}isBodyVisible(){return this.mesh.visible}setFlipX(t){this.flipX!==t&&(this.flipX=t,this.mesh.scale.x=t?-1:1)}setLighting(t,e,n){const s=Math.min(1,n*6);this.currentTint.lerp(t,s),this.material.color.copy(this.currentTint),this.shadowMat.opacity+=(e-this.shadowMat.opacity)*s}applyUV(){const t=this.textures.get(this.currentKey);if(!t)return;const e=t.def.frames,n=.5/(e*256);t.tex.repeat.set(1/e-n*2,1),t.tex.offset.set(this.frame/e+n,0)}update(t,e){const n=this.textures.get(this.currentKey);if(n){this.accum+=t*this.playbackRate;const s=1/n.def.fps;this.accum>=s&&(this.accum%=s,!(n.def.loop!==!1)&&this.frame>=n.def.frames-1?this.frame=n.def.frames-1:(this.frame=(this.frame+1)%n.def.frames,this.applyUV()))}this.mesh.quaternion.copy(e.quaternion)}}function vu(i,t){i.setCraftOnTop(t)}const $x={craft_wood:{url:"./sprites/player-craft-wood-strip.webp",frames:4,fps:6.2},craft_electronics:{url:"./sprites/player-craft-electronics-strip.webp",frames:4,fps:5},craft_textile:{url:"./sprites/player-craft-textile-strip.webp",frames:4,fps:5.2},craft_items:{url:"./sprites/player-craft-items-strip.webp",frames:4,fps:5.4}},Kx={ring:"#f2b53c",ringLight:"#ffe29a",inner:"#3a2a1c",portraitUrl:"",crop:{x:86,y:6,w:84,h:84},size:1.55},Jx={ring:"#6f9a8c",ringLight:"#b9d6cb",inner:"#22302c",portraitUrl:"",crop:{x:82,y:6,w:88,h:88},size:1.38},Yi=256;class Tf{constructor(t,e){ie(this,"group",new oe);ie(this,"mesh");ie(this,"material");ie(this,"canvas");ie(this,"ctx");ie(this,"texture");ie(this,"portrait",null);ie(this,"facingLeft",!1);ie(this,"drawnFacingLeft",null);ie(this,"style");this.canvas=document.createElement("canvas"),this.canvas.width=Yi,this.canvas.height=Yi,this.ctx=this.canvas.getContext("2d"),this.texture=new Ts(this.canvas),this.texture.colorSpace=je,this.texture.minFilter=gn,this.texture.magFilter=gn,this.texture.generateMipmaps=!1,this.draw(e),t.load(e.portraitUrl,n=>{const s=n.image;s&&(this.portrait=s,this.drawnFacingLeft=null,this.draw(e))}),this.material=new He({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:En}),this.mesh=new At(new mn(e.size,e.size),this.material),this.mesh.renderOrder=60,this.mesh.frustumCulled=!1,this.group.add(this.mesh),this.group.visible=!1,this.style=e}setFacingLeft(t){this.facingLeft=t}placeAt(t,e,n){this.group.position.set(t,n+.12,e)}update(t){this.group.visible&&(this.drawnFacingLeft!==this.facingLeft&&this.draw(this.style),this.mesh.quaternion.copy(t.quaternion))}draw(t){const e=this.ctx,n=Yi/2,s=92;e.clearRect(0,0,Yi,Yi),e.save(),e.shadowColor="rgba(0,0,0,0.55)",e.shadowBlur=18,e.shadowOffsetY=8,e.beginPath(),e.arc(n,n,s,0,Math.PI*2),e.fillStyle="#1b140e",e.fill(),e.restore(),e.beginPath(),e.arc(n,n,s,0,Math.PI*2),e.fillStyle="#1d1610",e.fill();const r=e.createLinearGradient(0,n-s,0,n+s);r.addColorStop(0,t.ringLight),r.addColorStop(.55,t.ring),r.addColorStop(1,t.ring),e.beginPath(),e.arc(n,n,s-6,0,Math.PI*2),e.fillStyle=r,e.fill();const a=s-20;if(e.save(),e.beginPath(),e.arc(n,n,a,0,Math.PI*2),e.clip(),e.fillStyle=t.inner,e.fillRect(0,0,Yi,Yi),this.portrait){const{x:c,y:h,w:d,h:f}=t.crop,m=a*2;e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",this.facingLeft&&(e.translate(Yi,0),e.scale(-1,1)),e.drawImage(this.portrait,c,h,d,f,n-a,n-a+4,m,m)}e.restore(),e.beginPath(),e.arc(n,n,a+1.5,0,Math.PI*2),e.lineWidth=3,e.strokeStyle="rgba(20,14,9,0.85)",e.stroke();const o=this.facingLeft?-1:1,l=n+o*(s-12);e.beginPath(),e.moveTo(l+o*9,n),e.lineTo(l-o*6,n-11),e.lineTo(l-o*6,n+11),e.closePath(),e.fillStyle="#fff6df",e.fill(),e.lineWidth=3,e.strokeStyle="#1d1610",e.stroke(),this.drawnFacingLeft=this.facingLeft,this.texture.needsUpdate=!0}}const yh=10,Af=20,Sh=30,Rf=31,jx=35,Cf=40,Pf=10,Qx=15,Lf=18;function Ne(i){return Math.round(i*1e3)/1e3}function Io(i){const t=[];let e=i;for(;e;)t.push(e),e=e.parent;for(let n=t.length-1;n>=0;n--)t[n].updateMatrix(),t[n].updateMatrixWorld(!0);return new Lr().setFromObject(i)}function bh(i){return{minX:Ne(i.min.x),maxX:Ne(i.max.x),minY:Ne(i.min.y),maxY:Ne(i.max.y),minZ:Ne(i.min.z),maxZ:Ne(i.max.z)}}function ss(i,t,e=t){for(const n of i)n.traverse(s=>{if(s instanceof At){const r=Array.isArray(s.material)?s.material[0]:s.material,a=!!(r&&r.transparent&&(!("alphaTest"in r)||r.alphaTest===0));s.renderOrder=a?e:t}else s instanceof zo&&(s.renderOrder=e)})}function co(i){const t=Io(i.seatMesh),e={x:Ne((t.min.x+t.max.x)*.5),z:Ne((t.min.z+t.max.z)*.5)},n=Ne(t.max.y),s=Math.max(.25,t.max.x-t.min.x);let r,a=null;i.tableMesh?(a=Io(i.tableMesh),r={x:Ne((a.min.x+a.max.x)*.5),z:Ne((a.min.z+a.max.z)*.5)}):i.tableCenter?r={x:Ne(i.tableCenter.x),z:Ne(i.tableCenter.z)}:r={x:Ne(e.x+1),z:e.z};const o=i.seatFacing??"side",l=r.x<e.x,c=l?-1:1;let h=0;if(o==="side"){const p=i.tuckFraction??.22;let R=s*p;if(a){const A=l?a.max.x:a.min.x,y=Math.abs(A-e.x);R=Math.min(R,Math.max(0,y-.26))}h=Ne(c*R)}const d=i.defaultHipOffset??.44,f=i.zBias??(o==="north"?-.04:.08),m={x:Ne(e.x+h),y:Ne(n-d),z:Ne(e.z+f)},_=i.backMeshes??[],M=i.tableTopMeshes??[];ss(_,o==="north"?Cf:yh),ss(M,Sh,Rf);const g=o==="north"?{x:e.x,z:Ne(t.max.z+.16)}:{x:e.x,z:e.z};return{kind:"seat",id:i.id,tier:i.tier??0,seatFacing:o,seatCenter:e,seatTopY:n,tableCenter:r,facingFlipX:l,tuckOffsetX:h,anchorPos:m,standPos:g,faceTarget:{x:r.x,z:r.z},bounds:bh(t),backMeshes:_,tableTopMeshes:M}}function ci(i,t,e,n){const s=i.seatFacing==="north";ss(i.backMeshes,s?Cf:yh),ss(i.tableTopMeshes,Sh,Rf);const r=s?jx:Af;if(t.setSeatSandwichMode(e,r),!e)return;const a=i.facingFlipX?-1:1,o=(n==null?void 0:n.hipOffset)??.44,l=s?0:((n==null?void 0:n.extraTuckX)??0)*a,c=s?0:((n==null?void 0:n.backrestRevealX)??0)*a,h=(n==null?void 0:n.extraZ)??0;t.group.position.set(Ne(i.seatCenter.x+i.tuckOffsetX+l+c),Ne(i.seatTopY-o),Ne(i.anchorPos.z+h)),t.setFlipX(i.facingFlipX)}function ho(i){const t=Io(i.worktopMesh),e={x:Ne((t.min.x+t.max.x)*.5),z:Ne((t.min.z+t.max.z)*.5)},n=Ne(t.max.y),s=i.standClearance??.62,r=i.lateralOffset??0;let a=e.x,o=e.z;switch(i.standSide){case"front":a=e.x+r,o=t.max.z+s;break;case"back":a=e.x+r,o=t.min.z-s;break;case"left":a=t.min.x-s,o=e.z+r;break;case"right":a=t.max.x+s,o=e.z+r;break}i.minStandZ!==void 0&&(o=Math.max(i.minStandZ,o)),i.maxStandZ!==void 0&&(o=Math.min(i.maxStandZ,o));const l={x:Ne(a),z:Ne(o)},c=e.x<l.x,h=i.activeRenderOrder??Qx,d=i.backMeshes??[],f=i.frontMeshes??[];return ss(d,Pf),ss(f,Lf),{kind:"worktop",id:i.id,tier:i.tier??0,worktopCenter:e,worktopY:n,standSide:i.standSide,standPos:l,faceTarget:{x:e.x,z:e.z},facingFlipX:c,activeRenderOrder:h,bounds:bh(t),backMeshes:d,frontMeshes:f}}class t2{constructor(){ie(this,"seats",new Map);ie(this,"worktops",new Map);ie(this,"seatCache",new Map);ie(this,"worktopCache",new Map);ie(this,"activeTierBySurface",new Map);ie(this,"beds",new Map);ie(this,"bedCache",new Map)}registerSeatSurface(t){const e=t.tier??0;let n=this.seats.get(t.id);n||(n=new Map,this.seats.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=co(t);return this.seatCache.set(`${t.id}:${e}`,s),s}registerWorktopSurface(t){const e=t.tier??0;let n=this.worktops.get(t.id);n||(n=new Map,this.worktops.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=ho(t);return this.worktopCache.set(`${t.id}:${e}`,s),s}setActiveTierForIds(t,e){for(const n of t){this.activeTierBySurface.set(n,e);const s=this.resolveSeatOpts(n,e);s&&this.seatCache.set(`${n}:${s.tier??0}`,co(s));const r=this.resolveWorktopOpts(n,e);r&&this.worktopCache.set(`${n}:${r.tier??0}`,ho(r))}}resolveSeatOpts(t,e){const n=this.seats.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;if(n.has(s))return n.get(s);const r=[...n.keys()].sort((o,l)=>o-l);let a=r[0];for(const o of r)o<=s&&(a=o);return n.get(a)}resolveWorktopOpts(t,e){const n=this.worktops.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;if(n.has(s))return n.get(s);const r=[...n.keys()].sort((o,l)=>o-l);let a=r[0];for(const o of r)o<=s&&(a=o);return n.get(a)}getSeat(t,e){const n=this.resolveSeatOpts(t,e);if(!n)return null;const s=`${t}:${n.tier??0}`;let r=this.seatCache.get(s);return r||(r=co(n),this.seatCache.set(s,r)),r}getWorktop(t,e){const n=this.resolveWorktopOpts(t,e);if(!n)return null;const s=`${t}:${n.tier??0}`;let r=this.worktopCache.get(s);return r||(r=ho(n),this.worktopCache.set(s,r)),r}refreshAll(){var t;for(const e of this.seats.keys()){const n=this.resolveSeatOpts(e);n&&this.seatCache.set(`${e}:${n.tier??0}`,co(n))}for(const e of this.worktops.keys()){const n=this.resolveWorktopOpts(e);n&&this.worktopCache.set(`${e}:${n.tier??0}`,ho(n))}for(const e of this.beds.keys())this.bedCache.delete(`${e}:${((t=this.getBed(e))==null?void 0:t.tier)??0}`)}registerBedSurface(t){const e=t.tier??0;let n=this.beds.get(t.id);n||(n=new Map,this.beds.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=xu(t);return this.bedCache.set(`${t.id}:${e}`,s),s}getBed(t,e){const n=this.beds.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;let r=n.get(s);if(!r){const l=[...n.keys()].sort((h,d)=>h-d);let c=l[0];for(const h of l)h<=s&&(c=h);r=n.get(c)}const a=`${t}:${r.tier??0}`;let o=this.bedCache.get(a);return o||(o=xu(r),this.bedCache.set(a,o)),o}getDebugSummary(){const t={};for(const e of this.seats.keys()){const n=this.getSeat(e);n&&(t[e]={kind:"seat",id:n.id,tier:n.tier,seatTopY:n.seatTopY,anchorPos:{...n.anchorPos},standPos:{...n.standPos},facingFlipX:n.facingFlipX,tuckOffsetX:n.tuckOffsetX,bounds:{...n.bounds},layerOrders:{back:yh,character:Af,front:Sh}})}for(const e of this.worktops.keys()){const n=this.getWorktop(e);n&&(t[e]={kind:"worktop",id:n.id,tier:n.tier,worktopY:n.worktopY,anchorPos:{x:n.standPos.x,y:n.worktopY,z:n.standPos.z},standPos:{...n.standPos},facingFlipX:n.facingFlipX,standSide:n.standSide,bounds:{...n.bounds},layerOrders:{back:Pf,character:n.activeRenderOrder,front:Lf}})}for(const e of this.beds.keys()){const n=this.getBed(e);n&&(t[e]={kind:"bed",id:n.id,tier:n.tier,seatTopY:n.mattressTopY,anchorPos:{x:n.mattressCenter.x,y:n.mattressTopY,z:n.mattressCenter.z},standPos:{...n.standPos},facingFlipX:n.headSide==="right",bounds:{...n.bounds},layerOrders:{back:Kc,character:Df,front:If}})}return t}}const Kc=10,Df=20,If=30;function xu(i){const t=Io(i.mattressMesh),e={x:Ne((t.min.x+t.max.x)*.5),z:Ne((t.min.z+t.max.z)*.5)},n=t.max.x-t.min.x,s=i.headSide??"right",r=s==="right"?-1:1,a=i.standLateral??r*n*.35,o=i.standClearance??.42;return ss(i.backMeshes??[],Kc),ss([i.mattressMesh],Kc),{kind:"bed",id:i.id,tier:i.tier??0,mattressCenter:e,mattressTopY:Ne(t.max.y),headSide:s,standPos:{x:Ne(e.x+a),z:Ne(t.max.z+o)},faceTarget:{...e},bounds:bh(t),backMeshes:[i.mattressMesh,...i.backMeshes??[]],frontMeshes:i.frontMeshes??[]}}const uo=new WeakMap,Zr=new Map,kl=new Map;function e2(i,t){for(const e of i)e.traverse(n=>{if(!(n instanceof At)&&!(n instanceof zo)&&!(n instanceof of))return;const s=(Array.isArray(n.material)?n.material:[n.material]).filter(Boolean),r=uo.has(n);if(t&&!r){uo.set(n,n.renderOrder),n.renderOrder=If;for(const a of s){const o=Zr.get(a)??0;o===0&&kl.set(a,a.depthTest),Zr.set(a,o+1),a.depthTest=!1}}else if(!t&&r){n.renderOrder=uo.get(n),uo.delete(n);for(const a of s){const o=(Zr.get(a)??1)-1;o<=0?(Zr.delete(a),a.depthTest=kl.get(a)??!0,kl.delete(a)):Zr.set(a,o)}}})}function n2(i,t,e,n){var o;if(t.setSeatSandwichMode(e,Df),e2(i.frontMeshes,e),(o=t.setShadowVisible)==null||o.call(t,!e),!e)return;const s=n==null?void 0:n.worldHeight,a=((n==null?void 0:n.bodyBottomFrac)-.5)*s+.43*s;t.group.position.set(Ne(i.mattressCenter.x+((n==null?void 0:n.extraX)??0)),Ne(i.mattressTopY-a-((n==null?void 0:n.sink)??.02)),Ne(i.mattressCenter.z+((n==null?void 0:n.extraZ)??.06))),t.setFlipX(i.headSide==="right")}const i2=new fh({color:3876632,transparent:!0,opacity:.34});function Pt(i,t=16777215,e=.92,n=.02){return new xs({map:i??void 0,color:t,roughness:e,metalness:n})}function U(i,t,e,n,s=0,r=0,a=0,o=!0,l=!0,c=!0){const h=new Fs(i,t,e),d=new At(h,n);return d.position.set(s,r,a),d.castShadow=l,d.receiveShadow=c,o&&d.add(new of(new ff(h),i2)),d}function ot(i,t,e,n,s,r=0,a=0,o=0,l=!0){const c=new At(new ko(i,t,e,n),s);return c.position.set(r,a,o),c.castShadow=l,c.receiveShadow=!0,c}function s2(i,t){const e=new oe,n=[],s=[],r=[],a=[],o=[],l=[];let c=null,h=null;const d=[],f=[],m=[],_=[];let M=new Set,g=0,p=0;const R=[];let A=0;function y(x,N=1,v=1){const W=t.load(x);return W.colorSpace=je,W.wrapS=Ds,W.wrapT=Ds,W.repeat.set(N,v),W.anisotropy=4,W}function O(x,N,v,W,Q,q,ut,Ot=0){const at=t.load(N);at.colorSpace=je,at.minFilter=gn,at.magFilter=gn;const K=new At(new mn(q,ut),new xs({map:at,alphaTest:.25,transparent:!0,roughness:.88,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2}));K.position.set(v,W,Q),K.rotation.y=Ot,x.add(K)}const D=y("./sprites/rooms/floor-base.webp",2.4,2.4),T=y("./sprites/rooms/floor-upgraded.webp",2.4,2.4),P=y("./sprites/rooms/wall-base.webp",1.4,1),w=y("./sprites/rooms/wall-t1.webp",1.4,1),b=y("./sprites/rooms/wall-kitchen-t2.webp",1.5,1),F=y("./sprites/rooms/wall-bedroom-t2.webp",1.6,1),Z=y("./sprites/rooms/wall-workshop-t2.webp",1.5,1),X=y("./sprites/rooms/wall-hall-t2.webp",1.3,1),nt=y("./sprites/rooms/wall-exterior-falu.webp",2.2,1),lt=t.load("./sprites/props/trasmatta.webp");lt.colorSpace=je;const st=new xs({map:lt,alphaTest:.2,transparent:!1,roughness:.95,metalness:0}),ft=Pt(i.summerTerrain,16777215,.96,0),et=Pt(i.stoneFoundation,16777215,.95,0),Ct=Pt(nt,16777215,.92,0),Ht=Pt(null,15722197,.9,0),ee=Pt(i.woodFurniture,14204569,.92,0),gt=Pt(i.woodFurniture,16777215,.9,.02),se=Pt(i.woodFurniture,12100488,.94,0),G=Pt(i.darkWood,16777215,.92,.02),Mt=Pt(i.woodFurniture,10070411,.9,0),Vt=Pt(i.hallChestBlue,16777215,.9,0),It=Pt(i.allmogePanel,16777215,.88,.02),ae=Pt(i.workbenchTop,16777215,.9,.02),it=Pt(i.castIronRelief,16777215,.82,.12);Pt(i.radioFront,16777215,.82,.04);const u=Pt(i.knittedThrow,16777215,.96,0),z=Pt(i.botanicalPrint,16777215,.88,0),B=Pt(i.mossyStone,16777215,.95,0),j=new xs({map:i.braidedRug,alphaTest:.15,transparent:!0,roughness:.95}),C=new He({map:i.aoStrip,transparent:!0,depthWrite:!1,opacity:.85});function St(x,N,v,W,Q,q,ut=.56){const Ot=new At(new mn(Q*2,q*2),new He({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:ut}));Ot.rotation.x=-Math.PI/2,Ot.position.set(N,v+.01,W),x.add(Ot)}function xt(x,N,v,W,Q,q,ut,Ot=!1,at){const K=Ot?.3:.42,mt=new He({color:Ot?13946308:16446955,transparent:!0,opacity:K,depthWrite:!1});for(let bt=0;bt<Q;bt++){const Bt=new At(new nn(q*(.75+bt*.12),8,6),mt.clone());Bt.position.set(N,v,W),x.add(Bt),l.push({mesh:Bt,baseX:N,baseY:v,baseZ:W,phase:bt*(1/Q),speed:Ot?.24:.38,maxRise:ut,baseOpacity:K,tag:at})}}function ne(x,N,v,W,Q=1.6){const q=new zo(new dh({map:i.glowHalo,transparent:!0,blending:wo,depthWrite:!1,opacity:0}));q.position.set(N,v,W),q.scale.set(Q,Q,1),x.add(q),R.push(q)}const Tt=Pt(i.woodFurniture,13806702,.9,0),Wt=Pt(i.castIron,16777215,.84,.1),Xt=Pt(i.castIron,9341830,.92,.06),L=Pt(i.quilt,16777215,.94,0),S=Pt(i.curtainCheck,16777215,.92,0),Y=Pt(i.birchBark,16777215,.92,0),ht=Pt(i.birchFoliage,16777215,.94,0),pt=Pt(i.spruceFoliage,16777215,.94,0),rt=Pt(i.roofShingle,16777215,.93,0),Jt=Pt(null,12086587,.68,.18),wt=Pt(null,9344668,.72,.18),Et=Pt(null,13212748,.62,.22),he=Pt(null,15919576,.94,0),yt=Pt(null,9209724,.96,0),Nt=Pt(null,7570532,.95,0),le=Pt(null,8360297,.96,0),pe=Pt(null,6715471,.96,0),Zt=Pt(null,12174287,.95,0),be=Pt(null,15326402,.96,0),ue=Pt(null,11952190,.88,.02),Pe=Pt(null,4549501,.45,.12),k=Pt(null,10369582,.84,.08),Ft=new xs({color:8825018,roughness:.45,metalness:.04,transparent:!0,opacity:.82}),tt=Pt(P,16777215,.94,0),ct=Pt(P,16777215,.94,0),Lt=Pt(P,16777215,.94,0),Rt=Pt(P,16777215,.94,0),me=Pt(D,16777215,.94,0),Qe=Pt(D,16777215,.94,0),an=Pt(D,16777215,.94,0),Le=new At(new mn(68,58),ft);Le.rotation.x=-Math.PI/2,Le.receiveShadow=!0,Le.userData.walkable=!0,e.add(Le),n.push(Le);const Tn=t.load("./sprites/horizon-summer.webp");Tn.colorSpace=je;const Wn=t.load("./sprites/horizon-winter.webp");Wn.colorSpace=je;const os=new He({map:Tn,fog:!1,color:16777215}),Os=new At(new mn(88,34),os);Os.position.set(0,5.2,-24.5),Os.rotation.x=.16,e.add(Os);const Xn=Pt(null,7307854,.96,0),ls=new At(new nn(18,20,12),Xn);ls.scale.set(2,.26,.9),ls.position.set(-19,-1.5,-20),e.add(ls);const Bs=new At(new nn(20,20,12),Xn);Bs.scale.set(2.1,.25,.95),Bs.position.set(0,-1.7,-21.5),e.add(Bs);const zs=new At(new nn(19,20,12),Xn);zs.scale.set(2,.27,.9),zs.position.set(19,-1.5,-20.5),e.add(zs);const dt=.28;e.add(U(13.3,dt,6.7,et,0,dt/2,-1,!0,!0,!0));function ks(x,N,v,W,Q){const q=new At(new mn(x,N),Q);q.rotation.x=-Math.PI/2,q.position.set(v,dt+.005,W),q.receiveShadow=!0,q.userData.walkable=!0,e.add(q),n.push(q)}ks(6,6.3,-3.5,-1,me),ks(7,3.6,3,-2.4,Qe),ks(7,2.8,3,.8,an);function Kn(x,N,v,W=0){const Q=new At(new mn(x,.48),C);Q.rotation.x=-Math.PI/2,Q.rotation.z=W,Q.position.set(N,dt+.012,v),e.add(Q)}Kn(12.8,0,-3.86,0),Kn(6,-6.16,-1,Math.PI/2),Kn(6,6.16,-1,-Math.PI/2),Kn(12.6,0,1.88,Math.PI),Kn(5.6,-.78,-.9,-Math.PI/2),Kn(5.6,-.22,-.9,Math.PI/2),e.add(U(1.5,.14,.55,G,2.9,.07,2.65)),e.add(U(1.4,.24,.35,gt,2.9,.12,2.38)),e.add(U(.55,.14,1.5,G,-6.95,.07,-.8)),e.add(U(.35,.24,1.4,gt,-6.68,.12,-.8));const xn=.22;function Yn(x,N,v,W,Q,q,ut){const at=U(x,N,v,[q==="east"?Ct:ut,q==="west"?Ct:ut,ee,G,q==="south"?Ct:ut,q==="north"?Ct:ut],W,dt+N/2,Q,!0,!0,!0);q==="south"&&(at.renderOrder=25,at.traverse(K=>{K.renderOrder=25})),e.add(at)}function Hs(x,N,v,W,Q,q,ut,Ot,at){e.add(U(x,N,v,[q,ut,ee,G,Ot,at],W,dt+N/2,Q,!0,!0,!0))}Yn(6,2.48,xn,-3.5,-4.2,"north",tt),Yn(7,2.48,xn,3,-4.2,"north",ct),Yn(xn,2.28,2.6,-6.5,-2.9,"west",tt),Yn(xn,2.28,2.2,-6.5,1.1,"west",tt),Yn(xn,2.28,3.6,6.5,-2.4,"east",ct),Yn(xn,2.28,2.8,6.5,.8,"east",Lt),Yn(6,.94,xn,-3.5,2.2,"south",tt),Yn(2.7,.94,xn,.85,2.2,"south",Rt),Yn(2.9,.94,xn,5.05,2.2,"south",Lt);for(const[x,N,v]of[[-6.56,-4.26,2.54],[6.56,-4.26,2.54],[-6.56,2.26,1.02],[6.56,2.26,1.02]])e.add(U(.18,v,.18,Ht,x,dt+v/2,N));for(const[x,N]of[[2.2,2.2],[3.6,2.2]]){const v=U(.14,1.04,.28,Ht,x,dt+.52,N);v.renderOrder=25,v.traverse(W=>{W.renderOrder=25}),e.add(v)}Hs(xn,2.15,1.8,-.5,-3.3,ct,tt,ct,ct),Hs(xn,1.95,3,-.5,.7,Rt,tt,Rt,Rt),e.add(U(.26,2.1,.1,G,-.5,dt+1.05,-2.4)),e.add(U(.26,1.96,.1,G,-.5,dt+.98,-.8)),Hs(2.1,1.85,xn,.55,-.6,Rt,Rt,Rt,ct),Hs(3.3,1.85,xn,4.85,-.6,Lt,Lt,Lt,ct),e.add(U(.1,1.86,.26,G,1.6,dt+.93,-.6)),e.add(U(.1,1.86,.26,G,3.2,dt+.93,-.6));function Gs(x,N,v=1){const W=new oe;W.position.set(x,0,N),W.add(ot(.13*v,.2*v,3.5*v,8,Y,0,1.75*v,0));const Q=[[0,3.6*v,0,1.4*v],[-.78*v,3.15*v,.42*v,1.05*v],[.75*v,3.2*v,-.35*v,1.1*v],[.15*v,4.35*v,.15*v,.92*v]];for(const[q,ut,Ot,at]of Q){const K=new At(new hi(at,1),ht);K.position.set(q,ut,Ot),K.scale.set(1.08,.84,1.02),K.castShadow=!0,W.add(K)}a.push({group:W,phase:x*.7+N*.5}),e.add(W)}function Vs(x,N,v=1){const W=new oe;W.position.set(x,0,N),W.add(ot(.12*v,.2*v,1.2*v,7,G,0,.6*v,0));const Q=[[1.45*v,1.7*v,1.55*v],[1.15*v,1.55*v,2.55*v],[.82*v,1.35*v,3.45*v],[.48*v,1.05*v,4.18*v]];for(const[q,ut,Ot]of Q){const at=new At(new $i(q,ut,8),pt);at.position.y=Ot,at.castShadow=!0,W.add(at)}a.push({group:W,phase:x*.5+N*.8}),e.add(W)}Gs(-10.5,-9,1.15),Gs(10.2,-8.5,1.08),Gs(-12.2,6.2,.98),Gs(13.2,3.4,.96),Vs(-14.5,-13.5,1.25),Vs(-6.2,-13.8,1.15),Vs(5.6,-14.2,1.2),Vs(14.8,-12.8,1.28);function Ws(x,N,v,W){const Q=v-x,q=W-N,ut=Math.hypot(Q,q),Ot=Math.atan2(Q,q),at=new oe;at.position.set((x+v)/2,0,(N+W)/2),at.rotation.y=Ot;const K=Math.max(2,Math.round(ut/2.2)+1);for(let mt=0;mt<K;mt++){const bt=-ut/2+ut*mt/(K-1);at.add(U(.11,.95,.11,G,0,.475,bt))}at.add(U(.06,.08,ut,gt,.05,.72,0)),at.add(U(.06,.08,ut,gt,.05,.38,0)),e.add(at)}Ws(-13,8.8,-2,8.8),Ws(3.8,8.8,13.5,8.8),Ws(-13,-7.8,-13,8.8),Ws(13.5,-7.8,13.5,8.8);const cs=t.load("./sprites/chickens-sheet.webp");cs.colorSpace=je,cs.minFilter=gn,cs.magFilter=gn,cs.generateMipmaps=!1;function vi(x,N,v,W,Q=!1,q=.88){const ut=cs.clone();ut.needsUpdate=!0,ut.repeat.set(.25,1),ut.offset.set(W%4*.25,0),Q&&(ut.repeat.x=-.25,ut.offset.x=(W%4+1)*.25);const Ot=new oe;Ot.position.set(N,0,v);const at=new mn(.76*q,.76*q);at.translate(0,.35*q,0);const K=new At(at,new xs({map:ut,alphaTest:.35,transparent:!0,depthWrite:!0,side:En,roughness:.92}));Ot.add(K);const mt=new mn(.56*q,.38*q);mt.rotateX(-Math.PI/2);const bt=new At(mt,new He({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:.7}));bt.position.y=.015,Ot.add(bt),x.add(Ot),r.push({mesh:K,baseY:0,phase:W*1.7+N})}const E={kitchen:[new oe,new oe,new oe],workshop:[new oe,new oe,new oe],bedroom:[new oe,new oe,new oe],yard:[new oe,new oe,new oe]};for(const x of Object.keys(E))for(const N of E[x])e.add(N);const H=[],$=[],J=[],V=[],_t=[],Dt=[],Gt=[],Yt=[];function re(x,N,v,W,Q,q,ut,Ot,at,K,mt){const bt=new ag(Q,0,ut,1.6);bt.position.set(N,v,W),x.add(bt),s.push({light:bt,baseIntensity:q,flicker:Ot,zone:at,minTier:K,glowMesh:mt})}const kt=new t2,qt=new oe,Se=new oe,_e=new oe;function We(x,N,v,W,Q=0,q=!1){const ut=new oe;ut.position.set(N,v,W),ut.rotation.y=Q;const Ot=q?se:gt,at=[],K=U(.46,.055,.44,Ot,0,.44,0);ut.add(K);for(const[jt,fe]of[[-.17,-.16],[.17,-.16],[-.17,.16],[.17,.16]]){const Xe=ot(.024,.018,.44,7,G,jt,.22,fe);ut.add(Xe),fe<0&&at.push(Xe)}const mt=ot(.014,.014,.34,6,G,0,.16,-.16);ut.add(mt),at.push(mt);const bt=ot(.014,.014,.32,6,G,-.17,.16,0);bt.rotation.x=Math.PI/2,ut.add(bt);const Bt=ot(.014,.014,.32,6,G,.17,.16,0);Bt.rotation.x=Math.PI/2,ut.add(Bt);for(const jt of[-.18,.18]){const fe=ot(.022,.024,.54,7,G,jt,.7,-.19);fe.rotation.x=-.1,ut.add(fe),at.push(fe)}const te=U(.44,.08,.045,Ot,0,.94,-.22);te.rotation.x=-.1,ut.add(te),at.push(te);for(const jt of[-.09,0,.09]){const fe=ot(.012,.012,.46,6,Ot,jt,.68,-.19);fe.rotation.x=-.1,ut.add(fe),at.push(fe)}return x.add(ut),{group:ut,seatMesh:K,backMeshes:at}}function tn(x,N){const v=new oe;v.position.set(-4.65,dt,-3.45);const W=N===0?Xt:it;St(v,0,0,.05,.95,.68,.58),v.add(U(1.56,.05,1.08,et,0,.025,.02));for(const[ve,Je]of[[-.56,-.34],[.56,-.34],[-.56,.34],[.56,.34]]){const Cn=ot(.055,.036,.24,7,W,ve,.14,Je);Cn.rotation.z=ve<0?.14:-.14,v.add(Cn)}v.add(U(1.24,.08,.82,W,0,.25,0));const Q=U(1.18,.56,.78,W,0,.56,0);Q.userData.station="stove",H.push(Q),v.add(Q);const q=U(1.3,.07,.88,W,0,.87,0);q.userData.station="stove",H.push(q),v.add(q),v.add(U(.42,.34,.04,W,.26,.56,.4)),v.add(U(.04,.12,.05,N===2?Et:W,.09,.56,.42,!1)),v.add(U(.38,.24,.04,W,-.26,.62,.4)),v.add(U(.36,.12,.04,W,-.26,.4,.4));for(const[ve,Je,Cn]of[[-.28,.04,.18],[.24,-.04,.15]])v.add(ot(Cn,Cn+.015,.02,14,W,ve,.915,Je,!1));const ut=N===0?1.15:1.78,Ot=ot(.085,.095,ut,12,W,-.36,.9+ut/2,-.22),at=ot(.13,.13,.05,12,N===2?Et:W,-.36,.93,-.22,!1);v.add(Ot),v.add(at);const K=[Ot,at],mt=N===0?13124630:N===1?15232040:16749629,bt=new He({color:mt});N===0&&(c=bt),N===1&&(h=bt);const Bt=U(.28,.15,.03,bt,-.26,.62,.425,!1,!1,!1);v.add(Bt);for(const ve of[-.33,-.26,-.19])v.add(U(.018,.16,.035,W,ve,.62,.435,!1,!1,!1));if(re(x,-4.65,dt+.85,-2.75,N===0?16738342:N===1?16743984:16749115,N===0?1.65:N===1?2.85:4.4,N===0?4.8:N===1?6.5:8.4,N===0?.24:N===1?.34:.44,"kitchen",N,Bt),N===0&&(xt(v,-.36,2.06,-.22,4,.08,1.15,!0,"base-stove"),xt(v,-.26,.96,.12,3,.048,.58,!0,"base-stove")),N>=1){const ve=N===2?Jt:wt,Je=new At(new nn(.16,12,10),ve);Je.scale.set(1,.78,1),Je.position.set(-.26,1.03,.04),Je.castShadow=!0,Je.userData.station="stove",H.push(Je),d.push({mesh:Je,baseY:1.03}),v.add(Je),v.add(ot(.05,.08,.05,10,ve,-.26,1.15,.04,!1));const Cn=new At(new nn(.025,8,6),G);Cn.position.set(-.26,1.19,.04),v.add(Cn);const $s=ot(.018,.03,.16,8,ve,-.1,1.08,.04,!1);$s.rotation.z=-.85,v.add($s);const td=new At(new zn(.14,.015,6,14,Math.PI),G);td.position.set(-.26,1.1,.04),v.add(td),N===1?(xt(v,-.34,2.66,-.22,4,.08,1.25,!0,"t1-stove"),xt(v,-.16,1.06,.08,3,.05,.65,!0,"t1-stove")):xt(v,-.1,1.18,.04,4,.065,.95,!1,"t2-stove");const ed=N===2?.92:-.92;v.add(U(.46,.3,.42,N===2?gt:G,ed,.15,.05));for(const[Fp,Op]of[[-.1,.32],[.02,.33],[.12,.31],[-.04,.39],[.07,.38]]){const nd=ot(.045,.048,.36,8,Y,ed+Fp,Op,.05);nd.rotation.x=Math.PI/2,v.add(nd)}}const te=.22,jt=.12,fe=ot(.165,.145,.17,14,Wt,te,1.005,jt);fe.userData.station="stove",H.push(fe),v.add(fe),v.add(ot(.176,.17,.024,14,Wt,te,1.088,jt,!1));for(const ve of[-.175,.175])v.add(U(.055,.024,.045,Wt,te+ve,1.05,jt,!1));const Xe=Pt(null,13134374,.42,.05);v.add(ot(.145,.145,.016,12,Xe,te,1.082,jt,!1));const Fe=Pt(null,15242298,.65,0),Oe=Pt(null,5211194,.75,0);for(const[ve,Je]of[[-.04,.03],[.05,-.02],[-.01,-.05]])v.add(ot(.022,.022,.014,7,Fe,te+ve,1.092,jt+Je,!1));for(const[ve,Je]of[[.03,.04],[-.05,-.02]])v.add(U(.032,.012,.02,Oe,te+ve,1.093,jt+Je,!1));if(xt(v,te,1.13,jt,4,.055,.78,!1,"stove-pot"),N===2){const ve=ot(.014,.014,1.24,8,Et,0,.85,.48,!1);ve.rotation.z=Math.PI/2,v.add(ve),v.add(ot(.14,.125,.045,14,Wt,-.02,.932,-.22));const Je=U(.22,.024,.038,Wt,.17,.95,-.25,!1);Je.rotation.y=.22,v.add(Je),v.add(U(.22,.28,.025,S,.34,.72,.5,!1)),ne(v,-.26,.62,.48,1.35)}x.add(v),kt.registerWorktopSurface({id:"stove",tier:N,worktopMesh:q,backMeshes:K,standSide:"front",standClearance:.14,lateralOffset:.64})}function Te(x,N){const v=new oe;v.position.set(-2.15,dt,-3.55);let W;const Q=[];if(N===0){for(const[te,jt]of[[-.78,-.28],[.78,-.28],[-.78,.28],[.78,.28]])v.add(U(.08,.12,.08,G,te,.06,jt));v.add(U(1.75,.72,.68,se,0,.48,0));const mt=U(1.84,.07,.74,G,0,.86,0);mt.userData.station="counter",$.push(mt),v.add(mt),W=mt,v.add(U(.68,.56,.03,se,-.42,.48,.35));const bt=U(.68,.56,.03,se,.46,.48,.4);bt.rotation.y=.22,v.add(bt);const Bt=new xs({color:8825018,roughness:.45,metalness:.04});v.add(ot(.07,.07,.18,10,Bt,.68,.98,-.18,!1))}else if(N===1){for(const[Bt,te]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])v.add(U(.09,.12,.09,G,Bt,.06,te));v.add(U(1.9,.74,.72,gt,0,.49,0));const mt=U(2,.075,.78,G,0,.88,0);mt.userData.station="counter",$.push(mt),v.add(mt),W=mt;for(const Bt of[-.58,0,.58]){v.add(U(.52,.56,.03,gt,Bt,.49,.37));const te=new At(new nn(.025,8,6),Wt);te.position.set(Bt+.16,.52,.4),v.add(te)}v.add(U(.46,.035,.3,se,-.4,.935,.05)),v.add(ot(.08,.12,.28,12,he,.58,1.05,-.05));const bt=new At(new zn(.07,.014,6,10,Math.PI),he);bt.position.set(.68,1.06,-.05),bt.rotation.z=-Math.PI/2,v.add(bt)}else{for(const[te,jt]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])v.add(ot(.06,.04,.14,8,G,te,.07,jt));v.add(U(1.9,.78,.72,Mt,0,.52,0));const mt=U(2.02,.08,.78,gt,0,.93,0);mt.userData.station="counter",$.push(mt),v.add(mt),W=mt,St(v,0,0,.02,1.12,.5,.52);for(const te of[-.52,.52]){v.add(U(.76,.58,.035,It,te,.52,.37));const jt=new At(new nn(.03,8,6),Et);jt.position.set(te>0?.22:-.22,.55,.41),v.add(jt)}const bt=U(1.84,1.12,.06,Mt,0,1.52,-.3);v.add(bt),Q.push(bt),v.add(U(.08,1.12,.36,Mt,-.88,1.52,-.15)),v.add(U(.08,1.12,.36,Mt,.88,1.52,-.15)),v.add(U(1.76,.05,.34,gt,0,1.38,-.15)),v.add(U(1.76,.05,.34,gt,0,1.76,-.15)),v.add(U(2.02,.12,.44,Mt,0,2.1,-.15)),v.add(U(2.08,.05,.48,Tt,0,2.18,-.15));for(const te of[-.58,-.2,.18,.56]){const jt=ot(.14,.14,.025,14,he,te,1.92,-.24,!1);jt.rotation.x=Math.PI/2-.15,v.add(jt);const fe=ot(.09,.09,.028,12,Pe,te,1.92,-.235,!1);fe.rotation.x=Math.PI/2-.15,v.add(fe)}[12143160,14194232,7048022,12143160,13139250].forEach((te,jt)=>{const fe=-.64+jt*.31;v.add(ot(.065,.068,.16,10,Pt(null,te,.4,.05),fe,1.49,-.12,!1)),v.add(ot(.055,.055,.03,10,he,fe,1.58,-.12,!1))}),v.add(ot(.12,.11,.15,12,Jt,-.58,1.04,.05)),v.add(ot(.13,.08,.1,12,ue,.45,1.02,.08))}const q=N===0?.905:.935,ut=U(.46,.03,.3,gt,-.05,q,.12);ut.userData.station="counter",$.push(ut),v.add(ut);const Ot=Pt(null,14511656,.88,0),at=Pt(null,5210683,.9,0);for(const[mt,bt]of[[-.14,.1],[-.08,.15],[-.02,.09]])v.add(ot(.028,.028,.022,8,Ot,mt,q+.026,bt,!1));for(const[mt,bt]of[[.05,.14],[.1,.1]])v.add(U(.06,.018,.03,at,mt,q+.024,bt,!1));const K=U(.24,.022,.045,wt,.02,q+.035,.12,!1);K.rotation.y=.25,f.push({mesh:K,baseY:q+.035}),v.add(K),x.add(v),kt.registerWorktopSurface({id:"counter",tier:N,worktopMesh:W,backMeshes:[...Q,ut,K],standSide:"front",standClearance:.16,lateralOffset:-.38})}const Qt=-3.35,ge=.05;let De=0;const In=[],xi=[],Mn=[],zi=[],Ke=[],An=[],Rn=[],fn=[],_n=[],Xs=[],li=[],Ih=[],Uh=[];function Xo(x,N){const v=new oe;v.position.set(Qt,dt,ge);const W=N===0?se:gt,Q=N===0?1.48:1.66,q=N===0?.84:.98;for(const[Oe,ve]of[[-Q/2+.11,-q/2+.1],[Q/2-.11,-q/2+.1],[-Q/2+.11,q/2-.1],[Q/2-.11,q/2-.1]])v.add(ot(.044,.03,.7,8,G,Oe,.35,ve));v.add(U(Q-.2,.09,q-.2,G,0,.65,0,!1)),St(v,0,0,0,Q*.56,q*.58,.45);const ut=U(Q,.075,q,W,0,.72,0);ut.userData.station="table_serve",J.push(ut),v.add(ut);const Ot=We(x,-4.46,dt,ge,Math.PI/2,N===0),at=We(x,-4.53,dt,ge+.03,Math.PI/2-.12,N===0);at.group.visible=!1,Ot.seatMesh.userData.station="table_seat_left",_n.push(Ot.seatMesh),In.push(Ot.group),xi.push(at.group);const K=We(x,-2.24,dt,ge,-Math.PI/2,N===0),mt=We(x,-2.17,dt,ge+.03,-Math.PI/2+.12,N===0);mt.group.visible=!1,K.seatMesh.userData.station="table_seat_right",Xs.push(K.seatMesh),Mn.push(K.group),zi.push(mt.group);const bt=We(x,-3.72,dt,ge+.79,Math.PI+.06,N===0),Bt=We(x,-3.72,dt,ge+.85,Math.PI+.08,N===0);bt.group.visible=!1,Bt.group.visible=!1,bt.seatMesh.userData.station="table_seat_front_left",li.push(bt.seatMesh),Ke.push(bt.group),An.push(Bt.group);const te=We(x,-2.98,dt,ge+.79,Math.PI-.06,N===0),jt=We(x,-2.98,dt,ge+.85,Math.PI-.08,N===0);if(te.group.visible=!1,jt.group.visible=!1,te.seatMesh.userData.station="table_seat_front_right",Ih.push(te.seatMesh),Rn.push(te.group),fn.push(jt.group),N>=1){const Oe=new At(new mn(2.55,1.55),st);Oe.rotation.x=-Math.PI/2,Oe.position.set(.05,.018,-.35),v.add(Oe)}const fe=v.children.length;if(N===2){v.add(U(.56,.015,q+.04,S,0,.765,0,!1)),v.add(U(.56,.18,.015,S,0,.67,q/2+.015,!1)),v.add(U(.56,.18,.015,S,0,.67,-q/2-.015,!1)),v.add(ot(.07,.105,.22,12,Pe,.16,.87,-.05));const Oe=new At(new nn(.02,8,6),Wt);Oe.position.set(.16,.99,-.05),v.add(Oe);const ve=ot(.014,.024,.12,8,Pe,.27,.91,-.05,!1);ve.rotation.z=-.8,v.add(ve);const Je=new At(new zn(.06,.012,6,10,Math.PI),Wt);Je.position.set(.07,.88,-.05),Je.rotation.z=Math.PI/2,v.add(Je),v.add(U(.38,.025,.24,se,-.26,.775,.06));const Cn=new At(new nn(.13,10,8),Pt(null,12221506,.92,0));Cn.scale.set(1.35,.65,.88),Cn.position.set(-.26,.84,.06),Cn.castShadow=!0,v.add(Cn),v.add(ot(.085,.055,.06,12,he,.44,.79,.16,!1)),v.add(ot(.085,.055,.06,12,he,-.54,.79,-.14,!1)),v.add(U(.16,.05,.11,Tt,.1,.79,.24,!1)),v.add(U(.24,.015,.03,wt,-.04,.775,.18,!1)),v.add(ot(.042,.038,.08,10,Pe,.56,.8,-.08,!1)),v.add(ot(.042,.038,.08,10,ue,-.58,.8,.14,!1))}x.add(v);const Xe=N===2?v.children.slice(fe):[],Fe=[ut,...Xe,qt];kt.registerSeatSurface({id:"table_seat_left",tier:N,seatMesh:at.seatMesh,backMeshes:at.backMeshes,tableTopMeshes:Fe,tableMesh:ut,tuckFraction:.24,defaultHipOffset:.465,zBias:.14}),kt.registerSeatSurface({id:"table_seat_right",tier:N,seatMesh:mt.seatMesh,backMeshes:mt.backMeshes,tableTopMeshes:Fe,tableMesh:ut,tuckFraction:.24,defaultHipOffset:.465,zBias:.14}),kt.registerSeatSurface({id:"table_seat_front_left",tier:N,seatFacing:"north",seatMesh:Bt.seatMesh,backMeshes:Bt.backMeshes,tableTopMeshes:Fe,tableMesh:ut,defaultHipOffset:.48,zBias:-.02}),kt.registerSeatSurface({id:"table_seat_front_right",tier:N,seatFacing:"north",seatMesh:jt.seatMesh,backMeshes:jt.backMeshes,tableTopMeshes:Fe,tableMesh:ut,defaultHipOffset:.48,zBias:-.02})}function Yo(x,N){const v=new oe;v.position.set(5.35,dt,.8);let W;if(N===0){for(const ut of[-.62,.62]){const Ot=U(.08,.78,.08,se,-.28,.38,ut);Ot.rotation.z=-.16,v.add(Ot);const at=U(.08,.78,.08,se,.28,.38,ut);at.rotation.z=.16,v.add(at)}const Q=U(.92,.08,1.78,se,0,.76,0);Q.userData.station="workbench",V.push(Q),v.add(Q),W=Q;const q=U(.06,1.15,.24,gt,-.58,.52,-.35);q.rotation.z=.32,v.add(q),v.add(U(.48,.24,.26,k,-.35,.12,.55)),v.add(U(.22,.04,.03,Wt,-.35,.26,.55,!1))}else{for(const[at,K]of[[-.4,-.82],[.4,-.82],[-.4,.82],[.4,.82]])v.add(U(.1,.82,.1,G,at,.41,K));v.add(U(.84,.06,1.66,gt,0,.22,0)),St(v,0,0,0,.68,1.12,.52);const Q=U(1.06,.1,2.02,ae,0,.84,0);Q.userData.station="workbench",V.push(Q),v.add(Q),W=Q,v.add(U(.18,.16,.28,Wt,-.56,.79,.58));const q=ot(.016,.016,.28,8,Wt,-.68,.79,.58,!1);q.rotation.x=Math.PI/2,v.add(q);const ut=new oe;ut.add(U(.12,.02,.55,wt,-.15,.9,-.25,!1)),ut.add(U(.1,.05,.14,G,-.15,.91,-.54));const Ot=ot(.018,.018,.28,6,gt,.12,.91,.35,!1);if(Ot.rotation.z=Math.PI/2,ut.add(Ot),ut.add(U(.09,.09,.14,G,.26,.92,.35)),v.add(ut),Uh.push(ut),N===1){const at=ot(.07,.07,.18,10,new He({color:16762990}),.22,1,-.72,!1);v.add(at),v.add(ot(.09,.11,.04,10,Et,.22,.91,-.72,!1)),v.add(ot(.04,.11,.06,10,Et,.22,1.11,-.72,!1)),ne(v,.22,1.02,-.72,1.05),re(x,5.1,dt+1.25,.15,16757076,3.2,6.8,.2,"workshop",1,at),v.add(U(.32,.18,.36,Tt,.06,.98,.08)),v.add(U(.28,.04,.32,se,.06,1.08,.08,!1)),v.add(ot(.055,.06,.11,10,k,-.22,.94,.44,!1));for(const[mt,bt,Bt]of[[-.82,.42,.4],[-.94,-.14,1.2],[-.76,.84,2.1],[-1.1,.26,.8]]){const te=new At(new zn(.042,.013,5,8,Math.PI*1.4),se);te.rotation.x=Math.PI/2,te.rotation.z=Bt,te.position.set(mt,.018,bt),v.add(te)}const K=U(.92,.02,1.56,Nt,-.95,.012,.12,!1,!0);v.add(K),v.add(U(.4,.1,1.15,se,.08,.3,-.05));for(let mt=0;mt<3;mt++){const bt=U(.06,1.08,.22,gt,6.02+mt*.1,dt+.52,1.9);bt.rotation.x=-.22,x.add(bt)}x.add(U(.06,.84,1.62,G,6.35,dt+1.46,.8)),x.add(U(.07,.72,1.48,se,6.33,dt+1.46,.8,!1));for(let mt=0;mt<4;mt++){const bt=.28+mt*.34;x.add(U(.04,.36,.06,Wt,6.27,dt+1.46,bt,!1)),x.add(U(.05,.11,.13,gt,6.27,dt+1.62,bt,!1))}}else{const at=new oe;at.position.set(.05,.89,.08),at.rotation.y=-.35,at.add(U(.28,.28,.26,Tt,0,.14,0));const K=U(.24,.03,.34,G,-.09,.32,0);K.rotation.z=.6,at.add(K);const mt=U(.24,.03,.34,G,.09,.32,0);mt.rotation.z=-.6,at.add(mt);const bt=ot(.045,.045,.03,10,Wt,-.14,.16,0,!1);bt.rotation.z=Math.PI/2,at.add(bt),v.add(at),v.add(ot(.09,.11,.04,10,Et,.26,.91,-.72));const Bt=ot(.018,.018,.42,8,Et,.26,1.11,-.72);Bt.rotation.z=.22,v.add(Bt);const te=ot(.05,.16,.14,12,Et,.12,1.28,-.68);te.rotation.z=.45,v.add(te);const jt=new At(new nn(.06,8,6),new He({color:16765562}));jt.position.set(.11,1.23,-.66),v.add(jt),re(x,5.15,dt+1.48,.2,16758876,4,7.8,.12,"workshop",2,jt),ne(v,.11,1.22,-.66,1.25),v.add(ot(.055,.065,.12,10,k,-.22,.95,.42,!1)),v.add(ot(.008,.018,.12,6,Et,-.22,1.06,.42,!1)),v.add(ot(.06,.06,.11,10,Mt,.26,.94,.48,!1));for(const[Xe,Fe,Oe]of[[-.85,.45,.4],[-.95,-.15,1.2],[-.75,.88,2.1],[-1.15,.22,.8],[-.82,-.65,1.7]]){const ve=new At(new zn(.045,.014,5,8,Math.PI*1.4),se);ve.rotation.x=Math.PI/2,ve.rotation.z=Oe,ve.position.set(Xe,.018,Fe),v.add(ve)}const fe=new At(new zn(.16,.038,7,14),se);fe.rotation.x=Math.PI/2,fe.position.set(-.78,.04,-.92),v.add(fe),v.add(U(.46,.22,.28,gt,-.82,.11,.92)),v.add(U(.05,.28,.05,Wt,-.72,.24,.88,!1));for(let Xe=0;Xe<3;Xe++){const Fe=U(.06,1.15,.22,gt,6.02+Xe*.1,dt+.54,1.9);Fe.rotation.x=-.22,x.add(Fe)}v.add(U(.42,.12,1.2,se,.1,.31,-.1)),v.add(ot(.08,.08,.18,10,k,-.22,.34,.45)),v.add(ot(.075,.075,.16,10,Mt,-.22,.33,.65)),x.add(U(.06,.96,1.88,G,6.35,dt+1.48,.8)),x.add(U(.07,.84,1.74,se,6.33,dt+1.48,.8,!1));for(let Xe=0;Xe<5;Xe++){const Fe=.16+Xe*.32;x.add(U(.04,.42,.06,Wt,6.27,dt+1.48,Fe,!1)),x.add(U(.05,.12,.14,gt,6.27,dt+1.66,Fe,!1))}}}x.add(v),kt.registerWorktopSurface({id:"workbench",tier:N,worktopMesh:W,frontMeshes:[Se],standSide:"left",standClearance:.36,lateralOffset:.3,minStandZ:.96})}function $f(x){const N=new oe;N.position.set(.55,dt,-.12),St(N,0,0,0,.72,.36,.48),N.add(U(1.12,.44,.48,Vt,0,.22,0));const v=U(1.18,.06,.52,gt,0,.46,0);N.add(v),N.add(U(.06,.2,.48,Vt,-.54,.54,0)),N.add(U(.06,.2,.48,Vt,.54,.54,0));for(const q of[.72,.86])N.add(ot(.052,.055,.28,8,Nt,q,.14,.06)),N.add(U(.09,.07,.16,Nt,q,.035,.11,!1));x.add(N),x.add(U(.92,.12,.05,G,.35,dt+1.28,-.46));for(let q=0;q<4;q++){const ut=ot(.016,.016,.09,6,Et,.02+q*.22,dt+1.26,-.42,!1);ut.rotation.x=Math.PI/2,x.add(ut)}x.add(U(.44,.58,.05,G,1.15,dt+1.32,-.46)),x.add(U(.34,.46,.06,Ft,1.15,dt+1.32,-.45,!1)),x.add(U(.28,.62,.1,Nt,.06,dt+.96,-.38)),x.add(U(.11,.48,.06,k,.32,dt+1.02,-.37,!1));const W=ot(.18,.18,.02,12,Tt,.66,dt+1.24,-.36,!1);W.rotation.x=Math.PI/2,x.add(W);const Q=ot(.09,.1,.08,10,Tt,.66,dt+1.24,-.32,!1);Q.rotation.x=Math.PI/2,x.add(Q),x.add(U(1.15,.02,.58,se,2.9,dt+.015,1.65,!1)),kt.registerWorktopSurface({id:"hall_storage",tier:2,worktopMesh:v,frontMeshes:[_e],standSide:"front",standClearance:.88,lateralOffset:.16,minStandZ:.96})}function qo(x,N){const v=new oe;v.position.set(4.7,dt,-3.05);const W=[],Q=[];let q=null;if(N===0){const ut=U(1.92,.13,.96,yt,0,.065,0);ut.userData.station="bed",Dt.push(ut),v.add(ut),q=ut;const Ot=U(.9,.06,.98,Nt,-.45,.15,0);v.add(Ot),Q.push(Ot);const at=new At(new nn(.24,10,8),he);at.scale.set(.85,.32,1.4),at.position.set(.68,.17,0),v.add(at),W.push(at)}else if(N===1){const ut=[[-1.04,-.6,.66],[-1.04,.6,.66],[1.04,-.6,1.08],[1.04,.6,1.08]];for(const[Oe,ve,Je]of ut){W.push(ot(.05,.058,Je,10,G,Oe,Je/2,ve));const Cn=ot(.066,.066,.035,10,gt,Oe,Je-.1,ve,!1);W.push(Cn);const $s=new At(new nn(.072,10,8),gt);$s.position.set(Oe,Je+.05,ve),$s.castShadow=!0,W.push($s)}W.push(U(2.08,.16,1.2,gt,0,.3,0)),W.push(U(.07,.1,1.2,gt,1.04,1,0)),W.push(U(.06,.07,1.2,gt,1.04,.6,0));for(const Oe of[-.36,0,.36])W.push(U(.045,.36,.16,Tt,1.04,.8,Oe,!1));W.push(U(.07,.34,1.2,gt,-1.04,.5,0)),W.push(U(.09,.05,1.22,G,-1.04,.68,0,!1)),W.push(U(2,.14,.06,gt,0,.36,-.6)),St(v,0,0,0,1.25,.78,.5);const Ot=U(1.96,.2,1.1,he,0,.48,0);Ot.userData.station="bed",Dt.push(Ot),q=Ot,v.add(Ot),v.add(U(1.965,.035,1.105,Zt,0,.44,0,!1)),v.add(U(.2,.215,1.14,he,.5,.515,0,!1));const at=U(1.36,.2,1.15,le,-.28,.52,0);v.add(at),Q.push(at);for(const Oe of[-.72,-.3,.1]){const ve=U(.05,.025,1.15,pe,Oe,.625,0,!1);v.add(ve),Q.push(ve)}const K=U(1.36,.16,.035,le,-.28,.45,.585,!1);v.add(K),Q.push(K);const mt=U(.34,.07,1.16,be,-.78,.655,0);v.add(mt),Q.push(mt);const bt=new At(new nn(.27,12,9),he);bt.scale.set(.86,.42,1.5),bt.position.set(.72,.64,0),bt.castShadow=!0,v.add(bt),W.push(bt);const Bt=new At(new zn(.25,.018,6,18),be);Bt.rotation.x=Math.PI/2,Bt.scale.set(.9,1.5,.5),Bt.position.set(.72,.64,0),v.add(Bt);const te=U(2,.16,.06,gt,0,.33,.6);v.add(te),Q.push(te);const jt=-1.5,fe=-.34;for(const[Oe,ve]of[[-.22,-.18],[.22,-.18],[-.22,.18],[.22,.18]])v.add(ot(.028,.02,.5,8,G,jt+Oe,.25,fe+ve));v.add(U(.56,.3,.48,gt,jt,.56,fe)),v.add(U(.62,.045,.54,G,jt,.73,fe)),v.add(U(.5,.035,.42,se,jt,.2,fe,!1)),v.add(U(.44,.13,.02,Tt,jt,.6,fe+.245,!1));const Xe=new At(new nn(.024,8,6),Et);Xe.position.set(jt,.6,fe+.265),v.add(Xe),v.add(ot(.07,.085,.04,10,Et,jt,.775,fe,!1)),v.add(ot(.055,.07,.1,10,ue,jt,.845,fe,!1));const Fe=ot(.045,.06,.2,10,new He({color:16766346}),jt,.99,fe,!1);v.add(Fe),v.add(ot(.05,.04,.03,10,Et,jt,1.1,fe,!1)),re(x,3.2,dt+1,-3.3,16760166,2.8,6.6,.16,"bedroom",1,Fe),ne(v,jt,.99,fe,1.15),v.add(U(.2,.03,.15,Vt,jt+.02,.215,fe+.02,!1)),v.add(ot(.04,.036,.07,10,Pe,jt-.18,.79,fe+.14,!1))}else{for(const[Xe,Fe,Oe]of[[-1.08,-.62,.72],[-1.08,.62,.72],[1.08,-.62,1.12],[1.08,.62,1.12]]){v.add(ot(.048,.052,Oe,8,G,Xe,Oe/2,Fe));const ve=new At(new nn(.065,8,6),Et);ve.position.set(Xe,Oe+.05,Fe),v.add(ve)}v.add(U(2.14,.2,1.24,gt,0,.34,0)),v.add(U(.09,.72,1.22,gt,1.08,.72,0));const ut=ot(.48,.48,.09,14,gt,1.08,1.02,0);ut.rotation.z=Math.PI/2,ut.scale.set(.45,1,1.15),v.add(ut),v.add(U(.08,.38,1.22,gt,-1.08,.52,0)),St(v,0,0,0,1.25,.78,.52);const Ot=U(2.02,.22,1.14,he,0,.52,0);v.add(Ot),q=Ot;const at=U(1.52,.24,1.22,L,-.24,.56,0);Q.push(at),at.userData.station="bed",Dt.push(at),v.add(at);const K=U(.48,.26,1.26,u,-.78,.57,0);v.add(K),Q.push(K);for(const Xe of[-.28,.28]){const Fe=new At(new nn(.24,10,8),he);Fe.scale.set(.85,.42,1.1),Fe.position.set(.72,.68,Xe),v.add(Fe),W.push(Fe)}v.add(U(.54,.56,.52,gt,-1.48,.28,-.34)),v.add(U(.44,.16,.03,Tt,-1.48,.4,-.07,!1));const mt=new At(new nn(.022,8,6),Et);mt.position.set(-1.48,.4,-.04),v.add(mt),v.add(ot(.04,.075,.2,10,ue,-1.48,.66,-.34));const bt=ot(.11,.2,.22,14,new He({color:16769180}),-1.48,.84,-.34,!1);v.add(bt),re(x,3.25,dt+1.05,-3.15,16760166,3.8,7.6,.08,"bedroom",2,bt),ne(v,-1.48,.84,-.34,1.25),v.add(ot(.04,.036,.075,10,Pe,-1.32,.6,-.18,!1)),v.add(U(.2,.025,.14,he,-1.62,.575,-.18,!1));const Bt=new oe;Bt.position.set(2.85,dt,-3.88),Bt.add(U(1.22,.96,.32,gt,0,.48,0)),Bt.add(U(1.3,.06,.36,G,0,.98,0));const te=[10108466,4943487,13079110,6061138,8211554,12085306,4152171];for(const Xe of[.28,.66]){Bt.add(U(1.12,.04,.28,G,0,Xe-.12,.02,!1));for(let Fe=0;Fe<9;Fe++){const Oe=.2+Fe*7%4*.025;Bt.add(U(.09,Oe,.22,Pt(null,te[Fe%te.length],.9,0),-.46+Fe*.115,Xe-.1+Oe/2,.04,!1))}}x.add(Bt);const jt=new At(new mn(2,1.25),j);jt.rotation.x=-Math.PI/2,jt.position.set(4.15,dt+.018,-1.65),x.add(jt),x.add(ot(.055,.075,.18,10,Pe,3.22,dt+1.09,-3.86,!1));const fe=new At(new hi(.11,0),Pt(null,14195778,.9,0));fe.position.set(3.22,dt+1.24,-3.86),x.add(fe),x.add(U(.52,.64,.04,z,2.85,dt+1.66,-4.06,!0,!1,!1))}for(const ut of W)v.add(ut);x.add(v),q&&kt.registerBedSurface({id:"bed",tier:N,mattressMesh:q,backMeshes:W,frontMeshes:Q,headSide:"right"})}function Nh(x,N){const v=new oe;v.position.set(1.35,dt,-3.45);for(const[Q,q]of[[-.58,-.26],[.58,-.26],[-.58,.26],[.58,.26]])v.add(ot(.036,.024,.72,8,G,Q,.36,q));v.add(U(1.24,.12,.58,gt,0,.65,0));const W=U(1.36,.06,.68,G,0,.74,0);if(W.userData.station="radio",_t.push(W),v.add(W),N===1){const Q=U(.42,.24,.24,Nt,-.18,.89,-.05);Q.userData.station="radio",_t.push(Q),v.add(Q);const q=new He({color:15119450});m.push(q),v.add(U(.16,.08,.02,q,-.18,.91,.08,!1,!1,!1)),v.add(U(.24,.03,.3,he,.32,.785,.06))}else{v.add(U(.54,.32,.28,G,-.22,.93,-.08)),v.add(U(.46,.04,.24,gt,-.22,1.1,-.08,!1));const Q=new He({color:16762467});m.push(Q);const q=U(.24,.1,.02,Q,-.22,.97,.07,!1,!1,!1);q.userData.station="radio",_t.push(q),v.add(q);for(const Ot of[-.36,-.08]){const at=ot(.026,.026,.03,8,Et,Ot,.86,.07,!1);at.rotation.x=Math.PI/2,v.add(at)}const ut=ot(.008,.012,.68,6,Wt,-.44,1.38,-.14,!1);ut.rotation.z=.12,v.add(ut),v.add(U(.38,.03,.28,he,.3,.785,.06)),v.add(ot(.032,.038,.06,8,Et,.54,.8,-.08,!1)),We(x,1.35,dt,-2.55,Math.PI)}x.add(v)}function Zo(x,N,v,W){const Q=new oe;Q.position.set(N,v,W),Q.add(U(.56,.44,.48,se,0,.22,0));const q=U(.42,.34,.4,G,.46,.17,.18);q.rotation.y=.35,Q.add(q);const ut=ot(.09,.09,.85,10,yt,-.34,.38,-.12);ut.rotation.z=.28,Q.add(ut),x.add(Q)}function Fh(x,N,v,W,Q){const q=new oe;q.position.set(N,0,v),q.add(ot(.24,.3,.16,8,et,0,.08,0)),q.add(U(.18,2.55,.18,G,0,1.4,0));const ut=U(.12,.85,.12,gt,.32,.48,0);ut.rotation.z=.68,q.add(ut);const Ot=new At(new $i(.17,.16,4),G);Ot.position.set(0,2.75,0),q.add(Ot),q.add(U(.76,.055,.055,Wt,-.38,2.46,0));const at=new At(new zn(.22,.022,6,14,Math.PI*.85),Wt);at.position.set(-.24,2.24,0),at.rotation.z=.15,q.add(at);const K=-.68;q.add(ot(.015,.015,.16,6,Wt,K,2.36,0,!1));const mt=new At(new $i(.23,.18,4),Jt);mt.position.set(K,2.24,0),q.add(mt);const bt=ot(.16,.12,.32,4,new He({color:16765562}),K,2.02,0,!1);bt.rotation.y=Math.PI/4,q.add(bt);const Bt=ot(.14,.09,.08,4,Wt,K,1.84,0,!1);if(Bt.rotation.y=Math.PI/4,q.add(Bt),W){q.add(U(.78,.3,.44,k,-.38,.15,.24));const te=Pt(null,4943420,.94,0),jt=Pt(null,13187890,.88,0);for(const[fe,Xe]of[[-.6,.24],[-.38,.22],[-.16,.26],[-.48,.34],[-.26,.16]]){const Fe=new At(new hi(.14,1),te);Fe.position.set(fe,.34,Xe),q.add(Fe);const Oe=new At(new hi(.075,0),jt);Oe.position.set(fe,.46,Xe),q.add(Oe)}}x.add(q),re(x,N-.68,2.02,v,16757324,W?4.8:2.8,W?10:7,.22,"yard",Q,bt)}function Kf(x,N,v){const W=new oe;W.position.set(N,0,v),St(W,0,0,0,1.15,1.05,.52);const Q=ot(.86,.92,.92,14,B,0,.46,0);Q.userData.station="well",Gt.push(Q),W.add(Q),W.add(ot(.94,.94,.12,14,et,0,.95,0)),W.add(ot(.72,.72,.06,12,Pt(null,2504770,.35,.05),0,.98,0,!1));for(const K of[-.74,.74])W.add(U(.12,1.48,.12,G,K,1.66,0));const q=U(1.88,.08,.98,rt,0,2.52,-.38);q.rotation.x=-.62,W.add(q);const ut=U(1.88,.08,.98,rt,0,2.52,.38);ut.rotation.x=.62,W.add(ut);const Ot=ot(.06,.06,1.48,10,gt,0,1.72,0);Ot.rotation.z=Math.PI/2,W.add(Ot),W.add(ot(.014,.014,.46,6,se,0,1.46,0,!1));const at=ot(.18,.14,.28,10,gt,0,1.18,0);at.userData.station="well",Gt.push(at),_.push({mesh:at,baseY:1.18}),W.add(at),x.add(W)}function Jf(x,N,v){const W=new oe;W.position.set(N,0,v),W.add(U(.62,.46,.52,gt,0,.23,0));const Q=U(.5,.38,.46,se,-.45,.19,.32);Q.rotation.y=.38,W.add(Q);const q=new At(new nn(.28,10,8),Pt(null,11046760,.96,0));q.scale.set(.95,1.15,.95),q.position.set(.45,.28,.24),q.castShadow=!0,W.add(q),W.add(ot(.14,.16,.52,12,wt,.78,.26,-.1)),W.add(ot(.09,.12,.14,10,wt,.78,.58,-.1)),x.add(W)}{const x=E.kitchen[0];O(x,"./sprites/props/window-base.webp",-3.55,dt+1.48,-4.06,1.18,1.38,0),tn(x,0),Te(x,0),Xo(x,0),Zo(x,-5.25,dt,.95)}{const x=E.kitchen[1];O(x,"./sprites/props/window-base.webp",-3.55,dt+1.48,-4.06,1.18,1.38,0),tn(x,1),Te(x,1),Xo(x,1)}{const x=E.kitchen[2];O(x,"./sprites/props/window-t2.webp",-3.55,dt+1.48,-4.06,1.24,1.44,0),tn(x,2),Te(x,2),Xo(x,2),x.add(U(.05,.05,1.35,Wt,-6.34,dt+1.65,-2.55,!1));for(let v=0;v<3;v++){const W=-2.95+v*.4,Q=ot(.14-v*.015,.14-v*.015,.03,12,Jt,-6.3,dt+1.38,W,!1);Q.rotation.z=Math.PI/2,x.add(Q),x.add(U(.03,.22,.03,Wt,-6.3,dt+1.54,W,!1))}for(const[v,W]of[[-5.75,-4.04],[-5.45,-4.04]]){const Q=new At(new $i(.09,.34,7),Nt);Q.position.set(v,dt+1.72,W),x.add(Q)}x.add(U(.24,.05,.95,gt,-6.24,dt+1.15,-2.6)),[13191736,14393404,6061128,4943490].forEach((v,W)=>{x.add(ot(.045,.048,.13,8,Pt(null,v,.5,.05),-6.24,dt+1.24,-2.9+W*.2,!1))}),x.add(U(.56,.68,.04,z,-1.05,dt+1.62,-4.06,!0,!1,!1)),x.add(ot(.11,.13,.06,12,ue,-1.15,dt+.03,-2.75,!1)),x.add(ot(.11,.13,.06,12,Pe,-.88,dt+.03,-2.68,!1)),x.add(U(.45,.02,.85,se,-6.05,dt+.015,-.8,!1))}_e.position.set(.55,dt+.48,-.14),_e.add(U(.38,.22,.28,Tt,-.14,.11,0)),_e.add(U(.4,.04,.3,G,-.14,.23,0));const Ys=new oe;Ys.position.set(.24,0,.02),Ys.rotation.y=-.35,Ys.add(U(.22,.24,.2,Mt,0,.12,0));const Oh=U(.2,.03,.26,G,-.07,.27,0);Oh.rotation.z=.58,Ys.add(Oh);const Bh=U(.2,.03,.26,G,.07,.27,0);Bh.rotation.z=-.58,Ys.add(Bh),_e.add(Ys),_e.visible=!1,e.add(_e);function jf(x){_e.visible=x}Se.position.set(5.35,dt+.895,.8),e.add(Se);const qs={wood:new oe,electronics:new oe,textile:new oe,items:new oe};for(const x of Object.values(qs))x.visible=!1,Se.add(x);const zh=Pt(i.woodFurniture,14728582,.9,0),Qf=Pt(null,3107653,.7,.05),$o=Pt(null,13073221,.5,.35),kh=Pt(null,9321266,.98,0),tp=Pt(null,14206880,.98,0),ep=Pt(null,15853256,.9,0),np=Pt(null,8014376,.9,0),ip=Pt(null,9276036,.95,0),sp=new He({color:16762990}),rp=new He({color:16751164});{const x=qs.wood;x.add(U(.34,.035,.9,zh,-.22,.018,-.05)),x.add(U(.3,.035,.82,se,-.2,.053,-.02)),x.add(U(.26,.035,.7,zh,-.18,.088,0));const N=ot(.016,.018,.34,6,gt,.2,.02,.42,!1);N.rotation.x=Math.PI/2,x.add(N),x.add(U(.06,.05,.16,Wt,.2,.025,.6,!1)),x.add(U(.1,.018,.5,wt,.22,.012,-.42,!1)),x.add(U(.09,.04,.13,G,.22,.022,-.7,!1))}{const x=qs.electronics;x.add(U(.42,.02,.34,Qf,-.12,.01,.02));for(const[Q,q]of[[-.22,-.06],[-.08,.08],[0,-.04],[-.16,.1]])x.add(U(.05,.035,.04,Wt,Q,.035,q,!1));x.add(ot(.035,.035,.06,10,$o,-.02,.04,.12,!1)),x.add(U(.2,.12,.16,gt,.26,.06,-.36)),x.add(ot(.045,.045,.02,12,Et,.26,.125,-.36,!1));const N=new At(new zn(.06,.018,6,14),$o);N.rotation.x=Math.PI/2,N.position.set(.24,.02,.3),x.add(N);const v=ot(.018,.022,.3,8,wt,.2,.025,.02,!1);v.rotation.x=Math.PI/2,v.rotation.z=.5,x.add(v);const W=ot(.006,.012,.08,6,rp,.1,.025,-.12,!1);W.rotation.x=Math.PI/2,W.rotation.z=.5,x.add(W);for(const[Q,q,ut]of[[-.3,.3,11549230],[-.26,.36,2899536],[-.2,.32,13937722]]){const Ot=ot(.008,.008,.22,5,Pt(null,ut,.8,0),Q,.012,q,!1);Ot.rotation.x=Math.PI/2,Ot.rotation.z=Q*3,x.add(Ot)}}{const x=qs.textile;x.add(U(.46,.04,.4,kh,-.14,.02,-.02)),x.add(U(.42,.035,.36,kh,-.13,.057,-.01)),x.add(U(.36,.03,.3,tp,-.12,.09,0)),x.add(ot(.05,.05,.12,12,ep,.24,.06,.32,!1)),x.add(ot(.065,.065,.012,12,gt,.24,.006,.32,!1)),x.add(ot(.065,.065,.012,12,gt,.24,.12,.32,!1)),x.add(ot(.045,.045,.1,12,$o,.26,.05,-.36,!1));const N=U(.025,.008,.22,wt,.2,.008,-.02,!1);N.rotation.y=.25,x.add(N);const v=U(.025,.008,.22,wt,.24,.008,-.02,!1);v.rotation.y=-.25,x.add(v)}{const x=qs.items;x.add(ot(.085,.1,.03,10,Et,-.12,.015,0,!1)),x.add(ot(.07,.07,.16,10,sp,-.12,.11,0,!1)),x.add(ot(.05,.09,.05,10,Et,-.12,.215,0,!1));const N=new At(new zn(.06,.008,5,12,Math.PI),Et);N.position.set(-.12,.24,0),x.add(N);for(const[W,Q]of[[.36,.2],[.46,-.35]]){const q=U(.5,.012,.06,np,.12,.008,W,!1);q.rotation.y=Q,x.add(q)}x.add(U(.12,.035,.3,ip,.22,.018,-.34,!1));const v=U(.035,.01,.26,wt,.22,.04,-.36,!1);v.rotation.y=.15,x.add(v),x.add(U(.03,.025,.1,G,.25,.04,-.2,!1))}const hs=new oe;hs.visible=!1,e.add(hs);const ap=Pt(i.woodFurniture,15123594,.92,0);Pt(null,14135930,.96,0);function Zs(x,N,v,W,Q=1){const q=new At(new zn(.038*Q,.011*Q,5,8,Math.PI*1.45),ap);q.rotation.x=Math.PI/2,q.rotation.z=W,q.position.set(x,N,v),hs.add(q)}Zs(4.98,dt+.905,1.55,.5,1.05),Zs(5.08,dt+.905,1.42,1.7,.85),Zs(4.9,dt+.905,1.68,2.4,.75),Zs(4.42,dt+.028,1.22,.3,1.1),Zs(4.28,dt+.028,.98,1.4,.9),Zs(4.52,dt+.028,1.42,2.2,.8);const Ko=new At(new Do(.16,12),new He({color:14267772,transparent:!0,opacity:.38,depthWrite:!1}));Ko.rotation.x=-Math.PI/2,Ko.position.set(4.4,dt+.022,1.18),hs.add(Ko);const Jo=new At(new Do(.11,12),new He({color:14729354,transparent:!0,opacity:.34,depthWrite:!1}));Jo.rotation.x=-Math.PI/2,Jo.position.set(5,dt+.898,1.52),hs.add(Jo);let Hh=!1,Gh=!1;function op(x){Hh=x,x?(Gh=!0,hs.visible=!0):Gh&&(hs.visible=!0)}function lp(x,N){for(const[v,W]of Object.entries(qs))W.visible=N&&v===x}const Mi=new Map,Nr=new I,Vh=new Kt;Mi.set("workbench",{id:"workbench",state:null,apply(){this.state=null;for(const x of Uh)x.visible=!0},update(){}});let jo=!1;const Sa=[];function Wh(){for(const x of Sa){const N=Mi.get(x.seatId),v=!!(N!=null&&N.state)&&N.state.occupant===x.occupant;x.sprite.group.visible=v&&!jo}}function cp(x){jo!==x&&(jo=x,Wh())}function hp(){const x={};for(const N of Sa){const v=Mi.get(N.seatId);v!=null&&v.state&&v.state.occupant===N.occupant&&(N.sprite.group.getWorldPosition(Nr),x[N.occupant]={x:Nr.x,z:Nr.z})}return x}function ba(x,N,v,W=0,Q=!1){const q=new oe;q.visible=!1,e.add(q);const ut=Q?"./sprites/player-eat-back-strip.webp":"./sprites/player-eat-strip.webp",Ot=Q?"./sprites/erik-eat-back-strip.webp":"./sprites/erik-eat-strip.webp",at=new ma(t,{eat:{url:ut,frames:4,fps:3.6}},"eat",1.88,i.contactShadow,.54);at.group.visible=!1,q.add(at.group);const K=new ma(t,{eat:{url:Ot,frames:4,fps:3.8}},"eat",1.92,i.contactShadow,.54);K.group.visible=!1,q.add(K.group),Sa.push({seatId:x,occupant:"player",sprite:at}),Sa.push({seatId:x,occupant:"erik",sprite:K});const mt=bt=>{const Bt=kt.getSeat(x);if(Bt){if(!bt){ci(Bt,at,!1),ci(Bt,K,!1);return}if(Q){bt.occupant==="player"?(ci(Bt,K,!1),ci(Bt,at,!0,{hipOffset:.46,extraZ:-.02})):(ci(Bt,at,!1),ci(Bt,K,!0,{hipOffset:.54,extraZ:-.02}));return}bt.occupant==="player"?(ci(Bt,K,!1),ci(Bt,at,!0,{hipOffset:.465,extraTuckX:.04,extraZ:.1})):(ci(Bt,at,!1),ci(Bt,K,!0,{hipOffset:.625,extraTuckX:.02,backrestRevealX:.12,extraZ:0}))}};Mi.set(x,{id:x,state:null,apply(bt){const Bt=De>=W,te=Bt&&bt!==null;for(const jt of N)jt.visible=Bt&&!te;for(const jt of v)jt.visible=te;if(q.visible=te,!te||!bt){at.group.visible=!1,K.group.visible=!1,mt(null);return}bt.occupant==="player"?(at.group.visible=!0,K.group.visible=!1,at.setAnim("eat")):(at.group.visible=!1,K.group.visible=!0,K.setAnim("eat")),mt(bt),Wh()},update(bt,Bt,te){if(!this.state||De<W)return;const jt=this.state.occupant==="player"?at:K;jt.group.getWorldPosition(Nr);const fe=te(Nr,Vh);jt.setLighting(Vh,fe,bt),jt.update(bt,Bt)}})}ba("table_seat_left",In,xi,0,!1),ba("table_seat_right",Mn,zi,0,!1),ba("table_seat_front_left",Ke,An,1,!0),ba("table_seat_front_right",Rn,fn,2,!0);function dp(x){De=Math.max(0,Math.min(2,Math.round(x)));for(const N of["table_seat_front_left","table_seat_front_right"]){const v=Mi.get(N);v&&v.apply(v.state)}}function up(){return De}function fp(x,N){return x===N?!0:!x||!N?!1:x.occupant===N.occupant&&(x.variant??"")===(N.variant??"")}function pp(x,N){const v=x==="table_seat"?"table_seat_left":x,W=Mi.get(v);W&&(fp(W.state,N)||(W.state=N?{occupant:N.occupant,variant:N.variant}:null,W.apply(W.state)))}function mp(){const x={};for(const[N,v]of Mi.entries())x[N]=v.state?{occupant:v.state.occupant,variant:v.state.variant}:null;return x}function gp(x,N,v){for(const W of Mi.values())W.state&&W.update(x,N,v)}{const x=E.workshop[0];Yo(x,0),Zo(x,.65,dt,1.1)}{const x=E.workshop[1];Yo(x,1),x.add(U(1.06,.44,.46,Vt,.55,dt+.22,-.15));const N=U(1.12,.06,.5,gt,.55,dt+.46,-.15);x.add(N),kt.registerWorktopSurface({id:"hall_storage",tier:1,worktopMesh:N,frontMeshes:[_e],standSide:"front",standClearance:.92,lateralOffset:.16,minStandZ:.96}),x.add(U(.84,.1,.05,G,.52,dt+1.24,-.46));for(const v of[1.22,1.36])x.add(ot(.05,.052,.26,8,Nt,v,dt+.13,-.08))}{const x=E.workshop[2];Yo(x,2),$f(x)}{const x=E.bedroom[0];O(x,"./sprites/props/window-base.webp",1.3,dt+1.48,-4.06,1.16,1.36,0),O(x,"./sprites/props/window-base.webp",4.6,dt+1.48,-4.06,1.16,1.36,0),O(x,"./sprites/props/window-base.webp",6.36,dt+1.38,-2.3,1.08,1.28,-Math.PI/2),qo(x,0),Zo(x,.75,dt,-3.3)}{const x=E.bedroom[1];O(x,"./sprites/props/window-base.webp",1.3,dt+1.48,-4.06,1.16,1.36,0),O(x,"./sprites/props/window-base.webp",4.6,dt+1.48,-4.06,1.16,1.36,0),O(x,"./sprites/props/window-base.webp",6.36,dt+1.38,-2.3,1.08,1.28,-Math.PI/2),qo(x,1),Nh(x,1);const N=new At(new mn(1.15,.78),st);N.rotation.x=-Math.PI/2,N.rotation.z=0,N.position.set(2.62,dt+.016,-2.32),N.receiveShadow=!0,x.add(N);for(const Q of[3.02,3.22]){const q=new At(new nn(.075,10,8),ue);q.scale.set(1.5,.45,.8),q.position.set(Q,dt+.035,-2.02),q.rotation.y=.25,q.castShadow=!0,x.add(q)}const v=new oe;v.position.set(2.95,dt+1.42,-4.02),v.add(U(.86,.045,.2,gt,0,0,0)),v.add(U(.05,.16,.16,G,-.32,-.09,-.01,!1)),v.add(U(.05,.16,.16,G,.32,-.09,-.01,!1));const W=[10108466,4943487,13079110,6061138];for(let Q=0;Q<4;Q++){const q=.2+Q%2*.03;v.add(U(.055,q,.14,Pt(null,W[Q],.9,0),-.26+Q*.065,.022+q/2,0,!1))}v.add(ot(.035,.035,.11,8,be,.24,.078,0,!1)),x.add(v),x.add(U(.34,.28,.03,G,2.95,dt+1.86,-4.07,!0,!1,!1)),x.add(U(.27,.21,.035,z,2.95,dt+1.86,-4.065,!1,!1,!1))}{const x=E.bedroom[2];O(x,"./sprites/props/window-t2.webp",1.3,dt+1.48,-4.06,1.22,1.42,0),O(x,"./sprites/props/window-t2.webp",4.6,dt+1.48,-4.06,1.22,1.42,0),O(x,"./sprites/props/window-t2.webp",6.36,dt+1.38,-2.3,1.12,1.32,-Math.PI/2),qo(x,2),Nh(x,2)}{const x=E.yard[1];Fh(x,1.15,5.2,!1,1),x.add(U(1.5,.08,.42,gt,.5,.44,2.72)),x.add(U(.12,.44,.36,G,-.1,.22,2.72)),x.add(U(.12,.44,.36,G,1.1,.22,2.72));const N=U(1.5,.85,.95,et,-9.8,.425,-2);N.userData.station="utekok",Yt.push(N),x.add(N),x.add(ot(.11,.12,1.5,10,Wt,-10.1,1.55,-2.2)),x.add(U(1.6,1.25,1.4,Ct,9.6,.625,-1.8));const v=new At(new $i(1.42,.78,4),rt);v.rotation.y=Math.PI/4,v.position.set(9.6,1.62,-1.8),v.castShadow=!0,x.add(v),vi(x,8.2,-.4,0,!1,.92),vi(x,9.3,.1,1,!0,.88),vi(x,10.2,-.6,2,!1,.86),x.add(U(2.1,.35,1.05,G,8.8,.175,4.4)),x.add(U(1.9,.37,.88,Pt(null,4930348,.96,0),8.8,.18,4.4,!1))}{const x=E.yard[2];Fh(x,1.15,5.2,!0,2),Kf(x,-9.4,4.6),Jf(x,-3.4,5.3),x.add(U(1.6,.08,.45,gt,.5,.46,2.75)),x.add(U(1.6,.42,.08,gt,.5,.72,2.55)),x.add(U(.12,.46,.38,G,-.15,.23,2.75)),x.add(U(.12,.46,.38,G,1.15,.23,2.75));const N=U(2.1,.95,1.35,B,-9.8,.475,-2);N.userData.station="utekok",Yt.push(N),x.add(N),xt(x,-9.3,1.28,-2,4,.08,1.1,!1,"utekok"),xt(x,-10.1,3.6,-2.2,5,.16,2.2,!0,"utekok"),ne(x,-9.8,.55,-1.25,1.3);const v=U(.45,.25,.05,new He({color:16749112}),-9.8,.5,-1.31,!1,!1,!1);x.add(v),re(x,-9.8,1.1,-1.2,16747318,3.6,7.6,.42,"yard",2,v),x.add(ot(.24,.2,.3,12,Jt,-9.3,1.1,-2));for(const[at,K]of[[-11,-3.1],[-8.5,-3.1],[-11,-.9],[-8.5,-.9]])x.add(U(.14,2.35,.14,G,at,1.175,K));const W=U(3,.16,2.8,rt,-9.75,2.4,-2);W.rotation.z=.06,x.add(W),x.add(ot(.13,.14,1.2,10,Wt,-10.1,2.95,-2.2)),x.add(U(2,1.6,1.5,G,-9,.8,-5)),x.add(U(2.3,.15,1.8,rt,-9,1.68,-5)),x.add(U(2.2,1.45,1.75,Ct,9.6,.725,-2));const Q=new At(new $i(1.9,.92,4),rt);Q.rotation.y=Math.PI/4,Q.position.set(9.6,1.9,-2),Q.castShadow=!0,x.add(Q);const q=U(.45,.08,.9,gt,9.6,.25,-.82);q.rotation.x=.45,x.add(q),vi(x,7.8,-.5,0,!1,.96),vi(x,9.1,.2,1,!0,.9),vi(x,10.6,.5,2,!1,.92),vi(x,8.7,.95,3,!0,.86);for(const[at,K]of[[8.8,3.6],[9.4,5.4]]){x.add(U(2.3,.4,1.15,G,at,.2,K)),x.add(U(2.1,.42,.98,Pt(null,4930348,.96,0),at,.21,K,!1));for(let mt=-1;mt<=1;mt++){const bt=new At(new hi(.24,0),Pt(null,6061128,.92,0));bt.position.set(at+mt*.65,.52,K),bt.scale.set(1.1,.78,1),x.add(bt)}}for(const at of[7.8,9.8])x.add(U(.08,1.4,.08,gt,at,.7,2.95));x.add(U(2.1,.06,.06,gt,8.8,1.32,2.95)),x.add(ot(.14,.16,.34,12,wt,7.2,.17,4.1));const ut=ot(.02,.035,.32,8,wt,7.42,.25,4.1,!1);ut.rotation.z=-.8,x.add(ut);for(const[at,K,mt]of[[2.85,3.5,.42],[2.45,4.5,.38],[2.75,5.5,.44],[2.25,6.5,.4]])x.add(ot(mt,mt*1.05,.05,9,B,at,.025,K,!1));const Ot=[15123277,13193796,15262416,9282768];for(const[at,K,mt]of[[-5.6,3.2,0],[-4.9,3.5,1],[5.8,3.3,2],[6.4,3.1,0],[7.3,2.6,3],[-7.2,1.8,0]]){const bt=new At(new hi(.15,0),Nt);bt.position.set(at,.08,K),bt.scale.set(1.2,.65,1.2),x.add(bt);const Bt=new At(new hi(.06,0),Pt(null,Ot[mt],.9,0));Bt.position.set(at,.17,K),x.add(Bt)}for(let at=0;at<3;at++)for(let K=0;K<5;K++){const mt=ot(.055,.058,.48,8,Y,-5.8+K*.13,.12+at*.11,2.55);mt.rotation.x=Math.PI/2,x.add(mt)}}const Fr=new oe;Fr.visible=!1,e.add(Fr);const Or=new oe;Or.position.set(-7.5,.08,6);const Ea=new pf;Ea.moveTo(0,0);const _p=8.4,Xh=.38;Ea.absarc(0,0,_p,-Xh,Xh,!1),Ea.lineTo(0,0);const Qo=new _h(Ea,18);Qo.rotateX(-Math.PI/2);const vp=new At(Qo,new He({color:15100482,transparent:!0,opacity:.24,side:En,depthWrite:!1}));Or.add(vp);const xp=new xm(new ff(Qo),new fh({color:16027752,transparent:!0,opacity:.75}));Or.add(xp),Fr.add(Or);const Mp=new He({color:6731992,transparent:!0,opacity:.55,side:En,depthWrite:!1});for(const[x,N]of[[-4.8,2.6],[.5,3.3],[6.8,2.8],[-7.2,-1.8]]){const v=new At(new Ma(.45,.62,18),Mp);v.rotation.x=-Math.PI/2,v.position.set(x,.09,N),Fr.add(v)}let Yh=!1;function qh(){if(!Yh)return;for(const v of Qh){const W=kt.getSeat(v.id);if(W){v.standPos.x=W.standPos.x,v.standPos.z=W.standPos.z,v.faceTarget.x=W.faceTarget.x,v.faceTarget.z=W.faceTarget.z;continue}const Q=kt.getWorktop(v.id);Q&&(v.standPos.x=Q.standPos.x,v.standPos.z=Q.standPos.z,v.faceTarget.x=Q.faceTarget.x,v.faceTarget.z=Q.faceTarget.z)}const x=kt.getWorktop("workbench");x&&Se.position.set(x.worktopCenter.x,x.worktopY+.005,x.worktopCenter.z);const N=kt.getWorktop("hall_storage");N&&_e.position.set(N.worktopCenter.x,N.worktopY,N.worktopCenter.z);for(const v of["table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right"]){const W=Mi.get(v);W!=null&&W.state&&W.apply(W.state)}}function Br(x,N){E[x].forEach((v,W)=>{v.visible=W===N}),x==="kitchen"?(tt.map=N===0?P:N===1?w:b,tt.needsUpdate=!0,me.map=N===0?D:T,me.needsUpdate=!0,kt.setActiveTierForIds(["counter","stove","table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right"],N)):x==="bedroom"?(ct.map=N===0?P:N===1?w:F,ct.needsUpdate=!0,Qe.map=N===0?D:T,Qe.needsUpdate=!0,kt.setActiveTierForIds(["bed"],N)):x==="workshop"&&(Lt.map=N===0?P:N===1?w:Z,Lt.needsUpdate=!0,Rt.map=N===0?P:N===1?w:X,Rt.needsUpdate=!0,an.map=N===0?D:T,an.needsUpdate=!0,kt.setActiveTierForIds(["workbench","hall_storage"],N)),qh()}Br("kitchen",0),Br("workshop",0),Br("bedroom",0),Br("yard",0);function yp(x){ft.map=x?i.winterTerrain:i.summerTerrain,ft.needsUpdate=!0,ht.map=x?i.snowFoliage:i.birchFoliage,ht.needsUpdate=!0,pt.map=x?i.snowSpruce:i.spruceFoliage,pt.needsUpdate=!0,rt.map=x?i.snowRoof:i.roofShingle,rt.needsUpdate=!0,Xn.color.setHex(x?14279656:7307854),os.map=x?Wn:Tn,os.needsUpdate=!0}const wa=38,Ta=new Float32Array(wa*3),Zh=new Float32Array(wa);for(let x=0;x<wa;x++)Ta[x*3]=(Math.random()-.5)*11.5,Ta[x*3+1]=dt+.5+Math.random()*1.9,Ta[x*3+2]=-3.6+Math.random()*5.2,Zh[x]=Math.random()*Math.PI*2;const tl=new rn;tl.setAttribute("position",new Fn(Ta,3));const $h=new Lo({color:16774096,size:.09,transparent:!0,opacity:.55,depthWrite:!1}),Sp=new Xc(tl,$h);e.add(Sp);const Aa=18,Ra=new Float32Array(Aa*3),yi=new Float32Array(Aa*3);for(let x=0;x<Aa;x++)yi[x*3]=(Math.random()-.5)*18,yi[x*3+1]=.5+Math.random()*1.8,yi[x*3+2]=3+Math.random()*5.5,Ra[x*3]=yi[x*3],Ra[x*3+1]=yi[x*3+1],Ra[x*3+2]=yi[x*3+2];const el=new rn;el.setAttribute("position",new Fn(Ra,3));const Kh=new Lo({color:16770168,size:.16,transparent:!0,opacity:0,blending:wo,depthWrite:!1}),bp=new Xc(el,Kh);e.add(bp);const Jh=new Kt,Ep=new Kt(13124630),wp=new Kt(16743726),Tp=new Kt(15232040),Ap=new Kt(16753738),Rp=new Kt(15119450),Cp=new Kt(16773286);qt.position.set(Qt,dt+.76,ge),qt.visible=!1;const jh=Pt(null,13136942,.75,0),Pp=Pt(null,15918799,.72,.05),nl=new At(new nn(.145,12,10),ue);nl.scale.set(1,.72,1),nl.position.set(.08,.09,-.06),qt.add(nl),qt.add(ot(.11,.11,.03,12,jh,.08,.16,-.06,!1));for(const[x,N]of[[-.42,.02],[.42,.06]]){qt.add(ot(.115,.072,.08,12,Pp,x,.042,N)),qt.add(ot(.095,.095,.018,12,jh,x,.076,N,!1));const v=U(.16,.016,.026,gt,x+.08,.09,N+.05,!1);v.rotation.y=.45,v.rotation.z=.18,qt.add(v)}xt(qt,-.42,.14,.02,3,.055,.62,!1,"served-meal"),xt(qt,.08,.22,-.06,3,.062,.72,!1,"served-meal"),xt(qt,.42,.14,.06,3,.052,.58,!1,"served-meal"),e.add(qt);function Lp(x){qt.visible=x}function Dp(x){M=x}function Ip(x){A=x,os.color.setRGB(1-x*.65,1-x*.62,1-x*.45),Jh.setRGB(1-x*.55,.98-x*.48,.95-x*.3);for(const N of r)N.mesh.material.color.copy(Jh);$h.opacity=(1-x)*.52,Kh.opacity=x*.85;for(const N of R)N.material.opacity=x*.55}function Up(x,N){for(const K of r)K.mesh.quaternion.copy(N.quaternion),K.mesh.position.y=K.baseY+Math.max(0,Math.sin(x*4.2+K.phase))*.04;for(const K of a)K.group.rotation.z=Math.sin(x*.9+K.phase)*.018,K.group.rotation.x=Math.cos(x*.7+K.phase)*.012;for(const K of o)K.group.rotation.z=Math.sin(x*1.3+K.phase)*.035;for(const K of s){if(K.zone!=="workshop"||!K.glowMesh)continue;const mt=K.glowMesh.material;K.glowMesh.userData.baseGlow||(K.glowMesh.userData.baseGlow=mt.color.clone(),K.glowMesh.userData.baseScale=K.glowMesh.scale.x);const bt=K.glowMesh.userData.baseGlow,Bt=K.glowMesh.userData.baseScale;if(Hh){const te=.5+.5*Math.sin(x*3.4);mt.color.copy(bt).lerp(new Kt(1,.92,.62),.18+te*.28),K.glowMesh.scale.setScalar(Bt*(1+te*.08))}else mt.color.copy(bt),K.glowMesh.scale.setScalar(Bt)}const v=M.has("stove"),W=M.has("utekok"),Q=M.has("radio"),q=M.has("well");g+=((v?1:0)-g)*.08,p+=((W?1:0)-p)*.08;const ut=.5+.5*Math.sin(x*4.2);c&&c.color.copy(Ep).lerp(wp,Math.min(1,g*.82+ut*.18)),h&&h.color.copy(Tp).lerp(Ap,Math.min(1,g*.72+ut*.2));const Ot=M.has("counter");for(const K of f)K.mesh.visible=!Ot,K.mesh.position.y=K.baseY,K.mesh.rotation.z=0;for(const K of d)K.mesh.position.y=K.baseY+(g>.05?Math.abs(Math.sin(x*14))*.016*g:0);const at=Q?.45+.55*(.5+.5*Math.sin(x*6.5)):.15;for(const K of m)K.color.copy(Rp).lerp(Cp,at);for(const K of _){const mt=K.baseY+(q?Math.sin(x*3.8)*.16:0);K.mesh.position.y+=(mt-K.mesh.position.y)*.12}for(const K of l){const mt=K.tag==="base-stove"||K.tag==="t1-stove"||K.tag==="t2-stove"||K.tag==="stove-pot"?g:K.tag==="utekok"?p:0,bt=K.tag==="served-meal"?.22:0,Bt=(x*(K.speed+mt*.1)+K.phase)%1;K.mesh.position.set(K.baseX+Math.sin(Bt*Math.PI*2+K.phase*6)*.14*Bt,K.baseY+Bt*K.maxRise*(1+mt*.25),K.baseZ+Math.cos(Bt*Math.PI*2+K.phase*5)*.08*Bt);const te=(.65+Bt*1.35)*(1+mt*.28);K.mesh.scale.setScalar(te),K.mesh.material.opacity=Math.sin(Bt*Math.PI)*(K.baseOpacity+mt*.18+bt)}if(A<.95){const K=tl.attributes.position;for(let mt=0;mt<wa;mt++)K.setY(mt,dt+.55+(Zh[mt]+x*.08)%1.8);K.needsUpdate=!0}if(A>.05){const K=el.attributes.position;for(let mt=0;mt<Aa;mt++)K.setXYZ(mt,yi[mt*3]+Math.sin(x*.8+mt*1.7)*.55,yi[mt*3+1]+Math.sin(x*1.5+mt*2.3)*.28,yi[mt*3+2]+Math.cos(x*.7+mt*1.3)*.45);K.needsUpdate=!0}}const Qh=[{id:"counter",zone:"kitchen",minTier:0,label:"Kitchen Counter",actionLabel:()=>"Prepare Meal",activeToast:()=>"Chopping ingredients at the counter",coldMessage:"Kitchen counter",verb:"chop",icon:"chop",standPos:{x:-2.42,z:-2.28},faceTarget:{x:-2.05,z:-3.55},iconPos:{x:-2.15,y:2.45,z:-3.45},hitMeshes:$,occupantId:null},{id:"stove",zone:"kitchen",minTier:0,label:"Stove",actionLabel:()=>"Prepare Meal",activeToast:x=>x===0?"Cooking over the low stove embers":x===1?"Cooking at the hearth stove":"Cooking at the cozy stove",coldMessage:"Stove embers",verb:"cook",icon:"pot",standPos:{x:-4.22,z:-2.18},faceTarget:{x:-4.75,z:-3.45},iconPos:{x:-4.65,y:2.55,z:-3.35},hitMeshes:H,occupantId:null},{id:"table_serve",zone:"kitchen",minTier:0,label:"Kitchen Table",actionLabel:()=>"Serve Meal",activeToast:()=>"Meal served on the kitchen table!",coldMessage:"Kitchen table",verb:"warm",icon:"meal",standPos:{x:Qt,z:ge-.98},faceTarget:{x:Qt,z:ge},iconPos:{x:Qt,y:2.15,z:ge},hitMeshes:J,occupantId:null},{id:"table_seat_left",zone:"kitchen",minTier:0,label:"Kitchen Chair (Left)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-4.46,z:ge},faceTarget:{x:Qt,z:ge},iconPos:{x:-4.12,y:2.35,z:ge},hitMeshes:_n,occupantId:null},{id:"table_seat_right",zone:"kitchen",minTier:0,label:"Kitchen Chair (Right)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-2.24,z:ge},faceTarget:{x:Qt,z:ge},iconPos:{x:-2.58,y:2.35,z:ge},hitMeshes:Xs,occupantId:null},{id:"table_seat_front_left",zone:"kitchen",minTier:0,label:"Kitchen Chair (Front Left)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Craft a chair at the workbench first",verb:"eat",icon:"meal",standPos:{x:-3.72,z:ge+1.18},faceTarget:{x:Qt,z:ge},iconPos:{x:-3.72,y:2.35,z:ge+.84},hitMeshes:li,occupantId:null},{id:"table_seat_front_right",zone:"kitchen",minTier:0,label:"Kitchen Chair (Front Right)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Craft a second chair at the workbench first",verb:"eat",icon:"meal",standPos:{x:-2.98,z:ge+1.18},faceTarget:{x:Qt,z:ge},iconPos:{x:-2.98,y:2.35,z:ge+.84},hitMeshes:Ih,occupantId:null},{id:"workbench",zone:"workshop",minTier:1,label:"Workbench",actionLabel:()=>"Tinker at Bench",activeToast:()=>"Sawing & crafting at the workbench",coldMessage:"Battered sawhorse — upgrade Workshop to T1 to craft",verb:"tinker",icon:"tools",standPos:{x:4.18,z:1.08},faceTarget:{x:5.25,z:.85},iconPos:{x:5.05,y:2.45,z:.72},hitMeshes:V,occupantId:null},{id:"hall_storage",zone:"workshop",minTier:1,label:"Hallway Chest",actionLabel:()=>"Store Crafted Goods",activeToast:()=>"Storing finished woodworking on the hall chest",coldMessage:"Upgrade Workshop to T1 to store crafted goods",verb:"warm",icon:"tools",standPos:{x:.72,z:1.02},faceTarget:{x:.55,z:-.15},iconPos:{x:.55,y:2.15,z:-.15},hitMeshes:[],occupantId:null},{id:"radio",zone:"bedroom",minTier:1,label:"Vintage Radio",actionLabel:()=>"Tune Radio",activeToast:()=>"Tuning the Swedish shortwave radio",coldMessage:"No radio yet — upgrade Bedroom to T1",verb:"radio",icon:"radio",standPos:{x:1.72,z:-2.42},faceTarget:{x:1.15,z:-3.35},iconPos:{x:1.25,y:2.48,z:-3.35},hitMeshes:_t,occupantId:null},{id:"bed",zone:"bedroom",minTier:0,label:"Bed",actionLabel:()=>"Rest in Bed",activeToast:()=>"Resting in bed...",coldMessage:"Simple floor mattress",verb:"rest",icon:"rest",standPos:{x:3.35,z:-2.15},faceTarget:{x:4.7,z:-3.05},iconPos:{x:4.4,y:2.15,z:-3},hitMeshes:Dt,occupantId:null},{id:"well",zone:"yard",minTier:2,label:"Stone Well",actionLabel:()=>"Draw Water",activeToast:()=>"Drawing fresh water from the stone well",coldMessage:"Upgrade Yard to T2 to build the stone well",verb:"warm",icon:"water",standPos:{x:-7.95,z:4.65},faceTarget:{x:-9.4,z:4.6},iconPos:{x:-9.4,y:3.15,z:4.6},hitMeshes:Gt,occupantId:null},{id:"utekok",zone:"yard",minTier:1,label:"Outdoor Kitchen",actionLabel:()=>"Cook Outdoors",activeToast:()=>"Simmering soup at the outdoor kitchen",coldMessage:"Upgrade Yard to T1 to build the outdoor kitchen",verb:"cook",icon:"pot",standPos:{x:-8.15,z:-1.65},faceTarget:{x:-9.8,z:-2},iconPos:{x:-9.6,y:2.75,z:-2},hitMeshes:Yt,occupantId:null}];Yh=!0,qh();const Np={kitchen:new I(-3.5,1,-1),workshop:new I(4.5,1,.8),bedroom:new I(3.2,1,-2.5),yard:new I(.5,.8,5.2)};return{root:e,walkableMeshes:n,anchors:Qh,warmLights:s,tacticalGroup:Fr,sightConePivot:Or,setZoneTier:Br,setSnow:yp,setNight:Ip,setActiveStations:Dp,setMealServed:Lp,setCraftedChairs:dp,getCraftedChairs:up,setCraftStored:jf,setCraftCategoryProps:lp,setWorkbenchCrafting:op,setStationOccupied:pp,setSeatedBodiesHidden:cp,getSeatedPositions:hp,getStationStates:mp,updateStationStates:gp,updateProps:Up,getSeatSurface:x=>kt.getSeat(x),getWorktopSurface:x=>kt.getWorktop(x),getBedSurface:(x="bed")=>kt.getBed(x),applyBedRest:(x,N,v="bed")=>{const W=kt.getBed(v);return W?(n2(W,x,N,{worldHeight:1.88,bodyBottomFrac:.3125}),!0):!1},getSurfacesSummary:()=>kt.getDebugSummary(),zoneCenters:Np}}const Uf=["table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right"];function bn(i){return i==="table_seat"||i==="table_seat_left"||i==="table_seat_right"||i==="table_seat_front_left"||i==="table_seat_front_right"}const gr={wood:{id:"wood",shortLabel:"Trä",label:"Trä & Snickeri",icon:"🪚",benchPropHint:"Plankor, hammare & såg",animKey:"craft_wood",xp:24,rewardText:"Virke",startToast:"Går till hyvelbänken för att snickra...",workToast:"Hamrar & sågar vid hyvelbänken",carryToast:"Bär färdigt snickeri till hallkistan...",doneToast:"Snickeri klart & undanställt!"},electronics:{id:"electronics",shortLabel:"Elektronik",label:"Elektronik",icon:"📻",benchPropHint:"Kretskort, radiodelar & lödkolv",animKey:"craft_electronics",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att löda elektronik...",workToast:"Löder & kopplar radiodelar vid bänken",carryToast:"Bär den färdiga elektroniken till hallkistan...",doneToast:"Elektronik klar & undanställd!"},textile:{id:"textile",shortLabel:"Kläder",label:"Kläder & Textil",icon:"🧵",benchPropHint:"Vikt ylletyg & trådrulle",animKey:"craft_textile",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att sy kläder...",workToast:"Syr & lappar tyg vid bänken",carryToast:"Bär de färdiga kläderna till hallkistan...",doneToast:"Kläder klara & undanställda!"},items:{id:"items",shortLabel:"Prylar",label:"Prylar & Verktyg",icon:"🏮",benchPropHint:"Lykta, läderremmar & bryne",animKey:"craft_items",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att fixa prylar...",workToast:"Sätter ihop & slipar prylar vid bänken",carryToast:"Bär de färdiga prylarna till hallkistan...",doneToast:"Prylar klara & undanställda!"}},r2=["wood","electronics","textile","items"];function Nf(i){return i==="wood"||i==="electronics"||i==="textile"||i==="items"}function fo(i,t,e){var c;const n=e==null?void 0:e.tier,s=e==null?void 0:e.anchor,r=(e==null?void 0:e.baseId)??(s==null?void 0:s.baseId)??"bondgarden",a=(e==null?void 0:e.buildingId)??(s==null?void 0:s.buildingId)??((s==null?void 0:s.zone)==="yard"?"yard":"torp");if(n!==void 0&&((c=s==null?void 0:s.animOverrides)!=null&&c[n])){const h=s.animOverrides[n];if(t.has(h))return h}if(n!==void 0){const h=`${r}_${a}_${i}_t${n}`;if(t.has(h))return h}const o=`${a}_${i}`;if(t.has(o))return o;const l=e==null?void 0:e.craftCategory;if(i==="tinker"&&l){if(n!==void 0){const f=`${r}_${a}_craft_${l}_t${n}`;if(t.has(f))return f}const h=`${a}_craft_${l}`;if(t.has(h))return h;const d=`craft_${l}`;if(t.has(d))return d}return i==="chop"&&t.has("chop")?"chop":i==="tinker"&&t.has("craft_wood")?"craft_wood":i==="cook"&&t.has("cook")?"cook":i==="tinker"&&t.has("craft")?"craft":i==="radio"&&t.has("radio")?"radio":i==="eat"&&t.has("eat")?"eat":i==="rest"&&t.has("sleep")?"sleep":"idle"}function Mu(i){return i.faceTarget.x<i.standPos.x-.05}function a2(i){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,34,64,64,60);if(n.addColorStop(0,"rgba(255, 224, 158, 0.42)"),n.addColorStop(1,"rgba(255, 224, 158, 0)"),e.fillStyle=n,e.beginPath(),e.arc(64,64,60,0,Math.PI*2),e.fill(),e.fillStyle="#f6ecd6",e.strokeStyle="#4a321f",e.lineWidth=4.5,e.beginPath(),e.arc(64,58,39,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="rgba(168, 126, 76, 0.45)",e.lineWidth=2,e.beginPath(),e.arc(64,58,33,0,Math.PI*2),e.stroke(),e.lineCap="round",e.lineJoin="round",i==="chop")e.fillStyle="#c89b62",e.strokeStyle="#4a301a",e.lineWidth=3,e.beginPath(),e.roundRect(42,62,44,16,4),e.fill(),e.stroke(),e.fillStyle="#d96b27",e.beginPath(),e.arc(54,62,5,0,Math.PI*2),e.fill(),e.fillStyle="#5c8c42",e.beginPath(),e.arc(64,61,4.5,0,Math.PI*2),e.fill(),e.fillStyle="#cbd2d6",e.strokeStyle="#3b2818",e.beginPath(),e.moveTo(54,54),e.lineTo(79,40),e.lineTo(82,46),e.lineTo(58,59),e.closePath(),e.fill(),e.stroke();else if(i==="meal"){e.fillStyle="#b95c34",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.arc(64,58,20,0,Math.PI),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#e09b4a",e.beginPath(),e.ellipse(64,58,19,6,0,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=2.8;for(const r of[56,65,73])e.beginPath(),e.moveTo(r,48),e.quadraticCurveTo(r-3,41,r+2,35),e.stroke()}else if(i==="pot"||i==="warm"){e.fillStyle="#b96534",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.roundRect(44,56,40,22,7),e.fill(),e.stroke(),e.beginPath(),e.moveTo(41,56),e.lineTo(87,56),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=3;for(const r of[54,64,74])e.beginPath(),e.moveTo(r,49),e.quadraticCurveTo(r-4,42,r+2,35),e.stroke()}else if(i==="tools")e.strokeStyle="#5a3a22",e.lineWidth=5,e.beginPath(),e.moveTo(47,74),e.lineTo(75,46),e.stroke(),e.fillStyle="#6b6762",e.strokeStyle="#3b2818",e.lineWidth=3,e.save(),e.translate(73,48),e.rotate(Math.PI/4),e.beginPath(),e.roundRect(-13,-7,26,13,3),e.fill(),e.stroke(),e.restore(),e.strokeStyle="#c28d4b",e.lineWidth=3,e.beginPath(),e.arc(54,46,7,.3,Math.PI*1.6),e.stroke();else if(i==="radio"){e.fillStyle="#c97b2c",e.beginPath(),e.arc(64,66,6,0,Math.PI*2),e.fill(),e.strokeStyle="#8c521c",e.lineWidth=3.4;for(const r of[14,23,31])e.beginPath(),e.arc(64,66,r,-Math.PI*.78,-Math.PI*.22),e.stroke()}else i==="water"?(e.fillStyle="#5b96b8",e.strokeStyle="#2d4b5e",e.lineWidth=3.2,e.beginPath(),e.moveTo(64,34),e.bezierCurveTo(80,54,82,74,64,77),e.bezierCurveTo(46,74,48,54,64,34),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.65)",e.beginPath(),e.ellipse(58,58,3.5,6,-.3,0,Math.PI*2),e.fill()):i==="rest"&&(e.fillStyle="#73829e",e.strokeStyle="#364154",e.lineWidth=3,e.beginPath(),e.arc(60,58,17,.4,Math.PI*1.75),e.quadraticCurveTo(54,58,66,44),e.fill(),e.stroke(),e.fillStyle="#524030",e.font="bold 20px Georgia, serif",e.fillText("z",72,54));const s=new Ts(t);return s.colorSpace=je,s.needsUpdate=!0,s}class o2{constructor(){ie(this,"fxGroup",new oe);ie(this,"anchors",new Map);ie(this,"iconSprites",new Map);ie(this,"iconTextures",new Map);ie(this,"particles",[]);ie(this,"radioRings",[]);ie(this,"sawdustGeo",new Fs(.055,.025,.035));ie(this,"dropletGeo",new nn(.042,6,5));ie(this,"ringGeo",new Ma(.1,.145,22));ie(this,"fxTimers",{counter:0,workbench:0,radio:0,well:0});ie(this,"craftCategory","wood")}setCraftCategory(t){this.craftCategory=t}register(t){this.anchors.set(t.id,t);let e=this.iconTextures.get(t.icon);e||(e=a2(t.icon),this.iconTextures.set(t.icon,e));const n=new dh({map:e,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),s=new zo(n);s.position.set(t.iconPos.x,t.iconPos.y,t.iconPos.z),s.scale.set(.68,.68,1),s.renderOrder=10,this.fxGroup.add(s),this.iconSprites.set(t.id,s)}get(t){return this.anchors.get(t)}all(){return[...this.anchors.values()]}isUnlocked(t,e){const n=this.anchors.get(t);return n?e[n.zone]>=n.minTier:!1}reserve(t,e){const n=this.anchors.get(t);return!n||n.occupantId&&n.occupantId!==e?!1:(this.releaseByOccupant(e),n.occupantId=e,!0)}releaseByOccupant(t){for(const e of this.anchors.values())e.occupantId===t&&(e.occupantId=null)}getAnchorOf(t){for(const e of this.anchors.values())if(e.occupantId===t)return e;return null}getActiveStationIds(){const t=new Set;for(const e of this.anchors.values())e.occupantId&&t.add(e.id);return t}pickNpcAnchor(t,e,n){const s=[];for(const r of n){const a=this.anchors.get(r);a&&(e[a.zone]<a.minTier||a.occupantId&&a.occupantId!==t||s.push(a))}return s.length===0?null:s[Math.floor(Math.random()*s.length)]}update(t,e,n){for(const l of this.anchors.values()){const c=this.iconSprites.get(l.id);if(!c)continue;const h=l.occupantId!==null&&n[l.zone]>=l.minTier,d=c.material,f=h?.94:0;d.opacity+=(f-d.opacity)*Math.min(1,t*7),c.visible=d.opacity>.02,c.visible&&(c.position.y=l.iconPos.y+Math.sin(e*3.1+l.iconPos.x)*.09)}const s=this.anchors.get("counter");if(s&&s.occupantId&&n[s.zone]>=s.minTier&&(this.fxTimers.counter+=t,this.fxTimers.counter>=.22)){this.fxTimers.counter=0;const l=[14709803,6066498,15913364];for(let c=0;c<2;c++){const h=new He({color:l[Math.floor(Math.random()*l.length)],transparent:!0,opacity:.94}),d=new At(this.sawdustGeo,h);d.position.set(s.faceTarget.x-.05+(Math.random()-.5)*.24,1.23,s.faceTarget.z+.06+(Math.random()-.5)*.16),this.fxGroup.add(d),this.particles.push({mesh:d,vel:new I((Math.random()-.5)*.9,.85+Math.random()*.55,(Math.random()-.5)*.6),age:0,maxAge:.55+Math.random()*.2,kind:"sawdust"})}}const r=this.anchors.get("workbench");if(r&&r.occupantId&&n[r.zone]>=r.minTier&&(this.fxTimers.workbench+=t,this.fxTimers.workbench>=.24)){this.fxTimers.workbench=0;for(let l=0;l<2;l++){const c=r.occupantId==="erik"?"wood":this.craftCategory,h={wood:[15056514,13211220],electronics:[16757575,16769162],textile:[14272419,11030591],items:[14212578,11569738]},d=new He({color:h[c][l%2],transparent:!0,opacity:.92}),f=new At(c==="electronics"?this.dropletGeo:this.sawdustGeo,d);c==="electronics"&&f.scale.setScalar(.55+Math.random()*.35),f.position.set(r.faceTarget.x+(Math.random()-.5)*.7,1.15,r.faceTarget.z+(Math.random()-.5)*.4),f.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.fxGroup.add(f),this.particles.push({mesh:f,vel:c==="electronics"?new I((Math.random()-.5)*1.4,1.3+Math.random()*.8,(Math.random()-.5)*1):new I((Math.random()-.5)*1.1,.9+Math.random()*.65,(Math.random()-.5)*.8),age:0,maxAge:c==="electronics"?.4+Math.random()*.2:.65+Math.random()*.25,kind:"sawdust"})}}const a=this.anchors.get("radio");if(a&&a.occupantId&&n[a.zone]>=a.minTier&&(this.fxTimers.radio+=t,this.fxTimers.radio>=.45)){this.fxTimers.radio=0;const l=new He({color:16766586,transparent:!0,opacity:.85,side:En,depthWrite:!1}),c=new At(this.ringGeo,l);c.position.set(a.faceTarget.x,1.55,a.faceTarget.z+.08),c.rotation.x=-.35,this.fxGroup.add(c),this.particles.push({mesh:c,vel:new I(0,.32,.05),age:0,maxAge:1.05,kind:"ring"})}const o=this.anchors.get("well");if(o&&o.occupantId&&n[o.zone]>=o.minTier&&(this.fxTimers.well+=t,this.fxTimers.well>=.28)){this.fxTimers.well=0;for(let l=0;l<2;l++){const c=new He({color:10147051,transparent:!0,opacity:.88}),h=new At(this.dropletGeo,c);h.position.set(o.faceTarget.x+(Math.random()-.5)*.45,1.15,o.faceTarget.z+(Math.random()-.5)*.45),this.fxGroup.add(h),this.particles.push({mesh:h,vel:new I((Math.random()-.5)*.8,1.15+Math.random()*.55,(Math.random()-.5)*.8),age:0,maxAge:.65,kind:"droplet"})}}for(let l=this.particles.length-1;l>=0;l--){const c=this.particles[l];if(c.age+=t,c.age>=c.maxAge){this.fxGroup.remove(c.mesh),c.mesh.material.dispose(),this.particles.splice(l,1);continue}const h=c.age/c.maxAge;c.mesh.position.addScaledVector(c.vel,t),c.kind==="sawdust"||c.kind==="droplet"||c.kind==="chop"?c.vel.y-=3.6*t:c.kind==="ring"&&c.mesh.scale.setScalar(1+h*2.8),c.mesh.material.opacity=Math.max(0,(1-h)*.9)}}}const l2={kitchen:{minX:-5.55,maxX:-1.15,minZ:-3.05,maxZ:1.42},bedroom:{minX:.25,maxX:5.45,minZ:-3.05,maxZ:-1.28},workshop:{minX:.25,maxX:5.35,minZ:.92,maxZ:1.48}},pr={minX:-.55,maxX:1.68,minZ:-.75,maxZ:.88},jr={minX:-6.65,maxX:-.5,minZ:-4.55,maxZ:-3.035},Hl=-2.15,c2=-2.55,h2=-2.55,d2={minX:-1.72,maxX:-.45,minZ:-4.55,maxZ:-2.2},u2=-1.8,f2={minX:-6.65,maxX:-5.12,minZ:-4.55,maxZ:-2.2},p2=-5.04,Ff={minX:-.5,maxX:6.65,minZ:-4.55,maxZ:-2.13},m2=-2.1;function g2(i){return i.x>-.5&&i.x<=6.65&&mi(i,Ff)?{x:i.x,z:m2}:i}function _2(i,t=!1){let{x:e,z:n}=i;return mi({x:e,z:n},jr)?n=Hl:!t&&e>=jr.minX&&e<=jr.maxX&&n>=jr.minZ&&n<c2&&(n=h2),mi({x:e,z:n},d2)&&(e=u2,n=Math.max(n,Hl)),mi({x:e,z:n},f2)&&(e=p2,n=Math.max(n,Hl)),{x:e,z:n}}const Of=[{name:"workshop-north-wall-east",rect:{minX:3.05,maxX:6.65,minZ:-.95,maxZ:.78}},{name:"workshop-north-wall-west",rect:{minX:-.65,maxX:1.75,minZ:-.95,maxZ:.78}},{name:"kitchen-divider-south",rect:{minX:-1.02,maxX:.08,minZ:-.92,maxZ:2.35}},{name:"kitchen-divider-north",rect:{minX:-1.02,maxX:.08,minZ:-4.35,maxZ:-2.28}},{name:"ext-north-wall",rect:{minX:-6.65,maxX:6.65,minZ:-4.55,maxZ:-3.22}},{name:"ext-east-wall",rect:{minX:5.65,maxX:6.85,minZ:-4.35,maxZ:2.35}},{name:"ext-south-wall-west",rect:{minX:-6.95,maxX:2.25,minZ:1.65,maxZ:3.78}},{name:"ext-south-wall-east",rect:{minX:3.55,maxX:6.95,minZ:1.65,maxZ:3.78}}],ti={minX:-6.95,maxX:6.95,minZ:-4.65,maxZ:3.85},v2={minX:-12,maxX:11.8,minZ:-7.5,maxZ:9},x2=[{id:"kitchen-bedroom",a:"kitchen",b:"bedroom",pointA:{x:-1.25,z:-1.65},mid:{x:-.5,z:-1.65},pointB:{x:.32,z:-1.65}},{id:"bedroom-workshop",a:"bedroom",b:"workshop",pointA:{x:2.4,z:-1.32},mid:{x:2.4,z:-.6},pointB:{x:2.4,z:.96}},{id:"kitchen-yard",a:"kitchen",b:"yard",pointA:{x:-5.55,z:-.8},mid:{x:-6.5,z:-.8},pointB:{x:-7.5,z:-.8}},{id:"workshop-yard",a:"workshop",b:"yard",pointA:{x:2.9,z:1.45},mid:{x:2.9,z:2.2},pointB:{x:2.9,z:3.92}}];function mi(i,t){return i.x>=t.minX&&i.x<=t.maxX&&i.z>=t.minZ&&i.z<=t.maxZ}function yu(i,t){return{x:Math.max(t.minX,Math.min(t.maxX,i.x)),z:Math.max(t.minZ,Math.min(t.maxZ,i.z))}}function Jc(i,t,e){for(let n=1;n<16;n++){const s=n/16;if(mi({x:i.x+(t.x-i.x)*s,z:i.z+(t.z-i.z)*s},e))return!0}return!1}function ya(i){return i.x>=-6.5&&i.x<=-.5&&i.z>=-4.2&&i.z<=2.2?"kitchen":i.x>-.5&&i.x<=6.5&&i.z>=-4.2&&i.z<=-.6?"bedroom":i.x>-.5&&i.x<=6.5&&i.z>-.6&&i.z<=2.2?"workshop":"yard"}function Su(i){for(const t of Of)if(mi(i,t.rect))return t.name;return mi(i,jr)?"kitchen-back-furniture":i.x>-.5&&i.x<=6.65&&mi(i,Ff)?"bedroom-back-furniture":null}function Uo(i,t=!1){let e=i.x,n=i.z;for(const s of Of){const r=s.rect;if(e>=r.minX&&e<=r.maxX&&n>=r.minZ&&n<=r.maxZ){const a=Math.abs(e-r.minX),o=Math.abs(r.maxX-e),l=Math.abs(n-r.minZ),c=Math.abs(r.maxZ-n),h=Math.min(a,o,l,c);h===c?n=r.maxZ+.04:h===l?n=r.minZ-.04:h===a?e=r.minX-.04:e=r.maxX+.04}}return g2(_2({x:e,z:n},t))}function bu(i,t=!1){const e=ya(i);if(e!=="yard"){let s=yu(i,l2[e]);if(e==="workshop"&&mi(s,pr)){const r=Math.abs(pr.maxX-s.x);Math.abs(pr.maxZ-s.z)<=r?s.z=pr.maxZ+.06:s.x=pr.maxX+.06}return s=Uo(s,t),{point:s,region:e}}const n=yu(i,v2);if(mi(n,ti)){const s=Math.abs(n.x-ti.minX),r=Math.abs(ti.maxX-n.x),a=Math.abs(n.z-ti.minZ),o=Math.abs(ti.maxZ-n.z),l=Math.min(s,r,a,o);l===s?n.x=ti.minX-.1:l===r?n.x=ti.maxX+.1:l===a?n.z=ti.minZ-.1:n.z=ti.maxZ+.1}return{point:n,region:"yard"}}function M2(i,t){if(!Jc(i,t,ti))return[t];const n=[i,...[{x:-7.5,z:-5.2},{x:7.5,z:-5.2},{x:-7.5,z:4.05},{x:7.5,z:4.05}],t],s=n.length,r=new Array(s).fill(1/0),a=new Array(s).fill(-1),o=new Array(s).fill(!1);r[0]=0;for(let h=0;h<s;h++){let d=-1;for(let f=0;f<s;f++)!o[f]&&(d===-1||r[f]<r[d])&&(d=f);if(d===-1||r[d]===1/0)break;o[d]=!0;for(let f=0;f<s;f++){if(o[f]||d===f||Jc(n[d],n[f],ti))continue;const m=Math.hypot(n[d].x-n[f].x,n[d].z-n[f].z);r[d]+m<r[f]&&(r[f]=r[d]+m,a[f]=d)}}if(a[s-1]===-1)return[t];const l=[];let c=s-1;for(;c!==0&&c!==-1;)l.push(n[c]),c=a[c];return l.reverse()}function Gl(i,t,e,n){if(n==="yard"){i.push(...M2(t,e));return}n==="workshop"&&Jc(t,e,pr)&&i.push({x:1.95,z:1.15}),i.push(e)}function Ji(i,t,e=!1){const n=bu(i,e),s=bu(t,e),r=n.point,a=s.point;if(n.region===s.region){const m=[];return Gl(m,r,a,n.region),m}const o=[{region:n.region,portals:[]}],l=new Set([n.region]);let c=null;for(;o.length>0;){const m=o.shift();for(const _ of x2){let M=null,g=!0;if(_.a===m.region?(M=_.b,g=!0):_.b===m.region&&(M=_.a,g=!1),!M||l.has(M))continue;const p=[...m.portals,{portal:_,forward:g}];if(M===s.region){c=p;break}l.add(M),o.push({region:M,portals:p})}if(c)break}if(!c)return[a];const h=[];let d=r,f=n.region;for(const m of c){const _=m.forward?m.portal.pointA:m.portal.pointB,M=m.forward?m.portal.pointB:m.portal.pointA;Gl(h,d,_,f),h.push(m.portal.mid),h.push(M),d=M,f=m.forward?m.portal.b:m.portal.a}return Gl(h,d,a,f),h}const No={kitchen:{1:{virke:4,ved:3},2:{virke:8,ved:6}},workshop:{1:{virke:5,ved:2},2:{virke:10,ved:4}},bedroom:{1:{virke:4,ved:3},2:{virke:8,ved:5}},yard:{1:{virke:5,ved:2,vatten:2},2:{virke:10,ved:5,vatten:4}}},As=2,Eu="solstorm_hd2d_state_v2";function cn(i){return Math.max(0,Math.min(100,Math.round(i)))}function po(){return{day:1,freeUpgrades:!0,tableMealServed:!1,mealsCookedTotal:0,craftedChairs:0,resources:{ved:10,ravaror:6,vatten:8,virke:6,maltider:2,radioSignal:0},zoneTiers:{kitchen:0,workshop:0,bedroom:0,yard:0},characters:{player:{id:"player",name:"Spelaren",role:"Överlevare · Bas 1",portraitUrl:"../assets/animations/life/player-idle-strip.webp",needs:{hunger:76,energi:84,varme:74,humor:78},skills:{matlagning:{level:1,xp:15,xpToNext:100},snickeri:{level:1,xp:10,xpToNext:100},overlevnad:{level:1,xp:20,xpToNext:100}},equipment:[{id:"knife",name:"Skärkniv",slot:"Verktyg",bonus:"+15% matlagning",icon:"🔪"},{id:"sweater",name:"Ylletröja",slot:"Kläder",bonus:"+12 värme",icon:"🧶"},{id:"pack",name:"Fältryggsäck",slot:"Bärsäck",bonus:"+4 bärkapacitet",icon:"🎒"}]},erik:{id:"erik",name:"Erik",role:"Gårdshjälp · Snickare",portraitUrl:"../assets/animations/life/erik-idle-strip.webp",needs:{hunger:56,energi:76,varme:70,humor:72},skills:{matlagning:{level:1,xp:5,xpToNext:100},snickeri:{level:2,xp:35,xpToNext:140},overlevnad:{level:1,xp:40,xpToNext:100}},equipment:[{id:"belt",name:"Snickarbälte",slot:"Verktyg",bonus:"+15% snickeri",icon:"🔨"},{id:"boots",name:"Gummistövlar",slot:"Skor",bonus:"Tålig på gården",icon:"🥾"}]}}}}class y2{constructor(){ie(this,"state");ie(this,"listeners",new Set);this.state=this.load()}load(){var t,e;try{const n=window.localStorage.getItem(Eu);if(!n)return po();const s=JSON.parse(n),r=po();return{day:typeof s.day=="number"?s.day:r.day,freeUpgrades:typeof s.freeUpgrades=="boolean"?s.freeUpgrades:!0,tableMealServed:typeof s.tableMealServed=="boolean"?s.tableMealServed:!1,mealsCookedTotal:typeof s.mealsCookedTotal=="number"?s.mealsCookedTotal:0,craftedChairs:typeof s.craftedChairs=="number"?Math.max(0,Math.min(As,Math.round(s.craftedChairs))):0,resources:{...r.resources,...s.resources||{}},zoneTiers:{...r.zoneTiers,...s.zoneTiers||{}},characters:{player:(t=s.characters)!=null&&t.player?{...r.characters.player,...s.characters.player}:r.characters.player,erik:(e=s.characters)!=null&&e.erik?{...r.characters.erik,...s.characters.erik}:r.characters.erik}}}catch{return po()}}save(){try{window.localStorage.setItem(Eu,JSON.stringify(this.state))}catch{}for(const t of this.listeners)t()}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}get(){return this.state}reset(){this.state=po(),this.save()}setFreeUpgrades(t){this.state.freeUpgrades=t,this.save()}setTableMealServed(t){this.state.tableMealServed=t,this.save()}setZoneTier(t,e){this.state.zoneTiers[t]=e,this.save()}canAffordUpgrade(t,e){if(this.state.freeUpgrades||e===0)return!0;const n=No[t][e],s=this.state.resources;return s.virke>=n.virke&&s.ved>=n.ved&&s.vatten>=(n.vatten??0)}payUpgradeIfEnabled(t,e){if(this.state.freeUpgrades||e===0)return!0;if(!this.canAffordUpgrade(t,e))return!1;const n=No[t][e];return this.state.resources.virke-=n.virke,this.state.resources.ved-=n.ved,n.vatten&&(this.state.resources.vatten-=n.vatten),this.save(),!0}addXp(t,e,n){const s=this.state.characters[t].skills[e];s.xp+=n;let r=!1;for(;s.xp>=s.xpToNext;)s.xp-=s.xpToNext,s.level+=1,s.xpToNext=Math.round(s.xpToNext*1.38),r=!0;return r}completeMealCook(t){const e=this.state.resources;e.ravaror>0&&(e.ravaror-=1),e.vatten>0&&(e.vatten-=1),e.ved>0&&(e.ved-=1);const n=this.state.characters.player.skills.matlagning.level>=2?1:0,s=(t===0?1:t===1?2:3)+n;e.maltider+=s,this.state.mealsCookedTotal+=1,this.state.tableMealServed=!0;const r=this.state.characters.player.needs;r.varme=cn(r.varme+8),r.humor=cn(r.humor+6),r.energi=cn(r.energi-4);const a=this.addXp("player","matlagning",28);return this.save(),{yieldMeals:s,leveledUp:a}}eatTableMeal(t,e=!0){e&&this.state.resources.maltider>0&&(this.state.resources.maltider-=1),e&&(this.state.tableMealServed=!1);const n=this.state.characters[t].needs,s=n.hunger,r=n.humor;return n.hunger=cn(n.hunger+34),n.humor=cn(n.humor+18),n.energi=cn(n.energi+10),n.varme=cn(n.varme+8),this.save(),{hungerGain:n.hunger-s,humorGain:n.humor-r}}completeWellDraw(t,e){const n=e===2?4:e===1?3:2;this.state.resources.vatten+=n,this.state.characters[t].needs.energi=cn(this.state.characters[t].needs.energi-4);const s=this.addXp(t,"overlevnad",18);return this.save(),{waterGain:n,leveledUp:s}}completeWorkbenchCraft(t,e){const n=this.state.characters.player.equipment.some(l=>l.id==="toolbox"),s=(e===2?4:e===1?3:2)+(n?1:0);this.state.resources.virke+=s,this.state.characters[t].needs.energi=cn(this.state.characters[t].needs.energi-5);const r=this.addXp(t,"snickeri",24);let a=null;const o=this.state.characters.player.equipment;return e>=1&&!n&&(o.push({id:"toolbox",name:"Verktygslåda",slot:"Verktyg",bonus:"+1 Virke vid snickeri",icon:"🧰"}),a="Verktygslåda"),this.save(),{virkeGain:s,leveledUp:r,unlockedGear:a}}completeRadioScan(t){this.state.resources.radioSignal+=1,this.state.characters[t].needs.humor=cn(this.state.characters[t].needs.humor+10);const e=this.addXp(t,"overlevnad",25);return this.save(),{signals:this.state.resources.radioSignal,leveledUp:e}}completeBedRest(t,e){const n=this.state.characters[t].needs;n.energi=cn(n.energi+(e===2?32:e===1?24:18)),n.varme=cn(n.varme+(e===2?14:8)),n.humor=cn(n.humor+8),this.save()}advanceDay(t){this.state.day+=1;const e=this.state.resources,n=this.state.zoneTiers,s=Math.max(1,3-n.kitchen+(t?1:0));e.ved=Math.max(0,e.ved-s),e.vatten=Math.max(0,e.vatten-2),e.maltider>0&&(e.maltider-=1);const r=n.yard===2?4:n.yard===1?2:0,a=n.yard===2?2:1;e.ravaror+=r,e.ved+=a;for(const l of["player","erik"]){const c=this.state.characters[l].needs;c.hunger=cn(c.hunger-14),c.energi=cn(c.energi+10);const h=(n.kitchen+n.bedroom)*3-(t?12:4);c.varme=cn(c.varme+h),c.humor=cn(c.humor+(n.kitchen>=2?4:0)-(c.hunger<30?8:0))}this.save();const o=r>0?" · +"+r+" Råvaror från gården":"";return{summary:"Dag "+this.state.day+" · -"+s+" Ved, -2 Vatten"+o}}getCraftedChairs(){return this.state.craftedChairs}setCraftedChairs(t){const e=Math.max(0,Math.min(As,Math.round(t)));return this.state.craftedChairs=e,this.save(),e}completeChairCraft(t){const e=this.state.craftedChairs,n=Math.min(As,e+1);this.state.craftedChairs=n;const s=24,r=this.addXp(t,"snickeri",s),a=this.state.characters[t].needs;return a.humor=cn(a.humor+6),a.energi=cn(a.energi-3),this.save(),{craftedChairs:n,maxChairs:As,xp:s,leveledUp:r}}getMilestones(){const t=this.state,e=t.zoneTiers,n=t.resources,s=["kitchen","workshop","bedroom","yard"].filter(o=>e[o]===2).length,r=[{id:"m1",title:"Laga första måltiden i köket",done:t.mealsCookedTotal>=1,progressText:Math.min(1,t.mealsCookedTotal)+"/1"},{id:"m2",title:"Uppgradera Köket till T1",done:e.kitchen>=1,progressText:e.kitchen>=1?"Klar":"Bas"},{id:"m3",title:"Samla förråd (10 Vatten & 8 Virke)",done:n.vatten>=10&&n.virke>=8,progressText:n.vatten+"/10 V · "+n.virke+"/8 Vi"},{id:"m4",title:"Lyssna på radion (1 signal)",done:n.radioSignal>=1,progressText:Math.min(1,n.radioSignal)+"/1"},{id:"m5",title:"Bygg ut hela Bondgården (alla 4 rum T2)",done:s===4,progressText:s+"/4 T2"}],a=r.filter(o=>o.done).length;return{milestones:r,readinessPct:Math.round(a/r.length*100)}}}const S2={matlagning:{name:"Matlagning",ico:"🍲"},snickeri:{name:"Snickeri",ico:"🪚"},overlevnad:{name:"Överlevnad",ico:"🧭"}},b2={kitchen:"Köket",workshop:"Verkstaden",bedroom:"Sovrum & Radio",yard:"Gården"};function mo(i,t,e,n){return'<div class="need-row'+(e<35?" need-low":"")+'"><div class="need-head"><span>'+t+" "+i+"</span><strong>"+e+'%</strong></div><div class="bar-track"><div class="bar-fill '+n+'" style="width:'+e+'%"></div></div></div>'}function E2(i){const t=["matlagning","snickeri","overlevnad"].map(n=>{const s=i.skills[n],r=Math.min(100,Math.round(s.xp/Math.max(1,s.xpToNext)*100)),a=S2[n];return'<div class="skill-row"><div class="skill-head"><span>'+a.ico+" "+a.name+'</span><span class="lv-pill">Nivå '+s.level+" · "+s.xp+"/"+s.xpToNext+' XP</span></div><div class="bar-track xp-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></div>'}).join(""),e=i.equipment.map(n=>'<div class="gear-card"><span class="gear-ico">'+n.icon+'</span><div class="gear-meta"><strong>'+n.name+"</strong><span>"+n.slot+" · "+n.bonus+"</span></div></div>").join("");return'<div class="char-hero"><div class="char-portrait" style="background-image:url('+i.portraitUrl+')"></div><div class="char-intro"><h3>'+i.name+"</h3><p>"+i.role+'</p></div></div><section class="sheet-sec"><h4>Behov</h4><div class="needs-grid">'+mo("Hunger","🍲",i.needs.hunger,"fill-hunger")+mo("Energi","⚡",i.needs.energi,"fill-energy")+mo("Värme","🔥",i.needs.varme,"fill-warmth")+mo("Humör","☀",i.needs.humor,"fill-morale")+'</div></section><section class="sheet-sec"><h4>Färdigheter</h4>'+t+'</section><section class="sheet-sec"><h4>Utrustning</h4><div class="gear-grid">'+e+"</div></section>"}class w2{constructor(t,e){ie(this,"activeTab","player");ie(this,"isOpen",!1);ie(this,"resBarEl");ie(this,"dayBadgeEl");ie(this,"modalEl");ie(this,"bodyEl");ie(this,"tabBtns");var n,s;this.store=t,this.cb=e,this.resBarEl=document.getElementById("res-bar"),this.dayBadgeEl=document.getElementById("day-badge"),this.modalEl=document.getElementById("sheet-modal"),this.bodyEl=document.getElementById("sheet-body"),this.tabBtns=document.querySelectorAll(".sheet-tab"),(n=document.getElementById("btn-sheet"))==null||n.addEventListener("click",()=>this.open("player")),(s=document.getElementById("sheet-close"))==null||s.addEventListener("click",()=>this.close()),this.modalEl.addEventListener("click",r=>{r.target===this.modalEl&&this.close()}),this.tabBtns.forEach(r=>{r.addEventListener("click",()=>{const a=r.dataset.tab;a&&this.setTab(a)})}),this.store.subscribe(()=>this.render()),this.render()}open(t="player"){this.isOpen=!0,this.activeTab=t,this.modalEl.classList.remove("hidden"),this.render()}close(){this.isOpen=!1,this.modalEl.classList.add("hidden")}setTab(t){this.activeTab=t,this.render()}isDrawerOpen(){return this.isOpen}render(){var l,c,h;const t=this.store.get(),e=t.resources;this.dayBadgeEl.textContent="Dag "+t.day;const n=t.tableMealServed?'<span class="res-chip res-waiting" title="Mat står på bordet">🍽 På bordet</span>':"";if(this.resBarEl.innerHTML='<span class="res-chip" title="Ved">🪵 <b>'+e.ved+'</b><small>Ved</small></span><span class="res-chip" title="Råvaror">🥕 <b>'+e.ravaror+'</b><small>Råv</small></span><span class="res-chip" title="Vatten">💧 <b>'+e.vatten+'</b><small>Vat</small></span><span class="res-chip" title="Virke">🪚 <b>'+e.virke+'</b><small>Virke</small></span><span class="res-chip" title="Måltider">🍲 <b>'+e.maltider+"</b><small>Mat</small></span>"+n+'<button id="btn-next-day" class="next-day-btn" type="button">+1 Dag</button>',(l=document.getElementById("btn-next-day"))==null||l.addEventListener("click",()=>this.cb.onAdvanceDay()),!this.isOpen)return;if(this.tabBtns.forEach(d=>d.classList.toggle("active",d.dataset.tab===this.activeTab)),this.activeTab==="player"||this.activeTab==="erik"){this.bodyEl.innerHTML=E2(t.characters[this.activeTab]);return}const{milestones:s,readinessPct:r}=this.store.getMilestones(),a=s.map(d=>'<div class="ms-row'+(d.done?" ms-done":"")+'"><span class="ms-check">'+(d.done?"✓":"○")+'</span><span class="ms-title">'+d.title+'</span><span class="ms-prog">'+d.progressText+"</span></div>").join(""),o=["kitchen","workshop","bedroom","yard"].map(d=>{const f=t.zoneTiers[d],m=f===0?"Bas":"T"+f,_=No[d][1],M=No[d][2],g=f===2?"Fullt utbyggd (T2)":(()=>{const p=f===0?_:M,R=p.vatten?", "+p.vatten+" Vatten":"";return"Nästa (T"+(f+1)+"): "+p.virke+" Virke, "+p.ved+" Ved"+R})();return'<div class="cost-row"><div><strong>'+b2[d]+'</strong> <span class="tier-tag">'+m+'</span><div class="cost-sub">'+g+'</div></div><span class="free-badge">'+(t.freeUpgrades?"Gratis i testläge":"Kostnad aktiv")+"</span></div>"}).join("");this.bodyEl.innerHTML='<div class="base-banner"><div><strong>Bas 1: Bondgården</strong><span>1 / 9 baser · Radiosignaler: '+e.radioSignal+'</span></div><span class="free-badge big">'+(t.freeUpgrades?"Gratis i testläge":"Betalningsläge")+'</span></div><section class="sheet-sec"><div class="need-head"><span>Bas-beredskap</span><strong>'+r+'%</strong></div><div class="bar-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></section><section class="sheet-sec"><h4>Milstolpar</h4>'+a+'</section><section class="sheet-sec"><h4>Planerade uppgraderingskostnader</h4>'+o+'</section><div class="sheet-footer"><label class="free-toggle"><input id="chk-free-upg" type="checkbox" '+(t.freeUpgrades?"checked":"")+' /> Gratis uppgraderingar (testläge)</label><button id="btn-reset-save" class="reset-btn" type="button">Nollställ</button></div>',(c=document.getElementById("chk-free-upg"))==null||c.addEventListener("change",d=>{this.store.setFreeUpgrades(d.target.checked)}),(h=document.getElementById("btn-reset-save"))==null||h.addEventListener("click",()=>this.cb.onResetState())}}class T2{constructor(t,e){ie(this,"root");ie(this,"selected","wood");ie(this,"visible",!1);ie(this,"chairBtn");const n=document.createElement("div");n.id="craft-picker",n.className="craft-picker hidden",n.setAttribute("role","toolbar"),n.setAttribute("aria-label","Välj vad du vill tillverka");const s=document.createElement("span");s.className="craft-picker-title",s.textContent="Tillverka",n.appendChild(s);for(const a of r2){const o=gr[a],l=document.createElement("button");l.type="button",l.className="craft-cat-btn"+(a===this.selected?" active":""),l.dataset.craft=a,l.title=o.label+" · "+o.benchPropHint,l.setAttribute("aria-label",o.label),l.innerHTML='<span class="craft-cat-ico">'+o.icon+'</span><span class="craft-cat-lbl">'+o.shortLabel+"</span>",l.addEventListener("click",c=>{c.stopPropagation(),t(a)}),n.appendChild(l)}const r=document.createElement("button");r.type="button",r.id="craft-chair-btn",r.className="craft-cat-btn craft-chair-btn",r.dataset.action="craft-chair",r.title="Snickra en köksstol som placeras framför köksbordet (Gratis i testläge)",r.setAttribute("aria-label","Snickra stol"),r.innerHTML='<span class="craft-cat-ico">🪑</span><span class="craft-cat-lbl">Snickra stol</span><span class="craft-chair-badge">Gratis · 0/2</span>',r.addEventListener("click",a=>{a.stopPropagation(),e&&e()}),n.appendChild(r),this.chairBtn=r;for(const a of["pointerdown","pointerup","click"])n.addEventListener(a,o=>o.stopPropagation());document.getElementById("app").appendChild(n),this.root=n}setChairProgress(t,e,n=!1){const s=this.chairBtn.querySelector(".craft-chair-badge"),r=t>=e;s&&(s.textContent=r?t+"/"+e+" Klar":"Gratis · "+t+"/"+e),this.chairBtn.classList.toggle("done",r),this.chairBtn.classList.toggle("active",n&&!r)}setSelected(t){this.selected=t,this.root.querySelectorAll(".craft-cat-btn[data-craft]").forEach(e=>{const n=e.dataset.craft===t;e.classList.toggle("active",n),e.setAttribute("aria-pressed",n?"true":"false")})}getSelected(){return this.selected}setVisible(t){t!==this.visible&&(this.visible=t,this.root.classList.toggle("hidden",!t))}isVisible(){return this.visible}}const rs="../assets/animations/",Oi=document.getElementById("scene"),Bi=new qx({canvas:Oi,antialias:!0,powerPreference:"high-performance"});Bi.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Bi.setSize(window.innerWidth,window.innerHeight);Bi.outputColorSpace=je;Bi.toneMapping=Fu;Bi.toneMappingExposure=1.06;Bi.shadowMap.enabled=!0;Bi.shadowMap.type=Uu;const hn=new mm,Bf=new Kt("#d8cdb8"),A2=new Kt("#cfdbe3"),R2=new Kt("#121b2a");hn.background=Bf.clone();hn.fog=new hh("#d8cdb8",.014);const Un=new kn(34,window.innerWidth/window.innerHeight,.5,95),zf=new sg(16774366,7037e3,.92);hn.add(zf);const Vn=new lg(16770749,1.55);Vn.position.set(14,21,12);Vn.castShadow=!0;Vn.shadow.mapSize.set(1024,1024);Vn.shadow.camera.left=-18;Vn.shadow.camera.right=18;Vn.shadow.camera.top=16;Vn.shadow.camera.bottom=-16;Vn.shadow.camera.near=2;Vn.shadow.camera.far=52;Vn.shadow.bias=-8e-4;hn.add(Vn);const Ir=new ig,Go=Zx(),we=s2(Go,Ir);hn.add(we.root);const Ie=new o2;for(const i of we.anchors)Ie.register(i);hn.add(Ie.fxGroup);const wu=new Set(["idle","walk","sleep","chop","cook","carry","carry_slow","carry_box","place_box","eat","craft","radio","craft_wood","craft_electronics","craft_textile","craft_items"]),Tu=new Set(["idle","walk","eat","craft"]),$t=new ma(Ir,{idle:{url:rs+"life/player-idle-strip.webp",frames:6,fps:4.5},walk:{url:rs+"life/player-walk-strip.webp",frames:6,fps:8},chop:{url:"./sprites/player-chop-strip.webp",frames:4,fps:6.5},cook:{url:"./sprites/player-stove-strip.webp",frames:4,fps:4.8},carry:{url:"./sprites/player-carry-strip.webp",frames:4,fps:7.5},carry_slow:{url:"./sprites/player-carry-strip.webp",frames:4,fps:5.4},carry_box:{url:"./sprites/player-carry-box-strip.webp",frames:8,fps:6.5},place_box:{url:"./sprites/player-place-box-strip.webp",frames:6,fps:3.6,loop:!1},eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6},craft:{url:"./sprites/player-workshop-strip.webp",frames:4,fps:5.5},...$x,radio:{url:"./sprites/player-radio-strip.webp",frames:4,fps:4.2},sleep:{url:"./sprites/player-sleep-strip.webp",frames:4,fps:1.6}},"idle",1.88,Go.contactShadow,.54);$t.group.position.set(-3.1,.28,-1.35);hn.add($t.group);const ce=new ma(Ir,{idle:{url:rs+"life/erik-idle-strip.webp",frames:6,fps:4.5},walk:{url:rs+"life/erik-walk-strip.webp",frames:6,fps:8},eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8},craft:{url:"./sprites/erik-workshop-strip.webp",frames:4,fps:5.5}},"idle",1.92,Go.contactShadow,.54);ce.group.position.set(1.2,0,5.2);hn.add(ce.group);const Ci=new ma(Ir,{idle:{url:rs+"life/cat-tabby-idle-strip.webp",frames:6,fps:3.5},walk:{url:rs+"life/cat-tabby-roam-strip.webp",frames:8,fps:8}},"idle",.86,Go.contactShadow,.28);Ci.group.position.set(2.4,.28,-1.8);hn.add(Ci.group);const ji=new Tf(Ir,{...Kx,portraitUrl:rs+"life/player-idle-strip.webp"}),Qi=new Tf(Ir,{...Jx,portraitUrl:rs+"life/erik-idle-strip.webp"});hn.add(ji.group);hn.add(Qi.group);function C2(){var s,r,a,o;const i=ui;if(ji.group.visible=i,Qi.group.visible=i,(s=$t.setBodyVisible)==null||s.call($t,!i),(r=ce.setBodyVisible)==null||r.call(ce,!i),we.setSeatedBodiesHidden(i),!i)return;const t=we.getSeatedPositions(),e=t.player??{x:$t.group.position.x,z:$t.group.position.z},n=t.erik??{x:ce.group.position.x,z:ce.group.position.z};ji.placeAt(e.x,e.z,.28),Qi.placeAt(n.x,n.z,.28),ji.setFacingLeft(((a=$t.getFlipX)==null?void 0:a.call($t))??!1),Qi.setFacingLeft(((o=ce.getFlipX)==null?void 0:o.call(ce))??!1),ji.update(Un),Qi.update(Un)}const Ni=new At(new Ma(.18,.34,24),new He({color:16770227,transparent:!0,opacity:0,side:En,depthWrite:!1}));Ni.rotation.x=-Math.PI/2;Ni.visible=!1;hn.add(Ni);let Qr=99;function P2(i,t,e){Ni.position.set(i,t+.04,e),Ni.scale.setScalar(.5),Ni.visible=!0,Qr=0}const bo=[],L2=new hi(.12,0);function kf(i){const t=[16768931,15906155,16774624,14187594];for(let e=0;e<16;e++){const n=new At(L2,new He({color:t[e%t.length],transparent:!0,opacity:.9})),s=e/16*Math.PI*2+Math.random()*.4,r=1.4+Math.random()*2.1;n.position.copy(i).add(new I((Math.random()-.5)*1.6,.2,(Math.random()-.5)*1.6)),hn.add(n),bo.push({mesh:n,vel:new I(Math.cos(s)*r,1.8+Math.random()*1.8,Math.sin(s)*r),life:0,maxLife:.65+Math.random()*.35})}}const Vo=260,Eo=new Float32Array(Vo*3),Hf=new Float32Array(Vo);for(let i=0;i<Vo;i++)Eo[i*3]=(Math.random()-.5)*32,Eo[i*3+1]=Math.random()*14,Eo[i*3+2]=(Math.random()-.5)*28,Hf[i]=1.1+Math.random()*1.3;const Eh=new rn;Eh.setAttribute("position",new Fn(Eo,3));const wh=new Xc(Eh,new Lo({color:16251903,size:.22,transparent:!0,opacity:.85,depthWrite:!1}));wh.visible=!1;hn.add(wh);let bs=!1,$n=!1,ui=!1,Vl=!1,Dn=0,Wl=0;const Ge=new y2,_r=Ge.get(),Ce={kitchen:_r.zoneTiers.kitchen,workshop:_r.zoneTiers.workshop,bedroom:_r.zoneTiers.bedroom,yard:_r.zoneTiers.yard},jc=["Base","T1","T2"],D2={kitchen:"Kitchen",workshop:"Workshop",bedroom:"Bedroom & Radio",yard:"Yard"},Xl=document.getElementById("toast"),Gf=document.getElementById("hint"),ta=document.getElementById("btn-action");let Au=0;function Ue(i){Xl.textContent=i,Xl.classList.add("show"),Gf.classList.add("faded"),window.clearTimeout(Au),Au=window.setTimeout(()=>Xl.classList.remove("show"),2e3)}function Vf(){document.querySelectorAll(".upg-btn").forEach(i=>{const t=i.dataset.zone,e=Ce[t];we.setZoneTier(t,e),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=jc[e])})}const Wo=new w2(Ge,{onAdvanceDay:()=>{const{summary:i}=Ge.advanceDay($n);Ue(i)},onResetState:()=>{Ge.reset();const i=Ge.get();for(const t of["kitchen","workshop","bedroom","yard"])Ce[t]=i.zoneTiers[t];Pi=!1,fi=!1,we.setMealServed(!1),Ur(),Vf(),Ue("Testdata nollställd (Dag 1)")}}),ra=new T2(i=>{Ph(i)},()=>{Xf()});function Ur(i){const t=Ge.getCraftedChairs();we.setCraftedChairs(t);const e=i!==void 0?i:en==="craft_chair";ra.setChairProgress(t,As,e)}Vf();we.setMealServed(_r.tableMealServed);Ur(!1);document.querySelectorAll(".upg-btn").forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.zone,e=(Ce[t]+1)%3;if(!Ge.payUpgradeIfEnabled(t,e)){Ue("För lite resurser (slå på Gratis i testläge i Bas-fliken)");return}Ce[t]=e,Ge.setZoneTier(t,e),we.setZoneTier(t,e),vt&&vt.zone===t&&e<vt.minTier&&(Ie.releaseByOccupant("player"),vt=null,$t.setAnim("idle")),Be&&Be.zone===t&&e<Be.minTier&&(Be=null),de&&de.zone===t&&e<de.minTier&&(Ie.releaseByOccupant("erik"),de=null,ce.setAnim("idle")),ze&&ze.zone===t&&e<ze.minTier&&(ze=null),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=jc[e]),kf(we.zoneCenters[t]),Ue(`${D2[t]} → ${jc[e]}`)})});const Yl=document.getElementById("btn-night"),ql=document.getElementById("btn-snow"),Zl=document.getElementById("btn-cam");Yl.addEventListener("click",()=>{bs=!bs,Yl.setAttribute("aria-pressed",String(bs)),Yl.innerHTML=bs?'<span class="ico">☾</span><span class="lbl">Night</span>':'<span class="ico">☀</span><span class="lbl">Day</span>',Ue(bs?"Night · Warm lanterns lit":"Swedish afternoon sun")});ql.addEventListener("click",()=>{$n=!$n,ql.setAttribute("aria-pressed",String($n)),ql.innerHTML=$n?'<span class="ico">❄</span><span class="lbl">Winter</span>':'<span class="ico">❄</span><span class="lbl">Summer</span>',we.setSnow($n),wh.visible=$n,Ue($n?"Winter snow settled":"Summer meadow restored")});Zl.addEventListener("click",()=>{ui=!ui,Zl.setAttribute("aria-pressed",String(ui)),Zl.innerHTML=ui?'<span class="ico">◎</span><span class="lbl">Tactical</span>':'<span class="ico">⌂</span><span class="lbl">Base Cam</span>',we.tacticalGroup.visible=ui,Ue(ui?"Tactical Cam · Sight cone & cover":"Base Cam · 2.5D cutaway")});let Ri=[],Be=null,vt=null;const Ru=3.6;let vn="none",Es=0,Pi=_r.tableMealServed,fi=!1,Rs=0;const I2=2.8;let en="none",Cs=0,ei="wood",$l="wood",$r=0;const Fo=[{x:1.4,z:5.2},{x:-2.2,z:4.5},{x:6.2,z:4.6},{x:-4.2,z:4.2}],U2=["workbench","well","utekok"],N2=.72,F2=2.5;let Zn=[],ze=null,de=null,qi=1.6,yr=0;function Th(i){((de==null?void 0:de.id)===i||(ze==null?void 0:ze.id)===i)&&(Ie.releaseByOccupant("erik"),de=null,ze=null,yr=(yr+1)%Fo.length,Zn=Ji({x:ce.group.position.x,z:ce.group.position.z},Fo[yr]),qi=2.6)}function Ah(i){return i==="table_seat_front_left"?Ge.getCraftedChairs()>=1:i==="table_seat_front_right"?Ge.getCraftedChairs()>=2:!0}function Rh(i,t){let e=null,n=1/0;for(const s of Uf){if(!Ah(s))continue;const r=Ie.get(s);if(!r)continue;const a=t!=="player"&&((vt==null?void 0:vt.id)===s||(Be==null?void 0:Be.id)===s),o=t!=="erik"&&((de==null?void 0:de.id)===s||(ze==null?void 0:ze.id)===s);if(a||o)continue;const l=Math.hypot(i.x-r.standPos.x,i.z-r.standPos.z);l<n&&(n=l,e=r)}return e}function O2(){return bn(de==null?void 0:de.id)||bn(ze==null?void 0:ze.id)}function B2(){const i=Rh({x:ce.group.position.x,z:ce.group.position.z},"erik");i&&(Ie.releaseByOccupant("erik"),de=null,ze=i,Zn=Ji({x:ce.group.position.x,z:ce.group.position.z},i.standPos))}function Wf(){if(Ge.get().tableMealServed||Pi)return Ue("Mat står redan på bordet — ät upp den först!"),!1;const i=Ie.get("counter");return i?(vn="chop",Es=0,Gn(i.standPos,i,!0),Ue("Går till bänken för att laga mat..."),!0):!1}function Ch(i){ei=i,ra.setSelected(i)}function Ph(i){i&&Nf(i)&&Ch(i);const t=Ie.get("workbench");return t?Ce[t.zone]<t.minTier?(Gn(t.standPos,null),Ue(t.coldMessage),!1):(en="craft",Cs=0,Gn(t.standPos,t,!1,!0),Ur(),Ue(gr[ei].startToast),!0):!1}function Xf(){if(Ge.getCraftedChairs()>=As)return Ue("Köksbordet har redan 2 snickrade stolar framför bordet (2/2)"),!1;const i=Ie.get("workbench");return i?Ce[i.zone]<i.minTier?(Gn(i.standPos,null),Ue("Uppgradera Verkstad till T1 (gratis) för att snickra stolar"),!1):(Ch("wood"),en="craft_chair",Cs=0,Gn(i.standPos,i,!1,!0),Ur(),Ue("Går till arbetsbänken för att snickra en köksstol (Gratis)..."),!0):!1}function Lh(){return Pi||Ge.get().tableMealServed}function z2(i){if(!Lh())return!1;if(fi&&(!i||(vt==null?void 0:vt.id)===i||(Be==null?void 0:Be.id)===i))return!0;let t=null;if(i&&bn(i)&&Ah(i)&&(t=Ie.get(i)??null),t||(t=Rh({x:$t.group.position.x,z:$t.group.position.z},"player")),!t){if(t=Ie.get("table_seat_left")??null,!t)return!1;Th(t.id)}return Gn(t.standPos,t),fi=!0,Rs=0,Ue("Sätter sig och äter varm gryta"),!0}function k2(){if(fi=!1,Rs=0,Lh()){const i=O2();Ge.eatTableMeal("player",!i),i||(Pi=!1,we.setMealServed(!1)),Ue("Mätt & varm (+Hunger, +Energi)")}Ie.releaseByOccupant("player"),vt=null,$t.setAnim("idle")}function Gn(i,t=null,e=!1,n=!1){fi=!1,Rs=0,e||(vn="none",Es=0),n||(en="none",Cs=0),Ie.releaseByOccupant("player"),vt=null,Be=t,t&&Th(t.id);const s=(t==null?void 0:t.id)==="counter"||(t==null?void 0:t.id)==="stove";Ri=Ji({x:$t.group.position.x,z:$t.group.position.z},i,s);const r=ya(i)==="yard"?0:.28;P2(i.x,r,i.z),Gf.classList.add("faded")}function Dh(i){if(i==="counter"||i==="stove")return Wf();if(i==="workbench")return Ph();if(bn(i)&&!Ah(i))return Ue("Snickra en stol vid arbetsbänken först"),!1;if((i==="table_serve"||bn(i))&&Lh())return z2(bn(i)?i:void 0);const t=Ie.get(i);return t?Ce[t.zone]<t.minTier?(Gn(t.standPos,null),Ue(t.coldMessage),!1):(Gn(t.standPos,t),Ue(`Walking to ${t.label}`),!0):!1}let ni=null;ta.addEventListener("click",()=>{ni&&Dh(ni.id)});const Cu=[{x:-3.2,z:-.7},{x:4.1,z:-1.7},{x:1.8,z:.8},{x:-1.4,z:3.9}];let Kl=[],Jl=1.6,jl=0;function Pu(){const i=(vt==null?void 0:vt.id)??(Be==null?void 0:Be.id);return i==="counter"||i==="stove"}function Ql(i,t,e,n,s=!1){if(t.length===0)return!1;const r=t[0],a=r.x-i.group.position.x,o=r.z-i.group.position.z,l=Math.hypot(a,o);Math.abs(a)>.04&&i.setFlipX(a<0),l<=e*n+.04?(i.group.position.x=r.x,i.group.position.z=r.z,t.shift()):(i.group.position.x+=a/l*e*n,i.group.position.z+=o/l*e*n);const c=Uo({x:i.group.position.x,z:i.group.position.z},s);i.group.position.x=c.x,i.group.position.z=c.z;const h=ya(c)==="yard"?0:.28;return i.group.position.y+=(h-i.group.position.y)*Math.min(1,n*12),t.length>0}const Ii=new I(0,.4,.3);let Cr=window.innerWidth<520?1.38:.96;function Qc(){Ii.x=Math.max(-7.5,Math.min(7.5,Ii.x)),Ii.z=Math.max(-5,Math.min(6.5,Ii.z)),Cr=Math.max(.68,Math.min(1.9,Cr))}function Yf(i){Wl+=((ui?1:0)-Wl)*Math.min(1,i*5.5);const e=new I(0,14.5,16.5),n=new I(0,22,6.2),s=e.lerp(n,Wl).multiplyScalar(Cr);Un.position.copy(Ii).add(s),Un.lookAt(Ii.x,.2,Ii.z)}const tc=new hg,ec=new zt,ai=new Map;let Ls=null,Ps=null,ga=!1,Sr=0;function H2(i,t){const e=Oi.getBoundingClientRect();ec.x=(i-e.left)/e.width*2-1,ec.y=-((t-e.top)/e.height)*2+1,tc.setFromCamera(ec,Un);const n=[];for(const a of Ie.all())for(const o of a.hitMeshes){let l=!0,c=o;for(;c;){if(!c.visible){l=!1;break}c=c.parent}l&&n.push(o)}const s=tc.intersectObjects(n,!1);if(s.length>0){const a=s[0].object.userData.station;if(Ie.get(a)){Dh(a);return}}const r=tc.intersectObjects(we.walkableMeshes,!1);if(r.length>0){const a=r[0].point;Gn({x:a.x,z:a.z},null)}}Oi.addEventListener("pointerdown",i=>{if(!Wo.isDrawerOpen()){if(Oi.setPointerCapture(i.pointerId),ai.set(i.pointerId,{x:i.clientX,y:i.clientY}),ai.size===1)Ls={x:i.clientX,y:i.clientY},Ps={x:i.clientX,y:i.clientY},ga=!1;else if(ai.size===2){const t=[...ai.values()];Sr=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y),ga=!0}}});Oi.addEventListener("pointermove",i=>{if(ai.has(i.pointerId)){if(ai.set(i.pointerId,{x:i.clientX,y:i.clientY}),ai.size===2){const t=[...ai.values()],e=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y);Sr>0&&(Cr*=Sr/Math.max(10,e),Qc()),Sr=e;return}if(Ls&&Ps){if(Math.hypot(i.clientX-Ls.x,i.clientY-Ls.y)>9&&(ga=!0),ga){const e=i.clientX-Ps.x,n=i.clientY-Ps.y,s=.024*Cr;Ii.x-=e*s,Ii.z-=n*s,Qc()}Ps={x:i.clientX,y:i.clientY}}}});Oi.addEventListener("pointerup",i=>{ai.delete(i.pointerId),ai.size===0&&(!ga&&Ls&&H2(i.clientX,i.clientY),Ls=null,Ps=null,Sr=0)});Oi.addEventListener("pointercancel",i=>{ai.delete(i.pointerId),Ls=null,Ps=null,Sr=0});Oi.addEventListener("wheel",i=>{i.preventDefault(),Cr*=i.deltaY>0?1.07:.93,Qc()},{passive:!1});window.addEventListener("resize",()=>{Un.aspect=window.innerWidth/window.innerHeight,Un.updateProjectionMatrix(),Bi.setSize(window.innerWidth,window.innerHeight)});const G2={0:new Kt(11708828),1:new Kt(14143166),2:new Kt(15590095)},V2={0:new Kt(4871531),1:new Kt(6581373),2:new Kt(8156786)},W2=new Kt(16578282),X2=new Kt(14542576),Y2=new Kt(6190745),q2=new Kt(16754773),Z2=new Kt(16743994),nc=new Kt,Lu=new Kt;function qf(i,t,e){const n=ya({x:i,z:t});if(n==="yard")nc.copy($n?X2:W2).lerp(Y2,Dn);else{const a=Ce[n];nc.copy(G2[a]).lerp(V2[a],Dn)}let s=0,r=!1;for(const a of we.warmLights){if(a.light.intensity<=.05||a.light.parent&&!a.light.parent.visible||a.zone==="yard"!==(n==="yard"))continue;const l=i-a.light.position.x,c=t-a.light.position.z,h=l*l+c*c,d=Math.max(3.2,a.light.distance*.85);if(h<d*d){const f=Math.sqrt(h),_=Math.pow(1-f/d,1.5)*Math.min(1,a.light.intensity/3);a.zone==="kitchen"&&Ce.kitchen===0&&_>s&&(r=!0),s=Math.min(.78,s+_*(.42+Dn*.36))}}if(e.copy(nc),s>.01){const a=r?Z2:q2;e.lerp(a,s*.55),e.r=Math.min(1.08,e.r+s*.22),e.g=Math.min(1.02,e.g+s*.13),e.b=Math.min(.96,e.b+s*.04)}return n==="yard"?Zi.lerp(.78,.42,Dn):Zi.lerp(.72,.48,Dn)}function $2(i,t){return qf(i.x,i.z,t)}function ic(i,t){const e=qf(i.group.position.x,i.group.position.z,Lu);i.setLighting(Lu,e,t)}let Du=performance.now(),_s=0;const sc=new Kt;function Zf(i){var O,D;requestAnimationFrame(Zf);const t=Math.min(.05,(i-Du)/1e3);Du=i,_s+=t,Yf(t),Dn+=((bs?1:0)-Dn)*Math.min(1,t*3.8);const n=$n?A2:Bf;sc.copy(n).lerp(R2,Dn),hn.background.copy(sc),hn.fog.color.copy(sc),Vn.intensity=Zi.lerp($n?1.45:1.55,.14,Dn),Vn.color.setRGB(Zi.lerp(1,.48,Dn),Zi.lerp(.9,.58,Dn),Zi.lerp(.75,.85,Dn)),zf.intensity=Zi.lerp(.92,.21,Dn),we.setNight(Dn);const s=Ie.getActiveStationIds();we.setActiveStations(s);const r=s.has("stove"),a=s.has("workbench"),o=s.has("utekok");for(const T of we.warmLights){const w=(!T.light.parent||T.light.parent.visible)&&Ce[T.zone]>=T.minTier,b=1+Math.sin(_s*7.5+T.light.position.x*2)*T.flicker*.25+Math.sin(_s*13.2)*T.flicker*.12,F=T.zone==="kitchen"?Ce.kitchen===0?.48:Ce.kitchen===1?.54:.6:T.zone==="workshop"&&a?.55:.18,Z=Zi.lerp(F,1.35,Dn);let X=1;T.zone==="kitchen"&&r&&(X=Ce.kitchen===0?1.48:1.25),T.zone==="workshop"&&a&&(X=1.38),T.zone==="yard"&&o&&T.light.position.x<-5&&(X=1.32),T.light.intensity=w?T.baseIntensity*Z*b*X:0}const l=en==="carry_store";if(Ql($t,Ri,l?Ru*N2:Ru,t,Pu()))$t.setAnim(l?"carry_box":vn==="carry_serve"?"carry":"walk");else if(Be)if(Ce[Be.zone]>=Be.minTier)if(Th(Be.id),Ie.reserve(Be.id,"player"),vt=Be,Be=null,$t.setFlipX(Mu(vt)),$t.setAnim(fo(vt.verb,wu,{tier:Ce[vt.zone],anchor:vt,craftCategory:ei})),Ue(vt.id==="workbench"?en==="craft_chair"?"Snickrar en ny köksstol vid arbetsbänken...":gr[ei].workToast:vt.activeToast(Ce[vt.zone])),vn==="chop"&&vt.id==="counter")Es=3.4;else if(vn==="cook"&&vt.id==="stove")Es=3.8;else if(fi&&bn(vt.id))Rs=I2,$t.setAnim("eat");else if(vn==="carry_serve"&&vt.id==="table_serve"){const T=Ge.completeMealCook(Ce.kitchen);Pi=!0,we.setMealServed(!0);const P=T.leveledUp?" · Matlagning NIVA UPP!":"";Ue(`Mat serverad! +${T.yieldMeals} Måltid (+28 XP)${P}`),B2(),vn="served_pause",Es=1.1}else if((en==="craft"||en==="craft_chair")&&vt.id==="workbench")Cs=en==="craft_chair"?3.2:3.6;else if(en==="carry_store"&&vt.id==="hall_storage"){const T=Ge.completeWorkbenchCraft("player",Ce.workshop);we.setCraftStored(!1),$t.setAnim("place_box");const P=T.unlockedGear?` · Ny: ${T.unlockedGear}!`:"";Ue(`${gr[ei].doneToast} +${T.virkeGain} Virke (+${gr[ei].xp} XP)${P}`),en="stored_pause",Cs=F2}else(vt.id==="well"||vt.id==="radio"||vt.id==="bed"||vt.id==="utekok")&&($r=2.8);else Ue(Be.coldMessage),Be=null,vt=null,vn="none",$t.setAnim("idle");else if(vt)if(Ce[vt.zone]>=vt.minTier){if(en==="stored_pause"&&vt.id==="hall_storage"?$t.setAnim("place_box"):$t.setAnim(fi&&bn(vt.id)?"eat":fo(vt.verb,wu,{tier:Ce[vt.zone],anchor:vt,craftCategory:ei})),fi&&bn(vt.id)&&(Rs-=t,Rs<=0&&k2()),$r>0&&($r-=t,$r<=0&&vt)){const T=vt.id;if(T==="workbench"){const P=Ge.completeWorkbenchCraft("player",Ce.workshop),w=P.unlockedGear?` · Ny: ${P.unlockedGear}!`:"";Ue(`+${P.virkeGain} Virke (+24 Snickeri XP)${w}`)}else if(T==="well"){const P=Ge.completeWellDraw("player",Ce.yard);Ue(`+${P.waterGain} Vatten (+18 Överlevnad XP)`)}else if(T==="radio"){const P=Ge.completeRadioScan("player");Ue(`Radiosignal #${P.signals} mottagen! (+25 Överlevnad XP)`)}else if(T==="bed")Ge.completeBedRest("player",Ce.bedroom),Ue("Utvilad! +Energi & +Värme");else if(T==="utekok"){const P=Ge.completeMealCook(Ce.yard);Ue(`Utekök klart! +${P.yieldMeals} Måltider (+28 XP)`)}$r=4.2}if(vn!=="none"&&(Es-=t,Es<=0))if(vn==="chop"){const T=Ie.get("stove");T&&(vn="cook",Gn(T.standPos,T,!0))}else if(vn==="cook"){const T=Ie.get("table_serve");T&&(vn="carry_serve",Gn(T.standPos,T,!0),Ue("Carrying hot stew to the kitchen table..."))}else vn==="served_pause"&&(Ie.releaseByOccupant("player"),vt=null,vn="none",$t.setAnim("idle"));if(en!=="none"&&(Cs-=t,Cs<=0))if(en==="craft"){const T=Ie.get("hall_storage");T&&(en="carry_store",Gn(T.standPos,T,!1,!0),Ue(gr[ei].carryToast))}else if(en==="craft_chair"){const T=Ge.completeChairCraft("player");en="none",Ie.releaseByOccupant("player"),vt=null,$t.setAnim("idle"),Ur();const P=T.craftedChairs===1?"table_seat_front_left":"table_seat_front_right",w=we.getSeatSurface(P);w&&kf(new I(w.seatCenter.x,w.seatTopY+.35,w.seatCenter.z));const b=T.leveledUp?" · Snickeri NIVÅ UPP!":"";Ue("Ny köksstol placerad framför bordet! ("+T.craftedChairs+"/"+T.maxChairs+" · +"+T.xp+" XP)"+b)}else en==="stored_pause"&&(we.setCraftStored(!0),Ie.releaseByOccupant("player"),vt=null,en="none",$t.setAnim("idle"))}else Ie.releaseByOccupant("player"),vt=null,vn="none",$t.setAnim("idle");else $t.setAnim("idle");{const T=Ie.get("workbench"),P=!!T&&Ce[T.zone]>=T.minTier,w=(vt==null?void 0:vt.id)==="workbench"||(Be==null?void 0:Be.id)==="workbench",b=(de==null?void 0:de.id)==="workbench",F=(ni==null?void 0:ni.id)==="workbench",Z=en==="craft"||en==="craft_chair",X=P&&!Wo.isDrawerOpen()&&(F||w||Z);ra.setVisible(X),ra.setChairProgress(Ge.getCraftedChairs(),As,en==="craft_chair");const nt=w||Z?ei:b?$l:ei,lt=(vt==null?void 0:vt.id)==="workbench"||(de==null?void 0:de.id)==="workbench";we.setCraftCategoryProps(nt,P&&lt),we.setWorkbenchCrafting(P&&lt),Ie.setCraftCategory(nt)}let h=null,d=2.45;for(const T of Ie.all()){if(bn(T.id)||T.id==="table_serve"||Ce[T.zone]<T.minTier)continue;const P=Math.hypot($t.group.position.x-T.standPos.x,$t.group.position.z-T.standPos.z);P<d&&(d=P,h=T)}if(ni=h,ni&&!vt?((ni.id==="counter"||ni.id==="stove")&&(Ge.get().tableMealServed||Pi)?ta.textContent="Mat står på bordet":ta.textContent=ni.actionLabel(Ce[ni.zone]),ta.classList.remove("hidden")):ta.classList.add("hidden"),Zn.length>0){const T=bn(ze==null?void 0:ze.id)?2.85:1.85;Ql(ce,Zn,T,t),ce.setAnim("walk")}else if(ze)if(bn(ze.id)&&((vt==null?void 0:vt.id)===ze.id||(Be==null?void 0:Be.id)===ze.id)){const T=Rh({x:ce.group.position.x,z:ce.group.position.z},"erik");T?(ze=T,Zn=Ji({x:ce.group.position.x,z:ce.group.position.z},T.standPos)):(ze=null,qi=1.5)}else Ce[ze.zone]>=ze.minTier&&Ie.reserve(ze.id,"erik")?(de=ze,ze=null,ce.setFlipX(Mu(de)),ce.setAnim(fo(de.verb,Tu,{tier:Ce[de.zone],anchor:de,craftCategory:$l})),bn(de.id)?(qi=9.5,Ue("Erik sat down to enjoy the warm stew!")):qi=5.5+Math.random()*2.5):(ze=null,qi=1.2);else if(ce.setAnim(de?fo(de.verb,Tu,{tier:Ce[de.zone],anchor:de,craftCategory:$l}):"idle"),qi-=t,qi<=0){if(de){if(bn(de.id)&&(Pi||Ge.get().tableMealServed)){const P=fi||bn(vt==null?void 0:vt.id)||bn(Be==null?void 0:Be.id),w=Ge.eatTableMeal("erik",!P);P||(Pi=!1,we.setMealServed(!1)),Ue(`Erik åt upp grytan! +${w.hungerGain} Hunger, +${w.humorGain} Humör`)}else if(de.id==="workbench"){const P=Ge.completeWorkbenchCraft("erik",Ce.workshop);Ue(`Erik snickrade: +${P.virkeGain} Virke`)}else if(de.id==="well"){const P=Ge.completeWellDraw("erik",Ce.yard);Ue(`Erik hämtade vatten: +${P.waterGain} Vatten`)}Ie.releaseByOccupant("erik"),de=null}const T=Math.random()<.72?Ie.pickNpcAnchor("erik",Ce,U2):null;T?(ze=T,Zn=Ji({x:ce.group.position.x,z:ce.group.position.z},T.standPos)):(yr=(yr+1)%Fo.length,Zn=Ji({x:ce.group.position.x,z:ce.group.position.z},Fo[yr]),qi=3+Math.random()*2.2)}en==="stored_pause"&&(vt==null?void 0:vt.id)==="hall_storage"?($t.setAnim("place_box"),$t.setPlaybackRate(1),$t.getFrame()>=3&&we.setCraftStored(!0)):$t.setPlaybackRate(1),we.setStationOccupied("workbench",null);let f=!1,m=!1;for(const T of Uf){const P=(vt==null?void 0:vt.id)===T&&Ri.length===0?{occupant:"player",variant:"eat"}:(de==null?void 0:de.id)===T&&Zn.length===0?{occupant:"erik",variant:"eat"}:null;we.setStationOccupied(T,P),(P==null?void 0:P.occupant)==="player"&&(f=!0),(P==null?void 0:P.occupant)==="erik"&&(m=!0)}$t.group.visible=!f,ce.group.visible=!m;const _=Ri.length===0&&vt?we.getWorktopSurface(vt.id):null,M=Zn.length===0&&de?we.getWorktopSurface(de.id):null,g=(vt==null?void 0:vt.id)==="workbench"&&Ri.length===0,p=(de==null?void 0:de.id)==="workbench"&&Zn.length===0,R=en==="stored_pause"&&(vt==null?void 0:vt.id)==="hall_storage"&&Ri.length===0,A=((vt==null?void 0:vt.id)==="counter"||(vt==null?void 0:vt.id)==="stove")&&Ri.length===0;vu($t,g||R||A),vu(ce,p),_&&(g||R||(vt==null?void 0:vt.id)==="counter"||(vt==null?void 0:vt.id)==="stove")&&($t.group.position.x=_.standPos.x,$t.group.position.z=_.standPos.z,$t.setFlipX(_.facingFlipX)),M&&p&&(ce.group.position.x=M.standPos.x,ce.group.position.z=M.standPos.z,ce.setFlipX(M.facingFlipX));{const T=$t.group.position,P=ce.group.position,w=P.x-T.x,b=P.z-T.z,F=Math.hypot(w,b);if(F>.001&&F<.72&&Ri.length===0&&Zn.length===0){const nt=(.72-F)*.5,lt=w/F,st=b/F;de?vt||(T.x-=lt*nt,T.z-=st*nt):(P.x+=lt*nt,P.z+=st*nt)}const Z=Uo({x:T.x,z:T.z},Pu());T.x=Z.x,T.z=Z.z;const X=Uo({x:P.x,z:P.z});P.x=X.x,P.z=X.z}if(!f&&Ri.length===0&&(vt==null?void 0:vt.id)==="bed"?($t.setAnim("sleep"),we.applyBedRest($t,!0),Vl=!0):Vl&&(we.applyBedRest($t,!1),Vl=!1,$t.group.position.y=ya({x:$t.group.position.x,z:$t.group.position.z})==="yard"?0:.28,$t.getAnim()==="sleep"&&$t.setAnim("idle")),Kl.length>0?(Ql(Ci,Kl,1.45,t),Ci.setAnim("walk")):(Ci.setAnim("idle"),Jl-=t,Jl<=0&&(jl=(jl+1)%Cu.length,Kl=Ji({x:Ci.group.position.x,z:Ci.group.position.z},Cu[jl]),Jl=2.8+Math.random()*3)),ic($t,t),ic(ce,t),ic(Ci,t),$t.update(t,Un),ce.update(t,Un),Ci.update(t,Un),we.updateStationStates(t,Un,$2),we.updateProps(_s,Un),Ie.update(t,_s,Ce),window.__hd2dState={playerAnim:$t.getAnim(),playerFrame:$t.getFrame(),playerPos:{x:+$t.group.position.x.toFixed(2),z:+$t.group.position.z.toFixed(2)},playerWallViolation:Su({x:$t.group.position.x,z:$t.group.position.z}),erikPos:{x:+ce.group.position.x.toFixed(2),z:+ce.group.position.z.toFixed(2)},erikWallViolation:Su({x:ce.group.position.x,z:ce.group.position.z}),zoneTiers:{...Ce},isNight:bs,workingStation:(vt==null?void 0:vt.id)??null,erikStation:(de==null?void 0:de.id)??null,erikAnim:ce.getAnim(),mealStep:vn,mealServed:Pi,playerEatingMeal:fi,playerEatTimer:+Rs.toFixed(2),workshopStep:en,craftCategory:ei,craftedChairs:Ge.getCraftedChairs(),craftPickerVisible:ra.isVisible(),activeStations:[...s],stationStates:we.getStationStates(),playerVisible:$t.group.visible,erikVisible:ce.group.visible,isTactical:ui,playerIconVisible:ji.group.visible,erikIconVisible:Qi.group.visible,playerBodyVisible:$t.group.visible&&(((O=$t.isBodyVisible)==null?void 0:O.call($t))??!0),erikBodyVisible:ce.group.visible&&(((D=ce.isBodyVisible)==null?void 0:D.call(ce))??!0),playerIconPos:{x:+ji.group.position.x.toFixed(2),z:+ji.group.position.z.toFixed(2)},erikIconPos:{x:+Qi.group.position.x.toFixed(2),z:+Qi.group.position.z.toFixed(2)},surfaces:we.getSurfacesSummary()},ui&&(we.sightConePivot.rotation.y=Math.PI*.85+Math.sin(_s*.75)*.52),Qr<.55){Qr+=t;const T=Qr/.55;Ni.scale.setScalar(.6+T*1.45),Ni.material.opacity=(1-T)*.85,Qr>=.55&&(Ni.visible=!1)}for(let T=bo.length-1;T>=0;T--){const P=bo[T];if(P.life+=t,P.life>=P.maxLife){hn.remove(P.mesh),P.mesh.material.dispose(),bo.splice(T,1);continue}P.vel.y-=4.2*t,P.mesh.position.addScaledVector(P.vel,t);const w=P.life/P.maxLife;P.mesh.scale.setScalar(1-w*.7),P.mesh.material.opacity=(1-w)*.9}if($n){const T=Eh.attributes.position;for(let P=0;P<Vo;P++){let w=T.getY(P)-Hf[P]*t,b=T.getX(P)+Math.sin(_s*1.2+P)*.35*t;w<.1&&(w=13.5,b=(Math.random()-.5)*32),T.setXY(P,b,w)}T.needsUpdate=!0}C2(),Bi.render(hn,Un)}window.__hd2dScene=hn;window.__hd2dGoToStation=i=>Dh(i);window.__hd2dStartMealFlow=()=>Wf();window.__hd2dProject=(i,t,e)=>{const n=new I(i,t,e).project(Un),s=Oi.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}};window.__hd2dStartWorkshopFlow=i=>Ph(i);window.__hd2dStartChairCraftFlow=()=>Xf();window.__hd2dSetCraftedChairs=i=>{const t=Ge.setCraftedChairs(i);return Ur(),t};window.__hd2dSetCraftCategory=i=>Nf(i)?(Ch(i),!0):!1;window.__hd2dWalkPlayerTo=(i,t)=>Gn({x:i,z:t},null);window.__hd2dGameState=()=>Ge.get();window.__hd2dOpenSheet=i=>Wo.open(i);window.__hd2dCloseSheet=()=>Wo.close();window.__hd2dAssignErik=i=>{const t=Ie.get(i);return!t||Ce[t.zone]<t.minTier?!1:(Ie.releaseByOccupant("erik"),de=null,ze=t,Zn=Ji({x:ce.group.position.x,z:ce.group.position.z},t.standPos),!0)};Yf(1);requestAnimationFrame(Zf);
