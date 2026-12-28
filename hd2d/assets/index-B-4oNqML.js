var B0=Object.defineProperty;var k0=(i,e,t)=>e in i?B0(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Je=(i,e,t)=>k0(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Lh="175",z0=0,wu=1,H0=2,Cf=1,Pf=2,Oi=3,Zi=0,Un=1,En=2,gs=0,wr=1,qa=2,Eu=3,Au=4,G0=5,Os=100,V0=101,W0=102,X0=103,Y0=104,q0=200,K0=201,Z0=202,j0=203,Rc=204,Cc=205,$0=206,J0=207,Q0=208,em=209,tm=210,nm=211,im=212,sm=213,rm=214,Pc=0,Lc=1,Ic=2,Lr=3,Dc=4,Nc=5,Uc=6,Fc=7,Lf=0,om=1,am=2,_s=0,lm=1,cm=2,hm=3,If=4,um=5,dm=6,fm=7,Ru="attached",pm="detached",Df=300,Ir=301,Dr=302,Oc=303,Bc=304,ol=306,Si=1e3,ti=1001,Ka=1002,vn=1003,Nf=1004,uo=1005,rn=1006,Fa=1007,Wi=1008,ji=1009,Uf=1010,Ff=1011,bo=1012,Ih=1013,Xs=1014,di=1015,Oo=1016,Dh=1017,Nh=1018,To=1020,Of=35902,Bf=1021,kf=1022,qn=1023,zf=1024,Hf=1025,wo=1026,Eo=1027,Uh=1028,Fh=1029,Gf=1030,Oh=1031,Bh=1033,Oa=33776,Ba=33777,ka=33778,za=33779,kc=35840,zc=35841,Hc=35842,Gc=35843,Vc=36196,Wc=37492,Xc=37496,Yc=37808,qc=37809,Kc=37810,Zc=37811,jc=37812,$c=37813,Jc=37814,Qc=37815,eh=37816,th=37817,nh=37818,ih=37819,sh=37820,rh=37821,Ha=36492,oh=36494,ah=36495,Vf=36283,lh=36284,ch=36285,hh=36286,Ao=2300,Ro=2301,bl=2302,Cu=2400,Pu=2401,Lu=2402,mm=2500,gm=0,Wf=1,uh=2,_m=3200,xm=3201,kh=0,vm=1,ds="",It="srgb",Fn="srgb-linear",Za="linear",Vt="srgb",Js=7680,Iu=519,ym=512,Mm=513,Sm=514,Xf=515,bm=516,Tm=517,wm=518,Em=519,dh=35044,Du="300 es",Xi=2e3,ja=2001;class Gr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Nu=1234567;const Er=Math.PI/180,Nr=180/Math.PI;function ni(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function zh(i,e){return(i%e+e)%e}function Am(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Rm(i,e,t){return i!==e?(t-i)/(e-i):0}function _o(i,e,t){return(1-t)*i+t*e}function Cm(i,e,t,n){return _o(i,e,1-Math.exp(-t*n))}function Pm(i,e=1){return e-Math.abs(zh(i,e*2)-e)}function Lm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Im(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Dm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Nm(i,e){return i+Math.random()*(e-i)}function Um(i){return i*(.5-Math.random())}function Fm(i){i!==void 0&&(Nu=i);let e=Nu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Om(i){return i*Er}function Bm(i){return i*Nr}function km(i){return(i&i-1)===0&&i!==0}function zm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Hm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gm(i,e,t,n,s){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),p=r((n-e)/2),_=o((n-e)/2);switch(s){case"XYX":i.set(a*u,l*h,l*d,a*c);break;case"YZY":i.set(l*d,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*d,a*u,a*c);break;case"XZX":i.set(a*u,l*_,l*p,a*c);break;case"YXY":i.set(l*p,a*u,l*_,a*c);break;case"ZYZ":i.set(l*_,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ui(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ht(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const zi={DEG2RAD:Er,RAD2DEG:Nr,generateUUID:ni,clamp:_t,euclideanModulo:zh,mapLinear:Am,inverseLerp:Rm,lerp:_o,damp:Cm,pingpong:Pm,smoothstep:Lm,smootherstep:Im,randInt:Dm,randFloat:Nm,randFloatSpread:Um,seededRandom:Fm,degToRad:Om,radToDeg:Bm,isPowerOfTwo:km,ceilPowerOfTwo:zm,floorPowerOfTwo:Hm,setQuaternionFromProperEuler:Gm,normalize:Ht,denormalize:ui};class Ue{constructor(e=0,t=0){Ue.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pt{constructor(e,t,n,s,r,o,a,l,c){pt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],p=n[5],_=n[8],x=s[0],g=s[3],f=s[6],v=s[1],S=s[4],y=s[7],I=s[2],L=s[5],P=s[8];return r[0]=o*x+a*v+l*I,r[3]=o*g+a*S+l*L,r[6]=o*f+a*y+l*P,r[1]=c*x+u*v+h*I,r[4]=c*g+u*S+h*L,r[7]=c*f+u*y+h*P,r[2]=d*x+p*v+_*I,r[5]=d*g+p*S+_*L,r[8]=d*f+p*y+_*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,p=c*r-o*l,_=t*h+n*d+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Tl.makeScale(e,t)),this}rotate(e){return this.premultiply(Tl.makeRotation(-e)),this}translate(e,t){return this.premultiply(Tl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Tl=new pt;function Yf(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Vm(){const i=Co("canvas");return i.style.display="block",i}const Uu={};function Ga(i){i in Uu||(Uu[i]=!0,console.warn(i))}function Wm(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Xm(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ym(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Fu=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ou=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qm(){const i={enabled:!0,workingColorSpace:Fn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Vt&&(s.r=qi(s.r),s.g=qi(s.g),s.b=qi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Vt&&(s.r=Ar(s.r),s.g=Ar(s.g),s.b=Ar(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?Za:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fn]:{primaries:e,whitePoint:n,transfer:Za,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:n,transfer:Vt,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),i}const Ct=qm();function qi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Qs;class Km{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Qs===void 0&&(Qs=Co("canvas")),Qs.width=e.width,Qs.height=e.height;const s=Qs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Qs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Co("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=qi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(qi(t[n]/255)*255):t[n]=qi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Zm=0;class Hh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=ni(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wl(s[o].image)):r.push(wl(s[o]))}else r=wl(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Km.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let jm=0;class on extends Gr{constructor(e=on.DEFAULT_IMAGE,t=on.DEFAULT_MAPPING,n=ti,s=ti,r=rn,o=Wi,a=qn,l=ji,c=on.DEFAULT_ANISOTROPY,u=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jm++}),this.uuid=ni(),this.name="",this.source=new Hh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Si:e.x=e.x-Math.floor(e.x);break;case ti:e.x=e.x<0?0:1;break;case Ka:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Si:e.y=e.y-Math.floor(e.y);break;case ti:e.y=e.y<0?0:1;break;case Ka:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=Df;on.DEFAULT_ANISOTROPY=1;class kt{constructor(e=0,t=0,n=0,s=1){kt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],p=l[5],_=l[9],x=l[2],g=l[6],f=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(_+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,y=(p+1)/2,I=(f+1)/2,L=(u+d)/4,P=(h+x)/4,N=(_+g)/4;return S>y&&S>I?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=L/n,r=P/n):y>I?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=L/s,r=N/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=P/r,s=N/r),this.set(n,s,r,t),this}let v=Math.sqrt((g-_)*(g-_)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(g-_)/v,this.y=(h-x)/v,this.z=(d-u)/v,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $m extends Gr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new on(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Hh(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ys extends $m{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class qf extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jm extends on{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vs{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const d=r[o+0],p=r[o+1],_=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=_,e[t+3]=x;return}if(h!==x||l!==d||c!==p||u!==_){let g=1-a;const f=l*d+c*p+u*_+h*x,v=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){const I=Math.sqrt(S),L=Math.atan2(I,f*v);g=Math.sin(g*L)/I,a=Math.sin(a*L)/I}const y=a*v;if(l=l*g+d*y,c=c*g+p*y,u=u*g+_*y,h=h*g+x*y,g===1-a){const I=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=I,c*=I,u*=I,h*=I}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],d=r[o+1],p=r[o+2],_=r[o+3];return e[t]=a*_+u*h+l*p-c*d,e[t+1]=l*_+u*d+c*h-a*p,e[t+2]=c*_+u*p+a*d-l*h,e[t+3]=u*_-a*h-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),d=l(n/2),p=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*p*_,this._y=c*p*h-d*u*_,this._z=c*u*_+d*p*h,this._w=c*u*h-d*p*_;break;case"YXZ":this._x=d*u*h+c*p*_,this._y=c*p*h-d*u*_,this._z=c*u*_-d*p*h,this._w=c*u*h+d*p*_;break;case"ZXY":this._x=d*u*h-c*p*_,this._y=c*p*h+d*u*_,this._z=c*u*_+d*p*h,this._w=c*u*h-d*p*_;break;case"ZYX":this._x=d*u*h-c*p*_,this._y=c*p*h+d*u*_,this._z=c*u*_-d*p*h,this._w=c*u*h+d*p*_;break;case"YZX":this._x=d*u*h+c*p*_,this._y=c*p*h+d*u*_,this._z=c*u*_-d*p*h,this._w=c*u*h-d*p*_;break;case"XZY":this._x=d*u*h-c*p*_,this._y=c*p*h-d*u*_,this._z=c*u*_+d*p*h,this._w=c*u*h+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>h){const p=2*Math.sqrt(1+n-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-n-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=s*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return El.copy(this).projectOnVector(e),this.sub(El)}reflect(e){return this.sub(El.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const El=new D,Bu=new vs;class Ji{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,si):si.fromBufferAttribute(r,o),si.applyMatrix4(e.matrixWorld),this.expandByPoint(si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ko.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ko.copy(n.boundingBox)),Ko.applyMatrix4(e.matrixWorld),this.union(Ko)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,si),si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jr),Zo.subVectors(this.max,Jr),er.subVectors(e.a,Jr),tr.subVectors(e.b,Jr),nr.subVectors(e.c,Jr),ns.subVectors(tr,er),is.subVectors(nr,tr),As.subVectors(er,nr);let t=[0,-ns.z,ns.y,0,-is.z,is.y,0,-As.z,As.y,ns.z,0,-ns.x,is.z,0,-is.x,As.z,0,-As.x,-ns.y,ns.x,0,-is.y,is.x,0,-As.y,As.x,0];return!Al(t,er,tr,nr,Zo)||(t=[1,0,0,0,1,0,0,0,1],!Al(t,er,tr,nr,Zo))?!1:(jo.crossVectors(ns,is),t=[jo.x,jo.y,jo.z],Al(t,er,tr,nr,Zo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Li=[new D,new D,new D,new D,new D,new D,new D,new D],si=new D,Ko=new Ji,er=new D,tr=new D,nr=new D,ns=new D,is=new D,As=new D,Jr=new D,Zo=new D,jo=new D,Rs=new D;function Al(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Rs.fromArray(i,r);const a=s.x*Math.abs(Rs.x)+s.y*Math.abs(Rs.y)+s.z*Math.abs(Rs.z),l=e.dot(Rs),c=t.dot(Rs),u=n.dot(Rs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Qm=new Ji,Qr=new D,Rl=new D;class Ti{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Qm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qr.subVectors(e,this.center);const t=Qr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qr.copy(e.center).add(Rl)),this.expandByPoint(Qr.copy(e.center).sub(Rl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ii=new D,Cl=new D,$o=new D,ss=new D,Pl=new D,Jo=new D,Ll=new D;class Bo{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Cl.copy(e).add(t).multiplyScalar(.5),$o.copy(t).sub(e).normalize(),ss.copy(this.origin).sub(Cl);const r=e.distanceTo(t)*.5,o=-this.direction.dot($o),a=ss.dot(this.direction),l=-ss.dot($o),c=ss.lengthSq(),u=Math.abs(1-o*o);let h,d,p,_;if(u>0)if(h=o*l-a,d=o*a-l,_=r*u,h>=0)if(d>=-_)if(d<=_){const x=1/u;h*=x,d*=x,p=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;else d<=-_?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c):d<=_?(h=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),p=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Cl).addScaledVector($o,d),p}intersectSphere(e,t){Ii.subVectors(e.center,this.origin);const n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,n,s,r){Pl.subVectors(t,e),Jo.subVectors(n,e),Ll.crossVectors(Pl,Jo);let o=this.direction.dot(Ll),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ss.subVectors(this.origin,e);const l=a*this.direction.dot(Jo.crossVectors(ss,Jo));if(l<0)return null;const c=a*this.direction.dot(Pl.cross(ss));if(c<0||l+c>o)return null;const u=-a*ss.dot(Ll);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ft{constructor(e,t,n,s,r,o,a,l,c,u,h,d,p,_,x,g){ft.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,u,h,d,p,_,x,g)}set(e,t,n,s,r,o,a,l,c,u,h,d,p,_,x,g){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=d,f[3]=p,f[7]=_,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ft().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/ir.setFromMatrixColumn(e,0).length(),r=1/ir.setFromMatrixColumn(e,1).length(),o=1/ir.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*u,p=o*h,_=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+_*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=_+p*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,p=l*h,_=c*u,x=c*h;t[0]=d+x*a,t[4]=_*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-_,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,p=l*h,_=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=_+p*a,t[1]=p+_*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,p=o*h,_=a*u,x=a*h;t[0]=l*u,t[4]=_*c-p,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=p*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,p=o*c,_=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=_*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+_,t[10]=d-x*h}else if(e.order==="XZY"){const d=o*l,p=o*c,_=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=p*h-_,t[2]=_*h-p,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(eg,e,tg)}lookAt(e,t,n){const s=this.elements;return Gn.subVectors(e,t),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),rs.crossVectors(n,Gn),rs.lengthSq()===0&&(Math.abs(n.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),rs.crossVectors(n,Gn)),rs.normalize(),Qo.crossVectors(Gn,rs),s[0]=rs.x,s[4]=Qo.x,s[8]=Gn.x,s[1]=rs.y,s[5]=Qo.y,s[9]=Gn.y,s[2]=rs.z,s[6]=Qo.z,s[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],p=n[13],_=n[2],x=n[6],g=n[10],f=n[14],v=n[3],S=n[7],y=n[11],I=n[15],L=s[0],P=s[4],N=s[8],A=s[12],M=s[1],F=s[5],j=s[9],K=s[13],re=s[2],oe=s[6],se=s[10],de=s[14],Q=s[3],Pe=s[7],Ve=s[11],je=s[15];return r[0]=o*L+a*M+l*re+c*Q,r[4]=o*P+a*F+l*oe+c*Pe,r[8]=o*N+a*j+l*se+c*Ve,r[12]=o*A+a*K+l*de+c*je,r[1]=u*L+h*M+d*re+p*Q,r[5]=u*P+h*F+d*oe+p*Pe,r[9]=u*N+h*j+d*se+p*Ve,r[13]=u*A+h*K+d*de+p*je,r[2]=_*L+x*M+g*re+f*Q,r[6]=_*P+x*F+g*oe+f*Pe,r[10]=_*N+x*j+g*se+f*Ve,r[14]=_*A+x*K+g*de+f*je,r[3]=v*L+S*M+y*re+I*Q,r[7]=v*P+S*F+y*oe+I*Pe,r[11]=v*N+S*j+y*se+I*Ve,r[15]=v*A+S*K+y*de+I*je,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],p=e[14],_=e[3],x=e[7],g=e[11],f=e[15];return _*(+r*l*h-s*c*h-r*a*d+n*c*d+s*a*p-n*l*p)+x*(+t*l*p-t*c*d+r*o*d-s*o*p+s*c*u-r*l*u)+g*(+t*c*h-t*a*p-r*o*h+n*o*p+r*a*u-n*c*u)+f*(-s*a*u-t*l*h+t*a*d+s*o*h-n*o*d+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],p=e[11],_=e[12],x=e[13],g=e[14],f=e[15],v=h*g*c-x*d*c+x*l*p-a*g*p-h*l*f+a*d*f,S=_*d*c-u*g*c-_*l*p+o*g*p+u*l*f-o*d*f,y=u*x*c-_*h*c+_*a*p-o*x*p-u*a*f+o*h*f,I=_*h*l-u*x*l-_*a*d+o*x*d+u*a*g-o*h*g,L=t*v+n*S+s*y+r*I;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/L;return e[0]=v*P,e[1]=(x*d*r-h*g*r-x*s*p+n*g*p+h*s*f-n*d*f)*P,e[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*f+n*l*f)*P,e[3]=(h*l*r-a*d*r-h*s*c+n*d*c+a*s*p-n*l*p)*P,e[4]=S*P,e[5]=(u*g*r-_*d*r+_*s*p-t*g*p-u*s*f+t*d*f)*P,e[6]=(_*l*r-o*g*r-_*s*c+t*g*c+o*s*f-t*l*f)*P,e[7]=(o*d*r-u*l*r+u*s*c-t*d*c-o*s*p+t*l*p)*P,e[8]=y*P,e[9]=(_*h*r-u*x*r-_*n*p+t*x*p+u*n*f-t*h*f)*P,e[10]=(o*x*r-_*a*r+_*n*c-t*x*c-o*n*f+t*a*f)*P,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*p-t*a*p)*P,e[12]=I*P,e[13]=(u*x*s-_*h*s+_*n*d-t*x*d-u*n*g+t*h*g)*P,e[14]=(_*a*s-o*x*s-_*n*l+t*x*l+o*n*g-t*a*g)*P,e[15]=(o*h*s-u*a*s+u*n*l-t*h*l-o*n*d+t*a*d)*P,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,p=r*u,_=r*h,x=o*u,g=o*h,f=a*h,v=l*c,S=l*u,y=l*h,I=n.x,L=n.y,P=n.z;return s[0]=(1-(x+f))*I,s[1]=(p+y)*I,s[2]=(_-S)*I,s[3]=0,s[4]=(p-y)*L,s[5]=(1-(d+f))*L,s[6]=(g+v)*L,s[7]=0,s[8]=(_+S)*P,s[9]=(g-v)*P,s[10]=(1-(d+x))*P,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=ir.set(s[0],s[1],s[2]).length();const o=ir.set(s[4],s[5],s[6]).length(),a=ir.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ri.copy(this);const c=1/r,u=1/o,h=1/a;return ri.elements[0]*=c,ri.elements[1]*=c,ri.elements[2]*=c,ri.elements[4]*=u,ri.elements[5]*=u,ri.elements[6]*=u,ri.elements[8]*=h,ri.elements[9]*=h,ri.elements[10]*=h,t.setFromRotationMatrix(ri),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=Xi){const l=this.elements,c=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),d=(n+s)/(n-s);let p,_;if(a===Xi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ja)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Xi){const l=this.elements,c=1/(t-e),u=1/(n-s),h=1/(o-r),d=(t+e)*c,p=(n+s)*u;let _,x;if(a===Xi)_=(o+r)*h,x=-2*h;else if(a===ja)_=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ir=new D,ri=new ft,eg=new D(0,0,0),tg=new D(1,1,1),rs=new D,Qo=new D,Gn=new D,ku=new ft,zu=new vs;class bi{constructor(e=0,t=0,n=0,s=bi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ku.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ku,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return zu.setFromEuler(this),this.setFromQuaternion(zu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}bi.DEFAULT_ORDER="XYZ";class Gh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ng=0;const Hu=new D,sr=new vs,Di=new ft,ea=new D,eo=new D,ig=new D,sg=new vs,Gu=new D(1,0,0),Vu=new D(0,1,0),Wu=new D(0,0,1),Xu={type:"added"},rg={type:"removed"},rr={type:"childadded",child:null},Il={type:"childremoved",child:null};class qt extends Gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qt.DEFAULT_UP.clone();const e=new D,t=new bi,n=new vs,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ft},normalMatrix:{value:new pt}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.multiply(sr),this}rotateOnWorldAxis(e,t){return sr.setFromAxisAngle(e,t),this.quaternion.premultiply(sr),this}rotateX(e){return this.rotateOnAxis(Gu,e)}rotateY(e){return this.rotateOnAxis(Vu,e)}rotateZ(e){return this.rotateOnAxis(Wu,e)}translateOnAxis(e,t){return Hu.copy(e).applyQuaternion(this.quaternion),this.position.add(Hu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Gu,e)}translateY(e){return this.translateOnAxis(Vu,e)}translateZ(e){return this.translateOnAxis(Wu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ea.copy(e):ea.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(eo,ea,this.up):Di.lookAt(ea,eo,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),sr.setFromRotationMatrix(Di),this.quaternion.premultiply(sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xu),rr.child=e,this.dispatchEvent(rr),rr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rg),Il.child=e,this.dispatchEvent(Il),Il.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xu),rr.child=e,this.dispatchEvent(rr),rr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,e,ig),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,sg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),p=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}qt.DEFAULT_UP=new D(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const oi=new D,Ni=new D,Dl=new D,Ui=new D,or=new D,ar=new D,Yu=new D,Nl=new D,Ul=new D,Fl=new D,Ol=new kt,Bl=new kt,kl=new kt;class Yn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),oi.subVectors(e,t),s.cross(oi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){oi.subVectors(s,t),Ni.subVectors(n,t),Dl.subVectors(e,t);const o=oi.dot(oi),a=oi.dot(Ni),l=oi.dot(Dl),c=Ni.dot(Ni),u=Ni.dot(Dl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,p=(c*l-a*u)*d,_=(o*u-a*l)*d;return r.set(1-p-_,_,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ol.setScalar(0),Bl.setScalar(0),kl.setScalar(0),Ol.fromBufferAttribute(e,t),Bl.fromBufferAttribute(e,n),kl.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ol,r.x),o.addScaledVector(Bl,r.y),o.addScaledVector(kl,r.z),o}static isFrontFacing(e,t,n,s){return oi.subVectors(n,t),Ni.subVectors(e,t),oi.cross(Ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),oi.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Yn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Yn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Yn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Yn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Yn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;or.subVectors(s,n),ar.subVectors(r,n),Nl.subVectors(e,n);const l=or.dot(Nl),c=ar.dot(Nl);if(l<=0&&c<=0)return t.copy(n);Ul.subVectors(e,s);const u=or.dot(Ul),h=ar.dot(Ul);if(u>=0&&h<=u)return t.copy(s);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(or,o);Fl.subVectors(e,r);const p=or.dot(Fl),_=ar.dot(Fl);if(_>=0&&p<=_)return t.copy(r);const x=p*c-l*_;if(x<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(ar,a);const g=u*_-p*h;if(g<=0&&h-u>=0&&p-_>=0)return Yu.subVectors(r,s),a=(h-u)/(h-u+(p-_)),t.copy(s).addScaledVector(Yu,a);const f=1/(g+x+d);return o=x*f,a=d*f,t.copy(n).addScaledVector(or,o).addScaledVector(ar,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Kf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},ta={h:0,s:0,l:0};function zl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class De{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ct.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ct.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Ct.workingColorSpace){if(e=zh(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=zl(o,r,e+1/3),this.g=zl(o,r,e),this.b=zl(o,r,e-1/3)}return Ct.toWorkingColorSpace(this,s),this}setStyle(e,t=It){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=It){const n=Kf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qi(e.r),this.g=qi(e.g),this.b=qi(e.b),this}copyLinearToSRGB(e){return this.r=Ar(e.r),this.g=Ar(e.g),this.b=Ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return Ct.fromWorkingColorSpace(wn.copy(this),e),Math.round(_t(wn.r*255,0,255))*65536+Math.round(_t(wn.g*255,0,255))*256+Math.round(_t(wn.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ct.workingColorSpace){Ct.fromWorkingColorSpace(wn.copy(this),t);const n=wn.r,s=wn.g,r=wn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Ct.workingColorSpace){return Ct.fromWorkingColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=It){Ct.fromWorkingColorSpace(wn.copy(this),e);const t=wn.r,n=wn.g,s=wn.b;return e!==It?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(ta);const n=_o(os.h,ta.h,t),s=_o(os.s,ta.s,t),r=_o(os.l,ta.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const wn=new De;De.NAMES=Kf;let og=0;class ii extends Gr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=ni(),this.name="",this.type="Material",this.blending=wr,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Cc,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Iu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Js,this.stencilZFail=Js,this.stencilZPass=Js,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==wr&&(n.blending=this.blending),this.side!==Zi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rc&&(n.blendSrc=this.blendSrc),this.blendDst!==Cc&&(n.blendDst=this.blendDst),this.blendEquation!==Os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Lr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Iu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Js&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Js&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Js&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class yt extends ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Lf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const sn=new D,na=new Ue;let ag=0;class fn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ag++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dh,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)na.fromBufferAttribute(this,t),na.applyMatrix3(e),this.setXY(t,na.x,na.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix3(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ui(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ui(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ui(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ui(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array),r=Ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dh&&(e.usage=this.usage),e}}class Vh extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Zf extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ut extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let lg=0;const jn=new ft,Hl=new qt,lr=new D,Vn=new Ji,to=new Ji,hn=new D;class Jt extends Gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yf(e)?Zf:Vh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,t,n){return jn.makeTranslation(e,t,n),this.applyMatrix4(jn),this}scale(e,t,n){return jn.makeScale(e,t,n),this.applyMatrix4(jn),this}lookAt(e){return Hl.lookAt(e),Hl.updateMatrix(),this.applyMatrix4(Hl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ut(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Vn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Vn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Vn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Vn.min),this.boundingBox.expandByPoint(Vn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(Vn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];to.setFromBufferAttribute(a),this.morphTargetsRelative?(hn.addVectors(Vn.min,to.min),Vn.expandByPoint(hn),hn.addVectors(Vn.max,to.max),Vn.expandByPoint(hn)):(Vn.expandByPoint(to.min),Vn.expandByPoint(to.max))}Vn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(hn));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)hn.fromBufferAttribute(a,c),l&&(lr.fromBufferAttribute(e,c),hn.add(lr)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new D,l[N]=new D;const c=new D,u=new D,h=new D,d=new Ue,p=new Ue,_=new Ue,x=new D,g=new D;function f(N,A,M){c.fromBufferAttribute(n,N),u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),d.fromBufferAttribute(r,N),p.fromBufferAttribute(r,A),_.fromBufferAttribute(r,M),u.sub(c),h.sub(c),p.sub(d),_.sub(d);const F=1/(p.x*_.y-_.x*p.y);isFinite(F)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(F),g.copy(h).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(F),a[N].add(x),a[A].add(x),a[M].add(x),l[N].add(g),l[A].add(g),l[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let N=0,A=v.length;N<A;++N){const M=v[N],F=M.start,j=M.count;for(let K=F,re=F+j;K<re;K+=3)f(e.getX(K+0),e.getX(K+1),e.getX(K+2))}const S=new D,y=new D,I=new D,L=new D;function P(N){I.fromBufferAttribute(s,N),L.copy(I);const A=a[N];S.copy(A),S.sub(I.multiplyScalar(I.dot(A))).normalize(),y.crossVectors(L,A);const F=y.dot(l[N])<0?-1:1;o.setXYZW(N,S.x,S.y,S.z,F)}for(let N=0,A=v.length;N<A;++N){const M=v[N],F=M.start,j=M.count;for(let K=F,re=F+j;K<re;K+=3)P(e.getX(K+0)),P(e.getX(K+1)),P(e.getX(K+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let d=0,p=e.count;d<p;d+=3){const _=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,_),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let p=0,_=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let f=0;f<u;f++)d[_++]=c[p++]}return new fn(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Jt,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,p=h.length;d<p;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qu=new ft,Cs=new Bo,ia=new Ti,Ku=new D,sa=new D,ra=new D,oa=new D,Gl=new D,aa=new D,Zu=new D,la=new D;class Ce extends qt{constructor(e=new Jt,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){aa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(Gl.fromBufferAttribute(h,e),o?aa.addScaledVector(Gl,u):aa.addScaledVector(Gl.sub(t),u))}t.add(aa)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ia.copy(n.boundingSphere),ia.applyMatrix4(r),Cs.copy(e.ray).recast(e.near),!(ia.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(ia,Ku)===null||Cs.origin.distanceToSquared(Ku)>(e.far-e.near)**2))&&(qu.copy(r).invert(),Cs.copy(e.ray).applyMatrix4(qu),!(n.boundingBox!==null&&Cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){const g=d[_],f=o[g.materialIndex],v=Math.max(g.start,p.start),S=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let y=v,I=S;y<I;y+=3){const L=a.getX(y),P=a.getX(y+1),N=a.getX(y+2);s=ca(this,f,e,n,c,u,h,L,P,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let g=_,f=x;g<f;g+=3){const v=a.getX(g),S=a.getX(g+1),y=a.getX(g+2);s=ca(this,o,e,n,c,u,h,v,S,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){const g=d[_],f=o[g.materialIndex],v=Math.max(g.start,p.start),S=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=v,I=S;y<I;y+=3){const L=y,P=y+1,N=y+2;s=ca(this,f,e,n,c,u,h,L,P,N),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const _=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=_,f=x;g<f;g+=3){const v=g,S=g+1,y=g+2;s=ca(this,o,e,n,c,u,h,v,S,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function cg(i,e,t,n,s,r,o,a){let l;if(e.side===Un?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Zi,a),l===null)return null;la.copy(a),la.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(la);return c<t.near||c>t.far?null:{distance:c,point:la.clone(),object:i}}function ca(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,sa),i.getVertexPosition(l,ra),i.getVertexPosition(c,oa);const u=cg(i,e,t,n,sa,ra,oa,Zu);if(u){const h=new D;Yn.getBarycoord(Zu,sa,ra,oa,h),s&&(u.uv=Yn.getInterpolatedAttribute(s,a,l,c,h,new Ue)),r&&(u.uv1=Yn.getInterpolatedAttribute(r,a,l,c,h,new Ue)),o&&(u.normal=Yn.getInterpolatedAttribute(o,a,l,c,h,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new D,materialIndex:0};Yn.getNormal(sa,ra,oa,d.normal),u.face=d,u.barycoord=h}return u}class ys extends Jt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,p=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,s,o,2),_("x","z","y",1,-1,e,n,-t,s,o,3),_("x","y","z",1,-1,e,t,n,s,r,4),_("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(u,3)),this.setAttribute("uv",new Ut(h,2));function _(x,g,f,v,S,y,I,L,P,N,A){const M=y/P,F=I/N,j=y/2,K=I/2,re=L/2,oe=P+1,se=N+1;let de=0,Q=0;const Pe=new D;for(let Ve=0;Ve<se;Ve++){const je=Ve*F-K;for(let ye=0;ye<oe;ye++){const et=ye*M-j;Pe[x]=et*v,Pe[g]=je*S,Pe[f]=re,c.push(Pe.x,Pe.y,Pe.z),Pe[x]=0,Pe[g]=0,Pe[f]=L>0?1:-1,u.push(Pe.x,Pe.y,Pe.z),h.push(ye/P),h.push(1-Ve/N),de+=1}}for(let Ve=0;Ve<N;Ve++)for(let je=0;je<P;je++){const ye=d+je+oe*Ve,et=d+je+oe*(Ve+1),V=d+(je+1)+oe*(Ve+1),xe=d+(je+1)+oe*Ve;l.push(ye,et,xe),l.push(et,V,xe),Q+=6}a.addGroup(p,Q,A),p+=Q,d+=de}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ys(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ur(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function In(i){const e={};for(let t=0;t<i.length;t++){const n=Ur(i[t]);for(const s in n)e[s]=n[s]}return e}function hg(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function jf(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ct.workingColorSpace}const ug={clone:Ur,merge:In};var dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xs extends ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dg,this.fragmentShader=fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=hg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class $f extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const as=new D,ju=new Ue,$u=new Ue;class Nn extends $f{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Nr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Er*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Nr*2*Math.atan(Math.tan(Er*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(as.x,as.y).multiplyScalar(-e/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-e/as.z)}getViewSize(e,t){return this.getViewBounds(e,ju,$u),t.subVectors($u,ju)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Er*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const cr=-90,hr=1;class pg extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Nn(cr,hr,e,t);s.layers=this.layers,this.add(s);const r=new Nn(cr,hr,e,t);r.layers=this.layers,this.add(r);const o=new Nn(cr,hr,e,t);o.layers=this.layers,this.add(o);const a=new Nn(cr,hr,e,t);a.layers=this.layers,this.add(a);const l=new Nn(cr,hr,e,t);l.layers=this.layers,this.add(l);const c=new Nn(cr,hr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ja)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,d,p),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Jf extends on{constructor(e=[],t=Ir,n,s,r,o,a,l,c,u){super(e,t,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class mg extends Ys{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Jf(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:rn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ys(5,5,5),r=new xs({name:"CubemapFromEquirect",uniforms:Ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Un,blending:gs});r.uniforms.tEquirect.value=t;const o=new Ce(s,r),a=t.minFilter;return t.minFilter===Wi&&(t.minFilter=rn),new pg(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}class $e extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gg={type:"move"};class Vl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $e,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $e,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $e,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,n),f=this._getHandJoint(c,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),p=.02,_=.005;c.inputState.pinching&&d>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(gg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new $e;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Wh{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new De(e),this.density=t}clone(){return new Wh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class _g extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Qf{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=dh,this.updateRanges=[],this.version=0,this.uuid=ni()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ni()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ln=new D;class Po{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyMatrix4(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.applyNormalMatrix(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ln.fromBufferAttribute(this,t),Ln.transformDirection(e),this.setXYZ(t,Ln.x,Ln.y,Ln.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ui(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ht(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ui(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ui(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ui(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ui(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ht(t,this.array),n=Ht(n,this.array),s=Ht(s,this.array),r=Ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Po(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Xh extends ii{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ur;const no=new D,dr=new D,fr=new D,pr=new Ue,io=new Ue,ep=new ft,ha=new D,so=new D,ua=new D,Ju=new Ue,Wl=new Ue,Qu=new Ue;class tp extends qt{constructor(e=new Xh){if(super(),this.isSprite=!0,this.type="Sprite",ur===void 0){ur=new Jt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qf(t,5);ur.setIndex([0,1,2,0,2,3]),ur.setAttribute("position",new Po(n,3,0,!1)),ur.setAttribute("uv",new Po(n,2,3,!1))}this.geometry=ur,this.material=e,this.center=new Ue(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),dr.setFromMatrixScale(this.matrixWorld),ep.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&dr.multiplyScalar(-fr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;da(ha.set(-.5,-.5,0),fr,o,dr,s,r),da(so.set(.5,-.5,0),fr,o,dr,s,r),da(ua.set(.5,.5,0),fr,o,dr,s,r),Ju.set(0,0),Wl.set(1,0),Qu.set(1,1);let a=e.ray.intersectTriangle(ha,so,ua,!1,no);if(a===null&&(da(so.set(-.5,.5,0),fr,o,dr,s,r),Wl.set(0,1),a=e.ray.intersectTriangle(ha,ua,so,!1,no),a===null))return;const l=e.ray.origin.distanceTo(no);l<e.near||l>e.far||t.push({distance:l,point:no.clone(),uv:Yn.getInterpolation(no,ha,so,ua,Ju,Wl,Qu,new Ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function da(i,e,t,n,s,r){pr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(io.x=r*pr.x-s*pr.y,io.y=s*pr.x+r*pr.y):io.copy(pr),i.copy(e),i.x+=io.x,i.y+=io.y,i.applyMatrix4(ep)}const ed=new D,td=new kt,nd=new kt,xg=new D,id=new ft,fa=new D,Xl=new Ti,sd=new ft,Yl=new Bo;class fh extends Ce{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ru,this.bindMatrix=new ft,this.bindMatrixInverse=new ft,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ji),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fa),this.boundingBox.expandByPoint(fa)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ti),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,fa),this.boundingSphere.expandByPoint(fa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xl.copy(this.boundingSphere),Xl.applyMatrix4(s),e.ray.intersectsSphere(Xl)!==!1&&(sd.copy(s).invert(),Yl.copy(e.ray).applyMatrix4(sd),!(this.boundingBox!==null&&Yl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Yl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new kt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ru?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;td.fromBufferAttribute(s.attributes.skinIndex,e),nd.fromBufferAttribute(s.attributes.skinWeight,e),ed.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=nd.getComponent(r);if(o!==0){const a=td.getComponent(r);id.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(xg.copy(ed).applyMatrix4(id),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class un extends qt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Yh extends on{constructor(e=null,t=1,n=1,s,r,o,a,l,c=vn,u=vn,h,d){super(null,o,a,l,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const rd=new ft,vg=new ft;class al{constructor(e=[],t=[]){this.uuid=ni(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ft)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new ft;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:vg;rd.multiplyMatrices(a,t[r]),rd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new al(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Yh(t,e,e,qn,di);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new un),this.bones.push(o),this.boneInverses.push(new ft().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const o=t[s];e.bones.push(o.uuid);const a=n[s];e.boneInverses.push(a.toArray())}return e}}class ph extends fn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const mr=new ft,od=new ft,pa=[],ad=new Ji,yg=new ft,ro=new Ce,oo=new Ti;class Mg extends Ce{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ph(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),ad.copy(e.boundingBox).applyMatrix4(mr),this.boundingBox.union(ad)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,mr),oo.copy(e.boundingSphere).applyMatrix4(mr),this.boundingSphere.union(oo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oo.copy(this.boundingSphere),oo.applyMatrix4(n),e.ray.intersectsSphere(oo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,mr),od.multiplyMatrices(n,mr),ro.matrixWorld=od,ro.raycast(e,pa);for(let o=0,a=pa.length;o<a;o++){const l=pa[o];l.instanceId=r,l.object=this,t.push(l)}pa.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ph(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Yh(new Float32Array(s*this.count),s,this.count,Uh,di));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ql=new D,Sg=new D,bg=new pt;class Us{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=ql.subVectors(n,t).cross(Sg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(ql),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||bg.getNormalMatrix(e),s=this.coplanarPoint(ql).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ps=new Ti,ma=new D;class qh{constructor(e=new Us,t=new Us,n=new Us,s=new Us,r=new Us,o=new Us){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Xi){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],d=s[7],p=s[8],_=s[9],x=s[10],g=s[11],f=s[12],v=s[13],S=s[14],y=s[15];if(n[0].setComponents(l-r,d-c,g-p,y-f).normalize(),n[1].setComponents(l+r,d+c,g+p,y+f).normalize(),n[2].setComponents(l+o,d+u,g+_,y+v).normalize(),n[3].setComponents(l-o,d-u,g-_,y-v).normalize(),n[4].setComponents(l-a,d-h,g-x,y-S).normalize(),t===Xi)n[5].setComponents(l+a,d+h,g+x,y+S).normalize();else if(t===ja)n[5].setComponents(a,h,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){return Ps.center.set(0,0,0),Ps.radius=.7071067811865476,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(ma.x=s.normal.x>0?e.max.x:e.min.x,ma.y=s.normal.y>0?e.max.y:e.min.y,ma.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ma)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ll extends ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const $a=new D,Ja=new D,ld=new ft,ao=new Bo,ga=new Ti,Kl=new D,cd=new D;class Kh extends qt{constructor(e=new Jt,t=new ll){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)$a.fromBufferAttribute(t,s-1),Ja.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=$a.distanceTo(Ja);e.setAttribute("lineDistance",new Ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ga.copy(n.boundingSphere),ga.applyMatrix4(s),ga.radius+=r,e.ray.intersectsSphere(ga)===!1)return;ld.copy(s).invert(),ao.copy(e.ray).applyMatrix4(ld);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const p=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let x=p,g=_-1;x<g;x+=c){const f=u.getX(x),v=u.getX(x+1),S=_a(this,e,ao,l,f,v,x);S&&t.push(S)}if(this.isLineLoop){const x=u.getX(_-1),g=u.getX(p),f=_a(this,e,ao,l,x,g,_-1);f&&t.push(f)}}else{const p=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let x=p,g=_-1;x<g;x+=c){const f=_a(this,e,ao,l,x,x+1,x);f&&t.push(f)}if(this.isLineLoop){const x=_a(this,e,ao,l,_-1,p,_-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function _a(i,e,t,n,s,r,o){const a=i.geometry.attributes.position;if($a.fromBufferAttribute(a,s),Ja.fromBufferAttribute(a,r),t.distanceSqToSegment($a,Ja,Kl,cd)>n)return;Kl.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Kl);if(!(c<e.near||c>e.far))return{distance:c,point:cd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const hd=new D,ud=new D;class np extends Kh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)hd.fromBufferAttribute(t,s),ud.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+hd.distanceTo(ud);e.setAttribute("lineDistance",new Ut(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ip extends Kh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Lo extends ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const dd=new ft,mh=new Bo,xa=new Ti,va=new D;class Qa extends qt{constructor(e=new Jt,t=new Lo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(s),xa.radius+=r,e.ray.intersectsSphere(xa)===!1)return;dd.copy(s).invert(),mh.copy(e.ray).applyMatrix4(dd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let _=d,x=p;_<x;_++){const g=c.getX(_);va.fromBufferAttribute(h,g),fd(va,g,l,s,e,t,this)}}else{const d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,x=p;_<x;_++)va.fromBufferAttribute(h,_),fd(va,_,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function fd(i,e,t,n,s,r,o){const a=mh.distanceSqToPoint(i);if(a<t){const l=new D;mh.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Hs extends on{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sp extends on{constructor(e,t,n=Xs,s,r,o,a=vn,l=vn,c,u=wo){if(u!==wo&&u!==Eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Hh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class wi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let s=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],d=n[s+1]-u,p=(o-u)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ue:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new D,s=[],r=[],o=[],a=new D,l=new ft;for(let p=0;p<=e;p++){const _=p/e;s[p]=this.getTangentAt(_,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(_t(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,_))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(_t(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],p*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Zh extends wi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ue){const n=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*h+this.aX,c=d*h+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Tg extends Zh{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function jh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,p*=u,s(o,a,d,p)},calc:function(r){const o=r*r,a=o*r;return i+e*r+t*o+n*a}}}const ya=new D,Zl=new jh,jl=new jh,$l=new jh;class wg extends wi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){const n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(ya.subVectors(s[0],s[1]).add(s[0]),c=ya);const h=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(ya.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=ya),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(h),p),x=Math.pow(h.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p);x<1e-4&&(x=1),_<1e-4&&(_=x),g<1e-4&&(g=x),Zl.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,_,x,g),jl.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,_,x,g),$l.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,_,x,g)}else this.curveType==="catmullrom"&&(Zl.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),jl.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),$l.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Zl.calc(l),jl.calc(l),$l.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function pd(i,e,t,n,s){const r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Eg(i,e){const t=1-i;return t*t*e}function Ag(i,e){return 2*(1-i)*i*e}function Rg(i,e){return i*i*e}function xo(i,e,t,n){return Eg(i,e)+Ag(i,t)+Rg(i,n)}function Cg(i,e){const t=1-i;return t*t*t*e}function Pg(i,e){const t=1-i;return 3*t*t*i*e}function Lg(i,e){return 3*(1-i)*i*i*e}function Ig(i,e){return i*i*i*e}function vo(i,e,t,n,s){return Cg(i,e)+Pg(i,t)+Lg(i,n)+Ig(i,s)}class rp extends wi{constructor(e=new Ue,t=new Ue,n=new Ue,s=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ue){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vo(e,s.x,r.x,o.x,a.x),vo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Dg extends wi{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vo(e,s.x,r.x,o.x,a.x),vo(e,s.y,r.y,o.y,a.y),vo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class op extends wi{constructor(e=new Ue,t=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ue){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ng extends wi{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ap extends wi{constructor(e=new Ue,t=new Ue,n=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ue){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xo(e,s.x,r.x,o.x),xo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ug extends wi{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){const n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(xo(e,s.x,r.x,o.x),xo(e,s.y,r.y,o.y),xo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lp extends wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ue){const n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(pd(a,l.x,c.x,u.x,h.x),pd(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const s=e.points[t];this.points.push(new Ue().fromArray(s))}return this}}var md=Object.freeze({__proto__:null,ArcCurve:Tg,CatmullRomCurve3:wg,CubicBezierCurve:rp,CubicBezierCurve3:Dg,EllipseCurve:Zh,LineCurve:op,LineCurve3:Ng,QuadraticBezierCurve:ap,QuadraticBezierCurve3:Ug,SplineCurve:lp});class Fg extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new md[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const s=e.curves[t];this.curves.push(new md[s.type]().fromJSON(s))}return this}}class gd extends Fg{constructor(e){super(),this.type="Path",this.currentPoint=new Ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new op(this.currentPoint.clone(),new Ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){const r=new ap(this.currentPoint.clone(),new Ue(e,t),new Ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){const a=new rp(this.currentPoint.clone(),new Ue(e,t),new Ue(n,s),new Ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new lp(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){const c=new Zh(e,t,n,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class el extends Jt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new D,u=new Ue;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const p=n+h/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ut(o,3)),this.setAttribute("normal",new Ut(a,3)),this.setAttribute("uv",new Ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new el(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class cl extends Jt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],d=[],p=[];let _=0;const x=[],g=n/2;let f=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Ut(h,3)),this.setAttribute("normal",new Ut(d,3)),this.setAttribute("uv",new Ut(p,2));function v(){const y=new D,I=new D;let L=0;const P=(t-e)/n;for(let N=0;N<=r;N++){const A=[],M=N/r,F=M*(t-e)+e;for(let j=0;j<=s;j++){const K=j/s,re=K*l+a,oe=Math.sin(re),se=Math.cos(re);I.x=F*oe,I.y=-M*n+g,I.z=F*se,h.push(I.x,I.y,I.z),y.set(oe,P,se).normalize(),d.push(y.x,y.y,y.z),p.push(K,1-M),A.push(_++)}x.push(A)}for(let N=0;N<s;N++)for(let A=0;A<r;A++){const M=x[A][N],F=x[A+1][N],j=x[A+1][N+1],K=x[A][N+1];(e>0||A!==0)&&(u.push(M,F,K),L+=3),(t>0||A!==r-1)&&(u.push(F,j,K),L+=3)}c.addGroup(f,L,0),f+=L}function S(y){const I=_,L=new Ue,P=new D;let N=0;const A=y===!0?e:t,M=y===!0?1:-1;for(let j=1;j<=s;j++)h.push(0,g*M,0),d.push(0,M,0),p.push(.5,.5),_++;const F=_;for(let j=0;j<=s;j++){const re=j/s*l+a,oe=Math.cos(re),se=Math.sin(re);P.x=A*se,P.y=g*M,P.z=A*oe,h.push(P.x,P.y,P.z),d.push(0,M,0),L.x=oe*.5+.5,L.y=se*.5*M+.5,p.push(L.x,L.y),_++}for(let j=0;j<s;j++){const K=I+j,re=F+j;y===!0?u.push(re,re+1,K):u.push(re+1,re,K),N+=3}c.addGroup(f,N,y===!0?1:2),f+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class hs extends cl{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new hs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class $h extends Jt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Ut(r,3)),this.setAttribute("normal",new Ut(r.slice(),3)),this.setAttribute("uv",new Ut(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const S=new D,y=new D,I=new D;for(let L=0;L<t.length;L+=3)p(t[L+0],S),p(t[L+1],y),p(t[L+2],I),l(S,y,I,v)}function l(v,S,y,I){const L=I+1,P=[];for(let N=0;N<=L;N++){P[N]=[];const A=v.clone().lerp(y,N/L),M=S.clone().lerp(y,N/L),F=L-N;for(let j=0;j<=F;j++)j===0&&N===L?P[N][j]=A:P[N][j]=A.clone().lerp(M,j/F)}for(let N=0;N<L;N++)for(let A=0;A<2*(L-N)-1;A++){const M=Math.floor(A/2);A%2===0?(d(P[N][M+1]),d(P[N+1][M]),d(P[N][M])):(d(P[N][M+1]),d(P[N+1][M+1]),d(P[N+1][M]))}}function c(v){const S=new D;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(v),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function u(){const v=new D;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];const y=g(v)/2/Math.PI+.5,I=f(v)/Math.PI+.5;o.push(y,1-I)}_(),h()}function h(){for(let v=0;v<o.length;v+=6){const S=o[v+0],y=o[v+2],I=o[v+4],L=Math.max(S,y,I),P=Math.min(S,y,I);L>.9&&P<.1&&(S<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),I<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function p(v,S){const y=v*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function _(){const v=new D,S=new D,y=new D,I=new D,L=new Ue,P=new Ue,N=new Ue;for(let A=0,M=0;A<r.length;A+=9,M+=6){v.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),L.set(o[M+0],o[M+1]),P.set(o[M+2],o[M+3]),N.set(o[M+4],o[M+5]),I.copy(v).add(S).add(y).divideScalar(3);const F=g(I);x(L,M+0,v,F),x(P,M+2,S,F),x(N,M+4,y,F)}}function x(v,S,y,I){I<0&&v.x===1&&(o[S]=v.x-1),y.x===0&&y.z===0&&(o[S]=I/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $h(e.vertices,e.indices,e.radius,e.details)}}class vi extends $h{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new vi(e.radius,e.detail)}}const Ma=new D,Sa=new D,Jl=new D,ba=new Yn;class cp extends Jt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const s=Math.pow(10,4),r=Math.cos(Er*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d={},p=[];for(let _=0;_<l;_+=3){o?(c[0]=o.getX(_),c[1]=o.getX(_+1),c[2]=o.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);const{a:x,b:g,c:f}=ba;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),f.fromBufferAttribute(a,c[2]),ba.getNormal(Jl),h[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,h[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let v=0;v<3;v++){const S=(v+1)%3,y=h[v],I=h[S],L=ba[u[v]],P=ba[u[S]],N=`${y}_${I}`,A=`${I}_${y}`;A in d&&d[A]?(Jl.dot(d[A].normal)<=r&&(p.push(L.x,L.y,L.z),p.push(P.x,P.y,P.z)),d[A]=null):N in d||(d[N]={index0:c[v],index1:c[S],normal:Jl.clone()})}}for(const _ in d)if(d[_]){const{index0:x,index1:g}=d[_];Ma.fromBufferAttribute(a,x),Sa.fromBufferAttribute(a,g),p.push(Ma.x,Ma.y,Ma.z),p.push(Sa.x,Sa.y,Sa.z)}this.setAttribute("position",new Ut(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class hp extends gd{constructor(e){super(e),this.uuid=ni(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){const s=e.holes[t];this.holes.push(new gd().fromJSON(s))}return this}}function Og(i,e,t=2){const n=e&&e.length,s=n?e[0]*t:i.length;let r=up(i,0,s,t,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Gg(i,e,r,t)),i.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let d=t;d<s;d+=t){const p=i[d],_=i[d+1];p<a&&(a=p),_<l&&(l=_),p>u&&(u=p),_>h&&(h=_)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Io(r,o,t,a,l,c,0),o}function up(i,e,t,n,s){let r;if(s===Qg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=_d(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=_d(o/n|0,i[o],i[o+1],r);return r&&Fr(r,r.next)&&(No(r),r=r.next),r}function qs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Fr(t,t.next)||jt(t.prev,t,t.next)===0)){if(No(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Io(i,e,t,n,s,r,o){if(!i)return;!o&&r&&qg(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?kg(i,n,s,r):Bg(i)){e.push(l.i,i.i,c.i),No(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=zg(qs(i),e),Io(i,e,t,n,s,r,2)):o===2&&Hg(i,e,t,n,s,r):Io(qs(i),e,t,n,s,r,1);break}}}function Bg(i){const e=i.prev,t=i,n=i.next;if(jt(e,t,n)>=0)return!1;const s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),d=Math.max(s,r,o),p=Math.max(a,l,c);let _=n.next;for(;_!==e;){if(_.x>=u&&_.x<=d&&_.y>=h&&_.y<=p&&fo(s,a,r,l,o,c,_.x,_.y)&&jt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function kg(i,e,t,n){const s=i.prev,r=i,o=i.next;if(jt(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,d=o.y,p=Math.min(a,l,c),_=Math.min(u,h,d),x=Math.max(a,l,c),g=Math.max(u,h,d),f=gh(p,_,e,t,n),v=gh(x,g,e,t,n);let S=i.prevZ,y=i.nextZ;for(;S&&S.z>=f&&y&&y.z<=v;){if(S.x>=p&&S.x<=x&&S.y>=_&&S.y<=g&&S!==s&&S!==o&&fo(a,u,l,h,c,d,S.x,S.y)&&jt(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=p&&y.x<=x&&y.y>=_&&y.y<=g&&y!==s&&y!==o&&fo(a,u,l,h,c,d,y.x,y.y)&&jt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=f;){if(S.x>=p&&S.x<=x&&S.y>=_&&S.y<=g&&S!==s&&S!==o&&fo(a,u,l,h,c,d,S.x,S.y)&&jt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=v;){if(y.x>=p&&y.x<=x&&y.y>=_&&y.y<=g&&y!==s&&y!==o&&fo(a,u,l,h,c,d,y.x,y.y)&&jt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function zg(i,e){let t=i;do{const n=t.prev,s=t.next.next;!Fr(n,s)&&fp(n,t,t.next,s)&&Do(n,s)&&Do(s,n)&&(e.push(n.i,t.i,s.i),No(t),No(t.next),t=i=s),t=t.next}while(t!==i);return qs(t)}function Hg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jg(o,a)){let l=pp(o,a);o=qs(o,o.next),l=qs(l,l.next),Io(o,e,t,n,s,r,0),Io(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Gg(i,e,t,n){const s=[];for(let r=0,o=e.length;r<o;r++){const a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=up(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Zg(c))}s.sort(Vg);for(let r=0;r<s.length;r++)t=Wg(s[r],t);return t}function Vg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Wg(i,e){const t=Xg(i,e);if(!t)return e;const n=pp(t,i);return qs(n,n.next),qs(t,t.next)}function Xg(i,e){let t=e;const n=i.x,s=i.y;let r=-1/0,o;if(Fr(i,t))return t;do{if(Fr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&dp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){const h=Math.abs(s-t.y)/(n-t.x);Do(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Yg(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Yg(i,e){return jt(i.prev,i,e.prev)<0&&jt(e.next,i,i.next)<0}function qg(i,e,t,n){let s=i;do s.z===0&&(s.z=gh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kg(s)}function Kg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function gh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Zg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function dp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function fo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&dp(i,e,t,n,s,r,o,a)}function jg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!$g(i,e)&&(Do(i,e)&&Do(e,i)&&Jg(i,e)&&(jt(i.prev,i,e.prev)||jt(i,e.prev,e))||Fr(i,e)&&jt(i.prev,i,i.next)>0&&jt(e.prev,e,e.next)>0)}function jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Fr(i,e){return i.x===e.x&&i.y===e.y}function fp(i,e,t,n){const s=wa(jt(i,e,t)),r=wa(jt(i,e,n)),o=wa(jt(t,n,i)),a=wa(jt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ta(i,t,e)||r===0&&Ta(i,n,e)||o===0&&Ta(t,i,n)||a===0&&Ta(t,e,n))}function Ta(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function wa(i){return i>0?1:i<0?-1:0}function $g(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&fp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Do(i,e){return jt(i.prev,i,i.next)<0?jt(i,e,i.next)>=0&&jt(i,i.prev,e)>=0:jt(i,e,i.prev)<0||jt(i,i.next,e)<0}function Jg(i,e){let t=i,n=!1;const s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function pp(i,e){const t=_h(i.i,i.x,i.y),n=_h(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function _d(i,e,t,n){const s=_h(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function No(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _h(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class e_{static triangulate(e,t,n=2){return Og(e,t,n)}}class yo{static area(e){const t=e.length;let n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return yo.area(e)<0}static triangulateShape(e,t){const n=[],s=[],r=[];xd(e),vd(n,e);let o=e.length;t.forEach(xd);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,vd(n,t[l]);const a=e_.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function xd(i){const e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function vd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}class xn extends Jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=e/a,d=t/l,p=[],_=[],x=[],g=[];for(let f=0;f<u;f++){const v=f*d-o;for(let S=0;S<c;S++){const y=S*h-r;_.push(y,-v,0),x.push(0,0,1),g.push(S/a),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<a;v++){const S=v+c*f,y=v+c*(f+1),I=v+1+c*(f+1),L=v+1+c*f;p.push(S,y,L),p.push(y,I,L)}this.setIndex(p),this.setAttribute("position",new Ut(_,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xn(e.width,e.height,e.widthSegments,e.heightSegments)}}class ko extends Jt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let h=e;const d=(t-e)/s,p=new D,_=new Ue;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){const f=r+g/n*o;p.x=h*Math.cos(f),p.y=h*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,u.push(_.x,_.y)}h+=d}for(let x=0;x<s;x++){const g=x*(n+1);for(let f=0;f<n;f++){const v=f+g,S=v,y=v+n+1,I=v+n+2,L=v+1;a.push(S,y,L),a.push(y,I,L)}}this.setIndex(a),this.setAttribute("position",new Ut(l,3)),this.setAttribute("normal",new Ut(c,3)),this.setAttribute("uv",new Ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ko(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Jh extends Jt{constructor(e=new hp([new Ue(0,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ut(s,3)),this.setAttribute("normal",new Ut(r,3)),this.setAttribute("uv",new Ut(o,2));function c(u){const h=s.length/3,d=u.extractPoints(t);let p=d.shape;const _=d.holes;yo.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,f=_.length;g<f;g++){const v=_[g];yo.isClockWise(v)===!0&&(_[g]=v.reverse())}const x=yo.triangulateShape(p,_);for(let g=0,f=_.length;g<f;g++){const v=_[g];p=p.concat(v)}for(let g=0,f=p.length;g<f;g++){const v=p[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,f=x.length;g<f;g++){const v=x[g],S=v[0]+h,y=v[1]+h,I=v[2]+h;n.push(S,y,I),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return t_(t,e)}static fromJSON(e,t){const n=[];for(let s=0,r=e.shapes.length;s<r;s++){const o=t[e.shapes[s]];n.push(o)}return new Jh(n,e.curveSegments)}}function t_(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){const s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}class tn extends Jt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new D,d=new D,p=[],_=[],x=[],g=[];for(let f=0;f<=n;f++){const v=[],S=f/n;let y=0;f===0&&o===0?y=.5/t:f===n&&l===Math.PI&&(y=-.5/t);for(let I=0;I<=t;I++){const L=I/t;h.x=-e*Math.cos(s+L*r)*Math.sin(o+S*a),h.y=e*Math.cos(o+S*a),h.z=e*Math.sin(s+L*r)*Math.sin(o+S*a),_.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),g.push(L+y,1-S),v.push(c++)}u.push(v)}for(let f=0;f<n;f++)for(let v=0;v<t;v++){const S=u[f][v+1],y=u[f][v],I=u[f+1][v],L=u[f+1][v+1];(f!==0||o>0)&&p.push(S,y,L),(f!==n-1||l<Math.PI)&&p.push(y,I,L)}this.setIndex(p),this.setAttribute("position",new Ut(_,3)),this.setAttribute("normal",new Ut(x,3)),this.setAttribute("uv",new Ut(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class $n extends Jt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new D,h=new D,d=new D;for(let p=0;p<=n;p++)for(let _=0;_<=s;_++){const x=_/s*r,g=p/n*Math.PI*2;h.x=(e+t*Math.cos(g))*Math.cos(x),h.y=(e+t*Math.cos(g))*Math.sin(x),h.z=t*Math.sin(g),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(_/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=s;_++){const x=(s+1)*p+_-1,g=(s+1)*(p-1)+_-1,f=(s+1)*(p-1)+_,v=(s+1)*p+_;o.push(x,g,v),o.push(g,f,v)}this.setIndex(o),this.setAttribute("position",new Ut(a,3)),this.setAttribute("normal",new Ut(l,3)),this.setAttribute("uv",new Ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Hi extends ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kh,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ei extends Hi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return _t(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class mp extends ii{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new De(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kh,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class n_ extends ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_m,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class i_ extends ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ea(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function s_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function r_(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function yd(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function gp(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}class zo{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class o_ extends zo{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cu,endingEnd:Cu}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pu:r=e,a=2*t-n;break;case Lu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pu:o=e,l=2*n-t;break;case Lu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,p=this._weightNext,_=(n-t)/(s-t),x=_*_,g=x*_,f=-d*g+2*d*x-d*_,v=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*_+1,S=(-1-p)*g+(1.5+p)*x+.5*_,y=p*g-p*x;for(let I=0;I!==a;++I)r[I]=f*o[u+I]+v*o[c+I]+S*o[l+I]+y*o[h+I];return r}}class a_ extends zo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(s-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}}class l_ extends zo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class mi{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ea(t,this.TimeBufferType),this.values=Ea(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ea(e.times,Array),values:Ea(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new l_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new a_(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new o_(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ao:t=this.InterpolantFactoryMethodDiscrete;break;case Ro:t=this.InterpolantFactoryMethodLinear;break;case bl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ao;case this.InterpolantFactoryMethodLinear:return Ro;case this.InterpolantFactoryMethodSmooth:return bl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&s_(s))for(let a=0,l=s.length;a!==l;++a){const c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bl,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(s)l=!0;else{const h=a*n,d=h-n,p=h+n;for(let _=0;_!==n;++_){const x=t[h+_];if(x!==t[d+_]||x!==t[p+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const h=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=Ro;class Vr extends mi{constructor(e,t,n){super(e,t,n)}}Vr.prototype.ValueTypeName="bool";Vr.prototype.ValueBufferType=Array;Vr.prototype.DefaultInterpolation=Ao;Vr.prototype.InterpolantFactoryMethodLinear=void 0;Vr.prototype.InterpolantFactoryMethodSmooth=void 0;class _p extends mi{constructor(e,t,n,s){super(e,t,n,s)}}_p.prototype.ValueTypeName="color";class Or extends mi{constructor(e,t,n,s){super(e,t,n,s)}}Or.prototype.ValueTypeName="number";class c_ extends zo{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t);let c=e*a;for(let u=c+a;c!==u;c+=4)vs.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Br extends mi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new c_(this.times,this.values,this.getValueSize(),e)}}Br.prototype.ValueTypeName="quaternion";Br.prototype.InterpolantFactoryMethodSmooth=void 0;class Wr extends mi{constructor(e,t,n){super(e,t,n)}}Wr.prototype.ValueTypeName="string";Wr.prototype.ValueBufferType=Array;Wr.prototype.DefaultInterpolation=Ao;Wr.prototype.InterpolantFactoryMethodLinear=void 0;Wr.prototype.InterpolantFactoryMethodSmooth=void 0;class kr extends mi{constructor(e,t,n,s){super(e,t,n,s)}}kr.prototype.ValueTypeName="vector";class h_{constructor(e="",t=-1,n=[],s=mm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ni(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(d_(n[o]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(mi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const u=r_(l);l=yd(l,1,u),c=yd(c,1,u),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Or(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let d=s[h];d||(s[h]=d=[]),d.push(c)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,p,_,x){if(p.length!==0){const g=[],f=[];gp(p,g,f,_),g.length!==0&&x.push(new h(d,g,f))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const p={};let _;for(_=0;_<d.length;_++)if(d[_].morphTargets)for(let x=0;x<d[_].morphTargets.length;x++)p[d[_].morphTargets[x]]=-1;for(const x in p){const g=[],f=[];for(let v=0;v!==d[_].morphTargets.length;++v){const S=d[_];g.push(S.time),f.push(S.morphTarget===x?1:0)}s.push(new Or(".morphTargetInfluence["+x+"]",g,f))}l=p.length*o}else{const p=".bones["+t[h].name+"]";n(kr,p+".position",d,"pos",s),n(Br,p+".quaternion",d,"rot",s),n(kr,p+".scale",d,"scl",s)}}return s.length===0?null:new this(r,l,s,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function u_(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Or;case"vector":case"vector2":case"vector3":case"vector4":return kr;case"color":return _p;case"quaternion":return Br;case"bool":case"boolean":return Vr;case"string":return Wr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function d_(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=u_(i.type);if(i.times===void 0){const t=[],n=[];gp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}const fs={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class f_{constructor(e,t,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const p=c[h],_=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return _}return null}}}const p_=new f_;class Xr{constructor(e){this.manager=e!==void 0?e:p_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Xr.DEFAULT_MATERIAL_NAME="__DEFAULT";const Fi={};class m_ extends Error{constructor(e,t){super(e),this.response=t}}class xp extends Xr{constructor(e){super(e),this.mimeType="",this.responseType=""}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=fs.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Fi[e]!==void 0){Fi[e].push({onLoad:t,onProgress:n,onError:s});return}Fi[e]=[],Fi[e].push({onLoad:t,onProgress:n,onError:s});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Fi[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,_=p!==0;let x=0;const g=new ReadableStream({start(f){v();function v(){h.read().then(({done:S,value:y})=>{if(S)f.close();else{x+=y.byteLength;const I=new ProgressEvent("progress",{lengthComputable:_,loaded:x,total:p});for(let L=0,P=u.length;L<P;L++){const N=u[L];N.onProgress&&N.onProgress(I)}f.enqueue(y),v()}},S=>{f.error(S)})}}});return new Response(g)}else throw new m_(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a==="")return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(_=>p.decode(_))}}}).then(c=>{fs.add(e,c);const u=Fi[e];delete Fi[e];for(let h=0,d=u.length;h<d;h++){const p=u[h];p.onLoad&&p.onLoad(c)}}).catch(c=>{const u=Fi[e];if(u===void 0)throw this.manager.itemError(e),c;delete Fi[e];for(let h=0,d=u.length;h<d;h++){const p=u[h];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class g_ extends Xr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=fs.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=Co("img");function l(){u(),fs.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class vp extends Xr{constructor(e){super(e)}load(e,t,n,s){const r=new on,o=new g_(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class hl extends qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class __ extends hl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ql=new ft,Md=new D,Sd=new D;class Qh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qh,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Md.setFromMatrixPosition(e.matrixWorld),t.position.copy(Md),Sd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sd),t.updateMatrixWorld(),Ql.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ql),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ql)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class x_ extends Qh{constructor(){super(new Nn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Nr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class v_ extends hl{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new x_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const bd=new ft,lo=new D,ec=new D;class y_ extends Qh{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ue(4,2),this._viewportCount=6,this._viewports=[new kt(2,1,1,1),new kt(0,1,1,1),new kt(3,1,1,1),new kt(1,1,1,1),new kt(3,0,1,1),new kt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),lo.setFromMatrixPosition(e.matrixWorld),n.position.copy(lo),ec.copy(n.position),ec.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ec),n.updateMatrixWorld(),s.makeTranslation(-lo.x,-lo.y,-lo.z),bd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bd)}}class yp extends hl{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new y_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class eu extends $f{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class M_ extends Qh{constructor(){super(new eu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Mp extends hl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qt.DEFAULT_UP),this.updateMatrix(),this.target=new qt,this.shadow=new M_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Mo{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class S_ extends Xr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=fs.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{s&&s(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return fs.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),fs.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});fs.add(e,l),r.manager.itemStart(e)}}class b_ extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const tu="\\[\\]\\.:\\/",T_=new RegExp("["+tu+"]","g"),nu="[^"+tu+"]",w_="[^"+tu.replace("\\.","")+"]",E_=/((?:WC+[\/:])*)/.source.replace("WC",nu),A_=/(WCOD+)?/.source.replace("WCOD",w_),R_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),C_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),P_=new RegExp("^"+E_+A_+R_+C_+"$"),L_=["material","materials","bones","map"];class I_{constructor(e,t,n){const s=n||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class Gt{constructor(e,t,n){this.path=t,this.parsedPath=n||Gt.parseTrackName(t),this.node=Gt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new Gt.Composite(e,t,n):new Gt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(T_,"")}static parseTrackName(e){const t=P_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);L_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=Gt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[s];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Gt.Composite=I_;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];const Td=new ft;class D_{constructor(e,t,n=0,s=1/0){this.ray=new Bo(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Gh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Td.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Td),this}intersectObject(e,t=!0,n=[]){return xh(e,this,n,t),n.sort(wd),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)xh(e[s],this,n,t);return n.sort(wd),n}}function wd(i,e){return i.distance-e.distance}function xh(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)xh(r[o],e,t,!0)}}function Ed(i,e,t,n){const s=N_(n);switch(t){case Bf:return i*e;case zf:return i*e;case Hf:return i*e*2;case Uh:return i*e/s.components*s.byteLength;case Fh:return i*e/s.components*s.byteLength;case Gf:return i*e*2/s.components*s.byteLength;case Oh:return i*e*2/s.components*s.byteLength;case kf:return i*e*3/s.components*s.byteLength;case qn:return i*e*4/s.components*s.byteLength;case Bh:return i*e*4/s.components*s.byteLength;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ka:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zc:case Gc:return Math.max(i,16)*Math.max(e,8)/4;case kc:case Hc:return Math.max(i,8)*Math.max(e,8)/2;case Vc:case Wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case eh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case th:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ih:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ha:case oh:case ah:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Vf:case lh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ch:case hh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function N_(i){switch(i){case ji:case Uf:return{byteLength:1,components:1};case bo:case Ff:case Oo:return{byteLength:2,components:1};case Dh:case Nh:return{byteLength:2,components:4};case Xs:case Ih:case di:return{byteLength:4,components:1};case Of:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Sp(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function U_(i){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<h.length;p++){const _=h[d],x=h[p];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,h[d]=x)}h.length=d+1;for(let p=0,_=h.length;p<_;p++){const x=h[p];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var F_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,O_=`#ifdef USE_ALPHAHASH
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
#endif`,B_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,k_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,z_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,H_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,G_=`#ifdef USE_AOMAP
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
#endif`,V_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,W_=`#ifdef USE_BATCHING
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
#endif`,X_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Y_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,K_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z_=`#ifdef USE_IRIDESCENCE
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
#endif`,j_=`#ifdef USE_BUMPMAP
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
#endif`,$_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Q_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ix=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rx=`#define PI 3.141592653589793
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
} // validated`,ox=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ax=`vec3 transformedNormal = objectNormal;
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
#endif`,lx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ux=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",fx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,_x=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bx=`#ifdef USE_GRADIENTMAP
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
}`,Tx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ax=`uniform bool receiveShadow;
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
#endif`,Rx=`#ifdef USE_ENVMAP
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
#endif`,Cx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dx=`PhysicalMaterial material;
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
#endif`,Nx=`struct PhysicalMaterial {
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
}`,Ux=`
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
#endif`,Fx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ox=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xx=`#if defined( USE_POINTS_UV )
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
#endif`,Yx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`#ifdef USE_MORPHTARGETS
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
#endif`,Jx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ev=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,iv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sv=`#ifdef USE_NORMALMAP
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
#endif`,rv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ov=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,av=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,uv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_v=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yv=`float getShadowMask() {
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
}`,Mv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sv=`#ifdef USE_SKINNING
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
#endif`,bv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tv=`#ifdef USE_SKINNING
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
#endif`,wv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ev=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Av=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cv=`#ifdef USE_TRANSMISSION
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
#endif`,Pv=`#ifdef USE_TRANSMISSION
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
#endif`,Lv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Uv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Fv=`uniform sampler2D t2D;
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
}`,Ov=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hv=`#include <common>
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
}`,Gv=`#if DEPTH_PACKING == 3200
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
}`,Vv=`#define DISTANCE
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
}`,Wv=`#define DISTANCE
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
}`,Xv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qv=`uniform float scale;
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
}`,Kv=`uniform vec3 diffuse;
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
}`,Zv=`#include <common>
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
}`,jv=`uniform vec3 diffuse;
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
}`,$v=`#define LAMBERT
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
}`,Jv=`#define LAMBERT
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
}`,Qv=`#define MATCAP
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
}`,e1=`#define MATCAP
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
}`,t1=`#define NORMAL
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
}`,n1=`#define NORMAL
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
}`,i1=`#define PHONG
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
}`,s1=`#define PHONG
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
}`,r1=`#define STANDARD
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
}`,o1=`#define STANDARD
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
}`,a1=`#define TOON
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
}`,l1=`#define TOON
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
}`,c1=`uniform float size;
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
}`,h1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,d1=`uniform vec3 color;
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
}`,f1=`uniform float rotation;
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
}`,p1=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:F_,alphahash_pars_fragment:O_,alphamap_fragment:B_,alphamap_pars_fragment:k_,alphatest_fragment:z_,alphatest_pars_fragment:H_,aomap_fragment:G_,aomap_pars_fragment:V_,batching_pars_vertex:W_,batching_vertex:X_,begin_vertex:Y_,beginnormal_vertex:q_,bsdfs:K_,iridescence_fragment:Z_,bumpmap_pars_fragment:j_,clipping_planes_fragment:$_,clipping_planes_pars_fragment:J_,clipping_planes_pars_vertex:Q_,clipping_planes_vertex:ex,color_fragment:tx,color_pars_fragment:nx,color_pars_vertex:ix,color_vertex:sx,common:rx,cube_uv_reflection_fragment:ox,defaultnormal_vertex:ax,displacementmap_pars_vertex:lx,displacementmap_vertex:cx,emissivemap_fragment:hx,emissivemap_pars_fragment:ux,colorspace_fragment:dx,colorspace_pars_fragment:fx,envmap_fragment:px,envmap_common_pars_fragment:mx,envmap_pars_fragment:gx,envmap_pars_vertex:_x,envmap_physical_pars_fragment:Rx,envmap_vertex:xx,fog_vertex:vx,fog_pars_vertex:yx,fog_fragment:Mx,fog_pars_fragment:Sx,gradientmap_pars_fragment:bx,lightmap_pars_fragment:Tx,lights_lambert_fragment:wx,lights_lambert_pars_fragment:Ex,lights_pars_begin:Ax,lights_toon_fragment:Cx,lights_toon_pars_fragment:Px,lights_phong_fragment:Lx,lights_phong_pars_fragment:Ix,lights_physical_fragment:Dx,lights_physical_pars_fragment:Nx,lights_fragment_begin:Ux,lights_fragment_maps:Fx,lights_fragment_end:Ox,logdepthbuf_fragment:Bx,logdepthbuf_pars_fragment:kx,logdepthbuf_pars_vertex:zx,logdepthbuf_vertex:Hx,map_fragment:Gx,map_pars_fragment:Vx,map_particle_fragment:Wx,map_particle_pars_fragment:Xx,metalnessmap_fragment:Yx,metalnessmap_pars_fragment:qx,morphinstance_vertex:Kx,morphcolor_vertex:Zx,morphnormal_vertex:jx,morphtarget_pars_vertex:$x,morphtarget_vertex:Jx,normal_fragment_begin:Qx,normal_fragment_maps:ev,normal_pars_fragment:tv,normal_pars_vertex:nv,normal_vertex:iv,normalmap_pars_fragment:sv,clearcoat_normal_fragment_begin:rv,clearcoat_normal_fragment_maps:ov,clearcoat_pars_fragment:av,iridescence_pars_fragment:lv,opaque_fragment:cv,packing:hv,premultiplied_alpha_fragment:uv,project_vertex:dv,dithering_fragment:fv,dithering_pars_fragment:pv,roughnessmap_fragment:mv,roughnessmap_pars_fragment:gv,shadowmap_pars_fragment:_v,shadowmap_pars_vertex:xv,shadowmap_vertex:vv,shadowmask_pars_fragment:yv,skinbase_vertex:Mv,skinning_pars_vertex:Sv,skinning_vertex:bv,skinnormal_vertex:Tv,specularmap_fragment:wv,specularmap_pars_fragment:Ev,tonemapping_fragment:Av,tonemapping_pars_fragment:Rv,transmission_fragment:Cv,transmission_pars_fragment:Pv,uv_pars_fragment:Lv,uv_pars_vertex:Iv,uv_vertex:Dv,worldpos_vertex:Nv,background_vert:Uv,background_frag:Fv,backgroundCube_vert:Ov,backgroundCube_frag:Bv,cube_vert:kv,cube_frag:zv,depth_vert:Hv,depth_frag:Gv,distanceRGBA_vert:Vv,distanceRGBA_frag:Wv,equirect_vert:Xv,equirect_frag:Yv,linedashed_vert:qv,linedashed_frag:Kv,meshbasic_vert:Zv,meshbasic_frag:jv,meshlambert_vert:$v,meshlambert_frag:Jv,meshmatcap_vert:Qv,meshmatcap_frag:e1,meshnormal_vert:t1,meshnormal_frag:n1,meshphong_vert:i1,meshphong_frag:s1,meshphysical_vert:r1,meshphysical_frag:o1,meshtoon_vert:a1,meshtoon_frag:l1,points_vert:c1,points_frag:h1,shadow_vert:u1,shadow_frag:d1,sprite_vert:f1,sprite_frag:p1},Oe={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},yi={basic:{uniforms:In([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:In([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new De(0)}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:In([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:In([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:In([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new De(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:In([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:In([Oe.points,Oe.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:In([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:In([Oe.common,Oe.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:In([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:In([Oe.sprite,Oe.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distanceRGBA:{uniforms:In([Oe.common,Oe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distanceRGBA_vert,fragmentShader:gt.distanceRGBA_frag},shadow:{uniforms:In([Oe.lights,Oe.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};yi.physical={uniforms:In([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};const Aa={r:0,b:0,g:0},Ls=new bi,m1=new ft;function g1(i,e,t,n,s,r,o){const a=new De(0);let l=r===!0?0:1,c,u,h=null,d=0,p=null;function _(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?t:e).get(y)),y}function x(S){let y=!1;const I=_(S);I===null?f(a,l):I&&I.isColor&&(f(I,1),y=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,y){const I=_(y);I&&(I.isCubeTexture||I.mapping===ol)?(u===void 0&&(u=new Ce(new ys(1,1,1),new xs({name:"BackgroundCubeMaterial",uniforms:Ur(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,P,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),Ls.copy(y.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),u.material.uniforms.envMap.value=I,u.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(m1.makeRotationFromEuler(Ls)),u.material.toneMapped=Ct.getTransfer(I.colorSpace)!==Vt,(h!==I||d!==I.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=I,d=I.version,p=i.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new Ce(new xn(2,2),new xs({name:"BackgroundMaterial",uniforms:Ur(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ct.getTransfer(I.colorSpace)!==Vt,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(h!==I||d!==I.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=I,d=I.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function f(S,y){S.getRGB(Aa,jf(i)),n.buffers.color.setClear(Aa.r,Aa.g,Aa.b,y,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),l=y,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,f(a,l)},render:x,addToRenderList:g,dispose:v}}function _1(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(M,F,j,K,re){let oe=!1;const se=h(K,j,F);r!==se&&(r=se,c(r.object)),oe=p(M,K,j,re),oe&&_(M,K,j,re),re!==null&&e.update(re,i.ELEMENT_ARRAY_BUFFER),(oe||o)&&(o=!1,y(M,F,j,K),re!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,F,j){const K=j.wireframe===!0;let re=n[M.id];re===void 0&&(re={},n[M.id]=re);let oe=re[F.id];oe===void 0&&(oe={},re[F.id]=oe);let se=oe[K];return se===void 0&&(se=d(l()),oe[K]=se),se}function d(M){const F=[],j=[],K=[];for(let re=0;re<t;re++)F[re]=0,j[re]=0,K[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:j,attributeDivisors:K,object:M,attributes:{},index:null}}function p(M,F,j,K){const re=r.attributes,oe=F.attributes;let se=0;const de=j.getAttributes();for(const Q in de)if(de[Q].location>=0){const Ve=re[Q];let je=oe[Q];if(je===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(je=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(je=M.instanceColor)),Ve===void 0||Ve.attribute!==je||je&&Ve.data!==je.data)return!0;se++}return r.attributesNum!==se||r.index!==K}function _(M,F,j,K){const re={},oe=F.attributes;let se=0;const de=j.getAttributes();for(const Q in de)if(de[Q].location>=0){let Ve=oe[Q];Ve===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(Ve=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(Ve=M.instanceColor));const je={};je.attribute=Ve,Ve&&Ve.data&&(je.data=Ve.data),re[Q]=je,se++}r.attributes=re,r.attributesNum=se,r.index=K}function x(){const M=r.newAttributes;for(let F=0,j=M.length;F<j;F++)M[F]=0}function g(M){f(M,0)}function f(M,F){const j=r.newAttributes,K=r.enabledAttributes,re=r.attributeDivisors;j[M]=1,K[M]===0&&(i.enableVertexAttribArray(M),K[M]=1),re[M]!==F&&(i.vertexAttribDivisor(M,F),re[M]=F)}function v(){const M=r.newAttributes,F=r.enabledAttributes;for(let j=0,K=F.length;j<K;j++)F[j]!==M[j]&&(i.disableVertexAttribArray(j),F[j]=0)}function S(M,F,j,K,re,oe,se){se===!0?i.vertexAttribIPointer(M,F,j,re,oe):i.vertexAttribPointer(M,F,j,K,re,oe)}function y(M,F,j,K){x();const re=K.attributes,oe=j.getAttributes(),se=F.defaultAttributeValues;for(const de in oe){const Q=oe[de];if(Q.location>=0){let Pe=re[de];if(Pe===void 0&&(de==="instanceMatrix"&&M.instanceMatrix&&(Pe=M.instanceMatrix),de==="instanceColor"&&M.instanceColor&&(Pe=M.instanceColor)),Pe!==void 0){const Ve=Pe.normalized,je=Pe.itemSize,ye=e.get(Pe);if(ye===void 0)continue;const et=ye.buffer,V=ye.type,xe=ye.bytesPerElement,qe=V===i.INT||V===i.UNSIGNED_INT||Pe.gpuType===Ih;if(Pe.isInterleavedBufferAttribute){const Fe=Pe.data,rt=Fe.stride,te=Pe.offset;if(Fe.isInstancedInterleavedBuffer){for(let m=0;m<Q.locationSize;m++)f(Q.location+m,Fe.meshPerAttribute);M.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Fe.meshPerAttribute*Fe.count)}else for(let m=0;m<Q.locationSize;m++)g(Q.location+m);i.bindBuffer(i.ARRAY_BUFFER,et);for(let m=0;m<Q.locationSize;m++)S(Q.location+m,je/Q.locationSize,V,Ve,rt*xe,(te+je/Q.locationSize*m)*xe,qe)}else{if(Pe.isInstancedBufferAttribute){for(let Fe=0;Fe<Q.locationSize;Fe++)f(Q.location+Fe,Pe.meshPerAttribute);M.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let Fe=0;Fe<Q.locationSize;Fe++)g(Q.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,et);for(let Fe=0;Fe<Q.locationSize;Fe++)S(Q.location+Fe,je/Q.locationSize,V,Ve,je*xe,je/Q.locationSize*Fe*xe,qe)}}else if(se!==void 0){const Ve=se[de];if(Ve!==void 0)switch(Ve.length){case 2:i.vertexAttrib2fv(Q.location,Ve);break;case 3:i.vertexAttrib3fv(Q.location,Ve);break;case 4:i.vertexAttrib4fv(Q.location,Ve);break;default:i.vertexAttrib1fv(Q.location,Ve)}}}}v()}function I(){N();for(const M in n){const F=n[M];for(const j in F){const K=F[j];for(const re in K)u(K[re].object),delete K[re];delete F[j]}delete n[M]}}function L(M){if(n[M.id]===void 0)return;const F=n[M.id];for(const j in F){const K=F[j];for(const re in K)u(K[re].object),delete K[re];delete F[j]}delete n[M.id]}function P(M){for(const F in n){const j=n[F];if(j[M.id]===void 0)continue;const K=j[M.id];for(const re in K)u(K[re].object),delete K[re];delete j[M.id]}}function N(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:A,dispose:I,releaseStatesOfGeometry:L,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function x1(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let p=0;for(let _=0;_<h;_++)p+=u[_];t.update(p,n,1)}function l(c,u,h,d){if(h===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<c.length;_++)o(c[_],u[_],d[_]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let _=0;for(let x=0;x<h;x++)_+=u[x]*d[x];t.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function v1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==qn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const N=P===Oo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==ji&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==di&&!N)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=_>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:I,maxSamples:L}}function y1(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Us,a=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const p=h.length!==0||d||n!==0||s;return s=d,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,p){const _=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,f=i.get(h);if(!s||_===null||_.length===0||r&&!g)r?u(null):c();else{const v=r?0:n,S=v*4;let y=f.clippingState||null;l.value=y,y=u(_,d,S,p);for(let I=0;I!==S;++I)y[I]=t[I];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,p,_){const x=h!==null?h.length:0;let g=null;if(x!==0){if(g=l.value,_!==!0||g===null){const f=p+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(f));for(let S=0,y=p;S!==x;++S,y+=4)o.copy(h[S]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function M1(i){let e=new WeakMap;function t(o,a){return a===Oc?o.mapping=Ir:a===Bc&&(o.mapping=Dr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Oc||a===Bc)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new mg(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",s),t(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const vr=4,Ad=[.125,.215,.35,.446,.526,.582],Bs=20,tc=new eu,Rd=new De;let nc=null,ic=0,sc=0,rc=!1;const Fs=(1+Math.sqrt(5))/2,gr=1/Fs,Cd=[new D(-Fs,gr,0),new D(Fs,gr,0),new D(-gr,0,Fs),new D(gr,0,Fs),new D(0,Fs,-gr),new D(0,Fs,gr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],S1=new D;class Pd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100,r={}){const{size:o=256,position:a=S1}=r;nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,s,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(nc,ic,sc),this._renderer.xr.enabled=rc,e.scissorTest=!1,Ra(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ir||e.mapping===Dr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),nc=this._renderer.getRenderTarget(),ic=this._renderer.getActiveCubeFace(),sc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:Oo,format:qn,colorSpace:Fn,depthBuffer:!1},s=Ld(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ld(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b1(r)),this._blurMaterial=T1(r,e,t)}return s}_compileMaterial(e){const t=new Ce(this._lodPlanes[0],e);this._renderer.compile(t,tc)}_sceneToCubeUV(e,t,n,s,r){const l=new Nn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,p=h.toneMapping;h.getClearColor(Rd),h.toneMapping=_s,h.autoClear=!1;const _=new yt({name:"PMREM.Background",side:Un,depthWrite:!1,depthTest:!1}),x=new Ce(new ys,_);let g=!1;const f=e.background;f?f.isColor&&(_.color.copy(f),e.background=null,g=!0):(_.color.copy(Rd),g=!0);for(let v=0;v<6;v++){const S=v%3;S===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):S===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));const y=this._cubeSize;Ra(s,S*y,v>2?y:0,y,y),h.setRenderTarget(s),g&&h.render(x,l),h.render(e,l)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=p,h.autoClear=d,e.background=f}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ir||e.mapping===Dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Id());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ce(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;Ra(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,tc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Cd[(s-r-1)%Cd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ce(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Bs-1),x=r/_,g=isFinite(r)?1+Math.floor(u*x):Bs;g>Bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Bs}`);const f=[];let v=0;for(let P=0;P<Bs;++P){const N=P/x,A=Math.exp(-N*N/2);f.push(A),P===0?v+=A:P<g&&(v+=2*A)}for(let P=0;P<f.length;P++)f[P]=f[P]/v;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:S}=this;d.dTheta.value=_,d.mipInt.value=S-n;const y=this._sizeLods[s],I=3*y*(s>S-vr?s-S+vr:0),L=4*(this._cubeSize-y);Ra(t,I,L,3*y,2*y),l.setRenderTarget(t),l.render(h,tc)}}function b1(i){const e=[],t=[],n=[];let s=i;const r=i-vr+1+Ad.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let l=1/a;o>i-vr?l=Ad[o-i+vr-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,_=6,x=3,g=2,f=1,v=new Float32Array(x*_*p),S=new Float32Array(g*_*p),y=new Float32Array(f*_*p);for(let L=0;L<p;L++){const P=L%3*2/3-1,N=L>2?0:-1,A=[P,N,0,P+2/3,N,0,P+2/3,N+1,0,P,N,0,P+2/3,N+1,0,P,N+1,0];v.set(A,x*_*L),S.set(d,g*_*L);const M=[L,L,L,L,L,L];y.set(M,f*_*L)}const I=new Jt;I.setAttribute("position",new fn(v,x)),I.setAttribute("uv",new fn(S,g)),I.setAttribute("faceIndex",new fn(y,f)),e.push(I),s>vr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ld(i,e,t){const n=new Ys(i,e,t);return n.texture.mapping=ol,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ra(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function T1(i,e,t){const n=new Float32Array(Bs),s=new D(0,1,0);return new xs({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:iu(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Id(){return new xs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:iu(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Dd(){return new xs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:iu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gs,depthTest:!1,depthWrite:!1})}function iu(){return`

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
	`}function w1(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Oc||l===Bc,u=l===Ir||l===Dr;if(c||u){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Pd(i)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return c&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new Pd(i)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function E1(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ga("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function A1(i,e,t,n){const s={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete s[d.id];const p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(h){const d=[],p=h.index,_=h.attributes.position;let x=0;if(p!==null){const v=p.array;x=p.version;for(let S=0,y=v.length;S<y;S+=3){const I=v[S+0],L=v[S+1],P=v[S+2];d.push(I,L,L,P,P,I)}}else if(_!==void 0){const v=_.array;x=_.version;for(let S=0,y=v.length/3-1;S<y;S+=3){const I=S+0,L=S+1,P=S+2;d.push(I,L,L,P,P,I)}}else return;const g=new(Yf(d)?Zf:Vh)(d,1);g.version=x;const f=r.get(h);f&&e.remove(f),r.set(h,g)}function u(h){const d=r.get(h);if(d){const p=h.index;p!==null&&d.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function R1(i,e,t){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),t.update(p,n,1)}function c(d,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,d*o,_),t.update(p,n,_))}function u(d,p,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,_);let g=0;for(let f=0;f<_;f++)g+=p[f];t.update(g,n,1)}function h(d,p,_,x){if(_===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],x[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,_);let f=0;for(let v=0;v<_;v++)f+=p[v]*x[v];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function C1(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function P1(i,e,t){const n=new WeakMap,s=new kt;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let M=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var p=M;d!==void 0&&d.texture.dispose();const _=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let y=0;_===!0&&(y=1),x===!0&&(y=2),g===!0&&(y=3);let I=a.attributes.position.count*y,L=1;I>e.maxTextureSize&&(L=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const P=new Float32Array(I*L*4*h),N=new qf(P,I,L,h);N.type=di,N.needsUpdate=!0;const A=y*4;for(let F=0;F<h;F++){const j=f[F],K=v[F],re=S[F],oe=I*L*4*F;for(let se=0;se<j.count;se++){const de=se*A;_===!0&&(s.fromBufferAttribute(j,se),P[oe+de+0]=s.x,P[oe+de+1]=s.y,P[oe+de+2]=s.z,P[oe+de+3]=0),x===!0&&(s.fromBufferAttribute(K,se),P[oe+de+4]=s.x,P[oe+de+5]=s.y,P[oe+de+6]=s.z,P[oe+de+7]=0),g===!0&&(s.fromBufferAttribute(re,se),P[oe+de+8]=s.x,P[oe+de+9]=s.y,P[oe+de+10]=s.z,P[oe+de+11]=re.itemSize===4?s.w:1)}}d={count:h,texture:N,size:new Ue(I,L)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let _=0;for(let g=0;g<c.length;g++)_+=c[g];const x=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function L1(i,e,t,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const bp=new on,Nd=new sp(1,1),Tp=new qf,wp=new Jm,Ep=new Jf,Ud=[],Fd=[],Od=new Float32Array(16),Bd=new Float32Array(9),kd=new Float32Array(4);function Yr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Ud[s];if(r===void 0&&(r=new Float32Array(s),Ud[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function an(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ul(i,e){let t=Fd[e];t===void 0&&(t=new Int32Array(e),Fd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function I1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function D1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function N1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function U1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function F1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;kd.set(n),i.uniformMatrix2fv(this.addr,!1,kd),ln(t,n)}}function O1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;Bd.set(n),i.uniformMatrix3fv(this.addr,!1,Bd),ln(t,n)}}function B1(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(an(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(an(t,n))return;Od.set(n),i.uniformMatrix4fv(this.addr,!1,Od),ln(t,n)}}function k1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function z1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function H1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function G1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function V1(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function W1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function X1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function Y1(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function q1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Nd.compareFunction=Xf,r=Nd):r=bp,t.setTexture2D(e||r,s)}function K1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wp,s)}function Z1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Ep,s)}function j1(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Tp,s)}function $1(i){switch(i){case 5126:return I1;case 35664:return D1;case 35665:return N1;case 35666:return U1;case 35674:return F1;case 35675:return O1;case 35676:return B1;case 5124:case 35670:return k1;case 35667:case 35671:return z1;case 35668:case 35672:return H1;case 35669:case 35673:return G1;case 5125:return V1;case 36294:return W1;case 36295:return X1;case 36296:return Y1;case 35678:case 36198:case 36298:case 36306:case 35682:return q1;case 35679:case 36299:case 36307:return K1;case 35680:case 36300:case 36308:case 36293:return Z1;case 36289:case 36303:case 36311:case 36292:return j1}}function J1(i,e){i.uniform1fv(this.addr,e)}function Q1(i,e){const t=Yr(e,this.size,2);i.uniform2fv(this.addr,t)}function ey(i,e){const t=Yr(e,this.size,3);i.uniform3fv(this.addr,t)}function ty(i,e){const t=Yr(e,this.size,4);i.uniform4fv(this.addr,t)}function ny(i,e){const t=Yr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function iy(i,e){const t=Yr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sy(i,e){const t=Yr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ry(i,e){i.uniform1iv(this.addr,e)}function oy(i,e){i.uniform2iv(this.addr,e)}function ay(i,e){i.uniform3iv(this.addr,e)}function ly(i,e){i.uniform4iv(this.addr,e)}function cy(i,e){i.uniform1uiv(this.addr,e)}function hy(i,e){i.uniform2uiv(this.addr,e)}function uy(i,e){i.uniform3uiv(this.addr,e)}function dy(i,e){i.uniform4uiv(this.addr,e)}function fy(i,e,t){const n=this.cache,s=e.length,r=ul(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||bp,r[o])}function py(i,e,t){const n=this.cache,s=e.length,r=ul(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||wp,r[o])}function my(i,e,t){const n=this.cache,s=e.length,r=ul(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Ep,r[o])}function gy(i,e,t){const n=this.cache,s=e.length,r=ul(t,s);an(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Tp,r[o])}function _y(i){switch(i){case 5126:return J1;case 35664:return Q1;case 35665:return ey;case 35666:return ty;case 35674:return ny;case 35675:return iy;case 35676:return sy;case 5124:case 35670:return ry;case 35667:case 35671:return oy;case 35668:case 35672:return ay;case 35669:case 35673:return ly;case 5125:return cy;case 36294:return hy;case 36295:return uy;case 36296:return dy;case 35678:case 36198:case 36298:case 36306:case 35682:return fy;case 35679:case 36299:case 36307:return py;case 35680:case 36300:case 36308:case 36293:return my;case 36289:case 36303:case 36311:case 36292:return gy}}class xy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=$1(t.type)}}class vy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_y(t.type)}}class yy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const oc=/(\w+)(\])?(\[|\.)?/g;function zd(i,e){i.seq.push(e),i.map[e.id]=e}function My(i,e,t){const n=i.name,s=n.length;for(oc.lastIndex=0;;){const r=oc.exec(n),o=oc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){zd(t,c===void 0?new xy(a,i,e):new vy(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new yy(a),zd(t,h)),t=h}}}class Va{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);My(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function Hd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Sy=37297;let by=0;function Ty(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Gd=new pt;function wy(i){Ct._getMatrix(Gd,Ct.workingColorSpace,i);const e=`mat3( ${Gd.elements.map(t=>t.toFixed(4))} )`;switch(Ct.getTransfer(i)){case Za:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Ty(i.getShaderSource(e),o)}else return s}function Ey(i,e){const t=wy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ay(i,e){let t;switch(e){case lm:t="Linear";break;case cm:t="Reinhard";break;case hm:t="Cineon";break;case If:t="ACESFilmic";break;case dm:t="AgX";break;case fm:t="Neutral";break;case um:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ca=new D;function Ry(){Ct.getLuminanceCoefficients(Ca);const i=Ca.x.toFixed(4),e=Ca.y.toFixed(4),t=Ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function Py(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ly(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function po(i){return i!==""}function Wd(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Xd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Iy=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(i){return i.replace(Iy,Ny)}const Dy=new Map;function Ny(i,e){let t=gt[e];if(t===void 0){const n=Dy.get(e);if(n!==void 0)t=gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return vh(t)}const Uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yd(i){return i.replace(Uy,Fy)}function Fy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Oy(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Cf?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Pf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Oi&&(e="SHADOWMAP_TYPE_VSM"),e}function By(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ir:case Dr:e="ENVMAP_TYPE_CUBE";break;case ol:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ky(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Dr:e="ENVMAP_MODE_REFRACTION";break}return e}function zy(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lf:e="ENVMAP_BLENDING_MULTIPLY";break;case om:e="ENVMAP_BLENDING_MIX";break;case am:e="ENVMAP_BLENDING_ADD";break}return e}function Hy(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Gy(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Oy(t),c=By(t),u=ky(t),h=zy(t),d=Hy(t),p=Cy(t),_=Py(r),x=s.createProgram();let g,f,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(po).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(po).join(`
`),f.length>0&&(f+=`
`)):(g=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),f=[qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_s?"#define TONE_MAPPING":"",t.toneMapping!==_s?gt.tonemapping_pars_fragment:"",t.toneMapping!==_s?Ay("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,Ey("linearToOutputTexel",t.outputColorSpace),Ry(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(po).join(`
`)),o=vh(o),o=Wd(o,t),o=Xd(o,t),a=vh(a),a=Wd(a,t),a=Xd(a,t),o=Yd(o),a=Yd(a),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const S=v+g+o,y=v+f+a,I=Hd(s,s.VERTEX_SHADER,S),L=Hd(s,s.FRAGMENT_SHADER,y);s.attachShader(x,I),s.attachShader(x,L),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(F){if(i.debug.checkShaderErrors){const j=s.getProgramInfoLog(x).trim(),K=s.getShaderInfoLog(I).trim(),re=s.getShaderInfoLog(L).trim();let oe=!0,se=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(oe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,I,L);else{const de=Vd(s,I,"vertex"),Q=Vd(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+j+`
`+de+`
`+Q)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(K===""||re==="")&&(se=!1);se&&(F.diagnostics={runnable:oe,programLog:j,vertexShader:{log:K,prefix:g},fragmentShader:{log:re,prefix:f}})}s.deleteShader(I),s.deleteShader(L),N=new Va(s,x),A=Ly(s,x)}let N;this.getUniforms=function(){return N===void 0&&P(this),N};let A;this.getAttributes=function(){return A===void 0&&P(this),A};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,Sy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=by++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=L,this}let Vy=0;class Wy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Xy(e),t.set(e,n)),n}}class Xy{constructor(e){this.id=Vy++,this.code=e,this.usedTimes=0}}function Yy(i,e,t,n,s,r,o){const a=new Gh,l=new Wy,c=new Set,u=[],h=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(A){return c.add(A),A===0?"uv":`uv${A}`}function g(A,M,F,j,K){const re=j.fog,oe=K.geometry,se=A.isMeshStandardMaterial?j.environment:null,de=(A.isMeshStandardMaterial?t:e).get(A.envMap||se),Q=de&&de.mapping===ol?de.image.height:null,Pe=_[A.type];A.precision!==null&&(p=s.getMaxPrecision(A.precision),p!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",p,"instead."));const Ve=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,je=Ve!==void 0?Ve.length:0;let ye=0;oe.morphAttributes.position!==void 0&&(ye=1),oe.morphAttributes.normal!==void 0&&(ye=2),oe.morphAttributes.color!==void 0&&(ye=3);let et,V,xe,qe;if(Pe){const Pt=yi[Pe];et=Pt.vertexShader,V=Pt.fragmentShader}else et=A.vertexShader,V=A.fragmentShader,l.update(A),xe=l.getVertexShaderID(A),qe=l.getFragmentShaderID(A);const Fe=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),te=K.isInstancedMesh===!0,m=K.isBatchedMesh===!0,O=!!A.map,U=!!A.matcap,$=!!de,R=!!A.aoMap,Se=!!A.lightMap,ge=!!A.bumpMap,Qe=!!A.normalMap,Ee=!!A.displacementMap,Ke=!!A.emissiveMap,Xe=!!A.metalnessMap,C=!!A.roughnessMap,b=A.anisotropy>0,Y=A.clearcoat>0,ae=A.dispersion>0,fe=A.iridescence>0,ie=A.sheen>0,Ze=A.transmission>0,be=b&&!!A.anisotropyMap,Te=Y&&!!A.clearcoatMap,ht=Y&&!!A.clearcoatNormalMap,Me=Y&&!!A.clearcoatRoughnessMap,Be=fe&&!!A.iridescenceMap,it=fe&&!!A.iridescenceThicknessMap,st=ie&&!!A.sheenColorMap,Ge=ie&&!!A.sheenRoughnessMap,vt=!!A.specularMap,at=!!A.specularColorMap,St=!!A.specularIntensityMap,k=Ze&&!!A.transmissionMap,Re=Ze&&!!A.thicknessMap,ee=!!A.gradientMap,le=!!A.alphaMap,ze=A.alphaTest>0,Ne=!!A.alphaHash,dt=!!A.extensions;let Yt=_s;A.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(Yt=i.toneMapping);const Qt={shaderID:Pe,shaderType:A.type,shaderName:A.name,vertexShader:et,fragmentShader:V,defines:A.defines,customVertexShaderID:xe,customFragmentShaderID:qe,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:p,batching:m,batchingColor:m&&K._colorsTexture!==null,instancing:te,instancingColor:te&&K.instanceColor!==null,instancingMorph:te&&K.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Fe===null?i.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:Fn,alphaToCoverage:!!A.alphaToCoverage,map:O,matcap:U,envMap:$,envMapMode:$&&de.mapping,envMapCubeUVHeight:Q,aoMap:R,lightMap:Se,bumpMap:ge,normalMap:Qe,displacementMap:d&&Ee,emissiveMap:Ke,normalMapObjectSpace:Qe&&A.normalMapType===vm,normalMapTangentSpace:Qe&&A.normalMapType===kh,metalnessMap:Xe,roughnessMap:C,anisotropy:b,anisotropyMap:be,clearcoat:Y,clearcoatMap:Te,clearcoatNormalMap:ht,clearcoatRoughnessMap:Me,dispersion:ae,iridescence:fe,iridescenceMap:Be,iridescenceThicknessMap:it,sheen:ie,sheenColorMap:st,sheenRoughnessMap:Ge,specularMap:vt,specularColorMap:at,specularIntensityMap:St,transmission:Ze,transmissionMap:k,thicknessMap:Re,gradientMap:ee,opaque:A.transparent===!1&&A.blending===wr&&A.alphaToCoverage===!1,alphaMap:le,alphaTest:ze,alphaHash:Ne,combine:A.combine,mapUv:O&&x(A.map.channel),aoMapUv:R&&x(A.aoMap.channel),lightMapUv:Se&&x(A.lightMap.channel),bumpMapUv:ge&&x(A.bumpMap.channel),normalMapUv:Qe&&x(A.normalMap.channel),displacementMapUv:Ee&&x(A.displacementMap.channel),emissiveMapUv:Ke&&x(A.emissiveMap.channel),metalnessMapUv:Xe&&x(A.metalnessMap.channel),roughnessMapUv:C&&x(A.roughnessMap.channel),anisotropyMapUv:be&&x(A.anisotropyMap.channel),clearcoatMapUv:Te&&x(A.clearcoatMap.channel),clearcoatNormalMapUv:ht&&x(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&x(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Be&&x(A.iridescenceMap.channel),iridescenceThicknessMapUv:it&&x(A.iridescenceThicknessMap.channel),sheenColorMapUv:st&&x(A.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&x(A.sheenRoughnessMap.channel),specularMapUv:vt&&x(A.specularMap.channel),specularColorMapUv:at&&x(A.specularColorMap.channel),specularIntensityMapUv:St&&x(A.specularIntensityMap.channel),transmissionMapUv:k&&x(A.transmissionMap.channel),thicknessMapUv:Re&&x(A.thicknessMap.channel),alphaMapUv:le&&x(A.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(Qe||b),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!oe.attributes.uv&&(O||le),fog:!!re,useFog:A.fog===!0,fogExp2:!!re&&re.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:rt,skinning:K.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:je,morphTextureStride:ye,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,decodeVideoTexture:O&&A.map.isVideoTexture===!0&&Ct.getTransfer(A.map.colorSpace)===Vt,decodeVideoTextureEmissive:Ke&&A.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(A.emissiveMap.colorSpace)===Vt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===En,flipSided:A.side===Un,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:dt&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(dt&&A.extensions.multiDraw===!0||m)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Qt.vertexUv1s=c.has(1),Qt.vertexUv2s=c.has(2),Qt.vertexUv3s=c.has(3),c.clear(),Qt}function f(A){const M=[];if(A.shaderID?M.push(A.shaderID):(M.push(A.customVertexShaderID),M.push(A.customFragmentShaderID)),A.defines!==void 0)for(const F in A.defines)M.push(F),M.push(A.defines[F]);return A.isRawShaderMaterial===!1&&(v(M,A),S(M,A),M.push(i.outputColorSpace)),M.push(A.customProgramCacheKey),M.join()}function v(A,M){A.push(M.precision),A.push(M.outputColorSpace),A.push(M.envMapMode),A.push(M.envMapCubeUVHeight),A.push(M.mapUv),A.push(M.alphaMapUv),A.push(M.lightMapUv),A.push(M.aoMapUv),A.push(M.bumpMapUv),A.push(M.normalMapUv),A.push(M.displacementMapUv),A.push(M.emissiveMapUv),A.push(M.metalnessMapUv),A.push(M.roughnessMapUv),A.push(M.anisotropyMapUv),A.push(M.clearcoatMapUv),A.push(M.clearcoatNormalMapUv),A.push(M.clearcoatRoughnessMapUv),A.push(M.iridescenceMapUv),A.push(M.iridescenceThicknessMapUv),A.push(M.sheenColorMapUv),A.push(M.sheenRoughnessMapUv),A.push(M.specularMapUv),A.push(M.specularColorMapUv),A.push(M.specularIntensityMapUv),A.push(M.transmissionMapUv),A.push(M.thicknessMapUv),A.push(M.combine),A.push(M.fogExp2),A.push(M.sizeAttenuation),A.push(M.morphTargetsCount),A.push(M.morphAttributeCount),A.push(M.numDirLights),A.push(M.numPointLights),A.push(M.numSpotLights),A.push(M.numSpotLightMaps),A.push(M.numHemiLights),A.push(M.numRectAreaLights),A.push(M.numDirLightShadows),A.push(M.numPointLightShadows),A.push(M.numSpotLightShadows),A.push(M.numSpotLightShadowsWithMaps),A.push(M.numLightProbes),A.push(M.shadowMapType),A.push(M.toneMapping),A.push(M.numClippingPlanes),A.push(M.numClipIntersection),A.push(M.depthPacking)}function S(A,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),A.push(a.mask)}function y(A){const M=_[A.type];let F;if(M){const j=yi[M];F=ug.clone(j.uniforms)}else F=A.uniforms;return F}function I(A,M){let F;for(let j=0,K=u.length;j<K;j++){const re=u[j];if(re.cacheKey===M){F=re,++F.usedTimes;break}}return F===void 0&&(F=new Gy(i,M,A,r),u.push(F)),F}function L(A){if(--A.usedTimes===0){const M=u.indexOf(A);u[M]=u[u.length-1],u.pop(),A.destroy()}}function P(A){l.remove(A)}function N(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:y,acquireProgram:I,releaseProgram:L,releaseShaderCache:P,programs:u,dispose:N}}function qy(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ky(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Kd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zd(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,d,p,_,x,g){let f=i[e];return f===void 0?(f={id:h.id,object:h,geometry:d,material:p,groupOrder:_,renderOrder:h.renderOrder,z:x,group:g},i[e]=f):(f.id=h.id,f.object=h,f.geometry=d,f.material=p,f.groupOrder=_,f.renderOrder=h.renderOrder,f.z=x,f.group=g),e++,f}function a(h,d,p,_,x,g){const f=o(h,d,p,_,x,g);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(h,d,p,_,x,g){const f=o(h,d,p,_,x,g);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(h,d){t.length>1&&t.sort(h||Ky),n.length>1&&n.sort(d||Kd),s.length>1&&s.sort(d||Kd)}function u(){for(let h=e,d=i.length;h<d;h++){const p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Zy(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Zd,i.set(n,[o])):s>=r.length?(o=new Zd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function jy(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new De};break;case"SpotLight":t={position:new D,direction:new D,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function $y(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Jy=0;function Qy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function eM(i){const e=new jy,t=$y(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new ft,o=new ft;function a(c){let u=0,h=0,d=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let p=0,_=0,x=0,g=0,f=0,v=0,S=0,y=0,I=0,L=0,P=0;c.sort(Qy);for(let A=0,M=c.length;A<M;A++){const F=c[A],j=F.color,K=F.intensity,re=F.distance,oe=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=j.r*K,h+=j.g*K,d+=j.b*K;else if(F.isLightProbe){for(let se=0;se<9;se++)n.probe[se].addScaledVector(F.sh.coefficients[se],K);P++}else if(F.isDirectionalLight){const se=e.get(F);if(se.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const de=F.shadow,Q=t.get(F);Q.shadowIntensity=de.intensity,Q.shadowBias=de.bias,Q.shadowNormalBias=de.normalBias,Q.shadowRadius=de.radius,Q.shadowMapSize=de.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=oe,n.directionalShadowMatrix[p]=F.shadow.matrix,v++}n.directional[p]=se,p++}else if(F.isSpotLight){const se=e.get(F);se.position.setFromMatrixPosition(F.matrixWorld),se.color.copy(j).multiplyScalar(K),se.distance=re,se.coneCos=Math.cos(F.angle),se.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),se.decay=F.decay,n.spot[x]=se;const de=F.shadow;if(F.map&&(n.spotLightMap[I]=F.map,I++,de.updateMatrices(F),F.castShadow&&L++),n.spotLightMatrix[x]=de.matrix,F.castShadow){const Q=t.get(F);Q.shadowIntensity=de.intensity,Q.shadowBias=de.bias,Q.shadowNormalBias=de.normalBias,Q.shadowRadius=de.radius,Q.shadowMapSize=de.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=oe,y++}x++}else if(F.isRectAreaLight){const se=e.get(F);se.color.copy(j).multiplyScalar(K),se.halfWidth.set(F.width*.5,0,0),se.halfHeight.set(0,F.height*.5,0),n.rectArea[g]=se,g++}else if(F.isPointLight){const se=e.get(F);if(se.color.copy(F.color).multiplyScalar(F.intensity),se.distance=F.distance,se.decay=F.decay,F.castShadow){const de=F.shadow,Q=t.get(F);Q.shadowIntensity=de.intensity,Q.shadowBias=de.bias,Q.shadowNormalBias=de.normalBias,Q.shadowRadius=de.radius,Q.shadowMapSize=de.mapSize,Q.shadowCameraNear=de.camera.near,Q.shadowCameraFar=de.camera.far,n.pointShadow[_]=Q,n.pointShadowMap[_]=oe,n.pointShadowMatrix[_]=F.shadow.matrix,S++}n.point[_]=se,_++}else if(F.isHemisphereLight){const se=e.get(F);se.skyColor.copy(F.color).multiplyScalar(K),se.groundColor.copy(F.groundColor).multiplyScalar(K),n.hemi[f]=se,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const N=n.hash;(N.directionalLength!==p||N.pointLength!==_||N.spotLength!==x||N.rectAreaLength!==g||N.hemiLength!==f||N.numDirectionalShadows!==v||N.numPointShadows!==S||N.numSpotShadows!==y||N.numSpotMaps!==I||N.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=g,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+I-L,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=P,N.directionalLength=p,N.pointLength=_,N.spotLength=x,N.rectAreaLength=g,N.hemiLength=f,N.numDirectionalShadows=v,N.numPointShadows=S,N.numSpotShadows=y,N.numSpotMaps=I,N.numLightProbes=P,n.version=Jy++)}function l(c,u){let h=0,d=0,p=0,_=0,x=0;const g=u.matrixWorldInverse;for(let f=0,v=c.length;f<v;f++){const S=c[f];if(S.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),h++}else if(S.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),p++}else if(S.isRectAreaLight){const y=n.rectArea[_];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){const y=n.hemi[x];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function jd(i){const e=new eM(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function tM(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new jd(i),e.set(s,[a])):r>=o.length?(a=new jd(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const nM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iM=`uniform sampler2D shadow_pass;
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
}`;function sM(i,e,t){let n=new qh;const s=new Ue,r=new Ue,o=new kt,a=new n_({depthPacking:xm}),l=new i_,c={},u=t.maxTextureSize,h={[Zi]:Un,[Un]:Zi,[En]:En},d=new xs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:nM,fragmentShader:iM}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const _=new Jt;_.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ce(_,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cf;let f=this.type;this.render=function(L,P,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;const A=i.getRenderTarget(),M=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),j=i.state;j.setBlending(gs),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);const K=f!==Oi&&this.type===Oi,re=f===Oi&&this.type!==Oi;for(let oe=0,se=L.length;oe<se;oe++){const de=L[oe],Q=de.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",de,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);const Pe=Q.getFrameExtents();if(s.multiply(Pe),r.copy(Q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Pe.x),s.x=r.x*Pe.x,Q.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Pe.y),s.y=r.y*Pe.y,Q.mapSize.y=r.y)),Q.map===null||K===!0||re===!0){const je=this.type!==Oi?{minFilter:vn,magFilter:vn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Ys(s.x,s.y,je),Q.map.texture.name=de.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();const Ve=Q.getViewportCount();for(let je=0;je<Ve;je++){const ye=Q.getViewport(je);o.set(r.x*ye.x,r.y*ye.y,r.x*ye.z,r.y*ye.w),j.viewport(o),Q.updateMatrices(de,je),n=Q.getFrustum(),y(P,N,Q.camera,de,this.type)}Q.isPointLightShadow!==!0&&this.type===Oi&&v(Q,N),Q.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(A,M,F)};function v(L,P){const N=e.update(x);d.defines.VSM_SAMPLES!==L.blurSamples&&(d.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Ys(s.x,s.y)),d.uniforms.shadow_pass.value=L.map.texture,d.uniforms.resolution.value=L.mapSize,d.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(P,null,N,d,x,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(P,null,N,p,x,null)}function S(L,P,N,A){let M=null;const F=N.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(F!==void 0)M=F;else if(M=N.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const j=M.uuid,K=P.uuid;let re=c[j];re===void 0&&(re={},c[j]=re);let oe=re[K];oe===void 0&&(oe=M.clone(),re[K]=oe,P.addEventListener("dispose",I)),M=oe}if(M.visible=P.visible,M.wireframe=P.wireframe,A===Oi?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:h[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,N.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const j=i.properties.get(M);j.light=N}return M}function y(L,P,N,A,M){if(L.visible===!1)return;if(L.layers.test(P.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&M===Oi)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,L.matrixWorld);const K=e.update(L),re=L.material;if(Array.isArray(re)){const oe=K.groups;for(let se=0,de=oe.length;se<de;se++){const Q=oe[se],Pe=re[Q.materialIndex];if(Pe&&Pe.visible){const Ve=S(L,Pe,A,M);L.onBeforeShadow(i,L,P,N,K,Ve,Q),i.renderBufferDirect(N,null,K,Ve,L,Q),L.onAfterShadow(i,L,P,N,K,Ve,Q)}}}else if(re.visible){const oe=S(L,re,A,M);L.onBeforeShadow(i,L,P,N,K,oe,null),i.renderBufferDirect(N,null,K,oe,L,null),L.onAfterShadow(i,L,P,N,K,oe,null)}}const j=L.children;for(let K=0,re=j.length;K<re;K++)y(j[K],P,N,A,M)}function I(L){L.target.removeEventListener("dispose",I);for(const N in c){const A=c[N],M=L.target.uuid;M in A&&(A[M].dispose(),delete A[M])}}}const rM={[Pc]:Lc,[Ic]:Uc,[Dc]:Fc,[Lr]:Nc,[Lc]:Pc,[Uc]:Ic,[Fc]:Dc,[Nc]:Lr};function oM(i,e){function t(){let k=!1;const Re=new kt;let ee=null;const le=new kt(0,0,0,0);return{setMask:function(ze){ee!==ze&&!k&&(i.colorMask(ze,ze,ze,ze),ee=ze)},setLocked:function(ze){k=ze},setClear:function(ze,Ne,dt,Yt,Qt){Qt===!0&&(ze*=Yt,Ne*=Yt,dt*=Yt),Re.set(ze,Ne,dt,Yt),le.equals(Re)===!1&&(i.clearColor(ze,Ne,dt,Yt),le.copy(Re))},reset:function(){k=!1,ee=null,le.set(-1,0,0,0)}}}function n(){let k=!1,Re=!1,ee=null,le=null,ze=null;return{setReversed:function(Ne){if(Re!==Ne){const dt=e.get("EXT_clip_control");Ne?dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.ZERO_TO_ONE_EXT):dt.clipControlEXT(dt.LOWER_LEFT_EXT,dt.NEGATIVE_ONE_TO_ONE_EXT),Re=Ne;const Yt=ze;ze=null,this.setClear(Yt)}},getReversed:function(){return Re},setTest:function(Ne){Ne?Fe(i.DEPTH_TEST):rt(i.DEPTH_TEST)},setMask:function(Ne){ee!==Ne&&!k&&(i.depthMask(Ne),ee=Ne)},setFunc:function(Ne){if(Re&&(Ne=rM[Ne]),le!==Ne){switch(Ne){case Pc:i.depthFunc(i.NEVER);break;case Lc:i.depthFunc(i.ALWAYS);break;case Ic:i.depthFunc(i.LESS);break;case Lr:i.depthFunc(i.LEQUAL);break;case Dc:i.depthFunc(i.EQUAL);break;case Nc:i.depthFunc(i.GEQUAL);break;case Uc:i.depthFunc(i.GREATER);break;case Fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}le=Ne}},setLocked:function(Ne){k=Ne},setClear:function(Ne){ze!==Ne&&(Re&&(Ne=1-Ne),i.clearDepth(Ne),ze=Ne)},reset:function(){k=!1,ee=null,le=null,ze=null,Re=!1}}}function s(){let k=!1,Re=null,ee=null,le=null,ze=null,Ne=null,dt=null,Yt=null,Qt=null;return{setTest:function(Pt){k||(Pt?Fe(i.STENCIL_TEST):rt(i.STENCIL_TEST))},setMask:function(Pt){Re!==Pt&&!k&&(i.stencilMask(Pt),Re=Pt)},setFunc:function(Pt,yn,zn){(ee!==Pt||le!==yn||ze!==zn)&&(i.stencilFunc(Pt,yn,zn),ee=Pt,le=yn,ze=zn)},setOp:function(Pt,yn,zn){(Ne!==Pt||dt!==yn||Yt!==zn)&&(i.stencilOp(Pt,yn,zn),Ne=Pt,dt=yn,Yt=zn)},setLocked:function(Pt){k=Pt},setClear:function(Pt){Qt!==Pt&&(i.clearStencil(Pt),Qt=Pt)},reset:function(){k=!1,Re=null,ee=null,le=null,ze=null,Ne=null,dt=null,Yt=null,Qt=null}}}const r=new t,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,p=[],_=null,x=!1,g=null,f=null,v=null,S=null,y=null,I=null,L=null,P=new De(0,0,0),N=0,A=!1,M=null,F=null,j=null,K=null,re=null;const oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let se=!1,de=0;const Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(de=parseFloat(/^WebGL (\d)/.exec(Q)[1]),se=de>=1):Q.indexOf("OpenGL ES")!==-1&&(de=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),se=de>=2);let Pe=null,Ve={};const je=i.getParameter(i.SCISSOR_BOX),ye=i.getParameter(i.VIEWPORT),et=new kt().fromArray(je),V=new kt().fromArray(ye);function xe(k,Re,ee,le){const ze=new Uint8Array(4),Ne=i.createTexture();i.bindTexture(k,Ne),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let dt=0;dt<ee;dt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Re,0,i.RGBA,1,1,le,0,i.RGBA,i.UNSIGNED_BYTE,ze):i.texImage2D(Re+dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ze);return Ne}const qe={};qe[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),qe[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qe[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Fe(i.DEPTH_TEST),o.setFunc(Lr),ge(!1),Qe(wu),Fe(i.CULL_FACE),R(gs);function Fe(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function rt(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function te(k,Re){return h[k]!==Re?(i.bindFramebuffer(k,Re),h[k]=Re,k===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Re),k===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Re),!0):!1}function m(k,Re){let ee=p,le=!1;if(k){ee=d.get(Re),ee===void 0&&(ee=[],d.set(Re,ee));const ze=k.textures;if(ee.length!==ze.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let Ne=0,dt=ze.length;Ne<dt;Ne++)ee[Ne]=i.COLOR_ATTACHMENT0+Ne;ee.length=ze.length,le=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,le=!0);le&&i.drawBuffers(ee)}function O(k){return _!==k?(i.useProgram(k),_=k,!0):!1}const U={[Os]:i.FUNC_ADD,[V0]:i.FUNC_SUBTRACT,[W0]:i.FUNC_REVERSE_SUBTRACT};U[X0]=i.MIN,U[Y0]=i.MAX;const $={[q0]:i.ZERO,[K0]:i.ONE,[Z0]:i.SRC_COLOR,[Rc]:i.SRC_ALPHA,[tm]:i.SRC_ALPHA_SATURATE,[Q0]:i.DST_COLOR,[$0]:i.DST_ALPHA,[j0]:i.ONE_MINUS_SRC_COLOR,[Cc]:i.ONE_MINUS_SRC_ALPHA,[em]:i.ONE_MINUS_DST_COLOR,[J0]:i.ONE_MINUS_DST_ALPHA,[nm]:i.CONSTANT_COLOR,[im]:i.ONE_MINUS_CONSTANT_COLOR,[sm]:i.CONSTANT_ALPHA,[rm]:i.ONE_MINUS_CONSTANT_ALPHA};function R(k,Re,ee,le,ze,Ne,dt,Yt,Qt,Pt){if(k===gs){x===!0&&(rt(i.BLEND),x=!1);return}if(x===!1&&(Fe(i.BLEND),x=!0),k!==G0){if(k!==g||Pt!==A){if((f!==Os||y!==Os)&&(i.blendEquation(i.FUNC_ADD),f=Os,y=Os),Pt)switch(k){case wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qa:i.blendFunc(i.ONE,i.ONE);break;case Eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Au:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case qa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Eu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Au:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,S=null,I=null,L=null,P.set(0,0,0),N=0,g=k,A=Pt}return}ze=ze||Re,Ne=Ne||ee,dt=dt||le,(Re!==f||ze!==y)&&(i.blendEquationSeparate(U[Re],U[ze]),f=Re,y=ze),(ee!==v||le!==S||Ne!==I||dt!==L)&&(i.blendFuncSeparate($[ee],$[le],$[Ne],$[dt]),v=ee,S=le,I=Ne,L=dt),(Yt.equals(P)===!1||Qt!==N)&&(i.blendColor(Yt.r,Yt.g,Yt.b,Qt),P.copy(Yt),N=Qt),g=k,A=!1}function Se(k,Re){k.side===En?rt(i.CULL_FACE):Fe(i.CULL_FACE);let ee=k.side===Un;Re&&(ee=!ee),ge(ee),k.blending===wr&&k.transparent===!1?R(gs):R(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const le=k.stencilWrite;a.setTest(le),le&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ke(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Fe(i.SAMPLE_ALPHA_TO_COVERAGE):rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ge(k){M!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),M=k)}function Qe(k){k!==z0?(Fe(i.CULL_FACE),k!==F&&(k===wu?i.cullFace(i.BACK):k===H0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):rt(i.CULL_FACE),F=k}function Ee(k){k!==j&&(se&&i.lineWidth(k),j=k)}function Ke(k,Re,ee){k?(Fe(i.POLYGON_OFFSET_FILL),(K!==Re||re!==ee)&&(i.polygonOffset(Re,ee),K=Re,re=ee)):rt(i.POLYGON_OFFSET_FILL)}function Xe(k){k?Fe(i.SCISSOR_TEST):rt(i.SCISSOR_TEST)}function C(k){k===void 0&&(k=i.TEXTURE0+oe-1),Pe!==k&&(i.activeTexture(k),Pe=k)}function b(k,Re,ee){ee===void 0&&(Pe===null?ee=i.TEXTURE0+oe-1:ee=Pe);let le=Ve[ee];le===void 0&&(le={type:void 0,texture:void 0},Ve[ee]=le),(le.type!==k||le.texture!==Re)&&(Pe!==ee&&(i.activeTexture(ee),Pe=ee),i.bindTexture(k,Re||qe[k]),le.type=k,le.texture=Re)}function Y(){const k=Ve[Pe];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function ae(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function fe(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ze(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function be(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ht(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Me(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Be(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(k){et.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),et.copy(k))}function Ge(k){V.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),V.copy(k))}function vt(k,Re){let ee=c.get(Re);ee===void 0&&(ee=new WeakMap,c.set(Re,ee));let le=ee.get(k);le===void 0&&(le=i.getUniformBlockIndex(Re,k.name),ee.set(k,le))}function at(k,Re){const le=c.get(Re).get(k);l.get(Re)!==le&&(i.uniformBlockBinding(Re,le,k.__bindingPointIndex),l.set(Re,le))}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Pe=null,Ve={},h={},d=new WeakMap,p=[],_=null,x=!1,g=null,f=null,v=null,S=null,y=null,I=null,L=null,P=new De(0,0,0),N=0,A=!1,M=null,F=null,j=null,K=null,re=null,et.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Fe,disable:rt,bindFramebuffer:te,drawBuffers:m,useProgram:O,setBlending:R,setMaterial:Se,setFlipSided:ge,setCullFace:Qe,setLineWidth:Ee,setPolygonOffset:Ke,setScissorTest:Xe,activeTexture:C,bindTexture:b,unbindTexture:Y,compressedTexImage2D:ae,compressedTexImage3D:fe,texImage2D:Be,texImage3D:it,updateUBOMapping:vt,uniformBlockBinding:at,texStorage2D:ht,texStorage3D:Me,texSubImage2D:ie,texSubImage3D:Ze,compressedTexSubImage2D:be,compressedTexSubImage3D:Te,scissor:st,viewport:Ge,reset:St}}function aM(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ue,u=new WeakMap;let h;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,b){return p?new OffscreenCanvas(C,b):Co("canvas")}function x(C,b,Y){let ae=1;const fe=Xe(C);if((fe.width>Y||fe.height>Y)&&(ae=Y/Math.max(fe.width,fe.height)),ae<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ie=Math.floor(ae*fe.width),Ze=Math.floor(ae*fe.height);h===void 0&&(h=_(ie,Ze));const be=b?_(ie,Ze):h;return be.width=ie,be.height=Ze,be.getContext("2d").drawImage(C,0,0,ie,Ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+ie+"x"+Ze+")."),be}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),C;return C}function g(C){return C.generateMipmaps}function f(C){i.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,b,Y,ae,fe=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ie=b;if(b===i.RED&&(Y===i.FLOAT&&(ie=i.R32F),Y===i.HALF_FLOAT&&(ie=i.R16F),Y===i.UNSIGNED_BYTE&&(ie=i.R8)),b===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.R8UI),Y===i.UNSIGNED_SHORT&&(ie=i.R16UI),Y===i.UNSIGNED_INT&&(ie=i.R32UI),Y===i.BYTE&&(ie=i.R8I),Y===i.SHORT&&(ie=i.R16I),Y===i.INT&&(ie=i.R32I)),b===i.RG&&(Y===i.FLOAT&&(ie=i.RG32F),Y===i.HALF_FLOAT&&(ie=i.RG16F),Y===i.UNSIGNED_BYTE&&(ie=i.RG8)),b===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ie=i.RG16UI),Y===i.UNSIGNED_INT&&(ie=i.RG32UI),Y===i.BYTE&&(ie=i.RG8I),Y===i.SHORT&&(ie=i.RG16I),Y===i.INT&&(ie=i.RG32I)),b===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),Y===i.UNSIGNED_INT&&(ie=i.RGB32UI),Y===i.BYTE&&(ie=i.RGB8I),Y===i.SHORT&&(ie=i.RGB16I),Y===i.INT&&(ie=i.RGB32I)),b===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ie=i.RGBA32UI),Y===i.BYTE&&(ie=i.RGBA8I),Y===i.SHORT&&(ie=i.RGBA16I),Y===i.INT&&(ie=i.RGBA32I)),b===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),b===i.RGBA){const Ze=fe?Za:Ct.getTransfer(ae);Y===i.FLOAT&&(ie=i.RGBA32F),Y===i.HALF_FLOAT&&(ie=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ie=Ze===Vt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(C,b){let Y;return C?b===null||b===Xs||b===To?Y=i.DEPTH24_STENCIL8:b===di?Y=i.DEPTH32F_STENCIL8:b===bo&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Xs||b===To?Y=i.DEPTH_COMPONENT24:b===di?Y=i.DEPTH_COMPONENT32F:b===bo&&(Y=i.DEPTH_COMPONENT16),Y}function I(C,b){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==vn&&C.minFilter!==rn?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function L(C){const b=C.target;b.removeEventListener("dispose",L),N(b),b.isVideoTexture&&u.delete(b)}function P(C){const b=C.target;b.removeEventListener("dispose",P),M(b)}function N(C){const b=n.get(C);if(b.__webglInit===void 0)return;const Y=C.source,ae=d.get(Y);if(ae){const fe=ae[b.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&A(C),Object.keys(ae).length===0&&d.delete(Y)}n.remove(C)}function A(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const Y=C.source,ae=d.get(Y);delete ae[b.__cacheKey],o.memory.textures--}function M(C){const b=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(b.__webglFramebuffer[ae]))for(let fe=0;fe<b.__webglFramebuffer[ae].length;fe++)i.deleteFramebuffer(b.__webglFramebuffer[ae][fe]);else i.deleteFramebuffer(b.__webglFramebuffer[ae]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ae])}else{if(Array.isArray(b.__webglFramebuffer))for(let ae=0;ae<b.__webglFramebuffer.length;ae++)i.deleteFramebuffer(b.__webglFramebuffer[ae]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ae=0;ae<b.__webglColorRenderbuffer.length;ae++)b.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ae]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const Y=C.textures;for(let ae=0,fe=Y.length;ae<fe;ae++){const ie=n.get(Y[ae]);ie.__webglTexture&&(i.deleteTexture(ie.__webglTexture),o.memory.textures--),n.remove(Y[ae])}n.remove(C)}let F=0;function j(){F=0}function K(){const C=F;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),F+=1,C}function re(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function oe(C,b){const Y=n.get(C);if(C.isVideoTexture&&Ee(C),C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){const ae=C.image;if(ae===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(Y,C,b);return}}t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+b)}function se(C,b){const Y=n.get(C);if(C.version>0&&Y.__version!==C.version){V(Y,C,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+b)}function de(C,b){const Y=n.get(C);if(C.version>0&&Y.__version!==C.version){V(Y,C,b);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+b)}function Q(C,b){const Y=n.get(C);if(C.version>0&&Y.__version!==C.version){xe(Y,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+b)}const Pe={[Si]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Ka]:i.MIRRORED_REPEAT},Ve={[vn]:i.NEAREST,[Nf]:i.NEAREST_MIPMAP_NEAREST,[uo]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[Fa]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},je={[ym]:i.NEVER,[Em]:i.ALWAYS,[Mm]:i.LESS,[Xf]:i.LEQUAL,[Sm]:i.EQUAL,[wm]:i.GEQUAL,[bm]:i.GREATER,[Tm]:i.NOTEQUAL};function ye(C,b){if(b.type===di&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===rn||b.magFilter===Fa||b.magFilter===uo||b.magFilter===Wi||b.minFilter===rn||b.minFilter===Fa||b.minFilter===uo||b.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Pe[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Pe[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Pe[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,Ve[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,Ve[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,je[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===vn||b.minFilter!==uo&&b.minFilter!==Wi||b.type===di&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function et(C,b){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",L));const ae=b.source;let fe=d.get(ae);fe===void 0&&(fe={},d.set(ae,fe));const ie=re(b);if(ie!==C.__cacheKey){fe[ie]===void 0&&(fe[ie]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),fe[ie].usedTimes++;const Ze=fe[C.__cacheKey];Ze!==void 0&&(fe[C.__cacheKey].usedTimes--,Ze.usedTimes===0&&A(b)),C.__cacheKey=ie,C.__webglTexture=fe[ie].texture}return Y}function V(C,b,Y){let ae=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ae=i.TEXTURE_3D);const fe=et(C,b),ie=b.source;t.bindTexture(ae,C.__webglTexture,i.TEXTURE0+Y);const Ze=n.get(ie);if(ie.version!==Ze.__version||fe===!0){t.activeTexture(i.TEXTURE0+Y);const be=Ct.getPrimaries(Ct.workingColorSpace),Te=b.colorSpace===ds?null:Ct.getPrimaries(b.colorSpace),ht=b.colorSpace===ds||be===Te?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Me=x(b.image,!1,s.maxTextureSize);Me=Ke(b,Me);const Be=r.convert(b.format,b.colorSpace),it=r.convert(b.type);let st=S(b.internalFormat,Be,it,b.colorSpace,b.isVideoTexture);ye(ae,b);let Ge;const vt=b.mipmaps,at=b.isVideoTexture!==!0,St=Ze.__version===void 0||fe===!0,k=ie.dataReady,Re=I(b,Me);if(b.isDepthTexture)st=y(b.format===Eo,b.type),St&&(at?t.texStorage2D(i.TEXTURE_2D,1,st,Me.width,Me.height):t.texImage2D(i.TEXTURE_2D,0,st,Me.width,Me.height,0,Be,it,null));else if(b.isDataTexture)if(vt.length>0){at&&St&&t.texStorage2D(i.TEXTURE_2D,Re,st,vt[0].width,vt[0].height);for(let ee=0,le=vt.length;ee<le;ee++)Ge=vt[ee],at?k&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,Ge.width,Ge.height,Be,it,Ge.data):t.texImage2D(i.TEXTURE_2D,ee,st,Ge.width,Ge.height,0,Be,it,Ge.data);b.generateMipmaps=!1}else at?(St&&t.texStorage2D(i.TEXTURE_2D,Re,st,Me.width,Me.height),k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me.width,Me.height,Be,it,Me.data)):t.texImage2D(i.TEXTURE_2D,0,st,Me.width,Me.height,0,Be,it,Me.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){at&&St&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,st,vt[0].width,vt[0].height,Me.depth);for(let ee=0,le=vt.length;ee<le;ee++)if(Ge=vt[ee],b.format!==qn)if(Be!==null)if(at){if(k)if(b.layerUpdates.size>0){const ze=Ed(Ge.width,Ge.height,b.format,b.type);for(const Ne of b.layerUpdates){const dt=Ge.data.subarray(Ne*ze/Ge.data.BYTES_PER_ELEMENT,(Ne+1)*ze/Ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,Ne,Ge.width,Ge.height,1,Be,dt)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,Ge.width,Ge.height,Me.depth,Be,Ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,st,Ge.width,Ge.height,Me.depth,0,Ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,Ge.width,Ge.height,Me.depth,Be,it,Ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ee,st,Ge.width,Ge.height,Me.depth,0,Be,it,Ge.data)}else{at&&St&&t.texStorage2D(i.TEXTURE_2D,Re,st,vt[0].width,vt[0].height);for(let ee=0,le=vt.length;ee<le;ee++)Ge=vt[ee],b.format!==qn?Be!==null?at?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,Ge.width,Ge.height,Be,Ge.data):t.compressedTexImage2D(i.TEXTURE_2D,ee,st,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?k&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,Ge.width,Ge.height,Be,it,Ge.data):t.texImage2D(i.TEXTURE_2D,ee,st,Ge.width,Ge.height,0,Be,it,Ge.data)}else if(b.isDataArrayTexture)if(at){if(St&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,st,Me.width,Me.height,Me.depth),k)if(b.layerUpdates.size>0){const ee=Ed(Me.width,Me.height,b.format,b.type);for(const le of b.layerUpdates){const ze=Me.data.subarray(le*ee/Me.data.BYTES_PER_ELEMENT,(le+1)*ee/Me.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,Me.width,Me.height,1,Be,it,ze)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Me.width,Me.height,Me.depth,Be,it,Me.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,st,Me.width,Me.height,Me.depth,0,Be,it,Me.data);else if(b.isData3DTexture)at?(St&&t.texStorage3D(i.TEXTURE_3D,Re,st,Me.width,Me.height,Me.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Me.width,Me.height,Me.depth,Be,it,Me.data)):t.texImage3D(i.TEXTURE_3D,0,st,Me.width,Me.height,Me.depth,0,Be,it,Me.data);else if(b.isFramebufferTexture){if(St)if(at)t.texStorage2D(i.TEXTURE_2D,Re,st,Me.width,Me.height);else{let ee=Me.width,le=Me.height;for(let ze=0;ze<Re;ze++)t.texImage2D(i.TEXTURE_2D,ze,st,ee,le,0,Be,it,null),ee>>=1,le>>=1}}else if(vt.length>0){if(at&&St){const ee=Xe(vt[0]);t.texStorage2D(i.TEXTURE_2D,Re,st,ee.width,ee.height)}for(let ee=0,le=vt.length;ee<le;ee++)Ge=vt[ee],at?k&&t.texSubImage2D(i.TEXTURE_2D,ee,0,0,Be,it,Ge):t.texImage2D(i.TEXTURE_2D,ee,st,Be,it,Ge);b.generateMipmaps=!1}else if(at){if(St){const ee=Xe(Me);t.texStorage2D(i.TEXTURE_2D,Re,st,ee.width,ee.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Be,it,Me)}else t.texImage2D(i.TEXTURE_2D,0,st,Be,it,Me);g(b)&&f(ae),Ze.__version=ie.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function xe(C,b,Y){if(b.image.length!==6)return;const ae=et(C,b),fe=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Y);const ie=n.get(fe);if(fe.version!==ie.__version||ae===!0){t.activeTexture(i.TEXTURE0+Y);const Ze=Ct.getPrimaries(Ct.workingColorSpace),be=b.colorSpace===ds?null:Ct.getPrimaries(b.colorSpace),Te=b.colorSpace===ds||Ze===be?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);const ht=b.isCompressedTexture||b.image[0].isCompressedTexture,Me=b.image[0]&&b.image[0].isDataTexture,Be=[];for(let le=0;le<6;le++)!ht&&!Me?Be[le]=x(b.image[le],!0,s.maxCubemapSize):Be[le]=Me?b.image[le].image:b.image[le],Be[le]=Ke(b,Be[le]);const it=Be[0],st=r.convert(b.format,b.colorSpace),Ge=r.convert(b.type),vt=S(b.internalFormat,st,Ge,b.colorSpace),at=b.isVideoTexture!==!0,St=ie.__version===void 0||ae===!0,k=fe.dataReady;let Re=I(b,it);ye(i.TEXTURE_CUBE_MAP,b);let ee;if(ht){at&&St&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,vt,it.width,it.height);for(let le=0;le<6;le++){ee=Be[le].mipmaps;for(let ze=0;ze<ee.length;ze++){const Ne=ee[ze];b.format!==qn?st!==null?at?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ze,0,0,Ne.width,Ne.height,st,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ze,vt,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):at?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ze,0,0,Ne.width,Ne.height,st,Ge,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ze,vt,Ne.width,Ne.height,0,st,Ge,Ne.data)}}}else{if(ee=b.mipmaps,at&&St){ee.length>0&&Re++;const le=Xe(Be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,vt,le.width,le.height)}for(let le=0;le<6;le++)if(Me){at?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Be[le].width,Be[le].height,st,Ge,Be[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,vt,Be[le].width,Be[le].height,0,st,Ge,Be[le].data);for(let ze=0;ze<ee.length;ze++){const dt=ee[ze].image[le].image;at?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ze+1,0,0,dt.width,dt.height,st,Ge,dt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ze+1,vt,dt.width,dt.height,0,st,Ge,dt.data)}}else{at?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,st,Ge,Be[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,vt,st,Ge,Be[le]);for(let ze=0;ze<ee.length;ze++){const Ne=ee[ze];at?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ze+1,0,0,st,Ge,Ne.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,ze+1,vt,st,Ge,Ne.image[le])}}}g(b)&&f(i.TEXTURE_CUBE_MAP),ie.__version=fe.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function qe(C,b,Y,ae,fe,ie){const Ze=r.convert(Y.format,Y.colorSpace),be=r.convert(Y.type),Te=S(Y.internalFormat,Ze,be,Y.colorSpace),ht=n.get(b),Me=n.get(Y);if(Me.__renderTarget=b,!ht.__hasExternalTextures){const Be=Math.max(1,b.width>>ie),it=Math.max(1,b.height>>ie);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,ie,Te,Be,it,b.depth,0,Ze,be,null):t.texImage2D(fe,ie,Te,Be,it,0,Ze,be,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),Qe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,fe,Me.__webglTexture,0,ge(b)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,fe,Me.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(C,b,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const ae=b.depthTexture,fe=ae&&ae.isDepthTexture?ae.type:null,ie=y(b.stencilBuffer,fe),Ze=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=ge(b);Qe(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be,ie,b.width,b.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,be,ie,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ie,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ze,i.RENDERBUFFER,C)}else{const ae=b.textures;for(let fe=0;fe<ae.length;fe++){const ie=ae[fe],Ze=r.convert(ie.format,ie.colorSpace),be=r.convert(ie.type),Te=S(ie.internalFormat,Ze,be,ie.colorSpace),ht=ge(b);Y&&Qe(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,Te,b.width,b.height):Qe(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,Te,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Te,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function rt(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ae=n.get(b.depthTexture);ae.__renderTarget=b,(!ae.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),oe(b.depthTexture,0);const fe=ae.__webglTexture,ie=ge(b);if(b.depthTexture.format===wo)Qe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0);else if(b.depthTexture.format===Eo)Qe(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function te(C){const b=n.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const ae=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ae){const fe=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ae.removeEventListener("dispose",fe)};ae.addEventListener("dispose",fe),b.__depthDisposeCallback=fe}b.__boundDepthTexture=ae}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");rt(b.__webglFramebuffer,C)}else if(Y){b.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ae]),b.__webglDepthbuffer[ae]===void 0)b.__webglDepthbuffer[ae]=i.createRenderbuffer(),Fe(b.__webglDepthbuffer[ae],C,!1);else{const fe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=b.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,ie)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Fe(b.__webglDepthbuffer,C,!1);else{const ae=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function m(C,b,Y){const ae=n.get(C);b!==void 0&&qe(ae.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&te(C)}function O(C){const b=C.texture,Y=n.get(C),ae=n.get(b);C.addEventListener("dispose",P);const fe=C.textures,ie=C.isWebGLCubeRenderTarget===!0,Ze=fe.length>1;if(Ze||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=b.version,o.memory.textures++),ie){Y.__webglFramebuffer=[];for(let be=0;be<6;be++)if(b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer[be]=[];for(let Te=0;Te<b.mipmaps.length;Te++)Y.__webglFramebuffer[be][Te]=i.createFramebuffer()}else Y.__webglFramebuffer[be]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){Y.__webglFramebuffer=[];for(let be=0;be<b.mipmaps.length;be++)Y.__webglFramebuffer[be]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Ze)for(let be=0,Te=fe.length;be<Te;be++){const ht=n.get(fe[be]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Qe(C)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let be=0;be<fe.length;be++){const Te=fe[be];Y.__webglColorRenderbuffer[be]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[be]);const ht=r.convert(Te.format,Te.colorSpace),Me=r.convert(Te.type),Be=S(Te.internalFormat,ht,Me,Te.colorSpace,C.isXRRenderTarget===!0),it=ge(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,Be,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+be,i.RENDERBUFFER,Y.__webglColorRenderbuffer[be])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Fe(Y.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),ye(i.TEXTURE_CUBE_MAP,b);for(let be=0;be<6;be++)if(b.mipmaps&&b.mipmaps.length>0)for(let Te=0;Te<b.mipmaps.length;Te++)qe(Y.__webglFramebuffer[be][Te],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,Te);else qe(Y.__webglFramebuffer[be],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0);g(b)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ze){for(let be=0,Te=fe.length;be<Te;be++){const ht=fe[be],Me=n.get(ht);t.bindTexture(i.TEXTURE_2D,Me.__webglTexture),ye(i.TEXTURE_2D,ht),qe(Y.__webglFramebuffer,C,ht,i.COLOR_ATTACHMENT0+be,i.TEXTURE_2D,0),g(ht)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let be=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(be=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(be,ae.__webglTexture),ye(be,b),b.mipmaps&&b.mipmaps.length>0)for(let Te=0;Te<b.mipmaps.length;Te++)qe(Y.__webglFramebuffer[Te],C,b,i.COLOR_ATTACHMENT0,be,Te);else qe(Y.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,be,0);g(b)&&f(be),t.unbindTexture()}C.depthBuffer&&te(C)}function U(C){const b=C.textures;for(let Y=0,ae=b.length;Y<ae;Y++){const fe=b[Y];if(g(fe)){const ie=v(C),Ze=n.get(fe).__webglTexture;t.bindTexture(ie,Ze),f(ie),t.unbindTexture()}}}const $=[],R=[];function Se(C){if(C.samples>0){if(Qe(C)===!1){const b=C.textures,Y=C.width,ae=C.height;let fe=i.COLOR_BUFFER_BIT;const ie=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ze=n.get(C),be=b.length>1;if(be)for(let Te=0;Te<b.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let Te=0;Te<b.length;Te++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),be){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ze.__webglColorRenderbuffer[Te]);const ht=n.get(b[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ht,0)}i.blitFramebuffer(0,0,Y,ae,0,0,Y,ae,fe,i.NEAREST),l===!0&&($.length=0,R.length=0,$.push(i.COLOR_ATTACHMENT0+Te),C.depthBuffer&&C.resolveDepthBuffer===!1&&($.push(ie),R.push(ie),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),be)for(let Te=0;Te<b.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Ze.__webglColorRenderbuffer[Te]);const ht=n.get(b[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ze.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,ht,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ze.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function ge(C){return Math.min(s.maxSamples,C.samples)}function Qe(C){const b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ee(C){const b=o.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function Ke(C,b){const Y=C.colorSpace,ae=C.format,fe=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==Fn&&Y!==ds&&(Ct.getTransfer(Y)===Vt?(ae!==qn||fe!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),b}function Xe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=j,this.setTexture2D=oe,this.setTexture2DArray=se,this.setTexture3D=de,this.setTextureCube=Q,this.rebindTextures=m,this.setupRenderTarget=O,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=qe,this.useMultisampledRTT=Qe}function lM(i,e){function t(n,s=ds){let r;const o=Ct.getTransfer(s);if(n===ji)return i.UNSIGNED_BYTE;if(n===Dh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Of)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Uf)return i.BYTE;if(n===Ff)return i.SHORT;if(n===bo)return i.UNSIGNED_SHORT;if(n===Ih)return i.INT;if(n===Xs)return i.UNSIGNED_INT;if(n===di)return i.FLOAT;if(n===Oo)return i.HALF_FLOAT;if(n===Bf)return i.ALPHA;if(n===kf)return i.RGB;if(n===qn)return i.RGBA;if(n===zf)return i.LUMINANCE;if(n===Hf)return i.LUMINANCE_ALPHA;if(n===wo)return i.DEPTH_COMPONENT;if(n===Eo)return i.DEPTH_STENCIL;if(n===Uh)return i.RED;if(n===Fh)return i.RED_INTEGER;if(n===Gf)return i.RG;if(n===Oh)return i.RG_INTEGER;if(n===Bh)return i.RGBA_INTEGER;if(n===Oa||n===Ba||n===ka||n===za)if(o===Vt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kc||n===zc||n===Hc||n===Gc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vc||n===Wc||n===Xc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vc||n===Wc)return o===Vt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yc||n===qc||n===Kc||n===Zc||n===jc||n===$c||n===Jc||n===Qc||n===eh||n===th||n===nh||n===ih||n===sh||n===rh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$c)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qc)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===th)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ih)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rh)return o===Vt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ha||n===oh||n===ah)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ha)return o===Vt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ah)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vf||n===lh||n===ch||n===hh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ha)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ch)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===To?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const cM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hM=`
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

}`;class uM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new on,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new xs({vertexShader:cM,fragmentShader:hM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ce(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class dM extends Gr{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,p=null,_=null;const x=new uM,g=t.getContextAttributes();let f=null,v=null;const S=[],y=[],I=new Ue;let L=null;const P=new Nn;P.viewport=new kt;const N=new Nn;N.viewport=new kt;const A=[P,N],M=new b_;let F=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let xe=S[V];return xe===void 0&&(xe=new Vl,S[V]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(V){let xe=S[V];return xe===void 0&&(xe=new Vl,S[V]=xe),xe.getGripSpace()},this.getHand=function(V){let xe=S[V];return xe===void 0&&(xe=new Vl,S[V]=xe),xe.getHandSpace()};function K(V){const xe=y.indexOf(V.inputSource);if(xe===-1)return;const qe=S[xe];qe!==void 0&&(qe.update(V.inputSource,V.frame,c||o),qe.dispatchEvent({type:V.type,data:V.inputSource}))}function re(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",re),s.removeEventListener("inputsourceschange",oe);for(let V=0;V<S.length;V++){const xe=y[V];xe!==null&&(y[V]=null,S[V].disconnect(xe))}F=null,j=null,x.reset(),e.setRenderTarget(f),p=null,d=null,h=null,s=null,v=null,et.stop(),n.isPresenting=!1,e.setPixelRatio(L),e.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",re),s.addEventListener("inputsourceschange",oe),g.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(I),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let qe=null,Fe=null,rt=null;g.depth&&(rt=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,qe=g.stencil?Eo:wo,Fe=g.stencil?To:Xs);const te={colorFormat:t.RGBA8,depthFormat:rt,scaleFactor:r};h=new XRWebGLBinding(s,t),d=h.createProjectionLayer(te),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Ys(d.textureWidth,d.textureHeight,{format:qn,type:ji,depthTexture:new sp(d.textureWidth,d.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,qe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const qe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,qe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Ys(p.framebufferWidth,p.framebufferHeight,{format:qn,type:ji,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function oe(V){for(let xe=0;xe<V.removed.length;xe++){const qe=V.removed[xe],Fe=y.indexOf(qe);Fe>=0&&(y[Fe]=null,S[Fe].disconnect(qe))}for(let xe=0;xe<V.added.length;xe++){const qe=V.added[xe];let Fe=y.indexOf(qe);if(Fe===-1){for(let te=0;te<S.length;te++)if(te>=y.length){y.push(qe),Fe=te;break}else if(y[te]===null){y[te]=qe,Fe=te;break}if(Fe===-1)break}const rt=S[Fe];rt&&rt.connect(qe)}}const se=new D,de=new D;function Q(V,xe,qe){se.setFromMatrixPosition(xe.matrixWorld),de.setFromMatrixPosition(qe.matrixWorld);const Fe=se.distanceTo(de),rt=xe.projectionMatrix.elements,te=qe.projectionMatrix.elements,m=rt[14]/(rt[10]-1),O=rt[14]/(rt[10]+1),U=(rt[9]+1)/rt[5],$=(rt[9]-1)/rt[5],R=(rt[8]-1)/rt[0],Se=(te[8]+1)/te[0],ge=m*R,Qe=m*Se,Ee=Fe/(-R+Se),Ke=Ee*-R;if(xe.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Ke),V.translateZ(Ee),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),rt[10]===-1)V.projectionMatrix.copy(xe.projectionMatrix),V.projectionMatrixInverse.copy(xe.projectionMatrixInverse);else{const Xe=m+Ee,C=O+Ee,b=ge-Ke,Y=Qe+(Fe-Ke),ae=U*O/C*Xe,fe=$*O/C*Xe;V.projectionMatrix.makePerspective(b,Y,ae,fe,Xe,C),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function Pe(V,xe){xe===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(xe.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let xe=V.near,qe=V.far;x.texture!==null&&(x.depthNear>0&&(xe=x.depthNear),x.depthFar>0&&(qe=x.depthFar)),M.near=N.near=P.near=xe,M.far=N.far=P.far=qe,(F!==M.near||j!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),F=M.near,j=M.far),P.layers.mask=V.layers.mask|2,N.layers.mask=V.layers.mask|4,M.layers.mask=P.layers.mask|N.layers.mask;const Fe=V.parent,rt=M.cameras;Pe(M,Fe);for(let te=0;te<rt.length;te++)Pe(rt[te],Fe);rt.length===2?Q(M,P,N):M.projectionMatrix.copy(P.projectionMatrix),Ve(V,M,Fe)};function Ve(V,xe,qe){qe===null?V.matrix.copy(xe.matrixWorld):(V.matrix.copy(qe.matrixWorld),V.matrix.invert(),V.matrix.multiply(xe.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(xe.projectionMatrix),V.projectionMatrixInverse.copy(xe.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Nr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let je=null;function ye(V,xe){if(u=xe.getViewerPose(c||o),_=xe,u!==null){const qe=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let Fe=!1;qe.length!==M.cameras.length&&(M.cameras.length=0,Fe=!0);for(let m=0;m<qe.length;m++){const O=qe[m];let U=null;if(p!==null)U=p.getViewport(O);else{const R=h.getViewSubImage(d,O);U=R.viewport,m===0&&(e.setRenderTargetTextures(v,R.colorTexture,R.depthStencilTexture),e.setRenderTarget(v))}let $=A[m];$===void 0&&($=new Nn,$.layers.enable(m),$.viewport=new kt,A[m]=$),$.matrix.fromArray(O.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(O.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(U.x,U.y,U.width,U.height),m===0&&(M.matrix.copy($.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Fe===!0&&M.cameras.push($)}const rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){const m=h.getDepthInformation(qe[0]);m&&m.isValid&&m.texture&&x.init(e,m,s.renderState)}}for(let qe=0;qe<S.length;qe++){const Fe=y[qe],rt=S[qe];Fe!==null&&rt!==void 0&&rt.update(Fe,xe,c||o)}je&&je(V,xe),xe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xe}),_=null}const et=new Sp;et.setAnimationLoop(ye),this.setAnimationLoop=function(V){je=V},this.dispose=function(){}}}const Is=new bi,fM=new ft;function pM(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,jf(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,v,S,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),h(g,f)):f.isMeshPhongMaterial?(r(g,f),u(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,y)):f.isMeshMatcapMaterial?(r(g,f),_(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),x(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?l(g,f,v,S):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Un&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Un&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const v=e.get(f),S=v.envMap,y=v.envMapRotation;S&&(g.envMap.value=S,Is.copy(y),Is.x*=-1,Is.y*=-1,Is.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),g.envMapRotation.value.setFromMatrix4(fM.makeRotationFromEuler(Is)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,v,S){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*v,g.scale.value=S*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,v){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Un&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){const v=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function mM(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,S){const y=S.program;n.uniformBlockBinding(v,y)}function c(v,S){let y=s[v.id];y===void 0&&(_(v),y=u(v),s[v.id]=y,v.addEventListener("dispose",g));const I=S.program;n.updateUBOMapping(v,I);const L=e.render.frame;r[v.id]!==L&&(d(v),r[v.id]=L)}function u(v){const S=h();v.__bindingPointIndex=S;const y=i.createBuffer(),I=v.__size,L=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,I,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function h(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const S=s[v.id],y=v.uniforms,I=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let L=0,P=y.length;L<P;L++){const N=Array.isArray(y[L])?y[L]:[y[L]];for(let A=0,M=N.length;A<M;A++){const F=N[A];if(p(F,L,A,I)===!0){const j=F.__offset,K=Array.isArray(F.value)?F.value:[F.value];let re=0;for(let oe=0;oe<K.length;oe++){const se=K[oe],de=x(se);typeof se=="number"||typeof se=="boolean"?(F.__data[0]=se,i.bufferSubData(i.UNIFORM_BUFFER,j+re,F.__data)):se.isMatrix3?(F.__data[0]=se.elements[0],F.__data[1]=se.elements[1],F.__data[2]=se.elements[2],F.__data[3]=0,F.__data[4]=se.elements[3],F.__data[5]=se.elements[4],F.__data[6]=se.elements[5],F.__data[7]=0,F.__data[8]=se.elements[6],F.__data[9]=se.elements[7],F.__data[10]=se.elements[8],F.__data[11]=0):(se.toArray(F.__data,re),re+=de.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,j,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,S,y,I){const L=v.value,P=S+"_"+y;if(I[P]===void 0)return typeof L=="number"||typeof L=="boolean"?I[P]=L:I[P]=L.clone(),!0;{const N=I[P];if(typeof L=="number"||typeof L=="boolean"){if(N!==L)return I[P]=L,!0}else if(N.equals(L)===!1)return N.copy(L),!0}return!1}function _(v){const S=v.uniforms;let y=0;const I=16;for(let P=0,N=S.length;P<N;P++){const A=Array.isArray(S[P])?S[P]:[S[P]];for(let M=0,F=A.length;M<F;M++){const j=A[M],K=Array.isArray(j.value)?j.value:[j.value];for(let re=0,oe=K.length;re<oe;re++){const se=K[re],de=x(se),Q=y%I,Pe=Q%de.boundary,Ve=Q+Pe;y+=Pe,Ve!==0&&I-Ve<de.storage&&(y+=I-Ve),j.__data=new Float32Array(de.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=y,y+=de.storage}}}const L=y%I;return L>0&&(y+=I-L),v.__size=y,v.__cache={},this}function x(v){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),S}function g(v){const S=v.target;S.removeEventListener("dispose",g);const y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(const v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}class gM{constructor(e={}){const{canvas:t=Vm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const _=new Uint32Array(4),x=new Int32Array(4);let g=null,f=null;const v=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_s,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let I=!1;this._outputColorSpace=It;let L=0,P=0,N=null,A=-1,M=null;const F=new kt,j=new kt;let K=null;const re=new De(0);let oe=0,se=t.width,de=t.height,Q=1,Pe=null,Ve=null;const je=new kt(0,0,se,de),ye=new kt(0,0,se,de);let et=!1;const V=new qh;let xe=!1,qe=!1;const Fe=new ft,rt=new ft,te=new D,m=new kt,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let U=!1;function $(){return N===null?Q:1}let R=n;function Se(E,z){return t.getContext(E,z)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Lh}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),R===null){const z="webgl2";if(R=Se(z,E),R===null)throw Se(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ge,Qe,Ee,Ke,Xe,C,b,Y,ae,fe,ie,Ze,be,Te,ht,Me,Be,it,st,Ge,vt,at,St,k;function Re(){ge=new E1(R),ge.init(),at=new lM(R,ge),Qe=new v1(R,ge,e,at),Ee=new oM(R,ge),Qe.reverseDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),Ke=new C1(R),Xe=new qy,C=new aM(R,ge,Ee,Xe,Qe,at,Ke),b=new M1(y),Y=new w1(y),ae=new U_(R),St=new _1(R,ae),fe=new A1(R,ae,Ke,St),ie=new L1(R,fe,ae,Ke),st=new P1(R,Qe,C),Me=new y1(Xe),Ze=new Yy(y,b,Y,ge,Qe,St,Me),be=new pM(y,Xe),Te=new Zy,ht=new tM(ge),it=new g1(y,b,Y,Ee,ie,p,l),Be=new sM(y,ie,Qe),k=new mM(R,Ke,Qe,Ee),Ge=new x1(R,ge,Ke),vt=new R1(R,ge,Ke),Ke.programs=Ze.programs,y.capabilities=Qe,y.extensions=ge,y.properties=Xe,y.renderLists=Te,y.shadowMap=Be,y.state=Ee,y.info=Ke}Re();const ee=new dM(y,R);this.xr=ee,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const E=ge.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=ge.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(E){E!==void 0&&(Q=E,this.setSize(se,de,!1))},this.getSize=function(E){return E.set(se,de)},this.setSize=function(E,z,q=!0){if(ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}se=E,de=z,t.width=Math.floor(E*Q),t.height=Math.floor(z*Q),q===!0&&(t.style.width=E+"px",t.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(se*Q,de*Q).floor()},this.setDrawingBufferSize=function(E,z,q){se=E,de=z,Q=q,t.width=Math.floor(E*q),t.height=Math.floor(z*q),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(F)},this.getViewport=function(E){return E.copy(je)},this.setViewport=function(E,z,q,Z){E.isVector4?je.set(E.x,E.y,E.z,E.w):je.set(E,z,q,Z),Ee.viewport(F.copy(je).multiplyScalar(Q).round())},this.getScissor=function(E){return E.copy(ye)},this.setScissor=function(E,z,q,Z){E.isVector4?ye.set(E.x,E.y,E.z,E.w):ye.set(E,z,q,Z),Ee.scissor(j.copy(ye).multiplyScalar(Q).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(E){Ee.setScissorTest(et=E)},this.setOpaqueSort=function(E){Pe=E},this.setTransparentSort=function(E){Ve=E},this.getClearColor=function(E){return E.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,q=!0){let Z=0;if(E){let G=!1;if(N!==null){const me=N.texture.format;G=me===Bh||me===Oh||me===Fh}if(G){const me=N.texture.type,Ie=me===ji||me===Xs||me===bo||me===To||me===Dh||me===Nh,We=it.getClearColor(),Ye=it.getClearAlpha(),ut=We.r,lt=We.g,tt=We.b;Ie?(_[0]=ut,_[1]=lt,_[2]=tt,_[3]=Ye,R.clearBufferuiv(R.COLOR,0,_)):(x[0]=ut,x[1]=lt,x[2]=tt,x[3]=Ye,R.clearBufferiv(R.COLOR,0,x))}else Z|=R.COLOR_BUFFER_BIT}z&&(Z|=R.DEPTH_BUFFER_BIT),q&&(Z|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),it.dispose(),Te.dispose(),ht.dispose(),Xe.dispose(),b.dispose(),Y.dispose(),ie.dispose(),St.dispose(),k.dispose(),Ze.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Ks),ee.removeEventListener("sessionend",Zs),ue.stop()};function le(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ze(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const E=Ke.autoReset,z=Be.enabled,q=Be.autoUpdate,Z=Be.needsUpdate,G=Be.type;Re(),Ke.autoReset=E,Be.enabled=z,Be.autoUpdate=q,Be.needsUpdate=Z,Be.type=G}function Ne(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function dt(E){const z=E.target;z.removeEventListener("dispose",dt),Yt(z)}function Yt(E){Qt(E),Xe.remove(E)}function Qt(E){const z=Xe.get(E).programs;z!==void 0&&(z.forEach(function(q){Ze.releaseProgram(q)}),E.isShaderMaterial&&Ze.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,q,Z,G,me){z===null&&(z=O);const Ie=G.isMesh&&G.matrixWorld.determinant()<0,We=ws(E,z,q,Z,G);Ee.setMaterial(Z,Ie);let Ye=q.index,ut=1;if(Z.wireframe===!0){if(Ye=fe.getWireframeAttribute(q),Ye===void 0)return;ut=2}const lt=q.drawRange,tt=q.attributes.position;let bt=lt.start*ut,Lt=(lt.start+lt.count)*ut;me!==null&&(bt=Math.max(bt,me.start*ut),Lt=Math.min(Lt,(me.start+me.count)*ut)),Ye!==null?(bt=Math.max(bt,0),Lt=Math.min(Lt,Ye.count)):tt!=null&&(bt=Math.max(bt,0),Lt=Math.min(Lt,tt.count));const Kt=Lt-bt;if(Kt<0||Kt===1/0)return;St.setup(G,Z,We,q,Ye);let Wt,At=Ge;if(Ye!==null&&(Wt=ae.get(Ye),At=vt,At.setIndex(Wt)),G.isMesh)Z.wireframe===!0?(Ee.setLineWidth(Z.wireframeLinewidth*$()),At.setMode(R.LINES)):At.setMode(R.TRIANGLES);else if(G.isLine){let nt=Z.linewidth;nt===void 0&&(nt=1),Ee.setLineWidth(nt*$()),G.isLineSegments?At.setMode(R.LINES):G.isLineLoop?At.setMode(R.LINE_LOOP):At.setMode(R.LINE_STRIP)}else G.isPoints?At.setMode(R.POINTS):G.isSprite&&At.setMode(R.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Ga("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),At.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ge.get("WEBGL_multi_draw"))At.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const nt=G._multiDrawStarts,nn=G._multiDrawCounts,Rt=G._multiDrawCount,Bn=Ye?ae.get(Ye).bytesPerElement:1,es=Xe.get(Z).currentProgram.getUniforms();for(let Rn=0;Rn<Rt;Rn++)es.setValue(R,"_gl_DrawID",Rn),At.render(nt[Rn]/Bn,nn[Rn])}else if(G.isInstancedMesh)At.renderInstances(bt,Kt,G.count);else if(q.isInstancedBufferGeometry){const nt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,nn=Math.min(q.instanceCount,nt);At.renderInstances(bt,Kt,nn)}else At.render(bt,Kt)};function Pt(E,z,q){E.transparent===!0&&E.side===En&&E.forceSinglePass===!1?(E.side=Un,E.needsUpdate=!0,Ri(E,z,q),E.side=Zi,E.needsUpdate=!0,Ri(E,z,q),E.side=En):Ri(E,z,q)}this.compile=function(E,z,q=null){q===null&&(q=E),f=ht.get(q),f.init(z),S.push(f),q.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),E!==q&&E.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),f.setupLights();const Z=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const me=G.material;if(me)if(Array.isArray(me))for(let Ie=0;Ie<me.length;Ie++){const We=me[Ie];Pt(We,q,G),Z.add(We)}else Pt(me,q,G),Z.add(me)}),f=S.pop(),Z},this.compileAsync=function(E,z,q=null){const Z=this.compile(E,z,q);return new Promise(G=>{function me(){if(Z.forEach(function(Ie){Xe.get(Ie).currentProgram.isReady()&&Z.delete(Ie)}),Z.size===0){G(E);return}setTimeout(me,10)}ge.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let yn=null;function zn(E){yn&&yn(E)}function Ks(){ue.stop()}function Zs(){ue.start()}const ue=new Sp;ue.setAnimationLoop(zn),typeof self<"u"&&ue.setContext(self),this.setAnimationLoop=function(E){yn=E,ee.setAnimationLoop(E),E===null?ue.stop():ue.start()},ee.addEventListener("sessionstart",Ks),ee.addEventListener("sessionend",Zs),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(z),z=ee.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,z,N),f=ht.get(E,S.length),f.init(z),S.push(f),rt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),V.setFromProjectionMatrix(rt),qe=this.localClippingEnabled,xe=Me.init(this.clippingPlanes,qe),g=Te.get(E,v.length),g.init(),v.push(g),ee.enabled===!0&&ee.isPresenting===!0){const me=y.xr.getDepthSensingMesh();me!==null&&Ms(me,z,-1/0,y.sortObjects)}Ms(E,z,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(Pe,Ve),U=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,U&&it.addToRenderList(g,E),this.info.render.frame++,xe===!0&&Me.beginShadows();const q=f.state.shadowsArray;Be.render(q,E,z),xe===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=g.opaque,G=g.transmissive;if(f.setupLights(),z.isArrayCamera){const me=z.cameras;if(G.length>0)for(let Ie=0,We=me.length;Ie<We;Ie++){const Ye=me[Ie];Mn(Z,G,E,Ye)}U&&it.render(E);for(let Ie=0,We=me.length;Ie<We;Ie++){const Ye=me[Ie];Ai(g,E,Ye,Ye.viewport)}}else G.length>0&&Mn(Z,G,E,z),U&&it.render(E),Ai(g,E,z);N!==null&&P===0&&(C.updateMultisampleRenderTarget(N),C.updateRenderTargetMipmap(N)),E.isScene===!0&&E.onAfterRender(y,E,z),St.resetDefaultState(),A=-1,M=null,S.pop(),S.length>0?(f=S[S.length-1],xe===!0&&Me.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Ms(E,z,q,Z){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||V.intersectsSprite(E)){Z&&m.setFromMatrixPosition(E.matrixWorld).applyMatrix4(rt);const Ie=ie.update(E),We=E.material;We.visible&&g.push(E,Ie,We,q,m.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||V.intersectsObject(E))){const Ie=ie.update(E),We=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),m.copy(E.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),m.copy(Ie.boundingSphere.center)),m.applyMatrix4(E.matrixWorld).applyMatrix4(rt)),Array.isArray(We)){const Ye=Ie.groups;for(let ut=0,lt=Ye.length;ut<lt;ut++){const tt=Ye[ut],bt=We[tt.materialIndex];bt&&bt.visible&&g.push(E,Ie,bt,q,m.z,tt)}}else We.visible&&g.push(E,Ie,We,q,m.z,null)}}const me=E.children;for(let Ie=0,We=me.length;Ie<We;Ie++)Ms(me[Ie],z,q,Z)}function Ai(E,z,q,Z){const G=E.opaque,me=E.transmissive,Ie=E.transparent;f.setupLightsView(q),xe===!0&&Me.setGlobalState(y.clippingPlanes,q),Z&&Ee.viewport(F.copy(Z)),G.length>0&&On(G,z,q),me.length>0&&On(me,z,q),Ie.length>0&&On(Ie,z,q),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Mn(E,z,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Z.id]===void 0&&(f.state.transmissionRenderTarget[Z.id]=new Ys(1,1,{generateMipmaps:!0,type:ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float")?Oo:ji,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ct.workingColorSpace}));const me=f.state.transmissionRenderTarget[Z.id],Ie=Z.viewport||F;me.setSize(Ie.z*y.transmissionResolutionScale,Ie.w*y.transmissionResolutionScale);const We=y.getRenderTarget();y.setRenderTarget(me),y.getClearColor(re),oe=y.getClearAlpha(),oe<1&&y.setClearColor(16777215,.5),y.clear(),U&&it.render(q);const Ye=y.toneMapping;y.toneMapping=_s;const ut=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),f.setupLightsView(Z),xe===!0&&Me.setGlobalState(y.clippingPlanes,Z),On(E,q,Z),C.updateMultisampleRenderTarget(me),C.updateRenderTargetMipmap(me),ge.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let tt=0,bt=z.length;tt<bt;tt++){const Lt=z[tt],Kt=Lt.object,Wt=Lt.geometry,At=Lt.material,nt=Lt.group;if(At.side===En&&Kt.layers.test(Z.layers)){const nn=At.side;At.side=Un,At.needsUpdate=!0,Ss(Kt,q,Z,Wt,At,nt),At.side=nn,At.needsUpdate=!0,lt=!0}}lt===!0&&(C.updateMultisampleRenderTarget(me),C.updateRenderTargetMipmap(me))}y.setRenderTarget(We),y.setClearColor(re,oe),ut!==void 0&&(Z.viewport=ut),y.toneMapping=Ye}function On(E,z,q){const Z=z.isScene===!0?z.overrideMaterial:null;for(let G=0,me=E.length;G<me;G++){const Ie=E[G],We=Ie.object,Ye=Ie.geometry,ut=Ie.group;let lt=Ie.material;lt.allowOverride===!0&&Z!==null&&(lt=Z),We.layers.test(q.layers)&&Ss(We,z,q,Ye,lt,ut)}}function Ss(E,z,q,Z,G,me){E.onBeforeRender(y,z,q,Z,G,me),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(y,z,q,Z,E,me),G.transparent===!0&&G.side===En&&G.forceSinglePass===!1?(G.side=Un,G.needsUpdate=!0,y.renderBufferDirect(q,z,Z,G,E,me),G.side=Zi,G.needsUpdate=!0,y.renderBufferDirect(q,z,Z,G,E,me),G.side=En):y.renderBufferDirect(q,z,Z,G,E,me),E.onAfterRender(y,z,q,Z,G,me)}function Ri(E,z,q){z.isScene!==!0&&(z=O);const Z=Xe.get(E),G=f.state.lights,me=f.state.shadowsArray,Ie=G.state.version,We=Ze.getParameters(E,G.state,me,z,q),Ye=Ze.getProgramCacheKey(We);let ut=Z.programs;Z.environment=E.isMeshStandardMaterial?z.environment:null,Z.fog=z.fog,Z.envMap=(E.isMeshStandardMaterial?Y:b).get(E.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,ut===void 0&&(E.addEventListener("dispose",dt),ut=new Map,Z.programs=ut);let lt=ut.get(Ye);if(lt!==void 0){if(Z.currentProgram===lt&&Z.lightsStateVersion===Ie)return Ts(E,We),lt}else We.uniforms=Ze.getUniforms(E),E.onBeforeCompile(We,y),lt=Ze.acquireProgram(We,Ye),ut.set(Ye,lt),Z.uniforms=We.uniforms;const tt=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(tt.clippingPlanes=Me.uniform),Ts(E,We),Z.needsLights=Sn(E),Z.lightsStateVersion=Ie,Z.needsLights&&(tt.ambientLightColor.value=G.state.ambient,tt.lightProbe.value=G.state.probe,tt.directionalLights.value=G.state.directional,tt.directionalLightShadows.value=G.state.directionalShadow,tt.spotLights.value=G.state.spot,tt.spotLightShadows.value=G.state.spotShadow,tt.rectAreaLights.value=G.state.rectArea,tt.ltc_1.value=G.state.rectAreaLTC1,tt.ltc_2.value=G.state.rectAreaLTC2,tt.pointLights.value=G.state.point,tt.pointLightShadows.value=G.state.pointShadow,tt.hemisphereLights.value=G.state.hemi,tt.directionalShadowMap.value=G.state.directionalShadowMap,tt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,tt.spotShadowMap.value=G.state.spotShadowMap,tt.spotLightMatrix.value=G.state.spotLightMatrix,tt.spotLightMap.value=G.state.spotLightMap,tt.pointShadowMap.value=G.state.pointShadowMap,tt.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=lt,Z.uniformsList=null,lt}function bs(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=Va.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Ts(E,z){const q=Xe.get(E);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function ws(E,z,q,Z,G){z.isScene!==!0&&(z=O),C.resetTextureUnits();const me=z.fog,Ie=Z.isMeshStandardMaterial?z.environment:null,We=N===null?y.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Fn,Ye=(Z.isMeshStandardMaterial?Y:b).get(Z.envMap||Ie),ut=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,lt=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),tt=!!q.morphAttributes.position,bt=!!q.morphAttributes.normal,Lt=!!q.morphAttributes.color;let Kt=_s;Z.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Kt=y.toneMapping);const Wt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,At=Wt!==void 0?Wt.length:0,nt=Xe.get(Z),nn=f.state.lights;if(xe===!0&&(qe===!0||E!==M)){const pn=E===M&&Z.id===A;Me.setState(Z,E,pn)}let Rt=!1;Z.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==nn.state.version||nt.outputColorSpace!==We||G.isBatchedMesh&&nt.batching===!1||!G.isBatchedMesh&&nt.batching===!0||G.isBatchedMesh&&nt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&nt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&nt.instancing===!1||!G.isInstancedMesh&&nt.instancing===!0||G.isSkinnedMesh&&nt.skinning===!1||!G.isSkinnedMesh&&nt.skinning===!0||G.isInstancedMesh&&nt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&nt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&nt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&nt.instancingMorph===!1&&G.morphTexture!==null||nt.envMap!==Ye||Z.fog===!0&&nt.fog!==me||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==Me.numPlanes||nt.numIntersection!==Me.numIntersection)||nt.vertexAlphas!==ut||nt.vertexTangents!==lt||nt.morphTargets!==tt||nt.morphNormals!==bt||nt.morphColors!==Lt||nt.toneMapping!==Kt||nt.morphTargetsCount!==At)&&(Rt=!0):(Rt=!0,nt.__version=Z.version);let Bn=nt.currentProgram;Rt===!0&&(Bn=Ri(Z,z,G));let es=!1,Rn=!1,Hn=!1;const Ft=Bn.getUniforms(),Cn=nt.uniforms;if(Ee.useProgram(Bn.program)&&(es=!0,Rn=!0,Hn=!0),Z.id!==A&&(A=Z.id,Rn=!0),es||M!==E){Ee.buffers.depth.getReversed()?(Fe.copy(E.projectionMatrix),Xm(Fe),Ym(Fe),Ft.setValue(R,"projectionMatrix",Fe)):Ft.setValue(R,"projectionMatrix",E.projectionMatrix),Ft.setValue(R,"viewMatrix",E.matrixWorldInverse);const cn=Ft.map.cameraPosition;cn!==void 0&&cn.setValue(R,te.setFromMatrixPosition(E.matrixWorld)),Qe.logarithmicDepthBuffer&&Ft.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ft.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Rn=!0,Hn=!0)}if(G.isSkinnedMesh){Ft.setOptional(R,G,"bindMatrix"),Ft.setOptional(R,G,"bindMatrixInverse");const pn=G.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Ft.setValue(R,"boneTexture",pn.boneTexture,C))}G.isBatchedMesh&&(Ft.setOptional(R,G,"batchingTexture"),Ft.setValue(R,"batchingTexture",G._matricesTexture,C),Ft.setOptional(R,G,"batchingIdTexture"),Ft.setValue(R,"batchingIdTexture",G._indirectTexture,C),Ft.setOptional(R,G,"batchingColorTexture"),G._colorsTexture!==null&&Ft.setValue(R,"batchingColorTexture",G._colorsTexture,C));const Pn=q.morphAttributes;if((Pn.position!==void 0||Pn.normal!==void 0||Pn.color!==void 0)&&st.update(G,q,Bn),(Rn||nt.receiveShadow!==G.receiveShadow)&&(nt.receiveShadow=G.receiveShadow,Ft.setValue(R,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Cn.envMap.value=Ye,Cn.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&z.environment!==null&&(Cn.envMapIntensity.value=z.environmentIntensity),Rn&&(Ft.setValue(R,"toneMappingExposure",y.toneMappingExposure),nt.needsLights&&Ci(Cn,Hn),me&&Z.fog===!0&&be.refreshFogUniforms(Cn,me),be.refreshMaterialUniforms(Cn,Z,Q,de,f.state.transmissionRenderTarget[E.id]),Va.upload(R,bs(nt),Cn,C)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Va.upload(R,bs(nt),Cn,C),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ft.setValue(R,"center",G.center),Ft.setValue(R,"modelViewMatrix",G.modelViewMatrix),Ft.setValue(R,"normalMatrix",G.normalMatrix),Ft.setValue(R,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const pn=Z.uniformsGroups;for(let cn=0,gi=pn.length;cn<gi;cn++){const _i=pn[cn];k.update(_i,Bn),k.bind(_i,Bn)}}return Bn}function Ci(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Sn(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(E,z,q){const Z=Xe.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Xe.get(E.texture).__webglTexture=z,Xe.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){const q=Xe.get(E);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0};const js=R.createFramebuffer();this.setRenderTarget=function(E,z=0,q=0){N=E,L=z,P=q;let Z=!0,G=null,me=!1,Ie=!1;if(E){const Ye=Xe.get(E);if(Ye.__useDefaultFramebuffer!==void 0)Ee.bindFramebuffer(R.FRAMEBUFFER,null),Z=!1;else if(Ye.__webglFramebuffer===void 0)C.setupRenderTarget(E);else if(Ye.__hasExternalTextures)C.rebindTextures(E,Xe.get(E.texture).__webglTexture,Xe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const tt=E.depthTexture;if(Ye.__boundDepthTexture!==tt){if(tt!==null&&Xe.has(tt)&&(E.width!==tt.image.width||E.height!==tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(E)}}const ut=E.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(Ie=!0);const lt=Xe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(lt[z])?G=lt[z][q]:G=lt[z],me=!0):E.samples>0&&C.useMultisampledRTT(E)===!1?G=Xe.get(E).__webglMultisampledFramebuffer:Array.isArray(lt)?G=lt[q]:G=lt,F.copy(E.viewport),j.copy(E.scissor),K=E.scissorTest}else F.copy(je).multiplyScalar(Q).floor(),j.copy(ye).multiplyScalar(Q).floor(),K=et;if(q!==0&&(G=js),Ee.bindFramebuffer(R.FRAMEBUFFER,G)&&Z&&Ee.drawBuffers(E,G),Ee.viewport(F),Ee.scissor(j),Ee.setScissorTest(K),me){const Ye=Xe.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ye.__webglTexture,q)}else if(Ie){const Ye=Xe.get(E.texture),ut=z;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ye.__webglTexture,q,ut)}else if(E!==null&&q!==0){const Ye=Xe.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ye.__webglTexture,q)}A=-1},this.readRenderTargetPixels=function(E,z,q,Z,G,me,Ie){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=Xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(We=We[Ie]),We){Ee.bindFramebuffer(R.FRAMEBUFFER,We);try{const Ye=E.texture,ut=Ye.format,lt=Ye.type;if(!Qe.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qe.textureTypeReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-Z&&q>=0&&q<=E.height-G&&R.readPixels(z,q,Z,G,at.convert(ut),at.convert(lt),me)}finally{const Ye=N!==null?Xe.get(N).__webglFramebuffer:null;Ee.bindFramebuffer(R.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(E,z,q,Z,G,me,Ie){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=Xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ie!==void 0&&(We=We[Ie]),We)if(z>=0&&z<=E.width-Z&&q>=0&&q<=E.height-G){Ee.bindFramebuffer(R.FRAMEBUFFER,We);const Ye=E.texture,ut=Ye.format,lt=Ye.type;if(!Qe.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qe.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const tt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,tt),R.bufferData(R.PIXEL_PACK_BUFFER,me.byteLength,R.STREAM_READ),R.readPixels(z,q,Z,G,at.convert(ut),at.convert(lt),0);const bt=N!==null?Xe.get(N).__webglFramebuffer:null;Ee.bindFramebuffer(R.FRAMEBUFFER,bt);const Lt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Wm(R,Lt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,tt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,me),R.deleteBuffer(tt),R.deleteSync(Lt),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,q=0){const Z=Math.pow(2,-q),G=Math.floor(E.image.width*Z),me=Math.floor(E.image.height*Z),Ie=z!==null?z.x:0,We=z!==null?z.y:0;C.setTexture2D(E,0),R.copyTexSubImage2D(R.TEXTURE_2D,q,0,0,Ie,We,G,me),Ee.unbindTexture()};const qr=R.createFramebuffer(),Go=R.createFramebuffer();this.copyTextureToTexture=function(E,z,q=null,Z=null,G=0,me=null){me===null&&(G!==0?(Ga("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=G,G=0):me=0);let Ie,We,Ye,ut,lt,tt,bt,Lt,Kt;const Wt=E.isCompressedTexture?E.mipmaps[me]:E.image;if(q!==null)Ie=q.max.x-q.min.x,We=q.max.y-q.min.y,Ye=q.isBox3?q.max.z-q.min.z:1,ut=q.min.x,lt=q.min.y,tt=q.isBox3?q.min.z:0;else{const Pn=Math.pow(2,-G);Ie=Math.floor(Wt.width*Pn),We=Math.floor(Wt.height*Pn),E.isDataArrayTexture?Ye=Wt.depth:E.isData3DTexture?Ye=Math.floor(Wt.depth*Pn):Ye=1,ut=0,lt=0,tt=0}Z!==null?(bt=Z.x,Lt=Z.y,Kt=Z.z):(bt=0,Lt=0,Kt=0);const At=at.convert(z.format),nt=at.convert(z.type);let nn;z.isData3DTexture?(C.setTexture3D(z,0),nn=R.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(C.setTexture2DArray(z,0),nn=R.TEXTURE_2D_ARRAY):(C.setTexture2D(z,0),nn=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,z.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,z.unpackAlignment);const Rt=R.getParameter(R.UNPACK_ROW_LENGTH),Bn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),es=R.getParameter(R.UNPACK_SKIP_PIXELS),Rn=R.getParameter(R.UNPACK_SKIP_ROWS),Hn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Wt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Wt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ut),R.pixelStorei(R.UNPACK_SKIP_ROWS,lt),R.pixelStorei(R.UNPACK_SKIP_IMAGES,tt);const Ft=E.isDataArrayTexture||E.isData3DTexture,Cn=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){const Pn=Xe.get(E),pn=Xe.get(z),cn=Xe.get(Pn.__renderTarget),gi=Xe.get(pn.__renderTarget);Ee.bindFramebuffer(R.READ_FRAMEBUFFER,cn.__webglFramebuffer),Ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,gi.__webglFramebuffer);for(let _i=0;_i<Ye;_i++)Ft&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Xe.get(E).__webglTexture,G,tt+_i),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Xe.get(z).__webglTexture,me,Kt+_i)),R.blitFramebuffer(ut,lt,Ie,We,bt,Lt,Ie,We,R.DEPTH_BUFFER_BIT,R.NEAREST);Ee.bindFramebuffer(R.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||Xe.has(E)){const Pn=Xe.get(E),pn=Xe.get(z);Ee.bindFramebuffer(R.READ_FRAMEBUFFER,qr),Ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,Go);for(let cn=0;cn<Ye;cn++)Ft?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Pn.__webglTexture,G,tt+cn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Pn.__webglTexture,G),Cn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,pn.__webglTexture,me,Kt+cn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,pn.__webglTexture,me),G!==0?R.blitFramebuffer(ut,lt,Ie,We,bt,Lt,Ie,We,R.COLOR_BUFFER_BIT,R.NEAREST):Cn?R.copyTexSubImage3D(nn,me,bt,Lt,Kt+cn,ut,lt,Ie,We):R.copyTexSubImage2D(nn,me,bt,Lt,ut,lt,Ie,We);Ee.bindFramebuffer(R.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Cn?E.isDataTexture||E.isData3DTexture?R.texSubImage3D(nn,me,bt,Lt,Kt,Ie,We,Ye,At,nt,Wt.data):z.isCompressedArrayTexture?R.compressedTexSubImage3D(nn,me,bt,Lt,Kt,Ie,We,Ye,At,Wt.data):R.texSubImage3D(nn,me,bt,Lt,Kt,Ie,We,Ye,At,nt,Wt):E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,me,bt,Lt,Ie,We,At,nt,Wt.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,me,bt,Lt,Wt.width,Wt.height,At,Wt.data):R.texSubImage2D(R.TEXTURE_2D,me,bt,Lt,Ie,We,At,nt,Wt);R.pixelStorei(R.UNPACK_ROW_LENGTH,Rt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Bn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,es),R.pixelStorei(R.UNPACK_SKIP_ROWS,Rn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Hn),me===0&&z.generateMipmaps&&R.generateMipmap(nn),Ee.unbindTexture()},this.copyTextureToTexture3D=function(E,z,q=null,Z=null,G=0){return Ga('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,z,q,Z,G)},this.initRenderTarget=function(E){Xe.get(E).__webglFramebuffer===void 0&&C.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?C.setTextureCube(E,0):E.isData3DTexture?C.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?C.setTexture2DArray(E,0):C.setTexture2D(E,0),Ee.unbindTexture()},this.resetState=function(){L=0,P=0,N=null,Ee.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ct._getUnpackColorSpace()}}function $d(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function mt(i,e){const t=document.createElement("canvas");t.width=i,t.height=e;const n=t.getContext("2d");return[t,n]}function Tt(i,e,t,n,s=.08){for(let r=0;r<16;r++){const o=n()*e,a=n()*t,l=24+n()*(Math.min(e,t)*.28),c=i.createRadialGradient(o,a,2,o,a,l),u=n()>.45;c.addColorStop(0,u?`rgba(255, 244, 224, ${s*.85})`:`rgba(46, 32, 20, ${s*.7})`),c.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=c,i.fillRect(0,0,e,t)}for(let r=0;r<Math.floor(e*t/140);r++){const o=n()*e,a=n()*t,l=1+n()*1.8;i.fillStyle=n()>.5?`rgba(255,250,240,${s*.5})`:`rgba(42,28,16,${s*.48})`,i.fillRect(o,a,l,l)}}function wt(i,e=1,t=1,n=!1){const s=new Hs(i);return s.colorSpace=It,s.wrapS=n?ti:Si,s.wrapT=n?ti:Si,s.repeat.set(e,t),s.anisotropy=4,s.needsUpdate=!0,s}function ac(i,e,t,n,s,r){const o=Math.floor(t*.68);i.fillStyle=n,i.fillRect(0,o,e,t-o);const a=16;for(let l=0;l<e;l+=a)i.fillStyle=s,i.fillRect(l,o,2,t-o),i.fillStyle="rgba(255, 250, 240, 0.25)",i.fillRect(l+2,o,2,t-o);i.fillStyle=r,i.fillRect(0,o-8,e,10),i.fillStyle="rgba(54, 34, 18, 0.42)",i.fillRect(0,o+2,e,3),i.fillRect(0,o-9,e,2),i.fillStyle="#6B4C30",i.fillRect(0,t-22,e,22),i.fillStyle="rgba(42, 26, 14, 0.48)",i.fillRect(0,t-23,e,2)}function _M(){const i=$d(4219),e=(()=>{const[te,m]=mt(256,256);m.fillStyle="#8E3B2E",m.fillRect(0,0,256,256);const O=8,U=256/O;for(let $=0;$<O;$++){const R=(i()-.5)*18;m.fillStyle=`rgb(${142+R}, ${59+R*.45}, ${46+R*.35})`,m.fillRect($*U,0,U-1,256),m.strokeStyle="rgba(54, 18, 12, 0.24)",m.lineWidth=1.1;for(let Se=0;Se<6;Se++){const ge=$*U+3+i()*(U-6);m.beginPath(),m.moveTo(ge,0),m.bezierCurveTo(ge+(i()-.5)*4,85,ge+(i()-.5)*4,170,ge,256),m.stroke()}m.fillStyle="rgba(42, 16, 12, 0.55)",m.fillRect($*U+U-2,0,2,256)}return Tt(m,256,256,i,.08),wt(te,2,1)})(),t=(()=>{const[te,m]=mt(256,256);m.fillStyle="#C9BCA6",m.fillRect(0,0,256,256);for(let O=0;O<28;O++){const U=i()*256,$=i()*256,R=16+i()*48,Se=m.createRadialGradient(U,$,2,U,$,R);Se.addColorStop(0,i()>.4?"rgba(112, 96, 76, 0.24)":"rgba(222, 210, 188, 0.26)"),Se.addColorStop(1,"rgba(0,0,0,0)"),m.fillStyle=Se,m.fillRect(0,0,256,256)}m.strokeStyle="rgba(84, 68, 52, 0.36)",m.lineWidth=1.1;for(let O=0;O<6;O++){let U=i()*256,$=i()*200;m.beginPath(),m.moveTo(U,$);for(let R=0;R<5;R++)U+=(i()-.5)*22,$+=8+i()*16,m.lineTo(U,$);m.stroke()}return m.fillStyle="#735C44",m.fillRect(0,236,256,20),Tt(m,256,256,i,.11),wt(te,2,1)})(),n=(()=>{const[te,m]=mt(256,256),O=m.createLinearGradient(0,0,0,256);return O.addColorStop(0,"#F0E4CE"),O.addColorStop(1,"#E2D2B4"),m.fillStyle=O,m.fillRect(0,0,256,256),m.fillStyle="#7D5C3C",m.fillRect(0,230,256,26),m.fillStyle="rgba(46, 30, 16, 0.4)",m.fillRect(0,229,256,2),Tt(m,256,256,i,.08),wt(te,2,1)})(),s=(()=>{const[te,m]=mt(512,512);m.fillStyle="#8F7B64",m.fillRect(0,0,512,512);const O=10,U=512/O;for(let $=0;$<O;$++){const R=$*U,Se=(i()-.5)*18;m.fillStyle=`rgb(${142+Se}, ${122+Se*.8}, ${98+Se*.6})`,m.fillRect(0,R,512,U-1),m.fillStyle="rgba(54, 42, 30, 0.5)",m.fillRect(0,R+U-2,512,2)}for(let $=0;$<36;$++){const R=i()*512,Se=i()*512,ge=18+i()*52,Qe=m.createRadialGradient(R,Se,2,R,Se,ge);Qe.addColorStop(0,"rgba(196, 186, 168, 0.24)"),Qe.addColorStop(1,"rgba(0,0,0,0)"),m.fillStyle=Qe,m.fillRect(0,0,512,512)}return Tt(m,512,512,i,.1),wt(te,2,2)})(),r=(()=>{const[te,m]=mt(256,128);m.fillStyle="#7C8E6E",m.fillRect(0,0,256,128);for(let O=0;O<3;O++){const U=10+O*82;m.fillStyle="#6B7D5E",m.fillRect(U,14,72,98),m.strokeStyle="#DFC89E",m.lineWidth=3,m.strokeRect(U+4,18,64,90),m.fillStyle="#D4A14E",m.beginPath(),m.moveTo(U+36,52),m.lineTo(U+44,63),m.lineTo(U+36,74),m.lineTo(U+28,63),m.closePath(),m.fill(),m.fillStyle="#523620",m.beginPath(),m.arc(U+60,62,4,0,Math.PI*2),m.fill()}return Tt(m,256,128,i,.08),wt(te,1,1,!0)})(),o=(()=>{const[te,m]=mt(256,128);m.fillStyle="#5B3E26",m.fillRect(0,0,256,128);const O=["#A44638","#4E6B7B","#C99B4E","#6B8254","#8B5A42","#D4B67A","#5E4B6B"];for(let U=0;U<2;U++){const $=U===0?58:118;m.fillStyle="#7A5434",m.fillRect(6,$,244,8);let R=12;for(;R<236;){const Se=10+Math.floor(i()*11),ge=32+Math.floor(i()*16);m.fillStyle=O[Math.floor(i()*O.length)],m.fillRect(R,$-ge,Se-1,ge),m.strokeStyle="rgba(34, 22, 12, 0.5)",m.strokeRect(R,$-ge,Se-1,ge),R+=Se+1}}return Tt(m,256,128,i,.07),wt(te,1,1,!0)})(),a=(()=>{const[te,m]=mt(256,256);m.fillStyle="#F0E5CE",m.fillRect(0,0,256,256);const O=32;for(let U=0;U<256;U+=O){m.fillStyle="rgba(132, 149, 108, 0.26)",m.fillRect(U+4,0,12,176),m.fillStyle="rgba(196, 152, 86, 0.24)",m.fillRect(U+19,0,4,176);for(let $=18;$<168;$+=36)m.strokeStyle="rgba(92, 110, 68, 0.58)",m.lineWidth=1.4,m.beginPath(),m.moveTo(U+26,$+12),m.quadraticCurveTo(U+29,$,U+26,$-10),m.stroke(),m.fillStyle="rgba(104, 124, 74, 0.62)",m.beginPath(),m.ellipse(U+23,$+2,3.2,1.8,-.5,0,Math.PI*2),m.ellipse(U+29,$-3,3.2,1.8,.5,0,Math.PI*2),m.fill(),m.fillStyle="rgba(162, 68, 52, 0.72)",m.beginPath(),m.arc(U+26,$-10,2.2,0,Math.PI*2),m.fill()}return ac(m,256,256,"#D5D4BC","rgba(84, 88, 66, 0.34)","#B6A888"),Tt(m,256,256,i,.07),wt(te,2,1)})(),l=(()=>{const[te,m]=mt(256,256);m.fillStyle="#EFE4CF",m.fillRect(0,0,256,256),m.strokeStyle="rgba(108, 132, 148, 0.22)",m.lineWidth=1.4;for(let $=-256;$<512;$+=42)m.beginPath(),m.moveTo($,0),m.lineTo($+176,176),m.moveTo($+176,0),m.lineTo($,176),m.stroke();const O=6,U=4;for(let $=0;$<U;$++)for(let R=0;R<O;R++){const Se=(R+$%2*.5)*(256/O),ge=20+$*40;m.fillStyle="rgba(112, 130, 84, 0.65)",m.beginPath(),m.ellipse(Se-6,ge+4,5,2.5,-.5,0,Math.PI*2),m.ellipse(Se+6,ge+4,5,2.5,.5,0,Math.PI*2),m.fill();const Qe=($+R)%2===0?"rgba(98, 126, 148, 0.78)":"rgba(176, 98, 82, 0.72)";m.fillStyle=Qe;for(let Ee=0;Ee<5;Ee++){const Ke=Ee/5*Math.PI*2;m.beginPath(),m.arc(Se+Math.cos(Ke)*4.2,ge+Math.sin(Ke)*4.2,2.8,0,Math.PI*2),m.fill()}m.fillStyle="#D8A852",m.beginPath(),m.arc(Se,ge,2.4,0,Math.PI*2),m.fill()}return ac(m,256,256,"#DECBA9","rgba(102, 78, 48, 0.34)","#A8865A"),Tt(m,256,256,i,.07),wt(te,2,1)})(),c=(()=>{const[te,m]=mt(256,256);m.fillStyle="#B89266",m.fillRect(0,0,256,256);const O=8,U=256/O;for(let $=0;$<O;$++){const R=(i()-.5)*22;m.fillStyle=`rgb(${182+R}, ${144+R*.8}, ${100+R*.6})`,m.fillRect($*U,0,U-1,256),m.strokeStyle="rgba(72, 46, 22, 0.25)",m.lineWidth=1.1;for(let Se=0;Se<6;Se++){const ge=$*U+4+i()*(U-8);m.beginPath(),m.moveTo(ge,0),m.quadraticCurveTo(ge+(i()-.5)*5,128,ge,256),m.stroke()}i()>.5&&(m.fillStyle="rgba(74, 46, 22, 0.38)",m.beginPath(),m.ellipse($*U+U*.5,40+i()*170,3.5,6,0,0,Math.PI*2),m.fill()),m.fillStyle="rgba(54, 34, 16, 0.52)",m.fillRect($*U+U-2,0,2,256)}return m.fillStyle="#624328",m.fillRect(0,232,256,24),Tt(m,256,256,i,.08),wt(te,2,1)})(),u=(()=>{const[te,m]=mt(256,256);m.fillStyle="#ECDDC2",m.fillRect(0,0,256,256);for(let O=16;O<170;O+=32)for(let U=16;U<256;U+=32)m.strokeStyle="rgba(154, 114, 62, 0.38)",m.lineWidth=1.4,m.beginPath(),m.moveTo(U,O-10),m.lineTo(U+10,O),m.lineTo(U,O+10),m.lineTo(U-10,O),m.closePath(),m.stroke(),m.fillStyle="rgba(148, 72, 54, 0.45)",m.beginPath(),m.arc(U,O,2.5,0,Math.PI*2),m.fill();return ac(m,256,256,"#D9C5A2","rgba(92, 68, 42, 0.34)","#9A784E"),Tt(m,256,256,i,.07),wt(te,2,1)})(),h=(()=>{const[te,m]=mt(512,512);m.fillStyle="#B48A5E",m.fillRect(0,0,512,512);const O=10,U=512/O;for(let $=0;$<O;$++){const R=$*U,Se=(i()-.5)*20;m.fillStyle=`rgb(${178+Se}, ${136+Se*.8}, ${92+Se*.6})`,m.fillRect(0,R,512,U-1);const ge=60+i()*390;m.fillStyle="rgba(62, 38, 18, 0.48)",m.fillRect(ge,R,2,U),m.strokeStyle="rgba(84, 54, 28, 0.2)",m.lineWidth=1.2;for(let Qe=0;Qe<5;Qe++){const Ee=R+6+i()*(U-12);m.beginPath(),m.moveTo(0,Ee),m.quadraticCurveTo(256,Ee+(i()-.5)*6,512,Ee),m.stroke()}i()>.55&&(m.fillStyle="rgba(82, 50, 24, 0.36)",m.beginPath(),m.ellipse(40+i()*430,R+U*.5,6,3,0,0,Math.PI*2),m.fill()),m.fillStyle="rgba(58, 36, 18, 0.5)",m.fillRect(0,R+U-2,512,2)}return Tt(m,512,512,i,.08),wt(te,3,2)})();function d(te){return(te+34)/68*1024}function p(te){return(te+29)/58*1024}function _(te){const[m,O]=mt(1024,1024),U=$d(te?9921:7713);O.fillStyle=te?"#E4ECF0":"#6E804B",O.fillRect(0,0,1024,1024);for(let R=0;R<120;R++){const Se=U()*1024,ge=U()*1024,Qe=45+U()*135,Ee=O.createRadialGradient(Se,ge,4,Se,ge,Qe);if(te){const Ke=["rgba(202, 216, 228, 0.24)","rgba(252, 253, 255, 0.36)","rgba(182, 198, 212, 0.18)"];Ee.addColorStop(0,Ke[Math.floor(U()*Ke.length)])}else{const Ke=["rgba(134, 150, 82, 0.26)","rgba(84, 102, 54, 0.28)","rgba(166, 150, 88, 0.22)","rgba(104, 124, 68, 0.22)"];Ee.addColorStop(0,Ke[Math.floor(U()*Ke.length)])}Ee.addColorStop(1,"rgba(0,0,0,0)"),O.fillStyle=Ee,O.fillRect(0,0,1024,1024)}function $(R,Se,ge,Qe,Ee=.92){O.save(),O.translate(d(R),p(Se)),O.scale(1,Qe/ge*(68/58));const Ke=ge/68*1024,Xe=O.createRadialGradient(0,0,Ke*.38,0,0,Ke);te?(Xe.addColorStop(0,`rgba(206, 212, 214, ${Ee})`),Xe.addColorStop(.72,`rgba(216, 222, 226, ${Ee*.72})`),Xe.addColorStop(1,"rgba(216, 222, 226, 0)")):(Xe.addColorStop(0,`rgba(192, 170, 138, ${Ee})`),Xe.addColorStop(.7,`rgba(182, 160, 128, ${Ee*.74})`),Xe.addColorStop(1,"rgba(182, 160, 128, 0)")),O.fillStyle=Xe,O.beginPath(),O.arc(0,0,Ke,0,Math.PI*2),O.fill(),O.restore()}$(.4,5.1,8.8,3.6,.95),$(.3,9.8,3.2,4.4,.85),$(-8.6,1,3.2,6.2,.92),$(-6.2,4.8,3.8,2.8,.85);for(let R=0;R<650;R++){const Se=-10.5+U()*20.5,ge=-2.5+U()*12;if(!(ge>2.4&&ge<8.4&&Se>-8.5&&Se<8.2||Se>-10.8&&Se<-6.4&&ge>-3.5&&ge<6.5))continue;const Ee=d(Se),Ke=p(ge),Xe=1+U()*2.2;O.fillStyle=te?U()>.5?"rgba(156, 164, 170, 0.42)":"rgba(245, 250, 254, 0.55)":U()>.5?"rgba(136, 114, 86, 0.45)":"rgba(222, 206, 178, 0.48)",O.beginPath(),O.ellipse(Ee,Ke,Xe,Xe*.72,U()*Math.PI,0,Math.PI*2),O.fill()}for(let R=0;R<720;R++){const Se=U()*1024,ge=U()*1024;if(te)O.strokeStyle="rgba(148, 146, 138, 0.28)",O.lineWidth=1,O.beginPath(),O.moveTo(Se,ge),O.lineTo(Se+(U()-.5)*4,ge-3-U()*4),O.stroke();else if(O.strokeStyle=U()>.45?"rgba(66, 82, 40, 0.42)":"rgba(148, 164, 90, 0.42)",O.lineWidth=1.3,O.beginPath(),O.moveTo(Se,ge),O.lineTo(Se+(U()-.5)*5,ge-4-U()*6),O.stroke(),U()>.9){const Qe=["#F6E6A2","#FAF6EC","#9AB4D2","#E29E84"][Math.floor(U()*4)];O.fillStyle=Qe,O.beginPath(),O.arc(Se,ge-5,1.8,0,Math.PI*2),O.fill()}}return Tt(O,1024,1024,U,te?.05:.07),wt(m,1,1,!0)}const x=_(!1),g=_(!0),f=(()=>{const[te,m]=mt(256,128);m.fillStyle="#534F47",m.fillRect(0,0,256,128);for(let O=0;O<3;O++){let U=O%2*-18;for(;U<256;){const $=28+i()*26,R=36+(i()-.5)*6,Se=O*42+3,ge=110+Math.floor((i()-.5)*34);m.fillStyle=`rgb(${ge}, ${ge-4}, ${ge-10})`,m.beginPath(),m.roundRect(U+2,Se,$-4,R,6),m.fill(),m.strokeStyle="rgba(38, 34, 28, 0.55)",m.lineWidth=2,m.stroke(),U+=$}}return Tt(m,256,128,i,.07),wt(te,4,1)})(),v=(()=>{const[te,m]=mt(256,128),O=["#9A4436","#E5D6BC","#4C5F6B","#C79B58","#E5D6BC","#7A8258","#9A4436"],U=256/16;for(let $=0;$<16;$++)m.fillStyle=O[$%O.length],m.fillRect($*U,0,U+1,128);for(let $=0;$<128;$+=4)m.fillStyle=$%8===0?"rgba(255,248,236,0.18)":"rgba(42,28,18,0.16)",m.fillRect(0,$,256,2);return Tt(m,256,128,i,.07),wt(te,1,1)})(),S=(()=>{const[te,m]=mt(256,256);m.fillStyle="#966A42",m.fillRect(0,0,256,256);for(let O=0;O<42;O++){m.strokeStyle=i()>.5?"rgba(54, 34, 16, 0.28)":"rgba(192, 148, 100, 0.22)",m.lineWidth=1.5;const U=i()*256;m.beginPath(),m.moveTo(0,U),m.quadraticCurveTo(128,U+(i()-.5)*10,256,U),m.stroke()}return Tt(m,256,256,i,.08),wt(te,1,1)})(),y=(()=>{const[te,m]=mt(256,256);m.fillStyle="#5F422A",m.fillRect(0,0,256,256);for(let O=0;O<36;O++){m.strokeStyle="rgba(28, 16, 8, 0.32)",m.lineWidth=1.6;const U=i()*256;m.beginPath(),m.moveTo(0,U),m.lineTo(256,U+(i()-.5)*6),m.stroke()}return Tt(m,256,256,i,.08),wt(te,1,1)})(),I=(()=>{const[te,m]=mt(256,256),O=8,U=256/O,$=["#A54A3A","#EFE3CE","#C98A54","#E5D3B3"];for(let R=0;R<O;R++)for(let Se=0;Se<O;Se++)m.fillStyle=(Se+R)%2===0?$[0]:$[(Se+R*2)%2===0?1:3],(Se*3+R)%5===0&&(m.fillStyle=$[2]),m.fillRect(Se*U,R*U,U,U),m.strokeStyle="rgba(65, 36, 24, 0.28)",m.strokeRect(Se*U,R*U,U,U);return Tt(m,256,256,i,.07),wt(te,1,1)})(),L=(()=>{const[te,m]=mt(128,128);m.fillStyle="#F5EBDA",m.fillRect(0,0,128,128),m.fillStyle="rgba(168, 66, 52, 0.65)";for(let O=0;O<128;O+=16)m.fillRect(O,0,8,128),m.fillRect(0,O,128,8);return Tt(m,128,128,i,.06),wt(te,1,1)})(),P=(()=>{const[te,m]=mt(128,256);m.fillStyle="#EAE4D8",m.fillRect(0,0,128,256);for(let O=0;O<48;O++){const U=i()*256,$=i()*110,R=10+i()*28;m.fillStyle=i()>.35?"rgba(54, 48, 42, 0.72)":"rgba(130, 114, 92, 0.45)",m.fillRect($,U,R,2+i()*3)}return Tt(m,128,256,i,.06),wt(te,1,2)})(),N=(()=>{const[te,m]=mt(256,256);m.fillStyle="#6A7D43",m.fillRect(0,0,256,256);const O=["#7E934E","#B4A54E","#566835","#93A259","#C8AC54"];for(let U=0;U<240;U++)m.fillStyle=O[Math.floor(i()*O.length)],m.beginPath(),m.ellipse(i()*256,i()*256,6+i()*10,4+i()*7,i()*Math.PI,0,Math.PI*2),m.fill();return Tt(m,256,256,i,.08),wt(te,1,1)})(),A=(()=>{const[te,m]=mt(256,256);m.fillStyle="#CFD9DD",m.fillRect(0,0,256,256);const O=["#EBF2F6","#B7C6CE","#94A39B","#DCE6EB"];for(let U=0;U<200;U++)m.fillStyle=O[Math.floor(i()*O.length)],m.beginPath(),m.ellipse(i()*256,i()*256,7+i()*10,5+i()*7,i()*Math.PI,0,Math.PI*2),m.fill();return Tt(m,256,256,i,.06),wt(te,1,1)})(),M=(()=>{const[te,m]=mt(256,256);m.fillStyle="#364A34",m.fillRect(0,0,256,256);const O=["#2B3D2A","#445C3E","#4F6946","#253524"];for(let U=0;U<240;U++)m.fillStyle=O[Math.floor(i()*O.length)],m.beginPath(),m.ellipse(i()*256,i()*256,5+i()*9,3+i()*5,i()*Math.PI,0,Math.PI*2),m.fill();return Tt(m,256,256,i,.07),wt(te,1,1)})(),F=(()=>{const[te,m]=mt(256,256);m.fillStyle="#4B5E52",m.fillRect(0,0,256,256);const O=["#DCE6EC","#EFF5F8","#3B4F42","#BACAD2"];for(let U=0;U<240;U++)m.fillStyle=O[Math.floor(i()*O.length)],m.beginPath(),m.ellipse(i()*256,i()*256,6+i()*10,4+i()*6,i()*Math.PI,0,Math.PI*2),m.fill();return Tt(m,256,256,i,.06),wt(te,1,1)})(),j=(()=>{const[te,m]=mt(128,128);return m.fillStyle="#333438",m.fillRect(0,0,128,128),Tt(m,128,128,i,.12),wt(te,1,1)})(),K=(()=>{const[te,m]=mt(256,256);m.fillStyle="#4B3E35",m.fillRect(0,0,256,256);for(let O=0;O<8;O++){const U=O*32;for(let $=0;$<8;$++){const R=$*32+O%2*16-16,Se=(i()-.5)*18;m.fillStyle=`rgb(${78+Se}, ${64+Se*.8}, ${55+Se*.7})`,m.fillRect(R,U,30,30),m.strokeStyle="rgba(26, 20, 16, 0.52)",m.strokeRect(R,U,30,30)}}return Tt(m,256,256,i,.08),wt(te,2,2)})(),re=(()=>{const[te,m]=mt(256,256);return m.fillStyle="#E6EEF2",m.fillRect(0,0,256,256),Tt(m,256,256,i,.06),wt(te,1,1)})(),oe=(()=>{const[te,m]=mt(128,128);return m.fillStyle="#B89468",m.fillRect(0,0,128,128),m.fillStyle="#9C7A52",m.fillRect(0,58,128,12),m.strokeStyle="rgba(66, 46, 24, 0.48)",m.lineWidth=3,m.strokeRect(2,2,124,124),Tt(m,128,128,i,.1),wt(te,1,1)})(),se=(()=>{const[te,m]=mt(128,96);return m.fillStyle="#D9E4E8",m.fillRect(0,0,128,54),m.fillStyle="#849A5C",m.fillRect(0,54,128,42),m.fillStyle="#963C2E",m.fillRect(46,42,34,24),m.fillStyle="#4A3C32",m.beginPath(),m.moveTo(40,44),m.lineTo(63,26),m.lineTo(86,44),m.fill(),m.fillStyle="#F2E8D5",m.fillRect(58,50,8,8),Tt(m,128,96,i,.08),wt(te,1,1,!0)})(),de=(()=>{const[te,m]=mt(128,128),O=m.createRadialGradient(64,64,6,64,64,58);O.addColorStop(0,"rgba(28, 18, 10, 0.52)"),O.addColorStop(.6,"rgba(28, 18, 10, 0.24)"),O.addColorStop(1,"rgba(28, 18, 10, 0)"),m.fillStyle=O,m.fillRect(0,0,128,128);const U=new Hs(te);return U.colorSpace=It,U})(),Q=(()=>{const[te,m]=mt(256,256);m.fillStyle="#8FA07F",m.fillRect(0,0,256,256),m.strokeStyle="#53432E",m.lineWidth=6,m.strokeRect(18,18,220,220),m.fillStyle="#D5B57B",m.fillRect(28,28,200,200),m.strokeStyle="#6E7F5E",m.lineWidth=4,m.strokeRect(36,36,184,184),m.strokeStyle="#4B3624",m.lineWidth=2.5,m.beginPath(),m.moveTo(128,198),m.quadraticCurveTo(116,140,128,72),m.stroke(),m.fillStyle="#5E784B";for(const[O,U,$]of[[104,154,-.6],[152,154,.6],[96,118,-.5],[160,118,.5]])m.save(),m.translate(O,U),m.rotate($),m.beginPath(),m.ellipse(0,0,20,9,0,0,Math.PI*2),m.fill(),m.stroke(),m.restore();m.fillStyle="#B8543A";for(let O=0;O<6;O++){const U=O/6*Math.PI*2;m.beginPath(),m.arc(128+Math.cos(U)*16,86+Math.sin(U)*16,12,0,Math.PI*2),m.fill(),m.stroke()}return m.fillStyle="#E5B85B",m.beginPath(),m.arc(128,86,11,0,Math.PI*2),m.fill(),m.stroke(),m.fillStyle="#38312B",m.fillRect(4,52,30,10),m.fillRect(4,192,30,10),Tt(m,256,256,i,.1),wt(te,1,1,!0)})(),Pe=(()=>{const[te,m]=mt(256,256);m.fillStyle="#B6844E",m.fillRect(0,0,256,256);for(let O=0;O<5;O++){const U=O*51;m.fillStyle=O%2===0?"rgba(138, 92, 46, 0.25)":"rgba(232, 188, 130, 0.18)",m.fillRect(0,U,256,51),m.strokeStyle="rgba(54, 34, 18, 0.55)",m.lineWidth=2,m.beginPath(),m.moveTo(0,U),m.lineTo(256,U),m.stroke();for(let $=0;$<6;$++){m.strokeStyle="rgba(66, 42, 20, 0.22)",m.lineWidth=1.2,m.beginPath();const R=U+8+$*7;m.moveTo(0,R),m.bezierCurveTo(85,R+(i()-.5)*8,170,R+(i()-.5)*8,256,R),m.stroke()}}for(const[O,U,$]of[[68,84,24],[185,166,18],[142,58,14]])m.strokeStyle="rgba(58, 36, 18, 0.34)",m.lineWidth=3,m.beginPath(),m.arc(O,U,$,0,Math.PI*2),m.stroke();for(let O=0;O<18;O++){m.strokeStyle="rgba(48, 28, 14, 0.38)",m.lineWidth=1.2;const U=20+i()*210,$=15+i()*220;m.beginPath(),m.moveTo(U,$),m.lineTo(U+(i()-.5)*28,$+(i()-.5)*14),m.stroke()}return Tt(m,256,256,i,.11),wt(te,1,1)})(),Ve=(()=>{const[te,m]=mt(256,256);m.fillStyle="#332E2A",m.fillRect(0,0,256,256),m.strokeStyle="#534B44",m.lineWidth=5,m.strokeRect(14,14,228,228),m.strokeStyle="#201C19",m.lineWidth=3,m.strokeRect(22,22,212,212);for(let O=0;O<420;O++)m.fillStyle=i()>.5?"rgba(110, 96, 84, 0.16)":"rgba(16, 12, 10, 0.28)",m.fillRect(i()*256,i()*256,2+i()*4,2+i()*4);return m.strokeStyle="rgba(118, 106, 94, 0.42)",m.lineWidth=2.5,m.beginPath(),m.ellipse(128,128,56,36,0,0,Math.PI*2),m.stroke(),Tt(m,256,256,i,.08),wt(te,1,1,!0)})(),je=(()=>{const[te,m]=mt(256,160);m.fillStyle="#5B3A24",m.fillRect(0,0,256,160),m.strokeStyle="#2D1A0E",m.lineWidth=6,m.strokeRect(4,4,248,152),m.fillStyle="#D8C59E",m.fillRect(18,20,118,92),m.strokeStyle="rgba(92, 68, 42, 0.45)",m.lineWidth=2;for(let U=22;U<136;U+=6)m.beginPath(),m.moveTo(U,20),m.lineTo(U,112),m.stroke();for(let U=24;U<112;U+=6)m.beginPath(),m.moveTo(18,U),m.lineTo(136,U),m.stroke();const O=m.createLinearGradient(148,22,238,96);O.addColorStop(0,"#FFE394"),O.addColorStop(1,"#F2A83B"),m.fillStyle=O,m.fillRect(148,24,90,56),m.strokeStyle="#382212",m.lineWidth=3,m.strokeRect(148,24,90,56),m.strokeStyle="#4E2E14",m.lineWidth=1.5;for(let U=156;U<=230;U+=8)m.beginPath(),m.moveTo(U,48),m.lineTo(U,58),m.stroke();m.strokeStyle="#B83024",m.lineWidth=2.5,m.beginPath(),m.moveTo(192,26),m.lineTo(192,78),m.stroke();for(const U of[46,108,170,218])m.fillStyle="#C99A49",m.beginPath(),m.arc(U,134,11,0,Math.PI*2),m.fill(),m.strokeStyle="#3A2412",m.lineWidth=2,m.stroke();return Tt(m,256,160,i,.06),wt(te,1,1,!0)})(),ye=(()=>{const[te,m]=mt(256,160);m.fillStyle="#5C7485",m.fillRect(0,0,256,160),m.strokeStyle="rgba(32, 42, 50, 0.45)",m.lineWidth=2;for(const O of[40,80,120])m.beginPath(),m.moveTo(0,O),m.lineTo(256,O),m.stroke();return m.strokeStyle="#D5BC88",m.lineWidth=3,m.strokeRect(16,16,224,128),m.fillStyle="#2B2622",m.fillRect(42,0,16,135),m.fillRect(198,0,16,135),m.beginPath(),m.arc(128,48,12,0,Math.PI*2),m.fill(),Tt(m,256,160,i,.1),wt(te,1,1,!0)})(),et=(()=>{const[te,m]=mt(256,160);m.clearRect(0,0,256,160);const O=["#8F3B2E","#D5B57B","#5E7552","#4F697A","#C88D48","#E2D4B8","#8F3B2E","#5E7552"];for(let $=0;$<O.length;$++){const R=120-$*13,Se=72-$*7.8;if(R<=6||Se<=4)break;m.fillStyle=O[$],m.beginPath(),m.ellipse(128,80,R,Se,0,0,Math.PI*2),m.fill(),m.strokeStyle="rgba(54, 34, 18, 0.42)",m.lineWidth=2,m.setLineDash([5,3]),m.stroke(),m.setLineDash([])}const U=new Hs(te);return U.colorSpace=It,U.needsUpdate=!0,U})(),V=(()=>{const[te,m]=mt(128,128);m.fillStyle="#9C4B3B",m.fillRect(0,0,128,128),m.strokeStyle="rgba(242, 224, 198, 0.45)",m.lineWidth=2;for(let O=8;O<128;O+=16)for(let U=0;U<128;U+=16)m.beginPath(),m.moveTo(U,O),m.lineTo(U+8,O+6),m.lineTo(U+16,O),m.stroke();return Tt(m,128,128,i,.08),wt(te,2,2)})(),xe=(()=>{const[te,m]=mt(128,160);m.fillStyle="#5C3D24",m.fillRect(0,0,128,160),m.fillStyle="#F2E8D2",m.fillRect(14,14,100,132),m.strokeStyle="#9B8768",m.lineWidth=2,m.strokeRect(20,20,88,120),m.strokeStyle="#4B633C",m.lineWidth=2.5,m.beginPath(),m.moveTo(64,132),m.quadraticCurveTo(56,86,66,38),m.stroke(),m.fillStyle="#658050";for(const[O,U,$]of[[50,102,-.6],[76,94,.6],[48,72,-.5],[78,66,.5]])m.save(),m.translate(O,U),m.rotate($),m.beginPath(),m.ellipse(0,0,12,5,0,0,Math.PI*2),m.fill(),m.restore();m.fillStyle="#C4503B";for(const[O,U]of[[66,38],[54,48],[76,50],[62,58]])m.beginPath(),m.arc(O,U,6,0,Math.PI*2),m.fill();return Tt(m,128,160,i,.08),wt(te,1,1,!0)})(),qe=(()=>{const[te,m]=mt(256,256);m.fillStyle="#6E695E",m.fillRect(0,0,256,256);for(let O=0;O<8;O++){const U=O*32,$=O%2*20;for(let R=-1;R<7;R++){const Se=R*42+$,ge=110+Math.floor(i()*44);m.fillStyle=`rgb(${ge}, ${ge-4}, ${ge-10})`,m.beginPath(),m.roundRect(Se+2,U+2,38,28,6),m.fill(),m.strokeStyle="rgba(42, 36, 28, 0.55)",m.lineWidth=2,m.stroke(),i()>.65&&(m.fillStyle="rgba(92, 118, 62, 0.45)",m.beginPath(),m.arc(Se+12+i()*18,U+24,6+i()*6,0,Math.PI*2),m.fill())}}return Tt(m,256,256,i,.1),wt(te,2,1)})(),Fe=(()=>{const[te,m]=mt(64,64),O=m.createLinearGradient(0,0,0,64);O.addColorStop(0,"rgba(30, 18, 8, 0.42)"),O.addColorStop(.5,"rgba(30, 18, 8, 0.14)"),O.addColorStop(1,"rgba(30, 18, 8, 0)"),m.fillStyle=O,m.fillRect(0,0,64,64);const U=new Hs(te);return U.colorSpace=It,U})(),rt=(()=>{const[te,m]=mt(128,128),O=m.createRadialGradient(64,64,2,64,64,60);O.addColorStop(0,"rgba(255, 240, 195, 0.95)"),O.addColorStop(.35,"rgba(255, 192, 92, 0.45)"),O.addColorStop(1,"rgba(255, 160, 60, 0)"),m.fillStyle=O,m.fillRect(0,0,128,128);const U=new Hs(te);return U.colorSpace=It,U})();return{faluRed:e,wornPlaster:t,cleanPlaster:n,dustyFloor:s,allmogeCupboard:r,bookshelfTex:o,kitchenWallpaper:a,bedroomWallpaper:l,workshopWall:c,entryWallpaper:u,pineFloor:h,summerTerrain:x,winterTerrain:g,stoneFoundation:f,ragRug:v,woodFurniture:S,darkWood:y,quilt:I,curtainCheck:L,birchBark:P,birchFoliage:N,snowFoliage:A,spruceFoliage:M,snowSpruce:F,castIron:j,roofShingle:K,snowRoof:re,cardboard:oe,cottageArt:se,contactShadow:de,allmogePanel:Q,workbenchTop:Pe,castIronRelief:Ve,radioFront:je,hallChestBlue:ye,braidedRug:et,knittedThrow:V,botanicalPrint:xe,mossyStone:qe,aoStrip:Fe,glowHalo:rt}}class Uo{constructor(e,t,n,s,r,o=.52){Je(this,"group",new $e);Je(this,"mesh");Je(this,"material");Je(this,"shadowMesh");Je(this,"shadowMat");Je(this,"textures",new Map);Je(this,"currentKey","");Je(this,"frame",0);Je(this,"accum",0);Je(this,"flipX",!1);Je(this,"playbackRate",1);Je(this,"craftOnTop",!1);Je(this,"currentTint",new De(16777215));for(const[u,h]of Object.entries(t)){const d=e.load(h.url);d.colorSpace=It,d.wrapS=ti,d.wrapT=ti,d.minFilter=rn,d.magFilter=rn,d.generateMipmaps=!1;const p=.5/(h.frames*256);d.repeat.set(1/h.frames-p*2,1),d.offset.set(p,0),this.textures.set(u,{tex:d,def:h})}const a=new xn(s,s);a.translate(0,s*.43,0);const l=this.textures.get(n);this.currentKey=n,this.material=new yt({map:l.tex,color:16777215,alphaTest:.35,transparent:!0,depthWrite:!0,side:En}),this.mesh=new Ce(a,this.material),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.group.add(this.mesh);const c=new xn(o*2,o*1.38);c.rotateX(-Math.PI/2),this.shadowMat=new yt({map:r,transparent:!0,depthWrite:!1,opacity:.82,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.shadowMesh=new Ce(c,this.shadowMat),this.shadowMesh.position.y=.014,this.group.add(this.shadowMesh)}setPlaybackRate(e){this.playbackRate=e}getAnim(){return this.currentKey}getFrame(){return this.frame}setAnim(e){if(this.currentKey===e)return;const t=this.textures.get(e);t&&(this.currentKey=e,this.frame=0,this.accum=0,this.material.map=t.tex,this.applyUV())}setCraftOnTop(e){this.craftOnTop!==e&&(this.craftOnTop=e,e?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!0,this.mesh.renderOrder=15):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setDrawOnTop(e){this.material.depthTest===!e&&this.mesh.renderOrder===(e?6:0)||(this.material.depthTest=!e,this.mesh.renderOrder=e?6:0)}setFlipX(e){this.flipX!==e&&(this.flipX=e,this.mesh.scale.x=e?-1:1)}setLighting(e,t,n){const s=Math.min(1,n*6);this.currentTint.lerp(e,s),this.material.color.copy(this.currentTint),this.shadowMat.opacity+=(t-this.shadowMat.opacity)*s}applyUV(){const e=this.textures.get(this.currentKey);if(!e)return;const t=e.def.frames,n=.5/(t*256);e.tex.repeat.set(1/t-n*2,1),e.tex.offset.set(this.frame/t+n,0)}update(e,t){const n=this.textures.get(this.currentKey);if(n){this.accum+=e*this.playbackRate;const s=1/n.def.fps;this.accum>=s&&(this.accum%=s,!(n.def.loop!==!1)&&this.frame>=n.def.frames-1?this.frame=n.def.frames-1:(this.frame=(this.frame+1)%n.def.frames,this.applyUV()))}this.mesh.quaternion.copy(t.quaternion)}}function Jd(i,e){i.setCraftOnTop(e)}const xM={craft_wood:{url:"./sprites/player-craft-wood-strip.webp",frames:4,fps:6.2},craft_electronics:{url:"./sprites/player-craft-electronics-strip.webp",frames:4,fps:5},craft_textile:{url:"./sprites/player-craft-textile-strip.webp",frames:4,fps:5.2},craft_items:{url:"./sprites/player-craft-items-strip.webp",frames:4,fps:5.4}};function Qd(i,e){if(e===gm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===uh||e===Wf){let t=i.getIndex();if(t===null){const o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===uh)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}class vM extends Xr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new TM(t)}),this.register(function(t){return new wM(t)}),this.register(function(t){return new NM(t)}),this.register(function(t){return new UM(t)}),this.register(function(t){return new FM(t)}),this.register(function(t){return new AM(t)}),this.register(function(t){return new RM(t)}),this.register(function(t){return new CM(t)}),this.register(function(t){return new PM(t)}),this.register(function(t){return new bM(t)}),this.register(function(t){return new LM(t)}),this.register(function(t){return new EM(t)}),this.register(function(t){return new DM(t)}),this.register(function(t){return new IM(t)}),this.register(function(t){return new MM(t)}),this.register(function(t){return new OM(t)}),this.register(function(t){return new BM(t)})}load(e,t,n,s){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=Mo.extractUrlBase(e);o=Mo.resolveURL(c,this.path)}else o=Mo.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new xp(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Ap){try{o[Mt.KHR_BINARY_GLTF]=new kM(e)}catch(h){s&&s(h);return}r=JSON.parse(o[Mt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new JM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Mt.KHR_MATERIALS_UNLIT:o[h]=new SM;break;case Mt.KHR_DRACO_MESH_COMPRESSION:o[h]=new zM(r,this.dracoLoader);break;case Mt.KHR_TEXTURE_TRANSFORM:o[h]=new HM;break;case Mt.KHR_MESH_QUANTIZATION:o[h]=new GM;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function yM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}const Mt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class MM{constructor(e){this.parser=e,this.name=Mt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new De(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Fn);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Mp(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new yp(u),c.distance=h;break;case"spot":c=new v_(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Bi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class SM{constructor(){this.name=Mt.KHR_MATERIALS_UNLIT}getMaterialType(){return yt}extendParams(e,t,n){const s=[];e.color=new De(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Fn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,It))}return Promise.all(s)}}class bM{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class TM{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ue(a,a)}return Promise.all(r)}}class wM{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ei}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class EM{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class AM{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Fn)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,It)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class RM{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class CM{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(a[0],a[1],a[2],Fn),Promise.all(r)}}class PM{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ei}extendMaterialParams(e,t){const s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class LM{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(a[0],a[1],a[2],Fn),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,It)),Promise.all(r)}}class IM{constructor(e){this.parser=e,this.name=Mt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class DM{constructor(e){this.parser=e,this.name=Mt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ei}extendMaterialParams(e,t){const n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();const r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class NM{constructor(e){this.parser=e,this.name=Mt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class UM{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class FM{constructor(e){this.parser=e,this.name=Mt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=s.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class OM{constructor(e){this.name=Mt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=s.byteOffset||0,c=s.byteLength||0,u=s.count,h=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){const p=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(p),u,h,d,s.mode,s.filter),p})})}else return null}}class BM{constructor(e){this.name=Mt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Jn.TRIANGLES&&c.mode!==Jn.TRIANGLE_STRIP&&c.mode!==Jn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,p=[];for(const _ of h){const x=new ft,g=new D,f=new vs,v=new D(1,1,1),S=new Mg(_.geometry,_.material,d);for(let y=0;y<d;y++)l.TRANSLATION&&g.fromBufferAttribute(l.TRANSLATION,y),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,y),l.SCALE&&v.fromBufferAttribute(l.SCALE,y),S.setMatrixAt(y,x.compose(g,f,v));for(const y in l)if(y==="_COLOR_0"){const I=l[y];S.instanceColor=new ph(I.array,I.itemSize,I.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&_.geometry.setAttribute(y,l[y]);qt.prototype.copy.call(S,_),this.parser.assignFinalMaterial(S),p.push(S)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}}const Ap="glTF",co=12,ef={JSON:1313821514,BIN:5130562};class kM{constructor(e){this.name=Mt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,co),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ap)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-co,r=new DataView(e,co);let o=0;for(;o<s;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===ef.JSON){const c=new Uint8Array(e,co+o,a);this.content=n.decode(c)}else if(l===ef.BIN){const c=co+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class zM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Mt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const u in o){const h=yh[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=yh[u]||u.toLowerCase();if(o[u]!==void 0){const d=n.accessors[e.attributes[u]],p=Rr[d.componentType];c[h]=p.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){s.decodeDracoFile(u,function(p){for(const _ in p.attributes){const x=p.attributes[_],g=l[_];g!==void 0&&(x.normalized=g)}h(p)},a,c,Fn,d)})})}}class HM{constructor(){this.name=Mt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class GM{constructor(){this.name=Mt.KHR_MESH_QUANTIZATION}}class Rp extends zo{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=s-t,h=(n-t)/u,d=h*h,p=d*h,_=e*c,x=_-c,g=-2*p+3*d,f=p-d,v=1-g,S=f-d+h;for(let y=0;y!==a;y++){const I=o[x+y+a],L=o[x+y+l]*u,P=o[_+y+a],N=o[_+y]*u;r[y]=v*I+S*L+g*P+f*N}return r}}const VM=new vs;class WM extends Rp{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return VM.fromArray(r).normalize().toArray(r),r}}const Jn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Rr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},tf={9728:vn,9729:rn,9984:Nf,9985:Fa,9986:uo,9987:Wi},nf={33071:ti,33648:Ka,10497:Si},lc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},yh={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},XM={CUBICSPLINE:void 0,LINEAR:Ro,STEP:Ao},cc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function YM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Hi({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Zi})),i.DefaultMaterial}function Ds(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Bi(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function qM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(n){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(d)}if(s){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(d)}if(r){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],d=c[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function KM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ZM(i){let e;const t=i.extensions&&i.extensions[Mt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+hc(t.attributes):e=i.indices+":"+hc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+hc(i.targets[n]);return e}function hc(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Mh(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function jM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const $M=new ft;class JM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new yM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new vp(this.options.manager):this.textureLoader=new S_(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new xp(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ds(r,a,s),Bi(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,u]of o.children.entries())r(u,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Mt.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,o){n.load(Mo.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const o=lc[s.type],a=Rr[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new fn(c,o,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=lc[s.type],c=Rr[s.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,_=s.normalized===!0;let x,g;if(p&&p!==h){const f=Math.floor(d/p),v="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+f+":"+s.count;let S=t.cache.get(v);S||(x=new c(a,f*p,s.count*p/u),S=new Qf(x,p/u),t.cache.add(v,S)),g=new Po(S,l,d%p/u,_)}else a===null?x=new c(s.count*l):x=new c(a,d,s.count*l),g=new fn(x,l,_);if(s.sparse!==void 0){const f=lc.SCALAR,v=Rr[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,I=new v(o[1],S,s.sparse.count*f),L=new c(o[2],y,s.sparse.count*l);a!==null&&(g=new fn(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let P=0,N=I.length;P<N;P++){const A=I[P];if(g.setX(A,L[P*l]),l>=2&&g.setY(A,L[P*l+1]),l>=3&&g.setZ(A,L[P*l+2]),l>=4&&g.setW(A,L[P*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=_}return g})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return u.magFilter=tf[d.magFilter]||rn,u.minFilter=tf[d.minFilter]||Wi,u.wrapS=nf[d.wrapS]||Si,u.wrapT=nf[d.wrapT]||Si,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==vn&&u.minFilter!==rn,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=s.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;const d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(h){return new Promise(function(d,p){let _=d;t.isImageBitmapLoader===!0&&(_=function(x){const g=new on(x);g.needsUpdate=!0,d(g)}),t.load(Mo.resolveURL(h,r.path),_,void 0,p)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Bi(h,o),h.userData.mimeType=o.mimeType||jM(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Mt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Mt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[Mt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new Lo,ii.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new ll,ii.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Hi}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[Mt.KHR_MATERIALS_UNLIT]){const h=s[Mt.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new De(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Fn),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,It)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=En);const u=r.alphaMode||cc.OPAQUE;if(u===cc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===cc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==yt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ue(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==yt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==yt){const h=r.emissiveFactor;a.emissive=new De().setRGB(h[0],h[1],h[2],Fn)}return r.emissiveTexture!==void 0&&o!==yt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,It)),Promise.all(c).then(function(){const h=new o(a);return r.name&&(h.name=r.name),Bi(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ds(s,h,r),h})}createUniqueName(e){const t=Gt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Mt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return sf(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],u=ZM(c),h=s[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[Mt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=sf(new Jt,c,t),s[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const u=o[l].material===void 0?YM(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let p=0,_=u.length;p<_;p++){const x=u[p],g=o[p];let f;const v=c[p];if(g.mode===Jn.TRIANGLES||g.mode===Jn.TRIANGLE_STRIP||g.mode===Jn.TRIANGLE_FAN||g.mode===void 0)f=r.isSkinnedMesh===!0?new fh(x,v):new Ce(x,v),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),g.mode===Jn.TRIANGLE_STRIP?f.geometry=Qd(f.geometry,Wf):g.mode===Jn.TRIANGLE_FAN&&(f.geometry=Qd(f.geometry,uh));else if(g.mode===Jn.LINES)f=new np(x,v);else if(g.mode===Jn.LINE_STRIP)f=new Kh(x,v);else if(g.mode===Jn.LINE_LOOP)f=new ip(x,v);else if(g.mode===Jn.POINTS)f=new Qa(x,v);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(f.geometry.morphAttributes).length>0&&KM(f,r),f.name=t.createUniqueName(r.name||"mesh_"+e),Bi(f,r),g.extensions&&Ds(s,f,g),t.assignFinalMaterial(f),h.push(f)}for(let p=0,_=h.length;p<_;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&Ds(s,h[0],r),h[0];const d=new $e;r.extensions&&Ds(s,d,r),t.associations.set(d,{meshes:e});for(let p=0,_=h.length;p<_;p++)d.add(h[p]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Nn(zi.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new eu(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Bi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),o=s,a=[],l=[];for(let c=0,u=o.length;c<u;c++){const h=o[c];if(h){a.push(h);const d=new ft;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new al(a,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=s.channels.length;h<d;h++){const p=s.channels[h],_=s.samplers[p.sampler],x=p.target,g=x.node,f=s.parameters!==void 0?s.parameters[_.input]:_.input,v=s.parameters!==void 0?s.parameters[_.output]:_.output;x.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",v)),c.push(_),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const d=h[0],p=h[1],_=h[2],x=h[3],g=h[4],f=[];for(let v=0,S=d.length;v<S;v++){const y=d[v],I=p[v],L=_[v],P=x[v],N=g[v];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const A=n._createAnimationTracks(y,I,L,P,N);if(A)for(let M=0;M<A.length;M++)f.push(A[M])}return new h_(r,void 0,f)})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(d,$M)});for(let p=0,_=h.length;p<_;p++)u.add(h[p]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new un:c.length>1?u=new $e:c.length===1?u=c[0]:u=new qt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Bi(u,r),r.extensions&&Ds(n,u,r),r.matrix!==void 0){const h=new ft;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new $e;n.name&&(r.name=s.createUniqueName(n.name)),Bi(r,n),n.extensions&&Ds(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);const c=u=>{const h=new Map;for(const[d,p]of s.associations)(d instanceof ii||d instanceof on)&&h.set(d,p);return u.traverse(d=>{const p=s.associations.get(d);p!=null&&h.set(d,p)}),h};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const o=[],a=e.name?e.name:e.uuid,l=[];ls[r.path]===ls.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ls[r.path]){case ls.weights:c=Or;break;case ls.rotation:c=Br;break;case ls.translation:case ls.scale:c=kr;break;default:switch(n.itemSize){case 1:c=Or;break;case 2:case 3:default:c=kr;break}break}const u=s.interpolation!==void 0?XM[s.interpolation]:Ro,h=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){const _=new c(l[d]+"."+ls[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Mh(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof Br?WM:Rp;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function QM(i,e,t){const n=e.attributes,s=new Ji;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new D(l[0],l[1],l[2]),new D(c[0],c[1],c[2])),a.normalized){const u=Mh(Rr[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new D,l=new D;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],p=d.min,_=d.max;if(p!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(_[2]))),d.normalized){const x=Mh(Rr[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;const o=new Ti;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function sf(i,e,t){const n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(const o in n){const a=yh[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){const o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Ct.workingColorSpace!==Fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ct.workingColorSpace}" not supported.`),Bi(i,e),QM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?qM(i,e.targets,t):i})}const e2=new vM,rf=new Map;let uc=null,Pa=null;function Cp(){if(uc)return uc;const i=new Uint8Array([172,150,132,255,228,220,208,255,255,252,244,255]),e=new Yh(i,3,1,qn);return e.minFilter=vn,e.magFilter=vn,e.generateMipmaps=!1,e.needsUpdate=!0,uc=e,e}function t2(){return Pa||(Pa=new yt({color:2825234,side:Un}),Pa)}function n2(i){if(!i||!i.image)return i;try{const e=i.image,t=e.width||1024,n=e.height||1024,s=document.createElement("canvas");s.width=t,s.height=n;const r=s.getContext("2d");if(!r)return i;r.filter="contrast(1.11) saturate(1.24) brightness(1.06)",r.drawImage(e,0,0,t,n);const o=new Hs(s);return o.colorSpace=It,o.flipY=i.flipY,o.wrapS=i.wrapS,o.wrapT=i.wrapT,o.needsUpdate=!0,o}catch{return i.colorSpace=It,i}}const Wa=0,Sh=1,bh=2,Th=3,Pp=4,Lp=5,Ip=6,Dp=7,Np=8,Up=9,Fp=10,Op=11,Bp=12,kp=13,zp=14,i2=15,wh=1.64,ps=.58,of=.77,La=.95,af=1.09,s2=1.16,So=.19,yr=1.03,r2=.33,lf=.82,o2=.47,a2=.62,cf=.125,Ia=.56,Mr=.3,tl=.08;function Wn(i,e,t){const n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)}function kn(i,e){const t=i.length,s=(e%1+1)%1*t,r=Math.floor(s)%t,o=s-Math.floor(s),a=(r-1+t)%t,l=(r+1)%t,c=(r+2)%t,u=i[a],h=i[r],d=i[l],p=i[c],_=o*o,x=_*o;return .5*(2*h+(-u+d)*o+(2*u-5*h+4*d-p)*_+(-u+3*h-3*d+p)*x)}const l2=[-.014,-.042,-.004,.022,-.014,-.042,-.004,.022],c2=[.008,.022,.028,.012,-.008,-.022,-.028,-.012],h2=[.14,.09,0,-.09,-.14,-.09,0,.09],u2=[.02,.05,.06,.02,-.02,-.05,-.06,-.02],hf=[-.44,-.24,.02,.28,.36,.16,-.14,-.48],uf=[.08,.26,.08,.12,.38,.76,.8,.2],df=[-.14,-.02,-.08,.22,.34,.18,-.04,-.12],ff=[.34,.22,-.02,-.28,-.4,-.24,.04,.26],pf=[-.14,-.16,-.26,-.44,-.56,-.42,-.24,-.14];function d2(){const i=new un;i.name="root";const e=new un;e.name="hips",e.position.set(0,ps,0),i.add(e);const t=new un;t.name="spine",t.position.set(0,of-ps,0),e.add(t);const n=new un;n.name="chest",n.position.set(0,La-of,0),t.add(n);const s=new un;s.name="neck",s.position.set(0,af-La,0),n.add(s);const r=new un;r.name="head",r.position.set(0,s2-af,0),s.add(r);const o=new un;o.name="upperArmL",o.rotation.order="XZY",o.position.set(So,yr-La,-.01),n.add(o);const a=new un;a.name="lowerArmL",a.position.set(r2-So,lf-yr,0),o.add(a);const l=new un;l.name="upperArmR",l.rotation.order="XZY",l.position.set(-So,yr-La,-.01),n.add(l);const c=new un;c.name="lowerArmR",c.position.set(-.14,lf-yr,0),l.add(c);const u=new un;u.name="thighL",u.position.set(cf,Ia-ps,0),e.add(u);const h=new un;h.name="shinL",h.position.set(0,Mr-Ia,0),u.add(h);const d=new un;d.name="footL",d.position.set(0,tl-Mr,0),h.add(d);const p=new un;p.name="thighR",p.position.set(-cf,Ia-ps,0),e.add(p);const _=new un;_.name="shinR",_.position.set(0,Mr-Ia,0),p.add(_);const x=new un;x.name="footR",x.position.set(0,tl-Mr,0),_.add(x);const g=[];g[Wa]=e,g[Sh]=t,g[bh]=n,g[Th]=s,g[Pp]=r,g[Lp]=o,g[Ip]=a,g[Dp]=l,g[Np]=c,g[Up]=u,g[Fp]=h,g[Op]=d,g[Bp]=p,g[kp]=_,g[zp]=x,g[i2]=i,i.updateMatrixWorld(!0);const f=new al(g);return{root:i,bones:g,skeleton:f,hips:e,spine:t,chest:n,neck:s,head:r,upperArmL:o,lowerArmL:a,upperArmR:l,lowerArmR:c,thighL:u,shinL:h,footL:d,thighR:p,shinR:_,footR:x}}function f2(i,e,t,n){const s=[],r=(h,d)=>{d>1e-4&&s.push([h,d])},o=Math.abs(i),a=i>=0;let l=0;if(e>=.55&&e<=1.12){const h=e<=.84?.255:.255-(e-.84)/.28*.085,d=Wn(h-.025,h+.045,o),p=1-Wn(1.06,1.12,e),_=Wn(.55,.59,e);l=d*p*_}if(l>.001){const h=o2-So,d=a2-yr,p=h*h+d*d,_=Math.max(0,Math.min(1,((o-So)*h+(e-yr)*d)/p)),x=Wn(.42,.58,_),g=a?Lp:Dp,f=a?Ip:Np;r(g,l*(1-x)),r(f,l*x)}const c=1-l;if(c>.001)if(e<.6){const h=Wn(.46,.6,e),d=(1-Wn(.01,.055,o))*Wn(.38,.48,e),p=Math.min(1,h+d*(1-h)),_=1-p;if(r(Wa,c*p),_>.001){const x=a?Up:Bp,g=a?Fp:kp,f=a?Op:zp,v=1-Wn(Mr-.05,Mr+.05,e),S=1-Wn(tl-.03,tl+.05,e);r(x,c*_*(1-v)),r(g,c*_*v*(1-S)),r(f,c*_*v*S)}}else if(e<.79){const h=Wn(.6,.79,e);r(Wa,c*(1-h)),r(Sh,c*h)}else if(e<1.05){const h=Wn(.79,.96,e);r(Sh,c*(1-h)),r(bh,c*h)}else if(e<1.15){const h=Wn(1.05,1.15,e);r(bh,c*(1-h)),r(Th,c*h)}else{const h=Wn(1.13,1.21,e);r(Th,c*(1-h)),r(Pp,c*h)}s.sort((h,d)=>d[1]-h[1]);let u=0;for(let h=0;h<4;h++)h<s.length?(t[h]=s[h][0],n[h]=s[h][1],u+=s[h][1]):(t[h]=0,n[h]=0);if(u>0)for(let h=0;h<4;h++)n[h]/=u;else t[0]=Wa,n[0]=1}function p2(i){let e=rf.get(i);return e||(e=new Promise((t,n)=>{e2.load(i,s=>{const r=s.scene;r.updateMatrixWorld(!0);let o=null;if(r.traverse(M=>{!o&&M instanceof Ce&&(o=M)}),!o){n(new Error("No mesh in GLB: "+i));return}const a=o,l=a.geometry.clone();l.applyMatrix4(a.matrixWorld),l.computeBoundingBox();const c=l.boundingBox,u=new D,h=new D;c.getSize(u),c.getCenter(h);const d=wh/Math.max(u.y,.001),p=l.attributes.position,_=p.count,x=new Uint16Array(_*4),g=new Float32Array(_*4),f=[0,0,0,0],v=[0,0,0,0];for(let M=0;M<_;M++){const F=(p.getX(M)-h.x)*d,j=(p.getY(M)-c.min.y)*d,K=(p.getZ(M)-h.z)*d;p.setXYZ(M,F,j,K),f2(F,j,f,v),x[M*4]=f[0],x[M*4+1]=f[1],x[M*4+2]=f[2],x[M*4+3]=f[3],g[M*4]=v[0],g[M*4+1]=v[1],g[M*4+2]=v[2],g[M*4+3]=v[3]}p.needsUpdate=!0,l.computeVertexNormals(),l.setAttribute("skinIndex",new Vh(x,4)),l.setAttribute("skinWeight",new Ut(g,4)),l.computeBoundingBox(),l.computeBoundingSphere();const S=l.clone(),y=S.attributes.position,I=S.attributes.normal,L=.0085;for(let M=0;M<y.count;M++)y.setXYZ(M,y.getX(M)+I.getX(M)*L,y.getY(M)+I.getY(M)*L,y.getZ(M)+I.getZ(M)*L);y.needsUpdate=!0;const P=Array.isArray(a.material)?a.material[0]:a.material,N=(P==null?void 0:P.map)??null,A=n2(N);t({geometry:l,outlineGeometry:S,map:A})},void 0,s=>n(s))}),rf.set(i,e)),e}function m2(i,e){return Math.atan2(Math.sin(i-e),Math.cos(i-e))}function dn(i,e,t){return i+(e-i)*t}function Le(i,e,t,n,s){i.rotation.x=dn(i.rotation.x,e,s),i.rotation.y=dn(i.rotation.y,t,s),i.rotation.z=dn(i.rotation.z,n,s)}function g2(){const i=new ys(.32,.24,.26),e=new mp({color:13208914,gradientMap:Cp()}),t=new Ce(i,e);return t.castShadow=!0,t.receiveShadow=!0,t}class Hp{constructor(e){Je(this,"group",new $e);Je(this,"yawPivot",new $e);Je(this,"modelHolder",new $e);Je(this,"shadowMesh");Je(this,"shadowMat");Je(this,"currentTint",new De(16777215));Je(this,"rig",null);Je(this,"toonMat",null);Je(this,"carryCrate",null);Je(this,"currentAnim","idle");Je(this,"playbackRate",1);Je(this,"targetYaw",0);Je(this,"currentYaw",0);Je(this,"animTime",0);Je(this,"gaitPhase",0);Je(this,"loaded",!1);Je(this,"scaleRatio");Je(this,"isSeatRig");const t=e.shadowRadius??.5,n=e.targetHeight??wh;this.scaleRatio=n/wh,this.isSeatRig=e.isSeatRig??!1,this.group.add(this.yawPivot),this.modelHolder.rotation.y=e.frontYawOffset??0,this.yawPivot.add(this.modelHolder);const s=new xn(t*2,t*1.38);s.rotateX(-Math.PI/2),this.shadowMat=new yt({map:e.shadowTex,transparent:!0,depthWrite:!1,opacity:this.isSeatRig?0:.78,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.shadowMesh=new Ce(s,this.shadowMat),this.shadowMesh.position.y=.014,this.shadowMesh.visible=!this.isSeatRig,this.group.add(this.shadowMesh),p2(e.modelUrl).then(r=>{const o=d2();this.rig=o;const a=new mp({map:r.map??void 0,color:16777215,gradientMap:Cp(),emissive:new De(16773596),emissiveMap:r.map??void 0,emissiveIntensity:.18});a.color.copy(this.currentTint),this.toonMat=a;const l=new fh(r.geometry,a);l.castShadow=!0,l.receiveShadow=!0,l.frustumCulled=!1,l.add(o.root),l.bind(o.skeleton);const c=new fh(r.outlineGeometry,t2());c.castShadow=!1,c.receiveShadow=!1,c.frustumCulled=!1,c.bind(o.skeleton);const u=g2();u.position.set(0,-.14,.3),u.visible=!1,o.chest.add(u),this.carryCrate=u;const h=new $e;h.scale.setScalar(this.scaleRatio),h.add(l),h.add(c),this.modelHolder.add(h),this.applyPose(1),this.loaded=!0}).catch(r=>{console.error("[StorybookGLBCharacter] Failed to load GLB:",e.modelUrl,r)})}isLoaded(){return this.loaded}getYaw(){return this.currentYaw}setAnim(e){this.currentAnim!==e&&(this.currentAnim=e,e==="place_box"&&(this.animTime=0))}getAnim(){return this.currentAnim}getFrame(){return Math.floor(this.animTime*6)%8}setPlaybackRate(e){this.playbackRate=e}setFlipX(e){}setFacingAngle(e,t=!1){this.targetYaw=e,t&&(this.currentYaw=e,this.yawPivot.rotation.y=e)}setCraftOnTop(e){}setDrawOnTop(e){}setLighting(e,t,n){const s=Math.min(1,n*6),r=new De(Math.min(1.08,.54+e.r*.54),Math.min(1.06,.52+e.g*.54),Math.min(1.02,.48+e.b*.52));this.currentTint.lerp(r,s),this.toonMat&&this.toonMat.color.copy(this.currentTint),this.isSeatRig||(this.shadowMat.opacity+=(t-this.shadowMat.opacity)*s)}applyPose(e){const t=this.rig;if(!t)return;const n=this.currentAnim,s=this.animTime,r=-.45,o=.45;if(this.carryCrate&&(this.carryCrate.visible=n==="carry_box"||n==="place_box"),n==="walk"||n==="carry"||n==="carry_slow"||n==="carry_box"){const a=this.gaitPhase,l=(a+.5)%1,c=n==="carry_slow"?.78:1,u=ps+kn(l2,a)*c,h=kn(c2,a)*c,d=kn(h2,a)*c,p=kn(u2,a)*c;t.hips.position.x=dn(t.hips.position.x,h,e),t.hips.position.y=dn(t.hips.position.y,u,e),t.hips.position.z=dn(t.hips.position.z,0,e),Le(t.hips,.02,d,p,e),Le(t.spine,.045,-d*.55,-p*.5,e),Le(t.chest,.03,-d*.85,-p*.6,e),Le(t.neck,-.025,d*.25,p*.2,e),Le(t.head,-.03,d*.35,p*.2,e),Le(t.thighL,kn(hf,a)*c,0,0,e),Le(t.shinL,kn(uf,a)*c,0,0,e),Le(t.footL,kn(df,a)*c,0,0,e),Le(t.thighR,kn(hf,l)*c,0,0,e),Le(t.shinR,kn(uf,l)*c,0,0,e),Le(t.footR,kn(df,l)*c,0,0,e),n==="carry_box"||n==="carry"||n==="carry_slow"?(Le(t.upperArmL,-.68,.18,r+.06,e),Le(t.lowerArmL,-.52,.14,0,e),Le(t.upperArmR,-.68,-.18,o-.06,e),Le(t.lowerArmR,-.52,-.14,0,e)):(Le(t.upperArmL,kn(ff,a)*c,0,r,e),Le(t.lowerArmL,kn(pf,a)*c,0,0,e),Le(t.upperArmR,kn(ff,l)*c,0,o,e),Le(t.lowerArmR,kn(pf,l)*c,0,0,e))}else if(n==="eat"){t.hips.position.x=dn(t.hips.position.x,0,e),t.hips.position.y=dn(t.hips.position.y,.44,e),t.hips.position.z=dn(t.hips.position.z,.02,e),Le(t.hips,0,0,0,e),Le(t.spine,.07,0,0,e),Le(t.chest,.04,0,0,e),Le(t.neck,.04,0,0,e),Le(t.head,.07+Math.sin(s*3.8)*.04,0,0,e),Le(t.thighL,-1.38,.08,0,e),Le(t.shinL,1.38,0,0,e),Le(t.footL,0,0,0,e),Le(t.thighR,-1.38,-.08,0,e),Le(t.shinR,1.38,0,0,e),Le(t.footR,0,0,0,e);const a=.5+.5*Math.sin(s*3.8);Le(t.upperArmL,-.55,.12,r+.05,e),Le(t.lowerArmL,-.48,.15,0,e),Le(t.upperArmR,-.72-a*.36,-.22,o-.1,e),Le(t.lowerArmR,-.6-a*.46,-.18,0,e)}else if(n==="craft"||n==="craft_wood"||n==="craft_electronics"||n==="craft_textile"||n==="craft_items"||n==="chop"||n==="cook"||n==="radio"){const l=Math.sin(s*(n==="chop"?10.5:7.8));t.hips.position.x=dn(t.hips.position.x,0,e),t.hips.position.y=dn(t.hips.position.y,ps,e),t.hips.position.z=dn(t.hips.position.z,0,e),Le(t.hips,0,0,0,e),Le(t.spine,.1,0,0,e),Le(t.chest,0,-.08+l*.06,0,e),Le(t.neck,.06,0,0,e),Le(t.head,.08,0,0,e),Le(t.upperArmL,-.55,.14,r+.05,e),Le(t.lowerArmL,-.48,.1,0,e),Le(t.upperArmR,-.72+l*.42,-.14,o-.05,e),Le(t.lowerArmR,-.55+l*.35,-.1,0,e),Le(t.thighL,-.06,0,0,e),Le(t.shinL,.08,0,0,e),Le(t.footL,-.02,0,0,e),Le(t.thighR,.06,0,0,e),Le(t.shinR,.04,0,0,e),Le(t.footR,0,0,0,e)}else if(n==="place_box"){const a=Math.min(1,s*2.4);t.hips.position.x=dn(t.hips.position.x,0,e),t.hips.position.y=dn(t.hips.position.y,ps-a*.06,e),t.hips.position.z=dn(t.hips.position.z,0,e),Le(t.hips,0,0,0,e),Le(t.spine,.18*a,0,0,e),Le(t.chest,.04*a,0,0,e),Le(t.neck,0,0,0,e),Le(t.head,.06*a,0,0,e),Le(t.upperArmL,-.65-a*.25,.18,r+.06,e),Le(t.lowerArmL,-.45,.12,0,e),Le(t.upperArmR,-.65-a*.25,-.18,o-.06,e),Le(t.lowerArmR,-.45,-.12,0,e),Le(t.thighL,-.14*a,0,0,e),Le(t.shinL,.22*a,0,0,e),Le(t.footL,-.08*a,0,0,e),Le(t.thighR,-.14*a,0,0,e),Le(t.shinR,.22*a,0,0,e),Le(t.footR,-.08*a,0,0,e)}else{const a=Math.sin(s*2.1),l=Math.sin(s*1.05);t.hips.position.x=dn(t.hips.position.x,l*.008,e),t.hips.position.y=dn(t.hips.position.y,ps+a*.007,e),t.hips.position.z=dn(t.hips.position.z,0,e),Le(t.hips,0,0,l*.015,e),Le(t.spine,.02+a*.014,0,-l*.01,e),Le(t.chest,0,0,-l*.012,e),Le(t.neck,0,Math.sin(s*.75)*.03,0,e),Le(t.head,a*.02,Math.sin(s*.75)*.04,0,e),Le(t.upperArmL,-.04+l*.02,0,r-a*.018,e),Le(t.lowerArmL,-.16,0,0,e),Le(t.upperArmR,-.04-l*.02,0,o+a*.018,e),Le(t.lowerArmR,-.16,0,0,e),Le(t.thighL,-.02,0,0,e),Le(t.shinL,.03,0,0,e),Le(t.footL,0,0,0,e),Le(t.thighR,.02,0,0,e),Le(t.shinR,.02,0,0,e),Le(t.footR,0,0,0,e)}}update(e,t){const n=Math.min(e,.05);if(this.animTime+=n*this.playbackRate,this.currentAnim==="walk"||this.currentAnim==="carry"||this.currentAnim==="carry_slow"||this.currentAnim==="carry_box"){const o=this.currentAnim==="carry_slow"?1.15:1.55;this.gaitPhase=(this.gaitPhase+n*o*this.playbackRate)%1}const s=m2(this.targetYaw,this.currentYaw);this.currentYaw=Math.atan2(Math.sin(this.currentYaw+s*Math.min(1,n*12)),Math.cos(this.currentYaw+s*Math.min(1,n*12))),this.yawPivot.rotation.y=this.currentYaw;const r=Math.min(1,n*14);this.applyPose(r)}}class Gp{constructor(e,t,n="3d"){Je(this,"group",new $e);Je(this,"mode");this.actor3d=e,this.actor2d=t,this.mode=n,this.group.add(e.group),this.group.add(t.group),this.applyModeVisibility()}applyModeVisibility(){this.actor3d.group.visible=this.mode==="3d",this.actor2d.group.visible=this.mode==="2d"}setMode(e){this.mode!==e&&(this.mode=e,this.applyModeVisibility())}getMode(){return this.mode}isGlbLoaded(){return this.actor3d.isLoaded()}getYaw(){return this.actor3d.getYaw()}setAnim(e){this.actor3d.setAnim(e),this.actor2d.setAnim(e)}getAnim(){return this.mode==="3d"?this.actor3d.getAnim():this.actor2d.getAnim()}getFrame(){return this.mode==="3d"?this.actor3d.getFrame():this.actor2d.getFrame()}setPlaybackRate(e){this.actor3d.setPlaybackRate(e),this.actor2d.setPlaybackRate(e)}setFlipX(e){this.actor3d.setFlipX(e),this.actor2d.setFlipX(e)}setFacingAngle(e,t=!1){var n,s;this.actor3d.setFacingAngle(e,t),(s=(n=this.actor2d).setFacingAngle)==null||s.call(n,e,t)}setCraftOnTop(e){this.actor3d.setCraftOnTop(e),this.actor2d.setCraftOnTop(e)}setDrawOnTop(e){this.actor3d.setDrawOnTop(e),this.actor2d.setDrawOnTop(e)}setLighting(e,t,n){this.actor3d.setLighting(e,t,n),this.actor2d.setLighting(e,t,n)}update(e,t){this.mode==="3d"?this.actor3d.update(e,t):this.actor2d.update(e,t)}}const _2=new ll({color:3876632,transparent:!0,opacity:.34});function He(i,e=16777215,t=.92,n=.02){return new Hi({map:i??void 0,color:e,roughness:t,metalness:n})}function B(i,e,t,n,s=0,r=0,o=0,a=!0,l=!0,c=!0){const u=new ys(i,e,t),h=new Ce(u,n);return h.position.set(s,r,o),h.castShadow=l,h.receiveShadow=c,a&&h.add(new np(new cp(u),_2)),h}function he(i,e,t,n,s,r=0,o=0,a=0,l=!0){const c=new Ce(new cl(i,e,t,n),s);return c.position.set(r,o,a),c.castShadow=l,c.receiveShadow=!0,c}function x2(i,e){const t=new $e,n=[],s=[],r=[],o=[],a=[],l=[];let c=null,u=null;const h=[],d=[],p=[],_=[];let x=new Set,g=0,f=0;const v=[];let S=0;function y(T,H=1,w=1){const W=e.load(T);return W.colorSpace=It,W.wrapS=Si,W.wrapT=Si,W.repeat.set(H,w),W.anisotropy=4,W}function I(T,H,w,W,ne,J,_e,we=0){const pe=e.load(H);pe.colorSpace=It,pe.minFilter=rn,pe.magFilter=rn;const X=new Ce(new xn(J,_e),new Hi({map:pe,alphaTest:.25,transparent:!0,roughness:.88,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2}));X.position.set(w,W,ne),X.rotation.y=we,T.add(X)}const L=y("./sprites/rooms/floor-base.webp",2.4,2.4),P=y("./sprites/rooms/floor-upgraded.webp",2.4,2.4),N=y("./sprites/rooms/wall-base.webp",1.4,1),A=y("./sprites/rooms/wall-t1.webp",1.4,1),M=y("./sprites/rooms/wall-kitchen-t2.webp",1.5,1),F=y("./sprites/rooms/wall-bedroom-t2.webp",1.6,1),j=y("./sprites/rooms/wall-workshop-t2.webp",1.5,1),K=y("./sprites/rooms/wall-hall-t2.webp",1.3,1),re=y("./sprites/rooms/wall-exterior-falu.webp",2.2,1),oe=e.load("./sprites/props/trasmatta.webp");oe.colorSpace=It;const se=new Hi({map:oe,alphaTest:.2,transparent:!0,roughness:.95,metalness:0}),de=He(i.summerTerrain,16777215,.96,0),Q=He(i.stoneFoundation,16777215,.95,0),Pe=He(re,16777215,.92,0),Ve=He(null,15722197,.9,0),je=He(i.woodFurniture,14204569,.92,0),ye=He(i.woodFurniture,16777215,.9,.02),et=He(i.woodFurniture,12100488,.94,0),V=He(i.darkWood,16777215,.92,.02),xe=He(i.woodFurniture,10070411,.9,0),qe=He(i.hallChestBlue,16777215,.9,0),Fe=He(i.allmogePanel,16777215,.88,.02),rt=He(i.workbenchTop,16777215,.9,.02),te=He(i.castIronRelief,16777215,.82,.12);He(i.radioFront,16777215,.82,.04);const m=He(i.knittedThrow,16777215,.96,0),O=He(i.botanicalPrint,16777215,.88,0),U=He(i.mossyStone,16777215,.95,0),$=new Hi({map:i.braidedRug,alphaTest:.15,transparent:!0,roughness:.95}),R=new yt({map:i.aoStrip,transparent:!0,depthWrite:!1,opacity:.85});function Se(T,H,w,W,ne,J,_e=.56){const we=new Ce(new xn(ne*2,J*2),new yt({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:_e}));we.rotation.x=-Math.PI/2,we.position.set(H,w+.01,W),T.add(we)}function ge(T,H,w,W,ne,J,_e,we=!1,pe){const X=we?.3:.42,ce=new yt({color:we?13946308:16446955,transparent:!0,opacity:X,depthWrite:!1});for(let ve=0;ve<ne;ve++){const ke=new Ce(new tn(J*(.75+ve*.12),8,6),ce.clone());ke.position.set(H,w,W),T.add(ke),l.push({mesh:ke,baseX:H,baseY:w,baseZ:W,phase:ve*(1/ne),speed:we?.24:.38,maxRise:_e,baseOpacity:X,tag:pe})}}function Qe(T,H,w,W,ne=1.6){const J=new tp(new Xh({map:i.glowHalo,transparent:!0,blending:qa,depthWrite:!1,opacity:0}));J.position.set(H,w,W),J.scale.set(ne,ne,1),T.add(J),v.push(J)}const Ee=He(i.woodFurniture,13806702,.9,0),Ke=He(i.castIron,16777215,.84,.1),Xe=He(i.castIron,9341830,.92,.06),C=He(i.quilt,16777215,.94,0),b=He(i.curtainCheck,16777215,.92,0),Y=He(i.birchBark,16777215,.92,0),ae=He(i.birchFoliage,16777215,.94,0),fe=He(i.spruceFoliage,16777215,.94,0),ie=He(i.roofShingle,16777215,.93,0),Ze=He(null,12086587,.68,.18),be=He(null,9344668,.72,.18),Te=He(null,13212748,.62,.22),ht=He(null,15919576,.94,0),Me=He(null,9209724,.96,0),Be=He(null,7570532,.95,0),it=He(null,11952190,.88,.02),st=He(null,4549501,.45,.12),Ge=He(null,10369582,.84,.08),vt=new Hi({color:8825018,roughness:.45,metalness:.04,transparent:!0,opacity:.82}),at=He(N,16777215,.94,0),St=He(N,16777215,.94,0),k=He(N,16777215,.94,0),Re=He(N,16777215,.94,0),ee=He(L,16777215,.94,0),le=He(L,16777215,.94,0),ze=He(L,16777215,.94,0),Ne=new Ce(new xn(68,58),de);Ne.rotation.x=-Math.PI/2,Ne.receiveShadow=!0,Ne.userData.walkable=!0,t.add(Ne),n.push(Ne);const dt=e.load("./sprites/horizon-summer.webp");dt.colorSpace=It;const Yt=e.load("./sprites/horizon-winter.webp");Yt.colorSpace=It;const Qt=new yt({map:dt,fog:!1,color:16777215}),Pt=new Ce(new xn(88,34),Qt);Pt.position.set(0,5.2,-24.5),Pt.rotation.x=.16,t.add(Pt);const yn=He(null,7307854,.96,0),zn=new Ce(new tn(18,20,12),yn);zn.scale.set(2,.26,.9),zn.position.set(-19,-1.5,-20),t.add(zn);const Ks=new Ce(new tn(20,20,12),yn);Ks.scale.set(2.1,.25,.95),Ks.position.set(0,-1.7,-21.5),t.add(Ks);const Zs=new Ce(new tn(19,20,12),yn);Zs.scale.set(2,.27,.9),Zs.position.set(19,-1.5,-20.5),t.add(Zs);const ue=.28;t.add(B(13.3,ue,6.7,Q,0,ue/2,-1,!0,!0,!0));function Ms(T,H,w,W,ne){const J=new Ce(new xn(T,H),ne);J.rotation.x=-Math.PI/2,J.position.set(w,ue+.005,W),J.receiveShadow=!0,J.userData.walkable=!0,t.add(J),n.push(J)}Ms(6,6.3,-3.5,-1,ee),Ms(7,3.6,3,-2.4,le),Ms(7,2.8,3,.8,ze);function Ai(T,H,w,W=0){const ne=new Ce(new xn(T,.48),R);ne.rotation.x=-Math.PI/2,ne.rotation.z=W,ne.position.set(H,ue+.012,w),t.add(ne)}Ai(12.8,0,-3.86,0),Ai(6,-6.16,-1,Math.PI/2),Ai(6,6.16,-1,-Math.PI/2),Ai(12.6,0,1.88,Math.PI),Ai(5.6,-.78,-.9,-Math.PI/2),Ai(5.6,-.22,-.9,Math.PI/2),t.add(B(1.5,.14,.55,V,2.9,.07,2.65)),t.add(B(1.4,.24,.35,ye,2.9,.12,2.38)),t.add(B(.55,.14,1.5,V,-6.95,.07,-.8)),t.add(B(.35,.24,1.4,ye,-6.68,.12,-.8));const Mn=.22;function On(T,H,w,W,ne,J,_e){const pe=B(T,H,w,[J==="east"?Pe:_e,J==="west"?Pe:_e,je,V,J==="south"?Pe:_e,J==="north"?Pe:_e],W,ue+H/2,ne,!0,!0,!0);J==="south"&&(pe.renderOrder=25,pe.traverse(X=>{X.renderOrder=25})),t.add(pe)}function Ss(T,H,w,W,ne,J,_e,we,pe){t.add(B(T,H,w,[J,_e,je,V,we,pe],W,ue+H/2,ne,!0,!0,!0))}On(6,2.48,Mn,-3.5,-4.2,"north",at),On(7,2.48,Mn,3,-4.2,"north",St),On(Mn,2.28,2.6,-6.5,-2.9,"west",at),On(Mn,2.28,2.2,-6.5,1.1,"west",at),On(Mn,2.28,3.6,6.5,-2.4,"east",St),On(Mn,2.28,2.8,6.5,.8,"east",k),On(6,.94,Mn,-3.5,2.2,"south",at),On(2.7,.94,Mn,.85,2.2,"south",Re),On(2.9,.94,Mn,5.05,2.2,"south",k);for(const[T,H,w]of[[-6.56,-4.26,2.54],[6.56,-4.26,2.54],[-6.56,2.26,1.02],[6.56,2.26,1.02]])t.add(B(.18,w,.18,Ve,T,ue+w/2,H));for(const[T,H]of[[2.2,2.2],[3.6,2.2]]){const w=B(.14,1.04,.28,Ve,T,ue+.52,H);w.renderOrder=25,w.traverse(W=>{W.renderOrder=25}),t.add(w)}Ss(Mn,2.15,1.8,-.5,-3.3,St,at,St,St),Ss(Mn,1.95,3,-.5,.7,Re,at,Re,Re),t.add(B(.26,2.1,.1,V,-.5,ue+1.05,-2.4)),t.add(B(.26,1.96,.1,V,-.5,ue+.98,-.8)),Ss(2.1,1.85,Mn,.55,-.6,Re,Re,Re,St),Ss(3.3,1.85,Mn,4.85,-.6,k,k,k,St),t.add(B(.1,1.86,.26,V,1.6,ue+.93,-.6)),t.add(B(.1,1.86,.26,V,3.2,ue+.93,-.6));function Ri(T,H,w=1){const W=new $e;W.position.set(T,0,H),W.add(he(.13*w,.2*w,3.5*w,8,Y,0,1.75*w,0));const ne=[[0,3.6*w,0,1.4*w],[-.78*w,3.15*w,.42*w,1.05*w],[.75*w,3.2*w,-.35*w,1.1*w],[.15*w,4.35*w,.15*w,.92*w]];for(const[J,_e,we,pe]of ne){const X=new Ce(new vi(pe,1),ae);X.position.set(J,_e,we),X.scale.set(1.08,.84,1.02),X.castShadow=!0,W.add(X)}o.push({group:W,phase:T*.7+H*.5}),t.add(W)}function bs(T,H,w=1){const W=new $e;W.position.set(T,0,H),W.add(he(.12*w,.2*w,1.2*w,7,V,0,.6*w,0));const ne=[[1.45*w,1.7*w,1.55*w],[1.15*w,1.55*w,2.55*w],[.82*w,1.35*w,3.45*w],[.48*w,1.05*w,4.18*w]];for(const[J,_e,we]of ne){const pe=new Ce(new hs(J,_e,8),fe);pe.position.y=we,pe.castShadow=!0,W.add(pe)}o.push({group:W,phase:T*.5+H*.8}),t.add(W)}Ri(-10.5,-9,1.15),Ri(10.2,-8.5,1.08),Ri(-12.2,6.2,.98),Ri(13.2,3.4,.96),bs(-14.5,-13.5,1.25),bs(-6.2,-13.8,1.15),bs(5.6,-14.2,1.2),bs(14.8,-12.8,1.28);function Ts(T,H,w,W){const ne=w-T,J=W-H,_e=Math.hypot(ne,J),we=Math.atan2(ne,J),pe=new $e;pe.position.set((T+w)/2,0,(H+W)/2),pe.rotation.y=we;const X=Math.max(2,Math.round(_e/2.2)+1);for(let ce=0;ce<X;ce++){const ve=-_e/2+_e*ce/(X-1);pe.add(B(.11,.95,.11,V,0,.475,ve))}pe.add(B(.06,.08,_e,ye,.05,.72,0)),pe.add(B(.06,.08,_e,ye,.05,.38,0)),t.add(pe)}Ts(-13,8.8,-2,8.8),Ts(3.8,8.8,13.5,8.8),Ts(-13,-7.8,-13,8.8),Ts(13.5,-7.8,13.5,8.8);const ws=e.load("./sprites/chickens-sheet.webp");ws.colorSpace=It,ws.minFilter=rn,ws.magFilter=rn,ws.generateMipmaps=!1;function Ci(T,H,w,W,ne=!1,J=.88){const _e=ws.clone();_e.needsUpdate=!0,_e.repeat.set(.25,1),_e.offset.set(W%4*.25,0),ne&&(_e.repeat.x=-.25,_e.offset.x=(W%4+1)*.25);const we=new $e;we.position.set(H,0,w);const pe=new xn(.76*J,.76*J);pe.translate(0,.35*J,0);const X=new Ce(pe,new Hi({map:_e,alphaTest:.35,transparent:!0,depthWrite:!0,side:En,roughness:.92}));we.add(X);const ce=new xn(.56*J,.38*J);ce.rotateX(-Math.PI/2);const ve=new Ce(ce,new yt({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:.7}));ve.position.y=.015,we.add(ve),T.add(we),r.push({mesh:X,baseY:0,phase:W*1.7+H})}const Sn={kitchen:[new $e,new $e,new $e],workshop:[new $e,new $e,new $e],bedroom:[new $e,new $e,new $e],yard:[new $e,new $e,new $e]};for(const T of Object.keys(Sn))for(const H of Sn[T])t.add(H);const js=[],qr=[],Go=[],E=[],z=[],q=[],Z=[],G=[];function me(T,H,w,W,ne,J,_e,we,pe,X,ce){const ve=new yp(ne,0,_e,1.6);ve.position.set(H,w,W),T.add(ve),s.push({light:ve,baseIntensity:J,flicker:we,zone:pe,minTier:X,glowMesh:ce})}function Ie(T,H,w,W,ne=0,J=!1){const _e=new $e;_e.position.set(H,w,W),_e.rotation.y=ne;const we=J?et:ye;_e.add(B(.46,.055,.44,we,0,.44,0));for(const[ve,ke]of[[-.17,-.16],[.17,-.16],[-.17,.16],[.17,.16]])_e.add(he(.024,.018,.44,7,V,ve,.22,ke));_e.add(he(.014,.014,.34,6,V,0,.16,-.16));const pe=he(.014,.014,.32,6,V,-.17,.16,0);pe.rotation.x=Math.PI/2,_e.add(pe);const X=he(.014,.014,.32,6,V,.17,.16,0);X.rotation.x=Math.PI/2,_e.add(X);for(const ve of[-.18,.18]){const ke=he(.022,.024,.54,7,V,ve,.7,-.19);ke.rotation.x=-.1,_e.add(ke)}const ce=B(.44,.08,.045,we,0,.94,-.22);ce.rotation.x=-.1,_e.add(ce);for(const ve of[-.09,0,.09]){const ke=he(.012,.012,.46,6,we,ve,.68,-.19);ke.rotation.x=-.1,_e.add(ke)}return T.add(_e),_e}function We(T,H){const w=new $e;w.position.set(-4.65,ue,-3.45);const W=H===0?Xe:te;Se(w,0,0,.05,.95,.68,.58),w.add(B(1.56,.05,1.08,Q,0,.025,.02));for(const[ce,ve]of[[-.56,-.34],[.56,-.34],[-.56,.34],[.56,.34]]){const ke=he(.055,.036,.24,7,W,ce,.14,ve);ke.rotation.z=ce<0?.14:-.14,w.add(ke)}w.add(B(1.24,.08,.82,W,0,.25,0));const ne=B(1.18,.56,.78,W,0,.56,0);ne.userData.station="stove",js.push(ne),w.add(ne);const J=B(1.3,.07,.88,W,0,.87,0);J.userData.station="stove",js.push(J),w.add(J),w.add(B(.42,.34,.04,W,.26,.56,.4)),w.add(B(.04,.12,.05,H===2?Te:W,.09,.56,.42,!1)),w.add(B(.38,.24,.04,W,-.26,.62,.4)),w.add(B(.36,.12,.04,W,-.26,.4,.4));for(const[ce,ve,ke]of[[-.28,.04,.18],[.24,-.04,.15]])w.add(he(ke,ke+.015,.02,14,W,ce,.915,ve,!1));const _e=H===0?1.15:1.78;w.add(he(.085,.095,_e,12,W,-.36,.9+_e/2,-.22)),w.add(he(.13,.13,.05,12,H===2?Te:W,-.36,.93,-.22,!1));const we=H===0?13124630:H===1?15232040:16749629,pe=new yt({color:we});H===0&&(c=pe),H===1&&(u=pe);const X=B(.28,.15,.03,pe,-.26,.62,.425,!1,!1,!1);w.add(X);for(const ce of[-.33,-.26,-.19])w.add(B(.018,.16,.035,W,ce,.62,.435,!1,!1,!1));if(me(T,-4.65,ue+.85,-2.75,H===0?16738342:H===1?16743984:16749115,H===0?1.65:H===1?2.85:4.4,H===0?4.8:H===1?6.5:8.4,H===0?.24:H===1?.34:.44,"kitchen",H,X),H===0&&(ge(w,-.36,2.06,-.22,4,.08,1.15,!0,"base-stove"),ge(w,-.26,.96,.12,3,.048,.58,!0,"base-stove")),H>=1){const ce=H===2?Ze:be,ve=new Ce(new tn(.16,12,10),ce);ve.scale.set(1,.78,1),ve.position.set(-.26,1.03,.04),ve.castShadow=!0,ve.userData.station="stove",js.push(ve),h.push({mesh:ve,baseY:1.03}),w.add(ve),w.add(he(.05,.08,.05,10,ce,-.26,1.15,.04,!1));const ke=new Ce(new tn(.025,8,6),V);ke.position.set(-.26,1.19,.04),w.add(ke);const Ot=he(.018,.03,.16,8,ce,-.1,1.08,.04,!1);Ot.rotation.z=-.85,w.add(Ot);const $t=new Ce(new $n(.14,.015,6,14,Math.PI),V);$t.position.set(-.26,1.1,.04),w.add($t),H===1?(ge(w,-.34,2.66,-.22,4,.08,1.25,!0,"t1-stove"),ge(w,-.16,1.06,.08,3,.05,.65,!0,"t1-stove")):ge(w,-.1,1.18,.04,4,.065,.95,!1,"t2-stove");const en=H===2?.92:-.92;w.add(B(.46,.3,.42,H===2?ye:V,en,.15,.05));for(const[bn,ts]of[[-.1,.32],[.02,.33],[.12,.31],[-.04,.39],[.07,.38]]){const xi=he(.045,.048,.36,8,Y,en+bn,ts,.05);xi.rotation.x=Math.PI/2,w.add(xi)}}if(H===2){const ce=he(.014,.014,1.24,8,Te,0,.85,.48,!1);ce.rotation.z=Math.PI/2,w.add(ce),w.add(he(.16,.14,.05,14,Ke,.24,.935,-.04));const ve=B(.24,.025,.04,Ke,.46,.955,.05,!1);ve.rotation.y=-.35,w.add(ve),w.add(B(.22,.28,.025,b,.34,.72,.5,!1)),Qe(w,-.26,.62,.48,1.35)}T.add(w)}function Ye(T,H){const w=new $e;if(w.position.set(-2.15,ue,-3.55),H===0){for(const[ce,ve]of[[-.78,-.28],[.78,-.28],[-.78,.28],[.78,.28]])w.add(B(.08,.12,.08,V,ce,.06,ve));w.add(B(1.75,.72,.68,et,0,.48,0));const pe=B(1.84,.07,.74,V,0,.86,0);pe.userData.station="counter",qr.push(pe),w.add(pe),w.add(B(.68,.56,.03,et,-.42,.48,.35));const X=B(.68,.56,.03,et,.46,.48,.4);X.rotation.y=.22,w.add(X),w.add(he(.07,.07,.18,10,vt,-.5,.98,.05,!1))}else if(H===1){for(const[X,ce]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])w.add(B(.09,.12,.09,V,X,.06,ce));w.add(B(1.9,.74,.72,ye,0,.49,0)),w.add(B(2,.075,.78,V,0,.88,0));for(const X of[-.58,0,.58]){w.add(B(.52,.56,.03,ye,X,.49,.37));const ce=new Ce(new tn(.025,8,6),Ke);ce.position.set(X+.16,.52,.4),w.add(ce)}w.add(B(.46,.035,.3,et,-.4,.935,.05)),w.add(he(.08,.12,.28,12,ht,.58,1.05,-.05));const pe=new Ce(new $n(.07,.014,6,10,Math.PI),ht);pe.position.set(.68,1.06,-.05),pe.rotation.z=-Math.PI/2,w.add(pe)}else{for(const[X,ce]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])w.add(he(.06,.04,.14,8,V,X,.07,ce));w.add(B(1.9,.78,.72,xe,0,.52,0)),w.add(B(2.02,.08,.78,ye,0,.93,0)),Se(w,0,0,.02,1.12,.5,.52);for(const X of[-.52,.52]){w.add(B(.76,.58,.035,Fe,X,.52,.37));const ce=new Ce(new tn(.03,8,6),Te);ce.position.set(X>0?.22:-.22,.55,.41),w.add(ce)}w.add(B(1.84,1.12,.06,xe,0,1.52,-.3)),w.add(B(.08,1.12,.36,xe,-.88,1.52,-.15)),w.add(B(.08,1.12,.36,xe,.88,1.52,-.15)),w.add(B(1.76,.05,.34,ye,0,1.38,-.15)),w.add(B(1.76,.05,.34,ye,0,1.76,-.15)),w.add(B(2.02,.12,.44,xe,0,2.1,-.15)),w.add(B(2.08,.05,.48,Ee,0,2.18,-.15));for(const X of[-.58,-.2,.18,.56]){const ce=he(.14,.14,.025,14,ht,X,1.92,-.24,!1);ce.rotation.x=Math.PI/2-.15,w.add(ce);const ve=he(.09,.09,.028,12,st,X,1.92,-.235,!1);ve.rotation.x=Math.PI/2-.15,w.add(ve)}[12143160,14194232,7048022,12143160,13139250].forEach((X,ce)=>{const ve=-.64+ce*.31;w.add(he(.065,.068,.16,10,He(null,X,.4,.05),ve,1.49,-.12,!1)),w.add(he(.055,.055,.03,10,ht,ve,1.58,-.12,!1))}),w.add(he(.12,.11,.15,12,Ze,-.58,1.04,.05)),w.add(he(.13,.08,.1,12,it,.45,1.02,.08))}const W=H===0?.905:.935,ne=B(.46,.03,.3,ye,-.05,W,.06);ne.userData.station="counter",qr.push(ne),w.add(ne);const J=He(null,14511656,.88,0),_e=He(null,5210683,.9,0);for(const[pe,X]of[[-.14,.04],[-.08,.09],[-.02,.03]])w.add(he(.028,.028,.022,8,J,pe,W+.026,X,!1));for(const[pe,X]of[[.05,.08],[.1,.04]])w.add(B(.06,.018,.03,_e,pe,W+.024,X,!1));const we=B(.24,.022,.045,be,.02,W+.035,.06,!1);we.rotation.y=.25,d.push({mesh:we,baseY:W+.035}),w.add(we),T.add(w)}const ut=[],lt=[],tt=[],bt=[],Lt=[];function Kt(T,H){const w=new $e;w.position.set(-3.35,ue,.78);const W=H===0?et:ye,ne=H===0?1.48:1.66,J=H===0?.84:.98;for(const[ve,ke]of[[-ne/2+.11,-J/2+.1],[ne/2-.11,-J/2+.1],[-ne/2+.11,J/2-.1],[ne/2-.11,J/2-.1]])w.add(he(.044,.03,.7,8,V,ve,.35,ke));w.add(B(ne-.2,.09,J-.2,V,0,.65,0,!1)),Se(w,0,0,0,ne*.56,J*.58,.45);const _e=B(ne,.075,J,W,0,.72,0);_e.userData.station="table_serve",Go.push(_e),w.add(_e);const we=Ie(T,-4.46,ue,.78,Math.PI/2,H===0),pe=Ie(T,-4.53,ue,.81,Math.PI/2-.12,H===0);pe.visible=!1,ut.push(we),lt.push(pe);const X=Ie(T,-2.24,ue,.78,-Math.PI/2,H===0),ce=Ie(T,-2.17,ue,.81,-Math.PI/2+.12,H===0);if(ce.visible=!1,tt.push(X),bt.push(ce),H>=1){const ve=new Ce(new xn(2.55,1.55),se);ve.rotation.x=-Math.PI/2,ve.position.set(.05,.018,-.72),w.add(ve)}if(H===2){w.add(B(.56,.015,J+.04,b,0,.765,0,!1)),w.add(B(.56,.18,.015,b,0,.67,J/2+.015,!1)),w.add(B(.56,.18,.015,b,0,.67,-J/2-.015,!1)),w.add(he(.07,.105,.22,12,st,.16,.87,-.05));const ve=new Ce(new tn(.02,8,6),Ke);ve.position.set(.16,.99,-.05),w.add(ve);const ke=he(.014,.024,.12,8,st,.27,.91,-.05,!1);ke.rotation.z=-.8,w.add(ke);const Ot=new Ce(new $n(.06,.012,6,10,Math.PI),Ke);Ot.position.set(.07,.88,-.05),Ot.rotation.z=Math.PI/2,w.add(Ot),w.add(B(.38,.025,.24,et,-.26,.775,.06));const $t=new Ce(new tn(.13,10,8),He(null,12221506,.92,0));$t.scale.set(1.35,.65,.88),$t.position.set(-.26,.84,.06),$t.castShadow=!0,w.add($t),w.add(he(.085,.055,.06,12,ht,.44,.79,.16,!1)),w.add(he(.085,.055,.06,12,ht,-.54,.79,-.14,!1)),w.add(B(.16,.05,.11,Ee,.1,.79,.24,!1)),w.add(B(.24,.015,.03,be,-.04,.775,.18,!1)),w.add(he(.042,.038,.08,10,st,.56,.8,-.08,!1)),w.add(he(.042,.038,.08,10,it,-.58,.8,.14,!1))}T.add(w)}function Wt(T,H){const w=new $e;if(w.position.set(5.35,ue,.8),H===0){for(const J of[-.62,.62]){const _e=B(.08,.78,.08,et,-.28,.38,J);_e.rotation.z=-.16,w.add(_e);const we=B(.08,.78,.08,et,.28,.38,J);we.rotation.z=.16,w.add(we)}const W=B(.92,.08,1.78,et,0,.76,0);W.userData.station="workbench",E.push(W),w.add(W);const ne=B(.06,1.15,.24,ye,-.58,.52,-.35);ne.rotation.z=.32,w.add(ne),w.add(B(.48,.24,.26,Ge,-.35,.12,.55)),w.add(B(.22,.04,.03,Ke,-.35,.26,.55,!1))}else{for(const[we,pe]of[[-.4,-.82],[.4,-.82],[-.4,.82],[.4,.82]])w.add(B(.1,.82,.1,V,we,.41,pe));w.add(B(.84,.06,1.66,ye,0,.22,0)),Se(w,0,0,0,.68,1.12,.52);const W=B(1.06,.1,2.02,rt,0,.84,0);W.userData.station="workbench",E.push(W),w.add(W),w.add(B(.18,.16,.28,Ke,-.56,.79,.58));const ne=he(.016,.016,.28,8,Ke,-.68,.79,.58,!1);ne.rotation.x=Math.PI/2,w.add(ne);const J=new $e;J.add(B(.12,.02,.55,be,-.15,.9,-.25,!1)),J.add(B(.1,.05,.14,V,-.15,.91,-.54));const _e=he(.018,.018,.28,6,ye,.12,.91,.35,!1);if(_e.rotation.z=Math.PI/2,J.add(_e),J.add(B(.09,.09,.14,V,.26,.92,.35)),w.add(J),Lt.push(J),H===1){const we=he(.07,.07,.18,10,new yt({color:16762990}),.22,1,-.72,!1);w.add(we),w.add(he(.09,.11,.04,10,Te,.22,.91,-.72,!1)),w.add(he(.04,.11,.06,10,Te,.22,1.11,-.72,!1)),Qe(w,.22,1.02,-.72,1.05),me(T,5.1,ue+1.25,.15,16757076,3.2,6.8,.2,"workshop",1,we),w.add(B(.32,.18,.36,Ee,.06,.98,.08)),w.add(B(.28,.04,.32,et,.06,1.08,.08,!1)),w.add(he(.055,.06,.11,10,Ge,-.22,.94,.44,!1));for(const[X,ce,ve]of[[-.82,.42,.4],[-.94,-.14,1.2],[-.76,.84,2.1],[-1.1,.26,.8]]){const ke=new Ce(new $n(.042,.013,5,8,Math.PI*1.4),et);ke.rotation.x=Math.PI/2,ke.rotation.z=ve,ke.position.set(X,.018,ce),w.add(ke)}const pe=B(.92,.02,1.56,Be,-.95,.012,.12,!1,!0);w.add(pe),w.add(B(.4,.1,1.15,et,.08,.3,-.05));for(let X=0;X<3;X++){const ce=B(.06,1.08,.22,ye,6.02+X*.1,ue+.52,1.9);ce.rotation.x=-.22,T.add(ce)}T.add(B(.06,.84,1.62,V,6.35,ue+1.46,.8)),T.add(B(.07,.72,1.48,et,6.33,ue+1.46,.8,!1));for(let X=0;X<4;X++){const ce=.28+X*.34;T.add(B(.04,.36,.06,Ke,6.27,ue+1.46,ce,!1)),T.add(B(.05,.11,.13,ye,6.27,ue+1.62,ce,!1))}}else{const we=new $e;we.position.set(.05,.89,.08),we.rotation.y=-.35,we.add(B(.28,.28,.26,Ee,0,.14,0));const pe=B(.24,.03,.34,V,-.09,.32,0);pe.rotation.z=.6,we.add(pe);const X=B(.24,.03,.34,V,.09,.32,0);X.rotation.z=-.6,we.add(X);const ce=he(.045,.045,.03,10,Ke,-.14,.16,0,!1);ce.rotation.z=Math.PI/2,we.add(ce),w.add(we),w.add(he(.09,.11,.04,10,Te,.26,.91,-.72));const ve=he(.018,.018,.42,8,Te,.26,1.11,-.72);ve.rotation.z=.22,w.add(ve);const ke=he(.05,.16,.14,12,Te,.12,1.28,-.68);ke.rotation.z=.45,w.add(ke);const Ot=new Ce(new tn(.06,8,6),new yt({color:16765562}));Ot.position.set(.11,1.23,-.66),w.add(Ot),me(T,5.15,ue+1.48,.2,16758876,4,7.8,.12,"workshop",2,Ot),Qe(w,.11,1.22,-.66,1.25),w.add(he(.055,.065,.12,10,Ge,-.22,.95,.42,!1)),w.add(he(.008,.018,.12,6,Te,-.22,1.06,.42,!1)),w.add(he(.06,.06,.11,10,xe,.26,.94,.48,!1));for(const[en,bn,ts]of[[-.85,.45,.4],[-.95,-.15,1.2],[-.75,.88,2.1],[-1.15,.22,.8],[-.82,-.65,1.7]]){const xi=new Ce(new $n(.045,.014,5,8,Math.PI*1.4),et);xi.rotation.x=Math.PI/2,xi.rotation.z=ts,xi.position.set(en,.018,bn),w.add(xi)}const $t=new Ce(new $n(.16,.038,7,14),et);$t.rotation.x=Math.PI/2,$t.position.set(-.78,.04,-.92),w.add($t),w.add(B(.46,.22,.28,ye,-.82,.11,.92)),w.add(B(.05,.28,.05,Ke,-.72,.24,.88,!1));for(let en=0;en<3;en++){const bn=B(.06,1.15,.22,ye,6.02+en*.1,ue+.54,1.9);bn.rotation.x=-.22,T.add(bn)}w.add(B(.42,.12,1.2,et,.1,.31,-.1)),w.add(he(.08,.08,.18,10,Ge,-.22,.34,.45)),w.add(he(.075,.075,.16,10,xe,-.22,.33,.65)),T.add(B(.06,.96,1.88,V,6.35,ue+1.48,.8)),T.add(B(.07,.84,1.74,et,6.33,ue+1.48,.8,!1));for(let en=0;en<5;en++){const bn=.16+en*.32;T.add(B(.04,.42,.06,Ke,6.27,ue+1.48,bn,!1)),T.add(B(.05,.12,.14,ye,6.27,ue+1.66,bn,!1))}}}T.add(w)}function At(T){const H=new $e;H.position.set(.55,ue,-.12),Se(H,0,0,0,.72,.36,.48),H.add(B(1.12,.44,.48,qe,0,.22,0)),H.add(B(1.18,.06,.52,ye,0,.46,0)),H.add(B(.06,.2,.48,qe,-.54,.54,0)),H.add(B(.06,.2,.48,qe,.54,.54,0));for(const ne of[.72,.86])H.add(he(.052,.055,.28,8,Be,ne,.14,.06)),H.add(B(.09,.07,.16,Be,ne,.035,.11,!1));T.add(H),T.add(B(.92,.12,.05,V,.35,ue+1.28,-.46));for(let ne=0;ne<4;ne++){const J=he(.016,.016,.09,6,Te,.02+ne*.22,ue+1.26,-.42,!1);J.rotation.x=Math.PI/2,T.add(J)}T.add(B(.44,.58,.05,V,1.15,ue+1.32,-.46)),T.add(B(.34,.46,.06,vt,1.15,ue+1.32,-.45,!1)),T.add(B(.28,.62,.1,Be,.06,ue+.96,-.38)),T.add(B(.11,.48,.06,Ge,.32,ue+1.02,-.37,!1));const w=he(.18,.18,.02,12,Ee,.66,ue+1.24,-.36,!1);w.rotation.x=Math.PI/2,T.add(w);const W=he(.09,.1,.08,10,Ee,.66,ue+1.24,-.32,!1);W.rotation.x=Math.PI/2,T.add(W),T.add(B(1.15,.02,.58,et,2.9,ue+.015,1.65,!1))}function nt(T,H){const w=new $e;if(w.position.set(4.7,ue,-3.05),H===0){const W=B(1.92,.13,.96,Me,0,.065,0);W.userData.station="bed",q.push(W),w.add(W),w.add(B(.9,.06,.98,Be,-.45,.15,0));const ne=new Ce(new tn(.24,10,8),ht);ne.scale.set(.85,.32,1.4),ne.position.set(.68,.17,0),w.add(ne)}else if(H===1){for(const[_e,we,pe]of[[-1.02,-.58,.62],[-1.02,.58,.62],[1.02,-.58,.98],[1.02,.58,.98]])w.add(B(.09,pe,.09,V,_e,pe/2,we));w.add(B(2.04,.18,1.16,ye,0,.32,0)),w.add(B(.08,.62,1.16,ye,1.02,.64,0));const W=B(1.92,.18,1.08,ht,0,.48,0);W.userData.station="bed",q.push(W),w.add(W),w.add(B(1.42,.2,1.12,Be,-.25,.51,0));const ne=new Ce(new tn(.26,10,8),ht);ne.scale.set(.82,.38,1.45),ne.position.set(.68,.62,0),w.add(ne),w.add(B(.48,.48,.48,et,-1.45,.24,-.35));const J=he(.07,.08,.18,10,new yt({color:16766346}),-1.45,.58,-.35,!1);w.add(J),me(T,3.25,ue+.85,-3.2,16760166,2.3,6,.08,"bedroom",1,J)}else{for(const[ve,ke,Ot]of[[-1.08,-.62,.72],[-1.08,.62,.72],[1.08,-.62,1.12],[1.08,.62,1.12]]){w.add(he(.048,.052,Ot,8,V,ve,Ot/2,ke));const $t=new Ce(new tn(.065,8,6),Te);$t.position.set(ve,Ot+.05,ke),w.add($t)}w.add(B(2.14,.2,1.24,ye,0,.34,0)),w.add(B(.09,.72,1.22,ye,1.08,.72,0));const W=he(.48,.48,.09,14,ye,1.08,1.02,0);W.rotation.z=Math.PI/2,W.scale.set(.45,1,1.15),w.add(W),w.add(B(.08,.38,1.22,ye,-1.08,.52,0)),Se(w,0,0,0,1.25,.78,.52),w.add(B(2.02,.22,1.14,ht,0,.52,0));const ne=B(1.52,.24,1.22,C,-.24,.56,0);ne.userData.station="bed",q.push(ne),w.add(ne),w.add(B(.48,.26,1.26,m,-.78,.57,0));for(const ve of[-.28,.28]){const ke=new Ce(new tn(.24,10,8),ht);ke.scale.set(.85,.42,1.1),ke.position.set(.72,.68,ve),w.add(ke)}w.add(B(.54,.56,.52,ye,-1.48,.28,-.34)),w.add(B(.44,.16,.03,Ee,-1.48,.4,-.07,!1));const J=new Ce(new tn(.022,8,6),Te);J.position.set(-1.48,.4,-.04),w.add(J),w.add(he(.04,.075,.2,10,it,-1.48,.66,-.34));const _e=he(.11,.2,.22,14,new yt({color:16769180}),-1.48,.84,-.34,!1);w.add(_e),me(T,3.25,ue+1.05,-3.15,16760166,3.8,7.6,.08,"bedroom",2,_e),Qe(w,-1.48,.84,-.34,1.25),w.add(he(.04,.036,.075,10,st,-1.32,.6,-.18,!1)),w.add(B(.2,.025,.14,ht,-1.62,.575,-.18,!1));const we=new $e;we.position.set(2.85,ue,-3.88),we.add(B(1.22,.96,.32,ye,0,.48,0)),we.add(B(1.3,.06,.36,V,0,.98,0));const pe=[10108466,4943487,13079110,6061138,8211554,12085306,4152171];for(const ve of[.28,.66]){we.add(B(1.12,.04,.28,V,0,ve-.12,.02,!1));for(let ke=0;ke<9;ke++){const Ot=.2+ke*7%4*.025;we.add(B(.09,Ot,.22,He(null,pe[ke%pe.length],.9,0),-.46+ke*.115,ve-.1+Ot/2,.04,!1))}}T.add(we);const X=new Ce(new xn(2,1.25),$);X.rotation.x=-Math.PI/2,X.position.set(4.15,ue+.018,-1.65),T.add(X),T.add(he(.055,.075,.18,10,st,3.22,ue+1.09,-3.86,!1));const ce=new Ce(new vi(.11,0),He(null,14195778,.9,0));ce.position.set(3.22,ue+1.24,-3.86),T.add(ce),T.add(B(.52,.64,.04,O,2.85,ue+1.66,-4.06,!0,!1,!1))}T.add(w)}function nn(T,H){const w=new $e;w.position.set(1.35,ue,-3.45);for(const[ne,J]of[[-.58,-.26],[.58,-.26],[-.58,.26],[.58,.26]])w.add(he(.036,.024,.72,8,V,ne,.36,J));w.add(B(1.24,.12,.58,ye,0,.65,0));const W=B(1.36,.06,.68,V,0,.74,0);if(W.userData.station="radio",z.push(W),w.add(W),H===1){const ne=B(.42,.24,.24,Be,-.18,.89,-.05);ne.userData.station="radio",z.push(ne),w.add(ne);const J=new yt({color:15119450});p.push(J),w.add(B(.16,.08,.02,J,-.18,.91,.08,!1,!1,!1)),w.add(B(.24,.03,.3,ht,.32,.785,.06))}else{w.add(B(.54,.32,.28,V,-.22,.93,-.08)),w.add(B(.46,.04,.24,ye,-.22,1.1,-.08,!1));const ne=new yt({color:16762467});p.push(ne);const J=B(.24,.1,.02,ne,-.22,.97,.07,!1,!1,!1);J.userData.station="radio",z.push(J),w.add(J);for(const we of[-.36,-.08]){const pe=he(.026,.026,.03,8,Te,we,.86,.07,!1);pe.rotation.x=Math.PI/2,w.add(pe)}const _e=he(.008,.012,.68,6,Ke,-.44,1.38,-.14,!1);_e.rotation.z=.12,w.add(_e),w.add(B(.38,.03,.28,ht,.3,.785,.06)),w.add(he(.032,.038,.06,8,Te,.54,.8,-.08,!1)),Ie(T,1.35,ue,-2.55,Math.PI)}T.add(w)}function Rt(T,H,w,W){const ne=new $e;ne.position.set(H,w,W),ne.add(B(.56,.44,.48,et,0,.22,0));const J=B(.42,.34,.4,V,.46,.17,.18);J.rotation.y=.35,ne.add(J);const _e=he(.09,.09,.85,10,Me,-.34,.38,-.12);_e.rotation.z=.28,ne.add(_e),T.add(ne)}function Bn(T,H,w,W,ne){const J=new $e;J.position.set(H,0,w),J.add(he(.24,.3,.16,8,Q,0,.08,0)),J.add(B(.18,2.55,.18,V,0,1.4,0));const _e=B(.12,.85,.12,ye,.32,.48,0);_e.rotation.z=.68,J.add(_e);const we=new Ce(new hs(.17,.16,4),V);we.position.set(0,2.75,0),J.add(we),J.add(B(.76,.055,.055,Ke,-.38,2.46,0));const pe=new Ce(new $n(.22,.022,6,14,Math.PI*.85),Ke);pe.position.set(-.24,2.24,0),pe.rotation.z=.15,J.add(pe);const X=-.68;J.add(he(.015,.015,.16,6,Ke,X,2.36,0,!1));const ce=new Ce(new hs(.23,.18,4),Ze);ce.position.set(X,2.24,0),J.add(ce);const ve=he(.16,.12,.32,4,new yt({color:16765562}),X,2.02,0,!1);ve.rotation.y=Math.PI/4,J.add(ve);const ke=he(.14,.09,.08,4,Ke,X,1.84,0,!1);if(ke.rotation.y=Math.PI/4,J.add(ke),W){J.add(B(.78,.3,.44,Ge,-.38,.15,.24));const Ot=He(null,4943420,.94,0),$t=He(null,13187890,.88,0);for(const[en,bn]of[[-.6,.24],[-.38,.22],[-.16,.26],[-.48,.34],[-.26,.16]]){const ts=new Ce(new vi(.14,1),Ot);ts.position.set(en,.34,bn),J.add(ts);const xi=new Ce(new vi(.075,0),$t);xi.position.set(en,.46,bn),J.add(xi)}}T.add(J),me(T,H-.68,2.02,w,16757324,W?4.8:2.8,W?10:7,.22,"yard",ne,ve)}function es(T,H,w){const W=new $e;W.position.set(H,0,w),Se(W,0,0,0,1.15,1.05,.52);const ne=he(.86,.92,.92,14,U,0,.46,0);ne.userData.station="well",Z.push(ne),W.add(ne),W.add(he(.94,.94,.12,14,Q,0,.95,0)),W.add(he(.72,.72,.06,12,He(null,2504770,.35,.05),0,.98,0,!1));for(const X of[-.74,.74])W.add(B(.12,1.48,.12,V,X,1.66,0));const J=B(1.88,.08,.98,ie,0,2.52,-.38);J.rotation.x=-.62,W.add(J);const _e=B(1.88,.08,.98,ie,0,2.52,.38);_e.rotation.x=.62,W.add(_e);const we=he(.06,.06,1.48,10,ye,0,1.72,0);we.rotation.z=Math.PI/2,W.add(we),W.add(he(.014,.014,.46,6,et,0,1.46,0,!1));const pe=he(.18,.14,.28,10,ye,0,1.18,0);pe.userData.station="well",Z.push(pe),_.push({mesh:pe,baseY:1.18}),W.add(pe),T.add(W)}function Rn(T,H,w){const W=new $e;W.position.set(H,0,w),W.add(B(.62,.46,.52,ye,0,.23,0));const ne=B(.5,.38,.46,et,-.45,.19,.32);ne.rotation.y=.38,W.add(ne);const J=new Ce(new tn(.28,10,8),He(null,11046760,.96,0));J.scale.set(.95,1.15,.95),J.position.set(.45,.28,.24),J.castShadow=!0,W.add(J),W.add(he(.14,.16,.52,12,be,.78,.26,-.1)),W.add(he(.09,.12,.14,10,be,.78,.58,-.1)),T.add(W)}{const T=Sn.kitchen[0];I(T,"./sprites/props/window-base.webp",-3.55,ue+1.48,-4.06,1.18,1.38,0),We(T,0),Ye(T,0),Kt(T,0),Rt(T,-5.25,ue,.95)}{const T=Sn.kitchen[1];I(T,"./sprites/props/window-base.webp",-3.55,ue+1.48,-4.06,1.18,1.38,0),We(T,1),Ye(T,1),Kt(T,1)}{const T=Sn.kitchen[2];I(T,"./sprites/props/window-t2.webp",-3.55,ue+1.48,-4.06,1.24,1.44,0),We(T,2),Ye(T,2),Kt(T,2),T.add(B(.05,.05,1.35,Ke,-6.34,ue+1.65,-2.55,!1));for(let w=0;w<3;w++){const W=-2.95+w*.4,ne=he(.14-w*.015,.14-w*.015,.03,12,Ze,-6.3,ue+1.38,W,!1);ne.rotation.z=Math.PI/2,T.add(ne),T.add(B(.03,.22,.03,Ke,-6.3,ue+1.54,W,!1))}for(const[w,W]of[[-5.75,-4.04],[-5.45,-4.04]]){const ne=new Ce(new hs(.09,.34,7),Be);ne.position.set(w,ue+1.72,W),T.add(ne)}T.add(B(.24,.05,.95,ye,-6.24,ue+1.15,-2.6)),[13191736,14393404,6061128,4943490].forEach((w,W)=>{T.add(he(.045,.048,.13,8,He(null,w,.5,.05),-6.24,ue+1.24,-2.9+W*.2,!1))}),T.add(B(.56,.68,.04,O,-1.05,ue+1.62,-4.06,!0,!1,!1)),T.add(he(.11,.13,.06,12,it,-1.15,ue+.03,-2.75,!1)),T.add(he(.11,.13,.06,12,st,-.88,ue+.03,-2.68,!1)),T.add(B(.45,.02,.85,et,-6.05,ue+.015,-.8,!1))}const Hn=new $e;Hn.position.set(.55,ue+.48,-.14),Hn.add(B(.38,.22,.28,Ee,-.14,.11,0)),Hn.add(B(.4,.04,.3,V,-.14,.23,0));const Ft=new $e;Ft.position.set(.24,0,.02),Ft.rotation.y=-.35,Ft.add(B(.22,.24,.2,xe,0,.12,0));const Cn=B(.2,.03,.26,V,-.07,.27,0);Cn.rotation.z=.58,Ft.add(Cn);const Pn=B(.2,.03,.26,V,.07,.27,0);Pn.rotation.z=-.58,Ft.add(Pn),Hn.add(Ft),Hn.visible=!1,t.add(Hn);function pn(T){Hn.visible=T}const cn=new $e;cn.position.set(5.35,ue+.895,.8),t.add(cn);const gi={wood:new $e,electronics:new $e,textile:new $e,items:new $e};for(const T of Object.values(gi))T.visible=!1,cn.add(T);const _i=He(i.woodFurniture,14728582,.9,0),i0=He(null,3107653,.7,.05),gl=He(null,13073221,.5,.35),uu=He(null,9321266,.98,0),s0=He(null,14206880,.98,0),r0=He(null,15853256,.9,0),o0=He(null,8014376,.9,0),a0=He(null,9276036,.95,0),l0=new yt({color:16762990}),c0=new yt({color:16751164});{const T=gi.wood;T.add(B(.34,.035,.9,_i,-.22,.018,-.05)),T.add(B(.3,.035,.82,et,-.2,.053,-.02)),T.add(B(.26,.035,.7,_i,-.18,.088,0));const H=he(.016,.018,.34,6,ye,.2,.02,.42,!1);H.rotation.x=Math.PI/2,T.add(H),T.add(B(.06,.05,.16,Ke,.2,.025,.6,!1)),T.add(B(.1,.018,.5,be,.22,.012,-.42,!1)),T.add(B(.09,.04,.13,V,.22,.022,-.7,!1))}{const T=gi.electronics;T.add(B(.42,.02,.34,i0,-.12,.01,.02));for(const[ne,J]of[[-.22,-.06],[-.08,.08],[0,-.04],[-.16,.1]])T.add(B(.05,.035,.04,Ke,ne,.035,J,!1));T.add(he(.035,.035,.06,10,gl,-.02,.04,.12,!1)),T.add(B(.2,.12,.16,ye,.26,.06,-.36)),T.add(he(.045,.045,.02,12,Te,.26,.125,-.36,!1));const H=new Ce(new $n(.06,.018,6,14),gl);H.rotation.x=Math.PI/2,H.position.set(.24,.02,.3),T.add(H);const w=he(.018,.022,.3,8,be,.2,.025,.02,!1);w.rotation.x=Math.PI/2,w.rotation.z=.5,T.add(w);const W=he(.006,.012,.08,6,c0,.1,.025,-.12,!1);W.rotation.x=Math.PI/2,W.rotation.z=.5,T.add(W);for(const[ne,J,_e]of[[-.3,.3,11549230],[-.26,.36,2899536],[-.2,.32,13937722]]){const we=he(.008,.008,.22,5,He(null,_e,.8,0),ne,.012,J,!1);we.rotation.x=Math.PI/2,we.rotation.z=ne*3,T.add(we)}}{const T=gi.textile;T.add(B(.46,.04,.4,uu,-.14,.02,-.02)),T.add(B(.42,.035,.36,uu,-.13,.057,-.01)),T.add(B(.36,.03,.3,s0,-.12,.09,0)),T.add(he(.05,.05,.12,12,r0,.24,.06,.32,!1)),T.add(he(.065,.065,.012,12,ye,.24,.006,.32,!1)),T.add(he(.065,.065,.012,12,ye,.24,.12,.32,!1)),T.add(he(.045,.045,.1,12,gl,.26,.05,-.36,!1));const H=B(.025,.008,.22,be,.2,.008,-.02,!1);H.rotation.y=.25,T.add(H);const w=B(.025,.008,.22,be,.24,.008,-.02,!1);w.rotation.y=-.25,T.add(w)}{const T=gi.items;T.add(he(.085,.1,.03,10,Te,-.12,.015,0,!1)),T.add(he(.07,.07,.16,10,l0,-.12,.11,0,!1)),T.add(he(.05,.09,.05,10,Te,-.12,.215,0,!1));const H=new Ce(new $n(.06,.008,5,12,Math.PI),Te);H.position.set(-.12,.24,0),T.add(H);for(const[W,ne]of[[.36,.2],[.46,-.35]]){const J=B(.5,.012,.06,o0,.12,.008,W,!1);J.rotation.y=ne,T.add(J)}T.add(B(.12,.035,.3,a0,.22,.018,-.34,!1));const w=B(.035,.01,.26,be,.22,.04,-.36,!1);w.rotation.y=.15,T.add(w),T.add(B(.03,.025,.1,V,.25,.04,-.2,!1))}const Es=new $e;Es.visible=!1,t.add(Es);const h0=He(i.woodFurniture,15123594,.92,0);He(null,14135930,.96,0);function $s(T,H,w,W,ne=1){const J=new Ce(new $n(.038*ne,.011*ne,5,8,Math.PI*1.45),h0);J.rotation.x=Math.PI/2,J.rotation.z=W,J.position.set(T,H,w),Es.add(J)}$s(4.98,ue+.905,1.55,.5,1.05),$s(5.08,ue+.905,1.42,1.7,.85),$s(4.9,ue+.905,1.68,2.4,.75),$s(4.42,ue+.028,1.22,.3,1.1),$s(4.28,ue+.028,.98,1.4,.9),$s(4.52,ue+.028,1.42,2.2,.8);const _l=new Ce(new el(.16,12),new yt({color:14267772,transparent:!0,opacity:.38,depthWrite:!1}));_l.rotation.x=-Math.PI/2,_l.position.set(4.4,ue+.022,1.18),Es.add(_l);const xl=new Ce(new el(.11,12),new yt({color:14729354,transparent:!0,opacity:.34,depthWrite:!1}));xl.rotation.x=-Math.PI/2,xl.position.set(5,ue+.898,1.52),Es.add(xl);let du=!1,fu=!1;function u0(T){du=T,T?(fu=!0,Es.visible=!0):fu&&(Es.visible=!0)}function d0(T,H){for(const[w,W]of Object.entries(gi))W.visible=H&&w===T}const Kr=new Map,pu=new D,mu=new De;Kr.set("workbench",{id:"workbench",state:null,apply(){this.state=null;for(const T of Lt)T.visible=!0},update(){}});const gu=[];let _u="3d";function f0(T){_u=T;for(const H of gu)H.setMode(T)}function xu(T,H,w,W,ne,J){const _e=new $e;_e.position.set(H,ue,w),_e.rotation.y=W,_e.visible=!1,t.add(_e);const we=T==="table_seat_right",pe=we?1:-1,X=new Hp({modelUrl:"./models/player-storybook.glb",shadowTex:i.contactShadow,shadowRadius:.5,targetHeight:1.56,seatedYOffset:-.1,isSeatRig:!0});X.setFacingAngle(0,!0),X.setAnim("eat");const ce=new Uo(e,{eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6}},"eat",1.88,i.contactShadow,.54);ce.group.position.set(pe*.03,0,.26),ce.setFlipX(we),ce.setDrawOnTop(!0);const ve=new Gp(X,ce,_u);ve.group.visible=!1,_e.add(ve.group),gu.push(ve);const ke=new Uo(e,{eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8}},"eat",1.92,i.contactShadow,.54);ke.group.position.set(pe*-.05,-.16,.14),ke.setFlipX(we),ke.setDrawOnTop(!0),ke.group.visible=!1,_e.add(ke.group),Kr.set(T,{id:T,state:null,apply(Ot){const $t=Ot!==null;for(const en of ne)en.visible=!$t;for(const en of J)en.visible=$t;if(_e.visible=$t,!Ot){ve.group.visible=!1,ke.group.visible=!1;return}Ot.occupant==="player"?(ve.group.visible=!0,ke.group.visible=!1,ve.setAnim("eat")):(ve.group.visible=!1,ke.group.visible=!0,ke.setAnim("eat"))},update(Ot,$t,en){if(!this.state)return;const bn=this.state.occupant==="player"?ve:ke;bn.group.getWorldPosition(pu);const ts=en(pu,mu);bn.setLighting(mu,ts,Ot),bn.update(Ot,$t)}})}xu("table_seat_left",-4.53,.81,Math.PI/2-.12,ut,lt),xu("table_seat_right",-2.17,.81,-Math.PI/2+.12,tt,bt);function p0(T,H){return T===H?!0:!T||!H?!1:T.occupant===H.occupant&&(T.variant??"")===(H.variant??"")}function m0(T,H){const w=T==="table_seat"?"table_seat_left":T,W=Kr.get(w);W&&(p0(W.state,H)||(W.state=H?{occupant:H.occupant,variant:H.variant}:null,W.apply(W.state)))}function g0(){const T={};for(const[H,w]of Kr.entries())T[H]=w.state?{occupant:w.state.occupant,variant:w.state.variant}:null;return T}function _0(T,H,w){for(const W of Kr.values())W.state&&W.update(T,H,w)}{const T=Sn.workshop[0];Wt(T,0),Rt(T,.65,ue,1.1)}{const T=Sn.workshop[1];Wt(T,1),T.add(B(1.06,.44,.46,qe,.55,ue+.22,-.15)),T.add(B(1.12,.06,.5,ye,.55,ue+.46,-.15)),T.add(B(.84,.1,.05,V,.52,ue+1.24,-.46));for(const H of[1.22,1.36])T.add(he(.05,.052,.26,8,Be,H,ue+.13,-.08))}{const T=Sn.workshop[2];Wt(T,2),At(T)}{const T=Sn.bedroom[0];I(T,"./sprites/props/window-base.webp",1.3,ue+1.48,-4.06,1.16,1.36,0),I(T,"./sprites/props/window-base.webp",4.6,ue+1.48,-4.06,1.16,1.36,0),I(T,"./sprites/props/window-base.webp",6.36,ue+1.38,-2.3,1.08,1.28,-Math.PI/2),nt(T,0),Rt(T,.75,ue,-3.3)}{const T=Sn.bedroom[1];I(T,"./sprites/props/window-base.webp",1.3,ue+1.48,-4.06,1.16,1.36,0),I(T,"./sprites/props/window-base.webp",4.6,ue+1.48,-4.06,1.16,1.36,0),I(T,"./sprites/props/window-base.webp",6.36,ue+1.38,-2.3,1.08,1.28,-Math.PI/2),nt(T,1),nn(T,1)}{const T=Sn.bedroom[2];I(T,"./sprites/props/window-t2.webp",1.3,ue+1.48,-4.06,1.22,1.42,0),I(T,"./sprites/props/window-t2.webp",4.6,ue+1.48,-4.06,1.22,1.42,0),I(T,"./sprites/props/window-t2.webp",6.36,ue+1.38,-2.3,1.12,1.32,-Math.PI/2),nt(T,2),nn(T,2)}{const T=Sn.yard[1];Bn(T,1.15,5.2,!1,1),T.add(B(1.5,.08,.42,ye,.5,.44,2.72)),T.add(B(.12,.44,.36,V,-.1,.22,2.72)),T.add(B(.12,.44,.36,V,1.1,.22,2.72));const H=B(1.5,.85,.95,Q,-9.8,.425,-2);H.userData.station="utekok",G.push(H),T.add(H),T.add(he(.11,.12,1.5,10,Ke,-10.1,1.55,-2.2)),T.add(B(1.6,1.25,1.4,Pe,9.6,.625,-1.8));const w=new Ce(new hs(1.42,.78,4),ie);w.rotation.y=Math.PI/4,w.position.set(9.6,1.62,-1.8),w.castShadow=!0,T.add(w),Ci(T,8.2,-.4,0,!1,.92),Ci(T,9.3,.1,1,!0,.88),Ci(T,10.2,-.6,2,!1,.86),T.add(B(2.1,.35,1.05,V,8.8,.175,4.4)),T.add(B(1.9,.37,.88,He(null,4930348,.96,0),8.8,.18,4.4,!1))}{const T=Sn.yard[2];Bn(T,1.15,5.2,!0,2),es(T,-9.4,4.6),Rn(T,-3.4,5.3),T.add(B(1.6,.08,.45,ye,.5,.46,2.75)),T.add(B(1.6,.42,.08,ye,.5,.72,2.55)),T.add(B(.12,.46,.38,V,-.15,.23,2.75)),T.add(B(.12,.46,.38,V,1.15,.23,2.75));const H=B(2.1,.95,1.35,U,-9.8,.475,-2);H.userData.station="utekok",G.push(H),T.add(H),ge(T,-9.3,1.28,-2,4,.08,1.1,!1,"utekok"),ge(T,-10.1,3.6,-2.2,5,.16,2.2,!0,"utekok"),Qe(T,-9.8,.55,-1.25,1.3);const w=B(.45,.25,.05,new yt({color:16749112}),-9.8,.5,-1.31,!1,!1,!1);T.add(w),me(T,-9.8,1.1,-1.2,16747318,3.6,7.6,.42,"yard",2,w),T.add(he(.24,.2,.3,12,Ze,-9.3,1.1,-2));for(const[pe,X]of[[-11,-3.1],[-8.5,-3.1],[-11,-.9],[-8.5,-.9]])T.add(B(.14,2.35,.14,V,pe,1.175,X));const W=B(3,.16,2.8,ie,-9.75,2.4,-2);W.rotation.z=.06,T.add(W),T.add(he(.13,.14,1.2,10,Ke,-10.1,2.95,-2.2)),T.add(B(2,1.6,1.5,V,-9,.8,-5)),T.add(B(2.3,.15,1.8,ie,-9,1.68,-5)),T.add(B(2.2,1.45,1.75,Pe,9.6,.725,-2));const ne=new Ce(new hs(1.9,.92,4),ie);ne.rotation.y=Math.PI/4,ne.position.set(9.6,1.9,-2),ne.castShadow=!0,T.add(ne);const J=B(.45,.08,.9,ye,9.6,.25,-.82);J.rotation.x=.45,T.add(J),Ci(T,7.8,-.5,0,!1,.96),Ci(T,9.1,.2,1,!0,.9),Ci(T,10.6,.5,2,!1,.92),Ci(T,8.7,.95,3,!0,.86);for(const[pe,X]of[[8.8,3.6],[9.4,5.4]]){T.add(B(2.3,.4,1.15,V,pe,.2,X)),T.add(B(2.1,.42,.98,He(null,4930348,.96,0),pe,.21,X,!1));for(let ce=-1;ce<=1;ce++){const ve=new Ce(new vi(.24,0),He(null,6061128,.92,0));ve.position.set(pe+ce*.65,.52,X),ve.scale.set(1.1,.78,1),T.add(ve)}}for(const pe of[7.8,9.8])T.add(B(.08,1.4,.08,ye,pe,.7,2.95));T.add(B(2.1,.06,.06,ye,8.8,1.32,2.95)),T.add(he(.14,.16,.34,12,be,7.2,.17,4.1));const _e=he(.02,.035,.32,8,be,7.42,.25,4.1,!1);_e.rotation.z=-.8,T.add(_e);for(const[pe,X,ce]of[[2.85,3.5,.42],[2.45,4.5,.38],[2.75,5.5,.44],[2.25,6.5,.4]])T.add(he(ce,ce*1.05,.05,9,U,pe,.025,X,!1));const we=[15123277,13193796,15262416,9282768];for(const[pe,X,ce]of[[-5.6,3.2,0],[-4.9,3.5,1],[5.8,3.3,2],[6.4,3.1,0],[7.3,2.6,3],[-7.2,1.8,0]]){const ve=new Ce(new vi(.15,0),Be);ve.position.set(pe,.08,X),ve.scale.set(1.2,.65,1.2),T.add(ve);const ke=new Ce(new vi(.06,0),He(null,we[ce],.9,0));ke.position.set(pe,.17,X),T.add(ke)}for(let pe=0;pe<3;pe++)for(let X=0;X<5;X++){const ce=he(.055,.058,.48,8,Y,-5.8+X*.13,.12+pe*.11,2.55);ce.rotation.x=Math.PI/2,T.add(ce)}}const Zr=new $e;Zr.visible=!1,t.add(Zr);const jr=new $e;jr.position.set(-7.5,.08,6);const Vo=new hp;Vo.moveTo(0,0);const x0=8.4,vu=.38;Vo.absarc(0,0,x0,-vu,vu,!1),Vo.lineTo(0,0);const vl=new Jh(Vo,18);vl.rotateX(-Math.PI/2);const v0=new Ce(vl,new yt({color:15100482,transparent:!0,opacity:.24,side:En,depthWrite:!1}));jr.add(v0);const y0=new ip(new cp(vl),new ll({color:16027752,transparent:!0,opacity:.75}));jr.add(y0),Zr.add(jr);const M0=new yt({color:6731992,transparent:!0,opacity:.55,side:En,depthWrite:!1});for(const[T,H]of[[-4.8,2.6],[.5,3.3],[6.8,2.8],[-7.2,-1.8]]){const w=new Ce(new ko(.45,.62,18),M0);w.rotation.x=-Math.PI/2,w.position.set(T,.09,H),Zr.add(w)}function $r(T,H){Sn[T].forEach((w,W)=>{w.visible=W===H}),T==="kitchen"?(at.map=H===0?N:H===1?A:M,at.needsUpdate=!0,ee.map=H===0?L:P,ee.needsUpdate=!0):T==="bedroom"?(St.map=H===0?N:H===1?A:F,St.needsUpdate=!0,le.map=H===0?L:P,le.needsUpdate=!0):T==="workshop"&&(k.map=H===0?N:H===1?A:j,k.needsUpdate=!0,Re.map=H===0?N:H===1?A:K,Re.needsUpdate=!0,ze.map=H===0?L:P,ze.needsUpdate=!0)}$r("kitchen",0),$r("workshop",0),$r("bedroom",0),$r("yard",0);function S0(T){de.map=T?i.winterTerrain:i.summerTerrain,de.needsUpdate=!0,ae.map=T?i.snowFoliage:i.birchFoliage,ae.needsUpdate=!0,fe.map=T?i.snowSpruce:i.spruceFoliage,fe.needsUpdate=!0,ie.map=T?i.snowRoof:i.roofShingle,ie.needsUpdate=!0,yn.color.setHex(T?14279656:7307854),Qt.map=T?Yt:dt,Qt.needsUpdate=!0}const Wo=38,Xo=new Float32Array(Wo*3),yu=new Float32Array(Wo);for(let T=0;T<Wo;T++)Xo[T*3]=(Math.random()-.5)*11.5,Xo[T*3+1]=ue+.5+Math.random()*1.9,Xo[T*3+2]=-3.6+Math.random()*5.2,yu[T]=Math.random()*Math.PI*2;const yl=new Jt;yl.setAttribute("position",new fn(Xo,3));const Mu=new Lo({color:16774096,size:.09,transparent:!0,opacity:.55,depthWrite:!1}),b0=new Qa(yl,Mu);t.add(b0);const Yo=18,qo=new Float32Array(Yo*3),Pi=new Float32Array(Yo*3);for(let T=0;T<Yo;T++)Pi[T*3]=(Math.random()-.5)*18,Pi[T*3+1]=.5+Math.random()*1.8,Pi[T*3+2]=3+Math.random()*5.5,qo[T*3]=Pi[T*3],qo[T*3+1]=Pi[T*3+1],qo[T*3+2]=Pi[T*3+2];const Ml=new Jt;Ml.setAttribute("position",new fn(qo,3));const Su=new Lo({color:16770168,size:.16,transparent:!0,opacity:0,blending:qa,depthWrite:!1}),T0=new Qa(Ml,Su);t.add(T0);const bu=new De,w0=new De(13124630),E0=new De(16743726),A0=new De(15232040),R0=new De(16753738),C0=new De(15119450),P0=new De(16773286),Zn=new $e;Zn.position.set(-3.35,ue+.76,.78),Zn.visible=!1;const Tu=He(null,13136942,.75,0),L0=He(null,15918799,.72,.05),Sl=new Ce(new tn(.145,12,10),it);Sl.scale.set(1,.72,1),Sl.position.set(.08,.09,-.06),Zn.add(Sl),Zn.add(he(.11,.11,.03,12,Tu,.08,.16,-.06,!1));for(const[T,H]of[[-.42,.02],[.42,.06]]){Zn.add(he(.115,.072,.08,12,L0,T,.042,H)),Zn.add(he(.095,.095,.018,12,Tu,T,.076,H,!1));const w=B(.16,.016,.026,ye,T+.08,.09,H+.05,!1);w.rotation.y=.45,w.rotation.z=.18,Zn.add(w)}ge(Zn,-.42,.14,.02,3,.055,.62,!1,"served-meal"),ge(Zn,.08,.22,-.06,3,.062,.72,!1,"served-meal"),ge(Zn,.42,.14,.06,3,.052,.58,!1,"served-meal"),t.add(Zn);function I0(T){Zn.visible=T}function D0(T){x=T}function N0(T){S=T,Qt.color.setRGB(1-T*.65,1-T*.62,1-T*.45),bu.setRGB(1-T*.55,.98-T*.48,.95-T*.3);for(const H of r)H.mesh.material.color.copy(bu);Mu.opacity=(1-T)*.52,Su.opacity=T*.85;for(const H of v)H.material.opacity=T*.55}function U0(T,H){for(const X of r)X.mesh.quaternion.copy(H.quaternion),X.mesh.position.y=X.baseY+Math.max(0,Math.sin(T*4.2+X.phase))*.04;for(const X of o)X.group.rotation.z=Math.sin(T*.9+X.phase)*.018,X.group.rotation.x=Math.cos(T*.7+X.phase)*.012;for(const X of a)X.group.rotation.z=Math.sin(T*1.3+X.phase)*.035;for(const X of s){if(X.zone!=="workshop"||!X.glowMesh)continue;const ce=X.glowMesh.material;X.glowMesh.userData.baseGlow||(X.glowMesh.userData.baseGlow=ce.color.clone(),X.glowMesh.userData.baseScale=X.glowMesh.scale.x);const ve=X.glowMesh.userData.baseGlow,ke=X.glowMesh.userData.baseScale;if(du){const Ot=.5+.5*Math.sin(T*3.4);ce.color.copy(ve).lerp(new De(1,.92,.62),.18+Ot*.28),X.glowMesh.scale.setScalar(ke*(1+Ot*.08))}else ce.color.copy(ve),X.glowMesh.scale.setScalar(ke)}const w=x.has("stove"),W=x.has("utekok"),ne=x.has("radio"),J=x.has("well");g+=((w?1:0)-g)*.08,f+=((W?1:0)-f)*.08;const _e=.5+.5*Math.sin(T*4.2);c&&c.color.copy(w0).lerp(E0,Math.min(1,g*.82+_e*.18)),u&&u.color.copy(A0).lerp(R0,Math.min(1,g*.72+_e*.2));const we=x.has("counter");for(const X of d)X.mesh.position.y=X.baseY+(we?Math.abs(Math.sin(T*13))*.065:0),X.mesh.rotation.z=we?Math.sin(T*13)*.22:0;for(const X of h)X.mesh.position.y=X.baseY+(g>.05?Math.abs(Math.sin(T*14))*.016*g:0);const pe=ne?.45+.55*(.5+.5*Math.sin(T*6.5)):.15;for(const X of p)X.color.copy(C0).lerp(P0,pe);for(const X of _){const ce=X.baseY+(J?Math.sin(T*3.8)*.16:0);X.mesh.position.y+=(ce-X.mesh.position.y)*.12}for(const X of l){const ce=X.tag==="base-stove"||X.tag==="t1-stove"||X.tag==="t2-stove"?g:X.tag==="utekok"?f:0,ve=X.tag==="served-meal"?.22:0,ke=(T*(X.speed+ce*.1)+X.phase)%1;X.mesh.position.set(X.baseX+Math.sin(ke*Math.PI*2+X.phase*6)*.14*ke,X.baseY+ke*X.maxRise*(1+ce*.25),X.baseZ+Math.cos(ke*Math.PI*2+X.phase*5)*.08*ke);const Ot=(.65+ke*1.35)*(1+ce*.28);X.mesh.scale.setScalar(Ot),X.mesh.material.opacity=Math.sin(ke*Math.PI)*(X.baseOpacity+ce*.18+ve)}if(S<.95){const X=yl.attributes.position;for(let ce=0;ce<Wo;ce++)X.setY(ce,ue+.55+(yu[ce]+T*.08)%1.8);X.needsUpdate=!0}if(S>.05){const X=Ml.attributes.position;for(let ce=0;ce<Yo;ce++)X.setXYZ(ce,Pi[ce*3]+Math.sin(T*.8+ce*1.7)*.55,Pi[ce*3+1]+Math.sin(T*1.5+ce*2.3)*.28,Pi[ce*3+2]+Math.cos(T*.7+ce*1.3)*.45);X.needsUpdate=!0}}const F0=[{id:"counter",zone:"kitchen",minTier:0,label:"Kitchen Counter",actionLabel:()=>"Prepare Meal",activeToast:()=>"Chopping ingredients at the counter",coldMessage:"Kitchen counter",verb:"chop",icon:"chop",standPos:{x:-2.42,z:-2.28},faceTarget:{x:-2.05,z:-3.55},iconPos:{x:-2.15,y:2.45,z:-3.45},hitMeshes:qr,occupantId:null},{id:"stove",zone:"kitchen",minTier:0,label:"Stove",actionLabel:()=>"Prepare Meal",activeToast:T=>T===0?"Cooking over the low stove embers":T===1?"Cooking at the hearth stove":"Cooking at the cozy stove",coldMessage:"Stove embers",verb:"cook",icon:"pot",standPos:{x:-4.22,z:-2.18},faceTarget:{x:-4.75,z:-3.45},iconPos:{x:-4.65,y:2.55,z:-3.35},hitMeshes:js,occupantId:null},{id:"table_serve",zone:"kitchen",minTier:0,label:"Kitchen Table",actionLabel:()=>"Serve Meal",activeToast:()=>"Meal served on the kitchen table!",coldMessage:"Kitchen table",verb:"warm",icon:"meal",standPos:{x:-3.35,z:-.25},faceTarget:{x:-3.35,z:.78},iconPos:{x:-3.35,y:2.15,z:.78},hitMeshes:Go,occupantId:null},{id:"table_seat_left",zone:"kitchen",minTier:0,label:"Kitchen Chair (Left)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-4.46,z:.78},faceTarget:{x:-3.35,z:.78},iconPos:{x:-4.12,y:2.35,z:.78},hitMeshes:[],occupantId:null},{id:"table_seat_right",zone:"kitchen",minTier:0,label:"Kitchen Chair (Right)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-2.24,z:.78},faceTarget:{x:-3.35,z:.78},iconPos:{x:-2.58,y:2.35,z:.78},hitMeshes:[],occupantId:null},{id:"workbench",zone:"workshop",minTier:1,label:"Workbench",actionLabel:()=>"Tinker at Bench",activeToast:()=>"Sawing & crafting at the workbench",coldMessage:"Battered sawhorse — upgrade Workshop to T1 to craft",verb:"tinker",icon:"tools",standPos:{x:4.18,z:1.08},faceTarget:{x:5.25,z:.85},iconPos:{x:5.05,y:2.45,z:.72},hitMeshes:E,occupantId:null},{id:"hall_storage",zone:"workshop",minTier:1,label:"Hallway Chest",actionLabel:()=>"Store Crafted Goods",activeToast:()=>"Storing finished woodworking on the hall chest",coldMessage:"Upgrade Workshop to T1 to store crafted goods",verb:"warm",icon:"tools",standPos:{x:.72,z:1.02},faceTarget:{x:.55,z:-.15},iconPos:{x:.55,y:2.15,z:-.15},hitMeshes:[],occupantId:null},{id:"radio",zone:"bedroom",minTier:1,label:"Vintage Radio",actionLabel:()=>"Tune Radio",activeToast:()=>"Tuning the Swedish shortwave radio",coldMessage:"No radio yet — upgrade Bedroom to T1",verb:"radio",icon:"radio",standPos:{x:1.72,z:-2.42},faceTarget:{x:1.15,z:-3.35},iconPos:{x:1.25,y:2.48,z:-3.35},hitMeshes:z,occupantId:null},{id:"bed",zone:"bedroom",minTier:0,label:"Bed",actionLabel:()=>"Rest by Bed",activeToast:()=>"Taking a quiet breather",coldMessage:"Simple floor mattress",verb:"rest",icon:"rest",standPos:{x:3.35,z:-2.15},faceTarget:{x:4.7,z:-3.05},iconPos:{x:4.4,y:2.15,z:-3},hitMeshes:q,occupantId:null},{id:"well",zone:"yard",minTier:2,label:"Stone Well",actionLabel:()=>"Draw Water",activeToast:()=>"Drawing fresh water from the stone well",coldMessage:"Upgrade Yard to T2 to build the stone well",verb:"warm",icon:"water",standPos:{x:-7.95,z:4.65},faceTarget:{x:-9.4,z:4.6},iconPos:{x:-9.4,y:3.15,z:4.6},hitMeshes:Z,occupantId:null},{id:"utekok",zone:"yard",minTier:1,label:"Outdoor Kitchen",actionLabel:()=>"Cook Outdoors",activeToast:()=>"Simmering soup at the outdoor kitchen",coldMessage:"Upgrade Yard to T1 to build the outdoor kitchen",verb:"cook",icon:"pot",standPos:{x:-8.15,z:-1.65},faceTarget:{x:-9.8,z:-2},iconPos:{x:-9.6,y:2.75,z:-2},hitMeshes:G,occupantId:null}],O0={kitchen:new D(-3.5,1,-1),workshop:new D(4.5,1,.8),bedroom:new D(3.2,1,-2.5),yard:new D(.5,.8,5.2)};return{root:t,walkableMeshes:n,anchors:F0,warmLights:s,tacticalGroup:Zr,sightConePivot:jr,setZoneTier:$r,setSnow:S0,setNight:N0,setActiveStations:D0,setMealServed:I0,setCraftStored:pn,setCraftCategoryProps:d0,setWorkbenchCrafting:u0,setCharacterMode:f0,setStationOccupied:m0,getStationStates:g0,updateStationStates:_0,updateProps:U0,zoneCenters:O0}}const Vp=["table_seat_left","table_seat_right"];function Xn(i){return i==="table_seat"||i==="table_seat_left"||i==="table_seat_right"}const Sr={wood:{id:"wood",shortLabel:"Trä",label:"Trä & Snickeri",icon:"🪚",benchPropHint:"Plankor, hammare & såg",animKey:"craft_wood",xp:24,rewardText:"Virke",startToast:"Går till hyvelbänken för att snickra...",workToast:"Hamrar & sågar vid hyvelbänken",carryToast:"Bär färdigt snickeri till hallkistan...",doneToast:"Snickeri klart & undanställt!"},electronics:{id:"electronics",shortLabel:"Elektronik",label:"Elektronik",icon:"📻",benchPropHint:"Kretskort, radiodelar & lödkolv",animKey:"craft_electronics",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att löda elektronik...",workToast:"Löder & kopplar radiodelar vid bänken",carryToast:"Bär den färdiga elektroniken till hallkistan...",doneToast:"Elektronik klar & undanställd!"},textile:{id:"textile",shortLabel:"Kläder",label:"Kläder & Textil",icon:"🧵",benchPropHint:"Vikt ylletyg & trådrulle",animKey:"craft_textile",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att sy kläder...",workToast:"Syr & lappar tyg vid bänken",carryToast:"Bär de färdiga kläderna till hallkistan...",doneToast:"Kläder klara & undanställda!"},items:{id:"items",shortLabel:"Prylar",label:"Prylar & Verktyg",icon:"🏮",benchPropHint:"Lykta, läderremmar & bryne",animKey:"craft_items",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att fixa prylar...",workToast:"Sätter ihop & slipar prylar vid bänken",carryToast:"Bär de färdiga prylarna till hallkistan...",doneToast:"Prylar klara & undanställda!"}},v2=["wood","electronics","textile","items"];function Wp(i){return i==="wood"||i==="electronics"||i==="textile"||i==="items"}function Da(i,e,t){var c;const n=t==null?void 0:t.tier,s=t==null?void 0:t.anchor,r=(t==null?void 0:t.baseId)??(s==null?void 0:s.baseId)??"bondgarden",o=(t==null?void 0:t.buildingId)??(s==null?void 0:s.buildingId)??((s==null?void 0:s.zone)==="yard"?"yard":"torp");if(n!==void 0&&((c=s==null?void 0:s.animOverrides)!=null&&c[n])){const u=s.animOverrides[n];if(e.has(u))return u}if(n!==void 0){const u=`${r}_${o}_${i}_t${n}`;if(e.has(u))return u}const a=`${o}_${i}`;if(e.has(a))return a;const l=t==null?void 0:t.craftCategory;if(i==="tinker"&&l){if(n!==void 0){const d=`${r}_${o}_craft_${l}_t${n}`;if(e.has(d))return d}const u=`${o}_craft_${l}`;if(e.has(u))return u;const h=`craft_${l}`;if(e.has(h))return h}return i==="chop"&&e.has("chop")?"chop":i==="tinker"&&e.has("craft_wood")?"craft_wood":i==="cook"&&e.has("cook")?"cook":i==="tinker"&&e.has("craft")?"craft":i==="radio"&&e.has("radio")?"radio":i==="eat"&&e.has("eat")?"eat":"idle"}function mf(i){return i.faceTarget.x<i.standPos.x-.05}function y2(i){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,64,34,64,64,60);if(n.addColorStop(0,"rgba(255, 224, 158, 0.42)"),n.addColorStop(1,"rgba(255, 224, 158, 0)"),t.fillStyle=n,t.beginPath(),t.arc(64,64,60,0,Math.PI*2),t.fill(),t.fillStyle="#f6ecd6",t.strokeStyle="#4a321f",t.lineWidth=4.5,t.beginPath(),t.arc(64,58,39,0,Math.PI*2),t.fill(),t.stroke(),t.strokeStyle="rgba(168, 126, 76, 0.45)",t.lineWidth=2,t.beginPath(),t.arc(64,58,33,0,Math.PI*2),t.stroke(),t.lineCap="round",t.lineJoin="round",i==="chop")t.fillStyle="#c89b62",t.strokeStyle="#4a301a",t.lineWidth=3,t.beginPath(),t.roundRect(42,62,44,16,4),t.fill(),t.stroke(),t.fillStyle="#d96b27",t.beginPath(),t.arc(54,62,5,0,Math.PI*2),t.fill(),t.fillStyle="#5c8c42",t.beginPath(),t.arc(64,61,4.5,0,Math.PI*2),t.fill(),t.fillStyle="#cbd2d6",t.strokeStyle="#3b2818",t.beginPath(),t.moveTo(54,54),t.lineTo(79,40),t.lineTo(82,46),t.lineTo(58,59),t.closePath(),t.fill(),t.stroke();else if(i==="meal"){t.fillStyle="#b95c34",t.strokeStyle="#3f2616",t.lineWidth=3.2,t.beginPath(),t.arc(64,58,20,0,Math.PI),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#e09b4a",t.beginPath(),t.ellipse(64,58,19,6,0,0,Math.PI*2),t.fill(),t.stroke(),t.strokeStyle="#8b6d52",t.lineWidth=2.8;for(const r of[56,65,73])t.beginPath(),t.moveTo(r,48),t.quadraticCurveTo(r-3,41,r+2,35),t.stroke()}else if(i==="pot"||i==="warm"){t.fillStyle="#b96534",t.strokeStyle="#3f2616",t.lineWidth=3.2,t.beginPath(),t.roundRect(44,56,40,22,7),t.fill(),t.stroke(),t.beginPath(),t.moveTo(41,56),t.lineTo(87,56),t.stroke(),t.strokeStyle="#8b6d52",t.lineWidth=3;for(const r of[54,64,74])t.beginPath(),t.moveTo(r,49),t.quadraticCurveTo(r-4,42,r+2,35),t.stroke()}else if(i==="tools")t.strokeStyle="#5a3a22",t.lineWidth=5,t.beginPath(),t.moveTo(47,74),t.lineTo(75,46),t.stroke(),t.fillStyle="#6b6762",t.strokeStyle="#3b2818",t.lineWidth=3,t.save(),t.translate(73,48),t.rotate(Math.PI/4),t.beginPath(),t.roundRect(-13,-7,26,13,3),t.fill(),t.stroke(),t.restore(),t.strokeStyle="#c28d4b",t.lineWidth=3,t.beginPath(),t.arc(54,46,7,.3,Math.PI*1.6),t.stroke();else if(i==="radio"){t.fillStyle="#c97b2c",t.beginPath(),t.arc(64,66,6,0,Math.PI*2),t.fill(),t.strokeStyle="#8c521c",t.lineWidth=3.4;for(const r of[14,23,31])t.beginPath(),t.arc(64,66,r,-Math.PI*.78,-Math.PI*.22),t.stroke()}else i==="water"?(t.fillStyle="#5b96b8",t.strokeStyle="#2d4b5e",t.lineWidth=3.2,t.beginPath(),t.moveTo(64,34),t.bezierCurveTo(80,54,82,74,64,77),t.bezierCurveTo(46,74,48,54,64,34),t.fill(),t.stroke(),t.fillStyle="rgba(255,255,255,0.65)",t.beginPath(),t.ellipse(58,58,3.5,6,-.3,0,Math.PI*2),t.fill()):i==="rest"&&(t.fillStyle="#73829e",t.strokeStyle="#364154",t.lineWidth=3,t.beginPath(),t.arc(60,58,17,.4,Math.PI*1.75),t.quadraticCurveTo(54,58,66,44),t.fill(),t.stroke(),t.fillStyle="#524030",t.font="bold 20px Georgia, serif",t.fillText("z",72,54));const s=new Hs(e);return s.colorSpace=It,s.needsUpdate=!0,s}class M2{constructor(){Je(this,"fxGroup",new $e);Je(this,"anchors",new Map);Je(this,"iconSprites",new Map);Je(this,"iconTextures",new Map);Je(this,"particles",[]);Je(this,"radioRings",[]);Je(this,"sawdustGeo",new ys(.055,.025,.035));Je(this,"dropletGeo",new tn(.042,6,5));Je(this,"ringGeo",new ko(.1,.145,22));Je(this,"fxTimers",{counter:0,workbench:0,radio:0,well:0});Je(this,"craftCategory","wood")}setCraftCategory(e){this.craftCategory=e}register(e){this.anchors.set(e.id,e);let t=this.iconTextures.get(e.icon);t||(t=y2(e.icon),this.iconTextures.set(e.icon,t));const n=new Xh({map:t,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),s=new tp(n);s.position.set(e.iconPos.x,e.iconPos.y,e.iconPos.z),s.scale.set(.68,.68,1),s.renderOrder=10,this.fxGroup.add(s),this.iconSprites.set(e.id,s)}get(e){return this.anchors.get(e)}all(){return[...this.anchors.values()]}isUnlocked(e,t){const n=this.anchors.get(e);return n?t[n.zone]>=n.minTier:!1}reserve(e,t){const n=this.anchors.get(e);return!n||n.occupantId&&n.occupantId!==t?!1:(this.releaseByOccupant(t),n.occupantId=t,!0)}releaseByOccupant(e){for(const t of this.anchors.values())t.occupantId===e&&(t.occupantId=null)}getAnchorOf(e){for(const t of this.anchors.values())if(t.occupantId===e)return t;return null}getActiveStationIds(){const e=new Set;for(const t of this.anchors.values())t.occupantId&&e.add(t.id);return e}pickNpcAnchor(e,t,n){const s=[];for(const r of n){const o=this.anchors.get(r);o&&(t[o.zone]<o.minTier||o.occupantId&&o.occupantId!==e||s.push(o))}return s.length===0?null:s[Math.floor(Math.random()*s.length)]}update(e,t,n){for(const l of this.anchors.values()){const c=this.iconSprites.get(l.id);if(!c)continue;const u=l.occupantId!==null&&n[l.zone]>=l.minTier,h=c.material,d=u?.94:0;h.opacity+=(d-h.opacity)*Math.min(1,e*7),c.visible=h.opacity>.02,c.visible&&(c.position.y=l.iconPos.y+Math.sin(t*3.1+l.iconPos.x)*.09)}const s=this.anchors.get("counter");if(s&&s.occupantId&&n[s.zone]>=s.minTier&&(this.fxTimers.counter+=e,this.fxTimers.counter>=.22)){this.fxTimers.counter=0;const l=[14709803,6066498,15913364];for(let c=0;c<2;c++){const u=new yt({color:l[Math.floor(Math.random()*l.length)],transparent:!0,opacity:.94}),h=new Ce(this.sawdustGeo,u);h.position.set(s.faceTarget.x+(Math.random()-.5)*.45,1.22,s.faceTarget.z+(Math.random()-.5)*.28),this.fxGroup.add(h),this.particles.push({mesh:h,vel:new D((Math.random()-.5)*.9,.85+Math.random()*.55,(Math.random()-.5)*.6),age:0,maxAge:.55+Math.random()*.2,kind:"sawdust"})}}const r=this.anchors.get("workbench");if(r&&r.occupantId&&n[r.zone]>=r.minTier&&(this.fxTimers.workbench+=e,this.fxTimers.workbench>=.24)){this.fxTimers.workbench=0;for(let l=0;l<2;l++){const c=r.occupantId==="erik"?"wood":this.craftCategory,u={wood:[15056514,13211220],electronics:[16757575,16769162],textile:[14272419,11030591],items:[14212578,11569738]},h=new yt({color:u[c][l%2],transparent:!0,opacity:.92}),d=new Ce(c==="electronics"?this.dropletGeo:this.sawdustGeo,h);c==="electronics"&&d.scale.setScalar(.55+Math.random()*.35),d.position.set(r.faceTarget.x+(Math.random()-.5)*.7,1.15,r.faceTarget.z+(Math.random()-.5)*.4),d.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.fxGroup.add(d),this.particles.push({mesh:d,vel:c==="electronics"?new D((Math.random()-.5)*1.4,1.3+Math.random()*.8,(Math.random()-.5)*1):new D((Math.random()-.5)*1.1,.9+Math.random()*.65,(Math.random()-.5)*.8),age:0,maxAge:c==="electronics"?.4+Math.random()*.2:.65+Math.random()*.25,kind:"sawdust"})}}const o=this.anchors.get("radio");if(o&&o.occupantId&&n[o.zone]>=o.minTier&&(this.fxTimers.radio+=e,this.fxTimers.radio>=.45)){this.fxTimers.radio=0;const l=new yt({color:16766586,transparent:!0,opacity:.85,side:En,depthWrite:!1}),c=new Ce(this.ringGeo,l);c.position.set(o.faceTarget.x,1.55,o.faceTarget.z+.08),c.rotation.x=-.35,this.fxGroup.add(c),this.particles.push({mesh:c,vel:new D(0,.32,.05),age:0,maxAge:1.05,kind:"ring"})}const a=this.anchors.get("well");if(a&&a.occupantId&&n[a.zone]>=a.minTier&&(this.fxTimers.well+=e,this.fxTimers.well>=.28)){this.fxTimers.well=0;for(let l=0;l<2;l++){const c=new yt({color:10147051,transparent:!0,opacity:.88}),u=new Ce(this.dropletGeo,c);u.position.set(a.faceTarget.x+(Math.random()-.5)*.45,1.15,a.faceTarget.z+(Math.random()-.5)*.45),this.fxGroup.add(u),this.particles.push({mesh:u,vel:new D((Math.random()-.5)*.8,1.15+Math.random()*.55,(Math.random()-.5)*.8),age:0,maxAge:.65,kind:"droplet"})}}for(let l=this.particles.length-1;l>=0;l--){const c=this.particles[l];if(c.age+=e,c.age>=c.maxAge){this.fxGroup.remove(c.mesh),c.mesh.material.dispose(),this.particles.splice(l,1);continue}const u=c.age/c.maxAge;c.mesh.position.addScaledVector(c.vel,e),c.kind==="sawdust"||c.kind==="droplet"||c.kind==="chop"?c.vel.y-=3.6*e:c.kind==="ring"&&c.mesh.scale.setScalar(1+u*2.8),c.mesh.material.opacity=Math.max(0,(1-u)*.9)}}}const S2={kitchen:{minX:-5.55,maxX:-1.15,minZ:-3.05,maxZ:1.42},bedroom:{minX:.25,maxX:5.45,minZ:-3.05,maxZ:-1.28},workshop:{minX:.25,maxX:5.35,minZ:.92,maxZ:1.48}},_r={minX:-.55,maxX:1.68,minZ:-.75,maxZ:.88},Xp=[{name:"workshop-north-wall-east",rect:{minX:3.05,maxX:6.65,minZ:-.95,maxZ:.78}},{name:"workshop-north-wall-west",rect:{minX:-.65,maxX:1.75,minZ:-.95,maxZ:.78}},{name:"kitchen-divider-south",rect:{minX:-1.02,maxX:.08,minZ:-.92,maxZ:2.35}},{name:"kitchen-divider-north",rect:{minX:-1.02,maxX:.08,minZ:-4.35,maxZ:-2.28}},{name:"ext-north-wall",rect:{minX:-6.65,maxX:6.65,minZ:-4.55,maxZ:-3.22}},{name:"ext-east-wall",rect:{minX:5.65,maxX:6.85,minZ:-4.35,maxZ:2.35}},{name:"ext-south-wall-west",rect:{minX:-6.95,maxX:2.25,minZ:1.65,maxZ:3.78}},{name:"ext-south-wall-east",rect:{minX:3.55,maxX:6.95,minZ:1.65,maxZ:3.78}}],ai={minX:-6.95,maxX:6.95,minZ:-4.65,maxZ:3.85},b2={minX:-12,maxX:11.8,minZ:-7.5,maxZ:9},T2=[{id:"kitchen-bedroom",a:"kitchen",b:"bedroom",pointA:{x:-1.25,z:-1.65},mid:{x:-.5,z:-1.65},pointB:{x:.32,z:-1.65}},{id:"bedroom-workshop",a:"bedroom",b:"workshop",pointA:{x:2.4,z:-1.32},mid:{x:2.4,z:-.6},pointB:{x:2.4,z:.96}},{id:"kitchen-yard",a:"kitchen",b:"yard",pointA:{x:-5.55,z:-.8},mid:{x:-6.5,z:-.8},pointB:{x:-7.5,z:-.8}},{id:"workshop-yard",a:"workshop",b:"yard",pointA:{x:2.9,z:1.45},mid:{x:2.9,z:2.2},pointB:{x:2.9,z:3.92}}];function nl(i,e){return i.x>=e.minX&&i.x<=e.maxX&&i.z>=e.minZ&&i.z<=e.maxZ}function gf(i,e){return{x:Math.max(e.minX,Math.min(e.maxX,i.x)),z:Math.max(e.minZ,Math.min(e.maxZ,i.z))}}function Eh(i,e,t){for(let n=1;n<16;n++){const s=n/16;if(nl({x:i.x+(e.x-i.x)*s,z:i.z+(e.z-i.z)*s},t))return!0}return!1}function dl(i){return i.x>=-6.5&&i.x<=-.5&&i.z>=-4.2&&i.z<=2.2?"kitchen":i.x>-.5&&i.x<=6.5&&i.z>=-4.2&&i.z<=-.6?"bedroom":i.x>-.5&&i.x<=6.5&&i.z>-.6&&i.z<=2.2?"workshop":"yard"}function _f(i){for(const e of Xp)if(nl(i,e.rect))return e.name;return null}function il(i){let e=i.x,t=i.z;for(const n of Xp){const s=n.rect;if(e>=s.minX&&e<=s.maxX&&t>=s.minZ&&t<=s.maxZ){const r=Math.abs(e-s.minX),o=Math.abs(s.maxX-e),a=Math.abs(t-s.minZ),l=Math.abs(s.maxZ-t),c=Math.min(r,o,a,l);c===l?t=s.maxZ+.04:c===a?t=s.minZ-.04:c===r?e=s.minX-.04:e=s.maxX+.04}}return{x:e,z:t}}function xf(i){const e=dl(i);if(e!=="yard"){let n=gf(i,S2[e]);if(e==="workshop"&&nl(n,_r)){const s=Math.abs(_r.maxX-n.x);Math.abs(_r.maxZ-n.z)<=s?n.z=_r.maxZ+.06:n.x=_r.maxX+.06}return n=il(n),{point:n,region:e}}const t=gf(i,b2);if(nl(t,ai)){const n=Math.abs(t.x-ai.minX),s=Math.abs(ai.maxX-t.x),r=Math.abs(t.z-ai.minZ),o=Math.abs(ai.maxZ-t.z),a=Math.min(n,s,r,o);a===n?t.x=ai.minX-.1:a===s?t.x=ai.maxX+.1:a===r?t.z=ai.minZ-.1:t.z=ai.maxZ+.1}return{point:t,region:"yard"}}function w2(i,e){if(!Eh(i,e,ai))return[e];const n=[i,...[{x:-7.5,z:-5.2},{x:7.5,z:-5.2},{x:-7.5,z:4.05},{x:7.5,z:4.05}],e],s=n.length,r=new Array(s).fill(1/0),o=new Array(s).fill(-1),a=new Array(s).fill(!1);r[0]=0;for(let u=0;u<s;u++){let h=-1;for(let d=0;d<s;d++)!a[d]&&(h===-1||r[d]<r[h])&&(h=d);if(h===-1||r[h]===1/0)break;a[h]=!0;for(let d=0;d<s;d++){if(a[d]||h===d||Eh(n[h],n[d],ai))continue;const p=Math.hypot(n[h].x-n[d].x,n[h].z-n[d].z);r[h]+p<r[d]&&(r[d]=r[h]+p,o[d]=h)}}if(o[s-1]===-1)return[e];const l=[];let c=s-1;for(;c!==0&&c!==-1;)l.push(n[c]),c=o[c];return l.reverse()}function dc(i,e,t,n){if(n==="yard"){i.push(...w2(e,t));return}n==="workshop"&&Eh(e,t,_r)&&i.push({x:1.95,z:1.15}),i.push(t)}function ms(i,e){const t=xf(i),n=xf(e),s=t.point,r=n.point;if(t.region===n.region){const d=[];return dc(d,s,r,t.region),d}const o=[{region:t.region,portals:[]}],a=new Set([t.region]);let l=null;for(;o.length>0;){const d=o.shift();for(const p of T2){let _=null,x=!0;if(p.a===d.region?(_=p.b,x=!0):p.b===d.region&&(_=p.a,x=!1),!_||a.has(_))continue;const g=[...d.portals,{portal:p,forward:x}];if(_===n.region){l=g;break}a.add(_),o.push({region:_,portals:g})}if(l)break}if(!l)return[r];const c=[];let u=s,h=t.region;for(const d of l){const p=d.forward?d.portal.pointA:d.portal.pointB,_=d.forward?d.portal.pointB:d.portal.pointA;dc(c,u,p,h),c.push(d.portal.mid),c.push(_),u=_,h=d.forward?d.portal.b:d.portal.a}return dc(c,u,r,h),c}const sl={kitchen:{1:{virke:4,ved:3},2:{virke:8,ved:6}},workshop:{1:{virke:5,ved:2},2:{virke:10,ved:4}},bedroom:{1:{virke:4,ved:3},2:{virke:8,ved:5}},yard:{1:{virke:5,ved:2,vatten:2},2:{virke:10,ved:5,vatten:4}}},vf="solstorm_hd2d_state_v2";function mn(i){return Math.max(0,Math.min(100,Math.round(i)))}function Na(){return{day:1,freeUpgrades:!0,tableMealServed:!1,mealsCookedTotal:0,resources:{ved:10,ravaror:6,vatten:8,virke:6,maltider:2,radioSignal:0},zoneTiers:{kitchen:0,workshop:0,bedroom:0,yard:0},characters:{player:{id:"player",name:"Spelaren",role:"Överlevare · Bas 1",portraitUrl:"../assets/animations/life/player-idle-strip.webp",needs:{hunger:76,energi:84,varme:74,humor:78},skills:{matlagning:{level:1,xp:15,xpToNext:100},snickeri:{level:1,xp:10,xpToNext:100},overlevnad:{level:1,xp:20,xpToNext:100}},equipment:[{id:"knife",name:"Skärkniv",slot:"Verktyg",bonus:"+15% matlagning",icon:"🔪"},{id:"sweater",name:"Ylletröja",slot:"Kläder",bonus:"+12 värme",icon:"🧶"},{id:"pack",name:"Fältryggsäck",slot:"Bärsäck",bonus:"+4 bärkapacitet",icon:"🎒"}]},erik:{id:"erik",name:"Erik",role:"Gårdshjälp · Snickare",portraitUrl:"../assets/animations/life/erik-idle-strip.webp",needs:{hunger:56,energi:76,varme:70,humor:72},skills:{matlagning:{level:1,xp:5,xpToNext:100},snickeri:{level:2,xp:35,xpToNext:140},overlevnad:{level:1,xp:40,xpToNext:100}},equipment:[{id:"belt",name:"Snickarbälte",slot:"Verktyg",bonus:"+15% snickeri",icon:"🔨"},{id:"boots",name:"Gummistövlar",slot:"Skor",bonus:"Tålig på gården",icon:"🥾"}]}}}}class E2{constructor(){Je(this,"state");Je(this,"listeners",new Set);this.state=this.load()}load(){var e,t;try{const n=window.localStorage.getItem(vf);if(!n)return Na();const s=JSON.parse(n),r=Na();return{day:typeof s.day=="number"?s.day:r.day,freeUpgrades:typeof s.freeUpgrades=="boolean"?s.freeUpgrades:!0,tableMealServed:typeof s.tableMealServed=="boolean"?s.tableMealServed:!1,mealsCookedTotal:typeof s.mealsCookedTotal=="number"?s.mealsCookedTotal:0,resources:{...r.resources,...s.resources||{}},zoneTiers:{...r.zoneTiers,...s.zoneTiers||{}},characters:{player:(e=s.characters)!=null&&e.player?{...r.characters.player,...s.characters.player}:r.characters.player,erik:(t=s.characters)!=null&&t.erik?{...r.characters.erik,...s.characters.erik}:r.characters.erik}}}catch{return Na()}}save(){try{window.localStorage.setItem(vf,JSON.stringify(this.state))}catch{}for(const e of this.listeners)e()}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}get(){return this.state}reset(){this.state=Na(),this.save()}setFreeUpgrades(e){this.state.freeUpgrades=e,this.save()}setTableMealServed(e){this.state.tableMealServed=e,this.save()}setZoneTier(e,t){this.state.zoneTiers[e]=t,this.save()}canAffordUpgrade(e,t){if(this.state.freeUpgrades||t===0)return!0;const n=sl[e][t],s=this.state.resources;return s.virke>=n.virke&&s.ved>=n.ved&&s.vatten>=(n.vatten??0)}payUpgradeIfEnabled(e,t){if(this.state.freeUpgrades||t===0)return!0;if(!this.canAffordUpgrade(e,t))return!1;const n=sl[e][t];return this.state.resources.virke-=n.virke,this.state.resources.ved-=n.ved,n.vatten&&(this.state.resources.vatten-=n.vatten),this.save(),!0}addXp(e,t,n){const s=this.state.characters[e].skills[t];s.xp+=n;let r=!1;for(;s.xp>=s.xpToNext;)s.xp-=s.xpToNext,s.level+=1,s.xpToNext=Math.round(s.xpToNext*1.38),r=!0;return r}completeMealCook(e){const t=this.state.resources;t.ravaror>0&&(t.ravaror-=1),t.vatten>0&&(t.vatten-=1),t.ved>0&&(t.ved-=1);const n=this.state.characters.player.skills.matlagning.level>=2?1:0,s=(e===0?1:e===1?2:3)+n;t.maltider+=s,this.state.mealsCookedTotal+=1,this.state.tableMealServed=!0;const r=this.state.characters.player.needs;r.varme=mn(r.varme+8),r.humor=mn(r.humor+6),r.energi=mn(r.energi-4);const o=this.addXp("player","matlagning",28);return this.save(),{yieldMeals:s,leveledUp:o}}eatTableMeal(e,t=!0){t&&this.state.resources.maltider>0&&(this.state.resources.maltider-=1),t&&(this.state.tableMealServed=!1);const n=this.state.characters[e].needs,s=n.hunger,r=n.humor;return n.hunger=mn(n.hunger+34),n.humor=mn(n.humor+18),n.energi=mn(n.energi+10),n.varme=mn(n.varme+8),this.save(),{hungerGain:n.hunger-s,humorGain:n.humor-r}}completeWellDraw(e,t){const n=t===2?4:t===1?3:2;this.state.resources.vatten+=n,this.state.characters[e].needs.energi=mn(this.state.characters[e].needs.energi-4);const s=this.addXp(e,"overlevnad",18);return this.save(),{waterGain:n,leveledUp:s}}completeWorkbenchCraft(e,t){const n=this.state.characters.player.equipment.some(l=>l.id==="toolbox"),s=(t===2?4:t===1?3:2)+(n?1:0);this.state.resources.virke+=s,this.state.characters[e].needs.energi=mn(this.state.characters[e].needs.energi-5);const r=this.addXp(e,"snickeri",24);let o=null;const a=this.state.characters.player.equipment;return t>=1&&!n&&(a.push({id:"toolbox",name:"Verktygslåda",slot:"Verktyg",bonus:"+1 Virke vid snickeri",icon:"🧰"}),o="Verktygslåda"),this.save(),{virkeGain:s,leveledUp:r,unlockedGear:o}}completeRadioScan(e){this.state.resources.radioSignal+=1,this.state.characters[e].needs.humor=mn(this.state.characters[e].needs.humor+10);const t=this.addXp(e,"overlevnad",25);return this.save(),{signals:this.state.resources.radioSignal,leveledUp:t}}completeBedRest(e,t){const n=this.state.characters[e].needs;n.energi=mn(n.energi+(t===2?32:t===1?24:18)),n.varme=mn(n.varme+(t===2?14:8)),n.humor=mn(n.humor+8),this.save()}advanceDay(e){this.state.day+=1;const t=this.state.resources,n=this.state.zoneTiers,s=Math.max(1,3-n.kitchen+(e?1:0));t.ved=Math.max(0,t.ved-s),t.vatten=Math.max(0,t.vatten-2),t.maltider>0&&(t.maltider-=1);const r=n.yard===2?4:n.yard===1?2:0,o=n.yard===2?2:1;t.ravaror+=r,t.ved+=o;for(const l of["player","erik"]){const c=this.state.characters[l].needs;c.hunger=mn(c.hunger-14),c.energi=mn(c.energi+10);const u=(n.kitchen+n.bedroom)*3-(e?12:4);c.varme=mn(c.varme+u),c.humor=mn(c.humor+(n.kitchen>=2?4:0)-(c.hunger<30?8:0))}this.save();const a=r>0?" · +"+r+" Råvaror från gården":"";return{summary:"Dag "+this.state.day+" · -"+s+" Ved, -2 Vatten"+a}}getMilestones(){const e=this.state,t=e.zoneTiers,n=e.resources,s=["kitchen","workshop","bedroom","yard"].filter(a=>t[a]===2).length,r=[{id:"m1",title:"Laga första måltiden i köket",done:e.mealsCookedTotal>=1,progressText:Math.min(1,e.mealsCookedTotal)+"/1"},{id:"m2",title:"Uppgradera Köket till T1",done:t.kitchen>=1,progressText:t.kitchen>=1?"Klar":"Bas"},{id:"m3",title:"Samla förråd (10 Vatten & 8 Virke)",done:n.vatten>=10&&n.virke>=8,progressText:n.vatten+"/10 V · "+n.virke+"/8 Vi"},{id:"m4",title:"Lyssna på radion (1 signal)",done:n.radioSignal>=1,progressText:Math.min(1,n.radioSignal)+"/1"},{id:"m5",title:"Bygg ut hela Bondgården (alla 4 rum T2)",done:s===4,progressText:s+"/4 T2"}],o=r.filter(a=>a.done).length;return{milestones:r,readinessPct:Math.round(o/r.length*100)}}}const A2={matlagning:{name:"Matlagning",ico:"🍲"},snickeri:{name:"Snickeri",ico:"🪚"},overlevnad:{name:"Överlevnad",ico:"🧭"}},R2={kitchen:"Köket",workshop:"Verkstaden",bedroom:"Sovrum & Radio",yard:"Gården"};function Ua(i,e,t,n){return'<div class="need-row'+(t<35?" need-low":"")+'"><div class="need-head"><span>'+e+" "+i+"</span><strong>"+t+'%</strong></div><div class="bar-track"><div class="bar-fill '+n+'" style="width:'+t+'%"></div></div></div>'}function C2(i){const e=["matlagning","snickeri","overlevnad"].map(n=>{const s=i.skills[n],r=Math.min(100,Math.round(s.xp/Math.max(1,s.xpToNext)*100)),o=A2[n];return'<div class="skill-row"><div class="skill-head"><span>'+o.ico+" "+o.name+'</span><span class="lv-pill">Nivå '+s.level+" · "+s.xp+"/"+s.xpToNext+' XP</span></div><div class="bar-track xp-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></div>'}).join(""),t=i.equipment.map(n=>'<div class="gear-card"><span class="gear-ico">'+n.icon+'</span><div class="gear-meta"><strong>'+n.name+"</strong><span>"+n.slot+" · "+n.bonus+"</span></div></div>").join("");return'<div class="char-hero"><div class="char-portrait" style="background-image:url('+i.portraitUrl+')"></div><div class="char-intro"><h3>'+i.name+"</h3><p>"+i.role+'</p></div></div><section class="sheet-sec"><h4>Behov</h4><div class="needs-grid">'+Ua("Hunger","🍲",i.needs.hunger,"fill-hunger")+Ua("Energi","⚡",i.needs.energi,"fill-energy")+Ua("Värme","🔥",i.needs.varme,"fill-warmth")+Ua("Humör","☀",i.needs.humor,"fill-morale")+'</div></section><section class="sheet-sec"><h4>Färdigheter</h4>'+e+'</section><section class="sheet-sec"><h4>Utrustning</h4><div class="gear-grid">'+t+"</div></section>"}class P2{constructor(e,t){Je(this,"activeTab","player");Je(this,"isOpen",!1);Je(this,"resBarEl");Je(this,"dayBadgeEl");Je(this,"modalEl");Je(this,"bodyEl");Je(this,"tabBtns");var n,s;this.store=e,this.cb=t,this.resBarEl=document.getElementById("res-bar"),this.dayBadgeEl=document.getElementById("day-badge"),this.modalEl=document.getElementById("sheet-modal"),this.bodyEl=document.getElementById("sheet-body"),this.tabBtns=document.querySelectorAll(".sheet-tab"),(n=document.getElementById("btn-sheet"))==null||n.addEventListener("click",()=>this.open("player")),(s=document.getElementById("sheet-close"))==null||s.addEventListener("click",()=>this.close()),this.modalEl.addEventListener("click",r=>{r.target===this.modalEl&&this.close()}),this.tabBtns.forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.tab;o&&this.setTab(o)})}),this.store.subscribe(()=>this.render()),this.render()}open(e="player"){this.isOpen=!0,this.activeTab=e,this.modalEl.classList.remove("hidden"),this.render()}close(){this.isOpen=!1,this.modalEl.classList.add("hidden")}setTab(e){this.activeTab=e,this.render()}isDrawerOpen(){return this.isOpen}render(){var l,c,u;const e=this.store.get(),t=e.resources;this.dayBadgeEl.textContent="Dag "+e.day;const n=e.tableMealServed?'<span class="res-chip res-waiting" title="Mat står på bordet">🍽 På bordet</span>':"";if(this.resBarEl.innerHTML='<span class="res-chip" title="Ved">🪵 <b>'+t.ved+'</b><small>Ved</small></span><span class="res-chip" title="Råvaror">🥕 <b>'+t.ravaror+'</b><small>Råv</small></span><span class="res-chip" title="Vatten">💧 <b>'+t.vatten+'</b><small>Vat</small></span><span class="res-chip" title="Virke">🪚 <b>'+t.virke+'</b><small>Virke</small></span><span class="res-chip" title="Måltider">🍲 <b>'+t.maltider+"</b><small>Mat</small></span>"+n+'<button id="btn-next-day" class="next-day-btn" type="button">+1 Dag</button>',(l=document.getElementById("btn-next-day"))==null||l.addEventListener("click",()=>this.cb.onAdvanceDay()),!this.isOpen)return;if(this.tabBtns.forEach(h=>h.classList.toggle("active",h.dataset.tab===this.activeTab)),this.activeTab==="player"||this.activeTab==="erik"){this.bodyEl.innerHTML=C2(e.characters[this.activeTab]);return}const{milestones:s,readinessPct:r}=this.store.getMilestones(),o=s.map(h=>'<div class="ms-row'+(h.done?" ms-done":"")+'"><span class="ms-check">'+(h.done?"✓":"○")+'</span><span class="ms-title">'+h.title+'</span><span class="ms-prog">'+h.progressText+"</span></div>").join(""),a=["kitchen","workshop","bedroom","yard"].map(h=>{const d=e.zoneTiers[h],p=d===0?"Bas":"T"+d,_=sl[h][1],x=sl[h][2],g=d===2?"Fullt utbyggd (T2)":(()=>{const f=d===0?_:x,v=f.vatten?", "+f.vatten+" Vatten":"";return"Nästa (T"+(d+1)+"): "+f.virke+" Virke, "+f.ved+" Ved"+v})();return'<div class="cost-row"><div><strong>'+R2[h]+'</strong> <span class="tier-tag">'+p+'</span><div class="cost-sub">'+g+'</div></div><span class="free-badge">'+(e.freeUpgrades?"Gratis i testläge":"Kostnad aktiv")+"</span></div>"}).join("");this.bodyEl.innerHTML='<div class="base-banner"><div><strong>Bas 1: Bondgården</strong><span>1 / 9 baser · Radiosignaler: '+t.radioSignal+'</span></div><span class="free-badge big">'+(e.freeUpgrades?"Gratis i testläge":"Betalningsläge")+'</span></div><section class="sheet-sec"><div class="need-head"><span>Bas-beredskap</span><strong>'+r+'%</strong></div><div class="bar-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></section><section class="sheet-sec"><h4>Milstolpar</h4>'+o+'</section><section class="sheet-sec"><h4>Planerade uppgraderingskostnader</h4>'+a+'</section><div class="sheet-footer"><label class="free-toggle"><input id="chk-free-upg" type="checkbox" '+(e.freeUpgrades?"checked":"")+' /> Gratis uppgraderingar (testläge)</label><button id="btn-reset-save" class="reset-btn" type="button">Nollställ</button></div>',(c=document.getElementById("chk-free-upg"))==null||c.addEventListener("change",h=>{this.store.setFreeUpgrades(h.target.checked)}),(u=document.getElementById("btn-reset-save"))==null||u.addEventListener("click",()=>this.cb.onResetState())}}class L2{constructor(e){Je(this,"root");Je(this,"selected","wood");Je(this,"visible",!1);const t=document.createElement("div");t.id="craft-picker",t.className="craft-picker hidden",t.setAttribute("role","toolbar"),t.setAttribute("aria-label","Välj vad du vill tillverka");const n=document.createElement("span");n.className="craft-picker-title",n.textContent="Tillverka",t.appendChild(n);for(const s of v2){const r=Sr[s],o=document.createElement("button");o.type="button",o.className="craft-cat-btn"+(s===this.selected?" active":""),o.dataset.craft=s,o.title=r.label+" · "+r.benchPropHint,o.setAttribute("aria-label",r.label),o.innerHTML='<span class="craft-cat-ico">'+r.icon+'</span><span class="craft-cat-lbl">'+r.shortLabel+"</span>",o.addEventListener("click",a=>{a.stopPropagation(),e(s)}),t.appendChild(o)}for(const s of["pointerdown","pointerup","click"])t.addEventListener(s,r=>r.stopPropagation());document.getElementById("app").appendChild(t),this.root=t}setSelected(e){this.selected=e,this.root.querySelectorAll(".craft-cat-btn").forEach(t=>{const n=t.dataset.craft===e;t.classList.toggle("active",n),t.setAttribute("aria-pressed",n?"true":"false")})}getSelected(){return this.selected}setVisible(e){e!==this.visible&&(this.visible=e,this.root.classList.toggle("hidden",!e))}isVisible(){return this.visible}}const zr="../assets/animations/",$i=document.getElementById("scene"),Qi=new gM({canvas:$i,antialias:!0,powerPreference:"high-performance"});Qi.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Qi.setSize(window.innerWidth,window.innerHeight);Qi.outputColorSpace=It;Qi.toneMapping=If;Qi.toneMappingExposure=1.06;Qi.shadowMap.enabled=!0;Qi.shadowMap.type=Pf;const An=new _g,Yp=new De("#d8cdb8"),I2=new De("#cfdbe3"),D2=new De("#121b2a");An.background=Yp.clone();An.fog=new Wh("#d8cdb8",.014);const ei=new Nn(34,window.innerWidth/window.innerHeight,.5,95),qp=new __(16774366,7037e3,.92);An.add(qp);const Kn=new Mp(16770749,1.55);Kn.position.set(14,21,12);Kn.castShadow=!0;Kn.shadow.mapSize.set(1024,1024);Kn.shadow.camera.left=-18;Kn.shadow.camera.right=18;Kn.shadow.camera.top=16;Kn.shadow.camera.bottom=-16;Kn.shadow.camera.near=2;Kn.shadow.camera.far=52;Kn.shadow.bias=-8e-4;An.add(Kn);const fl=new vp,Ho=_M(),zt=x2(Ho,fl);An.add(zt.root);const Nt=new M2;for(const i of zt.anchors)Nt.register(i);An.add(Nt.fxGroup);const yf=new Set(["idle","walk","chop","cook","carry","carry_slow","carry_box","place_box","eat","craft","radio","craft_wood","craft_electronics","craft_textile","craft_items"]),Mf=new Set(["idle","walk","eat","craft"]);let Gi=new URLSearchParams(window.location.search).get("mode")==="2d"?"2d":"3d";zt.setCharacterMode(Gi);const N2=new Hp({modelUrl:"./models/player-storybook.glb",shadowTex:Ho.contactShadow,shadowRadius:.5,targetHeight:1.64}),U2=new Uo(fl,{idle:{url:zr+"life/player-idle-strip.webp",frames:6,fps:4.5},walk:{url:zr+"life/player-walk-strip.webp",frames:6,fps:8},chop:{url:"./sprites/player-chop-strip.webp",frames:4,fps:6.5},cook:{url:"./sprites/player-stove-strip.webp",frames:4,fps:4.8},carry:{url:"./sprites/player-carry-strip.webp",frames:4,fps:7.5},carry_slow:{url:"./sprites/player-carry-strip.webp",frames:4,fps:5.4},carry_box:{url:"./sprites/player-carry-box-strip.webp",frames:8,fps:6.5},place_box:{url:"./sprites/player-place-box-strip.webp",frames:6,fps:3.6,loop:!1},eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6},craft:{url:"./sprites/player-workshop-strip.webp",frames:4,fps:5.5},...xM,radio:{url:"./sprites/player-radio-strip.webp",frames:4,fps:4.2}},"idle",1.88,Ho.contactShadow,.54),ct=new Gp(N2,U2,Gi);ct.group.position.set(-3.1,.28,-1.35);ct.setFacingAngle(0,!0);An.add(ct.group);const xt=new Uo(fl,{idle:{url:zr+"life/erik-idle-strip.webp",frames:6,fps:4.5},walk:{url:zr+"life/erik-walk-strip.webp",frames:6,fps:8},eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8},craft:{url:"./sprites/erik-workshop-strip.webp",frames:4,fps:5.5}},"idle",1.92,Ho.contactShadow,.54);xt.group.position.set(1.2,0,5.2);An.add(xt.group);const ki=new Uo(fl,{idle:{url:zr+"life/cat-tabby-idle-strip.webp",frames:6,fps:3.5},walk:{url:zr+"life/cat-tabby-roam-strip.webp",frames:8,fps:8}},"idle",.86,Ho.contactShadow,.28);ki.group.position.set(2.4,.28,-1.8);An.add(ki.group);const Ki=new Ce(new ko(.18,.34,24),new yt({color:16770227,transparent:!0,opacity:0,side:En,depthWrite:!1}));Ki.rotation.x=-Math.PI/2;Ki.visible=!1;An.add(Ki);let mo=99;function F2(i,e,t){Ki.position.set(i,e+.04,t),Ki.scale.setScalar(.5),Ki.visible=!0,mo=0}const Xa=[],O2=new vi(.12,0);function B2(i){const e=[16768931,15906155,16774624,14187594];for(let t=0;t<16;t++){const n=new Ce(O2,new yt({color:e[t%e.length],transparent:!0,opacity:.9})),s=t/16*Math.PI*2+Math.random()*.4,r=1.4+Math.random()*2.1;n.position.copy(i).add(new D((Math.random()-.5)*1.6,.2,(Math.random()-.5)*1.6)),An.add(n),Xa.push({mesh:n,vel:new D(Math.cos(s)*r,1.8+Math.random()*1.8,Math.sin(s)*r),life:0,maxLife:.65+Math.random()*.35})}}const pl=260,Ya=new Float32Array(pl*3),Kp=new Float32Array(pl);for(let i=0;i<pl;i++)Ya[i*3]=(Math.random()-.5)*32,Ya[i*3+1]=Math.random()*14,Ya[i*3+2]=(Math.random()-.5)*28,Kp[i]=1.1+Math.random()*1.3;const su=new Jt;su.setAttribute("position",new fn(Ya,3));const ru=new Qa(su,new Lo({color:16251903,size:.22,transparent:!0,opacity:.85,depthWrite:!1}));ru.visible=!1;An.add(ru);let ks=!1,Qn=!1,us=!1,Dn=0,fc=0;const Zt=new E2,br=Zt.get(),Et={kitchen:br.zoneTiers.kitchen,workshop:br.zoneTiers.workshop,bedroom:br.zoneTiers.bedroom,yard:br.zoneTiers.yard},Ah=["Base","T1","T2"],k2={kitchen:"Kitchen",workshop:"Workshop",bedroom:"Bedroom & Radio",yard:"Yard"},pc=document.getElementById("toast"),Zp=document.getElementById("hint"),go=document.getElementById("btn-action");let Sf=0;function Bt(i){pc.textContent=i,pc.classList.add("show"),Zp.classList.add("faded"),window.clearTimeout(Sf),Sf=window.setTimeout(()=>pc.classList.remove("show"),2e3)}function jp(){document.querySelectorAll(".upg-btn").forEach(i=>{const e=i.dataset.zone,t=Et[e];zt.setZoneTier(e,t),i.dataset.tier=String(t);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=Ah[t])})}const ml=new P2(Zt,{onAdvanceDay:()=>{const{summary:i}=Zt.advanceDay(Qn);Bt(i)},onResetState:()=>{Zt.reset();const i=Zt.get();for(const e of["kitchen","workshop","bedroom","yard"])Et[e]=i.zoneTiers[e];Vi=!1,Mi=!1,zt.setMealServed(!1),jp(),Bt("Testdata nollställd (Dag 1)")}}),Rh=new L2(i=>{lu(i)});jp();zt.setMealServed(br.tableMealServed);document.querySelectorAll(".upg-btn").forEach(i=>{i.addEventListener("click",()=>{const e=i.dataset.zone,t=(Et[e]+1)%3;if(!Zt.payUpgradeIfEnabled(e,t)){Bt("För lite resurser (slå på Gratis i testläge i Bas-fliken)");return}Et[e]=t,Zt.setZoneTier(e,t),zt.setZoneTier(e,t),Ae&&Ae.zone===e&&t<Ae.minTier&&(Nt.releaseByOccupant("player"),Ae=null,ct.setAnim("idle")),Xt&&Xt.zone===e&&t<Xt.minTier&&(Xt=null),ot&&ot.zone===e&&t<ot.minTier&&(Nt.releaseByOccupant("erik"),ot=null,xt.setAnim("idle")),Dt&&Dt.zone===e&&t<Dt.minTier&&(Dt=null),i.dataset.tier=String(t);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=Ah[t]),B2(zt.zoneCenters[e]),Bt(`${k2[e]} → ${Ah[t]}`)})});const mc=document.getElementById("btn-night"),gc=document.getElementById("btn-snow"),Ch=document.getElementById("btn-mode"),_c=document.getElementById("btn-cam");mc.addEventListener("click",()=>{ks=!ks,mc.setAttribute("aria-pressed",String(ks)),mc.innerHTML=ks?'<span class="ico">☾</span><span class="lbl">Night</span>':'<span class="ico">☀</span><span class="lbl">Day</span>',Bt(ks?"Night · Warm lanterns lit":"Swedish afternoon sun")});gc.addEventListener("click",()=>{Qn=!Qn,gc.setAttribute("aria-pressed",String(Qn)),gc.innerHTML=Qn?'<span class="ico">❄</span><span class="lbl">Winter</span>':'<span class="ico">❄</span><span class="lbl">Summer</span>',zt.setSnow(Qn),ru.visible=Qn,Bt(Qn?"Winter snow settled":"Summer meadow restored")});_c.addEventListener("click",()=>{us=!us,_c.setAttribute("aria-pressed",String(us)),_c.innerHTML=us?'<span class="ico">◎</span><span class="lbl">Tactical</span>':'<span class="ico">⌂</span><span class="lbl">Base Cam</span>',zt.tacticalGroup.visible=us,Bt(us?"Tactical Cam · Sight cone & cover":"Base Cam · 2.5D cutaway")});function $p(){const i=Gi==="2d";Ch.setAttribute("aria-pressed",String(i)),Ch.innerHTML=i?'<span class="ico">🎨</span><span class="lbl">2D Sprites</span>':'<span class="ico">🧊</span><span class="lbl">3D GLB</span>'}$p();Ch.addEventListener("click",()=>{Gi=Gi==="3d"?"2d":"3d",ct.setMode(Gi),zt.setCharacterMode(Gi),$p(),Bt(Gi==="3d"?"3D GLB · Skulpterad 3D-modell":"2D Sprites · Klassisk 2D-vy")});let xr=[],Xt=null,Ae=null;const bf=3.6;let gn="none",zs=0,Vi=br.tableMealServed,Mi=!1,Gs=0;const z2=2.8;let _n="none",Tr=0,li="wood",xc="wood",ho=0;const rl=[{x:1.4,z:5.2},{x:-2.2,z:4.5},{x:6.2,z:4.6},{x:-4.2,z:4.2}],H2=["workbench","well","utekok"],Tf={x:.28,z:.04},wf={x:.28,z:.04},G2=.72,V2=2.5;let hi=[],Dt=null,ot=null,cs=1.6,Cr=0;function ou(i){((ot==null?void 0:ot.id)===i||(Dt==null?void 0:Dt.id)===i)&&(Nt.releaseByOccupant("erik"),ot=null,Dt=null,Cr=(Cr+1)%rl.length,hi=ms({x:xt.group.position.x,z:xt.group.position.z},rl[Cr]),cs=2.6)}function au(i,e){let t=null,n=1/0;for(const s of Vp){const r=Nt.get(s);if(!r)continue;const o=e!=="player"&&((Ae==null?void 0:Ae.id)===s||(Xt==null?void 0:Xt.id)===s),a=e!=="erik"&&((ot==null?void 0:ot.id)===s||(Dt==null?void 0:Dt.id)===s);if(o||a)continue;const l=Math.hypot(i.x-r.standPos.x,i.z-r.standPos.z);l<n&&(n=l,t=r)}return t}function W2(){return Xn(ot==null?void 0:ot.id)||Xn(Dt==null?void 0:Dt.id)}function X2(){const i=au({x:xt.group.position.x,z:xt.group.position.z},"erik");i&&(Nt.releaseByOccupant("erik"),ot=null,Dt=i,hi=ms({x:xt.group.position.x,z:xt.group.position.z},i.standPos))}function Jp(){if(Zt.get().tableMealServed||Vi)return Bt("Mat står redan på bordet — ät upp den först!"),!1;const i=Nt.get("counter");return i?(gn="chop",zs=0,pi(i.standPos,i,!0),Bt("Går till bänken för att laga mat..."),!0):!1}function Qp(i){li=i,Rh.setSelected(i)}function lu(i){i&&Wp(i)&&Qp(i);const e=Nt.get("workbench");return e?Et[e.zone]<e.minTier?(pi(e.standPos,null),Bt(e.coldMessage),!1):(_n="craft",Tr=0,pi(e.standPos,e,!1,!0),Bt(Sr[li].startToast),!0):!1}function cu(){return Vi||Zt.get().tableMealServed}function Y2(){if(!cu())return!1;if(Mi)return!0;let i=au({x:ct.group.position.x,z:ct.group.position.z},"player");if(!i){if(i=Nt.get("table_seat_left")??null,!i)return!1;ou(i.id)}return pi(i.standPos,i),Mi=!0,Gs=0,Bt("Sätter sig och äter varm gryta"),!0}function q2(){if(Mi=!1,Gs=0,cu()){const i=W2();Zt.eatTableMeal("player",!i),i||(Vi=!1,zt.setMealServed(!1)),Bt("Mätt & varm (+Hunger, +Energi)")}Nt.releaseByOccupant("player"),Ae=null,ct.setAnim("idle")}function pi(i,e=null,t=!1,n=!1){Mi=!1,Gs=0,t||(gn="none",zs=0),n||(_n="none",Tr=0),Nt.releaseByOccupant("player"),Ae=null,Xt=e,e&&ou(e.id),xr=ms({x:ct.group.position.x,z:ct.group.position.z},i);const s=dl(i)==="yard"?0:.28;F2(i.x,s,i.z),Zp.classList.add("faded")}function hu(i){if(i==="counter"||i==="stove")return Jp();if(i==="workbench")return lu();if((i==="table_serve"||Xn(i))&&cu())return Y2();const e=Nt.get(i);return e?Et[e.zone]<e.minTier?(pi(e.standPos,null),Bt(e.coldMessage),!1):(pi(e.standPos,e),Bt(`Walking to ${e.label}`),!0):!1}let ci=null;go.addEventListener("click",()=>{ci&&hu(ci.id)});const Ef=[{x:-3.2,z:-.7},{x:4.1,z:-1.7},{x:1.8,z:.8},{x:-1.4,z:3.9}];let vc=[],yc=1.6,Mc=0;function Sc(i,e,t,n){var u;if(e.length===0)return!1;const s=e[0],r=s.x-i.group.position.x,o=s.z-i.group.position.z,a=Math.hypot(r,o);a>.02&&((u=i.setFacingAngle)==null||u.call(i,Math.atan2(r,o))),Math.abs(r)>.04&&i.setFlipX(r<0),a<=t*n+.04?(i.group.position.x=s.x,i.group.position.z=s.z,e.shift()):(i.group.position.x+=r/a*t*n,i.group.position.z+=o/a*t*n);const l=il({x:i.group.position.x,z:i.group.position.z});i.group.position.x=l.x,i.group.position.z=l.z;const c=dl(l)==="yard"?0:.28;return i.group.position.y+=(c-i.group.position.y)*Math.min(1,n*12),e.length>0}const Yi=new D(0,.4,.3);let Hr=window.innerWidth<520?1.38:.96;function Ph(){Yi.x=Math.max(-7.5,Math.min(7.5,Yi.x)),Yi.z=Math.max(-5,Math.min(6.5,Yi.z)),Hr=Math.max(.68,Math.min(1.9,Hr))}function e0(i){fc+=((us?1:0)-fc)*Math.min(1,i*5.5);const t=new D(0,14.5,16.5),n=new D(0,22,6.2),s=t.lerp(n,fc).multiplyScalar(Hr);ei.position.copy(Yi).add(s),ei.lookAt(Yi.x,.2,Yi.z)}const bc=new D_,Tc=new Ue,fi=new Map;let Ws=null,Vs=null,Fo=!1,Pr=0;function K2(i,e){const t=$i.getBoundingClientRect();Tc.x=(i-t.left)/t.width*2-1,Tc.y=-((e-t.top)/t.height)*2+1,bc.setFromCamera(Tc,ei);const n=[];for(const o of Nt.all())for(const a of o.hitMeshes){let l=!0,c=a;for(;c;){if(!c.visible){l=!1;break}c=c.parent}l&&n.push(a)}const s=bc.intersectObjects(n,!1);if(s.length>0){const o=s[0].object.userData.station;if(Nt.get(o)){hu(o);return}}const r=bc.intersectObjects(zt.walkableMeshes,!1);if(r.length>0){const o=r[0].point;pi({x:o.x,z:o.z},null)}}$i.addEventListener("pointerdown",i=>{if(!ml.isDrawerOpen()){if($i.setPointerCapture(i.pointerId),fi.set(i.pointerId,{x:i.clientX,y:i.clientY}),fi.size===1)Ws={x:i.clientX,y:i.clientY},Vs={x:i.clientX,y:i.clientY},Fo=!1;else if(fi.size===2){const e=[...fi.values()];Pr=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y),Fo=!0}}});$i.addEventListener("pointermove",i=>{if(fi.has(i.pointerId)){if(fi.set(i.pointerId,{x:i.clientX,y:i.clientY}),fi.size===2){const e=[...fi.values()],t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);Pr>0&&(Hr*=Pr/Math.max(10,t),Ph()),Pr=t;return}if(Ws&&Vs){if(Math.hypot(i.clientX-Ws.x,i.clientY-Ws.y)>9&&(Fo=!0),Fo){const t=i.clientX-Vs.x,n=i.clientY-Vs.y,s=.024*Hr;Yi.x-=t*s,Yi.z-=n*s,Ph()}Vs={x:i.clientX,y:i.clientY}}}});$i.addEventListener("pointerup",i=>{fi.delete(i.pointerId),fi.size===0&&(!Fo&&Ws&&K2(i.clientX,i.clientY),Ws=null,Vs=null,Pr=0)});$i.addEventListener("pointercancel",i=>{fi.delete(i.pointerId),Ws=null,Vs=null,Pr=0});$i.addEventListener("wheel",i=>{i.preventDefault(),Hr*=i.deltaY>0?1.07:.93,Ph()},{passive:!1});window.addEventListener("resize",()=>{ei.aspect=window.innerWidth/window.innerHeight,ei.updateProjectionMatrix(),Qi.setSize(window.innerWidth,window.innerHeight)});const Z2={0:new De(11708828),1:new De(14143166),2:new De(15590095)},j2={0:new De(4871531),1:new De(6581373),2:new De(8156786)},$2=new De(16578282),J2=new De(14542576),Q2=new De(6190745),eS=new De(16754773),tS=new De(16743994),wc=new De,Af=new De;function t0(i,e,t){const n=dl({x:i,z:e});if(n==="yard")wc.copy(Qn?J2:$2).lerp(Q2,Dn);else{const o=Et[n];wc.copy(Z2[o]).lerp(j2[o],Dn)}let s=0,r=!1;for(const o of zt.warmLights){if(o.light.intensity<=.05||o.light.parent&&!o.light.parent.visible||o.zone==="yard"!==(n==="yard"))continue;const l=i-o.light.position.x,c=e-o.light.position.z,u=l*l+c*c,h=Math.max(3.2,o.light.distance*.85);if(u<h*h){const d=Math.sqrt(u),_=Math.pow(1-d/h,1.5)*Math.min(1,o.light.intensity/3);o.zone==="kitchen"&&Et.kitchen===0&&_>s&&(r=!0),s=Math.min(.78,s+_*(.42+Dn*.36))}}if(t.copy(wc),s>.01){const o=r?tS:eS;t.lerp(o,s*.55),t.r=Math.min(1.08,t.r+s*.22),t.g=Math.min(1.02,t.g+s*.13),t.b=Math.min(.96,t.b+s*.04)}return n==="yard"?zi.lerp(.78,.42,Dn):zi.lerp(.72,.48,Dn)}function nS(i,e){return t0(i.x,i.z,e)}function Ec(i,e){const t=t0(i.group.position.x,i.group.position.z,Af);i.setLighting(Af,t,e)}let Rf=performance.now(),Ns=0;const Ac=new De;function n0(i){requestAnimationFrame(n0);const e=Math.min(.05,(i-Rf)/1e3);Rf=i,Ns+=e,e0(e),Dn+=((ks?1:0)-Dn)*Math.min(1,e*3.8);const n=Qn?I2:Yp;Ac.copy(n).lerp(D2,Dn),An.background.copy(Ac),An.fog.color.copy(Ac),Kn.intensity=zi.lerp(Qn?1.45:1.55,.14,Dn),Kn.color.setRGB(zi.lerp(1,.48,Dn),zi.lerp(.9,.58,Dn),zi.lerp(.75,.85,Dn)),qp.intensity=zi.lerp(.92,.21,Dn),zt.setNight(Dn);const s=Nt.getActiveStationIds();zt.setActiveStations(s);const r=s.has("stove"),o=s.has("workbench"),a=s.has("utekok");for(const f of zt.warmLights){const S=(!f.light.parent||f.light.parent.visible)&&Et[f.zone]>=f.minTier,y=1+Math.sin(Ns*7.5+f.light.position.x*2)*f.flicker*.25+Math.sin(Ns*13.2)*f.flicker*.12,I=f.zone==="kitchen"?Et.kitchen===0?.48:Et.kitchen===1?.54:.6:f.zone==="workshop"&&o?.55:.18,L=zi.lerp(I,1.35,Dn);let P=1;f.zone==="kitchen"&&r&&(P=Et.kitchen===0?1.48:1.25),f.zone==="workshop"&&o&&(P=1.38),f.zone==="yard"&&a&&f.light.position.x<-5&&(P=1.32),f.light.intensity=S?f.baseIntensity*L*y*P:0}const l=_n==="carry_store";if(Sc(ct,xr,l?bf*G2:bf,e))ct.setAnim(l?"carry_box":gn==="carry_serve"?"carry":"walk");else if(Xt)if(Et[Xt.zone]>=Xt.minTier)if(ou(Xt.id),Nt.reserve(Xt.id,"player"),Ae=Xt,Xt=null,ct.setFlipX(mf(Ae)),ct.setFacingAngle(Math.atan2(Ae.faceTarget.x-Ae.standPos.x,Ae.faceTarget.z-Ae.standPos.z)),ct.setAnim(Da(Ae.verb,yf,{tier:Et[Ae.zone],anchor:Ae,craftCategory:li})),Bt(Ae.id==="workbench"?Sr[li].workToast:Ae.activeToast(Et[Ae.zone])),gn==="chop"&&Ae.id==="counter")zs=3.4;else if(gn==="cook"&&Ae.id==="stove")zs=3.8;else if(Mi&&Xn(Ae.id))Gs=z2,ct.setAnim("eat");else if(gn==="carry_serve"&&Ae.id==="table_serve"){const f=Zt.completeMealCook(Et.kitchen);Vi=!0,zt.setMealServed(!0);const v=f.leveledUp?" · Matlagning NIVA UPP!":"";Bt(`Mat serverad! +${f.yieldMeals} Måltid (+28 XP)${v}`),X2(),gn="served_pause",zs=1.1}else if(_n==="craft"&&Ae.id==="workbench")Tr=3.6;else if(_n==="carry_store"&&Ae.id==="hall_storage"){const f=Zt.completeWorkbenchCraft("player",Et.workshop);zt.setCraftStored(!1),ct.setAnim("place_box");const v=f.unlockedGear?` · Ny: ${f.unlockedGear}!`:"";Bt(`${Sr[li].doneToast} +${f.virkeGain} Virke (+${Sr[li].xp} XP)${v}`),_n="stored_pause",Tr=V2}else(Ae.id==="well"||Ae.id==="radio"||Ae.id==="bed"||Ae.id==="utekok")&&(ho=2.8);else Bt(Xt.coldMessage),Xt=null,Ae=null,gn="none",ct.setAnim("idle");else if(Ae)if(Et[Ae.zone]>=Ae.minTier){if(_n==="stored_pause"&&Ae.id==="hall_storage"?ct.setAnim("place_box"):ct.setAnim(Mi&&Xn(Ae.id)?"eat":Da(Ae.verb,yf,{tier:Et[Ae.zone],anchor:Ae,craftCategory:li})),Mi&&Xn(Ae.id)&&(Gs-=e,Gs<=0&&q2()),ho>0&&(ho-=e,ho<=0&&Ae)){const f=Ae.id;if(f==="workbench"){const v=Zt.completeWorkbenchCraft("player",Et.workshop),S=v.unlockedGear?` · Ny: ${v.unlockedGear}!`:"";Bt(`+${v.virkeGain} Virke (+24 Snickeri XP)${S}`)}else if(f==="well"){const v=Zt.completeWellDraw("player",Et.yard);Bt(`+${v.waterGain} Vatten (+18 Överlevnad XP)`)}else if(f==="radio"){const v=Zt.completeRadioScan("player");Bt(`Radiosignal #${v.signals} mottagen! (+25 Överlevnad XP)`)}else if(f==="bed")Zt.completeBedRest("player",Et.bedroom),Bt("Utvilad! +Energi & +Värme");else if(f==="utekok"){const v=Zt.completeMealCook(Et.yard);Bt(`Utekök klart! +${v.yieldMeals} Måltider (+28 XP)`)}ho=4.2}if(gn!=="none"&&(zs-=e,zs<=0))if(gn==="chop"){const f=Nt.get("stove");f&&(gn="cook",pi(f.standPos,f,!0))}else if(gn==="cook"){const f=Nt.get("table_serve");f&&(gn="carry_serve",pi(f.standPos,f,!0),Bt("Carrying hot stew to the kitchen table..."))}else gn==="served_pause"&&(Nt.releaseByOccupant("player"),Ae=null,gn="none",ct.setAnim("idle"));if(_n!=="none"&&(Tr-=e,Tr<=0))if(_n==="craft"){const f=Nt.get("hall_storage");f&&(_n="carry_store",pi(f.standPos,f,!1,!0),Bt(Sr[li].carryToast))}else _n==="stored_pause"&&(zt.setCraftStored(!0),Nt.releaseByOccupant("player"),Ae=null,_n="none",ct.setAnim("idle"))}else Nt.releaseByOccupant("player"),Ae=null,gn="none",ct.setAnim("idle");else ct.setAnim("idle");{const f=Nt.get("workbench"),v=!!f&&Et[f.zone]>=f.minTier,S=(Ae==null?void 0:Ae.id)==="workbench"||(Xt==null?void 0:Xt.id)==="workbench",y=(ot==null?void 0:ot.id)==="workbench",I=(ci==null?void 0:ci.id)==="workbench",L=v&&!ml.isDrawerOpen()&&(I||S||_n==="craft");Rh.setVisible(L);const P=S||_n==="craft"?li:y?xc:li,N=(Ae==null?void 0:Ae.id)==="workbench"||(ot==null?void 0:ot.id)==="workbench";zt.setCraftCategoryProps(P,v&&N),zt.setWorkbenchCrafting(v&&N),Nt.setCraftCategory(P)}let u=null,h=2.45;for(const f of Nt.all()){if(Xn(f.id)||f.id==="table_serve"||Et[f.zone]<f.minTier)continue;const v=Math.hypot(ct.group.position.x-f.standPos.x,ct.group.position.z-f.standPos.z);v<h&&(h=v,u=f)}if(ci=u,ci&&!Ae?((ci.id==="counter"||ci.id==="stove")&&(Zt.get().tableMealServed||Vi)?go.textContent="Mat står på bordet":go.textContent=ci.actionLabel(Et[ci.zone]),go.classList.remove("hidden")):go.classList.add("hidden"),hi.length>0){const f=Xn(Dt==null?void 0:Dt.id)?2.85:1.85;Sc(xt,hi,f,e),xt.setAnim("walk")}else if(Dt)if(Xn(Dt.id)&&((Ae==null?void 0:Ae.id)===Dt.id||(Xt==null?void 0:Xt.id)===Dt.id)){const f=au({x:xt.group.position.x,z:xt.group.position.z},"erik");f?(Dt=f,hi=ms({x:xt.group.position.x,z:xt.group.position.z},f.standPos)):(Dt=null,cs=1.5)}else Et[Dt.zone]>=Dt.minTier&&Nt.reserve(Dt.id,"erik")?(ot=Dt,Dt=null,xt.setFlipX(mf(ot)),xt.setAnim(Da(ot.verb,Mf,{tier:Et[ot.zone],anchor:ot,craftCategory:xc})),Xn(ot.id)?(cs=9.5,Bt("Erik sat down to enjoy the warm stew!")):cs=5.5+Math.random()*2.5):(Dt=null,cs=1.2);else if(xt.setAnim(ot?Da(ot.verb,Mf,{tier:Et[ot.zone],anchor:ot,craftCategory:xc}):"idle"),cs-=e,cs<=0){if(ot){if(Xn(ot.id)&&(Vi||Zt.get().tableMealServed)){const v=Mi||Xn(Ae==null?void 0:Ae.id)||Xn(Xt==null?void 0:Xt.id),S=Zt.eatTableMeal("erik",!v);v||(Vi=!1,zt.setMealServed(!1)),Bt(`Erik åt upp grytan! +${S.hungerGain} Hunger, +${S.humorGain} Humör`)}else if(ot.id==="workbench"){const v=Zt.completeWorkbenchCraft("erik",Et.workshop);Bt(`Erik snickrade: +${v.virkeGain} Virke`)}else if(ot.id==="well"){const v=Zt.completeWellDraw("erik",Et.yard);Bt(`Erik hämtade vatten: +${v.waterGain} Vatten`)}Nt.releaseByOccupant("erik"),ot=null}const f=Math.random()<.72?Nt.pickNpcAnchor("erik",Et,H2):null;f?(Dt=f,hi=ms({x:xt.group.position.x,z:xt.group.position.z},f.standPos)):(Cr=(Cr+1)%rl.length,hi=ms({x:xt.group.position.x,z:xt.group.position.z},rl[Cr]),cs=3+Math.random()*2.2)}_n==="stored_pause"&&(Ae==null?void 0:Ae.id)==="hall_storage"?(ct.setAnim("place_box"),ct.setFacingAngle(Math.PI),ct.setPlaybackRate(1),ct.getFrame()>=3&&zt.setCraftStored(!0)):ct.setPlaybackRate(1),zt.setStationOccupied("workbench",null);let d=!1,p=!1;for(const f of Vp){const v=(Ae==null?void 0:Ae.id)===f&&xr.length===0?{occupant:"player",variant:"eat"}:(ot==null?void 0:ot.id)===f&&hi.length===0?{occupant:"erik",variant:"eat"}:null;zt.setStationOccupied(f,v),(v==null?void 0:v.occupant)==="player"&&(d=!0),(v==null?void 0:v.occupant)==="erik"&&(p=!0)}ct.group.visible=!d,xt.group.visible=!p;const _=(Ae==null?void 0:Ae.id)==="workbench"&&xr.length===0,x=(ot==null?void 0:ot.id)==="workbench"&&hi.length===0,g=_n==="stored_pause"&&(Ae==null?void 0:Ae.id)==="hall_storage"&&xr.length===0;Jd(ct,_||g),Jd(xt,x),_&&Ae&&(ct.group.position.x=Ae.standPos.x+wf.x,ct.group.position.z=Ae.standPos.z+wf.z,ct.setFlipX(!1),ct.setFacingAngle(Math.atan2(Ae.faceTarget.x-Ae.standPos.x,Ae.faceTarget.z-Ae.standPos.z))),x&&ot&&(xt.group.position.x=ot.standPos.x+Tf.x,xt.group.position.z=ot.standPos.z+Tf.z,xt.setFlipX(!1));{const f=ct.group.position,v=xt.group.position,S=v.x-f.x,y=v.z-f.z,I=Math.hypot(S,y);if(I>.001&&I<.72&&xr.length===0&&hi.length===0){const N=(.72-I)*.5,A=S/I,M=y/I;ot?Ae||(f.x-=A*N,f.z-=M*N):(v.x+=A*N,v.z+=M*N)}const L=il({x:f.x,z:f.z});f.x=L.x,f.z=L.z;const P=il({x:v.x,z:v.z});v.x=P.x,v.z=P.z}if(vc.length>0?(Sc(ki,vc,1.45,e),ki.setAnim("walk")):(ki.setAnim("idle"),yc-=e,yc<=0&&(Mc=(Mc+1)%Ef.length,vc=ms({x:ki.group.position.x,z:ki.group.position.z},Ef[Mc]),yc=2.8+Math.random()*3)),Ec(ct,e),Ec(xt,e),Ec(ki,e),ct.update(e,ei),xt.update(e,ei),ki.update(e,ei),zt.updateStationStates(e,ei,nS),zt.updateProps(Ns,ei),Nt.update(e,Ns,Et),window.__hd2dState={playerAnim:ct.getAnim(),playerFrame:ct.getFrame(),playerPos:{x:+ct.group.position.x.toFixed(2),z:+ct.group.position.z.toFixed(2)},playerWallViolation:_f({x:ct.group.position.x,z:ct.group.position.z}),erikPos:{x:+xt.group.position.x.toFixed(2),z:+xt.group.position.z.toFixed(2)},erikWallViolation:_f({x:xt.group.position.x,z:xt.group.position.z}),zoneTiers:{...Et},isNight:ks,workingStation:(Ae==null?void 0:Ae.id)??null,erikStation:(ot==null?void 0:ot.id)??null,erikAnim:xt.getAnim(),mealStep:gn,mealServed:Vi,playerEatingMeal:Mi,playerEatTimer:+Gs.toFixed(2),workshopStep:_n,craftCategory:li,craftPickerVisible:Rh.isVisible(),activeStations:[...s],stationStates:zt.getStationStates(),charMode:Gi,playerGlbLoaded:ct.isGlbLoaded(),playerYawDeg:Math.round(ct.getYaw()*180/Math.PI),playerVisible:ct.group.visible,erikVisible:xt.group.visible},us&&(zt.sightConePivot.rotation.y=Math.PI*.85+Math.sin(Ns*.75)*.52),mo<.55){mo+=e;const f=mo/.55;Ki.scale.setScalar(.6+f*1.45),Ki.material.opacity=(1-f)*.85,mo>=.55&&(Ki.visible=!1)}for(let f=Xa.length-1;f>=0;f--){const v=Xa[f];if(v.life+=e,v.life>=v.maxLife){An.remove(v.mesh),v.mesh.material.dispose(),Xa.splice(f,1);continue}v.vel.y-=4.2*e,v.mesh.position.addScaledVector(v.vel,e);const S=v.life/v.maxLife;v.mesh.scale.setScalar(1-S*.7),v.mesh.material.opacity=(1-S)*.9}if(Qn){const f=su.attributes.position;for(let v=0;v<pl;v++){let S=f.getY(v)-Kp[v]*e,y=f.getX(v)+Math.sin(Ns*1.2+v)*.35*e;S<.1&&(S=13.5,y=(Math.random()-.5)*32),f.setXY(v,y,S)}f.needsUpdate=!0}Qi.render(An,ei)}window.__hd2dGoToStation=i=>hu(i);window.__hd2dStartMealFlow=()=>Jp();window.__hd2dProject=(i,e,t)=>{const n=new D(i,e,t).project(ei),s=$i.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}};window.__hd2dStartWorkshopFlow=i=>lu(i);window.__hd2dSetCraftCategory=i=>Wp(i)?(Qp(i),!0):!1;window.__hd2dWalkPlayerTo=(i,e)=>pi({x:i,z:e},null);window.__hd2dGameState=()=>Zt.get();window.__hd2dOpenSheet=i=>ml.open(i);window.__hd2dCloseSheet=()=>ml.close();window.__hd2dAssignErik=i=>{const e=Nt.get(i);return!e||Et[e.zone]<e.minTier?!1:(Nt.releaseByOccupant("erik"),ot=null,Dt=e,hi=ms({x:xt.group.position.x,z:xt.group.position.z},e.standPos),!0)};e0(1);requestAnimationFrame(n0);
