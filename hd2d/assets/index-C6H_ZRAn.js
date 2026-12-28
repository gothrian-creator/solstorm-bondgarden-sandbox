var rp=Object.defineProperty;var op=(i,t,e)=>t in i?rp(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var re=(i,t,e)=>op(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bc="175",ap=0,Fh=1,lp=2,du=1,uu=2,Ei=3,es=0,In=1,En=2,ji=0,fr=1,ga=2,Oh=3,zh=4,cp=5,bs=100,hp=101,dp=102,up=103,fp=104,pp=200,mp=201,gp=202,_p=203,Vl=204,Wl=205,vp=206,xp=207,Mp=208,yp=209,Sp=210,bp=211,Ep=212,wp=213,Tp=214,Xl=0,Yl=1,ql=2,vr=3,Zl=4,$l=5,Kl=6,Jl=7,fu=0,Ap=1,Rp=2,Qi=0,Cp=1,Pp=2,Lp=3,pu=4,Dp=5,Ip=6,Up=7,mu=300,xr=301,Mr=302,jl=303,Ql=304,Aa=306,Ds=1e3,ti=1001,tc=1002,ii=1003,Np=1004,So=1005,hn=1006,Va=1007,As=1008,Di=1009,gu=1010,_u=1011,Qr=1012,kc=1013,Is=1014,Ai=1015,ho=1016,Hc=1017,Gc=1018,to=1020,vu=35902,xu=1021,Mu=1022,ei=1023,yu=1024,Su=1025,eo=1026,no=1027,bu=1028,Vc=1029,Eu=1030,Wc=1031,Xc=1033,aa=33776,la=33777,ca=33778,ha=33779,ec=35840,nc=35841,ic=35842,sc=35843,rc=36196,oc=37492,ac=37496,lc=37808,cc=37809,hc=37810,dc=37811,uc=37812,fc=37813,pc=37814,mc=37815,gc=37816,_c=37817,vc=37818,xc=37819,Mc=37820,yc=37821,da=36492,Sc=36494,bc=36495,wu=36283,Ec=36284,wc=36285,Tc=36286,Fp=3200,Op=3201,Tu=0,zp=1,Zi="",Ve="srgb",yr="srgb-linear",_a="linear",Be="srgb",Vs=7680,Bh=519,Bp=512,kp=513,Hp=514,Au=515,Gp=516,Vp=517,Wp=518,Xp=519,Ac=35044,kh="300 es",Ri=2e3,va=2001;class Tr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hh=1234567;const pr=Math.PI/180,io=180/Math.PI;function hi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function Yc(i,t){return(i%t+t)%t}function Yp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function qp(i,t,e){return i!==t?(e-i)/(t-i):0}function $r(i,t,e){return(1-e)*i+e*t}function Zp(i,t,e,n){return $r(i,t,1-Math.exp(-e*n))}function $p(i,t=1){return t-Math.abs(Yc(i,t*2)-t)}function Kp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Jp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function jp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Qp(i,t){return i+Math.random()*(t-i)}function t0(i){return i*(.5-Math.random())}function e0(i){i!==void 0&&(Hh=i);let t=Hh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function n0(i){return i*pr}function i0(i){return i*io}function s0(i){return(i&i-1)===0&&i!==0}function r0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function o0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function a0(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),m=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*_,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*_,a*c);break;case"ZYZ":i.set(l*_,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Yi={DEG2RAD:pr,RAD2DEG:io,generateUUID:hi,clamp:ve,euclideanModulo:Yc,mapLinear:Yp,inverseLerp:qp,lerp:$r,damp:Zp,pingpong:$p,smoothstep:Kp,smootherstep:Jp,randInt:jp,randFloat:Qp,randFloatSpread:t0,seededRandom:e0,degToRad:n0,radToDeg:i0,isPowerOfTwo:s0,ceilPowerOfTwo:r0,floorPowerOfTwo:o0,setQuaternionFromProperEuler:a0,normalize:ze,denormalize:Qn};class Bt{constructor(t=0,e=0){Bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class me{constructor(t,e,n,s,r,o,a,l,c){me.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],m=n[5],_=n[8],v=s[0],g=s[3],p=s[6],R=s[1],A=s[4],y=s[7],U=s[2],T=s[5],C=s[8];return r[0]=o*v+a*R+l*U,r[3]=o*g+a*A+l*T,r[6]=o*p+a*y+l*C,r[1]=c*v+h*R+d*U,r[4]=c*g+h*A+d*T,r[7]=c*p+h*y+d*C,r[2]=f*v+m*R+_*U,r[5]=f*g+m*A+_*T,r[8]=f*p+m*y+_*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,m=c*r-o*l,_=e*d+n*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wa.makeScale(t,e)),this}rotate(t){return this.premultiply(Wa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Wa=new me;function Ru(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function so(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function l0(){const i=so("canvas");return i.style.display="block",i}const Gh={};function ua(i){i in Gh||(Gh[i]=!0,console.warn(i))}function c0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function h0(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function d0(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Vh=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wh=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function u0(){const i={enabled:!0,workingColorSpace:yr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Be&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Be&&(s.r=mr(s.r),s.g=mr(s.g),s.b=mr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zi?_a:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yr]:{primaries:t,whitePoint:n,transfer:_a,toXYZ:Vh,fromXYZ:Wh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ve},outputColorSpaceConfig:{drawingBufferColorSpace:Ve}},[Ve]:{primaries:t,whitePoint:n,transfer:Be,toXYZ:Vh,fromXYZ:Wh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ve}}}),i}const Ie=u0();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function mr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ws;class f0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ws===void 0&&(Ws=so("canvas")),Ws.width=t.width,Ws.height=t.height;const s=Ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=so("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Pi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let p0=0;class qc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=hi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xa(s[o].image)):r.push(Xa(s[o]))}else r=Xa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?f0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let m0=0;class wn extends Tr{constructor(t=wn.DEFAULT_IMAGE,e=wn.DEFAULT_MAPPING,n=ti,s=ti,r=hn,o=As,a=ei,l=Di,c=wn.DEFAULT_ANISOTROPY,h=Zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=hi(),this.name="",this.source=new qc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ds:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case tc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ds:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case tc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=mu;wn.DEFAULT_ANISOTROPY=1;class ke{constructor(t=0,e=0,n=0,s=1){ke.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],m=l[5],_=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-v)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+v)<.1&&Math.abs(_+g)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const A=(c+1)/2,y=(m+1)/2,U=(p+1)/2,T=(h+f)/4,C=(d+v)/4,I=(_+g)/4;return A>y&&A>U?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=T/n,r=C/n):y>U?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=I/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=C/r,s=I/r),this.set(n,s,r,e),this}let R=Math.sqrt((g-_)*(g-_)+(d-v)*(d-v)+(f-h)*(f-h));return Math.abs(R)<.001&&(R=1),this.x=(g-_)/R,this.y=(d-v)/R,this.z=(f-h)/R,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class g0 extends Tr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new wn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new qc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Us extends g0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Cu extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ii,this.minFilter=ii,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class _0 extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ii,this.minFilter=ii,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class uo{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const f=r[o+0],m=r[o+1],_=r[o+2],v=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=_,t[e+3]=v;return}if(d!==v||l!==f||c!==m||h!==_){let g=1-a;const p=l*f+c*m+h*_+d*v,R=p>=0?1:-1,A=1-p*p;if(A>Number.EPSILON){const U=Math.sqrt(A),T=Math.atan2(U,p*R);g=Math.sin(g*T)/U,a=Math.sin(a*T)/U}const y=a*R;if(l=l*g+f*y,c=c*g+m*y,h=h*g+_*y,d=d*g+v*y,g===1-a){const U=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=U,c*=U,h*=U,d*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[o],f=r[o+1],m=r[o+2],_=r[o+3];return t[e]=a*_+h*d+l*m-c*f,t[e+1]=l*_+h*f+c*d-a*m,t[e+2]=c*_+h*m+a*f-l*d,t[e+3]=h*_-a*d-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(r/2),f=l(n/2),m=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*m*_,this._y=c*m*d-f*h*_,this._z=c*h*_+f*m*d,this._w=c*h*d-f*m*_;break;case"YXZ":this._x=f*h*d+c*m*_,this._y=c*m*d-f*h*_,this._z=c*h*_-f*m*d,this._w=c*h*d+f*m*_;break;case"ZXY":this._x=f*h*d-c*m*_,this._y=c*m*d+f*h*_,this._z=c*h*_+f*m*d,this._w=c*h*d-f*m*_;break;case"ZYX":this._x=f*h*d-c*m*_,this._y=c*m*d+f*h*_,this._z=c*h*_-f*m*d,this._w=c*h*d+f*m*_;break;case"YZX":this._x=f*h*d+c*m*_,this._y=c*m*d+f*h*_,this._z=c*h*_-f*m*d,this._w=c*h*d-f*m*_;break;case"XZY":this._x=f*h*d-c*m*_,this._y=c*m*d-f*h*_,this._z=c*h*_+f*m*d,this._w=c*h*d+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>d){const m=2*Math.sqrt(1+n-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>d){const m=2*Math.sqrt(1+a-n-d);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ya.copy(this).projectOnVector(t),this.sub(Ya)}reflect(t){return this.sub(Ya.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ya=new D,Xh=new uo;class Ar{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bo.copy(n.boundingBox)),bo.applyMatrix4(t.matrixWorld),this.union(bo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ur),Eo.subVectors(this.max,Ur),Xs.subVectors(t.a,Ur),Ys.subVectors(t.b,Ur),qs.subVectors(t.c,Ur),Oi.subVectors(Ys,Xs),zi.subVectors(qs,Ys),fs.subVectors(Xs,qs);let e=[0,-Oi.z,Oi.y,0,-zi.z,zi.y,0,-fs.z,fs.y,Oi.z,0,-Oi.x,zi.z,0,-zi.x,fs.z,0,-fs.x,-Oi.y,Oi.x,0,-zi.y,zi.x,0,-fs.y,fs.x,0];return!qa(e,Xs,Ys,qs,Eo)||(e=[1,0,0,0,1,0,0,0,1],!qa(e,Xs,Ys,qs,Eo))?!1:(wo.crossVectors(Oi,zi),e=[wo.x,wo.y,wo.z],qa(e,Xs,Ys,qs,Eo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const xi=[new D,new D,new D,new D,new D,new D,new D,new D],qn=new D,bo=new Ar,Xs=new D,Ys=new D,qs=new D,Oi=new D,zi=new D,fs=new D,Ur=new D,Eo=new D,wo=new D,ps=new D;function qa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ps.fromArray(i,r);const a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const v0=new Ar,Nr=new D,Za=new D;class fo{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):v0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nr.subVectors(t,this.center);const e=Nr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Nr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Za.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nr.copy(t.center).add(Za)),this.expandByPoint(Nr.copy(t.center).sub(Za))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mi=new D,$a=new D,To=new D,Bi=new D,Ka=new D,Ao=new D,Ja=new D;class Ra{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Mi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Mi.copy(this.origin).addScaledVector(this.direction,e),Mi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$a.copy(t).add(e).multiplyScalar(.5),To.copy(e).sub(t).normalize(),Bi.copy(this.origin).sub($a);const r=t.distanceTo(e)*.5,o=-this.direction.dot(To),a=Bi.dot(this.direction),l=-Bi.dot(To),c=Bi.lengthSq(),h=Math.abs(1-o*o);let d,f,m,_;if(h>0)if(d=o*l-a,f=o*a-l,_=r*h,d>=0)if(f>=-_)if(f<=_){const v=1/h;d*=v,f*=v,m=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;else f<=-_?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c):f<=_?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy($a).addScaledVector(To,f),m}intersectSphere(t,e){Mi.subVectors(t.center,this.origin);const n=Mi.dot(this.direction),s=Mi.dot(Mi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Mi)!==null}intersectTriangle(t,e,n,s,r){Ka.subVectors(e,t),Ao.subVectors(n,t),Ja.crossVectors(Ka,Ao);let o=this.direction.dot(Ja),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Bi.subVectors(this.origin,t);const l=a*this.direction.dot(Ao.crossVectors(Bi,Ao));if(l<0)return null;const c=a*this.direction.dot(Ka.cross(Bi));if(c<0||l+c>o)return null;const h=-a*Bi.dot(Ja);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class He{constructor(t,e,n,s,r,o,a,l,c,h,d,f,m,_,v,g){He.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,d,f,m,_,v,g)}set(t,e,n,s,r,o,a,l,c,h,d,f,m,_,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=f,p[3]=m,p[7]=_,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new He().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Zs.setFromMatrixColumn(t,0).length(),r=1/Zs.setFromMatrixColumn(t,1).length(),o=1/Zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=o*h,m=o*d,_=a*h,v=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+_*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=_+m*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*h,m=l*d,_=c*h,v=c*d;e[0]=f+v*a,e[4]=_*a-m,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=m*a-_,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*h,m=l*d,_=c*h,v=c*d;e[0]=f-v*a,e[4]=-o*d,e[8]=_+m*a,e[1]=m+_*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*h,m=o*d,_=a*h,v=a*d;e[0]=l*h,e[4]=_*c-m,e[8]=f*c+v,e[1]=l*d,e[5]=v*c+f,e[9]=m*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,m=o*c,_=a*l,v=a*c;e[0]=l*h,e[4]=v-f*d,e[8]=_*d+m,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*d+_,e[10]=f-v*d}else if(t.order==="XZY"){const f=o*l,m=o*c,_=a*l,v=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+v,e[5]=o*h,e[9]=m*d-_,e[2]=_*d-m,e[6]=a*h,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(x0,t,M0)}lookAt(t,e,n){const s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),ki.crossVectors(n,On),ki.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ki.crossVectors(n,On)),ki.normalize(),Ro.crossVectors(On,ki),s[0]=ki.x,s[4]=Ro.x,s[8]=On.x,s[1]=ki.y,s[5]=Ro.y,s[9]=On.y,s[2]=ki.z,s[6]=Ro.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],m=n[13],_=n[2],v=n[6],g=n[10],p=n[14],R=n[3],A=n[7],y=n[11],U=n[15],T=s[0],C=s[4],I=s[8],w=s[12],b=s[1],F=s[5],Y=s[9],q=s[13],st=s[2],at=s[6],rt=s[10],ut=s[14],tt=s[3],Rt=s[7],Ht=s[11],Zt=s[15];return r[0]=o*T+a*b+l*st+c*tt,r[4]=o*C+a*F+l*at+c*Rt,r[8]=o*I+a*Y+l*rt+c*Ht,r[12]=o*w+a*q+l*ut+c*Zt,r[1]=h*T+d*b+f*st+m*tt,r[5]=h*C+d*F+f*at+m*Rt,r[9]=h*I+d*Y+f*rt+m*Ht,r[13]=h*w+d*q+f*ut+m*Zt,r[2]=_*T+v*b+g*st+p*tt,r[6]=_*C+v*F+g*at+p*Rt,r[10]=_*I+v*Y+g*rt+p*Ht,r[14]=_*w+v*q+g*ut+p*Zt,r[3]=R*T+A*b+y*st+U*tt,r[7]=R*C+A*F+y*at+U*Rt,r[11]=R*I+A*Y+y*rt+U*Ht,r[15]=R*w+A*q+y*ut+U*Zt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],m=t[14],_=t[3],v=t[7],g=t[11],p=t[15];return _*(+r*l*d-s*c*d-r*a*f+n*c*f+s*a*m-n*l*m)+v*(+e*l*m-e*c*f+r*o*f-s*o*m+s*c*h-r*l*h)+g*(+e*c*d-e*a*m-r*o*d+n*o*m+r*a*h-n*c*h)+p*(-s*a*h-e*l*d+e*a*f+s*o*d-n*o*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],m=t[11],_=t[12],v=t[13],g=t[14],p=t[15],R=d*g*c-v*f*c+v*l*m-a*g*m-d*l*p+a*f*p,A=_*f*c-h*g*c-_*l*m+o*g*m+h*l*p-o*f*p,y=h*v*c-_*d*c+_*a*m-o*v*m-h*a*p+o*d*p,U=_*d*l-h*v*l-_*a*f+o*v*f+h*a*g-o*d*g,T=e*R+n*A+s*y+r*U;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=R*C,t[1]=(v*f*r-d*g*r-v*s*m+n*g*m+d*s*p-n*f*p)*C,t[2]=(a*g*r-v*l*r+v*s*c-n*g*c-a*s*p+n*l*p)*C,t[3]=(d*l*r-a*f*r-d*s*c+n*f*c+a*s*m-n*l*m)*C,t[4]=A*C,t[5]=(h*g*r-_*f*r+_*s*m-e*g*m-h*s*p+e*f*p)*C,t[6]=(_*l*r-o*g*r-_*s*c+e*g*c+o*s*p-e*l*p)*C,t[7]=(o*f*r-h*l*r+h*s*c-e*f*c-o*s*m+e*l*m)*C,t[8]=y*C,t[9]=(_*d*r-h*v*r-_*n*m+e*v*m+h*n*p-e*d*p)*C,t[10]=(o*v*r-_*a*r+_*n*c-e*v*c-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*d*r-h*n*c+e*d*c+o*n*m-e*a*m)*C,t[12]=U*C,t[13]=(h*v*s-_*d*s+_*n*f-e*v*f-h*n*g+e*d*g)*C,t[14]=(_*a*s-o*v*s-_*n*l+e*v*l+o*n*g-e*a*g)*C,t[15]=(o*d*s-h*a*s+h*n*l-e*d*l-o*n*f+e*a*f)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,m=r*h,_=r*d,v=o*h,g=o*d,p=a*d,R=l*c,A=l*h,y=l*d,U=n.x,T=n.y,C=n.z;return s[0]=(1-(v+p))*U,s[1]=(m+y)*U,s[2]=(_-A)*U,s[3]=0,s[4]=(m-y)*T,s[5]=(1-(f+p))*T,s[6]=(g+R)*T,s[7]=0,s[8]=(_+A)*C,s[9]=(g-R)*C,s[10]=(1-(f+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Zs.set(s[0],s[1],s[2]).length();const o=Zs.set(s[4],s[5],s[6]).length(),a=Zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);const c=1/r,h=1/o,d=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=d,Zn.elements[9]*=d,Zn.elements[10]*=d,e.setFromRotationMatrix(Zn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ri){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let m,_;if(a===Ri)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===va)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ri){const l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(o-r),f=(e+t)*c,m=(n+s)*h;let _,v;if(a===Ri)_=(o+r)*d,v=-2*d;else if(a===va)_=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Zs=new D,Zn=new He,x0=new D(0,0,0),M0=new D(1,1,1),ki=new D,Ro=new D,On=new D,Yh=new He,qh=new uo;class di{constructor(t=0,e=0,n=0,s=di.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return qh.setFromEuler(this),this.setFromQuaternion(qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}di.DEFAULT_ORDER="XYZ";class Zc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let y0=0;const Zh=new D,$s=new uo,yi=new He,Co=new D,Fr=new D,S0=new D,b0=new uo,$h=new D(1,0,0),Kh=new D(0,1,0),Jh=new D(0,0,1),jh={type:"added"},E0={type:"removed"},Ks={type:"childadded",child:null},ja={type:"childremoved",child:null};class rn extends Tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const t=new D,e=new di,n=new uo,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new me}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.multiply($s),this}rotateOnWorldAxis(t,e){return $s.setFromAxisAngle(t,e),this.quaternion.premultiply($s),this}rotateX(t){return this.rotateOnAxis($h,t)}rotateY(t){return this.rotateOnAxis(Kh,t)}rotateZ(t){return this.rotateOnAxis(Jh,t)}translateOnAxis(t,e){return Zh.copy(t).applyQuaternion(this.quaternion),this.position.add(Zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($h,t)}translateY(t){return this.translateOnAxis(Kh,t)}translateZ(t){return this.translateOnAxis(Jh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Co.copy(t):Co.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Fr,Co,this.up):yi.lookAt(Co,Fr,this.up),this.quaternion.setFromRotationMatrix(yi),s&&(yi.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(yi),this.quaternion.premultiply($s.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jh),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(E0),ja.child=t,this.dispatchEvent(ja),ja.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yi.multiply(t.parent.matrixWorld)),t.applyMatrix4(yi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jh),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,S0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,b0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),m=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}rn.DEFAULT_UP=new D(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $n=new D,Si=new D,Qa=new D,bi=new D,Js=new D,js=new D,Qh=new D,tl=new D,el=new D,nl=new D,il=new ke,sl=new ke,rl=new ke;class Hn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),Si.subVectors(n,e),Qa.subVectors(t,e);const o=$n.dot($n),a=$n.dot(Si),l=$n.dot(Qa),c=Si.dot(Si),h=Si.dot(Qa),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,m=(c*l-a*h)*f,_=(o*h-a*l)*f;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,bi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,bi.x),l.addScaledVector(o,bi.y),l.addScaledVector(a,bi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return il.setScalar(0),sl.setScalar(0),rl.setScalar(0),il.fromBufferAttribute(t,e),sl.fromBufferAttribute(t,n),rl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(il,r.x),o.addScaledVector(sl,r.y),o.addScaledVector(rl,r.z),o}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),Si.subVectors(t,e),$n.cross(Si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),$n.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Hn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Js.subVectors(s,n),js.subVectors(r,n),tl.subVectors(t,n);const l=Js.dot(tl),c=js.dot(tl);if(l<=0&&c<=0)return e.copy(n);el.subVectors(t,s);const h=Js.dot(el),d=js.dot(el);if(h>=0&&d<=h)return e.copy(s);const f=l*d-h*c;if(f<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(Js,o);nl.subVectors(t,r);const m=Js.dot(nl),_=js.dot(nl);if(_>=0&&m<=_)return e.copy(r);const v=m*c-l*_;if(v<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(js,a);const g=h*_-m*d;if(g<=0&&d-h>=0&&m-_>=0)return Qh.subVectors(r,s),a=(d-h)/(d-h+(m-_)),e.copy(s).addScaledVector(Qh,a);const p=1/(g+v+f);return o=v*p,a=f*p,e.copy(n).addScaledVector(Js,o).addScaledVector(js,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},Po={h:0,s:0,l:0};function ol(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ie.workingColorSpace){if(t=Yc(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ol(o,r,t+1/3),this.g=ol(o,r,t),this.b=ol(o,r,t-1/3)}return Ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ve){const n=Pu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=mr(t.r),this.g=mr(t.g),this.b=mr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ve){return Ie.fromWorkingColorSpace(bn.copy(this),t),Math.round(ve(bn.r*255,0,255))*65536+Math.round(ve(bn.g*255,0,255))*256+Math.round(ve(bn.b*255,0,255))}getHexString(t=Ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.fromWorkingColorSpace(bn.copy(this),e);const n=bn.r,s=bn.g,r=bn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ie.workingColorSpace){return Ie.fromWorkingColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=Ve){Ie.fromWorkingColorSpace(bn.copy(this),t);const e=bn.r,n=bn.g,s=bn.b;return t!==Ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(Po);const n=$r(Hi.h,Po.h,e),s=$r(Hi.s,Po.s,e),r=$r(Hi.l,Po.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const bn=new Yt;Yt.NAMES=Pu;let w0=0;class ss extends Tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w0++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=fr,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vl,this.blendDst=Wl,this.blendEquation=bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vs,this.stencilZFail=Vs,this.stencilZPass=Vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fr&&(n.blending=this.blending),this.side!==es&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vl&&(n.blendSrc=this.blendSrc),this.blendDst!==Wl&&(n.blendDst=this.blendDst),this.blendEquation!==bs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Vs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Vs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Vs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ue extends ss{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.combine=fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const sn=new D,Lo=new Bt;let T0=0;class Un{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ac,this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lo.fromBufferAttribute(this,e),Lo.applyMatrix3(t),this.setXY(e,Lo.x,Lo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),r=ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ac&&(t.usage=this.usage),t}}class Lu extends Un{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Du extends Un{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ne extends Un{constructor(t,e,n){super(new Float32Array(t),e,n)}}let A0=0;const Vn=new He,al=new rn,Qs=new D,zn=new Ar,Or=new Ar,cn=new D;class nn extends Tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ru(t)?Du:Lu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return al.lookAt(t),al.updateMatrix(),this.applyMatrix4(al.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ar);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Or.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(zn.min,Or.min),zn.expandByPoint(cn),cn.addVectors(zn.max,Or.max),zn.expandByPoint(cn)):(zn.expandByPoint(Or.min),zn.expandByPoint(Or.max))}zn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)cn.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(t,c),cn.add(Qs)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Un(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new D,l[I]=new D;const c=new D,h=new D,d=new D,f=new Bt,m=new Bt,_=new Bt,v=new D,g=new D;function p(I,w,b){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,w),d.fromBufferAttribute(n,b),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,w),_.fromBufferAttribute(r,b),h.sub(c),d.sub(c),m.sub(f),_.sub(f);const F=1/(m.x*_.y-_.x*m.y);isFinite(F)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(F),g.copy(d).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(F),a[I].add(v),a[w].add(v),a[b].add(v),l[I].add(g),l[w].add(g),l[b].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let I=0,w=R.length;I<w;++I){const b=R[I],F=b.start,Y=b.count;for(let q=F,st=F+Y;q<st;q+=3)p(t.getX(q+0),t.getX(q+1),t.getX(q+2))}const A=new D,y=new D,U=new D,T=new D;function C(I){U.fromBufferAttribute(s,I),T.copy(U);const w=a[I];A.copy(w),A.sub(U.multiplyScalar(U.dot(w))).normalize(),y.crossVectors(T,w);const F=y.dot(l[I])<0?-1:1;o.setXYZW(I,A.x,A.y,A.z,F)}for(let I=0,w=R.length;I<w;++I){const b=R[I],F=b.start,Y=b.count;for(let q=F,st=F+Y;q<st;q+=3)C(t.getX(q+0)),C(t.getX(q+1)),C(t.getX(q+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let f=0,m=t.count;f<m;f+=3){const _=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h);let m=0,_=0;for(let v=0,g=l.length;v<g;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*h;for(let p=0;p<h;p++)f[_++]=c[m++]}return new Un(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new nn,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){const f=c[h],m=t(f,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],d=r[c];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const td=new He,ms=new Ra,Do=new fo,ed=new D,Io=new D,Uo=new D,No=new D,ll=new D,Fo=new D,nd=new D,Oo=new D;class Dt extends rn{constructor(t=new nn,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Fo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],d=r[l];h!==0&&(ll.fromBufferAttribute(d,t),o?Fo.addScaledVector(ll,h):Fo.addScaledVector(ll.sub(e),h))}e.add(Fo)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Do.copy(n.boundingSphere),Do.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(Do.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Do,ed)===null||ms.origin.distanceToSquared(ed)>(t.far-t.near)**2))&&(td.copy(r).invert(),ms.copy(t.ray).applyMatrix4(td),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,v=f.length;_<v;_++){const g=f[_],p=o[g.materialIndex],R=Math.max(g.start,m.start),A=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let y=R,U=A;y<U;y+=3){const T=a.getX(y),C=a.getX(y+1),I=a.getX(y+2);s=zo(this,p,t,n,c,h,d,T,C,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let g=_,p=v;g<p;g+=3){const R=a.getX(g),A=a.getX(g+1),y=a.getX(g+2);s=zo(this,o,t,n,c,h,d,R,A,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,v=f.length;_<v;_++){const g=f[_],p=o[g.materialIndex],R=Math.max(g.start,m.start),A=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let y=R,U=A;y<U;y+=3){const T=y,C=y+1,I=y+2;s=zo(this,p,t,n,c,h,d,T,C,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let g=_,p=v;g<p;g+=3){const R=g,A=g+1,y=g+2;s=zo(this,o,t,n,c,h,d,R,A,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function R0(i,t,e,n,s,r,o,a){let l;if(t.side===In?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===es,a),l===null)return null;Oo.copy(a),Oo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Oo);return c<e.near||c>e.far?null:{distance:c,point:Oo.clone(),object:i}}function zo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,Io),i.getVertexPosition(l,Uo),i.getVertexPosition(c,No);const h=R0(i,t,e,n,Io,Uo,No,nd);if(h){const d=new D;Hn.getBarycoord(nd,Io,Uo,No,d),s&&(h.uv=Hn.getInterpolatedAttribute(s,a,l,c,d,new Bt)),r&&(h.uv1=Hn.getInterpolatedAttribute(r,a,l,c,d,new Bt)),o&&(h.normal=Hn.getInterpolatedAttribute(o,a,l,c,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new D,materialIndex:0};Hn.getNormal(Io,Uo,No,f.normal),h.face=f,h.barycoord=d}return h}class Fs extends nn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],d=[];let f=0,m=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(d,2));function _(v,g,p,R,A,y,U,T,C,I,w){const b=y/C,F=U/I,Y=y/2,q=U/2,st=T/2,at=C+1,rt=I+1;let ut=0,tt=0;const Rt=new D;for(let Ht=0;Ht<rt;Ht++){const Zt=Ht*F-q;for(let Mt=0;Mt<at;Mt++){const jt=Mt*b-Y;Rt[v]=jt*R,Rt[g]=Zt*A,Rt[p]=st,c.push(Rt.x,Rt.y,Rt.z),Rt[v]=0,Rt[g]=0,Rt[p]=T>0?1:-1,h.push(Rt.x,Rt.y,Rt.z),d.push(Mt/C),d.push(1-Ht/I),ut+=1}}for(let Ht=0;Ht<I;Ht++)for(let Zt=0;Zt<C;Zt++){const Mt=f+Zt+at*Ht,jt=f+Zt+at*(Ht+1),V=f+(Zt+1)+at*(Ht+1),vt=f+(Zt+1)+at*Ht;l.push(Mt,jt,vt),l.push(jt,V,vt),tt+=6}a.addGroup(m,tt,w),m+=tt,f+=ut}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Sr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function An(i){const t={};for(let e=0;e<i.length;e++){const n=Sr(i[e]);for(const s in n)t[s]=n[s]}return t}function C0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Iu(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}const P0={clone:Sr,merge:An};var L0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,D0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ns extends ss{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=L0,this.fragmentShader=D0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Sr(t.uniforms),this.uniformsGroups=C0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Uu extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new D,id=new Bt,sd=new Bt;class kn extends Uu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return io*2*Math.atan(Math.tan(pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,id,sd),e.subVectors(sd,id)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(pr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const tr=-90,er=1;class I0 extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new kn(tr,er,t,e);s.layers=this.layers,this.add(s);const r=new kn(tr,er,t,e);r.layers=this.layers,this.add(r);const o=new kn(tr,er,t,e);o.layers=this.layers,this.add(o);const a=new kn(tr,er,t,e);a.layers=this.layers,this.add(a);const l=new kn(tr,er,t,e);l.layers=this.layers,this.add(l);const c=new kn(tr,er,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===va)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Nu extends wn{constructor(t=[],e=xr,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class U0 extends Us{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Nu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fs(5,5,5),r=new ns({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:ji});r.uniforms.tEquirect.value=e;const o=new Dt(s,r),a=e.minFilter;return e.minFilter===As&&(e.minFilter=hn),new I0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class le extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const N0={type:"move"};class cl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,_=.005;c.inputState.pinching&&f>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class $c{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Yt(t),this.density=e}clone(){return new $c(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class F0 extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new di,this.environmentIntensity=1,this.environmentRotation=new di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class O0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ac,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=hi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Tn=new D;class xa{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Qn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),r=ze(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new xa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Kc extends ss{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let nr;const zr=new D,ir=new D,sr=new D,rr=new Bt,Br=new Bt,Fu=new He,Bo=new D,kr=new D,ko=new D,rd=new Bt,hl=new Bt,od=new Bt;class Jc extends rn{constructor(t=new Kc){if(super(),this.isSprite=!0,this.type="Sprite",nr===void 0){nr=new nn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new O0(e,5);nr.setIndex([0,1,2,0,2,3]),nr.setAttribute("position",new xa(n,3,0,!1)),nr.setAttribute("uv",new xa(n,2,3,!1))}this.geometry=nr,this.material=t,this.center=new Bt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ir.setFromMatrixScale(this.matrixWorld),Fu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),sr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ir.multiplyScalar(-sr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Ho(Bo.set(-.5,-.5,0),sr,o,ir,s,r),Ho(kr.set(.5,-.5,0),sr,o,ir,s,r),Ho(ko.set(.5,.5,0),sr,o,ir,s,r),rd.set(0,0),hl.set(1,0),od.set(1,1);let a=t.ray.intersectTriangle(Bo,kr,ko,!1,zr);if(a===null&&(Ho(kr.set(-.5,.5,0),sr,o,ir,s,r),hl.set(0,1),a=t.ray.intersectTriangle(Bo,ko,kr,!1,zr),a===null))return;const l=t.ray.origin.distanceTo(zr);l<t.near||l>t.far||e.push({distance:l,point:zr.clone(),uv:Hn.getInterpolation(zr,Bo,kr,ko,rd,hl,od,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ho(i,t,e,n,s,r){rr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Br.x=r*rr.x-s*rr.y,Br.y=s*rr.x+r*rr.y):Br.copy(rr),i.copy(t),i.x+=Br.x,i.y+=Br.y,i.applyMatrix4(Fu)}const dl=new D,z0=new D,B0=new me;class Ms{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=dl.subVectors(n,e).cross(z0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(dl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||B0.getNormalMatrix(t),s=this.coplanarPoint(dl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gs=new fo,Go=new D;class jc{constructor(t=new Ms,e=new Ms,n=new Ms,s=new Ms,r=new Ms,o=new Ms){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ri){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],f=s[7],m=s[8],_=s[9],v=s[10],g=s[11],p=s[12],R=s[13],A=s[14],y=s[15];if(n[0].setComponents(l-r,f-c,g-m,y-p).normalize(),n[1].setComponents(l+r,f+c,g+m,y+p).normalize(),n[2].setComponents(l+o,f+h,g+_,y+R).normalize(),n[3].setComponents(l-o,f-h,g-_,y-R).normalize(),n[4].setComponents(l-a,f-d,g-v,y-A).normalize(),e===Ri)n[5].setComponents(l+a,f+d,g+v,y+A).normalize();else if(e===va)n[5].setComponents(a,d,v,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){return gs.center.set(0,0,0),gs.radius=.7071067811865476,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Go.x=s.normal.x>0?t.max.x:t.min.x,Go.y=s.normal.y>0?t.max.y:t.min.y,Go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Go)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Qc extends ss{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ma=new D,ya=new D,ad=new He,Hr=new Ra,Vo=new fo,ul=new D,ld=new D;class Ou extends rn{constructor(t=new nn,e=new Qc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ma.fromBufferAttribute(e,s-1),ya.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ma.distanceTo(ya);t.setAttribute("lineDistance",new Ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=r,t.ray.intersectsSphere(Vo)===!1)return;ad.copy(s).invert(),Hr.copy(t.ray).applyMatrix4(ad);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const m=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let v=m,g=_-1;v<g;v+=c){const p=h.getX(v),R=h.getX(v+1),A=Wo(this,t,Hr,l,p,R,v);A&&e.push(A)}if(this.isLineLoop){const v=h.getX(_-1),g=h.getX(m),p=Wo(this,t,Hr,l,v,g,_-1);p&&e.push(p)}}else{const m=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let v=m,g=_-1;v<g;v+=c){const p=Wo(this,t,Hr,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=Wo(this,t,Hr,l,_-1,m,_-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Wo(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(Ma.fromBufferAttribute(a,s),ya.fromBufferAttribute(a,r),e.distanceSqToSegment(Ma,ya,ul,ld)>n)return;ul.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(ul);if(!(c<t.near||c>t.far))return{distance:c,point:ld.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const cd=new D,hd=new D;class k0 extends Ou{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)cd.fromBufferAttribute(e,s),hd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cd.distanceTo(hd);t.setAttribute("lineDistance",new Ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class H0 extends Ou{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Sa extends ss{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const dd=new He,Rc=new Ra,Xo=new fo,Yo=new D;class Cc extends rn{constructor(t=new nn,e=new Sa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=r,t.ray.intersectsSphere(Xo)===!1)return;dd.copy(s).invert(),Rc.copy(t.ray).applyMatrix4(dd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let _=f,v=m;_<v;_++){const g=c.getX(_);Yo.fromBufferAttribute(d,g),ud(Yo,g,l,s,t,e,this)}}else{const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,v=m;_<v;_++)Yo.fromBufferAttribute(d,_),ud(Yo,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ud(i,t,e,n,s,r,o){const a=Rc.distanceSqToPoint(i);if(a<e){const l=new D;Rc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Rs extends wn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zu extends wn{constructor(t,e,n=Is,s,r,o,a=ii,l=ii,c,h=eo){if(h!==eo&&h!==no)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new qc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ui{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,m=(o-h)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Bt:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,s=[],r=[],o=[],a=new D,l=new He;for(let m=0;m<=t;m++){const _=m/t;s[m]=this.getTangentAt(_,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(ve(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,_))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ve(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class th extends ui{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Bt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*h-m*d+this.aX,c=f*d+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class G0 extends th{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function eh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,m=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,m*=h,s(o,a,f,m)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const qo=new D,fl=new eh,pl=new eh,ml=new eh;class V0 extends ui{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(qo.subVectors(s[0],s[1]).add(s[0]),c=qo);const d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(qo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qo),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(d),m),v=Math.pow(d.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(h),m);v<1e-4&&(v=1),_<1e-4&&(_=v),g<1e-4&&(g=v),fl.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,_,v,g),pl.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,_,v,g),ml.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,_,v,g)}else this.curveType==="catmullrom"&&(fl.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),pl.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),ml.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(fl.calc(l),pl.calc(l),ml.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function fd(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function W0(i,t){const e=1-i;return e*e*t}function X0(i,t){return 2*(1-i)*i*t}function Y0(i,t){return i*i*t}function Kr(i,t,e,n){return W0(i,t)+X0(i,e)+Y0(i,n)}function q0(i,t){const e=1-i;return e*e*e*t}function Z0(i,t){const e=1-i;return 3*e*e*i*t}function $0(i,t){return 3*(1-i)*i*i*t}function K0(i,t){return i*i*i*t}function Jr(i,t,e,n,s){return q0(i,t)+Z0(i,e)+$0(i,n)+K0(i,s)}class Bu extends ui{constructor(t=new Bt,e=new Bt,n=new Bt,s=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Bt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class J0 extends ui{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y),Jr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ku extends ui{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class j0 extends ui{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hu extends ui{constructor(t=new Bt,e=new Bt,n=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Bt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Kr(t,s.x,r.x,o.x),Kr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Q0 extends ui{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Kr(t,s.x,r.x,o.x),Kr(t,s.y,r.y,o.y),Kr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gu extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(fd(a,l.x,c.x,h.x,d.x),fd(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Bt().fromArray(s))}return this}}var pd=Object.freeze({__proto__:null,ArcCurve:G0,CatmullRomCurve3:V0,CubicBezierCurve:Bu,CubicBezierCurve3:J0,EllipseCurve:th,LineCurve:ku,LineCurve3:j0,QuadraticBezierCurve:Hu,QuadraticBezierCurve3:Q0,SplineCurve:Gu});class tm extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pd[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new pd[s.type]().fromJSON(s))}return this}}class md extends tm{constructor(t){super(),this.type="Path",this.currentPoint=new Bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ku(this.currentPoint.clone(),new Bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Hu(this.currentPoint.clone(),new Bt(t,e),new Bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Bu(this.currentPoint.clone(),new Bt(t,e),new Bt(n,s),new Bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Gu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new th(t,e,n,s,r,o,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ba extends nn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new D,h=new Bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const m=n+d/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(a,3)),this.setAttribute("uv",new Ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ba(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ca extends nn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],f=[],m=[];let _=0;const v=[],g=n/2;let p=0;R(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(f,3)),this.setAttribute("uv",new Ne(m,2));function R(){const y=new D,U=new D;let T=0;const C=(e-t)/n;for(let I=0;I<=r;I++){const w=[],b=I/r,F=b*(e-t)+t;for(let Y=0;Y<=s;Y++){const q=Y/s,st=q*l+a,at=Math.sin(st),rt=Math.cos(st);U.x=F*at,U.y=-b*n+g,U.z=F*rt,d.push(U.x,U.y,U.z),y.set(at,C,rt).normalize(),f.push(y.x,y.y,y.z),m.push(q,1-b),w.push(_++)}v.push(w)}for(let I=0;I<s;I++)for(let w=0;w<r;w++){const b=v[w][I],F=v[w+1][I],Y=v[w+1][I+1],q=v[w][I+1];(t>0||w!==0)&&(h.push(b,F,q),T+=3),(e>0||w!==r-1)&&(h.push(F,Y,q),T+=3)}c.addGroup(p,T,0),p+=T}function A(y){const U=_,T=new Bt,C=new D;let I=0;const w=y===!0?t:e,b=y===!0?1:-1;for(let Y=1;Y<=s;Y++)d.push(0,g*b,0),f.push(0,b,0),m.push(.5,.5),_++;const F=_;for(let Y=0;Y<=s;Y++){const st=Y/s*l+a,at=Math.cos(st),rt=Math.sin(st);C.x=w*rt,C.y=g*b,C.z=w*at,d.push(C.x,C.y,C.z),f.push(0,b,0),T.x=at*.5+.5,T.y=rt*.5*b+.5,m.push(T.x,T.y),_++}for(let Y=0;Y<s;Y++){const q=U+Y,st=F+Y;y===!0?h.push(st,st+1,q):h.push(st+1,st,q),I+=3}c.addGroup(p,I,y===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ca(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qi extends Ca{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new qi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nh extends nn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(r.slice(),3)),this.setAttribute("uv",new Ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(R){const A=new D,y=new D,U=new D;for(let T=0;T<e.length;T+=3)m(e[T+0],A),m(e[T+1],y),m(e[T+2],U),l(A,y,U,R)}function l(R,A,y,U){const T=U+1,C=[];for(let I=0;I<=T;I++){C[I]=[];const w=R.clone().lerp(y,I/T),b=A.clone().lerp(y,I/T),F=T-I;for(let Y=0;Y<=F;Y++)Y===0&&I===T?C[I][Y]=w:C[I][Y]=w.clone().lerp(b,Y/F)}for(let I=0;I<T;I++)for(let w=0;w<2*(T-I)-1;w++){const b=Math.floor(w/2);w%2===0?(f(C[I][b+1]),f(C[I+1][b]),f(C[I][b])):(f(C[I][b+1]),f(C[I+1][b+1]),f(C[I+1][b]))}}function c(R){const A=new D;for(let y=0;y<r.length;y+=3)A.x=r[y+0],A.y=r[y+1],A.z=r[y+2],A.normalize().multiplyScalar(R),r[y+0]=A.x,r[y+1]=A.y,r[y+2]=A.z}function h(){const R=new D;for(let A=0;A<r.length;A+=3){R.x=r[A+0],R.y=r[A+1],R.z=r[A+2];const y=g(R)/2/Math.PI+.5,U=p(R)/Math.PI+.5;o.push(y,1-U)}_(),d()}function d(){for(let R=0;R<o.length;R+=6){const A=o[R+0],y=o[R+2],U=o[R+4],T=Math.max(A,y,U),C=Math.min(A,y,U);T>.9&&C<.1&&(A<.2&&(o[R+0]+=1),y<.2&&(o[R+2]+=1),U<.2&&(o[R+4]+=1))}}function f(R){r.push(R.x,R.y,R.z)}function m(R,A){const y=R*3;A.x=t[y+0],A.y=t[y+1],A.z=t[y+2]}function _(){const R=new D,A=new D,y=new D,U=new D,T=new Bt,C=new Bt,I=new Bt;for(let w=0,b=0;w<r.length;w+=9,b+=6){R.set(r[w+0],r[w+1],r[w+2]),A.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),T.set(o[b+0],o[b+1]),C.set(o[b+2],o[b+3]),I.set(o[b+4],o[b+5]),U.copy(R).add(A).add(y).divideScalar(3);const F=g(U);v(T,b+0,R,F),v(C,b+2,A,F),v(I,b+4,y,F)}}function v(R,A,y,U){U<0&&R.x===1&&(o[A]=R.x-1),y.x===0&&y.z===0&&(o[A]=U/2/Math.PI+.5)}function g(R){return Math.atan2(R.z,-R.x)}function p(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nh(t.vertices,t.indices,t.radius,t.details)}}class oi extends nh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new oi(t.radius,t.detail)}}const Zo=new D,$o=new D,gl=new D,Ko=new Hn;class Vu extends nn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(pr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),f={},m=[];for(let _=0;_<l;_+=3){o?(c[0]=o.getX(_),c[1]=o.getX(_+1),c[2]=o.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);const{a:v,b:g,c:p}=Ko;if(v.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Ko.getNormal(gl),d[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let R=0;R<3;R++){const A=(R+1)%3,y=d[R],U=d[A],T=Ko[h[R]],C=Ko[h[A]],I=`${y}_${U}`,w=`${U}_${y}`;w in f&&f[w]?(gl.dot(f[w].normal)<=r&&(m.push(T.x,T.y,T.z),m.push(C.x,C.y,C.z)),f[w]=null):I in f||(f[I]={index0:c[R],index1:c[A],normal:gl.clone()})}}for(const _ in f)if(f[_]){const{index0:v,index1:g}=f[_];Zo.fromBufferAttribute(a,v),$o.fromBufferAttribute(a,g),m.push(Zo.x,Zo.y,Zo.z),m.push($o.x,$o.y,$o.z)}this.setAttribute("position",new Ne(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Wu extends md{constructor(t){super(t),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new md().fromJSON(s))}return this}}function em(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Xu(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=om(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,d=-1/0;for(let f=e;f<s;f+=e){const m=i[f],_=i[f+1];m<a&&(a=m),_<l&&(l=_),m>h&&(h=m),_>d&&(d=_)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return ro(r,o,e,a,l,c,0),o}function Xu(i,t,e,n,s){let r;if(s===_m(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=gd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=gd(o/n|0,i[o],i[o+1],r);return r&&br(r,r.next)&&(ao(r),r=r.next),r}function Ns(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(br(e,e.next)||Ke(e.prev,e,e.next)===0)){if(ao(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ro(i,t,e,n,s,r,o){if(!i)return;!o&&r&&dm(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?im(i,n,s,r):nm(i)){t.push(l.i,i.i,c.i),ao(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=sm(Ns(i),t),ro(i,t,e,n,s,r,2)):o===2&&rm(i,t,e,n,s,r):ro(Ns(i),t,e,n,s,r,1);break}}}function nm(i){const t=i.prev,e=i,n=i.next;if(Ke(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),d=Math.min(a,l,c),f=Math.max(s,r,o),m=Math.max(a,l,c);let _=n.next;for(;_!==t;){if(_.x>=h&&_.x<=f&&_.y>=d&&_.y<=m&&Wr(s,a,r,l,o,c,_.x,_.y)&&Ke(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function im(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ke(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,f=o.y,m=Math.min(a,l,c),_=Math.min(h,d,f),v=Math.max(a,l,c),g=Math.max(h,d,f),p=Pc(m,_,t,e,n),R=Pc(v,g,t,e,n);let A=i.prevZ,y=i.nextZ;for(;A&&A.z>=p&&y&&y.z<=R;){if(A.x>=m&&A.x<=v&&A.y>=_&&A.y<=g&&A!==s&&A!==o&&Wr(a,h,l,d,c,f,A.x,A.y)&&Ke(A.prev,A,A.next)>=0||(A=A.prevZ,y.x>=m&&y.x<=v&&y.y>=_&&y.y<=g&&y!==s&&y!==o&&Wr(a,h,l,d,c,f,y.x,y.y)&&Ke(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;A&&A.z>=p;){if(A.x>=m&&A.x<=v&&A.y>=_&&A.y<=g&&A!==s&&A!==o&&Wr(a,h,l,d,c,f,A.x,A.y)&&Ke(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;y&&y.z<=R;){if(y.x>=m&&y.x<=v&&y.y>=_&&y.y<=g&&y!==s&&y!==o&&Wr(a,h,l,d,c,f,y.x,y.y)&&Ke(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function sm(i,t){let e=i;do{const n=e.prev,s=e.next.next;!br(n,s)&&qu(n,e,e.next,s)&&oo(n,s)&&oo(s,n)&&(t.push(n.i,e.i,s.i),ao(e),ao(e.next),e=i=s),e=e.next}while(e!==i);return Ns(e)}function rm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&pm(o,a)){let l=Zu(o,a);o=Ns(o,o.next),l=Ns(l,l.next),ro(o,t,e,n,s,r,0),ro(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function om(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Xu(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(fm(c))}s.sort(am);for(let r=0;r<s.length;r++)e=lm(s[r],e);return e}function am(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function lm(i,t){const e=cm(i,t);if(!e)return t;const n=Zu(e,i);return Ns(n,n.next),Ns(e,e.next)}function cm(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(br(i,e))return e;do{if(br(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Yu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const d=Math.abs(s-e.y)/(n-e.x);oo(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&hm(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function hm(i,t){return Ke(i.prev,i,t.prev)<0&&Ke(t.next,i,i.next)<0}function dm(i,t,e,n){let s=i;do s.z===0&&(s.z=Pc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,um(s)}function um(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Pc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function fm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Yu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Wr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Yu(i,t,e,n,s,r,o,a)}function pm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!mm(i,t)&&(oo(i,t)&&oo(t,i)&&gm(i,t)&&(Ke(i.prev,i,t.prev)||Ke(i,t.prev,t))||br(i,t)&&Ke(i.prev,i,i.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function br(i,t){return i.x===t.x&&i.y===t.y}function qu(i,t,e,n){const s=jo(Ke(i,t,e)),r=jo(Ke(i,t,n)),o=jo(Ke(e,n,i)),a=jo(Ke(e,n,t));return!!(s!==r&&o!==a||s===0&&Jo(i,e,t)||r===0&&Jo(i,n,t)||o===0&&Jo(e,i,n)||a===0&&Jo(e,t,n))}function Jo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function jo(i){return i>0?1:i<0?-1:0}function mm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&qu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function oo(i,t){return Ke(i.prev,i,i.next)<0?Ke(i,t,i.next)>=0&&Ke(i,i.prev,t)>=0:Ke(i,t,i.prev)<0||Ke(i,i.next,t)<0}function gm(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Zu(i,t){const e=Lc(i.i,i.x,i.y),n=Lc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gd(i,t,e,n){const s=Lc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ao(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Lc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _m(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class vm{static triangulate(t,e,n=2){return em(t,e,n)}}class jr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return jr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];_d(t),vd(n,t);let o=t.length;e.forEach(_d);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,vd(n,e[l]);const a=vm.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function _d(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function vd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class _n extends nn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,m=[],_=[],v=[],g=[];for(let p=0;p<h;p++){const R=p*f-o;for(let A=0;A<c;A++){const y=A*d-r;_.push(y,-R,0),v.push(0,0,1),g.push(A/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let R=0;R<a;R++){const A=R+c*p,y=R+c*(p+1),U=R+1+c*(p+1),T=R+1+c*p;m.push(A,y,T),m.push(y,U,T)}this.setIndex(m),this.setAttribute("position",new Ne(_,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _n(t.width,t.height,t.widthSegments,t.heightSegments)}}class po extends nn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let d=t;const f=(e-t)/s,m=new D,_=new Bt;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){const p=r+g/n*o;m.x=d*Math.cos(p),m.y=d*Math.sin(p),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,h.push(_.x,_.y)}d+=f}for(let v=0;v<s;v++){const g=v*(n+1);for(let p=0;p<n;p++){const R=p+g,A=R,y=R+n+1,U=R+n+2,T=R+1;a.push(A,y,T),a.push(y,U,T)}}this.setIndex(a),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new po(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ih extends nn{constructor(t=new Wu([new Bt(0,.5),new Bt(-.5,-.5),new Bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(r,3)),this.setAttribute("uv",new Ne(o,2));function c(h){const d=s.length/3,f=h.extractPoints(e);let m=f.shape;const _=f.holes;jr.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,p=_.length;g<p;g++){const R=_[g];jr.isClockWise(R)===!0&&(_[g]=R.reverse())}const v=jr.triangulateShape(m,_);for(let g=0,p=_.length;g<p;g++){const R=_[g];m=m.concat(R)}for(let g=0,p=m.length;g<p;g++){const R=m[g];s.push(R.x,R.y,0),r.push(0,0,1),o.push(R.x,R.y)}for(let g=0,p=v.length;g<p;g++){const R=v[g],A=R[0]+d,y=R[1]+d,U=R[2]+d;n.push(A,y,U),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return xm(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new ih(n,t.curveSegments)}}function xm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class en extends nn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],d=new D,f=new D,m=[],_=[],v=[],g=[];for(let p=0;p<=n;p++){const R=[],A=p/n;let y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let U=0;U<=e;U++){const T=U/e;d.x=-t*Math.cos(s+T*r)*Math.sin(o+A*a),d.y=t*Math.cos(o+A*a),d.z=t*Math.sin(s+T*r)*Math.sin(o+A*a),_.push(d.x,d.y,d.z),f.copy(d).normalize(),v.push(f.x,f.y,f.z),g.push(T+y,1-A),R.push(c++)}h.push(R)}for(let p=0;p<n;p++)for(let R=0;R<e;R++){const A=h[p][R+1],y=h[p][R],U=h[p+1][R],T=h[p+1][R+1];(p!==0||o>0)&&m.push(A,y,T),(p!==n-1||l<Math.PI)&&m.push(y,U,T)}this.setIndex(m),this.setAttribute("position",new Ne(_,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Wn extends nn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new D,d=new D,f=new D;for(let m=0;m<=n;m++)for(let _=0;_<=s;_++){const v=_/s*r,g=m/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(v),d.y=(t+e*Math.cos(g))*Math.sin(v),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(_/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=s;_++){const v=(s+1)*m+_-1,g=(s+1)*(m-1)+_-1,p=(s+1)*(m-1)+_,R=(s+1)*m+_;o.push(v,g,R),o.push(g,p,R)}this.setIndex(o),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ys extends ss{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tu,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Mm extends ss{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ym extends ss{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const xd={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Sm{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){const m=c[d],_=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null}}}const bm=new Sm;class sh{constructor(t){this.manager=t!==void 0?t:bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}sh.DEFAULT_MATERIAL_NAME="__DEFAULT";class Em extends sh{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=xd.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=so("img");function l(){h(),xd.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(d){h(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class wm extends sh{constructor(t){super(t)}load(t,e,n,s){const r=new wn,o=new Em(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class rh extends rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Tm extends rh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const _l=new He,Md=new D,yd=new D;class $u{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jc,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Md.setFromMatrixPosition(t.matrixWorld),e.position.copy(Md),yd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yd),e.updateMatrixWorld(),_l.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_l),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_l)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Sd=new He,Gr=new D,vl=new D;class Am extends $u{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Bt(4,2),this._viewportCount=6,this._viewports=[new ke(2,1,1,1),new ke(0,1,1,1),new ke(3,1,1,1),new ke(1,1,1,1),new ke(3,0,1,1),new ke(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gr),vl.copy(n.position),vl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(vl),n.updateMatrixWorld(),s.makeTranslation(-Gr.x,-Gr.y,-Gr.z),Sd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sd)}}class Rm extends rh{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Am}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ku extends Uu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Cm extends $u{constructor(){super(new Ku(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pm extends rh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new Cm}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Lm extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const bd=new He;class Dm{constructor(t,e,n=0,s=1/0){this.ray=new Ra(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Zc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return bd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bd),this}intersectObject(t,e=!0,n=[]){return Dc(t,this,n,e),n.sort(Ed),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Dc(t[s],this,n,e);return n.sort(Ed),n}}function Ed(i,t){return i.distance-t.distance}function Dc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Dc(r[o],t,e,!0)}}function wd(i,t,e,n){const s=Im(n);switch(e){case xu:return i*t;case yu:return i*t;case Su:return i*t*2;case bu:return i*t/s.components*s.byteLength;case Vc:return i*t/s.components*s.byteLength;case Eu:return i*t*2/s.components*s.byteLength;case Wc:return i*t*2/s.components*s.byteLength;case Mu:return i*t*3/s.components*s.byteLength;case ei:return i*t*4/s.components*s.byteLength;case Xc:return i*t*4/s.components*s.byteLength;case aa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nc:case sc:return Math.max(i,16)*Math.max(t,8)/4;case ec:case ic:return Math.max(i,8)*Math.max(t,8)/2;case rc:case oc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ac:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case hc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case uc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case mc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case da:case Sc:case bc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wu:case Ec:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wc:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Im(i){switch(i){case Di:case gu:return{byteLength:1,components:1};case Qr:case _u:case ho:return{byteLength:2,components:1};case Hc:case Gc:return{byteLength:2,components:4};case Is:case kc:case Ai:return{byteLength:4,components:1};case vu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ju(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Um(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<d.length;m++){const _=d[f],v=d[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++f,d[f]=v)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){const v=d[m];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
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
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hm=`#ifdef USE_AOMAP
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
#endif`,Gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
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
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,$m=`#ifdef USE_BUMPMAP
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ig=`#if defined( USE_COLOR_ALPHA )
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
#endif`,sg=`#define PI 3.141592653589793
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
} // validated`,rg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,og=`vec3 transformedNormal = objectNormal;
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
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sg=`#ifdef USE_GRADIENTMAP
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
}`,bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Eg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tg=`uniform bool receiveShadow;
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
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Rg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dg=`PhysicalMaterial material;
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
#endif`,Ig=`struct PhysicalMaterial {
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
}`,Ug=`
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Og=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wg=`#if defined( USE_POINTS_UV )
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
#endif`,Xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`#ifdef USE_MORPHTARGETS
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
#endif`,Jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i_=`#ifdef USE_NORMALMAP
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
#endif`,s_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,__=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x_=`float getShadowMask() {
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
}`,M_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y_=`#ifdef USE_SKINNING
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
#endif`,S_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b_=`#ifdef USE_SKINNING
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
#endif`,E_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,w_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R_=`#ifdef USE_TRANSMISSION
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
#endif`,C_=`#ifdef USE_TRANSMISSION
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
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const U_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N_=`uniform sampler2D t2D;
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
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`#include <common>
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
}`,H_=`#if DEPTH_PACKING == 3200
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
}`,G_=`#define DISTANCE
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
}`,V_=`#define DISTANCE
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`uniform float scale;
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
}`,q_=`uniform vec3 diffuse;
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
}`,Z_=`#include <common>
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
}`,$_=`uniform vec3 diffuse;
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
}`,K_=`#define LAMBERT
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
}`,J_=`#define LAMBERT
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
}`,j_=`#define MATCAP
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
}`,Q_=`#define MATCAP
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
}`,tv=`#define NORMAL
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
}`,ev=`#define NORMAL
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
}`,nv=`#define PHONG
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
}`,iv=`#define PHONG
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
}`,sv=`#define STANDARD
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
}`,rv=`#define STANDARD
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
}`,ov=`#define TOON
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
}`,av=`#define TOON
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
}`,lv=`uniform float size;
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
}`,cv=`uniform vec3 diffuse;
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
}`,hv=`#include <common>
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
}`,dv=`uniform vec3 color;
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
}`,uv=`uniform float rotation;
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
}`,fv=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:Nm,alphahash_pars_fragment:Fm,alphamap_fragment:Om,alphamap_pars_fragment:zm,alphatest_fragment:Bm,alphatest_pars_fragment:km,aomap_fragment:Hm,aomap_pars_fragment:Gm,batching_pars_vertex:Vm,batching_vertex:Wm,begin_vertex:Xm,beginnormal_vertex:Ym,bsdfs:qm,iridescence_fragment:Zm,bumpmap_pars_fragment:$m,clipping_planes_fragment:Km,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:jm,clipping_planes_vertex:Qm,color_fragment:tg,color_pars_fragment:eg,color_pars_vertex:ng,color_vertex:ig,common:sg,cube_uv_reflection_fragment:rg,defaultnormal_vertex:og,displacementmap_pars_vertex:ag,displacementmap_vertex:lg,emissivemap_fragment:cg,emissivemap_pars_fragment:hg,colorspace_fragment:dg,colorspace_pars_fragment:ug,envmap_fragment:fg,envmap_common_pars_fragment:pg,envmap_pars_fragment:mg,envmap_pars_vertex:gg,envmap_physical_pars_fragment:Ag,envmap_vertex:_g,fog_vertex:vg,fog_pars_vertex:xg,fog_fragment:Mg,fog_pars_fragment:yg,gradientmap_pars_fragment:Sg,lightmap_pars_fragment:bg,lights_lambert_fragment:Eg,lights_lambert_pars_fragment:wg,lights_pars_begin:Tg,lights_toon_fragment:Rg,lights_toon_pars_fragment:Cg,lights_phong_fragment:Pg,lights_phong_pars_fragment:Lg,lights_physical_fragment:Dg,lights_physical_pars_fragment:Ig,lights_fragment_begin:Ug,lights_fragment_maps:Ng,lights_fragment_end:Fg,logdepthbuf_fragment:Og,logdepthbuf_pars_fragment:zg,logdepthbuf_pars_vertex:Bg,logdepthbuf_vertex:kg,map_fragment:Hg,map_pars_fragment:Gg,map_particle_fragment:Vg,map_particle_pars_fragment:Wg,metalnessmap_fragment:Xg,metalnessmap_pars_fragment:Yg,morphinstance_vertex:qg,morphcolor_vertex:Zg,morphnormal_vertex:$g,morphtarget_pars_vertex:Kg,morphtarget_vertex:Jg,normal_fragment_begin:jg,normal_fragment_maps:Qg,normal_pars_fragment:t_,normal_pars_vertex:e_,normal_vertex:n_,normalmap_pars_fragment:i_,clearcoat_normal_fragment_begin:s_,clearcoat_normal_fragment_maps:r_,clearcoat_pars_fragment:o_,iridescence_pars_fragment:a_,opaque_fragment:l_,packing:c_,premultiplied_alpha_fragment:h_,project_vertex:d_,dithering_fragment:u_,dithering_pars_fragment:f_,roughnessmap_fragment:p_,roughnessmap_pars_fragment:m_,shadowmap_pars_fragment:g_,shadowmap_pars_vertex:__,shadowmap_vertex:v_,shadowmask_pars_fragment:x_,skinbase_vertex:M_,skinning_pars_vertex:y_,skinning_vertex:S_,skinnormal_vertex:b_,specularmap_fragment:E_,specularmap_pars_fragment:w_,tonemapping_fragment:T_,tonemapping_pars_fragment:A_,transmission_fragment:R_,transmission_pars_fragment:C_,uv_pars_fragment:P_,uv_pars_vertex:L_,uv_vertex:D_,worldpos_vertex:I_,background_vert:U_,background_frag:N_,backgroundCube_vert:F_,backgroundCube_frag:O_,cube_vert:z_,cube_frag:B_,depth_vert:k_,depth_frag:H_,distanceRGBA_vert:G_,distanceRGBA_frag:V_,equirect_vert:W_,equirect_frag:X_,linedashed_vert:Y_,linedashed_frag:q_,meshbasic_vert:Z_,meshbasic_frag:$_,meshlambert_vert:K_,meshlambert_frag:J_,meshmatcap_vert:j_,meshmatcap_frag:Q_,meshnormal_vert:tv,meshnormal_frag:ev,meshphong_vert:nv,meshphong_frag:iv,meshphysical_vert:sv,meshphysical_frag:rv,meshtoon_vert:ov,meshtoon_frag:av,points_vert:lv,points_frag:cv,shadow_vert:hv,shadow_frag:dv,sprite_vert:uv,sprite_frag:fv},Ut={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},ai={basic:{uniforms:An([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:An([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Yt(0)}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:An([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:An([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:An([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Yt(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:An([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:An([Ut.points,Ut.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:An([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:An([Ut.common,Ut.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:An([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:An([Ut.sprite,Ut.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distanceRGBA:{uniforms:An([Ut.common,Ut.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distanceRGBA_vert,fragmentShader:_e.distanceRGBA_frag},shadow:{uniforms:An([Ut.lights,Ut.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};ai.physical={uniforms:An([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};const Qo={r:0,b:0,g:0},_s=new di,pv=new He;function mv(i,t,e,n,s,r,o){const a=new Yt(0);let l=r===!0?0:1,c,h,d=null,f=0,m=null;function _(A){let y=A.isScene===!0?A.background:null;return y&&y.isTexture&&(y=(A.backgroundBlurriness>0?e:t).get(y)),y}function v(A){let y=!1;const U=_(A);U===null?p(a,l):U&&U.isColor&&(p(U,1),y=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(A,y){const U=_(y);U&&(U.isCubeTexture||U.mapping===Aa)?(h===void 0&&(h=new Dt(new Fs(1,1,1),new ns({name:"BackgroundCubeMaterial",uniforms:Sr(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),_s.copy(y.backgroundRotation),_s.x*=-1,_s.y*=-1,_s.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),h.material.uniforms.envMap.value=U,h.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(pv.makeRotationFromEuler(_s)),h.material.toneMapped=Ie.getTransfer(U.colorSpace)!==Be,(d!==U||f!==U.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=U,f=U.version,m=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):U&&U.isTexture&&(c===void 0&&(c=new Dt(new _n(2,2),new ns({name:"BackgroundMaterial",uniforms:Sr(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=U,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ie.getTransfer(U.colorSpace)!==Be,U.matrixAutoUpdate===!0&&U.updateMatrix(),c.material.uniforms.uvTransform.value.copy(U.matrix),(d!==U||f!==U.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=U,f=U.version,m=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function p(A,y){A.getRGB(Qo,Iu(i)),n.buffers.color.setClear(Qo.r,Qo.g,Qo.b,y,o)}function R(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(A,y=1){a.set(A),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,p(a,l)},render:v,addToRenderList:g,dispose:R}}function gv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(b,F,Y,q,st){let at=!1;const rt=d(q,Y,F);r!==rt&&(r=rt,c(r.object)),at=m(b,q,Y,st),at&&_(b,q,Y,st),st!==null&&t.update(st,i.ELEMENT_ARRAY_BUFFER),(at||o)&&(o=!1,y(b,F,Y,q),st!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(st).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function d(b,F,Y){const q=Y.wireframe===!0;let st=n[b.id];st===void 0&&(st={},n[b.id]=st);let at=st[F.id];at===void 0&&(at={},st[F.id]=at);let rt=at[q];return rt===void 0&&(rt=f(l()),at[q]=rt),rt}function f(b){const F=[],Y=[],q=[];for(let st=0;st<e;st++)F[st]=0,Y[st]=0,q[st]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Y,attributeDivisors:q,object:b,attributes:{},index:null}}function m(b,F,Y,q){const st=r.attributes,at=F.attributes;let rt=0;const ut=Y.getAttributes();for(const tt in ut)if(ut[tt].location>=0){const Ht=st[tt];let Zt=at[tt];if(Zt===void 0&&(tt==="instanceMatrix"&&b.instanceMatrix&&(Zt=b.instanceMatrix),tt==="instanceColor"&&b.instanceColor&&(Zt=b.instanceColor)),Ht===void 0||Ht.attribute!==Zt||Zt&&Ht.data!==Zt.data)return!0;rt++}return r.attributesNum!==rt||r.index!==q}function _(b,F,Y,q){const st={},at=F.attributes;let rt=0;const ut=Y.getAttributes();for(const tt in ut)if(ut[tt].location>=0){let Ht=at[tt];Ht===void 0&&(tt==="instanceMatrix"&&b.instanceMatrix&&(Ht=b.instanceMatrix),tt==="instanceColor"&&b.instanceColor&&(Ht=b.instanceColor));const Zt={};Zt.attribute=Ht,Ht&&Ht.data&&(Zt.data=Ht.data),st[tt]=Zt,rt++}r.attributes=st,r.attributesNum=rt,r.index=q}function v(){const b=r.newAttributes;for(let F=0,Y=b.length;F<Y;F++)b[F]=0}function g(b){p(b,0)}function p(b,F){const Y=r.newAttributes,q=r.enabledAttributes,st=r.attributeDivisors;Y[b]=1,q[b]===0&&(i.enableVertexAttribArray(b),q[b]=1),st[b]!==F&&(i.vertexAttribDivisor(b,F),st[b]=F)}function R(){const b=r.newAttributes,F=r.enabledAttributes;for(let Y=0,q=F.length;Y<q;Y++)F[Y]!==b[Y]&&(i.disableVertexAttribArray(Y),F[Y]=0)}function A(b,F,Y,q,st,at,rt){rt===!0?i.vertexAttribIPointer(b,F,Y,st,at):i.vertexAttribPointer(b,F,Y,q,st,at)}function y(b,F,Y,q){v();const st=q.attributes,at=Y.getAttributes(),rt=F.defaultAttributeValues;for(const ut in at){const tt=at[ut];if(tt.location>=0){let Rt=st[ut];if(Rt===void 0&&(ut==="instanceMatrix"&&b.instanceMatrix&&(Rt=b.instanceMatrix),ut==="instanceColor"&&b.instanceColor&&(Rt=b.instanceColor)),Rt!==void 0){const Ht=Rt.normalized,Zt=Rt.itemSize,Mt=t.get(Rt);if(Mt===void 0)continue;const jt=Mt.buffer,V=Mt.type,vt=Mt.bytesPerElement,Xt=V===i.INT||V===i.UNSIGNED_INT||Rt.gpuType===kc;if(Rt.isInterleavedBufferAttribute){const It=Rt.data,oe=It.stride,nt=Rt.offset;if(It.isInstancedInterleavedBuffer){for(let u=0;u<tt.locationSize;u++)p(tt.location+u,It.meshPerAttribute);b.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let u=0;u<tt.locationSize;u++)g(tt.location+u);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let u=0;u<tt.locationSize;u++)A(tt.location+u,Zt/tt.locationSize,V,Ht,oe*vt,(nt+Zt/tt.locationSize*u)*vt,Xt)}else{if(Rt.isInstancedBufferAttribute){for(let It=0;It<tt.locationSize;It++)p(tt.location+It,Rt.meshPerAttribute);b.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let It=0;It<tt.locationSize;It++)g(tt.location+It);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let It=0;It<tt.locationSize;It++)A(tt.location+It,Zt/tt.locationSize,V,Ht,Zt*vt,Zt/tt.locationSize*It*vt,Xt)}}else if(rt!==void 0){const Ht=rt[ut];if(Ht!==void 0)switch(Ht.length){case 2:i.vertexAttrib2fv(tt.location,Ht);break;case 3:i.vertexAttrib3fv(tt.location,Ht);break;case 4:i.vertexAttrib4fv(tt.location,Ht);break;default:i.vertexAttrib1fv(tt.location,Ht)}}}}R()}function U(){I();for(const b in n){const F=n[b];for(const Y in F){const q=F[Y];for(const st in q)h(q[st].object),delete q[st];delete F[Y]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;const F=n[b.id];for(const Y in F){const q=F[Y];for(const st in q)h(q[st].object),delete q[st];delete F[Y]}delete n[b.id]}function C(b){for(const F in n){const Y=n[F];if(Y[b.id]===void 0)continue;const q=Y[b.id];for(const st in q)h(q[st].object),delete q[st];delete Y[b.id]}}function I(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:w,dispose:U,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:R}}function _v(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let m=0;for(let _=0;_<d;_++)m+=h[_];e.update(m,n,1)}function l(c,h,d,f){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)o(c[_],h[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,d);let _=0;for(let v=0;v<d;v++)_+=h[v]*f[v];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function vv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==ei&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const I=C===ho&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Di&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ai&&!I)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=_>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:R,maxVaryings:A,maxFragmentUniforms:y,vertexTextures:U,maxSamples:T}}function xv(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ms,a=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,m){const _=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||_===null||_.length===0||r&&!g)r?h(null):c();else{const R=r?0:n,A=R*4;let y=p.clippingState||null;l.value=y,y=h(_,f,A,m);for(let U=0;U!==A;++U)y[U]=e[U];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=R}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,m,_){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=l.value,_!==!0||g===null){const p=m+v*4,R=f.matrixWorldInverse;a.getNormalMatrix(R),(g===null||g.length<p)&&(g=new Float32Array(p));for(let A=0,y=m;A!==v;++A,y+=4)o.copy(d[A]).applyMatrix4(R,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Mv(i){let t=new WeakMap;function e(o,a){return a===jl?o.mapping=xr:a===Ql&&(o.mapping=Mr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===jl||a===Ql)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new U0(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const cr=4,Td=[.125,.215,.35,.446,.526,.582],Es=20,xl=new Ku,Ad=new Yt;let Ml=null,yl=0,Sl=0,bl=!1;const Ss=(1+Math.sqrt(5))/2,or=1/Ss,Rd=[new D(-Ss,or,0),new D(Ss,or,0),new D(-or,0,Ss),new D(or,0,Ss),new D(0,Ss,-or),new D(0,Ss,or),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],yv=new D;class Cd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=yv}=r;Ml=this._renderer.getRenderTarget(),yl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ml,yl,Sl),this._renderer.xr.enabled=bl,t.scissorTest=!1,ta(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xr||t.mapping===Mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ml=this._renderer.getRenderTarget(),yl=this._renderer.getActiveCubeFace(),Sl=this._renderer.getActiveMipmapLevel(),bl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:ho,format:ei,colorSpace:yr,depthBuffer:!1},s=Pd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pd(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sv(r)),this._blurMaterial=bv(r,t,e)}return s}_compileMaterial(t){const e=new Dt(this._lodPlanes[0],t);this._renderer.compile(e,xl)}_sceneToCubeUV(t,e,n,s,r){const l=new kn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,m=d.toneMapping;d.getClearColor(Ad),d.toneMapping=Qi,d.autoClear=!1;const _=new Ue({name:"PMREM.Background",side:In,depthWrite:!1,depthTest:!1}),v=new Dt(new Fs,_);let g=!1;const p=t.background;p?p.isColor&&(_.color.copy(p),t.background=null,g=!0):(_.color.copy(Ad),g=!0);for(let R=0;R<6;R++){const A=R%3;A===0?(l.up.set(0,c[R],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[R],r.y,r.z)):A===1?(l.up.set(0,0,c[R]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[R],r.z)):(l.up.set(0,c[R],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[R]));const y=this._cubeSize;ta(s,A*y,R>2?y:0,y,y),d.setRenderTarget(s),g&&d.render(v,l),d.render(t,l)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=m,d.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===xr||t.mapping===Mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ld());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Dt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;ta(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,xl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Rd[(s-r-1)%Rd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Dt(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Es-1),v=r/_,g=isFinite(r)?1+Math.floor(h*v):Es;g>Es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Es}`);const p=[];let R=0;for(let C=0;C<Es;++C){const I=C/v,w=Math.exp(-I*I/2);p.push(w),C===0?R+=w:C<g&&(R+=2*w)}for(let C=0;C<p.length;C++)p[C]=p[C]/R;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:A}=this;f.dTheta.value=_,f.mipInt.value=A-n;const y=this._sizeLods[s],U=3*y*(s>A-cr?s-A+cr:0),T=4*(this._cubeSize-y);ta(e,U,T,3*y,2*y),l.setRenderTarget(e),l.render(d,xl)}}function Sv(i){const t=[],e=[],n=[];let s=i;const r=i-cr+1+Td.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-cr?l=Td[o-i+cr-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,_=6,v=3,g=2,p=1,R=new Float32Array(v*_*m),A=new Float32Array(g*_*m),y=new Float32Array(p*_*m);for(let T=0;T<m;T++){const C=T%3*2/3-1,I=T>2?0:-1,w=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];R.set(w,v*_*T),A.set(f,g*_*T);const b=[T,T,T,T,T,T];y.set(b,p*_*T)}const U=new nn;U.setAttribute("position",new Un(R,v)),U.setAttribute("uv",new Un(A,g)),U.setAttribute("faceIndex",new Un(y,p)),t.push(U),s>cr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Pd(i,t,e){const n=new Us(i,t,e);return n.texture.mapping=Aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ta(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function bv(i,t,e){const n=new Float32Array(Es),s=new D(0,1,0);return new ns({name:"SphericalGaussianBlur",defines:{n:Es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oh(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Ld(){return new ns({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oh(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Dd(){return new ns({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function oh(){return`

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
	`}function Ev(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===jl||l===Ql,h=l===xr||l===Mr;if(c||h){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Cd(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Cd(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function wv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ua("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tv(i,t,e,n){const s={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete s[f.id];const m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER)}function c(d){const f=[],m=d.index,_=d.attributes.position;let v=0;if(m!==null){const R=m.array;v=m.version;for(let A=0,y=R.length;A<y;A+=3){const U=R[A+0],T=R[A+1],C=R[A+2];f.push(U,T,T,C,C,U)}}else if(_!==void 0){const R=_.array;v=_.version;for(let A=0,y=R.length/3-1;A<y;A+=3){const U=A+0,T=A+1,C=A+2;f.push(U,T,T,C,C,U)}}else return;const g=new(Ru(f)?Du:Lu)(f,1);g.version=v;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){const f=r.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function Av(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*o),e.update(m,n,1)}function c(f,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,f*o,_),e.update(m,n,_))}function h(f,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,_);let g=0;for(let p=0;p<_;p++)g+=m[p];e.update(g,n,1)}function d(f,m,_,v){if(_===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,m[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,v,0,_);let p=0;for(let R=0;R<_;R++)p+=m[R]*v[R];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Rv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cv(i,t,e){const n=new WeakMap,s=new ke;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let b=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var m=b;f!==void 0&&f.texture.dispose();const _=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],R=a.morphAttributes.normal||[],A=a.morphAttributes.color||[];let y=0;_===!0&&(y=1),v===!0&&(y=2),g===!0&&(y=3);let U=a.attributes.position.count*y,T=1;U>t.maxTextureSize&&(T=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const C=new Float32Array(U*T*4*d),I=new Cu(C,U,T,d);I.type=Ai,I.needsUpdate=!0;const w=y*4;for(let F=0;F<d;F++){const Y=p[F],q=R[F],st=A[F],at=U*T*4*F;for(let rt=0;rt<Y.count;rt++){const ut=rt*w;_===!0&&(s.fromBufferAttribute(Y,rt),C[at+ut+0]=s.x,C[at+ut+1]=s.y,C[at+ut+2]=s.z,C[at+ut+3]=0),v===!0&&(s.fromBufferAttribute(q,rt),C[at+ut+4]=s.x,C[at+ut+5]=s.y,C[at+ut+6]=s.z,C[at+ut+7]=0),g===!0&&(s.fromBufferAttribute(st,rt),C[at+ut+8]=s.x,C[at+ut+9]=s.y,C[at+ut+10]=s.z,C[at+ut+11]=st.itemSize===4?s.w:1)}}f={count:d,texture:I,size:new Bt(U,T)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let _=0;for(let g=0;g<c.length;g++)_+=c[g];const v=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Pv(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const ju=new wn,Id=new zu(1,1),Qu=new Cu,tf=new _0,ef=new Nu,Ud=[],Nd=[],Fd=new Float32Array(16),Od=new Float32Array(9),zd=new Float32Array(4);function Rr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Ud[s];if(r===void 0&&(r=new Float32Array(s),Ud[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Pa(i,t){let e=Nd[t];e===void 0&&(e=new Int32Array(t),Nd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Lv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Dv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function Iv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function Uv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function Nv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;zd.set(n),i.uniformMatrix2fv(this.addr,!1,zd),an(e,n)}}function Fv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Od.set(n),i.uniformMatrix3fv(this.addr,!1,Od),an(e,n)}}function Ov(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Fd.set(n),i.uniformMatrix4fv(this.addr,!1,Fd),an(e,n)}}function zv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Bv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function kv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function Hv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function Gv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Vv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function Wv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function Xv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function Yv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Id.compareFunction=Au,r=Id):r=ju,e.setTexture2D(t||r,s)}function qv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||tf,s)}function Zv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ef,s)}function $v(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qu,s)}function Kv(i){switch(i){case 5126:return Lv;case 35664:return Dv;case 35665:return Iv;case 35666:return Uv;case 35674:return Nv;case 35675:return Fv;case 35676:return Ov;case 5124:case 35670:return zv;case 35667:case 35671:return Bv;case 35668:case 35672:return kv;case 35669:case 35673:return Hv;case 5125:return Gv;case 36294:return Vv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return qv;case 35680:case 36300:case 36308:case 36293:return Zv;case 36289:case 36303:case 36311:case 36292:return $v}}function Jv(i,t){i.uniform1fv(this.addr,t)}function jv(i,t){const e=Rr(t,this.size,2);i.uniform2fv(this.addr,e)}function Qv(i,t){const e=Rr(t,this.size,3);i.uniform3fv(this.addr,e)}function tx(i,t){const e=Rr(t,this.size,4);i.uniform4fv(this.addr,e)}function ex(i,t){const e=Rr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function nx(i,t){const e=Rr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ix(i,t){const e=Rr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sx(i,t){i.uniform1iv(this.addr,t)}function rx(i,t){i.uniform2iv(this.addr,t)}function ox(i,t){i.uniform3iv(this.addr,t)}function ax(i,t){i.uniform4iv(this.addr,t)}function lx(i,t){i.uniform1uiv(this.addr,t)}function cx(i,t){i.uniform2uiv(this.addr,t)}function hx(i,t){i.uniform3uiv(this.addr,t)}function dx(i,t){i.uniform4uiv(this.addr,t)}function ux(i,t,e){const n=this.cache,s=t.length,r=Pa(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||ju,r[o])}function fx(i,t,e){const n=this.cache,s=t.length,r=Pa(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||tf,r[o])}function px(i,t,e){const n=this.cache,s=t.length,r=Pa(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ef,r[o])}function mx(i,t,e){const n=this.cache,s=t.length,r=Pa(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qu,r[o])}function gx(i){switch(i){case 5126:return Jv;case 35664:return jv;case 35665:return Qv;case 35666:return tx;case 35674:return ex;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return sx;case 35667:case 35671:return rx;case 35668:case 35672:return ox;case 35669:case 35673:return ax;case 5125:return lx;case 36294:return cx;case 36295:return hx;case 36296:return dx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}class _x{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Kv(e.type)}}class vx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gx(e.type)}}class xx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const El=/(\w+)(\])?(\[|\.)?/g;function Bd(i,t){i.seq.push(t),i.map[t.id]=t}function Mx(i,t,e){const n=i.name,s=n.length;for(El.lastIndex=0;;){const r=El.exec(n),o=El.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Bd(e,c===void 0?new _x(a,i,t):new vx(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new xx(a),Bd(e,d)),e=d}}}class fa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Mx(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function kd(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const yx=37297;let Sx=0;function bx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Hd=new me;function Ex(i){Ie._getMatrix(Hd,Ie.workingColorSpace,i);const t=`mat3( ${Hd.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(i)){case _a:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gd(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+bx(i.getShaderSource(t),o)}else return s}function wx(i,t){const e=Ex(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Tx(i,t){let e;switch(t){case Cp:e="Linear";break;case Pp:e="Reinhard";break;case Lp:e="Cineon";break;case pu:e="ACESFilmic";break;case Ip:e="AgX";break;case Up:e="Neutral";break;case Dp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ea=new D;function Ax(){Ie.getLuminanceCoefficients(ea);const i=ea.x.toFixed(4),t=ea.y.toFixed(4),e=ea.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function Cx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Px(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Xr(i){return i!==""}function Vd(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ic(i){return i.replace(Lx,Ix)}const Dx=new Map;function Ix(i,t){let e=_e[t];if(e===void 0){const n=Dx.get(t);if(n!==void 0)e=_e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ic(e)}const Ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xd(i){return i.replace(Ux,Nx)}function Nx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Fx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===du?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===uu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ei&&(t="SHADOWMAP_TYPE_VSM"),t}function Ox(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xr:case Mr:t="ENVMAP_TYPE_CUBE";break;case Aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Mr:t="ENVMAP_MODE_REFRACTION";break}return t}function Bx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case fu:t="ENVMAP_BLENDING_MULTIPLY";break;case Ap:t="ENVMAP_BLENDING_MIX";break;case Rp:t="ENVMAP_BLENDING_ADD";break}return t}function kx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Hx(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Fx(e),c=Ox(e),h=zx(e),d=Bx(e),f=kx(e),m=Rx(e),_=Cx(r),v=s.createProgram();let g,p,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Xr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Xr).join(`
`),p.length>0&&(p+=`
`)):(g=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),p=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?_e.tonemapping_pars_fragment:"",e.toneMapping!==Qi?Tx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,wx("linearToOutputTexel",e.outputColorSpace),Ax(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),o=Ic(o),o=Vd(o,e),o=Wd(o,e),a=Ic(a),a=Vd(a,e),a=Wd(a,e),o=Xd(o),a=Xd(a),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===kh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===kh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const A=R+g+o,y=R+p+a,U=kd(s,s.VERTEX_SHADER,A),T=kd(s,s.FRAGMENT_SHADER,y);s.attachShader(v,U),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(F){if(i.debug.checkShaderErrors){const Y=s.getProgramInfoLog(v).trim(),q=s.getShaderInfoLog(U).trim(),st=s.getShaderInfoLog(T).trim();let at=!0,rt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(at=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,U,T);else{const ut=Gd(s,U,"vertex"),tt=Gd(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+Y+`
`+ut+`
`+tt)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(q===""||st==="")&&(rt=!1);rt&&(F.diagnostics={runnable:at,programLog:Y,vertexShader:{log:q,prefix:g},fragmentShader:{log:st,prefix:p}})}s.deleteShader(U),s.deleteShader(T),I=new fa(s,v),w=Px(s,v)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,yx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sx++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=U,this.fragmentShader=T,this}let Gx=0;class Vx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Wx(t),e.set(t,n)),n}}class Wx{constructor(t){this.id=Gx++,this.code=t,this.usedTimes=0}}function Xx(i,t,e,n,s,r,o){const a=new Zc,l=new Vx,c=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,b,F,Y,q){const st=Y.fog,at=q.geometry,rt=w.isMeshStandardMaterial?Y.environment:null,ut=(w.isMeshStandardMaterial?e:t).get(w.envMap||rt),tt=ut&&ut.mapping===Aa?ut.image.height:null,Rt=_[w.type];w.precision!==null&&(m=s.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));const Ht=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Zt=Ht!==void 0?Ht.length:0;let Mt=0;at.morphAttributes.position!==void 0&&(Mt=1),at.morphAttributes.normal!==void 0&&(Mt=2),at.morphAttributes.color!==void 0&&(Mt=3);let jt,V,vt,Xt;if(Rt){const Ae=ai[Rt];jt=Ae.vertexShader,V=Ae.fragmentShader}else jt=w.vertexShader,V=w.fragmentShader,l.update(w),vt=l.getVertexShaderID(w),Xt=l.getFragmentShaderID(w);const It=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),nt=q.isInstancedMesh===!0,u=q.isBatchedMesh===!0,z=!!w.map,N=!!w.matcap,J=!!ut,P=!!w.aoMap,bt=!!w.lightMap,_t=!!w.bumpMap,$t=!!w.normalMap,Tt=!!w.displacementMap,Vt=!!w.emissiveMap,Wt=!!w.metalnessMap,L=!!w.roughnessMap,S=w.anisotropy>0,X=w.clearcoat>0,lt=w.dispersion>0,ft=w.iridescence>0,it=w.sheen>0,qt=w.transmission>0,Et=S&&!!w.anisotropyMap,wt=X&&!!w.clearcoatMap,ue=X&&!!w.clearcoatNormalMap,yt=X&&!!w.clearcoatRoughnessMap,Nt=ft&&!!w.iridescenceMap,ne=ft&&!!w.iridescenceThicknessMap,ie=it&&!!w.sheenColorMap,kt=it&&!!w.sheenRoughnessMap,Me=!!w.specularMap,he=!!w.specularColorMap,ye=!!w.specularIntensityMap,k=qt&&!!w.transmissionMap,At=qt&&!!w.thicknessMap,et=!!w.gradientMap,ct=!!w.alphaMap,zt=w.alphaTest>0,Lt=!!w.alphaHash,fe=!!w.extensions;let Xe=Qi;w.toneMapped&&(It===null||It.isXRRenderTarget===!0)&&(Xe=i.toneMapping);const je={shaderID:Rt,shaderType:w.type,shaderName:w.name,vertexShader:jt,fragmentShader:V,defines:w.defines,customVertexShaderID:vt,customFragmentShaderID:Xt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:u,batchingColor:u&&q._colorsTexture!==null,instancing:nt,instancingColor:nt&&q.instanceColor!==null,instancingMorph:nt&&q.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:It===null?i.outputColorSpace:It.isXRRenderTarget===!0?It.texture.colorSpace:yr,alphaToCoverage:!!w.alphaToCoverage,map:z,matcap:N,envMap:J,envMapMode:J&&ut.mapping,envMapCubeUVHeight:tt,aoMap:P,lightMap:bt,bumpMap:_t,normalMap:$t,displacementMap:f&&Tt,emissiveMap:Vt,normalMapObjectSpace:$t&&w.normalMapType===zp,normalMapTangentSpace:$t&&w.normalMapType===Tu,metalnessMap:Wt,roughnessMap:L,anisotropy:S,anisotropyMap:Et,clearcoat:X,clearcoatMap:wt,clearcoatNormalMap:ue,clearcoatRoughnessMap:yt,dispersion:lt,iridescence:ft,iridescenceMap:Nt,iridescenceThicknessMap:ne,sheen:it,sheenColorMap:ie,sheenRoughnessMap:kt,specularMap:Me,specularColorMap:he,specularIntensityMap:ye,transmission:qt,transmissionMap:k,thicknessMap:At,gradientMap:et,opaque:w.transparent===!1&&w.blending===fr&&w.alphaToCoverage===!1,alphaMap:ct,alphaTest:zt,alphaHash:Lt,combine:w.combine,mapUv:z&&v(w.map.channel),aoMapUv:P&&v(w.aoMap.channel),lightMapUv:bt&&v(w.lightMap.channel),bumpMapUv:_t&&v(w.bumpMap.channel),normalMapUv:$t&&v(w.normalMap.channel),displacementMapUv:Tt&&v(w.displacementMap.channel),emissiveMapUv:Vt&&v(w.emissiveMap.channel),metalnessMapUv:Wt&&v(w.metalnessMap.channel),roughnessMapUv:L&&v(w.roughnessMap.channel),anisotropyMapUv:Et&&v(w.anisotropyMap.channel),clearcoatMapUv:wt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:ue&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:ie&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:kt&&v(w.sheenRoughnessMap.channel),specularMapUv:Me&&v(w.specularMap.channel),specularColorMapUv:he&&v(w.specularColorMap.channel),specularIntensityMapUv:ye&&v(w.specularIntensityMap.channel),transmissionMapUv:k&&v(w.transmissionMap.channel),thicknessMapUv:At&&v(w.thicknessMap.channel),alphaMapUv:ct&&v(w.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&($t||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!at.attributes.uv&&(z||ct),fog:!!st,useFog:w.fog===!0,fogExp2:!!st&&st.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:oe,skinning:q.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:Zt,morphTextureStride:Mt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:z&&w.map.isVideoTexture===!0&&Ie.getTransfer(w.map.colorSpace)===Be,decodeVideoTextureEmissive:Vt&&w.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(w.emissiveMap.colorSpace)===Be,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===En,flipSided:w.side===In,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:fe&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&w.extensions.multiDraw===!0||u)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function p(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const F in w.defines)b.push(F),b.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(R(b,w),A(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function R(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function A(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function y(w){const b=_[w.type];let F;if(b){const Y=ai[b];F=P0.clone(Y.uniforms)}else F=w.uniforms;return F}function U(w,b){let F;for(let Y=0,q=h.length;Y<q;Y++){const st=h[Y];if(st.cacheKey===b){F=st,++F.usedTimes;break}}return F===void 0&&(F=new Hx(i,b,w,r),h.push(F)),F}function T(w){if(--w.usedTimes===0){const b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function C(w){l.remove(w)}function I(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:U,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:I}}function Yx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function qx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function qd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Zd(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,m,_,v,g){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:m,groupOrder:_,renderOrder:d.renderOrder,z:v,group:g},i[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=m,p.groupOrder=_,p.renderOrder=d.renderOrder,p.z=v,p.group=g),t++,p}function a(d,f,m,_,v,g){const p=o(d,f,m,_,v,g);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):e.push(p)}function l(d,f,m,_,v,g){const p=o(d,f,m,_,v,g);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||qx),n.length>1&&n.sort(f||qd),s.length>1&&s.sort(f||qd)}function h(){for(let d=t,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function Zx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Zd,i.set(n,[o])):s>=r.length?(o=new Zd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function $x(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Yt};break;case"SpotLight":e={position:new D,direction:new D,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Kx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Jx=0;function jx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Qx(i){const t=new $x,e=Kx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new He,o=new He;function a(c){let h=0,d=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let m=0,_=0,v=0,g=0,p=0,R=0,A=0,y=0,U=0,T=0,C=0;c.sort(jx);for(let w=0,b=c.length;w<b;w++){const F=c[w],Y=F.color,q=F.intensity,st=F.distance,at=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=Y.r*q,d+=Y.g*q,f+=Y.b*q;else if(F.isLightProbe){for(let rt=0;rt<9;rt++)n.probe[rt].addScaledVector(F.sh.coefficients[rt],q);C++}else if(F.isDirectionalLight){const rt=t.get(F);if(rt.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const ut=F.shadow,tt=e.get(F);tt.shadowIntensity=ut.intensity,tt.shadowBias=ut.bias,tt.shadowNormalBias=ut.normalBias,tt.shadowRadius=ut.radius,tt.shadowMapSize=ut.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=at,n.directionalShadowMatrix[m]=F.shadow.matrix,R++}n.directional[m]=rt,m++}else if(F.isSpotLight){const rt=t.get(F);rt.position.setFromMatrixPosition(F.matrixWorld),rt.color.copy(Y).multiplyScalar(q),rt.distance=st,rt.coneCos=Math.cos(F.angle),rt.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),rt.decay=F.decay,n.spot[v]=rt;const ut=F.shadow;if(F.map&&(n.spotLightMap[U]=F.map,U++,ut.updateMatrices(F),F.castShadow&&T++),n.spotLightMatrix[v]=ut.matrix,F.castShadow){const tt=e.get(F);tt.shadowIntensity=ut.intensity,tt.shadowBias=ut.bias,tt.shadowNormalBias=ut.normalBias,tt.shadowRadius=ut.radius,tt.shadowMapSize=ut.mapSize,n.spotShadow[v]=tt,n.spotShadowMap[v]=at,y++}v++}else if(F.isRectAreaLight){const rt=t.get(F);rt.color.copy(Y).multiplyScalar(q),rt.halfWidth.set(F.width*.5,0,0),rt.halfHeight.set(0,F.height*.5,0),n.rectArea[g]=rt,g++}else if(F.isPointLight){const rt=t.get(F);if(rt.color.copy(F.color).multiplyScalar(F.intensity),rt.distance=F.distance,rt.decay=F.decay,F.castShadow){const ut=F.shadow,tt=e.get(F);tt.shadowIntensity=ut.intensity,tt.shadowBias=ut.bias,tt.shadowNormalBias=ut.normalBias,tt.shadowRadius=ut.radius,tt.shadowMapSize=ut.mapSize,tt.shadowCameraNear=ut.camera.near,tt.shadowCameraFar=ut.camera.far,n.pointShadow[_]=tt,n.pointShadowMap[_]=at,n.pointShadowMatrix[_]=F.shadow.matrix,A++}n.point[_]=rt,_++}else if(F.isHemisphereLight){const rt=t.get(F);rt.skyColor.copy(F.color).multiplyScalar(q),rt.groundColor.copy(F.groundColor).multiplyScalar(q),n.hemi[p]=rt,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==m||I.pointLength!==_||I.spotLength!==v||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==R||I.numPointShadows!==A||I.numSpotShadows!==y||I.numSpotMaps!==U||I.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=g,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=y+U-T,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,I.directionalLength=m,I.pointLength=_,I.spotLength=v,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=R,I.numPointShadows=A,I.numSpotShadows=y,I.numSpotMaps=U,I.numLightProbes=C,n.version=Jx++)}function l(c,h){let d=0,f=0,m=0,_=0,v=0;const g=h.matrixWorldInverse;for(let p=0,R=c.length;p<R;p++){const A=c[p];if(A.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(A.isSpotLight){const y=n.spot[m];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),m++}else if(A.isRectAreaLight){const y=n.rectArea[_];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(A.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(A.width*.5,0,0),y.halfHeight.set(0,A.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(A.isPointLight){const y=n.point[f];y.position.setFromMatrixPosition(A.matrixWorld),y.position.applyMatrix4(g),f++}else if(A.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(A.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:a,setupView:l,state:n}}function $d(i){const t=new Qx(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function t1(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new $d(i),t.set(s,[a])):r>=o.length?(a=new $d(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const e1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n1=`uniform sampler2D shadow_pass;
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
}`;function i1(i,t,e){let n=new jc;const s=new Bt,r=new Bt,o=new ke,a=new Mm({depthPacking:Op}),l=new ym,c={},h=e.maxTextureSize,d={[es]:In,[In]:es,[En]:En},f=new ns({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:e1,fragmentShader:n1}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new nn;_.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Dt(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=du;let p=this.type;this.render=function(T,C,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const w=i.getRenderTarget(),b=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(ji),Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);const q=p!==Ei&&this.type===Ei,st=p===Ei&&this.type!==Ei;for(let at=0,rt=T.length;at<rt;at++){const ut=T[at],tt=ut.shadow;if(tt===void 0){console.warn("THREE.WebGLShadowMap:",ut,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);const Rt=tt.getFrameExtents();if(s.multiply(Rt),r.copy(tt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Rt.x),s.x=r.x*Rt.x,tt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Rt.y),s.y=r.y*Rt.y,tt.mapSize.y=r.y)),tt.map===null||q===!0||st===!0){const Zt=this.type!==Ei?{minFilter:ii,magFilter:ii}:{};tt.map!==null&&tt.map.dispose(),tt.map=new Us(s.x,s.y,Zt),tt.map.texture.name=ut.name+".shadowMap",tt.camera.updateProjectionMatrix()}i.setRenderTarget(tt.map),i.clear();const Ht=tt.getViewportCount();for(let Zt=0;Zt<Ht;Zt++){const Mt=tt.getViewport(Zt);o.set(r.x*Mt.x,r.y*Mt.y,r.x*Mt.z,r.y*Mt.w),Y.viewport(o),tt.updateMatrices(ut,Zt),n=tt.getFrustum(),y(C,I,tt.camera,ut,this.type)}tt.isPointLightShadow!==!0&&this.type===Ei&&R(tt,I),tt.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,b,F)};function R(T,C){const I=t.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Us(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,I,f,v,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,I,m,v,null)}function A(T,C,I,w){let b=null;const F=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)b=F;else if(b=I.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const Y=b.uuid,q=C.uuid;let st=c[Y];st===void 0&&(st={},c[Y]=st);let at=st[q];at===void 0&&(at=b.clone(),st[q]=at,C.addEventListener("dispose",U)),b=at}if(b.visible=C.visible,b.wireframe=C.wireframe,w===Ei?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:d[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,I.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const Y=i.properties.get(b);Y.light=I}return b}function y(T,C,I,w,b){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===Ei)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const q=t.update(T),st=T.material;if(Array.isArray(st)){const at=q.groups;for(let rt=0,ut=at.length;rt<ut;rt++){const tt=at[rt],Rt=st[tt.materialIndex];if(Rt&&Rt.visible){const Ht=A(T,Rt,w,b);T.onBeforeShadow(i,T,C,I,q,Ht,tt),i.renderBufferDirect(I,null,q,Ht,T,tt),T.onAfterShadow(i,T,C,I,q,Ht,tt)}}}else if(st.visible){const at=A(T,st,w,b);T.onBeforeShadow(i,T,C,I,q,at,null),i.renderBufferDirect(I,null,q,at,T,null),T.onAfterShadow(i,T,C,I,q,at,null)}}const Y=T.children;for(let q=0,st=Y.length;q<st;q++)y(Y[q],C,I,w,b)}function U(T){T.target.removeEventListener("dispose",U);for(const I in c){const w=c[I],b=T.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const s1={[Xl]:Yl,[ql]:Kl,[Zl]:Jl,[vr]:$l,[Yl]:Xl,[Kl]:ql,[Jl]:Zl,[$l]:vr};function r1(i,t){function e(){let k=!1;const At=new ke;let et=null;const ct=new ke(0,0,0,0);return{setMask:function(zt){et!==zt&&!k&&(i.colorMask(zt,zt,zt,zt),et=zt)},setLocked:function(zt){k=zt},setClear:function(zt,Lt,fe,Xe,je){je===!0&&(zt*=Xe,Lt*=Xe,fe*=Xe),At.set(zt,Lt,fe,Xe),ct.equals(At)===!1&&(i.clearColor(zt,Lt,fe,Xe),ct.copy(At))},reset:function(){k=!1,et=null,ct.set(-1,0,0,0)}}}function n(){let k=!1,At=!1,et=null,ct=null,zt=null;return{setReversed:function(Lt){if(At!==Lt){const fe=t.get("EXT_clip_control");Lt?fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.ZERO_TO_ONE_EXT):fe.clipControlEXT(fe.LOWER_LEFT_EXT,fe.NEGATIVE_ONE_TO_ONE_EXT),At=Lt;const Xe=zt;zt=null,this.setClear(Xe)}},getReversed:function(){return At},setTest:function(Lt){Lt?It(i.DEPTH_TEST):oe(i.DEPTH_TEST)},setMask:function(Lt){et!==Lt&&!k&&(i.depthMask(Lt),et=Lt)},setFunc:function(Lt){if(At&&(Lt=s1[Lt]),ct!==Lt){switch(Lt){case Xl:i.depthFunc(i.NEVER);break;case Yl:i.depthFunc(i.ALWAYS);break;case ql:i.depthFunc(i.LESS);break;case vr:i.depthFunc(i.LEQUAL);break;case Zl:i.depthFunc(i.EQUAL);break;case $l:i.depthFunc(i.GEQUAL);break;case Kl:i.depthFunc(i.GREATER);break;case Jl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Lt}},setLocked:function(Lt){k=Lt},setClear:function(Lt){zt!==Lt&&(At&&(Lt=1-Lt),i.clearDepth(Lt),zt=Lt)},reset:function(){k=!1,et=null,ct=null,zt=null,At=!1}}}function s(){let k=!1,At=null,et=null,ct=null,zt=null,Lt=null,fe=null,Xe=null,je=null;return{setTest:function(Ae){k||(Ae?It(i.STENCIL_TEST):oe(i.STENCIL_TEST))},setMask:function(Ae){At!==Ae&&!k&&(i.stencilMask(Ae),At=Ae)},setFunc:function(Ae,vn,Nn){(et!==Ae||ct!==vn||zt!==Nn)&&(i.stencilFunc(Ae,vn,Nn),et=Ae,ct=vn,zt=Nn)},setOp:function(Ae,vn,Nn){(Lt!==Ae||fe!==vn||Xe!==Nn)&&(i.stencilOp(Ae,vn,Nn),Lt=Ae,fe=vn,Xe=Nn)},setLocked:function(Ae){k=Ae},setClear:function(Ae){je!==Ae&&(i.clearStencil(Ae),je=Ae)},reset:function(){k=!1,At=null,et=null,ct=null,zt=null,Lt=null,fe=null,Xe=null,je=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},d={},f=new WeakMap,m=[],_=null,v=!1,g=null,p=null,R=null,A=null,y=null,U=null,T=null,C=new Yt(0,0,0),I=0,w=!1,b=null,F=null,Y=null,q=null,st=null;const at=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let rt=!1,ut=0;const tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(tt)[1]),rt=ut>=1):tt.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),rt=ut>=2);let Rt=null,Ht={};const Zt=i.getParameter(i.SCISSOR_BOX),Mt=i.getParameter(i.VIEWPORT),jt=new ke().fromArray(Zt),V=new ke().fromArray(Mt);function vt(k,At,et,ct){const zt=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(k,Lt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let fe=0;fe<et;fe++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(At+fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return Lt}const Xt={};Xt[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Xt[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xt[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Xt[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),It(i.DEPTH_TEST),o.setFunc(vr),_t(!1),$t(Fh),It(i.CULL_FACE),P(ji);function It(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function oe(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function nt(k,At){return d[k]!==At?(i.bindFramebuffer(k,At),d[k]=At,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=At),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=At),!0):!1}function u(k,At){let et=m,ct=!1;if(k){et=f.get(At),et===void 0&&(et=[],f.set(At,et));const zt=k.textures;if(et.length!==zt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,fe=zt.length;Lt<fe;Lt++)et[Lt]=i.COLOR_ATTACHMENT0+Lt;et.length=zt.length,ct=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,ct=!0);ct&&i.drawBuffers(et)}function z(k){return _!==k?(i.useProgram(k),_=k,!0):!1}const N={[bs]:i.FUNC_ADD,[hp]:i.FUNC_SUBTRACT,[dp]:i.FUNC_REVERSE_SUBTRACT};N[up]=i.MIN,N[fp]=i.MAX;const J={[pp]:i.ZERO,[mp]:i.ONE,[gp]:i.SRC_COLOR,[Vl]:i.SRC_ALPHA,[Sp]:i.SRC_ALPHA_SATURATE,[Mp]:i.DST_COLOR,[vp]:i.DST_ALPHA,[_p]:i.ONE_MINUS_SRC_COLOR,[Wl]:i.ONE_MINUS_SRC_ALPHA,[yp]:i.ONE_MINUS_DST_COLOR,[xp]:i.ONE_MINUS_DST_ALPHA,[bp]:i.CONSTANT_COLOR,[Ep]:i.ONE_MINUS_CONSTANT_COLOR,[wp]:i.CONSTANT_ALPHA,[Tp]:i.ONE_MINUS_CONSTANT_ALPHA};function P(k,At,et,ct,zt,Lt,fe,Xe,je,Ae){if(k===ji){v===!0&&(oe(i.BLEND),v=!1);return}if(v===!1&&(It(i.BLEND),v=!0),k!==cp){if(k!==g||Ae!==w){if((p!==bs||y!==bs)&&(i.blendEquation(i.FUNC_ADD),p=bs,y=bs),Ae)switch(k){case fr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ga:i.blendFunc(i.ONE,i.ONE);break;case Oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ga:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}R=null,A=null,U=null,T=null,C.set(0,0,0),I=0,g=k,w=Ae}return}zt=zt||At,Lt=Lt||et,fe=fe||ct,(At!==p||zt!==y)&&(i.blendEquationSeparate(N[At],N[zt]),p=At,y=zt),(et!==R||ct!==A||Lt!==U||fe!==T)&&(i.blendFuncSeparate(J[et],J[ct],J[Lt],J[fe]),R=et,A=ct,U=Lt,T=fe),(Xe.equals(C)===!1||je!==I)&&(i.blendColor(Xe.r,Xe.g,Xe.b,je),C.copy(Xe),I=je),g=k,w=!1}function bt(k,At){k.side===En?oe(i.CULL_FACE):It(i.CULL_FACE);let et=k.side===In;At&&(et=!et),_t(et),k.blending===fr&&k.transparent===!1?P(ji):P(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const ct=k.stencilWrite;a.setTest(ct),ct&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Vt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?It(i.SAMPLE_ALPHA_TO_COVERAGE):oe(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(k){b!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),b=k)}function $t(k){k!==ap?(It(i.CULL_FACE),k!==F&&(k===Fh?i.cullFace(i.BACK):k===lp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):oe(i.CULL_FACE),F=k}function Tt(k){k!==Y&&(rt&&i.lineWidth(k),Y=k)}function Vt(k,At,et){k?(It(i.POLYGON_OFFSET_FILL),(q!==At||st!==et)&&(i.polygonOffset(At,et),q=At,st=et)):oe(i.POLYGON_OFFSET_FILL)}function Wt(k){k?It(i.SCISSOR_TEST):oe(i.SCISSOR_TEST)}function L(k){k===void 0&&(k=i.TEXTURE0+at-1),Rt!==k&&(i.activeTexture(k),Rt=k)}function S(k,At,et){et===void 0&&(Rt===null?et=i.TEXTURE0+at-1:et=Rt);let ct=Ht[et];ct===void 0&&(ct={type:void 0,texture:void 0},Ht[et]=ct),(ct.type!==k||ct.texture!==At)&&(Rt!==et&&(i.activeTexture(et),Rt=et),i.bindTexture(k,At||Xt[k]),ct.type=k,ct.texture=At)}function X(){const k=Ht[Rt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function lt(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function qt(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ue(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(k){jt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),jt.copy(k))}function kt(k){V.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),V.copy(k))}function Me(k,At){let et=c.get(At);et===void 0&&(et=new WeakMap,c.set(At,et));let ct=et.get(k);ct===void 0&&(ct=i.getUniformBlockIndex(At,k.name),et.set(k,ct))}function he(k,At){const ct=c.get(At).get(k);l.get(At)!==ct&&(i.uniformBlockBinding(At,ct,k.__bindingPointIndex),l.set(At,ct))}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Rt=null,Ht={},d={},f=new WeakMap,m=[],_=null,v=!1,g=null,p=null,R=null,A=null,y=null,U=null,T=null,C=new Yt(0,0,0),I=0,w=!1,b=null,F=null,Y=null,q=null,st=null,jt.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:It,disable:oe,bindFramebuffer:nt,drawBuffers:u,useProgram:z,setBlending:P,setMaterial:bt,setFlipSided:_t,setCullFace:$t,setLineWidth:Tt,setPolygonOffset:Vt,setScissorTest:Wt,activeTexture:L,bindTexture:S,unbindTexture:X,compressedTexImage2D:lt,compressedTexImage3D:ft,texImage2D:Nt,texImage3D:ne,updateUBOMapping:Me,uniformBlockBinding:he,texStorage2D:ue,texStorage3D:yt,texSubImage2D:it,texSubImage3D:qt,compressedTexSubImage2D:Et,compressedTexSubImage3D:wt,scissor:ie,viewport:kt,reset:ye}}function o1(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,S){return m?new OffscreenCanvas(L,S):so("canvas")}function v(L,S,X){let lt=1;const ft=Wt(L);if((ft.width>X||ft.height>X)&&(lt=X/Math.max(ft.width,ft.height)),lt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const it=Math.floor(lt*ft.width),qt=Math.floor(lt*ft.height);d===void 0&&(d=_(it,qt));const Et=S?_(it,qt):d;return Et.width=it,Et.height=qt,Et.getContext("2d").drawImage(L,0,0,it,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+it+"x"+qt+")."),Et}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function R(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(L,S,X,lt,ft=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let it=S;if(S===i.RED&&(X===i.FLOAT&&(it=i.R32F),X===i.HALF_FLOAT&&(it=i.R16F),X===i.UNSIGNED_BYTE&&(it=i.R8)),S===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.R8UI),X===i.UNSIGNED_SHORT&&(it=i.R16UI),X===i.UNSIGNED_INT&&(it=i.R32UI),X===i.BYTE&&(it=i.R8I),X===i.SHORT&&(it=i.R16I),X===i.INT&&(it=i.R32I)),S===i.RG&&(X===i.FLOAT&&(it=i.RG32F),X===i.HALF_FLOAT&&(it=i.RG16F),X===i.UNSIGNED_BYTE&&(it=i.RG8)),S===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RG8UI),X===i.UNSIGNED_SHORT&&(it=i.RG16UI),X===i.UNSIGNED_INT&&(it=i.RG32UI),X===i.BYTE&&(it=i.RG8I),X===i.SHORT&&(it=i.RG16I),X===i.INT&&(it=i.RG32I)),S===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RGB8UI),X===i.UNSIGNED_SHORT&&(it=i.RGB16UI),X===i.UNSIGNED_INT&&(it=i.RGB32UI),X===i.BYTE&&(it=i.RGB8I),X===i.SHORT&&(it=i.RGB16I),X===i.INT&&(it=i.RGB32I)),S===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),X===i.UNSIGNED_INT&&(it=i.RGBA32UI),X===i.BYTE&&(it=i.RGBA8I),X===i.SHORT&&(it=i.RGBA16I),X===i.INT&&(it=i.RGBA32I)),S===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),S===i.RGBA){const qt=ft?_a:Ie.getTransfer(lt);X===i.FLOAT&&(it=i.RGBA32F),X===i.HALF_FLOAT&&(it=i.RGBA16F),X===i.UNSIGNED_BYTE&&(it=qt===Be?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function y(L,S){let X;return L?S===null||S===Is||S===to?X=i.DEPTH24_STENCIL8:S===Ai?X=i.DEPTH32F_STENCIL8:S===Qr&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Is||S===to?X=i.DEPTH_COMPONENT24:S===Ai?X=i.DEPTH_COMPONENT32F:S===Qr&&(X=i.DEPTH_COMPONENT16),X}function U(L,S){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==ii&&L.minFilter!==hn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function T(L){const S=L.target;S.removeEventListener("dispose",T),I(S),S.isVideoTexture&&h.delete(S)}function C(L){const S=L.target;S.removeEventListener("dispose",C),b(S)}function I(L){const S=n.get(L);if(S.__webglInit===void 0)return;const X=L.source,lt=f.get(X);if(lt){const ft=lt[S.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&w(L),Object.keys(lt).length===0&&f.delete(X)}n.remove(L)}function w(L){const S=n.get(L);i.deleteTexture(S.__webglTexture);const X=L.source,lt=f.get(X);delete lt[S.__cacheKey],o.memory.textures--}function b(L){const S=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(S.__webglFramebuffer[lt]))for(let ft=0;ft<S.__webglFramebuffer[lt].length;ft++)i.deleteFramebuffer(S.__webglFramebuffer[lt][ft]);else i.deleteFramebuffer(S.__webglFramebuffer[lt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[lt])}else{if(Array.isArray(S.__webglFramebuffer))for(let lt=0;lt<S.__webglFramebuffer.length;lt++)i.deleteFramebuffer(S.__webglFramebuffer[lt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let lt=0;lt<S.__webglColorRenderbuffer.length;lt++)S.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[lt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const X=L.textures;for(let lt=0,ft=X.length;lt<ft;lt++){const it=n.get(X[lt]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(X[lt])}n.remove(L)}let F=0;function Y(){F=0}function q(){const L=F;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),F+=1,L}function st(L){const S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function at(L,S){const X=n.get(L);if(L.isVideoTexture&&Tt(L),L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){const lt=L.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(X,L,S);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+S)}function rt(L,S){const X=n.get(L);if(L.version>0&&X.__version!==L.version){V(X,L,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+S)}function ut(L,S){const X=n.get(L);if(L.version>0&&X.__version!==L.version){V(X,L,S);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+S)}function tt(L,S){const X=n.get(L);if(L.version>0&&X.__version!==L.version){vt(X,L,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+S)}const Rt={[Ds]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[tc]:i.MIRRORED_REPEAT},Ht={[ii]:i.NEAREST,[Np]:i.NEAREST_MIPMAP_NEAREST,[So]:i.NEAREST_MIPMAP_LINEAR,[hn]:i.LINEAR,[Va]:i.LINEAR_MIPMAP_NEAREST,[As]:i.LINEAR_MIPMAP_LINEAR},Zt={[Bp]:i.NEVER,[Xp]:i.ALWAYS,[kp]:i.LESS,[Au]:i.LEQUAL,[Hp]:i.EQUAL,[Wp]:i.GEQUAL,[Gp]:i.GREATER,[Vp]:i.NOTEQUAL};function Mt(L,S){if(S.type===Ai&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===hn||S.magFilter===Va||S.magFilter===So||S.magFilter===As||S.minFilter===hn||S.minFilter===Va||S.minFilter===So||S.minFilter===As)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Rt[S.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Rt[S.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Rt[S.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Ht[S.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Ht[S.minFilter]),S.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,Zt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ii||S.minFilter!==So&&S.minFilter!==As||S.type===Ai&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function jt(L,S){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",T));const lt=S.source;let ft=f.get(lt);ft===void 0&&(ft={},f.set(lt,ft));const it=st(S);if(it!==L.__cacheKey){ft[it]===void 0&&(ft[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ft[it].usedTimes++;const qt=ft[L.__cacheKey];qt!==void 0&&(ft[L.__cacheKey].usedTimes--,qt.usedTimes===0&&w(S)),L.__cacheKey=it,L.__webglTexture=ft[it].texture}return X}function V(L,S,X){let lt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(lt=i.TEXTURE_3D);const ft=jt(L,S),it=S.source;e.bindTexture(lt,L.__webglTexture,i.TEXTURE0+X);const qt=n.get(it);if(it.version!==qt.__version||ft===!0){e.activeTexture(i.TEXTURE0+X);const Et=Ie.getPrimaries(Ie.workingColorSpace),wt=S.colorSpace===Zi?null:Ie.getPrimaries(S.colorSpace),ue=S.colorSpace===Zi||Et===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);let yt=v(S.image,!1,s.maxTextureSize);yt=Vt(S,yt);const Nt=r.convert(S.format,S.colorSpace),ne=r.convert(S.type);let ie=A(S.internalFormat,Nt,ne,S.colorSpace,S.isVideoTexture);Mt(lt,S);let kt;const Me=S.mipmaps,he=S.isVideoTexture!==!0,ye=qt.__version===void 0||ft===!0,k=it.dataReady,At=U(S,yt);if(S.isDepthTexture)ie=y(S.format===no,S.type),ye&&(he?e.texStorage2D(i.TEXTURE_2D,1,ie,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,ie,yt.width,yt.height,0,Nt,ne,null));else if(S.isDataTexture)if(Me.length>0){he&&ye&&e.texStorage2D(i.TEXTURE_2D,At,ie,Me[0].width,Me[0].height);for(let et=0,ct=Me.length;et<ct;et++)kt=Me[et],he?k&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,kt.width,kt.height,Nt,ne,kt.data):e.texImage2D(i.TEXTURE_2D,et,ie,kt.width,kt.height,0,Nt,ne,kt.data);S.generateMipmaps=!1}else he?(ye&&e.texStorage2D(i.TEXTURE_2D,At,ie,yt.width,yt.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt.width,yt.height,Nt,ne,yt.data)):e.texImage2D(i.TEXTURE_2D,0,ie,yt.width,yt.height,0,Nt,ne,yt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){he&&ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,ie,Me[0].width,Me[0].height,yt.depth);for(let et=0,ct=Me.length;et<ct;et++)if(kt=Me[et],S.format!==ei)if(Nt!==null)if(he){if(k)if(S.layerUpdates.size>0){const zt=wd(kt.width,kt.height,S.format,S.type);for(const Lt of S.layerUpdates){const fe=kt.data.subarray(Lt*zt/kt.data.BYTES_PER_ELEMENT,(Lt+1)*zt/kt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Lt,kt.width,kt.height,1,Nt,fe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,kt.width,kt.height,yt.depth,Nt,kt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,ie,kt.width,kt.height,yt.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,kt.width,kt.height,yt.depth,Nt,ne,kt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,ie,kt.width,kt.height,yt.depth,0,Nt,ne,kt.data)}else{he&&ye&&e.texStorage2D(i.TEXTURE_2D,At,ie,Me[0].width,Me[0].height);for(let et=0,ct=Me.length;et<ct;et++)kt=Me[et],S.format!==ei?Nt!==null?he?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,kt.width,kt.height,Nt,kt.data):e.compressedTexImage2D(i.TEXTURE_2D,et,ie,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?k&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,kt.width,kt.height,Nt,ne,kt.data):e.texImage2D(i.TEXTURE_2D,et,ie,kt.width,kt.height,0,Nt,ne,kt.data)}else if(S.isDataArrayTexture)if(he){if(ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,ie,yt.width,yt.height,yt.depth),k)if(S.layerUpdates.size>0){const et=wd(yt.width,yt.height,S.format,S.type);for(const ct of S.layerUpdates){const zt=yt.data.subarray(ct*et/yt.data.BYTES_PER_ELEMENT,(ct+1)*et/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,yt.width,yt.height,1,Nt,ne,zt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Nt,ne,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,yt.width,yt.height,yt.depth,0,Nt,ne,yt.data);else if(S.isData3DTexture)he?(ye&&e.texStorage3D(i.TEXTURE_3D,At,ie,yt.width,yt.height,yt.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Nt,ne,yt.data)):e.texImage3D(i.TEXTURE_3D,0,ie,yt.width,yt.height,yt.depth,0,Nt,ne,yt.data);else if(S.isFramebufferTexture){if(ye)if(he)e.texStorage2D(i.TEXTURE_2D,At,ie,yt.width,yt.height);else{let et=yt.width,ct=yt.height;for(let zt=0;zt<At;zt++)e.texImage2D(i.TEXTURE_2D,zt,ie,et,ct,0,Nt,ne,null),et>>=1,ct>>=1}}else if(Me.length>0){if(he&&ye){const et=Wt(Me[0]);e.texStorage2D(i.TEXTURE_2D,At,ie,et.width,et.height)}for(let et=0,ct=Me.length;et<ct;et++)kt=Me[et],he?k&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Nt,ne,kt):e.texImage2D(i.TEXTURE_2D,et,ie,Nt,ne,kt);S.generateMipmaps=!1}else if(he){if(ye){const et=Wt(yt);e.texStorage2D(i.TEXTURE_2D,At,ie,et.width,et.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,ne,yt)}else e.texImage2D(i.TEXTURE_2D,0,ie,Nt,ne,yt);g(S)&&p(lt),qt.__version=it.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function vt(L,S,X){if(S.image.length!==6)return;const lt=jt(L,S),ft=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+X);const it=n.get(ft);if(ft.version!==it.__version||lt===!0){e.activeTexture(i.TEXTURE0+X);const qt=Ie.getPrimaries(Ie.workingColorSpace),Et=S.colorSpace===Zi?null:Ie.getPrimaries(S.colorSpace),wt=S.colorSpace===Zi||qt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const ue=S.isCompressedTexture||S.image[0].isCompressedTexture,yt=S.image[0]&&S.image[0].isDataTexture,Nt=[];for(let ct=0;ct<6;ct++)!ue&&!yt?Nt[ct]=v(S.image[ct],!0,s.maxCubemapSize):Nt[ct]=yt?S.image[ct].image:S.image[ct],Nt[ct]=Vt(S,Nt[ct]);const ne=Nt[0],ie=r.convert(S.format,S.colorSpace),kt=r.convert(S.type),Me=A(S.internalFormat,ie,kt,S.colorSpace),he=S.isVideoTexture!==!0,ye=it.__version===void 0||lt===!0,k=ft.dataReady;let At=U(S,ne);Mt(i.TEXTURE_CUBE_MAP,S);let et;if(ue){he&&ye&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Me,ne.width,ne.height);for(let ct=0;ct<6;ct++){et=Nt[ct].mipmaps;for(let zt=0;zt<et.length;zt++){const Lt=et[zt];S.format!==ei?ie!==null?he?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,0,0,Lt.width,Lt.height,ie,Lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,Me,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):he?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,0,0,Lt.width,Lt.height,ie,kt,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,Me,Lt.width,Lt.height,0,ie,kt,Lt.data)}}}else{if(et=S.mipmaps,he&&ye){et.length>0&&At++;const ct=Wt(Nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Me,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(yt){he?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Nt[ct].width,Nt[ct].height,ie,kt,Nt[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Me,Nt[ct].width,Nt[ct].height,0,ie,kt,Nt[ct].data);for(let zt=0;zt<et.length;zt++){const fe=et[zt].image[ct].image;he?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,0,0,fe.width,fe.height,ie,kt,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,Me,fe.width,fe.height,0,ie,kt,fe.data)}}else{he?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,ie,kt,Nt[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Me,ie,kt,Nt[ct]);for(let zt=0;zt<et.length;zt++){const Lt=et[zt];he?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,0,0,ie,kt,Lt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,Me,ie,kt,Lt.image[ct])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),it.__version=ft.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Xt(L,S,X,lt,ft,it){const qt=r.convert(X.format,X.colorSpace),Et=r.convert(X.type),wt=A(X.internalFormat,qt,Et,X.colorSpace),ue=n.get(S),yt=n.get(X);if(yt.__renderTarget=S,!ue.__hasExternalTextures){const Nt=Math.max(1,S.width>>it),ne=Math.max(1,S.height>>it);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,it,wt,Nt,ne,S.depth,0,qt,Et,null):e.texImage2D(ft,it,wt,Nt,ne,0,qt,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),$t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,ft,yt.__webglTexture,0,_t(S)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,ft,yt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(L,S,X){if(i.bindRenderbuffer(i.RENDERBUFFER,L),S.depthBuffer){const lt=S.depthTexture,ft=lt&&lt.isDepthTexture?lt.type:null,it=y(S.stencilBuffer,ft),qt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=_t(S);$t(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,it,S.width,S.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,it,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,it,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,qt,i.RENDERBUFFER,L)}else{const lt=S.textures;for(let ft=0;ft<lt.length;ft++){const it=lt[ft],qt=r.convert(it.format,it.colorSpace),Et=r.convert(it.type),wt=A(it.internalFormat,qt,Et,it.colorSpace),ue=_t(S);X&&$t(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ue,wt,S.width,S.height):$t(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ue,wt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,wt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const lt=n.get(S.depthTexture);lt.__renderTarget=S,(!lt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),at(S.depthTexture,0);const ft=lt.__webglTexture,it=_t(S);if(S.depthTexture.format===eo)$t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(S.depthTexture.format===no)$t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function nt(L){const S=n.get(L),X=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){const lt=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),lt){const ft=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,lt.removeEventListener("dispose",ft)};lt.addEventListener("dispose",ft),S.__depthDisposeCallback=ft}S.__boundDepthTexture=lt}if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");oe(S.__webglFramebuffer,L)}else if(X){S.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[lt]),S.__webglDepthbuffer[lt]===void 0)S.__webglDepthbuffer[lt]=i.createRenderbuffer(),It(S.__webglDepthbuffer[lt],L,!1);else{const ft=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=S.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),It(S.__webglDepthbuffer,L,!1);else{const lt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function u(L,S,X){const lt=n.get(L);S!==void 0&&Xt(lt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&nt(L)}function z(L){const S=L.texture,X=n.get(L),lt=n.get(S);L.addEventListener("dispose",C);const ft=L.textures,it=L.isWebGLCubeRenderTarget===!0,qt=ft.length>1;if(qt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=S.version,o.memory.textures++),it){X.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[Et]=[];for(let wt=0;wt<S.mipmaps.length;wt++)X.__webglFramebuffer[Et][wt]=i.createFramebuffer()}else X.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let Et=0;Et<S.mipmaps.length;Et++)X.__webglFramebuffer[Et]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(qt)for(let Et=0,wt=ft.length;Et<wt;Et++){const ue=n.get(ft[Et]);ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&$t(L)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Et=0;Et<ft.length;Et++){const wt=ft[Et];X.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Et]);const ue=r.convert(wt.format,wt.colorSpace),yt=r.convert(wt.type),Nt=A(wt.internalFormat,ue,yt,wt.colorSpace,L.isXRRenderTarget===!0),ne=_t(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,Nt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,X.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),It(X.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,S);for(let Et=0;Et<6;Et++)if(S.mipmaps&&S.mipmaps.length>0)for(let wt=0;wt<S.mipmaps.length;wt++)Xt(X.__webglFramebuffer[Et][wt],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,wt);else Xt(X.__webglFramebuffer[Et],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(qt){for(let Et=0,wt=ft.length;Et<wt;Et++){const ue=ft[Et],yt=n.get(ue);e.bindTexture(i.TEXTURE_2D,yt.__webglTexture),Mt(i.TEXTURE_2D,ue),Xt(X.__webglFramebuffer,L,ue,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,0),g(ue)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Et=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,lt.__webglTexture),Mt(Et,S),S.mipmaps&&S.mipmaps.length>0)for(let wt=0;wt<S.mipmaps.length;wt++)Xt(X.__webglFramebuffer[wt],L,S,i.COLOR_ATTACHMENT0,Et,wt);else Xt(X.__webglFramebuffer,L,S,i.COLOR_ATTACHMENT0,Et,0);g(S)&&p(Et),e.unbindTexture()}L.depthBuffer&&nt(L)}function N(L){const S=L.textures;for(let X=0,lt=S.length;X<lt;X++){const ft=S[X];if(g(ft)){const it=R(L),qt=n.get(ft).__webglTexture;e.bindTexture(it,qt),p(it),e.unbindTexture()}}}const J=[],P=[];function bt(L){if(L.samples>0){if($t(L)===!1){const S=L.textures,X=L.width,lt=L.height;let ft=i.COLOR_BUFFER_BIT;const it=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,qt=n.get(L),Et=S.length>1;if(Et)for(let wt=0;wt<S.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let wt=0;wt<S.length;wt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,qt.__webglColorRenderbuffer[wt]);const ue=n.get(S[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ue,0)}i.blitFramebuffer(0,0,X,lt,0,0,X,lt,ft,i.NEAREST),l===!0&&(J.length=0,P.length=0,J.push(i.COLOR_ATTACHMENT0+wt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(J.push(it),P.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let wt=0;wt<S.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,qt.__webglColorRenderbuffer[wt]);const ue=n.get(S[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,ue,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const S=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function _t(L){return Math.min(s.maxSamples,L.samples)}function $t(L){const S=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Tt(L){const S=o.render.frame;h.get(L)!==S&&(h.set(L,S),L.update())}function Vt(L,S){const X=L.colorSpace,lt=L.format,ft=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==yr&&X!==Zi&&(Ie.getTransfer(X)===Be?(lt!==ei||ft!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),S}function Wt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=q,this.resetTextureUnits=Y,this.setTexture2D=at,this.setTexture2DArray=rt,this.setTexture3D=ut,this.setTextureCube=tt,this.rebindTextures=u,this.setupRenderTarget=z,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=$t}function a1(i,t){function e(n,s=Zi){let r;const o=Ie.getTransfer(s);if(n===Di)return i.UNSIGNED_BYTE;if(n===Hc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Gc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gu)return i.BYTE;if(n===_u)return i.SHORT;if(n===Qr)return i.UNSIGNED_SHORT;if(n===kc)return i.INT;if(n===Is)return i.UNSIGNED_INT;if(n===Ai)return i.FLOAT;if(n===ho)return i.HALF_FLOAT;if(n===xu)return i.ALPHA;if(n===Mu)return i.RGB;if(n===ei)return i.RGBA;if(n===yu)return i.LUMINANCE;if(n===Su)return i.LUMINANCE_ALPHA;if(n===eo)return i.DEPTH_COMPONENT;if(n===no)return i.DEPTH_STENCIL;if(n===bu)return i.RED;if(n===Vc)return i.RED_INTEGER;if(n===Eu)return i.RG;if(n===Wc)return i.RG_INTEGER;if(n===Xc)return i.RGBA_INTEGER;if(n===aa||n===la||n===ca||n===ha)if(o===Be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===aa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===aa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ec||n===nc||n===ic||n===sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ec)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ic)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rc||n===oc||n===ac)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rc||n===oc)return o===Be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ac)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===lc||n===cc||n===hc||n===dc||n===uc||n===fc||n===pc||n===mc||n===gc||n===_c||n===vc||n===xc||n===Mc||n===yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===lc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_c)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yc)return o===Be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===da||n===Sc||n===bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===da)return o===Be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wu||n===Ec||n===wc||n===Tc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===da)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ec)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===to?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const l1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c1=`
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

}`;class h1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new wn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ns({vertexShader:l1,fragmentShader:c1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Dt(new _n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class d1 extends Tr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,m=null,_=null;const v=new h1,g=e.getContextAttributes();let p=null,R=null;const A=[],y=[],U=new Bt;let T=null;const C=new kn;C.viewport=new ke;const I=new kn;I.viewport=new ke;const w=[C,I],b=new Lm;let F=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let vt=A[V];return vt===void 0&&(vt=new cl,A[V]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(V){let vt=A[V];return vt===void 0&&(vt=new cl,A[V]=vt),vt.getGripSpace()},this.getHand=function(V){let vt=A[V];return vt===void 0&&(vt=new cl,A[V]=vt),vt.getHandSpace()};function q(V){const vt=y.indexOf(V.inputSource);if(vt===-1)return;const Xt=A[vt];Xt!==void 0&&(Xt.update(V.inputSource,V.frame,c||o),Xt.dispatchEvent({type:V.type,data:V.inputSource}))}function st(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",st),s.removeEventListener("inputsourceschange",at);for(let V=0;V<A.length;V++){const vt=y[V];vt!==null&&(y[V]=null,A[V].disconnect(vt))}F=null,Y=null,v.reset(),t.setRenderTarget(p),m=null,f=null,d=null,s=null,R=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",st),s.addEventListener("inputsourceschange",at),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(U),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Xt=null,It=null,oe=null;g.depth&&(oe=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Xt=g.stencil?no:eo,It=g.stencil?to:Is);const nt={colorFormat:e.RGBA8,depthFormat:oe,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),R=new Us(f.textureWidth,f.textureHeight,{format:ei,type:Di,depthTexture:new zu(f.textureWidth,f.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,Xt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Xt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Xt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),R=new Us(m.framebufferWidth,m.framebufferHeight,{format:ei,type:Di,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function at(V){for(let vt=0;vt<V.removed.length;vt++){const Xt=V.removed[vt],It=y.indexOf(Xt);It>=0&&(y[It]=null,A[It].disconnect(Xt))}for(let vt=0;vt<V.added.length;vt++){const Xt=V.added[vt];let It=y.indexOf(Xt);if(It===-1){for(let nt=0;nt<A.length;nt++)if(nt>=y.length){y.push(Xt),It=nt;break}else if(y[nt]===null){y[nt]=Xt,It=nt;break}if(It===-1)break}const oe=A[It];oe&&oe.connect(Xt)}}const rt=new D,ut=new D;function tt(V,vt,Xt){rt.setFromMatrixPosition(vt.matrixWorld),ut.setFromMatrixPosition(Xt.matrixWorld);const It=rt.distanceTo(ut),oe=vt.projectionMatrix.elements,nt=Xt.projectionMatrix.elements,u=oe[14]/(oe[10]-1),z=oe[14]/(oe[10]+1),N=(oe[9]+1)/oe[5],J=(oe[9]-1)/oe[5],P=(oe[8]-1)/oe[0],bt=(nt[8]+1)/nt[0],_t=u*P,$t=u*bt,Tt=It/(-P+bt),Vt=Tt*-P;if(vt.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Vt),V.translateZ(Tt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),oe[10]===-1)V.projectionMatrix.copy(vt.projectionMatrix),V.projectionMatrixInverse.copy(vt.projectionMatrixInverse);else{const Wt=u+Tt,L=z+Tt,S=_t-Vt,X=$t+(It-Vt),lt=N*z/L*Wt,ft=J*z/L*Wt;V.projectionMatrix.makePerspective(S,X,lt,ft,Wt,L),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function Rt(V,vt){vt===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(vt.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let vt=V.near,Xt=V.far;v.texture!==null&&(v.depthNear>0&&(vt=v.depthNear),v.depthFar>0&&(Xt=v.depthFar)),b.near=I.near=C.near=vt,b.far=I.far=C.far=Xt,(F!==b.near||Y!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),F=b.near,Y=b.far),C.layers.mask=V.layers.mask|2,I.layers.mask=V.layers.mask|4,b.layers.mask=C.layers.mask|I.layers.mask;const It=V.parent,oe=b.cameras;Rt(b,It);for(let nt=0;nt<oe.length;nt++)Rt(oe[nt],It);oe.length===2?tt(b,C,I):b.projectionMatrix.copy(C.projectionMatrix),Ht(V,b,It)};function Ht(V,vt,Xt){Xt===null?V.matrix.copy(vt.matrixWorld):(V.matrix.copy(Xt.matrixWorld),V.matrix.invert(),V.matrix.multiply(vt.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(vt.projectionMatrix),V.projectionMatrixInverse.copy(vt.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=io*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(V){l=V,f!==null&&(f.fixedFoveation=V),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=V)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let Zt=null;function Mt(V,vt){if(h=vt.getViewerPose(c||o),_=vt,h!==null){const Xt=h.views;m!==null&&(t.setRenderTargetFramebuffer(R,m.framebuffer),t.setRenderTarget(R));let It=!1;Xt.length!==b.cameras.length&&(b.cameras.length=0,It=!0);for(let u=0;u<Xt.length;u++){const z=Xt[u];let N=null;if(m!==null)N=m.getViewport(z);else{const P=d.getViewSubImage(f,z);N=P.viewport,u===0&&(t.setRenderTargetTextures(R,P.colorTexture,P.depthStencilTexture),t.setRenderTarget(R))}let J=w[u];J===void 0&&(J=new kn,J.layers.enable(u),J.viewport=new ke,w[u]=J),J.matrix.fromArray(z.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(z.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(N.x,N.y,N.width,N.height),u===0&&(b.matrix.copy(J.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),It===!0&&b.cameras.push(J)}const oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const u=d.getDepthInformation(Xt[0]);u&&u.isValid&&u.texture&&v.init(t,u,s.renderState)}}for(let Xt=0;Xt<A.length;Xt++){const It=y[Xt],oe=A[Xt];It!==null&&oe!==void 0&&oe.update(It,vt,c||o)}Zt&&Zt(V,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),_=null}const jt=new Ju;jt.setAnimationLoop(Mt),this.setAnimationLoop=function(V){Zt=V},this.dispose=function(){}}}const vs=new di,u1=new He;function f1(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Iu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,R,A,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,R,A):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===In&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===In&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const R=t.get(p),A=R.envMap,y=R.envMapRotation;A&&(g.envMap.value=A,vs.copy(y),vs.x*=-1,vs.y*=-1,vs.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),g.envMapRotation.value.setFromMatrix4(u1.makeRotationFromEuler(vs)),g.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,R,A){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*R,g.scale.value=A*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,R){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===In&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=R.texture,g.transmissionSamplerSize.value.set(R.width,R.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const R=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(R.matrixWorld),g.nearDistance.value=R.shadow.camera.near,g.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p1(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(R,A){const y=A.program;n.uniformBlockBinding(R,y)}function c(R,A){let y=s[R.id];y===void 0&&(_(R),y=h(R),s[R.id]=y,R.addEventListener("dispose",g));const U=A.program;n.updateUBOMapping(R,U);const T=t.render.frame;r[R.id]!==T&&(f(R),r[R.id]=T)}function h(R){const A=d();R.__bindingPointIndex=A;const y=i.createBuffer(),U=R.__size,T=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,U,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,y),y}function d(){for(let R=0;R<a;R++)if(o.indexOf(R)===-1)return o.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(R){const A=s[R.id],y=R.uniforms,U=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let T=0,C=y.length;T<C;T++){const I=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,b=I.length;w<b;w++){const F=I[w];if(m(F,T,w,U)===!0){const Y=F.__offset,q=Array.isArray(F.value)?F.value:[F.value];let st=0;for(let at=0;at<q.length;at++){const rt=q[at],ut=v(rt);typeof rt=="number"||typeof rt=="boolean"?(F.__data[0]=rt,i.bufferSubData(i.UNIFORM_BUFFER,Y+st,F.__data)):rt.isMatrix3?(F.__data[0]=rt.elements[0],F.__data[1]=rt.elements[1],F.__data[2]=rt.elements[2],F.__data[3]=0,F.__data[4]=rt.elements[3],F.__data[5]=rt.elements[4],F.__data[6]=rt.elements[5],F.__data[7]=0,F.__data[8]=rt.elements[6],F.__data[9]=rt.elements[7],F.__data[10]=rt.elements[8],F.__data[11]=0):(rt.toArray(F.__data,st),st+=ut.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Y,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(R,A,y,U){const T=R.value,C=A+"_"+y;if(U[C]===void 0)return typeof T=="number"||typeof T=="boolean"?U[C]=T:U[C]=T.clone(),!0;{const I=U[C];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return U[C]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function _(R){const A=R.uniforms;let y=0;const U=16;for(let C=0,I=A.length;C<I;C++){const w=Array.isArray(A[C])?A[C]:[A[C]];for(let b=0,F=w.length;b<F;b++){const Y=w[b],q=Array.isArray(Y.value)?Y.value:[Y.value];for(let st=0,at=q.length;st<at;st++){const rt=q[st],ut=v(rt),tt=y%U,Rt=tt%ut.boundary,Ht=tt+Rt;y+=Rt,Ht!==0&&U-Ht<ut.storage&&(y+=U-Ht),Y.__data=new Float32Array(ut.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=y,y+=ut.storage}}}const T=y%U;return T>0&&(y+=U-T),R.__size=y,R.__cache={},this}function v(R){const A={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(A.boundary=4,A.storage=4):R.isVector2?(A.boundary=8,A.storage=8):R.isVector3||R.isColor?(A.boundary=16,A.storage=12):R.isVector4?(A.boundary=16,A.storage=16):R.isMatrix3?(A.boundary=48,A.storage=48):R.isMatrix4?(A.boundary=64,A.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),A}function g(R){const A=R.target;A.removeEventListener("dispose",g);const y=o.indexOf(A.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function p(){for(const R in s)i.deleteBuffer(s[R]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class m1{constructor(t={}){const{canvas:e=l0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const _=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const R=[],A=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let U=!1;this._outputColorSpace=Ve;let T=0,C=0,I=null,w=-1,b=null;const F=new ke,Y=new ke;let q=null;const st=new Yt(0);let at=0,rt=e.width,ut=e.height,tt=1,Rt=null,Ht=null;const Zt=new ke(0,0,rt,ut),Mt=new ke(0,0,rt,ut);let jt=!1;const V=new jc;let vt=!1,Xt=!1;const It=new He,oe=new He,nt=new D,u=new ke,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let N=!1;function J(){return I===null?tt:1}let P=n;function bt(E,H){return e.getContext(E,H)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Bc}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),P===null){const H="webgl2";if(P=bt(H,E),P===null)throw bt(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let _t,$t,Tt,Vt,Wt,L,S,X,lt,ft,it,qt,Et,wt,ue,yt,Nt,ne,ie,kt,Me,he,ye,k;function At(){_t=new wv(P),_t.init(),he=new a1(P,_t),$t=new vv(P,_t,t,he),Tt=new r1(P,_t),$t.reverseDepthBuffer&&f&&Tt.buffers.depth.setReversed(!0),Vt=new Rv(P),Wt=new Yx,L=new o1(P,_t,Tt,Wt,$t,he,Vt),S=new Mv(y),X=new Ev(y),lt=new Um(P),ye=new gv(P,lt),ft=new Tv(P,lt,Vt,ye),it=new Pv(P,ft,lt,Vt),ie=new Cv(P,$t,L),yt=new xv(Wt),qt=new Xx(y,S,X,_t,$t,ye,yt),Et=new f1(y,Wt),wt=new Zx,ue=new t1(_t),ne=new mv(y,S,X,Tt,it,m,l),Nt=new i1(y,it,$t),k=new p1(P,Vt,$t,Tt),kt=new _v(P,_t,Vt),Me=new Av(P,_t,Vt),Vt.programs=qt.programs,y.capabilities=$t,y.extensions=_t,y.properties=Wt,y.renderLists=wt,y.shadowMap=Nt,y.state=Tt,y.info=Vt}At();const et=new d1(y,P);this.xr=et,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const E=_t.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=_t.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(E){E!==void 0&&(tt=E,this.setSize(rt,ut,!1))},this.getSize=function(E){return E.set(rt,ut)},this.setSize=function(E,H,$=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}rt=E,ut=H,e.width=Math.floor(E*tt),e.height=Math.floor(H*tt),$===!0&&(e.style.width=E+"px",e.style.height=H+"px"),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(rt*tt,ut*tt).floor()},this.setDrawingBufferSize=function(E,H,$){rt=E,ut=H,tt=$,e.width=Math.floor(E*$),e.height=Math.floor(H*$),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(F)},this.getViewport=function(E){return E.copy(Zt)},this.setViewport=function(E,H,$,K){E.isVector4?Zt.set(E.x,E.y,E.z,E.w):Zt.set(E,H,$,K),Tt.viewport(F.copy(Zt).multiplyScalar(tt).round())},this.getScissor=function(E){return E.copy(Mt)},this.setScissor=function(E,H,$,K){E.isVector4?Mt.set(E.x,E.y,E.z,E.w):Mt.set(E,H,$,K),Tt.scissor(Y.copy(Mt).multiplyScalar(tt).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(E){Tt.setScissorTest(jt=E)},this.setOpaqueSort=function(E){Rt=E},this.setTransparentSort=function(E){Ht=E},this.getClearColor=function(E){return E.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,$=!0){let K=0;if(E){let G=!1;if(I!==null){const gt=I.texture.format;G=gt===Xc||gt===Wc||gt===Vc}if(G){const gt=I.texture.type,xt=gt===Di||gt===Is||gt===Qr||gt===to||gt===Hc||gt===Gc,Ct=ne.getClearColor(),Gt=ne.getClearAlpha(),Kt=Ct.r,ae=Ct.g,Jt=Ct.b;xt?(_[0]=Kt,_[1]=ae,_[2]=Jt,_[3]=Gt,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=Kt,v[1]=ae,v[2]=Jt,v[3]=Gt,P.clearBufferiv(P.COLOR,0,v))}else K|=P.COLOR_BUFFER_BIT}H&&(K|=P.DEPTH_BUFFER_BIT),$&&(K|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),ne.dispose(),wt.dispose(),ue.dispose(),Wt.dispose(),S.dispose(),X.dispose(),it.dispose(),ye.dispose(),k.dispose(),qt.dispose(),et.dispose(),et.removeEventListener("sessionstart",Os),et.removeEventListener("sessionend",zs),dt.stop()};function ct(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const E=Vt.autoReset,H=Nt.enabled,$=Nt.autoUpdate,K=Nt.needsUpdate,G=Nt.type;At(),Vt.autoReset=E,Nt.enabled=H,Nt.autoUpdate=$,Nt.needsUpdate=K,Nt.type=G}function Lt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function fe(E){const H=E.target;H.removeEventListener("dispose",fe),Xe(H)}function Xe(E){je(E),Wt.remove(E)}function je(E){const H=Wt.get(E).programs;H!==void 0&&(H.forEach(function($){qt.releaseProgram($)}),E.isShaderMaterial&&qt.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,$,K,G,gt){H===null&&(H=z);const xt=G.isMesh&&G.matrixWorld.determinant()<0,Ct=cs(E,H,$,K,G);Tt.setMaterial(K,xt);let Gt=$.index,Kt=1;if(K.wireframe===!0){if(Gt=ft.getWireframeAttribute($),Gt===void 0)return;Kt=2}const ae=$.drawRange,Jt=$.attributes.position;let xe=ae.start*Kt,Re=(ae.start+ae.count)*Kt;gt!==null&&(xe=Math.max(xe,gt.start*Kt),Re=Math.min(Re,(gt.start+gt.count)*Kt)),Gt!==null?(xe=Math.max(xe,0),Re=Math.min(Re,Gt.count)):Jt!=null&&(xe=Math.max(xe,0),Re=Math.min(Re,Jt.count));const Ze=Re-xe;if(Ze<0||Ze===1/0)return;ye.setup(G,K,Ct,$,Gt);let Ye,Ee=kt;if(Gt!==null&&(Ye=lt.get(Gt),Ee=Me,Ee.setIndex(Ye)),G.isMesh)K.wireframe===!0?(Tt.setLineWidth(K.wireframeLinewidth*J()),Ee.setMode(P.LINES)):Ee.setMode(P.TRIANGLES);else if(G.isLine){let Qt=K.linewidth;Qt===void 0&&(Qt=1),Tt.setLineWidth(Qt*J()),G.isLineSegments?Ee.setMode(P.LINES):G.isLineLoop?Ee.setMode(P.LINE_LOOP):Ee.setMode(P.LINE_STRIP)}else G.isPoints?Ee.setMode(P.POINTS):G.isSprite&&Ee.setMode(P.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ua("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(_t.get("WEBGL_multi_draw"))Ee.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Qt=G._multiDrawStarts,Qe=G._multiDrawCounts,Te=G._multiDrawCount,Fn=Gt?lt.get(Gt).bytesPerElement:1,ri=Wt.get(K).currentProgram.getUniforms();for(let yn=0;yn<Te;yn++)ri.setValue(P,"_gl_DrawID",yn),Ee.render(Qt[yn]/Fn,Qe[yn])}else if(G.isInstancedMesh)Ee.renderInstances(xe,Ze,G.count);else if($.isInstancedBufferGeometry){const Qt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Qe=Math.min($.instanceCount,Qt);Ee.renderInstances(xe,Ze,Qe)}else Ee.render(xe,Ze)};function Ae(E,H,$){E.transparent===!0&&E.side===En&&E.forceSinglePass===!1?(E.side=In,E.needsUpdate=!0,pi(E,H,$),E.side=es,E.needsUpdate=!0,pi(E,H,$),E.side=En):pi(E,H,$)}this.compile=function(E,H,$=null){$===null&&($=E),p=ue.get($),p.init(H),A.push(p),$.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),E!==$&&E.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const K=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const gt=G.material;if(gt)if(Array.isArray(gt))for(let xt=0;xt<gt.length;xt++){const Ct=gt[xt];Ae(Ct,$,G),K.add(Ct)}else Ae(gt,$,G),K.add(gt)}),p=A.pop(),K},this.compileAsync=function(E,H,$=null){const K=this.compile(E,H,$);return new Promise(G=>{function gt(){if(K.forEach(function(xt){Wt.get(xt).currentProgram.isReady()&&K.delete(xt)}),K.size===0){G(E);return}setTimeout(gt,10)}_t.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let vn=null;function Nn(E){vn&&vn(E)}function Os(){dt.stop()}function zs(){dt.start()}const dt=new Ju;dt.setAnimationLoop(Nn),typeof self<"u"&&dt.setContext(self),this.setAnimationLoop=function(E){vn=E,et.setAnimationLoop(E),E===null?dt.stop():dt.start()},et.addEventListener("sessionstart",Os),et.addEventListener("sessionend",zs),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(H),H=et.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,H,I),p=ue.get(E,A.length),p.init(H),A.push(p),oe.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),V.setFromProjectionMatrix(oe),Xt=this.localClippingEnabled,vt=yt.init(this.clippingPlanes,Xt),g=wt.get(E,R.length),g.init(),R.push(g),et.enabled===!0&&et.isPresenting===!0){const gt=y.xr.getDepthSensingMesh();gt!==null&&rs(gt,H,-1/0,y.sortObjects)}rs(E,H,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Rt,Ht),N=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,N&&ne.addToRenderList(g,E),this.info.render.frame++,vt===!0&&yt.beginShadows();const $=p.state.shadowsArray;Nt.render($,E,H),vt===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=g.opaque,G=g.transmissive;if(p.setupLights(),H.isArrayCamera){const gt=H.cameras;if(G.length>0)for(let xt=0,Ct=gt.length;xt<Ct;xt++){const Gt=gt[xt];xn(K,G,E,Gt)}N&&ne.render(E);for(let xt=0,Ct=gt.length;xt<Ct;xt++){const Gt=gt[xt];fi(g,E,Gt,Gt.viewport)}}else G.length>0&&xn(K,G,E,H),N&&ne.render(E),fi(g,E,H);I!==null&&C===0&&(L.updateMultisampleRenderTarget(I),L.updateRenderTargetMipmap(I)),E.isScene===!0&&E.onAfterRender(y,E,H),ye.resetDefaultState(),w=-1,b=null,A.pop(),A.length>0?(p=A[A.length-1],vt===!0&&yt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,R.pop(),R.length>0?g=R[R.length-1]:g=null};function rs(E,H,$,K){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||V.intersectsSprite(E)){K&&u.setFromMatrixPosition(E.matrixWorld).applyMatrix4(oe);const xt=it.update(E),Ct=E.material;Ct.visible&&g.push(E,xt,Ct,$,u.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||V.intersectsObject(E))){const xt=it.update(E),Ct=E.material;if(K&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),u.copy(E.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),u.copy(xt.boundingSphere.center)),u.applyMatrix4(E.matrixWorld).applyMatrix4(oe)),Array.isArray(Ct)){const Gt=xt.groups;for(let Kt=0,ae=Gt.length;Kt<ae;Kt++){const Jt=Gt[Kt],xe=Ct[Jt.materialIndex];xe&&xe.visible&&g.push(E,xt,xe,$,u.z,Jt)}}else Ct.visible&&g.push(E,xt,Ct,$,u.z,null)}}const gt=E.children;for(let xt=0,Ct=gt.length;xt<Ct;xt++)rs(gt[xt],H,$,K)}function fi(E,H,$,K){const G=E.opaque,gt=E.transmissive,xt=E.transparent;p.setupLightsView($),vt===!0&&yt.setGlobalState(y.clippingPlanes,$),K&&Tt.viewport(F.copy(K)),G.length>0&&Cn(G,H,$),gt.length>0&&Cn(gt,H,$),xt.length>0&&Cn(xt,H,$),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function xn(E,H,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Us(1,1,{generateMipmaps:!0,type:_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float")?ho:Di,minFilter:As,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ie.workingColorSpace}));const gt=p.state.transmissionRenderTarget[K.id],xt=K.viewport||F;gt.setSize(xt.z*y.transmissionResolutionScale,xt.w*y.transmissionResolutionScale);const Ct=y.getRenderTarget();y.setRenderTarget(gt),y.getClearColor(st),at=y.getClearAlpha(),at<1&&y.setClearColor(16777215,.5),y.clear(),N&&ne.render($);const Gt=y.toneMapping;y.toneMapping=Qi;const Kt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),vt===!0&&yt.setGlobalState(y.clippingPlanes,K),Cn(E,$,K),L.updateMultisampleRenderTarget(gt),L.updateRenderTargetMipmap(gt),_t.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let Jt=0,xe=H.length;Jt<xe;Jt++){const Re=H[Jt],Ze=Re.object,Ye=Re.geometry,Ee=Re.material,Qt=Re.group;if(Ee.side===En&&Ze.layers.test(K.layers)){const Qe=Ee.side;Ee.side=In,Ee.needsUpdate=!0,os(Ze,$,K,Ye,Ee,Qt),Ee.side=Qe,Ee.needsUpdate=!0,ae=!0}}ae===!0&&(L.updateMultisampleRenderTarget(gt),L.updateRenderTargetMipmap(gt))}y.setRenderTarget(Ct),y.setClearColor(st,at),Kt!==void 0&&(K.viewport=Kt),y.toneMapping=Gt}function Cn(E,H,$){const K=H.isScene===!0?H.overrideMaterial:null;for(let G=0,gt=E.length;G<gt;G++){const xt=E[G],Ct=xt.object,Gt=xt.geometry,Kt=xt.group;let ae=xt.material;ae.allowOverride===!0&&K!==null&&(ae=K),Ct.layers.test($.layers)&&os(Ct,H,$,Gt,ae,Kt)}}function os(E,H,$,K,G,gt){E.onBeforeRender(y,H,$,K,G,gt),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(y,H,$,K,E,gt),G.transparent===!0&&G.side===En&&G.forceSinglePass===!1?(G.side=In,G.needsUpdate=!0,y.renderBufferDirect($,H,K,G,E,gt),G.side=es,G.needsUpdate=!0,y.renderBufferDirect($,H,K,G,E,gt),G.side=En):y.renderBufferDirect($,H,K,G,E,gt),E.onAfterRender(y,H,$,K,G,gt)}function pi(E,H,$){H.isScene!==!0&&(H=z);const K=Wt.get(E),G=p.state.lights,gt=p.state.shadowsArray,xt=G.state.version,Ct=qt.getParameters(E,G.state,gt,H,$),Gt=qt.getProgramCacheKey(Ct);let Kt=K.programs;K.environment=E.isMeshStandardMaterial?H.environment:null,K.fog=H.fog,K.envMap=(E.isMeshStandardMaterial?X:S).get(E.envMap||K.environment),K.envMapRotation=K.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,Kt===void 0&&(E.addEventListener("dispose",fe),Kt=new Map,K.programs=Kt);let ae=Kt.get(Gt);if(ae!==void 0){if(K.currentProgram===ae&&K.lightsStateVersion===xt)return ls(E,Ct),ae}else Ct.uniforms=qt.getUniforms(E),E.onBeforeCompile(Ct,y),ae=qt.acquireProgram(Ct,Gt),Kt.set(Gt,ae),K.uniforms=Ct.uniforms;const Jt=K.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Jt.clippingPlanes=yt.uniform),ls(E,Ct),K.needsLights=Mn(E),K.lightsStateVersion=xt,K.needsLights&&(Jt.ambientLightColor.value=G.state.ambient,Jt.lightProbe.value=G.state.probe,Jt.directionalLights.value=G.state.directional,Jt.directionalLightShadows.value=G.state.directionalShadow,Jt.spotLights.value=G.state.spot,Jt.spotLightShadows.value=G.state.spotShadow,Jt.rectAreaLights.value=G.state.rectArea,Jt.ltc_1.value=G.state.rectAreaLTC1,Jt.ltc_2.value=G.state.rectAreaLTC2,Jt.pointLights.value=G.state.point,Jt.pointLightShadows.value=G.state.pointShadow,Jt.hemisphereLights.value=G.state.hemi,Jt.directionalShadowMap.value=G.state.directionalShadowMap,Jt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Jt.spotShadowMap.value=G.state.spotShadowMap,Jt.spotLightMatrix.value=G.state.spotLightMatrix,Jt.spotLightMap.value=G.state.spotLightMap,Jt.pointShadowMap.value=G.state.pointShadowMap,Jt.pointShadowMatrix.value=G.state.pointShadowMatrix),K.currentProgram=ae,K.uniformsList=null,ae}function as(E){if(E.uniformsList===null){const H=E.currentProgram.getUniforms();E.uniformsList=fa.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function ls(E,H){const $=Wt.get(E);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.batchingColor=H.batchingColor,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function cs(E,H,$,K,G){H.isScene!==!0&&(H=z),L.resetTextureUnits();const gt=H.fog,xt=K.isMeshStandardMaterial?H.environment:null,Ct=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:yr,Gt=(K.isMeshStandardMaterial?X:S).get(K.envMap||xt),Kt=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ae=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Jt=!!$.morphAttributes.position,xe=!!$.morphAttributes.normal,Re=!!$.morphAttributes.color;let Ze=Qi;K.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Ze=y.toneMapping);const Ye=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ee=Ye!==void 0?Ye.length:0,Qt=Wt.get(K),Qe=p.state.lights;if(vt===!0&&(Xt===!0||E!==b)){const Je=E===b&&K.id===w;yt.setState(K,E,Je)}let Te=!1;K.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==Qe.state.version||Qt.outputColorSpace!==Ct||G.isBatchedMesh&&Qt.batching===!1||!G.isBatchedMesh&&Qt.batching===!0||G.isBatchedMesh&&Qt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Qt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Qt.instancing===!1||!G.isInstancedMesh&&Qt.instancing===!0||G.isSkinnedMesh&&Qt.skinning===!1||!G.isSkinnedMesh&&Qt.skinning===!0||G.isInstancedMesh&&Qt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Qt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Qt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Qt.instancingMorph===!1&&G.morphTexture!==null||Qt.envMap!==Gt||K.fog===!0&&Qt.fog!==gt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==yt.numPlanes||Qt.numIntersection!==yt.numIntersection)||Qt.vertexAlphas!==Kt||Qt.vertexTangents!==ae||Qt.morphTargets!==Jt||Qt.morphNormals!==xe||Qt.morphColors!==Re||Qt.toneMapping!==Ze||Qt.morphTargetsCount!==Ee)&&(Te=!0):(Te=!0,Qt.__version=K.version);let Fn=Qt.currentProgram;Te===!0&&(Fn=pi(K,H,G));let ri=!1,yn=!1,gi=!1;const Ge=Fn.getUniforms(),Pn=Qt.uniforms;if(Tt.useProgram(Fn.program)&&(ri=!0,yn=!0,gi=!0),K.id!==w&&(w=K.id,yn=!0),ri||b!==E){Tt.buffers.depth.getReversed()?(It.copy(E.projectionMatrix),h0(It),d0(It),Ge.setValue(P,"projectionMatrix",It)):Ge.setValue(P,"projectionMatrix",E.projectionMatrix),Ge.setValue(P,"viewMatrix",E.matrixWorldInverse);const un=Ge.map.cameraPosition;un!==void 0&&un.setValue(P,nt.setFromMatrixPosition(E.matrixWorld)),$t.logarithmicDepthBuffer&&Ge.setValue(P,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ge.setValue(P,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,yn=!0,gi=!0)}if(G.isSkinnedMesh){Ge.setOptional(P,G,"bindMatrix"),Ge.setOptional(P,G,"bindMatrixInverse");const Je=G.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),Ge.setValue(P,"boneTexture",Je.boneTexture,L))}G.isBatchedMesh&&(Ge.setOptional(P,G,"batchingTexture"),Ge.setValue(P,"batchingTexture",G._matricesTexture,L),Ge.setOptional(P,G,"batchingIdTexture"),Ge.setValue(P,"batchingIdTexture",G._indirectTexture,L),Ge.setOptional(P,G,"batchingColorTexture"),G._colorsTexture!==null&&Ge.setValue(P,"batchingColorTexture",G._colorsTexture,L));const Ln=$.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&ie.update(G,$,Fn),(yn||Qt.receiveShadow!==G.receiveShadow)&&(Qt.receiveShadow=G.receiveShadow,Ge.setValue(P,"receiveShadow",G.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Pn.envMap.value=Gt,Pn.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&H.environment!==null&&(Pn.envMapIntensity.value=H.environmentIntensity),yn&&(Ge.setValue(P,"toneMappingExposure",y.toneMappingExposure),Qt.needsLights&&mi(Pn,gi),gt&&K.fog===!0&&Et.refreshFogUniforms(Pn,gt),Et.refreshMaterialUniforms(Pn,K,tt,ut,p.state.transmissionRenderTarget[E.id]),fa.upload(P,as(Qt),Pn,L)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(fa.upload(P,as(Qt),Pn,L),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ge.setValue(P,"center",G.center),Ge.setValue(P,"modelViewMatrix",G.modelViewMatrix),Ge.setValue(P,"normalMatrix",G.normalMatrix),Ge.setValue(P,"modelMatrix",G.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Je=K.uniformsGroups;for(let un=0,Bs=Je.length;un<Bs;un++){const _i=Je[un];k.update(_i,Fn),k.bind(_i,Fn)}}return Fn}function mi(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function Mn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(E,H,$){const K=Wt.get(E);K.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Wt.get(E.texture).__webglTexture=H,Wt.get(E.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:$,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){const $=Wt.get(E);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0};const hs=P.createFramebuffer();this.setRenderTarget=function(E,H=0,$=0){I=E,T=H,C=$;let K=!0,G=null,gt=!1,xt=!1;if(E){const Gt=Wt.get(E);if(Gt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(P.FRAMEBUFFER,null),K=!1;else if(Gt.__webglFramebuffer===void 0)L.setupRenderTarget(E);else if(Gt.__hasExternalTextures)L.rebindTextures(E,Wt.get(E.texture).__webglTexture,Wt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Jt=E.depthTexture;if(Gt.__boundDepthTexture!==Jt){if(Jt!==null&&Wt.has(Jt)&&(E.width!==Jt.image.width||E.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(E)}}const Kt=E.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(xt=!0);const ae=Wt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ae[H])?G=ae[H][$]:G=ae[H],gt=!0):E.samples>0&&L.useMultisampledRTT(E)===!1?G=Wt.get(E).__webglMultisampledFramebuffer:Array.isArray(ae)?G=ae[$]:G=ae,F.copy(E.viewport),Y.copy(E.scissor),q=E.scissorTest}else F.copy(Zt).multiplyScalar(tt).floor(),Y.copy(Mt).multiplyScalar(tt).floor(),q=jt;if($!==0&&(G=hs),Tt.bindFramebuffer(P.FRAMEBUFFER,G)&&K&&Tt.drawBuffers(E,G),Tt.viewport(F),Tt.scissor(Y),Tt.setScissorTest(q),gt){const Gt=Wt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+H,Gt.__webglTexture,$)}else if(xt){const Gt=Wt.get(E.texture),Kt=H;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Gt.__webglTexture,$,Kt)}else if(E!==null&&$!==0){const Gt=Wt.get(E.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Gt.__webglTexture,$)}w=-1},this.readRenderTargetPixels=function(E,H,$,K,G,gt,xt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xt!==void 0&&(Ct=Ct[xt]),Ct){Tt.bindFramebuffer(P.FRAMEBUFFER,Ct);try{const Gt=E.texture,Kt=Gt.format,ae=Gt.type;if(!$t.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-K&&$>=0&&$<=E.height-G&&P.readPixels(H,$,K,G,he.convert(Kt),he.convert(ae),gt)}finally{const Gt=I!==null?Wt.get(I).__webglFramebuffer:null;Tt.bindFramebuffer(P.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(E,H,$,K,G,gt,xt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xt!==void 0&&(Ct=Ct[xt]),Ct)if(H>=0&&H<=E.width-K&&$>=0&&$<=E.height-G){Tt.bindFramebuffer(P.FRAMEBUFFER,Ct);const Gt=E.texture,Kt=Gt.format,ae=Gt.type;if(!$t.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Jt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Jt),P.bufferData(P.PIXEL_PACK_BUFFER,gt.byteLength,P.STREAM_READ),P.readPixels(H,$,K,G,he.convert(Kt),he.convert(ae),0);const xe=I!==null?Wt.get(I).__webglFramebuffer:null;Tt.bindFramebuffer(P.FRAMEBUFFER,xe);const Re=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await c0(P,Re,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Jt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,gt),P.deleteBuffer(Jt),P.deleteSync(Re),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,H=null,$=0){const K=Math.pow(2,-$),G=Math.floor(E.image.width*K),gt=Math.floor(E.image.height*K),xt=H!==null?H.x:0,Ct=H!==null?H.y:0;L.setTexture2D(E,0),P.copyTexSubImage2D(P.TEXTURE_2D,$,0,0,xt,Ct,G,gt),Tt.unbindTexture()};const ds=P.createFramebuffer(),mo=P.createFramebuffer();this.copyTextureToTexture=function(E,H,$=null,K=null,G=0,gt=null){gt===null&&(G!==0?(ua("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=G,G=0):gt=0);let xt,Ct,Gt,Kt,ae,Jt,xe,Re,Ze;const Ye=E.isCompressedTexture?E.mipmaps[gt]:E.image;if($!==null)xt=$.max.x-$.min.x,Ct=$.max.y-$.min.y,Gt=$.isBox3?$.max.z-$.min.z:1,Kt=$.min.x,ae=$.min.y,Jt=$.isBox3?$.min.z:0;else{const Ln=Math.pow(2,-G);xt=Math.floor(Ye.width*Ln),Ct=Math.floor(Ye.height*Ln),E.isDataArrayTexture?Gt=Ye.depth:E.isData3DTexture?Gt=Math.floor(Ye.depth*Ln):Gt=1,Kt=0,ae=0,Jt=0}K!==null?(xe=K.x,Re=K.y,Ze=K.z):(xe=0,Re=0,Ze=0);const Ee=he.convert(H.format),Qt=he.convert(H.type);let Qe;H.isData3DTexture?(L.setTexture3D(H,0),Qe=P.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(L.setTexture2DArray(H,0),Qe=P.TEXTURE_2D_ARRAY):(L.setTexture2D(H,0),Qe=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,H.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,H.unpackAlignment);const Te=P.getParameter(P.UNPACK_ROW_LENGTH),Fn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ri=P.getParameter(P.UNPACK_SKIP_PIXELS),yn=P.getParameter(P.UNPACK_SKIP_ROWS),gi=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ye.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ye.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Kt),P.pixelStorei(P.UNPACK_SKIP_ROWS,ae),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Jt);const Ge=E.isDataArrayTexture||E.isData3DTexture,Pn=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){const Ln=Wt.get(E),Je=Wt.get(H),un=Wt.get(Ln.__renderTarget),Bs=Wt.get(Je.__renderTarget);Tt.bindFramebuffer(P.READ_FRAMEBUFFER,un.__webglFramebuffer),Tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,Bs.__webglFramebuffer);for(let _i=0;_i<Gt;_i++)Ge&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Wt.get(E).__webglTexture,G,Jt+_i),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Wt.get(H).__webglTexture,gt,Ze+_i)),P.blitFramebuffer(Kt,ae,xt,Ct,xe,Re,xt,Ct,P.DEPTH_BUFFER_BIT,P.NEAREST);Tt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||Wt.has(E)){const Ln=Wt.get(E),Je=Wt.get(H);Tt.bindFramebuffer(P.READ_FRAMEBUFFER,ds),Tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,mo);for(let un=0;un<Gt;un++)Ge?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ln.__webglTexture,G,Jt+un):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ln.__webglTexture,G),Pn?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Je.__webglTexture,gt,Ze+un):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Je.__webglTexture,gt),G!==0?P.blitFramebuffer(Kt,ae,xt,Ct,xe,Re,xt,Ct,P.COLOR_BUFFER_BIT,P.NEAREST):Pn?P.copyTexSubImage3D(Qe,gt,xe,Re,Ze+un,Kt,ae,xt,Ct):P.copyTexSubImage2D(Qe,gt,xe,Re,Kt,ae,xt,Ct);Tt.bindFramebuffer(P.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Pn?E.isDataTexture||E.isData3DTexture?P.texSubImage3D(Qe,gt,xe,Re,Ze,xt,Ct,Gt,Ee,Qt,Ye.data):H.isCompressedArrayTexture?P.compressedTexSubImage3D(Qe,gt,xe,Re,Ze,xt,Ct,Gt,Ee,Ye.data):P.texSubImage3D(Qe,gt,xe,Re,Ze,xt,Ct,Gt,Ee,Qt,Ye):E.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,gt,xe,Re,xt,Ct,Ee,Qt,Ye.data):E.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,gt,xe,Re,Ye.width,Ye.height,Ee,Ye.data):P.texSubImage2D(P.TEXTURE_2D,gt,xe,Re,xt,Ct,Ee,Qt,Ye);P.pixelStorei(P.UNPACK_ROW_LENGTH,Te),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Fn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ri),P.pixelStorei(P.UNPACK_SKIP_ROWS,yn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,gi),gt===0&&H.generateMipmaps&&P.generateMipmap(Qe),Tt.unbindTexture()},this.copyTextureToTexture3D=function(E,H,$=null,K=null,G=0){return ua('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,H,$,K,G)},this.initRenderTarget=function(E){Wt.get(E).__webglFramebuffer===void 0&&L.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?L.setTextureCube(E,0):E.isData3DTexture?L.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?L.setTexture2DArray(E,0):L.setTexture2D(E,0),Tt.unbindTexture()},this.resetState=function(){T=0,C=0,I=null,Tt.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}}function Kd(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function ge(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");return[e,n]}function Se(i,t,e,n,s=.08){for(let r=0;r<16;r++){const o=n()*t,a=n()*e,l=24+n()*(Math.min(t,e)*.28),c=i.createRadialGradient(o,a,2,o,a,l),h=n()>.45;c.addColorStop(0,h?`rgba(255, 244, 224, ${s*.85})`:`rgba(46, 32, 20, ${s*.7})`),c.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=c,i.fillRect(0,0,t,e)}for(let r=0;r<Math.floor(t*e/140);r++){const o=n()*t,a=n()*e,l=1+n()*1.8;i.fillStyle=n()>.5?`rgba(255,250,240,${s*.5})`:`rgba(42,28,16,${s*.48})`,i.fillRect(o,a,l,l)}}function be(i,t=1,e=1,n=!1){const s=new Rs(i);return s.colorSpace=Ve,s.wrapS=n?ti:Ds,s.wrapT=n?ti:Ds,s.repeat.set(t,e),s.anisotropy=4,s.needsUpdate=!0,s}function wl(i,t,e,n,s,r){const o=Math.floor(e*.68);i.fillStyle=n,i.fillRect(0,o,t,e-o);const a=16;for(let l=0;l<t;l+=a)i.fillStyle=s,i.fillRect(l,o,2,e-o),i.fillStyle="rgba(255, 250, 240, 0.25)",i.fillRect(l+2,o,2,e-o);i.fillStyle=r,i.fillRect(0,o-8,t,10),i.fillStyle="rgba(54, 34, 18, 0.42)",i.fillRect(0,o+2,t,3),i.fillRect(0,o-9,t,2),i.fillStyle="#6B4C30",i.fillRect(0,e-22,t,22),i.fillStyle="rgba(42, 26, 14, 0.48)",i.fillRect(0,e-23,t,2)}function g1(){const i=Kd(4219),t=(()=>{const[nt,u]=ge(256,256);u.fillStyle="#8E3B2E",u.fillRect(0,0,256,256);const z=8,N=256/z;for(let J=0;J<z;J++){const P=(i()-.5)*18;u.fillStyle=`rgb(${142+P}, ${59+P*.45}, ${46+P*.35})`,u.fillRect(J*N,0,N-1,256),u.strokeStyle="rgba(54, 18, 12, 0.24)",u.lineWidth=1.1;for(let bt=0;bt<6;bt++){const _t=J*N+3+i()*(N-6);u.beginPath(),u.moveTo(_t,0),u.bezierCurveTo(_t+(i()-.5)*4,85,_t+(i()-.5)*4,170,_t,256),u.stroke()}u.fillStyle="rgba(42, 16, 12, 0.55)",u.fillRect(J*N+N-2,0,2,256)}return Se(u,256,256,i,.08),be(nt,2,1)})(),e=(()=>{const[nt,u]=ge(256,256);u.fillStyle="#C9BCA6",u.fillRect(0,0,256,256);for(let z=0;z<28;z++){const N=i()*256,J=i()*256,P=16+i()*48,bt=u.createRadialGradient(N,J,2,N,J,P);bt.addColorStop(0,i()>.4?"rgba(112, 96, 76, 0.24)":"rgba(222, 210, 188, 0.26)"),bt.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=bt,u.fillRect(0,0,256,256)}u.strokeStyle="rgba(84, 68, 52, 0.36)",u.lineWidth=1.1;for(let z=0;z<6;z++){let N=i()*256,J=i()*200;u.beginPath(),u.moveTo(N,J);for(let P=0;P<5;P++)N+=(i()-.5)*22,J+=8+i()*16,u.lineTo(N,J);u.stroke()}return u.fillStyle="#735C44",u.fillRect(0,236,256,20),Se(u,256,256,i,.11),be(nt,2,1)})(),n=(()=>{const[nt,u]=ge(256,256),z=u.createLinearGradient(0,0,0,256);return z.addColorStop(0,"#F0E4CE"),z.addColorStop(1,"#E2D2B4"),u.fillStyle=z,u.fillRect(0,0,256,256),u.fillStyle="#7D5C3C",u.fillRect(0,230,256,26),u.fillStyle="rgba(46, 30, 16, 0.4)",u.fillRect(0,229,256,2),Se(u,256,256,i,.08),be(nt,2,1)})(),s=(()=>{const[nt,u]=ge(512,512);u.fillStyle="#8F7B64",u.fillRect(0,0,512,512);const z=10,N=512/z;for(let J=0;J<z;J++){const P=J*N,bt=(i()-.5)*18;u.fillStyle=`rgb(${142+bt}, ${122+bt*.8}, ${98+bt*.6})`,u.fillRect(0,P,512,N-1),u.fillStyle="rgba(54, 42, 30, 0.5)",u.fillRect(0,P+N-2,512,2)}for(let J=0;J<36;J++){const P=i()*512,bt=i()*512,_t=18+i()*52,$t=u.createRadialGradient(P,bt,2,P,bt,_t);$t.addColorStop(0,"rgba(196, 186, 168, 0.24)"),$t.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=$t,u.fillRect(0,0,512,512)}return Se(u,512,512,i,.1),be(nt,2,2)})(),r=(()=>{const[nt,u]=ge(256,128);u.fillStyle="#7C8E6E",u.fillRect(0,0,256,128);for(let z=0;z<3;z++){const N=10+z*82;u.fillStyle="#6B7D5E",u.fillRect(N,14,72,98),u.strokeStyle="#DFC89E",u.lineWidth=3,u.strokeRect(N+4,18,64,90),u.fillStyle="#D4A14E",u.beginPath(),u.moveTo(N+36,52),u.lineTo(N+44,63),u.lineTo(N+36,74),u.lineTo(N+28,63),u.closePath(),u.fill(),u.fillStyle="#523620",u.beginPath(),u.arc(N+60,62,4,0,Math.PI*2),u.fill()}return Se(u,256,128,i,.08),be(nt,1,1,!0)})(),o=(()=>{const[nt,u]=ge(256,128);u.fillStyle="#5B3E26",u.fillRect(0,0,256,128);const z=["#A44638","#4E6B7B","#C99B4E","#6B8254","#8B5A42","#D4B67A","#5E4B6B"];for(let N=0;N<2;N++){const J=N===0?58:118;u.fillStyle="#7A5434",u.fillRect(6,J,244,8);let P=12;for(;P<236;){const bt=10+Math.floor(i()*11),_t=32+Math.floor(i()*16);u.fillStyle=z[Math.floor(i()*z.length)],u.fillRect(P,J-_t,bt-1,_t),u.strokeStyle="rgba(34, 22, 12, 0.5)",u.strokeRect(P,J-_t,bt-1,_t),P+=bt+1}}return Se(u,256,128,i,.07),be(nt,1,1,!0)})(),a=(()=>{const[nt,u]=ge(256,256);u.fillStyle="#F0E5CE",u.fillRect(0,0,256,256);const z=32;for(let N=0;N<256;N+=z){u.fillStyle="rgba(132, 149, 108, 0.26)",u.fillRect(N+4,0,12,176),u.fillStyle="rgba(196, 152, 86, 0.24)",u.fillRect(N+19,0,4,176);for(let J=18;J<168;J+=36)u.strokeStyle="rgba(92, 110, 68, 0.58)",u.lineWidth=1.4,u.beginPath(),u.moveTo(N+26,J+12),u.quadraticCurveTo(N+29,J,N+26,J-10),u.stroke(),u.fillStyle="rgba(104, 124, 74, 0.62)",u.beginPath(),u.ellipse(N+23,J+2,3.2,1.8,-.5,0,Math.PI*2),u.ellipse(N+29,J-3,3.2,1.8,.5,0,Math.PI*2),u.fill(),u.fillStyle="rgba(162, 68, 52, 0.72)",u.beginPath(),u.arc(N+26,J-10,2.2,0,Math.PI*2),u.fill()}return wl(u,256,256,"#D5D4BC","rgba(84, 88, 66, 0.34)","#B6A888"),Se(u,256,256,i,.07),be(nt,2,1)})(),l=(()=>{const[nt,u]=ge(256,256);u.fillStyle="#EFE4CF",u.fillRect(0,0,256,256),u.strokeStyle="rgba(108, 132, 148, 0.22)",u.lineWidth=1.4;for(let J=-256;J<512;J+=42)u.beginPath(),u.moveTo(J,0),u.lineTo(J+176,176),u.moveTo(J+176,0),u.lineTo(J,176),u.stroke();const z=6,N=4;for(let J=0;J<N;J++)for(let P=0;P<z;P++){const bt=(P+J%2*.5)*(256/z),_t=20+J*40;u.fillStyle="rgba(112, 130, 84, 0.65)",u.beginPath(),u.ellipse(bt-6,_t+4,5,2.5,-.5,0,Math.PI*2),u.ellipse(bt+6,_t+4,5,2.5,.5,0,Math.PI*2),u.fill();const $t=(J+P)%2===0?"rgba(98, 126, 148, 0.78)":"rgba(176, 98, 82, 0.72)";u.fillStyle=$t;for(let Tt=0;Tt<5;Tt++){const Vt=Tt/5*Math.PI*2;u.beginPath(),u.arc(bt+Math.cos(Vt)*4.2,_t+Math.sin(Vt)*4.2,2.8,0,Math.PI*2),u.fill()}u.fillStyle="#D8A852",u.beginPath(),u.arc(bt,_t,2.4,0,Math.PI*2),u.fill()}return wl(u,256,256,"#DECBA9","rgba(102, 78, 48, 0.34)","#A8865A"),Se(u,256,256,i,.07),be(nt,2,1)})(),c=(()=>{const[nt,u]=ge(256,256);u.fillStyle="#B89266",u.fillRect(0,0,256,256);const z=8,N=256/z;for(let J=0;J<z;J++){const P=(i()-.5)*22;u.fillStyle=`rgb(${182+P}, ${144+P*.8}, ${100+P*.6})`,u.fillRect(J*N,0,N-1,256),u.strokeStyle="rgba(72, 46, 22, 0.25)",u.lineWidth=1.1;for(let bt=0;bt<6;bt++){const _t=J*N+4+i()*(N-8);u.beginPath(),u.moveTo(_t,0),u.quadraticCurveTo(_t+(i()-.5)*5,128,_t,256),u.stroke()}i()>.5&&(u.fillStyle="rgba(74, 46, 22, 0.38)",u.beginPath(),u.ellipse(J*N+N*.5,40+i()*170,3.5,6,0,0,Math.PI*2),u.fill()),u.fillStyle="rgba(54, 34, 16, 0.52)",u.fillRect(J*N+N-2,0,2,256)}return u.fillStyle="#624328",u.fillRect(0,232,256,24),Se(u,256,256,i,.08),be(nt,2,1)})(),h=(()=>{const[nt,u]=ge(256,256);u.fillStyle="#ECDDC2",u.fillRect(0,0,256,256);for(let z=16;z<170;z+=32)for(let N=16;N<256;N+=32)u.strokeStyle="rgba(154, 114, 62, 0.38)",u.lineWidth=1.4,u.beginPath(),u.moveTo(N,z-10),u.lineTo(N+10,z),u.lineTo(N,z+10),u.lineTo(N-10,z),u.closePath(),u.stroke(),u.fillStyle="rgba(148, 72, 54, 0.45)",u.beginPath(),u.arc(N,z,2.5,0,Math.PI*2),u.fill();return wl(u,256,256,"#D9C5A2","rgba(92, 68, 42, 0.34)","#9A784E"),Se(u,256,256,i,.07),be(nt,2,1)})(),d=(()=>{const[nt,u]=ge(512,512);u.fillStyle="#B48A5E",u.fillRect(0,0,512,512);const z=10,N=512/z;for(let J=0;J<z;J++){const P=J*N,bt=(i()-.5)*20;u.fillStyle=`rgb(${178+bt}, ${136+bt*.8}, ${92+bt*.6})`,u.fillRect(0,P,512,N-1);const _t=60+i()*390;u.fillStyle="rgba(62, 38, 18, 0.48)",u.fillRect(_t,P,2,N),u.strokeStyle="rgba(84, 54, 28, 0.2)",u.lineWidth=1.2;for(let $t=0;$t<5;$t++){const Tt=P+6+i()*(N-12);u.beginPath(),u.moveTo(0,Tt),u.quadraticCurveTo(256,Tt+(i()-.5)*6,512,Tt),u.stroke()}i()>.55&&(u.fillStyle="rgba(82, 50, 24, 0.36)",u.beginPath(),u.ellipse(40+i()*430,P+N*.5,6,3,0,0,Math.PI*2),u.fill()),u.fillStyle="rgba(58, 36, 18, 0.5)",u.fillRect(0,P+N-2,512,2)}return Se(u,512,512,i,.08),be(nt,3,2)})();function f(nt){return(nt+34)/68*1024}function m(nt){return(nt+29)/58*1024}function _(nt){const[u,z]=ge(1024,1024),N=Kd(nt?9921:7713);z.fillStyle=nt?"#E4ECF0":"#6E804B",z.fillRect(0,0,1024,1024);for(let P=0;P<120;P++){const bt=N()*1024,_t=N()*1024,$t=45+N()*135,Tt=z.createRadialGradient(bt,_t,4,bt,_t,$t);if(nt){const Vt=["rgba(202, 216, 228, 0.24)","rgba(252, 253, 255, 0.36)","rgba(182, 198, 212, 0.18)"];Tt.addColorStop(0,Vt[Math.floor(N()*Vt.length)])}else{const Vt=["rgba(134, 150, 82, 0.26)","rgba(84, 102, 54, 0.28)","rgba(166, 150, 88, 0.22)","rgba(104, 124, 68, 0.22)"];Tt.addColorStop(0,Vt[Math.floor(N()*Vt.length)])}Tt.addColorStop(1,"rgba(0,0,0,0)"),z.fillStyle=Tt,z.fillRect(0,0,1024,1024)}function J(P,bt,_t,$t,Tt=.92){z.save(),z.translate(f(P),m(bt)),z.scale(1,$t/_t*(68/58));const Vt=_t/68*1024,Wt=z.createRadialGradient(0,0,Vt*.38,0,0,Vt);nt?(Wt.addColorStop(0,`rgba(206, 212, 214, ${Tt})`),Wt.addColorStop(.72,`rgba(216, 222, 226, ${Tt*.72})`),Wt.addColorStop(1,"rgba(216, 222, 226, 0)")):(Wt.addColorStop(0,`rgba(192, 170, 138, ${Tt})`),Wt.addColorStop(.7,`rgba(182, 160, 128, ${Tt*.74})`),Wt.addColorStop(1,"rgba(182, 160, 128, 0)")),z.fillStyle=Wt,z.beginPath(),z.arc(0,0,Vt,0,Math.PI*2),z.fill(),z.restore()}J(.4,5.1,8.8,3.6,.95),J(.3,9.8,3.2,4.4,.85),J(-8.6,1,3.2,6.2,.92),J(-6.2,4.8,3.8,2.8,.85);for(let P=0;P<650;P++){const bt=-10.5+N()*20.5,_t=-2.5+N()*12;if(!(_t>2.4&&_t<8.4&&bt>-8.5&&bt<8.2||bt>-10.8&&bt<-6.4&&_t>-3.5&&_t<6.5))continue;const Tt=f(bt),Vt=m(_t),Wt=1+N()*2.2;z.fillStyle=nt?N()>.5?"rgba(156, 164, 170, 0.42)":"rgba(245, 250, 254, 0.55)":N()>.5?"rgba(136, 114, 86, 0.45)":"rgba(222, 206, 178, 0.48)",z.beginPath(),z.ellipse(Tt,Vt,Wt,Wt*.72,N()*Math.PI,0,Math.PI*2),z.fill()}for(let P=0;P<720;P++){const bt=N()*1024,_t=N()*1024;if(nt)z.strokeStyle="rgba(148, 146, 138, 0.28)",z.lineWidth=1,z.beginPath(),z.moveTo(bt,_t),z.lineTo(bt+(N()-.5)*4,_t-3-N()*4),z.stroke();else if(z.strokeStyle=N()>.45?"rgba(66, 82, 40, 0.42)":"rgba(148, 164, 90, 0.42)",z.lineWidth=1.3,z.beginPath(),z.moveTo(bt,_t),z.lineTo(bt+(N()-.5)*5,_t-4-N()*6),z.stroke(),N()>.9){const $t=["#F6E6A2","#FAF6EC","#9AB4D2","#E29E84"][Math.floor(N()*4)];z.fillStyle=$t,z.beginPath(),z.arc(bt,_t-5,1.8,0,Math.PI*2),z.fill()}}return Se(z,1024,1024,N,nt?.05:.07),be(u,1,1,!0)}const v=_(!1),g=_(!0),p=(()=>{const[nt,u]=ge(256,128);u.fillStyle="#534F47",u.fillRect(0,0,256,128);for(let z=0;z<3;z++){let N=z%2*-18;for(;N<256;){const J=28+i()*26,P=36+(i()-.5)*6,bt=z*42+3,_t=110+Math.floor((i()-.5)*34);u.fillStyle=`rgb(${_t}, ${_t-4}, ${_t-10})`,u.beginPath(),u.roundRect(N+2,bt,J-4,P,6),u.fill(),u.strokeStyle="rgba(38, 34, 28, 0.55)",u.lineWidth=2,u.stroke(),N+=J}}return Se(u,256,128,i,.07),be(nt,4,1)})(),R=(()=>{const[nt,u]=ge(256,128),z=["#9A4436","#E5D6BC","#4C5F6B","#C79B58","#E5D6BC","#7A8258","#9A4436"],N=256/16;for(let J=0;J<16;J++)u.fillStyle=z[J%z.length],u.fillRect(J*N,0,N+1,128);for(let J=0;J<128;J+=4)u.fillStyle=J%8===0?"rgba(255,248,236,0.18)":"rgba(42,28,18,0.16)",u.fillRect(0,J,256,2);return Se(u,256,128,i,.07),be(nt,1,1)})(),A=(()=>{const[nt,u]=ge(256,256);u.fillStyle="#966A42",u.fillRect(0,0,256,256);for(let z=0;z<42;z++){u.strokeStyle=i()>.5?"rgba(54, 34, 16, 0.28)":"rgba(192, 148, 100, 0.22)",u.lineWidth=1.5;const N=i()*256;u.beginPath(),u.moveTo(0,N),u.quadraticCurveTo(128,N+(i()-.5)*10,256,N),u.stroke()}return Se(u,256,256,i,.08),be(nt,1,1)})(),y=(()=>{const[nt,u]=ge(256,256);u.fillStyle="#5F422A",u.fillRect(0,0,256,256);for(let z=0;z<36;z++){u.strokeStyle="rgba(28, 16, 8, 0.32)",u.lineWidth=1.6;const N=i()*256;u.beginPath(),u.moveTo(0,N),u.lineTo(256,N+(i()-.5)*6),u.stroke()}return Se(u,256,256,i,.08),be(nt,1,1)})(),U=(()=>{const[nt,u]=ge(256,256),z=8,N=256/z,J=["#A54A3A","#EFE3CE","#C98A54","#E5D3B3"];for(let P=0;P<z;P++)for(let bt=0;bt<z;bt++)u.fillStyle=(bt+P)%2===0?J[0]:J[(bt+P*2)%2===0?1:3],(bt*3+P)%5===0&&(u.fillStyle=J[2]),u.fillRect(bt*N,P*N,N,N),u.strokeStyle="rgba(65, 36, 24, 0.28)",u.strokeRect(bt*N,P*N,N,N);return Se(u,256,256,i,.07),be(nt,1,1)})(),T=(()=>{const[nt,u]=ge(128,128);u.fillStyle="#F5EBDA",u.fillRect(0,0,128,128),u.fillStyle="rgba(168, 66, 52, 0.65)";for(let z=0;z<128;z+=16)u.fillRect(z,0,8,128),u.fillRect(0,z,128,8);return Se(u,128,128,i,.06),be(nt,1,1)})(),C=(()=>{const[nt,u]=ge(128,256);u.fillStyle="#EAE4D8",u.fillRect(0,0,128,256);for(let z=0;z<48;z++){const N=i()*256,J=i()*110,P=10+i()*28;u.fillStyle=i()>.35?"rgba(54, 48, 42, 0.72)":"rgba(130, 114, 92, 0.45)",u.fillRect(J,N,P,2+i()*3)}return Se(u,128,256,i,.06),be(nt,1,2)})(),I=(()=>{const[nt,u]=ge(256,256);u.fillStyle="#6A7D43",u.fillRect(0,0,256,256);const z=["#7E934E","#B4A54E","#566835","#93A259","#C8AC54"];for(let N=0;N<240;N++)u.fillStyle=z[Math.floor(i()*z.length)],u.beginPath(),u.ellipse(i()*256,i()*256,6+i()*10,4+i()*7,i()*Math.PI,0,Math.PI*2),u.fill();return Se(u,256,256,i,.08),be(nt,1,1)})(),w=(()=>{const[nt,u]=ge(256,256);u.fillStyle="#CFD9DD",u.fillRect(0,0,256,256);const z=["#EBF2F6","#B7C6CE","#94A39B","#DCE6EB"];for(let N=0;N<200;N++)u.fillStyle=z[Math.floor(i()*z.length)],u.beginPath(),u.ellipse(i()*256,i()*256,7+i()*10,5+i()*7,i()*Math.PI,0,Math.PI*2),u.fill();return Se(u,256,256,i,.06),be(nt,1,1)})(),b=(()=>{const[nt,u]=ge(256,256);u.fillStyle="#364A34",u.fillRect(0,0,256,256);const z=["#2B3D2A","#445C3E","#4F6946","#253524"];for(let N=0;N<240;N++)u.fillStyle=z[Math.floor(i()*z.length)],u.beginPath(),u.ellipse(i()*256,i()*256,5+i()*9,3+i()*5,i()*Math.PI,0,Math.PI*2),u.fill();return Se(u,256,256,i,.07),be(nt,1,1)})(),F=(()=>{const[nt,u]=ge(256,256);u.fillStyle="#4B5E52",u.fillRect(0,0,256,256);const z=["#DCE6EC","#EFF5F8","#3B4F42","#BACAD2"];for(let N=0;N<240;N++)u.fillStyle=z[Math.floor(i()*z.length)],u.beginPath(),u.ellipse(i()*256,i()*256,6+i()*10,4+i()*6,i()*Math.PI,0,Math.PI*2),u.fill();return Se(u,256,256,i,.06),be(nt,1,1)})(),Y=(()=>{const[nt,u]=ge(128,128);return u.fillStyle="#333438",u.fillRect(0,0,128,128),Se(u,128,128,i,.12),be(nt,1,1)})(),q=(()=>{const[nt,u]=ge(256,256);u.fillStyle="#4B3E35",u.fillRect(0,0,256,256);for(let z=0;z<8;z++){const N=z*32;for(let J=0;J<8;J++){const P=J*32+z%2*16-16,bt=(i()-.5)*18;u.fillStyle=`rgb(${78+bt}, ${64+bt*.8}, ${55+bt*.7})`,u.fillRect(P,N,30,30),u.strokeStyle="rgba(26, 20, 16, 0.52)",u.strokeRect(P,N,30,30)}}return Se(u,256,256,i,.08),be(nt,2,2)})(),st=(()=>{const[nt,u]=ge(256,256);return u.fillStyle="#E6EEF2",u.fillRect(0,0,256,256),Se(u,256,256,i,.06),be(nt,1,1)})(),at=(()=>{const[nt,u]=ge(128,128);return u.fillStyle="#B89468",u.fillRect(0,0,128,128),u.fillStyle="#9C7A52",u.fillRect(0,58,128,12),u.strokeStyle="rgba(66, 46, 24, 0.48)",u.lineWidth=3,u.strokeRect(2,2,124,124),Se(u,128,128,i,.1),be(nt,1,1)})(),rt=(()=>{const[nt,u]=ge(128,96);return u.fillStyle="#D9E4E8",u.fillRect(0,0,128,54),u.fillStyle="#849A5C",u.fillRect(0,54,128,42),u.fillStyle="#963C2E",u.fillRect(46,42,34,24),u.fillStyle="#4A3C32",u.beginPath(),u.moveTo(40,44),u.lineTo(63,26),u.lineTo(86,44),u.fill(),u.fillStyle="#F2E8D5",u.fillRect(58,50,8,8),Se(u,128,96,i,.08),be(nt,1,1,!0)})(),ut=(()=>{const[nt,u]=ge(128,128),z=u.createRadialGradient(64,64,6,64,64,58);z.addColorStop(0,"rgba(28, 18, 10, 0.52)"),z.addColorStop(.6,"rgba(28, 18, 10, 0.24)"),z.addColorStop(1,"rgba(28, 18, 10, 0)"),u.fillStyle=z,u.fillRect(0,0,128,128);const N=new Rs(nt);return N.colorSpace=Ve,N})(),tt=(()=>{const[nt,u]=ge(256,256);u.fillStyle="#8FA07F",u.fillRect(0,0,256,256),u.strokeStyle="#53432E",u.lineWidth=6,u.strokeRect(18,18,220,220),u.fillStyle="#D5B57B",u.fillRect(28,28,200,200),u.strokeStyle="#6E7F5E",u.lineWidth=4,u.strokeRect(36,36,184,184),u.strokeStyle="#4B3624",u.lineWidth=2.5,u.beginPath(),u.moveTo(128,198),u.quadraticCurveTo(116,140,128,72),u.stroke(),u.fillStyle="#5E784B";for(const[z,N,J]of[[104,154,-.6],[152,154,.6],[96,118,-.5],[160,118,.5]])u.save(),u.translate(z,N),u.rotate(J),u.beginPath(),u.ellipse(0,0,20,9,0,0,Math.PI*2),u.fill(),u.stroke(),u.restore();u.fillStyle="#B8543A";for(let z=0;z<6;z++){const N=z/6*Math.PI*2;u.beginPath(),u.arc(128+Math.cos(N)*16,86+Math.sin(N)*16,12,0,Math.PI*2),u.fill(),u.stroke()}return u.fillStyle="#E5B85B",u.beginPath(),u.arc(128,86,11,0,Math.PI*2),u.fill(),u.stroke(),u.fillStyle="#38312B",u.fillRect(4,52,30,10),u.fillRect(4,192,30,10),Se(u,256,256,i,.1),be(nt,1,1,!0)})(),Rt=(()=>{const[nt,u]=ge(256,256);u.fillStyle="#B6844E",u.fillRect(0,0,256,256);for(let z=0;z<5;z++){const N=z*51;u.fillStyle=z%2===0?"rgba(138, 92, 46, 0.25)":"rgba(232, 188, 130, 0.18)",u.fillRect(0,N,256,51),u.strokeStyle="rgba(54, 34, 18, 0.55)",u.lineWidth=2,u.beginPath(),u.moveTo(0,N),u.lineTo(256,N),u.stroke();for(let J=0;J<6;J++){u.strokeStyle="rgba(66, 42, 20, 0.22)",u.lineWidth=1.2,u.beginPath();const P=N+8+J*7;u.moveTo(0,P),u.bezierCurveTo(85,P+(i()-.5)*8,170,P+(i()-.5)*8,256,P),u.stroke()}}for(const[z,N,J]of[[68,84,24],[185,166,18],[142,58,14]])u.strokeStyle="rgba(58, 36, 18, 0.34)",u.lineWidth=3,u.beginPath(),u.arc(z,N,J,0,Math.PI*2),u.stroke();for(let z=0;z<18;z++){u.strokeStyle="rgba(48, 28, 14, 0.38)",u.lineWidth=1.2;const N=20+i()*210,J=15+i()*220;u.beginPath(),u.moveTo(N,J),u.lineTo(N+(i()-.5)*28,J+(i()-.5)*14),u.stroke()}return Se(u,256,256,i,.11),be(nt,1,1)})(),Ht=(()=>{const[nt,u]=ge(256,256);u.fillStyle="#332E2A",u.fillRect(0,0,256,256),u.strokeStyle="#534B44",u.lineWidth=5,u.strokeRect(14,14,228,228),u.strokeStyle="#201C19",u.lineWidth=3,u.strokeRect(22,22,212,212);for(let z=0;z<420;z++)u.fillStyle=i()>.5?"rgba(110, 96, 84, 0.16)":"rgba(16, 12, 10, 0.28)",u.fillRect(i()*256,i()*256,2+i()*4,2+i()*4);return u.strokeStyle="rgba(118, 106, 94, 0.42)",u.lineWidth=2.5,u.beginPath(),u.ellipse(128,128,56,36,0,0,Math.PI*2),u.stroke(),Se(u,256,256,i,.08),be(nt,1,1,!0)})(),Zt=(()=>{const[nt,u]=ge(256,160);u.fillStyle="#5B3A24",u.fillRect(0,0,256,160),u.strokeStyle="#2D1A0E",u.lineWidth=6,u.strokeRect(4,4,248,152),u.fillStyle="#D8C59E",u.fillRect(18,20,118,92),u.strokeStyle="rgba(92, 68, 42, 0.45)",u.lineWidth=2;for(let N=22;N<136;N+=6)u.beginPath(),u.moveTo(N,20),u.lineTo(N,112),u.stroke();for(let N=24;N<112;N+=6)u.beginPath(),u.moveTo(18,N),u.lineTo(136,N),u.stroke();const z=u.createLinearGradient(148,22,238,96);z.addColorStop(0,"#FFE394"),z.addColorStop(1,"#F2A83B"),u.fillStyle=z,u.fillRect(148,24,90,56),u.strokeStyle="#382212",u.lineWidth=3,u.strokeRect(148,24,90,56),u.strokeStyle="#4E2E14",u.lineWidth=1.5;for(let N=156;N<=230;N+=8)u.beginPath(),u.moveTo(N,48),u.lineTo(N,58),u.stroke();u.strokeStyle="#B83024",u.lineWidth=2.5,u.beginPath(),u.moveTo(192,26),u.lineTo(192,78),u.stroke();for(const N of[46,108,170,218])u.fillStyle="#C99A49",u.beginPath(),u.arc(N,134,11,0,Math.PI*2),u.fill(),u.strokeStyle="#3A2412",u.lineWidth=2,u.stroke();return Se(u,256,160,i,.06),be(nt,1,1,!0)})(),Mt=(()=>{const[nt,u]=ge(256,160);u.fillStyle="#5C7485",u.fillRect(0,0,256,160),u.strokeStyle="rgba(32, 42, 50, 0.45)",u.lineWidth=2;for(const z of[40,80,120])u.beginPath(),u.moveTo(0,z),u.lineTo(256,z),u.stroke();return u.strokeStyle="#D5BC88",u.lineWidth=3,u.strokeRect(16,16,224,128),u.fillStyle="#2B2622",u.fillRect(42,0,16,135),u.fillRect(198,0,16,135),u.beginPath(),u.arc(128,48,12,0,Math.PI*2),u.fill(),Se(u,256,160,i,.1),be(nt,1,1,!0)})(),jt=(()=>{const[nt,u]=ge(256,160);u.clearRect(0,0,256,160);const z=["#8F3B2E","#D5B57B","#5E7552","#4F697A","#C88D48","#E2D4B8","#8F3B2E","#5E7552"];for(let J=0;J<z.length;J++){const P=120-J*13,bt=72-J*7.8;if(P<=6||bt<=4)break;u.fillStyle=z[J],u.beginPath(),u.ellipse(128,80,P,bt,0,0,Math.PI*2),u.fill(),u.strokeStyle="rgba(54, 34, 18, 0.42)",u.lineWidth=2,u.setLineDash([5,3]),u.stroke(),u.setLineDash([])}const N=new Rs(nt);return N.colorSpace=Ve,N.needsUpdate=!0,N})(),V=(()=>{const[nt,u]=ge(128,128);u.fillStyle="#9C4B3B",u.fillRect(0,0,128,128),u.strokeStyle="rgba(242, 224, 198, 0.45)",u.lineWidth=2;for(let z=8;z<128;z+=16)for(let N=0;N<128;N+=16)u.beginPath(),u.moveTo(N,z),u.lineTo(N+8,z+6),u.lineTo(N+16,z),u.stroke();return Se(u,128,128,i,.08),be(nt,2,2)})(),vt=(()=>{const[nt,u]=ge(128,160);u.fillStyle="#5C3D24",u.fillRect(0,0,128,160),u.fillStyle="#F2E8D2",u.fillRect(14,14,100,132),u.strokeStyle="#9B8768",u.lineWidth=2,u.strokeRect(20,20,88,120),u.strokeStyle="#4B633C",u.lineWidth=2.5,u.beginPath(),u.moveTo(64,132),u.quadraticCurveTo(56,86,66,38),u.stroke(),u.fillStyle="#658050";for(const[z,N,J]of[[50,102,-.6],[76,94,.6],[48,72,-.5],[78,66,.5]])u.save(),u.translate(z,N),u.rotate(J),u.beginPath(),u.ellipse(0,0,12,5,0,0,Math.PI*2),u.fill(),u.restore();u.fillStyle="#C4503B";for(const[z,N]of[[66,38],[54,48],[76,50],[62,58]])u.beginPath(),u.arc(z,N,6,0,Math.PI*2),u.fill();return Se(u,128,160,i,.08),be(nt,1,1,!0)})(),Xt=(()=>{const[nt,u]=ge(256,256);u.fillStyle="#6E695E",u.fillRect(0,0,256,256);for(let z=0;z<8;z++){const N=z*32,J=z%2*20;for(let P=-1;P<7;P++){const bt=P*42+J,_t=110+Math.floor(i()*44);u.fillStyle=`rgb(${_t}, ${_t-4}, ${_t-10})`,u.beginPath(),u.roundRect(bt+2,N+2,38,28,6),u.fill(),u.strokeStyle="rgba(42, 36, 28, 0.55)",u.lineWidth=2,u.stroke(),i()>.65&&(u.fillStyle="rgba(92, 118, 62, 0.45)",u.beginPath(),u.arc(bt+12+i()*18,N+24,6+i()*6,0,Math.PI*2),u.fill())}}return Se(u,256,256,i,.1),be(nt,2,1)})(),It=(()=>{const[nt,u]=ge(64,64),z=u.createLinearGradient(0,0,0,64);z.addColorStop(0,"rgba(30, 18, 8, 0.42)"),z.addColorStop(.5,"rgba(30, 18, 8, 0.14)"),z.addColorStop(1,"rgba(30, 18, 8, 0)"),u.fillStyle=z,u.fillRect(0,0,64,64);const N=new Rs(nt);return N.colorSpace=Ve,N})(),oe=(()=>{const[nt,u]=ge(128,128),z=u.createRadialGradient(64,64,2,64,64,60);z.addColorStop(0,"rgba(255, 240, 195, 0.95)"),z.addColorStop(.35,"rgba(255, 192, 92, 0.45)"),z.addColorStop(1,"rgba(255, 160, 60, 0)"),u.fillStyle=z,u.fillRect(0,0,128,128);const N=new Rs(nt);return N.colorSpace=Ve,N})();return{faluRed:t,wornPlaster:e,cleanPlaster:n,dustyFloor:s,allmogeCupboard:r,bookshelfTex:o,kitchenWallpaper:a,bedroomWallpaper:l,workshopWall:c,entryWallpaper:h,pineFloor:d,summerTerrain:v,winterTerrain:g,stoneFoundation:p,ragRug:R,woodFurniture:A,darkWood:y,quilt:U,curtainCheck:T,birchBark:C,birchFoliage:I,snowFoliage:w,spruceFoliage:b,snowSpruce:F,castIron:Y,roofShingle:q,snowRoof:st,cardboard:at,cottageArt:rt,contactShadow:ut,allmogePanel:tt,workbenchTop:Rt,castIronRelief:Ht,radioFront:Zt,hallChestBlue:Mt,braidedRug:jt,knittedThrow:V,botanicalPrint:vt,mossyStone:Xt,aoStrip:It,glowHalo:oe}}class lo{constructor(t,e,n,s,r,o=.52){re(this,"group",new le);re(this,"mesh");re(this,"material");re(this,"shadowMesh");re(this,"shadowMat");re(this,"textures",new Map);re(this,"currentKey","");re(this,"frame",0);re(this,"accum",0);re(this,"flipX",!1);re(this,"playbackRate",1);re(this,"craftOnTop",!1);re(this,"seatSandwich",!1);re(this,"currentTint",new Yt(16777215));for(const[h,d]of Object.entries(e)){const f=t.load(d.url);f.colorSpace=Ve,f.wrapS=ti,f.wrapT=ti,f.minFilter=hn,f.magFilter=hn,f.generateMipmaps=!1;const m=.5/(d.frames*256);f.repeat.set(1/d.frames-m*2,1),f.offset.set(m,0),this.textures.set(h,{tex:f,def:d})}const a=new _n(s,s);a.translate(0,s*.43,0);const l=this.textures.get(n);this.currentKey=n,this.material=new Ue({map:l.tex,color:16777215,alphaTest:.35,transparent:!0,depthWrite:!0,side:En}),this.material.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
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
          }`)},this.material.customProgramCacheKey=()=>"hd2d-upright-foot-depth",this.mesh=new Dt(a,this.material),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.group.add(this.mesh);const c=new _n(o*2,o*1.38);c.rotateX(-Math.PI/2),this.shadowMat=new Ue({map:r,transparent:!0,depthWrite:!1,opacity:.82,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.shadowMesh=new Dt(c,this.shadowMat),this.shadowMesh.position.y=.014,this.group.add(this.shadowMesh)}setPlaybackRate(t){this.playbackRate=t}getAnim(){return this.currentKey}getFrame(){return this.frame}setAnim(t){if(this.currentKey===t)return;const e=this.textures.get(t);e&&(this.currentKey=t,this.frame=0,this.accum=0,this.material.map=e.tex,this.applyUV())}setCraftOnTop(t,e=15){this.craftOnTop===t&&(!t||this.mesh.renderOrder===e)||(this.craftOnTop=t,t?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!0,this.mesh.renderOrder=e):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setSeatSandwichMode(t,e=20){this.seatSandwich===t&&(!t||this.mesh.renderOrder===e)||(this.seatSandwich=t,t?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!1,this.mesh.renderOrder=e):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setDrawOnTop(t){this.setSeatSandwichMode(t)}getFlipX(){return this.flipX}setBodyVisible(t){this.mesh.visible=t}isBodyVisible(){return this.mesh.visible}setFlipX(t){this.flipX!==t&&(this.flipX=t,this.mesh.scale.x=t?-1:1)}setLighting(t,e,n){const s=Math.min(1,n*6);this.currentTint.lerp(t,s),this.material.color.copy(this.currentTint),this.shadowMat.opacity+=(e-this.shadowMat.opacity)*s}applyUV(){const t=this.textures.get(this.currentKey);if(!t)return;const e=t.def.frames,n=.5/(e*256);t.tex.repeat.set(1/e-n*2,1),t.tex.offset.set(this.frame/e+n,0)}update(t,e){const n=this.textures.get(this.currentKey);if(n){this.accum+=t*this.playbackRate;const s=1/n.def.fps;this.accum>=s&&(this.accum%=s,!(n.def.loop!==!1)&&this.frame>=n.def.frames-1?this.frame=n.def.frames-1:(this.frame=(this.frame+1)%n.def.frames,this.applyUV()))}this.mesh.quaternion.copy(e.quaternion)}}function Jd(i,t){i.setCraftOnTop(t)}const _1={craft_wood:{url:"./sprites/player-craft-wood-strip.webp",frames:4,fps:6.2},craft_electronics:{url:"./sprites/player-craft-electronics-strip.webp",frames:4,fps:5},craft_textile:{url:"./sprites/player-craft-textile-strip.webp",frames:4,fps:5.2},craft_items:{url:"./sprites/player-craft-items-strip.webp",frames:4,fps:5.4}},v1={ring:"#f2b53c",ringLight:"#ffe29a",inner:"#3a2a1c",portraitUrl:"",crop:{x:86,y:6,w:84,h:84},size:1.55},x1={ring:"#6f9a8c",ringLight:"#b9d6cb",inner:"#22302c",portraitUrl:"",crop:{x:82,y:6,w:88,h:88},size:1.38},Vi=256;class nf{constructor(t,e){re(this,"group",new le);re(this,"mesh");re(this,"material");re(this,"canvas");re(this,"ctx");re(this,"texture");re(this,"portrait",null);re(this,"facingLeft",!1);re(this,"drawnFacingLeft",null);re(this,"style");this.canvas=document.createElement("canvas"),this.canvas.width=Vi,this.canvas.height=Vi,this.ctx=this.canvas.getContext("2d"),this.texture=new Rs(this.canvas),this.texture.colorSpace=Ve,this.texture.minFilter=hn,this.texture.magFilter=hn,this.texture.generateMipmaps=!1,this.draw(e),t.load(e.portraitUrl,n=>{const s=n.image;s&&(this.portrait=s,this.drawnFacingLeft=null,this.draw(e))}),this.material=new Ue({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:En}),this.mesh=new Dt(new _n(e.size,e.size),this.material),this.mesh.renderOrder=60,this.mesh.frustumCulled=!1,this.group.add(this.mesh),this.group.visible=!1,this.style=e}setFacingLeft(t){this.facingLeft=t}placeAt(t,e,n){this.group.position.set(t,n+.12,e)}update(t){this.group.visible&&(this.drawnFacingLeft!==this.facingLeft&&this.draw(this.style),this.mesh.quaternion.copy(t.quaternion))}draw(t){const e=this.ctx,n=Vi/2,s=92;e.clearRect(0,0,Vi,Vi),e.save(),e.shadowColor="rgba(0,0,0,0.55)",e.shadowBlur=18,e.shadowOffsetY=8,e.beginPath(),e.arc(n,n,s,0,Math.PI*2),e.fillStyle="#1b140e",e.fill(),e.restore(),e.beginPath(),e.arc(n,n,s,0,Math.PI*2),e.fillStyle="#1d1610",e.fill();const r=e.createLinearGradient(0,n-s,0,n+s);r.addColorStop(0,t.ringLight),r.addColorStop(.55,t.ring),r.addColorStop(1,t.ring),e.beginPath(),e.arc(n,n,s-6,0,Math.PI*2),e.fillStyle=r,e.fill();const o=s-20;if(e.save(),e.beginPath(),e.arc(n,n,o,0,Math.PI*2),e.clip(),e.fillStyle=t.inner,e.fillRect(0,0,Vi,Vi),this.portrait){const{x:c,y:h,w:d,h:f}=t.crop,m=o*2;e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",this.facingLeft&&(e.translate(Vi,0),e.scale(-1,1)),e.drawImage(this.portrait,c,h,d,f,n-o,n-o+4,m,m)}e.restore(),e.beginPath(),e.arc(n,n,o+1.5,0,Math.PI*2),e.lineWidth=3,e.strokeStyle="rgba(20,14,9,0.85)",e.stroke();const a=this.facingLeft?-1:1,l=n+a*(s-12);e.beginPath(),e.moveTo(l+a*9,n),e.lineTo(l-a*6,n-11),e.lineTo(l-a*6,n+11),e.closePath(),e.fillStyle="#fff6df",e.fill(),e.lineWidth=3,e.strokeStyle="#1d1610",e.stroke(),this.drawnFacingLeft=this.facingLeft,this.texture.needsUpdate=!0}}const ah=10,sf=20,lh=30,rf=31,of=10,M1=15,af=18;function We(i){return Math.round(i*1e3)/1e3}function Uc(i){const t=[];let e=i;for(;e;)t.push(e),e=e.parent;for(let n=t.length-1;n>=0;n--)t[n].updateMatrix(),t[n].updateMatrixWorld(!0);return new Ar().setFromObject(i)}function lf(i){return{minX:We(i.min.x),maxX:We(i.max.x),minY:We(i.min.y),maxY:We(i.max.y),minZ:We(i.min.z),maxZ:We(i.max.z)}}function Er(i,t,e=t){for(const n of i)n.traverse(s=>{if(s instanceof Dt){const r=Array.isArray(s.material)?s.material[0]:s.material,o=!!(r&&r.transparent&&(!("alphaTest"in r)||r.alphaTest===0));s.renderOrder=o?e:t}else s instanceof Jc&&(s.renderOrder=e)})}function na(i){const t=Uc(i.seatMesh),e={x:We((t.min.x+t.max.x)*.5),z:We((t.min.z+t.max.z)*.5)},n=We(t.max.y),s=Math.max(.25,t.max.x-t.min.x);let r,o=null;i.tableMesh?(o=Uc(i.tableMesh),r={x:We((o.min.x+o.max.x)*.5),z:We((o.min.z+o.max.z)*.5)}):i.tableCenter?r={x:We(i.tableCenter.x),z:We(i.tableCenter.z)}:r={x:We(e.x+1),z:e.z};const a=r.x<e.x,l=a?-1:1,c=i.tuckFraction??.22;let h=s*c;if(o){const p=a?o.max.x:o.min.x,R=Math.abs(p-e.x);h=Math.min(h,Math.max(0,R-.26))}const d=We(l*h),f=i.defaultHipOffset??.44,m=i.zBias??.08,_={x:We(e.x+d),y:We(n-f),z:We(e.z+m)},v=i.backMeshes??[],g=i.tableTopMeshes??[];return Er(v,ah),Er(g,lh,rf),{kind:"seat",id:i.id,tier:i.tier??0,seatCenter:e,seatTopY:n,tableCenter:r,facingFlipX:a,tuckOffsetX:d,anchorPos:_,standPos:{x:e.x,z:e.z},faceTarget:{x:r.x,z:r.z},bounds:lf(t),backMeshes:v,tableTopMeshes:g}}function ar(i,t,e,n){if(Er(i.backMeshes,ah),Er(i.tableTopMeshes,lh,rf),t.setSeatSandwichMode(e,sf),!e)return;const s=i.facingFlipX?-1:1,r=(n==null?void 0:n.hipOffset)??.44,o=((n==null?void 0:n.extraTuckX)??0)*s,a=((n==null?void 0:n.backrestRevealX)??0)*s,l=(n==null?void 0:n.extraZ)??0;t.group.position.set(We(i.seatCenter.x+i.tuckOffsetX+o+a),We(i.seatTopY-r),We(i.anchorPos.z+l)),t.setFlipX(i.facingFlipX)}function ia(i){const t=Uc(i.worktopMesh),e={x:We((t.min.x+t.max.x)*.5),z:We((t.min.z+t.max.z)*.5)},n=We(t.max.y),s=i.standClearance??.62,r=i.lateralOffset??0;let o=e.x,a=e.z;switch(i.standSide){case"front":o=e.x+r,a=t.max.z+s;break;case"back":o=e.x+r,a=t.min.z-s;break;case"left":o=t.min.x-s,a=e.z+r;break;case"right":o=t.max.x+s,a=e.z+r;break}i.minStandZ!==void 0&&(a=Math.max(i.minStandZ,a)),i.maxStandZ!==void 0&&(a=Math.min(i.maxStandZ,a));const l={x:We(o),z:We(a)},c=e.x<l.x,h=i.activeRenderOrder??M1,d=i.backMeshes??[],f=i.frontMeshes??[];return Er(d,of),Er(f,af),{kind:"worktop",id:i.id,tier:i.tier??0,worktopCenter:e,worktopY:n,standSide:i.standSide,standPos:l,faceTarget:{x:e.x,z:e.z},facingFlipX:c,activeRenderOrder:h,bounds:lf(t),backMeshes:d,frontMeshes:f}}class y1{constructor(){re(this,"seats",new Map);re(this,"worktops",new Map);re(this,"seatCache",new Map);re(this,"worktopCache",new Map);re(this,"activeTierBySurface",new Map)}registerSeatSurface(t){const e=t.tier??0;let n=this.seats.get(t.id);n||(n=new Map,this.seats.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=na(t);return this.seatCache.set(`${t.id}:${e}`,s),s}registerWorktopSurface(t){const e=t.tier??0;let n=this.worktops.get(t.id);n||(n=new Map,this.worktops.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=ia(t);return this.worktopCache.set(`${t.id}:${e}`,s),s}setActiveTierForIds(t,e){for(const n of t){this.activeTierBySurface.set(n,e);const s=this.resolveSeatOpts(n,e);s&&this.seatCache.set(`${n}:${s.tier??0}`,na(s));const r=this.resolveWorktopOpts(n,e);r&&this.worktopCache.set(`${n}:${r.tier??0}`,ia(r))}}resolveSeatOpts(t,e){const n=this.seats.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;if(n.has(s))return n.get(s);const r=[...n.keys()].sort((a,l)=>a-l);let o=r[0];for(const a of r)a<=s&&(o=a);return n.get(o)}resolveWorktopOpts(t,e){const n=this.worktops.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;if(n.has(s))return n.get(s);const r=[...n.keys()].sort((a,l)=>a-l);let o=r[0];for(const a of r)a<=s&&(o=a);return n.get(o)}getSeat(t,e){const n=this.resolveSeatOpts(t,e);if(!n)return null;const s=`${t}:${n.tier??0}`;let r=this.seatCache.get(s);return r||(r=na(n),this.seatCache.set(s,r)),r}getWorktop(t,e){const n=this.resolveWorktopOpts(t,e);if(!n)return null;const s=`${t}:${n.tier??0}`;let r=this.worktopCache.get(s);return r||(r=ia(n),this.worktopCache.set(s,r)),r}refreshAll(){for(const t of this.seats.keys()){const e=this.resolveSeatOpts(t);e&&this.seatCache.set(`${t}:${e.tier??0}`,na(e))}for(const t of this.worktops.keys()){const e=this.resolveWorktopOpts(t);e&&this.worktopCache.set(`${t}:${e.tier??0}`,ia(e))}}getDebugSummary(){const t={};for(const e of this.seats.keys()){const n=this.getSeat(e);n&&(t[e]={kind:"seat",id:n.id,tier:n.tier,seatTopY:n.seatTopY,anchorPos:{...n.anchorPos},standPos:{...n.standPos},facingFlipX:n.facingFlipX,tuckOffsetX:n.tuckOffsetX,bounds:{...n.bounds},layerOrders:{back:ah,character:sf,front:lh}})}for(const e of this.worktops.keys()){const n=this.getWorktop(e);n&&(t[e]={kind:"worktop",id:n.id,tier:n.tier,worktopY:n.worktopY,anchorPos:{x:n.standPos.x,y:n.worktopY,z:n.standPos.z},standPos:{...n.standPos},facingFlipX:n.facingFlipX,standSide:n.standSide,bounds:{...n.bounds},layerOrders:{back:of,character:n.activeRenderOrder,front:af}})}return t}}const S1=new Qc({color:3876632,transparent:!0,opacity:.34});function Ot(i,t=16777215,e=.92,n=.02){return new ys({map:i??void 0,color:t,roughness:e,metalness:n})}function O(i,t,e,n,s=0,r=0,o=0,a=!0,l=!0,c=!0){const h=new Fs(i,t,e),d=new Dt(h,n);return d.position.set(s,r,o),d.castShadow=l,d.receiveShadow=c,a&&d.add(new k0(new Vu(h),S1)),d}function ht(i,t,e,n,s,r=0,o=0,a=0,l=!0){const c=new Dt(new Ca(i,t,e,n),s);return c.position.set(r,o,a),c.castShadow=l,c.receiveShadow=!0,c}function b1(i,t){const e=new le,n=[],s=[],r=[],o=[],a=[],l=[];let c=null,h=null;const d=[],f=[],m=[],_=[];let v=new Set,g=0,p=0;const R=[];let A=0;function y(x,B=1,M=1){const W=t.load(x);return W.colorSpace=Ve,W.wrapS=Ds,W.wrapT=Ds,W.repeat.set(B,M),W.anisotropy=4,W}function U(x,B,M,W,j,Z,pt,Pt=0){const ot=t.load(B);ot.colorSpace=Ve,ot.minFilter=hn,ot.magFilter=hn;const Q=new Dt(new _n(Z,pt),new ys({map:ot,alphaTest:.25,transparent:!0,roughness:.88,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2}));Q.position.set(M,W,j),Q.rotation.y=Pt,x.add(Q)}const T=y("./sprites/rooms/floor-base.webp",2.4,2.4),C=y("./sprites/rooms/floor-upgraded.webp",2.4,2.4),I=y("./sprites/rooms/wall-base.webp",1.4,1),w=y("./sprites/rooms/wall-t1.webp",1.4,1),b=y("./sprites/rooms/wall-kitchen-t2.webp",1.5,1),F=y("./sprites/rooms/wall-bedroom-t2.webp",1.6,1),Y=y("./sprites/rooms/wall-workshop-t2.webp",1.5,1),q=y("./sprites/rooms/wall-hall-t2.webp",1.3,1),st=y("./sprites/rooms/wall-exterior-falu.webp",2.2,1),at=t.load("./sprites/props/trasmatta.webp");at.colorSpace=Ve;const rt=new ys({map:at,alphaTest:.2,transparent:!1,roughness:.95,metalness:0}),ut=Ot(i.summerTerrain,16777215,.96,0),tt=Ot(i.stoneFoundation,16777215,.95,0),Rt=Ot(st,16777215,.92,0),Ht=Ot(null,15722197,.9,0),Zt=Ot(i.woodFurniture,14204569,.92,0),Mt=Ot(i.woodFurniture,16777215,.9,.02),jt=Ot(i.woodFurniture,12100488,.94,0),V=Ot(i.darkWood,16777215,.92,.02),vt=Ot(i.woodFurniture,10070411,.9,0),Xt=Ot(i.hallChestBlue,16777215,.9,0),It=Ot(i.allmogePanel,16777215,.88,.02),oe=Ot(i.workbenchTop,16777215,.9,.02),nt=Ot(i.castIronRelief,16777215,.82,.12);Ot(i.radioFront,16777215,.82,.04);const u=Ot(i.knittedThrow,16777215,.96,0),z=Ot(i.botanicalPrint,16777215,.88,0),N=Ot(i.mossyStone,16777215,.95,0),J=new ys({map:i.braidedRug,alphaTest:.15,transparent:!0,roughness:.95}),P=new Ue({map:i.aoStrip,transparent:!0,depthWrite:!1,opacity:.85});function bt(x,B,M,W,j,Z,pt=.56){const Pt=new Dt(new _n(j*2,Z*2),new Ue({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:pt}));Pt.rotation.x=-Math.PI/2,Pt.position.set(B,M+.01,W),x.add(Pt)}function _t(x,B,M,W,j,Z,pt,Pt=!1,ot){const Q=Pt?.3:.42,mt=new Ue({color:Pt?13946308:16446955,transparent:!0,opacity:Q,depthWrite:!1});for(let Ft=0;Ft<j;Ft++){const te=new Dt(new en(Z*(.75+Ft*.12),8,6),mt.clone());te.position.set(B,M,W),x.add(te),l.push({mesh:te,baseX:B,baseY:M,baseZ:W,phase:Ft*(1/j),speed:Pt?.24:.38,maxRise:pt,baseOpacity:Q,tag:ot})}}function $t(x,B,M,W,j=1.6){const Z=new Jc(new Kc({map:i.glowHalo,transparent:!0,blending:ga,depthWrite:!1,opacity:0}));Z.position.set(B,M,W),Z.scale.set(j,j,1),x.add(Z),R.push(Z)}const Tt=Ot(i.woodFurniture,13806702,.9,0),Vt=Ot(i.castIron,16777215,.84,.1),Wt=Ot(i.castIron,9341830,.92,.06),L=Ot(i.quilt,16777215,.94,0),S=Ot(i.curtainCheck,16777215,.92,0),X=Ot(i.birchBark,16777215,.92,0),lt=Ot(i.birchFoliage,16777215,.94,0),ft=Ot(i.spruceFoliage,16777215,.94,0),it=Ot(i.roofShingle,16777215,.93,0),qt=Ot(null,12086587,.68,.18),Et=Ot(null,9344668,.72,.18),wt=Ot(null,13212748,.62,.22),ue=Ot(null,15919576,.94,0),yt=Ot(null,9209724,.96,0),Nt=Ot(null,7570532,.95,0),ne=Ot(null,11952190,.88,.02),ie=Ot(null,4549501,.45,.12),kt=Ot(null,10369582,.84,.08),Me=new ys({color:8825018,roughness:.45,metalness:.04,transparent:!0,opacity:.82}),he=Ot(I,16777215,.94,0),ye=Ot(I,16777215,.94,0),k=Ot(I,16777215,.94,0),At=Ot(I,16777215,.94,0),et=Ot(T,16777215,.94,0),ct=Ot(T,16777215,.94,0),zt=Ot(T,16777215,.94,0),Lt=new Dt(new _n(68,58),ut);Lt.rotation.x=-Math.PI/2,Lt.receiveShadow=!0,Lt.userData.walkable=!0,e.add(Lt),n.push(Lt);const fe=t.load("./sprites/horizon-summer.webp");fe.colorSpace=Ve;const Xe=t.load("./sprites/horizon-winter.webp");Xe.colorSpace=Ve;const je=new Ue({map:fe,fog:!1,color:16777215}),Ae=new Dt(new _n(88,34),je);Ae.position.set(0,5.2,-24.5),Ae.rotation.x=.16,e.add(Ae);const vn=Ot(null,7307854,.96,0),Nn=new Dt(new en(18,20,12),vn);Nn.scale.set(2,.26,.9),Nn.position.set(-19,-1.5,-20),e.add(Nn);const Os=new Dt(new en(20,20,12),vn);Os.scale.set(2.1,.25,.95),Os.position.set(0,-1.7,-21.5),e.add(Os);const zs=new Dt(new en(19,20,12),vn);zs.scale.set(2,.27,.9),zs.position.set(19,-1.5,-20.5),e.add(zs);const dt=.28;e.add(O(13.3,dt,6.7,tt,0,dt/2,-1,!0,!0,!0));function rs(x,B,M,W,j){const Z=new Dt(new _n(x,B),j);Z.rotation.x=-Math.PI/2,Z.position.set(M,dt+.005,W),Z.receiveShadow=!0,Z.userData.walkable=!0,e.add(Z),n.push(Z)}rs(6,6.3,-3.5,-1,et),rs(7,3.6,3,-2.4,ct),rs(7,2.8,3,.8,zt);function fi(x,B,M,W=0){const j=new Dt(new _n(x,.48),P);j.rotation.x=-Math.PI/2,j.rotation.z=W,j.position.set(B,dt+.012,M),e.add(j)}fi(12.8,0,-3.86,0),fi(6,-6.16,-1,Math.PI/2),fi(6,6.16,-1,-Math.PI/2),fi(12.6,0,1.88,Math.PI),fi(5.6,-.78,-.9,-Math.PI/2),fi(5.6,-.22,-.9,Math.PI/2),e.add(O(1.5,.14,.55,V,2.9,.07,2.65)),e.add(O(1.4,.24,.35,Mt,2.9,.12,2.38)),e.add(O(.55,.14,1.5,V,-6.95,.07,-.8)),e.add(O(.35,.24,1.4,Mt,-6.68,.12,-.8));const xn=.22;function Cn(x,B,M,W,j,Z,pt){const ot=O(x,B,M,[Z==="east"?Rt:pt,Z==="west"?Rt:pt,Zt,V,Z==="south"?Rt:pt,Z==="north"?Rt:pt],W,dt+B/2,j,!0,!0,!0);Z==="south"&&(ot.renderOrder=25,ot.traverse(Q=>{Q.renderOrder=25})),e.add(ot)}function os(x,B,M,W,j,Z,pt,Pt,ot){e.add(O(x,B,M,[Z,pt,Zt,V,Pt,ot],W,dt+B/2,j,!0,!0,!0))}Cn(6,2.48,xn,-3.5,-4.2,"north",he),Cn(7,2.48,xn,3,-4.2,"north",ye),Cn(xn,2.28,2.6,-6.5,-2.9,"west",he),Cn(xn,2.28,2.2,-6.5,1.1,"west",he),Cn(xn,2.28,3.6,6.5,-2.4,"east",ye),Cn(xn,2.28,2.8,6.5,.8,"east",k),Cn(6,.94,xn,-3.5,2.2,"south",he),Cn(2.7,.94,xn,.85,2.2,"south",At),Cn(2.9,.94,xn,5.05,2.2,"south",k);for(const[x,B,M]of[[-6.56,-4.26,2.54],[6.56,-4.26,2.54],[-6.56,2.26,1.02],[6.56,2.26,1.02]])e.add(O(.18,M,.18,Ht,x,dt+M/2,B));for(const[x,B]of[[2.2,2.2],[3.6,2.2]]){const M=O(.14,1.04,.28,Ht,x,dt+.52,B);M.renderOrder=25,M.traverse(W=>{W.renderOrder=25}),e.add(M)}os(xn,2.15,1.8,-.5,-3.3,ye,he,ye,ye),os(xn,1.95,3,-.5,.7,At,he,At,At),e.add(O(.26,2.1,.1,V,-.5,dt+1.05,-2.4)),e.add(O(.26,1.96,.1,V,-.5,dt+.98,-.8)),os(2.1,1.85,xn,.55,-.6,At,At,At,ye),os(3.3,1.85,xn,4.85,-.6,k,k,k,ye),e.add(O(.1,1.86,.26,V,1.6,dt+.93,-.6)),e.add(O(.1,1.86,.26,V,3.2,dt+.93,-.6));function pi(x,B,M=1){const W=new le;W.position.set(x,0,B),W.add(ht(.13*M,.2*M,3.5*M,8,X,0,1.75*M,0));const j=[[0,3.6*M,0,1.4*M],[-.78*M,3.15*M,.42*M,1.05*M],[.75*M,3.2*M,-.35*M,1.1*M],[.15*M,4.35*M,.15*M,.92*M]];for(const[Z,pt,Pt,ot]of j){const Q=new Dt(new oi(ot,1),lt);Q.position.set(Z,pt,Pt),Q.scale.set(1.08,.84,1.02),Q.castShadow=!0,W.add(Q)}o.push({group:W,phase:x*.7+B*.5}),e.add(W)}function as(x,B,M=1){const W=new le;W.position.set(x,0,B),W.add(ht(.12*M,.2*M,1.2*M,7,V,0,.6*M,0));const j=[[1.45*M,1.7*M,1.55*M],[1.15*M,1.55*M,2.55*M],[.82*M,1.35*M,3.45*M],[.48*M,1.05*M,4.18*M]];for(const[Z,pt,Pt]of j){const ot=new Dt(new qi(Z,pt,8),ft);ot.position.y=Pt,ot.castShadow=!0,W.add(ot)}o.push({group:W,phase:x*.5+B*.8}),e.add(W)}pi(-10.5,-9,1.15),pi(10.2,-8.5,1.08),pi(-12.2,6.2,.98),pi(13.2,3.4,.96),as(-14.5,-13.5,1.25),as(-6.2,-13.8,1.15),as(5.6,-14.2,1.2),as(14.8,-12.8,1.28);function ls(x,B,M,W){const j=M-x,Z=W-B,pt=Math.hypot(j,Z),Pt=Math.atan2(j,Z),ot=new le;ot.position.set((x+M)/2,0,(B+W)/2),ot.rotation.y=Pt;const Q=Math.max(2,Math.round(pt/2.2)+1);for(let mt=0;mt<Q;mt++){const Ft=-pt/2+pt*mt/(Q-1);ot.add(O(.11,.95,.11,V,0,.475,Ft))}ot.add(O(.06,.08,pt,Mt,.05,.72,0)),ot.add(O(.06,.08,pt,Mt,.05,.38,0)),e.add(ot)}ls(-13,8.8,-2,8.8),ls(3.8,8.8,13.5,8.8),ls(-13,-7.8,-13,8.8),ls(13.5,-7.8,13.5,8.8);const cs=t.load("./sprites/chickens-sheet.webp");cs.colorSpace=Ve,cs.minFilter=hn,cs.magFilter=hn,cs.generateMipmaps=!1;function mi(x,B,M,W,j=!1,Z=.88){const pt=cs.clone();pt.needsUpdate=!0,pt.repeat.set(.25,1),pt.offset.set(W%4*.25,0),j&&(pt.repeat.x=-.25,pt.offset.x=(W%4+1)*.25);const Pt=new le;Pt.position.set(B,0,M);const ot=new _n(.76*Z,.76*Z);ot.translate(0,.35*Z,0);const Q=new Dt(ot,new ys({map:pt,alphaTest:.35,transparent:!0,depthWrite:!0,side:En,roughness:.92}));Pt.add(Q);const mt=new _n(.56*Z,.38*Z);mt.rotateX(-Math.PI/2);const Ft=new Dt(mt,new Ue({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:.7}));Ft.position.y=.015,Pt.add(Ft),x.add(Pt),r.push({mesh:Q,baseY:0,phase:W*1.7+B})}const Mn={kitchen:[new le,new le,new le],workshop:[new le,new le,new le],bedroom:[new le,new le,new le],yard:[new le,new le,new le]};for(const x of Object.keys(Mn))for(const B of Mn[x])e.add(B);const hs=[],ds=[],mo=[],E=[],H=[],$=[],K=[],G=[];function gt(x,B,M,W,j,Z,pt,Pt,ot,Q,mt){const Ft=new Rm(j,0,pt,1.6);Ft.position.set(B,M,W),x.add(Ft),s.push({light:Ft,baseIntensity:Z,flicker:Pt,zone:ot,minTier:Q,glowMesh:mt})}const xt=new y1,Ct=new le,Gt=new le,Kt=new le;function ae(x,B,M,W,j=0,Z=!1){const pt=new le;pt.position.set(B,M,W),pt.rotation.y=j;const Pt=Z?jt:Mt,ot=[],Q=O(.46,.055,.44,Pt,0,.44,0);pt.add(Q);for(const[pe,Pe]of[[-.17,-.16],[.17,-.16],[-.17,.16],[.17,.16]]){const tn=ht(.024,.018,.44,7,V,pe,.22,Pe);pt.add(tn),Pe<0&&ot.push(tn)}const mt=ht(.014,.014,.34,6,V,0,.16,-.16);pt.add(mt),ot.push(mt);const Ft=ht(.014,.014,.32,6,V,-.17,.16,0);Ft.rotation.x=Math.PI/2,pt.add(Ft);const te=ht(.014,.014,.32,6,V,.17,.16,0);te.rotation.x=Math.PI/2,pt.add(te);for(const pe of[-.18,.18]){const Pe=ht(.022,.024,.54,7,V,pe,.7,-.19);Pe.rotation.x=-.1,pt.add(Pe),ot.push(Pe)}const se=O(.44,.08,.045,Pt,0,.94,-.22);se.rotation.x=-.1,pt.add(se),ot.push(se);for(const pe of[-.09,0,.09]){const Pe=ht(.012,.012,.46,6,Pt,pe,.68,-.19);Pe.rotation.x=-.1,pt.add(Pe),ot.push(Pe)}return x.add(pt),{group:pt,seatMesh:Q,backMeshes:ot}}function Jt(x,B){const M=new le;M.position.set(-4.65,dt,-3.45);const W=B===0?Wt:nt;bt(M,0,0,.05,.95,.68,.58),M.add(O(1.56,.05,1.08,tt,0,.025,.02));for(const[qe,ln]of[[-.56,-.34],[.56,-.34],[-.56,.34],[.56,.34]]){const Fi=ht(.055,.036,.24,7,W,qe,.14,ln);Fi.rotation.z=qe<0?.14:-.14,M.add(Fi)}M.add(O(1.24,.08,.82,W,0,.25,0));const j=O(1.18,.56,.78,W,0,.56,0);j.userData.station="stove",hs.push(j),M.add(j);const Z=O(1.3,.07,.88,W,0,.87,0);Z.userData.station="stove",hs.push(Z),M.add(Z),M.add(O(.42,.34,.04,W,.26,.56,.4)),M.add(O(.04,.12,.05,B===2?wt:W,.09,.56,.42,!1)),M.add(O(.38,.24,.04,W,-.26,.62,.4)),M.add(O(.36,.12,.04,W,-.26,.4,.4));for(const[qe,ln,Fi]of[[-.28,.04,.18],[.24,-.04,.15]])M.add(ht(Fi,Fi+.015,.02,14,W,qe,.915,ln,!1));const pt=B===0?1.15:1.78,Pt=ht(.085,.095,pt,12,W,-.36,.9+pt/2,-.22),ot=ht(.13,.13,.05,12,B===2?wt:W,-.36,.93,-.22,!1);M.add(Pt),M.add(ot);const Q=[Pt,ot],mt=B===0?13124630:B===1?15232040:16749629,Ft=new Ue({color:mt});B===0&&(c=Ft),B===1&&(h=Ft);const te=O(.28,.15,.03,Ft,-.26,.62,.425,!1,!1,!1);M.add(te);for(const qe of[-.33,-.26,-.19])M.add(O(.018,.16,.035,W,qe,.62,.435,!1,!1,!1));if(gt(x,-4.65,dt+.85,-2.75,B===0?16738342:B===1?16743984:16749115,B===0?1.65:B===1?2.85:4.4,B===0?4.8:B===1?6.5:8.4,B===0?.24:B===1?.34:.44,"kitchen",B,te),B===0&&(_t(M,-.36,2.06,-.22,4,.08,1.15,!0,"base-stove"),_t(M,-.26,.96,.12,3,.048,.58,!0,"base-stove")),B>=1){const qe=B===2?qt:Et,ln=new Dt(new en(.16,12,10),qe);ln.scale.set(1,.78,1),ln.position.set(-.26,1.03,.04),ln.castShadow=!0,ln.userData.station="stove",hs.push(ln),d.push({mesh:ln,baseY:1.03}),M.add(ln),M.add(ht(.05,.08,.05,10,qe,-.26,1.15,.04,!1));const Fi=new Dt(new en(.025,8,6),V);Fi.position.set(-.26,1.19,.04),M.add(Fi);const Dh=ht(.018,.03,.16,8,qe,-.1,1.08,.04,!1);Dh.rotation.z=-.85,M.add(Dh);const Ih=new Dt(new Wn(.14,.015,6,14,Math.PI),V);Ih.position.set(-.26,1.1,.04),M.add(Ih),B===1?(_t(M,-.34,2.66,-.22,4,.08,1.25,!0,"t1-stove"),_t(M,-.16,1.06,.08,3,.05,.65,!0,"t1-stove")):_t(M,-.1,1.18,.04,4,.065,.95,!1,"t2-stove");const Uh=B===2?.92:-.92;M.add(O(.46,.3,.42,B===2?Mt:V,Uh,.15,.05));for(const[ip,sp]of[[-.1,.32],[.02,.33],[.12,.31],[-.04,.39],[.07,.38]]){const Nh=ht(.045,.048,.36,8,X,Uh+ip,sp,.05);Nh.rotation.x=Math.PI/2,M.add(Nh)}}const se=.22,pe=.12,Pe=ht(.165,.145,.17,14,Vt,se,1.005,pe);Pe.userData.station="stove",hs.push(Pe),M.add(Pe),M.add(ht(.176,.17,.024,14,Vt,se,1.088,pe,!1));for(const qe of[-.175,.175])M.add(O(.055,.024,.045,Vt,se+qe,1.05,pe,!1));const tn=Ot(null,13134374,.42,.05);M.add(ht(.145,.145,.016,12,tn,se,1.082,pe,!1));const fn=Ot(null,15242298,.65,0),Gs=Ot(null,5211194,.75,0);for(const[qe,ln]of[[-.04,.03],[.05,-.02],[-.01,-.05]])M.add(ht(.022,.022,.014,7,fn,se+qe,1.092,pe+ln,!1));for(const[qe,ln]of[[.03,.04],[-.05,-.02]])M.add(O(.032,.012,.02,Gs,se+qe,1.093,pe+ln,!1));if(_t(M,se,1.13,pe,4,.055,.78,!1,"stove-pot"),B===2){const qe=ht(.014,.014,1.24,8,wt,0,.85,.48,!1);qe.rotation.z=Math.PI/2,M.add(qe),M.add(ht(.14,.125,.045,14,Vt,-.02,.932,-.22));const ln=O(.22,.024,.038,Vt,.17,.95,-.25,!1);ln.rotation.y=.22,M.add(ln),M.add(O(.22,.28,.025,S,.34,.72,.5,!1)),$t(M,-.26,.62,.48,1.35)}x.add(M),xt.registerWorktopSurface({id:"stove",tier:B,worktopMesh:Z,backMeshes:Q,standSide:"front",standClearance:.14,lateralOffset:.64})}function xe(x,B){const M=new le;M.position.set(-2.15,dt,-3.55);let W;const j=[];if(B===0){for(const[se,pe]of[[-.78,-.28],[.78,-.28],[-.78,.28],[.78,.28]])M.add(O(.08,.12,.08,V,se,.06,pe));M.add(O(1.75,.72,.68,jt,0,.48,0));const mt=O(1.84,.07,.74,V,0,.86,0);mt.userData.station="counter",ds.push(mt),M.add(mt),W=mt,M.add(O(.68,.56,.03,jt,-.42,.48,.35));const Ft=O(.68,.56,.03,jt,.46,.48,.4);Ft.rotation.y=.22,M.add(Ft);const te=new ys({color:8825018,roughness:.45,metalness:.04});M.add(ht(.07,.07,.18,10,te,.68,.98,-.18,!1))}else if(B===1){for(const[te,se]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])M.add(O(.09,.12,.09,V,te,.06,se));M.add(O(1.9,.74,.72,Mt,0,.49,0));const mt=O(2,.075,.78,V,0,.88,0);mt.userData.station="counter",ds.push(mt),M.add(mt),W=mt;for(const te of[-.58,0,.58]){M.add(O(.52,.56,.03,Mt,te,.49,.37));const se=new Dt(new en(.025,8,6),Vt);se.position.set(te+.16,.52,.4),M.add(se)}M.add(O(.46,.035,.3,jt,-.4,.935,.05)),M.add(ht(.08,.12,.28,12,ue,.58,1.05,-.05));const Ft=new Dt(new Wn(.07,.014,6,10,Math.PI),ue);Ft.position.set(.68,1.06,-.05),Ft.rotation.z=-Math.PI/2,M.add(Ft)}else{for(const[se,pe]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])M.add(ht(.06,.04,.14,8,V,se,.07,pe));M.add(O(1.9,.78,.72,vt,0,.52,0));const mt=O(2.02,.08,.78,Mt,0,.93,0);mt.userData.station="counter",ds.push(mt),M.add(mt),W=mt,bt(M,0,0,.02,1.12,.5,.52);for(const se of[-.52,.52]){M.add(O(.76,.58,.035,It,se,.52,.37));const pe=new Dt(new en(.03,8,6),wt);pe.position.set(se>0?.22:-.22,.55,.41),M.add(pe)}const Ft=O(1.84,1.12,.06,vt,0,1.52,-.3);M.add(Ft),j.push(Ft),M.add(O(.08,1.12,.36,vt,-.88,1.52,-.15)),M.add(O(.08,1.12,.36,vt,.88,1.52,-.15)),M.add(O(1.76,.05,.34,Mt,0,1.38,-.15)),M.add(O(1.76,.05,.34,Mt,0,1.76,-.15)),M.add(O(2.02,.12,.44,vt,0,2.1,-.15)),M.add(O(2.08,.05,.48,Tt,0,2.18,-.15));for(const se of[-.58,-.2,.18,.56]){const pe=ht(.14,.14,.025,14,ue,se,1.92,-.24,!1);pe.rotation.x=Math.PI/2-.15,M.add(pe);const Pe=ht(.09,.09,.028,12,ie,se,1.92,-.235,!1);Pe.rotation.x=Math.PI/2-.15,M.add(Pe)}[12143160,14194232,7048022,12143160,13139250].forEach((se,pe)=>{const Pe=-.64+pe*.31;M.add(ht(.065,.068,.16,10,Ot(null,se,.4,.05),Pe,1.49,-.12,!1)),M.add(ht(.055,.055,.03,10,ue,Pe,1.58,-.12,!1))}),M.add(ht(.12,.11,.15,12,qt,-.58,1.04,.05)),M.add(ht(.13,.08,.1,12,ne,.45,1.02,.08))}const Z=B===0?.905:.935,pt=O(.46,.03,.3,Mt,-.05,Z,.12);pt.userData.station="counter",ds.push(pt),M.add(pt);const Pt=Ot(null,14511656,.88,0),ot=Ot(null,5210683,.9,0);for(const[mt,Ft]of[[-.14,.1],[-.08,.15],[-.02,.09]])M.add(ht(.028,.028,.022,8,Pt,mt,Z+.026,Ft,!1));for(const[mt,Ft]of[[.05,.14],[.1,.1]])M.add(O(.06,.018,.03,ot,mt,Z+.024,Ft,!1));const Q=O(.24,.022,.045,Et,.02,Z+.035,.12,!1);Q.rotation.y=.25,f.push({mesh:Q,baseY:Z+.035}),M.add(Q),x.add(M),xt.registerWorktopSurface({id:"counter",tier:B,worktopMesh:W,backMeshes:[...j,pt,Q],standSide:"front",standClearance:.16,lateralOffset:-.38})}const Re=[],Ze=[],Ye=[],Ee=[],Qt=[];function Qe(x,B){const M=new le;M.position.set(-3.35,dt,.78);const W=B===0?jt:Mt,j=B===0?1.48:1.66,Z=B===0?.84:.98;for(const[pe,Pe]of[[-j/2+.11,-Z/2+.1],[j/2-.11,-Z/2+.1],[-j/2+.11,Z/2-.1],[j/2-.11,Z/2-.1]])M.add(ht(.044,.03,.7,8,V,pe,.35,Pe));M.add(O(j-.2,.09,Z-.2,V,0,.65,0,!1)),bt(M,0,0,0,j*.56,Z*.58,.45);const pt=O(j,.075,Z,W,0,.72,0);pt.userData.station="table_serve",mo.push(pt),M.add(pt);const Pt=ae(x,-4.46,dt,.78,Math.PI/2,B===0),ot=ae(x,-4.53,dt,.81,Math.PI/2-.12,B===0);ot.group.visible=!1,Re.push(Pt.group),Ze.push(ot.group);const Q=ae(x,-2.24,dt,.78,-Math.PI/2,B===0),mt=ae(x,-2.17,dt,.81,-Math.PI/2+.12,B===0);if(mt.group.visible=!1,Ye.push(Q.group),Ee.push(mt.group),B>=1){const pe=new Dt(new _n(2.55,1.55),rt);pe.rotation.x=-Math.PI/2,pe.position.set(.05,.018,-.72),M.add(pe)}const Ft=M.children.length;if(B===2){M.add(O(.56,.015,Z+.04,S,0,.765,0,!1)),M.add(O(.56,.18,.015,S,0,.67,Z/2+.015,!1)),M.add(O(.56,.18,.015,S,0,.67,-Z/2-.015,!1)),M.add(ht(.07,.105,.22,12,ie,.16,.87,-.05));const pe=new Dt(new en(.02,8,6),Vt);pe.position.set(.16,.99,-.05),M.add(pe);const Pe=ht(.014,.024,.12,8,ie,.27,.91,-.05,!1);Pe.rotation.z=-.8,M.add(Pe);const tn=new Dt(new Wn(.06,.012,6,10,Math.PI),Vt);tn.position.set(.07,.88,-.05),tn.rotation.z=Math.PI/2,M.add(tn),M.add(O(.38,.025,.24,jt,-.26,.775,.06));const fn=new Dt(new en(.13,10,8),Ot(null,12221506,.92,0));fn.scale.set(1.35,.65,.88),fn.position.set(-.26,.84,.06),fn.castShadow=!0,M.add(fn),M.add(ht(.085,.055,.06,12,ue,.44,.79,.16,!1)),M.add(ht(.085,.055,.06,12,ue,-.54,.79,-.14,!1)),M.add(O(.16,.05,.11,Tt,.1,.79,.24,!1)),M.add(O(.24,.015,.03,Et,-.04,.775,.18,!1)),M.add(ht(.042,.038,.08,10,ie,.56,.8,-.08,!1)),M.add(ht(.042,.038,.08,10,ne,-.58,.8,.14,!1))}x.add(M);const te=B===2?M.children.slice(Ft):[],se=[pt,...te,Ct];xt.registerSeatSurface({id:"table_seat_left",tier:B,seatMesh:ot.seatMesh,backMeshes:ot.backMeshes,tableTopMeshes:se,tableMesh:pt,tuckFraction:.24,defaultHipOffset:.465,zBias:.14}),xt.registerSeatSurface({id:"table_seat_right",tier:B,seatMesh:mt.seatMesh,backMeshes:mt.backMeshes,tableTopMeshes:se,tableMesh:pt,tuckFraction:.24,defaultHipOffset:.465,zBias:.14})}function Te(x,B){const M=new le;M.position.set(5.35,dt,.8);let W;if(B===0){for(const pt of[-.62,.62]){const Pt=O(.08,.78,.08,jt,-.28,.38,pt);Pt.rotation.z=-.16,M.add(Pt);const ot=O(.08,.78,.08,jt,.28,.38,pt);ot.rotation.z=.16,M.add(ot)}const j=O(.92,.08,1.78,jt,0,.76,0);j.userData.station="workbench",E.push(j),M.add(j),W=j;const Z=O(.06,1.15,.24,Mt,-.58,.52,-.35);Z.rotation.z=.32,M.add(Z),M.add(O(.48,.24,.26,kt,-.35,.12,.55)),M.add(O(.22,.04,.03,Vt,-.35,.26,.55,!1))}else{for(const[ot,Q]of[[-.4,-.82],[.4,-.82],[-.4,.82],[.4,.82]])M.add(O(.1,.82,.1,V,ot,.41,Q));M.add(O(.84,.06,1.66,Mt,0,.22,0)),bt(M,0,0,0,.68,1.12,.52);const j=O(1.06,.1,2.02,oe,0,.84,0);j.userData.station="workbench",E.push(j),M.add(j),W=j,M.add(O(.18,.16,.28,Vt,-.56,.79,.58));const Z=ht(.016,.016,.28,8,Vt,-.68,.79,.58,!1);Z.rotation.x=Math.PI/2,M.add(Z);const pt=new le;pt.add(O(.12,.02,.55,Et,-.15,.9,-.25,!1)),pt.add(O(.1,.05,.14,V,-.15,.91,-.54));const Pt=ht(.018,.018,.28,6,Mt,.12,.91,.35,!1);if(Pt.rotation.z=Math.PI/2,pt.add(Pt),pt.add(O(.09,.09,.14,V,.26,.92,.35)),M.add(pt),Qt.push(pt),B===1){const ot=ht(.07,.07,.18,10,new Ue({color:16762990}),.22,1,-.72,!1);M.add(ot),M.add(ht(.09,.11,.04,10,wt,.22,.91,-.72,!1)),M.add(ht(.04,.11,.06,10,wt,.22,1.11,-.72,!1)),$t(M,.22,1.02,-.72,1.05),gt(x,5.1,dt+1.25,.15,16757076,3.2,6.8,.2,"workshop",1,ot),M.add(O(.32,.18,.36,Tt,.06,.98,.08)),M.add(O(.28,.04,.32,jt,.06,1.08,.08,!1)),M.add(ht(.055,.06,.11,10,kt,-.22,.94,.44,!1));for(const[mt,Ft,te]of[[-.82,.42,.4],[-.94,-.14,1.2],[-.76,.84,2.1],[-1.1,.26,.8]]){const se=new Dt(new Wn(.042,.013,5,8,Math.PI*1.4),jt);se.rotation.x=Math.PI/2,se.rotation.z=te,se.position.set(mt,.018,Ft),M.add(se)}const Q=O(.92,.02,1.56,Nt,-.95,.012,.12,!1,!0);M.add(Q),M.add(O(.4,.1,1.15,jt,.08,.3,-.05));for(let mt=0;mt<3;mt++){const Ft=O(.06,1.08,.22,Mt,6.02+mt*.1,dt+.52,1.9);Ft.rotation.x=-.22,x.add(Ft)}x.add(O(.06,.84,1.62,V,6.35,dt+1.46,.8)),x.add(O(.07,.72,1.48,jt,6.33,dt+1.46,.8,!1));for(let mt=0;mt<4;mt++){const Ft=.28+mt*.34;x.add(O(.04,.36,.06,Vt,6.27,dt+1.46,Ft,!1)),x.add(O(.05,.11,.13,Mt,6.27,dt+1.62,Ft,!1))}}else{const ot=new le;ot.position.set(.05,.89,.08),ot.rotation.y=-.35,ot.add(O(.28,.28,.26,Tt,0,.14,0));const Q=O(.24,.03,.34,V,-.09,.32,0);Q.rotation.z=.6,ot.add(Q);const mt=O(.24,.03,.34,V,.09,.32,0);mt.rotation.z=-.6,ot.add(mt);const Ft=ht(.045,.045,.03,10,Vt,-.14,.16,0,!1);Ft.rotation.z=Math.PI/2,ot.add(Ft),M.add(ot),M.add(ht(.09,.11,.04,10,wt,.26,.91,-.72));const te=ht(.018,.018,.42,8,wt,.26,1.11,-.72);te.rotation.z=.22,M.add(te);const se=ht(.05,.16,.14,12,wt,.12,1.28,-.68);se.rotation.z=.45,M.add(se);const pe=new Dt(new en(.06,8,6),new Ue({color:16765562}));pe.position.set(.11,1.23,-.66),M.add(pe),gt(x,5.15,dt+1.48,.2,16758876,4,7.8,.12,"workshop",2,pe),$t(M,.11,1.22,-.66,1.25),M.add(ht(.055,.065,.12,10,kt,-.22,.95,.42,!1)),M.add(ht(.008,.018,.12,6,wt,-.22,1.06,.42,!1)),M.add(ht(.06,.06,.11,10,vt,.26,.94,.48,!1));for(const[tn,fn,Gs]of[[-.85,.45,.4],[-.95,-.15,1.2],[-.75,.88,2.1],[-1.15,.22,.8],[-.82,-.65,1.7]]){const qe=new Dt(new Wn(.045,.014,5,8,Math.PI*1.4),jt);qe.rotation.x=Math.PI/2,qe.rotation.z=Gs,qe.position.set(tn,.018,fn),M.add(qe)}const Pe=new Dt(new Wn(.16,.038,7,14),jt);Pe.rotation.x=Math.PI/2,Pe.position.set(-.78,.04,-.92),M.add(Pe),M.add(O(.46,.22,.28,Mt,-.82,.11,.92)),M.add(O(.05,.28,.05,Vt,-.72,.24,.88,!1));for(let tn=0;tn<3;tn++){const fn=O(.06,1.15,.22,Mt,6.02+tn*.1,dt+.54,1.9);fn.rotation.x=-.22,x.add(fn)}M.add(O(.42,.12,1.2,jt,.1,.31,-.1)),M.add(ht(.08,.08,.18,10,kt,-.22,.34,.45)),M.add(ht(.075,.075,.16,10,vt,-.22,.33,.65)),x.add(O(.06,.96,1.88,V,6.35,dt+1.48,.8)),x.add(O(.07,.84,1.74,jt,6.33,dt+1.48,.8,!1));for(let tn=0;tn<5;tn++){const fn=.16+tn*.32;x.add(O(.04,.42,.06,Vt,6.27,dt+1.48,fn,!1)),x.add(O(.05,.12,.14,Mt,6.27,dt+1.66,fn,!1))}}}x.add(M),xt.registerWorktopSurface({id:"workbench",tier:B,worktopMesh:W,frontMeshes:[Gt],standSide:"left",standClearance:.36,lateralOffset:.3,minStandZ:.96})}function Fn(x){const B=new le;B.position.set(.55,dt,-.12),bt(B,0,0,0,.72,.36,.48),B.add(O(1.12,.44,.48,Xt,0,.22,0));const M=O(1.18,.06,.52,Mt,0,.46,0);B.add(M),B.add(O(.06,.2,.48,Xt,-.54,.54,0)),B.add(O(.06,.2,.48,Xt,.54,.54,0));for(const Z of[.72,.86])B.add(ht(.052,.055,.28,8,Nt,Z,.14,.06)),B.add(O(.09,.07,.16,Nt,Z,.035,.11,!1));x.add(B),x.add(O(.92,.12,.05,V,.35,dt+1.28,-.46));for(let Z=0;Z<4;Z++){const pt=ht(.016,.016,.09,6,wt,.02+Z*.22,dt+1.26,-.42,!1);pt.rotation.x=Math.PI/2,x.add(pt)}x.add(O(.44,.58,.05,V,1.15,dt+1.32,-.46)),x.add(O(.34,.46,.06,Me,1.15,dt+1.32,-.45,!1)),x.add(O(.28,.62,.1,Nt,.06,dt+.96,-.38)),x.add(O(.11,.48,.06,kt,.32,dt+1.02,-.37,!1));const W=ht(.18,.18,.02,12,Tt,.66,dt+1.24,-.36,!1);W.rotation.x=Math.PI/2,x.add(W);const j=ht(.09,.1,.08,10,Tt,.66,dt+1.24,-.32,!1);j.rotation.x=Math.PI/2,x.add(j),x.add(O(1.15,.02,.58,jt,2.9,dt+.015,1.65,!1)),xt.registerWorktopSurface({id:"hall_storage",tier:2,worktopMesh:M,frontMeshes:[Kt],standSide:"front",standClearance:.88,lateralOffset:.16,minStandZ:.96})}function ri(x,B){const M=new le;if(M.position.set(4.7,dt,-3.05),B===0){const W=O(1.92,.13,.96,yt,0,.065,0);W.userData.station="bed",$.push(W),M.add(W),M.add(O(.9,.06,.98,Nt,-.45,.15,0));const j=new Dt(new en(.24,10,8),ue);j.scale.set(.85,.32,1.4),j.position.set(.68,.17,0),M.add(j)}else if(B===1){for(const[pt,Pt,ot]of[[-1.02,-.58,.62],[-1.02,.58,.62],[1.02,-.58,.98],[1.02,.58,.98]])M.add(O(.09,ot,.09,V,pt,ot/2,Pt));M.add(O(2.04,.18,1.16,Mt,0,.32,0)),M.add(O(.08,.62,1.16,Mt,1.02,.64,0));const W=O(1.92,.18,1.08,ue,0,.48,0);W.userData.station="bed",$.push(W),M.add(W),M.add(O(1.42,.2,1.12,Nt,-.25,.51,0));const j=new Dt(new en(.26,10,8),ue);j.scale.set(.82,.38,1.45),j.position.set(.68,.62,0),M.add(j),M.add(O(.48,.48,.48,jt,-1.45,.24,-.35));const Z=ht(.07,.08,.18,10,new Ue({color:16766346}),-1.45,.58,-.35,!1);M.add(Z),gt(x,3.25,dt+.85,-3.2,16760166,2.3,6,.08,"bedroom",1,Z)}else{for(const[Ft,te,se]of[[-1.08,-.62,.72],[-1.08,.62,.72],[1.08,-.62,1.12],[1.08,.62,1.12]]){M.add(ht(.048,.052,se,8,V,Ft,se/2,te));const pe=new Dt(new en(.065,8,6),wt);pe.position.set(Ft,se+.05,te),M.add(pe)}M.add(O(2.14,.2,1.24,Mt,0,.34,0)),M.add(O(.09,.72,1.22,Mt,1.08,.72,0));const W=ht(.48,.48,.09,14,Mt,1.08,1.02,0);W.rotation.z=Math.PI/2,W.scale.set(.45,1,1.15),M.add(W),M.add(O(.08,.38,1.22,Mt,-1.08,.52,0)),bt(M,0,0,0,1.25,.78,.52),M.add(O(2.02,.22,1.14,ue,0,.52,0));const j=O(1.52,.24,1.22,L,-.24,.56,0);j.userData.station="bed",$.push(j),M.add(j),M.add(O(.48,.26,1.26,u,-.78,.57,0));for(const Ft of[-.28,.28]){const te=new Dt(new en(.24,10,8),ue);te.scale.set(.85,.42,1.1),te.position.set(.72,.68,Ft),M.add(te)}M.add(O(.54,.56,.52,Mt,-1.48,.28,-.34)),M.add(O(.44,.16,.03,Tt,-1.48,.4,-.07,!1));const Z=new Dt(new en(.022,8,6),wt);Z.position.set(-1.48,.4,-.04),M.add(Z),M.add(ht(.04,.075,.2,10,ne,-1.48,.66,-.34));const pt=ht(.11,.2,.22,14,new Ue({color:16769180}),-1.48,.84,-.34,!1);M.add(pt),gt(x,3.25,dt+1.05,-3.15,16760166,3.8,7.6,.08,"bedroom",2,pt),$t(M,-1.48,.84,-.34,1.25),M.add(ht(.04,.036,.075,10,ie,-1.32,.6,-.18,!1)),M.add(O(.2,.025,.14,ue,-1.62,.575,-.18,!1));const Pt=new le;Pt.position.set(2.85,dt,-3.88),Pt.add(O(1.22,.96,.32,Mt,0,.48,0)),Pt.add(O(1.3,.06,.36,V,0,.98,0));const ot=[10108466,4943487,13079110,6061138,8211554,12085306,4152171];for(const Ft of[.28,.66]){Pt.add(O(1.12,.04,.28,V,0,Ft-.12,.02,!1));for(let te=0;te<9;te++){const se=.2+te*7%4*.025;Pt.add(O(.09,se,.22,Ot(null,ot[te%ot.length],.9,0),-.46+te*.115,Ft-.1+se/2,.04,!1))}}x.add(Pt);const Q=new Dt(new _n(2,1.25),J);Q.rotation.x=-Math.PI/2,Q.position.set(4.15,dt+.018,-1.65),x.add(Q),x.add(ht(.055,.075,.18,10,ie,3.22,dt+1.09,-3.86,!1));const mt=new Dt(new oi(.11,0),Ot(null,14195778,.9,0));mt.position.set(3.22,dt+1.24,-3.86),x.add(mt),x.add(O(.52,.64,.04,z,2.85,dt+1.66,-4.06,!0,!1,!1))}x.add(M)}function yn(x,B){const M=new le;M.position.set(1.35,dt,-3.45);for(const[j,Z]of[[-.58,-.26],[.58,-.26],[-.58,.26],[.58,.26]])M.add(ht(.036,.024,.72,8,V,j,.36,Z));M.add(O(1.24,.12,.58,Mt,0,.65,0));const W=O(1.36,.06,.68,V,0,.74,0);if(W.userData.station="radio",H.push(W),M.add(W),B===1){const j=O(.42,.24,.24,Nt,-.18,.89,-.05);j.userData.station="radio",H.push(j),M.add(j);const Z=new Ue({color:15119450});m.push(Z),M.add(O(.16,.08,.02,Z,-.18,.91,.08,!1,!1,!1)),M.add(O(.24,.03,.3,ue,.32,.785,.06))}else{M.add(O(.54,.32,.28,V,-.22,.93,-.08)),M.add(O(.46,.04,.24,Mt,-.22,1.1,-.08,!1));const j=new Ue({color:16762467});m.push(j);const Z=O(.24,.1,.02,j,-.22,.97,.07,!1,!1,!1);Z.userData.station="radio",H.push(Z),M.add(Z);for(const Pt of[-.36,-.08]){const ot=ht(.026,.026,.03,8,wt,Pt,.86,.07,!1);ot.rotation.x=Math.PI/2,M.add(ot)}const pt=ht(.008,.012,.68,6,Vt,-.44,1.38,-.14,!1);pt.rotation.z=.12,M.add(pt),M.add(O(.38,.03,.28,ue,.3,.785,.06)),M.add(ht(.032,.038,.06,8,wt,.54,.8,-.08,!1)),ae(x,1.35,dt,-2.55,Math.PI)}x.add(M)}function gi(x,B,M,W){const j=new le;j.position.set(B,M,W),j.add(O(.56,.44,.48,jt,0,.22,0));const Z=O(.42,.34,.4,V,.46,.17,.18);Z.rotation.y=.35,j.add(Z);const pt=ht(.09,.09,.85,10,yt,-.34,.38,-.12);pt.rotation.z=.28,j.add(pt),x.add(j)}function Ge(x,B,M,W,j){const Z=new le;Z.position.set(B,0,M),Z.add(ht(.24,.3,.16,8,tt,0,.08,0)),Z.add(O(.18,2.55,.18,V,0,1.4,0));const pt=O(.12,.85,.12,Mt,.32,.48,0);pt.rotation.z=.68,Z.add(pt);const Pt=new Dt(new qi(.17,.16,4),V);Pt.position.set(0,2.75,0),Z.add(Pt),Z.add(O(.76,.055,.055,Vt,-.38,2.46,0));const ot=new Dt(new Wn(.22,.022,6,14,Math.PI*.85),Vt);ot.position.set(-.24,2.24,0),ot.rotation.z=.15,Z.add(ot);const Q=-.68;Z.add(ht(.015,.015,.16,6,Vt,Q,2.36,0,!1));const mt=new Dt(new qi(.23,.18,4),qt);mt.position.set(Q,2.24,0),Z.add(mt);const Ft=ht(.16,.12,.32,4,new Ue({color:16765562}),Q,2.02,0,!1);Ft.rotation.y=Math.PI/4,Z.add(Ft);const te=ht(.14,.09,.08,4,Vt,Q,1.84,0,!1);if(te.rotation.y=Math.PI/4,Z.add(te),W){Z.add(O(.78,.3,.44,kt,-.38,.15,.24));const se=Ot(null,4943420,.94,0),pe=Ot(null,13187890,.88,0);for(const[Pe,tn]of[[-.6,.24],[-.38,.22],[-.16,.26],[-.48,.34],[-.26,.16]]){const fn=new Dt(new oi(.14,1),se);fn.position.set(Pe,.34,tn),Z.add(fn);const Gs=new Dt(new oi(.075,0),pe);Gs.position.set(Pe,.46,tn),Z.add(Gs)}}x.add(Z),gt(x,B-.68,2.02,M,16757324,W?4.8:2.8,W?10:7,.22,"yard",j,Ft)}function Pn(x,B,M){const W=new le;W.position.set(B,0,M),bt(W,0,0,0,1.15,1.05,.52);const j=ht(.86,.92,.92,14,N,0,.46,0);j.userData.station="well",K.push(j),W.add(j),W.add(ht(.94,.94,.12,14,tt,0,.95,0)),W.add(ht(.72,.72,.06,12,Ot(null,2504770,.35,.05),0,.98,0,!1));for(const Q of[-.74,.74])W.add(O(.12,1.48,.12,V,Q,1.66,0));const Z=O(1.88,.08,.98,it,0,2.52,-.38);Z.rotation.x=-.62,W.add(Z);const pt=O(1.88,.08,.98,it,0,2.52,.38);pt.rotation.x=.62,W.add(pt);const Pt=ht(.06,.06,1.48,10,Mt,0,1.72,0);Pt.rotation.z=Math.PI/2,W.add(Pt),W.add(ht(.014,.014,.46,6,jt,0,1.46,0,!1));const ot=ht(.18,.14,.28,10,Mt,0,1.18,0);ot.userData.station="well",K.push(ot),_.push({mesh:ot,baseY:1.18}),W.add(ot),x.add(W)}function Ln(x,B,M){const W=new le;W.position.set(B,0,M),W.add(O(.62,.46,.52,Mt,0,.23,0));const j=O(.5,.38,.46,jt,-.45,.19,.32);j.rotation.y=.38,W.add(j);const Z=new Dt(new en(.28,10,8),Ot(null,11046760,.96,0));Z.scale.set(.95,1.15,.95),Z.position.set(.45,.28,.24),Z.castShadow=!0,W.add(Z),W.add(ht(.14,.16,.52,12,Et,.78,.26,-.1)),W.add(ht(.09,.12,.14,10,Et,.78,.58,-.1)),x.add(W)}{const x=Mn.kitchen[0];U(x,"./sprites/props/window-base.webp",-3.55,dt+1.48,-4.06,1.18,1.38,0),Jt(x,0),xe(x,0),Qe(x,0),gi(x,-5.25,dt,.95)}{const x=Mn.kitchen[1];U(x,"./sprites/props/window-base.webp",-3.55,dt+1.48,-4.06,1.18,1.38,0),Jt(x,1),xe(x,1),Qe(x,1)}{const x=Mn.kitchen[2];U(x,"./sprites/props/window-t2.webp",-3.55,dt+1.48,-4.06,1.24,1.44,0),Jt(x,2),xe(x,2),Qe(x,2),x.add(O(.05,.05,1.35,Vt,-6.34,dt+1.65,-2.55,!1));for(let M=0;M<3;M++){const W=-2.95+M*.4,j=ht(.14-M*.015,.14-M*.015,.03,12,qt,-6.3,dt+1.38,W,!1);j.rotation.z=Math.PI/2,x.add(j),x.add(O(.03,.22,.03,Vt,-6.3,dt+1.54,W,!1))}for(const[M,W]of[[-5.75,-4.04],[-5.45,-4.04]]){const j=new Dt(new qi(.09,.34,7),Nt);j.position.set(M,dt+1.72,W),x.add(j)}x.add(O(.24,.05,.95,Mt,-6.24,dt+1.15,-2.6)),[13191736,14393404,6061128,4943490].forEach((M,W)=>{x.add(ht(.045,.048,.13,8,Ot(null,M,.5,.05),-6.24,dt+1.24,-2.9+W*.2,!1))}),x.add(O(.56,.68,.04,z,-1.05,dt+1.62,-4.06,!0,!1,!1)),x.add(ht(.11,.13,.06,12,ne,-1.15,dt+.03,-2.75,!1)),x.add(ht(.11,.13,.06,12,ie,-.88,dt+.03,-2.68,!1)),x.add(O(.45,.02,.85,jt,-6.05,dt+.015,-.8,!1))}Kt.position.set(.55,dt+.48,-.14),Kt.add(O(.38,.22,.28,Tt,-.14,.11,0)),Kt.add(O(.4,.04,.3,V,-.14,.23,0));const Je=new le;Je.position.set(.24,0,.02),Je.rotation.y=-.35,Je.add(O(.22,.24,.2,vt,0,.12,0));const un=O(.2,.03,.26,V,-.07,.27,0);un.rotation.z=.58,Je.add(un);const Bs=O(.2,.03,.26,V,.07,.27,0);Bs.rotation.z=-.58,Je.add(Bs),Kt.add(Je),Kt.visible=!1,e.add(Kt);function _i(x){Kt.visible=x}Gt.position.set(5.35,dt+.895,.8),e.add(Gt);const ks={wood:new le,electronics:new le,textile:new le,items:new le};for(const x of Object.values(ks))x.visible=!1,Gt.add(x);const gh=Ot(i.woodFurniture,14728582,.9,0),Sf=Ot(null,3107653,.7,.05),Na=Ot(null,13073221,.5,.35),_h=Ot(null,9321266,.98,0),bf=Ot(null,14206880,.98,0),Ef=Ot(null,15853256,.9,0),wf=Ot(null,8014376,.9,0),Tf=Ot(null,9276036,.95,0),Af=new Ue({color:16762990}),Rf=new Ue({color:16751164});{const x=ks.wood;x.add(O(.34,.035,.9,gh,-.22,.018,-.05)),x.add(O(.3,.035,.82,jt,-.2,.053,-.02)),x.add(O(.26,.035,.7,gh,-.18,.088,0));const B=ht(.016,.018,.34,6,Mt,.2,.02,.42,!1);B.rotation.x=Math.PI/2,x.add(B),x.add(O(.06,.05,.16,Vt,.2,.025,.6,!1)),x.add(O(.1,.018,.5,Et,.22,.012,-.42,!1)),x.add(O(.09,.04,.13,V,.22,.022,-.7,!1))}{const x=ks.electronics;x.add(O(.42,.02,.34,Sf,-.12,.01,.02));for(const[j,Z]of[[-.22,-.06],[-.08,.08],[0,-.04],[-.16,.1]])x.add(O(.05,.035,.04,Vt,j,.035,Z,!1));x.add(ht(.035,.035,.06,10,Na,-.02,.04,.12,!1)),x.add(O(.2,.12,.16,Mt,.26,.06,-.36)),x.add(ht(.045,.045,.02,12,wt,.26,.125,-.36,!1));const B=new Dt(new Wn(.06,.018,6,14),Na);B.rotation.x=Math.PI/2,B.position.set(.24,.02,.3),x.add(B);const M=ht(.018,.022,.3,8,Et,.2,.025,.02,!1);M.rotation.x=Math.PI/2,M.rotation.z=.5,x.add(M);const W=ht(.006,.012,.08,6,Rf,.1,.025,-.12,!1);W.rotation.x=Math.PI/2,W.rotation.z=.5,x.add(W);for(const[j,Z,pt]of[[-.3,.3,11549230],[-.26,.36,2899536],[-.2,.32,13937722]]){const Pt=ht(.008,.008,.22,5,Ot(null,pt,.8,0),j,.012,Z,!1);Pt.rotation.x=Math.PI/2,Pt.rotation.z=j*3,x.add(Pt)}}{const x=ks.textile;x.add(O(.46,.04,.4,_h,-.14,.02,-.02)),x.add(O(.42,.035,.36,_h,-.13,.057,-.01)),x.add(O(.36,.03,.3,bf,-.12,.09,0)),x.add(ht(.05,.05,.12,12,Ef,.24,.06,.32,!1)),x.add(ht(.065,.065,.012,12,Mt,.24,.006,.32,!1)),x.add(ht(.065,.065,.012,12,Mt,.24,.12,.32,!1)),x.add(ht(.045,.045,.1,12,Na,.26,.05,-.36,!1));const B=O(.025,.008,.22,Et,.2,.008,-.02,!1);B.rotation.y=.25,x.add(B);const M=O(.025,.008,.22,Et,.24,.008,-.02,!1);M.rotation.y=-.25,x.add(M)}{const x=ks.items;x.add(ht(.085,.1,.03,10,wt,-.12,.015,0,!1)),x.add(ht(.07,.07,.16,10,Af,-.12,.11,0,!1)),x.add(ht(.05,.09,.05,10,wt,-.12,.215,0,!1));const B=new Dt(new Wn(.06,.008,5,12,Math.PI),wt);B.position.set(-.12,.24,0),x.add(B);for(const[W,j]of[[.36,.2],[.46,-.35]]){const Z=O(.5,.012,.06,wf,.12,.008,W,!1);Z.rotation.y=j,x.add(Z)}x.add(O(.12,.035,.3,Tf,.22,.018,-.34,!1));const M=O(.035,.01,.26,Et,.22,.04,-.36,!1);M.rotation.y=.15,x.add(M),x.add(O(.03,.025,.1,V,.25,.04,-.2,!1))}const us=new le;us.visible=!1,e.add(us);const Cf=Ot(i.woodFurniture,15123594,.92,0);Ot(null,14135930,.96,0);function Hs(x,B,M,W,j=1){const Z=new Dt(new Wn(.038*j,.011*j,5,8,Math.PI*1.45),Cf);Z.rotation.x=Math.PI/2,Z.rotation.z=W,Z.position.set(x,B,M),us.add(Z)}Hs(4.98,dt+.905,1.55,.5,1.05),Hs(5.08,dt+.905,1.42,1.7,.85),Hs(4.9,dt+.905,1.68,2.4,.75),Hs(4.42,dt+.028,1.22,.3,1.1),Hs(4.28,dt+.028,.98,1.4,.9),Hs(4.52,dt+.028,1.42,2.2,.8);const Fa=new Dt(new ba(.16,12),new Ue({color:14267772,transparent:!0,opacity:.38,depthWrite:!1}));Fa.rotation.x=-Math.PI/2,Fa.position.set(4.4,dt+.022,1.18),us.add(Fa);const Oa=new Dt(new ba(.11,12),new Ue({color:14729354,transparent:!0,opacity:.34,depthWrite:!1}));Oa.rotation.x=-Math.PI/2,Oa.position.set(5,dt+.898,1.52),us.add(Oa);let vh=!1,xh=!1;function Pf(x){vh=x,x?(xh=!0,us.visible=!0):xh&&(us.visible=!0)}function Lf(x,B){for(const[M,W]of Object.entries(ks))W.visible=B&&M===x}const Ni=new Map,Pr=new D,Mh=new Yt;Ni.set("workbench",{id:"workbench",state:null,apply(){this.state=null;for(const x of Qt)x.visible=!0},update(){}});let za=!1;const go=[];function yh(){for(const x of go){const B=Ni.get(x.seatId),M=!!(B!=null&&B.state)&&B.state.occupant===x.occupant;x.sprite.group.visible=M&&!za}}function Df(x){za!==x&&(za=x,yh())}function If(){const x={};for(const B of go){const M=Ni.get(B.seatId);M!=null&&M.state&&M.state.occupant===B.occupant&&(B.sprite.group.getWorldPosition(Pr),x[B.occupant]={x:Pr.x,z:Pr.z})}return x}function Sh(x,B,M){const W=new le;W.visible=!1,e.add(W);const j=new lo(t,{eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6}},"eat",1.88,i.contactShadow,.54);j.group.visible=!1,W.add(j.group);const Z=new lo(t,{eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8}},"eat",1.92,i.contactShadow,.54);Z.group.visible=!1,W.add(Z.group),go.push({seatId:x,occupant:"player",sprite:j}),go.push({seatId:x,occupant:"erik",sprite:Z});const pt=Pt=>{const ot=xt.getSeat(x);if(ot){if(!Pt){ar(ot,j,!1),ar(ot,Z,!1);return}Pt.occupant==="player"?(ar(ot,Z,!1),ar(ot,j,!0,{hipOffset:.465,extraTuckX:.04,extraZ:.1})):(ar(ot,j,!1),ar(ot,Z,!0,{hipOffset:.625,extraTuckX:.02,backrestRevealX:.12,extraZ:0}))}};Ni.set(x,{id:x,state:null,apply(Pt){const ot=Pt!==null;for(const Q of B)Q.visible=!ot;for(const Q of M)Q.visible=ot;if(W.visible=ot,!Pt){j.group.visible=!1,Z.group.visible=!1,pt(null);return}Pt.occupant==="player"?(j.group.visible=!0,Z.group.visible=!1,j.setAnim("eat")):(j.group.visible=!1,Z.group.visible=!0,Z.setAnim("eat")),pt(Pt),yh()},update(Pt,ot,Q){if(!this.state)return;const mt=this.state.occupant==="player"?j:Z;mt.group.getWorldPosition(Pr);const Ft=Q(Pr,Mh);mt.setLighting(Mh,Ft,Pt),mt.update(Pt,ot)}})}Sh("table_seat_left",Re,Ze),Sh("table_seat_right",Ye,Ee);function Uf(x,B){return x===B?!0:!x||!B?!1:x.occupant===B.occupant&&(x.variant??"")===(B.variant??"")}function Nf(x,B){const M=x==="table_seat"?"table_seat_left":x,W=Ni.get(M);W&&(Uf(W.state,B)||(W.state=B?{occupant:B.occupant,variant:B.variant}:null,W.apply(W.state)))}function Ff(){const x={};for(const[B,M]of Ni.entries())x[B]=M.state?{occupant:M.state.occupant,variant:M.state.variant}:null;return x}function Of(x,B,M){for(const W of Ni.values())W.state&&W.update(x,B,M)}{const x=Mn.workshop[0];Te(x,0),gi(x,.65,dt,1.1)}{const x=Mn.workshop[1];Te(x,1),x.add(O(1.06,.44,.46,Xt,.55,dt+.22,-.15));const B=O(1.12,.06,.5,Mt,.55,dt+.46,-.15);x.add(B),xt.registerWorktopSurface({id:"hall_storage",tier:1,worktopMesh:B,frontMeshes:[Kt],standSide:"front",standClearance:.92,lateralOffset:.16,minStandZ:.96}),x.add(O(.84,.1,.05,V,.52,dt+1.24,-.46));for(const M of[1.22,1.36])x.add(ht(.05,.052,.26,8,Nt,M,dt+.13,-.08))}{const x=Mn.workshop[2];Te(x,2),Fn(x)}{const x=Mn.bedroom[0];U(x,"./sprites/props/window-base.webp",1.3,dt+1.48,-4.06,1.16,1.36,0),U(x,"./sprites/props/window-base.webp",4.6,dt+1.48,-4.06,1.16,1.36,0),U(x,"./sprites/props/window-base.webp",6.36,dt+1.38,-2.3,1.08,1.28,-Math.PI/2),ri(x,0),gi(x,.75,dt,-3.3)}{const x=Mn.bedroom[1];U(x,"./sprites/props/window-base.webp",1.3,dt+1.48,-4.06,1.16,1.36,0),U(x,"./sprites/props/window-base.webp",4.6,dt+1.48,-4.06,1.16,1.36,0),U(x,"./sprites/props/window-base.webp",6.36,dt+1.38,-2.3,1.08,1.28,-Math.PI/2),ri(x,1),yn(x,1)}{const x=Mn.bedroom[2];U(x,"./sprites/props/window-t2.webp",1.3,dt+1.48,-4.06,1.22,1.42,0),U(x,"./sprites/props/window-t2.webp",4.6,dt+1.48,-4.06,1.22,1.42,0),U(x,"./sprites/props/window-t2.webp",6.36,dt+1.38,-2.3,1.12,1.32,-Math.PI/2),ri(x,2),yn(x,2)}{const x=Mn.yard[1];Ge(x,1.15,5.2,!1,1),x.add(O(1.5,.08,.42,Mt,.5,.44,2.72)),x.add(O(.12,.44,.36,V,-.1,.22,2.72)),x.add(O(.12,.44,.36,V,1.1,.22,2.72));const B=O(1.5,.85,.95,tt,-9.8,.425,-2);B.userData.station="utekok",G.push(B),x.add(B),x.add(ht(.11,.12,1.5,10,Vt,-10.1,1.55,-2.2)),x.add(O(1.6,1.25,1.4,Rt,9.6,.625,-1.8));const M=new Dt(new qi(1.42,.78,4),it);M.rotation.y=Math.PI/4,M.position.set(9.6,1.62,-1.8),M.castShadow=!0,x.add(M),mi(x,8.2,-.4,0,!1,.92),mi(x,9.3,.1,1,!0,.88),mi(x,10.2,-.6,2,!1,.86),x.add(O(2.1,.35,1.05,V,8.8,.175,4.4)),x.add(O(1.9,.37,.88,Ot(null,4930348,.96,0),8.8,.18,4.4,!1))}{const x=Mn.yard[2];Ge(x,1.15,5.2,!0,2),Pn(x,-9.4,4.6),Ln(x,-3.4,5.3),x.add(O(1.6,.08,.45,Mt,.5,.46,2.75)),x.add(O(1.6,.42,.08,Mt,.5,.72,2.55)),x.add(O(.12,.46,.38,V,-.15,.23,2.75)),x.add(O(.12,.46,.38,V,1.15,.23,2.75));const B=O(2.1,.95,1.35,N,-9.8,.475,-2);B.userData.station="utekok",G.push(B),x.add(B),_t(x,-9.3,1.28,-2,4,.08,1.1,!1,"utekok"),_t(x,-10.1,3.6,-2.2,5,.16,2.2,!0,"utekok"),$t(x,-9.8,.55,-1.25,1.3);const M=O(.45,.25,.05,new Ue({color:16749112}),-9.8,.5,-1.31,!1,!1,!1);x.add(M),gt(x,-9.8,1.1,-1.2,16747318,3.6,7.6,.42,"yard",2,M),x.add(ht(.24,.2,.3,12,qt,-9.3,1.1,-2));for(const[ot,Q]of[[-11,-3.1],[-8.5,-3.1],[-11,-.9],[-8.5,-.9]])x.add(O(.14,2.35,.14,V,ot,1.175,Q));const W=O(3,.16,2.8,it,-9.75,2.4,-2);W.rotation.z=.06,x.add(W),x.add(ht(.13,.14,1.2,10,Vt,-10.1,2.95,-2.2)),x.add(O(2,1.6,1.5,V,-9,.8,-5)),x.add(O(2.3,.15,1.8,it,-9,1.68,-5)),x.add(O(2.2,1.45,1.75,Rt,9.6,.725,-2));const j=new Dt(new qi(1.9,.92,4),it);j.rotation.y=Math.PI/4,j.position.set(9.6,1.9,-2),j.castShadow=!0,x.add(j);const Z=O(.45,.08,.9,Mt,9.6,.25,-.82);Z.rotation.x=.45,x.add(Z),mi(x,7.8,-.5,0,!1,.96),mi(x,9.1,.2,1,!0,.9),mi(x,10.6,.5,2,!1,.92),mi(x,8.7,.95,3,!0,.86);for(const[ot,Q]of[[8.8,3.6],[9.4,5.4]]){x.add(O(2.3,.4,1.15,V,ot,.2,Q)),x.add(O(2.1,.42,.98,Ot(null,4930348,.96,0),ot,.21,Q,!1));for(let mt=-1;mt<=1;mt++){const Ft=new Dt(new oi(.24,0),Ot(null,6061128,.92,0));Ft.position.set(ot+mt*.65,.52,Q),Ft.scale.set(1.1,.78,1),x.add(Ft)}}for(const ot of[7.8,9.8])x.add(O(.08,1.4,.08,Mt,ot,.7,2.95));x.add(O(2.1,.06,.06,Mt,8.8,1.32,2.95)),x.add(ht(.14,.16,.34,12,Et,7.2,.17,4.1));const pt=ht(.02,.035,.32,8,Et,7.42,.25,4.1,!1);pt.rotation.z=-.8,x.add(pt);for(const[ot,Q,mt]of[[2.85,3.5,.42],[2.45,4.5,.38],[2.75,5.5,.44],[2.25,6.5,.4]])x.add(ht(mt,mt*1.05,.05,9,N,ot,.025,Q,!1));const Pt=[15123277,13193796,15262416,9282768];for(const[ot,Q,mt]of[[-5.6,3.2,0],[-4.9,3.5,1],[5.8,3.3,2],[6.4,3.1,0],[7.3,2.6,3],[-7.2,1.8,0]]){const Ft=new Dt(new oi(.15,0),Nt);Ft.position.set(ot,.08,Q),Ft.scale.set(1.2,.65,1.2),x.add(Ft);const te=new Dt(new oi(.06,0),Ot(null,Pt[mt],.9,0));te.position.set(ot,.17,Q),x.add(te)}for(let ot=0;ot<3;ot++)for(let Q=0;Q<5;Q++){const mt=ht(.055,.058,.48,8,X,-5.8+Q*.13,.12+ot*.11,2.55);mt.rotation.x=Math.PI/2,x.add(mt)}}const Lr=new le;Lr.visible=!1,e.add(Lr);const Dr=new le;Dr.position.set(-7.5,.08,6);const _o=new Wu;_o.moveTo(0,0);const zf=8.4,bh=.38;_o.absarc(0,0,zf,-bh,bh,!1),_o.lineTo(0,0);const Ba=new ih(_o,18);Ba.rotateX(-Math.PI/2);const Bf=new Dt(Ba,new Ue({color:15100482,transparent:!0,opacity:.24,side:En,depthWrite:!1}));Dr.add(Bf);const kf=new H0(new Vu(Ba),new Qc({color:16027752,transparent:!0,opacity:.75}));Dr.add(kf),Lr.add(Dr);const Hf=new Ue({color:6731992,transparent:!0,opacity:.55,side:En,depthWrite:!1});for(const[x,B]of[[-4.8,2.6],[.5,3.3],[6.8,2.8],[-7.2,-1.8]]){const M=new Dt(new po(.45,.62,18),Hf);M.rotation.x=-Math.PI/2,M.position.set(x,.09,B),Lr.add(M)}let Eh=!1;function wh(){if(!Eh)return;for(const M of Lh){const W=xt.getSeat(M.id);if(W){M.standPos.x=W.standPos.x,M.standPos.z=W.standPos.z,M.faceTarget.x=W.faceTarget.x,M.faceTarget.z=W.faceTarget.z;continue}const j=xt.getWorktop(M.id);j&&(M.standPos.x=j.standPos.x,M.standPos.z=j.standPos.z,M.faceTarget.x=j.faceTarget.x,M.faceTarget.z=j.faceTarget.z)}const x=xt.getWorktop("workbench");x&&Gt.position.set(x.worktopCenter.x,x.worktopY+.005,x.worktopCenter.z);const B=xt.getWorktop("hall_storage");B&&Kt.position.set(B.worktopCenter.x,B.worktopY,B.worktopCenter.z);for(const M of["table_seat_left","table_seat_right"]){const W=Ni.get(M);W!=null&&W.state&&W.apply(W.state)}}function Ir(x,B){Mn[x].forEach((M,W)=>{M.visible=W===B}),x==="kitchen"?(he.map=B===0?I:B===1?w:b,he.needsUpdate=!0,et.map=B===0?T:C,et.needsUpdate=!0,xt.setActiveTierForIds(["counter","stove","table_seat_left","table_seat_right"],B)):x==="bedroom"?(ye.map=B===0?I:B===1?w:F,ye.needsUpdate=!0,ct.map=B===0?T:C,ct.needsUpdate=!0):x==="workshop"&&(k.map=B===0?I:B===1?w:Y,k.needsUpdate=!0,At.map=B===0?I:B===1?w:q,At.needsUpdate=!0,zt.map=B===0?T:C,zt.needsUpdate=!0,xt.setActiveTierForIds(["workbench","hall_storage"],B)),wh()}Ir("kitchen",0),Ir("workshop",0),Ir("bedroom",0),Ir("yard",0);function Gf(x){ut.map=x?i.winterTerrain:i.summerTerrain,ut.needsUpdate=!0,lt.map=x?i.snowFoliage:i.birchFoliage,lt.needsUpdate=!0,ft.map=x?i.snowSpruce:i.spruceFoliage,ft.needsUpdate=!0,it.map=x?i.snowRoof:i.roofShingle,it.needsUpdate=!0,vn.color.setHex(x?14279656:7307854),je.map=x?Xe:fe,je.needsUpdate=!0}const vo=38,xo=new Float32Array(vo*3),Th=new Float32Array(vo);for(let x=0;x<vo;x++)xo[x*3]=(Math.random()-.5)*11.5,xo[x*3+1]=dt+.5+Math.random()*1.9,xo[x*3+2]=-3.6+Math.random()*5.2,Th[x]=Math.random()*Math.PI*2;const ka=new nn;ka.setAttribute("position",new Un(xo,3));const Ah=new Sa({color:16774096,size:.09,transparent:!0,opacity:.55,depthWrite:!1}),Vf=new Cc(ka,Ah);e.add(Vf);const Mo=18,yo=new Float32Array(Mo*3),vi=new Float32Array(Mo*3);for(let x=0;x<Mo;x++)vi[x*3]=(Math.random()-.5)*18,vi[x*3+1]=.5+Math.random()*1.8,vi[x*3+2]=3+Math.random()*5.5,yo[x*3]=vi[x*3],yo[x*3+1]=vi[x*3+1],yo[x*3+2]=vi[x*3+2];const Ha=new nn;Ha.setAttribute("position",new Un(yo,3));const Rh=new Sa({color:16770168,size:.16,transparent:!0,opacity:0,blending:ga,depthWrite:!1}),Wf=new Cc(Ha,Rh);e.add(Wf);const Ch=new Yt,Xf=new Yt(13124630),Yf=new Yt(16743726),qf=new Yt(15232040),Zf=new Yt(16753738),$f=new Yt(15119450),Kf=new Yt(16773286);Ct.position.set(-3.35,dt+.76,.78),Ct.visible=!1;const Ph=Ot(null,13136942,.75,0),Jf=Ot(null,15918799,.72,.05),Ga=new Dt(new en(.145,12,10),ne);Ga.scale.set(1,.72,1),Ga.position.set(.08,.09,-.06),Ct.add(Ga),Ct.add(ht(.11,.11,.03,12,Ph,.08,.16,-.06,!1));for(const[x,B]of[[-.42,.02],[.42,.06]]){Ct.add(ht(.115,.072,.08,12,Jf,x,.042,B)),Ct.add(ht(.095,.095,.018,12,Ph,x,.076,B,!1));const M=O(.16,.016,.026,Mt,x+.08,.09,B+.05,!1);M.rotation.y=.45,M.rotation.z=.18,Ct.add(M)}_t(Ct,-.42,.14,.02,3,.055,.62,!1,"served-meal"),_t(Ct,.08,.22,-.06,3,.062,.72,!1,"served-meal"),_t(Ct,.42,.14,.06,3,.052,.58,!1,"served-meal"),e.add(Ct);function jf(x){Ct.visible=x}function Qf(x){v=x}function tp(x){A=x,je.color.setRGB(1-x*.65,1-x*.62,1-x*.45),Ch.setRGB(1-x*.55,.98-x*.48,.95-x*.3);for(const B of r)B.mesh.material.color.copy(Ch);Ah.opacity=(1-x)*.52,Rh.opacity=x*.85;for(const B of R)B.material.opacity=x*.55}function ep(x,B){for(const Q of r)Q.mesh.quaternion.copy(B.quaternion),Q.mesh.position.y=Q.baseY+Math.max(0,Math.sin(x*4.2+Q.phase))*.04;for(const Q of o)Q.group.rotation.z=Math.sin(x*.9+Q.phase)*.018,Q.group.rotation.x=Math.cos(x*.7+Q.phase)*.012;for(const Q of a)Q.group.rotation.z=Math.sin(x*1.3+Q.phase)*.035;for(const Q of s){if(Q.zone!=="workshop"||!Q.glowMesh)continue;const mt=Q.glowMesh.material;Q.glowMesh.userData.baseGlow||(Q.glowMesh.userData.baseGlow=mt.color.clone(),Q.glowMesh.userData.baseScale=Q.glowMesh.scale.x);const Ft=Q.glowMesh.userData.baseGlow,te=Q.glowMesh.userData.baseScale;if(vh){const se=.5+.5*Math.sin(x*3.4);mt.color.copy(Ft).lerp(new Yt(1,.92,.62),.18+se*.28),Q.glowMesh.scale.setScalar(te*(1+se*.08))}else mt.color.copy(Ft),Q.glowMesh.scale.setScalar(te)}const M=v.has("stove"),W=v.has("utekok"),j=v.has("radio"),Z=v.has("well");g+=((M?1:0)-g)*.08,p+=((W?1:0)-p)*.08;const pt=.5+.5*Math.sin(x*4.2);c&&c.color.copy(Xf).lerp(Yf,Math.min(1,g*.82+pt*.18)),h&&h.color.copy(qf).lerp(Zf,Math.min(1,g*.72+pt*.2));const Pt=v.has("counter");for(const Q of f)Q.mesh.visible=!Pt,Q.mesh.position.y=Q.baseY,Q.mesh.rotation.z=0;for(const Q of d)Q.mesh.position.y=Q.baseY+(g>.05?Math.abs(Math.sin(x*14))*.016*g:0);const ot=j?.45+.55*(.5+.5*Math.sin(x*6.5)):.15;for(const Q of m)Q.color.copy($f).lerp(Kf,ot);for(const Q of _){const mt=Q.baseY+(Z?Math.sin(x*3.8)*.16:0);Q.mesh.position.y+=(mt-Q.mesh.position.y)*.12}for(const Q of l){const mt=Q.tag==="base-stove"||Q.tag==="t1-stove"||Q.tag==="t2-stove"||Q.tag==="stove-pot"?g:Q.tag==="utekok"?p:0,Ft=Q.tag==="served-meal"?.22:0,te=(x*(Q.speed+mt*.1)+Q.phase)%1;Q.mesh.position.set(Q.baseX+Math.sin(te*Math.PI*2+Q.phase*6)*.14*te,Q.baseY+te*Q.maxRise*(1+mt*.25),Q.baseZ+Math.cos(te*Math.PI*2+Q.phase*5)*.08*te);const se=(.65+te*1.35)*(1+mt*.28);Q.mesh.scale.setScalar(se),Q.mesh.material.opacity=Math.sin(te*Math.PI)*(Q.baseOpacity+mt*.18+Ft)}if(A<.95){const Q=ka.attributes.position;for(let mt=0;mt<vo;mt++)Q.setY(mt,dt+.55+(Th[mt]+x*.08)%1.8);Q.needsUpdate=!0}if(A>.05){const Q=Ha.attributes.position;for(let mt=0;mt<Mo;mt++)Q.setXYZ(mt,vi[mt*3]+Math.sin(x*.8+mt*1.7)*.55,vi[mt*3+1]+Math.sin(x*1.5+mt*2.3)*.28,vi[mt*3+2]+Math.cos(x*.7+mt*1.3)*.45);Q.needsUpdate=!0}}const Lh=[{id:"counter",zone:"kitchen",minTier:0,label:"Kitchen Counter",actionLabel:()=>"Prepare Meal",activeToast:()=>"Chopping ingredients at the counter",coldMessage:"Kitchen counter",verb:"chop",icon:"chop",standPos:{x:-2.42,z:-2.28},faceTarget:{x:-2.05,z:-3.55},iconPos:{x:-2.15,y:2.45,z:-3.45},hitMeshes:ds,occupantId:null},{id:"stove",zone:"kitchen",minTier:0,label:"Stove",actionLabel:()=>"Prepare Meal",activeToast:x=>x===0?"Cooking over the low stove embers":x===1?"Cooking at the hearth stove":"Cooking at the cozy stove",coldMessage:"Stove embers",verb:"cook",icon:"pot",standPos:{x:-4.22,z:-2.18},faceTarget:{x:-4.75,z:-3.45},iconPos:{x:-4.65,y:2.55,z:-3.35},hitMeshes:hs,occupantId:null},{id:"table_serve",zone:"kitchen",minTier:0,label:"Kitchen Table",actionLabel:()=>"Serve Meal",activeToast:()=>"Meal served on the kitchen table!",coldMessage:"Kitchen table",verb:"warm",icon:"meal",standPos:{x:-3.35,z:-.25},faceTarget:{x:-3.35,z:.78},iconPos:{x:-3.35,y:2.15,z:.78},hitMeshes:mo,occupantId:null},{id:"table_seat_left",zone:"kitchen",minTier:0,label:"Kitchen Chair (Left)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-4.46,z:.78},faceTarget:{x:-3.35,z:.78},iconPos:{x:-4.12,y:2.35,z:.78},hitMeshes:[],occupantId:null},{id:"table_seat_right",zone:"kitchen",minTier:0,label:"Kitchen Chair (Right)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-2.24,z:.78},faceTarget:{x:-3.35,z:.78},iconPos:{x:-2.58,y:2.35,z:.78},hitMeshes:[],occupantId:null},{id:"workbench",zone:"workshop",minTier:1,label:"Workbench",actionLabel:()=>"Tinker at Bench",activeToast:()=>"Sawing & crafting at the workbench",coldMessage:"Battered sawhorse — upgrade Workshop to T1 to craft",verb:"tinker",icon:"tools",standPos:{x:4.18,z:1.08},faceTarget:{x:5.25,z:.85},iconPos:{x:5.05,y:2.45,z:.72},hitMeshes:E,occupantId:null},{id:"hall_storage",zone:"workshop",minTier:1,label:"Hallway Chest",actionLabel:()=>"Store Crafted Goods",activeToast:()=>"Storing finished woodworking on the hall chest",coldMessage:"Upgrade Workshop to T1 to store crafted goods",verb:"warm",icon:"tools",standPos:{x:.72,z:1.02},faceTarget:{x:.55,z:-.15},iconPos:{x:.55,y:2.15,z:-.15},hitMeshes:[],occupantId:null},{id:"radio",zone:"bedroom",minTier:1,label:"Vintage Radio",actionLabel:()=>"Tune Radio",activeToast:()=>"Tuning the Swedish shortwave radio",coldMessage:"No radio yet — upgrade Bedroom to T1",verb:"radio",icon:"radio",standPos:{x:1.72,z:-2.42},faceTarget:{x:1.15,z:-3.35},iconPos:{x:1.25,y:2.48,z:-3.35},hitMeshes:H,occupantId:null},{id:"bed",zone:"bedroom",minTier:0,label:"Bed",actionLabel:()=>"Rest by Bed",activeToast:()=>"Taking a quiet breather",coldMessage:"Simple floor mattress",verb:"rest",icon:"rest",standPos:{x:3.35,z:-2.15},faceTarget:{x:4.7,z:-3.05},iconPos:{x:4.4,y:2.15,z:-3},hitMeshes:$,occupantId:null},{id:"well",zone:"yard",minTier:2,label:"Stone Well",actionLabel:()=>"Draw Water",activeToast:()=>"Drawing fresh water from the stone well",coldMessage:"Upgrade Yard to T2 to build the stone well",verb:"warm",icon:"water",standPos:{x:-7.95,z:4.65},faceTarget:{x:-9.4,z:4.6},iconPos:{x:-9.4,y:3.15,z:4.6},hitMeshes:K,occupantId:null},{id:"utekok",zone:"yard",minTier:1,label:"Outdoor Kitchen",actionLabel:()=>"Cook Outdoors",activeToast:()=>"Simmering soup at the outdoor kitchen",coldMessage:"Upgrade Yard to T1 to build the outdoor kitchen",verb:"cook",icon:"pot",standPos:{x:-8.15,z:-1.65},faceTarget:{x:-9.8,z:-2},iconPos:{x:-9.6,y:2.75,z:-2},hitMeshes:G,occupantId:null}];Eh=!0,wh();const np={kitchen:new D(-3.5,1,-1),workshop:new D(4.5,1,.8),bedroom:new D(3.2,1,-2.5),yard:new D(.5,.8,5.2)};return{root:e,walkableMeshes:n,anchors:Lh,warmLights:s,tacticalGroup:Lr,sightConePivot:Dr,setZoneTier:Ir,setSnow:Gf,setNight:tp,setActiveStations:Qf,setMealServed:jf,setCraftStored:_i,setCraftCategoryProps:Lf,setWorkbenchCrafting:Pf,setStationOccupied:Nf,setSeatedBodiesHidden:Df,getSeatedPositions:If,getStationStates:Ff,updateStationStates:Of,updateProps:ep,getSeatSurface:x=>xt.getSeat(x),getWorktopSurface:x=>xt.getWorktop(x),getSurfacesSummary:()=>xt.getDebugSummary(),zoneCenters:np}}const cf=["table_seat_left","table_seat_right"];function Bn(i){return i==="table_seat"||i==="table_seat_left"||i==="table_seat_right"}const hr={wood:{id:"wood",shortLabel:"Trä",label:"Trä & Snickeri",icon:"🪚",benchPropHint:"Plankor, hammare & såg",animKey:"craft_wood",xp:24,rewardText:"Virke",startToast:"Går till hyvelbänken för att snickra...",workToast:"Hamrar & sågar vid hyvelbänken",carryToast:"Bär färdigt snickeri till hallkistan...",doneToast:"Snickeri klart & undanställt!"},electronics:{id:"electronics",shortLabel:"Elektronik",label:"Elektronik",icon:"📻",benchPropHint:"Kretskort, radiodelar & lödkolv",animKey:"craft_electronics",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att löda elektronik...",workToast:"Löder & kopplar radiodelar vid bänken",carryToast:"Bär den färdiga elektroniken till hallkistan...",doneToast:"Elektronik klar & undanställd!"},textile:{id:"textile",shortLabel:"Kläder",label:"Kläder & Textil",icon:"🧵",benchPropHint:"Vikt ylletyg & trådrulle",animKey:"craft_textile",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att sy kläder...",workToast:"Syr & lappar tyg vid bänken",carryToast:"Bär de färdiga kläderna till hallkistan...",doneToast:"Kläder klara & undanställda!"},items:{id:"items",shortLabel:"Prylar",label:"Prylar & Verktyg",icon:"🏮",benchPropHint:"Lykta, läderremmar & bryne",animKey:"craft_items",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att fixa prylar...",workToast:"Sätter ihop & slipar prylar vid bänken",carryToast:"Bär de färdiga prylarna till hallkistan...",doneToast:"Prylar klara & undanställda!"}},E1=["wood","electronics","textile","items"];function hf(i){return i==="wood"||i==="electronics"||i==="textile"||i==="items"}function sa(i,t,e){var c;const n=e==null?void 0:e.tier,s=e==null?void 0:e.anchor,r=(e==null?void 0:e.baseId)??(s==null?void 0:s.baseId)??"bondgarden",o=(e==null?void 0:e.buildingId)??(s==null?void 0:s.buildingId)??((s==null?void 0:s.zone)==="yard"?"yard":"torp");if(n!==void 0&&((c=s==null?void 0:s.animOverrides)!=null&&c[n])){const h=s.animOverrides[n];if(t.has(h))return h}if(n!==void 0){const h=`${r}_${o}_${i}_t${n}`;if(t.has(h))return h}const a=`${o}_${i}`;if(t.has(a))return a;const l=e==null?void 0:e.craftCategory;if(i==="tinker"&&l){if(n!==void 0){const f=`${r}_${o}_craft_${l}_t${n}`;if(t.has(f))return f}const h=`${o}_craft_${l}`;if(t.has(h))return h;const d=`craft_${l}`;if(t.has(d))return d}return i==="chop"&&t.has("chop")?"chop":i==="tinker"&&t.has("craft_wood")?"craft_wood":i==="cook"&&t.has("cook")?"cook":i==="tinker"&&t.has("craft")?"craft":i==="radio"&&t.has("radio")?"radio":i==="eat"&&t.has("eat")?"eat":"idle"}function jd(i){return i.faceTarget.x<i.standPos.x-.05}function w1(i){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,34,64,64,60);if(n.addColorStop(0,"rgba(255, 224, 158, 0.42)"),n.addColorStop(1,"rgba(255, 224, 158, 0)"),e.fillStyle=n,e.beginPath(),e.arc(64,64,60,0,Math.PI*2),e.fill(),e.fillStyle="#f6ecd6",e.strokeStyle="#4a321f",e.lineWidth=4.5,e.beginPath(),e.arc(64,58,39,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="rgba(168, 126, 76, 0.45)",e.lineWidth=2,e.beginPath(),e.arc(64,58,33,0,Math.PI*2),e.stroke(),e.lineCap="round",e.lineJoin="round",i==="chop")e.fillStyle="#c89b62",e.strokeStyle="#4a301a",e.lineWidth=3,e.beginPath(),e.roundRect(42,62,44,16,4),e.fill(),e.stroke(),e.fillStyle="#d96b27",e.beginPath(),e.arc(54,62,5,0,Math.PI*2),e.fill(),e.fillStyle="#5c8c42",e.beginPath(),e.arc(64,61,4.5,0,Math.PI*2),e.fill(),e.fillStyle="#cbd2d6",e.strokeStyle="#3b2818",e.beginPath(),e.moveTo(54,54),e.lineTo(79,40),e.lineTo(82,46),e.lineTo(58,59),e.closePath(),e.fill(),e.stroke();else if(i==="meal"){e.fillStyle="#b95c34",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.arc(64,58,20,0,Math.PI),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#e09b4a",e.beginPath(),e.ellipse(64,58,19,6,0,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=2.8;for(const r of[56,65,73])e.beginPath(),e.moveTo(r,48),e.quadraticCurveTo(r-3,41,r+2,35),e.stroke()}else if(i==="pot"||i==="warm"){e.fillStyle="#b96534",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.roundRect(44,56,40,22,7),e.fill(),e.stroke(),e.beginPath(),e.moveTo(41,56),e.lineTo(87,56),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=3;for(const r of[54,64,74])e.beginPath(),e.moveTo(r,49),e.quadraticCurveTo(r-4,42,r+2,35),e.stroke()}else if(i==="tools")e.strokeStyle="#5a3a22",e.lineWidth=5,e.beginPath(),e.moveTo(47,74),e.lineTo(75,46),e.stroke(),e.fillStyle="#6b6762",e.strokeStyle="#3b2818",e.lineWidth=3,e.save(),e.translate(73,48),e.rotate(Math.PI/4),e.beginPath(),e.roundRect(-13,-7,26,13,3),e.fill(),e.stroke(),e.restore(),e.strokeStyle="#c28d4b",e.lineWidth=3,e.beginPath(),e.arc(54,46,7,.3,Math.PI*1.6),e.stroke();else if(i==="radio"){e.fillStyle="#c97b2c",e.beginPath(),e.arc(64,66,6,0,Math.PI*2),e.fill(),e.strokeStyle="#8c521c",e.lineWidth=3.4;for(const r of[14,23,31])e.beginPath(),e.arc(64,66,r,-Math.PI*.78,-Math.PI*.22),e.stroke()}else i==="water"?(e.fillStyle="#5b96b8",e.strokeStyle="#2d4b5e",e.lineWidth=3.2,e.beginPath(),e.moveTo(64,34),e.bezierCurveTo(80,54,82,74,64,77),e.bezierCurveTo(46,74,48,54,64,34),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.65)",e.beginPath(),e.ellipse(58,58,3.5,6,-.3,0,Math.PI*2),e.fill()):i==="rest"&&(e.fillStyle="#73829e",e.strokeStyle="#364154",e.lineWidth=3,e.beginPath(),e.arc(60,58,17,.4,Math.PI*1.75),e.quadraticCurveTo(54,58,66,44),e.fill(),e.stroke(),e.fillStyle="#524030",e.font="bold 20px Georgia, serif",e.fillText("z",72,54));const s=new Rs(t);return s.colorSpace=Ve,s.needsUpdate=!0,s}class T1{constructor(){re(this,"fxGroup",new le);re(this,"anchors",new Map);re(this,"iconSprites",new Map);re(this,"iconTextures",new Map);re(this,"particles",[]);re(this,"radioRings",[]);re(this,"sawdustGeo",new Fs(.055,.025,.035));re(this,"dropletGeo",new en(.042,6,5));re(this,"ringGeo",new po(.1,.145,22));re(this,"fxTimers",{counter:0,workbench:0,radio:0,well:0});re(this,"craftCategory","wood")}setCraftCategory(t){this.craftCategory=t}register(t){this.anchors.set(t.id,t);let e=this.iconTextures.get(t.icon);e||(e=w1(t.icon),this.iconTextures.set(t.icon,e));const n=new Kc({map:e,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),s=new Jc(n);s.position.set(t.iconPos.x,t.iconPos.y,t.iconPos.z),s.scale.set(.68,.68,1),s.renderOrder=10,this.fxGroup.add(s),this.iconSprites.set(t.id,s)}get(t){return this.anchors.get(t)}all(){return[...this.anchors.values()]}isUnlocked(t,e){const n=this.anchors.get(t);return n?e[n.zone]>=n.minTier:!1}reserve(t,e){const n=this.anchors.get(t);return!n||n.occupantId&&n.occupantId!==e?!1:(this.releaseByOccupant(e),n.occupantId=e,!0)}releaseByOccupant(t){for(const e of this.anchors.values())e.occupantId===t&&(e.occupantId=null)}getAnchorOf(t){for(const e of this.anchors.values())if(e.occupantId===t)return e;return null}getActiveStationIds(){const t=new Set;for(const e of this.anchors.values())e.occupantId&&t.add(e.id);return t}pickNpcAnchor(t,e,n){const s=[];for(const r of n){const o=this.anchors.get(r);o&&(e[o.zone]<o.minTier||o.occupantId&&o.occupantId!==t||s.push(o))}return s.length===0?null:s[Math.floor(Math.random()*s.length)]}update(t,e,n){for(const l of this.anchors.values()){const c=this.iconSprites.get(l.id);if(!c)continue;const h=l.occupantId!==null&&n[l.zone]>=l.minTier,d=c.material,f=h?.94:0;d.opacity+=(f-d.opacity)*Math.min(1,t*7),c.visible=d.opacity>.02,c.visible&&(c.position.y=l.iconPos.y+Math.sin(e*3.1+l.iconPos.x)*.09)}const s=this.anchors.get("counter");if(s&&s.occupantId&&n[s.zone]>=s.minTier&&(this.fxTimers.counter+=t,this.fxTimers.counter>=.22)){this.fxTimers.counter=0;const l=[14709803,6066498,15913364];for(let c=0;c<2;c++){const h=new Ue({color:l[Math.floor(Math.random()*l.length)],transparent:!0,opacity:.94}),d=new Dt(this.sawdustGeo,h);d.position.set(s.faceTarget.x-.05+(Math.random()-.5)*.24,1.23,s.faceTarget.z+.06+(Math.random()-.5)*.16),this.fxGroup.add(d),this.particles.push({mesh:d,vel:new D((Math.random()-.5)*.9,.85+Math.random()*.55,(Math.random()-.5)*.6),age:0,maxAge:.55+Math.random()*.2,kind:"sawdust"})}}const r=this.anchors.get("workbench");if(r&&r.occupantId&&n[r.zone]>=r.minTier&&(this.fxTimers.workbench+=t,this.fxTimers.workbench>=.24)){this.fxTimers.workbench=0;for(let l=0;l<2;l++){const c=r.occupantId==="erik"?"wood":this.craftCategory,h={wood:[15056514,13211220],electronics:[16757575,16769162],textile:[14272419,11030591],items:[14212578,11569738]},d=new Ue({color:h[c][l%2],transparent:!0,opacity:.92}),f=new Dt(c==="electronics"?this.dropletGeo:this.sawdustGeo,d);c==="electronics"&&f.scale.setScalar(.55+Math.random()*.35),f.position.set(r.faceTarget.x+(Math.random()-.5)*.7,1.15,r.faceTarget.z+(Math.random()-.5)*.4),f.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.fxGroup.add(f),this.particles.push({mesh:f,vel:c==="electronics"?new D((Math.random()-.5)*1.4,1.3+Math.random()*.8,(Math.random()-.5)*1):new D((Math.random()-.5)*1.1,.9+Math.random()*.65,(Math.random()-.5)*.8),age:0,maxAge:c==="electronics"?.4+Math.random()*.2:.65+Math.random()*.25,kind:"sawdust"})}}const o=this.anchors.get("radio");if(o&&o.occupantId&&n[o.zone]>=o.minTier&&(this.fxTimers.radio+=t,this.fxTimers.radio>=.45)){this.fxTimers.radio=0;const l=new Ue({color:16766586,transparent:!0,opacity:.85,side:En,depthWrite:!1}),c=new Dt(this.ringGeo,l);c.position.set(o.faceTarget.x,1.55,o.faceTarget.z+.08),c.rotation.x=-.35,this.fxGroup.add(c),this.particles.push({mesh:c,vel:new D(0,.32,.05),age:0,maxAge:1.05,kind:"ring"})}const a=this.anchors.get("well");if(a&&a.occupantId&&n[a.zone]>=a.minTier&&(this.fxTimers.well+=t,this.fxTimers.well>=.28)){this.fxTimers.well=0;for(let l=0;l<2;l++){const c=new Ue({color:10147051,transparent:!0,opacity:.88}),h=new Dt(this.dropletGeo,c);h.position.set(a.faceTarget.x+(Math.random()-.5)*.45,1.15,a.faceTarget.z+(Math.random()-.5)*.45),this.fxGroup.add(h),this.particles.push({mesh:h,vel:new D((Math.random()-.5)*.8,1.15+Math.random()*.55,(Math.random()-.5)*.8),age:0,maxAge:.65,kind:"droplet"})}}for(let l=this.particles.length-1;l>=0;l--){const c=this.particles[l];if(c.age+=t,c.age>=c.maxAge){this.fxGroup.remove(c.mesh),c.mesh.material.dispose(),this.particles.splice(l,1);continue}const h=c.age/c.maxAge;c.mesh.position.addScaledVector(c.vel,t),c.kind==="sawdust"||c.kind==="droplet"||c.kind==="chop"?c.vel.y-=3.6*t:c.kind==="ring"&&c.mesh.scale.setScalar(1+h*2.8),c.mesh.material.opacity=Math.max(0,(1-h)*.9)}}}const A1={kitchen:{minX:-5.55,maxX:-1.15,minZ:-3.05,maxZ:1.42},bedroom:{minX:.25,maxX:5.45,minZ:-3.05,maxZ:-1.28},workshop:{minX:.25,maxX:5.35,minZ:.92,maxZ:1.48}},lr={minX:-.55,maxX:1.68,minZ:-.75,maxZ:.88},Yr={minX:-6.65,maxX:-.5,minZ:-4.55,maxZ:-3.035},Tl=-2.15,R1=-2.55,C1=-2.55,P1={minX:-1.72,maxX:-.45,minZ:-4.55,maxZ:-2.2},L1=-1.8,D1={minX:-6.65,maxX:-5.12,minZ:-4.55,maxZ:-2.2},I1=-5.04;function U1(i,t=!1){let{x:e,z:n}=i;return ts({x:e,z:n},Yr)?n=Tl:!t&&e>=Yr.minX&&e<=Yr.maxX&&n>=Yr.minZ&&n<R1&&(n=C1),ts({x:e,z:n},P1)&&(e=L1,n=Math.max(n,Tl)),ts({x:e,z:n},D1)&&(e=I1,n=Math.max(n,Tl)),{x:e,z:n}}const df=[{name:"workshop-north-wall-east",rect:{minX:3.05,maxX:6.65,minZ:-.95,maxZ:.78}},{name:"workshop-north-wall-west",rect:{minX:-.65,maxX:1.75,minZ:-.95,maxZ:.78}},{name:"kitchen-divider-south",rect:{minX:-1.02,maxX:.08,minZ:-.92,maxZ:2.35}},{name:"kitchen-divider-north",rect:{minX:-1.02,maxX:.08,minZ:-4.35,maxZ:-2.28}},{name:"ext-north-wall",rect:{minX:-6.65,maxX:6.65,minZ:-4.55,maxZ:-3.22}},{name:"ext-east-wall",rect:{minX:5.65,maxX:6.85,minZ:-4.35,maxZ:2.35}},{name:"ext-south-wall-west",rect:{minX:-6.95,maxX:2.25,minZ:1.65,maxZ:3.78}},{name:"ext-south-wall-east",rect:{minX:3.55,maxX:6.95,minZ:1.65,maxZ:3.78}}],Kn={minX:-6.95,maxX:6.95,minZ:-4.65,maxZ:3.85},N1={minX:-12,maxX:11.8,minZ:-7.5,maxZ:9},F1=[{id:"kitchen-bedroom",a:"kitchen",b:"bedroom",pointA:{x:-1.25,z:-1.65},mid:{x:-.5,z:-1.65},pointB:{x:.32,z:-1.65}},{id:"bedroom-workshop",a:"bedroom",b:"workshop",pointA:{x:2.4,z:-1.32},mid:{x:2.4,z:-.6},pointB:{x:2.4,z:.96}},{id:"kitchen-yard",a:"kitchen",b:"yard",pointA:{x:-5.55,z:-.8},mid:{x:-6.5,z:-.8},pointB:{x:-7.5,z:-.8}},{id:"workshop-yard",a:"workshop",b:"yard",pointA:{x:2.9,z:1.45},mid:{x:2.9,z:2.2},pointB:{x:2.9,z:3.92}}];function ts(i,t){return i.x>=t.minX&&i.x<=t.maxX&&i.z>=t.minZ&&i.z<=t.maxZ}function Qd(i,t){return{x:Math.max(t.minX,Math.min(t.maxX,i.x)),z:Math.max(t.minZ,Math.min(t.maxZ,i.z))}}function Nc(i,t,e){for(let n=1;n<16;n++){const s=n/16;if(ts({x:i.x+(t.x-i.x)*s,z:i.z+(t.z-i.z)*s},e))return!0}return!1}function La(i){return i.x>=-6.5&&i.x<=-.5&&i.z>=-4.2&&i.z<=2.2?"kitchen":i.x>-.5&&i.x<=6.5&&i.z>=-4.2&&i.z<=-.6?"bedroom":i.x>-.5&&i.x<=6.5&&i.z>-.6&&i.z<=2.2?"workshop":"yard"}function tu(i){for(const t of df)if(ts(i,t.rect))return t.name;return ts(i,Yr)?"kitchen-back-furniture":null}function Ea(i,t=!1){let e=i.x,n=i.z;for(const s of df){const r=s.rect;if(e>=r.minX&&e<=r.maxX&&n>=r.minZ&&n<=r.maxZ){const o=Math.abs(e-r.minX),a=Math.abs(r.maxX-e),l=Math.abs(n-r.minZ),c=Math.abs(r.maxZ-n),h=Math.min(o,a,l,c);h===c?n=r.maxZ+.04:h===l?n=r.minZ-.04:h===o?e=r.minX-.04:e=r.maxX+.04}}return U1({x:e,z:n},t)}function eu(i,t=!1){const e=La(i);if(e!=="yard"){let s=Qd(i,A1[e]);if(e==="workshop"&&ts(s,lr)){const r=Math.abs(lr.maxX-s.x);Math.abs(lr.maxZ-s.z)<=r?s.z=lr.maxZ+.06:s.x=lr.maxX+.06}return s=Ea(s,t),{point:s,region:e}}const n=Qd(i,N1);if(ts(n,Kn)){const s=Math.abs(n.x-Kn.minX),r=Math.abs(Kn.maxX-n.x),o=Math.abs(n.z-Kn.minZ),a=Math.abs(Kn.maxZ-n.z),l=Math.min(s,r,o,a);l===s?n.x=Kn.minX-.1:l===r?n.x=Kn.maxX+.1:l===o?n.z=Kn.minZ-.1:n.z=Kn.maxZ+.1}return{point:n,region:"yard"}}function O1(i,t){if(!Nc(i,t,Kn))return[t];const n=[i,...[{x:-7.5,z:-5.2},{x:7.5,z:-5.2},{x:-7.5,z:4.05},{x:7.5,z:4.05}],t],s=n.length,r=new Array(s).fill(1/0),o=new Array(s).fill(-1),a=new Array(s).fill(!1);r[0]=0;for(let h=0;h<s;h++){let d=-1;for(let f=0;f<s;f++)!a[f]&&(d===-1||r[f]<r[d])&&(d=f);if(d===-1||r[d]===1/0)break;a[d]=!0;for(let f=0;f<s;f++){if(a[f]||d===f||Nc(n[d],n[f],Kn))continue;const m=Math.hypot(n[d].x-n[f].x,n[d].z-n[f].z);r[d]+m<r[f]&&(r[f]=r[d]+m,o[f]=d)}}if(o[s-1]===-1)return[t];const l=[];let c=s-1;for(;c!==0&&c!==-1;)l.push(n[c]),c=o[c];return l.reverse()}function Al(i,t,e,n){if(n==="yard"){i.push(...O1(t,e));return}n==="workshop"&&Nc(t,e,lr)&&i.push({x:1.95,z:1.15}),i.push(e)}function $i(i,t,e=!1){const n=eu(i,e),s=eu(t,e),r=n.point,o=s.point;if(n.region===s.region){const m=[];return Al(m,r,o,n.region),m}const a=[{region:n.region,portals:[]}],l=new Set([n.region]);let c=null;for(;a.length>0;){const m=a.shift();for(const _ of F1){let v=null,g=!0;if(_.a===m.region?(v=_.b,g=!0):_.b===m.region&&(v=_.a,g=!1),!v||l.has(v))continue;const p=[...m.portals,{portal:_,forward:g}];if(v===s.region){c=p;break}l.add(v),a.push({region:v,portals:p})}if(c)break}if(!c)return[o];const h=[];let d=r,f=n.region;for(const m of c){const _=m.forward?m.portal.pointA:m.portal.pointB,v=m.forward?m.portal.pointB:m.portal.pointA;Al(h,d,_,f),h.push(m.portal.mid),h.push(v),d=v,f=m.forward?m.portal.b:m.portal.a}return Al(h,d,o,f),h}const wa={kitchen:{1:{virke:4,ved:3},2:{virke:8,ved:6}},workshop:{1:{virke:5,ved:2},2:{virke:10,ved:4}},bedroom:{1:{virke:4,ved:3},2:{virke:8,ved:5}},yard:{1:{virke:5,ved:2,vatten:2},2:{virke:10,ved:5,vatten:4}}},nu="solstorm_hd2d_state_v2";function pn(i){return Math.max(0,Math.min(100,Math.round(i)))}function ra(){return{day:1,freeUpgrades:!0,tableMealServed:!1,mealsCookedTotal:0,resources:{ved:10,ravaror:6,vatten:8,virke:6,maltider:2,radioSignal:0},zoneTiers:{kitchen:0,workshop:0,bedroom:0,yard:0},characters:{player:{id:"player",name:"Spelaren",role:"Överlevare · Bas 1",portraitUrl:"../assets/animations/life/player-idle-strip.webp",needs:{hunger:76,energi:84,varme:74,humor:78},skills:{matlagning:{level:1,xp:15,xpToNext:100},snickeri:{level:1,xp:10,xpToNext:100},overlevnad:{level:1,xp:20,xpToNext:100}},equipment:[{id:"knife",name:"Skärkniv",slot:"Verktyg",bonus:"+15% matlagning",icon:"🔪"},{id:"sweater",name:"Ylletröja",slot:"Kläder",bonus:"+12 värme",icon:"🧶"},{id:"pack",name:"Fältryggsäck",slot:"Bärsäck",bonus:"+4 bärkapacitet",icon:"🎒"}]},erik:{id:"erik",name:"Erik",role:"Gårdshjälp · Snickare",portraitUrl:"../assets/animations/life/erik-idle-strip.webp",needs:{hunger:56,energi:76,varme:70,humor:72},skills:{matlagning:{level:1,xp:5,xpToNext:100},snickeri:{level:2,xp:35,xpToNext:140},overlevnad:{level:1,xp:40,xpToNext:100}},equipment:[{id:"belt",name:"Snickarbälte",slot:"Verktyg",bonus:"+15% snickeri",icon:"🔨"},{id:"boots",name:"Gummistövlar",slot:"Skor",bonus:"Tålig på gården",icon:"🥾"}]}}}}class z1{constructor(){re(this,"state");re(this,"listeners",new Set);this.state=this.load()}load(){var t,e;try{const n=window.localStorage.getItem(nu);if(!n)return ra();const s=JSON.parse(n),r=ra();return{day:typeof s.day=="number"?s.day:r.day,freeUpgrades:typeof s.freeUpgrades=="boolean"?s.freeUpgrades:!0,tableMealServed:typeof s.tableMealServed=="boolean"?s.tableMealServed:!1,mealsCookedTotal:typeof s.mealsCookedTotal=="number"?s.mealsCookedTotal:0,resources:{...r.resources,...s.resources||{}},zoneTiers:{...r.zoneTiers,...s.zoneTiers||{}},characters:{player:(t=s.characters)!=null&&t.player?{...r.characters.player,...s.characters.player}:r.characters.player,erik:(e=s.characters)!=null&&e.erik?{...r.characters.erik,...s.characters.erik}:r.characters.erik}}}catch{return ra()}}save(){try{window.localStorage.setItem(nu,JSON.stringify(this.state))}catch{}for(const t of this.listeners)t()}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}get(){return this.state}reset(){this.state=ra(),this.save()}setFreeUpgrades(t){this.state.freeUpgrades=t,this.save()}setTableMealServed(t){this.state.tableMealServed=t,this.save()}setZoneTier(t,e){this.state.zoneTiers[t]=e,this.save()}canAffordUpgrade(t,e){if(this.state.freeUpgrades||e===0)return!0;const n=wa[t][e],s=this.state.resources;return s.virke>=n.virke&&s.ved>=n.ved&&s.vatten>=(n.vatten??0)}payUpgradeIfEnabled(t,e){if(this.state.freeUpgrades||e===0)return!0;if(!this.canAffordUpgrade(t,e))return!1;const n=wa[t][e];return this.state.resources.virke-=n.virke,this.state.resources.ved-=n.ved,n.vatten&&(this.state.resources.vatten-=n.vatten),this.save(),!0}addXp(t,e,n){const s=this.state.characters[t].skills[e];s.xp+=n;let r=!1;for(;s.xp>=s.xpToNext;)s.xp-=s.xpToNext,s.level+=1,s.xpToNext=Math.round(s.xpToNext*1.38),r=!0;return r}completeMealCook(t){const e=this.state.resources;e.ravaror>0&&(e.ravaror-=1),e.vatten>0&&(e.vatten-=1),e.ved>0&&(e.ved-=1);const n=this.state.characters.player.skills.matlagning.level>=2?1:0,s=(t===0?1:t===1?2:3)+n;e.maltider+=s,this.state.mealsCookedTotal+=1,this.state.tableMealServed=!0;const r=this.state.characters.player.needs;r.varme=pn(r.varme+8),r.humor=pn(r.humor+6),r.energi=pn(r.energi-4);const o=this.addXp("player","matlagning",28);return this.save(),{yieldMeals:s,leveledUp:o}}eatTableMeal(t,e=!0){e&&this.state.resources.maltider>0&&(this.state.resources.maltider-=1),e&&(this.state.tableMealServed=!1);const n=this.state.characters[t].needs,s=n.hunger,r=n.humor;return n.hunger=pn(n.hunger+34),n.humor=pn(n.humor+18),n.energi=pn(n.energi+10),n.varme=pn(n.varme+8),this.save(),{hungerGain:n.hunger-s,humorGain:n.humor-r}}completeWellDraw(t,e){const n=e===2?4:e===1?3:2;this.state.resources.vatten+=n,this.state.characters[t].needs.energi=pn(this.state.characters[t].needs.energi-4);const s=this.addXp(t,"overlevnad",18);return this.save(),{waterGain:n,leveledUp:s}}completeWorkbenchCraft(t,e){const n=this.state.characters.player.equipment.some(l=>l.id==="toolbox"),s=(e===2?4:e===1?3:2)+(n?1:0);this.state.resources.virke+=s,this.state.characters[t].needs.energi=pn(this.state.characters[t].needs.energi-5);const r=this.addXp(t,"snickeri",24);let o=null;const a=this.state.characters.player.equipment;return e>=1&&!n&&(a.push({id:"toolbox",name:"Verktygslåda",slot:"Verktyg",bonus:"+1 Virke vid snickeri",icon:"🧰"}),o="Verktygslåda"),this.save(),{virkeGain:s,leveledUp:r,unlockedGear:o}}completeRadioScan(t){this.state.resources.radioSignal+=1,this.state.characters[t].needs.humor=pn(this.state.characters[t].needs.humor+10);const e=this.addXp(t,"overlevnad",25);return this.save(),{signals:this.state.resources.radioSignal,leveledUp:e}}completeBedRest(t,e){const n=this.state.characters[t].needs;n.energi=pn(n.energi+(e===2?32:e===1?24:18)),n.varme=pn(n.varme+(e===2?14:8)),n.humor=pn(n.humor+8),this.save()}advanceDay(t){this.state.day+=1;const e=this.state.resources,n=this.state.zoneTiers,s=Math.max(1,3-n.kitchen+(t?1:0));e.ved=Math.max(0,e.ved-s),e.vatten=Math.max(0,e.vatten-2),e.maltider>0&&(e.maltider-=1);const r=n.yard===2?4:n.yard===1?2:0,o=n.yard===2?2:1;e.ravaror+=r,e.ved+=o;for(const l of["player","erik"]){const c=this.state.characters[l].needs;c.hunger=pn(c.hunger-14),c.energi=pn(c.energi+10);const h=(n.kitchen+n.bedroom)*3-(t?12:4);c.varme=pn(c.varme+h),c.humor=pn(c.humor+(n.kitchen>=2?4:0)-(c.hunger<30?8:0))}this.save();const a=r>0?" · +"+r+" Råvaror från gården":"";return{summary:"Dag "+this.state.day+" · -"+s+" Ved, -2 Vatten"+a}}getMilestones(){const t=this.state,e=t.zoneTiers,n=t.resources,s=["kitchen","workshop","bedroom","yard"].filter(a=>e[a]===2).length,r=[{id:"m1",title:"Laga första måltiden i köket",done:t.mealsCookedTotal>=1,progressText:Math.min(1,t.mealsCookedTotal)+"/1"},{id:"m2",title:"Uppgradera Köket till T1",done:e.kitchen>=1,progressText:e.kitchen>=1?"Klar":"Bas"},{id:"m3",title:"Samla förråd (10 Vatten & 8 Virke)",done:n.vatten>=10&&n.virke>=8,progressText:n.vatten+"/10 V · "+n.virke+"/8 Vi"},{id:"m4",title:"Lyssna på radion (1 signal)",done:n.radioSignal>=1,progressText:Math.min(1,n.radioSignal)+"/1"},{id:"m5",title:"Bygg ut hela Bondgården (alla 4 rum T2)",done:s===4,progressText:s+"/4 T2"}],o=r.filter(a=>a.done).length;return{milestones:r,readinessPct:Math.round(o/r.length*100)}}}const B1={matlagning:{name:"Matlagning",ico:"🍲"},snickeri:{name:"Snickeri",ico:"🪚"},overlevnad:{name:"Överlevnad",ico:"🧭"}},k1={kitchen:"Köket",workshop:"Verkstaden",bedroom:"Sovrum & Radio",yard:"Gården"};function oa(i,t,e,n){return'<div class="need-row'+(e<35?" need-low":"")+'"><div class="need-head"><span>'+t+" "+i+"</span><strong>"+e+'%</strong></div><div class="bar-track"><div class="bar-fill '+n+'" style="width:'+e+'%"></div></div></div>'}function H1(i){const t=["matlagning","snickeri","overlevnad"].map(n=>{const s=i.skills[n],r=Math.min(100,Math.round(s.xp/Math.max(1,s.xpToNext)*100)),o=B1[n];return'<div class="skill-row"><div class="skill-head"><span>'+o.ico+" "+o.name+'</span><span class="lv-pill">Nivå '+s.level+" · "+s.xp+"/"+s.xpToNext+' XP</span></div><div class="bar-track xp-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></div>'}).join(""),e=i.equipment.map(n=>'<div class="gear-card"><span class="gear-ico">'+n.icon+'</span><div class="gear-meta"><strong>'+n.name+"</strong><span>"+n.slot+" · "+n.bonus+"</span></div></div>").join("");return'<div class="char-hero"><div class="char-portrait" style="background-image:url('+i.portraitUrl+')"></div><div class="char-intro"><h3>'+i.name+"</h3><p>"+i.role+'</p></div></div><section class="sheet-sec"><h4>Behov</h4><div class="needs-grid">'+oa("Hunger","🍲",i.needs.hunger,"fill-hunger")+oa("Energi","⚡",i.needs.energi,"fill-energy")+oa("Värme","🔥",i.needs.varme,"fill-warmth")+oa("Humör","☀",i.needs.humor,"fill-morale")+'</div></section><section class="sheet-sec"><h4>Färdigheter</h4>'+t+'</section><section class="sheet-sec"><h4>Utrustning</h4><div class="gear-grid">'+e+"</div></section>"}class G1{constructor(t,e){re(this,"activeTab","player");re(this,"isOpen",!1);re(this,"resBarEl");re(this,"dayBadgeEl");re(this,"modalEl");re(this,"bodyEl");re(this,"tabBtns");var n,s;this.store=t,this.cb=e,this.resBarEl=document.getElementById("res-bar"),this.dayBadgeEl=document.getElementById("day-badge"),this.modalEl=document.getElementById("sheet-modal"),this.bodyEl=document.getElementById("sheet-body"),this.tabBtns=document.querySelectorAll(".sheet-tab"),(n=document.getElementById("btn-sheet"))==null||n.addEventListener("click",()=>this.open("player")),(s=document.getElementById("sheet-close"))==null||s.addEventListener("click",()=>this.close()),this.modalEl.addEventListener("click",r=>{r.target===this.modalEl&&this.close()}),this.tabBtns.forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.tab;o&&this.setTab(o)})}),this.store.subscribe(()=>this.render()),this.render()}open(t="player"){this.isOpen=!0,this.activeTab=t,this.modalEl.classList.remove("hidden"),this.render()}close(){this.isOpen=!1,this.modalEl.classList.add("hidden")}setTab(t){this.activeTab=t,this.render()}isDrawerOpen(){return this.isOpen}render(){var l,c,h;const t=this.store.get(),e=t.resources;this.dayBadgeEl.textContent="Dag "+t.day;const n=t.tableMealServed?'<span class="res-chip res-waiting" title="Mat står på bordet">🍽 På bordet</span>':"";if(this.resBarEl.innerHTML='<span class="res-chip" title="Ved">🪵 <b>'+e.ved+'</b><small>Ved</small></span><span class="res-chip" title="Råvaror">🥕 <b>'+e.ravaror+'</b><small>Råv</small></span><span class="res-chip" title="Vatten">💧 <b>'+e.vatten+'</b><small>Vat</small></span><span class="res-chip" title="Virke">🪚 <b>'+e.virke+'</b><small>Virke</small></span><span class="res-chip" title="Måltider">🍲 <b>'+e.maltider+"</b><small>Mat</small></span>"+n+'<button id="btn-next-day" class="next-day-btn" type="button">+1 Dag</button>',(l=document.getElementById("btn-next-day"))==null||l.addEventListener("click",()=>this.cb.onAdvanceDay()),!this.isOpen)return;if(this.tabBtns.forEach(d=>d.classList.toggle("active",d.dataset.tab===this.activeTab)),this.activeTab==="player"||this.activeTab==="erik"){this.bodyEl.innerHTML=H1(t.characters[this.activeTab]);return}const{milestones:s,readinessPct:r}=this.store.getMilestones(),o=s.map(d=>'<div class="ms-row'+(d.done?" ms-done":"")+'"><span class="ms-check">'+(d.done?"✓":"○")+'</span><span class="ms-title">'+d.title+'</span><span class="ms-prog">'+d.progressText+"</span></div>").join(""),a=["kitchen","workshop","bedroom","yard"].map(d=>{const f=t.zoneTiers[d],m=f===0?"Bas":"T"+f,_=wa[d][1],v=wa[d][2],g=f===2?"Fullt utbyggd (T2)":(()=>{const p=f===0?_:v,R=p.vatten?", "+p.vatten+" Vatten":"";return"Nästa (T"+(f+1)+"): "+p.virke+" Virke, "+p.ved+" Ved"+R})();return'<div class="cost-row"><div><strong>'+k1[d]+'</strong> <span class="tier-tag">'+m+'</span><div class="cost-sub">'+g+'</div></div><span class="free-badge">'+(t.freeUpgrades?"Gratis i testläge":"Kostnad aktiv")+"</span></div>"}).join("");this.bodyEl.innerHTML='<div class="base-banner"><div><strong>Bas 1: Bondgården</strong><span>1 / 9 baser · Radiosignaler: '+e.radioSignal+'</span></div><span class="free-badge big">'+(t.freeUpgrades?"Gratis i testläge":"Betalningsläge")+'</span></div><section class="sheet-sec"><div class="need-head"><span>Bas-beredskap</span><strong>'+r+'%</strong></div><div class="bar-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></section><section class="sheet-sec"><h4>Milstolpar</h4>'+o+'</section><section class="sheet-sec"><h4>Planerade uppgraderingskostnader</h4>'+a+'</section><div class="sheet-footer"><label class="free-toggle"><input id="chk-free-upg" type="checkbox" '+(t.freeUpgrades?"checked":"")+' /> Gratis uppgraderingar (testläge)</label><button id="btn-reset-save" class="reset-btn" type="button">Nollställ</button></div>',(c=document.getElementById("chk-free-upg"))==null||c.addEventListener("change",d=>{this.store.setFreeUpgrades(d.target.checked)}),(h=document.getElementById("btn-reset-save"))==null||h.addEventListener("click",()=>this.cb.onResetState())}}class V1{constructor(t){re(this,"root");re(this,"selected","wood");re(this,"visible",!1);const e=document.createElement("div");e.id="craft-picker",e.className="craft-picker hidden",e.setAttribute("role","toolbar"),e.setAttribute("aria-label","Välj vad du vill tillverka");const n=document.createElement("span");n.className="craft-picker-title",n.textContent="Tillverka",e.appendChild(n);for(const s of E1){const r=hr[s],o=document.createElement("button");o.type="button",o.className="craft-cat-btn"+(s===this.selected?" active":""),o.dataset.craft=s,o.title=r.label+" · "+r.benchPropHint,o.setAttribute("aria-label",r.label),o.innerHTML='<span class="craft-cat-ico">'+r.icon+'</span><span class="craft-cat-lbl">'+r.shortLabel+"</span>",o.addEventListener("click",a=>{a.stopPropagation(),t(s)}),e.appendChild(o)}for(const s of["pointerdown","pointerup","click"])e.addEventListener(s,r=>r.stopPropagation());document.getElementById("app").appendChild(e),this.root=e}setSelected(t){this.selected=t,this.root.querySelectorAll(".craft-cat-btn").forEach(e=>{const n=e.dataset.craft===t;e.classList.toggle("active",n),e.setAttribute("aria-pressed",n?"true":"false")})}getSelected(){return this.selected}setVisible(t){t!==this.visible&&(this.visible=t,this.root.classList.toggle("hidden",!t))}isVisible(){return this.visible}}const is="../assets/animations/",Ii=document.getElementById("scene"),Ui=new m1({canvas:Ii,antialias:!0,powerPreference:"high-performance"});Ui.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Ui.setSize(window.innerWidth,window.innerHeight);Ui.outputColorSpace=Ve;Ui.toneMapping=pu;Ui.toneMappingExposure=1.06;Ui.shadowMap.enabled=!0;Ui.shadowMap.type=uu;const dn=new F0,uf=new Yt("#d8cdb8"),W1=new Yt("#cfdbe3"),X1=new Yt("#121b2a");dn.background=uf.clone();dn.fog=new $c("#d8cdb8",.014);const Dn=new kn(34,window.innerWidth/window.innerHeight,.5,95),ff=new Tm(16774366,7037e3,.92);dn.add(ff);const Gn=new Pm(16770749,1.55);Gn.position.set(14,21,12);Gn.castShadow=!0;Gn.shadow.mapSize.set(1024,1024);Gn.shadow.camera.left=-18;Gn.shadow.camera.right=18;Gn.shadow.camera.top=16;Gn.shadow.camera.bottom=-16;Gn.shadow.camera.near=2;Gn.shadow.camera.far=52;Gn.shadow.bias=-8e-4;dn.add(Gn);const Cr=new wm,Da=g1(),Ce=b1(Da,Cr);dn.add(Ce.root);const De=new T1;for(const i of Ce.anchors)De.register(i);dn.add(De.fxGroup);const iu=new Set(["idle","walk","chop","cook","carry","carry_slow","carry_box","place_box","eat","craft","radio","craft_wood","craft_electronics","craft_textile","craft_items"]),su=new Set(["idle","walk","eat","craft"]),ee=new lo(Cr,{idle:{url:is+"life/player-idle-strip.webp",frames:6,fps:4.5},walk:{url:is+"life/player-walk-strip.webp",frames:6,fps:8},chop:{url:"./sprites/player-chop-strip.webp",frames:4,fps:6.5},cook:{url:"./sprites/player-stove-strip.webp",frames:4,fps:4.8},carry:{url:"./sprites/player-carry-strip.webp",frames:4,fps:7.5},carry_slow:{url:"./sprites/player-carry-strip.webp",frames:4,fps:5.4},carry_box:{url:"./sprites/player-carry-box-strip.webp",frames:8,fps:6.5},place_box:{url:"./sprites/player-place-box-strip.webp",frames:6,fps:3.6,loop:!1},eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6},craft:{url:"./sprites/player-workshop-strip.webp",frames:4,fps:5.5},..._1,radio:{url:"./sprites/player-radio-strip.webp",frames:4,fps:4.2}},"idle",1.88,Da.contactShadow,.54);ee.group.position.set(-3.1,.28,-1.35);dn.add(ee.group);const ce=new lo(Cr,{idle:{url:is+"life/erik-idle-strip.webp",frames:6,fps:4.5},walk:{url:is+"life/erik-walk-strip.webp",frames:6,fps:8},eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8},craft:{url:"./sprites/erik-workshop-strip.webp",frames:4,fps:5.5}},"idle",1.92,Da.contactShadow,.54);ce.group.position.set(1.2,0,5.2);dn.add(ce.group);const wi=new lo(Cr,{idle:{url:is+"life/cat-tabby-idle-strip.webp",frames:6,fps:3.5},walk:{url:is+"life/cat-tabby-roam-strip.webp",frames:8,fps:8}},"idle",.86,Da.contactShadow,.28);wi.group.position.set(2.4,.28,-1.8);dn.add(wi.group);const Ki=new nf(Cr,{...v1,portraitUrl:is+"life/player-idle-strip.webp"}),Ji=new nf(Cr,{...x1,portraitUrl:is+"life/erik-idle-strip.webp"});dn.add(Ki.group);dn.add(Ji.group);function Y1(){var s,r,o,a;const i=li;if(Ki.group.visible=i,Ji.group.visible=i,(s=ee.setBodyVisible)==null||s.call(ee,!i),(r=ce.setBodyVisible)==null||r.call(ce,!i),Ce.setSeatedBodiesHidden(i),!i)return;const t=Ce.getSeatedPositions(),e=t.player??{x:ee.group.position.x,z:ee.group.position.z},n=t.erik??{x:ce.group.position.x,z:ce.group.position.z};Ki.placeAt(e.x,e.z,.28),Ji.placeAt(n.x,n.z,.28),Ki.setFacingLeft(((o=ee.getFlipX)==null?void 0:o.call(ee))??!1),Ji.setFacingLeft(((a=ce.getFlipX)==null?void 0:a.call(ce))??!1),Ki.update(Dn),Ji.update(Dn)}const Li=new Dt(new po(.18,.34,24),new Ue({color:16770227,transparent:!0,opacity:0,side:En,depthWrite:!1}));Li.rotation.x=-Math.PI/2;Li.visible=!1;dn.add(Li);let qr=99;function q1(i,t,e){Li.position.set(i,t+.04,e),Li.scale.setScalar(.5),Li.visible=!0,qr=0}const pa=[],Z1=new oi(.12,0);function $1(i){const t=[16768931,15906155,16774624,14187594];for(let e=0;e<16;e++){const n=new Dt(Z1,new Ue({color:t[e%t.length],transparent:!0,opacity:.9})),s=e/16*Math.PI*2+Math.random()*.4,r=1.4+Math.random()*2.1;n.position.copy(i).add(new D((Math.random()-.5)*1.6,.2,(Math.random()-.5)*1.6)),dn.add(n),pa.push({mesh:n,vel:new D(Math.cos(s)*r,1.8+Math.random()*1.8,Math.sin(s)*r),life:0,maxLife:.65+Math.random()*.35})}}const Ia=260,ma=new Float32Array(Ia*3),pf=new Float32Array(Ia);for(let i=0;i<Ia;i++)ma[i*3]=(Math.random()-.5)*32,ma[i*3+1]=Math.random()*14,ma[i*3+2]=(Math.random()-.5)*28,pf[i]=1.1+Math.random()*1.3;const ch=new nn;ch.setAttribute("position",new Un(ma,3));const hh=new Cc(ch,new Sa({color:16251903,size:.22,transparent:!0,opacity:.85,depthWrite:!1}));hh.visible=!1;dn.add(hh);let ws=!1,Yn=!1,li=!1,Rn=0,Rl=0;const $e=new z1,dr=$e.get(),we={kitchen:dr.zoneTiers.kitchen,workshop:dr.zoneTiers.workshop,bedroom:dr.zoneTiers.bedroom,yard:dr.zoneTiers.yard},Fc=["Base","T1","T2"],K1={kitchen:"Kitchen",workshop:"Workshop",bedroom:"Bedroom & Radio",yard:"Yard"},Cl=document.getElementById("toast"),mf=document.getElementById("hint"),Zr=document.getElementById("btn-action");let ru=0;function Fe(i){Cl.textContent=i,Cl.classList.add("show"),mf.classList.add("faded"),window.clearTimeout(ru),ru=window.setTimeout(()=>Cl.classList.remove("show"),2e3)}function gf(){document.querySelectorAll(".upg-btn").forEach(i=>{const t=i.dataset.zone,e=we[t];Ce.setZoneTier(t,e),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=Fc[e])})}const Ua=new G1($e,{onAdvanceDay:()=>{const{summary:i}=$e.advanceDay(Yn);Fe(i)},onResetState:()=>{$e.reset();const i=$e.get();for(const t of["kitchen","workshop","bedroom","yard"])we[t]=i.zoneTiers[t];Ti=!1,ci=!1,Ce.setMealServed(!1),gf(),Fe("Testdata nollställd (Dag 1)")}}),Oc=new V1(i=>{fh(i)});gf();Ce.setMealServed(dr.tableMealServed);document.querySelectorAll(".upg-btn").forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.zone,e=(we[t]+1)%3;if(!$e.payUpgradeIfEnabled(t,e)){Fe("För lite resurser (slå på Gratis i testläge i Bas-fliken)");return}we[t]=e,$e.setZoneTier(t,e),Ce.setZoneTier(t,e),St&&St.zone===t&&e<St.minTier&&(De.releaseByOccupant("player"),St=null,ee.setAnim("idle")),Oe&&Oe.zone===t&&e<Oe.minTier&&(Oe=null),de&&de.zone===t&&e<de.minTier&&(De.releaseByOccupant("erik"),de=null,ce.setAnim("idle")),Le&&Le.zone===t&&e<Le.minTier&&(Le=null),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=Fc[e]),$1(Ce.zoneCenters[t]),Fe(`${K1[t]} → ${Fc[e]}`)})});const Pl=document.getElementById("btn-night"),Ll=document.getElementById("btn-snow"),Dl=document.getElementById("btn-cam");Pl.addEventListener("click",()=>{ws=!ws,Pl.setAttribute("aria-pressed",String(ws)),Pl.innerHTML=ws?'<span class="ico">☾</span><span class="lbl">Night</span>':'<span class="ico">☀</span><span class="lbl">Day</span>',Fe(ws?"Night · Warm lanterns lit":"Swedish afternoon sun")});Ll.addEventListener("click",()=>{Yn=!Yn,Ll.setAttribute("aria-pressed",String(Yn)),Ll.innerHTML=Yn?'<span class="ico">❄</span><span class="lbl">Winter</span>':'<span class="ico">❄</span><span class="lbl">Summer</span>',Ce.setSnow(Yn),hh.visible=Yn,Fe(Yn?"Winter snow settled":"Summer meadow restored")});Dl.addEventListener("click",()=>{li=!li,Dl.setAttribute("aria-pressed",String(li)),Dl.innerHTML=li?'<span class="ico">◎</span><span class="lbl">Tactical</span>':'<span class="ico">⌂</span><span class="lbl">Base Cam</span>',Ce.tacticalGroup.visible=li,Fe(li?"Tactical Cam · Sight cone & cover":"Base Cam · 2.5D cutaway")});let Wi=[],Oe=null,St=null;const ou=3.6;let mn="none",Ts=0,Ti=dr.tableMealServed,ci=!1,Cs=0;const J1=2.8;let gn="none",ur=0,Jn="wood",Il="wood",Vr=0;const Ta=[{x:1.4,z:5.2},{x:-2.2,z:4.5},{x:6.2,z:4.6},{x:-4.2,z:4.2}],j1=["workbench","well","utekok"],Q1=.72,t2=2.5;let Xn=[],Le=null,de=null,Xi=1.6,gr=0;function dh(i){((de==null?void 0:de.id)===i||(Le==null?void 0:Le.id)===i)&&(De.releaseByOccupant("erik"),de=null,Le=null,gr=(gr+1)%Ta.length,Xn=$i({x:ce.group.position.x,z:ce.group.position.z},Ta[gr]),Xi=2.6)}function uh(i,t){let e=null,n=1/0;for(const s of cf){const r=De.get(s);if(!r)continue;const o=t!=="player"&&((St==null?void 0:St.id)===s||(Oe==null?void 0:Oe.id)===s),a=t!=="erik"&&((de==null?void 0:de.id)===s||(Le==null?void 0:Le.id)===s);if(o||a)continue;const l=Math.hypot(i.x-r.standPos.x,i.z-r.standPos.z);l<n&&(n=l,e=r)}return e}function e2(){return Bn(de==null?void 0:de.id)||Bn(Le==null?void 0:Le.id)}function n2(){const i=uh({x:ce.group.position.x,z:ce.group.position.z},"erik");i&&(De.releaseByOccupant("erik"),de=null,Le=i,Xn=$i({x:ce.group.position.x,z:ce.group.position.z},i.standPos))}function _f(){if($e.get().tableMealServed||Ti)return Fe("Mat står redan på bordet — ät upp den först!"),!1;const i=De.get("counter");return i?(mn="chop",Ts=0,si(i.standPos,i,!0),Fe("Går till bänken för att laga mat..."),!0):!1}function vf(i){Jn=i,Oc.setSelected(i)}function fh(i){i&&hf(i)&&vf(i);const t=De.get("workbench");return t?we[t.zone]<t.minTier?(si(t.standPos,null),Fe(t.coldMessage),!1):(gn="craft",ur=0,si(t.standPos,t,!1,!0),Fe(hr[Jn].startToast),!0):!1}function ph(){return Ti||$e.get().tableMealServed}function i2(){if(!ph())return!1;if(ci)return!0;let i=uh({x:ee.group.position.x,z:ee.group.position.z},"player");if(!i){if(i=De.get("table_seat_left")??null,!i)return!1;dh(i.id)}return si(i.standPos,i),ci=!0,Cs=0,Fe("Sätter sig och äter varm gryta"),!0}function s2(){if(ci=!1,Cs=0,ph()){const i=e2();$e.eatTableMeal("player",!i),i||(Ti=!1,Ce.setMealServed(!1)),Fe("Mätt & varm (+Hunger, +Energi)")}De.releaseByOccupant("player"),St=null,ee.setAnim("idle")}function si(i,t=null,e=!1,n=!1){ci=!1,Cs=0,e||(mn="none",Ts=0),n||(gn="none",ur=0),De.releaseByOccupant("player"),St=null,Oe=t,t&&dh(t.id);const s=(t==null?void 0:t.id)==="counter"||(t==null?void 0:t.id)==="stove";Wi=$i({x:ee.group.position.x,z:ee.group.position.z},i,s);const r=La(i)==="yard"?0:.28;q1(i.x,r,i.z),mf.classList.add("faded")}function mh(i){if(i==="counter"||i==="stove")return _f();if(i==="workbench")return fh();if((i==="table_serve"||Bn(i))&&ph())return i2();const t=De.get(i);return t?we[t.zone]<t.minTier?(si(t.standPos,null),Fe(t.coldMessage),!1):(si(t.standPos,t),Fe(`Walking to ${t.label}`),!0):!1}let jn=null;Zr.addEventListener("click",()=>{jn&&mh(jn.id)});const au=[{x:-3.2,z:-.7},{x:4.1,z:-1.7},{x:1.8,z:.8},{x:-1.4,z:3.9}];let Ul=[],Nl=1.6,Fl=0;function lu(){const i=(St==null?void 0:St.id)??(Oe==null?void 0:Oe.id);return i==="counter"||i==="stove"}function Ol(i,t,e,n,s=!1){if(t.length===0)return!1;const r=t[0],o=r.x-i.group.position.x,a=r.z-i.group.position.z,l=Math.hypot(o,a);Math.abs(o)>.04&&i.setFlipX(o<0),l<=e*n+.04?(i.group.position.x=r.x,i.group.position.z=r.z,t.shift()):(i.group.position.x+=o/l*e*n,i.group.position.z+=a/l*e*n);const c=Ea({x:i.group.position.x,z:i.group.position.z},s);i.group.position.x=c.x,i.group.position.z=c.z;const h=La(c)==="yard"?0:.28;return i.group.position.y+=(h-i.group.position.y)*Math.min(1,n*12),t.length>0}const Ci=new D(0,.4,.3);let wr=window.innerWidth<520?1.38:.96;function zc(){Ci.x=Math.max(-7.5,Math.min(7.5,Ci.x)),Ci.z=Math.max(-5,Math.min(6.5,Ci.z)),wr=Math.max(.68,Math.min(1.9,wr))}function xf(i){Rl+=((li?1:0)-Rl)*Math.min(1,i*5.5);const e=new D(0,14.5,16.5),n=new D(0,22,6.2),s=e.lerp(n,Rl).multiplyScalar(wr);Dn.position.copy(Ci).add(s),Dn.lookAt(Ci.x,.2,Ci.z)}const zl=new Dm,Bl=new Bt,ni=new Map;let Ls=null,Ps=null,co=!1,_r=0;function r2(i,t){const e=Ii.getBoundingClientRect();Bl.x=(i-e.left)/e.width*2-1,Bl.y=-((t-e.top)/e.height)*2+1,zl.setFromCamera(Bl,Dn);const n=[];for(const o of De.all())for(const a of o.hitMeshes){let l=!0,c=a;for(;c;){if(!c.visible){l=!1;break}c=c.parent}l&&n.push(a)}const s=zl.intersectObjects(n,!1);if(s.length>0){const o=s[0].object.userData.station;if(De.get(o)){mh(o);return}}const r=zl.intersectObjects(Ce.walkableMeshes,!1);if(r.length>0){const o=r[0].point;si({x:o.x,z:o.z},null)}}Ii.addEventListener("pointerdown",i=>{if(!Ua.isDrawerOpen()){if(Ii.setPointerCapture(i.pointerId),ni.set(i.pointerId,{x:i.clientX,y:i.clientY}),ni.size===1)Ls={x:i.clientX,y:i.clientY},Ps={x:i.clientX,y:i.clientY},co=!1;else if(ni.size===2){const t=[...ni.values()];_r=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y),co=!0}}});Ii.addEventListener("pointermove",i=>{if(ni.has(i.pointerId)){if(ni.set(i.pointerId,{x:i.clientX,y:i.clientY}),ni.size===2){const t=[...ni.values()],e=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y);_r>0&&(wr*=_r/Math.max(10,e),zc()),_r=e;return}if(Ls&&Ps){if(Math.hypot(i.clientX-Ls.x,i.clientY-Ls.y)>9&&(co=!0),co){const e=i.clientX-Ps.x,n=i.clientY-Ps.y,s=.024*wr;Ci.x-=e*s,Ci.z-=n*s,zc()}Ps={x:i.clientX,y:i.clientY}}}});Ii.addEventListener("pointerup",i=>{ni.delete(i.pointerId),ni.size===0&&(!co&&Ls&&r2(i.clientX,i.clientY),Ls=null,Ps=null,_r=0)});Ii.addEventListener("pointercancel",i=>{ni.delete(i.pointerId),Ls=null,Ps=null,_r=0});Ii.addEventListener("wheel",i=>{i.preventDefault(),wr*=i.deltaY>0?1.07:.93,zc()},{passive:!1});window.addEventListener("resize",()=>{Dn.aspect=window.innerWidth/window.innerHeight,Dn.updateProjectionMatrix(),Ui.setSize(window.innerWidth,window.innerHeight)});const o2={0:new Yt(11708828),1:new Yt(14143166),2:new Yt(15590095)},a2={0:new Yt(4871531),1:new Yt(6581373),2:new Yt(8156786)},l2=new Yt(16578282),c2=new Yt(14542576),h2=new Yt(6190745),d2=new Yt(16754773),u2=new Yt(16743994),kl=new Yt,cu=new Yt;function Mf(i,t,e){const n=La({x:i,z:t});if(n==="yard")kl.copy(Yn?c2:l2).lerp(h2,Rn);else{const o=we[n];kl.copy(o2[o]).lerp(a2[o],Rn)}let s=0,r=!1;for(const o of Ce.warmLights){if(o.light.intensity<=.05||o.light.parent&&!o.light.parent.visible||o.zone==="yard"!==(n==="yard"))continue;const l=i-o.light.position.x,c=t-o.light.position.z,h=l*l+c*c,d=Math.max(3.2,o.light.distance*.85);if(h<d*d){const f=Math.sqrt(h),_=Math.pow(1-f/d,1.5)*Math.min(1,o.light.intensity/3);o.zone==="kitchen"&&we.kitchen===0&&_>s&&(r=!0),s=Math.min(.78,s+_*(.42+Rn*.36))}}if(e.copy(kl),s>.01){const o=r?u2:d2;e.lerp(o,s*.55),e.r=Math.min(1.08,e.r+s*.22),e.g=Math.min(1.02,e.g+s*.13),e.b=Math.min(.96,e.b+s*.04)}return n==="yard"?Yi.lerp(.78,.42,Rn):Yi.lerp(.72,.48,Rn)}function f2(i,t){return Mf(i.x,i.z,t)}function Hl(i,t){const e=Mf(i.group.position.x,i.group.position.z,cu);i.setLighting(cu,e,t)}let hu=performance.now(),xs=0;const Gl=new Yt;function yf(i){var y,U;requestAnimationFrame(yf);const t=Math.min(.05,(i-hu)/1e3);hu=i,xs+=t,xf(t),Rn+=((ws?1:0)-Rn)*Math.min(1,t*3.8);const n=Yn?W1:uf;Gl.copy(n).lerp(X1,Rn),dn.background.copy(Gl),dn.fog.color.copy(Gl),Gn.intensity=Yi.lerp(Yn?1.45:1.55,.14,Rn),Gn.color.setRGB(Yi.lerp(1,.48,Rn),Yi.lerp(.9,.58,Rn),Yi.lerp(.75,.85,Rn)),ff.intensity=Yi.lerp(.92,.21,Rn),Ce.setNight(Rn);const s=De.getActiveStationIds();Ce.setActiveStations(s);const r=s.has("stove"),o=s.has("workbench"),a=s.has("utekok");for(const T of Ce.warmLights){const I=(!T.light.parent||T.light.parent.visible)&&we[T.zone]>=T.minTier,w=1+Math.sin(xs*7.5+T.light.position.x*2)*T.flicker*.25+Math.sin(xs*13.2)*T.flicker*.12,b=T.zone==="kitchen"?we.kitchen===0?.48:we.kitchen===1?.54:.6:T.zone==="workshop"&&o?.55:.18,F=Yi.lerp(b,1.35,Rn);let Y=1;T.zone==="kitchen"&&r&&(Y=we.kitchen===0?1.48:1.25),T.zone==="workshop"&&o&&(Y=1.38),T.zone==="yard"&&a&&T.light.position.x<-5&&(Y=1.32),T.light.intensity=I?T.baseIntensity*F*w*Y:0}const l=gn==="carry_store";if(Ol(ee,Wi,l?ou*Q1:ou,t,lu()))ee.setAnim(l?"carry_box":mn==="carry_serve"?"carry":"walk");else if(Oe)if(we[Oe.zone]>=Oe.minTier)if(dh(Oe.id),De.reserve(Oe.id,"player"),St=Oe,Oe=null,ee.setFlipX(jd(St)),ee.setAnim(sa(St.verb,iu,{tier:we[St.zone],anchor:St,craftCategory:Jn})),Fe(St.id==="workbench"?hr[Jn].workToast:St.activeToast(we[St.zone])),mn==="chop"&&St.id==="counter")Ts=3.4;else if(mn==="cook"&&St.id==="stove")Ts=3.8;else if(ci&&Bn(St.id))Cs=J1,ee.setAnim("eat");else if(mn==="carry_serve"&&St.id==="table_serve"){const T=$e.completeMealCook(we.kitchen);Ti=!0,Ce.setMealServed(!0);const C=T.leveledUp?" · Matlagning NIVA UPP!":"";Fe(`Mat serverad! +${T.yieldMeals} Måltid (+28 XP)${C}`),n2(),mn="served_pause",Ts=1.1}else if(gn==="craft"&&St.id==="workbench")ur=3.6;else if(gn==="carry_store"&&St.id==="hall_storage"){const T=$e.completeWorkbenchCraft("player",we.workshop);Ce.setCraftStored(!1),ee.setAnim("place_box");const C=T.unlockedGear?` · Ny: ${T.unlockedGear}!`:"";Fe(`${hr[Jn].doneToast} +${T.virkeGain} Virke (+${hr[Jn].xp} XP)${C}`),gn="stored_pause",ur=t2}else(St.id==="well"||St.id==="radio"||St.id==="bed"||St.id==="utekok")&&(Vr=2.8);else Fe(Oe.coldMessage),Oe=null,St=null,mn="none",ee.setAnim("idle");else if(St)if(we[St.zone]>=St.minTier){if(gn==="stored_pause"&&St.id==="hall_storage"?ee.setAnim("place_box"):ee.setAnim(ci&&Bn(St.id)?"eat":sa(St.verb,iu,{tier:we[St.zone],anchor:St,craftCategory:Jn})),ci&&Bn(St.id)&&(Cs-=t,Cs<=0&&s2()),Vr>0&&(Vr-=t,Vr<=0&&St)){const T=St.id;if(T==="workbench"){const C=$e.completeWorkbenchCraft("player",we.workshop),I=C.unlockedGear?` · Ny: ${C.unlockedGear}!`:"";Fe(`+${C.virkeGain} Virke (+24 Snickeri XP)${I}`)}else if(T==="well"){const C=$e.completeWellDraw("player",we.yard);Fe(`+${C.waterGain} Vatten (+18 Överlevnad XP)`)}else if(T==="radio"){const C=$e.completeRadioScan("player");Fe(`Radiosignal #${C.signals} mottagen! (+25 Överlevnad XP)`)}else if(T==="bed")$e.completeBedRest("player",we.bedroom),Fe("Utvilad! +Energi & +Värme");else if(T==="utekok"){const C=$e.completeMealCook(we.yard);Fe(`Utekök klart! +${C.yieldMeals} Måltider (+28 XP)`)}Vr=4.2}if(mn!=="none"&&(Ts-=t,Ts<=0))if(mn==="chop"){const T=De.get("stove");T&&(mn="cook",si(T.standPos,T,!0))}else if(mn==="cook"){const T=De.get("table_serve");T&&(mn="carry_serve",si(T.standPos,T,!0),Fe("Carrying hot stew to the kitchen table..."))}else mn==="served_pause"&&(De.releaseByOccupant("player"),St=null,mn="none",ee.setAnim("idle"));if(gn!=="none"&&(ur-=t,ur<=0))if(gn==="craft"){const T=De.get("hall_storage");T&&(gn="carry_store",si(T.standPos,T,!1,!0),Fe(hr[Jn].carryToast))}else gn==="stored_pause"&&(Ce.setCraftStored(!0),De.releaseByOccupant("player"),St=null,gn="none",ee.setAnim("idle"))}else De.releaseByOccupant("player"),St=null,mn="none",ee.setAnim("idle");else ee.setAnim("idle");{const T=De.get("workbench"),C=!!T&&we[T.zone]>=T.minTier,I=(St==null?void 0:St.id)==="workbench"||(Oe==null?void 0:Oe.id)==="workbench",w=(de==null?void 0:de.id)==="workbench",b=(jn==null?void 0:jn.id)==="workbench",F=C&&!Ua.isDrawerOpen()&&(b||I||gn==="craft");Oc.setVisible(F);const Y=I||gn==="craft"?Jn:w?Il:Jn,q=(St==null?void 0:St.id)==="workbench"||(de==null?void 0:de.id)==="workbench";Ce.setCraftCategoryProps(Y,C&&q),Ce.setWorkbenchCrafting(C&&q),De.setCraftCategory(Y)}let h=null,d=2.45;for(const T of De.all()){if(Bn(T.id)||T.id==="table_serve"||we[T.zone]<T.minTier)continue;const C=Math.hypot(ee.group.position.x-T.standPos.x,ee.group.position.z-T.standPos.z);C<d&&(d=C,h=T)}if(jn=h,jn&&!St?((jn.id==="counter"||jn.id==="stove")&&($e.get().tableMealServed||Ti)?Zr.textContent="Mat står på bordet":Zr.textContent=jn.actionLabel(we[jn.zone]),Zr.classList.remove("hidden")):Zr.classList.add("hidden"),Xn.length>0){const T=Bn(Le==null?void 0:Le.id)?2.85:1.85;Ol(ce,Xn,T,t),ce.setAnim("walk")}else if(Le)if(Bn(Le.id)&&((St==null?void 0:St.id)===Le.id||(Oe==null?void 0:Oe.id)===Le.id)){const T=uh({x:ce.group.position.x,z:ce.group.position.z},"erik");T?(Le=T,Xn=$i({x:ce.group.position.x,z:ce.group.position.z},T.standPos)):(Le=null,Xi=1.5)}else we[Le.zone]>=Le.minTier&&De.reserve(Le.id,"erik")?(de=Le,Le=null,ce.setFlipX(jd(de)),ce.setAnim(sa(de.verb,su,{tier:we[de.zone],anchor:de,craftCategory:Il})),Bn(de.id)?(Xi=9.5,Fe("Erik sat down to enjoy the warm stew!")):Xi=5.5+Math.random()*2.5):(Le=null,Xi=1.2);else if(ce.setAnim(de?sa(de.verb,su,{tier:we[de.zone],anchor:de,craftCategory:Il}):"idle"),Xi-=t,Xi<=0){if(de){if(Bn(de.id)&&(Ti||$e.get().tableMealServed)){const C=ci||Bn(St==null?void 0:St.id)||Bn(Oe==null?void 0:Oe.id),I=$e.eatTableMeal("erik",!C);C||(Ti=!1,Ce.setMealServed(!1)),Fe(`Erik åt upp grytan! +${I.hungerGain} Hunger, +${I.humorGain} Humör`)}else if(de.id==="workbench"){const C=$e.completeWorkbenchCraft("erik",we.workshop);Fe(`Erik snickrade: +${C.virkeGain} Virke`)}else if(de.id==="well"){const C=$e.completeWellDraw("erik",we.yard);Fe(`Erik hämtade vatten: +${C.waterGain} Vatten`)}De.releaseByOccupant("erik"),de=null}const T=Math.random()<.72?De.pickNpcAnchor("erik",we,j1):null;T?(Le=T,Xn=$i({x:ce.group.position.x,z:ce.group.position.z},T.standPos)):(gr=(gr+1)%Ta.length,Xn=$i({x:ce.group.position.x,z:ce.group.position.z},Ta[gr]),Xi=3+Math.random()*2.2)}gn==="stored_pause"&&(St==null?void 0:St.id)==="hall_storage"?(ee.setAnim("place_box"),ee.setPlaybackRate(1),ee.getFrame()>=3&&Ce.setCraftStored(!0)):ee.setPlaybackRate(1),Ce.setStationOccupied("workbench",null);let f=!1,m=!1;for(const T of cf){const C=(St==null?void 0:St.id)===T&&Wi.length===0?{occupant:"player",variant:"eat"}:(de==null?void 0:de.id)===T&&Xn.length===0?{occupant:"erik",variant:"eat"}:null;Ce.setStationOccupied(T,C),(C==null?void 0:C.occupant)==="player"&&(f=!0),(C==null?void 0:C.occupant)==="erik"&&(m=!0)}ee.group.visible=!f,ce.group.visible=!m;const _=Wi.length===0&&St?Ce.getWorktopSurface(St.id):null,v=Xn.length===0&&de?Ce.getWorktopSurface(de.id):null,g=(St==null?void 0:St.id)==="workbench"&&Wi.length===0,p=(de==null?void 0:de.id)==="workbench"&&Xn.length===0,R=gn==="stored_pause"&&(St==null?void 0:St.id)==="hall_storage"&&Wi.length===0,A=((St==null?void 0:St.id)==="counter"||(St==null?void 0:St.id)==="stove")&&Wi.length===0;Jd(ee,g||R||A),Jd(ce,p),_&&(g||R||(St==null?void 0:St.id)==="counter"||(St==null?void 0:St.id)==="stove")&&(ee.group.position.x=_.standPos.x,ee.group.position.z=_.standPos.z,ee.setFlipX(_.facingFlipX)),v&&p&&(ce.group.position.x=v.standPos.x,ce.group.position.z=v.standPos.z,ce.setFlipX(v.facingFlipX));{const T=ee.group.position,C=ce.group.position,I=C.x-T.x,w=C.z-T.z,b=Math.hypot(I,w);if(b>.001&&b<.72&&Wi.length===0&&Xn.length===0){const q=(.72-b)*.5,st=I/b,at=w/b;de?St||(T.x-=st*q,T.z-=at*q):(C.x+=st*q,C.z+=at*q)}const F=Ea({x:T.x,z:T.z},lu());T.x=F.x,T.z=F.z;const Y=Ea({x:C.x,z:C.z});C.x=Y.x,C.z=Y.z}if(Ul.length>0?(Ol(wi,Ul,1.45,t),wi.setAnim("walk")):(wi.setAnim("idle"),Nl-=t,Nl<=0&&(Fl=(Fl+1)%au.length,Ul=$i({x:wi.group.position.x,z:wi.group.position.z},au[Fl]),Nl=2.8+Math.random()*3)),Hl(ee,t),Hl(ce,t),Hl(wi,t),ee.update(t,Dn),ce.update(t,Dn),wi.update(t,Dn),Ce.updateStationStates(t,Dn,f2),Ce.updateProps(xs,Dn),De.update(t,xs,we),window.__hd2dState={playerAnim:ee.getAnim(),playerFrame:ee.getFrame(),playerPos:{x:+ee.group.position.x.toFixed(2),z:+ee.group.position.z.toFixed(2)},playerWallViolation:tu({x:ee.group.position.x,z:ee.group.position.z}),erikPos:{x:+ce.group.position.x.toFixed(2),z:+ce.group.position.z.toFixed(2)},erikWallViolation:tu({x:ce.group.position.x,z:ce.group.position.z}),zoneTiers:{...we},isNight:ws,workingStation:(St==null?void 0:St.id)??null,erikStation:(de==null?void 0:de.id)??null,erikAnim:ce.getAnim(),mealStep:mn,mealServed:Ti,playerEatingMeal:ci,playerEatTimer:+Cs.toFixed(2),workshopStep:gn,craftCategory:Jn,craftPickerVisible:Oc.isVisible(),activeStations:[...s],stationStates:Ce.getStationStates(),playerVisible:ee.group.visible,erikVisible:ce.group.visible,isTactical:li,playerIconVisible:Ki.group.visible,erikIconVisible:Ji.group.visible,playerBodyVisible:ee.group.visible&&(((y=ee.isBodyVisible)==null?void 0:y.call(ee))??!0),erikBodyVisible:ce.group.visible&&(((U=ce.isBodyVisible)==null?void 0:U.call(ce))??!0),playerIconPos:{x:+Ki.group.position.x.toFixed(2),z:+Ki.group.position.z.toFixed(2)},erikIconPos:{x:+Ji.group.position.x.toFixed(2),z:+Ji.group.position.z.toFixed(2)},surfaces:Ce.getSurfacesSummary()},li&&(Ce.sightConePivot.rotation.y=Math.PI*.85+Math.sin(xs*.75)*.52),qr<.55){qr+=t;const T=qr/.55;Li.scale.setScalar(.6+T*1.45),Li.material.opacity=(1-T)*.85,qr>=.55&&(Li.visible=!1)}for(let T=pa.length-1;T>=0;T--){const C=pa[T];if(C.life+=t,C.life>=C.maxLife){dn.remove(C.mesh),C.mesh.material.dispose(),pa.splice(T,1);continue}C.vel.y-=4.2*t,C.mesh.position.addScaledVector(C.vel,t);const I=C.life/C.maxLife;C.mesh.scale.setScalar(1-I*.7),C.mesh.material.opacity=(1-I)*.9}if(Yn){const T=ch.attributes.position;for(let C=0;C<Ia;C++){let I=T.getY(C)-pf[C]*t,w=T.getX(C)+Math.sin(xs*1.2+C)*.35*t;I<.1&&(I=13.5,w=(Math.random()-.5)*32),T.setXY(C,w,I)}T.needsUpdate=!0}Y1(),Ui.render(dn,Dn)}window.__hd2dGoToStation=i=>mh(i);window.__hd2dStartMealFlow=()=>_f();window.__hd2dProject=(i,t,e)=>{const n=new D(i,t,e).project(Dn),s=Ii.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}};window.__hd2dStartWorkshopFlow=i=>fh(i);window.__hd2dSetCraftCategory=i=>hf(i)?(vf(i),!0):!1;window.__hd2dWalkPlayerTo=(i,t)=>si({x:i,z:t},null);window.__hd2dGameState=()=>$e.get();window.__hd2dOpenSheet=i=>Ua.open(i);window.__hd2dCloseSheet=()=>Ua.close();window.__hd2dAssignErik=i=>{const t=De.get(i);return!t||we[t.zone]<t.minTier?!1:(De.releaseByOccupant("erik"),de=null,Le=t,Xn=$i({x:ce.group.position.x,z:ce.group.position.z},t.standPos),!0)};xf(1);requestAnimationFrame(yf);
