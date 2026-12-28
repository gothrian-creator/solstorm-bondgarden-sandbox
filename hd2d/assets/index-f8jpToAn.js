var vm=Object.defineProperty;var xm=(n,t,e)=>t in n?vm(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var ce=(n,t,e)=>xm(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bh="175",ym=0,ku=1,Mm=2,p0=1,m0=2,gs=3,$s=0,ti=1,Qn=2,qs=0,ao=1,ea=2,Uu=3,Nu=4,Sm=5,pr=100,bm=101,wm=102,Tm=103,Em=104,Am=200,Cm=201,Rm=202,Pm=203,wd=204,Td=205,Lm=206,Dm=207,Im=208,km=209,Um=210,Nm=211,Fm=212,zm=213,Bm=214,Ed=0,Ad=1,Cd=2,mo=3,Rd=4,Pd=5,Ld=6,Dd=7,g0=0,Om=1,Hm=2,Ys=0,Gm=1,Vm=2,Wm=3,_0=4,Xm=5,qm=6,Ym=7,v0=300,go=301,_o=302,Id=303,kd=304,Wl=306,Zi=1e3,Vi=1001,Ud=1002,Yi=1003,Zm=1004,za=1005,qn=1006,vc=1007,yr=1008,Ts=1009,x0=1010,y0=1011,oa=1012,wh=1013,Rr=1014,xs=1015,xa=1016,Th=1017,Eh=1018,aa=1020,M0=35902,S0=1021,b0=1022,Wi=1023,w0=1024,T0=1025,la=1026,ca=1027,E0=1028,Ah=1029,A0=1030,Ch=1031,Rh=1033,wl=33776,Tl=33777,El=33778,Al=33779,Nd=35840,Fd=35841,zd=35842,Bd=35843,Od=36196,Hd=37492,Gd=37496,Vd=37808,Wd=37809,Xd=37810,qd=37811,Yd=37812,Zd=37813,$d=37814,Kd=37815,jd=37816,Jd=37817,Qd=37818,th=37819,eh=37820,nh=37821,Cl=36492,ih=36494,sh=36495,C0=36283,rh=36284,oh=36285,ah=36286,$m=3200,Km=3201,R0=0,jm=1,Gs="",nn="srgb",vo="srgb-linear",kl="linear",ln="srgb",zr=7680,Fu=519,Jm=512,Qm=513,t1=514,P0=515,e1=516,n1=517,i1=518,s1=519,lh=35044,zu="300 es",ys=2e3,Ul=2001;class wo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const $n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bu=1234567;const lo=Math.PI/180,da=180/Math.PI;function is(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return($n[n&255]+$n[n>>8&255]+$n[n>>16&255]+$n[n>>24&255]+"-"+$n[t&255]+$n[t>>8&255]+"-"+$n[t>>16&15|64]+$n[t>>24&255]+"-"+$n[e&63|128]+$n[e>>8&255]+"-"+$n[e>>16&255]+$n[e>>24&255]+$n[i&255]+$n[i>>8&255]+$n[i>>16&255]+$n[i>>24&255]).toLowerCase()}function Ie(n,t,e){return Math.max(t,Math.min(e,n))}function Ph(n,t){return(n%t+t)%t}function r1(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function o1(n,t,e){return n!==t?(e-n)/(t-n):0}function na(n,t,e){return(1-e)*n+e*t}function a1(n,t,e,i){return na(n,t,1-Math.exp(-e*i))}function l1(n,t=1){return t-Math.abs(Ph(n,t*2)-t)}function c1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function d1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function h1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function u1(n,t){return n+Math.random()*(t-n)}function f1(n){return n*(.5-Math.random())}function p1(n){n!==void 0&&(Bu=n);let t=Bu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function m1(n){return n*lo}function g1(n){return n*da}function _1(n){return(n&n-1)===0&&n!==0}function v1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function x1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function y1(n,t,e,i,s){const r=Math.cos,o=Math.sin,l=r(e/2),c=o(e/2),d=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),m=r((i-t)/2),v=o((i-t)/2);switch(s){case"XYX":n.set(l*h,c*u,c*f,l*d);break;case"YZY":n.set(c*f,l*h,c*u,l*d);break;case"ZXZ":n.set(c*u,c*f,l*h,l*d);break;case"XZX":n.set(l*h,c*v,c*m,l*d);break;case"YXY":n.set(c*m,l*h,c*v,l*d);break;case"ZYZ":n.set(c*v,c*m,l*h,l*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Hi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function on(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Hs={DEG2RAD:lo,RAD2DEG:da,generateUUID:is,clamp:Ie,euclideanModulo:Ph,mapLinear:r1,inverseLerp:o1,lerp:na,damp:a1,pingpong:l1,smoothstep:c1,smootherstep:d1,randInt:h1,randFloat:u1,randFloatSpread:f1,seededRandom:p1,degToRad:m1,radToDeg:g1,isPowerOfTwo:_1,ceilPowerOfTwo:v1,floorPowerOfTwo:x1,setQuaternionFromProperEuler:y1,normalize:on,denormalize:Hi};class ft{constructor(t=0,e=0){ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ce{constructor(t,e,i,s,r,o,l,c,d){Ce.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,l,c,d)}set(t,e,i,s,r,o,l,c,d){const h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],l=i[3],c=i[6],d=i[1],h=i[4],u=i[7],f=i[2],m=i[5],v=i[8],y=s[0],g=s[3],p=s[6],C=s[1],A=s[4],T=s[7],U=s[2],k=s[5],N=s[8];return r[0]=o*y+l*C+c*U,r[3]=o*g+l*A+c*k,r[6]=o*p+l*T+c*N,r[1]=d*y+h*C+u*U,r[4]=d*g+h*A+u*k,r[7]=d*p+h*T+u*N,r[2]=f*y+m*C+v*U,r[5]=f*g+m*A+v*k,r[8]=f*p+m*T+v*N,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],d=t[7],h=t[8];return e*o*h-e*l*d-i*r*h+i*l*c+s*r*d-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],d=t[7],h=t[8],u=h*o-l*d,f=l*c-h*r,m=d*r-o*c,v=e*u+i*f+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/v;return t[0]=u*y,t[1]=(s*d-h*i)*y,t[2]=(l*i-s*o)*y,t[3]=f*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-l*e)*y,t[6]=m*y,t[7]=(i*c-d*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,l){const c=Math.cos(r),d=Math.sin(r);return this.set(i*c,i*d,-i*(c*o+d*l)+o+t,-s*d,s*c,-s*(-d*o+c*l)+l+e,0,0,1),this}scale(t,e){return this.premultiply(xc.makeScale(t,e)),this}rotate(t){return this.premultiply(xc.makeRotation(-t)),this}translate(t,e){return this.premultiply(xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const xc=new Ce;function L0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ha(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function M1(){const n=ha("canvas");return n.style.display="block",n}const Ou={};function Rl(n){n in Ou||(Ou[n]=!0,console.warn(n))}function S1(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function b1(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function w1(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Hu=new Ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gu=new Ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function T1(){const n={enabled:!0,workingColorSpace:vo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ln&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ln&&(s.r=co(s.r),s.g=co(s.g),s.b=co(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gs?kl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vo]:{primaries:t,whitePoint:i,transfer:kl,toXYZ:Hu,fromXYZ:Gu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:i,transfer:ln,toXYZ:Hu,fromXYZ:Gu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),n}const je=T1();function Ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function co(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Br;class E1{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Br===void 0&&(Br=ha("canvas")),Br.width=t.width,Br.height=t.height;const s=Br.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Br}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ha("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ss(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ss(e[i]/255)*255):e[i]=Ss(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let A1=0;class Lh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=is(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(yc(s[o].image)):r.push(yc(s[o]))}else r=yc(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function yc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?E1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let C1=0;class ei extends wo{constructor(t=ei.DEFAULT_IMAGE,e=ei.DEFAULT_MAPPING,i=Vi,s=Vi,r=qn,o=yr,l=Wi,c=Ts,d=ei.DEFAULT_ANISOTROPY,h=Gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=is(),this.name="",this.source=new Lh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=d,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==v0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zi:t.x=t.x-Math.floor(t.x);break;case Vi:t.x=t.x<0?0:1;break;case Ud:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zi:t.y=t.y-Math.floor(t.y);break;case Vi:t.y=t.y<0?0:1;break;case Ud:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=v0;ei.DEFAULT_ANISOTROPY=1;class cn{constructor(t=0,e=0,i=0,s=1){cn.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,d=c[0],h=c[4],u=c[8],f=c[1],m=c[5],v=c[9],y=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(v+g)<.1&&Math.abs(d+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const A=(d+1)/2,T=(m+1)/2,U=(p+1)/2,k=(h+f)/4,N=(u+y)/4,R=(v+g)/4;return A>T&&A>U?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=k/i,r=N/i):T>U?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=k/s,r=R/s):U<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),i=N/r,s=R/r),this.set(i,s,r,e),this}let C=Math.sqrt((g-v)*(g-v)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(C)<.001&&(C=1),this.x=(g-v)/C,this.y=(u-y)/C,this.z=(f-h)/C,this.w=Math.acos((d+m+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this.w=Ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this.w=Ie(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class R1 extends wo{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new cn(0,0,t,e),this.scissorTest=!1,this.viewport=new cn(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new ei(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let l=0;l<o;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Lh(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pr extends R1{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class D0 extends ei{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Yi,this.minFilter=Yi,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class P1 extends ei{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Yi,this.minFilter=Yi,this.wrapR=Vi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ya{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,l){let c=i[s+0],d=i[s+1],h=i[s+2],u=i[s+3];const f=r[o+0],m=r[o+1],v=r[o+2],y=r[o+3];if(l===0){t[e+0]=c,t[e+1]=d,t[e+2]=h,t[e+3]=u;return}if(l===1){t[e+0]=f,t[e+1]=m,t[e+2]=v,t[e+3]=y;return}if(u!==y||c!==f||d!==m||h!==v){let g=1-l;const p=c*f+d*m+h*v+u*y,C=p>=0?1:-1,A=1-p*p;if(A>Number.EPSILON){const U=Math.sqrt(A),k=Math.atan2(U,p*C);g=Math.sin(g*k)/U,l=Math.sin(l*k)/U}const T=l*C;if(c=c*g+f*T,d=d*g+m*T,h=h*g+v*T,u=u*g+y*T,g===1-l){const U=1/Math.sqrt(c*c+d*d+h*h+u*u);c*=U,d*=U,h*=U,u*=U}}t[e]=c,t[e+1]=d,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){const l=i[s],c=i[s+1],d=i[s+2],h=i[s+3],u=r[o],f=r[o+1],m=r[o+2],v=r[o+3];return t[e]=l*v+h*u+c*m-d*f,t[e+1]=c*v+h*f+d*u-l*m,t[e+2]=d*v+h*m+l*f-c*u,t[e+3]=h*v-l*u-c*f-d*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,c=Math.sin,d=l(i/2),h=l(s/2),u=l(r/2),f=c(i/2),m=c(s/2),v=c(r/2);switch(o){case"XYZ":this._x=f*h*u+d*m*v,this._y=d*m*u-f*h*v,this._z=d*h*v+f*m*u,this._w=d*h*u-f*m*v;break;case"YXZ":this._x=f*h*u+d*m*v,this._y=d*m*u-f*h*v,this._z=d*h*v-f*m*u,this._w=d*h*u+f*m*v;break;case"ZXY":this._x=f*h*u-d*m*v,this._y=d*m*u+f*h*v,this._z=d*h*v+f*m*u,this._w=d*h*u-f*m*v;break;case"ZYX":this._x=f*h*u-d*m*v,this._y=d*m*u+f*h*v,this._z=d*h*v-f*m*u,this._w=d*h*u+f*m*v;break;case"YZX":this._x=f*h*u+d*m*v,this._y=d*m*u+f*h*v,this._z=d*h*v-f*m*u,this._w=d*h*u-f*m*v;break;case"XZY":this._x=f*h*u-d*m*v,this._y=d*m*u-f*h*v,this._z=d*h*v+f*m*u,this._w=d*h*u+f*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],l=e[5],c=e[9],d=e[2],h=e[6],u=e[10],f=i+l+u;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-d)*m,this._z=(o-s)*m}else if(i>l&&i>u){const m=2*Math.sqrt(1+i-l-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+d)/m}else if(l>u){const m=2*Math.sqrt(1+l-i-u);this._w=(r-d)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{const m=2*Math.sqrt(1+u-i-l);this._w=(o-s)/m,this._x=(r+d)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,l=e._x,c=e._y,d=e._z,h=e._w;return this._x=i*h+o*l+s*d-r*c,this._y=s*h+o*c+r*l-i*d,this._z=r*h+o*d+i*c-s*l,this._w=o*h-i*l-s*c-r*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let l=o*t._w+i*t._x+s*t._y+r*t._z;if(l<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,l=-l):this.copy(t),l>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-l*l;if(c<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const d=Math.sqrt(c),h=Math.atan2(d,l),u=Math.sin((1-e)*h)/d,f=Math.sin(e*h)/d;return this._w=o*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,i=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,l=t.z,c=t.w,d=2*(o*s-l*i),h=2*(l*e-r*s),u=2*(r*i-o*e);return this.x=e+c*d+o*u-l*h,this.y=i+c*h+l*d-r*u,this.z=s+c*u+r*h-o*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*o-i*c,this.z=i*l-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Mc.copy(this).projectOnVector(t),this.sub(Mc)}reflect(t){return this.sub(Mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mc=new B,Vu=new ya;class To{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ki.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ki.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ki.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,ki):ki.fromBufferAttribute(r,o),ki.applyMatrix4(t.matrixWorld),this.expandByPoint(ki);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ba.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ba.copy(i.boundingBox)),Ba.applyMatrix4(t.matrixWorld),this.union(Ba)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ki),ki.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bo),Oa.subVectors(this.max,Bo),Or.subVectors(t.a,Bo),Hr.subVectors(t.b,Bo),Gr.subVectors(t.c,Bo),ks.subVectors(Hr,Or),Us.subVectors(Gr,Hr),rr.subVectors(Or,Gr);let e=[0,-ks.z,ks.y,0,-Us.z,Us.y,0,-rr.z,rr.y,ks.z,0,-ks.x,Us.z,0,-Us.x,rr.z,0,-rr.x,-ks.y,ks.x,0,-Us.y,Us.x,0,-rr.y,rr.x,0];return!Sc(e,Or,Hr,Gr,Oa)||(e=[1,0,0,0,1,0,0,0,1],!Sc(e,Or,Hr,Gr,Oa))?!1:(Ha.crossVectors(ks,Us),e=[Ha.x,Ha.y,Ha.z],Sc(e,Or,Hr,Gr,Oa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ki).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ki).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const hs=[new B,new B,new B,new B,new B,new B,new B,new B],ki=new B,Ba=new To,Or=new B,Hr=new B,Gr=new B,ks=new B,Us=new B,rr=new B,Bo=new B,Oa=new B,Ha=new B,or=new B;function Sc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){or.fromArray(n,r);const l=s.x*Math.abs(or.x)+s.y*Math.abs(or.y)+s.z*Math.abs(or.z),c=t.dot(or),d=e.dot(or),h=i.dot(or);if(Math.max(-Math.max(c,d,h),Math.min(c,d,h))>l)return!1}return!0}const L1=new To,Oo=new B,bc=new B;class Ma{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):L1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Oo.subVectors(t,this.center);const e=Oo.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Oo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Oo.copy(t.center).add(bc)),this.expandByPoint(Oo.copy(t.center).sub(bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const us=new B,wc=new B,Ga=new B,Ns=new B,Tc=new B,Va=new B,Ec=new B;class Xl{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){wc.copy(t).add(e).multiplyScalar(.5),Ga.copy(e).sub(t).normalize(),Ns.copy(this.origin).sub(wc);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Ga),l=Ns.dot(this.direction),c=-Ns.dot(Ga),d=Ns.lengthSq(),h=Math.abs(1-o*o);let u,f,m,v;if(h>0)if(u=o*c-l,f=o*l-c,v=r*h,u>=0)if(f>=-v)if(f<=v){const y=1/h;u*=y,f*=y,m=u*(u+o*f+2*l)+f*(o*u+f+2*c)+d}else f=r,u=Math.max(0,-(o*f+l)),m=-u*u+f*(f+2*c)+d;else f=-r,u=Math.max(0,-(o*f+l)),m=-u*u+f*(f+2*c)+d;else f<=-v?(u=Math.max(0,-(-o*r+l)),f=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+d):f<=v?(u=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+d):(u=Math.max(0,-(o*r+l)),f=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+d);else f=o>0?-r:r,u=Math.max(0,-(o*f+l)),m=-u*u+f*(f+2*c)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(wc).addScaledVector(Ga,f),m}intersectSphere(t,e){us.subVectors(t.center,this.origin);const i=us.dot(this.direction),s=us.dot(us)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),l=i-o,c=i+o;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,l,c;const d=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return d>=0?(i=(t.min.x-f.x)*d,s=(t.max.x-f.x)*d):(i=(t.max.x-f.x)*d,s=(t.min.x-f.x)*d),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),i>c||l>s)||((l>i||i!==i)&&(i=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,i,s,r){Tc.subVectors(e,t),Va.subVectors(i,t),Ec.crossVectors(Tc,Va);let o=this.direction.dot(Ec),l;if(o>0){if(s)return null;l=1}else if(o<0)l=-1,o=-o;else return null;Ns.subVectors(this.origin,t);const c=l*this.direction.dot(Va.crossVectors(Ns,Va));if(c<0)return null;const d=l*this.direction.dot(Tc.cross(Ns));if(d<0||c+d>o)return null;const h=-l*Ns.dot(Ec);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dn{constructor(t,e,i,s,r,o,l,c,d,h,u,f,m,v,y,g){dn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,l,c,d,h,u,f,m,v,y,g)}set(t,e,i,s,r,o,l,c,d,h,u,f,m,v,y,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=l,p[13]=c,p[2]=d,p[6]=h,p[10]=u,p[14]=f,p[3]=m,p[7]=v,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dn().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Vr.setFromMatrixColumn(t,0).length(),r=1/Vr.setFromMatrixColumn(t,1).length(),o=1/Vr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),l=Math.sin(i),c=Math.cos(s),d=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,m=o*u,v=l*h,y=l*u;e[0]=c*h,e[4]=-c*u,e[8]=d,e[1]=m+v*d,e[5]=f-y*d,e[9]=-l*c,e[2]=y-f*d,e[6]=v+m*d,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,m=c*u,v=d*h,y=d*u;e[0]=f+y*l,e[4]=v*l-m,e[8]=o*d,e[1]=o*u,e[5]=o*h,e[9]=-l,e[2]=m*l-v,e[6]=y+f*l,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,m=c*u,v=d*h,y=d*u;e[0]=f-y*l,e[4]=-o*u,e[8]=v+m*l,e[1]=m+v*l,e[5]=o*h,e[9]=y-f*l,e[2]=-o*d,e[6]=l,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,m=o*u,v=l*h,y=l*u;e[0]=c*h,e[4]=v*d-m,e[8]=f*d+y,e[1]=c*u,e[5]=y*d+f,e[9]=m*d-v,e[2]=-d,e[6]=l*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,m=o*d,v=l*c,y=l*d;e[0]=c*h,e[4]=y-f*u,e[8]=v*u+m,e[1]=u,e[5]=o*h,e[9]=-l*h,e[2]=-d*h,e[6]=m*u+v,e[10]=f-y*u}else if(t.order==="XZY"){const f=o*c,m=o*d,v=l*c,y=l*d;e[0]=c*h,e[4]=-u,e[8]=d*h,e[1]=f*u+y,e[5]=o*h,e[9]=m*u-v,e[2]=v*u-m,e[6]=l*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(D1,t,I1)}lookAt(t,e,i){const s=this.elements;return fi.subVectors(t,e),fi.lengthSq()===0&&(fi.z=1),fi.normalize(),Fs.crossVectors(i,fi),Fs.lengthSq()===0&&(Math.abs(i.z)===1?fi.x+=1e-4:fi.z+=1e-4,fi.normalize(),Fs.crossVectors(i,fi)),Fs.normalize(),Wa.crossVectors(fi,Fs),s[0]=Fs.x,s[4]=Wa.x,s[8]=fi.x,s[1]=Fs.y,s[5]=Wa.y,s[9]=fi.y,s[2]=Fs.z,s[6]=Wa.z,s[10]=fi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],l=i[4],c=i[8],d=i[12],h=i[1],u=i[5],f=i[9],m=i[13],v=i[2],y=i[6],g=i[10],p=i[14],C=i[3],A=i[7],T=i[11],U=i[15],k=s[0],N=s[4],R=s[8],b=s[12],E=s[1],F=s[5],Q=s[9],et=s[13],ct=s[2],lt=s[6],ht=s[10],yt=s[14],dt=s[3],Bt=s[7],Kt=s[11],ne=s[15];return r[0]=o*k+l*E+c*ct+d*dt,r[4]=o*N+l*F+c*lt+d*Bt,r[8]=o*R+l*Q+c*ht+d*Kt,r[12]=o*b+l*et+c*yt+d*ne,r[1]=h*k+u*E+f*ct+m*dt,r[5]=h*N+u*F+f*lt+m*Bt,r[9]=h*R+u*Q+f*ht+m*Kt,r[13]=h*b+u*et+f*yt+m*ne,r[2]=v*k+y*E+g*ct+p*dt,r[6]=v*N+y*F+g*lt+p*Bt,r[10]=v*R+y*Q+g*ht+p*Kt,r[14]=v*b+y*et+g*yt+p*ne,r[3]=C*k+A*E+T*ct+U*dt,r[7]=C*N+A*F+T*lt+U*Bt,r[11]=C*R+A*Q+T*ht+U*Kt,r[15]=C*b+A*et+T*yt+U*ne,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],l=t[5],c=t[9],d=t[13],h=t[2],u=t[6],f=t[10],m=t[14],v=t[3],y=t[7],g=t[11],p=t[15];return v*(+r*c*u-s*d*u-r*l*f+i*d*f+s*l*m-i*c*m)+y*(+e*c*m-e*d*f+r*o*f-s*o*m+s*d*h-r*c*h)+g*(+e*d*u-e*l*m-r*o*u+i*o*m+r*l*h-i*d*h)+p*(-s*l*h-e*c*u+e*l*f+s*o*u-i*o*f+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],d=t[7],h=t[8],u=t[9],f=t[10],m=t[11],v=t[12],y=t[13],g=t[14],p=t[15],C=u*g*d-y*f*d+y*c*m-l*g*m-u*c*p+l*f*p,A=v*f*d-h*g*d-v*c*m+o*g*m+h*c*p-o*f*p,T=h*y*d-v*u*d+v*l*m-o*y*m-h*l*p+o*u*p,U=v*u*c-h*y*c-v*l*f+o*y*f+h*l*g-o*u*g,k=e*C+i*A+s*T+r*U;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/k;return t[0]=C*N,t[1]=(y*f*r-u*g*r-y*s*m+i*g*m+u*s*p-i*f*p)*N,t[2]=(l*g*r-y*c*r+y*s*d-i*g*d-l*s*p+i*c*p)*N,t[3]=(u*c*r-l*f*r-u*s*d+i*f*d+l*s*m-i*c*m)*N,t[4]=A*N,t[5]=(h*g*r-v*f*r+v*s*m-e*g*m-h*s*p+e*f*p)*N,t[6]=(v*c*r-o*g*r-v*s*d+e*g*d+o*s*p-e*c*p)*N,t[7]=(o*f*r-h*c*r+h*s*d-e*f*d-o*s*m+e*c*m)*N,t[8]=T*N,t[9]=(v*u*r-h*y*r-v*i*m+e*y*m+h*i*p-e*u*p)*N,t[10]=(o*y*r-v*l*r+v*i*d-e*y*d-o*i*p+e*l*p)*N,t[11]=(h*l*r-o*u*r-h*i*d+e*u*d+o*i*m-e*l*m)*N,t[12]=U*N,t[13]=(h*y*s-v*u*s+v*i*f-e*y*f-h*i*g+e*u*g)*N,t[14]=(v*l*s-o*y*s-v*i*c+e*y*c+o*i*g-e*l*g)*N,t[15]=(o*u*s-h*l*s+h*i*c-e*u*c-o*i*f+e*l*f)*N,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,l=t.y,c=t.z,d=r*o,h=r*l;return this.set(d*o+i,d*l-s*c,d*c+s*l,0,d*l+s*c,h*l+i,h*c-s*o,0,d*c-s*l,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,l=e._z,c=e._w,d=r+r,h=o+o,u=l+l,f=r*d,m=r*h,v=r*u,y=o*h,g=o*u,p=l*u,C=c*d,A=c*h,T=c*u,U=i.x,k=i.y,N=i.z;return s[0]=(1-(y+p))*U,s[1]=(m+T)*U,s[2]=(v-A)*U,s[3]=0,s[4]=(m-T)*k,s[5]=(1-(f+p))*k,s[6]=(g+C)*k,s[7]=0,s[8]=(v+A)*N,s[9]=(g-C)*N,s[10]=(1-(f+y))*N,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Vr.set(s[0],s[1],s[2]).length();const o=Vr.set(s[4],s[5],s[6]).length(),l=Vr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ui.copy(this);const d=1/r,h=1/o,u=1/l;return Ui.elements[0]*=d,Ui.elements[1]*=d,Ui.elements[2]*=d,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=u,Ui.elements[9]*=u,Ui.elements[10]*=u,e.setFromRotationMatrix(Ui),i.x=r,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,o,l=ys){const c=this.elements,d=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let m,v;if(l===ys)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(l===Ul)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,l=ys){const c=this.elements,d=1/(e-t),h=1/(i-s),u=1/(o-r),f=(e+t)*d,m=(i+s)*h;let v,y;if(l===ys)v=(o+r)*u,y=-2*u;else if(l===Ul)v=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=y,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Vr=new B,Ui=new dn,D1=new B(0,0,0),I1=new B(1,1,1),Fs=new B,Wa=new B,fi=new B,Wu=new dn,Xu=new ya;class rs{constructor(t=0,e=0,i=0,s=rs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],l=s[8],c=s[1],d=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(Ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,d),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,d),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Wu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xu.setFromEuler(this),this.setFromQuaternion(Xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rs.DEFAULT_ORDER="XYZ";class Dh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let k1=0;const qu=new B,Wr=new ya,fs=new dn,Xa=new B,Ho=new B,U1=new B,N1=new ya,Yu=new B(1,0,0),Zu=new B(0,1,0),$u=new B(0,0,1),Ku={type:"added"},F1={type:"removed"},Xr={type:"childadded",child:null},Ac={type:"childremoved",child:null};class Dn extends wo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:k1++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dn.DEFAULT_UP.clone();const t=new B,e=new rs,i=new ya,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new dn},normalMatrix:{value:new Ce}}),this.matrix=new dn,this.matrixWorld=new dn,this.matrixAutoUpdate=Dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.multiply(Wr),this}rotateOnWorldAxis(t,e){return Wr.setFromAxisAngle(t,e),this.quaternion.premultiply(Wr),this}rotateX(t){return this.rotateOnAxis(Yu,t)}rotateY(t){return this.rotateOnAxis(Zu,t)}rotateZ(t){return this.rotateOnAxis($u,t)}translateOnAxis(t,e){return qu.copy(t).applyQuaternion(this.quaternion),this.position.add(qu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Yu,t)}translateY(t){return this.translateOnAxis(Zu,t)}translateZ(t){return this.translateOnAxis($u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Xa.copy(t):Xa.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fs.lookAt(Ho,Xa,this.up):fs.lookAt(Xa,Ho,this.up),this.quaternion.setFromRotationMatrix(fs),s&&(fs.extractRotation(s.matrixWorld),Wr.setFromRotationMatrix(fs),this.quaternion.premultiply(Wr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ku),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(F1),Ac.child=t,this.dispatchEvent(Ac),Ac.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fs.multiply(t.parent.matrixWorld)),t.applyMatrix4(fs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ku),Xr.child=t,this.dispatchEvent(Xr),Xr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,t,U1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,N1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let d=0,h=c.length;d<h;d++){const u=c[d];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,d=this.material.length;c<d;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){const l=o(t.geometries),c=o(t.materials),d=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),m=o(t.animations),v=o(t.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),d.length>0&&(i.textures=d),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),v.length>0&&(i.nodes=v)}return i.object=s,i;function o(l){const c=[];for(const d in l){const h=l[d];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Dn.DEFAULT_UP=new B(0,1,0);Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ni=new B,ps=new B,Cc=new B,ms=new B,qr=new B,Yr=new B,ju=new B,Rc=new B,Pc=new B,Lc=new B,Dc=new cn,Ic=new cn,kc=new cn;class yi{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ni.subVectors(t,e),s.cross(Ni);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ni.subVectors(s,e),ps.subVectors(i,e),Cc.subVectors(t,e);const o=Ni.dot(Ni),l=Ni.dot(ps),c=Ni.dot(Cc),d=ps.dot(ps),h=ps.dot(Cc),u=o*d-l*l;if(u===0)return r.set(0,0,0),null;const f=1/u,m=(d*c-l*h)*f,v=(o*h-l*c)*f;return r.set(1-m-v,v,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(t,e,i,s,r,o,l,c){return this.getBarycoord(t,e,i,s,ms)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ms.x),c.addScaledVector(o,ms.y),c.addScaledVector(l,ms.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return Dc.setScalar(0),Ic.setScalar(0),kc.setScalar(0),Dc.fromBufferAttribute(t,e),Ic.fromBufferAttribute(t,i),kc.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Dc,r.x),o.addScaledVector(Ic,r.y),o.addScaledVector(kc,r.z),o}static isFrontFacing(t,e,i,s){return Ni.subVectors(i,e),ps.subVectors(t,e),Ni.cross(ps).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),Ni.cross(ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return yi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return yi.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return yi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,l;qr.subVectors(s,i),Yr.subVectors(r,i),Rc.subVectors(t,i);const c=qr.dot(Rc),d=Yr.dot(Rc);if(c<=0&&d<=0)return e.copy(i);Pc.subVectors(t,s);const h=qr.dot(Pc),u=Yr.dot(Pc);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*d;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(qr,o);Lc.subVectors(t,r);const m=qr.dot(Lc),v=Yr.dot(Lc);if(v>=0&&m<=v)return e.copy(r);const y=m*d-c*v;if(y<=0&&d>=0&&v<=0)return l=d/(d-v),e.copy(i).addScaledVector(Yr,l);const g=h*v-m*u;if(g<=0&&u-h>=0&&m-v>=0)return ju.subVectors(r,s),l=(u-h)/(u-h+(m-v)),e.copy(s).addScaledVector(ju,l);const p=1/(g+y+f);return o=y*p,l=f*p,e.copy(i).addScaledVector(qr,o).addScaledVector(Yr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const I0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zs={h:0,s:0,l:0},qa={h:0,s:0,l:0};function Uc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class se{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,je.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=je.workingColorSpace){return this.r=t,this.g=e,this.b=i,je.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=je.workingColorSpace){if(t=Ph(t,1),e=Ie(e,0,1),i=Ie(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Uc(o,r,t+1/3),this.g=Uc(o,r,t),this.b=Uc(o,r,t-1/3)}return je.toWorkingColorSpace(this,s),this}setStyle(t,e=nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const i=I0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}copyLinearToSRGB(t){return this.r=co(t.r),this.g=co(t.g),this.b=co(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return je.fromWorkingColorSpace(Kn.copy(this),t),Math.round(Ie(Kn.r*255,0,255))*65536+Math.round(Ie(Kn.g*255,0,255))*256+Math.round(Ie(Kn.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=je.workingColorSpace){je.fromWorkingColorSpace(Kn.copy(this),e);const i=Kn.r,s=Kn.g,r=Kn.b,o=Math.max(i,s,r),l=Math.min(i,s,r);let c,d;const h=(l+o)/2;if(l===o)c=0,d=0;else{const u=o-l;switch(d=h<=.5?u/(o+l):u/(2-o-l),o){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=d,t.l=h,t}getRGB(t,e=je.workingColorSpace){return je.fromWorkingColorSpace(Kn.copy(this),e),t.r=Kn.r,t.g=Kn.g,t.b=Kn.b,t}getStyle(t=nn){je.fromWorkingColorSpace(Kn.copy(this),t);const e=Kn.r,i=Kn.g,s=Kn.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(zs),this.setHSL(zs.h+t,zs.s+e,zs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(zs),t.getHSL(qa);const i=na(zs.h,qa.h,e),s=na(zs.s,qa.s,e),r=na(zs.l,qa.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kn=new se;se.NAMES=I0;let z1=0;class Qs extends wo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=is(),this.name="",this.type="Material",this.blending=ao,this.side=$s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wd,this.blendDst=Td,this.blendEquation=pr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zr,this.stencilZFail=zr,this.stencilZPass=zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ao&&(i.blending=this.blending),this.side!==$s&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wd&&(i.blendSrc=this.blendSrc),this.blendDst!==Td&&(i.blendDst=this.blendDst),this.blendEquation!==pr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==mo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fu&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==zr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==zr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const l in r){const c=r[l];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ge extends Qs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=g0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ln=new B,Ya=new ft;let B1=0;class li{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:B1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=lh,this.updateRanges=[],this.gpuType=xs,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix3(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Hi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=on(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array),s=on(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),i=on(i,this.array),s=on(s,this.array),r=on(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==lh&&(t.usage=this.usage),t}}class k0 extends li{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class U0 extends li{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class He extends li{constructor(t,e,i){super(new Float32Array(t),e,i)}}let O1=0;const Ci=new dn,Nc=new Dn,Zr=new B,pi=new To,Go=new To,Vn=new B;class wn extends wo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:O1++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(L0(t)?U0:k0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ce().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ci.makeRotationFromQuaternion(t),this.applyMatrix4(Ci),this}rotateX(t){return Ci.makeRotationX(t),this.applyMatrix4(Ci),this}rotateY(t){return Ci.makeRotationY(t),this.applyMatrix4(Ci),this}rotateZ(t){return Ci.makeRotationZ(t),this.applyMatrix4(Ci),this}translate(t,e,i){return Ci.makeTranslation(t,e,i),this.applyMatrix4(Ci),this}scale(t,e,i){return Ci.makeScale(t,e,i),this.applyMatrix4(Ci),this}lookAt(t){return Nc.lookAt(t),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new To);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(Vn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(Vn),Vn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(Vn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ma);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const i=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const l=e[r];Go.setFromBufferAttribute(l),this.morphTargetsRelative?(Vn.addVectors(pi.min,Go.min),pi.expandByPoint(Vn),Vn.addVectors(pi.max,Go.max),pi.expandByPoint(Vn)):(pi.expandByPoint(Go.min),pi.expandByPoint(Go.max))}pi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Vn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Vn));if(e)for(let r=0,o=e.length;r<o;r++){const l=e[r],c=this.morphTargetsRelative;for(let d=0,h=l.count;d<h;d++)Vn.fromBufferAttribute(l,d),c&&(Zr.fromBufferAttribute(t,d),Vn.add(Zr)),s=Math.max(s,i.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new li(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),l=[],c=[];for(let R=0;R<i.count;R++)l[R]=new B,c[R]=new B;const d=new B,h=new B,u=new B,f=new ft,m=new ft,v=new ft,y=new B,g=new B;function p(R,b,E){d.fromBufferAttribute(i,R),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,E),f.fromBufferAttribute(r,R),m.fromBufferAttribute(r,b),v.fromBufferAttribute(r,E),h.sub(d),u.sub(d),m.sub(f),v.sub(f);const F=1/(m.x*v.y-v.x*m.y);isFinite(F)&&(y.copy(h).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(F),g.copy(u).multiplyScalar(m.x).addScaledVector(h,-v.x).multiplyScalar(F),l[R].add(y),l[b].add(y),l[E].add(y),c[R].add(g),c[b].add(g),c[E].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let R=0,b=C.length;R<b;++R){const E=C[R],F=E.start,Q=E.count;for(let et=F,ct=F+Q;et<ct;et+=3)p(t.getX(et+0),t.getX(et+1),t.getX(et+2))}const A=new B,T=new B,U=new B,k=new B;function N(R){U.fromBufferAttribute(s,R),k.copy(U);const b=l[R];A.copy(b),A.sub(U.multiplyScalar(U.dot(b))).normalize(),T.crossVectors(k,b);const F=T.dot(c[R])<0?-1:1;o.setXYZW(R,A.x,A.y,A.z,F)}for(let R=0,b=C.length;R<b;++R){const E=C[R],F=E.start,Q=E.count;for(let et=F,ct=F+Q;et<ct;et+=3)N(t.getX(et+0)),N(t.getX(et+1)),N(t.getX(et+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new li(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const s=new B,r=new B,o=new B,l=new B,c=new B,d=new B,h=new B,u=new B;if(t)for(let f=0,m=t.count;f<m;f+=3){const v=t.getX(f+0),y=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,y),d.fromBufferAttribute(i,g),l.add(h),c.add(h),d.add(h),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(g,d.x,d.y,d.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Vn.fromBufferAttribute(t,e),Vn.normalize(),t.setXYZ(e,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function t(l,c){const d=l.array,h=l.itemSize,u=l.normalized,f=new d.constructor(c.length*h);let m=0,v=0;for(let y=0,g=c.length;y<g;y++){l.isInterleavedBufferAttribute?m=c[y]*l.data.stride+l.offset:m=c[y]*h;for(let p=0;p<h;p++)f[v++]=d[m++]}return new li(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new wn,i=this.index.array,s=this.attributes;for(const l in s){const c=s[l],d=t(c,i);e.setAttribute(l,d)}const r=this.morphAttributes;for(const l in r){const c=[],d=r[l];for(let h=0,u=d.length;h<u;h++){const f=d[h],m=t(f,i);c.push(m)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,c=o.length;l<c;l++){const d=o[l];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const d in c)c[d]!==void 0&&(t[d]=c[d]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const d=i[c];t.data.attributes[c]=d.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const d=this.morphAttributes[c],h=[];for(let u=0,f=d.length;u<f;u++){const m=d[u];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(t.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const d in s){const h=s[d];this.setAttribute(d,h.clone(e))}const r=t.morphAttributes;for(const d in r){const h=[],u=r[d];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[d]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let d=0,h=o.length;d<h;d++){const u=o[d];this.addGroup(u.start,u.count,u.materialIndex)}const l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ju=new dn,ar=new Xl,Za=new Ma,Qu=new B,$a=new B,Ka=new B,ja=new B,Fc=new B,Ja=new B,tf=new B,Qa=new B;class nt extends Dn{constructor(t=new wn,e=new Ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const l=this.morphTargetInfluences;if(r&&l){Ja.set(0,0,0);for(let c=0,d=r.length;c<d;c++){const h=l[c],u=r[c];h!==0&&(Fc.fromBufferAttribute(u,t),o?Ja.addScaledVector(Fc,h):Ja.addScaledVector(Fc.sub(e),h))}e.add(Ja)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Za.copy(i.boundingSphere),Za.applyMatrix4(r),ar.copy(t.ray).recast(t.near),!(Za.containsPoint(ar.origin)===!1&&(ar.intersectSphere(Za,Qu)===null||ar.origin.distanceToSquared(Qu)>(t.far-t.near)**2))&&(Ju.copy(r).invert(),ar.copy(t.ray).applyMatrix4(Ju),!(i.boundingBox!==null&&ar.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ar)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,l=r.index,c=r.attributes.position,d=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(o))for(let v=0,y=f.length;v<y;v++){const g=f[v],p=o[g.materialIndex],C=Math.max(g.start,m.start),A=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let T=C,U=A;T<U;T+=3){const k=l.getX(T),N=l.getX(T+1),R=l.getX(T+2);s=tl(this,p,t,i,d,h,u,k,N,R),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const v=Math.max(0,m.start),y=Math.min(l.count,m.start+m.count);for(let g=v,p=y;g<p;g+=3){const C=l.getX(g),A=l.getX(g+1),T=l.getX(g+2);s=tl(this,o,t,i,d,h,u,C,A,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,y=f.length;v<y;v++){const g=f[v],p=o[g.materialIndex],C=Math.max(g.start,m.start),A=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let T=C,U=A;T<U;T+=3){const k=T,N=T+1,R=T+2;s=tl(this,p,t,i,d,h,u,k,N,R),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const v=Math.max(0,m.start),y=Math.min(c.count,m.start+m.count);for(let g=v,p=y;g<p;g+=3){const C=g,A=g+1,T=g+2;s=tl(this,o,t,i,d,h,u,C,A,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function H1(n,t,e,i,s,r,o,l){let c;if(t.side===ti?c=i.intersectTriangle(o,r,s,!0,l):c=i.intersectTriangle(s,r,o,t.side===$s,l),c===null)return null;Qa.copy(l),Qa.applyMatrix4(n.matrixWorld);const d=e.ray.origin.distanceTo(Qa);return d<e.near||d>e.far?null:{distance:d,point:Qa.clone(),object:n}}function tl(n,t,e,i,s,r,o,l,c,d){n.getVertexPosition(l,$a),n.getVertexPosition(c,Ka),n.getVertexPosition(d,ja);const h=H1(n,t,e,i,$a,Ka,ja,tf);if(h){const u=new B;yi.getBarycoord(tf,$a,Ka,ja,u),s&&(h.uv=yi.getInterpolatedAttribute(s,l,c,d,u,new ft)),r&&(h.uv1=yi.getInterpolatedAttribute(r,l,c,d,u,new ft)),o&&(h.normal=yi.getInterpolatedAttribute(o,l,c,d,u,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:l,b:c,c:d,normal:new B,materialIndex:0};yi.getNormal($a,Ka,ja,f.normal),h.face=f,h.barycoord=u}return h}class As extends wn{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],d=[],h=[],u=[];let f=0,m=0;v("z","y","x",-1,-1,i,e,t,o,r,0),v("z","y","x",1,-1,i,e,-t,o,r,1),v("x","z","y",1,1,t,i,e,s,o,2),v("x","z","y",1,-1,t,i,-e,s,o,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new He(d,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(u,2));function v(y,g,p,C,A,T,U,k,N,R,b){const E=T/N,F=U/R,Q=T/2,et=U/2,ct=k/2,lt=N+1,ht=R+1;let yt=0,dt=0;const Bt=new B;for(let Kt=0;Kt<ht;Kt++){const ne=Kt*F-et;for(let Se=0;Se<lt;Se++){const Xe=Se*E-Q;Bt[y]=Xe*C,Bt[g]=ne*A,Bt[p]=ct,d.push(Bt.x,Bt.y,Bt.z),Bt[y]=0,Bt[g]=0,Bt[p]=k>0?1:-1,h.push(Bt.x,Bt.y,Bt.z),u.push(Se/N),u.push(1-Kt/R),yt+=1}}for(let Kt=0;Kt<R;Kt++)for(let ne=0;ne<N;ne++){const Se=f+ne+lt*Kt,Xe=f+ne+lt*(Kt+1),xt=f+(ne+1)+lt*(Kt+1),Lt=f+(ne+1)+lt*Kt;c.push(Se,Xe,Lt),c.push(Xe,xt,Lt),dt+=6}l.addGroup(m,dt,b),m+=dt,f+=yt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new As(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function xo(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function si(n){const t={};for(let e=0;e<n.length;e++){const i=xo(n[e]);for(const s in i)t[s]=i[s]}return t}function G1(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function N0(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:je.workingColorSpace}const V1={clone:xo,merge:si};var W1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,X1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ks extends Qs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=W1,this.fragmentShader=X1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xo(t.uniforms),this.uniformsGroups=G1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class F0 extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dn,this.projectionMatrix=new dn,this.projectionMatrixInverse=new dn,this.coordinateSystem=ys}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bs=new B,ef=new ft,nf=new ft;class xi extends F0{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return da*2*Math.atan(Math.tan(lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z),Bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bs.x,Bs.y).multiplyScalar(-t/Bs.z)}getViewSize(t,e){return this.getViewBounds(t,ef,nf),e.subVectors(nf,ef)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(lo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,d=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/d,s*=o.width/c,i*=o.height/d}const l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const $r=-90,Kr=1;class q1 extends Dn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new xi($r,Kr,t,e);s.layers=this.layers,this.add(s);const r=new xi($r,Kr,t,e);r.layers=this.layers,this.add(r);const o=new xi($r,Kr,t,e);o.layers=this.layers,this.add(o);const l=new xi($r,Kr,t,e);l.layers=this.layers,this.add(l);const c=new xi($r,Kr,t,e);c.layers=this.layers,this.add(c);const d=new xi($r,Kr,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,l,c]=e;for(const d of e)this.remove(d);if(t===ys)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ul)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,l,c,d,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const y=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,l),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,d),i.texture.generateMipmaps=y,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class z0 extends ei{constructor(t=[],e=go,i,s,r,o,l,c,d,h){super(t,e,i,s,r,o,l,c,d,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Y1 extends Pr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new z0(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new As(5,5,5),r=new Ks({name:"CubemapFromEquirect",uniforms:xo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ti,blending:qs});r.uniforms.tEquirect.value=e;const o=new nt(s,r),l=e.minFilter;return e.minFilter===yr&&(e.minFilter=qn),new q1(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}class Gt extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Z1={type:"move"};class zc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const l=this._targetRay,c=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){o=!0;for(const y of t.hand.values()){const g=e.getJointPose(y,i),p=this._getHandJoint(d,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=d.joints["index-finger-tip"],u=d.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,v=.005;d.inputState.pinching&&f>m+v?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&f<=m-v&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Z1)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Gt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class Ih{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new se(t),this.density=e}clone(){return new Ih(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class $1 extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class K1{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=lh,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=is()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ii=new B;class Nl{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix4(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ii.fromBufferAttribute(this,e),ii.applyNormalMatrix(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ii.fromBufferAttribute(this,e),ii.transformDirection(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Hi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=on(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Hi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Hi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Hi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Hi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=on(e,this.array),i=on(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=on(e,this.array),i=on(i,this.array),s=on(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=on(e,this.array),i=on(i,this.array),s=on(s,this.array),r=on(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new li(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Nl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ua extends Qs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let jr;const Vo=new B,Jr=new B,Qr=new B,to=new ft,Wo=new ft,B0=new dn,el=new B,Xo=new B,nl=new B,sf=new ft,Bc=new ft,rf=new ft;class yo extends Dn{constructor(t=new ua){if(super(),this.isSprite=!0,this.type="Sprite",jr===void 0){jr=new wn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new K1(e,5);jr.setIndex([0,1,2,0,2,3]),jr.setAttribute("position",new Nl(i,3,0,!1)),jr.setAttribute("uv",new Nl(i,2,3,!1))}this.geometry=jr,this.material=t,this.center=new ft(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Jr.setFromMatrixScale(this.matrixWorld),B0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Qr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Jr.multiplyScalar(-Qr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const o=this.center;il(el.set(-.5,-.5,0),Qr,o,Jr,s,r),il(Xo.set(.5,-.5,0),Qr,o,Jr,s,r),il(nl.set(.5,.5,0),Qr,o,Jr,s,r),sf.set(0,0),Bc.set(1,0),rf.set(1,1);let l=t.ray.intersectTriangle(el,Xo,nl,!1,Vo);if(l===null&&(il(Xo.set(-.5,.5,0),Qr,o,Jr,s,r),Bc.set(0,1),l=t.ray.intersectTriangle(el,nl,Xo,!1,Vo),l===null))return;const c=t.ray.origin.distanceTo(Vo);c<t.near||c>t.far||e.push({distance:c,point:Vo.clone(),uv:yi.getInterpolation(Vo,el,Xo,nl,sf,Bc,rf,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function il(n,t,e,i,s,r){to.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Wo.x=r*to.x-s*to.y,Wo.y=s*to.x+r*to.y):Wo.copy(to),n.copy(t),n.x+=Wo.x,n.y+=Wo.y,n.applyMatrix4(B0)}const Oc=new B,j1=new B,J1=new Ce;class ur{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=Oc.subVectors(i,e).cross(j1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Oc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||J1.getNormalMatrix(t),s=this.coplanarPoint(Oc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const lr=new Ma,sl=new B;class kh{constructor(t=new ur,e=new ur,i=new ur,s=new ur,r=new ur,o=new ur){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ys){const i=this.planes,s=t.elements,r=s[0],o=s[1],l=s[2],c=s[3],d=s[4],h=s[5],u=s[6],f=s[7],m=s[8],v=s[9],y=s[10],g=s[11],p=s[12],C=s[13],A=s[14],T=s[15];if(i[0].setComponents(c-r,f-d,g-m,T-p).normalize(),i[1].setComponents(c+r,f+d,g+m,T+p).normalize(),i[2].setComponents(c+o,f+h,g+v,T+C).normalize(),i[3].setComponents(c-o,f-h,g-v,T-C).normalize(),i[4].setComponents(c-l,f-u,g-y,T-A).normalize(),e===ys)i[5].setComponents(c+l,f+u,g+y,T+A).normalize();else if(e===Ul)i[5].setComponents(l,u,y,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),lr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),lr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(lr)}intersectsSprite(t){return lr.center.set(0,0,0),lr.radius=.7071067811865476,lr.applyMatrix4(t.matrixWorld),this.intersectsSphere(lr)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(sl.x=s.normal.x>0?t.max.x:t.min.x,sl.y=s.normal.y>0?t.max.y:t.min.y,sl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sl)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Sa extends Qs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Fl=new B,zl=new B,of=new dn,qo=new Xl,rl=new Ma,Hc=new B,af=new B;class O0 extends Dn{constructor(t=new wn,e=new Sa){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Fl.fromBufferAttribute(e,s-1),zl.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Fl.distanceTo(zl);t.setAttribute("lineDistance",new He(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rl.copy(i.boundingSphere),rl.applyMatrix4(s),rl.radius+=r,t.ray.intersectsSphere(rl)===!1)return;of.copy(s).invert(),qo.copy(t.ray).applyMatrix4(of);const l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,d=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const m=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let y=m,g=v-1;y<g;y+=d){const p=h.getX(y),C=h.getX(y+1),A=ol(this,t,qo,c,p,C,y);A&&e.push(A)}if(this.isLineLoop){const y=h.getX(v-1),g=h.getX(m),p=ol(this,t,qo,c,y,g,v-1);p&&e.push(p)}}else{const m=Math.max(0,o.start),v=Math.min(f.count,o.start+o.count);for(let y=m,g=v-1;y<g;y+=d){const p=ol(this,t,qo,c,y,y+1,y);p&&e.push(p)}if(this.isLineLoop){const y=ol(this,t,qo,c,v-1,m,v-1);y&&e.push(y)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}}function ol(n,t,e,i,s,r,o){const l=n.geometry.attributes.position;if(Fl.fromBufferAttribute(l,s),zl.fromBufferAttribute(l,r),e.distanceSqToSegment(Fl,zl,Hc,af)>i)return;Hc.applyMatrix4(n.matrixWorld);const d=t.ray.origin.distanceTo(Hc);if(!(d<t.near||d>t.far))return{distance:d,point:af.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const lf=new B,cf=new B;class ql extends O0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)lf.fromBufferAttribute(e,s),cf.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+lf.distanceTo(cf);t.setAttribute("lineDistance",new He(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Q1 extends O0{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Bl extends Qs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const df=new dn,ch=new Xl,al=new Ma,ll=new B;class Pl extends Dn{constructor(t=new wn,e=new Bl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(s),al.radius+=r,t.ray.intersectsSphere(al)===!1)return;df.copy(s).invert(),ch.copy(t.ray).applyMatrix4(df);const l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,d=i.index,u=i.attributes.position;if(d!==null){const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=f,y=m;v<y;v++){const g=d.getX(v);ll.fromBufferAttribute(u,g),hf(ll,g,c,s,t,e,this)}}else{const f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=f,y=m;v<y;v++)ll.fromBufferAttribute(u,v),hf(ll,v,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}}function hf(n,t,e,i,s,r,o){const l=ch.distanceSqToPoint(n);if(l<e){const c=new B;ch.closestPointToPoint(n,c),c.applyMatrix4(i);const d=s.ray.origin.distanceTo(c);if(d<s.near||d>s.far)return;r.push({distance:d,distanceToRay:Math.sqrt(l),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class es extends ei{constructor(t,e,i,s,r,o,l,c,d){super(t,e,i,s,r,o,l,c,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class H0 extends ei{constructor(t,e,i=Rr,s,r,o,l=Yi,c=Yi,d,h=la){if(h!==la&&h!==ca)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,o,l,c,h,i,d),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Lh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class os{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let l=0,c=r-1,d;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),d=i[s]-o,d<0)l=s+1;else if(d>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],f=i[s+1]-h,m=(o-h)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),l=this.getPoint(r),c=e||(o.isVector2?new ft:new B);return c.copy(l).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){const i=new B,s=[],r=[],o=[],l=new B,c=new dn;for(let m=0;m<=t;m++){const v=m/t;s[m]=this.getTangentAt(v,new B)}r[0]=new B,o[0]=new B;let d=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=d&&(d=h,i.set(1,0,0)),u<=d&&(d=u,i.set(0,1,0)),f<=d&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),l.crossVectors(s[m-1],s[m]),l.length()>Number.EPSILON){l.normalize();const v=Math.acos(Ie(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(l,v))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ie(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(m=-m);for(let v=1;v<=t;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],m*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Uh extends os{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=c}getPoint(t,e=new ft){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const l=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(l),d=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,m=d-this.aY;c=f*h-m*u+this.aX,d=f*u+m*h+this.aY}return i.set(c,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class tg extends Uh{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Nh(){let n=0,t=0,e=0,i=0;function s(r,o,l,c){n=r,t=l,e=-3*r+3*o-2*l-c,i=2*r-2*o+l+c}return{initCatmullRom:function(r,o,l,c,d){s(o,l,d*(l-r),d*(c-o))},initNonuniformCatmullRom:function(r,o,l,c,d,h,u){let f=(o-r)/d-(l-r)/(d+h)+(l-o)/h,m=(l-o)/h-(c-o)/(h+u)+(c-l)/u;f*=h,m*=h,s(o,l,f,m)},calc:function(r){const o=r*r,l=o*r;return n+t*r+e*o+i*l}}}const cl=new B,Gc=new Nh,Vc=new Nh,Wc=new Nh;class eg extends os{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let l=Math.floor(o),c=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let d,h;this.closed||l>0?d=s[(l-1)%r]:(cl.subVectors(s[0],s[1]).add(s[0]),d=cl);const u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(cl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=cl),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let v=Math.pow(d.distanceToSquared(u),m),y=Math.pow(u.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(h),m);y<1e-4&&(y=1),v<1e-4&&(v=y),g<1e-4&&(g=y),Gc.initNonuniformCatmullRom(d.x,u.x,f.x,h.x,v,y,g),Vc.initNonuniformCatmullRom(d.y,u.y,f.y,h.y,v,y,g),Wc.initNonuniformCatmullRom(d.z,u.z,f.z,h.z,v,y,g)}else this.curveType==="catmullrom"&&(Gc.initCatmullRom(d.x,u.x,f.x,h.x,this.tension),Vc.initCatmullRom(d.y,u.y,f.y,h.y,this.tension),Wc.initCatmullRom(d.z,u.z,f.z,h.z,this.tension));return i.set(Gc.calc(c),Vc.calc(c),Wc.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function uf(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,l=n*n,c=n*l;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*l+r*n+e}function ng(n,t){const e=1-n;return e*e*t}function ig(n,t){return 2*(1-n)*n*t}function sg(n,t){return n*n*t}function ia(n,t,e,i){return ng(n,t)+ig(n,e)+sg(n,i)}function rg(n,t){const e=1-n;return e*e*e*t}function og(n,t){const e=1-n;return 3*e*e*n*t}function ag(n,t){return 3*(1-n)*n*n*t}function lg(n,t){return n*n*n*t}function sa(n,t,e,i,s){return rg(n,t)+og(n,e)+ag(n,i)+lg(n,s)}class G0 extends os{constructor(t=new ft,e=new ft,i=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ft){const i=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return i.set(sa(t,s.x,r.x,o.x,l.x),sa(t,s.y,r.y,o.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class cg extends os{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){const i=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return i.set(sa(t,s.x,r.x,o.x,l.x),sa(t,s.y,r.y,o.y,l.y),sa(t,s.z,r.z,o.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class V0 extends os{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class dg extends os{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class W0 extends os{constructor(t=new ft,e=new ft,i=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ft){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ia(t,s.x,r.x,o.x),ia(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class hg extends os{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(ia(t,s.x,r.x,o.x),ia(t,s.y,r.y,o.y),ia(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class X0 extends os{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,c=s[o===0?o:o-1],d=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(uf(l,c.x,d.x,h.x,u.x),uf(l,c.y,d.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new ft().fromArray(s))}return this}}var dh=Object.freeze({__proto__:null,ArcCurve:tg,CatmullRomCurve3:eg,CubicBezierCurve:G0,CubicBezierCurve3:cg,EllipseCurve:Uh,LineCurve:V0,LineCurve3:dg,QuadraticBezierCurve:W0,QuadraticBezierCurve3:hg,SplineCurve:X0});class ug extends os{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dh[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,l=this.curves[r],c=l.getLength(),d=c===0?0:1-o/c;return l.getPointAt(d,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(l);for(let d=0;d<c.length;d++){const h=c[d];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new dh[s.type]().fromJSON(s))}return this}}class hh extends ug{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new V0(this.currentPoint.clone(),new ft(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new W0(this.currentPoint.clone(),new ft(t,e),new ft(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const l=new G0(this.currentPoint.clone(),new ft(t,e),new ft(i,s),new ft(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new X0(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+l,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,l,c){const d=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+d,e+h,i,s,r,o,l,c),this}absellipse(t,e,i,s,r,o,l,c){const d=new Uh(t,e,i,s,r,o,l,c);if(this.curves.length>0){const u=d.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(d);const h=d.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class mr extends wn{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ie(s,0,Math.PI*2);const r=[],o=[],l=[],c=[],d=[],h=1/e,u=new B,f=new ft,m=new B,v=new B,y=new B;let g=0,p=0;for(let C=0;C<=t.length-1;C++)switch(C){case 0:g=t[C+1].x-t[C].x,p=t[C+1].y-t[C].y,m.x=p*1,m.y=-g,m.z=p*0,y.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(y.x,y.y,y.z);break;default:g=t[C+1].x-t[C].x,p=t[C+1].y-t[C].y,m.x=p*1,m.y=-g,m.z=p*0,v.copy(m),m.x+=y.x,m.y+=y.y,m.z+=y.z,m.normalize(),c.push(m.x,m.y,m.z),y.copy(v)}for(let C=0;C<=e;C++){const A=i+C*h*s,T=Math.sin(A),U=Math.cos(A);for(let k=0;k<=t.length-1;k++){u.x=t[k].x*T,u.y=t[k].y,u.z=t[k].x*U,o.push(u.x,u.y,u.z),f.x=C/e,f.y=k/(t.length-1),l.push(f.x,f.y);const N=c[3*k+0]*T,R=c[3*k+1],b=c[3*k+0]*U;d.push(N,R,b)}}for(let C=0;C<e;C++)for(let A=0;A<t.length-1;A++){const T=A+C*t.length,U=T,k=T+t.length,N=T+t.length+1,R=T+1;r.push(U,k,R),r.push(N,R,k)}this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("uv",new He(l,2)),this.setAttribute("normal",new He(d,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new mr(t.points,t.segments,t.phiStart,t.phiLength)}}class Ol extends wn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],l=[],c=[],d=new B,h=new ft;o.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const m=i+u/e*s;d.x=t*Math.cos(m),d.y=t*Math.sin(m),o.push(d.x,d.y,d.z),l.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new He(o,3)),this.setAttribute("normal",new He(l,3)),this.setAttribute("uv",new He(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ol(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Nn extends wn{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:c};const d=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],m=[];let v=0;const y=[],g=i/2;let p=0;C(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new He(u,3)),this.setAttribute("normal",new He(f,3)),this.setAttribute("uv",new He(m,2));function C(){const T=new B,U=new B;let k=0;const N=(e-t)/i;for(let R=0;R<=r;R++){const b=[],E=R/r,F=E*(e-t)+t;for(let Q=0;Q<=s;Q++){const et=Q/s,ct=et*c+l,lt=Math.sin(ct),ht=Math.cos(ct);U.x=F*lt,U.y=-E*i+g,U.z=F*ht,u.push(U.x,U.y,U.z),T.set(lt,N,ht).normalize(),f.push(T.x,T.y,T.z),m.push(et,1-E),b.push(v++)}y.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){const E=y[b][R],F=y[b+1][R],Q=y[b+1][R+1],et=y[b][R+1];(t>0||b!==0)&&(h.push(E,F,et),k+=3),(e>0||b!==r-1)&&(h.push(F,Q,et),k+=3)}d.addGroup(p,k,0),p+=k}function A(T){const U=v,k=new ft,N=new B;let R=0;const b=T===!0?t:e,E=T===!0?1:-1;for(let Q=1;Q<=s;Q++)u.push(0,g*E,0),f.push(0,E,0),m.push(.5,.5),v++;const F=v;for(let Q=0;Q<=s;Q++){const ct=Q/s*c+l,lt=Math.cos(ct),ht=Math.sin(ct);N.x=b*ht,N.y=g*E,N.z=b*lt,u.push(N.x,N.y,N.z),f.push(0,E,0),k.x=lt*.5+.5,k.y=ht*.5*E+.5,m.push(k.x,k.y),v++}for(let Q=0;Q<s;Q++){const et=U+Q,ct=F+Q;T===!0?h.push(ct,ct+1,et):h.push(ct+1,ct,et),R+=3}d.addGroup(p,R,T===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ji extends Nn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,t,e,i,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(t){return new Ji(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fh extends wn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];l(s),d(i),h(),this.setAttribute("position",new He(r,3)),this.setAttribute("normal",new He(r.slice(),3)),this.setAttribute("uv",new He(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(C){const A=new B,T=new B,U=new B;for(let k=0;k<e.length;k+=3)m(e[k+0],A),m(e[k+1],T),m(e[k+2],U),c(A,T,U,C)}function c(C,A,T,U){const k=U+1,N=[];for(let R=0;R<=k;R++){N[R]=[];const b=C.clone().lerp(T,R/k),E=A.clone().lerp(T,R/k),F=k-R;for(let Q=0;Q<=F;Q++)Q===0&&R===k?N[R][Q]=b:N[R][Q]=b.clone().lerp(E,Q/F)}for(let R=0;R<k;R++)for(let b=0;b<2*(k-R)-1;b++){const E=Math.floor(b/2);b%2===0?(f(N[R][E+1]),f(N[R+1][E]),f(N[R][E])):(f(N[R][E+1]),f(N[R+1][E+1]),f(N[R+1][E]))}}function d(C){const A=new B;for(let T=0;T<r.length;T+=3)A.x=r[T+0],A.y=r[T+1],A.z=r[T+2],A.normalize().multiplyScalar(C),r[T+0]=A.x,r[T+1]=A.y,r[T+2]=A.z}function h(){const C=new B;for(let A=0;A<r.length;A+=3){C.x=r[A+0],C.y=r[A+1],C.z=r[A+2];const T=g(C)/2/Math.PI+.5,U=p(C)/Math.PI+.5;o.push(T,1-U)}v(),u()}function u(){for(let C=0;C<o.length;C+=6){const A=o[C+0],T=o[C+2],U=o[C+4],k=Math.max(A,T,U),N=Math.min(A,T,U);k>.9&&N<.1&&(A<.2&&(o[C+0]+=1),T<.2&&(o[C+2]+=1),U<.2&&(o[C+4]+=1))}}function f(C){r.push(C.x,C.y,C.z)}function m(C,A){const T=C*3;A.x=t[T+0],A.y=t[T+1],A.z=t[T+2]}function v(){const C=new B,A=new B,T=new B,U=new B,k=new ft,N=new ft,R=new ft;for(let b=0,E=0;b<r.length;b+=9,E+=6){C.set(r[b+0],r[b+1],r[b+2]),A.set(r[b+3],r[b+4],r[b+5]),T.set(r[b+6],r[b+7],r[b+8]),k.set(o[E+0],o[E+1]),N.set(o[E+2],o[E+3]),R.set(o[E+4],o[E+5]),U.copy(C).add(A).add(T).divideScalar(3);const F=g(U);y(k,E+0,C,F),y(N,E+2,A,F),y(R,E+4,T,F)}}function y(C,A,T,U){U<0&&C.x===1&&(o[A]=C.x-1),T.x===0&&T.z===0&&(o[A]=U/2/Math.PI+.5)}function g(C){return Math.atan2(C.z,-C.x)}function p(C){return Math.atan2(-C.y,Math.sqrt(C.x*C.x+C.z*C.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fh(t.vertices,t.indices,t.radius,t.details)}}class mi extends Fh{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new mi(t.radius,t.detail)}}const dl=new B,hl=new B,Xc=new B,ul=new yi;class Yl extends wn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(lo*e),o=t.getIndex(),l=t.getAttribute("position"),c=o?o.count:l.count,d=[0,0,0],h=["a","b","c"],u=new Array(3),f={},m=[];for(let v=0;v<c;v+=3){o?(d[0]=o.getX(v),d[1]=o.getX(v+1),d[2]=o.getX(v+2)):(d[0]=v,d[1]=v+1,d[2]=v+2);const{a:y,b:g,c:p}=ul;if(y.fromBufferAttribute(l,d[0]),g.fromBufferAttribute(l,d[1]),p.fromBufferAttribute(l,d[2]),ul.getNormal(Xc),u[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let C=0;C<3;C++){const A=(C+1)%3,T=u[C],U=u[A],k=ul[h[C]],N=ul[h[A]],R=`${T}_${U}`,b=`${U}_${T}`;b in f&&f[b]?(Xc.dot(f[b].normal)<=r&&(m.push(k.x,k.y,k.z),m.push(N.x,N.y,N.z)),f[b]=null):R in f||(f[R]={index0:d[C],index1:d[A],normal:Xc.clone()})}}for(const v in f)if(f[v]){const{index0:y,index1:g}=f[v];dl.fromBufferAttribute(l,y),hl.fromBufferAttribute(l,g),m.push(dl.x,dl.y,dl.z),m.push(hl.x,hl.y,hl.z)}this.setAttribute("position",new He(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class gr extends hh{constructor(t){super(t),this.uuid=is(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new hh().fromJSON(s))}return this}}function fg(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=q0(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let l,c,d;if(i&&(r=vg(n,t,r,e)),n.length>80*e){l=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const m=n[f],v=n[f+1];m<l&&(l=m),v<c&&(c=v),m>h&&(h=m),v>u&&(u=v)}d=Math.max(h-l,u-c),d=d!==0?32767/d:0}return fa(r,o,e,l,c,d,0),o}function q0(n,t,e,i,s){let r;if(s===Rg(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=ff(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=ff(o/i|0,n[o],n[o+1],r);return r&&Mo(r,r.next)&&(ma(r),r=r.next),r}function Lr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Mo(e,e.next)||bn(e.prev,e,e.next)===0)){if(ma(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function fa(n,t,e,i,s,r,o){if(!n)return;!o&&r&&bg(n,i,s,r);let l=n;for(;n.prev!==n.next;){const c=n.prev,d=n.next;if(r?mg(n,i,s,r):pg(n)){t.push(c.i,n.i,d.i),ma(n),n=d.next,l=d.next;continue}if(n=d,n===l){o?o===1?(n=gg(Lr(n),t),fa(n,t,e,i,s,r,2)):o===2&&_g(n,t,e,i,s,r):fa(Lr(n),t,e,i,s,r,1);break}}}function pg(n){const t=n.prev,e=n,i=n.next;if(bn(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,l=t.y,c=e.y,d=i.y,h=Math.min(s,r,o),u=Math.min(l,c,d),f=Math.max(s,r,o),m=Math.max(l,c,d);let v=i.next;for(;v!==t;){if(v.x>=h&&v.x<=f&&v.y>=u&&v.y<=m&&Ko(s,l,r,c,o,d,v.x,v.y)&&bn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function mg(n,t,e,i){const s=n.prev,r=n,o=n.next;if(bn(s,r,o)>=0)return!1;const l=s.x,c=r.x,d=o.x,h=s.y,u=r.y,f=o.y,m=Math.min(l,c,d),v=Math.min(h,u,f),y=Math.max(l,c,d),g=Math.max(h,u,f),p=uh(m,v,t,e,i),C=uh(y,g,t,e,i);let A=n.prevZ,T=n.nextZ;for(;A&&A.z>=p&&T&&T.z<=C;){if(A.x>=m&&A.x<=y&&A.y>=v&&A.y<=g&&A!==s&&A!==o&&Ko(l,h,c,u,d,f,A.x,A.y)&&bn(A.prev,A,A.next)>=0||(A=A.prevZ,T.x>=m&&T.x<=y&&T.y>=v&&T.y<=g&&T!==s&&T!==o&&Ko(l,h,c,u,d,f,T.x,T.y)&&bn(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;A&&A.z>=p;){if(A.x>=m&&A.x<=y&&A.y>=v&&A.y<=g&&A!==s&&A!==o&&Ko(l,h,c,u,d,f,A.x,A.y)&&bn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;T&&T.z<=C;){if(T.x>=m&&T.x<=y&&T.y>=v&&T.y<=g&&T!==s&&T!==o&&Ko(l,h,c,u,d,f,T.x,T.y)&&bn(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function gg(n,t){let e=n;do{const i=e.prev,s=e.next.next;!Mo(i,s)&&Z0(i,e,e.next,s)&&pa(i,s)&&pa(s,i)&&(t.push(i.i,e.i,s.i),ma(e),ma(e.next),e=n=s),e=e.next}while(e!==n);return Lr(e)}function _g(n,t,e,i,s,r){let o=n;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&Eg(o,l)){let c=$0(o,l);o=Lr(o,o.next),c=Lr(c,c.next),fa(o,t,e,i,s,r,0),fa(c,t,e,i,s,r,0);return}l=l.next}o=o.next}while(o!==n)}function vg(n,t,e,i){const s=[];for(let r=0,o=t.length;r<o;r++){const l=t[r]*i,c=r<o-1?t[r+1]*i:n.length,d=q0(n,l,c,i,!1);d===d.next&&(d.steiner=!0),s.push(Tg(d))}s.sort(xg);for(let r=0;r<s.length;r++)e=yg(s[r],e);return e}function xg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function yg(n,t){const e=Mg(n,t);if(!e)return t;const i=$0(e,n);return Lr(i,i.next),Lr(e,e.next)}function Mg(n,t){let e=t;const i=n.x,s=n.y;let r=-1/0,o;if(Mo(n,e))return e;do{if(Mo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;const l=o,c=o.x,d=o.y;let h=1/0;e=o;do{if(i>=e.x&&e.x>=c&&i!==e.x&&Y0(s<d?i:r,s,c,d,s<d?r:i,s,e.x,e.y)){const u=Math.abs(s-e.y)/(i-e.x);pa(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Sg(o,e)))&&(o=e,h=u)}e=e.next}while(e!==l);return o}function Sg(n,t){return bn(n.prev,n,t.prev)<0&&bn(t.next,n,n.next)<0}function bg(n,t,e,i){let s=n;do s.z===0&&(s.z=uh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,wg(s)}function wg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,l=0;for(let d=0;d<e&&(l++,o=o.nextZ,!!o);d++);let c=e;for(;l>0||c>0&&o;)l!==0&&(c===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,l--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function uh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Tg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Y0(n,t,e,i,s,r,o,l){return(s-o)*(t-l)>=(n-o)*(r-l)&&(n-o)*(i-l)>=(e-o)*(t-l)&&(e-o)*(r-l)>=(s-o)*(i-l)}function Ko(n,t,e,i,s,r,o,l){return!(n===o&&t===l)&&Y0(n,t,e,i,s,r,o,l)}function Eg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Ag(n,t)&&(pa(n,t)&&pa(t,n)&&Cg(n,t)&&(bn(n.prev,n,t.prev)||bn(n,t.prev,t))||Mo(n,t)&&bn(n.prev,n,n.next)>0&&bn(t.prev,t,t.next)>0)}function bn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Mo(n,t){return n.x===t.x&&n.y===t.y}function Z0(n,t,e,i){const s=pl(bn(n,t,e)),r=pl(bn(n,t,i)),o=pl(bn(e,i,n)),l=pl(bn(e,i,t));return!!(s!==r&&o!==l||s===0&&fl(n,e,t)||r===0&&fl(n,i,t)||o===0&&fl(e,n,i)||l===0&&fl(e,t,i))}function fl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function pl(n){return n>0?1:n<0?-1:0}function Ag(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Z0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function pa(n,t){return bn(n.prev,n,n.next)<0?bn(n,t,n.next)>=0&&bn(n,n.prev,t)>=0:bn(n,t,n.prev)<0||bn(n,n.next,t)<0}function Cg(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function $0(n,t){const e=fh(n.i,n.x,n.y),i=fh(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ff(n,t,e,i){const s=fh(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ma(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function fh(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Rg(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class Pg{static triangulate(t,e,i=2){return fg(t,e,i)}}class Zs{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return Zs.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];pf(t),mf(i,t);let o=t.length;e.forEach(pf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,mf(i,e[c]);const l=Pg.triangulate(i,s);for(let c=0;c<l.length;c+=3)r.push(l.slice(c,c+3));return r}}function pf(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function mf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class so extends wn{constructor(t=new gr([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let l=0,c=t.length;l<c;l++){const d=t[l];o(d)}this.setAttribute("position",new He(s,3)),this.setAttribute("uv",new He(r,2)),this.computeVertexNormals();function o(l){const c=[],d=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:m-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,C=e.UVGenerator!==void 0?e.UVGenerator:Lg;let A,T=!1,U,k,N,R;p&&(A=p.getSpacedPoints(h),T=!0,f=!1,U=p.computeFrenetFrames(h,!1),k=new B,N=new B,R=new B),f||(g=0,m=0,v=0,y=0);const b=l.extractPoints(d);let E=b.shape;const F=b.holes;if(!Zs.isClockWise(E)){E=E.reverse();for(let St=0,At=F.length;St<At;St++){const mt=F[St];Zs.isClockWise(mt)&&(F[St]=mt.reverse())}}function et(St){const mt=10000000000000001e-36;let Nt=St[0];for(let _t=1;_t<=St.length;_t++){const I=_t%St.length,_=St[I],a=_.x-Nt.x,w=_.y-Nt.y,S=a*a+w*w,L=Math.max(Math.abs(_.x),Math.abs(_.y),Math.abs(Nt.x),Math.abs(Nt.y)),V=mt*L*L;if(S<=V){St.splice(I,1),_t--;continue}Nt=_}}et(E),F.forEach(et);const ct=F.length,lt=E;for(let St=0;St<ct;St++){const At=F[St];E=E.concat(At)}function ht(St,At,mt){return At||console.error("THREE.ExtrudeGeometry: vec does not exist"),St.clone().addScaledVector(At,mt)}const yt=E.length;function dt(St,At,mt){let Nt,_t,I;const _=St.x-At.x,a=St.y-At.y,w=mt.x-St.x,S=mt.y-St.y,L=_*_+a*a,V=_*S-a*w;if(Math.abs(V)>Number.EPSILON){const X=Math.sqrt(L),st=Math.sqrt(w*w+S*S),Ct=At.x-a/X,it=At.y+_/X,pt=mt.x-S/st,Ht=mt.y+w/st,jt=((pt-Ct)*S-(Ht-it)*w)/(_*S-a*w);Nt=Ct+_*jt-St.x,_t=it+a*jt-St.y;const Tt=Nt*Nt+_t*_t;if(Tt<=2)return new ft(Nt,_t);I=Math.sqrt(Tt/2)}else{let X=!1;_>Number.EPSILON?w>Number.EPSILON&&(X=!0):_<-Number.EPSILON?w<-Number.EPSILON&&(X=!0):Math.sign(a)===Math.sign(S)&&(X=!0),X?(Nt=-a,_t=_,I=Math.sqrt(L)):(Nt=_,_t=a,I=Math.sqrt(L/2))}return new ft(Nt/I,_t/I)}const Bt=[];for(let St=0,At=lt.length,mt=At-1,Nt=St+1;St<At;St++,mt++,Nt++)mt===At&&(mt=0),Nt===At&&(Nt=0),Bt[St]=dt(lt[St],lt[mt],lt[Nt]);const Kt=[];let ne,Se=Bt.concat();for(let St=0,At=ct;St<At;St++){const mt=F[St];ne=[];for(let Nt=0,_t=mt.length,I=_t-1,_=Nt+1;Nt<_t;Nt++,I++,_++)I===_t&&(I=0),_===_t&&(_=0),ne[Nt]=dt(mt[Nt],mt[I],mt[_]);Kt.push(ne),Se=Se.concat(ne)}const Xe=[],xt=[];for(let St=0;St<g;St++){const At=St/g,mt=m*Math.cos(At*Math.PI/2),Nt=v*Math.sin(At*Math.PI/2)+y;for(let _t=0,I=lt.length;_t<I;_t++){const _=ht(lt[_t],Bt[_t],Nt);zt(_.x,_.y,-mt),At==0&&Xe.push(_)}for(let _t=0,I=ct;_t<I;_t++){const _=F[_t];ne=Kt[_t];const a=[];for(let w=0,S=_.length;w<S;w++){const L=ht(_[w],ne[w],Nt);zt(L.x,L.y,-mt),At==0&&a.push(L)}At==0&&xt.push(a)}}const Lt=Zs.triangulateShape(Xe,xt),Yt=Lt.length,Ot=v+y;for(let St=0;St<yt;St++){const At=f?ht(E[St],Se[St],Ot):E[St];T?(N.copy(U.normals[0]).multiplyScalar(At.x),k.copy(U.binormals[0]).multiplyScalar(At.y),R.copy(A[0]).add(N).add(k),zt(R.x,R.y,R.z)):zt(At.x,At.y,0)}for(let St=1;St<=h;St++)for(let At=0;At<yt;At++){const mt=f?ht(E[At],Se[At],Ot):E[At];T?(N.copy(U.normals[St]).multiplyScalar(mt.x),k.copy(U.binormals[St]).multiplyScalar(mt.y),R.copy(A[St]).add(N).add(k),zt(R.x,R.y,R.z)):zt(mt.x,mt.y,u/h*St)}for(let St=g-1;St>=0;St--){const At=St/g,mt=m*Math.cos(At*Math.PI/2),Nt=v*Math.sin(At*Math.PI/2)+y;for(let _t=0,I=lt.length;_t<I;_t++){const _=ht(lt[_t],Bt[_t],Nt);zt(_.x,_.y,u+mt)}for(let _t=0,I=F.length;_t<I;_t++){const _=F[_t];ne=Kt[_t];for(let a=0,w=_.length;a<w;a++){const S=ht(_[a],ne[a],Nt);T?zt(S.x,S.y+A[h-1].y,A[h-1].x+mt):zt(S.x,S.y,u+mt)}}}fe(),Zt();function fe(){const St=s.length/3;if(f){let At=0,mt=yt*At;for(let Nt=0;Nt<Yt;Nt++){const _t=Lt[Nt];Ae(_t[2]+mt,_t[1]+mt,_t[0]+mt)}At=h+g*2,mt=yt*At;for(let Nt=0;Nt<Yt;Nt++){const _t=Lt[Nt];Ae(_t[0]+mt,_t[1]+mt,_t[2]+mt)}}else{for(let At=0;At<Yt;At++){const mt=Lt[At];Ae(mt[2],mt[1],mt[0])}for(let At=0;At<Yt;At++){const mt=Lt[At];Ae(mt[0]+yt*h,mt[1]+yt*h,mt[2]+yt*h)}}i.addGroup(St,s.length/3-St,0)}function Zt(){const St=s.length/3;let At=0;te(lt,At),At+=lt.length;for(let mt=0,Nt=F.length;mt<Nt;mt++){const _t=F[mt];te(_t,At),At+=_t.length}i.addGroup(St,s.length/3-St,1)}function te(St,At){let mt=St.length;for(;--mt>=0;){const Nt=mt;let _t=mt-1;_t<0&&(_t=St.length-1);for(let I=0,_=h+g*2;I<_;I++){const a=yt*I,w=yt*(I+1),S=At+Nt+a,L=At+_t+a,V=At+_t+w,X=At+Nt+w;Ee(S,L,V,X)}}}function zt(St,At,mt){c.push(St),c.push(At),c.push(mt)}function Ae(St,At,mt){O(St),O(At),O(mt);const Nt=s.length/3,_t=C.generateTopUV(i,s,Nt-3,Nt-2,Nt-1);hn(_t[0]),hn(_t[1]),hn(_t[2])}function Ee(St,At,mt,Nt){O(St),O(At),O(Nt),O(At),O(mt),O(Nt);const _t=s.length/3,I=C.generateSideWallUV(i,s,_t-6,_t-3,_t-2,_t-1);hn(I[0]),hn(I[1]),hn(I[3]),hn(I[1]),hn(I[2]),hn(I[3])}function O(St){s.push(c[St*3+0]),s.push(c[St*3+1]),s.push(c[St*3+2])}function hn(St){r.push(St.x),r.push(St.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Dg(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const l=e[t.shapes[r]];i.push(l)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new dh[s.type]().fromJSON(s)),new so(i,t.options)}}const Lg={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],l=t[i*3],c=t[i*3+1],d=t[s*3],h=t[s*3+1];return[new ft(r,o),new ft(l,c),new ft(d,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],l=t[e*3+1],c=t[e*3+2],d=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],m=t[s*3+1],v=t[s*3+2],y=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(l-h)<Math.abs(o-d)?[new ft(o,1-c),new ft(d,1-u),new ft(f,1-v),new ft(y,1-p)]:[new ft(l,1-c),new ft(h,1-u),new ft(m,1-v),new ft(g,1-p)]}};function Dg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class rn extends wn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,l=Math.floor(i),c=Math.floor(s),d=l+1,h=c+1,u=t/l,f=e/c,m=[],v=[],y=[],g=[];for(let p=0;p<h;p++){const C=p*f-o;for(let A=0;A<d;A++){const T=A*u-r;v.push(T,-C,0),y.push(0,0,1),g.push(A/l),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let C=0;C<l;C++){const A=C+d*p,T=C+d*(p+1),U=C+1+d*(p+1),k=C+1+d*p;m.push(A,T,k),m.push(T,U,k)}this.setIndex(m),this.setAttribute("position",new He(v,3)),this.setAttribute("normal",new He(y,3)),this.setAttribute("uv",new He(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.width,t.height,t.widthSegments,t.heightSegments)}}class ba extends wn{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const l=[],c=[],d=[],h=[];let u=t;const f=(e-t)/s,m=new B,v=new ft;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){const p=r+g/i*o;m.x=u*Math.cos(p),m.y=u*Math.sin(p),c.push(m.x,m.y,m.z),d.push(0,0,1),v.x=(m.x/e+1)/2,v.y=(m.y/e+1)/2,h.push(v.x,v.y)}u+=f}for(let y=0;y<s;y++){const g=y*(i+1);for(let p=0;p<i;p++){const C=p+g,A=C,T=C+i+1,U=C+i+2,k=C+1;l.push(A,T,k),l.push(T,U,k)}}this.setIndex(l),this.setAttribute("position",new He(c,3)),this.setAttribute("normal",new He(d,3)),this.setAttribute("uv",new He(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ba(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class zh extends wn{constructor(t=new gr([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const i=[],s=[],r=[],o=[];let l=0,c=0;if(Array.isArray(t)===!1)d(t);else for(let h=0;h<t.length;h++)d(t[h]),this.addGroup(l,c,h),l+=c,c=0;this.setIndex(i),this.setAttribute("position",new He(s,3)),this.setAttribute("normal",new He(r,3)),this.setAttribute("uv",new He(o,2));function d(h){const u=s.length/3,f=h.extractPoints(e);let m=f.shape;const v=f.holes;Zs.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,p=v.length;g<p;g++){const C=v[g];Zs.isClockWise(C)===!0&&(v[g]=C.reverse())}const y=Zs.triangulateShape(m,v);for(let g=0,p=v.length;g<p;g++){const C=v[g];m=m.concat(C)}for(let g=0,p=m.length;g<p;g++){const C=m[g];s.push(C.x,C.y,0),r.push(0,0,1),o.push(C.x,C.y)}for(let g=0,p=y.length;g<p;g++){const C=y[g],A=C[0]+u,T=C[1]+u,U=C[2]+u;i.push(A,T,U),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Ig(e,t)}static fromJSON(t,e){const i=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];i.push(o)}return new zh(i,t.curveSegments)}}function Ig(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){const s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}class en extends wn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+l,Math.PI);let d=0;const h=[],u=new B,f=new B,m=[],v=[],y=[],g=[];for(let p=0;p<=i;p++){const C=[],A=p/i;let T=0;p===0&&o===0?T=.5/e:p===i&&c===Math.PI&&(T=-.5/e);for(let U=0;U<=e;U++){const k=U/e;u.x=-t*Math.cos(s+k*r)*Math.sin(o+A*l),u.y=t*Math.cos(o+A*l),u.z=t*Math.sin(s+k*r)*Math.sin(o+A*l),v.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),g.push(k+T,1-A),C.push(d++)}h.push(C)}for(let p=0;p<i;p++)for(let C=0;C<e;C++){const A=h[p][C+1],T=h[p][C],U=h[p+1][C],k=h[p+1][C+1];(p!==0||o>0)&&m.push(A,T,k),(p!==i-1||c<Math.PI)&&m.push(T,U,k)}this.setIndex(m),this.setAttribute("position",new He(v,3)),this.setAttribute("normal",new He(y,3)),this.setAttribute("uv",new He(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Fn extends wn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],l=[],c=[],d=[],h=new B,u=new B,f=new B;for(let m=0;m<=i;m++)for(let v=0;v<=s;v++){const y=v/s*r,g=m/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(y),u.y=(t+e*Math.cos(g))*Math.sin(y),u.z=e*Math.sin(g),l.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),d.push(v/s),d.push(m/i)}for(let m=1;m<=i;m++)for(let v=1;v<=s;v++){const y=(s+1)*m+v-1,g=(s+1)*(m-1)+v-1,p=(s+1)*(m-1)+v,C=(s+1)*m+v;o.push(y,g,C),o.push(g,p,C)}this.setIndex(o),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(c,3)),this.setAttribute("uv",new He(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class _i extends Qs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=R0,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class kg extends Qs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$m,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ug extends Qs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const gf={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Ng{constructor(t,e,i){const s=this;let r=!1,o=0,l=0,c;const d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return d.push(h,u),this},this.removeHandler=function(h){const u=d.indexOf(h);return u!==-1&&d.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=d.length;u<f;u+=2){const m=d[u],v=d[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return v}return null}}}const Fg=new Ng;class Bh{constructor(t){this.manager=t!==void 0?t:Fg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Bh.DEFAULT_MATERIAL_NAME="__DEFAULT";class zg extends Bh{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=gf.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const l=ha("img");function c(){h(),gf.add(t,this),e&&e(this),r.manager.itemEnd(t)}function d(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){l.removeEventListener("load",c,!1),l.removeEventListener("error",d,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",d,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),r.manager.itemStart(t),l.src=t,l}}class Bg extends Bh{constructor(t){super(t)}load(t,e,i,s){const r=new ei,o=new zg(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Oh extends Dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Og extends Oh{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const qc=new dn,_f=new B,vf=new B;class K0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new dn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kh,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;_f.setFromMatrixPosition(t.matrixWorld),e.position.copy(_f),vf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vf),e.updateMatrixWorld(),qc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qc),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(qc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const xf=new dn,Yo=new B,Yc=new B;class Hg extends K0{constructor(){super(new xi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new cn(2,1,1,1),new cn(0,1,1,1),new cn(3,1,1,1),new cn(1,1,1,1),new cn(3,0,1,1),new cn(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,s=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Yo.setFromMatrixPosition(t.matrixWorld),i.position.copy(Yo),Yc.copy(i.position),Yc.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Yc),i.updateMatrixWorld(),s.makeTranslation(-Yo.x,-Yo.y,-Yo.z),xf.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xf)}}class Gg extends Oh{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Hg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class j0 extends F0{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,o=r+d*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Vg extends K0{constructor(){super(new j0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wg extends Oh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new Vg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Xg extends xi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const yf=new dn;class qg{constructor(t,e,i=0,s=1/0){this.ray=new Xl(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Dh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yf),this}intersectObject(t,e=!0,i=[]){return ph(t,this,i,e),i.sort(Mf),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)ph(t[s],this,i,e);return i.sort(Mf),i}}function Mf(n,t){return n.distance-t.distance}function ph(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let o=0,l=r.length;o<l;o++)ph(r[o],t,e,!0)}}function Sf(n,t,e,i){const s=Yg(i);switch(e){case S0:return n*t;case w0:return n*t;case T0:return n*t*2;case E0:return n*t/s.components*s.byteLength;case Ah:return n*t/s.components*s.byteLength;case A0:return n*t*2/s.components*s.byteLength;case Ch:return n*t*2/s.components*s.byteLength;case b0:return n*t*3/s.components*s.byteLength;case Wi:return n*t*4/s.components*s.byteLength;case Rh:return n*t*4/s.components*s.byteLength;case wl:case Tl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case El:case Al:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fd:case Bd:return Math.max(n,16)*Math.max(t,8)/4;case Nd:case zd:return Math.max(n,8)*Math.max(t,8)/2;case Od:case Hd:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gd:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Vd:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wd:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Xd:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case qd:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Yd:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Zd:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $d:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Kd:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case jd:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Jd:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Qd:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case th:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case eh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case nh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Cl:case ih:case sh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case C0:case rh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case oh:case ah:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yg(n){switch(n){case Ts:case x0:return{byteLength:1,components:1};case oa:case y0:case xa:return{byteLength:2,components:1};case Th:case Eh:return{byteLength:2,components:4};case Rr:case wh:case xs:return{byteLength:4,components:1};case M0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function J0(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Zg(n){const t=new WeakMap;function e(l,c){const d=l.array,h=l.usage,u=d.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,d,h),l.onUploadCallback();let m;if(d instanceof Float32Array)m=n.FLOAT;else if(d instanceof Uint16Array)l.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=n.SHORT;else if(d instanceof Uint32Array)m=n.UNSIGNED_INT;else if(d instanceof Int32Array)m=n.INT;else if(d instanceof Int8Array)m=n.BYTE;else if(d instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function i(l,c,d){const h=c.array,u=c.updateRanges;if(n.bindBuffer(d,l),u.length===0)n.bufferSubData(d,0,h);else{u.sort((m,v)=>m.start-v.start);let f=0;for(let m=1;m<u.length;m++){const v=u[f],y=u[m];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++f,u[f]=y)}u.length=f+1;for(let m=0,v=u.length;m<v;m++){const y=u[m];n.bufferSubData(d,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=t.get(l);if(d===void 0)t.set(l,e(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:s,remove:r,update:o}}var $g=`#ifdef USE_ALPHAHASH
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
#endif`,jg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e2=`#ifdef USE_AOMAP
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
#endif`,n2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i2=`#ifdef USE_BATCHING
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
#endif`,s2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,o2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,a2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,l2=`#ifdef USE_IRIDESCENCE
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
#endif`,c2=`#ifdef USE_BUMPMAP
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
#endif`,d2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,h2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,u2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,m2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,g2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,v2=`#define PI 3.141592653589793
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
} // validated`,x2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,y2=`vec3 transformedNormal = objectNormal;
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
#endif`,M2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,S2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,b2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,w2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,T2="gl_FragColor = linearToOutputTexel( gl_FragColor );",E2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,A2=`#ifdef USE_ENVMAP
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
#endif`,C2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,R2=`#ifdef USE_ENVMAP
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
#endif`,P2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,L2=`#ifdef USE_ENVMAP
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
#endif`,D2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,k2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,N2=`#ifdef USE_GRADIENTMAP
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
}`,F2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,z2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O2=`uniform bool receiveShadow;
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
#endif`,H2=`#ifdef USE_ENVMAP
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
#endif`,G2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,V2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,W2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,q2=`PhysicalMaterial material;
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
#endif`,Y2=`struct PhysicalMaterial {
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
}`,Z2=`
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
#endif`,$2=`#if defined( RE_IndirectDiffuse )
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
#endif`,K2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,j2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q2=`#ifdef USE_LOGDEPTHBUF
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
#endif`,d_=`#ifdef USE_MORPHTARGETS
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
#endif`,y_=`#ifdef USE_CLEARCOATMAP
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
#endif`,T_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,E_=`#ifdef DITHERING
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
#endif`,L_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
}`,k_=`#ifdef USE_SKINNING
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
#endif`,z_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O_=`#if defined( TONE_MAPPING )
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
}`,j_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tv=`#include <common>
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
}`,ev=`#if DEPTH_PACKING == 3200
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
}`,nv=`#define DISTANCE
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
}`,iv=`#define DISTANCE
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ov=`uniform float scale;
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
}`,av=`uniform vec3 diffuse;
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
}`,lv=`#include <common>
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
}`,cv=`uniform vec3 diffuse;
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
}`,dv=`#define LAMBERT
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
}`,uv=`#define MATCAP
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
}`,fv=`#define MATCAP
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
}`,pv=`#define NORMAL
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
}`,mv=`#define NORMAL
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
}`,gv=`#define PHONG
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
}`,_v=`#define PHONG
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
}`,vv=`#define STANDARD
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
}`,xv=`#define STANDARD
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
}`,yv=`#define TOON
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
}`,Sv=`uniform float size;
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
}`,bv=`uniform vec3 diffuse;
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
}`,wv=`#include <common>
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
}`,Tv=`uniform vec3 color;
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
}`,Ev=`uniform float rotation;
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
}`,Av=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:$g,alphahash_pars_fragment:Kg,alphamap_fragment:jg,alphamap_pars_fragment:Jg,alphatest_fragment:Qg,alphatest_pars_fragment:t2,aomap_fragment:e2,aomap_pars_fragment:n2,batching_pars_vertex:i2,batching_vertex:s2,begin_vertex:r2,beginnormal_vertex:o2,bsdfs:a2,iridescence_fragment:l2,bumpmap_pars_fragment:c2,clipping_planes_fragment:d2,clipping_planes_pars_fragment:h2,clipping_planes_pars_vertex:u2,clipping_planes_vertex:f2,color_fragment:p2,color_pars_fragment:m2,color_pars_vertex:g2,color_vertex:_2,common:v2,cube_uv_reflection_fragment:x2,defaultnormal_vertex:y2,displacementmap_pars_vertex:M2,displacementmap_vertex:S2,emissivemap_fragment:b2,emissivemap_pars_fragment:w2,colorspace_fragment:T2,colorspace_pars_fragment:E2,envmap_fragment:A2,envmap_common_pars_fragment:C2,envmap_pars_fragment:R2,envmap_pars_vertex:P2,envmap_physical_pars_fragment:H2,envmap_vertex:L2,fog_vertex:D2,fog_pars_vertex:I2,fog_fragment:k2,fog_pars_fragment:U2,gradientmap_pars_fragment:N2,lightmap_pars_fragment:F2,lights_lambert_fragment:z2,lights_lambert_pars_fragment:B2,lights_pars_begin:O2,lights_toon_fragment:G2,lights_toon_pars_fragment:V2,lights_phong_fragment:W2,lights_phong_pars_fragment:X2,lights_physical_fragment:q2,lights_physical_pars_fragment:Y2,lights_fragment_begin:Z2,lights_fragment_maps:$2,lights_fragment_end:K2,logdepthbuf_fragment:j2,logdepthbuf_pars_fragment:J2,logdepthbuf_pars_vertex:Q2,logdepthbuf_vertex:t_,map_fragment:e_,map_pars_fragment:n_,map_particle_fragment:i_,map_particle_pars_fragment:s_,metalnessmap_fragment:r_,metalnessmap_pars_fragment:o_,morphinstance_vertex:a_,morphcolor_vertex:l_,morphnormal_vertex:c_,morphtarget_pars_vertex:d_,morphtarget_vertex:h_,normal_fragment_begin:u_,normal_fragment_maps:f_,normal_pars_fragment:p_,normal_pars_vertex:m_,normal_vertex:g_,normalmap_pars_fragment:__,clearcoat_normal_fragment_begin:v_,clearcoat_normal_fragment_maps:x_,clearcoat_pars_fragment:y_,iridescence_pars_fragment:M_,opaque_fragment:S_,packing:b_,premultiplied_alpha_fragment:w_,project_vertex:T_,dithering_fragment:E_,dithering_pars_fragment:A_,roughnessmap_fragment:C_,roughnessmap_pars_fragment:R_,shadowmap_pars_fragment:P_,shadowmap_pars_vertex:L_,shadowmap_vertex:D_,shadowmask_pars_fragment:I_,skinbase_vertex:k_,skinning_pars_vertex:U_,skinning_vertex:N_,skinnormal_vertex:F_,specularmap_fragment:z_,specularmap_pars_fragment:B_,tonemapping_fragment:O_,tonemapping_pars_fragment:H_,transmission_fragment:G_,transmission_pars_fragment:V_,uv_pars_fragment:W_,uv_pars_vertex:X_,uv_vertex:q_,worldpos_vertex:Y_,background_vert:Z_,background_frag:$_,backgroundCube_vert:K_,backgroundCube_frag:j_,cube_vert:J_,cube_frag:Q_,depth_vert:tv,depth_frag:ev,distanceRGBA_vert:nv,distanceRGBA_frag:iv,equirect_vert:sv,equirect_frag:rv,linedashed_vert:ov,linedashed_frag:av,meshbasic_vert:lv,meshbasic_frag:cv,meshlambert_vert:dv,meshlambert_frag:hv,meshmatcap_vert:uv,meshmatcap_frag:fv,meshnormal_vert:pv,meshnormal_frag:mv,meshphong_vert:gv,meshphong_frag:_v,meshphysical_vert:vv,meshphysical_frag:xv,meshtoon_vert:yv,meshtoon_frag:Mv,points_vert:Sv,points_frag:bv,shadow_vert:wv,shadow_frag:Tv,sprite_vert:Ev,sprite_frag:Av},qt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ce}},envmap:{envMap:{value:null},envMapRotation:{value:new Ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ce},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0},uvTransform:{value:new Ce}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}}},ts={basic:{uniforms:si([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:si([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new se(0)}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:si([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:si([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:si([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new se(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:si([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:si([qt.points,qt.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:si([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:si([qt.common,qt.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:si([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:si([qt.sprite,qt.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new Ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ce}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distanceRGBA:{uniforms:si([qt.common,qt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distanceRGBA_vert,fragmentShader:Le.distanceRGBA_frag},shadow:{uniforms:si([qt.lights,qt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};ts.physical={uniforms:si([ts.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ce},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ce},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ce},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ce},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ce},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ce}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};const ml={r:0,b:0,g:0},cr=new rs,Cv=new dn;function Rv(n,t,e,i,s,r,o){const l=new se(0);let c=r===!0?0:1,d,h,u=null,f=0,m=null;function v(A){let T=A.isScene===!0?A.background:null;return T&&T.isTexture&&(T=(A.backgroundBlurriness>0?e:t).get(T)),T}function y(A){let T=!1;const U=v(A);U===null?p(l,c):U&&U.isColor&&(p(U,1),T=!0);const k=n.xr.getEnvironmentBlendMode();k==="additive"?i.buffers.color.setClear(0,0,0,1,o):k==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(A,T){const U=v(T);U&&(U.isCubeTexture||U.mapping===Wl)?(h===void 0&&(h=new nt(new As(1,1,1),new Ks({name:"BackgroundCubeMaterial",uniforms:xo(ts.backgroundCube.uniforms),vertexShader:ts.backgroundCube.vertexShader,fragmentShader:ts.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(k,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),cr.copy(T.backgroundRotation),cr.x*=-1,cr.y*=-1,cr.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(cr.y*=-1,cr.z*=-1),h.material.uniforms.envMap.value=U,h.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(cr)),h.material.toneMapped=je.getTransfer(U.colorSpace)!==ln,(u!==U||f!==U.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,u=U,f=U.version,m=n.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):U&&U.isTexture&&(d===void 0&&(d=new nt(new rn(2,2),new Ks({name:"BackgroundMaterial",uniforms:xo(ts.background.uniforms),vertexShader:ts.background.vertexShader,fragmentShader:ts.background.fragmentShader,side:$s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(d)),d.material.uniforms.t2D.value=U,d.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,d.material.toneMapped=je.getTransfer(U.colorSpace)!==ln,U.matrixAutoUpdate===!0&&U.updateMatrix(),d.material.uniforms.uvTransform.value.copy(U.matrix),(u!==U||f!==U.version||m!==n.toneMapping)&&(d.material.needsUpdate=!0,u=U,f=U.version,m=n.toneMapping),d.layers.enableAll(),A.unshift(d,d.geometry,d.material,0,0,null))}function p(A,T){A.getRGB(ml,N0(n)),i.buffers.color.setClear(ml.r,ml.g,ml.b,T,o)}function C(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return l},setClearColor:function(A,T=1){l.set(A),c=T,p(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(A){c=A,p(l,c)},render:y,addToRenderList:g,dispose:C}}function Pv(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,o=!1;function l(E,F,Q,et,ct){let lt=!1;const ht=u(et,Q,F);r!==ht&&(r=ht,d(r.object)),lt=m(E,et,Q,ct),lt&&v(E,et,Q,ct),ct!==null&&t.update(ct,n.ELEMENT_ARRAY_BUFFER),(lt||o)&&(o=!1,T(E,F,Q,et),ct!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(ct).buffer))}function c(){return n.createVertexArray()}function d(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function u(E,F,Q){const et=Q.wireframe===!0;let ct=i[E.id];ct===void 0&&(ct={},i[E.id]=ct);let lt=ct[F.id];lt===void 0&&(lt={},ct[F.id]=lt);let ht=lt[et];return ht===void 0&&(ht=f(c()),lt[et]=ht),ht}function f(E){const F=[],Q=[],et=[];for(let ct=0;ct<e;ct++)F[ct]=0,Q[ct]=0,et[ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Q,attributeDivisors:et,object:E,attributes:{},index:null}}function m(E,F,Q,et){const ct=r.attributes,lt=F.attributes;let ht=0;const yt=Q.getAttributes();for(const dt in yt)if(yt[dt].location>=0){const Kt=ct[dt];let ne=lt[dt];if(ne===void 0&&(dt==="instanceMatrix"&&E.instanceMatrix&&(ne=E.instanceMatrix),dt==="instanceColor"&&E.instanceColor&&(ne=E.instanceColor)),Kt===void 0||Kt.attribute!==ne||ne&&Kt.data!==ne.data)return!0;ht++}return r.attributesNum!==ht||r.index!==et}function v(E,F,Q,et){const ct={},lt=F.attributes;let ht=0;const yt=Q.getAttributes();for(const dt in yt)if(yt[dt].location>=0){let Kt=lt[dt];Kt===void 0&&(dt==="instanceMatrix"&&E.instanceMatrix&&(Kt=E.instanceMatrix),dt==="instanceColor"&&E.instanceColor&&(Kt=E.instanceColor));const ne={};ne.attribute=Kt,Kt&&Kt.data&&(ne.data=Kt.data),ct[dt]=ne,ht++}r.attributes=ct,r.attributesNum=ht,r.index=et}function y(){const E=r.newAttributes;for(let F=0,Q=E.length;F<Q;F++)E[F]=0}function g(E){p(E,0)}function p(E,F){const Q=r.newAttributes,et=r.enabledAttributes,ct=r.attributeDivisors;Q[E]=1,et[E]===0&&(n.enableVertexAttribArray(E),et[E]=1),ct[E]!==F&&(n.vertexAttribDivisor(E,F),ct[E]=F)}function C(){const E=r.newAttributes,F=r.enabledAttributes;for(let Q=0,et=F.length;Q<et;Q++)F[Q]!==E[Q]&&(n.disableVertexAttribArray(Q),F[Q]=0)}function A(E,F,Q,et,ct,lt,ht){ht===!0?n.vertexAttribIPointer(E,F,Q,ct,lt):n.vertexAttribPointer(E,F,Q,et,ct,lt)}function T(E,F,Q,et){y();const ct=et.attributes,lt=Q.getAttributes(),ht=F.defaultAttributeValues;for(const yt in lt){const dt=lt[yt];if(dt.location>=0){let Bt=ct[yt];if(Bt===void 0&&(yt==="instanceMatrix"&&E.instanceMatrix&&(Bt=E.instanceMatrix),yt==="instanceColor"&&E.instanceColor&&(Bt=E.instanceColor)),Bt!==void 0){const Kt=Bt.normalized,ne=Bt.itemSize,Se=t.get(Bt);if(Se===void 0)continue;const Xe=Se.buffer,xt=Se.type,Lt=Se.bytesPerElement,Yt=xt===n.INT||xt===n.UNSIGNED_INT||Bt.gpuType===wh;if(Bt.isInterleavedBufferAttribute){const Ot=Bt.data,fe=Ot.stride,Zt=Bt.offset;if(Ot.isInstancedInterleavedBuffer){for(let te=0;te<dt.locationSize;te++)p(dt.location+te,Ot.meshPerAttribute);E.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=Ot.meshPerAttribute*Ot.count)}else for(let te=0;te<dt.locationSize;te++)g(dt.location+te);n.bindBuffer(n.ARRAY_BUFFER,Xe);for(let te=0;te<dt.locationSize;te++)A(dt.location+te,ne/dt.locationSize,xt,Kt,fe*Lt,(Zt+ne/dt.locationSize*te)*Lt,Yt)}else{if(Bt.isInstancedBufferAttribute){for(let Ot=0;Ot<dt.locationSize;Ot++)p(dt.location+Ot,Bt.meshPerAttribute);E.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=Bt.meshPerAttribute*Bt.count)}else for(let Ot=0;Ot<dt.locationSize;Ot++)g(dt.location+Ot);n.bindBuffer(n.ARRAY_BUFFER,Xe);for(let Ot=0;Ot<dt.locationSize;Ot++)A(dt.location+Ot,ne/dt.locationSize,xt,Kt,ne*Lt,ne/dt.locationSize*Ot*Lt,Yt)}}else if(ht!==void 0){const Kt=ht[yt];if(Kt!==void 0)switch(Kt.length){case 2:n.vertexAttrib2fv(dt.location,Kt);break;case 3:n.vertexAttrib3fv(dt.location,Kt);break;case 4:n.vertexAttrib4fv(dt.location,Kt);break;default:n.vertexAttrib1fv(dt.location,Kt)}}}}C()}function U(){R();for(const E in i){const F=i[E];for(const Q in F){const et=F[Q];for(const ct in et)h(et[ct].object),delete et[ct];delete F[Q]}delete i[E]}}function k(E){if(i[E.id]===void 0)return;const F=i[E.id];for(const Q in F){const et=F[Q];for(const ct in et)h(et[ct].object),delete et[ct];delete F[Q]}delete i[E.id]}function N(E){for(const F in i){const Q=i[F];if(Q[E.id]===void 0)continue;const et=Q[E.id];for(const ct in et)h(et[ct].object),delete et[ct];delete Q[E.id]}}function R(){b(),o=!0,r!==s&&(r=s,d(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:R,resetDefaultState:b,dispose:U,releaseStatesOfGeometry:k,releaseStatesOfProgram:N,initAttributes:y,enableAttribute:g,disableUnusedAttributes:C}}function Lv(n,t,e){let i;function s(d){i=d}function r(d,h){n.drawArrays(i,d,h),e.update(h,i,1)}function o(d,h,u){u!==0&&(n.drawArraysInstanced(i,d,h,u),e.update(h,i,u))}function l(d,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,h,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v];e.update(m,i,1)}function c(d,h,u,f){if(u===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<d.length;v++)o(d[v],h[v],f[v]);else{m.multiDrawArraysInstancedWEBGL(i,d,0,h,0,f,0,u);let v=0;for(let y=0;y<u;y++)v+=h[y]*f[y];e.update(v,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function Dv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const N=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==Wi&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(N){const R=N===xa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==Ts&&i.convert(N)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==xs&&!R)}function c(N){if(N==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp";const h=c(d);h!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",h,"instead."),d=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),C=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=v>0,k=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:d,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:C,maxVaryings:A,maxFragmentUniforms:T,vertexTextures:U,maxSamples:k}}function Iv(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new ur,l=new Ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const m=u.length!==0||f||i!==0||s;return s=f,i=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){const v=u.clippingPlanes,y=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||v===null||v.length===0||r&&!g)r?h(null):d();else{const C=r?0:i,A=C*4;let T=p.clippingState||null;c.value=T,T=h(v,f,A,m);for(let U=0;U!==A;++U)T[U]=e[U];p.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=C}};function d(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,m,v){const y=u!==null?u.length:0;let g=null;if(y!==0){if(g=c.value,v!==!0||g===null){const p=m+y*4,C=f.matrixWorldInverse;l.getNormalMatrix(C),(g===null||g.length<p)&&(g=new Float32Array(p));for(let A=0,T=m;A!==y;++A,T+=4)o.copy(u[A]).applyMatrix4(C,l),o.normal.toArray(g,T),g[T+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}function kv(n){let t=new WeakMap;function e(o,l){return l===Id?o.mapping=go:l===kd&&(o.mapping=_o),o}function i(o){if(o&&o.isTexture){const l=o.mapping;if(l===Id||l===kd)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const d=new Y1(c.height);return d.fromEquirectangularTexture(n,o),t.set(o,d),o.addEventListener("dispose",s),e(d.texture,o.mapping)}else return null}}return o}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const ro=4,bf=[.125,.215,.35,.446,.526,.582],_r=20,Zc=new j0,wf=new se;let $c=null,Kc=0,jc=0,Jc=!1;const fr=(1+Math.sqrt(5))/2,eo=1/fr,Tf=[new B(-fr,eo,0),new B(fr,eo,0),new B(-eo,0,fr),new B(eo,0,fr),new B(0,fr,-eo),new B(0,fr,eo),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Uv=new B;class Ef{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:o=256,position:l=Uv}=r;$c=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,i,s,c,l),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($c,Kc,jc),this._renderer.xr.enabled=Jc,t.scissorTest=!1,gl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===go||t.mapping===_o?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$c=this._renderer.getRenderTarget(),Kc=this._renderer.getActiveCubeFace(),jc=this._renderer.getActiveMipmapLevel(),Jc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:qn,minFilter:qn,generateMipmaps:!1,type:xa,format:Wi,colorSpace:vo,depthBuffer:!1},s=Af(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Af(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Nv(r)),this._blurMaterial=Fv(r,t,e)}return s}_compileMaterial(t){const e=new nt(this._lodPlanes[0],t);this._renderer.compile(e,Zc)}_sceneToCubeUV(t,e,i,s,r){const c=new xi(90,1,e,i),d=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,m=u.toneMapping;u.getClearColor(wf),u.toneMapping=Ys,u.autoClear=!1;const v=new Ge({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),y=new nt(new As,v);let g=!1;const p=t.background;p?p.isColor&&(v.color.copy(p),t.background=null,g=!0):(v.color.copy(wf),g=!0);for(let C=0;C<6;C++){const A=C%3;A===0?(c.up.set(0,d[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[C],r.y,r.z)):A===1?(c.up.set(0,0,d[C]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[C],r.z)):(c.up.set(0,d[C],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[C]));const T=this._cubeSize;gl(s,A*T,C>2?T:0,T,T),u.setRenderTarget(s),g&&u.render(y,c),u.render(t,c)}y.geometry.dispose(),y.material.dispose(),u.toneMapping=m,u.autoClear=f,t.background=p}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===go||t.mapping===_o;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new nt(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=t;const c=this._cubeSize;gl(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,Zc)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=Tf[(s-r-1)%Tf.length];this._blur(t,r-1,r,o,l)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,l){const c=this._renderer,d=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new nt(this._lodPlanes[s],d),f=d.uniforms,m=this._sizeLods[i]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*_r-1),y=r/v,g=isFinite(r)?1+Math.floor(h*y):_r;g>_r&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${_r}`);const p=[];let C=0;for(let N=0;N<_r;++N){const R=N/y,b=Math.exp(-R*R/2);p.push(b),N===0?C+=b:N<g&&(C+=2*b)}for(let N=0;N<p.length;N++)p[N]=p[N]/C;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",l&&(f.poleAxis.value=l);const{_lodMax:A}=this;f.dTheta.value=v,f.mipInt.value=A-i;const T=this._sizeLods[s],U=3*T*(s>A-ro?s-A+ro:0),k=4*(this._cubeSize-T);gl(e,U,k,3*T,2*T),c.setRenderTarget(e),c.render(u,Zc)}}function Nv(n){const t=[],e=[],i=[];let s=n;const r=n-ro+1+bf.length;for(let o=0;o<r;o++){const l=Math.pow(2,s);e.push(l);let c=1/l;o>n-ro?c=bf[o-n+ro-1]:o===0&&(c=0),i.push(c);const d=1/(l-2),h=-d,u=1+d,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,v=6,y=3,g=2,p=1,C=new Float32Array(y*v*m),A=new Float32Array(g*v*m),T=new Float32Array(p*v*m);for(let k=0;k<m;k++){const N=k%3*2/3-1,R=k>2?0:-1,b=[N,R,0,N+2/3,R,0,N+2/3,R+1,0,N,R,0,N+2/3,R+1,0,N,R+1,0];C.set(b,y*v*k),A.set(f,g*v*k);const E=[k,k,k,k,k,k];T.set(E,p*v*k)}const U=new wn;U.setAttribute("position",new li(C,y)),U.setAttribute("uv",new li(A,g)),U.setAttribute("faceIndex",new li(T,p)),t.push(U),s>ro&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Af(n,t,e){const i=new Pr(n,t,e);return i.texture.mapping=Wl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function gl(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Fv(n,t,e){const i=new Float32Array(_r),s=new B(0,1,0);return new Ks({name:"SphericalGaussianBlur",defines:{n:_r,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:qs,depthTest:!1,depthWrite:!1})}function Cf(){return new Ks({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hh(),fragmentShader:`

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
		`,blending:qs,depthTest:!1,depthWrite:!1})}function Rf(){return new Ks({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qs,depthTest:!1,depthWrite:!1})}function Hh(){return`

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
	`}function zv(n){let t=new WeakMap,e=null;function i(l){if(l&&l.isTexture){const c=l.mapping,d=c===Id||c===kd,h=c===go||c===_o;if(d||h){let u=t.get(l);const f=u!==void 0?u.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return e===null&&(e=new Ef(n)),u=d?e.fromEquirectangular(l,u):e.fromCubemap(l,u),u.texture.pmremVersion=l.pmremVersion,t.set(l,u),u.texture;if(u!==void 0)return u.texture;{const m=l.image;return d&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Ef(n)),u=d?e.fromEquirectangular(l):e.fromCubemap(l),u.texture.pmremVersion=l.pmremVersion,t.set(l,u),l.addEventListener("dispose",r),u.texture):null}}}return l}function s(l){let c=0;const d=6;for(let h=0;h<d;h++)l[h]!==void 0&&c++;return c===d}function r(l){const c=l.target;c.removeEventListener("dispose",r);const d=t.get(c);d!==void 0&&(t.delete(c),d.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Bv(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Rl("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Ov(n,t,e,i){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const v in f.attributes)t.remove(f.attributes[v]);f.removeEventListener("dispose",o),delete s[f.id];const m=r.get(f);m&&(t.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function l(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const m in f)t.update(f[m],n.ARRAY_BUFFER)}function d(u){const f=[],m=u.index,v=u.attributes.position;let y=0;if(m!==null){const C=m.array;y=m.version;for(let A=0,T=C.length;A<T;A+=3){const U=C[A+0],k=C[A+1],N=C[A+2];f.push(U,k,k,N,N,U)}}else if(v!==void 0){const C=v.array;y=v.version;for(let A=0,T=C.length/3-1;A<T;A+=3){const U=A+0,k=A+1,N=A+2;f.push(U,k,k,N,N,U)}}else return;const g=new(L0(f)?U0:k0)(f,1);g.version=y;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const f=r.get(u);if(f){const m=u.index;m!==null&&f.version<m.version&&d(u)}else d(u);return r.get(u)}return{get:l,update:c,getWireframeAttribute:h}}function Hv(n,t,e){let i;function s(f){i=f}let r,o;function l(f){r=f.type,o=f.bytesPerElement}function c(f,m){n.drawElements(i,m,r,f*o),e.update(m,i,1)}function d(f,m,v){v!==0&&(n.drawElementsInstanced(i,m,r,f*o,v),e.update(m,i,v))}function h(f,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,r,f,0,v);let g=0;for(let p=0;p<v;p++)g+=m[p];e.update(g,i,1)}function u(f,m,v,y){if(v===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)d(f[p]/o,m[p],y[p]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,r,f,0,y,0,v);let p=0;for(let C=0;C<v;C++)p+=m[C]*y[C];e.update(p,i,1)}}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Gv(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,l){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=l*(r/3);break;case n.LINES:e.lines+=l*(r/2);break;case n.LINE_STRIP:e.lines+=l*(r-1);break;case n.LINE_LOOP:e.lines+=l*r;break;case n.POINTS:e.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Vv(n,t,e){const i=new WeakMap,s=new cn;function r(o,l,c){const d=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(l);if(f===void 0||f.count!==u){let E=function(){R.dispose(),i.delete(l),l.removeEventListener("dispose",E)};var m=E;f!==void 0&&f.texture.dispose();const v=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],C=l.morphAttributes.normal||[],A=l.morphAttributes.color||[];let T=0;v===!0&&(T=1),y===!0&&(T=2),g===!0&&(T=3);let U=l.attributes.position.count*T,k=1;U>t.maxTextureSize&&(k=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const N=new Float32Array(U*k*4*u),R=new D0(N,U,k,u);R.type=xs,R.needsUpdate=!0;const b=T*4;for(let F=0;F<u;F++){const Q=p[F],et=C[F],ct=A[F],lt=U*k*4*F;for(let ht=0;ht<Q.count;ht++){const yt=ht*b;v===!0&&(s.fromBufferAttribute(Q,ht),N[lt+yt+0]=s.x,N[lt+yt+1]=s.y,N[lt+yt+2]=s.z,N[lt+yt+3]=0),y===!0&&(s.fromBufferAttribute(et,ht),N[lt+yt+4]=s.x,N[lt+yt+5]=s.y,N[lt+yt+6]=s.z,N[lt+yt+7]=0),g===!0&&(s.fromBufferAttribute(ct,ht),N[lt+yt+8]=s.x,N[lt+yt+9]=s.y,N[lt+yt+10]=s.z,N[lt+yt+11]=ct.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new ft(U,k)},i.set(l,f),l.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let v=0;for(let g=0;g<d.length;g++)v+=d[g];const y=l.morphTargetsRelative?1:1-v;c.getUniforms().setValue(n,"morphTargetBaseInfluence",y),c.getUniforms().setValue(n,"morphTargetInfluences",d)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Wv(n,t,e,i){let s=new WeakMap;function r(c){const d=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==d&&(t.update(u),s.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==d&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==d&&(f.update(),s.set(f,d))}return u}function o(){s=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:r,dispose:o}}const Q0=new ei,Pf=new H0(1,1),tp=new D0,ep=new P1,np=new z0,Lf=[],Df=[],If=new Float32Array(16),kf=new Float32Array(9),Uf=new Float32Array(4);function Eo(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),t!==0){i.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,n[o].toArray(r,l)}return r}function zn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Bn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Zl(n,t){let e=Df[t];e===void 0&&(e=new Int32Array(t),Df[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Xv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function qv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(zn(e,t))return;n.uniform2fv(this.addr,t),Bn(e,t)}}function Yv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(zn(e,t))return;n.uniform3fv(this.addr,t),Bn(e,t)}}function Zv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(zn(e,t))return;n.uniform4fv(this.addr,t),Bn(e,t)}}function $v(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(zn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Bn(e,t)}else{if(zn(e,i))return;Uf.set(i),n.uniformMatrix2fv(this.addr,!1,Uf),Bn(e,i)}}function Kv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(zn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Bn(e,t)}else{if(zn(e,i))return;kf.set(i),n.uniformMatrix3fv(this.addr,!1,kf),Bn(e,i)}}function jv(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(zn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Bn(e,t)}else{if(zn(e,i))return;If.set(i),n.uniformMatrix4fv(this.addr,!1,If),Bn(e,i)}}function Jv(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Qv(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(zn(e,t))return;n.uniform2iv(this.addr,t),Bn(e,t)}}function tx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(zn(e,t))return;n.uniform3iv(this.addr,t),Bn(e,t)}}function ex(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(zn(e,t))return;n.uniform4iv(this.addr,t),Bn(e,t)}}function nx(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function ix(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(zn(e,t))return;n.uniform2uiv(this.addr,t),Bn(e,t)}}function sx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(zn(e,t))return;n.uniform3uiv(this.addr,t),Bn(e,t)}}function rx(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(zn(e,t))return;n.uniform4uiv(this.addr,t),Bn(e,t)}}function ox(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Pf.compareFunction=P0,r=Pf):r=Q0,e.setTexture2D(t||r,s)}function ax(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ep,s)}function lx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||np,s)}function cx(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||tp,s)}function dx(n){switch(n){case 5126:return Xv;case 35664:return qv;case 35665:return Yv;case 35666:return Zv;case 35674:return $v;case 35675:return Kv;case 35676:return jv;case 5124:case 35670:return Jv;case 35667:case 35671:return Qv;case 35668:case 35672:return tx;case 35669:case 35673:return ex;case 5125:return nx;case 36294:return ix;case 36295:return sx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return ax;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}}function hx(n,t){n.uniform1fv(this.addr,t)}function ux(n,t){const e=Eo(t,this.size,2);n.uniform2fv(this.addr,e)}function fx(n,t){const e=Eo(t,this.size,3);n.uniform3fv(this.addr,e)}function px(n,t){const e=Eo(t,this.size,4);n.uniform4fv(this.addr,e)}function mx(n,t){const e=Eo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function gx(n,t){const e=Eo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function _x(n,t){const e=Eo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function vx(n,t){n.uniform1iv(this.addr,t)}function xx(n,t){n.uniform2iv(this.addr,t)}function yx(n,t){n.uniform3iv(this.addr,t)}function Mx(n,t){n.uniform4iv(this.addr,t)}function Sx(n,t){n.uniform1uiv(this.addr,t)}function bx(n,t){n.uniform2uiv(this.addr,t)}function wx(n,t){n.uniform3uiv(this.addr,t)}function Tx(n,t){n.uniform4uiv(this.addr,t)}function Ex(n,t,e){const i=this.cache,s=t.length,r=Zl(e,s);zn(i,r)||(n.uniform1iv(this.addr,r),Bn(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Q0,r[o])}function Ax(n,t,e){const i=this.cache,s=t.length,r=Zl(e,s);zn(i,r)||(n.uniform1iv(this.addr,r),Bn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ep,r[o])}function Cx(n,t,e){const i=this.cache,s=t.length,r=Zl(e,s);zn(i,r)||(n.uniform1iv(this.addr,r),Bn(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||np,r[o])}function Rx(n,t,e){const i=this.cache,s=t.length,r=Zl(e,s);zn(i,r)||(n.uniform1iv(this.addr,r),Bn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tp,r[o])}function Px(n){switch(n){case 5126:return hx;case 35664:return ux;case 35665:return fx;case 35666:return px;case 35674:return mx;case 35675:return gx;case 35676:return _x;case 5124:case 35670:return vx;case 35667:case 35671:return xx;case 35668:case 35672:return yx;case 35669:case 35673:return Mx;case 5125:return Sx;case 36294:return bx;case 36295:return wx;case 36296:return Tx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ex;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return Cx;case 36289:case 36303:case 36311:case 36292:return Rx}}class Lx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=dx(e.type)}}class Dx{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Px(e.type)}}class Ix{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const l=s[r];l.setValue(t,e[l.id],i)}}}const Qc=/(\w+)(\])?(\[|\.)?/g;function Nf(n,t){n.seq.push(t),n.map[t.id]=t}function kx(n,t,e){const i=n.name,s=i.length;for(Qc.lastIndex=0;;){const r=Qc.exec(i),o=Qc.lastIndex;let l=r[1];const c=r[2]==="]",d=r[3];if(c&&(l=l|0),d===void 0||d==="["&&o+2===s){Nf(e,d===void 0?new Lx(l,n,t):new Dx(l,n,t));break}else{let u=e.map[l];u===void 0&&(u=new Ix(l),Nf(e,u)),e=u}}}class Ll{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);kx(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const l=e[r],c=i[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function Ff(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Ux=37297;let Nx=0;function Fx(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const l=o+1;i.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return i.join(`
`)}const zf=new Ce;function zx(n){je._getMatrix(zf,je.workingColorSpace,n);const t=`mat3( ${zf.elements.map(e=>e.toFixed(4))} )`;switch(je.getTransfer(n)){case kl:return[t,"LinearTransferOETF"];case ln:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Bf(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Fx(n.getShaderSource(t),o)}else return s}function Bx(n,t){const e=zx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ox(n,t){let e;switch(t){case Gm:e="Linear";break;case Vm:e="Reinhard";break;case Wm:e="Cineon";break;case _0:e="ACESFilmic";break;case qm:e="AgX";break;case Ym:e="Neutral";break;case Xm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _l=new B;function Hx(){je.getLuminanceCoefficients(_l);const n=_l.x.toFixed(4),t=_l.y.toFixed(4),e=_l.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Gx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function Vx(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Wx(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:l}}return e}function jo(n){return n!==""}function Of(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(n){return n.replace(Xx,Yx)}const qx=new Map;function Yx(n,t){let e=Le[t];if(e===void 0){const i=qx.get(t);if(i!==void 0)e=Le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return mh(e)}const Zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(n){return n.replace(Zx,$x)}function $x(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vf(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Kx(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===p0?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===m0?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===gs&&(t="SHADOWMAP_TYPE_VSM"),t}function jx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case go:case _o:t="ENVMAP_TYPE_CUBE";break;case Wl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Jx(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case _o:t="ENVMAP_MODE_REFRACTION";break}return t}function Qx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case g0:t="ENVMAP_BLENDING_MULTIPLY";break;case Om:t="ENVMAP_BLENDING_MIX";break;case Hm:t="ENVMAP_BLENDING_ADD";break}return t}function ty(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function ey(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,l=e.fragmentShader;const c=Kx(e),d=jx(e),h=Jx(e),u=Qx(e),f=ty(e),m=Gx(e),v=Vx(r),y=s.createProgram();let g,p,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(jo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(jo).join(`
`),p.length>0&&(p+=`
`)):(g=[Vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),p=[Vf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ys?"#define TONE_MAPPING":"",e.toneMapping!==Ys?Le.tonemapping_pars_fragment:"",e.toneMapping!==Ys?Ox("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,Bx("linearToOutputTexel",e.outputColorSpace),Hx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jo).join(`
`)),o=mh(o),o=Of(o,e),o=Hf(o,e),l=mh(l),l=Of(l,e),l=Hf(l,e),o=Gf(o),l=Gf(l),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===zu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const A=C+g+o,T=C+p+l,U=Ff(s,s.VERTEX_SHADER,A),k=Ff(s,s.FRAGMENT_SHADER,T);s.attachShader(y,U),s.attachShader(y,k),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function N(F){if(n.debug.checkShaderErrors){const Q=s.getProgramInfoLog(y).trim(),et=s.getShaderInfoLog(U).trim(),ct=s.getShaderInfoLog(k).trim();let lt=!0,ht=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(lt=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,U,k);else{const yt=Bf(s,U,"vertex"),dt=Bf(s,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+Q+`
`+yt+`
`+dt)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(et===""||ct==="")&&(ht=!1);ht&&(F.diagnostics={runnable:lt,programLog:Q,vertexShader:{log:et,prefix:g},fragmentShader:{log:ct,prefix:p}})}s.deleteShader(U),s.deleteShader(k),R=new Ll(s,y),b=Wx(s,y)}let R;this.getUniforms=function(){return R===void 0&&N(this),R};let b;this.getAttributes=function(){return b===void 0&&N(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(y,Ux)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nx++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=U,this.fragmentShader=k,this}let ny=0;class iy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new sy(t),e.set(t,i)),i}}class sy{constructor(t){this.id=ny++,this.code=t,this.usedTimes=0}}function ry(n,t,e,i,s,r,o){const l=new Dh,c=new iy,d=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(b){return d.add(b),b===0?"uv":`uv${b}`}function g(b,E,F,Q,et){const ct=Q.fog,lt=et.geometry,ht=b.isMeshStandardMaterial?Q.environment:null,yt=(b.isMeshStandardMaterial?e:t).get(b.envMap||ht),dt=yt&&yt.mapping===Wl?yt.image.height:null,Bt=v[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));const Kt=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,ne=Kt!==void 0?Kt.length:0;let Se=0;lt.morphAttributes.position!==void 0&&(Se=1),lt.morphAttributes.normal!==void 0&&(Se=2),lt.morphAttributes.color!==void 0&&(Se=3);let Xe,xt,Lt,Yt;if(Bt){const $e=ts[Bt];Xe=$e.vertexShader,xt=$e.fragmentShader}else Xe=b.vertexShader,xt=b.fragmentShader,c.update(b),Lt=c.getVertexShaderID(b),Yt=c.getFragmentShaderID(b);const Ot=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),Zt=et.isInstancedMesh===!0,te=et.isBatchedMesh===!0,zt=!!b.map,Ae=!!b.matcap,Ee=!!yt,O=!!b.aoMap,hn=!!b.lightMap,St=!!b.bumpMap,At=!!b.normalMap,mt=!!b.displacementMap,Nt=!!b.emissiveMap,_t=!!b.metalnessMap,I=!!b.roughnessMap,_=b.anisotropy>0,a=b.clearcoat>0,w=b.dispersion>0,S=b.iridescence>0,L=b.sheen>0,V=b.transmission>0,X=_&&!!b.anisotropyMap,st=a&&!!b.clearcoatMap,Ct=a&&!!b.clearcoatNormalMap,it=a&&!!b.clearcoatRoughnessMap,pt=S&&!!b.iridescenceMap,Ht=S&&!!b.iridescenceThicknessMap,jt=L&&!!b.sheenColorMap,Tt=L&&!!b.sheenRoughnessMap,oe=!!b.specularMap,_e=!!b.specularColorMap,ze=!!b.specularIntensityMap,Y=V&&!!b.transmissionMap,Pt=V&&!!b.thicknessMap,tt=!!b.gradientMap,wt=!!b.alphaMap,Jt=b.alphaTest>0,Vt=!!b.alphaHash,be=!!b.extensions;let mn=Ys;b.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(mn=n.toneMapping);const On={shaderID:Bt,shaderType:b.type,shaderName:b.name,vertexShader:Xe,fragmentShader:xt,defines:b.defines,customVertexShaderID:Lt,customFragmentShaderID:Yt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:te,batchingColor:te&&et._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&et.instanceColor!==null,instancingMorph:Zt&&et.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ot===null?n.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:vo,alphaToCoverage:!!b.alphaToCoverage,map:zt,matcap:Ae,envMap:Ee,envMapMode:Ee&&yt.mapping,envMapCubeUVHeight:dt,aoMap:O,lightMap:hn,bumpMap:St,normalMap:At,displacementMap:f&&mt,emissiveMap:Nt,normalMapObjectSpace:At&&b.normalMapType===jm,normalMapTangentSpace:At&&b.normalMapType===R0,metalnessMap:_t,roughnessMap:I,anisotropy:_,anisotropyMap:X,clearcoat:a,clearcoatMap:st,clearcoatNormalMap:Ct,clearcoatRoughnessMap:it,dispersion:w,iridescence:S,iridescenceMap:pt,iridescenceThicknessMap:Ht,sheen:L,sheenColorMap:jt,sheenRoughnessMap:Tt,specularMap:oe,specularColorMap:_e,specularIntensityMap:ze,transmission:V,transmissionMap:Y,thicknessMap:Pt,gradientMap:tt,opaque:b.transparent===!1&&b.blending===ao&&b.alphaToCoverage===!1,alphaMap:wt,alphaTest:Jt,alphaHash:Vt,combine:b.combine,mapUv:zt&&y(b.map.channel),aoMapUv:O&&y(b.aoMap.channel),lightMapUv:hn&&y(b.lightMap.channel),bumpMapUv:St&&y(b.bumpMap.channel),normalMapUv:At&&y(b.normalMap.channel),displacementMapUv:mt&&y(b.displacementMap.channel),emissiveMapUv:Nt&&y(b.emissiveMap.channel),metalnessMapUv:_t&&y(b.metalnessMap.channel),roughnessMapUv:I&&y(b.roughnessMap.channel),anisotropyMapUv:X&&y(b.anisotropyMap.channel),clearcoatMapUv:st&&y(b.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&y(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&y(b.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&y(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&y(b.iridescenceThicknessMap.channel),sheenColorMapUv:jt&&y(b.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&y(b.sheenRoughnessMap.channel),specularMapUv:oe&&y(b.specularMap.channel),specularColorMapUv:_e&&y(b.specularColorMap.channel),specularIntensityMapUv:ze&&y(b.specularIntensityMap.channel),transmissionMapUv:Y&&y(b.transmissionMap.channel),thicknessMapUv:Pt&&y(b.thicknessMap.channel),alphaMapUv:wt&&y(b.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(At||_),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!lt.attributes.uv&&(zt||wt),fog:!!ct,useFog:b.fog===!0,fogExp2:!!ct&&ct.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:fe,skinning:et.isSkinnedMesh===!0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Se,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:mn,decodeVideoTexture:zt&&b.map.isVideoTexture===!0&&je.getTransfer(b.map.colorSpace)===ln,decodeVideoTextureEmissive:Nt&&b.emissiveMap.isVideoTexture===!0&&je.getTransfer(b.emissiveMap.colorSpace)===ln,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Qn,flipSided:b.side===ti,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:be&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&b.extensions.multiDraw===!0||te)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return On.vertexUv1s=d.has(1),On.vertexUv2s=d.has(2),On.vertexUv3s=d.has(3),d.clear(),On}function p(b){const E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(const F in b.defines)E.push(F),E.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(C(E,b),A(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function C(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function A(b,E){l.disableAll(),E.supportsVertexTextures&&l.enable(0),E.instancing&&l.enable(1),E.instancingColor&&l.enable(2),E.instancingMorph&&l.enable(3),E.matcap&&l.enable(4),E.envMap&&l.enable(5),E.normalMapObjectSpace&&l.enable(6),E.normalMapTangentSpace&&l.enable(7),E.clearcoat&&l.enable(8),E.iridescence&&l.enable(9),E.alphaTest&&l.enable(10),E.vertexColors&&l.enable(11),E.vertexAlphas&&l.enable(12),E.vertexUv1s&&l.enable(13),E.vertexUv2s&&l.enable(14),E.vertexUv3s&&l.enable(15),E.vertexTangents&&l.enable(16),E.anisotropy&&l.enable(17),E.alphaHash&&l.enable(18),E.batching&&l.enable(19),E.dispersion&&l.enable(20),E.batchingColor&&l.enable(21),b.push(l.mask),l.disableAll(),E.fog&&l.enable(0),E.useFog&&l.enable(1),E.flatShading&&l.enable(2),E.logarithmicDepthBuffer&&l.enable(3),E.reverseDepthBuffer&&l.enable(4),E.skinning&&l.enable(5),E.morphTargets&&l.enable(6),E.morphNormals&&l.enable(7),E.morphColors&&l.enable(8),E.premultipliedAlpha&&l.enable(9),E.shadowMapEnabled&&l.enable(10),E.doubleSided&&l.enable(11),E.flipSided&&l.enable(12),E.useDepthPacking&&l.enable(13),E.dithering&&l.enable(14),E.transmission&&l.enable(15),E.sheen&&l.enable(16),E.opaque&&l.enable(17),E.pointsUvs&&l.enable(18),E.decodeVideoTexture&&l.enable(19),E.decodeVideoTextureEmissive&&l.enable(20),E.alphaToCoverage&&l.enable(21),b.push(l.mask)}function T(b){const E=v[b.type];let F;if(E){const Q=ts[E];F=V1.clone(Q.uniforms)}else F=b.uniforms;return F}function U(b,E){let F;for(let Q=0,et=h.length;Q<et;Q++){const ct=h[Q];if(ct.cacheKey===E){F=ct,++F.usedTimes;break}}return F===void 0&&(F=new ey(n,E,b,r),h.push(F)),F}function k(b){if(--b.usedTimes===0){const E=h.indexOf(b);h[E]=h[h.length-1],h.pop(),b.destroy()}}function N(b){c.remove(b)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:T,acquireProgram:U,releaseProgram:k,releaseShaderCache:N,programs:h,dispose:R}}function oy(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function s(o,l,c){n.get(o)[l]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function ay(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Wf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xf(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u,f,m,v,y,g){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:m,groupOrder:v,renderOrder:u.renderOrder,z:y,group:g},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=m,p.groupOrder=v,p.renderOrder=u.renderOrder,p.z=y,p.group=g),t++,p}function l(u,f,m,v,y,g){const p=o(u,f,m,v,y,g);m.transmission>0?i.push(p):m.transparent===!0?s.push(p):e.push(p)}function c(u,f,m,v,y,g){const p=o(u,f,m,v,y,g);m.transmission>0?i.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function d(u,f){e.length>1&&e.sort(u||ay),i.length>1&&i.sort(f||Wf),s.length>1&&s.sort(f||Wf)}function h(){for(let u=t,f=n.length;u<f;u++){const m=n[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:d}}function ly(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new Xf,n.set(i,[o])):s>=r.length?(o=new Xf,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function cy(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new se};break;case"SpotLight":e={position:new B,direction:new B,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function dy(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let hy=0;function uy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function fy(n){const t=new cy,e=dy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new B);const s=new B,r=new dn,o=new dn;function l(d){let h=0,u=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,v=0,y=0,g=0,p=0,C=0,A=0,T=0,U=0,k=0,N=0;d.sort(uy);for(let b=0,E=d.length;b<E;b++){const F=d[b],Q=F.color,et=F.intensity,ct=F.distance,lt=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=Q.r*et,u+=Q.g*et,f+=Q.b*et;else if(F.isLightProbe){for(let ht=0;ht<9;ht++)i.probe[ht].addScaledVector(F.sh.coefficients[ht],et);N++}else if(F.isDirectionalLight){const ht=t.get(F);if(ht.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const yt=F.shadow,dt=e.get(F);dt.shadowIntensity=yt.intensity,dt.shadowBias=yt.bias,dt.shadowNormalBias=yt.normalBias,dt.shadowRadius=yt.radius,dt.shadowMapSize=yt.mapSize,i.directionalShadow[m]=dt,i.directionalShadowMap[m]=lt,i.directionalShadowMatrix[m]=F.shadow.matrix,C++}i.directional[m]=ht,m++}else if(F.isSpotLight){const ht=t.get(F);ht.position.setFromMatrixPosition(F.matrixWorld),ht.color.copy(Q).multiplyScalar(et),ht.distance=ct,ht.coneCos=Math.cos(F.angle),ht.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ht.decay=F.decay,i.spot[y]=ht;const yt=F.shadow;if(F.map&&(i.spotLightMap[U]=F.map,U++,yt.updateMatrices(F),F.castShadow&&k++),i.spotLightMatrix[y]=yt.matrix,F.castShadow){const dt=e.get(F);dt.shadowIntensity=yt.intensity,dt.shadowBias=yt.bias,dt.shadowNormalBias=yt.normalBias,dt.shadowRadius=yt.radius,dt.shadowMapSize=yt.mapSize,i.spotShadow[y]=dt,i.spotShadowMap[y]=lt,T++}y++}else if(F.isRectAreaLight){const ht=t.get(F);ht.color.copy(Q).multiplyScalar(et),ht.halfWidth.set(F.width*.5,0,0),ht.halfHeight.set(0,F.height*.5,0),i.rectArea[g]=ht,g++}else if(F.isPointLight){const ht=t.get(F);if(ht.color.copy(F.color).multiplyScalar(F.intensity),ht.distance=F.distance,ht.decay=F.decay,F.castShadow){const yt=F.shadow,dt=e.get(F);dt.shadowIntensity=yt.intensity,dt.shadowBias=yt.bias,dt.shadowNormalBias=yt.normalBias,dt.shadowRadius=yt.radius,dt.shadowMapSize=yt.mapSize,dt.shadowCameraNear=yt.camera.near,dt.shadowCameraFar=yt.camera.far,i.pointShadow[v]=dt,i.pointShadowMap[v]=lt,i.pointShadowMatrix[v]=F.shadow.matrix,A++}i.point[v]=ht,v++}else if(F.isHemisphereLight){const ht=t.get(F);ht.skyColor.copy(F.color).multiplyScalar(et),ht.groundColor.copy(F.groundColor).multiplyScalar(et),i.hemi[p]=ht,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qt.LTC_FLOAT_1,i.rectAreaLTC2=qt.LTC_FLOAT_2):(i.rectAreaLTC1=qt.LTC_HALF_1,i.rectAreaLTC2=qt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const R=i.hash;(R.directionalLength!==m||R.pointLength!==v||R.spotLength!==y||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==C||R.numPointShadows!==A||R.numSpotShadows!==T||R.numSpotMaps!==U||R.numLightProbes!==N)&&(i.directional.length=m,i.spot.length=y,i.rectArea.length=g,i.point.length=v,i.hemi.length=p,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=A,i.pointShadowMap.length=A,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=A,i.spotLightMatrix.length=T+U-k,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=N,R.directionalLength=m,R.pointLength=v,R.spotLength=y,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=C,R.numPointShadows=A,R.numSpotShadows=T,R.numSpotMaps=U,R.numLightProbes=N,i.version=hy++)}function c(d,h){let u=0,f=0,m=0,v=0,y=0;const g=h.matrixWorldInverse;for(let p=0,C=d.length;p<C;p++){const A=d[p];if(A.isDirectionalLight){const T=i.directional[u];T.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),u++}else if(A.isSpotLight){const T=i.spot[m];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),m++}else if(A.isRectAreaLight){const T=i.rectArea[v];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(A.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(A.width*.5,0,0),T.halfHeight.set(0,A.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),v++}else if(A.isPointLight){const T=i.point[f];T.position.setFromMatrixPosition(A.matrixWorld),T.position.applyMatrix4(g),f++}else if(A.isHemisphereLight){const T=i.hemi[y];T.direction.setFromMatrixPosition(A.matrixWorld),T.direction.transformDirection(g),y++}}}return{setup:l,setupView:c,state:i}}function qf(n){const t=new fy(n),e=[],i=[];function s(h){d.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function l(){t.setup(e)}function c(h){t.setupView(e,h)}const d={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:d,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function py(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let l;return o===void 0?(l=new qf(n),t.set(s,[l])):r>=o.length?(l=new qf(n),o.push(l)):l=o[r],l}function i(){t=new WeakMap}return{get:e,dispose:i}}const my=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gy=`uniform sampler2D shadow_pass;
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
}`;function _y(n,t,e){let i=new kh;const s=new ft,r=new ft,o=new cn,l=new kg({depthPacking:Km}),c=new Ug,d={},h=e.maxTextureSize,u={[$s]:ti,[ti]:$s,[Qn]:Qn},f=new Ks({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:my,fragmentShader:gy}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const v=new wn;v.setAttribute("position",new li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new nt(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=p0;let p=this.type;this.render=function(k,N,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||k.length===0)return;const b=n.getRenderTarget(),E=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),Q=n.state;Q.setBlending(qs),Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const et=p!==gs&&this.type===gs,ct=p===gs&&this.type!==gs;for(let lt=0,ht=k.length;lt<ht;lt++){const yt=k[lt],dt=yt.shadow;if(dt===void 0){console.warn("THREE.WebGLShadowMap:",yt,"has no shadow.");continue}if(dt.autoUpdate===!1&&dt.needsUpdate===!1)continue;s.copy(dt.mapSize);const Bt=dt.getFrameExtents();if(s.multiply(Bt),r.copy(dt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Bt.x),s.x=r.x*Bt.x,dt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Bt.y),s.y=r.y*Bt.y,dt.mapSize.y=r.y)),dt.map===null||et===!0||ct===!0){const ne=this.type!==gs?{minFilter:Yi,magFilter:Yi}:{};dt.map!==null&&dt.map.dispose(),dt.map=new Pr(s.x,s.y,ne),dt.map.texture.name=yt.name+".shadowMap",dt.camera.updateProjectionMatrix()}n.setRenderTarget(dt.map),n.clear();const Kt=dt.getViewportCount();for(let ne=0;ne<Kt;ne++){const Se=dt.getViewport(ne);o.set(r.x*Se.x,r.y*Se.y,r.x*Se.z,r.y*Se.w),Q.viewport(o),dt.updateMatrices(yt,ne),i=dt.getFrustum(),T(N,R,dt.camera,yt,this.type)}dt.isPointLightShadow!==!0&&this.type===gs&&C(dt,R),dt.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(b,E,F)};function C(k,N){const R=t.update(y);f.defines.VSM_SAMPLES!==k.blurSamples&&(f.defines.VSM_SAMPLES=k.blurSamples,m.defines.VSM_SAMPLES=k.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new Pr(s.x,s.y)),f.uniforms.shadow_pass.value=k.map.texture,f.uniforms.resolution.value=k.mapSize,f.uniforms.radius.value=k.radius,n.setRenderTarget(k.mapPass),n.clear(),n.renderBufferDirect(N,null,R,f,y,null),m.uniforms.shadow_pass.value=k.mapPass.texture,m.uniforms.resolution.value=k.mapSize,m.uniforms.radius.value=k.radius,n.setRenderTarget(k.map),n.clear(),n.renderBufferDirect(N,null,R,m,y,null)}function A(k,N,R,b){let E=null;const F=R.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(F!==void 0)E=F;else if(E=R.isPointLight===!0?c:l,n.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){const Q=E.uuid,et=N.uuid;let ct=d[Q];ct===void 0&&(ct={},d[Q]=ct);let lt=ct[et];lt===void 0&&(lt=E.clone(),ct[et]=lt,N.addEventListener("dispose",U)),E=lt}if(E.visible=N.visible,E.wireframe=N.wireframe,b===gs?E.side=N.shadowSide!==null?N.shadowSide:N.side:E.side=N.shadowSide!==null?N.shadowSide:u[N.side],E.alphaMap=N.alphaMap,E.alphaTest=N.alphaTest,E.map=N.map,E.clipShadows=N.clipShadows,E.clippingPlanes=N.clippingPlanes,E.clipIntersection=N.clipIntersection,E.displacementMap=N.displacementMap,E.displacementScale=N.displacementScale,E.displacementBias=N.displacementBias,E.wireframeLinewidth=N.wireframeLinewidth,E.linewidth=N.linewidth,R.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const Q=n.properties.get(E);Q.light=R}return E}function T(k,N,R,b,E){if(k.visible===!1)return;if(k.layers.test(N.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&E===gs)&&(!k.frustumCulled||i.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,k.matrixWorld);const et=t.update(k),ct=k.material;if(Array.isArray(ct)){const lt=et.groups;for(let ht=0,yt=lt.length;ht<yt;ht++){const dt=lt[ht],Bt=ct[dt.materialIndex];if(Bt&&Bt.visible){const Kt=A(k,Bt,b,E);k.onBeforeShadow(n,k,N,R,et,Kt,dt),n.renderBufferDirect(R,null,et,Kt,k,dt),k.onAfterShadow(n,k,N,R,et,Kt,dt)}}}else if(ct.visible){const lt=A(k,ct,b,E);k.onBeforeShadow(n,k,N,R,et,lt,null),n.renderBufferDirect(R,null,et,lt,k,null),k.onAfterShadow(n,k,N,R,et,lt,null)}}const Q=k.children;for(let et=0,ct=Q.length;et<ct;et++)T(Q[et],N,R,b,E)}function U(k){k.target.removeEventListener("dispose",U);for(const R in d){const b=d[R],E=k.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}const vy={[Ed]:Ad,[Cd]:Ld,[Rd]:Dd,[mo]:Pd,[Ad]:Ed,[Ld]:Cd,[Dd]:Rd,[Pd]:mo};function xy(n,t){function e(){let Y=!1;const Pt=new cn;let tt=null;const wt=new cn(0,0,0,0);return{setMask:function(Jt){tt!==Jt&&!Y&&(n.colorMask(Jt,Jt,Jt,Jt),tt=Jt)},setLocked:function(Jt){Y=Jt},setClear:function(Jt,Vt,be,mn,On){On===!0&&(Jt*=mn,Vt*=mn,be*=mn),Pt.set(Jt,Vt,be,mn),wt.equals(Pt)===!1&&(n.clearColor(Jt,Vt,be,mn),wt.copy(Pt))},reset:function(){Y=!1,tt=null,wt.set(-1,0,0,0)}}}function i(){let Y=!1,Pt=!1,tt=null,wt=null,Jt=null;return{setReversed:function(Vt){if(Pt!==Vt){const be=t.get("EXT_clip_control");Vt?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),Pt=Vt;const mn=Jt;Jt=null,this.setClear(mn)}},getReversed:function(){return Pt},setTest:function(Vt){Vt?Ot(n.DEPTH_TEST):fe(n.DEPTH_TEST)},setMask:function(Vt){tt!==Vt&&!Y&&(n.depthMask(Vt),tt=Vt)},setFunc:function(Vt){if(Pt&&(Vt=vy[Vt]),wt!==Vt){switch(Vt){case Ed:n.depthFunc(n.NEVER);break;case Ad:n.depthFunc(n.ALWAYS);break;case Cd:n.depthFunc(n.LESS);break;case mo:n.depthFunc(n.LEQUAL);break;case Rd:n.depthFunc(n.EQUAL);break;case Pd:n.depthFunc(n.GEQUAL);break;case Ld:n.depthFunc(n.GREATER);break;case Dd:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}wt=Vt}},setLocked:function(Vt){Y=Vt},setClear:function(Vt){Jt!==Vt&&(Pt&&(Vt=1-Vt),n.clearDepth(Vt),Jt=Vt)},reset:function(){Y=!1,tt=null,wt=null,Jt=null,Pt=!1}}}function s(){let Y=!1,Pt=null,tt=null,wt=null,Jt=null,Vt=null,be=null,mn=null,On=null;return{setTest:function($e){Y||($e?Ot(n.STENCIL_TEST):fe(n.STENCIL_TEST))},setMask:function($e){Pt!==$e&&!Y&&(n.stencilMask($e),Pt=$e)},setFunc:function($e,ci,Di){(tt!==$e||wt!==ci||Jt!==Di)&&(n.stencilFunc($e,ci,Di),tt=$e,wt=ci,Jt=Di)},setOp:function($e,ci,Di){(Vt!==$e||be!==ci||mn!==Di)&&(n.stencilOp($e,ci,Di),Vt=$e,be=ci,mn=Di)},setLocked:function($e){Y=$e},setClear:function($e){On!==$e&&(n.clearStencil($e),On=$e)},reset:function(){Y=!1,Pt=null,tt=null,wt=null,Jt=null,Vt=null,be=null,mn=null,On=null}}}const r=new e,o=new i,l=new s,c=new WeakMap,d=new WeakMap;let h={},u={},f=new WeakMap,m=[],v=null,y=!1,g=null,p=null,C=null,A=null,T=null,U=null,k=null,N=new se(0,0,0),R=0,b=!1,E=null,F=null,Q=null,et=null,ct=null;const lt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ht=!1,yt=0;const dt=n.getParameter(n.VERSION);dt.indexOf("WebGL")!==-1?(yt=parseFloat(/^WebGL (\d)/.exec(dt)[1]),ht=yt>=1):dt.indexOf("OpenGL ES")!==-1&&(yt=parseFloat(/^OpenGL ES (\d)/.exec(dt)[1]),ht=yt>=2);let Bt=null,Kt={};const ne=n.getParameter(n.SCISSOR_BOX),Se=n.getParameter(n.VIEWPORT),Xe=new cn().fromArray(ne),xt=new cn().fromArray(Se);function Lt(Y,Pt,tt,wt){const Jt=new Uint8Array(4),Vt=n.createTexture();n.bindTexture(Y,Vt),n.texParameteri(Y,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Y,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let be=0;be<tt;be++)Y===n.TEXTURE_3D||Y===n.TEXTURE_2D_ARRAY?n.texImage3D(Pt,0,n.RGBA,1,1,wt,0,n.RGBA,n.UNSIGNED_BYTE,Jt):n.texImage2D(Pt+be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Jt);return Vt}const Yt={};Yt[n.TEXTURE_2D]=Lt(n.TEXTURE_2D,n.TEXTURE_2D,1),Yt[n.TEXTURE_CUBE_MAP]=Lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Yt[n.TEXTURE_2D_ARRAY]=Lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Yt[n.TEXTURE_3D]=Lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Ot(n.DEPTH_TEST),o.setFunc(mo),St(!1),At(ku),Ot(n.CULL_FACE),O(qs);function Ot(Y){h[Y]!==!0&&(n.enable(Y),h[Y]=!0)}function fe(Y){h[Y]!==!1&&(n.disable(Y),h[Y]=!1)}function Zt(Y,Pt){return u[Y]!==Pt?(n.bindFramebuffer(Y,Pt),u[Y]=Pt,Y===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Pt),Y===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Pt),!0):!1}function te(Y,Pt){let tt=m,wt=!1;if(Y){tt=f.get(Pt),tt===void 0&&(tt=[],f.set(Pt,tt));const Jt=Y.textures;if(tt.length!==Jt.length||tt[0]!==n.COLOR_ATTACHMENT0){for(let Vt=0,be=Jt.length;Vt<be;Vt++)tt[Vt]=n.COLOR_ATTACHMENT0+Vt;tt.length=Jt.length,wt=!0}}else tt[0]!==n.BACK&&(tt[0]=n.BACK,wt=!0);wt&&n.drawBuffers(tt)}function zt(Y){return v!==Y?(n.useProgram(Y),v=Y,!0):!1}const Ae={[pr]:n.FUNC_ADD,[bm]:n.FUNC_SUBTRACT,[wm]:n.FUNC_REVERSE_SUBTRACT};Ae[Tm]=n.MIN,Ae[Em]=n.MAX;const Ee={[Am]:n.ZERO,[Cm]:n.ONE,[Rm]:n.SRC_COLOR,[wd]:n.SRC_ALPHA,[Um]:n.SRC_ALPHA_SATURATE,[Im]:n.DST_COLOR,[Lm]:n.DST_ALPHA,[Pm]:n.ONE_MINUS_SRC_COLOR,[Td]:n.ONE_MINUS_SRC_ALPHA,[km]:n.ONE_MINUS_DST_COLOR,[Dm]:n.ONE_MINUS_DST_ALPHA,[Nm]:n.CONSTANT_COLOR,[Fm]:n.ONE_MINUS_CONSTANT_COLOR,[zm]:n.CONSTANT_ALPHA,[Bm]:n.ONE_MINUS_CONSTANT_ALPHA};function O(Y,Pt,tt,wt,Jt,Vt,be,mn,On,$e){if(Y===qs){y===!0&&(fe(n.BLEND),y=!1);return}if(y===!1&&(Ot(n.BLEND),y=!0),Y!==Sm){if(Y!==g||$e!==b){if((p!==pr||T!==pr)&&(n.blendEquation(n.FUNC_ADD),p=pr,T=pr),$e)switch(Y){case ao:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ea:n.blendFunc(n.ONE,n.ONE);break;case Uu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nu:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case ao:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ea:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Uu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Nu:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}C=null,A=null,U=null,k=null,N.set(0,0,0),R=0,g=Y,b=$e}return}Jt=Jt||Pt,Vt=Vt||tt,be=be||wt,(Pt!==p||Jt!==T)&&(n.blendEquationSeparate(Ae[Pt],Ae[Jt]),p=Pt,T=Jt),(tt!==C||wt!==A||Vt!==U||be!==k)&&(n.blendFuncSeparate(Ee[tt],Ee[wt],Ee[Vt],Ee[be]),C=tt,A=wt,U=Vt,k=be),(mn.equals(N)===!1||On!==R)&&(n.blendColor(mn.r,mn.g,mn.b,On),N.copy(mn),R=On),g=Y,b=!1}function hn(Y,Pt){Y.side===Qn?fe(n.CULL_FACE):Ot(n.CULL_FACE);let tt=Y.side===ti;Pt&&(tt=!tt),St(tt),Y.blending===ao&&Y.transparent===!1?O(qs):O(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);const wt=Y.stencilWrite;l.setTest(wt),wt&&(l.setMask(Y.stencilWriteMask),l.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),l.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Nt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Ot(n.SAMPLE_ALPHA_TO_COVERAGE):fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function St(Y){E!==Y&&(Y?n.frontFace(n.CW):n.frontFace(n.CCW),E=Y)}function At(Y){Y!==ym?(Ot(n.CULL_FACE),Y!==F&&(Y===ku?n.cullFace(n.BACK):Y===Mm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):fe(n.CULL_FACE),F=Y}function mt(Y){Y!==Q&&(ht&&n.lineWidth(Y),Q=Y)}function Nt(Y,Pt,tt){Y?(Ot(n.POLYGON_OFFSET_FILL),(et!==Pt||ct!==tt)&&(n.polygonOffset(Pt,tt),et=Pt,ct=tt)):fe(n.POLYGON_OFFSET_FILL)}function _t(Y){Y?Ot(n.SCISSOR_TEST):fe(n.SCISSOR_TEST)}function I(Y){Y===void 0&&(Y=n.TEXTURE0+lt-1),Bt!==Y&&(n.activeTexture(Y),Bt=Y)}function _(Y,Pt,tt){tt===void 0&&(Bt===null?tt=n.TEXTURE0+lt-1:tt=Bt);let wt=Kt[tt];wt===void 0&&(wt={type:void 0,texture:void 0},Kt[tt]=wt),(wt.type!==Y||wt.texture!==Pt)&&(Bt!==tt&&(n.activeTexture(tt),Bt=tt),n.bindTexture(Y,Pt||Yt[Y]),wt.type=Y,wt.texture=Pt)}function a(){const Y=Kt[Bt];Y!==void 0&&Y.type!==void 0&&(n.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function w(){try{n.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function S(){try{n.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function L(){try{n.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function V(){try{n.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function st(){try{n.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ct(){try{n.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function it(){try{n.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pt(){try{n.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ht(){try{n.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function jt(Y){Xe.equals(Y)===!1&&(n.scissor(Y.x,Y.y,Y.z,Y.w),Xe.copy(Y))}function Tt(Y){xt.equals(Y)===!1&&(n.viewport(Y.x,Y.y,Y.z,Y.w),xt.copy(Y))}function oe(Y,Pt){let tt=d.get(Pt);tt===void 0&&(tt=new WeakMap,d.set(Pt,tt));let wt=tt.get(Y);wt===void 0&&(wt=n.getUniformBlockIndex(Pt,Y.name),tt.set(Y,wt))}function _e(Y,Pt){const wt=d.get(Pt).get(Y);c.get(Pt)!==wt&&(n.uniformBlockBinding(Pt,wt,Y.__bindingPointIndex),c.set(Pt,wt))}function ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},Bt=null,Kt={},u={},f=new WeakMap,m=[],v=null,y=!1,g=null,p=null,C=null,A=null,T=null,U=null,k=null,N=new se(0,0,0),R=0,b=!1,E=null,F=null,Q=null,et=null,ct=null,Xe.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:Ot,disable:fe,bindFramebuffer:Zt,drawBuffers:te,useProgram:zt,setBlending:O,setMaterial:hn,setFlipSided:St,setCullFace:At,setLineWidth:mt,setPolygonOffset:Nt,setScissorTest:_t,activeTexture:I,bindTexture:_,unbindTexture:a,compressedTexImage2D:w,compressedTexImage3D:S,texImage2D:pt,texImage3D:Ht,updateUBOMapping:oe,uniformBlockBinding:_e,texStorage2D:Ct,texStorage3D:it,texSubImage2D:L,texSubImage3D:V,compressedTexSubImage2D:X,compressedTexSubImage3D:st,scissor:jt,viewport:Tt,reset:ze}}function yy(n,t,e,i,s,r,o){const l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new ft,h=new WeakMap;let u;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,_){return m?new OffscreenCanvas(I,_):ha("canvas")}function y(I,_,a){let w=1;const S=_t(I);if((S.width>a||S.height>a)&&(w=a/Math.max(S.width,S.height)),w<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const L=Math.floor(w*S.width),V=Math.floor(w*S.height);u===void 0&&(u=v(L,V));const X=_?v(L,V):u;return X.width=L,X.height=V,X.getContext("2d").drawImage(I,0,0,L,V),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+L+"x"+V+")."),X}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function C(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(I,_,a,w,S=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let L=_;if(_===n.RED&&(a===n.FLOAT&&(L=n.R32F),a===n.HALF_FLOAT&&(L=n.R16F),a===n.UNSIGNED_BYTE&&(L=n.R8)),_===n.RED_INTEGER&&(a===n.UNSIGNED_BYTE&&(L=n.R8UI),a===n.UNSIGNED_SHORT&&(L=n.R16UI),a===n.UNSIGNED_INT&&(L=n.R32UI),a===n.BYTE&&(L=n.R8I),a===n.SHORT&&(L=n.R16I),a===n.INT&&(L=n.R32I)),_===n.RG&&(a===n.FLOAT&&(L=n.RG32F),a===n.HALF_FLOAT&&(L=n.RG16F),a===n.UNSIGNED_BYTE&&(L=n.RG8)),_===n.RG_INTEGER&&(a===n.UNSIGNED_BYTE&&(L=n.RG8UI),a===n.UNSIGNED_SHORT&&(L=n.RG16UI),a===n.UNSIGNED_INT&&(L=n.RG32UI),a===n.BYTE&&(L=n.RG8I),a===n.SHORT&&(L=n.RG16I),a===n.INT&&(L=n.RG32I)),_===n.RGB_INTEGER&&(a===n.UNSIGNED_BYTE&&(L=n.RGB8UI),a===n.UNSIGNED_SHORT&&(L=n.RGB16UI),a===n.UNSIGNED_INT&&(L=n.RGB32UI),a===n.BYTE&&(L=n.RGB8I),a===n.SHORT&&(L=n.RGB16I),a===n.INT&&(L=n.RGB32I)),_===n.RGBA_INTEGER&&(a===n.UNSIGNED_BYTE&&(L=n.RGBA8UI),a===n.UNSIGNED_SHORT&&(L=n.RGBA16UI),a===n.UNSIGNED_INT&&(L=n.RGBA32UI),a===n.BYTE&&(L=n.RGBA8I),a===n.SHORT&&(L=n.RGBA16I),a===n.INT&&(L=n.RGBA32I)),_===n.RGB&&a===n.UNSIGNED_INT_5_9_9_9_REV&&(L=n.RGB9_E5),_===n.RGBA){const V=S?kl:je.getTransfer(w);a===n.FLOAT&&(L=n.RGBA32F),a===n.HALF_FLOAT&&(L=n.RGBA16F),a===n.UNSIGNED_BYTE&&(L=V===ln?n.SRGB8_ALPHA8:n.RGBA8),a===n.UNSIGNED_SHORT_4_4_4_4&&(L=n.RGBA4),a===n.UNSIGNED_SHORT_5_5_5_1&&(L=n.RGB5_A1)}return(L===n.R16F||L===n.R32F||L===n.RG16F||L===n.RG32F||L===n.RGBA16F||L===n.RGBA32F)&&t.get("EXT_color_buffer_float"),L}function T(I,_){let a;return I?_===null||_===Rr||_===aa?a=n.DEPTH24_STENCIL8:_===xs?a=n.DEPTH32F_STENCIL8:_===oa&&(a=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Rr||_===aa?a=n.DEPTH_COMPONENT24:_===xs?a=n.DEPTH_COMPONENT32F:_===oa&&(a=n.DEPTH_COMPONENT16),a}function U(I,_){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Yi&&I.minFilter!==qn?Math.log2(Math.max(_.width,_.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?_.mipmaps.length:1}function k(I){const _=I.target;_.removeEventListener("dispose",k),R(_),_.isVideoTexture&&h.delete(_)}function N(I){const _=I.target;_.removeEventListener("dispose",N),E(_)}function R(I){const _=i.get(I);if(_.__webglInit===void 0)return;const a=I.source,w=f.get(a);if(w){const S=w[_.__cacheKey];S.usedTimes--,S.usedTimes===0&&b(I),Object.keys(w).length===0&&f.delete(a)}i.remove(I)}function b(I){const _=i.get(I);n.deleteTexture(_.__webglTexture);const a=I.source,w=f.get(a);delete w[_.__cacheKey],o.memory.textures--}function E(I){const _=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let w=0;w<6;w++){if(Array.isArray(_.__webglFramebuffer[w]))for(let S=0;S<_.__webglFramebuffer[w].length;S++)n.deleteFramebuffer(_.__webglFramebuffer[w][S]);else n.deleteFramebuffer(_.__webglFramebuffer[w]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[w])}else{if(Array.isArray(_.__webglFramebuffer))for(let w=0;w<_.__webglFramebuffer.length;w++)n.deleteFramebuffer(_.__webglFramebuffer[w]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let w=0;w<_.__webglColorRenderbuffer.length;w++)_.__webglColorRenderbuffer[w]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[w]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const a=I.textures;for(let w=0,S=a.length;w<S;w++){const L=i.get(a[w]);L.__webglTexture&&(n.deleteTexture(L.__webglTexture),o.memory.textures--),i.remove(a[w])}i.remove(I)}let F=0;function Q(){F=0}function et(){const I=F;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),F+=1,I}function ct(I){const _=[];return _.push(I.wrapS),_.push(I.wrapT),_.push(I.wrapR||0),_.push(I.magFilter),_.push(I.minFilter),_.push(I.anisotropy),_.push(I.internalFormat),_.push(I.format),_.push(I.type),_.push(I.generateMipmaps),_.push(I.premultiplyAlpha),_.push(I.flipY),_.push(I.unpackAlignment),_.push(I.colorSpace),_.join()}function lt(I,_){const a=i.get(I);if(I.isVideoTexture&&mt(I),I.isRenderTargetTexture===!1&&I.version>0&&a.__version!==I.version){const w=I.image;if(w===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(w.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xt(a,I,_);return}}e.bindTexture(n.TEXTURE_2D,a.__webglTexture,n.TEXTURE0+_)}function ht(I,_){const a=i.get(I);if(I.version>0&&a.__version!==I.version){xt(a,I,_);return}e.bindTexture(n.TEXTURE_2D_ARRAY,a.__webglTexture,n.TEXTURE0+_)}function yt(I,_){const a=i.get(I);if(I.version>0&&a.__version!==I.version){xt(a,I,_);return}e.bindTexture(n.TEXTURE_3D,a.__webglTexture,n.TEXTURE0+_)}function dt(I,_){const a=i.get(I);if(I.version>0&&a.__version!==I.version){Lt(a,I,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,a.__webglTexture,n.TEXTURE0+_)}const Bt={[Zi]:n.REPEAT,[Vi]:n.CLAMP_TO_EDGE,[Ud]:n.MIRRORED_REPEAT},Kt={[Yi]:n.NEAREST,[Zm]:n.NEAREST_MIPMAP_NEAREST,[za]:n.NEAREST_MIPMAP_LINEAR,[qn]:n.LINEAR,[vc]:n.LINEAR_MIPMAP_NEAREST,[yr]:n.LINEAR_MIPMAP_LINEAR},ne={[Jm]:n.NEVER,[s1]:n.ALWAYS,[Qm]:n.LESS,[P0]:n.LEQUAL,[t1]:n.EQUAL,[i1]:n.GEQUAL,[e1]:n.GREATER,[n1]:n.NOTEQUAL};function Se(I,_){if(_.type===xs&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===qn||_.magFilter===vc||_.magFilter===za||_.magFilter===yr||_.minFilter===qn||_.minFilter===vc||_.minFilter===za||_.minFilter===yr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,Bt[_.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Bt[_.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Bt[_.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Kt[_.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Kt[_.minFilter]),_.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ne[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Yi||_.minFilter!==za&&_.minFilter!==yr||_.type===xs&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const a=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Xe(I,_){let a=!1;I.__webglInit===void 0&&(I.__webglInit=!0,_.addEventListener("dispose",k));const w=_.source;let S=f.get(w);S===void 0&&(S={},f.set(w,S));const L=ct(_);if(L!==I.__cacheKey){S[L]===void 0&&(S[L]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,a=!0),S[L].usedTimes++;const V=S[I.__cacheKey];V!==void 0&&(S[I.__cacheKey].usedTimes--,V.usedTimes===0&&b(_)),I.__cacheKey=L,I.__webglTexture=S[L].texture}return a}function xt(I,_,a){let w=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(w=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(w=n.TEXTURE_3D);const S=Xe(I,_),L=_.source;e.bindTexture(w,I.__webglTexture,n.TEXTURE0+a);const V=i.get(L);if(L.version!==V.__version||S===!0){e.activeTexture(n.TEXTURE0+a);const X=je.getPrimaries(je.workingColorSpace),st=_.colorSpace===Gs?null:je.getPrimaries(_.colorSpace),Ct=_.colorSpace===Gs||X===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let it=y(_.image,!1,s.maxTextureSize);it=Nt(_,it);const pt=r.convert(_.format,_.colorSpace),Ht=r.convert(_.type);let jt=A(_.internalFormat,pt,Ht,_.colorSpace,_.isVideoTexture);Se(w,_);let Tt;const oe=_.mipmaps,_e=_.isVideoTexture!==!0,ze=V.__version===void 0||S===!0,Y=L.dataReady,Pt=U(_,it);if(_.isDepthTexture)jt=T(_.format===ca,_.type),ze&&(_e?e.texStorage2D(n.TEXTURE_2D,1,jt,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,jt,it.width,it.height,0,pt,Ht,null));else if(_.isDataTexture)if(oe.length>0){_e&&ze&&e.texStorage2D(n.TEXTURE_2D,Pt,jt,oe[0].width,oe[0].height);for(let tt=0,wt=oe.length;tt<wt;tt++)Tt=oe[tt],_e?Y&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,Tt.width,Tt.height,pt,Ht,Tt.data):e.texImage2D(n.TEXTURE_2D,tt,jt,Tt.width,Tt.height,0,pt,Ht,Tt.data);_.generateMipmaps=!1}else _e?(ze&&e.texStorage2D(n.TEXTURE_2D,Pt,jt,it.width,it.height),Y&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,it.width,it.height,pt,Ht,it.data)):e.texImage2D(n.TEXTURE_2D,0,jt,it.width,it.height,0,pt,Ht,it.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){_e&&ze&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,jt,oe[0].width,oe[0].height,it.depth);for(let tt=0,wt=oe.length;tt<wt;tt++)if(Tt=oe[tt],_.format!==Wi)if(pt!==null)if(_e){if(Y)if(_.layerUpdates.size>0){const Jt=Sf(Tt.width,Tt.height,_.format,_.type);for(const Vt of _.layerUpdates){const be=Tt.data.subarray(Vt*Jt/Tt.data.BYTES_PER_ELEMENT,(Vt+1)*Jt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,Vt,Tt.width,Tt.height,1,pt,be)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,Tt.width,Tt.height,it.depth,pt,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,tt,jt,Tt.width,Tt.height,it.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?Y&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,tt,0,0,0,Tt.width,Tt.height,it.depth,pt,Ht,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,tt,jt,Tt.width,Tt.height,it.depth,0,pt,Ht,Tt.data)}else{_e&&ze&&e.texStorage2D(n.TEXTURE_2D,Pt,jt,oe[0].width,oe[0].height);for(let tt=0,wt=oe.length;tt<wt;tt++)Tt=oe[tt],_.format!==Wi?pt!==null?_e?Y&&e.compressedTexSubImage2D(n.TEXTURE_2D,tt,0,0,Tt.width,Tt.height,pt,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,tt,jt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?Y&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,Tt.width,Tt.height,pt,Ht,Tt.data):e.texImage2D(n.TEXTURE_2D,tt,jt,Tt.width,Tt.height,0,pt,Ht,Tt.data)}else if(_.isDataArrayTexture)if(_e){if(ze&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Pt,jt,it.width,it.height,it.depth),Y)if(_.layerUpdates.size>0){const tt=Sf(it.width,it.height,_.format,_.type);for(const wt of _.layerUpdates){const Jt=it.data.subarray(wt*tt/it.data.BYTES_PER_ELEMENT,(wt+1)*tt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,wt,it.width,it.height,1,pt,Ht,Jt)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,pt,Ht,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,jt,it.width,it.height,it.depth,0,pt,Ht,it.data);else if(_.isData3DTexture)_e?(ze&&e.texStorage3D(n.TEXTURE_3D,Pt,jt,it.width,it.height,it.depth),Y&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,pt,Ht,it.data)):e.texImage3D(n.TEXTURE_3D,0,jt,it.width,it.height,it.depth,0,pt,Ht,it.data);else if(_.isFramebufferTexture){if(ze)if(_e)e.texStorage2D(n.TEXTURE_2D,Pt,jt,it.width,it.height);else{let tt=it.width,wt=it.height;for(let Jt=0;Jt<Pt;Jt++)e.texImage2D(n.TEXTURE_2D,Jt,jt,tt,wt,0,pt,Ht,null),tt>>=1,wt>>=1}}else if(oe.length>0){if(_e&&ze){const tt=_t(oe[0]);e.texStorage2D(n.TEXTURE_2D,Pt,jt,tt.width,tt.height)}for(let tt=0,wt=oe.length;tt<wt;tt++)Tt=oe[tt],_e?Y&&e.texSubImage2D(n.TEXTURE_2D,tt,0,0,pt,Ht,Tt):e.texImage2D(n.TEXTURE_2D,tt,jt,pt,Ht,Tt);_.generateMipmaps=!1}else if(_e){if(ze){const tt=_t(it);e.texStorage2D(n.TEXTURE_2D,Pt,jt,tt.width,tt.height)}Y&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,Ht,it)}else e.texImage2D(n.TEXTURE_2D,0,jt,pt,Ht,it);g(_)&&p(w),V.__version=L.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function Lt(I,_,a){if(_.image.length!==6)return;const w=Xe(I,_),S=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+a);const L=i.get(S);if(S.version!==L.__version||w===!0){e.activeTexture(n.TEXTURE0+a);const V=je.getPrimaries(je.workingColorSpace),X=_.colorSpace===Gs?null:je.getPrimaries(_.colorSpace),st=_.colorSpace===Gs||V===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);const Ct=_.isCompressedTexture||_.image[0].isCompressedTexture,it=_.image[0]&&_.image[0].isDataTexture,pt=[];for(let wt=0;wt<6;wt++)!Ct&&!it?pt[wt]=y(_.image[wt],!0,s.maxCubemapSize):pt[wt]=it?_.image[wt].image:_.image[wt],pt[wt]=Nt(_,pt[wt]);const Ht=pt[0],jt=r.convert(_.format,_.colorSpace),Tt=r.convert(_.type),oe=A(_.internalFormat,jt,Tt,_.colorSpace),_e=_.isVideoTexture!==!0,ze=L.__version===void 0||w===!0,Y=S.dataReady;let Pt=U(_,Ht);Se(n.TEXTURE_CUBE_MAP,_);let tt;if(Ct){_e&&ze&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,oe,Ht.width,Ht.height);for(let wt=0;wt<6;wt++){tt=pt[wt].mipmaps;for(let Jt=0;Jt<tt.length;Jt++){const Vt=tt[Jt];_.format!==Wi?jt!==null?_e?Y&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Jt,0,0,Vt.width,Vt.height,jt,Vt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Jt,oe,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Jt,0,0,Vt.width,Vt.height,jt,Tt,Vt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Jt,oe,Vt.width,Vt.height,0,jt,Tt,Vt.data)}}}else{if(tt=_.mipmaps,_e&&ze){tt.length>0&&Pt++;const wt=_t(pt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,oe,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(it){_e?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,pt[wt].width,pt[wt].height,jt,Tt,pt[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,oe,pt[wt].width,pt[wt].height,0,jt,Tt,pt[wt].data);for(let Jt=0;Jt<tt.length;Jt++){const be=tt[Jt].image[wt].image;_e?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Jt+1,0,0,be.width,be.height,jt,Tt,be.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Jt+1,oe,be.width,be.height,0,jt,Tt,be.data)}}else{_e?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,jt,Tt,pt[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,oe,jt,Tt,pt[wt]);for(let Jt=0;Jt<tt.length;Jt++){const Vt=tt[Jt];_e?Y&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Jt+1,0,0,jt,Tt,Vt.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Jt+1,oe,jt,Tt,Vt.image[wt])}}}g(_)&&p(n.TEXTURE_CUBE_MAP),L.__version=S.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function Yt(I,_,a,w,S,L){const V=r.convert(a.format,a.colorSpace),X=r.convert(a.type),st=A(a.internalFormat,V,X,a.colorSpace),Ct=i.get(_),it=i.get(a);if(it.__renderTarget=_,!Ct.__hasExternalTextures){const pt=Math.max(1,_.width>>L),Ht=Math.max(1,_.height>>L);S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY?e.texImage3D(S,L,st,pt,Ht,_.depth,0,V,X,null):e.texImage2D(S,L,st,pt,Ht,0,V,X,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),At(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,w,S,it.__webglTexture,0,St(_)):(S===n.TEXTURE_2D||S>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&S<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,w,S,it.__webglTexture,L),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ot(I,_,a){if(n.bindRenderbuffer(n.RENDERBUFFER,I),_.depthBuffer){const w=_.depthTexture,S=w&&w.isDepthTexture?w.type:null,L=T(_.stencilBuffer,S),V=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=St(_);At(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,X,L,_.width,_.height):a?n.renderbufferStorageMultisample(n.RENDERBUFFER,X,L,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,L,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,I)}else{const w=_.textures;for(let S=0;S<w.length;S++){const L=w[S],V=r.convert(L.format,L.colorSpace),X=r.convert(L.type),st=A(L.internalFormat,V,X,L.colorSpace),Ct=St(_);a&&At(_)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct,st,_.width,_.height):At(_)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct,st,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,st,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function fe(I,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const w=i.get(_.depthTexture);w.__renderTarget=_,(!w.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),lt(_.depthTexture,0);const S=w.__webglTexture,L=St(_);if(_.depthTexture.format===la)At(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,S,0,L):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,S,0);else if(_.depthTexture.format===ca)At(_)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,S,0,L):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,S,0);else throw new Error("Unknown depthTexture format")}function Zt(I){const _=i.get(I),a=I.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==I.depthTexture){const w=I.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),w){const S=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,w.removeEventListener("dispose",S)};w.addEventListener("dispose",S),_.__depthDisposeCallback=S}_.__boundDepthTexture=w}if(I.depthTexture&&!_.__autoAllocateDepthBuffer){if(a)throw new Error("target.depthTexture not supported in Cube render targets");fe(_.__webglFramebuffer,I)}else if(a){_.__webglDepthbuffer=[];for(let w=0;w<6;w++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[w]),_.__webglDepthbuffer[w]===void 0)_.__webglDepthbuffer[w]=n.createRenderbuffer(),Ot(_.__webglDepthbuffer[w],I,!1);else{const S=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,L=_.__webglDepthbuffer[w];n.bindRenderbuffer(n.RENDERBUFFER,L),n.framebufferRenderbuffer(n.FRAMEBUFFER,S,n.RENDERBUFFER,L)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Ot(_.__webglDepthbuffer,I,!1);else{const w=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,S=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,S),n.framebufferRenderbuffer(n.FRAMEBUFFER,w,n.RENDERBUFFER,S)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function te(I,_,a){const w=i.get(I);_!==void 0&&Yt(w.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),a!==void 0&&Zt(I)}function zt(I){const _=I.texture,a=i.get(I),w=i.get(_);I.addEventListener("dispose",N);const S=I.textures,L=I.isWebGLCubeRenderTarget===!0,V=S.length>1;if(V||(w.__webglTexture===void 0&&(w.__webglTexture=n.createTexture()),w.__version=_.version,o.memory.textures++),L){a.__webglFramebuffer=[];for(let X=0;X<6;X++)if(_.mipmaps&&_.mipmaps.length>0){a.__webglFramebuffer[X]=[];for(let st=0;st<_.mipmaps.length;st++)a.__webglFramebuffer[X][st]=n.createFramebuffer()}else a.__webglFramebuffer[X]=n.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){a.__webglFramebuffer=[];for(let X=0;X<_.mipmaps.length;X++)a.__webglFramebuffer[X]=n.createFramebuffer()}else a.__webglFramebuffer=n.createFramebuffer();if(V)for(let X=0,st=S.length;X<st;X++){const Ct=i.get(S[X]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&At(I)===!1){a.__webglMultisampledFramebuffer=n.createFramebuffer(),a.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let X=0;X<S.length;X++){const st=S[X];a.__webglColorRenderbuffer[X]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,a.__webglColorRenderbuffer[X]);const Ct=r.convert(st.format,st.colorSpace),it=r.convert(st.type),pt=A(st.internalFormat,Ct,it,st.colorSpace,I.isXRRenderTarget===!0),Ht=St(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht,pt,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,a.__webglColorRenderbuffer[X])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(a.__webglDepthRenderbuffer=n.createRenderbuffer(),Ot(a.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(L){e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture),Se(n.TEXTURE_CUBE_MAP,_);for(let X=0;X<6;X++)if(_.mipmaps&&_.mipmaps.length>0)for(let st=0;st<_.mipmaps.length;st++)Yt(a.__webglFramebuffer[X][st],I,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,st);else Yt(a.__webglFramebuffer[X],I,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);g(_)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(V){for(let X=0,st=S.length;X<st;X++){const Ct=S[X],it=i.get(Ct);e.bindTexture(n.TEXTURE_2D,it.__webglTexture),Se(n.TEXTURE_2D,Ct),Yt(a.__webglFramebuffer,I,Ct,n.COLOR_ATTACHMENT0+X,n.TEXTURE_2D,0),g(Ct)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let X=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(X=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(X,w.__webglTexture),Se(X,_),_.mipmaps&&_.mipmaps.length>0)for(let st=0;st<_.mipmaps.length;st++)Yt(a.__webglFramebuffer[st],I,_,n.COLOR_ATTACHMENT0,X,st);else Yt(a.__webglFramebuffer,I,_,n.COLOR_ATTACHMENT0,X,0);g(_)&&p(X),e.unbindTexture()}I.depthBuffer&&Zt(I)}function Ae(I){const _=I.textures;for(let a=0,w=_.length;a<w;a++){const S=_[a];if(g(S)){const L=C(I),V=i.get(S).__webglTexture;e.bindTexture(L,V),p(L),e.unbindTexture()}}}const Ee=[],O=[];function hn(I){if(I.samples>0){if(At(I)===!1){const _=I.textures,a=I.width,w=I.height;let S=n.COLOR_BUFFER_BIT;const L=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,V=i.get(I),X=_.length>1;if(X)for(let st=0;st<_.length;st++)e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,V.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let st=0;st<_.length;st++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(S|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(S|=n.STENCIL_BUFFER_BIT)),X){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,V.__webglColorRenderbuffer[st]);const Ct=i.get(_[st]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ct,0)}n.blitFramebuffer(0,0,a,w,0,0,a,w,S,n.NEAREST),c===!0&&(Ee.length=0,O.length=0,Ee.push(n.COLOR_ATTACHMENT0+st),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Ee.push(L),O.push(L),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ee))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),X)for(let st=0;st<_.length;st++){e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.RENDERBUFFER,V.__webglColorRenderbuffer[st]);const Ct=i.get(_[st]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,V.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+st,n.TEXTURE_2D,Ct,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const _=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function St(I){return Math.min(s.maxSamples,I.samples)}function At(I){const _=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function mt(I){const _=o.render.frame;h.get(I)!==_&&(h.set(I,_),I.update())}function Nt(I,_){const a=I.colorSpace,w=I.format,S=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||a!==vo&&a!==Gs&&(je.getTransfer(a)===ln?(w!==Wi||S!==Ts)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",a)),_}function _t(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(d.width=I.naturalWidth||I.width,d.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(d.width=I.displayWidth,d.height=I.displayHeight):(d.width=I.width,d.height=I.height),d}this.allocateTextureUnit=et,this.resetTextureUnits=Q,this.setTexture2D=lt,this.setTexture2DArray=ht,this.setTexture3D=yt,this.setTextureCube=dt,this.rebindTextures=te,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=Ae,this.updateMultisampleRenderTarget=hn,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=Yt,this.useMultisampledRTT=At}function My(n,t){function e(i,s=Gs){let r;const o=je.getTransfer(s);if(i===Ts)return n.UNSIGNED_BYTE;if(i===Th)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Eh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===M0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===x0)return n.BYTE;if(i===y0)return n.SHORT;if(i===oa)return n.UNSIGNED_SHORT;if(i===wh)return n.INT;if(i===Rr)return n.UNSIGNED_INT;if(i===xs)return n.FLOAT;if(i===xa)return n.HALF_FLOAT;if(i===S0)return n.ALPHA;if(i===b0)return n.RGB;if(i===Wi)return n.RGBA;if(i===w0)return n.LUMINANCE;if(i===T0)return n.LUMINANCE_ALPHA;if(i===la)return n.DEPTH_COMPONENT;if(i===ca)return n.DEPTH_STENCIL;if(i===E0)return n.RED;if(i===Ah)return n.RED_INTEGER;if(i===A0)return n.RG;if(i===Ch)return n.RG_INTEGER;if(i===Rh)return n.RGBA_INTEGER;if(i===wl||i===Tl||i===El||i===Al)if(o===ln)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===wl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===El)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===wl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Tl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===El)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Al)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nd||i===Fd||i===zd||i===Bd)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Nd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===zd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bd)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Od||i===Hd||i===Gd)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Od||i===Hd)return o===ln?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Gd)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vd||i===Wd||i===Xd||i===qd||i===Yd||i===Zd||i===$d||i===Kd||i===jd||i===Jd||i===Qd||i===th||i===eh||i===nh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vd)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wd)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xd)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qd)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yd)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zd)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$d)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kd)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jd)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Jd)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Qd)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===th)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nh)return o===ln?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cl||i===ih||i===sh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Cl)return o===ln?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ih)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===C0||i===rh||i===oh||i===ah)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Cl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ah)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===aa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,by=`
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

}`;class wy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new ei,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ks({vertexShader:Sy,fragmentShader:by,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new nt(new rn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ty extends wo{constructor(t,e){super();const i=this;let s=null,r=1,o=null,l="local-floor",c=1,d=null,h=null,u=null,f=null,m=null,v=null;const y=new wy,g=e.getContextAttributes();let p=null,C=null;const A=[],T=[],U=new ft;let k=null;const N=new xi;N.viewport=new cn;const R=new xi;R.viewport=new cn;const b=[N,R],E=new Xg;let F=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(xt){let Lt=A[xt];return Lt===void 0&&(Lt=new zc,A[xt]=Lt),Lt.getTargetRaySpace()},this.getControllerGrip=function(xt){let Lt=A[xt];return Lt===void 0&&(Lt=new zc,A[xt]=Lt),Lt.getGripSpace()},this.getHand=function(xt){let Lt=A[xt];return Lt===void 0&&(Lt=new zc,A[xt]=Lt),Lt.getHandSpace()};function et(xt){const Lt=T.indexOf(xt.inputSource);if(Lt===-1)return;const Yt=A[Lt];Yt!==void 0&&(Yt.update(xt.inputSource,xt.frame,d||o),Yt.dispatchEvent({type:xt.type,data:xt.inputSource}))}function ct(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",ct),s.removeEventListener("inputsourceschange",lt);for(let xt=0;xt<A.length;xt++){const Lt=T[xt];Lt!==null&&(T[xt]=null,A[xt].disconnect(Lt))}F=null,Q=null,y.reset(),t.setRenderTarget(p),m=null,f=null,u=null,s=null,C=null,Xe.stop(),i.isPresenting=!1,t.setPixelRatio(k),t.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(xt){r=xt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(xt){l=xt,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(xt){d=xt},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(xt){if(s=xt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",ct),s.addEventListener("inputsourceschange",lt),g.xrCompatible!==!0&&await e.makeXRCompatible(),k=t.getPixelRatio(),t.getSize(U),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Yt=null,Ot=null,fe=null;g.depth&&(fe=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Yt=g.stencil?ca:la,Ot=g.stencil?aa:Rr);const Zt={colorFormat:e.RGBA8,depthFormat:fe,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Zt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),C=new Pr(f.textureWidth,f.textureHeight,{format:Wi,type:Ts,depthTexture:new H0(f.textureWidth,f.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Yt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Yt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Yt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),C=new Pr(m.framebufferWidth,m.framebufferHeight,{format:Wi,type:Ts,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),d=null,o=await s.requestReferenceSpace(l),Xe.setContext(s),Xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function lt(xt){for(let Lt=0;Lt<xt.removed.length;Lt++){const Yt=xt.removed[Lt],Ot=T.indexOf(Yt);Ot>=0&&(T[Ot]=null,A[Ot].disconnect(Yt))}for(let Lt=0;Lt<xt.added.length;Lt++){const Yt=xt.added[Lt];let Ot=T.indexOf(Yt);if(Ot===-1){for(let Zt=0;Zt<A.length;Zt++)if(Zt>=T.length){T.push(Yt),Ot=Zt;break}else if(T[Zt]===null){T[Zt]=Yt,Ot=Zt;break}if(Ot===-1)break}const fe=A[Ot];fe&&fe.connect(Yt)}}const ht=new B,yt=new B;function dt(xt,Lt,Yt){ht.setFromMatrixPosition(Lt.matrixWorld),yt.setFromMatrixPosition(Yt.matrixWorld);const Ot=ht.distanceTo(yt),fe=Lt.projectionMatrix.elements,Zt=Yt.projectionMatrix.elements,te=fe[14]/(fe[10]-1),zt=fe[14]/(fe[10]+1),Ae=(fe[9]+1)/fe[5],Ee=(fe[9]-1)/fe[5],O=(fe[8]-1)/fe[0],hn=(Zt[8]+1)/Zt[0],St=te*O,At=te*hn,mt=Ot/(-O+hn),Nt=mt*-O;if(Lt.matrixWorld.decompose(xt.position,xt.quaternion,xt.scale),xt.translateX(Nt),xt.translateZ(mt),xt.matrixWorld.compose(xt.position,xt.quaternion,xt.scale),xt.matrixWorldInverse.copy(xt.matrixWorld).invert(),fe[10]===-1)xt.projectionMatrix.copy(Lt.projectionMatrix),xt.projectionMatrixInverse.copy(Lt.projectionMatrixInverse);else{const _t=te+mt,I=zt+mt,_=St-Nt,a=At+(Ot-Nt),w=Ae*zt/I*_t,S=Ee*zt/I*_t;xt.projectionMatrix.makePerspective(_,a,w,S,_t,I),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert()}}function Bt(xt,Lt){Lt===null?xt.matrixWorld.copy(xt.matrix):xt.matrixWorld.multiplyMatrices(Lt.matrixWorld,xt.matrix),xt.matrixWorldInverse.copy(xt.matrixWorld).invert()}this.updateCamera=function(xt){if(s===null)return;let Lt=xt.near,Yt=xt.far;y.texture!==null&&(y.depthNear>0&&(Lt=y.depthNear),y.depthFar>0&&(Yt=y.depthFar)),E.near=R.near=N.near=Lt,E.far=R.far=N.far=Yt,(F!==E.near||Q!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),F=E.near,Q=E.far),N.layers.mask=xt.layers.mask|2,R.layers.mask=xt.layers.mask|4,E.layers.mask=N.layers.mask|R.layers.mask;const Ot=xt.parent,fe=E.cameras;Bt(E,Ot);for(let Zt=0;Zt<fe.length;Zt++)Bt(fe[Zt],Ot);fe.length===2?dt(E,N,R):E.projectionMatrix.copy(N.projectionMatrix),Kt(xt,E,Ot)};function Kt(xt,Lt,Yt){Yt===null?xt.matrix.copy(Lt.matrixWorld):(xt.matrix.copy(Yt.matrixWorld),xt.matrix.invert(),xt.matrix.multiply(Lt.matrixWorld)),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.updateMatrixWorld(!0),xt.projectionMatrix.copy(Lt.projectionMatrix),xt.projectionMatrixInverse.copy(Lt.projectionMatrixInverse),xt.isPerspectiveCamera&&(xt.fov=da*2*Math.atan(1/xt.projectionMatrix.elements[5]),xt.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(xt){c=xt,f!==null&&(f.fixedFoveation=xt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=xt)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(E)};let ne=null;function Se(xt,Lt){if(h=Lt.getViewerPose(d||o),v=Lt,h!==null){const Yt=h.views;m!==null&&(t.setRenderTargetFramebuffer(C,m.framebuffer),t.setRenderTarget(C));let Ot=!1;Yt.length!==E.cameras.length&&(E.cameras.length=0,Ot=!0);for(let te=0;te<Yt.length;te++){const zt=Yt[te];let Ae=null;if(m!==null)Ae=m.getViewport(zt);else{const O=u.getViewSubImage(f,zt);Ae=O.viewport,te===0&&(t.setRenderTargetTextures(C,O.colorTexture,O.depthStencilTexture),t.setRenderTarget(C))}let Ee=b[te];Ee===void 0&&(Ee=new xi,Ee.layers.enable(te),Ee.viewport=new cn,b[te]=Ee),Ee.matrix.fromArray(zt.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(zt.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(Ae.x,Ae.y,Ae.width,Ae.height),te===0&&(E.matrix.copy(Ee.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Ot===!0&&E.cameras.push(Ee)}const fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const te=u.getDepthInformation(Yt[0]);te&&te.isValid&&te.texture&&y.init(t,te,s.renderState)}}for(let Yt=0;Yt<A.length;Yt++){const Ot=T[Yt],fe=A[Yt];Ot!==null&&fe!==void 0&&fe.update(Ot,Lt,d||o)}ne&&ne(xt,Lt),Lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Lt}),v=null}const Xe=new J0;Xe.setAnimationLoop(Se),this.setAnimationLoop=function(xt){ne=xt},this.dispose=function(){}}}const dr=new rs,Ey=new dn;function Ay(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,N0(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,C,A,T){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,T)):p.isMeshMatcapMaterial?(r(g,p),v(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&l(g,p)):p.isPointsMaterial?c(g,p,C,A):p.isSpriteMaterial?d(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===ti&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===ti&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const C=t.get(p),A=C.envMap,T=C.envMapRotation;A&&(g.envMap.value=A,dr.copy(T),dr.x*=-1,dr.y*=-1,dr.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(dr.y*=-1,dr.z*=-1),g.envMapRotation.value.setFromMatrix4(Ey.makeRotationFromEuler(dr)),g.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function l(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,C,A){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*C,g.scale.value=A*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,C){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ti&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=C.texture,g.transmissionSamplerSize.value.set(C.width,C.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){const C=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(C.matrixWorld),g.nearDistance.value=C.shadow.camera.near,g.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Cy(n,t,e,i){let s={},r={},o=[];const l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(C,A){const T=A.program;i.uniformBlockBinding(C,T)}function d(C,A){let T=s[C.id];T===void 0&&(v(C),T=h(C),s[C.id]=T,C.addEventListener("dispose",g));const U=A.program;i.updateUBOMapping(C,U);const k=t.render.frame;r[C.id]!==k&&(f(C),r[C.id]=k)}function h(C){const A=u();C.__bindingPointIndex=A;const T=n.createBuffer(),U=C.__size,k=C.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,U,k),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,T),T}function u(){for(let C=0;C<l;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(C){const A=s[C.id],T=C.uniforms,U=C.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let k=0,N=T.length;k<N;k++){const R=Array.isArray(T[k])?T[k]:[T[k]];for(let b=0,E=R.length;b<E;b++){const F=R[b];if(m(F,k,b,U)===!0){const Q=F.__offset,et=Array.isArray(F.value)?F.value:[F.value];let ct=0;for(let lt=0;lt<et.length;lt++){const ht=et[lt],yt=y(ht);typeof ht=="number"||typeof ht=="boolean"?(F.__data[0]=ht,n.bufferSubData(n.UNIFORM_BUFFER,Q+ct,F.__data)):ht.isMatrix3?(F.__data[0]=ht.elements[0],F.__data[1]=ht.elements[1],F.__data[2]=ht.elements[2],F.__data[3]=0,F.__data[4]=ht.elements[3],F.__data[5]=ht.elements[4],F.__data[6]=ht.elements[5],F.__data[7]=0,F.__data[8]=ht.elements[6],F.__data[9]=ht.elements[7],F.__data[10]=ht.elements[8],F.__data[11]=0):(ht.toArray(F.__data,ct),ct+=yt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Q,F.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(C,A,T,U){const k=C.value,N=A+"_"+T;if(U[N]===void 0)return typeof k=="number"||typeof k=="boolean"?U[N]=k:U[N]=k.clone(),!0;{const R=U[N];if(typeof k=="number"||typeof k=="boolean"){if(R!==k)return U[N]=k,!0}else if(R.equals(k)===!1)return R.copy(k),!0}return!1}function v(C){const A=C.uniforms;let T=0;const U=16;for(let N=0,R=A.length;N<R;N++){const b=Array.isArray(A[N])?A[N]:[A[N]];for(let E=0,F=b.length;E<F;E++){const Q=b[E],et=Array.isArray(Q.value)?Q.value:[Q.value];for(let ct=0,lt=et.length;ct<lt;ct++){const ht=et[ct],yt=y(ht),dt=T%U,Bt=dt%yt.boundary,Kt=dt+Bt;T+=Bt,Kt!==0&&U-Kt<yt.storage&&(T+=U-Kt),Q.__data=new Float32Array(yt.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=T,T+=yt.storage}}}const k=T%U;return k>0&&(T+=U-k),C.__size=T,C.__cache={},this}function y(C){const A={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(A.boundary=4,A.storage=4):C.isVector2?(A.boundary=8,A.storage=8):C.isVector3||C.isColor?(A.boundary=16,A.storage=12):C.isVector4?(A.boundary=16,A.storage=16):C.isMatrix3?(A.boundary=48,A.storage=48):C.isMatrix4?(A.boundary=64,A.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),A}function g(C){const A=C.target;A.removeEventListener("dispose",g);const T=o.indexOf(A.__bindingPointIndex);o.splice(T,1),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(const C in s)n.deleteBuffer(s[C]);o=[],s={},r={}}return{bind:c,update:d,dispose:p}}class Ry{constructor(t={}){const{canvas:e=M1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const v=new Uint32Array(4),y=new Int32Array(4);let g=null,p=null;const C=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let U=!1;this._outputColorSpace=nn;let k=0,N=0,R=null,b=-1,E=null;const F=new cn,Q=new cn;let et=null;const ct=new se(0);let lt=0,ht=e.width,yt=e.height,dt=1,Bt=null,Kt=null;const ne=new cn(0,0,ht,yt),Se=new cn(0,0,ht,yt);let Xe=!1;const xt=new kh;let Lt=!1,Yt=!1;const Ot=new dn,fe=new dn,Zt=new B,te=new cn,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ae=!1;function Ee(){return R===null?dt:1}let O=i;function hn(D,K){return e.getContext(D,K)}try{const D={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bh}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),O===null){const K="webgl2";if(O=hn(K,D),O===null)throw hn(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let St,At,mt,Nt,_t,I,_,a,w,S,L,V,X,st,Ct,it,pt,Ht,jt,Tt,oe,_e,ze,Y;function Pt(){St=new Bv(O),St.init(),_e=new My(O,St),At=new Dv(O,St,t,_e),mt=new xy(O,St),At.reverseDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),Nt=new Gv(O),_t=new oy,I=new yy(O,St,mt,_t,At,_e,Nt),_=new kv(T),a=new zv(T),w=new Zg(O),ze=new Pv(O,w),S=new Ov(O,w,Nt,ze),L=new Wv(O,S,w,Nt),jt=new Vv(O,At,I),it=new Iv(_t),V=new ry(T,_,a,St,At,ze,it),X=new Ay(T,_t),st=new ly,Ct=new py(St),Ht=new Rv(T,_,a,mt,L,m,c),pt=new _y(T,L,At),Y=new Cy(O,Nt,At,mt),Tt=new Lv(O,St,Nt),oe=new Hv(O,St,Nt),Nt.programs=V.programs,T.capabilities=At,T.extensions=St,T.properties=_t,T.renderLists=st,T.shadowMap=pt,T.state=mt,T.info=Nt}Pt();const tt=new Ty(T,O);this.xr=tt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const D=St.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=St.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(D){D!==void 0&&(dt=D,this.setSize(ht,yt,!1))},this.getSize=function(D){return D.set(ht,yt)},this.setSize=function(D,K,rt=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ht=D,yt=K,e.width=Math.floor(D*dt),e.height=Math.floor(K*dt),rt===!0&&(e.style.width=D+"px",e.style.height=K+"px"),this.setViewport(0,0,D,K)},this.getDrawingBufferSize=function(D){return D.set(ht*dt,yt*dt).floor()},this.setDrawingBufferSize=function(D,K,rt){ht=D,yt=K,dt=rt,e.width=Math.floor(D*rt),e.height=Math.floor(K*rt),this.setViewport(0,0,D,K)},this.getCurrentViewport=function(D){return D.copy(F)},this.getViewport=function(D){return D.copy(ne)},this.setViewport=function(D,K,rt,ot){D.isVector4?ne.set(D.x,D.y,D.z,D.w):ne.set(D,K,rt,ot),mt.viewport(F.copy(ne).multiplyScalar(dt).round())},this.getScissor=function(D){return D.copy(Se)},this.setScissor=function(D,K,rt,ot){D.isVector4?Se.set(D.x,D.y,D.z,D.w):Se.set(D,K,rt,ot),mt.scissor(Q.copy(Se).multiplyScalar(dt).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(D){mt.setScissorTest(Xe=D)},this.setOpaqueSort=function(D){Bt=D},this.setTransparentSort=function(D){Kt=D},this.getClearColor=function(D){return D.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(D=!0,K=!0,rt=!0){let ot=0;if(D){let j=!1;if(R!==null){const It=R.texture.format;j=It===Rh||It===Ch||It===Ah}if(j){const It=R.texture.type,Wt=It===Ts||It===Rr||It===oa||It===aa||It===Th||It===Eh,Z=Ht.getClearColor(),ee=Ht.getClearAlpha(),ge=Z.r,ae=Z.g,re=Z.b;Wt?(v[0]=ge,v[1]=ae,v[2]=re,v[3]=ee,O.clearBufferuiv(O.COLOR,0,v)):(y[0]=ge,y[1]=ae,y[2]=re,y[3]=ee,O.clearBufferiv(O.COLOR,0,y))}else ot|=O.COLOR_BUFFER_BIT}K&&(ot|=O.DEPTH_BUFFER_BIT),rt&&(ot|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),Ht.dispose(),st.dispose(),Ct.dispose(),_t.dispose(),_.dispose(),a.dispose(),L.dispose(),ze.dispose(),Y.dispose(),V.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",Ea),tt.removeEventListener("sessionend",Aa),as.stop()};function wt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function Jt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const D=Nt.autoReset,K=pt.enabled,rt=pt.autoUpdate,ot=pt.needsUpdate,j=pt.type;Pt(),Nt.autoReset=D,pt.enabled=K,pt.autoUpdate=rt,pt.needsUpdate=ot,pt.type=j}function Vt(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function be(D){const K=D.target;K.removeEventListener("dispose",be),mn(K)}function mn(D){On(D),_t.remove(D)}function On(D){const K=_t.get(D).programs;K!==void 0&&(K.forEach(function(rt){V.releaseProgram(rt)}),D.isShaderMaterial&&V.releaseShaderCache(D))}this.renderBufferDirect=function(D,K,rt,ot,j,It){K===null&&(K=zt);const Wt=j.isMesh&&j.matrixWorld.determinant()<0,Z=Ii(D,K,rt,ot,j);mt.setMaterial(ot,Wt);let ee=rt.index,ge=1;if(ot.wireframe===!0){if(ee=S.getWireframeAttribute(rt),ee===void 0)return;ge=2}const ae=rt.drawRange,re=rt.attributes.position;let ke=ae.start*ge,Je=(ae.start+ae.count)*ge;It!==null&&(ke=Math.max(ke,It.start*ge),Je=Math.min(Je,(It.start+It.count)*ge)),ee!==null?(ke=Math.max(ke,0),Je=Math.min(Je,ee.count)):re!=null&&(ke=Math.max(ke,0),Je=Math.min(Je,re.count));const yn=Je-ke;if(yn<0||yn===1/0)return;ze.setup(j,ot,Z,rt,ee);let sn,Re=Tt;if(ee!==null&&(sn=w.get(ee),Re=oe,Re.setIndex(sn)),j.isMesh)ot.wireframe===!0?(mt.setLineWidth(ot.wireframeLinewidth*Ee()),Re.setMode(O.LINES)):Re.setMode(O.TRIANGLES);else if(j.isLine){let ue=ot.linewidth;ue===void 0&&(ue=1),mt.setLineWidth(ue*Ee()),j.isLineSegments?Re.setMode(O.LINES):j.isLineLoop?Re.setMode(O.LINE_LOOP):Re.setMode(O.LINE_STRIP)}else j.isPoints?Re.setMode(O.POINTS):j.isSprite&&Re.setMode(O.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)Rl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Re.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(St.get("WEBGL_multi_draw"))Re.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const ue=j._multiDrawStarts,Mn=j._multiDrawCounts,Ue=j._multiDrawCount,we=ee?w.get(ee).bytesPerElement:1,Ti=_t.get(ot).currentProgram.getUniforms();for(let In=0;In<Ue;In++)Ti.setValue(O,"_gl_DrawID",In),Re.render(ue[In]/we,Mn[In])}else if(j.isInstancedMesh)Re.renderInstances(ke,yn,j.count);else if(rt.isInstancedBufferGeometry){const ue=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Mn=Math.min(rt.instanceCount,ue);Re.renderInstances(ke,yn,Mn)}else Re.render(ke,yn)};function $e(D,K,rt){D.transparent===!0&&D.side===Qn&&D.forceSinglePass===!1?(D.side=ti,D.needsUpdate=!0,hi(D,K,rt),D.side=$s,D.needsUpdate=!0,hi(D,K,rt),D.side=Qn):hi(D,K,rt)}this.compile=function(D,K,rt=null){rt===null&&(rt=D),p=Ct.get(rt),p.init(K),A.push(p),rt.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),D!==rt&&D.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();const ot=new Set;return D.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const It=j.material;if(It)if(Array.isArray(It))for(let Wt=0;Wt<It.length;Wt++){const Z=It[Wt];$e(Z,rt,j),ot.add(Z)}else $e(It,rt,j),ot.add(It)}),p=A.pop(),ot},this.compileAsync=function(D,K,rt=null){const ot=this.compile(D,K,rt);return new Promise(j=>{function It(){if(ot.forEach(function(Wt){_t.get(Wt).currentProgram.isReady()&&ot.delete(Wt)}),ot.size===0){j(D);return}setTimeout(It,10)}St.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let ci=null;function Di(D){ci&&ci(D)}function Ea(){as.stop()}function Aa(){as.start()}const as=new J0;as.setAnimationLoop(Di),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(D){ci=D,tt.setAnimationLoop(D),D===null?as.stop():as.start()},tt.addEventListener("sessionstart",Ea),tt.addEventListener("sessionend",Aa),this.render=function(D,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(K),K=tt.getCamera()),D.isScene===!0&&D.onBeforeRender(T,D,K,R),p=Ct.get(D,A.length),p.init(K),A.push(p),fe.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),xt.setFromProjectionMatrix(fe),Yt=this.localClippingEnabled,Lt=it.init(this.clippingPlanes,Yt),g=st.get(D,C.length),g.init(),C.push(g),tt.enabled===!0&&tt.isPresenting===!0){const It=T.xr.getDepthSensingMesh();It!==null&&Ro(It,K,-1/0,T.sortObjects)}Ro(D,K,0,T.sortObjects),g.finish(),T.sortObjects===!0&&g.sort(Bt,Kt),Ae=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Ae&&Ht.addToRenderList(g,D),this.info.render.frame++,Lt===!0&&it.beginShadows();const rt=p.state.shadowsArray;pt.render(rt,D,K),Lt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=g.opaque,j=g.transmissive;if(p.setupLights(),K.isArrayCamera){const It=K.cameras;if(j.length>0)for(let Wt=0,Z=It.length;Wt<Z;Wt++){const ee=It[Wt];bi(ot,j,D,ee)}Ae&&Ht.render(D);for(let Wt=0,Z=It.length;Wt<Z;Wt++){const ee=It[Wt];ri(g,D,ee,ee.viewport)}}else j.length>0&&bi(ot,j,D,K),Ae&&Ht.render(D),ri(g,D,K);R!==null&&N===0&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),D.isScene===!0&&D.onAfterRender(T,D,K),ze.resetDefaultState(),b=-1,E=null,A.pop(),A.length>0?(p=A[A.length-1],Lt===!0&&it.setGlobalState(T.clippingPlanes,p.state.camera)):p=null,C.pop(),C.length>0?g=C[C.length-1]:g=null};function Ro(D,K,rt,ot){if(D.visible===!1)return;if(D.layers.test(K.layers)){if(D.isGroup)rt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(K);else if(D.isLight)p.pushLight(D),D.castShadow&&p.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||xt.intersectsSprite(D)){ot&&te.setFromMatrixPosition(D.matrixWorld).applyMatrix4(fe);const Wt=L.update(D),Z=D.material;Z.visible&&g.push(D,Wt,Z,rt,te.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||xt.intersectsObject(D))){const Wt=L.update(D),Z=D.material;if(ot&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),te.copy(D.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),te.copy(Wt.boundingSphere.center)),te.applyMatrix4(D.matrixWorld).applyMatrix4(fe)),Array.isArray(Z)){const ee=Wt.groups;for(let ge=0,ae=ee.length;ge<ae;ge++){const re=ee[ge],ke=Z[re.materialIndex];ke&&ke.visible&&g.push(D,Wt,ke,rt,te.z,re)}}else Z.visible&&g.push(D,Wt,Z,rt,te.z,null)}}const It=D.children;for(let Wt=0,Z=It.length;Wt<Z;Wt++)Ro(It[Wt],K,rt,ot)}function ri(D,K,rt,ot){const j=D.opaque,It=D.transmissive,Wt=D.transparent;p.setupLightsView(rt),Lt===!0&&it.setGlobalState(T.clippingPlanes,rt),ot&&mt.viewport(F.copy(ot)),j.length>0&&di(j,K,rt),It.length>0&&di(It,K,rt),Wt.length>0&&di(Wt,K,rt),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function bi(D,K,rt,ot){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ot.id]===void 0&&(p.state.transmissionRenderTarget[ot.id]=new Pr(1,1,{generateMipmaps:!0,type:St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float")?xa:Ts,minFilter:yr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:je.workingColorSpace}));const It=p.state.transmissionRenderTarget[ot.id],Wt=ot.viewport||F;It.setSize(Wt.z*T.transmissionResolutionScale,Wt.w*T.transmissionResolutionScale);const Z=T.getRenderTarget();T.setRenderTarget(It),T.getClearColor(ct),lt=T.getClearAlpha(),lt<1&&T.setClearColor(16777215,.5),T.clear(),Ae&&Ht.render(rt);const ee=T.toneMapping;T.toneMapping=Ys;const ge=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),p.setupLightsView(ot),Lt===!0&&it.setGlobalState(T.clippingPlanes,ot),di(D,rt,ot),I.updateMultisampleRenderTarget(It),I.updateRenderTargetMipmap(It),St.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let re=0,ke=K.length;re<ke;re++){const Je=K[re],yn=Je.object,sn=Je.geometry,Re=Je.material,ue=Je.group;if(Re.side===Qn&&yn.layers.test(ot.layers)){const Mn=Re.side;Re.side=ti,Re.needsUpdate=!0,tr(yn,rt,ot,sn,Re,ue),Re.side=Mn,Re.needsUpdate=!0,ae=!0}}ae===!0&&(I.updateMultisampleRenderTarget(It),I.updateRenderTargetMipmap(It))}T.setRenderTarget(Z),T.setClearColor(ct,lt),ge!==void 0&&(ot.viewport=ge),T.toneMapping=ee}function di(D,K,rt){const ot=K.isScene===!0?K.overrideMaterial:null;for(let j=0,It=D.length;j<It;j++){const Wt=D[j],Z=Wt.object,ee=Wt.geometry,ge=Wt.group;let ae=Wt.material;ae.allowOverride===!0&&ot!==null&&(ae=ot),Z.layers.test(rt.layers)&&tr(Z,K,rt,ee,ae,ge)}}function tr(D,K,rt,ot,j,It){D.onBeforeRender(T,K,rt,ot,j,It),D.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),j.onBeforeRender(T,K,rt,ot,D,It),j.transparent===!0&&j.side===Qn&&j.forceSinglePass===!1?(j.side=ti,j.needsUpdate=!0,T.renderBufferDirect(rt,K,ot,j,D,It),j.side=$s,j.needsUpdate=!0,T.renderBufferDirect(rt,K,ot,j,D,It),j.side=Qn):T.renderBufferDirect(rt,K,ot,j,D,It),D.onAfterRender(T,K,rt,ot,j,It)}function hi(D,K,rt){K.isScene!==!0&&(K=zt);const ot=_t.get(D),j=p.state.lights,It=p.state.shadowsArray,Wt=j.state.version,Z=V.getParameters(D,j.state,It,K,rt),ee=V.getProgramCacheKey(Z);let ge=ot.programs;ot.environment=D.isMeshStandardMaterial?K.environment:null,ot.fog=K.fog,ot.envMap=(D.isMeshStandardMaterial?a:_).get(D.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&D.envMap===null?K.environmentRotation:D.envMapRotation,ge===void 0&&(D.addEventListener("dispose",be),ge=new Map,ot.programs=ge);let ae=ge.get(ee);if(ae!==void 0){if(ot.currentProgram===ae&&ot.lightsStateVersion===Wt)return $i(D,Z),ae}else Z.uniforms=V.getUniforms(D),D.onBeforeCompile(Z,T),ae=V.acquireProgram(Z,ee),ge.set(ee,ae),ot.uniforms=Z.uniforms;const re=ot.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(re.clippingPlanes=it.uniform),$i(D,Z),ot.needsLights=Lo(D),ot.lightsStateVersion=Wt,ot.needsLights&&(re.ambientLightColor.value=j.state.ambient,re.lightProbe.value=j.state.probe,re.directionalLights.value=j.state.directional,re.directionalLightShadows.value=j.state.directionalShadow,re.spotLights.value=j.state.spot,re.spotLightShadows.value=j.state.spotShadow,re.rectAreaLights.value=j.state.rectArea,re.ltc_1.value=j.state.rectAreaLTC1,re.ltc_2.value=j.state.rectAreaLTC2,re.pointLights.value=j.state.point,re.pointLightShadows.value=j.state.pointShadow,re.hemisphereLights.value=j.state.hemi,re.directionalShadowMap.value=j.state.directionalShadowMap,re.directionalShadowMatrix.value=j.state.directionalShadowMatrix,re.spotShadowMap.value=j.state.spotShadowMap,re.spotLightMatrix.value=j.state.spotLightMatrix,re.spotLightMap.value=j.state.spotLightMap,re.pointShadowMap.value=j.state.pointShadowMap,re.pointShadowMatrix.value=j.state.pointShadowMatrix),ot.currentProgram=ae,ot.uniformsList=null,ae}function wi(D){if(D.uniformsList===null){const K=D.currentProgram.getUniforms();D.uniformsList=Ll.seqWithValue(K.seq,D.uniforms)}return D.uniformsList}function $i(D,K){const rt=_t.get(D);rt.outputColorSpace=K.outputColorSpace,rt.batching=K.batching,rt.batchingColor=K.batchingColor,rt.instancing=K.instancing,rt.instancingColor=K.instancingColor,rt.instancingMorph=K.instancingMorph,rt.skinning=K.skinning,rt.morphTargets=K.morphTargets,rt.morphNormals=K.morphNormals,rt.morphColors=K.morphColors,rt.morphTargetsCount=K.morphTargetsCount,rt.numClippingPlanes=K.numClippingPlanes,rt.numIntersection=K.numClipIntersection,rt.vertexAlphas=K.vertexAlphas,rt.vertexTangents=K.vertexTangents,rt.toneMapping=K.toneMapping}function Ii(D,K,rt,ot,j){K.isScene!==!0&&(K=zt),I.resetTextureUnits();const It=K.fog,Wt=ot.isMeshStandardMaterial?K.environment:null,Z=R===null?T.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:vo,ee=(ot.isMeshStandardMaterial?a:_).get(ot.envMap||Wt),ge=ot.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ae=!!rt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),re=!!rt.morphAttributes.position,ke=!!rt.morphAttributes.normal,Je=!!rt.morphAttributes.color;let yn=Ys;ot.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(yn=T.toneMapping);const sn=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Re=sn!==void 0?sn.length:0,ue=_t.get(ot),Mn=p.state.lights;if(Lt===!0&&(Yt===!0||D!==E)){const Sn=D===E&&ot.id===b;it.setState(ot,D,Sn)}let Ue=!1;ot.version===ue.__version?(ue.needsLights&&ue.lightsStateVersion!==Mn.state.version||ue.outputColorSpace!==Z||j.isBatchedMesh&&ue.batching===!1||!j.isBatchedMesh&&ue.batching===!0||j.isBatchedMesh&&ue.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&ue.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&ue.instancing===!1||!j.isInstancedMesh&&ue.instancing===!0||j.isSkinnedMesh&&ue.skinning===!1||!j.isSkinnedMesh&&ue.skinning===!0||j.isInstancedMesh&&ue.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ue.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&ue.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&ue.instancingMorph===!1&&j.morphTexture!==null||ue.envMap!==ee||ot.fog===!0&&ue.fog!==It||ue.numClippingPlanes!==void 0&&(ue.numClippingPlanes!==it.numPlanes||ue.numIntersection!==it.numIntersection)||ue.vertexAlphas!==ge||ue.vertexTangents!==ae||ue.morphTargets!==re||ue.morphNormals!==ke||ue.morphColors!==Je||ue.toneMapping!==yn||ue.morphTargetsCount!==Re)&&(Ue=!0):(Ue=!0,ue.__version=ot.version);let we=ue.currentProgram;Ue===!0&&(we=hi(ot,K,j));let Ti=!1,In=!1,Ps=!1;const an=we.getUniforms(),An=ue.uniforms;if(mt.useProgram(we.program)&&(Ti=!0,In=!0,Ps=!0),ot.id!==b&&(b=ot.id,In=!0),Ti||E!==D){mt.buffers.depth.getReversed()?(Ot.copy(D.projectionMatrix),b1(Ot),w1(Ot),an.setValue(O,"projectionMatrix",Ot)):an.setValue(O,"projectionMatrix",D.projectionMatrix),an.setValue(O,"viewMatrix",D.matrixWorldInverse);const _n=an.map.cameraPosition;_n!==void 0&&_n.setValue(O,Zt.setFromMatrixPosition(D.matrixWorld)),At.logarithmicDepthBuffer&&an.setValue(O,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&an.setValue(O,"isOrthographic",D.isOrthographicCamera===!0),E!==D&&(E=D,In=!0,Ps=!0)}if(j.isSkinnedMesh){an.setOptional(O,j,"bindMatrix"),an.setOptional(O,j,"bindMatrixInverse");const Sn=j.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),an.setValue(O,"boneTexture",Sn.boneTexture,I))}j.isBatchedMesh&&(an.setOptional(O,j,"batchingTexture"),an.setValue(O,"batchingTexture",j._matricesTexture,I),an.setOptional(O,j,"batchingIdTexture"),an.setValue(O,"batchingIdTexture",j._indirectTexture,I),an.setOptional(O,j,"batchingColorTexture"),j._colorsTexture!==null&&an.setValue(O,"batchingColorTexture",j._colorsTexture,I));const Hn=rt.morphAttributes;if((Hn.position!==void 0||Hn.normal!==void 0||Hn.color!==void 0)&&jt.update(j,rt,we),(In||ue.receiveShadow!==j.receiveShadow)&&(ue.receiveShadow=j.receiveShadow,an.setValue(O,"receiveShadow",j.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(An.envMap.value=ee,An.flipEnvMap.value=ee.isCubeTexture&&ee.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&K.environment!==null&&(An.envMapIntensity.value=K.environmentIntensity),In&&(an.setValue(O,"toneMappingExposure",T.toneMappingExposure),ue.needsLights&&Po(An,Ps),It&&ot.fog===!0&&X.refreshFogUniforms(An,It),X.refreshMaterialUniforms(An,ot,dt,yt,p.state.transmissionRenderTarget[D.id]),Ll.upload(O,wi(ue),An,I)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Ll.upload(O,wi(ue),An,I),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&an.setValue(O,"center",j.center),an.setValue(O,"modelViewMatrix",j.modelViewMatrix),an.setValue(O,"normalMatrix",j.normalMatrix),an.setValue(O,"modelMatrix",j.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const Sn=ot.uniformsGroups;for(let _n=0,Ei=Sn.length;_n<Ei;_n++){const qe=Sn[_n];Y.update(qe,we),Y.bind(qe,we)}}return we}function Po(D,K){D.ambientLightColor.needsUpdate=K,D.lightProbe.needsUpdate=K,D.directionalLights.needsUpdate=K,D.directionalLightShadows.needsUpdate=K,D.pointLights.needsUpdate=K,D.pointLightShadows.needsUpdate=K,D.spotLights.needsUpdate=K,D.spotLightShadows.needsUpdate=K,D.rectAreaLights.needsUpdate=K,D.hemisphereLights.needsUpdate=K}function Lo(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(D,K,rt){const ot=_t.get(D);ot.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),_t.get(D.texture).__webglTexture=K,_t.get(D.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:rt,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,K){const rt=_t.get(D);rt.__webglFramebuffer=K,rt.__useDefaultFramebuffer=K===void 0};const Do=O.createFramebuffer();this.setRenderTarget=function(D,K=0,rt=0){R=D,k=K,N=rt;let ot=!0,j=null,It=!1,Wt=!1;if(D){const ee=_t.get(D);if(ee.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(O.FRAMEBUFFER,null),ot=!1;else if(ee.__webglFramebuffer===void 0)I.setupRenderTarget(D);else if(ee.__hasExternalTextures)I.rebindTextures(D,_t.get(D.texture).__webglTexture,_t.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const re=D.depthTexture;if(ee.__boundDepthTexture!==re){if(re!==null&&_t.has(re)&&(D.width!==re.image.width||D.height!==re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(D)}}const ge=D.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(Wt=!0);const ae=_t.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(ae[K])?j=ae[K][rt]:j=ae[K],It=!0):D.samples>0&&I.useMultisampledRTT(D)===!1?j=_t.get(D).__webglMultisampledFramebuffer:Array.isArray(ae)?j=ae[rt]:j=ae,F.copy(D.viewport),Q.copy(D.scissor),et=D.scissorTest}else F.copy(ne).multiplyScalar(dt).floor(),Q.copy(Se).multiplyScalar(dt).floor(),et=Xe;if(rt!==0&&(j=Do),mt.bindFramebuffer(O.FRAMEBUFFER,j)&&ot&&mt.drawBuffers(D,j),mt.viewport(F),mt.scissor(Q),mt.setScissorTest(et),It){const ee=_t.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+K,ee.__webglTexture,rt)}else if(Wt){const ee=_t.get(D.texture),ge=K;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,ee.__webglTexture,rt,ge)}else if(D!==null&&rt!==0){const ee=_t.get(D.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ee.__webglTexture,rt)}b=-1},this.readRenderTargetPixels=function(D,K,rt,ot,j,It,Wt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Z=_t.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Wt!==void 0&&(Z=Z[Wt]),Z){mt.bindFramebuffer(O.FRAMEBUFFER,Z);try{const ee=D.texture,ge=ee.format,ae=ee.type;if(!At.textureFormatReadable(ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=D.width-ot&&rt>=0&&rt<=D.height-j&&O.readPixels(K,rt,ot,j,_e.convert(ge),_e.convert(ae),It)}finally{const ee=R!==null?_t.get(R).__webglFramebuffer:null;mt.bindFramebuffer(O.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(D,K,rt,ot,j,It,Wt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Z=_t.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Wt!==void 0&&(Z=Z[Wt]),Z)if(K>=0&&K<=D.width-ot&&rt>=0&&rt<=D.height-j){mt.bindFramebuffer(O.FRAMEBUFFER,Z);const ee=D.texture,ge=ee.format,ae=ee.type;if(!At.textureFormatReadable(ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,re),O.bufferData(O.PIXEL_PACK_BUFFER,It.byteLength,O.STREAM_READ),O.readPixels(K,rt,ot,j,_e.convert(ge),_e.convert(ae),0);const ke=R!==null?_t.get(R).__webglFramebuffer:null;mt.bindFramebuffer(O.FRAMEBUFFER,ke);const Je=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await S1(O,Je,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,re),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,It),O.deleteBuffer(re),O.deleteSync(Je),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,K=null,rt=0){const ot=Math.pow(2,-rt),j=Math.floor(D.image.width*ot),It=Math.floor(D.image.height*ot),Wt=K!==null?K.x:0,Z=K!==null?K.y:0;I.setTexture2D(D,0),O.copyTexSubImage2D(O.TEXTURE_2D,rt,0,0,Wt,Z,j,It),mt.unbindTexture()};const er=O.createFramebuffer(),Io=O.createFramebuffer();this.copyTextureToTexture=function(D,K,rt=null,ot=null,j=0,It=null){It===null&&(j!==0?(Rl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),It=j,j=0):It=0);let Wt,Z,ee,ge,ae,re,ke,Je,yn;const sn=D.isCompressedTexture?D.mipmaps[It]:D.image;if(rt!==null)Wt=rt.max.x-rt.min.x,Z=rt.max.y-rt.min.y,ee=rt.isBox3?rt.max.z-rt.min.z:1,ge=rt.min.x,ae=rt.min.y,re=rt.isBox3?rt.min.z:0;else{const Hn=Math.pow(2,-j);Wt=Math.floor(sn.width*Hn),Z=Math.floor(sn.height*Hn),D.isDataArrayTexture?ee=sn.depth:D.isData3DTexture?ee=Math.floor(sn.depth*Hn):ee=1,ge=0,ae=0,re=0}ot!==null?(ke=ot.x,Je=ot.y,yn=ot.z):(ke=0,Je=0,yn=0);const Re=_e.convert(K.format),ue=_e.convert(K.type);let Mn;K.isData3DTexture?(I.setTexture3D(K,0),Mn=O.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(I.setTexture2DArray(K,0),Mn=O.TEXTURE_2D_ARRAY):(I.setTexture2D(K,0),Mn=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,K.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,K.unpackAlignment);const Ue=O.getParameter(O.UNPACK_ROW_LENGTH),we=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Ti=O.getParameter(O.UNPACK_SKIP_PIXELS),In=O.getParameter(O.UNPACK_SKIP_ROWS),Ps=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,sn.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,sn.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,ge),O.pixelStorei(O.UNPACK_SKIP_ROWS,ae),O.pixelStorei(O.UNPACK_SKIP_IMAGES,re);const an=D.isDataArrayTexture||D.isData3DTexture,An=K.isDataArrayTexture||K.isData3DTexture;if(D.isDepthTexture){const Hn=_t.get(D),Sn=_t.get(K),_n=_t.get(Hn.__renderTarget),Ei=_t.get(Sn.__renderTarget);mt.bindFramebuffer(O.READ_FRAMEBUFFER,_n.__webglFramebuffer),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ei.__webglFramebuffer);for(let qe=0;qe<ee;qe++)an&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_t.get(D).__webglTexture,j,re+qe),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,_t.get(K).__webglTexture,It,yn+qe)),O.blitFramebuffer(ge,ae,Wt,Z,ke,Je,Wt,Z,O.DEPTH_BUFFER_BIT,O.NEAREST);mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(j!==0||D.isRenderTargetTexture||_t.has(D)){const Hn=_t.get(D),Sn=_t.get(K);mt.bindFramebuffer(O.READ_FRAMEBUFFER,er),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Io);for(let _n=0;_n<ee;_n++)an?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Hn.__webglTexture,j,re+_n):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Hn.__webglTexture,j),An?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Sn.__webglTexture,It,yn+_n):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Sn.__webglTexture,It),j!==0?O.blitFramebuffer(ge,ae,Wt,Z,ke,Je,Wt,Z,O.COLOR_BUFFER_BIT,O.NEAREST):An?O.copyTexSubImage3D(Mn,It,ke,Je,yn+_n,ge,ae,Wt,Z):O.copyTexSubImage2D(Mn,It,ke,Je,ge,ae,Wt,Z);mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else An?D.isDataTexture||D.isData3DTexture?O.texSubImage3D(Mn,It,ke,Je,yn,Wt,Z,ee,Re,ue,sn.data):K.isCompressedArrayTexture?O.compressedTexSubImage3D(Mn,It,ke,Je,yn,Wt,Z,ee,Re,sn.data):O.texSubImage3D(Mn,It,ke,Je,yn,Wt,Z,ee,Re,ue,sn):D.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,It,ke,Je,Wt,Z,Re,ue,sn.data):D.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,It,ke,Je,sn.width,sn.height,Re,sn.data):O.texSubImage2D(O.TEXTURE_2D,It,ke,Je,Wt,Z,Re,ue,sn);O.pixelStorei(O.UNPACK_ROW_LENGTH,Ue),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,we),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ti),O.pixelStorei(O.UNPACK_SKIP_ROWS,In),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ps),It===0&&K.generateMipmaps&&O.generateMipmap(Mn),mt.unbindTexture()},this.copyTextureToTexture3D=function(D,K,rt=null,ot=null,j=0){return Rl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,K,rt,ot,j)},this.initRenderTarget=function(D){_t.get(D).__webglFramebuffer===void 0&&I.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?I.setTextureCube(D,0):D.isData3DTexture?I.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?I.setTexture2DArray(D,0):I.setTexture2D(D,0),mt.unbindTexture()},this.resetState=function(){k=0,N=0,R=null,mt.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ys}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=je._getDrawingBufferColorSpace(t),e.unpackColorSpace=je._getUnpackColorSpace()}}function Yf(n){let t=n>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function pe(n,t){const e=document.createElement("canvas");e.width=n,e.height=t;const i=e.getContext("2d");return[e,i]}function ye(n,t,e,i,s=.08){for(let r=0;r<16;r++){const o=i()*t,l=i()*e,c=24+i()*(Math.min(t,e)*.28),d=n.createRadialGradient(o,l,2,o,l,c),h=i()>.45;d.addColorStop(0,h?`rgba(255, 244, 224, ${s*.85})`:`rgba(46, 32, 20, ${s*.7})`),d.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=d,n.fillRect(0,0,t,e)}for(let r=0;r<Math.floor(t*e/140);r++){const o=i()*t,l=i()*e,c=1+i()*1.8;n.fillStyle=i()>.5?`rgba(255,250,240,${s*.5})`:`rgba(42,28,16,${s*.48})`,n.fillRect(o,l,c,c)}}function Me(n,t=1,e=1,i=!1){const s=new es(n);return s.colorSpace=nn,s.wrapS=i?Vi:Zi,s.wrapT=i?Vi:Zi,s.repeat.set(t,e),s.anisotropy=4,s.needsUpdate=!0,s}function no(n,t,e,i,s,r){const o=Math.floor(e*.68);n.fillStyle=i,n.fillRect(0,o,t,e-o);const l=16;for(let c=0;c<t;c+=l)n.fillStyle=s,n.fillRect(c,o,2,e-o),n.fillStyle="rgba(255, 250, 240, 0.25)",n.fillRect(c+2,o,2,e-o);n.fillStyle=r,n.fillRect(0,o-8,t,10),n.fillStyle="rgba(54, 34, 18, 0.42)",n.fillRect(0,o+2,t,3),n.fillRect(0,o-9,t,2),n.fillStyle="#6B4C30",n.fillRect(0,e-22,t,22),n.fillStyle="rgba(42, 26, 14, 0.48)",n.fillRect(0,e-23,t,2)}function Py(){const n=Yf(4219),t=(()=>{const[_,a]=pe(256,256);a.fillStyle="#8E3B2E",a.fillRect(0,0,256,256);const w=8,S=256/w;for(let L=0;L<w;L++){const V=(n()-.5)*18;a.fillStyle=`rgb(${142+V}, ${59+V*.45}, ${46+V*.35})`,a.fillRect(L*S,0,S-1,256),a.strokeStyle="rgba(54, 18, 12, 0.24)",a.lineWidth=1.1;for(let X=0;X<6;X++){const st=L*S+3+n()*(S-6);a.beginPath(),a.moveTo(st,0),a.bezierCurveTo(st+(n()-.5)*4,85,st+(n()-.5)*4,170,st,256),a.stroke()}a.fillStyle="rgba(42, 16, 12, 0.55)",a.fillRect(L*S+S-2,0,2,256)}return ye(a,256,256,n,.08),Me(_,2,1)})(),e=(()=>{const[_,a]=pe(256,256);a.fillStyle="#C9BCA6",a.fillRect(0,0,256,256);for(let w=0;w<28;w++){const S=n()*256,L=n()*256,V=16+n()*48,X=a.createRadialGradient(S,L,2,S,L,V);X.addColorStop(0,n()>.4?"rgba(112, 96, 76, 0.24)":"rgba(222, 210, 188, 0.26)"),X.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=X,a.fillRect(0,0,256,256)}a.strokeStyle="rgba(84, 68, 52, 0.36)",a.lineWidth=1.1;for(let w=0;w<6;w++){let S=n()*256,L=n()*200;a.beginPath(),a.moveTo(S,L);for(let V=0;V<5;V++)S+=(n()-.5)*22,L+=8+n()*16,a.lineTo(S,L);a.stroke()}return a.fillStyle="#735C44",a.fillRect(0,236,256,20),ye(a,256,256,n,.11),Me(_,2,1)})(),i=(()=>{const[_,a]=pe(256,256),w=a.createLinearGradient(0,0,0,256);return w.addColorStop(0,"#F0E4CE"),w.addColorStop(1,"#E2D2B4"),a.fillStyle=w,a.fillRect(0,0,256,256),a.fillStyle="#7D5C3C",a.fillRect(0,230,256,26),a.fillStyle="rgba(46, 30, 16, 0.4)",a.fillRect(0,229,256,2),ye(a,256,256,n,.08),Me(_,2,1)})(),s=(()=>{const[_,a]=pe(512,512);a.fillStyle="#8F7B64",a.fillRect(0,0,512,512);const w=10,S=512/w;for(let L=0;L<w;L++){const V=L*S,X=(n()-.5)*18;a.fillStyle=`rgb(${142+X}, ${122+X*.8}, ${98+X*.6})`,a.fillRect(0,V,512,S-1),a.fillStyle="rgba(54, 42, 30, 0.5)",a.fillRect(0,V+S-2,512,2)}for(let L=0;L<36;L++){const V=n()*512,X=n()*512,st=18+n()*52,Ct=a.createRadialGradient(V,X,2,V,X,st);Ct.addColorStop(0,"rgba(196, 186, 168, 0.24)"),Ct.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=Ct,a.fillRect(0,0,512,512)}return ye(a,512,512,n,.1),Me(_,2,2)})(),r=(()=>{const[_,a]=pe(256,128);a.fillStyle="#7C8E6E",a.fillRect(0,0,256,128);for(let w=0;w<3;w++){const S=10+w*82;a.fillStyle="#6B7D5E",a.fillRect(S,14,72,98),a.strokeStyle="#DFC89E",a.lineWidth=3,a.strokeRect(S+4,18,64,90),a.fillStyle="#D4A14E",a.beginPath(),a.moveTo(S+36,52),a.lineTo(S+44,63),a.lineTo(S+36,74),a.lineTo(S+28,63),a.closePath(),a.fill(),a.fillStyle="#523620",a.beginPath(),a.arc(S+60,62,4,0,Math.PI*2),a.fill()}return ye(a,256,128,n,.08),Me(_,1,1,!0)})(),o=(()=>{const[_,a]=pe(256,128);a.fillStyle="#5B3E26",a.fillRect(0,0,256,128);const w=["#A44638","#4E6B7B","#C99B4E","#6B8254","#8B5A42","#D4B67A","#5E4B6B"];for(let S=0;S<2;S++){const L=S===0?58:118;a.fillStyle="#7A5434",a.fillRect(6,L,244,8);let V=12;for(;V<236;){const X=10+Math.floor(n()*11),st=32+Math.floor(n()*16);a.fillStyle=w[Math.floor(n()*w.length)],a.fillRect(V,L-st,X-1,st),a.strokeStyle="rgba(34, 22, 12, 0.5)",a.strokeRect(V,L-st,X-1,st),V+=X+1}}return ye(a,256,128,n,.07),Me(_,1,1,!0)})(),l=(()=>{const[_,a]=pe(256,256);a.fillStyle="#F0E5CE",a.fillRect(0,0,256,256);const w=32;for(let S=0;S<256;S+=w){a.fillStyle="rgba(132, 149, 108, 0.26)",a.fillRect(S+4,0,12,176),a.fillStyle="rgba(196, 152, 86, 0.24)",a.fillRect(S+19,0,4,176);for(let L=18;L<168;L+=36)a.strokeStyle="rgba(92, 110, 68, 0.58)",a.lineWidth=1.4,a.beginPath(),a.moveTo(S+26,L+12),a.quadraticCurveTo(S+29,L,S+26,L-10),a.stroke(),a.fillStyle="rgba(104, 124, 74, 0.62)",a.beginPath(),a.ellipse(S+23,L+2,3.2,1.8,-.5,0,Math.PI*2),a.ellipse(S+29,L-3,3.2,1.8,.5,0,Math.PI*2),a.fill(),a.fillStyle="rgba(162, 68, 52, 0.72)",a.beginPath(),a.arc(S+26,L-10,2.2,0,Math.PI*2),a.fill()}return no(a,256,256,"#D5D4BC","rgba(84, 88, 66, 0.34)","#B6A888"),ye(a,256,256,n,.07),Me(_,2,1)})(),c=(()=>{const[_,a]=pe(256,256);a.fillStyle="#EFE4CF",a.fillRect(0,0,256,256),a.strokeStyle="rgba(108, 132, 148, 0.22)",a.lineWidth=1.4;for(let L=-256;L<512;L+=42)a.beginPath(),a.moveTo(L,0),a.lineTo(L+176,176),a.moveTo(L+176,0),a.lineTo(L,176),a.stroke();const w=6,S=4;for(let L=0;L<S;L++)for(let V=0;V<w;V++){const X=(V+L%2*.5)*(256/w),st=20+L*40;a.fillStyle="rgba(112, 130, 84, 0.65)",a.beginPath(),a.ellipse(X-6,st+4,5,2.5,-.5,0,Math.PI*2),a.ellipse(X+6,st+4,5,2.5,.5,0,Math.PI*2),a.fill();const Ct=(L+V)%2===0?"rgba(98, 126, 148, 0.78)":"rgba(176, 98, 82, 0.72)";a.fillStyle=Ct;for(let it=0;it<5;it++){const pt=it/5*Math.PI*2;a.beginPath(),a.arc(X+Math.cos(pt)*4.2,st+Math.sin(pt)*4.2,2.8,0,Math.PI*2),a.fill()}a.fillStyle="#D8A852",a.beginPath(),a.arc(X,st,2.4,0,Math.PI*2),a.fill()}return no(a,256,256,"#DECBA9","rgba(102, 78, 48, 0.34)","#A8865A"),ye(a,256,256,n,.07),Me(_,2,1)})(),d=(()=>{const[_,a]=pe(256,256);a.fillStyle="#B89266",a.fillRect(0,0,256,256);const w=8,S=256/w;for(let L=0;L<w;L++){const V=(n()-.5)*22;a.fillStyle=`rgb(${182+V}, ${144+V*.8}, ${100+V*.6})`,a.fillRect(L*S,0,S-1,256),a.strokeStyle="rgba(72, 46, 22, 0.25)",a.lineWidth=1.1;for(let X=0;X<6;X++){const st=L*S+4+n()*(S-8);a.beginPath(),a.moveTo(st,0),a.quadraticCurveTo(st+(n()-.5)*5,128,st,256),a.stroke()}n()>.5&&(a.fillStyle="rgba(74, 46, 22, 0.38)",a.beginPath(),a.ellipse(L*S+S*.5,40+n()*170,3.5,6,0,0,Math.PI*2),a.fill()),a.fillStyle="rgba(54, 34, 16, 0.52)",a.fillRect(L*S+S-2,0,2,256)}return a.fillStyle="#624328",a.fillRect(0,232,256,24),ye(a,256,256,n,.08),Me(_,2,1)})(),h=(()=>{const[_,a]=pe(256,256);a.fillStyle="#ECDDC2",a.fillRect(0,0,256,256);for(let w=16;w<170;w+=32)for(let S=16;S<256;S+=32)a.strokeStyle="rgba(154, 114, 62, 0.38)",a.lineWidth=1.4,a.beginPath(),a.moveTo(S,w-10),a.lineTo(S+10,w),a.lineTo(S,w+10),a.lineTo(S-10,w),a.closePath(),a.stroke(),a.fillStyle="rgba(148, 72, 54, 0.45)",a.beginPath(),a.arc(S,w,2.5,0,Math.PI*2),a.fill();return no(a,256,256,"#D9C5A2","rgba(92, 68, 42, 0.34)","#9A784E"),ye(a,256,256,n,.07),Me(_,2,1)})(),u=(()=>{const[_,a]=pe(512,512);a.fillStyle="#B48A5E",a.fillRect(0,0,512,512);const w=10,S=512/w;for(let L=0;L<w;L++){const V=L*S,X=(n()-.5)*20;a.fillStyle=`rgb(${178+X}, ${136+X*.8}, ${92+X*.6})`,a.fillRect(0,V,512,S-1);const st=60+n()*390;a.fillStyle="rgba(62, 38, 18, 0.48)",a.fillRect(st,V,2,S),a.strokeStyle="rgba(84, 54, 28, 0.2)",a.lineWidth=1.2;for(let Ct=0;Ct<5;Ct++){const it=V+6+n()*(S-12);a.beginPath(),a.moveTo(0,it),a.quadraticCurveTo(256,it+(n()-.5)*6,512,it),a.stroke()}n()>.55&&(a.fillStyle="rgba(82, 50, 24, 0.36)",a.beginPath(),a.ellipse(40+n()*430,V+S*.5,6,3,0,0,Math.PI*2),a.fill()),a.fillStyle="rgba(58, 36, 18, 0.5)",a.fillRect(0,V+S-2,512,2)}return ye(a,512,512,n,.08),Me(_,3,2)})();function f(_){return(_+34)/68*1024}function m(_){return(_+29)/58*1024}function v(_){const[a,w]=pe(1024,1024),S=Yf(_?9921:7713);w.fillStyle=_?"#E4ECF0":"#6E804B",w.fillRect(0,0,1024,1024);for(let V=0;V<120;V++){const X=S()*1024,st=S()*1024,Ct=45+S()*135,it=w.createRadialGradient(X,st,4,X,st,Ct);if(_){const pt=["rgba(202, 216, 228, 0.24)","rgba(252, 253, 255, 0.36)","rgba(182, 198, 212, 0.18)"];it.addColorStop(0,pt[Math.floor(S()*pt.length)])}else{const pt=["rgba(134, 150, 82, 0.26)","rgba(84, 102, 54, 0.28)","rgba(166, 150, 88, 0.22)","rgba(104, 124, 68, 0.22)"];it.addColorStop(0,pt[Math.floor(S()*pt.length)])}it.addColorStop(1,"rgba(0,0,0,0)"),w.fillStyle=it,w.fillRect(0,0,1024,1024)}function L(V,X,st,Ct,it=.92){w.save(),w.translate(f(V),m(X)),w.scale(1,Ct/st*(68/58));const pt=st/68*1024,Ht=w.createRadialGradient(0,0,pt*.38,0,0,pt);_?(Ht.addColorStop(0,`rgba(206, 212, 214, ${it})`),Ht.addColorStop(.72,`rgba(216, 222, 226, ${it*.72})`),Ht.addColorStop(1,"rgba(216, 222, 226, 0)")):(Ht.addColorStop(0,`rgba(192, 170, 138, ${it})`),Ht.addColorStop(.7,`rgba(182, 160, 128, ${it*.74})`),Ht.addColorStop(1,"rgba(182, 160, 128, 0)")),w.fillStyle=Ht,w.beginPath(),w.arc(0,0,pt,0,Math.PI*2),w.fill(),w.restore()}L(.4,5.1,8.8,3.6,.95),L(.3,9.8,3.2,4.4,.85),L(-8.6,1,3.2,6.2,.92),L(-6.2,4.8,3.8,2.8,.85);for(let V=0;V<650;V++){const X=-10.5+S()*20.5,st=-2.5+S()*12;if(!(st>2.4&&st<8.4&&X>-8.5&&X<8.2||X>-10.8&&X<-6.4&&st>-3.5&&st<6.5))continue;const it=f(X),pt=m(st),Ht=1+S()*2.2;w.fillStyle=_?S()>.5?"rgba(156, 164, 170, 0.42)":"rgba(245, 250, 254, 0.55)":S()>.5?"rgba(136, 114, 86, 0.45)":"rgba(222, 206, 178, 0.48)",w.beginPath(),w.ellipse(it,pt,Ht,Ht*.72,S()*Math.PI,0,Math.PI*2),w.fill()}for(let V=0;V<720;V++){const X=S()*1024,st=S()*1024;if(_)w.strokeStyle="rgba(148, 146, 138, 0.28)",w.lineWidth=1,w.beginPath(),w.moveTo(X,st),w.lineTo(X+(S()-.5)*4,st-3-S()*4),w.stroke();else if(w.strokeStyle=S()>.45?"rgba(66, 82, 40, 0.42)":"rgba(148, 164, 90, 0.42)",w.lineWidth=1.3,w.beginPath(),w.moveTo(X,st),w.lineTo(X+(S()-.5)*5,st-4-S()*6),w.stroke(),S()>.9){const Ct=["#F6E6A2","#FAF6EC","#9AB4D2","#E29E84"][Math.floor(S()*4)];w.fillStyle=Ct,w.beginPath(),w.arc(X,st-5,1.8,0,Math.PI*2),w.fill()}}return ye(w,1024,1024,S,_?.05:.07),Me(a,1,1,!0)}const y=v(!1),g=v(!0),p=(()=>{const[_,a]=pe(256,128);a.fillStyle="#534F47",a.fillRect(0,0,256,128);for(let w=0;w<3;w++){let S=w%2*-18;for(;S<256;){const L=28+n()*26,V=36+(n()-.5)*6,X=w*42+3,st=110+Math.floor((n()-.5)*34);a.fillStyle=`rgb(${st}, ${st-4}, ${st-10})`,a.beginPath(),a.roundRect(S+2,X,L-4,V,6),a.fill(),a.strokeStyle="rgba(38, 34, 28, 0.55)",a.lineWidth=2,a.stroke(),S+=L}}return ye(a,256,128,n,.07),Me(_,4,1)})(),C=(()=>{const[_,a]=pe(256,128),w=["#9A4436","#E5D6BC","#4C5F6B","#C79B58","#E5D6BC","#7A8258","#9A4436"],S=256/16;for(let L=0;L<16;L++)a.fillStyle=w[L%w.length],a.fillRect(L*S,0,S+1,128);for(let L=0;L<128;L+=4)a.fillStyle=L%8===0?"rgba(255,248,236,0.18)":"rgba(42,28,18,0.16)",a.fillRect(0,L,256,2);return ye(a,256,128,n,.07),Me(_,1,1)})(),A=(()=>{const[_,a]=pe(256,256);a.fillStyle="#966A42",a.fillRect(0,0,256,256);for(let w=0;w<42;w++){a.strokeStyle=n()>.5?"rgba(54, 34, 16, 0.28)":"rgba(192, 148, 100, 0.22)",a.lineWidth=1.5;const S=n()*256;a.beginPath(),a.moveTo(0,S),a.quadraticCurveTo(128,S+(n()-.5)*10,256,S),a.stroke()}return ye(a,256,256,n,.08),Me(_,1,1)})(),T=(()=>{const[_,a]=pe(256,256);a.fillStyle="#5F422A",a.fillRect(0,0,256,256);for(let w=0;w<36;w++){a.strokeStyle="rgba(28, 16, 8, 0.32)",a.lineWidth=1.6;const S=n()*256;a.beginPath(),a.moveTo(0,S),a.lineTo(256,S+(n()-.5)*6),a.stroke()}return ye(a,256,256,n,.08),Me(_,1,1)})(),U=(()=>{const[_,a]=pe(256,256),w=8,S=256/w,L=["#A54A3A","#EFE3CE","#C98A54","#E5D3B3"];for(let V=0;V<w;V++)for(let X=0;X<w;X++)a.fillStyle=(X+V)%2===0?L[0]:L[(X+V*2)%2===0?1:3],(X*3+V)%5===0&&(a.fillStyle=L[2]),a.fillRect(X*S,V*S,S,S),a.strokeStyle="rgba(65, 36, 24, 0.28)",a.strokeRect(X*S,V*S,S,S);return ye(a,256,256,n,.07),Me(_,1,1)})(),k=(()=>{const[_,a]=pe(128,128);a.fillStyle="#F5EBDA",a.fillRect(0,0,128,128),a.fillStyle="rgba(168, 66, 52, 0.65)";for(let w=0;w<128;w+=16)a.fillRect(w,0,8,128),a.fillRect(0,w,128,8);return ye(a,128,128,n,.06),Me(_,1,1)})(),N=(()=>{const[_,a]=pe(128,256);a.fillStyle="#EAE4D8",a.fillRect(0,0,128,256);for(let w=0;w<48;w++){const S=n()*256,L=n()*110,V=10+n()*28;a.fillStyle=n()>.35?"rgba(54, 48, 42, 0.72)":"rgba(130, 114, 92, 0.45)",a.fillRect(L,S,V,2+n()*3)}return ye(a,128,256,n,.06),Me(_,1,2)})(),R=(()=>{const[_,a]=pe(256,256);a.fillStyle="#6A7D43",a.fillRect(0,0,256,256);const w=["#7E934E","#B4A54E","#566835","#93A259","#C8AC54"];for(let S=0;S<240;S++)a.fillStyle=w[Math.floor(n()*w.length)],a.beginPath(),a.ellipse(n()*256,n()*256,6+n()*10,4+n()*7,n()*Math.PI,0,Math.PI*2),a.fill();return ye(a,256,256,n,.08),Me(_,1,1)})(),b=(()=>{const[_,a]=pe(256,256);a.fillStyle="#CFD9DD",a.fillRect(0,0,256,256);const w=["#EBF2F6","#B7C6CE","#94A39B","#DCE6EB"];for(let S=0;S<200;S++)a.fillStyle=w[Math.floor(n()*w.length)],a.beginPath(),a.ellipse(n()*256,n()*256,7+n()*10,5+n()*7,n()*Math.PI,0,Math.PI*2),a.fill();return ye(a,256,256,n,.06),Me(_,1,1)})(),E=(()=>{const[_,a]=pe(256,256);a.fillStyle="#364A34",a.fillRect(0,0,256,256);const w=["#2B3D2A","#445C3E","#4F6946","#253524"];for(let S=0;S<240;S++)a.fillStyle=w[Math.floor(n()*w.length)],a.beginPath(),a.ellipse(n()*256,n()*256,5+n()*9,3+n()*5,n()*Math.PI,0,Math.PI*2),a.fill();return ye(a,256,256,n,.07),Me(_,1,1)})(),F=(()=>{const[_,a]=pe(256,256);a.fillStyle="#4B5E52",a.fillRect(0,0,256,256);const w=["#DCE6EC","#EFF5F8","#3B4F42","#BACAD2"];for(let S=0;S<240;S++)a.fillStyle=w[Math.floor(n()*w.length)],a.beginPath(),a.ellipse(n()*256,n()*256,6+n()*10,4+n()*6,n()*Math.PI,0,Math.PI*2),a.fill();return ye(a,256,256,n,.06),Me(_,1,1)})(),Q=(()=>{const[_,a]=pe(128,128);return a.fillStyle="#333438",a.fillRect(0,0,128,128),ye(a,128,128,n,.12),Me(_,1,1)})(),et=(()=>{const[_,a]=pe(256,256);a.fillStyle="#4B3E35",a.fillRect(0,0,256,256);for(let w=0;w<8;w++){const S=w*32;for(let L=0;L<8;L++){const V=L*32+w%2*16-16,X=(n()-.5)*18;a.fillStyle=`rgb(${78+X}, ${64+X*.8}, ${55+X*.7})`,a.fillRect(V,S,30,30),a.strokeStyle="rgba(26, 20, 16, 0.52)",a.strokeRect(V,S,30,30)}}return ye(a,256,256,n,.08),Me(_,2,2)})(),ct=(()=>{const[_,a]=pe(256,256);return a.fillStyle="#E6EEF2",a.fillRect(0,0,256,256),ye(a,256,256,n,.06),Me(_,1,1)})(),lt=(()=>{const[_,a]=pe(128,128);return a.fillStyle="#B89468",a.fillRect(0,0,128,128),a.fillStyle="#9C7A52",a.fillRect(0,58,128,12),a.strokeStyle="rgba(66, 46, 24, 0.48)",a.lineWidth=3,a.strokeRect(2,2,124,124),ye(a,128,128,n,.1),Me(_,1,1)})(),ht=(()=>{const[_,a]=pe(128,96);return a.fillStyle="#D9E4E8",a.fillRect(0,0,128,54),a.fillStyle="#849A5C",a.fillRect(0,54,128,42),a.fillStyle="#963C2E",a.fillRect(46,42,34,24),a.fillStyle="#4A3C32",a.beginPath(),a.moveTo(40,44),a.lineTo(63,26),a.lineTo(86,44),a.fill(),a.fillStyle="#F2E8D5",a.fillRect(58,50,8,8),ye(a,128,96,n,.08),Me(_,1,1,!0)})(),yt=(()=>{const[_,a]=pe(128,128),w=a.createRadialGradient(64,64,6,64,64,58);w.addColorStop(0,"rgba(28, 18, 10, 0.52)"),w.addColorStop(.6,"rgba(28, 18, 10, 0.24)"),w.addColorStop(1,"rgba(28, 18, 10, 0)"),a.fillStyle=w,a.fillRect(0,0,128,128);const S=new es(_);return S.colorSpace=nn,S})(),dt=(()=>{const[_,a]=pe(256,256);a.fillStyle="#8FA07F",a.fillRect(0,0,256,256),a.strokeStyle="#53432E",a.lineWidth=6,a.strokeRect(18,18,220,220),a.fillStyle="#D5B57B",a.fillRect(28,28,200,200),a.strokeStyle="#6E7F5E",a.lineWidth=4,a.strokeRect(36,36,184,184),a.strokeStyle="#4B3624",a.lineWidth=2.5,a.beginPath(),a.moveTo(128,198),a.quadraticCurveTo(116,140,128,72),a.stroke(),a.fillStyle="#5E784B";for(const[w,S,L]of[[104,154,-.6],[152,154,.6],[96,118,-.5],[160,118,.5]])a.save(),a.translate(w,S),a.rotate(L),a.beginPath(),a.ellipse(0,0,20,9,0,0,Math.PI*2),a.fill(),a.stroke(),a.restore();a.fillStyle="#B8543A";for(let w=0;w<6;w++){const S=w/6*Math.PI*2;a.beginPath(),a.arc(128+Math.cos(S)*16,86+Math.sin(S)*16,12,0,Math.PI*2),a.fill(),a.stroke()}return a.fillStyle="#E5B85B",a.beginPath(),a.arc(128,86,11,0,Math.PI*2),a.fill(),a.stroke(),a.fillStyle="#38312B",a.fillRect(4,52,30,10),a.fillRect(4,192,30,10),ye(a,256,256,n,.1),Me(_,1,1,!0)})(),Bt=(()=>{const[_,a]=pe(256,256);a.fillStyle="#B6844E",a.fillRect(0,0,256,256);for(let w=0;w<5;w++){const S=w*51;a.fillStyle=w%2===0?"rgba(138, 92, 46, 0.25)":"rgba(232, 188, 130, 0.18)",a.fillRect(0,S,256,51),a.strokeStyle="rgba(54, 34, 18, 0.55)",a.lineWidth=2,a.beginPath(),a.moveTo(0,S),a.lineTo(256,S),a.stroke();for(let L=0;L<6;L++){a.strokeStyle="rgba(66, 42, 20, 0.22)",a.lineWidth=1.2,a.beginPath();const V=S+8+L*7;a.moveTo(0,V),a.bezierCurveTo(85,V+(n()-.5)*8,170,V+(n()-.5)*8,256,V),a.stroke()}}for(const[w,S,L]of[[68,84,24],[185,166,18],[142,58,14]])a.strokeStyle="rgba(58, 36, 18, 0.34)",a.lineWidth=3,a.beginPath(),a.arc(w,S,L,0,Math.PI*2),a.stroke();for(let w=0;w<18;w++){a.strokeStyle="rgba(48, 28, 14, 0.38)",a.lineWidth=1.2;const S=20+n()*210,L=15+n()*220;a.beginPath(),a.moveTo(S,L),a.lineTo(S+(n()-.5)*28,L+(n()-.5)*14),a.stroke()}return ye(a,256,256,n,.11),Me(_,1,1)})(),Kt=(()=>{const[_,a]=pe(256,256);a.fillStyle="#332E2A",a.fillRect(0,0,256,256),a.strokeStyle="#534B44",a.lineWidth=5,a.strokeRect(14,14,228,228),a.strokeStyle="#201C19",a.lineWidth=3,a.strokeRect(22,22,212,212);for(let w=0;w<420;w++)a.fillStyle=n()>.5?"rgba(110, 96, 84, 0.16)":"rgba(16, 12, 10, 0.28)",a.fillRect(n()*256,n()*256,2+n()*4,2+n()*4);return a.strokeStyle="rgba(118, 106, 94, 0.42)",a.lineWidth=2.5,a.beginPath(),a.ellipse(128,128,56,36,0,0,Math.PI*2),a.stroke(),ye(a,256,256,n,.08),Me(_,1,1,!0)})(),ne=(()=>{const[_,a]=pe(256,160);a.fillStyle="#5B3A24",a.fillRect(0,0,256,160),a.strokeStyle="#2D1A0E",a.lineWidth=6,a.strokeRect(4,4,248,152),a.fillStyle="#D8C59E",a.fillRect(18,20,118,92),a.strokeStyle="rgba(92, 68, 42, 0.45)",a.lineWidth=2;for(let S=22;S<136;S+=6)a.beginPath(),a.moveTo(S,20),a.lineTo(S,112),a.stroke();for(let S=24;S<112;S+=6)a.beginPath(),a.moveTo(18,S),a.lineTo(136,S),a.stroke();const w=a.createLinearGradient(148,22,238,96);w.addColorStop(0,"#FFE394"),w.addColorStop(1,"#F2A83B"),a.fillStyle=w,a.fillRect(148,24,90,56),a.strokeStyle="#382212",a.lineWidth=3,a.strokeRect(148,24,90,56),a.strokeStyle="#4E2E14",a.lineWidth=1.5;for(let S=156;S<=230;S+=8)a.beginPath(),a.moveTo(S,48),a.lineTo(S,58),a.stroke();a.strokeStyle="#B83024",a.lineWidth=2.5,a.beginPath(),a.moveTo(192,26),a.lineTo(192,78),a.stroke();for(const S of[46,108,170,218])a.fillStyle="#C99A49",a.beginPath(),a.arc(S,134,11,0,Math.PI*2),a.fill(),a.strokeStyle="#3A2412",a.lineWidth=2,a.stroke();return ye(a,256,160,n,.06),Me(_,1,1,!0)})(),Se=(()=>{const[_,a]=pe(256,160);a.fillStyle="#5C7485",a.fillRect(0,0,256,160),a.strokeStyle="rgba(32, 42, 50, 0.45)",a.lineWidth=2;for(const w of[40,80,120])a.beginPath(),a.moveTo(0,w),a.lineTo(256,w),a.stroke();return a.strokeStyle="#D5BC88",a.lineWidth=3,a.strokeRect(16,16,224,128),a.fillStyle="#2B2622",a.fillRect(42,0,16,135),a.fillRect(198,0,16,135),a.beginPath(),a.arc(128,48,12,0,Math.PI*2),a.fill(),ye(a,256,160,n,.1),Me(_,1,1,!0)})(),Xe=(()=>{const[_,a]=pe(256,160);a.clearRect(0,0,256,160);const w=["#8F3B2E","#D5B57B","#5E7552","#4F697A","#C88D48","#E2D4B8","#8F3B2E","#5E7552"];for(let L=0;L<w.length;L++){const V=120-L*13,X=72-L*7.8;if(V<=6||X<=4)break;a.fillStyle=w[L],a.beginPath(),a.ellipse(128,80,V,X,0,0,Math.PI*2),a.fill(),a.strokeStyle="rgba(54, 34, 18, 0.42)",a.lineWidth=2,a.setLineDash([5,3]),a.stroke(),a.setLineDash([])}const S=new es(_);return S.colorSpace=nn,S.needsUpdate=!0,S})(),xt=(()=>{const[_,a]=pe(128,128);a.fillStyle="#9C4B3B",a.fillRect(0,0,128,128),a.strokeStyle="rgba(242, 224, 198, 0.45)",a.lineWidth=2;for(let w=8;w<128;w+=16)for(let S=0;S<128;S+=16)a.beginPath(),a.moveTo(S,w),a.lineTo(S+8,w+6),a.lineTo(S+16,w),a.stroke();return ye(a,128,128,n,.08),Me(_,2,2)})(),Lt=(()=>{const[_,a]=pe(128,160);a.fillStyle="#5C3D24",a.fillRect(0,0,128,160),a.fillStyle="#F2E8D2",a.fillRect(14,14,100,132),a.strokeStyle="#9B8768",a.lineWidth=2,a.strokeRect(20,20,88,120),a.strokeStyle="#4B633C",a.lineWidth=2.5,a.beginPath(),a.moveTo(64,132),a.quadraticCurveTo(56,86,66,38),a.stroke(),a.fillStyle="#658050";for(const[w,S,L]of[[50,102,-.6],[76,94,.6],[48,72,-.5],[78,66,.5]])a.save(),a.translate(w,S),a.rotate(L),a.beginPath(),a.ellipse(0,0,12,5,0,0,Math.PI*2),a.fill(),a.restore();a.fillStyle="#C4503B";for(const[w,S]of[[66,38],[54,48],[76,50],[62,58]])a.beginPath(),a.arc(w,S,6,0,Math.PI*2),a.fill();return ye(a,128,160,n,.08),Me(_,1,1,!0)})(),Yt=(()=>{const[_,a]=pe(256,256);a.fillStyle="#6E695E",a.fillRect(0,0,256,256);for(let w=0;w<8;w++){const S=w*32,L=w%2*20;for(let V=-1;V<7;V++){const X=V*42+L,st=110+Math.floor(n()*44);a.fillStyle=`rgb(${st}, ${st-4}, ${st-10})`,a.beginPath(),a.roundRect(X+2,S+2,38,28,6),a.fill(),a.strokeStyle="rgba(42, 36, 28, 0.55)",a.lineWidth=2,a.stroke(),n()>.65&&(a.fillStyle="rgba(92, 118, 62, 0.45)",a.beginPath(),a.arc(X+12+n()*18,S+24,6+n()*6,0,Math.PI*2),a.fill())}}return ye(a,256,256,n,.1),Me(_,2,1)})(),Ot=(()=>{const[_,a]=pe(64,64),w=a.createLinearGradient(0,0,0,64);w.addColorStop(0,"rgba(30, 18, 8, 0.42)"),w.addColorStop(.5,"rgba(30, 18, 8, 0.14)"),w.addColorStop(1,"rgba(30, 18, 8, 0)"),a.fillStyle=w,a.fillRect(0,0,64,64);const S=new es(_);return S.colorSpace=nn,S})(),fe=(()=>{const[_,a]=pe(128,128),w=a.createRadialGradient(64,64,2,64,64,60);w.addColorStop(0,"rgba(255, 240, 195, 0.95)"),w.addColorStop(.35,"rgba(255, 192, 92, 0.45)"),w.addColorStop(1,"rgba(255, 160, 60, 0)"),a.fillStyle=w,a.fillRect(0,0,128,128);const S=new es(_);return S.colorSpace=nn,S})(),Zt=(()=>{const[_,a]=pe(512,512),w=a.createLinearGradient(0,0,512,512);w.addColorStop(0,"#BC8954"),w.addColorStop(.5,"#A97442"),w.addColorStop(1,"#986536"),a.fillStyle=w,a.fillRect(0,0,512,512);const S=4,L=512/S;for(let V=0;V<S;V++){const X=V*L;a.fillStyle=V%2===0?"rgba(255, 224, 172, 0.14)":"rgba(62, 34, 14, 0.11)",a.fillRect(0,X,512,L),a.strokeStyle="rgba(48, 28, 14, 0.48)",a.lineWidth=2.2,a.beginPath(),a.moveTo(0,X+1);for(let st=32;st<=512;st+=32)a.lineTo(st,X+1+(n()-.5)*2.2);a.stroke(),a.strokeStyle="rgba(248, 218, 168, 0.34)",a.lineWidth=1.4,a.beginPath(),a.moveTo(0,X+4),a.lineTo(512,X+4),a.stroke()}for(let V=0;V<68;V++){const X=n()*512,st=n()>.38;a.strokeStyle=st?"rgba(54, 30, 14, 0.28)":"rgba(242, 206, 152, 0.24)",a.lineWidth=st?1.2+n()*1.4:1+n()*1.2,a.beginPath(),a.moveTo(0,X),a.bezierCurveTo(170,X+(n()-.5)*18,340,X+(n()-.5)*18,512,X+(n()-.5)*8),a.stroke()}for(let V=0;V<5;V++){const X=54+n()*404,st=44+n()*424,Ct=14+n()*16,it=6+n()*6;for(let pt=3;pt>=1;pt--)a.strokeStyle=pt===1?"rgba(42, 22, 10, 0.58)":"rgba(66, 38, 18, 0.32)",a.lineWidth=1.5,a.beginPath(),a.ellipse(X,st,Ct*(pt/3),it*(pt/3),(n()-.5)*.2,0,Math.PI*2),a.stroke()}return a.strokeStyle="rgba(48, 28, 14, 0.36)",a.lineWidth=6,a.strokeRect(3,3,506,506),ye(a,512,512,n,.09),Me(_,1,1)})(),te=(()=>{const[_,a]=pe(512,512),w=a.createLinearGradient(0,0,512,512);w.addColorStop(0,"#E8DAC1"),w.addColorStop(.55,"#DECBA9"),w.addColorStop(1,"#CEB58E"),a.fillStyle=w,a.fillRect(0,0,512,512);for(let S=0;S<60;S++){const L=n()*512;a.strokeStyle=n()>.45?"rgba(138, 96, 56, 0.16)":"rgba(255, 248, 236, 0.26)",a.lineWidth=1.5+n()*2.5,a.beginPath(),a.moveTo(0,L),a.quadraticCurveTo(256,L+(n()-.5)*10,512,L),a.stroke()}return a.strokeStyle="rgba(56, 36, 20, 0.38)",a.lineWidth=5,a.strokeRect(4,4,504,504),ye(a,512,512,n,.08),Me(_,1,1)})(),zt=(()=>{const[_,a]=pe(256,128);a.fillStyle="#C9954E",a.fillRect(0,0,256,128),a.fillStyle="#D7A862",a.fillRect(14,14,228,100),a.strokeStyle="#3C2414",a.lineWidth=3.5,a.strokeRect(6,6,244,116),a.strokeStyle="rgba(60, 36, 20, 0.65)",a.lineWidth=2,a.strokeRect(16,16,224,96);for(const[w,S]of[[30,30],[226,30],[30,98],[226,98]])a.fillStyle="#7A4B2E",a.beginPath(),a.arc(w,S,4.5,0,Math.PI*2),a.fill(),a.fillStyle="#F2E5C9",a.beginPath(),a.arc(w,S,2,0,Math.PI*2),a.fill();return ye(a,256,128,n,.08),Me(_,1,1,!0)})(),Ae=(()=>{const[_,a]=pe(256,128);a.fillStyle="#788E6D",a.fillRect(0,0,256,128),a.fillStyle="#E8DAC0",a.fillRect(16,16,224,96),a.strokeStyle="#332012",a.lineWidth=3.8,a.strokeRect(5,5,246,118),a.strokeStyle="#4B321E",a.lineWidth=2.2,a.strokeRect(16,16,224,96);for(const w of[-1,1]){const S=128+w*66;a.strokeStyle="#536D48",a.lineWidth=2.4,a.beginPath(),a.moveTo(S-w*26,68),a.quadraticCurveTo(S,48,S+w*24,66),a.stroke(),a.fillStyle="#6B885A";for(const[L,V,X]of[[-12,-6,-.5],[10,-8,.5],[0,8,.1]])a.save(),a.translate(S+L*w,64+V),a.rotate(X*w),a.beginPath(),a.ellipse(0,0,8,4,0,0,Math.PI*2),a.fill(),a.restore();a.fillStyle="#B84D38";for(let L=0;L<5;L++){const V=L/5*Math.PI*2;a.beginPath(),a.arc(S+Math.cos(V)*7,62+Math.sin(V)*7,4.5,0,Math.PI*2),a.fill()}a.fillStyle="#E6B655",a.beginPath(),a.arc(S,62,4.2,0,Math.PI*2),a.fill(),a.strokeStyle="#3B2414",a.lineWidth=1.2,a.stroke()}return ye(a,256,128,n,.08),Me(_,1,1,!0)})(),Ee=(()=>{const[_,a]=pe(512,512),w=6,S=5,L=512/w,V=512/S,X=["#7C9068","#C89B58","#6B828C","#DFD1B4","#94A37A","#B57B4C"];for(let st=0;st<S;st++)for(let Ct=0;Ct<w;Ct++){const it=Ct*L,pt=st*V,Ht=X[(st*3+Ct*2+st%2)%X.length];a.fillStyle=Ht,a.fillRect(it,pt,L+1,V+1);const jt=a.createRadialGradient(it+L*.45,pt+V*.4,4,it+L*.5,pt+V*.5,L*.72);jt.addColorStop(0,"rgba(255, 248, 232, 0.18)"),jt.addColorStop(1,"rgba(48, 30, 16, 0.14)"),a.fillStyle=jt,a.fillRect(it,pt,L,V);const Tt=(st+Ct*2)%4;if(Tt===0){a.strokeStyle="rgba(248, 238, 218, 0.28)",a.lineWidth=2;for(let oe=it+10;oe<it+L-6;oe+=12)a.beginPath(),a.moveTo(oe,pt+6),a.lineTo(oe,pt+V-6),a.stroke()}else if(Tt===1){a.fillStyle="rgba(252, 244, 224, 0.34)";for(let oe=pt+18;oe<pt+V-10;oe+=22)for(let _e=it+16;_e<it+L-10;_e+=22)a.beginPath(),a.arc(_e,oe,2.6,0,Math.PI*2),a.fill()}else Tt===2&&(a.strokeStyle="rgba(54, 34, 18, 0.28)",a.lineWidth=1.6,a.beginPath(),a.moveTo(it+L/2,pt+18),a.lineTo(it+L-18,pt+V/2),a.lineTo(it+L/2,pt+V-18),a.lineTo(it+18,pt+V/2),a.closePath(),a.stroke());a.strokeStyle="rgba(52, 32, 18, 0.56)",a.lineWidth=2,a.strokeRect(it,pt,L,V),a.save(),a.setLineDash([5,5]),a.strokeStyle="rgba(246, 236, 212, 0.58)",a.lineWidth=1.6,a.strokeRect(it+5,pt+5,L-10,V-10),a.restore()}return a.strokeStyle="#566948",a.lineWidth=14,a.strokeRect(7,7,498,498),a.strokeStyle="#332012",a.lineWidth=4,a.strokeRect(2,2,508,508),ye(a,512,512,n,.09),Me(_,1,1,!0)})(),O=(()=>{const[_,a]=pe(512,512),w=6,S=5,L=512/w,V=512/S,X=["#B34E39","#EDE0C8","#78916A","#D69F52","#C56A48","#E2CEAA"];for(let st=0;st<S;st++)for(let Ct=0;Ct<w;Ct++){const it=Ct*L,pt=st*V,Ht=(st*2+Ct+(st%2===0?0:2))%X.length;a.fillStyle=X[Ht],a.fillRect(it,pt,L+1,V+1);const jt=a.createRadialGradient(it+L*.44,pt+V*.38,4,it+L*.5,pt+V*.5,L*.7);if(jt.addColorStop(0,"rgba(255, 250, 236, 0.24)"),jt.addColorStop(.75,"rgba(255, 240, 215, 0.0)"),jt.addColorStop(1,"rgba(54, 28, 16, 0.22)"),a.fillStyle=jt,a.fillRect(it,pt,L,V),Ht===1||Ht===5){const Tt=it+L/2,oe=pt+V/2;a.fillStyle="#B34E39";for(let _e=0;_e<6;_e++){const ze=_e/6*Math.PI*2;a.beginPath(),a.ellipse(Tt+Math.cos(ze)*11,oe+Math.sin(ze)*11,6,3.6,ze,0,Math.PI*2),a.fill()}a.fillStyle="#E0A84B",a.beginPath(),a.arc(Tt,oe,5.5,0,Math.PI*2),a.fill(),a.strokeStyle="rgba(58, 30, 16, 0.55)",a.lineWidth=1.2,a.stroke()}else if(Ht===0||Ht===2){const Tt=it+L/2,oe=pt+V/2;a.strokeStyle="rgba(248, 236, 212, 0.55)",a.lineWidth=2,a.beginPath(),a.moveTo(Tt,oe-16),a.lineTo(Tt+16,oe),a.lineTo(Tt,oe+16),a.lineTo(Tt-16,oe),a.closePath(),a.stroke(),a.fillStyle="rgba(248, 236, 212, 0.65)",a.beginPath(),a.arc(Tt,oe,3.2,0,Math.PI*2),a.fill()}a.strokeStyle="rgba(54, 28, 16, 0.62)",a.lineWidth=2.2,a.strokeRect(it,pt,L,V),a.save(),a.setLineDash([5,5]),a.strokeStyle="rgba(250, 240, 218, 0.65)",a.lineWidth=1.6,a.strokeRect(it+6,pt+6,L-12,V-12),a.restore()}return a.strokeStyle="#993E2D",a.lineWidth=16,a.strokeRect(8,8,496,496),a.strokeStyle="#331D11",a.lineWidth=4.5,a.strokeRect(2,2,508,508),ye(a,512,512,n,.09),Me(_,1,1,!0)})(),hn=(()=>{const[_,a]=pe(256,256),w=a.createRadialGradient(128,122,16,128,128,148);w.addColorStop(0,"#F7EFE0"),w.addColorStop(.72,"#EAE0CB"),w.addColorStop(1,"#D2C2A6"),a.fillStyle=w,a.fillRect(0,0,256,256),a.strokeStyle="rgba(130, 108, 82, 0.12)",a.lineWidth=1;for(let S=0;S<256;S+=6)a.beginPath(),a.moveTo(0,S),a.lineTo(256,S),a.stroke(),a.beginPath(),a.moveTo(S,0),a.lineTo(S,256),a.stroke();return a.strokeStyle="rgba(155, 76, 56, 0.42)",a.lineWidth=2.5,a.setLineDash([6,4]),a.strokeRect(18,18,220,220),a.setLineDash([]),a.strokeStyle="rgba(72, 50, 32, 0.22)",a.lineWidth=3,a.beginPath(),a.moveTo(64,124),a.quadraticCurveTo(128,138,192,122),a.stroke(),ye(a,256,256,n,.08),Me(_,1,1,!0)})(),St=(()=>{const[_,a]=pe(512,512),w=a.createLinearGradient(0,0,0,360);w.addColorStop(0,"#E3D4B4"),w.addColorStop(.5,"#EADEC2"),w.addColorStop(1,"#DCCAA6"),a.fillStyle=w,a.fillRect(0,0,512,512);for(let S=0;S<512;S+=32)a.fillStyle=S/32%2===0?"rgba(196, 174, 136, 0.16)":"rgba(255, 248, 232, 0.12)",a.fillRect(S,0,14,350);for(let S=0;S<4;S++)for(let L=0;L<6;L++){const V=L*86+(S%2===0?28:70),X=S*82+44;if(!(X>325)){a.strokeStyle="rgba(104, 120, 86, 0.52)",a.lineWidth=1.8,a.beginPath(),a.moveTo(V,X+14),a.quadraticCurveTo(V-4,X,V+2,X-14),a.stroke(),a.fillStyle="rgba(116, 134, 96, 0.48)";for(const[st,Ct,it]of[[-6,2,-.5],[6,-2,.5]])a.save(),a.translate(V+st,X+Ct),a.rotate(it),a.beginPath(),a.ellipse(0,0,6,3,0,0,Math.PI*2),a.fill(),a.restore();a.fillStyle="rgba(184, 118, 62, 0.55)",a.beginPath(),a.arc(V+2,X-15,3.6,0,Math.PI*2),a.fill()}}return no(a,512,512,"#CFC5AC","rgba(62, 44, 26, 0.32)","#8E6A45"),a.fillStyle="#7A5837",a.fillRect(0,0,512,12),a.fillStyle="rgba(42, 24, 12, 0.48)",a.fillRect(0,12,512,3),ye(a,512,512,n,.11),Me(_,1.4,1)})(),At=(()=>{const[_,a]=pe(512,256);a.clearRect(0,0,512,256);const w=44,S=26,L=424,V=204;a.strokeStyle="#DFD1B4",a.lineWidth=3;for(let Ct=S+12;Ct<=S+V-12;Ct+=11){const it=(n()-.5)*6;a.beginPath(),a.moveTo(w+2,Ct),a.lineTo(w-28+it,Ct+(n()-.5)*5),a.stroke(),a.beginPath(),a.moveTo(w+L-2,Ct),a.lineTo(w+L+28+it,Ct+(n()-.5)*5),a.stroke()}a.strokeStyle="rgba(54, 34, 18, 0.45)",a.lineWidth=1.2;for(let Ct=S+12;Ct<=S+V-12;Ct+=11)a.beginPath(),a.moveTo(w-2,Ct+1.5),a.lineTo(w-24,Ct+1.5),a.stroke(),a.beginPath(),a.moveTo(w+L+2,Ct+1.5),a.lineTo(w+L+24,Ct+1.5),a.stroke();a.save(),a.beginPath(),a.roundRect(w,S,L,V,28),a.clip();const X=[{w:34,col:"#A84E3B"},{w:18,col:"#E5D5B6"},{w:28,col:"#778D64"},{w:16,col:"#D29A4E"},{w:40,col:"#DFCEAE"},{w:26,col:"#677E86"},{w:18,col:"#A84E3B"},{w:64,col:"#E4D4B4"},{w:18,col:"#A84E3B"},{w:26,col:"#677E86"},{w:40,col:"#DFCEAE"},{w:16,col:"#D29A4E"},{w:28,col:"#778D64"},{w:18,col:"#E5D5B6"},{w:44,col:"#A84E3B"}];let st=w;for(const Ct of X){a.fillStyle=Ct.col,a.fillRect(st,S,Ct.w+1,V),a.strokeStyle="rgba(48, 30, 16, 0.22)",a.lineWidth=1.5;for(let it=S+6;it<S+V;it+=9)a.beginPath(),a.moveTo(st,it),a.lineTo(st+Ct.w,it+(n()-.5)*2.5),a.stroke();st+=Ct.w}return ye(a,512,256,n,.08),a.restore(),a.strokeStyle="#3B2414",a.lineWidth=4,a.beginPath(),a.roundRect(w,S,L,V,28),a.stroke(),Me(_,1,1,!0)})(),mt=(()=>{const[_,a]=pe(512,512),w=a.createLinearGradient(0,0,0,340);w.addColorStop(0,"#DFCDA8"),w.addColorStop(.55,"#E7D8B7"),w.addColorStop(1,"#D5BF96"),a.fillStyle=w,a.fillRect(0,0,512,512);for(let S=0;S<28;S++){const L=n()*512,V=n()*320,X=26+n()*44;a.fillStyle=S%2===0?"rgba(190, 152, 98, 0.11)":"rgba(255, 248, 232, 0.11)",a.beginPath(),a.arc(L,V,X,0,Math.PI*2),a.fill()}for(const S of[6,254,502])a.fillStyle="rgba(138, 98, 58, 0.28)",a.fillRect(S,14,10,326),a.strokeStyle="rgba(54, 34, 18, 0.26)",a.lineWidth=1.4,a.beginPath(),a.moveTo(S,14),a.lineTo(S,340),a.moveTo(S+10,14),a.lineTo(S+10,340),a.stroke();return no(a,512,512,"#C8A572","rgba(58, 36, 18, 0.36)","#7C5532"),a.fillStyle="#734E2E",a.fillRect(0,0,512,14),a.fillStyle="rgba(42, 24, 12, 0.52)",a.fillRect(0,14,512,3),ye(a,512,512,n,.11),Me(_,1.4,1)})(),Nt=(()=>{const[_,a]=pe(512,512),w=a.createLinearGradient(0,0,0,345);w.addColorStop(0,"#DFE0CE"),w.addColorStop(.5,"#E7E4D1"),w.addColorStop(1,"#D7D2BA"),a.fillStyle=w,a.fillRect(0,0,512,512);for(let S=0;S<512;S+=28)a.fillStyle=S/28%2===0?"rgba(136, 150, 120, 0.15)":"rgba(255, 250, 238, 0.14)",a.fillRect(S,12,12,336);for(let S=0;S<4;S++)for(let L=0;L<7;L++){const V=L*74+(S%2===0?22:58),X=S*76+48;X>320||(a.fillStyle="rgba(116, 134, 98, 0.42)",a.beginPath(),a.moveTo(V,X-6),a.lineTo(V+5,X),a.lineTo(V,X+6),a.lineTo(V-5,X),a.closePath(),a.fill(),a.fillStyle="rgba(176, 102, 62, 0.36)",a.beginPath(),a.arc(V,X,1.8,0,Math.PI*2),a.fill())}return no(a,512,512,"#B6BE9F","rgba(48, 42, 28, 0.34)","#825D3B"),a.fillStyle="#755233",a.fillRect(0,0,512,13),a.fillStyle="rgba(42, 24, 12, 0.50)",a.fillRect(0,13,512,3),ye(a,512,512,n,.1),Me(_,1.3,1)})(),_t=(()=>{const[_,a]=pe(512,256);a.clearRect(0,0,512,256);const w=38,S=22,L=436,V=212;a.strokeStyle="#D8C7A6",a.lineWidth=3;for(let Ct=S+12;Ct<=S+V-12;Ct+=12){const it=(n()-.5)*5;a.beginPath(),a.moveTo(w+2,Ct),a.lineTo(w-22+it,Ct+(n()-.5)*4),a.stroke(),a.beginPath(),a.moveTo(w+L-2,Ct),a.lineTo(w+L+22+it,Ct+(n()-.5)*4),a.stroke()}a.save(),a.beginPath(),a.roundRect(w,S,L,V,24),a.clip();const X=[{w:38,col:"#697D5B"},{w:16,col:"#DFCEAC"},{w:22,col:"#A34A38"},{w:16,col:"#D29B4F"},{w:54,col:"#778A68"},{w:18,col:"#DFCEAC"},{w:34,col:"#5E726B"},{w:40,col:"#7A8C6B"},{w:34,col:"#5E726B"},{w:18,col:"#DFCEAC"},{w:54,col:"#778A68"},{w:16,col:"#D29B4F"},{w:22,col:"#A34A38"},{w:16,col:"#DFCEAC"},{w:42,col:"#697D5B"}];let st=w;for(const Ct of X){a.fillStyle=Ct.col,a.fillRect(st,S,Ct.w+1,V),a.strokeStyle="rgba(46, 28, 14, 0.22)",a.lineWidth=1.5;for(let it=S+6;it<S+V;it+=9)a.beginPath(),a.moveTo(st,it),a.lineTo(st+Ct.w,it+(n()-.5)*2.5),a.stroke();st+=Ct.w}for(let Ct=0;Ct<40;Ct++)a.fillStyle="rgba(228, 196, 140, 0.34)",a.beginPath(),a.arc(w+60+n()*(L-120),S+30+n()*(V-60),1.5+n()*2.2,0,Math.PI*2),a.fill();return ye(a,512,256,n,.08),a.restore(),a.strokeStyle="#382212",a.lineWidth=4,a.beginPath(),a.roundRect(w,S,L,V,24),a.stroke(),Me(_,1,1,!0)})(),I=(()=>{const[_,a]=pe(256,256);a.fillStyle="#EFE3C6",a.fillRect(0,0,256,256),a.strokeStyle="rgba(90, 118, 132, 0.18)",a.lineWidth=1;for(let w=24;w<256;w+=24)a.beginPath(),a.moveTo(w,12),a.lineTo(w,244),a.stroke(),a.beginPath(),a.moveTo(12,w),a.lineTo(244,w),a.stroke();return a.strokeStyle="#4B321C",a.lineWidth=4,a.strokeRect(10,10,236,236),a.strokeStyle="#3B2718",a.lineWidth=3.5,a.beginPath(),a.moveTo(46,74),a.lineTo(46,200),a.moveTo(46,140),a.lineTo(108,140),a.lineTo(108,200),a.moveTo(46,92),a.lineTo(96,92),a.moveTo(46,114),a.lineTo(96,114),a.stroke(),a.beginPath(),a.moveTo(146,126),a.lineTo(182,86),a.lineTo(218,126),a.strokeRect(156,126,52,66),a.stroke(),a.beginPath(),a.arc(182,152,10,0,Math.PI*2),a.stroke(),a.lineWidth=2,a.beginPath(),a.moveTo(36,42),a.lineTo(132,42),a.moveTo(36,54),a.lineTo(102,54),a.stroke(),a.fillStyle="#B54032",a.beginPath(),a.arc(128,24,9,0,Math.PI*2),a.fill(),a.strokeStyle="#3B1E14",a.lineWidth=2,a.stroke(),ye(a,256,256,n,.09),Me(_,1,1)})();return{faluRed:t,wornPlaster:e,cleanPlaster:i,dustyFloor:s,allmogeCupboard:r,bookshelfTex:o,kitchenWallpaper:l,bedroomWallpaper:c,workshopWall:d,entryWallpaper:h,pineFloor:u,summerTerrain:y,winterTerrain:g,stoneFoundation:p,ragRug:C,woodFurniture:A,darkWood:T,quilt:U,curtainCheck:k,birchBark:N,birchFoliage:R,snowFoliage:b,spruceFoliage:E,snowSpruce:F,castIron:Q,roofShingle:et,snowRoof:ct,cardboard:lt,cottageArt:ht,contactShadow:yt,allmogePanel:dt,workbenchTop:Bt,castIronRelief:Kt,radioFront:ne,hallChestBlue:Se,braidedRug:Xe,knittedThrow:xt,botanicalPrint:Lt,mossyStone:Yt,aoStrip:Ot,glowHalo:fe,storybookPine:Zt,storybookBirch:te,storybookFolkDrawerT1:zt,storybookFolkDrawerT2:Ae,quiltT1Patchwork:Ee,quiltT2Folk:O,pillowLinen:hn,bedroomWallT1:St,ragRugT1:At,workshopWallT1:mt,hallWallT1:Nt,workshopMatT1:_t,blueprintPinTex:I}}class ho{constructor(t,e,i,s,r,o=.52){ce(this,"group",new Gt);ce(this,"mesh");ce(this,"material");ce(this,"shadowMesh");ce(this,"shadowMat");ce(this,"textures",new Map);ce(this,"currentKey","");ce(this,"frame",0);ce(this,"accum",0);ce(this,"flipX",!1);ce(this,"playbackRate",1);ce(this,"craftOnTop",!1);ce(this,"seatSandwich",!1);ce(this,"currentTint",new se(16777215));for(const[h,u]of Object.entries(e)){const f=t.load(u.url);f.colorSpace=nn,f.wrapS=Vi,f.wrapT=Vi,f.minFilter=qn,f.magFilter=qn,f.generateMipmaps=!1;const m=.5/(u.frames*256);f.repeat.set(1/u.frames-m*2,1),f.offset.set(m,0),this.textures.set(h,{tex:f,def:u})}const l=new rn(s,s);l.translate(0,s*.43,0);const c=this.textures.get(i);this.currentKey=i,this.material=new Ge({map:c.tex,color:16777215,alphaTest:.35,transparent:!0,depthWrite:!0,side:Qn}),this.material.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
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
          }`)},this.material.customProgramCacheKey=()=>"hd2d-upright-foot-depth",this.mesh=new nt(l,this.material),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.group.add(this.mesh);const d=new rn(o*2,o*1.38);d.rotateX(-Math.PI/2),this.shadowMat=new Ge({map:r,transparent:!0,depthWrite:!1,opacity:.82,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.shadowMesh=new nt(d,this.shadowMat),this.shadowMesh.position.y=.014,this.group.add(this.shadowMesh)}setPlaybackRate(t){this.playbackRate=t}getAnim(){return this.currentKey}getFrame(){return this.frame}setAnim(t){if(this.currentKey===t)return;const e=this.textures.get(t);e&&(this.currentKey=t,this.frame=0,this.accum=0,this.material.map=e.tex,this.applyUV())}setCraftOnTop(t,e=15){this.craftOnTop===t&&(!t||this.mesh.renderOrder===e)||(this.craftOnTop=t,t?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!0,this.mesh.renderOrder=e):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setSeatSandwichMode(t,e=20){this.seatSandwich===t&&(!t||this.mesh.renderOrder===e)||(this.seatSandwich=t,t?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!1,this.mesh.renderOrder=e):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setDrawOnTop(t){this.setSeatSandwichMode(t)}getFlipX(){return this.flipX}setShadowVisible(t){this.shadowMesh.visible=t}setBodyVisible(t){this.mesh.visible=t}isBodyVisible(){return this.mesh.visible}setFlipX(t){this.flipX!==t&&(this.flipX=t,this.mesh.scale.x=t?-1:1)}setLighting(t,e,i){const s=Math.min(1,i*6);this.currentTint.lerp(t,s),this.material.color.copy(this.currentTint),this.shadowMat.opacity+=(e-this.shadowMat.opacity)*s}applyUV(){const t=this.textures.get(this.currentKey);if(!t)return;const e=t.def.frames,i=.5/(e*256);t.tex.repeat.set(1/e-i*2,1),t.tex.offset.set(this.frame/e+i,0)}update(t,e){const i=this.textures.get(this.currentKey);if(i){this.accum+=t*this.playbackRate;const s=1/i.def.fps;this.accum>=s&&(this.accum%=s,!(i.def.loop!==!1)&&this.frame>=i.def.frames-1?this.frame=i.def.frames-1:(this.frame=(this.frame+1)%i.def.frames,this.applyUV()))}this.mesh.quaternion.copy(e.quaternion)}}function Zf(n,t){n.setCraftOnTop(t)}const Ly={craft_wood:{url:"./sprites/player-craft-wood-strip.webp",frames:4,fps:6.2},craft_electronics:{url:"./sprites/player-craft-electronics-strip.webp",frames:4,fps:5},craft_textile:{url:"./sprites/player-craft-textile-strip.webp",frames:4,fps:5.2},craft_items:{url:"./sprites/player-craft-items-strip.webp",frames:4,fps:5.4}},Dy={ring:"#f2b53c",ringLight:"#ffe29a",inner:"#3a2a1c",portraitUrl:"",crop:{x:86,y:6,w:84,h:84},size:1.55},Iy={ring:"#6f9a8c",ringLight:"#b9d6cb",inner:"#22302c",portraitUrl:"",crop:{x:82,y:6,w:88,h:88},size:1.38},Os=256;class ip{constructor(t,e){ce(this,"group",new Gt);ce(this,"mesh");ce(this,"material");ce(this,"canvas");ce(this,"ctx");ce(this,"texture");ce(this,"portrait",null);ce(this,"facingLeft",!1);ce(this,"drawnFacingLeft",null);ce(this,"style");this.canvas=document.createElement("canvas"),this.canvas.width=Os,this.canvas.height=Os,this.ctx=this.canvas.getContext("2d"),this.texture=new es(this.canvas),this.texture.colorSpace=nn,this.texture.minFilter=qn,this.texture.magFilter=qn,this.texture.generateMipmaps=!1,this.draw(e),t.load(e.portraitUrl,i=>{const s=i.image;s&&(this.portrait=s,this.drawnFacingLeft=null,this.draw(e))}),this.material=new Ge({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:Qn}),this.mesh=new nt(new rn(e.size,e.size),this.material),this.mesh.renderOrder=60,this.mesh.frustumCulled=!1,this.group.add(this.mesh),this.group.visible=!1,this.style=e}setFacingLeft(t){this.facingLeft=t}placeAt(t,e,i){this.group.position.set(t,i+.12,e)}update(t){this.group.visible&&(this.drawnFacingLeft!==this.facingLeft&&this.draw(this.style),this.mesh.quaternion.copy(t.quaternion))}draw(t){const e=this.ctx,i=Os/2,s=92;e.clearRect(0,0,Os,Os),e.save(),e.shadowColor="rgba(0,0,0,0.55)",e.shadowBlur=18,e.shadowOffsetY=8,e.beginPath(),e.arc(i,i,s,0,Math.PI*2),e.fillStyle="#1b140e",e.fill(),e.restore(),e.beginPath(),e.arc(i,i,s,0,Math.PI*2),e.fillStyle="#1d1610",e.fill();const r=e.createLinearGradient(0,i-s,0,i+s);r.addColorStop(0,t.ringLight),r.addColorStop(.55,t.ring),r.addColorStop(1,t.ring),e.beginPath(),e.arc(i,i,s-6,0,Math.PI*2),e.fillStyle=r,e.fill();const o=s-20;if(e.save(),e.beginPath(),e.arc(i,i,o,0,Math.PI*2),e.clip(),e.fillStyle=t.inner,e.fillRect(0,0,Os,Os),this.portrait){const{x:d,y:h,w:u,h:f}=t.crop,m=o*2;e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",this.facingLeft&&(e.translate(Os,0),e.scale(-1,1)),e.drawImage(this.portrait,d,h,u,f,i-o,i-o+4,m,m)}e.restore(),e.beginPath(),e.arc(i,i,o+1.5,0,Math.PI*2),e.lineWidth=3,e.strokeStyle="rgba(20,14,9,0.85)",e.stroke();const l=this.facingLeft?-1:1,c=i+l*(s-12);e.beginPath(),e.moveTo(c+l*9,i),e.lineTo(c-l*6,i-11),e.lineTo(c-l*6,i+11),e.closePath(),e.fillStyle="#fff6df",e.fill(),e.lineWidth=3,e.strokeStyle="#1d1610",e.stroke(),this.drawnFacingLeft=this.facingLeft,this.texture.needsUpdate=!0}}const Er=[{id:"bondgard_mjolk",index:1,name:"Mjölkgård vid skog",shortName:"Mjölkgård",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster",icon:"🏡",ready:!0,tagline:"Faluröd timmergård vid skogsbrynet · Kohage med ligghall, hönsgård & stenbrunn",mirrorX:!1,features:{scale:"large",nearWater:!1,animalSlots:["kohage","honsgard"],builtInStoveDead:!0,additionSlots:["Vedspis / Kök","Verkstad","Sovrum & Radio","Kohage med ligghall","Hönsgård","Odlingsbäddar","Stenbrunn"]},spawns:{player:{x:-3.1,z:-1.35},erik:{x:1.2,z:5.2},cat:{x:2.4,z:-1.8},erikSpots:[{x:1.2,z:5.2},{x:-4.2,z:5.2},{x:2.6,z:1.05},{x:-3.2,z:-1.1},{x:3.1,z:-2.05},{x:7.4,z:2},{x:-8,z:2.2}]},stationLabels:{wellLabel:"Stenbrunn",wellAction:"Hämta vatten",wellToast:"Hämtar friskt källvatten ur stenbrunnen",wellCold:"Uppgradera Gård till T2 för att bygga stenbrunnen",utekokLabel:"Utekök",utekokAction:"Laga mat ute",utekokToast:"Kokar varm soppa vid uteköket",utekokCold:"Uppgradera Gård till T1 för att bygga uteköket"}},{id:"bondgard_sjo",index:2,name:"Gård vid sjö",shortName:"Gård vid sjö",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster · Nära vatten",icon:"🌊",ready:!0,tagline:"Ockragul sjögård med brygga · Sjöpump för råvatten, tvättplats vid vattnet & fiskrökeri",mirrorX:!0,features:{scale:"large",nearWater:!0,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["Sjövänt kök","Båt- & fiskeverkstad","Kustsovrum","Vattenbrygga & Sjöpump","Tvättplats vid sjön","Rökeri & Utekök"]},spawns:{player:{x:3.1,z:-1.35},erik:{x:-1.4,z:5.2},cat:{x:-2.4,z:-1.8},erikSpots:[{x:-1.4,z:5.2},{x:3.6,z:5.1},{x:-2.6,z:1.05},{x:3.2,z:-1.1},{x:-3.1,z:-2.05},{x:-7.8,z:2.2},{x:6.2,z:4.8}]},stationLabels:{wellLabel:"Sjöpump & Brygga",wellAction:"Hämta sjövatten",wellToast:"Pumpar upp råvatten vid sjöbryggan (kokas i köket)",wellCold:"Uppgradera Gård till T2 för handpump vid bryggan",utekokLabel:"Rökeri & Utekök",utekokAction:"Rök & laga mat",utekokToast:"Röker fisk och kokar soppa vid sjökanten",utekokCold:"Uppgradera Gård till T1 för att bygga rökeri & utekök"}},{id:"bondgard_hast",index:3,name:"Hästgård nära småby",shortName:"Hästgård",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster",icon:"🐴",ready:!0,tagline:"Grangrön & rödmålad hästgård · Hästhage med vindskydd, sadelkammare & rutigt bondkök",mirrorX:!1,features:{scale:"large",nearWater:!1,animalSlots:["hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["Bondkök med murspis","Sadelkammare / Verkstad","Lapptäckssovrum","Hästhage med vindskydd","Gårdsbrunn","Utekök vid hagen"]},spawns:{player:{x:-3.1,z:-1.35},erik:{x:1.4,z:5.1},cat:{x:2.4,z:-1.8},erikSpots:[{x:1.4,z:5.1},{x:-4,z:5.2},{x:2.6,z:1.05},{x:-3.2,z:-1.1},{x:3.1,z:-2.05},{x:6.8,z:3.4},{x:-8,z:2}]},stationLabels:{wellLabel:"Gårdsbrunn",wellAction:"Hämta vatten",wellToast:"Hämtar kallt vatten ur gårdsbrunnen till hus och hage",wellCold:"Uppgradera Gård till T2 för att bygga gårdsbrunnen",utekokLabel:"Utekök vid hagen",utekokAction:"Laga mat ute",utekokToast:"Kokar gryta vid uteköket bredvid vedboden",utekokCold:"Uppgradera Gård till T1 för att bygga uteköket"}},{id:"hus_radhus",index:4,name:"Radhus",shortName:"Radhus",type:"hus",typeLabel:"Vanligt hus",region:"Förorten i mitten",icon:"🏘️",ready:!0,tagline:"70-tals tegelradhus i länga · Liten täppa med uteplats, pallkragar, regntunna & källarförråd",mirrorX:!1,features:{scale:"medium",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:["Retrokök","Källarförråd / Verkstad","Sovrum & Radio","Uteplats & Pallkragar","Regntunna","Utegrill"]},spawns:{player:{x:-3.1,z:-1.35},erik:{x:1.6,z:4.8},cat:{x:2.4,z:-1.8},erikSpots:[{x:1.6,z:4.8},{x:-3.4,z:4.9},{x:2.6,z:1.05},{x:-3.2,z:-1.1},{x:3.1,z:-2.05}]},stationLabels:{wellLabel:"Regntunna",wellAction:"Hämta regnvatten",wellToast:"Tappar upp regnvatten ur regntunnan vid stupröret",wellCold:"Uppgradera Gård till T2 för stora regntunnor",utekokLabel:"Utegrill",utekokAction:"Grilla & koka",utekokToast:"Lagar varm mat på utegrillen på uteplatsen",utekokCold:"Uppgradera Gård till T1 för att ställa fram utegrillen"}},{id:"hus_villa",index:5,name:"Villa med garage",shortName:"Villa",type:"hus",typeLabel:"Vanligt hus",region:"Förorten i mitten",icon:"🏠",ready:!0,tagline:"Förortsvilla med vidbyggt garage · Elverk, cykel, grusuppfart, cistern, trädgårdsland & hönsgård",mirrorX:!0,features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["Villakök","Garageverkstad & Elverk","Sovrum & Radio","Vattencistern","Trädgårdsland","Hönsgård"]},spawns:{player:{x:3.1,z:-1.35},erik:{x:-1.4,z:5.2},cat:{x:-2.4,z:-1.8},erikSpots:[{x:-1.4,z:5.2},{x:3.8,z:5.1},{x:-2.6,z:1.05},{x:3.2,z:-1.1},{x:-3.1,z:-2.05},{x:6.4,z:4}]},stationLabels:{wellLabel:"Vattencistern",wellAction:"Tappa vatten",wellToast:"Tappar filtrerat vatten ur villans cistern",wellCold:"Uppgradera Gård till T2 för filtrerad cistern",utekokLabel:"Utekök på altanen",utekokAction:"Laga mat ute",utekokToast:"Kokar varm soppa vid villans utekök",utekokCold:"Uppgradera Gård till T1 för att bygga uteköket"}},{id:"hus_sommarstuga",index:6,name:"Sommarstuga",shortName:"Sommarstuga",type:"hus",typeLabel:"Vanligt hus",region:"Förorten i mitten",icon:"🌲",ready:!0,tagline:"Solgul sommarstuga med farstukvist · Vedspis, handpump, eldstad, utedass & bärbuskar",mirrorX:!1,features:{scale:"medium",nearWater:!0,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["Stugkök & Vedspis","Furu-sovrum","Snickarhörna","Farstukvist","Handpump","Eldstad & Utedass"]},spawns:{player:{x:-3.1,z:-1.35},erik:{x:.8,z:5.2},cat:{x:2.4,z:-1.8},erikSpots:[{x:.8,z:5.2},{x:-3.8,z:5.2},{x:2.6,z:1.05},{x:-3.2,z:-1.1},{x:3.1,z:-2.05},{x:6.4,z:3.2}]},stationLabels:{wellLabel:"Handpump",wellAction:"Pumpa vatten",wellToast:"Pumpar upp kallt brunnsvatten med handpumpen",wellCold:"Uppgradera Gård till T2 för handpumpen",utekokLabel:"Eldstad ute",utekokAction:"Koka över eld",utekokToast:"Kokar gryta över stugans öppna eldstad",utekokCold:"Uppgradera Gård till T1 för att bygga eldstaden"}},{id:"lagenhet_dag_ett",index:7,name:"Lägenhet, dag ett",shortName:"Lägenhet",type:"lagenhet",typeLabel:"Lägenhet",region:"Staden i nordost",icon:"🏢",ready:!1,tagline:"Kommer i Fas 3 · Kompakt stadslägenhet med balkong & stormkök (inga djur)",mirrorX:!1,features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:[]},spawns:{player:{x:-3.1,z:-1.35},erik:{x:1.2,z:5.2},cat:{x:2.4,z:-1.8},erikSpots:[{x:1.2,z:5.2}]},stationLabels:{wellLabel:"Regntunna",wellAction:"Hämta vatten",wellToast:"",wellCold:"",utekokLabel:"Stormkök",utekokAction:"Laga mat",utekokToast:"",utekokCold:""}},{id:"lagenhet_takterrass",index:8,name:"Innerstadsvåning med takterrass",shortName:"Takterrass",type:"lagenhet",typeLabel:"Lägenhet",region:"Staden i nordost",icon:"🌆",ready:!1,tagline:"Kommer i Fas 3 · Takvåning med odlingslådor, regnvattentank & utkik (inga djur)",mirrorX:!1,features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:[]},spawns:{player:{x:-3.1,z:-1.35},erik:{x:1.2,z:5.2},cat:{x:2.4,z:-1.8},erikSpots:[{x:1.2,z:5.2}]},stationLabels:{wellLabel:"Taktank",wellAction:"Hämta vatten",wellToast:"",wellCold:"",utekokLabel:"Balkongkök",utekokAction:"Laga mat",utekokToast:"",utekokCold:""}},{id:"lagenhet_over_butik",index:9,name:"Lägenhet över en butik",shortName:"Över butik",type:"lagenhet",typeLabel:"Lägenhet",region:"Staden i nordost",icon:"🏪",ready:!1,tagline:"Kommer i Fas 3 · Övervåning ovanför närbutik med lagerrum & barrikad (inga djur)",mirrorX:!1,features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:[]},spawns:{player:{x:-3.1,z:-1.35},erik:{x:1.2,z:5.2},cat:{x:2.4,z:-1.8},erikSpots:[{x:1.2,z:5.2}]},stationLabels:{wellLabel:"Vattentank",wellAction:"Hämta vatten",wellToast:"",wellCold:"",utekokLabel:"Kamin",utekokAction:"Laga mat",utekokToast:"",utekokCold:""}}],ky=[{type:"bondgard",label:"Bondgård (3)",region:"Landsbygden i väster",bases:Er.filter(n=>n.type==="bondgard")},{type:"hus",label:"Vanligt hus (3)",region:"Förorten i mitten",bases:Er.filter(n=>n.type==="hus")},{type:"lagenhet",label:"Lägenhet (3)",region:"Staden i nordost",bases:Er.filter(n=>n.type==="lagenhet")}];function Uy(n){return typeof n=="string"&&Er.some(t=>t.id===n)}function ga(n){return Er.find(t=>t.id===n)??Er[0]}function Ny(){return Er.filter(n=>n.ready)}function sp(n,t){const e=Ny(),i=e.findIndex(o=>o.id===n),r=((i>=0?i:0)+t+e.length)%e.length;return e[r]}const Fy=new Sa({color:3876632,transparent:!0,opacity:.32});function tn(n,t=.92,e=.02,i){return new _i({color:n,roughness:t,metalness:e,map:void 0})}function de(n,t,e,i,s=0,r=0,o=0,l=!0,c=!0){const d=new As(n,t,e),h=new nt(d,i);return h.position.set(s,r,o),h.castShadow=c,h.receiveShadow=!0,l&&h.add(new ql(new Yl(d),Fy)),h}function Ke(n,t,e,i,s,r=0,o=0,l=0,c=!0){const d=new nt(new Nn(n,t,e,i),s);return d.position.set(r,o,l),d.castShadow=c,d.receiveShadow=!0,d}function Xn(n,t,e=0,i=0,s=0,r=1,o=1,l=1){const c=new nt(new en(n,12,10),t);return c.position.set(e,i,s),c.scale.set(r,o,l),c.castShadow=!0,c.receiveShadow=!0,c}function Dr(n,t,e,i=1,s=1){const r=document.createElement("canvas");r.width=n,r.height=t;const o=r.getContext("2d");e(o,n,t);const l=new es(r);return l.colorSpace=nn,l.wrapS=Zi,l.wrapT=Zi,l.repeat.set(i,s),l.anisotropy=4,l}function $f(n,t,e){return Dr(256,256,(i,s,r)=>{i.fillStyle=n,i.fillRect(0,0,s,r);const o=8,l=s/o;for(let c=0;c<o;c++){const d=c*l;i.fillStyle=c%2===0?n:e,i.globalAlpha=.25,i.fillRect(d,0,l,r),i.globalAlpha=1;for(let h=0;h<18;h++){i.strokeStyle=h%3===0?e:t,i.globalAlpha=.14,i.lineWidth=1.5,i.beginPath();const u=d+3+(h*7+c*11)%(l-6);i.moveTo(u,0),i.quadraticCurveTo(u+Math.sin(h)*3,r*.5,u,r),i.stroke()}i.globalAlpha=.55,i.fillStyle=t,i.fillRect(d,0,2.2,r)}i.globalAlpha=1},2.2,1)}function zy(){return Dr(256,256,(n,t,e)=>{n.fillStyle="#ece8dd",n.fillRect(0,0,t,e);const i=Math.round(e*.48);n.fillStyle="#a8c3d1",n.fillRect(0,i,t,e-i);for(let s=0;s<t;s+=16)n.fillStyle="rgba(58, 86, 104, 0.22)",n.fillRect(s,i,2,e-i),n.fillStyle="rgba(255, 255, 255, 0.22)",n.fillRect(s+2,i,1.5,e-i);n.fillStyle="#e5dec9",n.fillRect(0,i-6,t,10),n.fillStyle="rgba(65, 52, 40, 0.24)",n.fillRect(0,i+4,t,2)},1.5,1)}function By(){return Dr(256,256,(n,t,e)=>{n.fillStyle="#f2ede1",n.fillRect(0,0,t,e);for(let i=0;i<t;i+=28)n.fillStyle="rgba(116, 152, 176, 0.34)",n.fillRect(i,0,12,e),n.fillStyle="rgba(116, 152, 176, 0.16)",n.fillRect(i+15,0,3,e);n.fillStyle="#e8e2d2",n.fillRect(0,e-34,t,34),n.fillStyle="rgba(72, 62, 52, 0.25)",n.fillRect(0,e-35,t,2)},1.6,1)}function Oy(){return Dr(256,256,(n,t,e)=>{const s=t/4;for(let r=0;r<4;r++)for(let o=0;o<4;o++){const l=(r+o)%2===0;n.fillStyle=l?"#b56d49":"#eadcc2",n.fillRect(o*s,r*s,s,s),n.fillStyle=l?"rgba(92, 46, 26, 0.14)":"rgba(180, 154, 118, 0.14)",n.fillRect(o*s+4,r*s+4,s-8,s-8),n.strokeStyle="rgba(84, 56, 38, 0.28)",n.lineWidth=2,n.strokeRect(o*s,r*s,s,s)}},3.2,3.2)}function Hy(){return Dr(256,256,(n,t,e)=>{n.fillStyle="#f1e4c9",n.fillRect(0,0,t,e),n.fillStyle="rgba(148, 72, 56, 0.22)";for(let s=18;s<e*.5;s+=28)for(let r=16;r<t;r+=32)n.beginPath(),n.arc(r+s/28%2*14,s,3.2,0,Math.PI*2),n.fill();const i=Math.round(e*.52);n.fillStyle="#6e8468",n.fillRect(0,i,t,e-i);for(let s=0;s<t;s+=20)n.fillStyle="rgba(38, 52, 36, 0.24)",n.fillRect(s,i,2,e-i);n.fillStyle="#b48a5c",n.fillRect(0,i-5,t,9)},1.5,1)}function Gy(){return Dr(128,128,(n,t,e)=>{const i=["#8f3a30","#d19b48","#4d6b4c","#e6d7bb","#a85a3b"],r=t/4;for(let o=0;o<4;o++)for(let l=0;l<4;l++)n.fillStyle=i[(o*3+l*2)%i.length],n.fillRect(l*r,o*r,r,r),n.strokeStyle="rgba(56, 38, 24, 0.35)",n.lineWidth=2,n.strokeRect(l*r+1,o*r+1,r-2,r-2)},1,1)}function Vy(){return Dr(128,128,(n,t,e)=>{n.fillStyle="#eee6d4",n.fillRect(0,0,t,e);for(let i=0;i<e;i+=22)n.fillStyle="#3f627d",n.fillRect(0,i,t,10),n.fillStyle="#7ea3bd",n.fillRect(0,i+12,t,3)},1,1)}function Wy(n){if(n==="bondgard_sjo"){const t=$f("#cf9f42","#8f6722","#e4bc68"),e=zy(),i=By();return{exteriorTex:t,exteriorTint:16777215,trimColor:5207181,roofTint:8293785,kitchenWallT1:e,kitchenWallT2:e,kitchenWallTint:16054522,bedroomWallT1:i,bedroomWallT2:i,bedroomWallTint:16251644,workshopWallT1:null,workshopWallT2:null,workshopWallTint:14673899,entryWallTint:14936814,kitchenFloorUpgraded:null,kitchenFloorTint:15657176,bedroomFloorTint:15460056,workshopFloorTint:14275783,cabinetTint:6983334,bedQuiltTex:Vy(),bedQuiltColor:16777215,tableRunnerColor:5207181,hallChestTint:6063262,hillSummerColor:6717536}}if(n==="bondgard_hast"){const t=$f("#4e6b4f","#2f4531","#698a69"),e=Oy(),i=Hy();return{exteriorTex:t,exteriorTint:16777215,trimColor:9845552,roofTint:10183756,kitchenWallT1:null,kitchenWallT2:null,kitchenWallTint:16313296,bedroomWallT1:i,bedroomWallT2:i,bedroomWallTint:16775404,workshopWallT1:null,workshopWallT2:null,workshopWallTint:15390910,entryWallTint:15588548,kitchenFloorUpgraded:e,kitchenFloorTint:16777215,bedroomFloorTint:14204570,workshopFloorTint:13216644,cabinetTint:9391673,bedQuiltTex:Gy(),bedQuiltColor:16777215,tableRunnerColor:9320496,hallChestTint:8145458,hillSummerColor:7833932}}return{exteriorTex:null,exteriorTint:16777215,trimColor:15722197,roofTint:16777215,kitchenWallT1:null,kitchenWallT2:null,kitchenWallTint:16777215,bedroomWallT1:null,bedroomWallT2:null,bedroomWallTint:16777215,workshopWallT1:null,workshopWallT2:null,workshopWallTint:16777215,entryWallTint:16777215,kitchenFloorUpgraded:null,kitchenFloorTint:16777215,bedroomFloorTint:16777215,workshopFloorTint:16777215,cabinetTint:16777215,bedQuiltTex:null,bedQuiltColor:16777215,tableRunnerColor:16777215,hallChestTint:16777215,hillSummerColor:7307854}}function td(n,t,e,i,s){const r=new Gt;r.position.set(n,0,t),r.rotation.y=e,r.scale.setScalar(i);const o=tn(10177330,.92,0),l=tn(15919833,.94,0),c=tn(3812388,.88,.02),d=tn(14459542,.86,0),h=tn(14273704,.85,.02);for(const[g,p]of[[-.24,.38],[.24,.38],[-.24,-.38],[.24,-.38]])r.add(Ke(.06,.055,.56,8,l,g,.28,p)),r.add(Ke(.062,.065,.08,8,c,g,.04,p));r.add(Xn(.46,o,0,.78,0,.82,.78,1.38)),r.add(Xn(.42,l,.04,.8,-.05,.84,.72,.58)),r.add(Xn(.14,d,0,.48,-.22,1,.8,1.1));const u=new Gt;u.position.set(0,.86,.56),u.add(Xn(.22,o,0,.04,.14,.92,.88,1.25)),u.add(Xn(.15,l,0,.08,.26,.75,.75,.65)),u.add(Xn(.14,d,0,-.03,.38,1.05,.78,.72)),u.add(Xn(.07,o,-.2,.12,.14,1.5,.5,.7)),u.add(Xn(.07,o,.2,.12,.14,1.5,.5,.7));const f=Ke(.015,.03,.12,6,h,-.12,.22,.12);f.rotation.z=.45;const m=Ke(.015,.03,.12,6,h,.12,.22,.12);m.rotation.z=-.45,u.add(f,m),r.add(u);const v=Ke(.02,.015,.45,6,o,0,.62,-.64);v.rotation.x=.25,r.add(v);const y=n*.9+t*.7;return s.push({update(g){u.rotation.x=.18+Math.sin(g*.9+y)*.14,v.rotation.z=Math.sin(g*2.1+y)*.14}}),r}function Xy(n,t,e,i,s){const r=new Gt;r.position.set(n,0,t),r.rotation.y=e,r.scale.setScalar(i);const o=tn(9194027,.88,.02),l=tn(3547672,.94,0),c=tn(16051420,.92,0),d=tn(2760474,.85,.04);for(const[p,C]of[[-.22,.48],[.22,.48],[-.22,-.48],[.22,-.48]])r.add(Ke(.055,.044,.84,8,o,p,.42,C)),r.add(Ke(.052,.06,.09,8,d,p,.045,C));r.add(Xn(.42,o,0,1.04,0,.78,.82,1.58));const h=new Gt;h.position.set(0,1.12,.56);const u=Ke(.13,.21,.72,10,o,0,.28,.16);u.rotation.x=.45,h.add(u);const f=de(.08,.62,.14,l,0,.34,.04,!1);f.rotation.x=.45,h.add(f);const m=Xn(.17,o,0,.56,.44,.78,.84,1.65);m.rotation.x=.38,h.add(m);const v=de(.06,.06,.28,c,0,.62,.52,!1,!1);v.rotation.x=.38,h.add(v),h.add(Ke(.01,.04,.15,6,o,-.09,.74,.34)),h.add(Ke(.01,.04,.15,6,o,.09,.74,.34)),r.add(h);const y=Ke(.04,.07,.72,8,l,0,.82,-.74);y.rotation.x=.28,r.add(y);const g=n*.6+t*1.1;return s.push({update(p){h.rotation.x=Math.sin(p*1.1+g)*.09,y.rotation.z=Math.sin(p*1.8+g)*.12}}),r}function gh(n,t,e,i,s){for(let r=0;r<t.length-1;r++){const[o,l]=t[r],[c,d]=t[r+1],h=c-o,u=d-l,f=Math.hypot(h,u),m=Math.atan2(h,u),v=new Gt;v.position.set((o+c)/2,0,(l+d)/2),v.rotation.y=m;const y=Math.max(2,Math.round(f/1.9)+1);for(let g=0;g<y;g++){const p=-f/2+f*g/(y-1);v.add(de(.11,1.05,.11,e,0,.525,p)),s&&v.add(de(.14,.07,.14,s,0,1.07,p,!1))}v.add(de(.06,.08,f,i,.05,.84,0)),v.add(de(.06,.08,f,i,.05,.48,0)),n.add(v)}}function qy(n,t,e,i){if(n==="bondgard_sjo"){const s=tn(5207181,.88,.02),r=tn(13218435,.96,0),o=tn(6203547,.25,.1),l=tn(13212742,.45,.35);for(const c of[1,2]){const d=t.workshop[c];for(const f of[-.55,.55]){const m=new Gt;m.position.set(4.8,e+1.32,-.45),m.rotation.z=f,m.add(Ke(.022,.022,1.45,8,i.woodMat,0,0,0)),m.add(de(.14,.46,.03,s,0,-.58,0,!0,!1)),d.add(m)}for(let f=0;f<3;f++){const m=new nt(new Fn(.18-f*.03,.032,8,16),r);m.rotation.x=Math.PI/2,m.position.set(2.05,e+.035+f*.045,1.62),d.add(m)}const h=t.bedroom[c];h.add(Xn(.11,o,.45,e+.86,-3.55)),h.add(Ke(.05,.08,.18,10,l,1.85,e+.88,-3.52)),t.kitchen[c].add(Ke(.07,.1,.24,10,s,-3.35,e+.96,.25))}}else if(n==="bondgard_hast"){const s=tn(7027234,.78,.05),r=tn(13936196,.42,.4),o=tn(12888445,.96,0),l=tn(9845552,.9,0);for(const c of[1,2]){const d=t.workshop[c],h=new Gt;h.position.set(2.25,e,1.55),h.add(de(.68,.08,.14,i.darkWoodMat,0,.64,0)),h.add(de(.08,.66,.08,i.darkWoodMat,-.26,.33,-.14)),h.add(de(.08,.66,.08,i.darkWoodMat,-.26,.33,.14)),h.add(de(.08,.66,.08,i.darkWoodMat,.26,.33,-.14)),h.add(de(.08,.66,.08,i.darkWoodMat,.26,.33,.14)),h.add(Xn(.24,s,0,.72,0,1.35,.68,1.05)),h.add(de(.22,.32,.04,s,0,.52,.2,!1)),h.add(de(.22,.32,.04,s,0,.52,-.2,!1));const u=new nt(new Fn(.055,.012,6,12),r);u.position.set(.06,.34,.22),h.add(u),d.add(h);const f=new nt(new Fn(.11,.022,8,14,Math.PI*1.35),r);f.position.set(4.5,e+1.48,-.45),f.rotation.z=-Math.PI*.68,d.add(f),d.add(Xn(.24,o,5.7,e+.24,1.68,.95,1.15,.85));const m=t.bedroom[c];for(const y of[2.15,2.38])m.add(Ke(.062,.058,.38,8,s,y,e+.19,-2.02)),m.add(Xn(.068,s,y,e+.05,-1.94,.9,.7,1.45));const v=t.kitchen[c];v.add(de(1.15,.07,.18,l,-2.2,e+1.78,-4.02)),v.add(Xn(.12,i.copperMat,-2,e+1.9,-4,1.1,.88,1.1))}}}function Yy(n,t,e){const i=tn(14464092,.96,0),s=tn(6134448,.25,.1);{const r=n.yard[1];gh(r,[[3.8,5.1],[9.6,5.1],[9.6,8.1],[3.8,8.1],[3.8,5.1]],t.darkWoodMat,t.woodMat),r.add(de(1.15,.46,.68,i,4.9,.23,6.8)),r.add(td(7.1,6.6,-2.35,1.05,e))}{const r=n.yard[2];gh(r,[[3.7,5],[9.8,5],[9.8,8.1],[3.7,8.1],[3.7,5]],t.darkWoodMat,t.woodMat);const o=8.3,l=6.5;r.add(de(2.9,1.75,.16,t.faluMat,o,.88,l-1.05)),r.add(de(.16,1.75,2.2,t.faluMat,o+1.38,.88,l));for(const[d,h]of[[o-1.36,l-1],[o-1.36,l+1],[o+1.36,l+1]])r.add(de(.14,1.9,.14,t.darkWoodMat,d,.95,h));const c=de(3.3,.16,2.65,t.roofMat,o,1.95,l);c.rotation.x=.14,r.add(c),r.add(de(2.4,.14,1.7,i,o,.08,l,!1)),r.add(de(1.2,.42,.52,t.darkWoodMat,4.9,.21,5.8)),r.add(de(1.04,.06,.38,s,4.9,.4,5.8,!1,!1)),r.add(td(5.5,7,-2.4,1.08,e)),r.add(td(7.4,6.7,-1.85,.98,e))}}function Zy(n,t,e,i,s,r,o){const l=tn(13943448,.96,0),c=new _i({color:6069936,roughness:.22,metalness:.12,transparent:!0,opacity:.88}),d=new _i({color:3895180,roughness:.18,metalness:.18}),h=new Ge({color:15136511,transparent:!0,opacity:.38,depthWrite:!1}),u=tn(6126150,.94,0),f=tn(7030312,.92,0),m=new nt(new rn(3.2,26),l);m.rotation.x=-Math.PI/2,m.position.set(8.2,.015,1.5),m.receiveShadow=!0,n.add(m);const v=new nt(new rn(6,30),c);v.rotation.x=-Math.PI/2,v.position.set(11.4,.03,1.5),n.add(v);const y=new nt(new rn(18,34),d);y.rotation.x=-Math.PI/2,y.position.set(20.5,.028,1.5),n.add(y);const g=[];for(let U=0;U<14;U++){const k=new nt(new rn(1.1+U%3*.45,.11),h);k.rotation.x=-Math.PI/2;const N=9.5+U%4*2.1,R=-7.5+U*1.35;k.position.set(N,.045,R),n.add(k),g.push({mesh:k,baseX:N,phase:U*.7})}for(const[U,k,N]of[[7.9,-4.6,.55],[8.3,-2.9,.42],[7.8,6.2,.58],[8.5,8,.48]])n.add(Xn(N,e.mossyStoneMat,U,N*.42,k,1.3,.7,1.1));const p=[];for(const[U,k]of[[8.4,-3.6],[8.6,.2],[8.5,5.4],[8.8,7.2]]){const N=new Gt;N.position.set(U,0,k);for(let R=0;R<6;R++){const b=(R-2.5)*.14,E=(R*7%5-2)*.12,F=.85+R%3*.22;N.add(Ke(.015,.025,F,5,u,b,F/2,E,!1)),R%2===0&&N.add(Ke(.032,.032,.16,6,f,b,F-.12,E,!1))}n.add(N),p.push(N)}const C=new Gt;C.position.set(9.8,0,2);for(const U of[-2.1,-.7,.7,2.1])for(const k of[-.72,.72])C.add(Ke(.08,.09,.65,8,e.darkWoodMat,U,.18,k));for(let U=0;U<12;U++)C.add(de(.36,.07,1.72,e.woodMat,-2.2+U*.41,.36,0));n.add(C);const A=new Gt;A.position.set(9.7,.14,3.6),A.rotation.y=.35;const T=tn(5403530,.86,.02);A.add(Xn(.75,T,0,.06,0,1.75,.42,.72)),A.add(de(1.8,.07,.78,e.woodMat,0,.22,0)),A.add(de(.26,.06,.84,e.darkWoodMat,-.25,.28,0)),A.add(de(.26,.06,.84,e.darkWoodMat,.45,.28,0)),n.add(A),o.push({update(U){for(const k of g)k.mesh.position.x=k.baseX+Math.sin(U*1.1+k.phase)*.28;for(let k=0;k<p.length;k++)p[k].rotation.z=Math.sin(U*1.5+k)*.055;A.position.y=.14+Math.sin(U*1.6)*.04,A.rotation.z=Math.sin(U*1.3)*.04}});{const U=t.yard[1],k=tn(15723232,.45,.15),N=tn(5207181,.96,0);U.add(de(1.35,.08,.48,e.woodMat,7.6,.46,-1.6)),U.add(de(.1,.46,.38,e.darkWoodMat,7.05,.23,-1.6)),U.add(de(.1,.46,.38,e.darkWoodMat,8.15,.23,-1.6)),U.add(Ke(.22,.17,.14,12,k,7.42,.56,-1.6)),U.add(Ke(.19,.19,.02,12,c,7.42,.62,-1.6,!1)),U.add(de(.32,.06,.26,N,7.98,.53,-1.6));const R=Ke(.18,.15,.32,10,e.woodMat,8.2,.16,4.55);R.userData.station="well",i.push(R),U.add(R),U.add(Ke(.17,.14,.3,10,e.woodMat,8.6,.15,4.85));const b=de(1.55,.88,.95,e.stoneMat,-9.4,.44,-1.8);b.userData.station="utekok",s.push(b),U.add(b),U.add(Ke(.11,.12,1.5,10,e.ironMat,-9.8,1.55,-2))}{const U=t.yard[2],k=tn(15723232,.45,.15),N=tn(5207181,.96,0);U.add(de(1.5,.1,.55,e.woodMat,7.6,.48,-1.6)),U.add(de(.12,.48,.42,e.darkWoodMat,7,.24,-1.6)),U.add(de(.12,.48,.42,e.darkWoodMat,8.2,.24,-1.6)),U.add(Ke(.24,.19,.16,12,k,7.38,.6,-1.6)),U.add(Ke(.21,.21,.02,12,c,7.38,.67,-1.6,!1)),U.add(de(.38,.08,.28,N,8,.57,-1.6));const R=new Gt;R.position.set(8.2,0,4.55);const b=de(1.35,.18,1.25,e.darkWoodMat,0,.09,0);b.userData.station="well",i.push(b),R.add(b);const E=Ke(.13,.17,1.12,10,e.ironMat,.15,.74,0);E.userData.station="well",i.push(E),R.add(E);const F=Ke(.04,.05,.36,8,e.ironMat,-.05,.92,0);F.rotation.z=Math.PI/2.2,R.add(F);const Q=Ke(.025,.025,.52,8,e.ironMat,.34,1.05,0);Q.rotation.z=-.65,R.add(Q);const et=Ke(.045,.045,2.4,8,e.ironMat,1.25,.14,0);et.rotation.z=Math.PI/2.08,R.add(et);const ct=Ke(.19,.15,.34,10,e.woodMat,-.22,.36,0);ct.userData.station="well",i.push(ct),r.push({mesh:ct,baseY:.36}),R.add(ct),U.add(R);const lt=de(2.1,.95,1.35,e.mossyStoneMat,-9.4,.475,-1.8);lt.userData.station="utekok",s.push(lt),U.add(lt),U.add(Ke(.24,.2,.3,12,e.copperMat,-8.9,1.1,-1.8));for(const[yt,dt]of[[-10.6,-2.8],[-8.2,-2.8],[-10.6,-.8],[-8.2,-.8]])U.add(de(.14,2.35,.14,e.darkWoodMat,yt,1.175,dt));const ht=de(2.9,.16,2.6,e.roofMat,-9.4,2.4,-1.8);ht.rotation.z=.06,U.add(ht),U.add(Ke(.13,.14,1.15,10,e.ironMat,-9.8,2.95,-2));for(const[yt,dt]of[[-5.6,5.2],[-3,5.6]]){U.add(de(1.85,.38,.95,e.darkWoodMat,yt,.19,dt)),U.add(de(1.68,.4,.8,tn(4930348,.96,0),yt,.2,dt,!1));for(let Bt=-1;Bt<=1;Bt++)U.add(Xn(.18,u,yt+Bt*.5,.48,dt,1.1,.8,1.1))}}}function $y(n,t,e,i){const s=tn(9845552,.9,0),r=tn(14661722,.96,0),o=tn(6003632,.24,.12),l=new Gt;l.position.set(-1.8,0,7.2),l.add(de(.11,1.45,.11,e.darkWoodMat,0,.725,0)),l.add(de(.95,.24,.06,e.woodMat,.32,1.24,0)),l.add(de(.24,.34,.18,s,-.18,.98,0)),n.add(l);for(const c of[1,2]){const d=t.yard[c];gh(d,[[7.1,-3],[11.2,-3],[11.2,5.6],[7.1,5.6],[7.1,-3]],e.darkWoodMat,e.woodMat,s);const h=9.3,u=-1.3;d.add(de(3.4,2.05,.18,s,h,1.025,u-1.2)),d.add(de(.18,2.05,2.5,s,h+1.62,1.025,u)),d.add(de(.18,2.05,2.5,s,h-1.62,1.025,u));const f=de(3.85,.18,3,e.roofMat,h,2.2,u);f.rotation.x=.15,d.add(f),d.add(de(2.9,.15,2,r,h,.08,u,!1)),d.add(de(.95,.52,.62,r,8.1,.26,4.5)),d.add(de(.95,.52,.62,r,9.15,.26,4.5)),c===2&&d.add(de(.92,.5,.6,r,8.6,.76,4.5)),d.add(de(1.35,.48,.58,e.darkWoodMat,8.3,.24,.6)),d.add(de(1.18,.06,.42,o,8.3,.46,.6,!1,!1)),d.add(Xy(8.7,2.35,-1.75,1.08,i)),d.add(de(.12,.95,.12,s,5.2,.475,5.2)),d.add(de(.12,.95,.12,s,6.4,.475,5.2)),d.add(de(1.36,.09,.09,e.woodMat,5.8,.86,5.2))}}const Ky=new Sa({color:3876632,transparent:!0,opacity:.32});function De(n,t=.92,e=.02,i){return new _i({color:n,roughness:t,metalness:e,map:void 0})}function he(n,t,e,i,s=0,r=0,o=0,l=!0,c=!0){const d=new As(n,t,e),h=new nt(d,i);return h.position.set(s,r,o),h.castShadow=c,h.receiveShadow=!0,l&&h.add(new ql(new Yl(d),Ky)),h}function pn(n,t,e,i,s,r=0,o=0,l=0,c=!0){const d=new nt(new Nn(n,t,e,i),s);return d.position.set(r,o,l),d.castShadow=c,d.receiveShadow=!0,d}function Li(n,t,e=0,i=0,s=0,r=1,o=1,l=1){const c=new nt(new en(n,12,10),t);return c.position.set(e,i,s),c.scale.set(r,o,l),c.castShadow=!0,c.receiveShadow=!0,c}function Cs(n,t,e,i=1,s=1){const r=document.createElement("canvas");r.width=n,r.height=t;const o=r.getContext("2d");e(o,n,t);const l=new es(r);return l.colorSpace=nn,l.wrapS=Zi,l.wrapT=Zi,l.repeat.set(i,s),l.anisotropy=4,l}function jy(){return Cs(256,256,(n,t,e)=>{n.fillStyle="#c8b8a4",n.fillRect(0,0,t,e);const i=8,s=4,r=e/i,o=t/s,l=["#a8553b","#9c4b34","#b46044","#944732"];for(let c=0;c<i;c++){const d=c%2*(o*.5);for(let h=-1;h<=s;h++)n.fillStyle=l[(c*3+h+4)%l.length],n.fillRect(h*o+d+3,c*r+3,o-6,r-6),n.fillStyle="rgba(255,240,220,0.12)",n.fillRect(h*o+d+5,c*r+5,o-14,5)}},2.4,1.1)}function Jy(n,t,e){return Cs(256,256,(i,s,r)=>{i.fillStyle=n,i.fillRect(0,0,s,r);const o=9,l=r/o;for(let c=0;c<o;c++){const d=c*l;i.fillStyle=c%2===0?n:e,i.globalAlpha=.35,i.fillRect(0,d,s,l),i.globalAlpha=.45,i.fillStyle=t,i.fillRect(0,d+l-3,s,3),i.globalAlpha=.25,i.fillStyle="#ffffff",i.fillRect(0,d+1,s,2)}i.globalAlpha=1},2,1)}function Qy(){return Cs(256,256,(n,t,e)=>{n.fillStyle="#deb44e",n.fillRect(0,0,t,e);const i=8,s=t/i;for(let r=0;r<i;r++)n.fillStyle=r%2===0?"#e6c05e":"#d6aa44",n.fillRect(r*s,0,s,e),n.fillStyle="rgba(122, 86, 26, 0.38)",n.fillRect(r*s,0,2.5,e)},2.2,1)}function tM(){return Cs(256,256,(n,t,e)=>{const s=t/4;for(let r=0;r<4;r++)for(let o=0;o<4;o++){const l=(r+o)%2===0;n.fillStyle=l?"#d2ad78":"#c49b65",n.fillRect(o*s,r*s,s,s),n.strokeStyle="rgba(92, 62, 34, 0.28)",n.lineWidth=1.5;for(let c=1;c<4;c++)n.beginPath(),l?(n.moveTo(o*s,r*s+c*s/4),n.lineTo((o+1)*s,r*s+c*s/4)):(n.moveTo(o*s+c*s/4,r*s),n.lineTo(o*s+c*s/4,(r+1)*s)),n.stroke();n.strokeRect(o*s,r*s,s,s)}},2.8,2.8)}function eM(){return Cs(256,256,(n,t,e)=>{n.fillStyle="#f2e6cf",n.fillRect(0,0,t,e);for(let i=0;i<t;i+=32)n.fillStyle="rgba(184, 134, 56, 0.22)",n.fillRect(i,0,10,e),n.fillStyle="rgba(114, 128, 72, 0.20)",n.fillRect(i+14,0,5,e);n.fillStyle="#d9c6a4",n.fillRect(0,e-30,t,30)},1.6,1)}function nM(){return Cs(256,256,(n,t,e)=>{n.fillStyle="#f4f2ec",n.fillRect(0,0,t,e);const i=Math.round(e*.5);n.fillStyle="#e7ecef",n.fillRect(0,i,t,e-i),n.strokeStyle="rgba(120, 136, 148, 0.28)",n.lineWidth=1.5;for(let s=i;s<e;s+=20){n.beginPath(),n.moveTo(0,s),n.lineTo(t,s),n.stroke();const r=(s-i)/20%2===0?0:18;for(let o=r;o<t;o+=36)n.beginPath(),n.moveTo(o,s),n.lineTo(o,s+20),n.stroke()}n.fillStyle="#cfd8dc",n.fillRect(0,i-4,t,6)},1.5,1)}function iM(){return Cs(256,256,(n,t,e)=>{n.fillStyle="#eef1e8",n.fillRect(0,0,t,e),n.fillStyle="rgba(104, 132, 98, 0.25)";for(let i=20;i<e-30;i+=36)for(let s=20;s<t;s+=36)n.beginPath(),n.ellipse(s,i,7,3.5,.5,0,Math.PI*2),n.fill(),n.beginPath(),n.ellipse(s+9,i+6,6,3,-.5,0,Math.PI*2),n.fill();n.fillStyle="#dde3d5",n.fillRect(0,e-32,t,32)},1.5,1)}function sM(){return Cs(256,256,(n,t,e)=>{n.fillStyle="#deb77e",n.fillRect(0,0,t,e);const i=10,s=t/i;for(let r=0;r<i;r++)n.fillStyle=r%2===0?"#e3be86":"#d6ad72",n.fillRect(r*s,0,s,e),n.fillStyle="rgba(128, 86, 44, 0.30)",n.fillRect(r*s,0,2,e)},1.6,1)}function ed(n){return Cs(128,128,(t,e,i)=>{const r=e/4;for(let o=0;o<4;o++)for(let l=0;l<4;l++)t.fillStyle=n[(o*2+l*3)%n.length],t.fillRect(l*r,o*r,r,r),t.strokeStyle="rgba(60, 42, 28, 0.28)",t.lineWidth=2,t.strokeRect(l*r+1,o*r+1,r-2,r-2)},1,1)}function rM(n){if(n==="hus_radhus"){const t=eM();return{exteriorTex:jy(),exteriorTint:16777215,trimColor:5125928,roofTint:6447198,kitchenWallT1:null,kitchenWallT2:null,kitchenWallTint:16248536,bedroomWallT1:t,bedroomWallT2:t,bedroomWallTint:16775404,workshopWallT1:null,workshopWallT2:null,workshopWallTint:15130578,entryWallTint:15459285,kitchenFloorUpgraded:tM(),kitchenFloorTint:16777215,bedroomFloorTint:14929839,workshopFloorTint:13222582,cabinetTint:12751686,bedQuiltTex:ed(["#c9913b","#6d7c49","#b5563b","#eee2c8"]),bedQuiltColor:16777215,tableRunnerColor:7175241,hallChestTint:8021320,hillSummerColor:7636314}}if(n==="hus_villa"){const t=nM(),e=iM();return{exteriorTex:Jy("#dce2d8","#9ea899","#eaefe6"),exteriorTint:16777215,trimColor:16118506,roofTint:12084814,kitchenWallT1:t,kitchenWallT2:t,kitchenWallTint:16777215,bedroomWallT1:e,bedroomWallT2:e,bedroomWallTint:16777215,workshopWallT1:null,workshopWallT2:null,workshopWallTint:14080992,entryWallTint:15001836,kitchenFloorUpgraded:null,kitchenFloorTint:15789024,bedroomFloorTint:15394006,workshopFloorTint:12041666,cabinetTint:7835036,bedQuiltTex:ed(["#7a9282","#d8c59e","#5d7486","#f2ece0"]),bedQuiltColor:16777215,tableRunnerColor:7045780,hallChestTint:6452096,hillSummerColor:7243092}}if(n==="hus_sommarstuga"){const t=sM();return{exteriorTex:Qy(),exteriorTint:16777215,trimColor:16250092,roofTint:6057560,kitchenWallT1:null,kitchenWallT2:null,kitchenWallTint:16774620,bedroomWallT1:t,bedroomWallT2:t,bedroomWallTint:16774884,workshopWallT1:t,workshopWallT2:t,workshopWallTint:16115919,entryWallTint:16248022,kitchenFloorUpgraded:null,kitchenFloorTint:15783848,bedroomFloorTint:15256730,workshopFloorTint:14730386,cabinetTint:5931676,bedQuiltTex:ed(["#4d7899","#e6c25a","#f2ebd8","#799968"]),bedQuiltColor:16777215,tableRunnerColor:12076604,hallChestTint:5077145,hillSummerColor:7112270}}return null}function oM(n,t,e,i){if(n==="hus_radhus"){const s=De(8160394,.55,.35),r=De(5142934,.72,.05),o=De(13210174,.78,.05),l=De(7175241,.88,0);for(const c of[1,2]){const d=t.workshop[c],h=new Gt;h.position.set(.68,e,1.65);for(const f of[-.42,.42])for(const m of[-.18,.18])h.add(he(.04,1.15,.04,s,f,.575,m,!1));for(const f of[.22,.62,1.05])h.add(he(.88,.035,.4,s,0,f,0));h.add(he(.36,.28,.3,r,-.2,.38,0)),h.add(he(.34,.26,.28,o,.22,.77,0)),d.add(h),t.kitchen[c].add(pn(.075,.08,.2,10,l,-3.55,e+.94,.3))}}else if(n==="hus_villa"){const s=De(2763566,.92,.04),r=De(12072236,.65,.15),o=De(14458926,.55,.25),l=De(15659244,.85,.05),c=De(4157068,.5,.35);for(const d of[1,2]){const h=t.workshop[d];for(let m=0;m<2;m++){const v=new nt(new Fn(.24,.095,10,18),s);v.rotation.x=Math.PI/2,v.position.set(2.05,e+.1+m*.19,1.58),v.castShadow=!0,h.add(v)}const u=new Gt;u.position.set(5.65,e,1.55),u.add(he(.62,.44,.4,o,0,.26,0)),u.add(he(.46,.28,.3,i.ironMat,0,.28,.03,!1)),u.add(pn(.08,.08,.06,10,s,-.24,.08,.2)),u.add(pn(.08,.08,.06,10,s,.24,.08,.2)),h.add(u),h.add(he(.24,.34,.14,r,4.95,e+.17,1.65)),h.add(he(.06,1.45,2,l,6.32,e+.85,.8,!0,!1));const f=new Gt;f.position.set(3.95,e,-.35);for(const m of[-.42,.42]){const v=new nt(new Fn(.26,.025,8,16),s);v.position.set(m,.27,0),f.add(v)}f.add(he(.72,.04,.04,c,0,.46,0,!1)),f.add(pn(.02,.02,.56,6,c,.34,.5,0)),f.add(he(.04,.04,.36,i.ironMat,.34,.76,0,!1)),h.add(f)}}else if(n==="hus_sommarstuga"){const s=De(4946073,.4,.2),r=De(16052454,.42,.15),o=De(12885090,.94,0),l=De(12073012,.85,0);for(const c of[1,2]){const d=t.kitchen[c];d.add(pn(.07,.095,.22,10,s,-3.55,e+.95,.28)),d.add(pn(.14,.11,.09,12,r,-3.15,e+.88,.32));const h=t.workshop[c];h.add(pn(.22,.17,.24,10,o,2.15,e+.12,1.55)),h.add(Li(.14,l,2.15,e+.24,1.55,1.2,.45,1.2));const u=pn(.014,.022,1.75,6,i.woodMat,5.85,e+.92,-.35);u.rotation.z=.16,h.add(u)}}}function aM(n,t,e,i,s){const r=De(10245694,.94,0),o=De(14471614,.94,0),l=De(5125928,.92,0),c=De(7033403,.92,0),d=De(5205310,.94,0),h=De(12103586,.95,0),u=De(3829652,.65,.08),f=De(10369070,.55,.25),m=De(4930348,.96,0),v=De(5996102,.92,0),y=De(4885586,.72,.05);for(const p of[-1,1]){const C=p*9.8;n.add(he(6.2,2.35,6.4,r,C,1.18,-1)),n.add(he(6.4,.22,6.7,e.roofMat,C,2.45,-1)),n.add(he(1.5,1,.14,o,C,1.45,2.22)),n.add(he(1.64,.1,.18,l,C,1.98,2.22,!1)),n.add(he(.14,1.38,6,c,p*6.75,.69,5.2))}n.add(he(13.6,.92,.75,d,0,.46,8.2,!1));const g=he(8.6,.06,2.5,h,0,.03,3.65,!1,!1);n.add(g);{const p=t.yard[1],C=pn(.32,.3,.88,12,u,-5.4,.44,4.7);C.userData.station="well",i.push(C),p.add(C);const A=Li(.36,f,5,.78,4.8,1,.65,1);A.userData.station="utekok",s.push(A),p.add(A),p.add(pn(.04,.05,.68,8,e.ironMat,5,.34,4.8)),p.add(he(1.8,.34,.95,e.woodMat,-2.5,.17,6.4)),p.add(he(1.64,.36,.8,m,-2.5,.18,6.4,!1))}{const p=t.yard[2];p.add(he(1.75,.09,.48,e.woodMat,0,.46,3.1)),p.add(he(1.75,.4,.08,e.woodMat,0,.7,2.88)),p.add(he(.12,.46,.4,e.darkWoodMat,-.72,.23,3.1)),p.add(he(.12,.46,.4,e.darkWoodMat,.72,.23,3.1));for(const N of[-1.2,1.2])p.add(pn(.16,.12,.24,10,r,N,.15,3.1)),p.add(Li(.16,v,N,.34,3.1)),p.add(Li(.07,f,N,.46,3.1));const C=pn(.35,.33,.94,12,u,-5.4,.47,4.7);C.userData.station="well",i.push(C),p.add(C),p.add(pn(.32,.3,.86,12,u,-5.9,.43,5.45));const A=new nt(new Fn(.22,.035,8,16),y);A.rotation.x=Math.PI/2,A.position.set(-4.6,.05,5.6),p.add(A);const T=he(1.45,.78,.75,e.darkWoodMat,5.2,.39,4.75);T.userData.station="utekok",s.push(T),p.add(T);const U=Li(.36,f,5.2,.92,4.75,1,.65,1);U.userData.station="utekok",s.push(U),p.add(U),p.add(he(2.1,1.65,1.45,l,5.3,.825,6.7));const k=he(2.4,.14,1.75,e.roofMat,5.3,1.72,6.7);k.rotation.x=.1,p.add(k);for(const[N,R]of[[-2.6,6.4],[.4,6.4]]){p.add(he(2.1,.38,1.05,e.woodMat,N,.19,R)),p.add(he(1.94,.4,.9,m,N,.2,R,!1));for(let b=-1;b<=1;b++)p.add(Li(.22,v,N+b*.58,.48,R,1.1,.78,1))}}}function lM(n,t,e,i,s,r){const o=De(11906720,.96,0),l=De(4942654,.94,0),c=De(3826826,.72,.12),d=De(5405326,.65,.15),h=De(4930348,.96,0),u=De(5996102,.92,0),f=De(14475992,.9,0),m=De(16052712,.9,0),v=new nt(new rn(5.6,11.5),o);v.rotation.x=-Math.PI/2,v.position.set(-8.6,.015,2.2),v.receiveShadow=!0,n.add(v),n.add(he(.85,1.05,11.5,l,11.2,.525,1.8,!1)),n.add(he(.1,1.15,.1,e.darkWoodMat,-5.6,.575,6.8)),n.add(he(.28,.36,.2,c,-5.6,1.18,6.8));{const y=t.yard[1],g=pn(.45,.45,1.05,12,d,-7.8,.525,4.65);g.userData.station="well",i.push(g),y.add(g);const p=he(1.45,.85,.9,e.stoneMat,-9,.425,-1.6);p.userData.station="utekok",s.push(p),y.add(p),y.add(he(2.2,.35,1.05,e.woodMat,8.2,.175,3.8)),y.add(he(2.04,.37,.9,h,8.2,.18,3.8,!1))}{const y=t.yard[2];y.add(he(1.15,.32,1.15,e.darkWoodMat,-7.8,.16,4.65));const g=pn(.52,.52,1.2,14,d,-7.8,.92,4.65);g.userData.station="well",i.push(g),y.add(g),y.add(pn(.56,.56,.08,14,e.ironMat,-7.8,1.54,4.65));const p=he(1.9,.92,1.2,e.mossyStoneMat,-9,.46,-1.6);p.userData.station="utekok",s.push(p),y.add(p),y.add(pn(.11,.12,1.65,10,e.ironMat,-9.4,1.6,-1.8));for(const[A,T]of[[8.2,3.2],[8.2,5.1]]){y.add(he(2.4,.38,1.1,e.woodMat,A,.19,T)),y.add(he(2.22,.4,.94,h,A,.2,T,!1));for(let U=-1;U<=1;U++)y.add(Li(.22,u,A+U*.65,.49,T,1.1,.8,1))}y.add(he(1.75,1.25,1.35,f,8.6,.625,-1.4));const C=he(2.05,.14,1.65,e.roofMat,8.6,1.32,-1.4);C.rotation.x=.14,y.add(C);for(const[A,T,U]of[[7.6,.1,0],[8.6,.5,2.2]]){const k=new Gt;k.position.set(A,0,T),k.add(Li(.16,m,0,.2,0,1,.85,1.3)),k.add(Li(.09,m,0,.34,.15)),k.add(he(.04,.06,.06,De(12860208),0,.43,.16,!1)),y.add(k),r.push({update(N){k.position.y=Math.abs(Math.sin(N*3.2+U))*.04}})}}}function cM(n,t,e,i,s){const r=De(16250092,.88,0),o=De(14595150,.9,0),l=De(5008955,.94,0),c=De(12859956,.82,0),d=De(4930348,.96,0),h=De(6128198,.92,0),u=De(3826760,.55,.3),f=new Gt;f.position.set(2.9,0,3.1),f.add(he(3.1,.24,1.55,e.woodMat,0,.12,0));for(const m of[-1.46,-.78,.78,1.46])f.add(he(.11,1.05,.11,r,m,.65,.72));f.add(he(.76,.08,.08,r,-1.12,.95,.72)),f.add(he(.76,.08,.08,r,1.12,.95,.72)),f.add(he(.08,.08,1.48,r,-1.46,.95,0)),f.add(he(.08,.08,1.48,r,1.46,.95,0)),n.add(f);for(const[m,v]of[[-5.6,3.6],[-4.4,4.1],[6.4,3.5],[7.2,4.6]]){n.add(Li(.45,l,m,.38,v,1.15,.85,1.1));for(let y=0;y<4;y++)n.add(Li(.06,c,m+(y-1.5)*.18,.56+y%2*.08,v+.22))}{const m=t.yard[1],v=pn(.72,.78,.35,10,e.mossyStoneMat,-9,.18,-1.8);v.userData.station="utekok",s.push(v),m.add(v),m.add(pn(.24,.2,.28,10,e.ironMat,-9,.48,-1.8)),m.add(he(1.35,2.05,1.35,o,8.6,1.025,-1.6)),m.add(he(1.65,.14,1.65,e.roofMat,8.6,2.12,-1.6)),m.add(he(.75,1.6,.06,r,8.6,.9,-.9,!0,!1))}{const m=t.yard[2],v=pn(.68,.74,.38,12,e.mossyStoneMat,-7.6,.19,4.65);v.userData.station="well",i.push(v),m.add(v);const y=pn(.14,.18,1.15,10,u,-7.6,.92,4.65);y.userData.station="well",i.push(y),m.add(y);const g=pn(.04,.05,.38,8,u,-7.38,1.1,4.65);g.rotation.z=-Math.PI/2.2,m.add(g),m.add(pn(.2,.16,.32,10,e.woodMat,-7.12,.54,4.65));const p=pn(.84,.9,.42,12,e.mossyStoneMat,-9,.21,-1.8);p.userData.station="utekok",s.push(p),m.add(p),m.add(pn(.26,.22,.32,12,e.copperMat,-9,.65,-1.8));for(const A of[0,2.1,4.2]){const T=pn(.035,.04,2.05,6,e.darkWoodMat,-9+Math.cos(A)*.55,.95,-1.8+Math.sin(A)*.55);T.rotation.z=Math.cos(A)*.35,T.rotation.x=-Math.sin(A)*.35,m.add(T)}m.add(he(1.9,1.55,1.4,e.darkWoodMat,-8.8,.775,-4.8)),m.add(he(2.2,.15,1.7,e.roofMat,-8.8,1.62,-4.8)),m.add(he(1.45,2.15,1.45,o,8.6,1.075,-1.6));const C=he(1.85,.16,1.85,e.roofMat,8.6,2.22,-1.6);C.rotation.x=.14,m.add(C),m.add(he(.78,1.65,.06,r,8.6,.92,-.85,!0,!1)),m.add(he(.14,.14,.08,c,8.6,1.45,-.81,!1,!1));for(const[A,T]of[[8,2.8],[8.4,4.6]]){m.add(he(2.1,.34,1.05,e.darkWoodMat,A,.17,T)),m.add(he(1.94,.36,.9,d,A,.18,T,!1));for(let U=-1;U<=1;U++)m.add(Li(.22,h,A+U*.58,.46,T,1.1,.75,1))}}}const Gh=10,rp=20,Vh=30,op=31,dM=35,ap=40,lp=10,hM=15,cp=18;function We(n){return Math.round(n*1e3)/1e3}function Hl(n){const t=[];let e=n;for(;e;)t.push(e),e=e.parent;for(let i=t.length-1;i>=0;i--)t[i].updateMatrix(),t[i].updateMatrixWorld(!0);return new To().setFromObject(n)}function Wh(n){return{minX:We(n.min.x),maxX:We(n.max.x),minY:We(n.min.y),maxY:We(n.max.y),minZ:We(n.min.z),maxZ:We(n.max.z)}}function js(n,t,e=t){for(const i of n)i.traverse(s=>{if(s instanceof nt){const r=Array.isArray(s.material)?s.material[0]:s.material,o=!!(r&&r.transparent&&(!("alphaTest"in r)||r.alphaTest===0));s.renderOrder=o?e:t}else s instanceof yo&&(s.renderOrder=e)})}function vl(n){const t=Hl(n.seatMesh),e={x:We((t.min.x+t.max.x)*.5),z:We((t.min.z+t.max.z)*.5)},i=We(t.max.y),s=Math.max(.25,t.max.x-t.min.x);let r,o=null;n.tableMesh?(o=Hl(n.tableMesh),r={x:We((o.min.x+o.max.x)*.5),z:We((o.min.z+o.max.z)*.5)}):n.tableCenter?r={x:We(n.tableCenter.x),z:We(n.tableCenter.z)}:r={x:We(e.x+1),z:e.z};const l=n.seatFacing??"side",c=r.x<e.x,d=c?-1:1;let h=0;if(l==="side"){const p=n.tuckFraction??.22;let C=s*p;if(o){const A=c?o.max.x:o.min.x,T=Math.abs(A-e.x);C=Math.min(C,Math.max(0,T-.26))}h=We(d*C)}const u=n.defaultHipOffset??.44,f=n.zBias??(l==="north"?-.04:.08),m={x:We(e.x+h),y:We(i-u),z:We(e.z+f)},v=n.backMeshes??[],y=n.tableTopMeshes??[];js(v,l==="north"?ap:Gh),js(y,Vh,op);const g=l==="north"?{x:e.x,z:We(t.max.z+.16)}:{x:e.x,z:e.z};return{kind:"seat",id:n.id,tier:n.tier??0,seatFacing:l,seatCenter:e,seatTopY:i,tableCenter:r,facingFlipX:c,tuckOffsetX:h,anchorPos:m,standPos:g,faceTarget:{x:r.x,z:r.z},bounds:Wh(t),backMeshes:v,tableTopMeshes:y}}function Ri(n,t,e,i){const s=n.seatFacing==="north";js(n.backMeshes,s?ap:Gh),js(n.tableTopMeshes,Vh,op);const r=s?dM:rp;if(t.setSeatSandwichMode(e,r),!e)return;const o=n.facingFlipX?-1:1,l=(i==null?void 0:i.hipOffset)??.44,c=s?0:((i==null?void 0:i.extraTuckX)??0)*o,d=s?0:((i==null?void 0:i.backrestRevealX)??0)*o,h=(i==null?void 0:i.extraZ)??0;t.group.position.set(We(n.seatCenter.x+n.tuckOffsetX+c+d),We(n.seatTopY-l),We(n.anchorPos.z+h)),t.setFlipX(n.facingFlipX)}function xl(n){const t=Hl(n.worktopMesh),e={x:We((t.min.x+t.max.x)*.5),z:We((t.min.z+t.max.z)*.5)},i=We(t.max.y),s=n.standClearance??.62,r=n.lateralOffset??0;let o=e.x,l=e.z;switch(n.standSide){case"front":o=e.x+r,l=t.max.z+s;break;case"back":o=e.x+r,l=t.min.z-s;break;case"left":o=t.min.x-s,l=e.z+r;break;case"right":o=t.max.x+s,l=e.z+r;break}n.minStandZ!==void 0&&(l=Math.max(n.minStandZ,l)),n.maxStandZ!==void 0&&(l=Math.min(n.maxStandZ,l));const c={x:We(o),z:We(l)},d=e.x<c.x,h=n.activeRenderOrder??hM,u=n.backMeshes??[],f=n.frontMeshes??[];return js(u,lp),js(f,cp),{kind:"worktop",id:n.id,tier:n.tier??0,worktopCenter:e,worktopY:i,standSide:n.standSide,standPos:c,faceTarget:{x:e.x,z:e.z},facingFlipX:d,activeRenderOrder:h,bounds:Wh(t),backMeshes:u,frontMeshes:f}}class uM{constructor(){ce(this,"seats",new Map);ce(this,"worktops",new Map);ce(this,"seatCache",new Map);ce(this,"worktopCache",new Map);ce(this,"activeTierBySurface",new Map);ce(this,"beds",new Map);ce(this,"bedCache",new Map)}registerSeatSurface(t){const e=t.tier??0;let i=this.seats.get(t.id);i||(i=new Map,this.seats.set(t.id,i)),i.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=vl(t);return this.seatCache.set(`${t.id}:${e}`,s),s}registerWorktopSurface(t){const e=t.tier??0;let i=this.worktops.get(t.id);i||(i=new Map,this.worktops.set(t.id,i)),i.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=xl(t);return this.worktopCache.set(`${t.id}:${e}`,s),s}setActiveTierForIds(t,e){for(const i of t){this.activeTierBySurface.set(i,e);const s=this.resolveSeatOpts(i,e);s&&this.seatCache.set(`${i}:${s.tier??0}`,vl(s));const r=this.resolveWorktopOpts(i,e);r&&this.worktopCache.set(`${i}:${r.tier??0}`,xl(r))}}resolveSeatOpts(t,e){const i=this.seats.get(t);if(!i||i.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;if(i.has(s))return i.get(s);const r=[...i.keys()].sort((l,c)=>l-c);let o=r[0];for(const l of r)l<=s&&(o=l);return i.get(o)}resolveWorktopOpts(t,e){const i=this.worktops.get(t);if(!i||i.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;if(i.has(s))return i.get(s);const r=[...i.keys()].sort((l,c)=>l-c);let o=r[0];for(const l of r)l<=s&&(o=l);return i.get(o)}getSeat(t,e){const i=this.resolveSeatOpts(t,e);if(!i)return null;const s=`${t}:${i.tier??0}`;let r=this.seatCache.get(s);return r||(r=vl(i),this.seatCache.set(s,r)),r}getWorktop(t,e){const i=this.resolveWorktopOpts(t,e);if(!i)return null;const s=`${t}:${i.tier??0}`;let r=this.worktopCache.get(s);return r||(r=xl(i),this.worktopCache.set(s,r)),r}refreshAll(){var t;for(const e of this.seats.keys()){const i=this.resolveSeatOpts(e);i&&this.seatCache.set(`${e}:${i.tier??0}`,vl(i))}for(const e of this.worktops.keys()){const i=this.resolveWorktopOpts(e);i&&this.worktopCache.set(`${e}:${i.tier??0}`,xl(i))}for(const e of this.beds.keys())this.bedCache.delete(`${e}:${((t=this.getBed(e))==null?void 0:t.tier)??0}`)}registerBedSurface(t){const e=t.tier??0;let i=this.beds.get(t.id);i||(i=new Map,this.beds.set(t.id,i)),i.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=Kf(t);return this.bedCache.set(`${t.id}:${e}`,s),s}getBed(t,e){const i=this.beds.get(t);if(!i||i.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;let r=i.get(s);if(!r){const c=[...i.keys()].sort((h,u)=>h-u);let d=c[0];for(const h of c)h<=s&&(d=h);r=i.get(d)}const o=`${t}:${r.tier??0}`;let l=this.bedCache.get(o);return l||(l=Kf(r),this.bedCache.set(o,l)),l}getDebugSummary(){const t={};for(const e of this.seats.keys()){const i=this.getSeat(e);i&&(t[e]={kind:"seat",id:i.id,tier:i.tier,seatTopY:i.seatTopY,anchorPos:{...i.anchorPos},standPos:{...i.standPos},facingFlipX:i.facingFlipX,tuckOffsetX:i.tuckOffsetX,bounds:{...i.bounds},layerOrders:{back:Gh,character:rp,front:Vh}})}for(const e of this.worktops.keys()){const i=this.getWorktop(e);i&&(t[e]={kind:"worktop",id:i.id,tier:i.tier,worktopY:i.worktopY,anchorPos:{x:i.standPos.x,y:i.worktopY,z:i.standPos.z},standPos:{...i.standPos},facingFlipX:i.facingFlipX,standSide:i.standSide,bounds:{...i.bounds},layerOrders:{back:lp,character:i.activeRenderOrder,front:cp}})}for(const e of this.beds.keys()){const i=this.getBed(e);i&&(t[e]={kind:"bed",id:i.id,tier:i.tier,seatTopY:i.mattressTopY,anchorPos:{x:i.mattressCenter.x,y:i.mattressTopY,z:i.mattressCenter.z},standPos:{...i.standPos},facingFlipX:i.headSide==="right",bounds:{...i.bounds},layerOrders:{back:_h,character:dp,front:hp}})}return t}}const _h=10,dp=20,hp=30;function Kf(n){const t=Hl(n.mattressMesh),e={x:We((t.min.x+t.max.x)*.5),z:We((t.min.z+t.max.z)*.5)},i=t.max.x-t.min.x,s=n.headSide??"right",r=s==="right"?-1:1,o=n.standLateral??r*i*.35,l=n.standClearance??.42;return js(n.backMeshes??[],_h),js([n.mattressMesh],_h),{kind:"bed",id:n.id,tier:n.tier??0,mattressCenter:e,mattressTopY:We(t.max.y),headSide:s,standPos:{x:We(e.x+o),z:We(t.max.z+l)},faceTarget:{...e},bounds:Wh(t),backMeshes:[n.mattressMesh,...n.backMeshes??[]],frontMeshes:n.frontMeshes??[]}}const yl=new WeakMap,Zo=new Map,nd=new Map;function fM(n,t){for(const e of n)e.traverse(i=>{if(!(i instanceof nt)&&!(i instanceof yo))return;const s=(Array.isArray(i.material)?i.material:[i.material]).filter(o=>!!o&&o.side!==ti);if(s.length===0)return;const r=yl.has(i);if(t&&!r){yl.set(i,i.renderOrder),i.renderOrder=hp;for(const o of s){const l=Zo.get(o)??0;l===0&&nd.set(o,o.depthTest),Zo.set(o,l+1),o.depthTest=!1}}else if(!t&&r){i.renderOrder=yl.get(i),yl.delete(i);for(const o of s){const l=(Zo.get(o)??1)-1;l<=0?(Zo.delete(o),o.depthTest=nd.get(o)??!0,nd.delete(o)):Zo.set(o,l)}}})}function pM(n,t,e,i){var l;if(t.setSeatSandwichMode(e,dp),fM(n.frontMeshes,e),(l=t.setShadowVisible)==null||l.call(t,!e),!e)return;const s=1.88,o=(.3125-.5)*s+.43*s;t.group.position.set(We(n.mattressCenter.x+.06),We(n.mattressTopY-o-.08),We(n.mattressCenter.z+.34)),t.setFlipX(n.headSide==="right")}const vh=new Sa({color:3876632,transparent:!0,opacity:.34});function Ut(n,t=16777215,e=.92,i=.02){return new _i({map:n??void 0,color:t,roughness:e,metalness:i})}function at(n,t,e,i,s=0,r=0,o=0,l=!0,c=!0,d=!0){const h=new As(n,t,e),u=new nt(h,i);return u.position.set(s,r,o),u.castShadow=c,u.receiveShadow=d,l&&u.add(new ql(new Yl(h),vh)),u}function gt(n,t,e,i,s,r=0,o=0,l=0,c=!0){const d=new nt(new Nn(n,t,e,i),s);return d.position.set(r,o,l),d.castShadow=c,d.receiveShadow=!0,d}function up(n,t,e="bondgard_mjolk"){const i=ga(e),s=i.mirrorX,r=rM(e)??Wy(e),o=new Gt,l=new Gt;s&&(l.scale.x=-1),o.add(l);const c=[],d=[],h=[],u=[],f=[],m=[],v=[];let y=null,g=null;const p=[],C=[],A=[],T=[],U=[];let k=new Set,N=0,R=0;const b=[];let E=0;function F(x,P=1,M=1){const z=t.load(x);return z.colorSpace=nn,z.wrapS=Zi,z.wrapT=Zi,z.repeat.set(P,M),z.anisotropy=4,z}function Q(x,P,M,z,H,W,ut,bt=0){const q=t.load(P);q.colorSpace=nn,q.minFilter=qn,q.magFilter=qn;const J=new nt(new rn(W,ut),new _i({map:q,alphaTest:.25,transparent:!0,roughness:.88,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2}));J.position.set(M,z,H),J.rotation.y=bt,x.add(J)}const et=F("./sprites/rooms/floor-base.webp",2.4,2.4),ct=F("./sprites/rooms/floor-upgraded.webp",2.4,2.4),lt=F("./sprites/rooms/wall-base.webp",1.4,1),ht=F("./sprites/rooms/wall-t1.webp",1.4,1),yt=F("./sprites/rooms/wall-kitchen-t2.webp",1.5,1),dt=F("./sprites/rooms/wall-bedroom-t2.webp",1.6,1),Bt=F("./sprites/rooms/wall-workshop-t2.webp",1.5,1),Kt=F("./sprites/rooms/wall-hall-t2.webp",1.3,1),ne=F("./sprites/rooms/wall-exterior-falu.webp",2.2,1),Se=t.load("./sprites/props/trasmatta.webp");Se.colorSpace=nn;const Xe=new _i({map:Se,alphaTest:.2,transparent:!1,roughness:.95,metalness:0}),xt=Ut(n.summerTerrain,16777215,.96,0),Lt=Ut(n.stoneFoundation,16777215,.95,0),Yt=Ut(r.exteriorTex??ne,r.exteriorTint,.92,0),Ot=Ut(null,r.trimColor,.9,0),fe=Ut(n.woodFurniture,14204569,.92,0),Zt=Ut(n.woodFurniture,16777215,.9,.02),te=Ut(n.woodFurniture,12100488,.94,0),zt=Ut(n.darkWood,16777215,.92,.02),Ae=Ut(n.woodFurniture,r.cabinetTint===16777215?10070411:r.cabinetTint,.9,0),Ee=Ut(n.hallChestBlue,r.hallChestTint,.9,0),O=Ut(n.allmogePanel,r.cabinetTint,.88,.02),hn=Ut(n.workbenchTop,16777215,.9,.02),St=Ut(n.castIronRelief,16777215,.82,.12);Ut(n.radioFront,16777215,.82,.04);const At=Ut(r.bedQuiltTex??n.knittedThrow,r.bedQuiltColor,.96,0),mt=Ut(n.botanicalPrint,16777215,.88,0),Nt=Ut(n.mossyStone,16777215,.95,0),_t=new _i({map:n.braidedRug,alphaTest:.15,transparent:!0,roughness:.95}),I=new Ge({map:n.aoStrip,transparent:!0,depthWrite:!1,opacity:.85});function _(x,P,M,z,H,W,ut=.56){const bt=new nt(new rn(H*2,W*2),new Ge({map:n.contactShadow,transparent:!0,depthWrite:!1,opacity:ut}));bt.rotation.x=-Math.PI/2,bt.position.set(P,M+.01,z),x.add(bt)}function a(x,P,M,z,H,W,ut,bt=!1,q){const J=bt?.3:.42,G=new Ge({color:bt?13946308:16446955,transparent:!0,opacity:J,depthWrite:!1});for(let $=0;$<H;$++){const Mt=new nt(new en(W*(.75+$*.12),8,6),G.clone());Mt.position.set(P,M,z),x.add(Mt),v.push({mesh:Mt,baseX:P,baseY:M,baseZ:z,phase:$*(1/H),speed:bt?.24:.38,maxRise:ut,baseOpacity:J,tag:q})}}function w(x,P,M,z,H=1.6){const W=new yo(new ua({map:n.glowHalo,transparent:!0,blending:ea,depthWrite:!1,opacity:0}));W.position.set(P,M,z),W.scale.set(H,H,1),x.add(W),b.push(W)}const S=Ut(n.woodFurniture,13806702,.9,0),L=Ut(n.castIron,16777215,.84,.1),V=Ut(n.castIron,9341830,.92,.06);Ut(n.quilt,16777215,.94,0);const X=Ut(n.curtainCheck,16777215,.92,0),st=Ut(n.birchBark,16777215,.92,0),Ct=Ut(n.birchFoliage,16777215,.94,0),it=Ut(n.spruceFoliage,16777215,.94,0),pt=Ut(n.roofShingle,r.roofTint,.93,0),Ht=Ut(null,12086587,.68,.18),jt=Ut(null,9344668,.72,.18),Tt=Ut(null,13212748,.62,.22),oe=Ut(null,15919576,.94,0),_e=Ut(null,9209724,.96,0),ze=Ut(null,7570532,.95,0);Ut(null,8360297,.96,0),Ut(null,6715471,.96,0),Ut(null,12174287,.95,0);const Y=Ut(null,15326402,.96,0),Pt=Ut(n.storybookPine,16777215,.9,.02),tt=Ut(n.storybookPine,10187598,.92,.02),wt=Ut(n.storybookBirch,16777215,.9,.02),Jt=Ut(n.storybookFolkDrawerT1,16777215,.88,.02),Vt=Ut(n.storybookFolkDrawerT2,16777215,.88,.02),be=Ut(n.pillowLinen,16777215,.95,0),mn=new _i({map:n.ragRugT1,alphaTest:.15,transparent:!0,roughness:.95,metalness:0}),On=new _i({map:n.workshopMatT1,alphaTest:.15,transparent:!0,roughness:.95,metalness:0}),$e=Ut(n.blueprintPinTex,16777215,.9,0),ci=Ut(null,7570532,.95,0),Di=Ut(n.quiltT1Patchwork,16777215,.94,0),Ea=Ut(n.quiltT2Folk,16777215,.94,0),Aa=Ut(n.knittedThrow,15787212,.96,0),as=Ut(n.knittedThrow,16777215,.96,0),Ro=new Ge({color:2890512,side:ti}),ri=Ut(null,11952190,.88,.02),bi=Ut(null,4549501,.45,.12),di=Ut(null,10369582,.84,.08),tr=new _i({color:8825018,roughness:.45,metalness:.04,transparent:!0,opacity:.82}),hi=Ut(lt,r.kitchenWallTint,.94,0),wi=Ut(lt,r.bedroomWallTint,.94,0),$i=Ut(lt,r.workshopWallTint,.94,0),Ii=Ut(lt,r.entryWallTint,.94,0),Po=Ut(et,r.kitchenFloorTint,.94,0),Lo=Ut(et,r.bedroomFloorTint,.94,0),Do=Ut(et,r.workshopFloorTint,.94,0),er=new nt(new rn(68,58),xt);er.rotation.x=-Math.PI/2,er.receiveShadow=!0,er.userData.walkable=!0,o.add(er),c.push(er);const Io=t.load("./sprites/horizon-summer.webp");Io.colorSpace=nn;const D=t.load("./sprites/horizon-winter.webp");D.colorSpace=nn;const K=new Ge({map:Io,fog:!1,color:16777215}),rt=new nt(new rn(88,34),K);rt.position.set(0,5.2,-24.5),rt.rotation.x=.16,o.add(rt);const ot=Ut(null,r.hillSummerColor,.96,0),j=new nt(new en(18,20,12),ot);j.scale.set(2,.26,.9),j.position.set(-19,-1.5,-20),o.add(j);const It=new nt(new en(20,20,12),ot);It.scale.set(2.1,.25,.95),It.position.set(0,-1.7,-21.5),o.add(It);const Wt=new nt(new en(19,20,12),ot);Wt.scale.set(2,.27,.9),Wt.position.set(19,-1.5,-20.5),o.add(Wt);const Z=.28;l.add(at(13.3,Z,6.7,Lt,0,Z/2,-1,!0,!0,!0));function ee(x,P,M,z,H){const W=new nt(new rn(x,P),H);W.rotation.x=-Math.PI/2,W.position.set(M,Z+.005,z),W.receiveShadow=!0,W.userData.walkable=!0,l.add(W),c.push(W)}ee(6,6.3,-3.5,-1,Po),ee(7,3.6,3,-2.4,Lo),ee(7,2.8,3,.8,Do);function ge(x,P,M,z=0){const H=new nt(new rn(x,.48),I);H.rotation.x=-Math.PI/2,H.rotation.z=z,H.position.set(P,Z+.012,M),l.add(H)}ge(12.8,0,-3.86,0),ge(6,-6.16,-1,Math.PI/2),ge(6,6.16,-1,-Math.PI/2),ge(12.6,0,1.88,Math.PI),ge(5.6,-.78,-.9,-Math.PI/2),ge(5.6,-.22,-.9,Math.PI/2),l.add(at(1.5,.14,.55,zt,2.9,.07,2.65)),l.add(at(1.4,.24,.35,Zt,2.9,.12,2.38)),l.add(at(.55,.14,1.5,zt,-6.95,.07,-.8)),l.add(at(.35,.24,1.4,Zt,-6.68,.12,-.8));const ae=.22;function re(x,P,M,z,H,W,ut){const q=at(x,P,M,[W==="east"?Yt:ut,W==="west"?Yt:ut,fe,zt,W==="south"?Yt:ut,W==="north"?Yt:ut],z,Z+P/2,H,!1,!0,!0);W==="south"&&(q.renderOrder=25,q.traverse(J=>{J.renderOrder=25})),l.add(q)}function ke(x,P,M,z,H,W,ut,bt,q){const J=at(x,P,M,[W,ut,fe,zt,bt,q],z,Z+P/2,H,!1,!0,!0);return l.add(J),J}re(6,2.48,ae,-3.5,-4.2,"north",hi),re(7,2.48,ae,3,-4.2,"north",wi),re(ae,2.28,2.6,-6.5,-2.9,"west",hi),re(ae,2.28,2.2,-6.5,1.1,"west",hi),re(ae,2.28,3.6,6.5,-2.4,"east",wi),re(ae,2.28,2.8,6.5,.8,"east",$i),re(6,.94,ae,-3.5,2.2,"south",hi),re(2.7,.94,ae,.85,2.2,"south",Ii),re(2.9,.94,ae,5.05,2.2,"south",$i);for(const[x,P,M]of[[-6.56,-4.26,2.54],[6.56,-4.26,2.54],[-6.56,2.26,1.02],[6.56,2.26,1.02]])l.add(at(.18,M,.18,Ot,x,Z+M/2,P));for(const[x,P]of[[2.2,2.2],[3.6,2.2]]){const M=at(.14,1.04,.28,Ot,x,Z+.52,P);M.renderOrder=25,M.traverse(z=>{z.renderOrder=25}),l.add(M)}ke(ae,2.15,1.8,-.5,-3.3,wi,hi,wi,wi),ke(ae,1.95,3,-.5,.7,Ii,hi,Ii,Ii),l.add(at(.26,2.1,.1,zt,-.5,Z+1.05,-2.4)),l.add(at(.26,1.96,.1,zt,-.5,Z+.98,-.8)),ke(2.1,1.85,ae,.55,-.6,Ii,Ii,Ii,wi).traverse(x=>{x.renderOrder=42}),ke(3.3,1.85,ae,4.85,-.6,$i,$i,$i,wi);const yn=at(.1,1.86,.26,zt,1.6,Z+.93,-.6);yn.traverse(x=>{x.renderOrder=42}),l.add(yn),l.add(at(.1,1.86,.26,zt,3.2,Z+.93,-.6));function sn(x,P,M=1){const z=new Gt;z.position.set(x,0,P),z.add(gt(.13*M,.2*M,3.5*M,8,st,0,1.75*M,0));const H=[[0,3.6*M,0,1.4*M],[-.78*M,3.15*M,.42*M,1.05*M],[.75*M,3.2*M,-.35*M,1.1*M],[.15*M,4.35*M,.15*M,.92*M]];for(const[W,ut,bt,q]of H){const J=new nt(new mi(q,1),Ct);J.position.set(W,ut,bt),J.scale.set(1.08,.84,1.02),J.castShadow=!0,z.add(J)}f.push({group:z,phase:x*.7+P*.5}),o.add(z)}function Re(x,P,M=1){const z=new Gt;z.position.set(x,0,P),z.add(gt(.12*M,.2*M,1.2*M,7,zt,0,.6*M,0));const H=[[1.45*M,1.7*M,1.55*M],[1.15*M,1.55*M,2.55*M],[.82*M,1.35*M,3.45*M],[.48*M,1.05*M,4.18*M]];for(const[W,ut,bt]of H){const q=new nt(new Ji(W,ut,8),it);q.position.y=bt,q.castShadow=!0,z.add(q)}f.push({group:z,phase:x*.5+P*.8}),o.add(z)}sn(-10.5,-9,1.15),e!=="hus_radhus"&&sn(-12.2,6.2,.98),e!=="bondgard_sjo"&&e!=="hus_radhus"?(sn(10.2,-8.5,1.08),sn(13.2,3.4,.96)):e==="bondgard_sjo"&&(sn(-12.8,-2.5,1.05),sn(6.8,-8.8,1.06)),Re(-14.5,-13.5,1.25),Re(-6.2,-13.8,1.15),Re(5.6,-14.2,1.2),e!=="bondgard_sjo"&&Re(14.8,-12.8,1.28),e==="bondgard_mjolk"&&(Re(-15.2,-6.5,1.22),Re(-11.8,-13.2,1.18),Re(1.2,-14.5,1.12));function ue(x,P,M,z){const H=M-x,W=z-P,ut=Math.hypot(H,W),bt=Math.atan2(H,W),q=new Gt;q.position.set((x+M)/2,0,(P+z)/2),q.rotation.y=bt;const J=Math.max(2,Math.round(ut/2.2)+1);for(let G=0;G<J;G++){const $=-ut/2+ut*G/(J-1);q.add(at(.11,.95,.11,zt,0,.475,$))}q.add(at(.06,.08,ut,Zt,.05,.72,0)),q.add(at(.06,.08,ut,Zt,.05,.38,0)),o.add(q)}ue(-13,8.8,-2,8.8),ue(3.8,8.8,13.5,8.8),ue(-13,-7.8,-13,8.8),ue(13.5,-7.8,13.5,8.8);const Mn=t.load("./sprites/chickens-sheet.webp");Mn.colorSpace=nn,Mn.minFilter=qn,Mn.magFilter=qn,Mn.generateMipmaps=!1;function Ue(x,P,M,z,H=!1,W=.88){const ut=Mn.clone();ut.needsUpdate=!0,ut.repeat.set(.25,1),ut.offset.set(z%4*.25,0),H&&(ut.repeat.x=-.25,ut.offset.x=(z%4+1)*.25);const bt=new Gt;bt.position.set(P,0,M);const q=new rn(.76*W,.76*W);q.translate(0,.35*W,0);const J=new nt(q,new _i({map:ut,alphaTest:.35,transparent:!0,depthWrite:!0,side:Qn,roughness:.92}));bt.add(J);const G=new rn(.56*W,.38*W);G.rotateX(-Math.PI/2);const $=new nt(G,new Ge({map:n.contactShadow,transparent:!0,depthWrite:!1,opacity:.7}));$.position.y=.015,bt.add($),x.add(bt),u.push({mesh:J,baseY:0,phase:z*1.7+P})}const we={kitchen:[new Gt,new Gt,new Gt],workshop:[new Gt,new Gt,new Gt],bedroom:[new Gt,new Gt,new Gt],yard:[new Gt,new Gt,new Gt]};for(const x of Object.keys(we)){const P=x==="yard"?o:l;for(const M of we[x])P.add(M)}const Ti=[],In=[],Ps=[],an=[],An=[],Hn=[],Sn=[],_n=[];function Ei(x,P,M,z,H,W,ut,bt,q,J,G){const $=new Gg(H,0,ut,1.6);$.position.set(P,M,z),x.add($),h.push({light:$,baseIntensity:W,flicker:bt,zone:q,minTier:J,glowMesh:G})}const qe=new uM,ui=new Gt,ko=new Gt,ls=new Gt;function Ki(x,P,M,z,H=0,W=!1){const ut=new Gt;ut.position.set(P,M,z),ut.rotation.y=H;const bt=W?te:Zt,q=[],J=at(.46,.055,.44,bt,0,.44,0);ut.add(J);for(const[Dt,kt]of[[-.17,-.16],[.17,-.16],[-.17,.16],[.17,.16]]){const $t=gt(.024,.018,.44,7,zt,Dt,.22,kt);ut.add($t),kt<0&&q.push($t)}const G=gt(.014,.014,.34,6,zt,0,.16,-.16);ut.add(G),q.push(G);const $=gt(.014,.014,.32,6,zt,-.17,.16,0);$.rotation.x=Math.PI/2,ut.add($);const Mt=gt(.014,.014,.32,6,zt,.17,.16,0);Mt.rotation.x=Math.PI/2,ut.add(Mt);for(const Dt of[-.18,.18]){const kt=gt(.022,.024,.54,7,zt,Dt,.7,-.19);kt.rotation.x=-.1,ut.add(kt),q.push(kt)}const vt=at(.44,.08,.045,bt,0,.94,-.22);vt.rotation.x=-.1,ut.add(vt),q.push(vt);for(const Dt of[-.09,0,.09]){const kt=gt(.012,.012,.46,6,bt,Dt,.68,-.19);kt.rotation.x=-.1,ut.add(kt),q.push(kt)}return x.add(ut),{group:ut,seatMesh:J,backMeshes:q}}function Ql(x,P){const M=new Gt;M.position.set(-4.65,Z,-3.45);const z=P===0?V:St;_(M,0,0,.05,.95,.68,.58),M.add(at(1.56,.05,1.08,Lt,0,.025,.02));for(const[Et,ie]of[[-.56,-.34],[.56,-.34],[-.56,.34],[.56,.34]]){const le=gt(.055,.036,.24,7,z,Et,.14,ie);le.rotation.z=Et<0?.14:-.14,M.add(le)}M.add(at(1.24,.08,.82,z,0,.25,0));const H=at(1.18,.56,.78,z,0,.56,0);H.userData.station="stove",Ti.push(H),M.add(H);const W=at(1.3,.07,.88,z,0,.87,0);W.userData.station="stove",Ti.push(W),M.add(W),M.add(at(.42,.34,.04,z,.26,.56,.4)),M.add(at(.04,.12,.05,P===2?Tt:z,.09,.56,.42,!1)),M.add(at(.38,.24,.04,z,-.26,.62,.4)),M.add(at(.36,.12,.04,z,-.26,.4,.4));for(const[Et,ie,le]of[[-.28,.04,.18],[.24,-.04,.15]])M.add(gt(le,le+.015,.02,14,z,Et,.915,ie,!1));const ut=P===0?1.15:1.78,bt=gt(.085,.095,ut,12,z,-.36,.9+ut/2,-.22),q=gt(.13,.13,.05,12,P===2?Tt:z,-.36,.93,-.22,!1);M.add(bt),M.add(q);const J=[bt,q],G=P===0?13124630:P===1?15232040:16749629,$=new Ge({color:G});P===0&&(y=$),P===1&&(g=$);const Mt=at(.28,.15,.03,$,-.26,.62,.425,!1,!1,!1);M.add(Mt);for(const Et of[-.33,-.26,-.19])M.add(at(.018,.16,.035,z,Et,.62,.435,!1,!1,!1));if(Ei(x,-4.65,Z+.85,-2.75,P===0?16738342:P===1?16743984:16749115,P===0?1.65:P===1?2.85:4.4,P===0?4.8:P===1?6.5:8.4,P===0?.24:P===1?.34:.44,"kitchen",P,Mt),P===0&&(a(M,-.36,2.06,-.22,4,.08,1.15,!0,"base-stove"),a(M,-.26,.96,.12,3,.048,.58,!0,"base-stove")),P>=1){const Et=P===2?Ht:jt,ie=new nt(new en(.16,12,10),Et);ie.scale.set(1,.78,1),ie.position.set(-.26,1.03,.04),ie.castShadow=!0,ie.userData.station="stove",Ti.push(ie),p.push({mesh:ie,baseY:1.03}),M.add(ie),M.add(gt(.05,.08,.05,10,Et,-.26,1.15,.04,!1));const le=new nt(new en(.025,8,6),zt);le.position.set(-.26,1.19,.04),M.add(le);const Tn=gt(.018,.03,.16,8,Et,-.1,1.08,.04,!1);Tn.rotation.z=-.85,M.add(Tn);const Be=new nt(new Fn(.14,.015,6,14,Math.PI),zt);Be.position.set(-.26,1.1,.04),M.add(Be),P===1?(a(M,-.34,2.66,-.22,4,.08,1.25,!0,"t1-stove"),a(M,-.16,1.06,.08,3,.05,.65,!0,"t1-stove")):a(M,-.1,1.18,.04,4,.065,.95,!1,"t2-stove");const vn=P===2?.92:-.92;M.add(at(.46,.3,.42,P===2?Zt:zt,vn,.15,.05));for(const[kn,Gn]of[[-.1,.32],[.02,.33],[.12,.31],[-.04,.39],[.07,.38]]){const Cn=gt(.045,.048,.36,8,st,vn+kn,Gn,.05);Cn.rotation.x=Math.PI/2,M.add(Cn)}}const vt=.22,Dt=.12,kt=gt(.165,.145,.17,14,L,vt,1.005,Dt);kt.userData.station="stove",Ti.push(kt),M.add(kt),M.add(gt(.176,.17,.024,14,L,vt,1.088,Dt,!1));for(const Et of[-.175,.175])M.add(at(.055,.024,.045,L,vt+Et,1.05,Dt,!1));const $t=Ut(null,13134374,.42,.05);M.add(gt(.145,.145,.016,12,$t,vt,1.082,Dt,!1));const Pe=Ut(null,15242298,.65,0),Te=Ut(null,5211194,.75,0);for(const[Et,ie]of[[-.04,.03],[.05,-.02],[-.01,-.05]])M.add(gt(.022,.022,.014,7,Pe,vt+Et,1.092,Dt+ie,!1));for(const[Et,ie]of[[.03,.04],[-.05,-.02]])M.add(at(.032,.012,.02,Te,vt+Et,1.093,Dt+ie,!1));if(a(M,vt,1.13,Dt,4,.055,.78,!1,"stove-pot"),P===2){const Et=gt(.014,.014,1.24,8,Tt,0,.85,.48,!1);Et.rotation.z=Math.PI/2,M.add(Et),M.add(gt(.14,.125,.045,14,L,-.02,.932,-.22));const ie=at(.22,.024,.038,L,.17,.95,-.25,!1);ie.rotation.y=.22,M.add(ie),M.add(at(.22,.28,.025,X,.34,.72,.5,!1)),w(M,-.26,.62,.48,1.35)}x.add(M),qe.registerWorktopSurface({id:"stove",tier:P,worktopMesh:W,backMeshes:J,standSide:"front",standClearance:.14,lateralOffset:.64})}function tc(x,P){const M=new Gt;M.position.set(-2.15,Z,-3.55);let z;const H=[];if(P===0){for(const[vt,Dt]of[[-.78,-.28],[.78,-.28],[-.78,.28],[.78,.28]])M.add(at(.08,.12,.08,zt,vt,.06,Dt));M.add(at(1.75,.72,.68,te,0,.48,0));const G=at(1.84,.07,.74,zt,0,.86,0);G.userData.station="counter",In.push(G),M.add(G),z=G,M.add(at(.68,.56,.03,te,-.42,.48,.35));const $=at(.68,.56,.03,te,.46,.48,.4);$.rotation.y=.22,M.add($);const Mt=new _i({color:8825018,roughness:.45,metalness:.04});M.add(gt(.07,.07,.18,10,Mt,.68,.98,-.18,!1))}else if(P===1){for(const[Mt,vt]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])M.add(at(.09,.12,.09,zt,Mt,.06,vt));M.add(at(1.9,.74,.72,Zt,0,.49,0));const G=at(2,.075,.78,zt,0,.88,0);G.userData.station="counter",In.push(G),M.add(G),z=G;for(const Mt of[-.58,0,.58]){M.add(at(.52,.56,.03,Zt,Mt,.49,.37));const vt=new nt(new en(.025,8,6),L);vt.position.set(Mt+.16,.52,.4),M.add(vt)}M.add(at(.46,.035,.3,te,-.4,.935,.05)),M.add(gt(.08,.12,.28,12,oe,.58,1.05,-.05));const $=new nt(new Fn(.07,.014,6,10,Math.PI),oe);$.position.set(.68,1.06,-.05),$.rotation.z=-Math.PI/2,M.add($)}else{for(const[vt,Dt]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])M.add(gt(.06,.04,.14,8,zt,vt,.07,Dt));M.add(at(1.9,.78,.72,Ae,0,.52,0));const G=at(2.02,.08,.78,Zt,0,.93,0);G.userData.station="counter",In.push(G),M.add(G),z=G,_(M,0,0,.02,1.12,.5,.52);for(const vt of[-.52,.52]){M.add(at(.76,.58,.035,O,vt,.52,.37));const Dt=new nt(new en(.03,8,6),Tt);Dt.position.set(vt>0?.22:-.22,.55,.41),M.add(Dt)}const $=at(1.84,1.12,.06,Ae,0,1.52,-.3);M.add($),H.push($),M.add(at(.08,1.12,.36,Ae,-.88,1.52,-.15)),M.add(at(.08,1.12,.36,Ae,.88,1.52,-.15)),M.add(at(1.76,.05,.34,Zt,0,1.38,-.15)),M.add(at(1.76,.05,.34,Zt,0,1.76,-.15)),M.add(at(2.02,.12,.44,Ae,0,2.1,-.15)),M.add(at(2.08,.05,.48,S,0,2.18,-.15));for(const vt of[-.58,-.2,.18,.56]){const Dt=gt(.14,.14,.025,14,oe,vt,1.92,-.24,!1);Dt.rotation.x=Math.PI/2-.15,M.add(Dt);const kt=gt(.09,.09,.028,12,bi,vt,1.92,-.235,!1);kt.rotation.x=Math.PI/2-.15,M.add(kt)}[12143160,14194232,7048022,12143160,13139250].forEach((vt,Dt)=>{const kt=-.64+Dt*.31;M.add(gt(.065,.068,.16,10,Ut(null,vt,.4,.05),kt,1.49,-.12,!1)),M.add(gt(.055,.055,.03,10,oe,kt,1.58,-.12,!1))}),M.add(gt(.12,.11,.15,12,Ht,-.58,1.04,.05)),M.add(gt(.13,.08,.1,12,ri,.45,1.02,.08))}const W=P===0?.905:.935,ut=at(.46,.03,.3,Zt,-.05,W,.12);ut.userData.station="counter",In.push(ut),M.add(ut);const bt=Ut(null,14511656,.88,0),q=Ut(null,5210683,.9,0);for(const[G,$]of[[-.14,.1],[-.08,.15],[-.02,.09]])M.add(gt(.028,.028,.022,8,bt,G,W+.026,$,!1));for(const[G,$]of[[.05,.14],[.1,.1]])M.add(at(.06,.018,.03,q,G,W+.024,$,!1));const J=at(.24,.022,.045,jt,.02,W+.035,.12,!1);J.rotation.y=.25,C.push({mesh:J,baseY:W+.035}),M.add(J),x.add(M),qe.registerWorktopSurface({id:"counter",tier:P,worktopMesh:z,backMeshes:[...H,ut,J],standSide:"front",standClearance:.16,lateralOffset:-.38})}const cs=-3.35,gn=.05;let Ca=0;const eu=[],nu=[],iu=[],su=[],ru=[],ou=[],au=[],lu=[],ec=[],nc=[],cu=[],du=[],hu=[],uu=[],fu=[];function ic(x,P){const M=new Gt;M.position.set(cs,Z,gn);const z=P===0?te:Zt,H=P===0?1.48:1.66,W=P===0?.84:.98;for(const[Te,Et]of[[-H/2+.11,-W/2+.1],[H/2-.11,-W/2+.1],[-H/2+.11,W/2-.1],[H/2-.11,W/2-.1]])M.add(gt(.044,.03,.7,8,zt,Te,.35,Et));M.add(at(H-.2,.09,W-.2,zt,0,.65,0,!1)),_(M,0,0,0,H*.56,W*.58,.45);const ut=at(H,.075,W,z,0,.72,0);ut.userData.station="table_serve",Ps.push(ut),M.add(ut);const bt=Ki(x,-4.46,Z,gn,Math.PI/2,P===0),q=Ki(x,-4.53,Z,gn+.03,Math.PI/2-.12,P===0);q.group.visible=!1,bt.seatMesh.userData.station="table_seat_left",cu.push(bt.seatMesh),eu.push(bt.group),nu.push(q.group);const J=Ki(x,-2.24,Z,gn,-Math.PI/2,P===0),G=Ki(x,-2.17,Z,gn+.03,-Math.PI/2+.12,P===0);G.group.visible=!1,J.seatMesh.userData.station="table_seat_right",du.push(J.seatMesh),iu.push(J.group),su.push(G.group);const $=Ki(x,-3.72,Z,gn+.79,Math.PI+.06,P===0),Mt=Ki(x,-3.72,Z,gn+.85,Math.PI+.08,P===0);$.group.visible=!1,Mt.group.visible=!1,$.seatMesh.userData.station="table_seat_front_left",hu.push($.seatMesh),ru.push($.group),ou.push(Mt.group);const vt=Ki(x,-2.98,Z,gn+.79,Math.PI-.06,P===0),Dt=Ki(x,-2.98,Z,gn+.85,Math.PI-.08,P===0);if(vt.group.visible=!1,Dt.group.visible=!1,vt.seatMesh.userData.station="table_seat_front_right",uu.push(vt.seatMesh),au.push(vt.group),lu.push(Dt.group),P>=1){const Te=new nt(new rn(2.55,1.55),Xe);Te.rotation.x=-Math.PI/2,Te.position.set(.05,.018,-.35),M.add(Te)}const kt=M.children.length;if(P===2){M.add(at(.56,.015,W+.04,X,0,.765,0,!1)),M.add(at(.56,.18,.015,X,0,.67,W/2+.015,!1)),M.add(at(.56,.18,.015,X,0,.67,-W/2-.015,!1)),M.add(gt(.07,.105,.22,12,bi,.16,.87,-.05));const Te=new nt(new en(.02,8,6),L);Te.position.set(.16,.99,-.05),M.add(Te);const Et=gt(.014,.024,.12,8,bi,.27,.91,-.05,!1);Et.rotation.z=-.8,M.add(Et);const ie=new nt(new Fn(.06,.012,6,10,Math.PI),L);ie.position.set(.07,.88,-.05),ie.rotation.z=Math.PI/2,M.add(ie),M.add(at(.38,.025,.24,te,-.26,.775,.06));const le=new nt(new en(.13,10,8),Ut(null,12221506,.92,0));le.scale.set(1.35,.65,.88),le.position.set(-.26,.84,.06),le.castShadow=!0,M.add(le),M.add(gt(.085,.055,.06,12,oe,.44,.79,.16,!1)),M.add(gt(.085,.055,.06,12,oe,-.54,.79,-.14,!1)),M.add(at(.16,.05,.11,S,.1,.79,.24,!1)),M.add(at(.24,.015,.03,jt,-.04,.775,.18,!1)),M.add(gt(.042,.038,.08,10,bi,.56,.8,-.08,!1)),M.add(gt(.042,.038,.08,10,ri,-.58,.8,.14,!1))}x.add(M);const $t=P===2?M.children.slice(kt):[],Pe=[ut,...$t,ui];qe.registerSeatSurface({id:"table_seat_left",tier:P,seatMesh:q.seatMesh,backMeshes:q.backMeshes,tableTopMeshes:Pe,tableMesh:ut,tuckFraction:.24,defaultHipOffset:.465,zBias:.14}),qe.registerSeatSurface({id:"table_seat_right",tier:P,seatMesh:G.seatMesh,backMeshes:G.backMeshes,tableTopMeshes:Pe,tableMesh:ut,tuckFraction:.24,defaultHipOffset:.465,zBias:.14}),qe.registerSeatSurface({id:"table_seat_front_left",tier:P,seatFacing:"north",seatMesh:Mt.seatMesh,backMeshes:Mt.backMeshes,tableTopMeshes:Pe,tableMesh:ut,defaultHipOffset:.48,zBias:-.02}),qe.registerSeatSurface({id:"table_seat_front_right",tier:P,seatFacing:"north",seatMesh:Dt.seatMesh,backMeshes:Dt.backMeshes,tableTopMeshes:Pe,tableMesh:ut,defaultHipOffset:.48,zBias:-.02})}function sc(x,P){const M=new Gt;M.position.set(5.35,Z,.8);let z;if(P===0){for(const ut of[-.62,.62]){const bt=at(.08,.78,.08,te,-.28,.38,ut);bt.rotation.z=-.16,M.add(bt);const q=at(.08,.78,.08,te,.28,.38,ut);q.rotation.z=.16,M.add(q)}const H=at(.92,.08,1.78,te,0,.76,0);H.userData.station="workbench",an.push(H),M.add(H),z=H;const W=at(.06,1.15,.24,Zt,-.58,.52,-.35);W.rotation.z=.32,M.add(W),M.add(at(.48,.24,.26,di,-.35,.12,.55)),M.add(at(.22,.04,.03,L,-.35,.26,.55,!1))}else{for(const[$,Mt]of[[-.4,-.82],[.4,-.82],[-.4,.82],[.4,.82]]){const vt=Xt(.11,.8,.11,tt,$,.4,Mt,.025,.01,.009);M.add(vt)}M.add(Xt(.86,.065,1.66,Pt,0,.22,0,.03,.01,.009)),_(M,0,0,0,.7,1.14,.52);const H=Xt(1.06,.1,2.02,hn,0,.84,0,.035,.014,.011);H.userData.station="workbench",an.push(H),M.add(H),z=H,M.add(Xt(.17,.16,.28,L,-.56,.79,.58,.025,.01,.008));const W=gt(.018,.018,.3,8,tt,-.68,.79,.58,!1);W.rotation.x=Math.PI/2,Ft(W,.006),M.add(W);const ut=new Gt;ut.add(Xt(.12,.022,.54,jt,-.15,.902,-.25,.012,.005,.006,!1)),ut.add(Xt(.1,.055,.14,tt,-.15,.915,-.54,.018,.008,.007));const bt=gt(.019,.021,.28,8,Pt,.12,.912,.35,!1);bt.rotation.z=Math.PI/2,Ft(bt,.006),ut.add(bt),ut.add(Xt(.095,.095,.145,tt,.26,.925,.35,.022,.009,.007)),M.add(ut),fu.push(ut);const q=new nt(new rn(1.04,1.66),On);q.rotation.x=-Math.PI/2,q.rotation.z=.02,q.position.set(-.96,.016,.12),q.receiveShadow=!0,M.add(q);const J=$=>{const Mt=$?4.86:4.78,vt=$?2.02:1.72,Dt=$?.9:.82,kt=Z+($?1.12:1.14),$t=-.46;x.add(Xt(vt,Dt,.048,tt,Mt,kt,$t,.035,.011,.01,!1)),x.add(Xt(vt-.12,Dt-.12,.052,Pt,Mt,kt,$t+.008,.025,.008,.006,!1));const Pe=Mt-vt*.34,Te=Xt(.11,.44,.018,jt,Pe,kt-.04,$t+.044,.01,.004,.006,!1);Te.rotation.z=.08,x.add(Te);const Et=Xt(.14,.12,.034,tt,Pe+.02,kt+.19,$t+.048,.022,.008,.007,!1);Et.rotation.z=.08,x.add(Et);const ie=$?[11028534,13079110,6060114,8016950]:[11028534,13079110,6060114];for(let un=0;un<ie.length;un++){const ni=Mt-vt*.14+un*.14,Zn=.22+un%2*.05;x.add(Xt(.032,Zn,.016,L,ni,kt-.06,$t+.044,.006,.003,.005,!1));const oi=gt(.022,.018,.13,8,Ut(null,ie[un],.85,.02),ni,kt+.11,$t+.048,!1);Ft(oi,.005),x.add(oi)}const le=Mt+vt*.14,Tn=gt(.016,.018,.3,8,Pt,le,kt-.06,$t+.046,!1);Ft(Tn,.005),x.add(Tn),x.add(Xt(.15,.085,.075,tt,le,kt+.11,$t+.056,.018,.008,.007,!1));const Be=Mt+vt*.32,vn=new nt(new Fn(.115,.028,7,14),S);vn.position.set(Be,kt-.1,$t+.055),Ft(vn,.007),x.add(vn);const kn=gt(.018,.018,.08,8,tt,Be,kt+.03,$t+.05,!1);kn.rotation.x=Math.PI/2,Ft(kn,.005),x.add(kn);const Gn=$?Mt+vt*.32:Mt+vt*.3,Cn=$?kt+.2:kt+.18,Yn=new nt(new rn(.32,.32),$e);Yn.position.set(Gn,Cn,$t+.046),Yn.rotation.z=-.06,x.add(Yn),$&&(x.add(Xt(.36,.032,.12,tt,Mt-.12,kt-.31,$t+.08,.012,.005,.006,!1)),x.add(Xt(.18,.065,.075,Pt,Mt-.12,kt-.26,$t+.09,.016,.006,.006,!1)))},G=($,Mt,vt,Dt)=>{const kt=new Gt;kt.position.set($,Mt,-.39),kt.add(Xt(vt,.052,.22,Pt,0,0,0,.025,.01,.009,!1));for(const Et of[-vt*.36,vt*.36]){const ie=new nt(Ls(.11,.14,.14),tt);ie.rotation.y=Math.PI/2,ie.position.set(Et,-.09,-.02),Ft(ie,.007),kt.add(ie)}for(const Et of[-vt*.34,-vt*.2]){const ie=gt(.044,.046,.11,10,tr,Et,.082,.01,!1);Ft(ie,.005),kt.add(ie);const le=gt(.048,.048,.022,10,Tt,Et,.142,.01,!1);Ft(le,.004),kt.add(le)}const $t=gt(.062,.064,.14,10,di,vt*.04,.096,0,!1);Ft($t,.006),kt.add($t);const Pe=gt(.048,.058,.11,10,Tt,vt*.26,.082,.01,!1);Ft(Pe,.006),kt.add(Pe);const Te=gt(.007,.016,.1,6,Tt,vt*.26,.17,.01,!1);if(Ft(Te,.004),kt.add(Te),Dt){const Et=gt(.058,.06,.13,10,Ae,-vt*.06,.092,.01,!1);Ft(Et,.006),kt.add(Et);const ie=Xt(.11,.13,.1,S,vt*.4,.092,0,.016,.006,.006,!1);kt.add(ie);const le=new nt(new Ji(.095,.08,4),ri);le.rotation.y=Math.PI/4,le.position.set(vt*.4,.19,0),Ft(le,.006),kt.add(le)}x.add(kt)};if(P===1){const $=gt(.072,.072,.18,10,new Ge({color:16764016}),.22,1,-.72,!1);M.add($);const Mt=gt(.095,.115,.045,10,Tt,.22,.91,-.72,!1);Ft(Mt,.006),M.add(Mt);const vt=gt(.045,.115,.065,10,Tt,.22,1.11,-.72,!1);Ft(vt,.006),M.add(vt),w(M,.22,1.02,-.72,1.15),Ei(x,5.1,Z+1.25,.15,16757076,3.6,7.2,.2,"workshop",1,$),M.add(Xt(.32,.17,.36,S,.06,.98,.08,.024,.009,.008)),M.add(Xt(.28,.042,.32,Pt,.06,1.08,.08,.018,.006,.007,!1));const Dt=gt(.056,.06,.11,10,di,-.22,.945,.44,!1);Ft(Dt,.006),M.add(Dt);const kt=gt(.042,.044,.095,10,tr,.24,.938,.62,!1);Ft(kt,.005),M.add(kt);for(const[$t,Pe,Te]of[[-.82,.42,.4],[-.94,-.14,1.2],[-.76,.84,2.1],[-1.1,.26,.8]]){const Et=new nt(new Fn(.044,.014,5,8,Math.PI*1.4),S);Et.rotation.x=Math.PI/2,Et.rotation.z=Te,Et.position.set($t,.02,Pe),M.add(Et)}M.add(Xt(.42,.1,1.16,Pt,.08,.3,-.05,.02,.008,.008));for(let $t=0;$t<3;$t++){const Pe=Xt(.065,1.08,.22,Pt,6.02+$t*.1,Z+.52,1.9,.016,.007,.007);Pe.rotation.x=-.22,x.add(Pe)}J(!1),G(3.6,Z+1.44,.64,!1)}else{const $=new Gt;$.position.set(.05,.89,.08),$.rotation.y=-.35,$.add(Xt(.28,.27,.26,S,0,.14,0,.022,.009,.008));const Mt=Xt(.24,.036,.34,ri,-.09,.32,0,.012,.006,.007);Mt.rotation.z=.6,$.add(Mt);const vt=Xt(.24,.036,.34,ri,.09,.32,0,.012,.006,.007);vt.rotation.z=-.6,$.add(vt);const Dt=gt(.045,.045,.032,10,L,-.14,.16,0,!1);Dt.rotation.z=Math.PI/2,$.add(Dt),M.add($);const kt=gt(.095,.115,.045,10,Tt,.26,.91,-.72);Ft(kt,.007),M.add(kt);const $t=gt(.018,.018,.44,8,Tt,.26,1.12,-.72);$t.rotation.z=.22,Ft($t,.005),M.add($t);const Pe=gt(.055,.175,.15,12,bi,.12,1.3,-.68);Pe.rotation.z=.45,Ft(Pe,.008),M.add(Pe);const Te=new nt(new en(.064,8,6),new Ge({color:16766334}));Te.position.set(.11,1.24,-.66),M.add(Te),Ei(x,5.15,Z+1.48,.2,16758876,4.4,8.2,.12,"workshop",2,Te),w(M,.11,1.24,-.66,1.35);const Et=gt(.055,.066,.12,10,di,-.22,.95,.42,!1);Ft(Et,.006),M.add(Et);const ie=gt(.008,.018,.12,6,Tt,-.22,1.06,.42,!1);M.add(ie);const le=gt(.062,.062,.11,10,Ae,.26,.945,.48,!1);Ft(le,.006),M.add(le),M.add(Xt(.18,.065,.078,tt,-.2,.925,-.42,.016,.006,.006,!1));for(const[un,ni,Zn]of[[-.85,.45,.4],[-.95,-.15,1.2],[-.75,.88,2.1],[-1.15,.22,.8],[-.82,-.65,1.7]]){const oi=new nt(new Fn(.046,.015,5,8,Math.PI*1.4),S);oi.rotation.x=Math.PI/2,oi.rotation.z=Zn,oi.position.set(un,.02,ni),M.add(oi)}const Tn=new nt(new Fn(.16,.038,7,14),S);Tn.rotation.x=Math.PI/2,Tn.position.set(-.78,.042,-.92),Ft(Tn,.007),M.add(Tn),M.add(Xt(.44,.22,.28,Pt,-.82,.11,.92,.028,.01,.009));const Be=new Gt;Be.position.set(3.84,Z,-.14);const vn=gt(.24,.19,.34,12,tt,0,.17,0);Ft(vn,.009),Be.add(vn);for(const[un,ni,Zn]of[[-.08,-.04,.18],[.06,-.05,-.14],[0,.07,.08],[.09,.05,-.22]]){const oi=gt(.042,.046,.34,8,Pt,un,.34,ni,!1);oi.rotation.z=Zn,Ft(oi,.006),Be.add(oi)}x.add(Be);for(let un=0;un<3;un++){const ni=Xt(.065,1.15,.22,Pt,6.02+un*.1,Z+.54,1.9,.016,.007,.007);ni.rotation.x=-.22,x.add(ni)}M.add(Xt(.42,.12,1.2,Pt,.1,.31,-.1,.02,.008,.008));const kn=gt(.08,.08,.18,10,di,-.22,.34,.45);Ft(kn,.006),M.add(kn);const Gn=gt(.075,.075,.16,10,Ae,-.22,.33,.65);Ft(Gn,.006),M.add(Gn),J(!0),G(4.86,Z+1.66,1.78,!0);const Cn=Xt(.42,.42,.036,tt,3.54,Z+1.14,-.465,.028,.009,.009,!1);Cn.rotation.z=.03,x.add(Cn);const Yn=new nt(new rn(.32,.32),$e);Yn.position.set(3.54,Z+1.14,-.442),Yn.rotation.z=.03,x.add(Yn)}}x.add(M),qe.registerWorktopSurface({id:"workbench",tier:P,worktopMesh:z,frontMeshes:[ko],standSide:s?"right":"left",standClearance:.36,lateralOffset:.3,minStandZ:.96})}function pu(x,P){const M=new Gt;M.position.set(.55,Z,P===2?-.12:-.15),_(M,0,0,0,.74,.36,.48);for(const[Et,ie]of[[-.44,-.16],[.44,-.16],[-.44,.16],[.44,.16]]){const le=new nt(new en(.052,10,8),tt);le.scale.set(1,.72,1),le.position.set(Et,.036,ie),Ft(le,.007),M.add(le)}const z=P===2?1.12:1.06,H=P===2?.48:.46;M.add(Xt(z,.39,H,Ee,0,.25,0,.045,.015,.012));const W=new nt(Ls(z-.12,.09,.032),Ee);W.position.set(0,.06,H/2+.004),Ft(W,.007),M.add(W);for(const Et of[-.3,.3])M.add(Xt(.042,.32,.018,L,Et,.27,H/2+.01,.008,.004,.005,!1));M.add(Xt(.07,.07,.02,Tt,0,.32,H/2+.012,.016,.004,.005,!1));const ut=Xt(z+.08,.068,H+.06,Pt,0,.46,0,.042,.014,.011);if(M.add(ut),P===2){for(const ie of[-.55,.55]){M.add(Xt(.068,.2,.46,Ee,ie,.55,0,.028,.01,.009));const le=new nt(nr(.24,.032,!0),tt);le.position.set(ie,.46,.21),Ft(le,.007),M.add(le)}const Et=Xt(.32,.075,.34,At,-.34,.525,0,.055,.018,.009,!1);Et.rotation.y=.08,M.add(Et)}M.add(Xt(.38,.022,.34,tt,.78,.014,.06,.045,.007,.007,!1));for(const[Et,ie]of[[.7,.08],[.85,-.1]]){const le=new Gt;le.position.set(Et,0,.06),le.rotation.y=ie;const Tn=gt(.05,.054,.26,10,ze,0,.145,0);Ft(Tn,.007),le.add(Tn);const Be=gt(.055,.053,.035,10,S,0,.265,0,!1);Ft(Be,.005),le.add(Be);const vn=new nt(new en(.056,10,8),ze);vn.scale.set(.95,.65,1.45),vn.position.set(0,.042,.055),Ft(vn,.007),le.add(vn),M.add(le)}x.add(M);const bt=P===2?.36:.48,q=P===2?.98:1.08;x.add(Xt(q,.13,.048,tt,bt,Z+1.24,-.465,.022,.009,.009,!1)),x.add(Xt(q+.08,.055,.22,Pt,bt,Z+1.44,-.39,.028,.011,.009,!1));for(const Et of[-q*.38,q*.38]){const ie=new nt(Ls(.11,.15,.14),tt);ie.rotation.y=Math.PI/2,ie.position.set(bt+Et,Z+1.34,-.41),Ft(ie,.007),x.add(ie)}for(let Et=0;Et<4;Et++){const ie=bt-q*.36+Et*(q*.24),le=gt(.017,.014,.085,8,Tt,ie,Z+1.23,-.42,!1);le.rotation.x=Math.PI/2,Ft(le,.005),x.add(le)}const J=bt-q*.34,G=Xt(.28,.54,.1,ze,J,Z+.94,-.38,.055,.018,.009);G.rotation.z=.03,x.add(G);const $=Xt(.18,.08,.09,S,J,Z+1.2,-.38,.028,.008,.007,!1);x.add($);const Mt=bt-q*.08,vt=Xt(.12,.44,.06,di,Mt,Z+1,-.37,.028,.01,.007,!1);vt.rotation.z=-.04,x.add(vt);const Dt=bt+q*.24,kt=gt(.16,.17,.024,12,S,Dt,Z+1.22,-.36,!1);kt.rotation.x=Math.PI/2,Ft(kt,.006),x.add(kt);const $t=new nt(new en(.095,10,8),S);$t.scale.set(1,.95,.72),$t.position.set(Dt,Z+1.22,-.32),Ft($t,.006),x.add($t);const Pe=bt-q*.22;if(x.add(Xt(.28,.16,.18,S,Pe,Z+1.545,-.38,.038,.012,.008,!1)),P===1){const Et=gt(.048,.056,.14,10,Tt,bt+q*.24,Z+1.535,-.38,!1);Ft(Et,.006),x.add(Et)}else{const Et=bt+q*.22,ie=gt(.068,.05,.11,10,ri,Et,Z+1.52,-.38,!1);Ft(ie,.006),x.add(ie);for(const[vn,kn,Gn]of[[-.04,.08,.02],[.04,.09,-.01],[0,.11,.03]]){const Cn=new nt(new mi(.052,0),Ae);Cn.position.set(Et+vn,Z+1.52+kn,-.38+Gn),Ft(Cn,.005),x.add(Cn)}for(const[vn,kn]of[[-.02,.15],[.035,.14]]){const Gn=new nt(new mi(.034,0),di);Gn.position.set(Et+vn,Z+1.52+kn,-.36),Ft(Gn,.005),x.add(Gn)}x.add(Xt(.42,.56,.044,tt,1.16,Z+1.24,-.465,.04,.012,.009,!1)),x.add(Xt(.32,.44,.048,tr,1.16,Z+1.24,-.452,.028,.006,.005,!1));const le=gt(.042,.052,.05,8,Tt,1.48,Z+1.38,-.41,!1);Ft(le,.005),x.add(le);const Tn=gt(.048,.048,.13,10,new Ge({color:16765048}),1.48,Z+1.46,-.41,!1);x.add(Tn);const Be=gt(.025,.068,.05,10,Tt,1.48,Z+1.55,-.41,!1);Ft(Be,.005),x.add(Be),w(x,1.48,Z+1.46,-.41,.95),Ei(x,1.48,Z+1.5,-.15,16758876,2.4,5.2,.16,"workshop",2,Tn)}const Te=new nt(new rn(P===2?1.58:1.26,P===2?.8:.7),mn);if(Te.rotation.x=-Math.PI/2,Te.rotation.z=.025,Te.position.set(2.9,Z+.017,1.58),Te.receiveShadow=!0,x.add(Te),P===2){const Et=new nt(new rn(1.42,.76),_t);Et.rotation.x=-Math.PI/2,Et.rotation.z=-.02,Et.position.set(.72,Z+.016,.92),Et.receiveShadow=!0,x.add(Et)}qe.registerWorktopSurface({id:"hall_storage",tier:P,worktopMesh:ut,frontMeshes:[ls],standSide:"front",standClearance:P===2?.88:.92,lateralOffset:.16,minStandZ:.96})}function Ft(x,P=.013){const z=x.geometry.clone(),H=z.attributes.position;z.computeVertexNormals();const W=z.attributes.normal,ut=new Map;for(let q=0;q<H.count;q++){const J=`${Math.round(H.getX(q)*2e3)}_${Math.round(H.getY(q)*2e3)}_${Math.round(H.getZ(q)*2e3)}`,G=ut.get(J);G?(G[0]+=W.getX(q),G[1]+=W.getY(q),G[2]+=W.getZ(q)):ut.set(J,[W.getX(q),W.getY(q),W.getZ(q)])}for(let q=0;q<H.count;q++){const J=`${Math.round(H.getX(q)*2e3)}_${Math.round(H.getY(q)*2e3)}_${Math.round(H.getZ(q)*2e3)}`,G=ut.get(J),$=Math.hypot(G[0],G[1],G[2])||1;H.setXYZ(q,H.getX(q)+G[0]/$*P,H.getY(q)+G[1]/$*P,H.getZ(q)+G[2]/$*P)}H.needsUpdate=!0;const bt=new nt(z,Ro);return bt.castShadow=!1,bt.receiveShadow=!1,x.add(bt),x}function Lp(x,P,M,z=.045,H=.014){const W=Math.min(H,P*.32,x*.18,M*.18),ut=Math.max(.02,x-W*2),bt=Math.max(.02,M-W*2),q=Math.max(.008,P-W*2),J=Math.min(z,ut*.42,bt*.42),G=ut/2,$=bt/2,Mt=new gr;Mt.moveTo(-G+J,-$),Mt.lineTo(G-J,-$),Mt.quadraticCurveTo(G,-$,G,-$+J),Mt.lineTo(G,$-J),Mt.quadraticCurveTo(G,$,G-J,$),Mt.lineTo(-G+J,$),Mt.quadraticCurveTo(-G,$,-G,$-J),Mt.lineTo(-G,-$+J),Mt.quadraticCurveTo(-G,-$,-G+J,-$);const vt=new so(Mt,{depth:q,bevelEnabled:!0,bevelThickness:W,bevelSize:W,bevelSegments:3,curveSegments:8});vt.rotateX(-Math.PI/2),vt.center();const Dt=vt.attributes.position,kt=vt.attributes.uv;for(let $t=0;$t<Dt.count;$t++)kt.setXY($t,Dt.getX($t)/x+.5,Dt.getZ($t)/M+.5);return kt.needsUpdate=!0,vt.computeVertexNormals(),vt}function Xt(x,P,M,z,H,W,ut,bt=.045,q=.014,J=.012,G=!0){const $=new nt(Lp(x,P,M,bt,q),z);return $.position.set(H,W,ut),$.castShadow=G,$.receiveShadow=!0,J>0&&Ft($,J),$}function Ra(x,P,M,z){const H=x/2,W=new gr;if(W.moveTo(-H,0),W.lineTo(H,0),z==="t1"){W.lineTo(H,P*.66),W.bezierCurveTo(H*.85,P*.72,H*.58,P*.98,0,P*1.04),W.bezierCurveTo(-H*.58,P*.98,-H*.85,P*.72,-H,P*.66);const J=new hh,G=P*.7;J.moveTo(0,G+.075),J.lineTo(.065,G),J.lineTo(0,G-.075),J.lineTo(-.065,G),J.closePath(),W.holes.push(J)}else z==="t2"?(W.lineTo(H,P*.62),W.bezierCurveTo(H*.92,P*.84,H*.64,P*.76,H*.44,P*.9),W.bezierCurveTo(H*.28,P*1.06,H*.12,P*1.08,0,P*1.12),W.bezierCurveTo(-H*.12,P*1.08,-H*.28,P*1.06,-H*.44,P*.9),W.bezierCurveTo(-H*.64,P*.76,-H*.92,P*.84,-H,P*.62)):(W.lineTo(H,P*.72),W.bezierCurveTo(H*.55,P*.98,-H*.55,P*.98,-H,P*.72));W.closePath();const ut=new so(W,{depth:M,bevelEnabled:!0,bevelThickness:.014,bevelSize:.012,bevelSegments:3,curveSegments:14});ut.translate(0,-P/2,-M/2),ut.rotateY(Math.PI/2);const bt=ut.attributes.position,q=ut.attributes.uv;for(let J=0;J<bt.count;J++)q.setXY(J,bt.getZ(J)/x+.5,bt.getY(J)/P+.5);return q.needsUpdate=!0,ut.computeVertexNormals(),ut}function nr(x,P,M=!0){const z=[new ft(.001,0),new ft(P*.95,.01),new ft(P*1.12,x*.08),new ft(P*.82,x*.16),new ft(P*.92,x*.45),new ft(P*1.1,x*.62),new ft(P*.8,x*.76),new ft(P*1.18,x*.86),new ft(P*.72,x*.93)];M?z.push(new ft(P*1.32,x*1.01),new ft(P*1.18,x*1.07),new ft(P*.58,x*1.13),new ft(.001,x*1.16)):z.push(new ft(P*.96,x),new ft(.001,x));const H=new mr(z,12);return H.computeVertexNormals(),H}function Ls(x,P,M){const z=x/2,H=new gr;H.moveTo(-z,P),H.lineTo(z,P),H.lineTo(z,0),H.quadraticCurveTo(z*.72,P*.02,z*.52,P*.42),H.quadraticCurveTo(0,P*.68,-z*.52,P*.42),H.quadraticCurveTo(-z*.72,P*.02,-z,0),H.closePath();const W=new so(H,{depth:M,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:2,curveSegments:10});return W.translate(0,-P/2,-M/2),W.computeVertexNormals(),W}function Pa(x,P,M,z=.24,H=.14,W=1){const q=new rn(x,P,26,20);q.rotateX(-Math.PI/2);const J=q.attributes.position,G=q.attributes.uv;for(let $=0;$<J.count;$++){const Mt=J.getX($),vt=J.getZ($),Dt=Mt/x+.5,kt=vt/P+.5,$t=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,Dt))),.45),Pe=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,kt))),.42);let Te=M*(.42+.58*$t*Pe);if(Te+=Math.sin(Dt*13.5+kt*4.2+W)*.018*Pe,Te+=Math.cos(Dt*7.2-kt*9+W*1.7)*.012*$t,kt>.76){const Et=(kt-.76)/.24,ie=Math.sin(Dt*18+W)*.025*Et;Te-=Et*Et*z+ie,J.setZ($,vt-Et*Et*.035)}if(kt<.14){const Et=(.14-kt)/.14;Te-=Et*Et*.1}if(Dt<.16){const Et=(.16-Dt)/.16;Te-=Et*Et*H,J.setX($,Mt+Et*Et*.02)}if(Dt>.88){const Et=(Dt-.88)/.12;Te+=Math.sin(Et*Math.PI)*.028-Et*Et*.05}J.setY($,Te),G.setXY($,Dt,1-kt)}return J.needsUpdate=!0,G.needsUpdate=!0,q.computeVertexNormals(),q}function mu(x,P,M){const z=new en(.5,18,14),H=z.attributes.position;for(let W=0;W<H.count;W++){const ut=H.getX(W),bt=H.getY(W),q=H.getZ(W),J=1+.24*Math.abs(ut*q)*4,G=Math.hypot(ut*2,q*1.4),$=bt>0?-.14*Math.exp(-G*G*2.8):0;H.setXYZ(W,ut*x*J,(bt+$)*P,q*M*J)}return H.needsUpdate=!0,z.computeVertexNormals(),z}function Dp(x,P,M){const z=x/2,H=new gr;H.moveTo(-z,0),H.lineTo(z,0),H.lineTo(z,P*.62),H.bezierCurveTo(z,P*.96,z*.45,P*1.06,0,P*1.06),H.bezierCurveTo(-z*.45,P*1.06,-z,P*.96,-z,P*.62),H.closePath();const W=new so(H,{depth:M,bevelEnabled:!0,bevelThickness:.016,bevelSize:.014,bevelSegments:3,curveSegments:12});return W.translate(0,-P/2,-M/2),W.computeVertexNormals(),W}function Ds(x,P,M,z,H,W,ut,bt,q=0,J=0){const G=new Gt;G.position.set(W,ut,bt),G.rotation.set(0,J,q);const $=Xt(P,M,z,Ut(null,H,.88,0),0,0,0,.012,.006,.007,!1);G.add($),x.add(G)}function rc(x,P){const M=new Gt;M.position.set(4.7,Z,-3.05);const z=[],H=[];let W=null;if(P===0){const bt=at(1.92,.13,.96,_e,0,.065,-.44);bt.userData.station="bed",Hn.push(bt),M.add(bt),W=bt;const q=at(.9,.06,.98,ci,-.45,.15,-.44,!1);M.add(q),H.push(q);const J=new nt(new en(.24,10,8),oe);J.scale.set(.85,.32,1.4),J.position.set(.68,.17,-.44),M.add(J),z.push(J)}else if(P===1){const ut=[[-1.04,-.6,.68,.025],[-1.04,.6,.68,-.025],[1.04,-.6,1.06,-.02],[1.04,.6,1.06,.02]];for(const[Cn,Yn,un,ni]of ut){const Zn=new nt(nr(un,.052,!0),tt);Zn.position.set(Cn,0,Yn),Zn.rotation.z=ni,Zn.castShadow=!0,Zn.receiveShadow=!0,Ft(Zn,.012),z.push(Zn)}z.push(Xt(2.08,.17,1.2,Pt,0,.3,0,.06,.018,.012)),z.push(Xt(2.02,.14,.07,Pt,0,.37,-.59,.03,.012,.01));const bt=new nt(Ra(1.18,.78,.065,"t1"),Pt);bt.position.set(1.04,.74,0),bt.castShadow=!0,bt.receiveShadow=!0,Ft(bt,.014),z.push(bt);const q=new nt(Ra(1.18,.44,.06,"foot"),Pt);q.position.set(-1.04,.5,0),q.castShadow=!0,q.receiveShadow=!0,Ft(q,.013),z.push(q),_(M,0,0,0,1.32,.84,.52);const J=Xt(1.96,.2,1.1,be,0,.48,0,.09,.028,.01);J.userData.station="bed",Hn.push(J),W=J,M.add(J);const G=new nt(new Nn(.055,.058,1.12,12),be);G.rotation.x=Math.PI/2,G.position.set(.46,.6,0),G.castShadow=!0,M.add(G),z.push(G);const $=Pa(1.44,1.16,.14,.11,.13,1.3),Mt=new nt($,Di);Mt.position.set(-.26,.53,0),Mt.castShadow=!0,Mt.receiveShadow=!0,M.add(Mt),H.push(Mt);const vt=Pa(.42,1.18,.09,.11,.11,4.1),Dt=new nt(vt,Aa);Dt.position.set(-.78,.59,0),Dt.castShadow=!0,Dt.receiveShadow=!0,M.add(Dt),H.push(Dt);const kt=new nt(mu(.48,.22,.78),be);kt.position.set(.7,.65,0),kt.rotation.z=-.1,kt.castShadow=!0,kt.receiveShadow=!0,Ft(kt,.011),z.push(kt);const $t=Xt(2.02,.15,.065,Pt,0,.33,.6,.025,.012,.011);M.add($t);const Pe=-1.52,Te=-.34,Et=new Gt;Et.position.set(Pe,0,Te),Et.rotation.y=.04,_(Et,0,0,0,.42,.38,.44);for(const[Cn,Yn]of[[-.21,-.17],[.21,-.17],[-.21,.17],[.21,.17]]){const un=new nt(nr(.5,.032,!1),tt);un.position.set(Cn,0,Yn),un.rotation.z=Cn>0?.05:-.05,un.rotation.x=Yn>0?-.04:.04,un.castShadow=!0,Ft(un,.009),Et.add(un)}Et.add(Xt(.56,.28,.46,Pt,0,.56,0,.05,.016,.012)),Et.add(Xt(.66,.055,.56,tt,0,.725,0,.065,.016,.012)),Et.add(Xt(.48,.038,.4,Pt,0,.2,0,.04,.01,.009,!1));const ie=new nt(Ls(.46,.1,.025),tt);ie.position.set(0,.39,.21),Ft(ie,.008),Et.add(ie),Et.add(Xt(.44,.15,.035,Jt,0,.57,.23,.025,.01,.009,!1));const le=new nt(new en(.028,10,8),Tt);le.position.set(0,.57,.265),Ft(le,.007),Et.add(le);const Tn=[new ft(.001,0),new ft(.095,.01),new ft(.075,.04),new ft(.092,.1),new ft(.068,.15),new ft(.052,.17)],Be=new nt(new mr(Tn,12),Tt);Be.position.set(.02,.75,-.02),Ft(Be,.008),Et.add(Be);const vn=[new ft(.045,0),new ft(.078,.07),new ft(.07,.14),new ft(.044,.22),new ft(.05,.26),new ft(.001,.265)],kn=new nt(new mr(vn,12),new Ge({color:16767370}));kn.position.set(.02,.91,-.02),Ft(kn,.008),Et.add(kn),Ei(x,3.18,Z+1.02,-3.32,16760166,3,6.8,.16,"bedroom",1,kn),w(Et,.02,1.03,-.02,1.2),Ds(Et,.2,.036,.15,4943487,.02,.238,.02,0,.14),Ds(Et,.18,.032,.13,11030075,.01,.272,.01,0,-.18);const Gn=new nt(new Nn(.042,.036,.075,10),bi);Gn.position.set(-.18,.79,.13),Ft(Gn,.007),Et.add(Gn),M.add(Et)}else{const ut=[[-1.08,-.62,.74],[-1.08,.62,.74],[1.08,-.62,1.14],[1.08,.62,1.14]];for(const[xn,Rn,Pn]of ut){const Fr=new nt(nr(Pn,.055,!1),tt);Fr.position.set(xn,0,Rn),Fr.castShadow=!0,Ft(Fr,.012),z.push(Fr);const Is=new nt(new en(.072,12,10),Tt);Is.scale.set(1,1.18,1),Is.position.set(xn,Pn+.06,Rn),Ft(Is,.009),z.push(Is)}z.push(Xt(2.14,.2,1.24,wt,0,.34,0,.06,.02,.012)),z.push(Xt(2.06,.15,.07,wt,0,.4,-.61,.03,.012,.01));const bt=new nt(Ra(1.24,.92,.075,"t2"),Pt);bt.position.set(1.08,.8,0),bt.castShadow=!0,bt.receiveShadow=!0,Ft(bt,.015),z.push(bt);const q=Xt(.03,.34,.56,Vt,1.03,.86,0,.08,.01,.008,!1);z.push(q);const J=new nt(Ra(1.24,.48,.068,"foot"),Pt);J.position.set(-1.08,.54,0),J.castShadow=!0,J.receiveShadow=!0,Ft(J,.014),z.push(J),_(M,0,0,0,1.36,.86,.54);const G=Xt(2.02,.22,1.14,be,0,.52,0,.09,.028,.01);G.userData.station="bed",Hn.push(G),M.add(G),W=G;const $=Pa(1.56,1.2,.16,.12,.14,2.7),Mt=new nt($,Ea);Mt.position.set(-.24,.57,0),Mt.castShadow=!0,Mt.receiveShadow=!0,Mt.userData.station="bed",Hn.push(Mt),M.add(Mt),H.push(Mt);const vt=Pa(.48,1.22,.1,.12,.12,5.4),Dt=new nt(vt,as);Dt.position.set(-.78,.64,0),Dt.castShadow=!0,Dt.receiveShadow=!0,M.add(Dt),H.push(Dt);for(const xn of[-.27,.27]){const Rn=new nt(mu(.46,.22,.52),be);Rn.position.set(.72,.7,xn),Rn.rotation.z=-.11,Rn.rotation.y=xn>0?-.06:.06,Rn.castShadow=!0,Ft(Rn,.011),z.push(Rn)}const kt=Xt(2.06,.16,.068,wt,0,.36,.62,.025,.012,.011);M.add(kt);const $t=new Gt;$t.position.set(-1.5,0,-.34),_($t,0,0,0,.42,.38,.46);for(const[xn,Rn]of[[-.21,-.18],[.21,-.18],[-.21,.18],[.21,.18]]){const Pn=new nt(nr(.24,.034,!1),tt);Pn.position.set(xn,0,Rn),Pn.rotation.z=xn>0?.04:-.04,Ft(Pn,.009),$t.add(Pn)}$t.add(Xt(.56,.38,.5,wt,0,.41,0,.055,.018,.012)),$t.add(Xt(.66,.06,.58,Pt,0,.62,0,.07,.018,.012));const Pe=new nt(Ls(.46,.09,.025),wt);Pe.position.set(0,.21,.23),Ft(Pe,.008),$t.add(Pe),$t.add(Xt(.44,.16,.035,Vt,0,.46,.25,.025,.01,.009,!1));const Te=new nt(new en(.026,10,8),Tt);Te.position.set(0,.46,.285),Ft(Te,.007),$t.add(Te);const Et=[new ft(.001,0),new ft(.085,.01),new ft(.095,.08),new ft(.065,.16),new ft(.038,.21),new ft(.045,.24)],ie=new nt(new mr(Et,12),ri);ie.position.set(0,.65,-.04),Ft(ie,.008),$t.add(ie);const le=new nt(new Nn(.11,.22,.23,14),new Ge({color:16769694}));le.position.set(0,.9,-.04),Ft(le,.009),$t.add(le),Ei(x,3.22,Z+1.05,-3.15,16760166,3.8,7.6,.08,"bedroom",2,le),w($t,0,.9,-.04,1.28);const Tn=new nt(new Nn(.042,.034,.072,10),bi);Tn.position.set(.17,.68,.14),Ft(Tn,.007),$t.add(Tn),Ds($t,.21,.03,.15,15919316,-.15,.665,.15,0,.18),M.add($t);const Be=new Gt;Be.position.set(2.85,Z,-3.86),_(Be,0,0,0,.78,.34,.48);for(const[xn,Rn]of[[-.5,-.14],[.5,-.14],[-.5,.14],[.5,.14]]){const Pn=new nt(new en(.06,10,8),tt);Pn.scale.set(1.1,.85,1.1),Pn.position.set(xn,.05,Rn),Ft(Pn,.009),Be.add(Pn)}Be.add(Xt(1.2,.88,.42,Pt,0,.54,0,.06,.022,.014)),Be.add(Xt(1.32,.075,.5,tt,0,1,0,.07,.02,.013));const vn=new nt(Ls(1.02,.09,.03),tt);vn.position.set(0,.09,.19),Ft(vn,.009),Be.add(vn);for(const xn of[.27,.51]){Be.add(Xt(1.02,.18,.038,Vt,0,xn,.21,.03,.012,.01,!1));for(const Rn of[-.26,.26]){const Pn=new nt(new en(.026,10,8),Tt);Pn.position.set(Rn,xn,.245),Ft(Pn,.007),Be.add(Pn)}}Be.add(Xt(1.04,.28,.06,tt,0,.77,.17,.02,.008,0,!1));const kn=[10108466,4943487,13079110,6061138,8211554,12085306,4152171,11032642];for(let xn=0;xn<8;xn++){const Rn=.19+xn*5%4*.018,Pn=xn===6?-.22:xn===2?.08:(xn%3-1)*.03;Ds(Be,.085,Rn,.18,kn[xn],-.4+xn*.112,.65+Rn/2,.13,Pn,0)}const Gn=[new ft(.001,0),new ft(.065,.01),new ft(.095,.08),new ft(.072,.16),new ft(.058,.2),new ft(.074,.23)],Cn=new nt(new mr(Gn,12),bi);Cn.position.set(.36,1.04,.02),Ft(Cn,.008),Be.add(Cn);for(const[xn,Rn,Pn,Fr]of[[.36,1.32,.02,5930568],[.3,1.36,.05,14854214],[.42,1.35,-.02,13193788],[.35,1.4,.04,15918276]]){const Is=new nt(new mi(.068,0),Ut(null,Fr,.9,0));Is.position.set(xn,Rn,Pn),Ft(Is,.007),Be.add(Is)}const Yn=new nt(new Nn(.06,.072,.04,10),Tt);Yn.position.set(-.36,1.06,.04),Ft(Yn,.007),Be.add(Yn);const un=new nt(new Nn(.052,.055,.13,10),new Ge({color:16766850}));un.position.set(-.36,1.14,.04),Ft(un,.007),Be.add(un);const ni=new nt(new Ji(.075,.065,10),Tt);ni.position.set(-.36,1.24,.04),Ft(ni,.007),Be.add(ni),x.add(Be);const Zn=new nt(new rn(2.05,1.28),_t);Zn.rotation.x=-Math.PI/2,Zn.position.set(4.15,Z+.018,-1.65),x.add(Zn);const oi=Xt(.56,.68,.045,tt,2.85,Z+1.66,-4.06,.04,.01,.01,!1);oi.rotation.z=-.02,x.add(oi);const Iu=at(.45,.56,.03,mt,2.85,Z+1.66,-4.045,!1,!1,!1);Iu.rotation.z=-.02,x.add(Iu)}for(const ut of z)M.add(ut);x.add(M),W&&qe.registerBedSurface({id:"bed",tier:P,mattressMesh:W,backMeshes:z,frontMeshes:H,headSide:s?"left":"right"})}function gu(x,P){const M=new Gt;M.position.set(1.35,Z,-3.45),_(M,0,0,0,.82,.48,.46);for(const[q,J]of[[-.56,-.25],[.56,-.25],[-.56,.25],[.56,.25]]){const G=new nt(nr(.71,.038,!1),tt);G.position.set(q,0,J),G.rotation.z=q>0?.04:-.04,G.rotation.x=J>0?-.035:.035,G.castShadow=!0,Ft(G,.01),M.add(G)}M.add(Xt(1.22,.14,.56,P===2?wt:Pt,0,.64,0,.05,.016,.012));const z=new nt(Ls(1.06,.11,.028),tt);z.position.set(0,.55,.26),Ft(z,.009),M.add(z),M.add(Xt(.46,.11,.032,P===2?Vt:Jt,0,.64,.285,.02,.008,.008,!1));const H=new nt(new en(.022,8,6),Tt);H.position.set(0,.64,.315),Ft(H,.006),M.add(H);const W=Xt(1.4,.075,.72,P===2?Pt:tt,0,.745,0,.075,.02,.013);W.userData.station="radio",An.push(W),M.add(W);const ut=(q,J,G,$)=>{const Mt=new ua({map:n.glowHalo,color:16761962,transparent:!1,opacity:.16,depthWrite:!1,depthTest:!0,blending:ea}),vt=new yo(Mt);return vt.position.set(q,J,G),vt.scale.set($,$*.7,1),vt.renderOrder=32,T.push(vt),vt},bt=q=>{const J=new Gt;J.position.set(0,0,q);const G=new nt(new Nn(.21,.2,.055,14),Pt);G.position.set(0,.42,0),G.castShadow=!0,Ft(G,.01),J.add(G);for(let $=0;$<3;$++){const Mt=$/3*Math.PI*2+.3,vt=new nt(nr(.42,.024,!1),tt);vt.position.set(Math.cos(Mt)*.13,0,Math.sin(Mt)*.13),vt.rotation.z=-Math.cos(Mt)*.12,vt.rotation.x=Math.sin(Mt)*.12,Ft(vt,.007),J.add(vt)}return{group:J,seatMesh:G}};if(P===1){const q=Xt(.44,.26,.25,ze,-.2,.9,-.06,.05,.018,.011);q.rotation.y=.06,q.userData.station="radio",An.push(q),M.add(q);const J=new Ge({color:16762472});A.push(J);const G=Xt(.18,.085,.025,J,-.2,.92,.07,.02,.005,.006,!1);G.rotation.y=.06,M.add(G),M.add(ut(-.2,.92,.088,.24));for(const kt of[-.33,-.07]){const $t=new nt(new Nn(.024,.024,.03,10),Tt);$t.rotation.x=Math.PI/2,$t.position.set(kt,.84,.075),Ft($t,.006),M.add($t)}const $=gt(.007,.011,.56,6,L,-.38,1.24,-.1,!1);$.rotation.z=.16,M.add($),Ds(M,.26,.035,.22,15260868,.3,.8,.06,0,.12),Ds(M,.22,.03,.18,11031101,.32,.832,.04,0,-.15);const Mt=new nt(new Nn(.042,.036,.078,10),ri);Mt.position.set(.52,.82,-.1),Ft(Mt,.007),M.add(Mt),x.add(M);const vt=bt(.46);vt.group.position.set(1.35,Z,-3.45+.46),vt.seatMesh.userData.station="radio",An.push(vt.seatMesh),x.add(vt.group),ec.push(vt.group);const Dt=bt(.5);Dt.group.position.set(1.35,Z,-3.45+.5),Dt.group.visible=!1,x.add(Dt.group),nc.push(Dt.group),qe.registerSeatSurface({id:"radio",tier:1,seatFacing:"north",seatMesh:Dt.seatMesh,backMeshes:[],tableTopMeshes:[M],tableCenter:{x:1.15,z:-3.51},defaultHipOffset:.46,zBias:-.02})}else{const q=new nt(Dp(.54,.38,.26),tt);q.position.set(-.22,.96,-.08),q.rotation.y=.05,q.castShadow=!0,q.userData.station="radio",An.push(q),Ft(q,.012),M.add(q);const J=new Ge({color:16764011});A.push(J);const G=Xt(.3,.13,.02,Ut(n.knittedThrow,14205851,.95,0),-.22,1.07,.058,.055,.006,.006,!1);G.rotation.y=.05,M.add(G);const $=Xt(.24,.085,.028,J,-.22,.94,.062,.025,.006,.006,!1);$.rotation.y=.05,$.userData.station="radio",An.push($),M.add($),M.add(ut(-.22,.94,.082,.28));for(const $t of[-.36,-.08]){const Pe=new nt(new Nn(.028,.028,.032,10),Tt);Pe.rotation.x=Math.PI/2,Pe.position.set($t,.87,.07),Ft(Pe,.006),M.add(Pe)}const Mt=gt(.008,.012,.72,6,L,-.44,1.4,-.14,!1);Mt.rotation.z=.14,M.add(Mt),Ds(M,.36,.032,.26,15919058,.3,.8,.06,0,-.08);const vt=new nt(new Nn(.03,.04,.062,10),Tt);vt.position.set(.54,.81,-.08),Ft(vt,.007),M.add(vt),x.add(M);const Dt=Ki(x,1.35,Z,-2.89,Math.PI);Dt.seatMesh.userData.station="radio",An.push(Dt.seatMesh),ec.push(Dt.group);const kt=Ki(x,1.35,Z,-2.85,Math.PI);kt.group.visible=!1,nc.push(kt.group),qe.registerSeatSurface({id:"radio",tier:2,seatFacing:"north",seatMesh:kt.seatMesh,backMeshes:kt.backMeshes,tableTopMeshes:[M],tableCenter:{x:1.13,z:-3.53},defaultHipOffset:.46,zBias:-.02})}}function oc(x,P,M,z){const H=new Gt;H.position.set(P,M,z),H.add(at(.56,.44,.48,te,0,.22,0));const W=at(.42,.34,.4,zt,.46,.17,.18);W.rotation.y=.35,H.add(W);const ut=gt(.09,.09,.85,10,_e,-.34,.38,-.12);ut.rotation.z=.28,H.add(ut),x.add(H)}function Ai(x,P,M,z,H){const W=new Gt;W.position.set(P,0,M),W.add(gt(.24,.3,.16,8,Lt,0,.08,0)),W.add(at(.18,2.55,.18,zt,0,1.4,0));const ut=at(.12,.85,.12,Zt,.32,.48,0);ut.rotation.z=.68,W.add(ut);const bt=new nt(new Ji(.17,.16,4),zt);bt.position.set(0,2.75,0),W.add(bt),W.add(at(.76,.055,.055,L,-.38,2.46,0));const q=new nt(new Fn(.22,.022,6,14,Math.PI*.85),L);q.position.set(-.24,2.24,0),q.rotation.z=.15,W.add(q);const J=-.68;W.add(gt(.015,.015,.16,6,L,J,2.36,0,!1));const G=new nt(new Ji(.23,.18,4),Ht);G.position.set(J,2.24,0),W.add(G);const $=gt(.16,.12,.32,4,new Ge({color:16765562}),J,2.02,0,!1);$.rotation.y=Math.PI/4,W.add($);const Mt=gt(.14,.09,.08,4,L,J,1.84,0,!1);if(Mt.rotation.y=Math.PI/4,W.add(Mt),z){W.add(at(.78,.3,.44,di,-.38,.15,.24));const vt=Ut(null,4943420,.94,0),Dt=Ut(null,13187890,.88,0);for(const[kt,$t]of[[-.6,.24],[-.38,.22],[-.16,.26],[-.48,.34],[-.26,.16]]){const Pe=new nt(new mi(.14,1),vt);Pe.position.set(kt,.34,$t),W.add(Pe);const Te=new nt(new mi(.075,0),Dt);Te.position.set(kt,.46,$t),W.add(Te)}}x.add(W),Ei(x,P-.68,2.02,M,16757324,z?4.8:2.8,z?10:7,.22,"yard",H,$)}function _u(x,P,M){const z=new Gt;z.position.set(P,0,M),_(z,0,0,0,1.15,1.05,.52);const H=gt(.86,.92,.92,14,Nt,0,.46,0);H.userData.station="well",Sn.push(H),z.add(H),z.add(gt(.94,.94,.12,14,Lt,0,.95,0)),z.add(gt(.72,.72,.06,12,Ut(null,2504770,.35,.05),0,.98,0,!1));for(const J of[-.74,.74])z.add(at(.12,1.48,.12,zt,J,1.66,0));const W=at(1.88,.08,.98,pt,0,2.52,-.38);W.rotation.x=-.62,z.add(W);const ut=at(1.88,.08,.98,pt,0,2.52,.38);ut.rotation.x=.62,z.add(ut);const bt=gt(.06,.06,1.48,10,Zt,0,1.72,0);bt.rotation.z=Math.PI/2,z.add(bt),z.add(gt(.014,.014,.46,6,te,0,1.46,0,!1));const q=gt(.18,.14,.28,10,Zt,0,1.18,0);q.userData.station="well",Sn.push(q),U.push({mesh:q,baseY:1.18}),z.add(q),x.add(z)}function vu(x,P,M){const z=new Gt;z.position.set(P,0,M),z.add(at(.62,.46,.52,Zt,0,.23,0));const H=at(.5,.38,.46,te,-.45,.19,.32);H.rotation.y=.38,z.add(H);const W=new nt(new en(.28,10,8),Ut(null,11046760,.96,0));W.scale.set(.95,1.15,.95),W.position.set(.45,.28,.24),W.castShadow=!0,z.add(W),z.add(gt(.14,.16,.52,12,jt,.78,.26,-.1)),z.add(gt(.09,.12,.14,10,jt,.78,.58,-.1)),x.add(z)}{const x=we.kitchen[0];Q(x,"./sprites/props/window-base.webp",-3.55,Z+1.48,-4.06,1.18,1.38,0),Ql(x,0),tc(x,0),ic(x,0),oc(x,-5.25,Z,.95)}{const x=we.kitchen[1];Q(x,"./sprites/props/window-base.webp",-3.55,Z+1.48,-4.06,1.18,1.38,0),Ql(x,1),tc(x,1),ic(x,1)}{const x=we.kitchen[2];Q(x,"./sprites/props/window-t2.webp",-3.55,Z+1.48,-4.06,1.24,1.44,0),Ql(x,2),tc(x,2),ic(x,2),x.add(at(.05,.05,1.35,L,-6.34,Z+1.65,-2.55,!1));for(let M=0;M<3;M++){const z=-2.95+M*.4,H=gt(.14-M*.015,.14-M*.015,.03,12,Ht,-6.3,Z+1.38,z,!1);H.rotation.z=Math.PI/2,x.add(H),x.add(at(.03,.22,.03,L,-6.3,Z+1.54,z,!1))}for(const[M,z]of[[-5.75,-4.04],[-5.45,-4.04]]){const H=new nt(new Ji(.09,.34,7),ze);H.position.set(M,Z+1.72,z),x.add(H)}x.add(at(.24,.05,.95,Zt,-6.24,Z+1.15,-2.6)),[13191736,14393404,6061128,4943490].forEach((M,z)=>{x.add(gt(.045,.048,.13,8,Ut(null,M,.5,.05),-6.24,Z+1.24,-2.9+z*.2,!1))}),x.add(at(.56,.68,.04,mt,-1.05,Z+1.62,-4.06,!0,!1,!1)),x.add(gt(.11,.13,.06,12,ri,-1.15,Z+.03,-2.75,!1)),x.add(gt(.11,.13,.06,12,bi,-.88,Z+.03,-2.68,!1)),x.add(at(.45,.02,.85,te,-6.05,Z+.015,-.8,!1))}ls.position.set(.55,Z+.48,-.14),ls.add(at(.38,.22,.28,S,-.14,.11,0)),ls.add(at(.4,.04,.3,zt,-.14,.23,0));const kr=new Gt;kr.position.set(.24,0,.02),kr.rotation.y=-.35,kr.add(at(.22,.24,.2,Ae,0,.12,0));const xu=at(.2,.03,.26,zt,-.07,.27,0);xu.rotation.z=.58,kr.add(xu);const yu=at(.2,.03,.26,zt,.07,.27,0);yu.rotation.z=-.58,kr.add(yu),ls.add(kr),ls.visible=!1,o.add(ls);function Ip(x){ls.visible=x}ko.position.set(5.35,Z+.895,.8),o.add(ko);const Ur={wood:new Gt,electronics:new Gt,textile:new Gt,items:new Gt};for(const x of Object.values(Ur))x.visible=!1,ko.add(x);const Mu=Ut(n.woodFurniture,14728582,.9,0),kp=Ut(null,3107653,.7,.05),ac=Ut(null,13073221,.5,.35),Su=Ut(null,9321266,.98,0),Up=Ut(null,14206880,.98,0),Np=Ut(null,15853256,.9,0),Fp=Ut(null,8014376,.9,0),zp=Ut(null,9276036,.95,0),Bp=new Ge({color:16762990}),Op=new Ge({color:16751164});{const x=Ur.wood;x.add(at(.34,.035,.9,Mu,-.22,.018,-.05)),x.add(at(.3,.035,.82,te,-.2,.053,-.02)),x.add(at(.26,.035,.7,Mu,-.18,.088,0));const P=gt(.016,.018,.34,6,Zt,.2,.02,.42,!1);P.rotation.x=Math.PI/2,x.add(P),x.add(at(.06,.05,.16,L,.2,.025,.6,!1)),x.add(at(.1,.018,.5,jt,.22,.012,-.42,!1)),x.add(at(.09,.04,.13,zt,.22,.022,-.7,!1))}{const x=Ur.electronics;x.add(at(.42,.02,.34,kp,-.12,.01,.02));for(const[H,W]of[[-.22,-.06],[-.08,.08],[0,-.04],[-.16,.1]])x.add(at(.05,.035,.04,L,H,.035,W,!1));x.add(gt(.035,.035,.06,10,ac,-.02,.04,.12,!1)),x.add(at(.2,.12,.16,Zt,.26,.06,-.36)),x.add(gt(.045,.045,.02,12,Tt,.26,.125,-.36,!1));const P=new nt(new Fn(.06,.018,6,14),ac);P.rotation.x=Math.PI/2,P.position.set(.24,.02,.3),x.add(P);const M=gt(.018,.022,.3,8,jt,.2,.025,.02,!1);M.rotation.x=Math.PI/2,M.rotation.z=.5,x.add(M);const z=gt(.006,.012,.08,6,Op,.1,.025,-.12,!1);z.rotation.x=Math.PI/2,z.rotation.z=.5,x.add(z);for(const[H,W,ut]of[[-.3,.3,11549230],[-.26,.36,2899536],[-.2,.32,13937722]]){const bt=gt(.008,.008,.22,5,Ut(null,ut,.8,0),H,.012,W,!1);bt.rotation.x=Math.PI/2,bt.rotation.z=H*3,x.add(bt)}}{const x=Ur.textile;x.add(at(.46,.04,.4,Su,-.14,.02,-.02)),x.add(at(.42,.035,.36,Su,-.13,.057,-.01)),x.add(at(.36,.03,.3,Up,-.12,.09,0)),x.add(gt(.05,.05,.12,12,Np,.24,.06,.32,!1)),x.add(gt(.065,.065,.012,12,Zt,.24,.006,.32,!1)),x.add(gt(.065,.065,.012,12,Zt,.24,.12,.32,!1)),x.add(gt(.045,.045,.1,12,ac,.26,.05,-.36,!1));const P=at(.025,.008,.22,jt,.2,.008,-.02,!1);P.rotation.y=.25,x.add(P);const M=at(.025,.008,.22,jt,.24,.008,-.02,!1);M.rotation.y=-.25,x.add(M)}{const x=Ur.items;x.add(gt(.085,.1,.03,10,Tt,-.12,.015,0,!1)),x.add(gt(.07,.07,.16,10,Bp,-.12,.11,0,!1)),x.add(gt(.05,.09,.05,10,Tt,-.12,.215,0,!1));const P=new nt(new Fn(.06,.008,5,12,Math.PI),Tt);P.position.set(-.12,.24,0),x.add(P);for(const[z,H]of[[.36,.2],[.46,-.35]]){const W=at(.5,.012,.06,Fp,.12,.008,z,!1);W.rotation.y=H,x.add(W)}x.add(at(.12,.035,.3,zp,.22,.018,-.34,!1));const M=at(.035,.01,.26,jt,.22,.04,-.36,!1);M.rotation.y=.15,x.add(M),x.add(at(.03,.025,.1,zt,.25,.04,-.2,!1))}const ir=new Gt;ir.visible=!1,o.add(ir);const Hp=Ut(n.woodFurniture,15123594,.92,0);Ut(null,14135930,.96,0);function Nr(x,P,M,z,H=1){const W=new nt(new Fn(.038*H,.011*H,5,8,Math.PI*1.45),Hp);W.rotation.x=Math.PI/2,W.rotation.z=z,W.position.set(x,P,M),ir.add(W)}Nr(4.98,Z+.905,1.55,.5,1.05),Nr(5.08,Z+.905,1.42,1.7,.85),Nr(4.9,Z+.905,1.68,2.4,.75),Nr(4.42,Z+.028,1.22,.3,1.1),Nr(4.28,Z+.028,.98,1.4,.9),Nr(4.52,Z+.028,1.42,2.2,.8);const lc=new nt(new Ol(.16,12),new Ge({color:14267772,transparent:!0,opacity:.38,depthWrite:!1}));lc.rotation.x=-Math.PI/2,lc.position.set(4.4,Z+.022,1.18),ir.add(lc);const cc=new nt(new Ol(.11,12),new Ge({color:14729354,transparent:!0,opacity:.34,depthWrite:!1}));cc.rotation.x=-Math.PI/2,cc.position.set(5,Z+.898,1.52),ir.add(cc);let bu=!1,wu=!1;function Gp(x){bu=x,x?(wu=!0,ir.visible=!0):wu&&(ir.visible=!0)}function Vp(x,P){for(const[M,z]of Object.entries(Ur))z.visible=P&&M===x}const ji=new Map,sr=new B,La=new se;ji.set("workbench",{id:"workbench",state:null,apply(){this.state=null;for(const x of fu)x.visible=!0},update(){}});let dc=!1;const Uo=[];function hc(){for(const x of Uo){const P=ji.get(x.seatId),M=!!(P!=null&&P.state)&&P.state.occupant===x.occupant;x.sprite.group.visible=M&&!dc}}function Wp(x){dc!==x&&(dc=x,hc())}function Xp(){const x={};for(const P of Uo){const M=ji.get(P.seatId);M!=null&&M.state&&M.state.occupant===P.occupant&&(P.sprite.group.getWorldPosition(sr),x[P.occupant]={x:sr.x,z:sr.z})}return x}function Da(x,P,M,z=0,H=!1){const W=new Gt;W.visible=!1,o.add(W);const ut=H?"./sprites/player-eat-back-strip.webp":"./sprites/player-eat-strip.webp",bt=H?"./sprites/erik-eat-back-strip.webp":"./sprites/erik-eat-strip.webp",q=new ho(t,{eat:{url:ut,frames:4,fps:3.6}},"eat",1.88,n.contactShadow,.54);q.group.visible=!1,W.add(q.group);const J=new ho(t,{eat:{url:bt,frames:4,fps:3.8}},"eat",1.92,n.contactShadow,.54);J.group.visible=!1,W.add(J.group),Uo.push({seatId:x,occupant:"player",sprite:q}),Uo.push({seatId:x,occupant:"erik",sprite:J});const G=$=>{const Mt=qe.getSeat(x);if(Mt){if(!$){Ri(Mt,q,!1),Ri(Mt,J,!1);return}if(H){$.occupant==="player"?(Ri(Mt,J,!1),Ri(Mt,q,!0,{hipOffset:.46,extraZ:-.02})):(Ri(Mt,q,!1),Ri(Mt,J,!0,{hipOffset:.62,extraZ:-.02}));return}$.occupant==="player"?(Ri(Mt,J,!1),Ri(Mt,q,!0,{hipOffset:.465,extraTuckX:.04,extraZ:.1})):(Ri(Mt,q,!1),Ri(Mt,J,!0,{hipOffset:.625,extraTuckX:.02,backrestRevealX:.12,extraZ:0}))}};ji.set(x,{id:x,state:null,apply($){const Mt=Ca>=z,vt=Mt&&$!==null;for(const Dt of P)Dt.visible=Mt&&!vt;for(const Dt of M)Dt.visible=vt;if(W.visible=vt,!vt||!$){q.group.visible=!1,J.group.visible=!1,G(null);return}$.occupant==="player"?(q.group.visible=!0,J.group.visible=!1,q.setAnim("eat")):(q.group.visible=!1,J.group.visible=!0,J.setAnim("eat")),G($),hc()},update($,Mt,vt){if(!this.state||Ca<z)return;const Dt=this.state.occupant==="player"?q:J;Dt.group.getWorldPosition(sr);const kt=vt(sr,La);Dt.setLighting(La,kt,$),Dt.update($,Mt)}})}Da("table_seat_left",eu,nu,0,!1),Da("table_seat_right",iu,su,0,!1),Da("table_seat_front_left",ru,ou,1,!0),Da("table_seat_front_right",au,lu,2,!0);{const x=new Gt;x.visible=!1,o.add(x);const P=new ho(t,{radio:{url:"./sprites/player-radio-strip.webp",frames:4,fps:4}},"radio",1.88,n.contactShadow,.54);P.group.visible=!1,x.add(P.group),Uo.push({seatId:"radio",occupant:"player",sprite:P});const M=z=>{const H=qe.getSeat("radio");if(H){if(!z){Ri(H,P,!1);return}Ri(H,P,!0,{hipOffset:.46,extraZ:-.02})}};ji.set("radio",{id:"radio",state:null,apply(z){const H=z!==null;for(const W of ec)W.visible=!H;for(const W of nc)W.visible=H;if(x.visible=H,!H||!z){P.group.visible=!1,M(null);return}P.group.visible=!0,P.setAnim("radio"),M(z),hc()},update(z,H,W){if(!this.state)return;P.group.getWorldPosition(sr);const ut=W(sr,La);P.setLighting(La,ut,z),P.update(z,H)}})}function qp(x){Ca=Math.max(0,Math.min(2,Math.round(x)));for(const P of["table_seat_front_left","table_seat_front_right"]){const M=ji.get(P);M&&M.apply(M.state)}}function Yp(){return Ca}function Zp(x,P){return x===P?!0:!x||!P?!1:x.occupant===P.occupant&&(x.variant??"")===(P.variant??"")}function $p(x,P){const M=x==="table_seat"?"table_seat_left":x,z=ji.get(M);z&&(Zp(z.state,P)||(z.state=P?{occupant:P.occupant,variant:P.variant}:null,z.apply(z.state)))}function Kp(){const x={};for(const[P,M]of ji.entries())x[P]=M.state?{occupant:M.state.occupant,variant:M.state.variant}:null;return x}function jp(x,P,M){for(const z of ji.values())z.state&&z.update(x,P,M)}{const x=we.workshop[0];sc(x,0),oc(x,.65,Z,1.1)}{const x=we.workshop[1];sc(x,1),pu(x,1)}{const x=we.workshop[2];sc(x,2),pu(x,2)}{const x=we.bedroom[0];Q(x,"./sprites/props/window-base.webp",1.3,Z+1.48,-4.06,1.16,1.36,0),Q(x,"./sprites/props/window-base.webp",4.6,Z+1.48,-4.06,1.16,1.36,0),Q(x,"./sprites/props/window-base.webp",6.36,Z+1.38,-2.3,1.08,1.28,-Math.PI/2),rc(x,0),oc(x,.75,Z,-3.3)}{const x=we.bedroom[1];Q(x,"./sprites/props/window-base.webp",1.3,Z+1.48,-4.06,1.16,1.36,0),Q(x,"./sprites/props/window-base.webp",4.6,Z+1.48,-4.06,1.16,1.36,0),Q(x,"./sprites/props/window-base.webp",6.36,Z+1.38,-2.3,1.08,1.28,-Math.PI/2),rc(x,1),gu(x,1);const P=new nt(new rn(1.38,.86),mn);P.rotation.x=-Math.PI/2,P.rotation.z=.04,P.position.set(2.65,Z+.017,-2.28),P.receiveShadow=!0,x.add(P);for(const[J,G]of[[3.14,.28],[3.34,.14]]){const $=new nt(new en(.075,10,8),ri);$.scale.set(1.5,.45,.82),$.position.set(J,Z+.036,-2),$.rotation.y=G,$.castShadow=!0,Ft($,.007),x.add($)}const M=new Gt;M.position.set(2.95,Z+1.4,-4),M.add(Xt(.96,.055,.22,Pt,0,0,0,.03,.012,.01));for(const J of[-.34,.34]){const G=new nt(Ls(.12,.16,.14),tt);G.rotation.y=Math.PI/2,G.position.set(J,-.1,-.02),Ft(G,.008),M.add(G)}const z=[10108466,4943487,13079110,6061138,8737643];for(let J=0;J<5;J++){const G=.2+J%3*.025,$=J===4?-.24:J===0?.06:0;Ds(M,.058,G,.15,z[J],-.32+J*.072,.028+G/2,0,$,0)}const H=new nt(new Nn(.042,.046,.11,10),tr);H.position.set(.16,.082,0),Ft(H,.006),M.add(H);const W=new nt(new mi(.055,0),Ut(null,14195778,.9,0));W.position.set(.16,.17,0),Ft(W,.006),M.add(W);const ut=new nt(new Nn(.032,.036,.11,10),Y);ut.position.set(.32,.082,.02),Ft(ut,.006),M.add(ut),x.add(M);const bt=Xt(.4,.34,.038,tt,2.95,Z+1.88,-4.07,.03,.01,.009,!1);bt.rotation.z=.035,x.add(bt);const q=at(.31,.25,.032,mt,2.95,Z+1.88,-4.056,!1,!1,!1);q.rotation.z=.035,x.add(q)}{const x=we.bedroom[2];Q(x,"./sprites/props/window-t2.webp",1.3,Z+1.48,-4.06,1.22,1.42,0),Q(x,"./sprites/props/window-t2.webp",4.6,Z+1.48,-4.06,1.22,1.42,0),Q(x,"./sprites/props/window-t2.webp",6.36,Z+1.38,-2.3,1.12,1.32,-Math.PI/2),rc(x,2),gu(x,2)}if(qy(e,we,Z,{woodMat:Zt,darkWoodMat:zt,copperMat:Ht}),oM(e,we,Z,{woodMat:Zt,ironMat:L}),e==="hus_radhus")aM(o,we,{woodMat:Zt,darkWoodMat:zt,roofMat:pt,ironMat:L},Sn,_n),Ai(we.yard[1],1.6,4.9,!1,1),Ai(we.yard[2],1.6,4.9,!0,2);else if(e==="hus_villa"){lM(o,we,{woodMat:Zt,darkWoodMat:zt,roofMat:pt,ironMat:L,mossyStoneMat:Nt,stoneMat:Lt},Sn,_n,d),Ai(we.yard[1],-1.15,5.2,!1,1),Ai(we.yard[2],-1.15,5.2,!0,2);for(const[x,P,M]of[[-2.85,3.5,.4],[-2.55,4.5,.38],[-2.75,5.5,.42]])we.yard[2].add(gt(M,M*1.05,.05,9,Nt,x,.025,P,!1))}else if(e==="hus_sommarstuga"){cM(o,we,{woodMat:Zt,darkWoodMat:zt,roofMat:pt,ironMat:L,mossyStoneMat:Nt,copperMat:Ht},Sn,_n),Ai(we.yard[1],.9,5.2,!1,1),Ai(we.yard[2],.9,5.2,!0,2);for(const[x,P,M]of[[2.85,4.5,.4],[2.5,5.5,.38],[2.75,6.5,.42]])we.yard[2].add(gt(M,M*1.05,.05,9,Nt,x,.025,P,!1))}else if(e==="bondgard_sjo"){Zy(o,we,{woodMat:Zt,darkWoodMat:zt,mossyStoneMat:Nt,ironMat:L,copperMat:Ht,roofMat:pt,stoneMat:Lt},Sn,_n,U,d),Ai(we.yard[1],-1.15,5.2,!1,1),Ai(we.yard[2],-1.15,5.2,!0,2);for(const[x,P,M]of[[-2.85,3.5,.42],[-2.45,4.5,.38],[-2.75,5.5,.44],[-2.25,6.5,.4]])we.yard[2].add(gt(M,M*1.05,.05,9,Nt,x,.025,P,!1))}else if(e==="bondgard_hast"){$y(o,we,{woodMat:Zt,darkWoodMat:zt,roofMat:pt},d);{const x=we.yard[1];Ai(x,1.15,5.2,!1,1);const P=at(1.5,.85,.95,Lt,-9.8,.425,-2);P.userData.station="utekok",_n.push(P),x.add(P),x.add(gt(.11,.12,1.5,10,L,-10.1,1.55,-2.2))}{const x=we.yard[2];Ai(x,1.15,5.2,!0,2),_u(x,-9.4,4.6),vu(x,-3.4,5.3);const P=at(2.1,.95,1.35,Nt,-9.8,.475,-2);P.userData.station="utekok",_n.push(P),x.add(P),x.add(gt(.24,.2,.3,12,Ht,-9.3,1.1,-2));for(const[z,H]of[[-11,-3.1],[-8.5,-3.1],[-11,-.9],[-8.5,-.9]])x.add(at(.14,2.35,.14,zt,z,1.175,H));const M=at(3,.16,2.8,pt,-9.75,2.4,-2);M.rotation.z=.06,x.add(M),x.add(gt(.13,.14,1.2,10,L,-10.1,2.95,-2.2)),x.add(at(2,1.6,1.5,zt,-9,.8,-5)),x.add(at(2.3,.15,1.8,pt,-9,1.68,-5));for(const[z,H,W]of[[2.85,3.5,.42],[2.45,4.5,.38],[2.75,5.5,.44],[2.25,6.5,.4]])x.add(gt(W,W*1.05,.05,9,Nt,z,.025,H,!1))}}else{{const x=we.yard[1];Ai(x,1.15,5.2,!1,1),x.add(at(1.5,.08,.42,Zt,.5,.44,2.72)),x.add(at(.12,.44,.36,zt,-.1,.22,2.72)),x.add(at(.12,.44,.36,zt,1.1,.22,2.72));const P=at(1.5,.85,.95,Lt,-9.8,.425,-2);P.userData.station="utekok",_n.push(P),x.add(P),x.add(gt(.11,.12,1.5,10,L,-10.1,1.55,-2.2)),x.add(at(1.6,1.25,1.4,Yt,9.6,.625,-1.8));const M=new nt(new Ji(1.42,.78,4),pt);M.rotation.y=Math.PI/4,M.position.set(9.6,1.62,-1.8),M.castShadow=!0,x.add(M),Ue(x,8.2,-.4,0,!1,.92),Ue(x,9.3,.1,1,!0,.88),Ue(x,10.2,-.6,2,!1,.86),x.add(at(2.1,.35,1.05,zt,8.8,.175,4.4)),x.add(at(1.9,.37,.88,Ut(null,4930348,.96,0),8.8,.18,4.4,!1))}{const x=we.yard[2];Ai(x,1.15,5.2,!0,2),_u(x,-9.4,4.6),vu(x,-3.4,5.3),x.add(at(1.6,.08,.45,Zt,.5,.46,2.75)),x.add(at(1.6,.42,.08,Zt,.5,.72,2.55)),x.add(at(.12,.46,.38,zt,-.15,.23,2.75)),x.add(at(.12,.46,.38,zt,1.15,.23,2.75));const P=at(2.1,.95,1.35,Nt,-9.8,.475,-2);P.userData.station="utekok",_n.push(P),x.add(P),a(x,-9.3,1.28,-2,4,.08,1.1,!1,"utekok"),a(x,-10.1,3.6,-2.2,5,.16,2.2,!0,"utekok"),w(x,-9.8,.55,-1.25,1.3);const M=at(.45,.25,.05,new Ge({color:16749112}),-9.8,.5,-1.31,!1,!1,!1);x.add(M),Ei(x,-9.8,1.1,-1.2,16747318,3.6,7.6,.42,"yard",2,M),x.add(gt(.24,.2,.3,12,Ht,-9.3,1.1,-2));for(const[q,J]of[[-11,-3.1],[-8.5,-3.1],[-11,-.9],[-8.5,-.9]])x.add(at(.14,2.35,.14,zt,q,1.175,J));const z=at(3,.16,2.8,pt,-9.75,2.4,-2);z.rotation.z=.06,x.add(z),x.add(gt(.13,.14,1.2,10,L,-10.1,2.95,-2.2)),x.add(at(2,1.6,1.5,zt,-9,.8,-5)),x.add(at(2.3,.15,1.8,pt,-9,1.68,-5)),x.add(at(2.2,1.45,1.75,Yt,9.6,.725,-2));const H=new nt(new Ji(1.9,.92,4),pt);H.rotation.y=Math.PI/4,H.position.set(9.6,1.9,-2),H.castShadow=!0,x.add(H);const W=at(.45,.08,.9,Zt,9.6,.25,-.82);W.rotation.x=.45,x.add(W),Ue(x,7.8,-.5,0,!1,.96),Ue(x,9.1,.2,1,!0,.9),Ue(x,10.6,.5,2,!1,.92),Ue(x,8.7,.95,3,!0,.86);for(const[q,J]of[[8.8,3.6],[9.4,5.4]]){x.add(at(2.3,.4,1.15,zt,q,.2,J)),x.add(at(2.1,.42,.98,Ut(null,4930348,.96,0),q,.21,J,!1));for(let G=-1;G<=1;G++){const $=new nt(new mi(.24,0),Ut(null,6061128,.92,0));$.position.set(q+G*.65,.52,J),$.scale.set(1.1,.78,1),x.add($)}}for(const q of[7.8,9.8])x.add(at(.08,1.4,.08,Zt,q,.7,2.95));x.add(at(2.1,.06,.06,Zt,8.8,1.32,2.95)),x.add(gt(.14,.16,.34,12,jt,7.2,.17,4.1));const ut=gt(.02,.035,.32,8,jt,7.42,.25,4.1,!1);ut.rotation.z=-.8,x.add(ut);for(const[q,J,G]of[[2.85,3.5,.42],[2.45,4.5,.38],[2.75,5.5,.44],[2.25,6.5,.4]])x.add(gt(G,G*1.05,.05,9,Nt,q,.025,J,!1));const bt=[15123277,13193796,15262416,9282768];for(const[q,J,G]of[[-5.6,3.2,0],[-4.9,3.5,1],[5.8,3.3,2],[6.4,3.1,0],[7.3,2.6,3],[-7.2,1.8,0]]){const $=new nt(new mi(.15,0),ze);$.position.set(q,.08,J),$.scale.set(1.2,.65,1.2),x.add($);const Mt=new nt(new mi(.06,0),Ut(null,bt[G],.9,0));Mt.position.set(q,.17,J),x.add(Mt)}for(let q=0;q<3;q++)for(let J=0;J<5;J++){const G=gt(.055,.058,.48,8,st,-5.8+J*.13,.12+q*.11,2.55);G.rotation.x=Math.PI/2,x.add(G)}}Yy(we,{woodMat:Zt,darkWoodMat:zt,roofMat:pt,faluMat:Yt},d)}const No=new Gt;No.visible=!1,o.add(No);const Fo=new Gt;Fo.position.set(-7.5,.08,6);const Ia=new gr;Ia.moveTo(0,0);const Jp=8.4,Tu=.38;Ia.absarc(0,0,Jp,-Tu,Tu,!1),Ia.lineTo(0,0);const uc=new zh(Ia,18);uc.rotateX(-Math.PI/2);const Qp=new nt(uc,new Ge({color:15100482,transparent:!0,opacity:.24,side:Qn,depthWrite:!1}));Fo.add(Qp);const tm=new Q1(new Yl(uc),new Sa({color:16027752,transparent:!0,opacity:.75}));Fo.add(tm),No.add(Fo);const em=new Ge({color:6731992,transparent:!0,opacity:.55,side:Qn,depthWrite:!1});for(const[x,P]of[[-4.8,2.6],[.5,3.3],[6.8,2.8],[-7.2,-1.8]]){const M=new nt(new ba(.45,.62,18),em);M.rotation.x=-Math.PI/2,M.position.set(x,.09,P),No.add(M)}let Eu=!1;function Au(){if(!Eu)return;for(const M of gc){const z=qe.getSeat(M.id);if(z){M.standPos.x=z.standPos.x,M.standPos.z=M.id==="radio"?Math.max(z.standPos.z,-2.06):z.standPos.z,M.faceTarget.x=z.faceTarget.x,M.faceTarget.z=z.faceTarget.z;continue}const H=qe.getWorktop(M.id);H&&(M.standPos.x=H.standPos.x,M.standPos.z=H.standPos.z,M.faceTarget.x=H.faceTarget.x,M.faceTarget.z=H.faceTarget.z)}const x=qe.getWorktop("workbench");x&&ko.position.set(x.worktopCenter.x,x.worktopY+.005,x.worktopCenter.z);const P=qe.getWorktop("hall_storage");P&&ls.position.set(P.worktopCenter.x,P.worktopY,P.worktopCenter.z);for(const M of["table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right","radio"]){const z=ji.get(M);z!=null&&z.state&&z.apply(z.state)}}function zo(x,P){we[x].forEach((M,z)=>{M.visible=z===P}),x==="kitchen"?(hi.map=P===0?lt:P===1?r.kitchenWallT1??ht:r.kitchenWallT2??yt,hi.needsUpdate=!0,Po.map=P===0?et:r.kitchenFloorUpgraded??ct,Po.needsUpdate=!0,qe.setActiveTierForIds(["counter","stove","table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right"],P)):x==="bedroom"?(wi.map=P===0?lt:P===1?r.bedroomWallT1??n.bedroomWallT1:r.bedroomWallT2??dt,wi.needsUpdate=!0,Lo.map=P===0?et:ct,Lo.needsUpdate=!0,qe.setActiveTierForIds(["bed","radio"],P)):x==="workshop"&&($i.map=P===0?lt:P===1?r.workshopWallT1??n.workshopWallT1:r.workshopWallT2??Bt,$i.needsUpdate=!0,Ii.map=P===0?lt:P===1?n.hallWallT1:Kt,Ii.needsUpdate=!0,Do.map=P===0?et:ct,Do.needsUpdate=!0,qe.setActiveTierForIds(["workbench","hall_storage"],P)),o.updateMatrixWorld(!0),Au()}zo("kitchen",0),zo("workshop",0),zo("bedroom",0),zo("yard",0);function nm(x){xt.map=x?n.winterTerrain:n.summerTerrain,xt.needsUpdate=!0,Ct.map=x?n.snowFoliage:n.birchFoliage,Ct.needsUpdate=!0,it.map=x?n.snowSpruce:n.spruceFoliage,it.needsUpdate=!0,pt.map=x?n.snowRoof:n.roofShingle,pt.needsUpdate=!0,ot.color.setHex(x?14279656:r.hillSummerColor),K.map=x?D:Io,K.needsUpdate=!0}const ka=38,Ua=new Float32Array(ka*3),Cu=new Float32Array(ka);for(let x=0;x<ka;x++)Ua[x*3]=(Math.random()-.5)*11.5,Ua[x*3+1]=Z+.5+Math.random()*1.9,Ua[x*3+2]=-3.6+Math.random()*5.2,Cu[x]=Math.random()*Math.PI*2;const fc=new wn;fc.setAttribute("position",new li(Ua,3));const Ru=new Bl({color:16774096,size:.09,transparent:!0,opacity:.55,depthWrite:!1}),im=new Pl(fc,Ru);o.add(im);const Na=18,Fa=new Float32Array(Na*3),ds=new Float32Array(Na*3);for(let x=0;x<Na;x++)ds[x*3]=(Math.random()-.5)*18,ds[x*3+1]=.5+Math.random()*1.8,ds[x*3+2]=3+Math.random()*5.5,Fa[x*3]=ds[x*3],Fa[x*3+1]=ds[x*3+1],Fa[x*3+2]=ds[x*3+2];const pc=new wn;pc.setAttribute("position",new li(Fa,3));const Pu=new Bl({color:16770168,size:.16,transparent:!0,opacity:0,blending:ea,depthWrite:!1}),sm=new Pl(pc,Pu);o.add(sm);const Lu=new se,rm=new se(13124630),om=new se(16743726),am=new se(15232040),lm=new se(16753738),cm=new se(15119450),dm=new se(16773286);ui.position.set(cs,Z+.76,gn),ui.visible=!1;const Du=Ut(null,13136942,.75,0),hm=Ut(null,15918799,.72,.05),mc=new nt(new en(.145,12,10),ri);mc.scale.set(1,.72,1),mc.position.set(.08,.09,-.06),ui.add(mc),ui.add(gt(.11,.11,.03,12,Du,.08,.16,-.06,!1));for(const[x,P]of[[-.42,.02],[.42,.06]]){ui.add(gt(.115,.072,.08,12,hm,x,.042,P)),ui.add(gt(.095,.095,.018,12,Du,x,.076,P,!1));const M=at(.16,.016,.026,Zt,x+.08,.09,P+.05,!1);M.rotation.y=.45,M.rotation.z=.18,ui.add(M)}a(ui,-.42,.14,.02,3,.055,.62,!1,"served-meal"),a(ui,.08,.22,-.06,3,.062,.72,!1,"served-meal"),a(ui,.42,.14,.06,3,.052,.58,!1,"served-meal"),o.add(ui);function um(x){ui.visible=x}function fm(x){k=x}function pm(x){E=x,K.color.setRGB(1-x*.65,1-x*.62,1-x*.45),Lu.setRGB(1-x*.55,.98-x*.48,.95-x*.3);for(const P of u)P.mesh.material.color.copy(Lu);Ru.opacity=(1-x)*.52,Pu.opacity=x*.85;for(const P of b)P.material.opacity=x*.55}function mm(x,P){for(const G of u)G.mesh.quaternion.copy(P.quaternion),G.mesh.position.y=G.baseY+Math.max(0,Math.sin(x*4.2+G.phase))*.04;for(const G of d)G.update(x);for(const G of f)G.group.rotation.z=Math.sin(x*.9+G.phase)*.018,G.group.rotation.x=Math.cos(x*.7+G.phase)*.012;for(const G of m)G.group.rotation.z=Math.sin(x*1.3+G.phase)*.035;for(const G of h){if(G.zone!=="workshop"||!G.glowMesh)continue;const $=G.glowMesh.material;G.glowMesh.userData.baseGlow||(G.glowMesh.userData.baseGlow=$.color.clone(),G.glowMesh.userData.baseScale=G.glowMesh.scale.x);const Mt=G.glowMesh.userData.baseGlow,vt=G.glowMesh.userData.baseScale;if(bu){const Dt=.5+.5*Math.sin(x*3.4);$.color.copy(Mt).lerp(new se(1,.92,.62),.18+Dt*.28),G.glowMesh.scale.setScalar(vt*(1+Dt*.08))}else $.color.copy(Mt),G.glowMesh.scale.setScalar(vt)}const M=k.has("stove"),z=k.has("utekok"),H=k.has("radio"),W=k.has("well");N+=((M?1:0)-N)*.08,R+=((z?1:0)-R)*.08;const ut=.5+.5*Math.sin(x*4.2);y&&y.color.copy(rm).lerp(om,Math.min(1,N*.82+ut*.18)),g&&g.color.copy(am).lerp(lm,Math.min(1,N*.72+ut*.2));const bt=k.has("counter");for(const G of C)G.mesh.visible=!bt,G.mesh.position.y=G.baseY,G.mesh.rotation.z=0;for(const G of p)G.mesh.position.y=G.baseY+(N>.05?Math.abs(Math.sin(x*14))*.016*N:0);const q=H?.45+.55*(.5+.5*Math.sin(x*6.5)):.15;for(const G of A)G.color.copy(cm).lerp(dm,q);const J=H?.16+.1*(.5+.5*Math.sin(x*7.2)):.06;for(const G of T)G.material.opacity=J;for(const G of U){const $=G.baseY+(W?Math.sin(x*3.8)*.16:0);G.mesh.position.y+=($-G.mesh.position.y)*.12}for(const G of v){const $=G.tag==="base-stove"||G.tag==="t1-stove"||G.tag==="t2-stove"||G.tag==="stove-pot"?N:G.tag==="utekok"?R:0,Mt=G.tag==="served-meal"?.22:0,vt=(x*(G.speed+$*.1)+G.phase)%1;G.mesh.position.set(G.baseX+Math.sin(vt*Math.PI*2+G.phase*6)*.14*vt,G.baseY+vt*G.maxRise*(1+$*.25),G.baseZ+Math.cos(vt*Math.PI*2+G.phase*5)*.08*vt);const Dt=(.65+vt*1.35)*(1+$*.28);G.mesh.scale.setScalar(Dt),G.mesh.material.opacity=Math.sin(vt*Math.PI)*(G.baseOpacity+$*.18+Mt)}if(E<.95){const G=fc.attributes.position;for(let $=0;$<ka;$++)G.setY($,Z+.55+(Cu[$]+x*.08)%1.8);G.needsUpdate=!0}if(E>.05){const G=pc.attributes.position;for(let $=0;$<Na;$++)G.setXYZ($,ds[$*3]+Math.sin(x*.8+$*1.7)*.55,ds[$*3+1]+Math.sin(x*1.5+$*2.3)*.28,ds[$*3+2]+Math.cos(x*.7+$*1.3)*.45);G.needsUpdate=!0}}const gc=[{id:"counter",zone:"kitchen",minTier:0,label:"Kitchen Counter",actionLabel:()=>"Prepare Meal",activeToast:()=>"Chopping ingredients at the counter",coldMessage:"Kitchen counter",verb:"chop",icon:"chop",standPos:{x:-2.42,z:-2.28},faceTarget:{x:-2.05,z:-3.55},iconPos:{x:-2.15,y:2.45,z:-3.45},hitMeshes:In,occupantId:null},{id:"stove",zone:"kitchen",minTier:0,label:"Stove",actionLabel:()=>"Prepare Meal",activeToast:x=>x===0?"Cooking over the low stove embers":x===1?"Cooking at the hearth stove":"Cooking at the cozy stove",coldMessage:"Stove embers",verb:"cook",icon:"pot",standPos:{x:-4.22,z:-2.18},faceTarget:{x:-4.75,z:-3.45},iconPos:{x:-4.65,y:2.55,z:-3.35},hitMeshes:Ti,occupantId:null},{id:"table_serve",zone:"kitchen",minTier:0,label:"Kitchen Table",actionLabel:()=>"Serve Meal",activeToast:()=>"Meal served on the kitchen table!",coldMessage:"Kitchen table",verb:"warm",icon:"meal",standPos:{x:cs,z:gn-.98},faceTarget:{x:cs,z:gn},iconPos:{x:cs,y:2.15,z:gn},hitMeshes:Ps,occupantId:null},{id:"table_seat_left",zone:"kitchen",minTier:0,label:"Kitchen Chair (Left)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-4.46,z:gn},faceTarget:{x:cs,z:gn},iconPos:{x:-4.12,y:2.35,z:gn},hitMeshes:cu,occupantId:null},{id:"table_seat_right",zone:"kitchen",minTier:0,label:"Kitchen Chair (Right)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-2.24,z:gn},faceTarget:{x:cs,z:gn},iconPos:{x:-2.58,y:2.35,z:gn},hitMeshes:du,occupantId:null},{id:"table_seat_front_left",zone:"kitchen",minTier:0,label:"Kitchen Chair (Front Left)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Craft a chair at the workbench first",verb:"eat",icon:"meal",standPos:{x:-3.72,z:gn+1.18},faceTarget:{x:cs,z:gn},iconPos:{x:-3.72,y:2.35,z:gn+.84},hitMeshes:hu,occupantId:null},{id:"table_seat_front_right",zone:"kitchen",minTier:0,label:"Kitchen Chair (Front Right)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Craft a second chair at the workbench first",verb:"eat",icon:"meal",standPos:{x:-2.98,z:gn+1.18},faceTarget:{x:cs,z:gn},iconPos:{x:-2.98,y:2.35,z:gn+.84},hitMeshes:uu,occupantId:null},{id:"workbench",zone:"workshop",minTier:1,label:"Workbench",actionLabel:()=>"Tinker at Bench",activeToast:()=>"Sawing & crafting at the workbench",coldMessage:"Battered sawhorse — upgrade Workshop to T1 to craft",verb:"tinker",icon:"tools",standPos:{x:4.18,z:1.08},faceTarget:{x:5.25,z:.85},iconPos:{x:5.05,y:2.45,z:.72},hitMeshes:an,occupantId:null},{id:"hall_storage",zone:"workshop",minTier:1,label:"Hallway Chest",actionLabel:()=>"Store Crafted Goods",activeToast:()=>"Storing finished woodworking on the hall chest",coldMessage:"Upgrade Workshop to T1 to store crafted goods",verb:"warm",icon:"tools",standPos:{x:.72,z:1.02},faceTarget:{x:.55,z:-.15},iconPos:{x:.55,y:2.15,z:-.15},hitMeshes:[],occupantId:null},{id:"radio",zone:"bedroom",minTier:1,label:"Kortvågsradio",actionLabel:()=>"Lyssna på radion",activeToast:()=>"Skruvar in kortvågsradion...",coldMessage:"Ingen radio ännu — uppgradera Sovrum till T1",verb:"radio",icon:"radio",standPos:{x:1.35,z:-2.06},faceTarget:{x:1.14,z:-3.52},iconPos:{x:1.18,y:2.42,z:-3.45},hitMeshes:An,occupantId:null},{id:"bed",zone:"bedroom",minTier:0,label:"Bed",actionLabel:()=>"Rest in Bed",activeToast:()=>"Resting in bed...",coldMessage:"Simple floor mattress",verb:"rest",icon:"rest",standPos:{x:3.35,z:-2.15},faceTarget:{x:4.7,z:-3.05},iconPos:{x:4.4,y:2.15,z:-3},hitMeshes:Hn,occupantId:null},{id:"well",zone:"yard",minTier:2,label:i.stationLabels.wellLabel,actionLabel:()=>i.stationLabels.wellAction,activeToast:()=>i.stationLabels.wellToast,coldMessage:i.stationLabels.wellCold,verb:"warm",icon:"water",standPos:e==="bondgard_sjo"?{x:6.95,z:4.55}:e==="hus_radhus"?{x:-4.2,z:4.7}:e==="hus_villa"||e==="hus_sommarstuga"?{x:-6.4,z:4.65}:{x:-7.95,z:4.65},faceTarget:e==="bondgard_sjo"?{x:8.2,z:4.55}:e==="hus_radhus"?{x:-5.4,z:4.7}:e==="hus_villa"||e==="hus_sommarstuga"?{x:-7.6,z:4.65}:{x:-9.4,z:4.6},iconPos:e==="bondgard_sjo"?{x:8.2,y:2.65,z:4.55}:e==="hus_radhus"?{x:-5.4,y:2.2,z:4.7}:e==="hus_villa"||e==="hus_sommarstuga"?{x:-7.6,y:2.6,z:4.65}:{x:-9.4,y:3.15,z:4.6},hitMeshes:Sn,occupantId:null},{id:"utekok",zone:"yard",minTier:1,label:i.stationLabels.utekokLabel,actionLabel:()=>i.stationLabels.utekokAction,activeToast:()=>i.stationLabels.utekokToast,coldMessage:i.stationLabels.utekokCold,verb:"cook",icon:"pot",standPos:e==="hus_radhus"?{x:3.9,z:4.75}:e==="bondgard_sjo"?{x:-7.95,z:-1.65}:{x:-7.95,z:-1.65},faceTarget:e==="hus_radhus"?{x:5.2,z:4.75}:e==="bondgard_sjo"||e==="hus_villa"||e==="hus_sommarstuga"?{x:-9,z:-1.7}:{x:-9.8,z:-2},iconPos:e==="hus_radhus"?{x:5.2,y:2.2,z:4.75}:e==="bondgard_sjo"||e==="hus_villa"||e==="hus_sommarstuga"?{x:-9,y:2.6,z:-1.7}:{x:-9.6,y:2.75,z:-2},hitMeshes:_n,occupantId:null}];if(s)for(const x of gc)x.zone!=="yard"&&(x.standPos.x=-x.standPos.x,x.faceTarget.x=-x.faceTarget.x,x.iconPos.x=-x.iconPos.x);o.updateMatrixWorld(!0),Eu=!0,Au();const _c=s?-1:1,gm={kitchen:new B(-3.5*_c,1,-1),workshop:new B(4.5*_c,1,.8),bedroom:new B(3.2*_c,1,-2.5),yard:new B(.5,.8,5.2)};function _m(){o.traverse(x=>{var P;if(x instanceof nt||x instanceof ql||x instanceof Pl){(P=x.geometry)==null||P.dispose();const M=x.material;if(Array.isArray(M))for(const z of M)z&&z!==vh&&z.dispose();else M&&M!==vh&&M.dispose()}})}return{baseId:e,root:o,dispose:_m,walkableMeshes:c,anchors:gc,warmLights:h,tacticalGroup:No,sightConePivot:Fo,setZoneTier:zo,setSnow:nm,setNight:pm,setActiveStations:fm,setMealServed:um,setCraftedChairs:qp,getCraftedChairs:Yp,setCraftStored:Ip,setCraftCategoryProps:Vp,setWorkbenchCrafting:Gp,setStationOccupied:$p,setSeatedBodiesHidden:Wp,getSeatedPositions:Xp,getStationStates:Kp,updateStationStates:jp,updateProps:mm,getSeatSurface:x=>qe.getSeat(x),getWorktopSurface:x=>qe.getWorktop(x),getBedSurface:(x="bed")=>qe.getBed(x),applyBedRest:(x,P,M="bed")=>{const z=qe.getBed(M);return!z||!x.setSeatSandwichMode?!1:(pM(z,x,P),!0)},getSurfacesSummary:()=>qe.getDebugSummary(),zoneCenters:gm}}const fp=["table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right"];function jn(n){return n==="table_seat"||n==="table_seat_left"||n==="table_seat_right"||n==="table_seat_front_left"||n==="table_seat_front_right"}const oo={wood:{id:"wood",shortLabel:"Trä",label:"Trä & Snickeri",icon:"🪚",benchPropHint:"Plankor, hammare & såg",animKey:"craft_wood",xp:24,rewardText:"Virke",startToast:"Går till hyvelbänken för att snickra...",workToast:"Hamrar & sågar vid hyvelbänken",carryToast:"Bär färdigt snickeri till hallkistan...",doneToast:"Snickeri klart & undanställt!"},electronics:{id:"electronics",shortLabel:"Elektronik",label:"Elektronik",icon:"📻",benchPropHint:"Kretskort, radiodelar & lödkolv",animKey:"craft_electronics",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att löda elektronik...",workToast:"Löder & kopplar radiodelar vid bänken",carryToast:"Bär den färdiga elektroniken till hallkistan...",doneToast:"Elektronik klar & undanställd!"},textile:{id:"textile",shortLabel:"Kläder",label:"Kläder & Textil",icon:"🧵",benchPropHint:"Vikt ylletyg & trådrulle",animKey:"craft_textile",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att sy kläder...",workToast:"Syr & lappar tyg vid bänken",carryToast:"Bär de färdiga kläderna till hallkistan...",doneToast:"Kläder klara & undanställda!"},items:{id:"items",shortLabel:"Prylar",label:"Prylar & Verktyg",icon:"🏮",benchPropHint:"Lykta, läderremmar & bryne",animKey:"craft_items",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att fixa prylar...",workToast:"Sätter ihop & slipar prylar vid bänken",carryToast:"Bär de färdiga prylarna till hallkistan...",doneToast:"Prylar klara & undanställda!"}},mM=["wood","electronics","textile","items"];function pp(n){return n==="wood"||n==="electronics"||n==="textile"||n==="items"}function Ml(n,t,e){var d;const i=e==null?void 0:e.tier,s=e==null?void 0:e.anchor,r=(e==null?void 0:e.baseId)??(s==null?void 0:s.baseId)??"bondgarden",o=(e==null?void 0:e.buildingId)??(s==null?void 0:s.buildingId)??((s==null?void 0:s.zone)==="yard"?"yard":"torp");if(i!==void 0&&((d=s==null?void 0:s.animOverrides)!=null&&d[i])){const h=s.animOverrides[i];if(t.has(h))return h}if(i!==void 0){const h=`${r}_${o}_${n}_t${i}`;if(t.has(h))return h}const l=`${o}_${n}`;if(t.has(l))return l;const c=e==null?void 0:e.craftCategory;if(n==="tinker"&&c){if(i!==void 0){const f=`${r}_${o}_craft_${c}_t${i}`;if(t.has(f))return f}const h=`${o}_craft_${c}`;if(t.has(h))return h;const u=`craft_${c}`;if(t.has(u))return u}return n==="chop"&&t.has("chop")?"chop":n==="tinker"&&t.has("craft_wood")?"craft_wood":n==="cook"&&t.has("cook")?"cook":n==="tinker"&&t.has("craft")?"craft":n==="radio"&&t.has("radio")?"radio":n==="eat"&&t.has("eat")?"eat":n==="rest"&&t.has("sleep")?"sleep":"idle"}function jf(n){return n.faceTarget.x<n.standPos.x-.05}function gM(n){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),i=e.createRadialGradient(64,64,34,64,64,60);if(i.addColorStop(0,"rgba(255, 224, 158, 0.42)"),i.addColorStop(1,"rgba(255, 224, 158, 0)"),e.fillStyle=i,e.beginPath(),e.arc(64,64,60,0,Math.PI*2),e.fill(),e.fillStyle="#f6ecd6",e.strokeStyle="#4a321f",e.lineWidth=4.5,e.beginPath(),e.arc(64,58,39,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="rgba(168, 126, 76, 0.45)",e.lineWidth=2,e.beginPath(),e.arc(64,58,33,0,Math.PI*2),e.stroke(),e.lineCap="round",e.lineJoin="round",n==="chop")e.fillStyle="#c89b62",e.strokeStyle="#4a301a",e.lineWidth=3,e.beginPath(),e.roundRect(42,62,44,16,4),e.fill(),e.stroke(),e.fillStyle="#d96b27",e.beginPath(),e.arc(54,62,5,0,Math.PI*2),e.fill(),e.fillStyle="#5c8c42",e.beginPath(),e.arc(64,61,4.5,0,Math.PI*2),e.fill(),e.fillStyle="#cbd2d6",e.strokeStyle="#3b2818",e.beginPath(),e.moveTo(54,54),e.lineTo(79,40),e.lineTo(82,46),e.lineTo(58,59),e.closePath(),e.fill(),e.stroke();else if(n==="meal"){e.fillStyle="#b95c34",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.arc(64,58,20,0,Math.PI),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#e09b4a",e.beginPath(),e.ellipse(64,58,19,6,0,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=2.8;for(const r of[56,65,73])e.beginPath(),e.moveTo(r,48),e.quadraticCurveTo(r-3,41,r+2,35),e.stroke()}else if(n==="pot"||n==="warm"){e.fillStyle="#b96534",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.roundRect(44,56,40,22,7),e.fill(),e.stroke(),e.beginPath(),e.moveTo(41,56),e.lineTo(87,56),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=3;for(const r of[54,64,74])e.beginPath(),e.moveTo(r,49),e.quadraticCurveTo(r-4,42,r+2,35),e.stroke()}else if(n==="tools")e.strokeStyle="#5a3a22",e.lineWidth=5,e.beginPath(),e.moveTo(47,74),e.lineTo(75,46),e.stroke(),e.fillStyle="#6b6762",e.strokeStyle="#3b2818",e.lineWidth=3,e.save(),e.translate(73,48),e.rotate(Math.PI/4),e.beginPath(),e.roundRect(-13,-7,26,13,3),e.fill(),e.stroke(),e.restore(),e.strokeStyle="#c28d4b",e.lineWidth=3,e.beginPath(),e.arc(54,46,7,.3,Math.PI*1.6),e.stroke();else if(n==="radio"){e.fillStyle="#c97b2c",e.beginPath(),e.arc(64,66,6,0,Math.PI*2),e.fill(),e.strokeStyle="#8c521c",e.lineWidth=3.4;for(const r of[14,23,31])e.beginPath(),e.arc(64,66,r,-Math.PI*.78,-Math.PI*.22),e.stroke()}else n==="water"?(e.fillStyle="#5b96b8",e.strokeStyle="#2d4b5e",e.lineWidth=3.2,e.beginPath(),e.moveTo(64,34),e.bezierCurveTo(80,54,82,74,64,77),e.bezierCurveTo(46,74,48,54,64,34),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.65)",e.beginPath(),e.ellipse(58,58,3.5,6,-.3,0,Math.PI*2),e.fill()):n==="rest"&&(e.fillStyle="#73829e",e.strokeStyle="#364154",e.lineWidth=3,e.beginPath(),e.arc(60,58,17,.4,Math.PI*1.75),e.quadraticCurveTo(54,58,66,44),e.fill(),e.stroke(),e.fillStyle="#524030",e.font="bold 20px Georgia, serif",e.fillText("z",72,54));const s=new es(t);return s.colorSpace=nn,s.needsUpdate=!0,s}class _M{constructor(){ce(this,"fxGroup",new Gt);ce(this,"anchors",new Map);ce(this,"iconSprites",new Map);ce(this,"iconTextures",new Map);ce(this,"particles",[]);ce(this,"radioRings",[]);ce(this,"sawdustGeo",new As(.055,.025,.035));ce(this,"dropletGeo",new en(.042,6,5));ce(this,"ringGeo",new ba(.1,.145,22));ce(this,"radioNoteTex",null);ce(this,"radioNoteFlip",0);ce(this,"fxTimers",{counter:0,workbench:0,radio:0,well:0});ce(this,"craftCategory","wood")}getRadioNoteTexture(){if(this.radioNoteTex)return this.radioNoteTex;const t=document.createElement("canvas");t.width=96,t.height=96;const e=t.getContext("2d"),i=e.createRadialGradient(48,48,6,48,48,44);i.addColorStop(0,"rgba(255, 236, 170, 0.92)"),i.addColorStop(.6,"rgba(248, 206, 112, 0.35)"),i.addColorStop(1,"rgba(248, 206, 112, 0)"),e.fillStyle=i,e.beginPath(),e.arc(48,48,44,0,Math.PI*2),e.fill(),e.strokeStyle="#5c3c22",e.lineWidth=4.5,e.lineCap="round",e.fillStyle="#fff5cc";for(const r of[16,25])e.beginPath(),e.arc(54,42,r,-Math.PI*.42,Math.PI*.08),e.stroke();e.beginPath(),e.moveTo(42,62),e.lineTo(42,28),e.lineTo(58,24),e.stroke(),e.beginPath(),e.ellipse(36,63,8.5,6.2,-.35,0,Math.PI*2),e.fill(),e.stroke();const s=new es(t);return s.colorSpace=nn,this.radioNoteTex=s,s}setCraftCategory(t){this.craftCategory=t}clear(){for(const t of this.iconSprites.values())this.fxGroup.remove(t),t.material.dispose();this.iconSprites.clear(),this.anchors.clear();for(const t of this.particles)this.fxGroup.remove(t.mesh),t.mesh.material.dispose();this.particles.length=0;for(const t of this.radioRings)this.fxGroup.remove(t.mesh),t.mesh.material.dispose();this.radioRings.length=0}register(t){this.anchors.set(t.id,t);let e=this.iconTextures.get(t.icon);e||(e=gM(t.icon),this.iconTextures.set(t.icon,e));const i=new ua({map:e,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),s=new yo(i);s.position.set(t.iconPos.x,t.iconPos.y,t.iconPos.z),s.scale.set(.68,.68,1),s.renderOrder=10,this.fxGroup.add(s),this.iconSprites.set(t.id,s)}get(t){return this.anchors.get(t)}all(){return[...this.anchors.values()]}isUnlocked(t,e){const i=this.anchors.get(t);return i?e[i.zone]>=i.minTier:!1}reserve(t,e){const i=this.anchors.get(t);return!i||i.occupantId&&i.occupantId!==e?!1:(this.releaseByOccupant(e),i.occupantId=e,!0)}releaseByOccupant(t){for(const e of this.anchors.values())e.occupantId===t&&(e.occupantId=null)}getAnchorOf(t){for(const e of this.anchors.values())if(e.occupantId===t)return e;return null}getActiveStationIds(){const t=new Set;for(const e of this.anchors.values())e.occupantId&&t.add(e.id);return t}pickNpcAnchor(t,e,i){const s=[];for(const r of i){const o=this.anchors.get(r);o&&(e[o.zone]<o.minTier||o.occupantId&&o.occupantId!==t||s.push(o))}return s.length===0?null:s[Math.floor(Math.random()*s.length)]}update(t,e,i){for(const c of this.anchors.values()){const d=this.iconSprites.get(c.id);if(!d)continue;const h=c.occupantId!==null&&i[c.zone]>=c.minTier,u=d.material,f=h?.94:0;u.opacity+=(f-u.opacity)*Math.min(1,t*7),d.visible=u.opacity>.02,d.visible&&(d.position.y=c.iconPos.y+Math.sin(e*3.1+c.iconPos.x)*.09)}const s=this.anchors.get("counter");if(s&&s.occupantId&&i[s.zone]>=s.minTier&&(this.fxTimers.counter+=t,this.fxTimers.counter>=.22)){this.fxTimers.counter=0;const c=[14709803,6066498,15913364];for(let d=0;d<2;d++){const h=new Ge({color:c[Math.floor(Math.random()*c.length)],transparent:!0,opacity:.94}),u=new nt(this.sawdustGeo,h);u.position.set(s.faceTarget.x-.05+(Math.random()-.5)*.24,1.23,s.faceTarget.z+.06+(Math.random()-.5)*.16),this.fxGroup.add(u),this.particles.push({mesh:u,vel:new B((Math.random()-.5)*.9,.85+Math.random()*.55,(Math.random()-.5)*.6),age:0,maxAge:.55+Math.random()*.2,kind:"sawdust"})}}const r=this.anchors.get("workbench");if(r&&r.occupantId&&i[r.zone]>=r.minTier&&(this.fxTimers.workbench+=t,this.fxTimers.workbench>=.24)){this.fxTimers.workbench=0;for(let c=0;c<2;c++){const d=r.occupantId==="erik"?"wood":this.craftCategory,h={wood:[15056514,13211220],electronics:[16757575,16769162],textile:[14272419,11030591],items:[14212578,11569738]},u=new Ge({color:h[d][c%2],transparent:!0,opacity:.92}),f=new nt(d==="electronics"?this.dropletGeo:this.sawdustGeo,u);d==="electronics"&&f.scale.setScalar(.55+Math.random()*.35),f.position.set(r.faceTarget.x+(Math.random()-.5)*.7,1.15,r.faceTarget.z+(Math.random()-.5)*.4),f.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.fxGroup.add(f),this.particles.push({mesh:f,vel:d==="electronics"?new B((Math.random()-.5)*1.4,1.3+Math.random()*.8,(Math.random()-.5)*1):new B((Math.random()-.5)*1.1,.9+Math.random()*.65,(Math.random()-.5)*.8),age:0,maxAge:d==="electronics"?.4+Math.random()*.2:.65+Math.random()*.25,kind:"sawdust"})}}const o=this.anchors.get("radio");if(o&&o.occupantId&&i[o.zone]>=o.minTier&&(this.fxTimers.radio+=t,this.fxTimers.radio>=.45)){this.fxTimers.radio=0;const c=new Ge({color:16766586,transparent:!0,opacity:.88,side:Qn,depthWrite:!1,depthTest:!1}),d=new nt(this.ringGeo,c);if(d.position.set(o.faceTarget.x-.14,1.66,o.faceTarget.z+.08),d.rotation.x=-.35,d.renderOrder=45,this.fxGroup.add(d),this.particles.push({mesh:d,vel:new B(0,.34,.05),age:0,maxAge:1.05,kind:"ring"}),this.radioNoteFlip++,this.radioNoteFlip%2===1){const h=new ua({map:this.getRadioNoteTexture(),transparent:!0,opacity:.92,depthWrite:!1,depthTest:!1}),u=new yo(h),f=(this.radioNoteFlip%4===1?1:-1)*.11;u.position.set(o.faceTarget.x-.14+f*.5,1.72,o.faceTarget.z+.1),u.scale.set(.32,.32,1),u.renderOrder=46,this.fxGroup.add(u),this.particles.push({mesh:u,vel:new B(f,.42,.04),age:0,maxAge:1.45,kind:"note"})}}const l=this.anchors.get("well");if(l&&l.occupantId&&i[l.zone]>=l.minTier&&(this.fxTimers.well+=t,this.fxTimers.well>=.28)){this.fxTimers.well=0;for(let c=0;c<2;c++){const d=new Ge({color:10147051,transparent:!0,opacity:.88}),h=new nt(this.dropletGeo,d);h.position.set(l.faceTarget.x+(Math.random()-.5)*.45,1.15,l.faceTarget.z+(Math.random()-.5)*.45),this.fxGroup.add(h),this.particles.push({mesh:h,vel:new B((Math.random()-.5)*.8,1.15+Math.random()*.55,(Math.random()-.5)*.8),age:0,maxAge:.65,kind:"droplet"})}}for(let c=this.particles.length-1;c>=0;c--){const d=this.particles[c];if(d.age+=t,d.age>=d.maxAge){this.fxGroup.remove(d.mesh),d.mesh.material.dispose(),this.particles.splice(c,1);continue}const h=d.age/d.maxAge;if(d.mesh.position.addScaledVector(d.vel,t),d.kind==="sawdust"||d.kind==="droplet"||d.kind==="chop")d.vel.y-=3.6*t;else if(d.kind==="ring")d.mesh.scale.setScalar(.55+h*1.45);else if(d.kind==="note"){const u=.28+Math.sin(h*Math.PI)*.14;d.mesh.scale.set(u,u,1)}d.mesh.material.opacity=Math.max(0,(1-h)*.92)}}}let Xh=!1;function mp(n){Xh=n}function So(n){return Xh?{x:-n.x,z:n.z}:n}function gp(n){return Xh?{x:-n.x,z:n.z}:n}const vM={kitchen:{minX:-5.55,maxX:-1.15,minZ:-3.05,maxZ:1.42},bedroom:{minX:.25,maxX:5.45,minZ:-3.05,maxZ:-1.28},workshop:{minX:.25,maxX:5.35,minZ:.92,maxZ:1.48}},io={minX:-.55,maxX:1.68,minZ:-.75,maxZ:.88},Jo={minX:-6.65,maxX:-.5,minZ:-4.55,maxZ:-3.035},id=-2.15,xM=-2.55,yM=-2.55,MM={minX:-1.72,maxX:-.45,minZ:-4.55,maxZ:-2.2},SM=-1.8,bM={minX:-6.65,maxX:-5.12,minZ:-4.55,maxZ:-2.2},wM=-5.04,_p={minX:-.5,maxX:6.65,minZ:-4.55,maxZ:-2.13},TM=-2.1;function EM(n){return n.x>-.5&&n.x<=6.65&&ss(n,_p)?{x:n.x,z:TM}:n}function AM(n,t=!1){let{x:e,z:i}=n;return ss({x:e,z:i},Jo)?i=id:!t&&e>=Jo.minX&&e<=Jo.maxX&&i>=Jo.minZ&&i<xM&&(i=yM),ss({x:e,z:i},MM)&&(e=SM,i=Math.max(i,id)),ss({x:e,z:i},bM)&&(e=wM,i=Math.max(i,id)),{x:e,z:i}}const vp=[{name:"workshop-north-wall-east",rect:{minX:3.05,maxX:6.65,minZ:-.95,maxZ:.78}},{name:"workshop-north-wall-west",rect:{minX:-.65,maxX:1.75,minZ:-.95,maxZ:.78}},{name:"kitchen-divider-south",rect:{minX:-1.02,maxX:.08,minZ:-.92,maxZ:2.35}},{name:"kitchen-divider-north",rect:{minX:-1.02,maxX:.08,minZ:-4.35,maxZ:-2.28}},{name:"ext-north-wall",rect:{minX:-6.65,maxX:6.65,minZ:-4.55,maxZ:-3.22}},{name:"ext-east-wall",rect:{minX:5.65,maxX:6.85,minZ:-4.35,maxZ:2.35}},{name:"ext-south-wall-west",rect:{minX:-6.95,maxX:2.25,minZ:1.65,maxZ:3.78}},{name:"ext-south-wall-east",rect:{minX:3.55,maxX:6.95,minZ:1.65,maxZ:3.78}}],Fi={minX:-6.95,maxX:6.95,minZ:-4.65,maxZ:3.85},CM={minX:-12,maxX:11.8,minZ:-7.5,maxZ:9},RM=[{id:"kitchen-bedroom",a:"kitchen",b:"bedroom",pointA:{x:-1.25,z:-1.65},mid:{x:-.5,z:-1.65},pointB:{x:.32,z:-1.65}},{id:"bedroom-workshop",a:"bedroom",b:"workshop",pointA:{x:2.4,z:-1.32},mid:{x:2.4,z:-.6},pointB:{x:2.4,z:.96}},{id:"kitchen-yard",a:"kitchen",b:"yard",pointA:{x:-5.55,z:-.8},mid:{x:-6.5,z:-.8},pointB:{x:-7.5,z:-.8}},{id:"workshop-yard",a:"workshop",b:"yard",pointA:{x:2.9,z:1.45},mid:{x:2.9,z:2.2},pointB:{x:2.9,z:3.92}}];function ss(n,t){return n.x>=t.minX&&n.x<=t.maxX&&n.z>=t.minZ&&n.z<=t.maxZ}function Jf(n,t){return{x:Math.max(t.minX,Math.min(t.maxX,n.x)),z:Math.max(t.minZ,Math.min(t.maxZ,n.z))}}function xh(n,t,e){for(let i=1;i<16;i++){const s=i/16;if(ss({x:n.x+(t.x-n.x)*s,z:n.z+(t.z-n.z)*s},e))return!0}return!1}function wa(n){const t=So(n);return t.x>=-6.5&&t.x<=-.5&&t.z>=-4.2&&t.z<=2.2?"kitchen":t.x>-.5&&t.x<=6.5&&t.z>=-4.2&&t.z<=-.6?"bedroom":t.x>-.5&&t.x<=6.5&&t.z>-.6&&t.z<=2.2?"workshop":"yard"}function Qf(n){const t=So(n);for(const e of vp)if(ss(t,e.rect))return e.name;return ss(t,Jo)?"kitchen-back-furniture":t.x>-.5&&t.x<=6.65&&ss(t,_p)?"bedroom-back-furniture":null}function Gl(n,t=!1){const e=So(n);let i=e.x,s=e.z;for(const r of vp){const o=r.rect;if(i>=o.minX&&i<=o.maxX&&s>=o.minZ&&s<=o.maxZ){const l=Math.abs(i-o.minX),c=Math.abs(o.maxX-i),d=Math.abs(s-o.minZ),h=Math.abs(o.maxZ-s),u=Math.min(l,c,d,h);u===h?s=o.maxZ+.04:u===d?s=o.minZ-.04:u===l?i=o.minX-.04:i=o.maxX+.04}}return gp(EM(AM({x:i,z:s},t)))}function PM(n,t=!1){const e=wa(n);if(e!=="yard"){let s=Jf(n,vM[e]);if(e==="workshop"&&ss(s,io)){const r=Math.abs(io.maxX-s.x);Math.abs(io.maxZ-s.z)<=r?s.z=io.maxZ+.06:s.x=io.maxX+.06}return s=Gl(s,t),{point:s,region:e}}const i=Jf(n,CM);if(ss(i,Fi)){const s=Math.abs(i.x-Fi.minX),r=Math.abs(Fi.maxX-i.x),o=Math.abs(i.z-Fi.minZ),l=Math.abs(Fi.maxZ-i.z),c=Math.min(s,r,o,l);c===s?i.x=Fi.minX-.1:c===r?i.x=Fi.maxX+.1:c===o?i.z=Fi.minZ-.1:i.z=Fi.maxZ+.1}return{point:i,region:"yard"}}function LM(n,t){if(!xh(n,t,Fi))return[t];const i=[n,...[{x:-7.5,z:-5.2},{x:7.5,z:-5.2},{x:-7.5,z:4.05},{x:7.5,z:4.05}],t],s=i.length,r=new Array(s).fill(1/0),o=new Array(s).fill(-1),l=new Array(s).fill(!1);r[0]=0;for(let h=0;h<s;h++){let u=-1;for(let f=0;f<s;f++)!l[f]&&(u===-1||r[f]<r[u])&&(u=f);if(u===-1||r[u]===1/0)break;l[u]=!0;for(let f=0;f<s;f++){if(l[f]||u===f||xh(i[u],i[f],Fi))continue;const m=Math.hypot(i[u].x-i[f].x,i[u].z-i[f].z);r[u]+m<r[f]&&(r[f]=r[u]+m,o[f]=u)}}if(o[s-1]===-1)return[t];const c=[];let d=s-1;for(;d!==0&&d!==-1;)c.push(i[d]),d=o[d];return c.reverse()}function sd(n,t,e,i){if(i==="yard"){n.push(...LM(t,e));return}i==="workshop"&&xh(t,e,io)&&n.push({x:1.95,z:1.15}),n.push(e)}function t0(n,t=!1){const e=PM(So(n),t);return{point:gp(e.point),region:e.region}}function Vs(n,t,e=!1){const i=So(n),s=So(t),r=t0(i,e),o=t0(s,e),l=r.point,c=o.point;if(r.region===o.region){const y=[];return sd(y,l,c,r.region),y}const d=[{region:r.region,portals:[]}],h=new Set([r.region]);let u=null;for(;d.length>0;){const y=d.shift();for(const g of RM){let p=null,C=!0;if(g.a===y.region?(p=g.b,C=!0):g.b===y.region&&(p=g.a,C=!1),!p||h.has(p))continue;const A=[...y.portals,{portal:g,forward:C}];if(p===o.region){u=A;break}h.add(p),d.push({region:p,portals:A})}if(u)break}if(!u)return[c];const f=[];let m=l,v=r.region;for(const y of u){const g=y.forward?y.portal.pointA:y.portal.pointB,p=y.forward?y.portal.pointB:y.portal.pointA;sd(f,m,g,v),f.push(y.portal.mid),f.push(p),m=p,v=y.forward?y.portal.b:y.portal.a}return sd(f,m,c,v),f}const Vl={kitchen:{1:{virke:4,ved:3},2:{virke:8,ved:6}},workshop:{1:{virke:5,ved:2},2:{virke:10,ved:4}},bedroom:{1:{virke:4,ved:3},2:{virke:8,ved:5}},yard:{1:{virke:5,ved:2,vatten:2},2:{virke:10,ved:5,vatten:4}}},Mr=2,e0="solstorm_hd2d_state_v2";function Un(n){return Math.max(0,Math.min(100,Math.round(n)))}function Sl(){return{currentBaseId:"bondgard_mjolk",day:1,freeUpgrades:!0,tableMealServed:!1,mealsCookedTotal:0,craftedChairs:0,resources:{ved:10,ravaror:6,vatten:8,virke:6,maltider:2,radioSignal:0},zoneTiers:{kitchen:0,workshop:0,bedroom:0,yard:0},characters:{player:{id:"player",name:"Spelaren",role:"Överlevare · Bas 1",portraitUrl:"../assets/animations/life/player-idle-strip.webp",needs:{hunger:76,energi:84,varme:74,humor:78},skills:{matlagning:{level:1,xp:15,xpToNext:100},snickeri:{level:1,xp:10,xpToNext:100},overlevnad:{level:1,xp:20,xpToNext:100}},equipment:[{id:"knife",name:"Skärkniv",slot:"Verktyg",bonus:"+15% matlagning",icon:"🔪"},{id:"sweater",name:"Ylletröja",slot:"Kläder",bonus:"+12 värme",icon:"🧶"},{id:"pack",name:"Fältryggsäck",slot:"Bärsäck",bonus:"+4 bärkapacitet",icon:"🎒"}]},erik:{id:"erik",name:"Erik",role:"Gårdshjälp · Snickare",portraitUrl:"../assets/animations/life/erik-idle-strip.webp",needs:{hunger:56,energi:76,varme:70,humor:72},skills:{matlagning:{level:1,xp:5,xpToNext:100},snickeri:{level:2,xp:35,xpToNext:140},overlevnad:{level:1,xp:40,xpToNext:100}},equipment:[{id:"belt",name:"Snickarbälte",slot:"Verktyg",bonus:"+15% snickeri",icon:"🔨"},{id:"boots",name:"Gummistövlar",slot:"Skor",bonus:"Tålig på gården",icon:"🥾"}]}}}}class DM{constructor(){ce(this,"state");ce(this,"listeners",new Set);this.state=this.load()}load(){var t,e;try{const i=window.localStorage.getItem(e0);if(!i)return Sl();const s=JSON.parse(i),r=Sl();return{currentBaseId:Uy(s.currentBaseId)&&ga(s.currentBaseId).ready?s.currentBaseId:r.currentBaseId,day:typeof s.day=="number"?s.day:r.day,freeUpgrades:typeof s.freeUpgrades=="boolean"?s.freeUpgrades:!0,tableMealServed:typeof s.tableMealServed=="boolean"?s.tableMealServed:!1,mealsCookedTotal:typeof s.mealsCookedTotal=="number"?s.mealsCookedTotal:0,craftedChairs:typeof s.craftedChairs=="number"?Math.max(0,Math.min(Mr,Math.round(s.craftedChairs))):0,resources:{...r.resources,...s.resources||{}},zoneTiers:{...r.zoneTiers,...s.zoneTiers||{}},characters:{player:(t=s.characters)!=null&&t.player?{...r.characters.player,...s.characters.player}:r.characters.player,erik:(e=s.characters)!=null&&e.erik?{...r.characters.erik,...s.characters.erik}:r.characters.erik}}}catch{return Sl()}}save(){try{window.localStorage.setItem(e0,JSON.stringify(this.state))}catch{}for(const t of this.listeners)t()}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}get(){return this.state}reset(){this.state=Sl(),this.save()}getBaseId(){return this.state.currentBaseId}setBaseId(t){ga(t).ready&&(this.state.currentBaseId=t,this.save())}setFreeUpgrades(t){this.state.freeUpgrades=t,this.save()}setTableMealServed(t){this.state.tableMealServed=t,this.save()}setZoneTier(t,e){this.state.zoneTiers[t]=e,this.save()}canAffordUpgrade(t,e){if(this.state.freeUpgrades||e===0)return!0;const i=Vl[t][e],s=this.state.resources;return s.virke>=i.virke&&s.ved>=i.ved&&s.vatten>=(i.vatten??0)}payUpgradeIfEnabled(t,e){if(this.state.freeUpgrades||e===0)return!0;if(!this.canAffordUpgrade(t,e))return!1;const i=Vl[t][e];return this.state.resources.virke-=i.virke,this.state.resources.ved-=i.ved,i.vatten&&(this.state.resources.vatten-=i.vatten),this.save(),!0}addXp(t,e,i){const s=this.state.characters[t].skills[e];s.xp+=i;let r=!1;for(;s.xp>=s.xpToNext;)s.xp-=s.xpToNext,s.level+=1,s.xpToNext=Math.round(s.xpToNext*1.38),r=!0;return r}completeMealCook(t){const e=this.state.resources;e.ravaror>0&&(e.ravaror-=1),e.vatten>0&&(e.vatten-=1),e.ved>0&&(e.ved-=1);const i=this.state.characters.player.skills.matlagning.level>=2?1:0,s=(t===0?1:t===1?2:3)+i;e.maltider+=s,this.state.mealsCookedTotal+=1,this.state.tableMealServed=!0;const r=this.state.characters.player.needs;r.varme=Un(r.varme+8),r.humor=Un(r.humor+6),r.energi=Un(r.energi-4);const o=this.addXp("player","matlagning",28);return this.save(),{yieldMeals:s,leveledUp:o}}eatTableMeal(t,e=!0){e&&this.state.resources.maltider>0&&(this.state.resources.maltider-=1),e&&(this.state.tableMealServed=!1);const i=this.state.characters[t].needs,s=i.hunger,r=i.humor;return i.hunger=Un(i.hunger+34),i.humor=Un(i.humor+18),i.energi=Un(i.energi+10),i.varme=Un(i.varme+8),this.save(),{hungerGain:i.hunger-s,humorGain:i.humor-r}}completeWellDraw(t,e){const i=e===2?4:e===1?3:2;this.state.resources.vatten+=i,this.state.characters[t].needs.energi=Un(this.state.characters[t].needs.energi-4);const s=this.addXp(t,"overlevnad",18);return this.save(),{waterGain:i,leveledUp:s}}completeWorkbenchCraft(t,e){const i=this.state.characters.player.equipment.some(c=>c.id==="toolbox"),s=(e===2?4:e===1?3:2)+(i?1:0);this.state.resources.virke+=s,this.state.characters[t].needs.energi=Un(this.state.characters[t].needs.energi-5);const r=this.addXp(t,"snickeri",24);let o=null;const l=this.state.characters.player.equipment;return e>=1&&!i&&(l.push({id:"toolbox",name:"Verktygslåda",slot:"Verktyg",bonus:"+1 Virke vid snickeri",icon:"🧰"}),o="Verktygslåda"),this.save(),{virkeGain:s,leveledUp:r,unlockedGear:o}}completeRadioScan(t){this.state.resources.radioSignal+=1,this.state.characters[t].needs.humor=Un(this.state.characters[t].needs.humor+10);const e=this.addXp(t,"overlevnad",25);return this.save(),{signals:this.state.resources.radioSignal,leveledUp:e}}completeBedRest(t,e){const i=this.state.characters[t].needs;i.energi=Un(i.energi+(e===2?32:e===1?24:18)),i.varme=Un(i.varme+(e===2?14:8)),i.humor=Un(i.humor+8),this.save()}advanceDay(t){this.state.day+=1;const e=this.state.resources,i=this.state.zoneTiers,s=Math.max(1,3-i.kitchen+(t?1:0));e.ved=Math.max(0,e.ved-s),e.vatten=Math.max(0,e.vatten-2),e.maltider>0&&(e.maltider-=1);const r=i.yard===2?4:i.yard===1?2:0,o=i.yard===2?2:1;e.ravaror+=r,e.ved+=o;for(const c of["player","erik"]){const d=this.state.characters[c].needs;d.hunger=Un(d.hunger-14),d.energi=Un(d.energi+10);const h=(i.kitchen+i.bedroom)*3-(t?12:4);d.varme=Un(d.varme+h),d.humor=Un(d.humor+(i.kitchen>=2?4:0)-(d.hunger<30?8:0))}this.save();const l=r>0?" · +"+r+" Råvaror från gården":"";return{summary:"Dag "+this.state.day+" · -"+s+" Ved, -2 Vatten"+l}}getCraftedChairs(){return this.state.craftedChairs}setCraftedChairs(t){const e=Math.max(0,Math.min(Mr,Math.round(t)));return this.state.craftedChairs=e,this.save(),e}completeChairCraft(t){const e=this.state.craftedChairs,i=Math.min(Mr,e+1);this.state.craftedChairs=i;const s=24,r=this.addXp(t,"snickeri",s),o=this.state.characters[t].needs;return o.humor=Un(o.humor+6),o.energi=Un(o.energi-3),this.save(),{craftedChairs:i,maxChairs:Mr,xp:s,leveledUp:r}}getMilestones(){const t=this.state,e=t.zoneTiers,i=t.resources,s=["kitchen","workshop","bedroom","yard"].filter(l=>e[l]===2).length,r=[{id:"m1",title:"Laga första måltiden i köket",done:t.mealsCookedTotal>=1,progressText:Math.min(1,t.mealsCookedTotal)+"/1"},{id:"m2",title:"Uppgradera Köket till T1",done:e.kitchen>=1,progressText:e.kitchen>=1?"Klar":"Bas"},{id:"m3",title:"Samla förråd (10 Vatten & 8 Virke)",done:i.vatten>=10&&i.virke>=8,progressText:i.vatten+"/10 V · "+i.virke+"/8 Vi"},{id:"m4",title:"Lyssna på radion (1 signal)",done:i.radioSignal>=1,progressText:Math.min(1,i.radioSignal)+"/1"},{id:"m5",title:"Bygg ut hela Bondgården (alla 4 rum T2)",done:s===4,progressText:s+"/4 T2"}],o=r.filter(l=>l.done).length;return{milestones:r,readinessPct:Math.round(o/r.length*100)}}}const IM={matlagning:{name:"Matlagning",ico:"🍲"},snickeri:{name:"Snickeri",ico:"🪚"},overlevnad:{name:"Överlevnad",ico:"🧭"}},kM={kitchen:"Köket",workshop:"Verkstaden",bedroom:"Sovrum & Radio",yard:"Gården"};function bl(n,t,e,i){return'<div class="need-row'+(e<35?" need-low":"")+'"><div class="need-head"><span>'+t+" "+n+"</span><strong>"+e+'%</strong></div><div class="bar-track"><div class="bar-fill '+i+'" style="width:'+e+'%"></div></div></div>'}function UM(n){const t=["matlagning","snickeri","overlevnad"].map(i=>{const s=n.skills[i],r=Math.min(100,Math.round(s.xp/Math.max(1,s.xpToNext)*100)),o=IM[i];return'<div class="skill-row"><div class="skill-head"><span>'+o.ico+" "+o.name+'</span><span class="lv-pill">Nivå '+s.level+" · "+s.xp+"/"+s.xpToNext+' XP</span></div><div class="bar-track xp-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></div>'}).join(""),e=n.equipment.map(i=>'<div class="gear-card"><span class="gear-ico">'+i.icon+'</span><div class="gear-meta"><strong>'+i.name+"</strong><span>"+i.slot+" · "+i.bonus+"</span></div></div>").join("");return'<div class="char-hero"><div class="char-portrait" style="background-image:url('+n.portraitUrl+')"></div><div class="char-intro"><h3>'+n.name+"</h3><p>"+n.role+'</p></div></div><section class="sheet-sec"><h4>Behov</h4><div class="needs-grid">'+bl("Hunger","🍲",n.needs.hunger,"fill-hunger")+bl("Energi","⚡",n.needs.energi,"fill-energy")+bl("Värme","🔥",n.needs.varme,"fill-warmth")+bl("Humör","☀",n.needs.humor,"fill-morale")+'</div></section><section class="sheet-sec"><h4>Färdigheter</h4>'+t+'</section><section class="sheet-sec"><h4>Utrustning</h4><div class="gear-grid">'+e+"</div></section>"}class NM{constructor(t,e){ce(this,"activeTab","player");ce(this,"isOpen",!1);ce(this,"resBarEl");ce(this,"dayBadgeEl");ce(this,"modalEl");ce(this,"bodyEl");ce(this,"tabBtns");var i,s;this.store=t,this.cb=e,this.resBarEl=document.getElementById("res-bar"),this.dayBadgeEl=document.getElementById("day-badge"),this.modalEl=document.getElementById("sheet-modal"),this.bodyEl=document.getElementById("sheet-body"),this.tabBtns=document.querySelectorAll(".sheet-tab"),(i=document.getElementById("btn-sheet"))==null||i.addEventListener("click",()=>this.open("player")),(s=document.getElementById("sheet-close"))==null||s.addEventListener("click",()=>this.close()),this.modalEl.addEventListener("click",r=>{r.target===this.modalEl&&this.close()}),this.tabBtns.forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.tab;o&&this.setTab(o)})}),this.store.subscribe(()=>this.render()),this.render()}open(t="player"){this.isOpen=!0,this.activeTab=t,this.modalEl.classList.remove("hidden"),this.render()}close(){this.isOpen=!1,this.modalEl.classList.add("hidden")}setTab(t){this.activeTab=t,this.render()}isDrawerOpen(){return this.isOpen}render(){var c,d,h;const t=this.store.get(),e=t.resources;this.dayBadgeEl.textContent="Dag "+t.day;const i=t.tableMealServed?'<span class="res-chip res-waiting" title="Mat står på bordet">🍽 På bordet</span>':"";if(this.resBarEl.innerHTML='<span class="res-chip" title="Ved">🪵 <b>'+e.ved+'</b><small>Ved</small></span><span class="res-chip" title="Råvaror">🥕 <b>'+e.ravaror+'</b><small>Råv</small></span><span class="res-chip" title="Vatten">💧 <b>'+e.vatten+'</b><small>Vat</small></span><span class="res-chip" title="Virke">🪚 <b>'+e.virke+'</b><small>Virke</small></span><span class="res-chip" title="Måltider">🍲 <b>'+e.maltider+"</b><small>Mat</small></span>"+i+'<button id="btn-next-day" class="next-day-btn" type="button">+1 Dag</button>',(c=document.getElementById("btn-next-day"))==null||c.addEventListener("click",()=>this.cb.onAdvanceDay()),!this.isOpen)return;if(this.tabBtns.forEach(u=>u.classList.toggle("active",u.dataset.tab===this.activeTab)),this.activeTab==="player"||this.activeTab==="erik"){this.bodyEl.innerHTML=UM(t.characters[this.activeTab]);return}const{milestones:s,readinessPct:r}=this.store.getMilestones(),o=s.map(u=>'<div class="ms-row'+(u.done?" ms-done":"")+'"><span class="ms-check">'+(u.done?"✓":"○")+'</span><span class="ms-title">'+u.title+'</span><span class="ms-prog">'+u.progressText+"</span></div>").join(""),l=["kitchen","workshop","bedroom","yard"].map(u=>{const f=t.zoneTiers[u],m=f===0?"Bas":"T"+f,v=Vl[u][1],y=Vl[u][2],g=f===2?"Fullt utbyggd (T2)":(()=>{const p=f===0?v:y,C=p.vatten?", "+p.vatten+" Vatten":"";return"Nästa (T"+(f+1)+"): "+p.virke+" Virke, "+p.ved+" Ved"+C})();return'<div class="cost-row"><div><strong>'+kM[u]+'</strong> <span class="tier-tag">'+m+'</span><div class="cost-sub">'+g+'</div></div><span class="free-badge">'+(t.freeUpgrades?"Gratis i testläge":"Kostnad aktiv")+"</span></div>"}).join("");this.bodyEl.innerHTML='<div class="base-banner"><div><strong>Bas 1: Bondgården</strong><span>1 / 9 baser · Radiosignaler: '+e.radioSignal+'</span></div><span class="free-badge big">'+(t.freeUpgrades?"Gratis i testläge":"Betalningsläge")+'</span></div><section class="sheet-sec"><div class="need-head"><span>Bas-beredskap</span><strong>'+r+'%</strong></div><div class="bar-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></section><section class="sheet-sec"><h4>Milstolpar</h4>'+o+'</section><section class="sheet-sec"><h4>Planerade uppgraderingskostnader</h4>'+l+'</section><div class="sheet-footer"><label class="free-toggle"><input id="chk-free-upg" type="checkbox" '+(t.freeUpgrades?"checked":"")+' /> Gratis uppgraderingar (testläge)</label><button id="btn-reset-save" class="reset-btn" type="button">Nollställ</button></div>',(d=document.getElementById("chk-free-upg"))==null||d.addEventListener("change",u=>{this.store.setFreeUpgrades(u.target.checked)}),(h=document.getElementById("btn-reset-save"))==null||h.addEventListener("click",()=>this.cb.onResetState())}}class FM{constructor(t,e){ce(this,"root");ce(this,"selected","wood");ce(this,"visible",!1);ce(this,"chairBtn");const i=document.createElement("div");i.id="craft-picker",i.className="craft-picker hidden",i.setAttribute("role","toolbar"),i.setAttribute("aria-label","Välj vad du vill tillverka");const s=document.createElement("span");s.className="craft-picker-title",s.textContent="Tillverka",i.appendChild(s);for(const o of mM){const l=oo[o],c=document.createElement("button");c.type="button",c.className="craft-cat-btn"+(o===this.selected?" active":""),c.dataset.craft=o,c.title=l.label+" · "+l.benchPropHint,c.setAttribute("aria-label",l.label),c.innerHTML='<span class="craft-cat-ico">'+l.icon+'</span><span class="craft-cat-lbl">'+l.shortLabel+"</span>",c.addEventListener("click",d=>{d.stopPropagation(),t(o)}),i.appendChild(c)}const r=document.createElement("button");r.type="button",r.id="craft-chair-btn",r.className="craft-cat-btn craft-chair-btn",r.dataset.action="craft-chair",r.title="Snickra en köksstol som placeras framför köksbordet (Gratis i testläge)",r.setAttribute("aria-label","Snickra stol"),r.innerHTML='<span class="craft-cat-ico">🪑</span><span class="craft-cat-lbl">Snickra stol</span><span class="craft-chair-badge">Gratis · 0/2</span>',r.addEventListener("click",o=>{o.stopPropagation(),e&&e()}),i.appendChild(r),this.chairBtn=r;for(const o of["pointerdown","pointerup","click"])i.addEventListener(o,l=>l.stopPropagation());document.getElementById("app").appendChild(i),this.root=i}setChairProgress(t,e,i=!1){const s=this.chairBtn.querySelector(".craft-chair-badge"),r=t>=e;s&&(s.textContent=r?t+"/"+e+" Klar":"Gratis · "+t+"/"+e),this.chairBtn.classList.toggle("done",r),this.chairBtn.classList.toggle("active",i&&!r)}setSelected(t){this.selected=t,this.root.querySelectorAll(".craft-cat-btn[data-craft]").forEach(e=>{const i=e.dataset.craft===t;e.classList.toggle("active",i),e.setAttribute("aria-pressed",i?"true":"false")})}getSelected(){return this.selected}setVisible(t){t!==this.visible&&(this.visible=t,this.root.classList.toggle("hidden",!t))}isVisible(){return this.visible}}const Js="../assets/animations/",Es=document.getElementById("scene"),Rs=new Ry({canvas:Es,antialias:!0,powerPreference:"high-performance"});Rs.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Rs.setSize(window.innerWidth,window.innerHeight);Rs.outputColorSpace=nn;Rs.toneMapping=_0;Rs.toneMappingExposure=1.06;Rs.shadowMap.enabled=!0;Rs.shadowMap.type=m0;const En=new $1,xp=new se("#d8cdb8"),zM=new se("#cfdbe3"),BM=new se("#121b2a");En.background=xp.clone();En.fog=new Ih("#d8cdb8",.014);const ai=new xi(34,window.innerWidth/window.innerHeight,.5,95),yp=new Og(16774366,7037e3,.92);En.add(yp);const Si=new Wg(16770749,1.55);Si.position.set(14,21,12);Si.castShadow=!0;Si.shadow.mapSize.set(1024,1024);Si.shadow.camera.left=-18;Si.shadow.camera.right=18;Si.shadow.camera.top=16;Si.shadow.camera.bottom=-16;Si.shadow.camera.near=2;Si.shadow.camera.far=52;Si.shadow.bias=-8e-4;En.add(Si);const Ve=new DM,Sr=Ve.get();let Qe=ga(Sr.currentBaseId);mp(Qe.mirrorX);const Ir=new Bg,Ta=Py();let ve=up(Ta,Ir,Qe.id);En.add(ve.root);const Fe=new _M;for(const n of ve.anchors)Fe.register(n);En.add(Fe.fxGroup);const n0=new Set(["idle","walk","sleep","chop","cook","carry","carry_slow","carry_box","place_box","eat","craft","radio","craft_wood","craft_electronics","craft_textile","craft_items"]),i0=new Set(["idle","walk","eat","craft"]),Qt=new ho(Ir,{idle:{url:Js+"life/player-idle-strip.webp",frames:6,fps:4.5},walk:{url:Js+"life/player-walk-strip.webp",frames:6,fps:8},chop:{url:"./sprites/player-chop-strip.webp",frames:4,fps:6.5},cook:{url:"./sprites/player-stove-strip.webp",frames:4,fps:4.8},carry:{url:"./sprites/player-carry-strip.webp",frames:4,fps:7.5},carry_slow:{url:"./sprites/player-carry-strip.webp",frames:4,fps:5.4},carry_box:{url:"./sprites/player-carry-box-strip.webp",frames:8,fps:6.5},place_box:{url:"./sprites/player-place-box-strip.webp",frames:6,fps:3.6,loop:!1},eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6},craft:{url:"./sprites/player-workshop-strip.webp",frames:4,fps:5.5},...Ly,radio:{url:"./sprites/player-radio-strip.webp",frames:4,fps:4.2},sleep:{url:"./sprites/player-sleep-strip.webp",frames:4,fps:1.6}},"idle",1.88,Ta.contactShadow,.54);Qt.group.position.set(Qe.spawns.player.x,.28,Qe.spawns.player.z);En.add(Qt.group);const me=new ho(Ir,{idle:{url:Js+"life/erik-idle-strip.webp",frames:6,fps:4.5},walk:{url:Js+"life/erik-walk-strip.webp",frames:6,fps:8},eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8},craft:{url:"./sprites/erik-workshop-strip.webp",frames:4,fps:5.5}},"idle",1.92,Ta.contactShadow,.54);me.group.position.set(Qe.spawns.erik.x,0,Qe.spawns.erik.z);En.add(me.group);const Qi=new ho(Ir,{idle:{url:Js+"life/cat-tabby-idle-strip.webp",frames:6,fps:3.5},walk:{url:Js+"life/cat-tabby-roam-strip.webp",frames:8,fps:8}},"idle",.86,Ta.contactShadow,.28);Qi.group.position.set(Qe.spawns.cat.x,.28,Qe.spawns.cat.z);En.add(Qi.group);const Ws=new ip(Ir,{...Dy,portraitUrl:Js+"life/player-idle-strip.webp"}),Xs=new ip(Ir,{...Iy,portraitUrl:Js+"life/erik-idle-strip.webp"});En.add(Ws.group);En.add(Xs.group);function OM(){var s,r,o,l;const n=Oi;if(Ws.group.visible=n,Xs.group.visible=n,(s=Qt.setBodyVisible)==null||s.call(Qt,!n),(r=me.setBodyVisible)==null||r.call(me,!n),ve.setSeatedBodiesHidden(n),!n)return;const t=ve.getSeatedPositions(),e=t.player??{x:Qt.group.position.x,z:Qt.group.position.z},i=t.erik??{x:me.group.position.x,z:me.group.position.z};Ws.placeAt(e.x,e.z,.28),Xs.placeAt(i.x,i.z,.28),Ws.setFacingLeft(((o=Qt.getFlipX)==null?void 0:o.call(Qt))??!1),Xs.setFacingLeft(((l=me.getFlipX)==null?void 0:l.call(me))??!1),Ws.update(ai),Xs.update(ai)}const bs=new nt(new ba(.18,.34,24),new Ge({color:16770227,transparent:!0,opacity:0,side:Qn,depthWrite:!1}));bs.rotation.x=-Math.PI/2;bs.visible=!1;En.add(bs);let Qo=99;function HM(n,t,e){bs.position.set(n,t+.04,e),bs.scale.setScalar(.5),bs.visible=!0,Qo=0}const Dl=[],GM=new mi(.12,0);function Mp(n){const t=[16768931,15906155,16774624,14187594];for(let e=0;e<16;e++){const i=new nt(GM,new Ge({color:t[e%t.length],transparent:!0,opacity:.9})),s=e/16*Math.PI*2+Math.random()*.4,r=1.4+Math.random()*2.1;i.position.copy(n).add(new B((Math.random()-.5)*1.6,.2,(Math.random()-.5)*1.6)),En.add(i),Dl.push({mesh:i,vel:new B(Math.cos(s)*r,1.8+Math.random()*1.8,Math.sin(s)*r),life:0,maxLife:.65+Math.random()*.35})}}const $l=260,Il=new Float32Array($l*3),Sp=new Float32Array($l);for(let n=0;n<$l;n++)Il[n*3]=(Math.random()-.5)*32,Il[n*3+1]=Math.random()*14,Il[n*3+2]=(Math.random()-.5)*28,Sp[n]=1.1+Math.random()*1.3;const qh=new wn;qh.setAttribute("position",new li(Il,3));const Yh=new Pl(qh,new Bl({color:16251903,size:.22,transparent:!0,opacity:.85,depthWrite:!1}));Yh.visible=!1;En.add(Yh);let vr=!1,vi=!1,Oi=!1,ra=!1,Jn=0,rd=0;const Ne={kitchen:Sr.zoneTiers.kitchen,workshop:Sr.zoneTiers.workshop,bedroom:Sr.zoneTiers.bedroom,yard:Sr.zoneTiers.yard},yh=["Base","T1","T2"],VM={kitchen:"Kitchen",workshop:"Workshop",bedroom:"Bedroom & Radio",yard:"Yard"},od=document.getElementById("toast"),bp=document.getElementById("hint"),ta=document.getElementById("btn-action");let s0=0;function Oe(n){od.textContent=n,od.classList.add("show"),bp.classList.add("faded"),window.clearTimeout(s0),s0=window.setTimeout(()=>od.classList.remove("show"),2e3)}function wp(){document.querySelectorAll(".upg-btn").forEach(n=>{const t=n.dataset.zone,e=Ne[t];ve.setZoneTier(t,e),n.dataset.tier=String(e);const i=n.querySelector("[data-tier-label]");i&&(i.textContent=yh[e])})}const Kl=new NM(Ve,{onAdvanceDay:()=>{const{summary:n}=Ve.advanceDay(vi);Oe(n)},onResetState:()=>{Ve.reset();const n=Ve.get();for(const t of["kitchen","workshop","bedroom","yard"])Ne[t]=n.zoneTiers[t];vs=!1,Gi=!1,ve.setMealServed(!1),Ao(),wp(),Oe("Testdata nollställd (Dag 1)")}}),uo=new FM(n=>{Jh(n)},()=>{Ep()});function Ao(n){const t=Ve.getCraftedChairs();ve.setCraftedChairs(t);const e=n!==void 0?n:fn==="craft_chair";uo.setChairProgress(t,Mr,e)}wp();ve.setMealServed(Sr.tableMealServed);Ao(!1);document.querySelectorAll(".upg-btn").forEach(n=>{n.addEventListener("click",()=>{const t=n.dataset.zone,e=(Ne[t]+1)%3;if(!Ve.payUpgradeIfEnabled(t,e)){Oe("För lite resurser (slå på Gratis i testläge i Bas-fliken)");return}Ne[t]=e,Ve.setZoneTier(t,e),ve.setZoneTier(t,e),Rt&&Rt.zone===t&&e<Rt.minTier&&(Fe.releaseByOccupant("player"),Rt=null,Qt.setAnim("idle")),Ye&&Ye.zone===t&&e<Ye.minTier&&(Ye=null),xe&&xe.zone===t&&e<xe.minTier&&(Fe.releaseByOccupant("erik"),xe=null,me.setAnim("idle")),Ze&&Ze.zone===t&&e<Ze.minTier&&(Ze=null),n.dataset.tier=String(e);const i=n.querySelector("[data-tier-label]");i&&(i.textContent=yh[e]),Mp(ve.zoneCenters[t]),Oe(`${VM[t]} → ${yh[e]}`)})});const ad=document.getElementById("btn-night"),ld=document.getElementById("btn-snow"),cd=document.getElementById("btn-cam");ad.addEventListener("click",()=>{vr=!vr,ad.setAttribute("aria-pressed",String(vr)),ad.innerHTML=vr?'<span class="ico">☾</span><span class="lbl">Night</span>':'<span class="ico">☀</span><span class="lbl">Day</span>',Oe(vr?"Night · Warm lanterns lit":"Swedish afternoon sun")});ld.addEventListener("click",()=>{vi=!vi,ld.setAttribute("aria-pressed",String(vi)),ld.innerHTML=vi?'<span class="ico">❄</span><span class="lbl">Winter</span>':'<span class="ico">❄</span><span class="lbl">Summer</span>',ve.setSnow(vi),Yh.visible=vi,Oe(vi?"Winter snow settled":"Summer meadow restored")});cd.addEventListener("click",()=>{Oi=!Oi,cd.setAttribute("aria-pressed",String(Oi)),cd.innerHTML=Oi?'<span class="ico">◎</span><span class="lbl">Tactical</span>':'<span class="ico">⌂</span><span class="lbl">Base Cam</span>',ve.tacticalGroup.visible=Oi,Oe(Oi?"Tactical Cam · Sight cone & cover":"Base Cam · 2.5D cutaway")});let Pi=[],Ye=null,Rt=null;const r0=3.6;let Wn="none",xr=0,vs=Sr.tableMealServed,Gi=!1,br=0;const WM=2.8,Mh=4.5;let Ms=0;const o0=["P4 Beredskap: Solstormen bedarrar över Närke — klart och lugnt väder väntas imorgon.","Kortvåg: En gård nära Hallsberg meddelar att vägen söderut är farbar.","Kortvåg: Sprakig dragspelsmusik från en amatörradio i Örebro — stämningen stiger!","P4 Beredskap: Håll ved och vatten redo, nattfrosten dröjer sig kvar över slätten."],Co=document.createElement("div");Co.id="radio-progress";Co.style.cssText="position:fixed;left:50%;bottom:88px;transform:translateX(-50%);z-index:25;display:none;align-items:center;gap:10px;padding:7px 14px;border-radius:999px;background:rgba(42,30,20,0.88);border:1px solid rgba(235,186,102,0.55);color:#f8edd8;font:600 13px/1.2 system-ui,-apple-system,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,0.35);pointer-events:none;backdrop-filter:blur(4px);";Co.innerHTML='<span>📻 Lyssnar på radion</span><span style="width:92px;height:7px;border-radius:999px;background:rgba(255,240,200,0.18);overflow:hidden;display:inline-block;"><span id="radio-progress-fill" style="display:block;height:100%;width:0%;background:linear-gradient(90deg,#e6a84a,#ffe596);border-radius:999px;transition:width 80ms linear;"></span></span>';document.body.appendChild(Co);const XM=Co.querySelector("#radio-progress-fill");function fo(){const n=(Rt==null?void 0:Rt.id)==="radio"&&Pi.length===0&&Ms>0;if(Co.style.display=n?"flex":"none",n){const t=Math.max(0,Math.min(100,(Mh-Ms)/Mh*100));XM.style.width=t.toFixed(1)+"%"}}function qM(){Ms=0,fo();const n=Ve.completeRadioScan("player"),t=o0[(n.signals-1)%o0.length],e=n.leveledUp?" · Överlevnad NIVÅ UPP!":"";Oe(`📻 ${t} (+10 Humör · +25 XP)${e}`),Fe.releaseByOccupant("player"),Rt=null,ve.setStationOccupied("radio",null),Qt.group.visible=!0,Qt.setAnim("idle")}let fn="none",wr=0,zi="wood",dd="wood",$o=0,_a=[...Qe.spawns.erikSpots];const YM=["workbench","well","utekok"],ZM=.72,$M=2.5;let gi=[],Ze=null,xe=null,_s=1.6,Ar=0;function Zh(n){((xe==null?void 0:xe.id)===n||(Ze==null?void 0:Ze.id)===n)&&(Fe.releaseByOccupant("erik"),xe=null,Ze=null,Ar=(Ar+1)%_a.length,gi=Vs({x:me.group.position.x,z:me.group.position.z},_a[Ar]),_s=2.6)}function $h(n){return n==="table_seat_front_left"?Ve.getCraftedChairs()>=1:n==="table_seat_front_right"?Ve.getCraftedChairs()>=2:!0}function Kh(n,t){let e=null,i=1/0;for(const s of fp){if(!$h(s))continue;const r=Fe.get(s);if(!r)continue;const o=t!=="player"&&((Rt==null?void 0:Rt.id)===s||(Ye==null?void 0:Ye.id)===s),l=t!=="erik"&&((xe==null?void 0:xe.id)===s||(Ze==null?void 0:Ze.id)===s);if(o||l)continue;const c=Math.hypot(n.x-r.standPos.x,n.z-r.standPos.z);c<i&&(i=c,e=r)}return e}function KM(){return jn(xe==null?void 0:xe.id)||jn(Ze==null?void 0:Ze.id)}function jM(){const n=Kh({x:me.group.position.x,z:me.group.position.z},"erik");n&&(Fe.releaseByOccupant("erik"),xe=null,Ze=n,gi=Vs({x:me.group.position.x,z:me.group.position.z},n.standPos))}function Tp(){if(Ve.get().tableMealServed||vs)return Oe("Mat står redan på bordet — ät upp den först!"),!1;const n=Fe.get("counter");return n?(Wn="chop",xr=0,Mi(n.standPos,n,!0),Oe("Går till bänken för att laga mat..."),!0):!1}function jh(n){zi=n,uo.setSelected(n)}function Jh(n){n&&pp(n)&&jh(n);const t=Fe.get("workbench");return t?Ne[t.zone]<t.minTier?(Mi(t.standPos,null),Oe(t.coldMessage),!1):(fn="craft",wr=0,Mi(t.standPos,t,!1,!0),Ao(),Oe(oo[zi].startToast),!0):!1}function Ep(){if(Ve.getCraftedChairs()>=Mr)return Oe("Köksbordet har redan 2 snickrade stolar framför bordet (2/2)"),!1;const n=Fe.get("workbench");return n?Ne[n.zone]<n.minTier?(Mi(n.standPos,null),Oe("Uppgradera Verkstad till T1 (gratis) för att snickra stolar"),!1):(jh("wood"),fn="craft_chair",wr=0,Mi(n.standPos,n,!1,!0),Ao(),Oe("Går till arbetsbänken för att snickra en köksstol (Gratis)..."),!0):!1}function Qh(){return vs||Ve.get().tableMealServed}function JM(n){if(!Qh())return!1;if(Gi&&(!n||(Rt==null?void 0:Rt.id)===n||(Ye==null?void 0:Ye.id)===n))return!0;let t=null;if(n&&jn(n)&&$h(n)&&(t=Fe.get(n)??null),t||(t=Kh({x:Qt.group.position.x,z:Qt.group.position.z},"player")),!t){if(t=Fe.get("table_seat_left")??null,!t)return!1;Zh(t.id)}return Mi(t.standPos,t),Gi=!0,br=0,Oe("Sätter sig och äter varm gryta"),!0}function QM(){if(Gi=!1,br=0,Ms=0,fo(),Qh()){const n=KM();Ve.eatTableMeal("player",!n),n||(vs=!1,ve.setMealServed(!1)),Oe("Mätt & varm (+Hunger, +Energi)")}Fe.releaseByOccupant("player"),Rt=null,Qt.setAnim("idle")}function Mi(n,t=null,e=!1,i=!1){Gi=!1,br=0,e||(Wn="none",xr=0),i||(fn="none",wr=0),Fe.releaseByOccupant("player"),Rt=null,Ye=t,t&&Zh(t.id);const s=(t==null?void 0:t.id)==="counter"||(t==null?void 0:t.id)==="stove";Pi=Vs({x:Qt.group.position.x,z:Qt.group.position.z},n,s);const r=wa(n)==="yard"?0:.28;HM(n.x,r,n.z),bp.classList.add("faded")}function tu(n){if(n==="counter"||n==="stove")return Tp();if(n==="workbench")return Jh();if(jn(n)&&!$h(n))return Oe("Snickra en stol vid arbetsbänken först"),!1;if((n==="table_serve"||jn(n))&&Qh())return JM(jn(n)?n:void 0);const t=Fe.get(n);return t?Ne[t.zone]<t.minTier?(Mi(t.standPos,null),Oe(t.coldMessage),!1):(Mi(t.standPos,t),Oe(`Walking to ${t.label}`),!0):!1}let Bi=null;ta.addEventListener("click",()=>{Bi&&tu(Bi.id)});const a0=[{x:-3.2,z:-.7},{x:4.1,z:-1.7},{x:1.8,z:.8},{x:-1.4,z:3.9}];let hd=[],ud=1.6,fd=0;function l0(){const n=(Rt==null?void 0:Rt.id)??(Ye==null?void 0:Ye.id);return n==="counter"||n==="stove"}function pd(n,t,e,i,s=!1){if(t.length===0)return!1;const r=t[0],o=r.x-n.group.position.x,l=r.z-n.group.position.z,c=Math.hypot(o,l);Math.abs(o)>.04&&n.setFlipX(o<0),c<=e*i+.04?(n.group.position.x=r.x,n.group.position.z=r.z,t.shift()):(n.group.position.x+=o/c*e*i,n.group.position.z+=l/c*e*i);const d=Gl({x:n.group.position.x,z:n.group.position.z},s);n.group.position.x=d.x,n.group.position.z=d.z;const h=wa(d)==="yard"?0:.28;return n.group.position.y+=(h-n.group.position.y)*Math.min(1,i*12),t.length>0}const ns=new B(0,.4,.3);let bo=window.innerWidth<520?1.38:.96;function Sh(){ns.x=Math.max(-7.5,Math.min(7.5,ns.x)),ns.z=Math.max(-5,Math.min(6.5,ns.z)),bo=Math.max(.68,Math.min(1.9,bo))}function Ap(n){rd+=((Oi?1:0)-rd)*Math.min(1,n*5.5);const e=new B(0,14.5,16.5),i=new B(0,22,6.2),s=e.lerp(i,rd).multiplyScalar(bo);ai.position.copy(ns).add(s),ai.lookAt(ns.x,.2,ns.z)}const md=new qg,gd=new ft,Xi=new Map;let Cr=null,Tr=null,va=!1,po=0;function tS(n,t){const e=Es.getBoundingClientRect();gd.x=(n-e.left)/e.width*2-1,gd.y=-((t-e.top)/e.height)*2+1,md.setFromCamera(gd,ai);const i=[];for(const o of Fe.all())for(const l of o.hitMeshes){let c=!0,d=l;for(;d;){if(!d.visible){c=!1;break}d=d.parent}c&&i.push(l)}const s=md.intersectObjects(i,!1);if(s.length>0){const o=s[0].object.userData.station;if(Fe.get(o)){tu(o);return}}const r=md.intersectObjects(ve.walkableMeshes,!1);if(r.length>0){const o=r[0].point;Mi({x:o.x,z:o.z},null)}}Es.addEventListener("pointerdown",n=>{if(!Kl.isDrawerOpen()){if(Es.setPointerCapture(n.pointerId),Xi.set(n.pointerId,{x:n.clientX,y:n.clientY}),Xi.size===1)Cr={x:n.clientX,y:n.clientY},Tr={x:n.clientX,y:n.clientY},va=!1;else if(Xi.size===2){const t=[...Xi.values()];po=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y),va=!0}}});Es.addEventListener("pointermove",n=>{if(Xi.has(n.pointerId)){if(Xi.set(n.pointerId,{x:n.clientX,y:n.clientY}),Xi.size===2){const t=[...Xi.values()],e=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y);po>0&&(bo*=po/Math.max(10,e),Sh()),po=e;return}if(Cr&&Tr){if(Math.hypot(n.clientX-Cr.x,n.clientY-Cr.y)>9&&(va=!0),va){const e=n.clientX-Tr.x,i=n.clientY-Tr.y,s=.024*bo;ns.x-=e*s,ns.z-=i*s,Sh()}Tr={x:n.clientX,y:n.clientY}}}});Es.addEventListener("pointerup",n=>{Xi.delete(n.pointerId),Xi.size===0&&(!va&&Cr&&tS(n.clientX,n.clientY),Cr=null,Tr=null,po=0)});Es.addEventListener("pointercancel",n=>{Xi.delete(n.pointerId),Cr=null,Tr=null,po=0});Es.addEventListener("wheel",n=>{n.preventDefault(),bo*=n.deltaY>0?1.07:.93,Sh()},{passive:!1});window.addEventListener("resize",()=>{ai.aspect=window.innerWidth/window.innerHeight,ai.updateProjectionMatrix(),Rs.setSize(window.innerWidth,window.innerHeight)});const eS={0:new se(11708828),1:new se(14143166),2:new se(15590095)},nS={0:new se(4871531),1:new se(6581373),2:new se(8156786)},iS=new se(16578282),sS=new se(14542576),rS=new se(6190745),oS=new se(16754773),aS=new se(16743994),_d=new se,c0=new se;function Cp(n,t,e){const i=wa({x:n,z:t});if(i==="yard")_d.copy(vi?sS:iS).lerp(rS,Jn);else{const o=Ne[i];_d.copy(eS[o]).lerp(nS[o],Jn)}let s=0,r=!1;for(const o of ve.warmLights){if(o.light.intensity<=.05||o.light.parent&&!o.light.parent.visible||o.zone==="yard"!==(i==="yard"))continue;const c=n-o.light.position.x,d=t-o.light.position.z,h=c*c+d*d,u=Math.max(3.2,o.light.distance*.85);if(h<u*u){const f=Math.sqrt(h),v=Math.pow(1-f/u,1.5)*Math.min(1,o.light.intensity/3);o.zone==="kitchen"&&Ne.kitchen===0&&v>s&&(r=!0),s=Math.min(.78,s+v*(.42+Jn*.36))}}if(e.copy(_d),s>.01){const o=r?aS:oS;e.lerp(o,s*.55),e.r=Math.min(1.08,e.r+s*.22),e.g=Math.min(1.02,e.g+s*.13),e.b=Math.min(.96,e.b+s*.04)}return i==="yard"?Hs.lerp(.78,.42,Jn):Hs.lerp(.72,.48,Jn)}function lS(n,t){return Cp(n.x,n.z,t)}function vd(n,t){const e=Cp(n.group.position.x,n.group.position.z,c0);n.setLighting(c0,e,t)}let d0=performance.now(),hr=0;const xd=new se;function Rp(n){var k,N;requestAnimationFrame(Rp);const t=Math.min(.05,(n-d0)/1e3);d0=n,hr+=t,Ap(t),Jn+=((vr?1:0)-Jn)*Math.min(1,t*3.8);const i=vi?zM:xp;xd.copy(i).lerp(BM,Jn),En.background.copy(xd),En.fog.color.copy(xd),Si.intensity=Hs.lerp(vi?1.45:1.55,.14,Jn),Si.color.setRGB(Hs.lerp(1,.48,Jn),Hs.lerp(.9,.58,Jn),Hs.lerp(.75,.85,Jn)),yp.intensity=Hs.lerp(.92,.21,Jn),ve.setNight(Jn);const s=Fe.getActiveStationIds();ve.setActiveStations(s);const r=s.has("stove"),o=s.has("workbench"),l=s.has("utekok");for(const R of ve.warmLights){const E=(!R.light.parent||R.light.parent.visible)&&Ne[R.zone]>=R.minTier,F=1+Math.sin(hr*7.5+R.light.position.x*2)*R.flicker*.25+Math.sin(hr*13.2)*R.flicker*.12,Q=R.zone==="kitchen"?Ne.kitchen===0?.48:Ne.kitchen===1?.54:.6:R.zone==="workshop"&&o?.55:.18,et=Hs.lerp(Q,1.35,Jn);let ct=1;R.zone==="kitchen"&&r&&(ct=Ne.kitchen===0?1.48:1.25),R.zone==="workshop"&&o&&(ct=1.38),R.zone==="yard"&&l&&R.light.position.x<-5&&(ct=1.32),R.light.intensity=E?R.baseIntensity*et*F*ct:0}const c=fn==="carry_store";if(pd(Qt,Pi,c?r0*ZM:r0,t,l0()))Qt.setAnim(c?"carry_box":Wn==="carry_serve"?"carry":"walk");else if(Ye)if(Ne[Ye.zone]>=Ye.minTier)if(Zh(Ye.id),Fe.reserve(Ye.id,"player"),Rt=Ye,Ye=null,Qt.setFlipX(jf(Rt)),Qt.setAnim(Ml(Rt.verb,n0,{tier:Ne[Rt.zone],anchor:Rt,craftCategory:zi})),Oe(Rt.id==="workbench"?fn==="craft_chair"?"Snickrar en ny köksstol vid arbetsbänken...":oo[zi].workToast:Rt.activeToast(Ne[Rt.zone])),Wn==="chop"&&Rt.id==="counter")xr=3.4;else if(Wn==="cook"&&Rt.id==="stove")xr=3.8;else if(Gi&&jn(Rt.id))br=WM,Qt.setAnim("eat");else if(Wn==="carry_serve"&&Rt.id==="table_serve"){const R=Ve.completeMealCook(Ne.kitchen);vs=!0,ve.setMealServed(!0);const b=R.leveledUp?" · Matlagning NIVA UPP!":"";Oe(`Mat serverad! +${R.yieldMeals} Måltid (+28 XP)${b}`),jM(),Wn="served_pause",xr=1.1}else if((fn==="craft"||fn==="craft_chair")&&Rt.id==="workbench")wr=fn==="craft_chair"?3.2:3.6;else if(fn==="carry_store"&&Rt.id==="hall_storage"){const R=Ve.completeWorkbenchCraft("player",Ne.workshop);ve.setCraftStored(!1),Qt.setAnim("place_box");const b=R.unlockedGear?` · Ny: ${R.unlockedGear}!`:"";Oe(`${oo[zi].doneToast} +${R.virkeGain} Virke (+${oo[zi].xp} XP)${b}`),fn="stored_pause",wr=$M}else Rt.id==="radio"?(Ms=Mh,fo()):(Rt.id==="well"||Rt.id==="bed"||Rt.id==="utekok")&&($o=2.8);else Oe(Ye.coldMessage),Ye=null,Rt=null,Wn="none",Qt.setAnim("idle");else if(Rt)if(Ne[Rt.zone]>=Rt.minTier){if(fn==="stored_pause"&&Rt.id==="hall_storage"?Qt.setAnim("place_box"):Qt.setAnim(Gi&&jn(Rt.id)?"eat":Ml(Rt.verb,n0,{tier:Ne[Rt.zone],anchor:Rt,craftCategory:zi})),Gi&&jn(Rt.id)&&(br-=t,br<=0&&QM()),Rt.id==="radio"&&Ms>0&&(Ms-=t,fo(),Ms<=0&&qM()),$o>0&&($o-=t,$o<=0&&Rt)){const R=Rt.id;if(R==="workbench"){const b=Ve.completeWorkbenchCraft("player",Ne.workshop),E=b.unlockedGear?` · Ny: ${b.unlockedGear}!`:"";Oe(`+${b.virkeGain} Virke (+24 Snickeri XP)${E}`)}else if(R==="well"){const b=Ve.completeWellDraw("player",Ne.yard);Oe(`+${b.waterGain} Vatten (+18 Överlevnad XP)`)}else if(R==="radio"){const b=Ve.completeRadioScan("player");Oe(`Radiosignal #${b.signals} mottagen! (+25 Överlevnad XP)`)}else if(R==="bed")Ve.completeBedRest("player",Ne.bedroom),Oe("Utvilad! +Energi & +Värme");else if(R==="utekok"){const b=Ve.completeMealCook(Ne.yard);Oe(`Utekök klart! +${b.yieldMeals} Måltider (+28 XP)`)}$o=4.2}if(Wn!=="none"&&(xr-=t,xr<=0))if(Wn==="chop"){const R=Fe.get("stove");R&&(Wn="cook",Mi(R.standPos,R,!0))}else if(Wn==="cook"){const R=Fe.get("table_serve");R&&(Wn="carry_serve",Mi(R.standPos,R,!0),Oe("Carrying hot stew to the kitchen table..."))}else Wn==="served_pause"&&(Fe.releaseByOccupant("player"),Rt=null,Wn="none",Qt.setAnim("idle"));if(fn!=="none"&&(wr-=t,wr<=0))if(fn==="craft"){const R=Fe.get("hall_storage");R&&(fn="carry_store",Mi(R.standPos,R,!1,!0),Oe(oo[zi].carryToast))}else if(fn==="craft_chair"){const R=Ve.completeChairCraft("player");fn="none",Fe.releaseByOccupant("player"),Rt=null,Qt.setAnim("idle"),Ao();const b=R.craftedChairs===1?"table_seat_front_left":"table_seat_front_right",E=ve.getSeatSurface(b);E&&Mp(new B(E.seatCenter.x,E.seatTopY+.35,E.seatCenter.z));const F=R.leveledUp?" · Snickeri NIVÅ UPP!":"";Oe("Ny köksstol placerad framför bordet! ("+R.craftedChairs+"/"+R.maxChairs+" · +"+R.xp+" XP)"+F)}else fn==="stored_pause"&&(ve.setCraftStored(!0),Fe.releaseByOccupant("player"),Rt=null,fn="none",Qt.setAnim("idle"))}else Fe.releaseByOccupant("player"),Rt=null,Wn="none",Qt.setAnim("idle");else Qt.setAnim("idle");{const R=Fe.get("workbench"),b=!!R&&Ne[R.zone]>=R.minTier,E=(Rt==null?void 0:Rt.id)==="workbench"||(Ye==null?void 0:Ye.id)==="workbench",F=(xe==null?void 0:xe.id)==="workbench",Q=(Bi==null?void 0:Bi.id)==="workbench",et=fn==="craft"||fn==="craft_chair",ct=b&&!Kl.isDrawerOpen()&&(Q||E||et);uo.setVisible(ct),uo.setChairProgress(Ve.getCraftedChairs(),Mr,fn==="craft_chair");const lt=E||et?zi:F?dd:zi,ht=(Rt==null?void 0:Rt.id)==="workbench"||(xe==null?void 0:xe.id)==="workbench";ve.setCraftCategoryProps(lt,b&&ht),ve.setWorkbenchCrafting(b&&ht),Fe.setCraftCategory(lt)}let h=null,u=2.45;for(const R of Fe.all()){if(jn(R.id)||R.id==="table_serve"||Ne[R.zone]<R.minTier)continue;const b=Math.hypot(Qt.group.position.x-R.standPos.x,Qt.group.position.z-R.standPos.z);b<u&&(u=b,h=R)}if(Bi=h,Bi&&!Rt?((Bi.id==="counter"||Bi.id==="stove")&&(Ve.get().tableMealServed||vs)?ta.textContent="Mat står på bordet":ta.textContent=Bi.actionLabel(Ne[Bi.zone]),ta.classList.remove("hidden")):ta.classList.add("hidden"),gi.length>0){const R=jn(Ze==null?void 0:Ze.id)?2.85:1.85;pd(me,gi,R,t),me.setAnim("walk")}else if(Ze)if(jn(Ze.id)&&((Rt==null?void 0:Rt.id)===Ze.id||(Ye==null?void 0:Ye.id)===Ze.id)){const R=Kh({x:me.group.position.x,z:me.group.position.z},"erik");R?(Ze=R,gi=Vs({x:me.group.position.x,z:me.group.position.z},R.standPos)):(Ze=null,_s=1.5)}else Ne[Ze.zone]>=Ze.minTier&&Fe.reserve(Ze.id,"erik")?(xe=Ze,Ze=null,me.setFlipX(jf(xe)),me.setAnim(Ml(xe.verb,i0,{tier:Ne[xe.zone],anchor:xe,craftCategory:dd})),jn(xe.id)?(_s=9.5,Oe("Erik sat down to enjoy the warm stew!")):_s=5.5+Math.random()*2.5):(Ze=null,_s=1.2);else if(me.setAnim(xe?Ml(xe.verb,i0,{tier:Ne[xe.zone],anchor:xe,craftCategory:dd}):"idle"),_s-=t,_s<=0){if(xe){if(jn(xe.id)&&(vs||Ve.get().tableMealServed)){const b=Gi||jn(Rt==null?void 0:Rt.id)||jn(Ye==null?void 0:Ye.id),E=Ve.eatTableMeal("erik",!b);b||(vs=!1,ve.setMealServed(!1)),Oe(`Erik åt upp grytan! +${E.hungerGain} Hunger, +${E.humorGain} Humör`)}else if(xe.id==="workbench"){const b=Ve.completeWorkbenchCraft("erik",Ne.workshop);Oe(`Erik snickrade: +${b.virkeGain} Virke`)}else if(xe.id==="well"){const b=Ve.completeWellDraw("erik",Ne.yard);Oe(`Erik hämtade vatten: +${b.waterGain} Vatten`)}Fe.releaseByOccupant("erik"),xe=null}const R=Math.random()<.72?Fe.pickNpcAnchor("erik",Ne,YM):null;R?(Ze=R,gi=Vs({x:me.group.position.x,z:me.group.position.z},R.standPos)):(Ar=(Ar+1)%_a.length,gi=Vs({x:me.group.position.x,z:me.group.position.z},_a[Ar]),_s=3+Math.random()*2.2)}fn==="stored_pause"&&(Rt==null?void 0:Rt.id)==="hall_storage"?(Qt.setAnim("place_box"),Qt.setPlaybackRate(1),Qt.getFrame()>=3&&ve.setCraftStored(!0)):Qt.setPlaybackRate(1),ve.setStationOccupied("workbench",null);let f=!1,m=!1;for(const R of fp){const b=(Rt==null?void 0:Rt.id)===R&&Pi.length===0?{occupant:"player",variant:"eat"}:(xe==null?void 0:xe.id)===R&&gi.length===0?{occupant:"erik",variant:"eat"}:null;ve.setStationOccupied(R,b),(b==null?void 0:b.occupant)==="player"&&(f=!0),(b==null?void 0:b.occupant)==="erik"&&(m=!0)}const v=(Rt==null?void 0:Rt.id)==="radio"&&Pi.length===0&&Ne.bedroom>=1?{occupant:"player",variant:"radio"}:null;ve.setStationOccupied("radio",v),v&&(f=!0),fo(),Qt.group.visible=!f,me.group.visible=!m;const y=Pi.length===0&&Rt?ve.getWorktopSurface(Rt.id):null,g=gi.length===0&&xe?ve.getWorktopSurface(xe.id):null,p=(Rt==null?void 0:Rt.id)==="workbench"&&Pi.length===0,C=(xe==null?void 0:xe.id)==="workbench"&&gi.length===0,A=fn==="stored_pause"&&(Rt==null?void 0:Rt.id)==="hall_storage"&&Pi.length===0,T=((Rt==null?void 0:Rt.id)==="counter"||(Rt==null?void 0:Rt.id)==="stove")&&Pi.length===0;Zf(Qt,p||A||T),Zf(me,C),y&&(p||A||(Rt==null?void 0:Rt.id)==="counter"||(Rt==null?void 0:Rt.id)==="stove")&&(Qt.group.position.x=y.standPos.x,Qt.group.position.z=y.standPos.z,Qt.setFlipX(y.facingFlipX)),g&&C&&(me.group.position.x=g.standPos.x,me.group.position.z=g.standPos.z,me.setFlipX(g.facingFlipX));{const R=Qt.group.position,b=me.group.position,E=b.x-R.x,F=b.z-R.z,Q=Math.hypot(E,F);if(Q>.001&&Q<.72&&Pi.length===0&&gi.length===0){const lt=(.72-Q)*.5,ht=E/Q,yt=F/Q;xe?Rt||(R.x-=ht*lt,R.z-=yt*lt):(b.x+=ht*lt,b.z+=yt*lt)}const et=Gl({x:R.x,z:R.z},l0());R.x=et.x,R.z=et.z;const ct=Gl({x:b.x,z:b.z});b.x=ct.x,b.z=ct.z}if(!f&&Pi.length===0&&(Rt==null?void 0:Rt.id)==="bed"?(Qt.setAnim("sleep"),ve.applyBedRest(Qt,!0),ra=!0):ra&&(ve.applyBedRest(Qt,!1),ra=!1,Qt.group.position.y=wa({x:Qt.group.position.x,z:Qt.group.position.z})==="yard"?0:.28,Qt.getAnim()==="sleep"&&Qt.setAnim("idle")),hd.length>0?(pd(Qi,hd,1.45,t),Qi.setAnim("walk")):(Qi.setAnim("idle"),ud-=t,ud<=0&&(fd=(fd+1)%a0.length,hd=Vs({x:Qi.group.position.x,z:Qi.group.position.z},a0[fd]),ud=2.8+Math.random()*3)),vd(Qt,t),vd(me,t),vd(Qi,t),Qt.update(t,ai),me.update(t,ai),Qi.update(t,ai),ve.updateStationStates(t,ai,lS),ve.updateProps(hr,ai),Fe.update(t,hr,Ne),window.__hd2dState={currentBaseId:Qe.id,currentBaseName:Qe.name,playerAnim:Qt.getAnim(),playerFrame:Qt.getFrame(),playerPos:{x:+Qt.group.position.x.toFixed(2),z:+Qt.group.position.z.toFixed(2)},playerWallViolation:Qf({x:Qt.group.position.x,z:Qt.group.position.z}),erikPos:{x:+me.group.position.x.toFixed(2),z:+me.group.position.z.toFixed(2)},erikWallViolation:Qf({x:me.group.position.x,z:me.group.position.z}),zoneTiers:{...Ne},isNight:vr,workingStation:(Rt==null?void 0:Rt.id)??null,erikStation:(xe==null?void 0:xe.id)??null,erikAnim:me.getAnim(),mealStep:Wn,mealServed:vs,playerEatingMeal:Gi,playerEatTimer:+br.toFixed(2),workshopStep:fn,craftCategory:zi,craftedChairs:Ve.getCraftedChairs(),craftPickerVisible:uo.isVisible(),activeStations:[...s],stationStates:ve.getStationStates(),playerVisible:Qt.group.visible,erikVisible:me.group.visible,isTactical:Oi,playerIconVisible:Ws.group.visible,erikIconVisible:Xs.group.visible,playerBodyVisible:Qt.group.visible&&(((k=Qt.isBodyVisible)==null?void 0:k.call(Qt))??!0),erikBodyVisible:me.group.visible&&(((N=me.isBodyVisible)==null?void 0:N.call(me))??!0),playerIconPos:{x:+Ws.group.position.x.toFixed(2),z:+Ws.group.position.z.toFixed(2)},erikIconPos:{x:+Xs.group.position.x.toFixed(2),z:+Xs.group.position.z.toFixed(2)},surfaces:ve.getSurfacesSummary()},Oi&&(ve.sightConePivot.rotation.y=Math.PI*.85+Math.sin(hr*.75)*.52),Qo<.55){Qo+=t;const R=Qo/.55;bs.scale.setScalar(.6+R*1.45),bs.material.opacity=(1-R)*.85,Qo>=.55&&(bs.visible=!1)}for(let R=Dl.length-1;R>=0;R--){const b=Dl[R];if(b.life+=t,b.life>=b.maxLife){En.remove(b.mesh),b.mesh.material.dispose(),Dl.splice(R,1);continue}b.vel.y-=4.2*t,b.mesh.position.addScaledVector(b.vel,t);const E=b.life/b.maxLife;b.mesh.scale.setScalar(1-E*.7),b.mesh.material.opacity=(1-E)*.9}if(vi){const R=qh.attributes.position;for(let b=0;b<$l;b++){let E=R.getY(b)-Sp[b]*t,F=R.getX(b)+Math.sin(hr*1.2+b)*.35*t;E<.1&&(E=13.5,F=(Math.random()-.5)*32),R.setXY(b,F,E)}R.needsUpdate=!0}OM(),Rs.render(En,ai)}window.__hd2dScene=En;window.__hd2dGoToStation=n=>tu(n);window.__hd2dStartMealFlow=()=>Tp();window.__hd2dProject=(n,t,e)=>{const i=new B(n,t,e).project(ai),s=Es.getBoundingClientRect();return{x:s.left+(i.x+1)/2*s.width,y:s.top+(1-i.y)/2*s.height}};window.__hd2dStartWorkshopFlow=n=>Jh(n);window.__hd2dStartChairCraftFlow=()=>Ep();window.__hd2dSetCraftedChairs=n=>{const t=Ve.setCraftedChairs(n);return Ao(),t};window.__hd2dSetCraftCategory=n=>pp(n)?(jh(n),!0):!1;window.__hd2dWalkPlayerTo=(n,t)=>Mi({x:n,z:t},null);window.__hd2dGameState=()=>Ve.get();window.__hd2dOpenSheet=n=>Kl.open(n);window.__hd2dCloseSheet=()=>Kl.close();window.__hd2dAssignErik=n=>{const t=Fe.get(n);return!t||Ne[t.zone]<t.minTier?!1:(Fe.releaseByOccupant("erik"),xe=null,Ze=t,gi=Vs({x:me.group.position.x,z:me.group.position.z},t.standPos),!0)};const yd=document.getElementById("btn-base-prev"),Md=document.getElementById("btn-base-next"),ws=document.getElementById("btn-base-picker"),h0=document.getElementById("base-ico"),u0=document.getElementById("base-idx"),f0=document.getElementById("base-name"),qi=document.getElementById("base-modal"),Sd=document.getElementById("base-modal-body"),bd=document.getElementById("base-modal-close");function Pp(){h0&&(h0.textContent=Qe.icon),u0&&(u0.textContent=`${Qe.index}/9`),f0&&(f0.textContent=Qe.name)}function cS(){Sd&&(Sd.innerHTML=ky.map(n=>{const t=n.bases.map(e=>{const i=e.id===Qe.id,s=i?'<span class="base-badge active">Aktiv</span>':e.ready?'<span class="base-badge ready">Redo</span>':'<span class="base-badge soon">Kommer snart</span>';return`<button class="base-item${i?" active":""}" type="button" data-base-id="${e.id}"${e.ready?"":" disabled"}>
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
        <span class="base-group-title">${n.label}</span>
        <span class="base-group-region">${n.region}</span>
      </div>
      <div class="base-list">${t}</div>
    </section>`}).join(""),Sd.querySelectorAll(".base-item[data-base-id]").forEach(n=>{n.addEventListener("click",()=>{const t=n.dataset.baseId;t&&(Jl(t),jl())})}))}function dS(){qi&&(cS(),qi.classList.remove("hidden"),ws==null||ws.setAttribute("aria-expanded","true"))}function jl(){qi&&(qi.classList.add("hidden"),ws==null||ws.setAttribute("aria-expanded","false"))}function Jl(n){const t=ga(n);if(!t.ready)return!1;if(t.id===Qe.id)return!0;ra&&(ve.applyBedRest(Qt,!1,"bed"),ra=!1),Pi=[],Ye=null,Rt=null,Wn="none",Gi=!1,Ms=0,fo(),fn="none",uo.setVisible(!1),gi=[],Ze=null,xe=null,_s=1.8,Fe.clear(),En.remove(ve.root),ve.dispose(),Qe=t,Ve.setBaseId(Qe.id),mp(Qe.mirrorX),_a=[...Qe.spawns.erikSpots],Ar=0,ve=up(Ta,Ir,Qe.id),En.add(ve.root);for(const e of ve.anchors)Fe.register(e);for(const e of["kitchen","workshop","bedroom","yard"])ve.setZoneTier(e,Ne[e]);return ve.setSnow(vi),ve.setNight(Jn),ve.tacticalGroup.visible=Oi,ve.setCraftedChairs(Ve.getCraftedChairs()),ve.setMealServed(Ve.get().tableMealServed),Qt.group.visible=!0,Qt.setAnim("idle"),Qt.group.position.set(Qe.spawns.player.x,.28,Qe.spawns.player.z),me.group.visible=!0,me.setAnim("idle"),me.group.position.set(Qe.spawns.erik.x,0,Qe.spawns.erik.z),Qi.group.position.set(Qe.spawns.cat.x,.28,Qe.spawns.cat.z),ns.set(0,0,0),Pp(),Oe(`${Qe.icon} Bytte bas till ${Qe.name}`),!0}yd==null||yd.addEventListener("click",n=>{n.stopPropagation(),Jl(sp(Qe.id,-1).id)});Md==null||Md.addEventListener("click",n=>{n.stopPropagation(),Jl(sp(Qe.id,1).id)});ws==null||ws.addEventListener("click",n=>{n.stopPropagation(),qi!=null&&qi.classList.contains("hidden")?dS():jl()});bd==null||bd.addEventListener("click",()=>jl());qi==null||qi.addEventListener("click",n=>{n.target===qi&&jl()});Pp();window.__hd2dSwitchBase=n=>Jl(n);Ap(1);requestAnimationFrame(Rp);
