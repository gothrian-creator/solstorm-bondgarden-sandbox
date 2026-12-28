var um=Object.defineProperty;var fm=(i,t,e)=>t in i?um(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var ce=(i,t,e)=>fm(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const mh="175",pm=0,Cu=1,mm=2,l0=1,c0=2,cs=3,Gs=0,jn=1,Kn=2,Os=0,no=1,Ko=2,Ru=3,Pu=4,gm=5,lr=100,_m=101,vm=102,xm=103,ym=104,Mm=200,Sm=201,bm=202,wm=203,gd=204,_d=205,Tm=206,Em=207,Am=208,Cm=209,Rm=210,Pm=211,Lm=212,Dm=213,Im=214,vd=0,xd=1,yd=2,co=3,Md=4,Sd=5,bd=6,wd=7,d0=0,km=1,Um=2,Bs=0,Nm=1,Fm=2,zm=3,h0=4,Om=5,Bm=6,Hm=7,u0=300,ho=301,uo=302,Td=303,Ed=304,zl=306,xs=1e3,zi=1001,Ad=1002,Gi=1003,Gm=1004,Da=1005,Gn=1006,hc=1007,pr=1008,ys=1009,f0=1010,p0=1011,ea=1012,gh=1013,br=1014,us=1015,pa=1016,_h=1017,vh=1018,na=1020,m0=35902,g0=1021,_0=1022,Oi=1023,v0=1024,x0=1025,ia=1026,sa=1027,y0=1028,xh=1029,M0=1030,yh=1031,Mh=1033,vl=33776,xl=33777,yl=33778,Ml=33779,Cd=35840,Rd=35841,Pd=35842,Ld=35843,Dd=36196,Id=37492,kd=37496,Ud=37808,Nd=37809,Fd=37810,zd=37811,Od=37812,Bd=37813,Hd=37814,Gd=37815,Vd=37816,Wd=37817,Xd=37818,qd=37819,Yd=37820,Zd=37821,Sl=36492,$d=36494,Kd=36495,S0=36283,jd=36284,Jd=36285,Qd=36286,Vm=3200,Wm=3201,b0=0,Xm=1,Us="",nn="srgb",fo="srgb-linear",Cl="linear",rn="srgb",Ir=7680,Lu=519,qm=512,Ym=513,Zm=514,w0=515,$m=516,Km=517,jm=518,Jm=519,th=35044,Du="300 es",fs=2e3,Rl=2001;class xo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Iu=1234567;const io=Math.PI/180,ra=180/Math.PI;function Ki(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]+"-"+Xn[t&255]+Xn[t>>8&255]+"-"+Xn[t>>16&15|64]+Xn[t>>24&255]+"-"+Xn[e&63|128]+Xn[e>>8&255]+"-"+Xn[e>>16&255]+Xn[e>>24&255]+Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function Sh(i,t){return(i%t+t)%t}function Qm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function tg(i,t,e){return i!==t?(e-i)/(t-i):0}function jo(i,t,e){return(1-e)*i+e*t}function eg(i,t,e,n){return jo(i,t,1-Math.exp(-e*n))}function ng(i,t=1){return t-Math.abs(Sh(i,t*2)-t)}function ig(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function sg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function rg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function og(i,t){return i+Math.random()*(t-i)}function ag(i){return i*(.5-Math.random())}function lg(i){i!==void 0&&(Iu=i);let t=Iu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cg(i){return i*io}function dg(i){return i*ra}function hg(i){return(i&i-1)===0&&i!==0}function ug(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function pg(i,t,e,n,s){const r=Math.cos,o=Math.sin,l=r(e/2),c=o(e/2),d=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),m=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(l*h,c*u,c*f,l*d);break;case"YZY":i.set(c*f,l*h,c*u,l*d);break;case"ZXZ":i.set(c*u,c*f,l*h,l*d);break;case"XZX":i.set(l*h,c*x,c*m,l*d);break;case"YXY":i.set(c*m,l*h,c*x,l*d);break;case"ZYZ":i.set(c*x,c*m,l*h,l*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ni(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ks={DEG2RAD:io,RAD2DEG:ra,generateUUID:Ki,clamp:Pe,euclideanModulo:Sh,mapLinear:Qm,inverseLerp:tg,lerp:jo,damp:eg,pingpong:ng,smoothstep:ig,smootherstep:sg,randInt:rg,randFloat:og,randFloatSpread:ag,seededRandom:lg,degToRad:cg,radToDeg:dg,isPowerOfTwo:hg,ceilPowerOfTwo:ug,floorPowerOfTwo:fg,setQuaternionFromProperEuler:pg,normalize:en,denormalize:Ni};class ft{constructor(t=0,e=0){ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ee{constructor(t,e,n,s,r,o,l,c,d){Ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,c,d)}set(t,e,n,s,r,o,l,c,d){const h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],c=n[6],d=n[1],h=n[4],u=n[7],f=n[2],m=n[5],x=n[8],M=s[0],g=s[3],p=s[6],A=s[1],C=s[4],E=s[7],U=s[2],k=s[5],N=s[8];return r[0]=o*M+l*A+c*U,r[3]=o*g+l*C+c*k,r[6]=o*p+l*E+c*N,r[1]=d*M+h*A+u*U,r[4]=d*g+h*C+u*k,r[7]=d*p+h*E+u*N,r[2]=f*M+m*A+x*U,r[5]=f*g+m*C+x*k,r[8]=f*p+m*E+x*N,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],d=t[7],h=t[8];return e*o*h-e*l*d-n*r*h+n*l*c+s*r*d-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],d=t[7],h=t[8],u=h*o-l*d,f=l*c-h*r,m=d*r-o*c,x=e*u+n*f+s*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/x;return t[0]=u*M,t[1]=(s*d-h*n)*M,t[2]=(l*n-s*o)*M,t[3]=f*M,t[4]=(h*e-s*c)*M,t[5]=(s*r-l*e)*M,t[6]=m*M,t[7]=(n*c-d*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){const c=Math.cos(r),d=Math.sin(r);return this.set(n*c,n*d,-n*(c*o+d*l)+o+t,-s*d,s*c,-s*(-d*o+c*l)+l+e,0,0,1),this}scale(t,e){return this.premultiply(uc.makeScale(t,e)),this}rotate(t){return this.premultiply(uc.makeRotation(-t)),this}translate(t,e){return this.premultiply(uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const uc=new Ee;function T0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function oa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function mg(){const i=oa("canvas");return i.style.display="block",i}const ku={};function bl(i){i in ku||(ku[i]=!0,console.warn(i))}function gg(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function _g(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function vg(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Uu=new Ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new Ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xg(){const i={enabled:!0,workingColorSpace:fo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===rn&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===rn&&(s.r=so(s.r),s.g=so(s.g),s.b=so(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Us?Cl:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fo]:{primaries:t,whitePoint:n,transfer:Cl,toXYZ:Uu,fromXYZ:Nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:rn,toXYZ:Uu,fromXYZ:Nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}const $e=xg();function gs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function so(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let kr;class yg{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{kr===void 0&&(kr=oa("canvas")),kr.width=t.width,kr.height=t.height;const s=kr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=kr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=oa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=gs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gs(e[n]/255)*255):e[n]=gs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Mg=0;class bh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=Ki(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(fc(s[o].image)):r.push(fc(s[o]))}else r=fc(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function fc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?yg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sg=0;class Jn extends xo{constructor(t=Jn.DEFAULT_IMAGE,e=Jn.DEFAULT_MAPPING,n=zi,s=zi,r=Gn,o=pr,l=Oi,c=ys,d=Jn.DEFAULT_ANISOTROPY,h=Us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=Ki(),this.name="",this.source=new bh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=d,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ft(0,0),this.repeat=new ft(1,1),this.center=new ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==u0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xs:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case Ad:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xs:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case Ad:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=u0;Jn.DEFAULT_ANISOTROPY=1;class an{constructor(t=0,e=0,n=0,s=1){an.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,d=c[0],h=c[4],u=c[8],f=c[1],m=c[5],x=c[9],M=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-M)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+M)<.1&&Math.abs(x+g)<.1&&Math.abs(d+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const C=(d+1)/2,E=(m+1)/2,U=(p+1)/2,k=(h+f)/4,N=(u+M)/4,R=(x+g)/4;return C>E&&C>U?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=k/n,r=N/n):E>U?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=k/s,r=R/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=N/r,s=R/r),this.set(n,s,r,e),this}let A=Math.sqrt((g-x)*(g-x)+(u-M)*(u-M)+(f-h)*(f-h));return Math.abs(A)<.001&&(A=1),this.x=(g-x)/A,this.y=(u-M)/A,this.z=(f-h)/A,this.w=Math.acos((d+m+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this.w=Pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this.w=Pe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class bg extends xo{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new an(0,0,t,e),this.scissorTest=!1,this.viewport=new an(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Jn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let l=0;l<o;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new bh(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wr extends bg{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class E0 extends Jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Gi,this.minFilter=Gi,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class wg extends Jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Gi,this.minFilter=Gi,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ma{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let c=n[s+0],d=n[s+1],h=n[s+2],u=n[s+3];const f=r[o+0],m=r[o+1],x=r[o+2],M=r[o+3];if(l===0){t[e+0]=c,t[e+1]=d,t[e+2]=h,t[e+3]=u;return}if(l===1){t[e+0]=f,t[e+1]=m,t[e+2]=x,t[e+3]=M;return}if(u!==M||c!==f||d!==m||h!==x){let g=1-l;const p=c*f+d*m+h*x+u*M,A=p>=0?1:-1,C=1-p*p;if(C>Number.EPSILON){const U=Math.sqrt(C),k=Math.atan2(U,p*A);g=Math.sin(g*k)/U,l=Math.sin(l*k)/U}const E=l*A;if(c=c*g+f*E,d=d*g+m*E,h=h*g+x*E,u=u*g+M*E,g===1-l){const U=1/Math.sqrt(c*c+d*d+h*h+u*u);c*=U,d*=U,h*=U,u*=U}}t[e]=c,t[e+1]=d,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const l=n[s],c=n[s+1],d=n[s+2],h=n[s+3],u=r[o],f=r[o+1],m=r[o+2],x=r[o+3];return t[e]=l*x+h*u+c*m-d*f,t[e+1]=c*x+h*f+d*u-l*m,t[e+2]=d*x+h*m+l*f-c*u,t[e+3]=h*x-l*u-c*f-d*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,c=Math.sin,d=l(n/2),h=l(s/2),u=l(r/2),f=c(n/2),m=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=f*h*u+d*m*x,this._y=d*m*u-f*h*x,this._z=d*h*x+f*m*u,this._w=d*h*u-f*m*x;break;case"YXZ":this._x=f*h*u+d*m*x,this._y=d*m*u-f*h*x,this._z=d*h*x-f*m*u,this._w=d*h*u+f*m*x;break;case"ZXY":this._x=f*h*u-d*m*x,this._y=d*m*u+f*h*x,this._z=d*h*x+f*m*u,this._w=d*h*u-f*m*x;break;case"ZYX":this._x=f*h*u-d*m*x,this._y=d*m*u+f*h*x,this._z=d*h*x-f*m*u,this._w=d*h*u+f*m*x;break;case"YZX":this._x=f*h*u+d*m*x,this._y=d*m*u+f*h*x,this._z=d*h*x-f*m*u,this._w=d*h*u-f*m*x;break;case"XZY":this._x=f*h*u-d*m*x,this._y=d*m*u-f*h*x,this._z=d*h*x+f*m*u,this._w=d*h*u+f*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],c=e[9],d=e[2],h=e[6],u=e[10],f=n+l+u;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-d)*m,this._z=(o-s)*m}else if(n>l&&n>u){const m=2*Math.sqrt(1+n-l-u);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+d)/m}else if(l>u){const m=2*Math.sqrt(1+l-n-u);this._w=(r-d)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{const m=2*Math.sqrt(1+u-n-l);this._w=(o-s)/m,this._x=(r+d)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,c=e._y,d=e._z,h=e._w;return this._x=n*h+o*l+s*d-r*c,this._y=s*h+o*c+r*l-n*d,this._z=r*h+o*d+n*c-s*l,this._w=o*h-n*l-s*c-r*d,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let l=o*t._w+n*t._x+s*t._y+r*t._z;if(l<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,l=-l):this.copy(t),l>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-l*l;if(c<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const d=Math.sqrt(c),h=Math.atan2(d,l),u=Math.sin((1-e)*h)/d,f=Math.sin(e*h)/d;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,n=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,c=t.w,d=2*(o*s-l*n),h=2*(l*e-r*s),u=2*(r*n-o*e);return this.x=e+c*d+o*u-l*h,this.y=n+c*h+l*d-r*u,this.z=s+c*u+r*h-o*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*o-n*c,this.z=n*l-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pc.copy(this).projectOnVector(t),this.sub(pc)}reflect(t){return this.sub(pc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pc=new O,Fu=new ma;class yo{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Ri):Ri.fromBufferAttribute(r,o),Ri.applyMatrix4(t.matrixWorld),this.expandByPoint(Ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ia.copy(n.boundingBox)),Ia.applyMatrix4(t.matrixWorld),this.union(Ia)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ri),Ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ko),ka.subVectors(this.max,ko),Ur.subVectors(t.a,ko),Nr.subVectors(t.b,ko),Fr.subVectors(t.c,ko),As.subVectors(Nr,Ur),Cs.subVectors(Fr,Nr),Qs.subVectors(Ur,Fr);let e=[0,-As.z,As.y,0,-Cs.z,Cs.y,0,-Qs.z,Qs.y,As.z,0,-As.x,Cs.z,0,-Cs.x,Qs.z,0,-Qs.x,-As.y,As.x,0,-Cs.y,Cs.x,0,-Qs.y,Qs.x,0];return!mc(e,Ur,Nr,Fr,ka)||(e=[1,0,0,0,1,0,0,0,1],!mc(e,Ur,Nr,Fr,ka))?!1:(Ua.crossVectors(As,Cs),e=[Ua.x,Ua.y,Ua.z],mc(e,Ur,Nr,Fr,ka))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ss),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ss=[new O,new O,new O,new O,new O,new O,new O,new O],Ri=new O,Ia=new yo,Ur=new O,Nr=new O,Fr=new O,As=new O,Cs=new O,Qs=new O,ko=new O,ka=new O,Ua=new O,tr=new O;function mc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){tr.fromArray(i,r);const l=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),c=t.dot(tr),d=e.dot(tr),h=n.dot(tr);if(Math.max(-Math.max(c,d,h),Math.min(c,d,h))>l)return!1}return!0}const Tg=new yo,Uo=new O,gc=new O;class ga{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Tg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Uo.subVectors(t,this.center);const e=Uo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Uo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Uo.copy(t.center).add(gc)),this.expandByPoint(Uo.copy(t.center).sub(gc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const rs=new O,_c=new O,Na=new O,Rs=new O,vc=new O,Fa=new O,xc=new O;class Ol{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(rs.copy(this.origin).addScaledVector(this.direction,e),rs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_c.copy(t).add(e).multiplyScalar(.5),Na.copy(e).sub(t).normalize(),Rs.copy(this.origin).sub(_c);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Na),l=Rs.dot(this.direction),c=-Rs.dot(Na),d=Rs.lengthSq(),h=Math.abs(1-o*o);let u,f,m,x;if(h>0)if(u=o*c-l,f=o*l-c,x=r*h,u>=0)if(f>=-x)if(f<=x){const M=1/h;u*=M,f*=M,m=u*(u+o*f+2*l)+f*(o*u+f+2*c)+d}else f=r,u=Math.max(0,-(o*f+l)),m=-u*u+f*(f+2*c)+d;else f=-r,u=Math.max(0,-(o*f+l)),m=-u*u+f*(f+2*c)+d;else f<=-x?(u=Math.max(0,-(-o*r+l)),f=u>0?-r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+d):f<=x?(u=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+d):(u=Math.max(0,-(o*r+l)),f=u>0?r:Math.min(Math.max(-r,-c),r),m=-u*u+f*(f+2*c)+d);else f=o>0?-r:r,u=Math.max(0,-(o*f+l)),m=-u*u+f*(f+2*c)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_c).addScaledVector(Na,f),m}intersectSphere(t,e){rs.subVectors(t.center,this.origin);const n=rs.dot(this.direction),s=rs.dot(rs)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),l=n-o,c=n+o;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,c;const d=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return d>=0?(n=(t.min.x-f.x)*d,s=(t.max.x-f.x)*d):(n=(t.max.x-f.x)*d,s=(t.min.x-f.x)*d),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,rs)!==null}intersectTriangle(t,e,n,s,r){vc.subVectors(e,t),Fa.subVectors(n,t),xc.crossVectors(vc,Fa);let o=this.direction.dot(xc),l;if(o>0){if(s)return null;l=1}else if(o<0)l=-1,o=-o;else return null;Rs.subVectors(this.origin,t);const c=l*this.direction.dot(Fa.crossVectors(Rs,Fa));if(c<0)return null;const d=l*this.direction.dot(vc.cross(Rs));if(d<0||c+d>o)return null;const h=-l*Rs.dot(xc);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ln{constructor(t,e,n,s,r,o,l,c,d,h,u,f,m,x,M,g){ln.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,c,d,h,u,f,m,x,M,g)}set(t,e,n,s,r,o,l,c,d,h,u,f,m,x,M,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=l,p[13]=c,p[2]=d,p[6]=h,p[10]=u,p[14]=f,p[3]=m,p[7]=x,p[11]=M,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ln().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/zr.setFromMatrixColumn(t,0).length(),r=1/zr.setFromMatrixColumn(t,1).length(),o=1/zr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),c=Math.cos(s),d=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*h,m=o*u,x=l*h,M=l*u;e[0]=c*h,e[4]=-c*u,e[8]=d,e[1]=m+x*d,e[5]=f-M*d,e[9]=-l*c,e[2]=M-f*d,e[6]=x+m*d,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,m=c*u,x=d*h,M=d*u;e[0]=f+M*l,e[4]=x*l-m,e[8]=o*d,e[1]=o*u,e[5]=o*h,e[9]=-l,e[2]=m*l-x,e[6]=M+f*l,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,m=c*u,x=d*h,M=d*u;e[0]=f-M*l,e[4]=-o*u,e[8]=x+m*l,e[1]=m+x*l,e[5]=o*h,e[9]=M-f*l,e[2]=-o*d,e[6]=l,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,m=o*u,x=l*h,M=l*u;e[0]=c*h,e[4]=x*d-m,e[8]=f*d+M,e[1]=c*u,e[5]=M*d+f,e[9]=m*d-x,e[2]=-d,e[6]=l*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,m=o*d,x=l*c,M=l*d;e[0]=c*h,e[4]=M-f*u,e[8]=x*u+m,e[1]=u,e[5]=o*h,e[9]=-l*h,e[2]=-d*h,e[6]=m*u+x,e[10]=f-M*u}else if(t.order==="XZY"){const f=o*c,m=o*d,x=l*c,M=l*d;e[0]=c*h,e[4]=-u,e[8]=d*h,e[1]=f*u+M,e[5]=o*h,e[9]=m*u-x,e[2]=x*u-m,e[6]=l*h,e[10]=M*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Eg,t,Ag)}lookAt(t,e,n){const s=this.elements;return di.subVectors(t,e),di.lengthSq()===0&&(di.z=1),di.normalize(),Ps.crossVectors(n,di),Ps.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Ps.crossVectors(n,di)),Ps.normalize(),za.crossVectors(di,Ps),s[0]=Ps.x,s[4]=za.x,s[8]=di.x,s[1]=Ps.y,s[5]=za.y,s[9]=di.y,s[2]=Ps.z,s[6]=za.z,s[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],c=n[8],d=n[12],h=n[1],u=n[5],f=n[9],m=n[13],x=n[2],M=n[6],g=n[10],p=n[14],A=n[3],C=n[7],E=n[11],U=n[15],k=s[0],N=s[4],R=s[8],b=s[12],T=s[1],F=s[5],Q=s[9],et=s[13],ct=s[2],lt=s[6],ht=s[10],yt=s[14],dt=s[3],zt=s[7],$t=s[11],ne=s[15];return r[0]=o*k+l*T+c*ct+d*dt,r[4]=o*N+l*F+c*lt+d*zt,r[8]=o*R+l*Q+c*ht+d*$t,r[12]=o*b+l*et+c*yt+d*ne,r[1]=h*k+u*T+f*ct+m*dt,r[5]=h*N+u*F+f*lt+m*zt,r[9]=h*R+u*Q+f*ht+m*$t,r[13]=h*b+u*et+f*yt+m*ne,r[2]=x*k+M*T+g*ct+p*dt,r[6]=x*N+M*F+g*lt+p*zt,r[10]=x*R+M*Q+g*ht+p*$t,r[14]=x*b+M*et+g*yt+p*ne,r[3]=A*k+C*T+E*ct+U*dt,r[7]=A*N+C*F+E*lt+U*zt,r[11]=A*R+C*Q+E*ht+U*$t,r[15]=A*b+C*et+E*yt+U*ne,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],c=t[9],d=t[13],h=t[2],u=t[6],f=t[10],m=t[14],x=t[3],M=t[7],g=t[11],p=t[15];return x*(+r*c*u-s*d*u-r*l*f+n*d*f+s*l*m-n*c*m)+M*(+e*c*m-e*d*f+r*o*f-s*o*m+s*d*h-r*c*h)+g*(+e*d*u-e*l*m-r*o*u+n*o*m+r*l*h-n*d*h)+p*(-s*l*h-e*c*u+e*l*f+s*o*u-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],d=t[7],h=t[8],u=t[9],f=t[10],m=t[11],x=t[12],M=t[13],g=t[14],p=t[15],A=u*g*d-M*f*d+M*c*m-l*g*m-u*c*p+l*f*p,C=x*f*d-h*g*d-x*c*m+o*g*m+h*c*p-o*f*p,E=h*M*d-x*u*d+x*l*m-o*M*m-h*l*p+o*u*p,U=x*u*c-h*M*c-x*l*f+o*M*f+h*l*g-o*u*g,k=e*A+n*C+s*E+r*U;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/k;return t[0]=A*N,t[1]=(M*f*r-u*g*r-M*s*m+n*g*m+u*s*p-n*f*p)*N,t[2]=(l*g*r-M*c*r+M*s*d-n*g*d-l*s*p+n*c*p)*N,t[3]=(u*c*r-l*f*r-u*s*d+n*f*d+l*s*m-n*c*m)*N,t[4]=C*N,t[5]=(h*g*r-x*f*r+x*s*m-e*g*m-h*s*p+e*f*p)*N,t[6]=(x*c*r-o*g*r-x*s*d+e*g*d+o*s*p-e*c*p)*N,t[7]=(o*f*r-h*c*r+h*s*d-e*f*d-o*s*m+e*c*m)*N,t[8]=E*N,t[9]=(x*u*r-h*M*r-x*n*m+e*M*m+h*n*p-e*u*p)*N,t[10]=(o*M*r-x*l*r+x*n*d-e*M*d-o*n*p+e*l*p)*N,t[11]=(h*l*r-o*u*r-h*n*d+e*u*d+o*n*m-e*l*m)*N,t[12]=U*N,t[13]=(h*M*s-x*u*s+x*n*f-e*M*f-h*n*g+e*u*g)*N,t[14]=(x*l*s-o*M*s-x*n*c+e*M*c+o*n*g-e*l*g)*N,t[15]=(o*u*s-h*l*s+h*n*c-e*u*c-o*n*f+e*l*f)*N,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,c=t.z,d=r*o,h=r*l;return this.set(d*o+n,d*l-s*c,d*c+s*l,0,d*l+s*c,h*l+n,h*c-s*o,0,d*c-s*l,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,l=e._z,c=e._w,d=r+r,h=o+o,u=l+l,f=r*d,m=r*h,x=r*u,M=o*h,g=o*u,p=l*u,A=c*d,C=c*h,E=c*u,U=n.x,k=n.y,N=n.z;return s[0]=(1-(M+p))*U,s[1]=(m+E)*U,s[2]=(x-C)*U,s[3]=0,s[4]=(m-E)*k,s[5]=(1-(f+p))*k,s[6]=(g+A)*k,s[7]=0,s[8]=(x+C)*N,s[9]=(g-A)*N,s[10]=(1-(f+M))*N,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=zr.set(s[0],s[1],s[2]).length();const o=zr.set(s[4],s[5],s[6]).length(),l=zr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pi.copy(this);const d=1/r,h=1/o,u=1/l;return Pi.elements[0]*=d,Pi.elements[1]*=d,Pi.elements[2]*=d,Pi.elements[4]*=h,Pi.elements[5]*=h,Pi.elements[6]*=h,Pi.elements[8]*=u,Pi.elements[9]*=u,Pi.elements[10]*=u,e.setFromRotationMatrix(Pi),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,o,l=fs){const c=this.elements,d=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let m,x;if(l===fs)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(l===Rl)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=fs){const c=this.elements,d=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*d,m=(n+s)*h;let x,M;if(l===fs)x=(o+r)*u,M=-2*u;else if(l===Rl)x=r*u,M=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=M,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const zr=new O,Pi=new ln,Eg=new O(0,0,0),Ag=new O(1,1,1),Ps=new O,za=new O,di=new O,zu=new ln,Ou=new ma;class Ji{constructor(t=0,e=0,n=0,s=Ji.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],l=s[8],c=s[1],d=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(Pe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,d),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,d),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ji.DEFAULT_ORDER="XYZ";class wh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Cg=0;const Bu=new O,Or=new ma,os=new ln,Oa=new O,No=new O,Rg=new O,Pg=new ma,Hu=new O(1,0,0),Gu=new O(0,1,0),Vu=new O(0,0,1),Wu={type:"added"},Lg={type:"removed"},Br={type:"childadded",child:null},yc={type:"childremoved",child:null};class Rn extends xo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Rn.DEFAULT_UP.clone();const t=new O,e=new Ji,n=new ma,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ln},normalMatrix:{value:new Ee}}),this.matrix=new ln,this.matrixWorld=new ln,this.matrixAutoUpdate=Rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Or.setFromAxisAngle(t,e),this.quaternion.multiply(Or),this}rotateOnWorldAxis(t,e){return Or.setFromAxisAngle(t,e),this.quaternion.premultiply(Or),this}rotateX(t){return this.rotateOnAxis(Hu,t)}rotateY(t){return this.rotateOnAxis(Gu,t)}rotateZ(t){return this.rotateOnAxis(Vu,t)}translateOnAxis(t,e){return Bu.copy(t).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hu,t)}translateY(t){return this.translateOnAxis(Gu,t)}translateZ(t){return this.translateOnAxis(Vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oa.copy(t):Oa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),No.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(No,Oa,this.up):os.lookAt(Oa,No,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),Or.setFromRotationMatrix(os),this.quaternion.premultiply(Or.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wu),Br.child=t,this.dispatchEvent(Br),Br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lg),yc.child=t,this.dispatchEvent(yc),yc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wu),Br.child=t,this.dispatchEvent(Br),Br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,t,Rg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(No,Pg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let d=0,h=c.length;d<h;d++){const u=c[d];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,d=this.material.length;c<d;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){const l=o(t.geometries),c=o(t.materials),d=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),m=o(t.animations),x=o(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),d.length>0&&(n.textures=d),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(l){const c=[];for(const d in l){const h=l[d];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Rn.DEFAULT_UP=new O(0,1,0);Rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Li=new O,as=new O,Mc=new O,ls=new O,Hr=new O,Gr=new O,Xu=new O,Sc=new O,bc=new O,wc=new O,Tc=new an,Ec=new an,Ac=new an;class gi{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Li.subVectors(t,e),s.cross(Li);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Li.subVectors(s,e),as.subVectors(n,e),Mc.subVectors(t,e);const o=Li.dot(Li),l=Li.dot(as),c=Li.dot(Mc),d=as.dot(as),h=as.dot(Mc),u=o*d-l*l;if(u===0)return r.set(0,0,0),null;const f=1/u,m=(d*c-l*h)*f,x=(o*h-l*c)*f;return r.set(1-m-x,x,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(t,e,n,s,r,o,l,c){return this.getBarycoord(t,e,n,s,ls)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ls.x),c.addScaledVector(o,ls.y),c.addScaledVector(l,ls.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Tc.setScalar(0),Ec.setScalar(0),Ac.setScalar(0),Tc.fromBufferAttribute(t,e),Ec.fromBufferAttribute(t,n),Ac.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Tc,r.x),o.addScaledVector(Ec,r.y),o.addScaledVector(Ac,r.z),o}static isFrontFacing(t,e,n,s){return Li.subVectors(n,e),as.subVectors(t,e),Li.cross(as).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),as.subVectors(this.a,this.b),Li.cross(as).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return gi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return gi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return gi.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return gi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return gi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,l;Hr.subVectors(s,n),Gr.subVectors(r,n),Sc.subVectors(t,n);const c=Hr.dot(Sc),d=Gr.dot(Sc);if(c<=0&&d<=0)return e.copy(n);bc.subVectors(t,s);const h=Hr.dot(bc),u=Gr.dot(bc);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*d;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Hr,o);wc.subVectors(t,r);const m=Hr.dot(wc),x=Gr.dot(wc);if(x>=0&&m<=x)return e.copy(r);const M=m*d-c*x;if(M<=0&&d>=0&&x<=0)return l=d/(d-x),e.copy(n).addScaledVector(Gr,l);const g=h*x-m*u;if(g<=0&&u-h>=0&&m-x>=0)return Xu.subVectors(r,s),l=(u-h)/(u-h+(m-x)),e.copy(s).addScaledVector(Xu,l);const p=1/(g+M+f);return o=M*p,l=f*p,e.copy(n).addScaledVector(Hr,o).addScaledVector(Gr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const A0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},Ba={h:0,s:0,l:0};function Cc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class se{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$e.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=$e.workingColorSpace){return this.r=t,this.g=e,this.b=n,$e.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=$e.workingColorSpace){if(t=Sh(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Cc(o,r,t+1/3),this.g=Cc(o,r,t),this.b=Cc(o,r,t-1/3)}return $e.toWorkingColorSpace(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){const n=A0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}copyLinearToSRGB(t){return this.r=so(t.r),this.g=so(t.g),this.b=so(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return $e.fromWorkingColorSpace(qn.copy(this),t),Math.round(Pe(qn.r*255,0,255))*65536+Math.round(Pe(qn.g*255,0,255))*256+Math.round(Pe(qn.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$e.workingColorSpace){$e.fromWorkingColorSpace(qn.copy(this),e);const n=qn.r,s=qn.g,r=qn.b,o=Math.max(n,s,r),l=Math.min(n,s,r);let c,d;const h=(l+o)/2;if(l===o)c=0,d=0;else{const u=o-l;switch(d=h<=.5?u/(o+l):u/(2-o-l),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=d,t.l=h,t}getRGB(t,e=$e.workingColorSpace){return $e.fromWorkingColorSpace(qn.copy(this),e),t.r=qn.r,t.g=qn.g,t.b=qn.b,t}getStyle(t=nn){$e.fromWorkingColorSpace(qn.copy(this),t);const e=qn.r,n=qn.g,s=qn.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ls),this.setHSL(Ls.h+t,Ls.s+e,Ls.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ls),t.getHSL(Ba);const n=jo(Ls.h,Ba.h,e),s=jo(Ls.s,Ba.s,e),r=jo(Ls.l,Ba.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qn=new se;se.NAMES=A0;let Dg=0;class qs extends xo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=no,this.side=Gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gd,this.blendDst=_d,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ir,this.stencilZFail=Ir,this.stencilZPass=Ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==no&&(n.blending=this.blending),this.side!==Gs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==gd&&(n.blendSrc=this.blendSrc),this.blendDst!==_d&&(n.blendDst=this.blendDst),this.blendEquation!==lr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==co&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ir&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ir&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ir&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const l in r){const c=r[l];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Be extends qs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=d0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Cn=new O,Ha=new ft;let Ig=0;class ri{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ig++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=th,this.updateRanges=[],this.gpuType=us,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ha.fromBufferAttribute(this,e),Ha.applyMatrix3(t),this.setXY(e,Ha.x,Ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix3(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ni(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ni(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ni(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ni(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ni(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==th&&(t.usage=this.usage),t}}class C0 extends ri{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class R0 extends ri{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ze extends ri{constructor(t,e,n){super(new Float32Array(t),e,n)}}let kg=0;const bi=new ln,Rc=new Rn,Vr=new O,hi=new yo,Fo=new yo,zn=new O;class xn extends xo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(T0(t)?R0:C0)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,n){return bi.makeTranslation(t,e,n),this.applyMatrix4(bi),this}scale(t,e,n){return bi.makeScale(t,e,n),this.applyMatrix4(bi),this}lookAt(t){return Rc.lookAt(t),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ze(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(zn.addVectors(this.boundingBox.min,hi.min),this.boundingBox.expandByPoint(zn),zn.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(zn)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ga);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(hi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const l=e[r];Fo.setFromBufferAttribute(l),this.morphTargetsRelative?(zn.addVectors(hi.min,Fo.min),hi.expandByPoint(zn),zn.addVectors(hi.max,Fo.max),hi.expandByPoint(zn)):(hi.expandByPoint(Fo.min),hi.expandByPoint(Fo.max))}hi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)zn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(zn));if(e)for(let r=0,o=e.length;r<o;r++){const l=e[r],c=this.morphTargetsRelative;for(let d=0,h=l.count;d<h;d++)zn.fromBufferAttribute(l,d),c&&(Vr.fromBufferAttribute(t,d),zn.add(Vr)),s=Math.max(s,n.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ri(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),l=[],c=[];for(let R=0;R<n.count;R++)l[R]=new O,c[R]=new O;const d=new O,h=new O,u=new O,f=new ft,m=new ft,x=new ft,M=new O,g=new O;function p(R,b,T){d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,T),f.fromBufferAttribute(r,R),m.fromBufferAttribute(r,b),x.fromBufferAttribute(r,T),h.sub(d),u.sub(d),m.sub(f),x.sub(f);const F=1/(m.x*x.y-x.x*m.y);isFinite(F)&&(M.copy(h).multiplyScalar(x.y).addScaledVector(u,-m.y).multiplyScalar(F),g.copy(u).multiplyScalar(m.x).addScaledVector(h,-x.x).multiplyScalar(F),l[R].add(M),l[b].add(M),l[T].add(M),c[R].add(g),c[b].add(g),c[T].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let R=0,b=A.length;R<b;++R){const T=A[R],F=T.start,Q=T.count;for(let et=F,ct=F+Q;et<ct;et+=3)p(t.getX(et+0),t.getX(et+1),t.getX(et+2))}const C=new O,E=new O,U=new O,k=new O;function N(R){U.fromBufferAttribute(s,R),k.copy(U);const b=l[R];C.copy(b),C.sub(U.multiplyScalar(U.dot(b))).normalize(),E.crossVectors(k,b);const F=E.dot(c[R])<0?-1:1;o.setXYZW(R,C.x,C.y,C.z,F)}for(let R=0,b=A.length;R<b;++R){const T=A[R],F=T.start,Q=T.count;for(let et=F,ct=F+Q;et<ct;et+=3)N(t.getX(et+0)),N(t.getX(et+1)),N(t.getX(et+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ri(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new O,r=new O,o=new O,l=new O,c=new O,d=new O,h=new O,u=new O;if(t)for(let f=0,m=t.count;f<m;f+=3){const x=t.getX(f+0),M=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,M),d.fromBufferAttribute(n,g),l.add(h),c.add(h),d.add(h),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(g,d.x,d.y,d.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)zn.fromBufferAttribute(t,e),zn.normalize(),t.setXYZ(e,zn.x,zn.y,zn.z)}toNonIndexed(){function t(l,c){const d=l.array,h=l.itemSize,u=l.normalized,f=new d.constructor(c.length*h);let m=0,x=0;for(let M=0,g=c.length;M<g;M++){l.isInterleavedBufferAttribute?m=c[M]*l.data.stride+l.offset:m=c[M]*h;for(let p=0;p<h;p++)f[x++]=d[m++]}return new ri(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new xn,n=this.index.array,s=this.attributes;for(const l in s){const c=s[l],d=t(c,n);e.setAttribute(l,d)}const r=this.morphAttributes;for(const l in r){const c=[],d=r[l];for(let h=0,u=d.length;h<u;h++){const f=d[h],m=t(f,n);c.push(m)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,c=o.length;l<c;l++){const d=o[l];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const d in c)c[d]!==void 0&&(t[d]=c[d]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const d=n[c];t.data.attributes[c]=d.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const d=this.morphAttributes[c],h=[];for(let u=0,f=d.length;u<f;u++){const m=d[u];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(t.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const d in s){const h=s[d];this.setAttribute(d,h.clone(e))}const r=t.morphAttributes;for(const d in r){const h=[],u=r[d];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(e));this.morphAttributes[d]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let d=0,h=o.length;d<h;d++){const u=o[d];this.addGroup(u.start,u.count,u.materialIndex)}const l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const qu=new ln,er=new Ol,Ga=new ga,Yu=new O,Va=new O,Wa=new O,Xa=new O,Pc=new O,qa=new O,Zu=new O,Ya=new O;class st extends Rn{constructor(t=new xn,e=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const l=this.morphTargetInfluences;if(r&&l){qa.set(0,0,0);for(let c=0,d=r.length;c<d;c++){const h=l[c],u=r[c];h!==0&&(Pc.fromBufferAttribute(u,t),o?qa.addScaledVector(Pc,h):qa.addScaledVector(Pc.sub(e),h))}e.add(qa)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(r),er.copy(t.ray).recast(t.near),!(Ga.containsPoint(er.origin)===!1&&(er.intersectSphere(Ga,Yu)===null||er.origin.distanceToSquared(Yu)>(t.far-t.near)**2))&&(qu.copy(r).invert(),er.copy(t.ray).applyMatrix4(qu),!(n.boundingBox!==null&&er.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,er)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,l=r.index,c=r.attributes.position,d=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(o))for(let x=0,M=f.length;x<M;x++){const g=f[x],p=o[g.materialIndex],A=Math.max(g.start,m.start),C=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let E=A,U=C;E<U;E+=3){const k=l.getX(E),N=l.getX(E+1),R=l.getX(E+2);s=Za(this,p,t,n,d,h,u,k,N,R),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const x=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let g=x,p=M;g<p;g+=3){const A=l.getX(g),C=l.getX(g+1),E=l.getX(g+2);s=Za(this,o,t,n,d,h,u,A,C,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,M=f.length;x<M;x++){const g=f[x],p=o[g.materialIndex],A=Math.max(g.start,m.start),C=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let E=A,U=C;E<U;E+=3){const k=E,N=E+1,R=E+2;s=Za(this,p,t,n,d,h,u,k,N,R),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const x=Math.max(0,m.start),M=Math.min(c.count,m.start+m.count);for(let g=x,p=M;g<p;g+=3){const A=g,C=g+1,E=g+2;s=Za(this,o,t,n,d,h,u,A,C,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Ug(i,t,e,n,s,r,o,l){let c;if(t.side===jn?c=n.intersectTriangle(o,r,s,!0,l):c=n.intersectTriangle(s,r,o,t.side===Gs,l),c===null)return null;Ya.copy(l),Ya.applyMatrix4(i.matrixWorld);const d=e.ray.origin.distanceTo(Ya);return d<e.near||d>e.far?null:{distance:d,point:Ya.clone(),object:i}}function Za(i,t,e,n,s,r,o,l,c,d){i.getVertexPosition(l,Va),i.getVertexPosition(c,Wa),i.getVertexPosition(d,Xa);const h=Ug(i,t,e,n,Va,Wa,Xa,Zu);if(h){const u=new O;gi.getBarycoord(Zu,Va,Wa,Xa,u),s&&(h.uv=gi.getInterpolatedAttribute(s,l,c,d,u,new ft)),r&&(h.uv1=gi.getInterpolatedAttribute(r,l,c,d,u,new ft)),o&&(h.normal=gi.getInterpolatedAttribute(o,l,c,d,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:l,b:c,c:d,normal:new O,materialIndex:0};gi.getNormal(Va,Wa,Xa,f.normal),h.face=f,h.barycoord=u}return h}class Ys extends xn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],d=[],h=[],u=[];let f=0,m=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ze(d,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(u,2));function x(M,g,p,A,C,E,U,k,N,R,b){const T=E/N,F=U/R,Q=E/2,et=U/2,ct=k/2,lt=N+1,ht=R+1;let yt=0,dt=0;const zt=new O;for(let $t=0;$t<ht;$t++){const ne=$t*F-et;for(let Me=0;Me<lt;Me++){const Ve=Me*T-Q;zt[M]=Ve*A,zt[g]=ne*C,zt[p]=ct,d.push(zt.x,zt.y,zt.z),zt[M]=0,zt[g]=0,zt[p]=k>0?1:-1,h.push(zt.x,zt.y,zt.z),u.push(Me/N),u.push(1-$t/R),yt+=1}}for(let $t=0;$t<R;$t++)for(let ne=0;ne<N;ne++){const Me=f+ne+lt*$t,Ve=f+ne+lt*($t+1),xt=f+(ne+1)+lt*($t+1),Lt=f+(ne+1)+lt*$t;c.push(Me,Ve,Lt),c.push(Ve,xt,Lt),dt+=6}l.addGroup(m,dt,b),m+=dt,f+=yt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ys(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function po(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ei(i){const t={};for(let e=0;e<i.length;e++){const n=po(i[e]);for(const s in n)t[s]=n[s]}return t}function Ng(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function P0(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$e.workingColorSpace}const Fg={clone:po,merge:ei};var zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Og=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vs extends qs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zg,this.fragmentShader=Og,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=po(t.uniforms),this.uniformsGroups=Ng(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class L0 extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ln,this.projectionMatrix=new ln,this.projectionMatrixInverse=new ln,this.coordinateSystem=fs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ds=new O,$u=new ft,Ku=new ft;class mi extends L0{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ra*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ra*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z)}getViewSize(t,e){return this.getViewBounds(t,$u,Ku),e.subVectors(Ku,$u)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(io*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,d=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/d,s*=o.width/c,n*=o.height/d}const l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Wr=-90,Xr=1;class Bg extends Rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new mi(Wr,Xr,t,e);s.layers=this.layers,this.add(s);const r=new mi(Wr,Xr,t,e);r.layers=this.layers,this.add(r);const o=new mi(Wr,Xr,t,e);o.layers=this.layers,this.add(o);const l=new mi(Wr,Xr,t,e);l.layers=this.layers,this.add(l);const c=new mi(Wr,Xr,t,e);c.layers=this.layers,this.add(c);const d=new mi(Wr,Xr,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,c]=e;for(const d of e)this.remove(d);if(t===fs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Rl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,l,c,d,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,l),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,d),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,m),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class D0 extends Jn{constructor(t=[],e=ho,n,s,r,o,l,c,d,h){super(t,e,n,s,r,o,l,c,d,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Hg extends wr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new D0(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ys(5,5,5),r=new Vs({name:"CubemapFromEquirect",uniforms:po(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jn,blending:Os});r.uniforms.tEquirect.value=e;const o=new st(s,r),l=e.minFilter;return e.minFilter===pr&&(e.minFilter=Gn),new Bg(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Zt extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Gg={type:"move"};class Lc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const l=this._targetRay,c=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){o=!0;for(const M of t.hand.values()){const g=e.getJointPose(M,n),p=this._getHandJoint(d,M);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=d.joints["index-finger-tip"],u=d.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,x=.005;d.inputState.pinching&&f>m+x?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&f<=m-x&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Gg)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Th{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new se(t),this.density=e}clone(){return new Th(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Vg extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Wg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=th,this.updateRanges=[],this.version=0,this.uuid=Ki()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ti=new O;class Pl{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.applyMatrix4(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.applyNormalMatrix(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.transformDirection(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Ni(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Ni(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Ni(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Ni(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Ni(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array),r=en(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ri(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Pl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class aa extends qs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let qr;const zo=new O,Yr=new O,Zr=new O,$r=new ft,Oo=new ft,I0=new ln,$a=new O,Bo=new O,Ka=new O,ju=new ft,Dc=new ft,Ju=new ft;class mo extends Rn{constructor(t=new aa){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new xn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wg(e,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new Pl(n,3,0,!1)),qr.setAttribute("uv",new Pl(n,2,3,!1))}this.geometry=qr,this.material=t,this.center=new ft(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),I0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-Zr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;ja($a.set(-.5,-.5,0),Zr,o,Yr,s,r),ja(Bo.set(.5,-.5,0),Zr,o,Yr,s,r),ja(Ka.set(.5,.5,0),Zr,o,Yr,s,r),ju.set(0,0),Dc.set(1,0),Ju.set(1,1);let l=t.ray.intersectTriangle($a,Bo,Ka,!1,zo);if(l===null&&(ja(Bo.set(-.5,.5,0),Zr,o,Yr,s,r),Dc.set(0,1),l=t.ray.intersectTriangle($a,Ka,Bo,!1,zo),l===null))return;const c=t.ray.origin.distanceTo(zo);c<t.near||c>t.far||e.push({distance:c,point:zo.clone(),uv:gi.getInterpolation(zo,$a,Bo,Ka,ju,Dc,Ju,new ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ja(i,t,e,n,s,r){$r.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Oo.x=r*$r.x-s*$r.y,Oo.y=s*$r.x+r*$r.y):Oo.copy($r),i.copy(t),i.x+=Oo.x,i.y+=Oo.y,i.applyMatrix4(I0)}const Ic=new O,Xg=new O,qg=new Ee;class or{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ic.subVectors(n,e).cross(Xg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ic),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||qg.getNormalMatrix(t),s=this.coplanarPoint(Ic).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const nr=new ga,Ja=new O;class Eh{constructor(t=new or,e=new or,n=new or,s=new or,r=new or,o=new or){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fs){const n=this.planes,s=t.elements,r=s[0],o=s[1],l=s[2],c=s[3],d=s[4],h=s[5],u=s[6],f=s[7],m=s[8],x=s[9],M=s[10],g=s[11],p=s[12],A=s[13],C=s[14],E=s[15];if(n[0].setComponents(c-r,f-d,g-m,E-p).normalize(),n[1].setComponents(c+r,f+d,g+m,E+p).normalize(),n[2].setComponents(c+o,f+h,g+x,E+A).normalize(),n[3].setComponents(c-o,f-h,g-x,E-A).normalize(),n[4].setComponents(c-l,f-u,g-M,E-C).normalize(),e===fs)n[5].setComponents(c+l,f+u,g+M,E+C).normalize();else if(e===Rl)n[5].setComponents(l,u,M,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(t){return nr.center.set(0,0,0),nr.radius=.7071067811865476,nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ja.x=s.normal.x>0?t.max.x:t.min.x,Ja.y=s.normal.y>0?t.max.y:t.min.y,Ja.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ja)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Bl extends qs{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ll=new O,Dl=new O,Qu=new ln,Ho=new Ol,Qa=new ga,kc=new O,tf=new O;class k0 extends Rn{constructor(t=new xn,e=new Bl){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ll.fromBufferAttribute(e,s-1),Dl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ll.distanceTo(Dl);t.setAttribute("lineDistance",new ze(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qa.copy(n.boundingSphere),Qa.applyMatrix4(s),Qa.radius+=r,t.ray.intersectsSphere(Qa)===!1)return;Qu.copy(s).invert(),Ho.copy(t.ray).applyMatrix4(Qu);const l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,d=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const m=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let M=m,g=x-1;M<g;M+=d){const p=h.getX(M),A=h.getX(M+1),C=tl(this,t,Ho,c,p,A,M);C&&e.push(C)}if(this.isLineLoop){const M=h.getX(x-1),g=h.getX(m),p=tl(this,t,Ho,c,M,g,x-1);p&&e.push(p)}}else{const m=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let M=m,g=x-1;M<g;M+=d){const p=tl(this,t,Ho,c,M,M+1,M);p&&e.push(p)}if(this.isLineLoop){const M=tl(this,t,Ho,c,x-1,m,x-1);M&&e.push(M)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}}function tl(i,t,e,n,s,r,o){const l=i.geometry.attributes.position;if(Ll.fromBufferAttribute(l,s),Dl.fromBufferAttribute(l,r),e.distanceSqToSegment(Ll,Dl,kc,tf)>n)return;kc.applyMatrix4(i.matrixWorld);const d=t.ray.origin.distanceTo(kc);if(!(d<t.near||d>t.far))return{distance:d,point:tf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const ef=new O,nf=new O;class Ah extends k0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ef.fromBufferAttribute(e,s),nf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ef.distanceTo(nf);t.setAttribute("lineDistance",new ze(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Yg extends k0{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Il extends qs{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const sf=new ln,eh=new Ol,el=new ga,nl=new O;class wl extends Rn{constructor(t=new xn,e=new Il){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),el.copy(n.boundingSphere),el.applyMatrix4(s),el.radius+=r,t.ray.intersectsSphere(el)===!1)return;sf.copy(s).invert(),eh.copy(t.ray).applyMatrix4(sf);const l=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,d=n.index,u=n.attributes.position;if(d!==null){const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,M=m;x<M;x++){const g=d.getX(x);nl.fromBufferAttribute(u,g),rf(nl,g,c,s,t,e,this)}}else{const f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let x=f,M=m;x<M;x++)nl.fromBufferAttribute(u,x),rf(nl,x,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}}function rf(i,t,e,n,s,r,o){const l=eh.distanceSqToPoint(i);if(l<e){const c=new O;eh.closestPointToPoint(i,c),c.applyMatrix4(n);const d=s.ray.origin.distanceTo(c);if(d<s.near||d>s.far)return;r.push({distance:d,distanceToRay:Math.sqrt(l),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ps extends Jn{constructor(t,e,n,s,r,o,l,c,d){super(t,e,n,s,r,o,l,c,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class U0 extends Jn{constructor(t,e,n=br,s,r,o,l=Gi,c=Gi,d,h=ia){if(h!==ia&&h!==sa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,o,l,c,h,n,d),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new bh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Qi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let l=0,c=r-1,d;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),d=n[s]-o,d<0)l=s+1;else if(d>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],f=n[s+1]-h,m=(o-h)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),l=this.getPoint(r),c=e||(o.isVector2?new ft:new O);return c.copy(l).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new O,s=[],r=[],o=[],l=new O,c=new ln;for(let m=0;m<=t;m++){const x=m/t;s[m]=this.getTangentAt(x,new O)}r[0]=new O,o[0]=new O;let d=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=d&&(d=h,n.set(1,0,0)),u<=d&&(d=u,n.set(0,1,0)),f<=d&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),l.crossVectors(s[m-1],s[m]),l.length()>Number.EPSILON){l.normalize();const x=Math.acos(Pe(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(l,x))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Pe(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(m=-m);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],m*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ch extends Qi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=c}getPoint(t,e=new ft){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const l=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(l),d=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,m=d-this.aY;c=f*h-m*u+this.aX,d=f*u+m*h+this.aY}return n.set(c,d)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Zg extends Ch{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Rh(){let i=0,t=0,e=0,n=0;function s(r,o,l,c){i=r,t=l,e=-3*r+3*o-2*l-c,n=2*r-2*o+l+c}return{initCatmullRom:function(r,o,l,c,d){s(o,l,d*(l-r),d*(c-o))},initNonuniformCatmullRom:function(r,o,l,c,d,h,u){let f=(o-r)/d-(l-r)/(d+h)+(l-o)/h,m=(l-o)/h-(c-o)/(h+u)+(c-l)/u;f*=h,m*=h,s(o,l,f,m)},calc:function(r){const o=r*r,l=o*r;return i+t*r+e*o+n*l}}}const il=new O,Uc=new Rh,Nc=new Rh,Fc=new Rh;class $g extends Qi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let l=Math.floor(o),c=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let d,h;this.closed||l>0?d=s[(l-1)%r]:(il.subVectors(s[0],s[1]).add(s[0]),d=il);const u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(il.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=il),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let x=Math.pow(d.distanceToSquared(u),m),M=Math.pow(u.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(h),m);M<1e-4&&(M=1),x<1e-4&&(x=M),g<1e-4&&(g=M),Uc.initNonuniformCatmullRom(d.x,u.x,f.x,h.x,x,M,g),Nc.initNonuniformCatmullRom(d.y,u.y,f.y,h.y,x,M,g),Fc.initNonuniformCatmullRom(d.z,u.z,f.z,h.z,x,M,g)}else this.curveType==="catmullrom"&&(Uc.initCatmullRom(d.x,u.x,f.x,h.x,this.tension),Nc.initCatmullRom(d.y,u.y,f.y,h.y,this.tension),Fc.initCatmullRom(d.z,u.z,f.z,h.z,this.tension));return n.set(Uc.calc(c),Nc.calc(c),Fc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function of(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,l=i*i,c=i*l;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*l+r*i+e}function Kg(i,t){const e=1-i;return e*e*t}function jg(i,t){return 2*(1-i)*i*t}function Jg(i,t){return i*i*t}function Jo(i,t,e,n){return Kg(i,t)+jg(i,e)+Jg(i,n)}function Qg(i,t){const e=1-i;return e*e*e*t}function t1(i,t){const e=1-i;return 3*e*e*i*t}function e1(i,t){return 3*(1-i)*i*i*t}function n1(i,t){return i*i*i*t}function Qo(i,t,e,n,s){return Qg(i,t)+t1(i,e)+e1(i,n)+n1(i,s)}class N0 extends Qi{constructor(t=new ft,e=new ft,n=new ft,s=new ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ft){const n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Qo(t,s.x,r.x,o.x,l.x),Qo(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class i1 extends Qi{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){const n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Qo(t,s.x,r.x,o.x,l.x),Qo(t,s.y,r.y,o.y,l.y),Qo(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class F0 extends Qi{constructor(t=new ft,e=new ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ft){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class s1 extends Qi{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class z0 extends Qi{constructor(t=new ft,e=new ft,n=new ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ft){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Jo(t,s.x,r.x,o.x),Jo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class r1 extends Qi{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Jo(t,s.x,r.x,o.x),Jo(t,s.y,r.y,o.y),Jo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class O0 extends Qi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ft){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,c=s[o===0?o:o-1],d=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(of(l,c.x,d.x,h.x,u.x),of(l,c.y,d.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ft().fromArray(s))}return this}}var nh=Object.freeze({__proto__:null,ArcCurve:Zg,CatmullRomCurve3:$g,CubicBezierCurve:N0,CubicBezierCurve3:i1,EllipseCurve:Ch,LineCurve:F0,LineCurve3:s1,QuadraticBezierCurve:z0,QuadraticBezierCurve3:r1,SplineCurve:O0});class o1 extends Qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nh[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,l=this.curves[r],c=l.getLength(),d=c===0?0:1-o/c;return l.getPointAt(d,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(l);for(let d=0;d<c.length;d++){const h=c[d];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new nh[s.type]().fromJSON(s))}return this}}class ih extends o1{constructor(t){super(),this.type="Path",this.currentPoint=new ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new F0(this.currentPoint.clone(),new ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new z0(this.currentPoint.clone(),new ft(t,e),new ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const l=new N0(this.currentPoint.clone(),new ft(t,e),new ft(n,s),new ft(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new O0(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+l,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,l,c){const d=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+d,e+h,n,s,r,o,l,c),this}absellipse(t,e,n,s,r,o,l,c){const d=new Ch(t,e,n,s,r,o,l,c);if(this.curves.length>0){const u=d.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(d);const h=d.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class cr extends xn{constructor(t=[new ft(0,-.5),new ft(.5,0),new ft(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Pe(s,0,Math.PI*2);const r=[],o=[],l=[],c=[],d=[],h=1/e,u=new O,f=new ft,m=new O,x=new O,M=new O;let g=0,p=0;for(let A=0;A<=t.length-1;A++)switch(A){case 0:g=t[A+1].x-t[A].x,p=t[A+1].y-t[A].y,m.x=p*1,m.y=-g,m.z=p*0,M.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case t.length-1:c.push(M.x,M.y,M.z);break;default:g=t[A+1].x-t[A].x,p=t[A+1].y-t[A].y,m.x=p*1,m.y=-g,m.z=p*0,x.copy(m),m.x+=M.x,m.y+=M.y,m.z+=M.z,m.normalize(),c.push(m.x,m.y,m.z),M.copy(x)}for(let A=0;A<=e;A++){const C=n+A*h*s,E=Math.sin(C),U=Math.cos(C);for(let k=0;k<=t.length-1;k++){u.x=t[k].x*E,u.y=t[k].y,u.z=t[k].x*U,o.push(u.x,u.y,u.z),f.x=A/e,f.y=k/(t.length-1),l.push(f.x,f.y);const N=c[3*k+0]*E,R=c[3*k+1],b=c[3*k+0]*U;d.push(N,R,b)}}for(let A=0;A<e;A++)for(let C=0;C<t.length-1;C++){const E=C+A*t.length,U=E,k=E+t.length,N=E+t.length+1,R=E+1;r.push(U,k,R),r.push(N,R,k)}this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("uv",new ze(l,2)),this.setAttribute("normal",new ze(d,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cr(t.points,t.segments,t.phiStart,t.phiLength)}}class kl extends xn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],l=[],c=[],d=new O,h=new ft;o.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const m=n+u/e*s;d.x=t*Math.cos(m),d.y=t*Math.sin(m),o.push(d.x,d.y,d.z),l.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ze(o,3)),this.setAttribute("normal",new ze(l,3)),this.setAttribute("uv",new ze(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Bn extends xn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:c};const d=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],m=[];let x=0;const M=[],g=n/2;let p=0;A(),o===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new ze(u,3)),this.setAttribute("normal",new ze(f,3)),this.setAttribute("uv",new ze(m,2));function A(){const E=new O,U=new O;let k=0;const N=(e-t)/n;for(let R=0;R<=r;R++){const b=[],T=R/r,F=T*(e-t)+t;for(let Q=0;Q<=s;Q++){const et=Q/s,ct=et*c+l,lt=Math.sin(ct),ht=Math.cos(ct);U.x=F*lt,U.y=-T*n+g,U.z=F*ht,u.push(U.x,U.y,U.z),E.set(lt,N,ht).normalize(),f.push(E.x,E.y,E.z),m.push(et,1-T),b.push(x++)}M.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){const T=M[b][R],F=M[b+1][R],Q=M[b+1][R+1],et=M[b][R+1];(t>0||b!==0)&&(h.push(T,F,et),k+=3),(e>0||b!==r-1)&&(h.push(F,Q,et),k+=3)}d.addGroup(p,k,0),p+=k}function C(E){const U=x,k=new ft,N=new O;let R=0;const b=E===!0?t:e,T=E===!0?1:-1;for(let Q=1;Q<=s;Q++)u.push(0,g*T,0),f.push(0,T,0),m.push(.5,.5),x++;const F=x;for(let Q=0;Q<=s;Q++){const ct=Q/s*c+l,lt=Math.cos(ct),ht=Math.sin(ct);N.x=b*ht,N.y=g*T,N.z=b*lt,u.push(N.x,N.y,N.z),f.push(0,T,0),k.x=lt*.5+.5,k.y=ht*.5*T+.5,m.push(k.x,k.y),x++}for(let Q=0;Q<s;Q++){const et=U+Q,ct=F+Q;E===!0?h.push(ct,ct+1,et):h.push(ct+1,ct,et),R+=3}d.addGroup(p,R,E===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qi extends Bn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,t,e,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(t){return new qi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ph extends xn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];l(s),d(n),h(),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(r.slice(),3)),this.setAttribute("uv",new ze(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(A){const C=new O,E=new O,U=new O;for(let k=0;k<e.length;k+=3)m(e[k+0],C),m(e[k+1],E),m(e[k+2],U),c(C,E,U,A)}function c(A,C,E,U){const k=U+1,N=[];for(let R=0;R<=k;R++){N[R]=[];const b=A.clone().lerp(E,R/k),T=C.clone().lerp(E,R/k),F=k-R;for(let Q=0;Q<=F;Q++)Q===0&&R===k?N[R][Q]=b:N[R][Q]=b.clone().lerp(T,Q/F)}for(let R=0;R<k;R++)for(let b=0;b<2*(k-R)-1;b++){const T=Math.floor(b/2);b%2===0?(f(N[R][T+1]),f(N[R+1][T]),f(N[R][T])):(f(N[R][T+1]),f(N[R+1][T+1]),f(N[R+1][T]))}}function d(A){const C=new O;for(let E=0;E<r.length;E+=3)C.x=r[E+0],C.y=r[E+1],C.z=r[E+2],C.normalize().multiplyScalar(A),r[E+0]=C.x,r[E+1]=C.y,r[E+2]=C.z}function h(){const A=new O;for(let C=0;C<r.length;C+=3){A.x=r[C+0],A.y=r[C+1],A.z=r[C+2];const E=g(A)/2/Math.PI+.5,U=p(A)/Math.PI+.5;o.push(E,1-U)}x(),u()}function u(){for(let A=0;A<o.length;A+=6){const C=o[A+0],E=o[A+2],U=o[A+4],k=Math.max(C,E,U),N=Math.min(C,E,U);k>.9&&N<.1&&(C<.2&&(o[A+0]+=1),E<.2&&(o[A+2]+=1),U<.2&&(o[A+4]+=1))}}function f(A){r.push(A.x,A.y,A.z)}function m(A,C){const E=A*3;C.x=t[E+0],C.y=t[E+1],C.z=t[E+2]}function x(){const A=new O,C=new O,E=new O,U=new O,k=new ft,N=new ft,R=new ft;for(let b=0,T=0;b<r.length;b+=9,T+=6){A.set(r[b+0],r[b+1],r[b+2]),C.set(r[b+3],r[b+4],r[b+5]),E.set(r[b+6],r[b+7],r[b+8]),k.set(o[T+0],o[T+1]),N.set(o[T+2],o[T+3]),R.set(o[T+4],o[T+5]),U.copy(A).add(C).add(E).divideScalar(3);const F=g(U);M(k,T+0,A,F),M(N,T+2,C,F),M(R,T+4,E,F)}}function M(A,C,E,U){U<0&&A.x===1&&(o[C]=A.x-1),E.x===0&&E.z===0&&(o[C]=U/2/Math.PI+.5)}function g(A){return Math.atan2(A.z,-A.x)}function p(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ph(t.vertices,t.indices,t.radius,t.details)}}class ui extends Ph{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ui(t.radius,t.detail)}}const sl=new O,rl=new O,zc=new O,ol=new gi;class Lh extends xn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(io*e),o=t.getIndex(),l=t.getAttribute("position"),c=o?o.count:l.count,d=[0,0,0],h=["a","b","c"],u=new Array(3),f={},m=[];for(let x=0;x<c;x+=3){o?(d[0]=o.getX(x),d[1]=o.getX(x+1),d[2]=o.getX(x+2)):(d[0]=x,d[1]=x+1,d[2]=x+2);const{a:M,b:g,c:p}=ol;if(M.fromBufferAttribute(l,d[0]),g.fromBufferAttribute(l,d[1]),p.fromBufferAttribute(l,d[2]),ol.getNormal(zc),u[0]=`${Math.round(M.x*s)},${Math.round(M.y*s)},${Math.round(M.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let A=0;A<3;A++){const C=(A+1)%3,E=u[A],U=u[C],k=ol[h[A]],N=ol[h[C]],R=`${E}_${U}`,b=`${U}_${E}`;b in f&&f[b]?(zc.dot(f[b].normal)<=r&&(m.push(k.x,k.y,k.z),m.push(N.x,N.y,N.z)),f[b]=null):R in f||(f[R]={index0:d[A],index1:d[C],normal:zc.clone()})}}for(const x in f)if(f[x]){const{index0:M,index1:g}=f[x];sl.fromBufferAttribute(l,M),rl.fromBufferAttribute(l,g),m.push(sl.x,sl.y,sl.z),m.push(rl.x,rl.y,rl.z)}this.setAttribute("position",new ze(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class dr extends ih{constructor(t){super(t),this.uuid=Ki(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new ih().fromJSON(s))}return this}}function a1(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=B0(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let l,c,d;if(n&&(r=u1(i,t,r,e)),i.length>80*e){l=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const m=i[f],x=i[f+1];m<l&&(l=m),x<c&&(c=x),m>h&&(h=m),x>u&&(u=x)}d=Math.max(h-l,u-c),d=d!==0?32767/d:0}return la(r,o,e,l,c,d,0),o}function B0(i,t,e,n,s){let r;if(s===b1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=af(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=af(o/n|0,i[o],i[o+1],r);return r&&go(r,r.next)&&(da(r),r=r.next),r}function Tr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(go(e,e.next)||vn(e.prev,e,e.next)===0)){if(da(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function la(i,t,e,n,s,r,o){if(!i)return;!o&&r&&_1(i,n,s,r);let l=i;for(;i.prev!==i.next;){const c=i.prev,d=i.next;if(r?c1(i,n,s,r):l1(i)){t.push(c.i,i.i,d.i),da(i),i=d.next,l=d.next;continue}if(i=d,i===l){o?o===1?(i=d1(Tr(i),t),la(i,t,e,n,s,r,2)):o===2&&h1(i,t,e,n,s,r):la(Tr(i),t,e,n,s,r,1);break}}}function l1(i){const t=i.prev,e=i,n=i.next;if(vn(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,l=t.y,c=e.y,d=n.y,h=Math.min(s,r,o),u=Math.min(l,c,d),f=Math.max(s,r,o),m=Math.max(l,c,d);let x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=f&&x.y>=u&&x.y<=m&&Xo(s,l,r,c,o,d,x.x,x.y)&&vn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function c1(i,t,e,n){const s=i.prev,r=i,o=i.next;if(vn(s,r,o)>=0)return!1;const l=s.x,c=r.x,d=o.x,h=s.y,u=r.y,f=o.y,m=Math.min(l,c,d),x=Math.min(h,u,f),M=Math.max(l,c,d),g=Math.max(h,u,f),p=sh(m,x,t,e,n),A=sh(M,g,t,e,n);let C=i.prevZ,E=i.nextZ;for(;C&&C.z>=p&&E&&E.z<=A;){if(C.x>=m&&C.x<=M&&C.y>=x&&C.y<=g&&C!==s&&C!==o&&Xo(l,h,c,u,d,f,C.x,C.y)&&vn(C.prev,C,C.next)>=0||(C=C.prevZ,E.x>=m&&E.x<=M&&E.y>=x&&E.y<=g&&E!==s&&E!==o&&Xo(l,h,c,u,d,f,E.x,E.y)&&vn(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;C&&C.z>=p;){if(C.x>=m&&C.x<=M&&C.y>=x&&C.y<=g&&C!==s&&C!==o&&Xo(l,h,c,u,d,f,C.x,C.y)&&vn(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;E&&E.z<=A;){if(E.x>=m&&E.x<=M&&E.y>=x&&E.y<=g&&E!==s&&E!==o&&Xo(l,h,c,u,d,f,E.x,E.y)&&vn(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function d1(i,t){let e=i;do{const n=e.prev,s=e.next.next;!go(n,s)&&G0(n,e,e.next,s)&&ca(n,s)&&ca(s,n)&&(t.push(n.i,e.i,s.i),da(e),da(e.next),e=i=s),e=e.next}while(e!==i);return Tr(e)}function h1(i,t,e,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&y1(o,l)){let c=V0(o,l);o=Tr(o,o.next),c=Tr(c,c.next),la(o,t,e,n,s,r,0),la(c,t,e,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function u1(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const l=t[r]*n,c=r<o-1?t[r+1]*n:i.length,d=B0(i,l,c,n,!1);d===d.next&&(d.steiner=!0),s.push(x1(d))}s.sort(f1);for(let r=0;r<s.length;r++)e=p1(s[r],e);return e}function f1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function p1(i,t){const e=m1(i,t);if(!e)return t;const n=V0(e,i);return Tr(n,n.next),Tr(e,e.next)}function m1(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(go(i,e))return e;do{if(go(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const l=o,c=o.x,d=o.y;let h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&H0(s<d?n:r,s,c,d,s<d?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);ca(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&g1(o,e)))&&(o=e,h=u)}e=e.next}while(e!==l);return o}function g1(i,t){return vn(i.prev,i,t.prev)<0&&vn(t.next,i,i.next)<0}function _1(i,t,e,n){let s=i;do s.z===0&&(s.z=sh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,v1(s)}function v1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,l=0;for(let d=0;d<e&&(l++,o=o.nextZ,!!o);d++);let c=e;for(;l>0||c>0&&o;)l!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function sh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function x1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function H0(i,t,e,n,s,r,o,l){return(s-o)*(t-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(r-l)>=(s-o)*(n-l)}function Xo(i,t,e,n,s,r,o,l){return!(i===o&&t===l)&&H0(i,t,e,n,s,r,o,l)}function y1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!M1(i,t)&&(ca(i,t)&&ca(t,i)&&S1(i,t)&&(vn(i.prev,i,t.prev)||vn(i,t.prev,t))||go(i,t)&&vn(i.prev,i,i.next)>0&&vn(t.prev,t,t.next)>0)}function vn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function go(i,t){return i.x===t.x&&i.y===t.y}function G0(i,t,e,n){const s=ll(vn(i,t,e)),r=ll(vn(i,t,n)),o=ll(vn(e,n,i)),l=ll(vn(e,n,t));return!!(s!==r&&o!==l||s===0&&al(i,e,t)||r===0&&al(i,n,t)||o===0&&al(e,i,n)||l===0&&al(e,t,n))}function al(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ll(i){return i>0?1:i<0?-1:0}function M1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&G0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ca(i,t){return vn(i.prev,i,i.next)<0?vn(i,t,i.next)>=0&&vn(i,i.prev,t)>=0:vn(i,t,i.prev)<0||vn(i,i.next,t)<0}function S1(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function V0(i,t){const e=rh(i.i,i.x,i.y),n=rh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function af(i,t,e,n){const s=rh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function da(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function rh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function b1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class w1{static triangulate(t,e,n=2){return a1(t,e,n)}}class Hs{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Hs.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];lf(t),cf(n,t);let o=t.length;e.forEach(lf);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,cf(n,e[c]);const l=w1.triangulate(n,s);for(let c=0;c<l.length;c+=3)r.push(l.slice(c,c+3));return r}}function lf(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function cf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Qr extends xn{constructor(t=new dr([new ft(.5,.5),new ft(-.5,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let l=0,c=t.length;l<c;l++){const d=t[l];o(d)}this.setAttribute("position",new ze(s,3)),this.setAttribute("uv",new ze(r,2)),this.computeVertexNormals();function o(l){const c=[],d=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:m-.1,M=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,A=e.UVGenerator!==void 0?e.UVGenerator:T1;let C,E=!1,U,k,N,R;p&&(C=p.getSpacedPoints(h),E=!0,f=!1,U=p.computeFrenetFrames(h,!1),k=new O,N=new O,R=new O),f||(g=0,m=0,x=0,M=0);const b=l.extractPoints(d);let T=b.shape;const F=b.holes;if(!Hs.isClockWise(T)){T=T.reverse();for(let St=0,At=F.length;St<At;St++){const mt=F[St];Hs.isClockWise(mt)&&(F[St]=mt.reverse())}}function et(St){const mt=10000000000000001e-36;let Ft=St[0];for(let gt=1;gt<=St.length;gt++){const I=gt%St.length,_=St[I],a=_.x-Ft.x,w=_.y-Ft.y,S=a*a+w*w,D=Math.max(Math.abs(_.x),Math.abs(_.y),Math.abs(Ft.x),Math.abs(Ft.y)),V=mt*D*D;if(S<=V){St.splice(I,1),gt--;continue}Ft=_}}et(T),F.forEach(et);const ct=F.length,lt=T;for(let St=0;St<ct;St++){const At=F[St];T=T.concat(At)}function ht(St,At,mt){return At||console.error("THREE.ExtrudeGeometry: vec does not exist"),St.clone().addScaledVector(At,mt)}const yt=T.length;function dt(St,At,mt){let Ft,gt,I;const _=St.x-At.x,a=St.y-At.y,w=mt.x-St.x,S=mt.y-St.y,D=_*_+a*a,V=_*S-a*w;if(Math.abs(V)>Number.EPSILON){const X=Math.sqrt(D),it=Math.sqrt(w*w+S*S),Ct=At.x-a/X,nt=At.y+_/X,pt=mt.x-S/it,Ht=mt.y+w/it,Kt=((pt-Ct)*S-(Ht-nt)*w)/(_*S-a*w);Ft=Ct+_*Kt-St.x,gt=nt+a*Kt-St.y;const Tt=Ft*Ft+gt*gt;if(Tt<=2)return new ft(Ft,gt);I=Math.sqrt(Tt/2)}else{let X=!1;_>Number.EPSILON?w>Number.EPSILON&&(X=!0):_<-Number.EPSILON?w<-Number.EPSILON&&(X=!0):Math.sign(a)===Math.sign(S)&&(X=!0),X?(Ft=-a,gt=_,I=Math.sqrt(D)):(Ft=_,gt=a,I=Math.sqrt(D/2))}return new ft(Ft/I,gt/I)}const zt=[];for(let St=0,At=lt.length,mt=At-1,Ft=St+1;St<At;St++,mt++,Ft++)mt===At&&(mt=0),Ft===At&&(Ft=0),zt[St]=dt(lt[St],lt[mt],lt[Ft]);const $t=[];let ne,Me=zt.concat();for(let St=0,At=ct;St<At;St++){const mt=F[St];ne=[];for(let Ft=0,gt=mt.length,I=gt-1,_=Ft+1;Ft<gt;Ft++,I++,_++)I===gt&&(I=0),_===gt&&(_=0),ne[Ft]=dt(mt[Ft],mt[I],mt[_]);$t.push(ne),Me=Me.concat(ne)}const Ve=[],xt=[];for(let St=0;St<g;St++){const At=St/g,mt=m*Math.cos(At*Math.PI/2),Ft=x*Math.sin(At*Math.PI/2)+M;for(let gt=0,I=lt.length;gt<I;gt++){const _=ht(lt[gt],zt[gt],Ft);Ot(_.x,_.y,-mt),At==0&&Ve.push(_)}for(let gt=0,I=ct;gt<I;gt++){const _=F[gt];ne=$t[gt];const a=[];for(let w=0,S=_.length;w<S;w++){const D=ht(_[w],ne[w],Ft);Ot(D.x,D.y,-mt),At==0&&a.push(D)}At==0&&xt.push(a)}}const Lt=Hs.triangulateShape(Ve,xt),qt=Lt.length,Bt=x+M;for(let St=0;St<yt;St++){const At=f?ht(T[St],Me[St],Bt):T[St];E?(N.copy(U.normals[0]).multiplyScalar(At.x),k.copy(U.binormals[0]).multiplyScalar(At.y),R.copy(C[0]).add(N).add(k),Ot(R.x,R.y,R.z)):Ot(At.x,At.y,0)}for(let St=1;St<=h;St++)for(let At=0;At<yt;At++){const mt=f?ht(T[At],Me[At],Bt):T[At];E?(N.copy(U.normals[St]).multiplyScalar(mt.x),k.copy(U.binormals[St]).multiplyScalar(mt.y),R.copy(C[St]).add(N).add(k),Ot(R.x,R.y,R.z)):Ot(mt.x,mt.y,u/h*St)}for(let St=g-1;St>=0;St--){const At=St/g,mt=m*Math.cos(At*Math.PI/2),Ft=x*Math.sin(At*Math.PI/2)+M;for(let gt=0,I=lt.length;gt<I;gt++){const _=ht(lt[gt],zt[gt],Ft);Ot(_.x,_.y,u+mt)}for(let gt=0,I=F.length;gt<I;gt++){const _=F[gt];ne=$t[gt];for(let a=0,w=_.length;a<w;a++){const S=ht(_[a],ne[a],Ft);E?Ot(S.x,S.y+C[h-1].y,C[h-1].x+mt):Ot(S.x,S.y,u+mt)}}}ue(),Jt();function ue(){const St=s.length/3;if(f){let At=0,mt=yt*At;for(let Ft=0;Ft<qt;Ft++){const gt=Lt[Ft];Te(gt[2]+mt,gt[1]+mt,gt[0]+mt)}At=h+g*2,mt=yt*At;for(let Ft=0;Ft<qt;Ft++){const gt=Lt[Ft];Te(gt[0]+mt,gt[1]+mt,gt[2]+mt)}}else{for(let At=0;At<qt;At++){const mt=Lt[At];Te(mt[2],mt[1],mt[0])}for(let At=0;At<qt;At++){const mt=Lt[At];Te(mt[0]+yt*h,mt[1]+yt*h,mt[2]+yt*h)}}n.addGroup(St,s.length/3-St,0)}function Jt(){const St=s.length/3;let At=0;te(lt,At),At+=lt.length;for(let mt=0,Ft=F.length;mt<Ft;mt++){const gt=F[mt];te(gt,At),At+=gt.length}n.addGroup(St,s.length/3-St,1)}function te(St,At){let mt=St.length;for(;--mt>=0;){const Ft=mt;let gt=mt-1;gt<0&&(gt=St.length-1);for(let I=0,_=h+g*2;I<_;I++){const a=yt*I,w=yt*(I+1),S=At+Ft+a,D=At+gt+a,V=At+gt+w,X=At+Ft+w;we(S,D,V,X)}}}function Ot(St,At,mt){c.push(St),c.push(At),c.push(mt)}function Te(St,At,mt){B(St),B(At),B(mt);const Ft=s.length/3,gt=A.generateTopUV(n,s,Ft-3,Ft-2,Ft-1);cn(gt[0]),cn(gt[1]),cn(gt[2])}function we(St,At,mt,Ft){B(St),B(At),B(Ft),B(At),B(mt),B(Ft);const gt=s.length/3,I=A.generateSideWallUV(n,s,gt-6,gt-3,gt-2,gt-1);cn(I[0]),cn(I[1]),cn(I[3]),cn(I[1]),cn(I[2]),cn(I[3])}function B(St){s.push(c[St*3+0]),s.push(c[St*3+1]),s.push(c[St*3+2])}function cn(St){r.push(St.x),r.push(St.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return E1(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const l=e[t.shapes[r]];n.push(l)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new nh[s.type]().fromJSON(s)),new Qr(n,t.options)}}const T1={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],l=t[n*3],c=t[n*3+1],d=t[s*3],h=t[s*3+1];return[new ft(r,o),new ft(l,c),new ft(d,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],l=t[e*3+1],c=t[e*3+2],d=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],m=t[s*3+1],x=t[s*3+2],M=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(l-h)<Math.abs(o-d)?[new ft(o,1-c),new ft(d,1-u),new ft(f,1-x),new ft(M,1-p)]:[new ft(l,1-c),new ft(h,1-u),new ft(m,1-x),new ft(g,1-p)]}};function E1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class on extends xn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,l=Math.floor(n),c=Math.floor(s),d=l+1,h=c+1,u=t/l,f=e/c,m=[],x=[],M=[],g=[];for(let p=0;p<h;p++){const A=p*f-o;for(let C=0;C<d;C++){const E=C*u-r;x.push(E,-A,0),M.push(0,0,1),g.push(C/l),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let A=0;A<l;A++){const C=A+d*p,E=A+d*(p+1),U=A+1+d*(p+1),k=A+1+d*p;m.push(C,E,k),m.push(E,U,k)}this.setIndex(m),this.setAttribute("position",new ze(x,3)),this.setAttribute("normal",new ze(M,3)),this.setAttribute("uv",new ze(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.width,t.height,t.widthSegments,t.heightSegments)}}class _a extends xn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const l=[],c=[],d=[],h=[];let u=t;const f=(e-t)/s,m=new O,x=new ft;for(let M=0;M<=s;M++){for(let g=0;g<=n;g++){const p=r+g/n*o;m.x=u*Math.cos(p),m.y=u*Math.sin(p),c.push(m.x,m.y,m.z),d.push(0,0,1),x.x=(m.x/e+1)/2,x.y=(m.y/e+1)/2,h.push(x.x,x.y)}u+=f}for(let M=0;M<s;M++){const g=M*(n+1);for(let p=0;p<n;p++){const A=p+g,C=A,E=A+n+1,U=A+n+2,k=A+1;l.push(C,E,k),l.push(E,U,k)}}this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _a(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Dh extends xn{constructor(t=new dr([new ft(0,.5),new ft(-.5,-.5),new ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let l=0,c=0;if(Array.isArray(t)===!1)d(t);else for(let h=0;h<t.length;h++)d(t[h]),this.addGroup(l,c,h),l+=c,c=0;this.setIndex(n),this.setAttribute("position",new ze(s,3)),this.setAttribute("normal",new ze(r,3)),this.setAttribute("uv",new ze(o,2));function d(h){const u=s.length/3,f=h.extractPoints(e);let m=f.shape;const x=f.holes;Hs.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,p=x.length;g<p;g++){const A=x[g];Hs.isClockWise(A)===!0&&(x[g]=A.reverse())}const M=Hs.triangulateShape(m,x);for(let g=0,p=x.length;g<p;g++){const A=x[g];m=m.concat(A)}for(let g=0,p=m.length;g<p;g++){const A=m[g];s.push(A.x,A.y,0),r.push(0,0,1),o.push(A.x,A.y)}for(let g=0,p=M.length;g<p;g++){const A=M[g],C=A[0]+u,E=A[1]+u,U=A[2]+u;n.push(C,E,U),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return A1(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Dh(n,t.curveSegments)}}function A1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class tn extends xn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+l,Math.PI);let d=0;const h=[],u=new O,f=new O,m=[],x=[],M=[],g=[];for(let p=0;p<=n;p++){const A=[],C=p/n;let E=0;p===0&&o===0?E=.5/e:p===n&&c===Math.PI&&(E=-.5/e);for(let U=0;U<=e;U++){const k=U/e;u.x=-t*Math.cos(s+k*r)*Math.sin(o+C*l),u.y=t*Math.cos(o+C*l),u.z=t*Math.sin(s+k*r)*Math.sin(o+C*l),x.push(u.x,u.y,u.z),f.copy(u).normalize(),M.push(f.x,f.y,f.z),g.push(k+E,1-C),A.push(d++)}h.push(A)}for(let p=0;p<n;p++)for(let A=0;A<e;A++){const C=h[p][A+1],E=h[p][A],U=h[p+1][A],k=h[p+1][A+1];(p!==0||o>0)&&m.push(C,E,k),(p!==n-1||c<Math.PI)&&m.push(E,U,k)}this.setIndex(m),this.setAttribute("position",new ze(x,3)),this.setAttribute("normal",new ze(M,3)),this.setAttribute("uv",new ze(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Yn extends xn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],l=[],c=[],d=[],h=new O,u=new O,f=new O;for(let m=0;m<=n;m++)for(let x=0;x<=s;x++){const M=x/s*r,g=m/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(M),u.y=(t+e*Math.cos(g))*Math.sin(M),u.z=e*Math.sin(g),l.push(u.x,u.y,u.z),h.x=t*Math.cos(M),h.y=t*Math.sin(M),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),d.push(x/s),d.push(m/n)}for(let m=1;m<=n;m++)for(let x=1;x<=s;x++){const M=(s+1)*m+x-1,g=(s+1)*(m-1)+x-1,p=(s+1)*(m-1)+x,A=(s+1)*m+x;o.push(M,g,A),o.push(g,p,A)}this.setIndex(o),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Ei extends qs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=b0,this.normalScale=new ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class C1 extends qs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class R1 extends qs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const df={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class P1{constructor(t,e,n){const s=this;let r=!1,o=0,l=0,c;const d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return d.push(h,u),this},this.removeHandler=function(h){const u=d.indexOf(h);return u!==-1&&d.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=d.length;u<f;u+=2){const m=d[u],x=d[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return x}return null}}}const L1=new P1;class Ih{constructor(t){this.manager=t!==void 0?t:L1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ih.DEFAULT_MATERIAL_NAME="__DEFAULT";class D1 extends Ih{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=df.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const l=oa("img");function c(){h(),df.add(t,this),e&&e(this),r.manager.itemEnd(t)}function d(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){l.removeEventListener("load",c,!1),l.removeEventListener("error",d,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",d,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),r.manager.itemStart(t),l.src=t,l}}class I1 extends Ih{constructor(t){super(t)}load(t,e,n,s){const r=new Jn,o=new D1(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class kh extends Rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class k1 extends kh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Oc=new ln,hf=new O,uf=new O;class W0{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ft(512,512),this.map=null,this.mapPass=null,this.matrix=new ln,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Eh,this._frameExtents=new ft(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(hf),uf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(uf),e.updateMatrixWorld(),Oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const ff=new ln,Go=new O,Bc=new O;class U1 extends W0{constructor(){super(new mi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ft(4,2),this._viewportCount=6,this._viewports=[new an(2,1,1,1),new an(0,1,1,1),new an(3,1,1,1),new an(1,1,1,1),new an(3,0,1,1),new an(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Go.setFromMatrixPosition(t.matrixWorld),n.position.copy(Go),Bc.copy(n.position),Bc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Bc),n.updateMatrixWorld(),s.makeTranslation(-Go.x,-Go.y,-Go.z),ff.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ff)}}class N1 extends kh{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new U1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class X0 extends L0{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,o=r+d*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class F1 extends W0{constructor(){super(new X0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class z1 extends kh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new F1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class O1 extends mi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const pf=new ln;class B1{constructor(t,e,n=0,s=1/0){this.ray=new Ol(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new wh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return pf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pf),this}intersectObject(t,e=!0,n=[]){return oh(t,this,n,e),n.sort(mf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)oh(t[s],this,n,e);return n.sort(mf),n}}function mf(i,t){return i.distance-t.distance}function oh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,l=r.length;o<l;o++)oh(r[o],t,e,!0)}}function gf(i,t,e,n){const s=H1(n);switch(e){case g0:return i*t;case v0:return i*t;case x0:return i*t*2;case y0:return i*t/s.components*s.byteLength;case xh:return i*t/s.components*s.byteLength;case M0:return i*t*2/s.components*s.byteLength;case yh:return i*t*2/s.components*s.byteLength;case _0:return i*t*3/s.components*s.byteLength;case Oi:return i*t*4/s.components*s.byteLength;case Mh:return i*t*4/s.components*s.byteLength;case vl:case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yl:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rd:case Ld:return Math.max(i,16)*Math.max(t,8)/4;case Cd:case Pd:return Math.max(i,8)*Math.max(t,8)/2;case Dd:case Id:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kd:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ud:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nd:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Fd:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case zd:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Od:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Bd:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Hd:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Gd:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vd:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wd:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Xd:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case qd:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Yd:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zd:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Sl:case $d:case Kd:return Math.ceil(i/4)*Math.ceil(t/4)*16;case S0:case jd:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Jd:case Qd:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function H1(i){switch(i){case ys:case f0:return{byteLength:1,components:1};case ea:case p0:case pa:return{byteLength:2,components:1};case _h:case vh:return{byteLength:2,components:4};case br:case gh:case us:return{byteLength:4,components:1};case m0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function q0(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function G1(i){const t=new WeakMap;function e(l,c){const d=l.array,h=l.usage,u=d.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,d,h),l.onUploadCallback();let m;if(d instanceof Float32Array)m=i.FLOAT;else if(d instanceof Uint16Array)l.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=i.SHORT;else if(d instanceof Uint32Array)m=i.UNSIGNED_INT;else if(d instanceof Int32Array)m=i.INT;else if(d instanceof Int8Array)m=i.BYTE;else if(d instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,d){const h=c.array,u=c.updateRanges;if(i.bindBuffer(d,l),u.length===0)i.bufferSubData(d,0,h);else{u.sort((m,x)=>m.start-x.start);let f=0;for(let m=1;m<u.length;m++){const x=u[f],M=u[m];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++f,u[f]=M)}u.length=f+1;for(let m=0,x=u.length;m<x;m++){const M=u[m];i.bufferSubData(d,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=t.get(l);if(d===void 0)t.set(l,e(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:s,remove:r,update:o}}var V1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,W1=`#ifdef USE_ALPHAHASH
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
#endif`,X1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$1=`#ifdef USE_AOMAP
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
#endif`,K1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j1=`#ifdef USE_BATCHING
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
#endif`,J1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Q1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,t2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,e2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,n2=`#ifdef USE_IRIDESCENCE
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
#endif`,i2=`#ifdef USE_BUMPMAP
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
#endif`,s2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,r2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,o2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,a2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,l2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,c2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,d2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,h2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,u2=`#define PI 3.141592653589793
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
} // validated`,f2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,p2=`vec3 transformedNormal = objectNormal;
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
#endif`,m2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,g2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,v2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,x2="gl_FragColor = linearToOutputTexel( gl_FragColor );",y2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M2=`#ifdef USE_ENVMAP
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
#endif`,S2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,b2=`#ifdef USE_ENVMAP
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
#endif`,w2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,T2=`#ifdef USE_ENVMAP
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
#endif`,E2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,A2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,C2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,R2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,P2=`#ifdef USE_GRADIENTMAP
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
}`,L2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k2=`uniform bool receiveShadow;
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
#endif`,U2=`#ifdef USE_ENVMAP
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
#endif`,N2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,F2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B2=`PhysicalMaterial material;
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
#endif`,H2=`struct PhysicalMaterial {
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
}`,G2=`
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
#endif`,V2=`#if defined( RE_IndirectDiffuse )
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
#endif`,W2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,X2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,q2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Y2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,K2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,j2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,J2=`#if defined( USE_POINTS_UV )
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
#endif`,Q2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,t_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,e_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,n_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,i_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s_=`#ifdef USE_MORPHTARGETS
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
#endif`,r_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,h_=`#ifdef USE_NORMALMAP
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
#endif`,u_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,f_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,__=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,v_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,S_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A_=`float getShadowMask() {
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
}`,C_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R_=`#ifdef USE_SKINNING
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
#endif`,P_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L_=`#ifdef USE_SKINNING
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
#endif`,D_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,I_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,U_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,N_=`#ifdef USE_TRANSMISSION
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
#endif`,F_=`#ifdef USE_TRANSMISSION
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const G_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,V_=`uniform sampler2D t2D;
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z_=`#include <common>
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
}`,$_=`#if DEPTH_PACKING == 3200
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
}`,K_=`#define DISTANCE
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
}`,j_=`#define DISTANCE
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
}`,J_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Q_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tv=`uniform float scale;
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
}`,ev=`uniform vec3 diffuse;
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
}`,nv=`#include <common>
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#define LAMBERT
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
}`,rv=`#define LAMBERT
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
}`,ov=`#define MATCAP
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
}`,av=`#define MATCAP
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
}`,lv=`#define NORMAL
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
}`,cv=`#define NORMAL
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
}`,dv=`#define PHONG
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
}`,hv=`#define PHONG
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
}`,uv=`#define STANDARD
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
}`,fv=`#define STANDARD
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
}`,pv=`#define TOON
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
}`,mv=`#define TOON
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
}`,gv=`uniform float size;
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
}`,_v=`uniform vec3 diffuse;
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
}`,vv=`#include <common>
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
}`,xv=`uniform vec3 color;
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
}`,yv=`uniform float rotation;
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
}`,Mv=`uniform vec3 diffuse;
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
}`,Re={alphahash_fragment:V1,alphahash_pars_fragment:W1,alphamap_fragment:X1,alphamap_pars_fragment:q1,alphatest_fragment:Y1,alphatest_pars_fragment:Z1,aomap_fragment:$1,aomap_pars_fragment:K1,batching_pars_vertex:j1,batching_vertex:J1,begin_vertex:Q1,beginnormal_vertex:t2,bsdfs:e2,iridescence_fragment:n2,bumpmap_pars_fragment:i2,clipping_planes_fragment:s2,clipping_planes_pars_fragment:r2,clipping_planes_pars_vertex:o2,clipping_planes_vertex:a2,color_fragment:l2,color_pars_fragment:c2,color_pars_vertex:d2,color_vertex:h2,common:u2,cube_uv_reflection_fragment:f2,defaultnormal_vertex:p2,displacementmap_pars_vertex:m2,displacementmap_vertex:g2,emissivemap_fragment:_2,emissivemap_pars_fragment:v2,colorspace_fragment:x2,colorspace_pars_fragment:y2,envmap_fragment:M2,envmap_common_pars_fragment:S2,envmap_pars_fragment:b2,envmap_pars_vertex:w2,envmap_physical_pars_fragment:U2,envmap_vertex:T2,fog_vertex:E2,fog_pars_vertex:A2,fog_fragment:C2,fog_pars_fragment:R2,gradientmap_pars_fragment:P2,lightmap_pars_fragment:L2,lights_lambert_fragment:D2,lights_lambert_pars_fragment:I2,lights_pars_begin:k2,lights_toon_fragment:N2,lights_toon_pars_fragment:F2,lights_phong_fragment:z2,lights_phong_pars_fragment:O2,lights_physical_fragment:B2,lights_physical_pars_fragment:H2,lights_fragment_begin:G2,lights_fragment_maps:V2,lights_fragment_end:W2,logdepthbuf_fragment:X2,logdepthbuf_pars_fragment:q2,logdepthbuf_pars_vertex:Y2,logdepthbuf_vertex:Z2,map_fragment:$2,map_pars_fragment:K2,map_particle_fragment:j2,map_particle_pars_fragment:J2,metalnessmap_fragment:Q2,metalnessmap_pars_fragment:t_,morphinstance_vertex:e_,morphcolor_vertex:n_,morphnormal_vertex:i_,morphtarget_pars_vertex:s_,morphtarget_vertex:r_,normal_fragment_begin:o_,normal_fragment_maps:a_,normal_pars_fragment:l_,normal_pars_vertex:c_,normal_vertex:d_,normalmap_pars_fragment:h_,clearcoat_normal_fragment_begin:u_,clearcoat_normal_fragment_maps:f_,clearcoat_pars_fragment:p_,iridescence_pars_fragment:m_,opaque_fragment:g_,packing:__,premultiplied_alpha_fragment:v_,project_vertex:x_,dithering_fragment:y_,dithering_pars_fragment:M_,roughnessmap_fragment:S_,roughnessmap_pars_fragment:b_,shadowmap_pars_fragment:w_,shadowmap_pars_vertex:T_,shadowmap_vertex:E_,shadowmask_pars_fragment:A_,skinbase_vertex:C_,skinning_pars_vertex:R_,skinning_vertex:P_,skinnormal_vertex:L_,specularmap_fragment:D_,specularmap_pars_fragment:I_,tonemapping_fragment:k_,tonemapping_pars_fragment:U_,transmission_fragment:N_,transmission_pars_fragment:F_,uv_pars_fragment:z_,uv_pars_vertex:O_,uv_vertex:B_,worldpos_vertex:H_,background_vert:G_,background_frag:V_,backgroundCube_vert:W_,backgroundCube_frag:X_,cube_vert:q_,cube_frag:Y_,depth_vert:Z_,depth_frag:$_,distanceRGBA_vert:K_,distanceRGBA_frag:j_,equirect_vert:J_,equirect_frag:Q_,linedashed_vert:tv,linedashed_frag:ev,meshbasic_vert:nv,meshbasic_frag:iv,meshlambert_vert:sv,meshlambert_frag:rv,meshmatcap_vert:ov,meshmatcap_frag:av,meshnormal_vert:lv,meshnormal_frag:cv,meshphong_vert:dv,meshphong_frag:hv,meshphysical_vert:uv,meshphysical_frag:fv,meshtoon_vert:pv,meshtoon_frag:mv,points_vert:gv,points_frag:_v,shadow_vert:vv,shadow_frag:xv,sprite_vert:yv,sprite_frag:Mv},Xt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ee}},envmap:{envMap:{value:null},envMapRotation:{value:new Ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ee},normalScale:{value:new ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0},uvTransform:{value:new Ee}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ee},alphaMap:{value:null},alphaMapTransform:{value:new Ee},alphaTest:{value:0}}},Zi={basic:{uniforms:ei([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:ei([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new se(0)}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:ei([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:ei([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:ei([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new se(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:ei([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:ei([Xt.points,Xt.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:ei([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:ei([Xt.common,Xt.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:ei([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:ei([Xt.sprite,Xt.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new Ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ee}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distanceRGBA:{uniforms:ei([Xt.common,Xt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distanceRGBA_vert,fragmentShader:Re.distanceRGBA_frag},shadow:{uniforms:ei([Xt.lights,Xt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};Zi.physical={uniforms:ei([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ee},clearcoatNormalScale:{value:new ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ee},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ee},transmissionSamplerSize:{value:new ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ee},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ee},anisotropyVector:{value:new ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ee}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};const cl={r:0,b:0,g:0},ir=new Ji,Sv=new ln;function bv(i,t,e,n,s,r,o){const l=new se(0);let c=r===!0?0:1,d,h,u=null,f=0,m=null;function x(C){let E=C.isScene===!0?C.background:null;return E&&E.isTexture&&(E=(C.backgroundBlurriness>0?e:t).get(E)),E}function M(C){let E=!1;const U=x(C);U===null?p(l,c):U&&U.isColor&&(p(U,1),E=!0);const k=i.xr.getEnvironmentBlendMode();k==="additive"?n.buffers.color.setClear(0,0,0,1,o):k==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(C,E){const U=x(E);U&&(U.isCubeTexture||U.mapping===zl)?(h===void 0&&(h=new st(new Ys(1,1,1),new Vs({name:"BackgroundCubeMaterial",uniforms:po(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(k,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ir.copy(E.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),h.material.uniforms.envMap.value=U,h.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(ir)),h.material.toneMapped=$e.getTransfer(U.colorSpace)!==rn,(u!==U||f!==U.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=U,f=U.version,m=i.toneMapping),h.layers.enableAll(),C.unshift(h,h.geometry,h.material,0,0,null)):U&&U.isTexture&&(d===void 0&&(d=new st(new on(2,2),new Vs({name:"BackgroundMaterial",uniforms:po(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Gs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(d)),d.material.uniforms.t2D.value=U,d.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,d.material.toneMapped=$e.getTransfer(U.colorSpace)!==rn,U.matrixAutoUpdate===!0&&U.updateMatrix(),d.material.uniforms.uvTransform.value.copy(U.matrix),(u!==U||f!==U.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,u=U,f=U.version,m=i.toneMapping),d.layers.enableAll(),C.unshift(d,d.geometry,d.material,0,0,null))}function p(C,E){C.getRGB(cl,P0(i)),n.buffers.color.setClear(cl.r,cl.g,cl.b,E,o)}function A(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return l},setClearColor:function(C,E=1){l.set(C),c=E,p(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(C){c=C,p(l,c)},render:M,addToRenderList:g,dispose:A}}function wv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function l(T,F,Q,et,ct){let lt=!1;const ht=u(et,Q,F);r!==ht&&(r=ht,d(r.object)),lt=m(T,et,Q,ct),lt&&x(T,et,Q,ct),ct!==null&&t.update(ct,i.ELEMENT_ARRAY_BUFFER),(lt||o)&&(o=!1,E(T,F,Q,et),ct!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ct).buffer))}function c(){return i.createVertexArray()}function d(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,F,Q){const et=Q.wireframe===!0;let ct=n[T.id];ct===void 0&&(ct={},n[T.id]=ct);let lt=ct[F.id];lt===void 0&&(lt={},ct[F.id]=lt);let ht=lt[et];return ht===void 0&&(ht=f(c()),lt[et]=ht),ht}function f(T){const F=[],Q=[],et=[];for(let ct=0;ct<e;ct++)F[ct]=0,Q[ct]=0,et[ct]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Q,attributeDivisors:et,object:T,attributes:{},index:null}}function m(T,F,Q,et){const ct=r.attributes,lt=F.attributes;let ht=0;const yt=Q.getAttributes();for(const dt in yt)if(yt[dt].location>=0){const $t=ct[dt];let ne=lt[dt];if(ne===void 0&&(dt==="instanceMatrix"&&T.instanceMatrix&&(ne=T.instanceMatrix),dt==="instanceColor"&&T.instanceColor&&(ne=T.instanceColor)),$t===void 0||$t.attribute!==ne||ne&&$t.data!==ne.data)return!0;ht++}return r.attributesNum!==ht||r.index!==et}function x(T,F,Q,et){const ct={},lt=F.attributes;let ht=0;const yt=Q.getAttributes();for(const dt in yt)if(yt[dt].location>=0){let $t=lt[dt];$t===void 0&&(dt==="instanceMatrix"&&T.instanceMatrix&&($t=T.instanceMatrix),dt==="instanceColor"&&T.instanceColor&&($t=T.instanceColor));const ne={};ne.attribute=$t,$t&&$t.data&&(ne.data=$t.data),ct[dt]=ne,ht++}r.attributes=ct,r.attributesNum=ht,r.index=et}function M(){const T=r.newAttributes;for(let F=0,Q=T.length;F<Q;F++)T[F]=0}function g(T){p(T,0)}function p(T,F){const Q=r.newAttributes,et=r.enabledAttributes,ct=r.attributeDivisors;Q[T]=1,et[T]===0&&(i.enableVertexAttribArray(T),et[T]=1),ct[T]!==F&&(i.vertexAttribDivisor(T,F),ct[T]=F)}function A(){const T=r.newAttributes,F=r.enabledAttributes;for(let Q=0,et=F.length;Q<et;Q++)F[Q]!==T[Q]&&(i.disableVertexAttribArray(Q),F[Q]=0)}function C(T,F,Q,et,ct,lt,ht){ht===!0?i.vertexAttribIPointer(T,F,Q,ct,lt):i.vertexAttribPointer(T,F,Q,et,ct,lt)}function E(T,F,Q,et){M();const ct=et.attributes,lt=Q.getAttributes(),ht=F.defaultAttributeValues;for(const yt in lt){const dt=lt[yt];if(dt.location>=0){let zt=ct[yt];if(zt===void 0&&(yt==="instanceMatrix"&&T.instanceMatrix&&(zt=T.instanceMatrix),yt==="instanceColor"&&T.instanceColor&&(zt=T.instanceColor)),zt!==void 0){const $t=zt.normalized,ne=zt.itemSize,Me=t.get(zt);if(Me===void 0)continue;const Ve=Me.buffer,xt=Me.type,Lt=Me.bytesPerElement,qt=xt===i.INT||xt===i.UNSIGNED_INT||zt.gpuType===gh;if(zt.isInterleavedBufferAttribute){const Bt=zt.data,ue=Bt.stride,Jt=zt.offset;if(Bt.isInstancedInterleavedBuffer){for(let te=0;te<dt.locationSize;te++)p(dt.location+te,Bt.meshPerAttribute);T.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=Bt.meshPerAttribute*Bt.count)}else for(let te=0;te<dt.locationSize;te++)g(dt.location+te);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let te=0;te<dt.locationSize;te++)C(dt.location+te,ne/dt.locationSize,xt,$t,ue*Lt,(Jt+ne/dt.locationSize*te)*Lt,qt)}else{if(zt.isInstancedBufferAttribute){for(let Bt=0;Bt<dt.locationSize;Bt++)p(dt.location+Bt,zt.meshPerAttribute);T.isInstancedMesh!==!0&&et._maxInstanceCount===void 0&&(et._maxInstanceCount=zt.meshPerAttribute*zt.count)}else for(let Bt=0;Bt<dt.locationSize;Bt++)g(dt.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,Ve);for(let Bt=0;Bt<dt.locationSize;Bt++)C(dt.location+Bt,ne/dt.locationSize,xt,$t,ne*Lt,ne/dt.locationSize*Bt*Lt,qt)}}else if(ht!==void 0){const $t=ht[yt];if($t!==void 0)switch($t.length){case 2:i.vertexAttrib2fv(dt.location,$t);break;case 3:i.vertexAttrib3fv(dt.location,$t);break;case 4:i.vertexAttrib4fv(dt.location,$t);break;default:i.vertexAttrib1fv(dt.location,$t)}}}}A()}function U(){R();for(const T in n){const F=n[T];for(const Q in F){const et=F[Q];for(const ct in et)h(et[ct].object),delete et[ct];delete F[Q]}delete n[T]}}function k(T){if(n[T.id]===void 0)return;const F=n[T.id];for(const Q in F){const et=F[Q];for(const ct in et)h(et[ct].object),delete et[ct];delete F[Q]}delete n[T.id]}function N(T){for(const F in n){const Q=n[F];if(Q[T.id]===void 0)continue;const et=Q[T.id];for(const ct in et)h(et[ct].object),delete et[ct];delete Q[T.id]}}function R(){b(),o=!0,r!==s&&(r=s,d(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:R,resetDefaultState:b,dispose:U,releaseStatesOfGeometry:k,releaseStatesOfProgram:N,initAttributes:M,enableAttribute:g,disableUnusedAttributes:A}}function Tv(i,t,e){let n;function s(d){n=d}function r(d,h){i.drawArrays(n,d,h),e.update(h,n,1)}function o(d,h,u){u!==0&&(i.drawArraysInstanced(n,d,h,u),e.update(h,n,u))}function l(d,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,h,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x];e.update(m,n,1)}function c(d,h,u,f){if(u===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<d.length;x++)o(d[x],h[x],f[x]);else{m.multiDrawArraysInstancedWEBGL(n,d,0,h,0,f,0,u);let x=0;for(let M=0;M<u;M++)x+=h[M]*f[M];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function Ev(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const N=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(N.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(N){return!(N!==Oi&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(N){const R=N===pa&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(N!==ys&&n.convert(N)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&N!==us&&!R)}function c(N){if(N==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";N="mediump"}return N==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp";const h=c(d);h!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",h,"instead."),d=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=x>0,k=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:d,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:A,maxVaryings:C,maxFragmentUniforms:E,vertexTextures:U,maxSamples:k}}function Av(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new or,l=new Ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,m){const x=u.clippingPlanes,M=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!s||x===null||x.length===0||r&&!g)r?h(null):d();else{const A=r?0:n,C=A*4;let E=p.clippingState||null;c.value=E,E=h(x,f,C,m);for(let U=0;U!==C;++U)E[U]=e[U];p.clippingState=E,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function d(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,m,x){const M=u!==null?u.length:0;let g=null;if(M!==0){if(g=c.value,x!==!0||g===null){const p=m+M*4,A=f.matrixWorldInverse;l.getNormalMatrix(A),(g===null||g.length<p)&&(g=new Float32Array(p));for(let C=0,E=m;C!==M;++C,E+=4)o.copy(u[C]).applyMatrix4(A,l),o.normal.toArray(g,E),g[E+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}function Cv(i){let t=new WeakMap;function e(o,l){return l===Td?o.mapping=ho:l===Ed&&(o.mapping=uo),o}function n(o){if(o&&o.isTexture){const l=o.mapping;if(l===Td||l===Ed)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const d=new Hg(c.height);return d.fromEquirectangularTexture(i,o),t.set(o,d),o.addEventListener("dispose",s),e(d.texture,o.mapping)}else return null}}return o}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const to=4,_f=[.125,.215,.35,.446,.526,.582],hr=20,Hc=new X0,vf=new se;let Gc=null,Vc=0,Wc=0,Xc=!1;const ar=(1+Math.sqrt(5))/2,Kr=1/ar,xf=[new O(-ar,Kr,0),new O(ar,Kr,0),new O(-Kr,0,ar),new O(Kr,0,ar),new O(0,ar,-Kr),new O(0,ar,Kr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Rv=new O;class yf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:l=Rv}=r;Gc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,l),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Gc,Vc,Wc),this._renderer.xr.enabled=Xc,t.scissorTest=!1,dl(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ho||t.mapping===uo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Gc=this._renderer.getRenderTarget(),Vc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:pa,format:Oi,colorSpace:fo,depthBuffer:!1},s=Mf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Mf(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Pv(r)),this._blurMaterial=Lv(r,t,e)}return s}_compileMaterial(t){const e=new st(this._lodPlanes[0],t);this._renderer.compile(e,Hc)}_sceneToCubeUV(t,e,n,s,r){const c=new mi(90,1,e,n),d=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,m=u.toneMapping;u.getClearColor(vf),u.toneMapping=Bs,u.autoClear=!1;const x=new Be({name:"PMREM.Background",side:jn,depthWrite:!1,depthTest:!1}),M=new st(new Ys,x);let g=!1;const p=t.background;p?p.isColor&&(x.color.copy(p),t.background=null,g=!0):(x.color.copy(vf),g=!0);for(let A=0;A<6;A++){const C=A%3;C===0?(c.up.set(0,d[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[A],r.y,r.z)):C===1?(c.up.set(0,0,d[A]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[A],r.z)):(c.up.set(0,d[A],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[A]));const E=this._cubeSize;dl(s,C*E,A>2?E:0,E,E),u.setRenderTarget(s),g&&u.render(M,c),u.render(t,c)}M.geometry.dispose(),M.material.dispose(),u.toneMapping=m,u.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ho||t.mapping===uo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sf());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new st(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=t;const c=this._cubeSize;dl(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Hc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=xf[(s-r-1)%xf.length];this._blur(t,r-1,r,o,l)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,l){const c=this._renderer,d=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new st(this._lodPlanes[s],d),f=d.uniforms,m=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*hr-1),M=r/x,g=isFinite(r)?1+Math.floor(h*M):hr;g>hr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hr}`);const p=[];let A=0;for(let N=0;N<hr;++N){const R=N/M,b=Math.exp(-R*R/2);p.push(b),N===0?A+=b:N<g&&(A+=2*b)}for(let N=0;N<p.length;N++)p[N]=p[N]/A;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",l&&(f.poleAxis.value=l);const{_lodMax:C}=this;f.dTheta.value=x,f.mipInt.value=C-n;const E=this._sizeLods[s],U=3*E*(s>C-to?s-C+to:0),k=4*(this._cubeSize-E);dl(e,U,k,3*E,2*E),c.setRenderTarget(e),c.render(u,Hc)}}function Pv(i){const t=[],e=[],n=[];let s=i;const r=i-to+1+_f.length;for(let o=0;o<r;o++){const l=Math.pow(2,s);e.push(l);let c=1/l;o>i-to?c=_f[o-i+to-1]:o===0&&(c=0),n.push(c);const d=1/(l-2),h=-d,u=1+d,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,x=6,M=3,g=2,p=1,A=new Float32Array(M*x*m),C=new Float32Array(g*x*m),E=new Float32Array(p*x*m);for(let k=0;k<m;k++){const N=k%3*2/3-1,R=k>2?0:-1,b=[N,R,0,N+2/3,R,0,N+2/3,R+1,0,N,R,0,N+2/3,R+1,0,N,R+1,0];A.set(b,M*x*k),C.set(f,g*x*k);const T=[k,k,k,k,k,k];E.set(T,p*x*k)}const U=new xn;U.setAttribute("position",new ri(A,M)),U.setAttribute("uv",new ri(C,g)),U.setAttribute("faceIndex",new ri(E,p)),t.push(U),s>to&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Mf(i,t,e){const n=new wr(i,t,e);return n.texture.mapping=zl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function dl(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Lv(i,t,e){const n=new Float32Array(hr),s=new O(0,1,0);return new Vs({name:"SphericalGaussianBlur",defines:{n:hr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Os,depthTest:!1,depthWrite:!1})}function Sf(){return new Vs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uh(),fragmentShader:`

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
		`,blending:Os,depthTest:!1,depthWrite:!1})}function bf(){return new Vs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Os,depthTest:!1,depthWrite:!1})}function Uh(){return`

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
	`}function Dv(i){let t=new WeakMap,e=null;function n(l){if(l&&l.isTexture){const c=l.mapping,d=c===Td||c===Ed,h=c===ho||c===uo;if(d||h){let u=t.get(l);const f=u!==void 0?u.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return e===null&&(e=new yf(i)),u=d?e.fromEquirectangular(l,u):e.fromCubemap(l,u),u.texture.pmremVersion=l.pmremVersion,t.set(l,u),u.texture;if(u!==void 0)return u.texture;{const m=l.image;return d&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new yf(i)),u=d?e.fromEquirectangular(l):e.fromCubemap(l),u.texture.pmremVersion=l.pmremVersion,t.set(l,u),l.addEventListener("dispose",r),u.texture):null}}}return l}function s(l){let c=0;const d=6;for(let h=0;h<d;h++)l[h]!==void 0&&c++;return c===d}function r(l){const c=l.target;c.removeEventListener("dispose",r);const d=t.get(c);d!==void 0&&(t.delete(c),d.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Iv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&bl("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function kv(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete s[f.id];const m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function l(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER)}function d(u){const f=[],m=u.index,x=u.attributes.position;let M=0;if(m!==null){const A=m.array;M=m.version;for(let C=0,E=A.length;C<E;C+=3){const U=A[C+0],k=A[C+1],N=A[C+2];f.push(U,k,k,N,N,U)}}else if(x!==void 0){const A=x.array;M=x.version;for(let C=0,E=A.length/3-1;C<E;C+=3){const U=C+0,k=C+1,N=C+2;f.push(U,k,k,N,N,U)}}else return;const g=new(T0(f)?R0:C0)(f,1);g.version=M;const p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){const f=r.get(u);if(f){const m=u.index;m!==null&&f.version<m.version&&d(u)}else d(u);return r.get(u)}return{get:l,update:c,getWireframeAttribute:h}}function Uv(i,t,e){let n;function s(f){n=f}let r,o;function l(f){r=f.type,o=f.bytesPerElement}function c(f,m){i.drawElements(n,m,r,f*o),e.update(m,n,1)}function d(f,m,x){x!==0&&(i.drawElementsInstanced(n,m,r,f*o,x),e.update(m,n,x))}function h(f,m,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,x);let g=0;for(let p=0;p<x;p++)g+=m[p];e.update(g,n,1)}function u(f,m,x,M){if(x===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)d(f[p]/o,m[p],M[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,M,0,x);let p=0;for(let A=0;A<x;A++)p+=m[A]*M[A];e.update(p,n,1)}}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Nv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Fv(i,t,e){const n=new WeakMap,s=new an;function r(o,l,c){const d=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(l);if(f===void 0||f.count!==u){let T=function(){R.dispose(),n.delete(l),l.removeEventListener("dispose",T)};var m=T;f!==void 0&&f.texture.dispose();const x=l.morphAttributes.position!==void 0,M=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],A=l.morphAttributes.normal||[],C=l.morphAttributes.color||[];let E=0;x===!0&&(E=1),M===!0&&(E=2),g===!0&&(E=3);let U=l.attributes.position.count*E,k=1;U>t.maxTextureSize&&(k=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const N=new Float32Array(U*k*4*u),R=new E0(N,U,k,u);R.type=us,R.needsUpdate=!0;const b=E*4;for(let F=0;F<u;F++){const Q=p[F],et=A[F],ct=C[F],lt=U*k*4*F;for(let ht=0;ht<Q.count;ht++){const yt=ht*b;x===!0&&(s.fromBufferAttribute(Q,ht),N[lt+yt+0]=s.x,N[lt+yt+1]=s.y,N[lt+yt+2]=s.z,N[lt+yt+3]=0),M===!0&&(s.fromBufferAttribute(et,ht),N[lt+yt+4]=s.x,N[lt+yt+5]=s.y,N[lt+yt+6]=s.z,N[lt+yt+7]=0),g===!0&&(s.fromBufferAttribute(ct,ht),N[lt+yt+8]=s.x,N[lt+yt+9]=s.y,N[lt+yt+10]=s.z,N[lt+yt+11]=ct.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new ft(U,k)},n.set(l,f),l.addEventListener("dispose",T)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let x=0;for(let g=0;g<d.length;g++)x+=d[g];const M=l.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",M),c.getUniforms().setValue(i,"morphTargetInfluences",d)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function zv(i,t,e,n){let s=new WeakMap;function r(c){const d=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==d&&(t.update(u),s.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==d&&(f.update(),s.set(f,d))}return u}function o(){s=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:r,dispose:o}}const Y0=new Jn,wf=new U0(1,1),Z0=new E0,$0=new wg,K0=new D0,Tf=[],Ef=[],Af=new Float32Array(16),Cf=new Float32Array(9),Rf=new Float32Array(4);function Mo(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Tf[s];if(r===void 0&&(r=new Float32Array(s),Tf[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function In(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function kn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hl(i,t){let e=Ef[t];e===void 0&&(e=new Int32Array(t),Ef[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ov(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Bv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2fv(this.addr,t),kn(e,t)}}function Hv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(In(e,t))return;i.uniform3fv(this.addr,t),kn(e,t)}}function Gv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4fv(this.addr,t),kn(e,t)}}function Vv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),kn(e,t)}else{if(In(e,n))return;Rf.set(n),i.uniformMatrix2fv(this.addr,!1,Rf),kn(e,n)}}function Wv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),kn(e,t)}else{if(In(e,n))return;Cf.set(n),i.uniformMatrix3fv(this.addr,!1,Cf),kn(e,n)}}function Xv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),kn(e,t)}else{if(In(e,n))return;Af.set(n),i.uniformMatrix4fv(this.addr,!1,Af),kn(e,n)}}function qv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Yv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2iv(this.addr,t),kn(e,t)}}function Zv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;i.uniform3iv(this.addr,t),kn(e,t)}}function $v(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4iv(this.addr,t),kn(e,t)}}function Kv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function jv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2uiv(this.addr,t),kn(e,t)}}function Jv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;i.uniform3uiv(this.addr,t),kn(e,t)}}function Qv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4uiv(this.addr,t),kn(e,t)}}function tx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wf.compareFunction=w0,r=wf):r=Y0,e.setTexture2D(t||r,s)}function ex(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$0,s)}function nx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||K0,s)}function ix(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Z0,s)}function sx(i){switch(i){case 5126:return Ov;case 35664:return Bv;case 35665:return Hv;case 35666:return Gv;case 35674:return Vv;case 35675:return Wv;case 35676:return Xv;case 5124:case 35670:return qv;case 35667:case 35671:return Yv;case 35668:case 35672:return Zv;case 35669:case 35673:return $v;case 5125:return Kv;case 36294:return jv;case 36295:return Jv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}function rx(i,t){i.uniform1fv(this.addr,t)}function ox(i,t){const e=Mo(t,this.size,2);i.uniform2fv(this.addr,e)}function ax(i,t){const e=Mo(t,this.size,3);i.uniform3fv(this.addr,e)}function lx(i,t){const e=Mo(t,this.size,4);i.uniform4fv(this.addr,e)}function cx(i,t){const e=Mo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function dx(i,t){const e=Mo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function hx(i,t){const e=Mo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ux(i,t){i.uniform1iv(this.addr,t)}function fx(i,t){i.uniform2iv(this.addr,t)}function px(i,t){i.uniform3iv(this.addr,t)}function mx(i,t){i.uniform4iv(this.addr,t)}function gx(i,t){i.uniform1uiv(this.addr,t)}function _x(i,t){i.uniform2uiv(this.addr,t)}function vx(i,t){i.uniform3uiv(this.addr,t)}function xx(i,t){i.uniform4uiv(this.addr,t)}function yx(i,t,e){const n=this.cache,s=t.length,r=Hl(e,s);In(n,r)||(i.uniform1iv(this.addr,r),kn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Y0,r[o])}function Mx(i,t,e){const n=this.cache,s=t.length,r=Hl(e,s);In(n,r)||(i.uniform1iv(this.addr,r),kn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||$0,r[o])}function Sx(i,t,e){const n=this.cache,s=t.length,r=Hl(e,s);In(n,r)||(i.uniform1iv(this.addr,r),kn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||K0,r[o])}function bx(i,t,e){const n=this.cache,s=t.length,r=Hl(e,s);In(n,r)||(i.uniform1iv(this.addr,r),kn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Z0,r[o])}function wx(i){switch(i){case 5126:return rx;case 35664:return ox;case 35665:return ax;case 35666:return lx;case 35674:return cx;case 35675:return dx;case 35676:return hx;case 5124:case 35670:return ux;case 35667:case 35671:return fx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return _x;case 36295:return vx;case 36296:return xx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return bx}}class Tx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sx(e.type)}}class Ex{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wx(e.type)}}class Ax{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const l=s[r];l.setValue(t,e[l.id],n)}}}const qc=/(\w+)(\])?(\[|\.)?/g;function Pf(i,t){i.seq.push(t),i.map[t.id]=t}function Cx(i,t,e){const n=i.name,s=n.length;for(qc.lastIndex=0;;){const r=qc.exec(n),o=qc.lastIndex;let l=r[1];const c=r[2]==="]",d=r[3];if(c&&(l=l|0),d===void 0||d==="["&&o+2===s){Pf(e,d===void 0?new Tx(l,i,t):new Ex(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new Ax(l),Pf(e,u)),e=u}}}class Tl{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Cx(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const l=e[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Lf(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Rx=37297;let Px=0;function Lx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}const Df=new Ee;function Dx(i){$e._getMatrix(Df,$e.workingColorSpace,i);const t=`mat3( ${Df.elements.map(e=>e.toFixed(4))} )`;switch($e.getTransfer(i)){case Cl:return[t,"LinearTransferOETF"];case rn:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function If(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Lx(i.getShaderSource(t),o)}else return s}function Ix(i,t){const e=Dx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function kx(i,t){let e;switch(t){case Nm:e="Linear";break;case Fm:e="Reinhard";break;case zm:e="Cineon";break;case h0:e="ACESFilmic";break;case Bm:e="AgX";break;case Hm:e="Neutral";break;case Om:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const hl=new O;function Ux(){$e.getLuminanceCoefficients(hl);const i=hl.x.toFixed(4),t=hl.y.toFixed(4),e=hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Nx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function Fx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function zx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function qo(i){return i!==""}function kf(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Uf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ox=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(i){return i.replace(Ox,Hx)}const Bx=new Map;function Hx(i,t){let e=Re[t];if(e===void 0){const n=Bx.get(t);if(n!==void 0)e=Re[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ah(e)}const Gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nf(i){return i.replace(Gx,Vx)}function Vx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ff(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Wx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===l0?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===c0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===cs&&(t="SHADOWMAP_TYPE_VSM"),t}function Xx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ho:case uo:t="ENVMAP_TYPE_CUBE";break;case zl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function qx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case uo:t="ENVMAP_MODE_REFRACTION";break}return t}function Yx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case d0:t="ENVMAP_BLENDING_MULTIPLY";break;case km:t="ENVMAP_BLENDING_MIX";break;case Um:t="ENVMAP_BLENDING_ADD";break}return t}function Zx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $x(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,l=e.fragmentShader;const c=Wx(e),d=Xx(e),h=qx(e),u=Yx(e),f=Zx(e),m=Nx(e),x=Fx(r),M=s.createProgram();let g,p,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(qo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(qo).join(`
`),p.length>0&&(p+=`
`)):(g=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),p=[Ff(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bs?"#define TONE_MAPPING":"",e.toneMapping!==Bs?Re.tonemapping_pars_fragment:"",e.toneMapping!==Bs?kx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,Ix("linearToOutputTexel",e.outputColorSpace),Ux(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(qo).join(`
`)),o=ah(o),o=kf(o,e),o=Uf(o,e),l=ah(l),l=kf(l,e),l=Uf(l,e),o=Nf(o),l=Nf(l),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Du?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Du?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const C=A+g+o,E=A+p+l,U=Lf(s,s.VERTEX_SHADER,C),k=Lf(s,s.FRAGMENT_SHADER,E);s.attachShader(M,U),s.attachShader(M,k),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function N(F){if(i.debug.checkShaderErrors){const Q=s.getProgramInfoLog(M).trim(),et=s.getShaderInfoLog(U).trim(),ct=s.getShaderInfoLog(k).trim();let lt=!0,ht=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(lt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,U,k);else{const yt=If(s,U,"vertex"),dt=If(s,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+Q+`
`+yt+`
`+dt)}else Q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Q):(et===""||ct==="")&&(ht=!1);ht&&(F.diagnostics={runnable:lt,programLog:Q,vertexShader:{log:et,prefix:g},fragmentShader:{log:ct,prefix:p}})}s.deleteShader(U),s.deleteShader(k),R=new Tl(s,M),b=zx(s,M)}let R;this.getUniforms=function(){return R===void 0&&N(this),R};let b;this.getAttributes=function(){return b===void 0&&N(this),b};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(M,Rx)),T},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Px++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=U,this.fragmentShader=k,this}let Kx=0;class jx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Jx(t),e.set(t,n)),n}}class Jx{constructor(t){this.id=Kx++,this.code=t,this.usedTimes=0}}function Qx(i,t,e,n,s,r,o){const l=new wh,c=new jx,d=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(b){return d.add(b),b===0?"uv":`uv${b}`}function g(b,T,F,Q,et){const ct=Q.fog,lt=et.geometry,ht=b.isMeshStandardMaterial?Q.environment:null,yt=(b.isMeshStandardMaterial?e:t).get(b.envMap||ht),dt=yt&&yt.mapping===zl?yt.image.height:null,zt=x[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));const $t=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,ne=$t!==void 0?$t.length:0;let Me=0;lt.morphAttributes.position!==void 0&&(Me=1),lt.morphAttributes.normal!==void 0&&(Me=2),lt.morphAttributes.color!==void 0&&(Me=3);let Ve,xt,Lt,qt;if(zt){const Ye=Zi[zt];Ve=Ye.vertexShader,xt=Ye.fragmentShader}else Ve=b.vertexShader,xt=b.fragmentShader,c.update(b),Lt=c.getVertexShaderID(b),qt=c.getFragmentShaderID(b);const Bt=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),Jt=et.isInstancedMesh===!0,te=et.isBatchedMesh===!0,Ot=!!b.map,Te=!!b.matcap,we=!!yt,B=!!b.aoMap,cn=!!b.lightMap,St=!!b.bumpMap,At=!!b.normalMap,mt=!!b.displacementMap,Ft=!!b.emissiveMap,gt=!!b.metalnessMap,I=!!b.roughnessMap,_=b.anisotropy>0,a=b.clearcoat>0,w=b.dispersion>0,S=b.iridescence>0,D=b.sheen>0,V=b.transmission>0,X=_&&!!b.anisotropyMap,it=a&&!!b.clearcoatMap,Ct=a&&!!b.clearcoatNormalMap,nt=a&&!!b.clearcoatRoughnessMap,pt=S&&!!b.iridescenceMap,Ht=S&&!!b.iridescenceThicknessMap,Kt=D&&!!b.sheenColorMap,Tt=D&&!!b.sheenRoughnessMap,oe=!!b.specularMap,ge=!!b.specularColorMap,Ue=!!b.specularIntensityMap,Y=V&&!!b.transmissionMap,Pt=V&&!!b.thicknessMap,tt=!!b.gradientMap,wt=!!b.alphaMap,jt=b.alphaTest>0,Gt=!!b.alphaHash,Se=!!b.extensions;let un=Bs;b.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(un=i.toneMapping);const Un={shaderID:zt,shaderType:b.type,shaderName:b.name,vertexShader:Ve,fragmentShader:xt,defines:b.defines,customVertexShaderID:Lt,customFragmentShaderID:qt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:te,batchingColor:te&&et._colorsTexture!==null,instancing:Jt,instancingColor:Jt&&et.instanceColor!==null,instancingMorph:Jt&&et.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Bt===null?i.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:fo,alphaToCoverage:!!b.alphaToCoverage,map:Ot,matcap:Te,envMap:we,envMapMode:we&&yt.mapping,envMapCubeUVHeight:dt,aoMap:B,lightMap:cn,bumpMap:St,normalMap:At,displacementMap:f&&mt,emissiveMap:Ft,normalMapObjectSpace:At&&b.normalMapType===Xm,normalMapTangentSpace:At&&b.normalMapType===b0,metalnessMap:gt,roughnessMap:I,anisotropy:_,anisotropyMap:X,clearcoat:a,clearcoatMap:it,clearcoatNormalMap:Ct,clearcoatRoughnessMap:nt,dispersion:w,iridescence:S,iridescenceMap:pt,iridescenceThicknessMap:Ht,sheen:D,sheenColorMap:Kt,sheenRoughnessMap:Tt,specularMap:oe,specularColorMap:ge,specularIntensityMap:Ue,transmission:V,transmissionMap:Y,thicknessMap:Pt,gradientMap:tt,opaque:b.transparent===!1&&b.blending===no&&b.alphaToCoverage===!1,alphaMap:wt,alphaTest:jt,alphaHash:Gt,combine:b.combine,mapUv:Ot&&M(b.map.channel),aoMapUv:B&&M(b.aoMap.channel),lightMapUv:cn&&M(b.lightMap.channel),bumpMapUv:St&&M(b.bumpMap.channel),normalMapUv:At&&M(b.normalMap.channel),displacementMapUv:mt&&M(b.displacementMap.channel),emissiveMapUv:Ft&&M(b.emissiveMap.channel),metalnessMapUv:gt&&M(b.metalnessMap.channel),roughnessMapUv:I&&M(b.roughnessMap.channel),anisotropyMapUv:X&&M(b.anisotropyMap.channel),clearcoatMapUv:it&&M(b.clearcoatMap.channel),clearcoatNormalMapUv:Ct&&M(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&M(b.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&M(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&M(b.iridescenceThicknessMap.channel),sheenColorMapUv:Kt&&M(b.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&M(b.sheenRoughnessMap.channel),specularMapUv:oe&&M(b.specularMap.channel),specularColorMapUv:ge&&M(b.specularColorMap.channel),specularIntensityMapUv:Ue&&M(b.specularIntensityMap.channel),transmissionMapUv:Y&&M(b.transmissionMap.channel),thicknessMapUv:Pt&&M(b.thicknessMap.channel),alphaMapUv:wt&&M(b.alphaMap.channel),vertexTangents:!!lt.attributes.tangent&&(At||_),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,pointsUvs:et.isPoints===!0&&!!lt.attributes.uv&&(Ot||wt),fog:!!ct,useFog:b.fog===!0,fogExp2:!!ct&&ct.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ue,skinning:et.isSkinnedMesh===!0,morphTargets:lt.morphAttributes.position!==void 0,morphNormals:lt.morphAttributes.normal!==void 0,morphColors:lt.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Me,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:un,decodeVideoTexture:Ot&&b.map.isVideoTexture===!0&&$e.getTransfer(b.map.colorSpace)===rn,decodeVideoTextureEmissive:Ft&&b.emissiveMap.isVideoTexture===!0&&$e.getTransfer(b.emissiveMap.colorSpace)===rn,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Kn,flipSided:b.side===jn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Se&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&b.extensions.multiDraw===!0||te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Un.vertexUv1s=d.has(1),Un.vertexUv2s=d.has(2),Un.vertexUv3s=d.has(3),d.clear(),Un}function p(b){const T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(const F in b.defines)T.push(F),T.push(b.defines[F]);return b.isRawShaderMaterial===!1&&(A(T,b),C(T,b),T.push(i.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function A(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function C(b,T){l.disableAll(),T.supportsVertexTextures&&l.enable(0),T.instancing&&l.enable(1),T.instancingColor&&l.enable(2),T.instancingMorph&&l.enable(3),T.matcap&&l.enable(4),T.envMap&&l.enable(5),T.normalMapObjectSpace&&l.enable(6),T.normalMapTangentSpace&&l.enable(7),T.clearcoat&&l.enable(8),T.iridescence&&l.enable(9),T.alphaTest&&l.enable(10),T.vertexColors&&l.enable(11),T.vertexAlphas&&l.enable(12),T.vertexUv1s&&l.enable(13),T.vertexUv2s&&l.enable(14),T.vertexUv3s&&l.enable(15),T.vertexTangents&&l.enable(16),T.anisotropy&&l.enable(17),T.alphaHash&&l.enable(18),T.batching&&l.enable(19),T.dispersion&&l.enable(20),T.batchingColor&&l.enable(21),b.push(l.mask),l.disableAll(),T.fog&&l.enable(0),T.useFog&&l.enable(1),T.flatShading&&l.enable(2),T.logarithmicDepthBuffer&&l.enable(3),T.reverseDepthBuffer&&l.enable(4),T.skinning&&l.enable(5),T.morphTargets&&l.enable(6),T.morphNormals&&l.enable(7),T.morphColors&&l.enable(8),T.premultipliedAlpha&&l.enable(9),T.shadowMapEnabled&&l.enable(10),T.doubleSided&&l.enable(11),T.flipSided&&l.enable(12),T.useDepthPacking&&l.enable(13),T.dithering&&l.enable(14),T.transmission&&l.enable(15),T.sheen&&l.enable(16),T.opaque&&l.enable(17),T.pointsUvs&&l.enable(18),T.decodeVideoTexture&&l.enable(19),T.decodeVideoTextureEmissive&&l.enable(20),T.alphaToCoverage&&l.enable(21),b.push(l.mask)}function E(b){const T=x[b.type];let F;if(T){const Q=Zi[T];F=Fg.clone(Q.uniforms)}else F=b.uniforms;return F}function U(b,T){let F;for(let Q=0,et=h.length;Q<et;Q++){const ct=h[Q];if(ct.cacheKey===T){F=ct,++F.usedTimes;break}}return F===void 0&&(F=new $x(i,T,b,r),h.push(F)),F}function k(b){if(--b.usedTimes===0){const T=h.indexOf(b);h[T]=h[h.length-1],h.pop(),b.destroy()}}function N(b){c.remove(b)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:E,acquireProgram:U,releaseProgram:k,releaseShaderCache:N,programs:h,dispose:R}}function ty(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,c){i.get(o)[l]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ey(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function zf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Of(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,m,x,M,g){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:m,groupOrder:x,renderOrder:u.renderOrder,z:M,group:g},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=m,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=M,p.group=g),t++,p}function l(u,f,m,x,M,g){const p=o(u,f,m,x,M,g);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):e.push(p)}function c(u,f,m,x,M,g){const p=o(u,f,m,x,M,g);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function d(u,f){e.length>1&&e.sort(u||ey),n.length>1&&n.sort(f||zf),s.length>1&&s.sort(f||zf)}function h(){for(let u=t,f=i.length;u<f;u++){const m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:h,sort:d}}function ny(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Of,i.set(n,[o])):s>=r.length?(o=new Of,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function iy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new se};break;case"SpotLight":e={position:new O,direction:new O,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function sy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let ry=0;function oy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ay(i){const t=new iy,e=sy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new O);const s=new O,r=new ln,o=new ln;function l(d){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let m=0,x=0,M=0,g=0,p=0,A=0,C=0,E=0,U=0,k=0,N=0;d.sort(oy);for(let b=0,T=d.length;b<T;b++){const F=d[b],Q=F.color,et=F.intensity,ct=F.distance,lt=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=Q.r*et,u+=Q.g*et,f+=Q.b*et;else if(F.isLightProbe){for(let ht=0;ht<9;ht++)n.probe[ht].addScaledVector(F.sh.coefficients[ht],et);N++}else if(F.isDirectionalLight){const ht=t.get(F);if(ht.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const yt=F.shadow,dt=e.get(F);dt.shadowIntensity=yt.intensity,dt.shadowBias=yt.bias,dt.shadowNormalBias=yt.normalBias,dt.shadowRadius=yt.radius,dt.shadowMapSize=yt.mapSize,n.directionalShadow[m]=dt,n.directionalShadowMap[m]=lt,n.directionalShadowMatrix[m]=F.shadow.matrix,A++}n.directional[m]=ht,m++}else if(F.isSpotLight){const ht=t.get(F);ht.position.setFromMatrixPosition(F.matrixWorld),ht.color.copy(Q).multiplyScalar(et),ht.distance=ct,ht.coneCos=Math.cos(F.angle),ht.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ht.decay=F.decay,n.spot[M]=ht;const yt=F.shadow;if(F.map&&(n.spotLightMap[U]=F.map,U++,yt.updateMatrices(F),F.castShadow&&k++),n.spotLightMatrix[M]=yt.matrix,F.castShadow){const dt=e.get(F);dt.shadowIntensity=yt.intensity,dt.shadowBias=yt.bias,dt.shadowNormalBias=yt.normalBias,dt.shadowRadius=yt.radius,dt.shadowMapSize=yt.mapSize,n.spotShadow[M]=dt,n.spotShadowMap[M]=lt,E++}M++}else if(F.isRectAreaLight){const ht=t.get(F);ht.color.copy(Q).multiplyScalar(et),ht.halfWidth.set(F.width*.5,0,0),ht.halfHeight.set(0,F.height*.5,0),n.rectArea[g]=ht,g++}else if(F.isPointLight){const ht=t.get(F);if(ht.color.copy(F.color).multiplyScalar(F.intensity),ht.distance=F.distance,ht.decay=F.decay,F.castShadow){const yt=F.shadow,dt=e.get(F);dt.shadowIntensity=yt.intensity,dt.shadowBias=yt.bias,dt.shadowNormalBias=yt.normalBias,dt.shadowRadius=yt.radius,dt.shadowMapSize=yt.mapSize,dt.shadowCameraNear=yt.camera.near,dt.shadowCameraFar=yt.camera.far,n.pointShadow[x]=dt,n.pointShadowMap[x]=lt,n.pointShadowMatrix[x]=F.shadow.matrix,C++}n.point[x]=ht,x++}else if(F.isHemisphereLight){const ht=t.get(F);ht.skyColor.copy(F.color).multiplyScalar(et),ht.groundColor.copy(F.groundColor).multiplyScalar(et),n.hemi[p]=ht,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Xt.LTC_FLOAT_1,n.rectAreaLTC2=Xt.LTC_FLOAT_2):(n.rectAreaLTC1=Xt.LTC_HALF_1,n.rectAreaLTC2=Xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==m||R.pointLength!==x||R.spotLength!==M||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==A||R.numPointShadows!==C||R.numSpotShadows!==E||R.numSpotMaps!==U||R.numLightProbes!==N)&&(n.directional.length=m,n.spot.length=M,n.rectArea.length=g,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=E+U-k,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=N,R.directionalLength=m,R.pointLength=x,R.spotLength=M,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=A,R.numPointShadows=C,R.numSpotShadows=E,R.numSpotMaps=U,R.numLightProbes=N,n.version=ry++)}function c(d,h){let u=0,f=0,m=0,x=0,M=0;const g=h.matrixWorldInverse;for(let p=0,A=d.length;p<A;p++){const C=d[p];if(C.isDirectionalLight){const E=n.directional[u];E.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(C.isSpotLight){const E=n.spot[m];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),m++}else if(C.isRectAreaLight){const E=n.rectArea[x];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(C.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(C.width*.5,0,0),E.halfHeight.set(0,C.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(C.isPointLight){const E=n.point[f];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(g),f++}else if(C.isHemisphereLight){const E=n.hemi[M];E.direction.setFromMatrixPosition(C.matrixWorld),E.direction.transformDirection(g),M++}}}return{setup:l,setupView:c,state:n}}function Bf(i){const t=new ay(i),e=[],n=[];function s(h){d.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function l(){t.setup(e)}function c(h){t.setupView(e,h)}const d={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:d,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function ly(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let l;return o===void 0?(l=new Bf(i),t.set(s,[l])):r>=o.length?(l=new Bf(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}const cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dy=`uniform sampler2D shadow_pass;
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
}`;function hy(i,t,e){let n=new Eh;const s=new ft,r=new ft,o=new an,l=new C1({depthPacking:Wm}),c=new R1,d={},h=e.maxTextureSize,u={[Gs]:jn,[jn]:Gs,[Kn]:Kn},f=new Vs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ft},radius:{value:4}},vertexShader:cy,fragmentShader:dy}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const x=new xn;x.setAttribute("position",new ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new st(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=l0;let p=this.type;this.render=function(k,N,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||k.length===0)return;const b=i.getRenderTarget(),T=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),Q=i.state;Q.setBlending(Os),Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);const et=p!==cs&&this.type===cs,ct=p===cs&&this.type!==cs;for(let lt=0,ht=k.length;lt<ht;lt++){const yt=k[lt],dt=yt.shadow;if(dt===void 0){console.warn("THREE.WebGLShadowMap:",yt,"has no shadow.");continue}if(dt.autoUpdate===!1&&dt.needsUpdate===!1)continue;s.copy(dt.mapSize);const zt=dt.getFrameExtents();if(s.multiply(zt),r.copy(dt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/zt.x),s.x=r.x*zt.x,dt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/zt.y),s.y=r.y*zt.y,dt.mapSize.y=r.y)),dt.map===null||et===!0||ct===!0){const ne=this.type!==cs?{minFilter:Gi,magFilter:Gi}:{};dt.map!==null&&dt.map.dispose(),dt.map=new wr(s.x,s.y,ne),dt.map.texture.name=yt.name+".shadowMap",dt.camera.updateProjectionMatrix()}i.setRenderTarget(dt.map),i.clear();const $t=dt.getViewportCount();for(let ne=0;ne<$t;ne++){const Me=dt.getViewport(ne);o.set(r.x*Me.x,r.y*Me.y,r.x*Me.z,r.y*Me.w),Q.viewport(o),dt.updateMatrices(yt,ne),n=dt.getFrustum(),E(N,R,dt.camera,yt,this.type)}dt.isPointLightShadow!==!0&&this.type===cs&&A(dt,R),dt.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,T,F)};function A(k,N){const R=t.update(M);f.defines.VSM_SAMPLES!==k.blurSamples&&(f.defines.VSM_SAMPLES=k.blurSamples,m.defines.VSM_SAMPLES=k.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new wr(s.x,s.y)),f.uniforms.shadow_pass.value=k.map.texture,f.uniforms.resolution.value=k.mapSize,f.uniforms.radius.value=k.radius,i.setRenderTarget(k.mapPass),i.clear(),i.renderBufferDirect(N,null,R,f,M,null),m.uniforms.shadow_pass.value=k.mapPass.texture,m.uniforms.resolution.value=k.mapSize,m.uniforms.radius.value=k.radius,i.setRenderTarget(k.map),i.clear(),i.renderBufferDirect(N,null,R,m,M,null)}function C(k,N,R,b){let T=null;const F=R.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(F!==void 0)T=F;else if(T=R.isPointLight===!0?c:l,i.localClippingEnabled&&N.clipShadows===!0&&Array.isArray(N.clippingPlanes)&&N.clippingPlanes.length!==0||N.displacementMap&&N.displacementScale!==0||N.alphaMap&&N.alphaTest>0||N.map&&N.alphaTest>0){const Q=T.uuid,et=N.uuid;let ct=d[Q];ct===void 0&&(ct={},d[Q]=ct);let lt=ct[et];lt===void 0&&(lt=T.clone(),ct[et]=lt,N.addEventListener("dispose",U)),T=lt}if(T.visible=N.visible,T.wireframe=N.wireframe,b===cs?T.side=N.shadowSide!==null?N.shadowSide:N.side:T.side=N.shadowSide!==null?N.shadowSide:u[N.side],T.alphaMap=N.alphaMap,T.alphaTest=N.alphaTest,T.map=N.map,T.clipShadows=N.clipShadows,T.clippingPlanes=N.clippingPlanes,T.clipIntersection=N.clipIntersection,T.displacementMap=N.displacementMap,T.displacementScale=N.displacementScale,T.displacementBias=N.displacementBias,T.wireframeLinewidth=N.wireframeLinewidth,T.linewidth=N.linewidth,R.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const Q=i.properties.get(T);Q.light=R}return T}function E(k,N,R,b,T){if(k.visible===!1)return;if(k.layers.test(N.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&T===cs)&&(!k.frustumCulled||n.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,k.matrixWorld);const et=t.update(k),ct=k.material;if(Array.isArray(ct)){const lt=et.groups;for(let ht=0,yt=lt.length;ht<yt;ht++){const dt=lt[ht],zt=ct[dt.materialIndex];if(zt&&zt.visible){const $t=C(k,zt,b,T);k.onBeforeShadow(i,k,N,R,et,$t,dt),i.renderBufferDirect(R,null,et,$t,k,dt),k.onAfterShadow(i,k,N,R,et,$t,dt)}}}else if(ct.visible){const lt=C(k,ct,b,T);k.onBeforeShadow(i,k,N,R,et,lt,null),i.renderBufferDirect(R,null,et,lt,k,null),k.onAfterShadow(i,k,N,R,et,lt,null)}}const Q=k.children;for(let et=0,ct=Q.length;et<ct;et++)E(Q[et],N,R,b,T)}function U(k){k.target.removeEventListener("dispose",U);for(const R in d){const b=d[R],T=k.target.uuid;T in b&&(b[T].dispose(),delete b[T])}}}const uy={[vd]:xd,[yd]:bd,[Md]:wd,[co]:Sd,[xd]:vd,[bd]:yd,[wd]:Md,[Sd]:co};function fy(i,t){function e(){let Y=!1;const Pt=new an;let tt=null;const wt=new an(0,0,0,0);return{setMask:function(jt){tt!==jt&&!Y&&(i.colorMask(jt,jt,jt,jt),tt=jt)},setLocked:function(jt){Y=jt},setClear:function(jt,Gt,Se,un,Un){Un===!0&&(jt*=un,Gt*=un,Se*=un),Pt.set(jt,Gt,Se,un),wt.equals(Pt)===!1&&(i.clearColor(jt,Gt,Se,un),wt.copy(Pt))},reset:function(){Y=!1,tt=null,wt.set(-1,0,0,0)}}}function n(){let Y=!1,Pt=!1,tt=null,wt=null,jt=null;return{setReversed:function(Gt){if(Pt!==Gt){const Se=t.get("EXT_clip_control");Gt?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),Pt=Gt;const un=jt;jt=null,this.setClear(un)}},getReversed:function(){return Pt},setTest:function(Gt){Gt?Bt(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(Gt){tt!==Gt&&!Y&&(i.depthMask(Gt),tt=Gt)},setFunc:function(Gt){if(Pt&&(Gt=uy[Gt]),wt!==Gt){switch(Gt){case vd:i.depthFunc(i.NEVER);break;case xd:i.depthFunc(i.ALWAYS);break;case yd:i.depthFunc(i.LESS);break;case co:i.depthFunc(i.LEQUAL);break;case Md:i.depthFunc(i.EQUAL);break;case Sd:i.depthFunc(i.GEQUAL);break;case bd:i.depthFunc(i.GREATER);break;case wd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Gt}},setLocked:function(Gt){Y=Gt},setClear:function(Gt){jt!==Gt&&(Pt&&(Gt=1-Gt),i.clearDepth(Gt),jt=Gt)},reset:function(){Y=!1,tt=null,wt=null,jt=null,Pt=!1}}}function s(){let Y=!1,Pt=null,tt=null,wt=null,jt=null,Gt=null,Se=null,un=null,Un=null;return{setTest:function(Ye){Y||(Ye?Bt(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(Ye){Pt!==Ye&&!Y&&(i.stencilMask(Ye),Pt=Ye)},setFunc:function(Ye,oi,Ai){(tt!==Ye||wt!==oi||jt!==Ai)&&(i.stencilFunc(Ye,oi,Ai),tt=Ye,wt=oi,jt=Ai)},setOp:function(Ye,oi,Ai){(Gt!==Ye||Se!==oi||un!==Ai)&&(i.stencilOp(Ye,oi,Ai),Gt=Ye,Se=oi,un=Ai)},setLocked:function(Ye){Y=Ye},setClear:function(Ye){Un!==Ye&&(i.clearStencil(Ye),Un=Ye)},reset:function(){Y=!1,Pt=null,tt=null,wt=null,jt=null,Gt=null,Se=null,un=null,Un=null}}}const r=new e,o=new n,l=new s,c=new WeakMap,d=new WeakMap;let h={},u={},f=new WeakMap,m=[],x=null,M=!1,g=null,p=null,A=null,C=null,E=null,U=null,k=null,N=new se(0,0,0),R=0,b=!1,T=null,F=null,Q=null,et=null,ct=null;const lt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ht=!1,yt=0;const dt=i.getParameter(i.VERSION);dt.indexOf("WebGL")!==-1?(yt=parseFloat(/^WebGL (\d)/.exec(dt)[1]),ht=yt>=1):dt.indexOf("OpenGL ES")!==-1&&(yt=parseFloat(/^OpenGL ES (\d)/.exec(dt)[1]),ht=yt>=2);let zt=null,$t={};const ne=i.getParameter(i.SCISSOR_BOX),Me=i.getParameter(i.VIEWPORT),Ve=new an().fromArray(ne),xt=new an().fromArray(Me);function Lt(Y,Pt,tt,wt){const jt=new Uint8Array(4),Gt=i.createTexture();i.bindTexture(Y,Gt),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Se=0;Se<tt;Se++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Pt,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,jt):i.texImage2D(Pt+Se,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,jt);return Gt}const qt={};qt[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),qt[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),qt[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qt[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Bt(i.DEPTH_TEST),o.setFunc(co),St(!1),At(Cu),Bt(i.CULL_FACE),B(Os);function Bt(Y){h[Y]!==!0&&(i.enable(Y),h[Y]=!0)}function ue(Y){h[Y]!==!1&&(i.disable(Y),h[Y]=!1)}function Jt(Y,Pt){return u[Y]!==Pt?(i.bindFramebuffer(Y,Pt),u[Y]=Pt,Y===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Pt),Y===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Pt),!0):!1}function te(Y,Pt){let tt=m,wt=!1;if(Y){tt=f.get(Pt),tt===void 0&&(tt=[],f.set(Pt,tt));const jt=Y.textures;if(tt.length!==jt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let Gt=0,Se=jt.length;Gt<Se;Gt++)tt[Gt]=i.COLOR_ATTACHMENT0+Gt;tt.length=jt.length,wt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,wt=!0);wt&&i.drawBuffers(tt)}function Ot(Y){return x!==Y?(i.useProgram(Y),x=Y,!0):!1}const Te={[lr]:i.FUNC_ADD,[_m]:i.FUNC_SUBTRACT,[vm]:i.FUNC_REVERSE_SUBTRACT};Te[xm]=i.MIN,Te[ym]=i.MAX;const we={[Mm]:i.ZERO,[Sm]:i.ONE,[bm]:i.SRC_COLOR,[gd]:i.SRC_ALPHA,[Rm]:i.SRC_ALPHA_SATURATE,[Am]:i.DST_COLOR,[Tm]:i.DST_ALPHA,[wm]:i.ONE_MINUS_SRC_COLOR,[_d]:i.ONE_MINUS_SRC_ALPHA,[Cm]:i.ONE_MINUS_DST_COLOR,[Em]:i.ONE_MINUS_DST_ALPHA,[Pm]:i.CONSTANT_COLOR,[Lm]:i.ONE_MINUS_CONSTANT_COLOR,[Dm]:i.CONSTANT_ALPHA,[Im]:i.ONE_MINUS_CONSTANT_ALPHA};function B(Y,Pt,tt,wt,jt,Gt,Se,un,Un,Ye){if(Y===Os){M===!0&&(ue(i.BLEND),M=!1);return}if(M===!1&&(Bt(i.BLEND),M=!0),Y!==gm){if(Y!==g||Ye!==b){if((p!==lr||E!==lr)&&(i.blendEquation(i.FUNC_ADD),p=lr,E=lr),Ye)switch(Y){case no:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFunc(i.ONE,i.ONE);break;case Ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case no:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ko:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}A=null,C=null,U=null,k=null,N.set(0,0,0),R=0,g=Y,b=Ye}return}jt=jt||Pt,Gt=Gt||tt,Se=Se||wt,(Pt!==p||jt!==E)&&(i.blendEquationSeparate(Te[Pt],Te[jt]),p=Pt,E=jt),(tt!==A||wt!==C||Gt!==U||Se!==k)&&(i.blendFuncSeparate(we[tt],we[wt],we[Gt],we[Se]),A=tt,C=wt,U=Gt,k=Se),(un.equals(N)===!1||Un!==R)&&(i.blendColor(un.r,un.g,un.b,Un),N.copy(un),R=Un),g=Y,b=!1}function cn(Y,Pt){Y.side===Kn?ue(i.CULL_FACE):Bt(i.CULL_FACE);let tt=Y.side===jn;Pt&&(tt=!tt),St(tt),Y.blending===no&&Y.transparent===!1?B(Os):B(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);const wt=Y.stencilWrite;l.setTest(wt),wt&&(l.setMask(Y.stencilWriteMask),l.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),l.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Ft(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Bt(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(Y){T!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),T=Y)}function At(Y){Y!==pm?(Bt(i.CULL_FACE),Y!==F&&(Y===Cu?i.cullFace(i.BACK):Y===mm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),F=Y}function mt(Y){Y!==Q&&(ht&&i.lineWidth(Y),Q=Y)}function Ft(Y,Pt,tt){Y?(Bt(i.POLYGON_OFFSET_FILL),(et!==Pt||ct!==tt)&&(i.polygonOffset(Pt,tt),et=Pt,ct=tt)):ue(i.POLYGON_OFFSET_FILL)}function gt(Y){Y?Bt(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)}function I(Y){Y===void 0&&(Y=i.TEXTURE0+lt-1),zt!==Y&&(i.activeTexture(Y),zt=Y)}function _(Y,Pt,tt){tt===void 0&&(zt===null?tt=i.TEXTURE0+lt-1:tt=zt);let wt=$t[tt];wt===void 0&&(wt={type:void 0,texture:void 0},$t[tt]=wt),(wt.type!==Y||wt.texture!==Pt)&&(zt!==tt&&(i.activeTexture(tt),zt=tt),i.bindTexture(Y,Pt||qt[Y]),wt.type=Y,wt.texture=Pt)}function a(){const Y=$t[zt];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function w(){try{i.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function S(){try{i.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function D(){try{i.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function V(){try{i.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function it(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ct(){try{i.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function nt(){try{i.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pt(){try{i.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ht(){try{i.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Kt(Y){Ve.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),Ve.copy(Y))}function Tt(Y){xt.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),xt.copy(Y))}function oe(Y,Pt){let tt=d.get(Pt);tt===void 0&&(tt=new WeakMap,d.set(Pt,tt));let wt=tt.get(Y);wt===void 0&&(wt=i.getUniformBlockIndex(Pt,Y.name),tt.set(Y,wt))}function ge(Y,Pt){const wt=d.get(Pt).get(Y);c.get(Pt)!==wt&&(i.uniformBlockBinding(Pt,wt,Y.__bindingPointIndex),c.set(Pt,wt))}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},zt=null,$t={},u={},f=new WeakMap,m=[],x=null,M=!1,g=null,p=null,A=null,C=null,E=null,U=null,k=null,N=new se(0,0,0),R=0,b=!1,T=null,F=null,Q=null,et=null,ct=null,Ve.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:Bt,disable:ue,bindFramebuffer:Jt,drawBuffers:te,useProgram:Ot,setBlending:B,setMaterial:cn,setFlipSided:St,setCullFace:At,setLineWidth:mt,setPolygonOffset:Ft,setScissorTest:gt,activeTexture:I,bindTexture:_,unbindTexture:a,compressedTexImage2D:w,compressedTexImage3D:S,texImage2D:pt,texImage3D:Ht,updateUBOMapping:oe,uniformBlockBinding:ge,texStorage2D:Ct,texStorage3D:nt,texSubImage2D:D,texSubImage3D:V,compressedTexSubImage2D:X,compressedTexSubImage3D:it,scissor:Kt,viewport:Tt,reset:Ue}}function py(i,t,e,n,s,r,o){const l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new ft,h=new WeakMap;let u;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,_){return m?new OffscreenCanvas(I,_):oa("canvas")}function M(I,_,a){let w=1;const S=gt(I);if((S.width>a||S.height>a)&&(w=a/Math.max(S.width,S.height)),w<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const D=Math.floor(w*S.width),V=Math.floor(w*S.height);u===void 0&&(u=x(D,V));const X=_?x(D,V):u;return X.width=D,X.height=V,X.getContext("2d").drawImage(I,0,0,D,V),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+S.width+"x"+S.height+") to ("+D+"x"+V+")."),X}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+S.width+"x"+S.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){i.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(I,_,a,w,S=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let D=_;if(_===i.RED&&(a===i.FLOAT&&(D=i.R32F),a===i.HALF_FLOAT&&(D=i.R16F),a===i.UNSIGNED_BYTE&&(D=i.R8)),_===i.RED_INTEGER&&(a===i.UNSIGNED_BYTE&&(D=i.R8UI),a===i.UNSIGNED_SHORT&&(D=i.R16UI),a===i.UNSIGNED_INT&&(D=i.R32UI),a===i.BYTE&&(D=i.R8I),a===i.SHORT&&(D=i.R16I),a===i.INT&&(D=i.R32I)),_===i.RG&&(a===i.FLOAT&&(D=i.RG32F),a===i.HALF_FLOAT&&(D=i.RG16F),a===i.UNSIGNED_BYTE&&(D=i.RG8)),_===i.RG_INTEGER&&(a===i.UNSIGNED_BYTE&&(D=i.RG8UI),a===i.UNSIGNED_SHORT&&(D=i.RG16UI),a===i.UNSIGNED_INT&&(D=i.RG32UI),a===i.BYTE&&(D=i.RG8I),a===i.SHORT&&(D=i.RG16I),a===i.INT&&(D=i.RG32I)),_===i.RGB_INTEGER&&(a===i.UNSIGNED_BYTE&&(D=i.RGB8UI),a===i.UNSIGNED_SHORT&&(D=i.RGB16UI),a===i.UNSIGNED_INT&&(D=i.RGB32UI),a===i.BYTE&&(D=i.RGB8I),a===i.SHORT&&(D=i.RGB16I),a===i.INT&&(D=i.RGB32I)),_===i.RGBA_INTEGER&&(a===i.UNSIGNED_BYTE&&(D=i.RGBA8UI),a===i.UNSIGNED_SHORT&&(D=i.RGBA16UI),a===i.UNSIGNED_INT&&(D=i.RGBA32UI),a===i.BYTE&&(D=i.RGBA8I),a===i.SHORT&&(D=i.RGBA16I),a===i.INT&&(D=i.RGBA32I)),_===i.RGB&&a===i.UNSIGNED_INT_5_9_9_9_REV&&(D=i.RGB9_E5),_===i.RGBA){const V=S?Cl:$e.getTransfer(w);a===i.FLOAT&&(D=i.RGBA32F),a===i.HALF_FLOAT&&(D=i.RGBA16F),a===i.UNSIGNED_BYTE&&(D=V===rn?i.SRGB8_ALPHA8:i.RGBA8),a===i.UNSIGNED_SHORT_4_4_4_4&&(D=i.RGBA4),a===i.UNSIGNED_SHORT_5_5_5_1&&(D=i.RGB5_A1)}return(D===i.R16F||D===i.R32F||D===i.RG16F||D===i.RG32F||D===i.RGBA16F||D===i.RGBA32F)&&t.get("EXT_color_buffer_float"),D}function E(I,_){let a;return I?_===null||_===br||_===na?a=i.DEPTH24_STENCIL8:_===us?a=i.DEPTH32F_STENCIL8:_===ea&&(a=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===br||_===na?a=i.DEPTH_COMPONENT24:_===us?a=i.DEPTH_COMPONENT32F:_===ea&&(a=i.DEPTH_COMPONENT16),a}function U(I,_){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Gi&&I.minFilter!==Gn?Math.log2(Math.max(_.width,_.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?_.mipmaps.length:1}function k(I){const _=I.target;_.removeEventListener("dispose",k),R(_),_.isVideoTexture&&h.delete(_)}function N(I){const _=I.target;_.removeEventListener("dispose",N),T(_)}function R(I){const _=n.get(I);if(_.__webglInit===void 0)return;const a=I.source,w=f.get(a);if(w){const S=w[_.__cacheKey];S.usedTimes--,S.usedTimes===0&&b(I),Object.keys(w).length===0&&f.delete(a)}n.remove(I)}function b(I){const _=n.get(I);i.deleteTexture(_.__webglTexture);const a=I.source,w=f.get(a);delete w[_.__cacheKey],o.memory.textures--}function T(I){const _=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let w=0;w<6;w++){if(Array.isArray(_.__webglFramebuffer[w]))for(let S=0;S<_.__webglFramebuffer[w].length;S++)i.deleteFramebuffer(_.__webglFramebuffer[w][S]);else i.deleteFramebuffer(_.__webglFramebuffer[w]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[w])}else{if(Array.isArray(_.__webglFramebuffer))for(let w=0;w<_.__webglFramebuffer.length;w++)i.deleteFramebuffer(_.__webglFramebuffer[w]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let w=0;w<_.__webglColorRenderbuffer.length;w++)_.__webglColorRenderbuffer[w]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[w]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const a=I.textures;for(let w=0,S=a.length;w<S;w++){const D=n.get(a[w]);D.__webglTexture&&(i.deleteTexture(D.__webglTexture),o.memory.textures--),n.remove(a[w])}n.remove(I)}let F=0;function Q(){F=0}function et(){const I=F;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),F+=1,I}function ct(I){const _=[];return _.push(I.wrapS),_.push(I.wrapT),_.push(I.wrapR||0),_.push(I.magFilter),_.push(I.minFilter),_.push(I.anisotropy),_.push(I.internalFormat),_.push(I.format),_.push(I.type),_.push(I.generateMipmaps),_.push(I.premultiplyAlpha),_.push(I.flipY),_.push(I.unpackAlignment),_.push(I.colorSpace),_.join()}function lt(I,_){const a=n.get(I);if(I.isVideoTexture&&mt(I),I.isRenderTargetTexture===!1&&I.version>0&&a.__version!==I.version){const w=I.image;if(w===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(w.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xt(a,I,_);return}}e.bindTexture(i.TEXTURE_2D,a.__webglTexture,i.TEXTURE0+_)}function ht(I,_){const a=n.get(I);if(I.version>0&&a.__version!==I.version){xt(a,I,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,a.__webglTexture,i.TEXTURE0+_)}function yt(I,_){const a=n.get(I);if(I.version>0&&a.__version!==I.version){xt(a,I,_);return}e.bindTexture(i.TEXTURE_3D,a.__webglTexture,i.TEXTURE0+_)}function dt(I,_){const a=n.get(I);if(I.version>0&&a.__version!==I.version){Lt(a,I,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,a.__webglTexture,i.TEXTURE0+_)}const zt={[xs]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[Ad]:i.MIRRORED_REPEAT},$t={[Gi]:i.NEAREST,[Gm]:i.NEAREST_MIPMAP_NEAREST,[Da]:i.NEAREST_MIPMAP_LINEAR,[Gn]:i.LINEAR,[hc]:i.LINEAR_MIPMAP_NEAREST,[pr]:i.LINEAR_MIPMAP_LINEAR},ne={[qm]:i.NEVER,[Jm]:i.ALWAYS,[Ym]:i.LESS,[w0]:i.LEQUAL,[Zm]:i.EQUAL,[jm]:i.GEQUAL,[$m]:i.GREATER,[Km]:i.NOTEQUAL};function Me(I,_){if(_.type===us&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===Gn||_.magFilter===hc||_.magFilter===Da||_.magFilter===pr||_.minFilter===Gn||_.minFilter===hc||_.minFilter===Da||_.minFilter===pr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,zt[_.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,zt[_.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,zt[_.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,$t[_.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,$t[_.minFilter]),_.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ne[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Gi||_.minFilter!==Da&&_.minFilter!==pr||_.type===us&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const a=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Ve(I,_){let a=!1;I.__webglInit===void 0&&(I.__webglInit=!0,_.addEventListener("dispose",k));const w=_.source;let S=f.get(w);S===void 0&&(S={},f.set(w,S));const D=ct(_);if(D!==I.__cacheKey){S[D]===void 0&&(S[D]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,a=!0),S[D].usedTimes++;const V=S[I.__cacheKey];V!==void 0&&(S[I.__cacheKey].usedTimes--,V.usedTimes===0&&b(_)),I.__cacheKey=D,I.__webglTexture=S[D].texture}return a}function xt(I,_,a){let w=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(w=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(w=i.TEXTURE_3D);const S=Ve(I,_),D=_.source;e.bindTexture(w,I.__webglTexture,i.TEXTURE0+a);const V=n.get(D);if(D.version!==V.__version||S===!0){e.activeTexture(i.TEXTURE0+a);const X=$e.getPrimaries($e.workingColorSpace),it=_.colorSpace===Us?null:$e.getPrimaries(_.colorSpace),Ct=_.colorSpace===Us||X===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let nt=M(_.image,!1,s.maxTextureSize);nt=Ft(_,nt);const pt=r.convert(_.format,_.colorSpace),Ht=r.convert(_.type);let Kt=C(_.internalFormat,pt,Ht,_.colorSpace,_.isVideoTexture);Me(w,_);let Tt;const oe=_.mipmaps,ge=_.isVideoTexture!==!0,Ue=V.__version===void 0||S===!0,Y=D.dataReady,Pt=U(_,nt);if(_.isDepthTexture)Kt=E(_.format===sa,_.type),Ue&&(ge?e.texStorage2D(i.TEXTURE_2D,1,Kt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Kt,nt.width,nt.height,0,pt,Ht,null));else if(_.isDataTexture)if(oe.length>0){ge&&Ue&&e.texStorage2D(i.TEXTURE_2D,Pt,Kt,oe[0].width,oe[0].height);for(let tt=0,wt=oe.length;tt<wt;tt++)Tt=oe[tt],ge?Y&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Tt.width,Tt.height,pt,Ht,Tt.data):e.texImage2D(i.TEXTURE_2D,tt,Kt,Tt.width,Tt.height,0,pt,Ht,Tt.data);_.generateMipmaps=!1}else ge?(Ue&&e.texStorage2D(i.TEXTURE_2D,Pt,Kt,nt.width,nt.height),Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,pt,Ht,nt.data)):e.texImage2D(i.TEXTURE_2D,0,Kt,nt.width,nt.height,0,pt,Ht,nt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){ge&&Ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,Kt,oe[0].width,oe[0].height,nt.depth);for(let tt=0,wt=oe.length;tt<wt;tt++)if(Tt=oe[tt],_.format!==Oi)if(pt!==null)if(ge){if(Y)if(_.layerUpdates.size>0){const jt=gf(Tt.width,Tt.height,_.format,_.type);for(const Gt of _.layerUpdates){const Se=Tt.data.subarray(Gt*jt/Tt.data.BYTES_PER_ELEMENT,(Gt+1)*jt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,Gt,Tt.width,Tt.height,1,pt,Se)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,Tt.width,Tt.height,nt.depth,pt,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,Kt,Tt.width,Tt.height,nt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Y&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,Tt.width,Tt.height,nt.depth,pt,Ht,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,Kt,Tt.width,Tt.height,nt.depth,0,pt,Ht,Tt.data)}else{ge&&Ue&&e.texStorage2D(i.TEXTURE_2D,Pt,Kt,oe[0].width,oe[0].height);for(let tt=0,wt=oe.length;tt<wt;tt++)Tt=oe[tt],_.format!==Oi?pt!==null?ge?Y&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,Tt.width,Tt.height,pt,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,Kt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Y&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Tt.width,Tt.height,pt,Ht,Tt.data):e.texImage2D(i.TEXTURE_2D,tt,Kt,Tt.width,Tt.height,0,pt,Ht,Tt.data)}else if(_.isDataArrayTexture)if(ge){if(Ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,Kt,nt.width,nt.height,nt.depth),Y)if(_.layerUpdates.size>0){const tt=gf(nt.width,nt.height,_.format,_.type);for(const wt of _.layerUpdates){const jt=nt.data.subarray(wt*tt/nt.data.BYTES_PER_ELEMENT,(wt+1)*tt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,wt,nt.width,nt.height,1,pt,Ht,jt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,pt,Ht,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Kt,nt.width,nt.height,nt.depth,0,pt,Ht,nt.data);else if(_.isData3DTexture)ge?(Ue&&e.texStorage3D(i.TEXTURE_3D,Pt,Kt,nt.width,nt.height,nt.depth),Y&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,pt,Ht,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Kt,nt.width,nt.height,nt.depth,0,pt,Ht,nt.data);else if(_.isFramebufferTexture){if(Ue)if(ge)e.texStorage2D(i.TEXTURE_2D,Pt,Kt,nt.width,nt.height);else{let tt=nt.width,wt=nt.height;for(let jt=0;jt<Pt;jt++)e.texImage2D(i.TEXTURE_2D,jt,Kt,tt,wt,0,pt,Ht,null),tt>>=1,wt>>=1}}else if(oe.length>0){if(ge&&Ue){const tt=gt(oe[0]);e.texStorage2D(i.TEXTURE_2D,Pt,Kt,tt.width,tt.height)}for(let tt=0,wt=oe.length;tt<wt;tt++)Tt=oe[tt],ge?Y&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,pt,Ht,Tt):e.texImage2D(i.TEXTURE_2D,tt,Kt,pt,Ht,Tt);_.generateMipmaps=!1}else if(ge){if(Ue){const tt=gt(nt);e.texStorage2D(i.TEXTURE_2D,Pt,Kt,tt.width,tt.height)}Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Ht,nt)}else e.texImage2D(i.TEXTURE_2D,0,Kt,pt,Ht,nt);g(_)&&p(w),V.__version=D.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function Lt(I,_,a){if(_.image.length!==6)return;const w=Ve(I,_),S=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+a);const D=n.get(S);if(S.version!==D.__version||w===!0){e.activeTexture(i.TEXTURE0+a);const V=$e.getPrimaries($e.workingColorSpace),X=_.colorSpace===Us?null:$e.getPrimaries(_.colorSpace),it=_.colorSpace===Us||V===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);const Ct=_.isCompressedTexture||_.image[0].isCompressedTexture,nt=_.image[0]&&_.image[0].isDataTexture,pt=[];for(let wt=0;wt<6;wt++)!Ct&&!nt?pt[wt]=M(_.image[wt],!0,s.maxCubemapSize):pt[wt]=nt?_.image[wt].image:_.image[wt],pt[wt]=Ft(_,pt[wt]);const Ht=pt[0],Kt=r.convert(_.format,_.colorSpace),Tt=r.convert(_.type),oe=C(_.internalFormat,Kt,Tt,_.colorSpace),ge=_.isVideoTexture!==!0,Ue=D.__version===void 0||w===!0,Y=S.dataReady;let Pt=U(_,Ht);Me(i.TEXTURE_CUBE_MAP,_);let tt;if(Ct){ge&&Ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,oe,Ht.width,Ht.height);for(let wt=0;wt<6;wt++){tt=pt[wt].mipmaps;for(let jt=0;jt<tt.length;jt++){const Gt=tt[jt];_.format!==Oi?Kt!==null?ge?Y&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,jt,0,0,Gt.width,Gt.height,Kt,Gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,jt,oe,Gt.width,Gt.height,0,Gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,jt,0,0,Gt.width,Gt.height,Kt,Tt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,jt,oe,Gt.width,Gt.height,0,Kt,Tt,Gt.data)}}}else{if(tt=_.mipmaps,ge&&Ue){tt.length>0&&Pt++;const wt=gt(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,oe,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(nt){ge?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,pt[wt].width,pt[wt].height,Kt,Tt,pt[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,oe,pt[wt].width,pt[wt].height,0,Kt,Tt,pt[wt].data);for(let jt=0;jt<tt.length;jt++){const Se=tt[jt].image[wt].image;ge?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,jt+1,0,0,Se.width,Se.height,Kt,Tt,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,jt+1,oe,Se.width,Se.height,0,Kt,Tt,Se.data)}}else{ge?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,Kt,Tt,pt[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,oe,Kt,Tt,pt[wt]);for(let jt=0;jt<tt.length;jt++){const Gt=tt[jt];ge?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,jt+1,0,0,Kt,Tt,Gt.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,jt+1,oe,Kt,Tt,Gt.image[wt])}}}g(_)&&p(i.TEXTURE_CUBE_MAP),D.__version=S.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function qt(I,_,a,w,S,D){const V=r.convert(a.format,a.colorSpace),X=r.convert(a.type),it=C(a.internalFormat,V,X,a.colorSpace),Ct=n.get(_),nt=n.get(a);if(nt.__renderTarget=_,!Ct.__hasExternalTextures){const pt=Math.max(1,_.width>>D),Ht=Math.max(1,_.height>>D);S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY?e.texImage3D(S,D,it,pt,Ht,_.depth,0,V,X,null):e.texImage2D(S,D,it,pt,Ht,0,V,X,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),At(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,w,S,nt.__webglTexture,0,St(_)):(S===i.TEXTURE_2D||S>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&S<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,w,S,nt.__webglTexture,D),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(I,_,a){if(i.bindRenderbuffer(i.RENDERBUFFER,I),_.depthBuffer){const w=_.depthTexture,S=w&&w.isDepthTexture?w.type:null,D=E(_.stencilBuffer,S),V=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=St(_);At(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X,D,_.width,_.height):a?i.renderbufferStorageMultisample(i.RENDERBUFFER,X,D,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,D,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,I)}else{const w=_.textures;for(let S=0;S<w.length;S++){const D=w[S],V=r.convert(D.format,D.colorSpace),X=r.convert(D.type),it=C(D.internalFormat,V,X,D.colorSpace),Ct=St(_);a&&At(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,it,_.width,_.height):At(_)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,it,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,it,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(I,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const w=n.get(_.depthTexture);w.__renderTarget=_,(!w.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),lt(_.depthTexture,0);const S=w.__webglTexture,D=St(_);if(_.depthTexture.format===ia)At(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,S,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,S,0);else if(_.depthTexture.format===sa)At(_)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,S,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,S,0);else throw new Error("Unknown depthTexture format")}function Jt(I){const _=n.get(I),a=I.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==I.depthTexture){const w=I.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),w){const S=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,w.removeEventListener("dispose",S)};w.addEventListener("dispose",S),_.__depthDisposeCallback=S}_.__boundDepthTexture=w}if(I.depthTexture&&!_.__autoAllocateDepthBuffer){if(a)throw new Error("target.depthTexture not supported in Cube render targets");ue(_.__webglFramebuffer,I)}else if(a){_.__webglDepthbuffer=[];for(let w=0;w<6;w++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[w]),_.__webglDepthbuffer[w]===void 0)_.__webglDepthbuffer[w]=i.createRenderbuffer(),Bt(_.__webglDepthbuffer[w],I,!1);else{const S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=_.__webglDepthbuffer[w];i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,S,i.RENDERBUFFER,D)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Bt(_.__webglDepthbuffer,I,!1);else{const w=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,S=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,S),i.framebufferRenderbuffer(i.FRAMEBUFFER,w,i.RENDERBUFFER,S)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function te(I,_,a){const w=n.get(I);_!==void 0&&qt(w.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),a!==void 0&&Jt(I)}function Ot(I){const _=I.texture,a=n.get(I),w=n.get(_);I.addEventListener("dispose",N);const S=I.textures,D=I.isWebGLCubeRenderTarget===!0,V=S.length>1;if(V||(w.__webglTexture===void 0&&(w.__webglTexture=i.createTexture()),w.__version=_.version,o.memory.textures++),D){a.__webglFramebuffer=[];for(let X=0;X<6;X++)if(_.mipmaps&&_.mipmaps.length>0){a.__webglFramebuffer[X]=[];for(let it=0;it<_.mipmaps.length;it++)a.__webglFramebuffer[X][it]=i.createFramebuffer()}else a.__webglFramebuffer[X]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){a.__webglFramebuffer=[];for(let X=0;X<_.mipmaps.length;X++)a.__webglFramebuffer[X]=i.createFramebuffer()}else a.__webglFramebuffer=i.createFramebuffer();if(V)for(let X=0,it=S.length;X<it;X++){const Ct=n.get(S[X]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&At(I)===!1){a.__webglMultisampledFramebuffer=i.createFramebuffer(),a.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let X=0;X<S.length;X++){const it=S[X];a.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,a.__webglColorRenderbuffer[X]);const Ct=r.convert(it.format,it.colorSpace),nt=r.convert(it.type),pt=C(it.internalFormat,Ct,nt,it.colorSpace,I.isXRRenderTarget===!0),Ht=St(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,pt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,a.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(a.__webglDepthRenderbuffer=i.createRenderbuffer(),Bt(a.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(D){e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture),Me(i.TEXTURE_CUBE_MAP,_);for(let X=0;X<6;X++)if(_.mipmaps&&_.mipmaps.length>0)for(let it=0;it<_.mipmaps.length;it++)qt(a.__webglFramebuffer[X][it],I,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,it);else qt(a.__webglFramebuffer[X],I,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);g(_)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(V){for(let X=0,it=S.length;X<it;X++){const Ct=S[X],nt=n.get(Ct);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),Me(i.TEXTURE_2D,Ct),qt(a.__webglFramebuffer,I,Ct,i.COLOR_ATTACHMENT0+X,i.TEXTURE_2D,0),g(Ct)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let X=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(X=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,w.__webglTexture),Me(X,_),_.mipmaps&&_.mipmaps.length>0)for(let it=0;it<_.mipmaps.length;it++)qt(a.__webglFramebuffer[it],I,_,i.COLOR_ATTACHMENT0,X,it);else qt(a.__webglFramebuffer,I,_,i.COLOR_ATTACHMENT0,X,0);g(_)&&p(X),e.unbindTexture()}I.depthBuffer&&Jt(I)}function Te(I){const _=I.textures;for(let a=0,w=_.length;a<w;a++){const S=_[a];if(g(S)){const D=A(I),V=n.get(S).__webglTexture;e.bindTexture(D,V),p(D),e.unbindTexture()}}}const we=[],B=[];function cn(I){if(I.samples>0){if(At(I)===!1){const _=I.textures,a=I.width,w=I.height;let S=i.COLOR_BUFFER_BIT;const D=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=n.get(I),X=_.length>1;if(X)for(let it=0;it<_.length;it++)e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,V.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglFramebuffer);for(let it=0;it<_.length;it++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(S|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(S|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,V.__webglColorRenderbuffer[it]);const Ct=n.get(_[it]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ct,0)}i.blitFramebuffer(0,0,a,w,0,0,a,w,S,i.NEAREST),c===!0&&(we.length=0,B.length=0,we.push(i.COLOR_ATTACHMENT0+it),I.depthBuffer&&I.resolveDepthBuffer===!1&&(we.push(D),B.push(D),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,we))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let it=0;it<_.length;it++){e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,V.__webglColorRenderbuffer[it]);const Ct=n.get(_[it]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,V.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,Ct,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,V.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&c){const _=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function St(I){return Math.min(s.maxSamples,I.samples)}function At(I){const _=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function mt(I){const _=o.render.frame;h.get(I)!==_&&(h.set(I,_),I.update())}function Ft(I,_){const a=I.colorSpace,w=I.format,S=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||a!==fo&&a!==Us&&($e.getTransfer(a)===rn?(w!==Oi||S!==ys)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",a)),_}function gt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(d.width=I.naturalWidth||I.width,d.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(d.width=I.displayWidth,d.height=I.displayHeight):(d.width=I.width,d.height=I.height),d}this.allocateTextureUnit=et,this.resetTextureUnits=Q,this.setTexture2D=lt,this.setTexture2DArray=ht,this.setTexture3D=yt,this.setTextureCube=dt,this.rebindTextures=te,this.setupRenderTarget=Ot,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=cn,this.setupDepthRenderbuffer=Jt,this.setupFrameBufferTexture=qt,this.useMultisampledRTT=At}function my(i,t){function e(n,s=Us){let r;const o=$e.getTransfer(s);if(n===ys)return i.UNSIGNED_BYTE;if(n===_h)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===m0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===f0)return i.BYTE;if(n===p0)return i.SHORT;if(n===ea)return i.UNSIGNED_SHORT;if(n===gh)return i.INT;if(n===br)return i.UNSIGNED_INT;if(n===us)return i.FLOAT;if(n===pa)return i.HALF_FLOAT;if(n===g0)return i.ALPHA;if(n===_0)return i.RGB;if(n===Oi)return i.RGBA;if(n===v0)return i.LUMINANCE;if(n===x0)return i.LUMINANCE_ALPHA;if(n===ia)return i.DEPTH_COMPONENT;if(n===sa)return i.DEPTH_STENCIL;if(n===y0)return i.RED;if(n===xh)return i.RED_INTEGER;if(n===M0)return i.RG;if(n===yh)return i.RG_INTEGER;if(n===Mh)return i.RGBA_INTEGER;if(n===vl||n===xl||n===yl||n===Ml)if(o===rn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===vl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ml)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===vl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ml)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cd||n===Rd||n===Pd||n===Ld)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cd)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rd)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pd)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ld)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dd||n===Id||n===kd)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dd||n===Id)return o===rn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kd)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ud||n===Nd||n===Fd||n===zd||n===Od||n===Bd||n===Hd||n===Gd||n===Vd||n===Wd||n===Xd||n===qd||n===Yd||n===Zd)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ud)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nd)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Fd)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zd)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Od)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bd)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Hd)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Gd)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vd)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wd)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xd)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===qd)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yd)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zd)return o===rn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sl||n===$d||n===Kd)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sl)return o===rn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$d)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Kd)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===S0||n===jd||n===Jd||n===Qd)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===jd)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Jd)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qd)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===na?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const gy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_y=`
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

}`;class vy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Jn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Vs({vertexShader:gy,fragmentShader:_y,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new st(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xy extends xo{constructor(t,e){super();const n=this;let s=null,r=1,o=null,l="local-floor",c=1,d=null,h=null,u=null,f=null,m=null,x=null;const M=new vy,g=e.getContextAttributes();let p=null,A=null;const C=[],E=[],U=new ft;let k=null;const N=new mi;N.viewport=new an;const R=new mi;R.viewport=new an;const b=[N,R],T=new O1;let F=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(xt){let Lt=C[xt];return Lt===void 0&&(Lt=new Lc,C[xt]=Lt),Lt.getTargetRaySpace()},this.getControllerGrip=function(xt){let Lt=C[xt];return Lt===void 0&&(Lt=new Lc,C[xt]=Lt),Lt.getGripSpace()},this.getHand=function(xt){let Lt=C[xt];return Lt===void 0&&(Lt=new Lc,C[xt]=Lt),Lt.getHandSpace()};function et(xt){const Lt=E.indexOf(xt.inputSource);if(Lt===-1)return;const qt=C[Lt];qt!==void 0&&(qt.update(xt.inputSource,xt.frame,d||o),qt.dispatchEvent({type:xt.type,data:xt.inputSource}))}function ct(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",ct),s.removeEventListener("inputsourceschange",lt);for(let xt=0;xt<C.length;xt++){const Lt=E[xt];Lt!==null&&(E[xt]=null,C[xt].disconnect(Lt))}F=null,Q=null,M.reset(),t.setRenderTarget(p),m=null,f=null,u=null,s=null,A=null,Ve.stop(),n.isPresenting=!1,t.setPixelRatio(k),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(xt){r=xt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(xt){l=xt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(xt){d=xt},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(xt){if(s=xt,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",ct),s.addEventListener("inputsourceschange",lt),g.xrCompatible!==!0&&await e.makeXRCompatible(),k=t.getPixelRatio(),t.getSize(U),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let qt=null,Bt=null,ue=null;g.depth&&(ue=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,qt=g.stencil?sa:ia,Bt=g.stencil?na:br);const Jt={colorFormat:e.RGBA8,depthFormat:ue,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Jt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),A=new wr(f.textureWidth,f.textureHeight,{format:Oi,type:ys,depthTexture:new U0(f.textureWidth,f.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,qt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const qt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,qt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),A=new wr(m.framebufferWidth,m.framebufferHeight,{format:Oi,type:ys,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(c),d=null,o=await s.requestReferenceSpace(l),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function lt(xt){for(let Lt=0;Lt<xt.removed.length;Lt++){const qt=xt.removed[Lt],Bt=E.indexOf(qt);Bt>=0&&(E[Bt]=null,C[Bt].disconnect(qt))}for(let Lt=0;Lt<xt.added.length;Lt++){const qt=xt.added[Lt];let Bt=E.indexOf(qt);if(Bt===-1){for(let Jt=0;Jt<C.length;Jt++)if(Jt>=E.length){E.push(qt),Bt=Jt;break}else if(E[Jt]===null){E[Jt]=qt,Bt=Jt;break}if(Bt===-1)break}const ue=C[Bt];ue&&ue.connect(qt)}}const ht=new O,yt=new O;function dt(xt,Lt,qt){ht.setFromMatrixPosition(Lt.matrixWorld),yt.setFromMatrixPosition(qt.matrixWorld);const Bt=ht.distanceTo(yt),ue=Lt.projectionMatrix.elements,Jt=qt.projectionMatrix.elements,te=ue[14]/(ue[10]-1),Ot=ue[14]/(ue[10]+1),Te=(ue[9]+1)/ue[5],we=(ue[9]-1)/ue[5],B=(ue[8]-1)/ue[0],cn=(Jt[8]+1)/Jt[0],St=te*B,At=te*cn,mt=Bt/(-B+cn),Ft=mt*-B;if(Lt.matrixWorld.decompose(xt.position,xt.quaternion,xt.scale),xt.translateX(Ft),xt.translateZ(mt),xt.matrixWorld.compose(xt.position,xt.quaternion,xt.scale),xt.matrixWorldInverse.copy(xt.matrixWorld).invert(),ue[10]===-1)xt.projectionMatrix.copy(Lt.projectionMatrix),xt.projectionMatrixInverse.copy(Lt.projectionMatrixInverse);else{const gt=te+mt,I=Ot+mt,_=St-Ft,a=At+(Bt-Ft),w=Te*Ot/I*gt,S=we*Ot/I*gt;xt.projectionMatrix.makePerspective(_,a,w,S,gt,I),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert()}}function zt(xt,Lt){Lt===null?xt.matrixWorld.copy(xt.matrix):xt.matrixWorld.multiplyMatrices(Lt.matrixWorld,xt.matrix),xt.matrixWorldInverse.copy(xt.matrixWorld).invert()}this.updateCamera=function(xt){if(s===null)return;let Lt=xt.near,qt=xt.far;M.texture!==null&&(M.depthNear>0&&(Lt=M.depthNear),M.depthFar>0&&(qt=M.depthFar)),T.near=R.near=N.near=Lt,T.far=R.far=N.far=qt,(F!==T.near||Q!==T.far)&&(s.updateRenderState({depthNear:T.near,depthFar:T.far}),F=T.near,Q=T.far),N.layers.mask=xt.layers.mask|2,R.layers.mask=xt.layers.mask|4,T.layers.mask=N.layers.mask|R.layers.mask;const Bt=xt.parent,ue=T.cameras;zt(T,Bt);for(let Jt=0;Jt<ue.length;Jt++)zt(ue[Jt],Bt);ue.length===2?dt(T,N,R):T.projectionMatrix.copy(N.projectionMatrix),$t(xt,T,Bt)};function $t(xt,Lt,qt){qt===null?xt.matrix.copy(Lt.matrixWorld):(xt.matrix.copy(qt.matrixWorld),xt.matrix.invert(),xt.matrix.multiply(Lt.matrixWorld)),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.updateMatrixWorld(!0),xt.projectionMatrix.copy(Lt.projectionMatrix),xt.projectionMatrixInverse.copy(Lt.projectionMatrixInverse),xt.isPerspectiveCamera&&(xt.fov=ra*2*Math.atan(1/xt.projectionMatrix.elements[5]),xt.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(xt){c=xt,f!==null&&(f.fixedFoveation=xt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=xt)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(T)};let ne=null;function Me(xt,Lt){if(h=Lt.getViewerPose(d||o),x=Lt,h!==null){const qt=h.views;m!==null&&(t.setRenderTargetFramebuffer(A,m.framebuffer),t.setRenderTarget(A));let Bt=!1;qt.length!==T.cameras.length&&(T.cameras.length=0,Bt=!0);for(let te=0;te<qt.length;te++){const Ot=qt[te];let Te=null;if(m!==null)Te=m.getViewport(Ot);else{const B=u.getViewSubImage(f,Ot);Te=B.viewport,te===0&&(t.setRenderTargetTextures(A,B.colorTexture,B.depthStencilTexture),t.setRenderTarget(A))}let we=b[te];we===void 0&&(we=new mi,we.layers.enable(te),we.viewport=new an,b[te]=we),we.matrix.fromArray(Ot.transform.matrix),we.matrix.decompose(we.position,we.quaternion,we.scale),we.projectionMatrix.fromArray(Ot.projectionMatrix),we.projectionMatrixInverse.copy(we.projectionMatrix).invert(),we.viewport.set(Te.x,Te.y,Te.width,Te.height),te===0&&(T.matrix.copy(we.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Bt===!0&&T.cameras.push(we)}const ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const te=u.getDepthInformation(qt[0]);te&&te.isValid&&te.texture&&M.init(t,te,s.renderState)}}for(let qt=0;qt<C.length;qt++){const Bt=E[qt],ue=C[qt];Bt!==null&&ue!==void 0&&ue.update(Bt,Lt,d||o)}ne&&ne(xt,Lt),Lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Lt}),x=null}const Ve=new q0;Ve.setAnimationLoop(Me),this.setAnimationLoop=function(xt){ne=xt},this.dispose=function(){}}}const sr=new Ji,yy=new ln;function My(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,P0(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,A,C,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,E)):p.isMeshMatcapMaterial?(r(g,p),x(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),M(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&l(g,p)):p.isPointsMaterial?c(g,p,A,C):p.isSpriteMaterial?d(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===jn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===jn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const A=t.get(p),C=A.envMap,E=A.envMapRotation;C&&(g.envMap.value=C,sr.copy(E),sr.x*=-1,sr.y*=-1,sr.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),g.envMapRotation.value.setFromMatrix4(yy.makeRotationFromEuler(sr)),g.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function l(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,A,C){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*A,g.scale.value=C*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,A){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function M(g,p){const A=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sy(i,t,e,n){let s={},r={},o=[];const l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(A,C){const E=C.program;n.uniformBlockBinding(A,E)}function d(A,C){let E=s[A.id];E===void 0&&(x(A),E=h(A),s[A.id]=E,A.addEventListener("dispose",g));const U=C.program;n.updateUBOMapping(A,U);const k=t.render.frame;r[A.id]!==k&&(f(A),r[A.id]=k)}function h(A){const C=u();A.__bindingPointIndex=C;const E=i.createBuffer(),U=A.__size,k=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,U,k),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,E),E}function u(){for(let A=0;A<l;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){const C=s[A.id],E=A.uniforms,U=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let k=0,N=E.length;k<N;k++){const R=Array.isArray(E[k])?E[k]:[E[k]];for(let b=0,T=R.length;b<T;b++){const F=R[b];if(m(F,k,b,U)===!0){const Q=F.__offset,et=Array.isArray(F.value)?F.value:[F.value];let ct=0;for(let lt=0;lt<et.length;lt++){const ht=et[lt],yt=M(ht);typeof ht=="number"||typeof ht=="boolean"?(F.__data[0]=ht,i.bufferSubData(i.UNIFORM_BUFFER,Q+ct,F.__data)):ht.isMatrix3?(F.__data[0]=ht.elements[0],F.__data[1]=ht.elements[1],F.__data[2]=ht.elements[2],F.__data[3]=0,F.__data[4]=ht.elements[3],F.__data[5]=ht.elements[4],F.__data[6]=ht.elements[5],F.__data[7]=0,F.__data[8]=ht.elements[6],F.__data[9]=ht.elements[7],F.__data[10]=ht.elements[8],F.__data[11]=0):(ht.toArray(F.__data,ct),ct+=yt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,Q,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(A,C,E,U){const k=A.value,N=C+"_"+E;if(U[N]===void 0)return typeof k=="number"||typeof k=="boolean"?U[N]=k:U[N]=k.clone(),!0;{const R=U[N];if(typeof k=="number"||typeof k=="boolean"){if(R!==k)return U[N]=k,!0}else if(R.equals(k)===!1)return R.copy(k),!0}return!1}function x(A){const C=A.uniforms;let E=0;const U=16;for(let N=0,R=C.length;N<R;N++){const b=Array.isArray(C[N])?C[N]:[C[N]];for(let T=0,F=b.length;T<F;T++){const Q=b[T],et=Array.isArray(Q.value)?Q.value:[Q.value];for(let ct=0,lt=et.length;ct<lt;ct++){const ht=et[ct],yt=M(ht),dt=E%U,zt=dt%yt.boundary,$t=dt+zt;E+=zt,$t!==0&&U-$t<yt.storage&&(E+=U-$t),Q.__data=new Float32Array(yt.storage/Float32Array.BYTES_PER_ELEMENT),Q.__offset=E,E+=yt.storage}}}const k=E%U;return k>0&&(E+=U-k),A.__size=E,A.__cache={},this}function M(A){const C={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(C.boundary=4,C.storage=4):A.isVector2?(C.boundary=8,C.storage=8):A.isVector3||A.isColor?(C.boundary=16,C.storage=12):A.isVector4?(C.boundary=16,C.storage=16):A.isMatrix3?(C.boundary=48,C.storage=48):A.isMatrix4?(C.boundary=64,C.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),C}function g(A){const C=A.target;C.removeEventListener("dispose",g);const E=o.indexOf(C.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function p(){for(const A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:c,update:d,dispose:p}}class by{constructor(t={}){const{canvas:e=mg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const x=new Uint32Array(4),M=new Int32Array(4);let g=null,p=null;const A=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let U=!1;this._outputColorSpace=nn;let k=0,N=0,R=null,b=-1,T=null;const F=new an,Q=new an;let et=null;const ct=new se(0);let lt=0,ht=e.width,yt=e.height,dt=1,zt=null,$t=null;const ne=new an(0,0,ht,yt),Me=new an(0,0,ht,yt);let Ve=!1;const xt=new Eh;let Lt=!1,qt=!1;const Bt=new ln,ue=new ln,Jt=new O,te=new an,Ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Te=!1;function we(){return R===null?dt:1}let B=n;function cn(P,K){return e.getContext(P,K)}try{const P={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${mh}`),e.addEventListener("webglcontextlost",wt,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),B===null){const K="webgl2";if(B=cn(K,P),B===null)throw cn(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let St,At,mt,Ft,gt,I,_,a,w,S,D,V,X,it,Ct,nt,pt,Ht,Kt,Tt,oe,ge,Ue,Y;function Pt(){St=new Iv(B),St.init(),ge=new my(B,St),At=new Ev(B,St,t,ge),mt=new fy(B,St),At.reverseDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),Ft=new Nv(B),gt=new ty,I=new py(B,St,mt,gt,At,ge,Ft),_=new Cv(E),a=new Dv(E),w=new G1(B),Ue=new wv(B,w),S=new kv(B,w,Ft,Ue),D=new zv(B,S,w,Ft),Kt=new Fv(B,At,I),nt=new Av(gt),V=new Qx(E,_,a,St,At,Ue,nt),X=new My(E,gt),it=new ny,Ct=new ly(St),Ht=new bv(E,_,a,mt,D,m,c),pt=new hy(E,D,At),Y=new Sy(B,Ft,At,mt),Tt=new Tv(B,St,Ft),oe=new Uv(B,St,Ft),Ft.programs=V.programs,E.capabilities=At,E.extensions=St,E.properties=gt,E.renderLists=it,E.shadowMap=pt,E.state=mt,E.info=Ft}Pt();const tt=new xy(E,B);this.xr=tt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const P=St.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=St.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(P){P!==void 0&&(dt=P,this.setSize(ht,yt,!1))},this.getSize=function(P){return P.set(ht,yt)},this.setSize=function(P,K,rt=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ht=P,yt=K,e.width=Math.floor(P*dt),e.height=Math.floor(K*dt),rt===!0&&(e.style.width=P+"px",e.style.height=K+"px"),this.setViewport(0,0,P,K)},this.getDrawingBufferSize=function(P){return P.set(ht*dt,yt*dt).floor()},this.setDrawingBufferSize=function(P,K,rt){ht=P,yt=K,dt=rt,e.width=Math.floor(P*rt),e.height=Math.floor(K*rt),this.setViewport(0,0,P,K)},this.getCurrentViewport=function(P){return P.copy(F)},this.getViewport=function(P){return P.copy(ne)},this.setViewport=function(P,K,rt,ot){P.isVector4?ne.set(P.x,P.y,P.z,P.w):ne.set(P,K,rt,ot),mt.viewport(F.copy(ne).multiplyScalar(dt).round())},this.getScissor=function(P){return P.copy(Me)},this.setScissor=function(P,K,rt,ot){P.isVector4?Me.set(P.x,P.y,P.z,P.w):Me.set(P,K,rt,ot),mt.scissor(Q.copy(Me).multiplyScalar(dt).round())},this.getScissorTest=function(){return Ve},this.setScissorTest=function(P){mt.setScissorTest(Ve=P)},this.setOpaqueSort=function(P){zt=P},this.setTransparentSort=function(P){$t=P},this.getClearColor=function(P){return P.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function(P=!0,K=!0,rt=!0){let ot=0;if(P){let j=!1;if(R!==null){const It=R.texture.format;j=It===Mh||It===yh||It===xh}if(j){const It=R.texture.type,Vt=It===ys||It===br||It===ea||It===na||It===_h||It===vh,Z=Ht.getClearColor(),ee=Ht.getClearAlpha(),me=Z.r,ae=Z.g,re=Z.b;Vt?(x[0]=me,x[1]=ae,x[2]=re,x[3]=ee,B.clearBufferuiv(B.COLOR,0,x)):(M[0]=me,M[1]=ae,M[2]=re,M[3]=ee,B.clearBufferiv(B.COLOR,0,M))}else ot|=B.COLOR_BUFFER_BIT}K&&(ot|=B.DEPTH_BUFFER_BIT),rt&&(ot|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",wt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),Ht.dispose(),it.dispose(),Ct.dispose(),gt.dispose(),_.dispose(),a.dispose(),D.dispose(),Ue.dispose(),Y.dispose(),V.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",ya),tt.removeEventListener("sessionend",Ma),ts.stop()};function wt(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function jt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const P=Ft.autoReset,K=pt.enabled,rt=pt.autoUpdate,ot=pt.needsUpdate,j=pt.type;Pt(),Ft.autoReset=P,pt.enabled=K,pt.autoUpdate=rt,pt.needsUpdate=ot,pt.type=j}function Gt(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Se(P){const K=P.target;K.removeEventListener("dispose",Se),un(K)}function un(P){Un(P),gt.remove(P)}function Un(P){const K=gt.get(P).programs;K!==void 0&&(K.forEach(function(rt){V.releaseProgram(rt)}),P.isShaderMaterial&&V.releaseShaderCache(P))}this.renderBufferDirect=function(P,K,rt,ot,j,It){K===null&&(K=Ot);const Vt=j.isMesh&&j.matrixWorld.determinant()<0,Z=Ci(P,K,rt,ot,j);mt.setMaterial(ot,Vt);let ee=rt.index,me=1;if(ot.wireframe===!0){if(ee=S.getWireframeAttribute(rt),ee===void 0)return;me=2}const ae=rt.drawRange,re=rt.attributes.position;let Le=ae.start*me,Ke=(ae.start+ae.count)*me;It!==null&&(Le=Math.max(Le,It.start*me),Ke=Math.min(Ke,(It.start+It.count)*me)),ee!==null?(Le=Math.max(Le,0),Ke=Math.min(Ke,ee.count)):re!=null&&(Le=Math.max(Le,0),Ke=Math.min(Ke,re.count));const gn=Ke-Le;if(gn<0||gn===1/0)return;Ue.setup(j,ot,Z,rt,ee);let Qe,Ae=Tt;if(ee!==null&&(Qe=w.get(ee),Ae=oe,Ae.setIndex(Qe)),j.isMesh)ot.wireframe===!0?(mt.setLineWidth(ot.wireframeLinewidth*we()),Ae.setMode(B.LINES)):Ae.setMode(B.TRIANGLES);else if(j.isLine){let he=ot.linewidth;he===void 0&&(he=1),mt.setLineWidth(he*we()),j.isLineSegments?Ae.setMode(B.LINES):j.isLineLoop?Ae.setMode(B.LINE_LOOP):Ae.setMode(B.LINE_STRIP)}else j.isPoints?Ae.setMode(B.POINTS):j.isSprite&&Ae.setMode(B.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)bl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ae.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(St.get("WEBGL_multi_draw"))Ae.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const he=j._multiDrawStarts,_n=j._multiDrawCounts,De=j._multiDrawCount,Oe=ee?w.get(ee).bytesPerElement:1,Mi=gt.get(ot).currentProgram.getUniforms();for(let Pn=0;Pn<De;Pn++)Mi.setValue(B,"_gl_DrawID",Pn),Ae.render(he[Pn]/Oe,_n[Pn])}else if(j.isInstancedMesh)Ae.renderInstances(Le,gn,j.count);else if(rt.isInstancedBufferGeometry){const he=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,_n=Math.min(rt.instanceCount,he);Ae.renderInstances(Le,gn,_n)}else Ae.render(Le,gn)};function Ye(P,K,rt){P.transparent===!0&&P.side===Kn&&P.forceSinglePass===!1?(P.side=jn,P.needsUpdate=!0,li(P,K,rt),P.side=Gs,P.needsUpdate=!0,li(P,K,rt),P.side=Kn):li(P,K,rt)}this.compile=function(P,K,rt=null){rt===null&&(rt=P),p=Ct.get(rt),p.init(K),C.push(p),rt.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),P!==rt&&P.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();const ot=new Set;return P.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const It=j.material;if(It)if(Array.isArray(It))for(let Vt=0;Vt<It.length;Vt++){const Z=It[Vt];Ye(Z,rt,j),ot.add(Z)}else Ye(It,rt,j),ot.add(It)}),p=C.pop(),ot},this.compileAsync=function(P,K,rt=null){const ot=this.compile(P,K,rt);return new Promise(j=>{function It(){if(ot.forEach(function(Vt){gt.get(Vt).currentProgram.isReady()&&ot.delete(Vt)}),ot.size===0){j(P);return}setTimeout(It,10)}St.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let oi=null;function Ai(P){oi&&oi(P)}function ya(){ts.stop()}function Ma(){ts.start()}const ts=new q0;ts.setAnimationLoop(Ai),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(P){oi=P,tt.setAnimationLoop(P),P===null?ts.stop():ts.start()},tt.addEventListener("sessionstart",ya),tt.addEventListener("sessionend",Ma),this.render=function(P,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(K),K=tt.getCamera()),P.isScene===!0&&P.onBeforeRender(E,P,K,R),p=Ct.get(P,C.length),p.init(K),C.push(p),ue.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),xt.setFromProjectionMatrix(ue),qt=this.localClippingEnabled,Lt=nt.init(this.clippingPlanes,qt),g=it.get(P,A.length),g.init(),A.push(g),tt.enabled===!0&&tt.isPresenting===!0){const It=E.xr.getDepthSensingMesh();It!==null&&wo(It,K,-1/0,E.sortObjects)}wo(P,K,0,E.sortObjects),g.finish(),E.sortObjects===!0&&g.sort(zt,$t),Te=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Te&&Ht.addToRenderList(g,P),this.info.render.frame++,Lt===!0&&nt.beginShadows();const rt=p.state.shadowsArray;pt.render(rt,P,K),Lt===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=g.opaque,j=g.transmissive;if(p.setupLights(),K.isArrayCamera){const It=K.cameras;if(j.length>0)for(let Vt=0,Z=It.length;Vt<Z;Vt++){const ee=It[Vt];xi(ot,j,P,ee)}Te&&Ht.render(P);for(let Vt=0,Z=It.length;Vt<Z;Vt++){const ee=It[Vt];ni(g,P,ee,ee.viewport)}}else j.length>0&&xi(ot,j,P,K),Te&&Ht.render(P),ni(g,P,K);R!==null&&N===0&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(E,P,K),Ue.resetDefaultState(),b=-1,T=null,C.pop(),C.length>0?(p=C[C.length-1],Lt===!0&&nt.setGlobalState(E.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?g=A[A.length-1]:g=null};function wo(P,K,rt,ot){if(P.visible===!1)return;if(P.layers.test(K.layers)){if(P.isGroup)rt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(K);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||xt.intersectsSprite(P)){ot&&te.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ue);const Vt=D.update(P),Z=P.material;Z.visible&&g.push(P,Vt,Z,rt,te.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||xt.intersectsObject(P))){const Vt=D.update(P),Z=P.material;if(ot&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),te.copy(P.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),te.copy(Vt.boundingSphere.center)),te.applyMatrix4(P.matrixWorld).applyMatrix4(ue)),Array.isArray(Z)){const ee=Vt.groups;for(let me=0,ae=ee.length;me<ae;me++){const re=ee[me],Le=Z[re.materialIndex];Le&&Le.visible&&g.push(P,Vt,Le,rt,te.z,re)}}else Z.visible&&g.push(P,Vt,Z,rt,te.z,null)}}const It=P.children;for(let Vt=0,Z=It.length;Vt<Z;Vt++)wo(It[Vt],K,rt,ot)}function ni(P,K,rt,ot){const j=P.opaque,It=P.transmissive,Vt=P.transparent;p.setupLightsView(rt),Lt===!0&&nt.setGlobalState(E.clippingPlanes,rt),ot&&mt.viewport(F.copy(ot)),j.length>0&&ai(j,K,rt),It.length>0&&ai(It,K,rt),Vt.length>0&&ai(Vt,K,rt),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function xi(P,K,rt,ot){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ot.id]===void 0&&(p.state.transmissionRenderTarget[ot.id]=new wr(1,1,{generateMipmaps:!0,type:St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float")?pa:ys,minFilter:pr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));const It=p.state.transmissionRenderTarget[ot.id],Vt=ot.viewport||F;It.setSize(Vt.z*E.transmissionResolutionScale,Vt.w*E.transmissionResolutionScale);const Z=E.getRenderTarget();E.setRenderTarget(It),E.getClearColor(ct),lt=E.getClearAlpha(),lt<1&&E.setClearColor(16777215,.5),E.clear(),Te&&Ht.render(rt);const ee=E.toneMapping;E.toneMapping=Bs;const me=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),p.setupLightsView(ot),Lt===!0&&nt.setGlobalState(E.clippingPlanes,ot),ai(P,rt,ot),I.updateMultisampleRenderTarget(It),I.updateRenderTargetMipmap(It),St.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let re=0,Le=K.length;re<Le;re++){const Ke=K[re],gn=Ke.object,Qe=Ke.geometry,Ae=Ke.material,he=Ke.group;if(Ae.side===Kn&&gn.layers.test(ot.layers)){const _n=Ae.side;Ae.side=jn,Ae.needsUpdate=!0,Zs(gn,rt,ot,Qe,Ae,he),Ae.side=_n,Ae.needsUpdate=!0,ae=!0}}ae===!0&&(I.updateMultisampleRenderTarget(It),I.updateRenderTargetMipmap(It))}E.setRenderTarget(Z),E.setClearColor(ct,lt),me!==void 0&&(ot.viewport=me),E.toneMapping=ee}function ai(P,K,rt){const ot=K.isScene===!0?K.overrideMaterial:null;for(let j=0,It=P.length;j<It;j++){const Vt=P[j],Z=Vt.object,ee=Vt.geometry,me=Vt.group;let ae=Vt.material;ae.allowOverride===!0&&ot!==null&&(ae=ot),Z.layers.test(rt.layers)&&Zs(Z,K,rt,ee,ae,me)}}function Zs(P,K,rt,ot,j,It){P.onBeforeRender(E,K,rt,ot,j,It),P.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),j.onBeforeRender(E,K,rt,ot,P,It),j.transparent===!0&&j.side===Kn&&j.forceSinglePass===!1?(j.side=jn,j.needsUpdate=!0,E.renderBufferDirect(rt,K,ot,j,P,It),j.side=Gs,j.needsUpdate=!0,E.renderBufferDirect(rt,K,ot,j,P,It),j.side=Kn):E.renderBufferDirect(rt,K,ot,j,P,It),P.onAfterRender(E,K,rt,ot,j,It)}function li(P,K,rt){K.isScene!==!0&&(K=Ot);const ot=gt.get(P),j=p.state.lights,It=p.state.shadowsArray,Vt=j.state.version,Z=V.getParameters(P,j.state,It,K,rt),ee=V.getProgramCacheKey(Z);let me=ot.programs;ot.environment=P.isMeshStandardMaterial?K.environment:null,ot.fog=K.fog,ot.envMap=(P.isMeshStandardMaterial?a:_).get(P.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&P.envMap===null?K.environmentRotation:P.envMapRotation,me===void 0&&(P.addEventListener("dispose",Se),me=new Map,ot.programs=me);let ae=me.get(ee);if(ae!==void 0){if(ot.currentProgram===ae&&ot.lightsStateVersion===Vt)return Vi(P,Z),ae}else Z.uniforms=V.getUniforms(P),P.onBeforeCompile(Z,E),ae=V.acquireProgram(Z,ee),me.set(ee,ae),ot.uniforms=Z.uniforms;const re=ot.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(re.clippingPlanes=nt.uniform),Vi(P,Z),ot.needsLights=Eo(P),ot.lightsStateVersion=Vt,ot.needsLights&&(re.ambientLightColor.value=j.state.ambient,re.lightProbe.value=j.state.probe,re.directionalLights.value=j.state.directional,re.directionalLightShadows.value=j.state.directionalShadow,re.spotLights.value=j.state.spot,re.spotLightShadows.value=j.state.spotShadow,re.rectAreaLights.value=j.state.rectArea,re.ltc_1.value=j.state.rectAreaLTC1,re.ltc_2.value=j.state.rectAreaLTC2,re.pointLights.value=j.state.point,re.pointLightShadows.value=j.state.pointShadow,re.hemisphereLights.value=j.state.hemi,re.directionalShadowMap.value=j.state.directionalShadowMap,re.directionalShadowMatrix.value=j.state.directionalShadowMatrix,re.spotShadowMap.value=j.state.spotShadowMap,re.spotLightMatrix.value=j.state.spotLightMatrix,re.spotLightMap.value=j.state.spotLightMap,re.pointShadowMap.value=j.state.pointShadowMap,re.pointShadowMatrix.value=j.state.pointShadowMatrix),ot.currentProgram=ae,ot.uniformsList=null,ae}function yi(P){if(P.uniformsList===null){const K=P.currentProgram.getUniforms();P.uniformsList=Tl.seqWithValue(K.seq,P.uniforms)}return P.uniformsList}function Vi(P,K){const rt=gt.get(P);rt.outputColorSpace=K.outputColorSpace,rt.batching=K.batching,rt.batchingColor=K.batchingColor,rt.instancing=K.instancing,rt.instancingColor=K.instancingColor,rt.instancingMorph=K.instancingMorph,rt.skinning=K.skinning,rt.morphTargets=K.morphTargets,rt.morphNormals=K.morphNormals,rt.morphColors=K.morphColors,rt.morphTargetsCount=K.morphTargetsCount,rt.numClippingPlanes=K.numClippingPlanes,rt.numIntersection=K.numClipIntersection,rt.vertexAlphas=K.vertexAlphas,rt.vertexTangents=K.vertexTangents,rt.toneMapping=K.toneMapping}function Ci(P,K,rt,ot,j){K.isScene!==!0&&(K=Ot),I.resetTextureUnits();const It=K.fog,Vt=ot.isMeshStandardMaterial?K.environment:null,Z=R===null?E.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:fo,ee=(ot.isMeshStandardMaterial?a:_).get(ot.envMap||Vt),me=ot.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,ae=!!rt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),re=!!rt.morphAttributes.position,Le=!!rt.morphAttributes.normal,Ke=!!rt.morphAttributes.color;let gn=Bs;ot.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(gn=E.toneMapping);const Qe=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,Ae=Qe!==void 0?Qe.length:0,he=gt.get(ot),_n=p.state.lights;if(Lt===!0&&(qt===!0||P!==T)){const wn=P===T&&ot.id===b;nt.setState(ot,P,wn)}let De=!1;ot.version===he.__version?(he.needsLights&&he.lightsStateVersion!==_n.state.version||he.outputColorSpace!==Z||j.isBatchedMesh&&he.batching===!1||!j.isBatchedMesh&&he.batching===!0||j.isBatchedMesh&&he.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&he.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&he.instancing===!1||!j.isInstancedMesh&&he.instancing===!0||j.isSkinnedMesh&&he.skinning===!1||!j.isSkinnedMesh&&he.skinning===!0||j.isInstancedMesh&&he.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&he.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&he.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&he.instancingMorph===!1&&j.morphTexture!==null||he.envMap!==ee||ot.fog===!0&&he.fog!==It||he.numClippingPlanes!==void 0&&(he.numClippingPlanes!==nt.numPlanes||he.numIntersection!==nt.numIntersection)||he.vertexAlphas!==me||he.vertexTangents!==ae||he.morphTargets!==re||he.morphNormals!==Le||he.morphColors!==Ke||he.toneMapping!==gn||he.morphTargetsCount!==Ae)&&(De=!0):(De=!0,he.__version=ot.version);let Oe=he.currentProgram;De===!0&&(Oe=li(ot,K,j));let Mi=!1,Pn=!1,bs=!1;const sn=Oe.getUniforms(),bn=he.uniforms;if(mt.useProgram(Oe.program)&&(Mi=!0,Pn=!0,bs=!0),ot.id!==b&&(b=ot.id,Pn=!0),Mi||T!==P){mt.buffers.depth.getReversed()?(Bt.copy(P.projectionMatrix),_g(Bt),vg(Bt),sn.setValue(B,"projectionMatrix",Bt)):sn.setValue(B,"projectionMatrix",P.projectionMatrix),sn.setValue(B,"viewMatrix",P.matrixWorldInverse);const Mn=sn.map.cameraPosition;Mn!==void 0&&Mn.setValue(B,Jt.setFromMatrixPosition(P.matrixWorld)),At.logarithmicDepthBuffer&&sn.setValue(B,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&sn.setValue(B,"isOrthographic",P.isOrthographicCamera===!0),T!==P&&(T=P,Pn=!0,bs=!0)}if(j.isSkinnedMesh){sn.setOptional(B,j,"bindMatrix"),sn.setOptional(B,j,"bindMatrixInverse");const wn=j.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),sn.setValue(B,"boneTexture",wn.boneTexture,I))}j.isBatchedMesh&&(sn.setOptional(B,j,"batchingTexture"),sn.setValue(B,"batchingTexture",j._matricesTexture,I),sn.setOptional(B,j,"batchingIdTexture"),sn.setValue(B,"batchingIdTexture",j._indirectTexture,I),sn.setOptional(B,j,"batchingColorTexture"),j._colorsTexture!==null&&sn.setValue(B,"batchingColorTexture",j._colorsTexture,I));const Nn=rt.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&Kt.update(j,rt,Oe),(Pn||he.receiveShadow!==j.receiveShadow)&&(he.receiveShadow=j.receiveShadow,sn.setValue(B,"receiveShadow",j.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(bn.envMap.value=ee,bn.flipEnvMap.value=ee.isCubeTexture&&ee.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&K.environment!==null&&(bn.envMapIntensity.value=K.environmentIntensity),Pn&&(sn.setValue(B,"toneMappingExposure",E.toneMappingExposure),he.needsLights&&To(bn,bs),It&&ot.fog===!0&&X.refreshFogUniforms(bn,It),X.refreshMaterialUniforms(bn,ot,dt,yt,p.state.transmissionRenderTarget[P.id]),Tl.upload(B,yi(he),bn,I)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Tl.upload(B,yi(he),bn,I),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&sn.setValue(B,"center",j.center),sn.setValue(B,"modelViewMatrix",j.modelViewMatrix),sn.setValue(B,"normalMatrix",j.normalMatrix),sn.setValue(B,"modelMatrix",j.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const wn=ot.uniformsGroups;for(let Mn=0,Si=wn.length;Mn<Si;Mn++){const We=wn[Mn];Y.update(We,Oe),Y.bind(We,Oe)}}return Oe}function To(P,K){P.ambientLightColor.needsUpdate=K,P.lightProbe.needsUpdate=K,P.directionalLights.needsUpdate=K,P.directionalLightShadows.needsUpdate=K,P.pointLights.needsUpdate=K,P.pointLightShadows.needsUpdate=K,P.spotLights.needsUpdate=K,P.spotLightShadows.needsUpdate=K,P.rectAreaLights.needsUpdate=K,P.hemisphereLights.needsUpdate=K}function Eo(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,K,rt){const ot=gt.get(P);ot.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),gt.get(P.texture).__webglTexture=K,gt.get(P.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:rt,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,K){const rt=gt.get(P);rt.__webglFramebuffer=K,rt.__useDefaultFramebuffer=K===void 0};const Ao=B.createFramebuffer();this.setRenderTarget=function(P,K=0,rt=0){R=P,k=K,N=rt;let ot=!0,j=null,It=!1,Vt=!1;if(P){const ee=gt.get(P);if(ee.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(B.FRAMEBUFFER,null),ot=!1;else if(ee.__webglFramebuffer===void 0)I.setupRenderTarget(P);else if(ee.__hasExternalTextures)I.rebindTextures(P,gt.get(P.texture).__webglTexture,gt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const re=P.depthTexture;if(ee.__boundDepthTexture!==re){if(re!==null&&gt.has(re)&&(P.width!==re.image.width||P.height!==re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(P)}}const me=P.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(Vt=!0);const ae=gt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ae[K])?j=ae[K][rt]:j=ae[K],It=!0):P.samples>0&&I.useMultisampledRTT(P)===!1?j=gt.get(P).__webglMultisampledFramebuffer:Array.isArray(ae)?j=ae[rt]:j=ae,F.copy(P.viewport),Q.copy(P.scissor),et=P.scissorTest}else F.copy(ne).multiplyScalar(dt).floor(),Q.copy(Me).multiplyScalar(dt).floor(),et=Ve;if(rt!==0&&(j=Ao),mt.bindFramebuffer(B.FRAMEBUFFER,j)&&ot&&mt.drawBuffers(P,j),mt.viewport(F),mt.scissor(Q),mt.setScissorTest(et),It){const ee=gt.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+K,ee.__webglTexture,rt)}else if(Vt){const ee=gt.get(P.texture),me=K;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,ee.__webglTexture,rt,me)}else if(P!==null&&rt!==0){const ee=gt.get(P.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ee.__webglTexture,rt)}b=-1},this.readRenderTargetPixels=function(P,K,rt,ot,j,It,Vt){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Z=gt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Vt!==void 0&&(Z=Z[Vt]),Z){mt.bindFramebuffer(B.FRAMEBUFFER,Z);try{const ee=P.texture,me=ee.format,ae=ee.type;if(!At.textureFormatReadable(me)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=P.width-ot&&rt>=0&&rt<=P.height-j&&B.readPixels(K,rt,ot,j,ge.convert(me),ge.convert(ae),It)}finally{const ee=R!==null?gt.get(R).__webglFramebuffer:null;mt.bindFramebuffer(B.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(P,K,rt,ot,j,It,Vt){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Z=gt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Vt!==void 0&&(Z=Z[Vt]),Z)if(K>=0&&K<=P.width-ot&&rt>=0&&rt<=P.height-j){mt.bindFramebuffer(B.FRAMEBUFFER,Z);const ee=P.texture,me=ee.format,ae=ee.type;if(!At.textureFormatReadable(me))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const re=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,re),B.bufferData(B.PIXEL_PACK_BUFFER,It.byteLength,B.STREAM_READ),B.readPixels(K,rt,ot,j,ge.convert(me),ge.convert(ae),0);const Le=R!==null?gt.get(R).__webglFramebuffer:null;mt.bindFramebuffer(B.FRAMEBUFFER,Le);const Ke=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await gg(B,Ke,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,re),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,It),B.deleteBuffer(re),B.deleteSync(Ke),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,K=null,rt=0){const ot=Math.pow(2,-rt),j=Math.floor(P.image.width*ot),It=Math.floor(P.image.height*ot),Vt=K!==null?K.x:0,Z=K!==null?K.y:0;I.setTexture2D(P,0),B.copyTexSubImage2D(B.TEXTURE_2D,rt,0,0,Vt,Z,j,It),mt.unbindTexture()};const $s=B.createFramebuffer(),Co=B.createFramebuffer();this.copyTextureToTexture=function(P,K,rt=null,ot=null,j=0,It=null){It===null&&(j!==0?(bl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),It=j,j=0):It=0);let Vt,Z,ee,me,ae,re,Le,Ke,gn;const Qe=P.isCompressedTexture?P.mipmaps[It]:P.image;if(rt!==null)Vt=rt.max.x-rt.min.x,Z=rt.max.y-rt.min.y,ee=rt.isBox3?rt.max.z-rt.min.z:1,me=rt.min.x,ae=rt.min.y,re=rt.isBox3?rt.min.z:0;else{const Nn=Math.pow(2,-j);Vt=Math.floor(Qe.width*Nn),Z=Math.floor(Qe.height*Nn),P.isDataArrayTexture?ee=Qe.depth:P.isData3DTexture?ee=Math.floor(Qe.depth*Nn):ee=1,me=0,ae=0,re=0}ot!==null?(Le=ot.x,Ke=ot.y,gn=ot.z):(Le=0,Ke=0,gn=0);const Ae=ge.convert(K.format),he=ge.convert(K.type);let _n;K.isData3DTexture?(I.setTexture3D(K,0),_n=B.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(I.setTexture2DArray(K,0),_n=B.TEXTURE_2D_ARRAY):(I.setTexture2D(K,0),_n=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,K.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,K.unpackAlignment);const De=B.getParameter(B.UNPACK_ROW_LENGTH),Oe=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Mi=B.getParameter(B.UNPACK_SKIP_PIXELS),Pn=B.getParameter(B.UNPACK_SKIP_ROWS),bs=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Qe.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Qe.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,me),B.pixelStorei(B.UNPACK_SKIP_ROWS,ae),B.pixelStorei(B.UNPACK_SKIP_IMAGES,re);const sn=P.isDataArrayTexture||P.isData3DTexture,bn=K.isDataArrayTexture||K.isData3DTexture;if(P.isDepthTexture){const Nn=gt.get(P),wn=gt.get(K),Mn=gt.get(Nn.__renderTarget),Si=gt.get(wn.__renderTarget);mt.bindFramebuffer(B.READ_FRAMEBUFFER,Mn.__webglFramebuffer),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Si.__webglFramebuffer);for(let We=0;We<ee;We++)sn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,gt.get(P).__webglTexture,j,re+We),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,gt.get(K).__webglTexture,It,gn+We)),B.blitFramebuffer(me,ae,Vt,Z,Le,Ke,Vt,Z,B.DEPTH_BUFFER_BIT,B.NEAREST);mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(j!==0||P.isRenderTargetTexture||gt.has(P)){const Nn=gt.get(P),wn=gt.get(K);mt.bindFramebuffer(B.READ_FRAMEBUFFER,$s),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Co);for(let Mn=0;Mn<ee;Mn++)sn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nn.__webglTexture,j,re+Mn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Nn.__webglTexture,j),bn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,wn.__webglTexture,It,gn+Mn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,wn.__webglTexture,It),j!==0?B.blitFramebuffer(me,ae,Vt,Z,Le,Ke,Vt,Z,B.COLOR_BUFFER_BIT,B.NEAREST):bn?B.copyTexSubImage3D(_n,It,Le,Ke,gn+Mn,me,ae,Vt,Z):B.copyTexSubImage2D(_n,It,Le,Ke,me,ae,Vt,Z);mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else bn?P.isDataTexture||P.isData3DTexture?B.texSubImage3D(_n,It,Le,Ke,gn,Vt,Z,ee,Ae,he,Qe.data):K.isCompressedArrayTexture?B.compressedTexSubImage3D(_n,It,Le,Ke,gn,Vt,Z,ee,Ae,Qe.data):B.texSubImage3D(_n,It,Le,Ke,gn,Vt,Z,ee,Ae,he,Qe):P.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,It,Le,Ke,Vt,Z,Ae,he,Qe.data):P.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,It,Le,Ke,Qe.width,Qe.height,Ae,Qe.data):B.texSubImage2D(B.TEXTURE_2D,It,Le,Ke,Vt,Z,Ae,he,Qe);B.pixelStorei(B.UNPACK_ROW_LENGTH,De),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Oe),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Mi),B.pixelStorei(B.UNPACK_SKIP_ROWS,Pn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,bs),It===0&&K.generateMipmaps&&B.generateMipmap(_n),mt.unbindTexture()},this.copyTextureToTexture3D=function(P,K,rt=null,ot=null,j=0){return bl('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(P,K,rt,ot,j)},this.initRenderTarget=function(P){gt.get(P).__webglFramebuffer===void 0&&I.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?I.setTextureCube(P,0):P.isData3DTexture?I.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?I.setTexture2DArray(P,0):I.setTexture2D(P,0),mt.unbindTexture()},this.resetState=function(){k=0,N=0,R=null,mt.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(t),e.unpackColorSpace=$e._getUnpackColorSpace()}}function Hf(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function fe(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");return[e,n]}function xe(i,t,e,n,s=.08){for(let r=0;r<16;r++){const o=n()*t,l=n()*e,c=24+n()*(Math.min(t,e)*.28),d=i.createRadialGradient(o,l,2,o,l,c),h=n()>.45;d.addColorStop(0,h?`rgba(255, 244, 224, ${s*.85})`:`rgba(46, 32, 20, ${s*.7})`),d.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=d,i.fillRect(0,0,t,e)}for(let r=0;r<Math.floor(t*e/140);r++){const o=n()*t,l=n()*e,c=1+n()*1.8;i.fillStyle=n()>.5?`rgba(255,250,240,${s*.5})`:`rgba(42,28,16,${s*.48})`,i.fillRect(o,l,c,c)}}function ye(i,t=1,e=1,n=!1){const s=new ps(i);return s.colorSpace=nn,s.wrapS=n?zi:xs,s.wrapT=n?zi:xs,s.repeat.set(t,e),s.anisotropy=4,s.needsUpdate=!0,s}function jr(i,t,e,n,s,r){const o=Math.floor(e*.68);i.fillStyle=n,i.fillRect(0,o,t,e-o);const l=16;for(let c=0;c<t;c+=l)i.fillStyle=s,i.fillRect(c,o,2,e-o),i.fillStyle="rgba(255, 250, 240, 0.25)",i.fillRect(c+2,o,2,e-o);i.fillStyle=r,i.fillRect(0,o-8,t,10),i.fillStyle="rgba(54, 34, 18, 0.42)",i.fillRect(0,o+2,t,3),i.fillRect(0,o-9,t,2),i.fillStyle="#6B4C30",i.fillRect(0,e-22,t,22),i.fillStyle="rgba(42, 26, 14, 0.48)",i.fillRect(0,e-23,t,2)}function wy(){const i=Hf(4219),t=(()=>{const[_,a]=fe(256,256);a.fillStyle="#8E3B2E",a.fillRect(0,0,256,256);const w=8,S=256/w;for(let D=0;D<w;D++){const V=(i()-.5)*18;a.fillStyle=`rgb(${142+V}, ${59+V*.45}, ${46+V*.35})`,a.fillRect(D*S,0,S-1,256),a.strokeStyle="rgba(54, 18, 12, 0.24)",a.lineWidth=1.1;for(let X=0;X<6;X++){const it=D*S+3+i()*(S-6);a.beginPath(),a.moveTo(it,0),a.bezierCurveTo(it+(i()-.5)*4,85,it+(i()-.5)*4,170,it,256),a.stroke()}a.fillStyle="rgba(42, 16, 12, 0.55)",a.fillRect(D*S+S-2,0,2,256)}return xe(a,256,256,i,.08),ye(_,2,1)})(),e=(()=>{const[_,a]=fe(256,256);a.fillStyle="#C9BCA6",a.fillRect(0,0,256,256);for(let w=0;w<28;w++){const S=i()*256,D=i()*256,V=16+i()*48,X=a.createRadialGradient(S,D,2,S,D,V);X.addColorStop(0,i()>.4?"rgba(112, 96, 76, 0.24)":"rgba(222, 210, 188, 0.26)"),X.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=X,a.fillRect(0,0,256,256)}a.strokeStyle="rgba(84, 68, 52, 0.36)",a.lineWidth=1.1;for(let w=0;w<6;w++){let S=i()*256,D=i()*200;a.beginPath(),a.moveTo(S,D);for(let V=0;V<5;V++)S+=(i()-.5)*22,D+=8+i()*16,a.lineTo(S,D);a.stroke()}return a.fillStyle="#735C44",a.fillRect(0,236,256,20),xe(a,256,256,i,.11),ye(_,2,1)})(),n=(()=>{const[_,a]=fe(256,256),w=a.createLinearGradient(0,0,0,256);return w.addColorStop(0,"#F0E4CE"),w.addColorStop(1,"#E2D2B4"),a.fillStyle=w,a.fillRect(0,0,256,256),a.fillStyle="#7D5C3C",a.fillRect(0,230,256,26),a.fillStyle="rgba(46, 30, 16, 0.4)",a.fillRect(0,229,256,2),xe(a,256,256,i,.08),ye(_,2,1)})(),s=(()=>{const[_,a]=fe(512,512);a.fillStyle="#8F7B64",a.fillRect(0,0,512,512);const w=10,S=512/w;for(let D=0;D<w;D++){const V=D*S,X=(i()-.5)*18;a.fillStyle=`rgb(${142+X}, ${122+X*.8}, ${98+X*.6})`,a.fillRect(0,V,512,S-1),a.fillStyle="rgba(54, 42, 30, 0.5)",a.fillRect(0,V+S-2,512,2)}for(let D=0;D<36;D++){const V=i()*512,X=i()*512,it=18+i()*52,Ct=a.createRadialGradient(V,X,2,V,X,it);Ct.addColorStop(0,"rgba(196, 186, 168, 0.24)"),Ct.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=Ct,a.fillRect(0,0,512,512)}return xe(a,512,512,i,.1),ye(_,2,2)})(),r=(()=>{const[_,a]=fe(256,128);a.fillStyle="#7C8E6E",a.fillRect(0,0,256,128);for(let w=0;w<3;w++){const S=10+w*82;a.fillStyle="#6B7D5E",a.fillRect(S,14,72,98),a.strokeStyle="#DFC89E",a.lineWidth=3,a.strokeRect(S+4,18,64,90),a.fillStyle="#D4A14E",a.beginPath(),a.moveTo(S+36,52),a.lineTo(S+44,63),a.lineTo(S+36,74),a.lineTo(S+28,63),a.closePath(),a.fill(),a.fillStyle="#523620",a.beginPath(),a.arc(S+60,62,4,0,Math.PI*2),a.fill()}return xe(a,256,128,i,.08),ye(_,1,1,!0)})(),o=(()=>{const[_,a]=fe(256,128);a.fillStyle="#5B3E26",a.fillRect(0,0,256,128);const w=["#A44638","#4E6B7B","#C99B4E","#6B8254","#8B5A42","#D4B67A","#5E4B6B"];for(let S=0;S<2;S++){const D=S===0?58:118;a.fillStyle="#7A5434",a.fillRect(6,D,244,8);let V=12;for(;V<236;){const X=10+Math.floor(i()*11),it=32+Math.floor(i()*16);a.fillStyle=w[Math.floor(i()*w.length)],a.fillRect(V,D-it,X-1,it),a.strokeStyle="rgba(34, 22, 12, 0.5)",a.strokeRect(V,D-it,X-1,it),V+=X+1}}return xe(a,256,128,i,.07),ye(_,1,1,!0)})(),l=(()=>{const[_,a]=fe(256,256);a.fillStyle="#F0E5CE",a.fillRect(0,0,256,256);const w=32;for(let S=0;S<256;S+=w){a.fillStyle="rgba(132, 149, 108, 0.26)",a.fillRect(S+4,0,12,176),a.fillStyle="rgba(196, 152, 86, 0.24)",a.fillRect(S+19,0,4,176);for(let D=18;D<168;D+=36)a.strokeStyle="rgba(92, 110, 68, 0.58)",a.lineWidth=1.4,a.beginPath(),a.moveTo(S+26,D+12),a.quadraticCurveTo(S+29,D,S+26,D-10),a.stroke(),a.fillStyle="rgba(104, 124, 74, 0.62)",a.beginPath(),a.ellipse(S+23,D+2,3.2,1.8,-.5,0,Math.PI*2),a.ellipse(S+29,D-3,3.2,1.8,.5,0,Math.PI*2),a.fill(),a.fillStyle="rgba(162, 68, 52, 0.72)",a.beginPath(),a.arc(S+26,D-10,2.2,0,Math.PI*2),a.fill()}return jr(a,256,256,"#D5D4BC","rgba(84, 88, 66, 0.34)","#B6A888"),xe(a,256,256,i,.07),ye(_,2,1)})(),c=(()=>{const[_,a]=fe(256,256);a.fillStyle="#EFE4CF",a.fillRect(0,0,256,256),a.strokeStyle="rgba(108, 132, 148, 0.22)",a.lineWidth=1.4;for(let D=-256;D<512;D+=42)a.beginPath(),a.moveTo(D,0),a.lineTo(D+176,176),a.moveTo(D+176,0),a.lineTo(D,176),a.stroke();const w=6,S=4;for(let D=0;D<S;D++)for(let V=0;V<w;V++){const X=(V+D%2*.5)*(256/w),it=20+D*40;a.fillStyle="rgba(112, 130, 84, 0.65)",a.beginPath(),a.ellipse(X-6,it+4,5,2.5,-.5,0,Math.PI*2),a.ellipse(X+6,it+4,5,2.5,.5,0,Math.PI*2),a.fill();const Ct=(D+V)%2===0?"rgba(98, 126, 148, 0.78)":"rgba(176, 98, 82, 0.72)";a.fillStyle=Ct;for(let nt=0;nt<5;nt++){const pt=nt/5*Math.PI*2;a.beginPath(),a.arc(X+Math.cos(pt)*4.2,it+Math.sin(pt)*4.2,2.8,0,Math.PI*2),a.fill()}a.fillStyle="#D8A852",a.beginPath(),a.arc(X,it,2.4,0,Math.PI*2),a.fill()}return jr(a,256,256,"#DECBA9","rgba(102, 78, 48, 0.34)","#A8865A"),xe(a,256,256,i,.07),ye(_,2,1)})(),d=(()=>{const[_,a]=fe(256,256);a.fillStyle="#B89266",a.fillRect(0,0,256,256);const w=8,S=256/w;for(let D=0;D<w;D++){const V=(i()-.5)*22;a.fillStyle=`rgb(${182+V}, ${144+V*.8}, ${100+V*.6})`,a.fillRect(D*S,0,S-1,256),a.strokeStyle="rgba(72, 46, 22, 0.25)",a.lineWidth=1.1;for(let X=0;X<6;X++){const it=D*S+4+i()*(S-8);a.beginPath(),a.moveTo(it,0),a.quadraticCurveTo(it+(i()-.5)*5,128,it,256),a.stroke()}i()>.5&&(a.fillStyle="rgba(74, 46, 22, 0.38)",a.beginPath(),a.ellipse(D*S+S*.5,40+i()*170,3.5,6,0,0,Math.PI*2),a.fill()),a.fillStyle="rgba(54, 34, 16, 0.52)",a.fillRect(D*S+S-2,0,2,256)}return a.fillStyle="#624328",a.fillRect(0,232,256,24),xe(a,256,256,i,.08),ye(_,2,1)})(),h=(()=>{const[_,a]=fe(256,256);a.fillStyle="#ECDDC2",a.fillRect(0,0,256,256);for(let w=16;w<170;w+=32)for(let S=16;S<256;S+=32)a.strokeStyle="rgba(154, 114, 62, 0.38)",a.lineWidth=1.4,a.beginPath(),a.moveTo(S,w-10),a.lineTo(S+10,w),a.lineTo(S,w+10),a.lineTo(S-10,w),a.closePath(),a.stroke(),a.fillStyle="rgba(148, 72, 54, 0.45)",a.beginPath(),a.arc(S,w,2.5,0,Math.PI*2),a.fill();return jr(a,256,256,"#D9C5A2","rgba(92, 68, 42, 0.34)","#9A784E"),xe(a,256,256,i,.07),ye(_,2,1)})(),u=(()=>{const[_,a]=fe(512,512);a.fillStyle="#B48A5E",a.fillRect(0,0,512,512);const w=10,S=512/w;for(let D=0;D<w;D++){const V=D*S,X=(i()-.5)*20;a.fillStyle=`rgb(${178+X}, ${136+X*.8}, ${92+X*.6})`,a.fillRect(0,V,512,S-1);const it=60+i()*390;a.fillStyle="rgba(62, 38, 18, 0.48)",a.fillRect(it,V,2,S),a.strokeStyle="rgba(84, 54, 28, 0.2)",a.lineWidth=1.2;for(let Ct=0;Ct<5;Ct++){const nt=V+6+i()*(S-12);a.beginPath(),a.moveTo(0,nt),a.quadraticCurveTo(256,nt+(i()-.5)*6,512,nt),a.stroke()}i()>.55&&(a.fillStyle="rgba(82, 50, 24, 0.36)",a.beginPath(),a.ellipse(40+i()*430,V+S*.5,6,3,0,0,Math.PI*2),a.fill()),a.fillStyle="rgba(58, 36, 18, 0.5)",a.fillRect(0,V+S-2,512,2)}return xe(a,512,512,i,.08),ye(_,3,2)})();function f(_){return(_+34)/68*1024}function m(_){return(_+29)/58*1024}function x(_){const[a,w]=fe(1024,1024),S=Hf(_?9921:7713);w.fillStyle=_?"#E4ECF0":"#6E804B",w.fillRect(0,0,1024,1024);for(let V=0;V<120;V++){const X=S()*1024,it=S()*1024,Ct=45+S()*135,nt=w.createRadialGradient(X,it,4,X,it,Ct);if(_){const pt=["rgba(202, 216, 228, 0.24)","rgba(252, 253, 255, 0.36)","rgba(182, 198, 212, 0.18)"];nt.addColorStop(0,pt[Math.floor(S()*pt.length)])}else{const pt=["rgba(134, 150, 82, 0.26)","rgba(84, 102, 54, 0.28)","rgba(166, 150, 88, 0.22)","rgba(104, 124, 68, 0.22)"];nt.addColorStop(0,pt[Math.floor(S()*pt.length)])}nt.addColorStop(1,"rgba(0,0,0,0)"),w.fillStyle=nt,w.fillRect(0,0,1024,1024)}function D(V,X,it,Ct,nt=.92){w.save(),w.translate(f(V),m(X)),w.scale(1,Ct/it*(68/58));const pt=it/68*1024,Ht=w.createRadialGradient(0,0,pt*.38,0,0,pt);_?(Ht.addColorStop(0,`rgba(206, 212, 214, ${nt})`),Ht.addColorStop(.72,`rgba(216, 222, 226, ${nt*.72})`),Ht.addColorStop(1,"rgba(216, 222, 226, 0)")):(Ht.addColorStop(0,`rgba(192, 170, 138, ${nt})`),Ht.addColorStop(.7,`rgba(182, 160, 128, ${nt*.74})`),Ht.addColorStop(1,"rgba(182, 160, 128, 0)")),w.fillStyle=Ht,w.beginPath(),w.arc(0,0,pt,0,Math.PI*2),w.fill(),w.restore()}D(.4,5.1,8.8,3.6,.95),D(.3,9.8,3.2,4.4,.85),D(-8.6,1,3.2,6.2,.92),D(-6.2,4.8,3.8,2.8,.85);for(let V=0;V<650;V++){const X=-10.5+S()*20.5,it=-2.5+S()*12;if(!(it>2.4&&it<8.4&&X>-8.5&&X<8.2||X>-10.8&&X<-6.4&&it>-3.5&&it<6.5))continue;const nt=f(X),pt=m(it),Ht=1+S()*2.2;w.fillStyle=_?S()>.5?"rgba(156, 164, 170, 0.42)":"rgba(245, 250, 254, 0.55)":S()>.5?"rgba(136, 114, 86, 0.45)":"rgba(222, 206, 178, 0.48)",w.beginPath(),w.ellipse(nt,pt,Ht,Ht*.72,S()*Math.PI,0,Math.PI*2),w.fill()}for(let V=0;V<720;V++){const X=S()*1024,it=S()*1024;if(_)w.strokeStyle="rgba(148, 146, 138, 0.28)",w.lineWidth=1,w.beginPath(),w.moveTo(X,it),w.lineTo(X+(S()-.5)*4,it-3-S()*4),w.stroke();else if(w.strokeStyle=S()>.45?"rgba(66, 82, 40, 0.42)":"rgba(148, 164, 90, 0.42)",w.lineWidth=1.3,w.beginPath(),w.moveTo(X,it),w.lineTo(X+(S()-.5)*5,it-4-S()*6),w.stroke(),S()>.9){const Ct=["#F6E6A2","#FAF6EC","#9AB4D2","#E29E84"][Math.floor(S()*4)];w.fillStyle=Ct,w.beginPath(),w.arc(X,it-5,1.8,0,Math.PI*2),w.fill()}}return xe(w,1024,1024,S,_?.05:.07),ye(a,1,1,!0)}const M=x(!1),g=x(!0),p=(()=>{const[_,a]=fe(256,128);a.fillStyle="#534F47",a.fillRect(0,0,256,128);for(let w=0;w<3;w++){let S=w%2*-18;for(;S<256;){const D=28+i()*26,V=36+(i()-.5)*6,X=w*42+3,it=110+Math.floor((i()-.5)*34);a.fillStyle=`rgb(${it}, ${it-4}, ${it-10})`,a.beginPath(),a.roundRect(S+2,X,D-4,V,6),a.fill(),a.strokeStyle="rgba(38, 34, 28, 0.55)",a.lineWidth=2,a.stroke(),S+=D}}return xe(a,256,128,i,.07),ye(_,4,1)})(),A=(()=>{const[_,a]=fe(256,128),w=["#9A4436","#E5D6BC","#4C5F6B","#C79B58","#E5D6BC","#7A8258","#9A4436"],S=256/16;for(let D=0;D<16;D++)a.fillStyle=w[D%w.length],a.fillRect(D*S,0,S+1,128);for(let D=0;D<128;D+=4)a.fillStyle=D%8===0?"rgba(255,248,236,0.18)":"rgba(42,28,18,0.16)",a.fillRect(0,D,256,2);return xe(a,256,128,i,.07),ye(_,1,1)})(),C=(()=>{const[_,a]=fe(256,256);a.fillStyle="#966A42",a.fillRect(0,0,256,256);for(let w=0;w<42;w++){a.strokeStyle=i()>.5?"rgba(54, 34, 16, 0.28)":"rgba(192, 148, 100, 0.22)",a.lineWidth=1.5;const S=i()*256;a.beginPath(),a.moveTo(0,S),a.quadraticCurveTo(128,S+(i()-.5)*10,256,S),a.stroke()}return xe(a,256,256,i,.08),ye(_,1,1)})(),E=(()=>{const[_,a]=fe(256,256);a.fillStyle="#5F422A",a.fillRect(0,0,256,256);for(let w=0;w<36;w++){a.strokeStyle="rgba(28, 16, 8, 0.32)",a.lineWidth=1.6;const S=i()*256;a.beginPath(),a.moveTo(0,S),a.lineTo(256,S+(i()-.5)*6),a.stroke()}return xe(a,256,256,i,.08),ye(_,1,1)})(),U=(()=>{const[_,a]=fe(256,256),w=8,S=256/w,D=["#A54A3A","#EFE3CE","#C98A54","#E5D3B3"];for(let V=0;V<w;V++)for(let X=0;X<w;X++)a.fillStyle=(X+V)%2===0?D[0]:D[(X+V*2)%2===0?1:3],(X*3+V)%5===0&&(a.fillStyle=D[2]),a.fillRect(X*S,V*S,S,S),a.strokeStyle="rgba(65, 36, 24, 0.28)",a.strokeRect(X*S,V*S,S,S);return xe(a,256,256,i,.07),ye(_,1,1)})(),k=(()=>{const[_,a]=fe(128,128);a.fillStyle="#F5EBDA",a.fillRect(0,0,128,128),a.fillStyle="rgba(168, 66, 52, 0.65)";for(let w=0;w<128;w+=16)a.fillRect(w,0,8,128),a.fillRect(0,w,128,8);return xe(a,128,128,i,.06),ye(_,1,1)})(),N=(()=>{const[_,a]=fe(128,256);a.fillStyle="#EAE4D8",a.fillRect(0,0,128,256);for(let w=0;w<48;w++){const S=i()*256,D=i()*110,V=10+i()*28;a.fillStyle=i()>.35?"rgba(54, 48, 42, 0.72)":"rgba(130, 114, 92, 0.45)",a.fillRect(D,S,V,2+i()*3)}return xe(a,128,256,i,.06),ye(_,1,2)})(),R=(()=>{const[_,a]=fe(256,256);a.fillStyle="#6A7D43",a.fillRect(0,0,256,256);const w=["#7E934E","#B4A54E","#566835","#93A259","#C8AC54"];for(let S=0;S<240;S++)a.fillStyle=w[Math.floor(i()*w.length)],a.beginPath(),a.ellipse(i()*256,i()*256,6+i()*10,4+i()*7,i()*Math.PI,0,Math.PI*2),a.fill();return xe(a,256,256,i,.08),ye(_,1,1)})(),b=(()=>{const[_,a]=fe(256,256);a.fillStyle="#CFD9DD",a.fillRect(0,0,256,256);const w=["#EBF2F6","#B7C6CE","#94A39B","#DCE6EB"];for(let S=0;S<200;S++)a.fillStyle=w[Math.floor(i()*w.length)],a.beginPath(),a.ellipse(i()*256,i()*256,7+i()*10,5+i()*7,i()*Math.PI,0,Math.PI*2),a.fill();return xe(a,256,256,i,.06),ye(_,1,1)})(),T=(()=>{const[_,a]=fe(256,256);a.fillStyle="#364A34",a.fillRect(0,0,256,256);const w=["#2B3D2A","#445C3E","#4F6946","#253524"];for(let S=0;S<240;S++)a.fillStyle=w[Math.floor(i()*w.length)],a.beginPath(),a.ellipse(i()*256,i()*256,5+i()*9,3+i()*5,i()*Math.PI,0,Math.PI*2),a.fill();return xe(a,256,256,i,.07),ye(_,1,1)})(),F=(()=>{const[_,a]=fe(256,256);a.fillStyle="#4B5E52",a.fillRect(0,0,256,256);const w=["#DCE6EC","#EFF5F8","#3B4F42","#BACAD2"];for(let S=0;S<240;S++)a.fillStyle=w[Math.floor(i()*w.length)],a.beginPath(),a.ellipse(i()*256,i()*256,6+i()*10,4+i()*6,i()*Math.PI,0,Math.PI*2),a.fill();return xe(a,256,256,i,.06),ye(_,1,1)})(),Q=(()=>{const[_,a]=fe(128,128);return a.fillStyle="#333438",a.fillRect(0,0,128,128),xe(a,128,128,i,.12),ye(_,1,1)})(),et=(()=>{const[_,a]=fe(256,256);a.fillStyle="#4B3E35",a.fillRect(0,0,256,256);for(let w=0;w<8;w++){const S=w*32;for(let D=0;D<8;D++){const V=D*32+w%2*16-16,X=(i()-.5)*18;a.fillStyle=`rgb(${78+X}, ${64+X*.8}, ${55+X*.7})`,a.fillRect(V,S,30,30),a.strokeStyle="rgba(26, 20, 16, 0.52)",a.strokeRect(V,S,30,30)}}return xe(a,256,256,i,.08),ye(_,2,2)})(),ct=(()=>{const[_,a]=fe(256,256);return a.fillStyle="#E6EEF2",a.fillRect(0,0,256,256),xe(a,256,256,i,.06),ye(_,1,1)})(),lt=(()=>{const[_,a]=fe(128,128);return a.fillStyle="#B89468",a.fillRect(0,0,128,128),a.fillStyle="#9C7A52",a.fillRect(0,58,128,12),a.strokeStyle="rgba(66, 46, 24, 0.48)",a.lineWidth=3,a.strokeRect(2,2,124,124),xe(a,128,128,i,.1),ye(_,1,1)})(),ht=(()=>{const[_,a]=fe(128,96);return a.fillStyle="#D9E4E8",a.fillRect(0,0,128,54),a.fillStyle="#849A5C",a.fillRect(0,54,128,42),a.fillStyle="#963C2E",a.fillRect(46,42,34,24),a.fillStyle="#4A3C32",a.beginPath(),a.moveTo(40,44),a.lineTo(63,26),a.lineTo(86,44),a.fill(),a.fillStyle="#F2E8D5",a.fillRect(58,50,8,8),xe(a,128,96,i,.08),ye(_,1,1,!0)})(),yt=(()=>{const[_,a]=fe(128,128),w=a.createRadialGradient(64,64,6,64,64,58);w.addColorStop(0,"rgba(28, 18, 10, 0.52)"),w.addColorStop(.6,"rgba(28, 18, 10, 0.24)"),w.addColorStop(1,"rgba(28, 18, 10, 0)"),a.fillStyle=w,a.fillRect(0,0,128,128);const S=new ps(_);return S.colorSpace=nn,S})(),dt=(()=>{const[_,a]=fe(256,256);a.fillStyle="#8FA07F",a.fillRect(0,0,256,256),a.strokeStyle="#53432E",a.lineWidth=6,a.strokeRect(18,18,220,220),a.fillStyle="#D5B57B",a.fillRect(28,28,200,200),a.strokeStyle="#6E7F5E",a.lineWidth=4,a.strokeRect(36,36,184,184),a.strokeStyle="#4B3624",a.lineWidth=2.5,a.beginPath(),a.moveTo(128,198),a.quadraticCurveTo(116,140,128,72),a.stroke(),a.fillStyle="#5E784B";for(const[w,S,D]of[[104,154,-.6],[152,154,.6],[96,118,-.5],[160,118,.5]])a.save(),a.translate(w,S),a.rotate(D),a.beginPath(),a.ellipse(0,0,20,9,0,0,Math.PI*2),a.fill(),a.stroke(),a.restore();a.fillStyle="#B8543A";for(let w=0;w<6;w++){const S=w/6*Math.PI*2;a.beginPath(),a.arc(128+Math.cos(S)*16,86+Math.sin(S)*16,12,0,Math.PI*2),a.fill(),a.stroke()}return a.fillStyle="#E5B85B",a.beginPath(),a.arc(128,86,11,0,Math.PI*2),a.fill(),a.stroke(),a.fillStyle="#38312B",a.fillRect(4,52,30,10),a.fillRect(4,192,30,10),xe(a,256,256,i,.1),ye(_,1,1,!0)})(),zt=(()=>{const[_,a]=fe(256,256);a.fillStyle="#B6844E",a.fillRect(0,0,256,256);for(let w=0;w<5;w++){const S=w*51;a.fillStyle=w%2===0?"rgba(138, 92, 46, 0.25)":"rgba(232, 188, 130, 0.18)",a.fillRect(0,S,256,51),a.strokeStyle="rgba(54, 34, 18, 0.55)",a.lineWidth=2,a.beginPath(),a.moveTo(0,S),a.lineTo(256,S),a.stroke();for(let D=0;D<6;D++){a.strokeStyle="rgba(66, 42, 20, 0.22)",a.lineWidth=1.2,a.beginPath();const V=S+8+D*7;a.moveTo(0,V),a.bezierCurveTo(85,V+(i()-.5)*8,170,V+(i()-.5)*8,256,V),a.stroke()}}for(const[w,S,D]of[[68,84,24],[185,166,18],[142,58,14]])a.strokeStyle="rgba(58, 36, 18, 0.34)",a.lineWidth=3,a.beginPath(),a.arc(w,S,D,0,Math.PI*2),a.stroke();for(let w=0;w<18;w++){a.strokeStyle="rgba(48, 28, 14, 0.38)",a.lineWidth=1.2;const S=20+i()*210,D=15+i()*220;a.beginPath(),a.moveTo(S,D),a.lineTo(S+(i()-.5)*28,D+(i()-.5)*14),a.stroke()}return xe(a,256,256,i,.11),ye(_,1,1)})(),$t=(()=>{const[_,a]=fe(256,256);a.fillStyle="#332E2A",a.fillRect(0,0,256,256),a.strokeStyle="#534B44",a.lineWidth=5,a.strokeRect(14,14,228,228),a.strokeStyle="#201C19",a.lineWidth=3,a.strokeRect(22,22,212,212);for(let w=0;w<420;w++)a.fillStyle=i()>.5?"rgba(110, 96, 84, 0.16)":"rgba(16, 12, 10, 0.28)",a.fillRect(i()*256,i()*256,2+i()*4,2+i()*4);return a.strokeStyle="rgba(118, 106, 94, 0.42)",a.lineWidth=2.5,a.beginPath(),a.ellipse(128,128,56,36,0,0,Math.PI*2),a.stroke(),xe(a,256,256,i,.08),ye(_,1,1,!0)})(),ne=(()=>{const[_,a]=fe(256,160);a.fillStyle="#5B3A24",a.fillRect(0,0,256,160),a.strokeStyle="#2D1A0E",a.lineWidth=6,a.strokeRect(4,4,248,152),a.fillStyle="#D8C59E",a.fillRect(18,20,118,92),a.strokeStyle="rgba(92, 68, 42, 0.45)",a.lineWidth=2;for(let S=22;S<136;S+=6)a.beginPath(),a.moveTo(S,20),a.lineTo(S,112),a.stroke();for(let S=24;S<112;S+=6)a.beginPath(),a.moveTo(18,S),a.lineTo(136,S),a.stroke();const w=a.createLinearGradient(148,22,238,96);w.addColorStop(0,"#FFE394"),w.addColorStop(1,"#F2A83B"),a.fillStyle=w,a.fillRect(148,24,90,56),a.strokeStyle="#382212",a.lineWidth=3,a.strokeRect(148,24,90,56),a.strokeStyle="#4E2E14",a.lineWidth=1.5;for(let S=156;S<=230;S+=8)a.beginPath(),a.moveTo(S,48),a.lineTo(S,58),a.stroke();a.strokeStyle="#B83024",a.lineWidth=2.5,a.beginPath(),a.moveTo(192,26),a.lineTo(192,78),a.stroke();for(const S of[46,108,170,218])a.fillStyle="#C99A49",a.beginPath(),a.arc(S,134,11,0,Math.PI*2),a.fill(),a.strokeStyle="#3A2412",a.lineWidth=2,a.stroke();return xe(a,256,160,i,.06),ye(_,1,1,!0)})(),Me=(()=>{const[_,a]=fe(256,160);a.fillStyle="#5C7485",a.fillRect(0,0,256,160),a.strokeStyle="rgba(32, 42, 50, 0.45)",a.lineWidth=2;for(const w of[40,80,120])a.beginPath(),a.moveTo(0,w),a.lineTo(256,w),a.stroke();return a.strokeStyle="#D5BC88",a.lineWidth=3,a.strokeRect(16,16,224,128),a.fillStyle="#2B2622",a.fillRect(42,0,16,135),a.fillRect(198,0,16,135),a.beginPath(),a.arc(128,48,12,0,Math.PI*2),a.fill(),xe(a,256,160,i,.1),ye(_,1,1,!0)})(),Ve=(()=>{const[_,a]=fe(256,160);a.clearRect(0,0,256,160);const w=["#8F3B2E","#D5B57B","#5E7552","#4F697A","#C88D48","#E2D4B8","#8F3B2E","#5E7552"];for(let D=0;D<w.length;D++){const V=120-D*13,X=72-D*7.8;if(V<=6||X<=4)break;a.fillStyle=w[D],a.beginPath(),a.ellipse(128,80,V,X,0,0,Math.PI*2),a.fill(),a.strokeStyle="rgba(54, 34, 18, 0.42)",a.lineWidth=2,a.setLineDash([5,3]),a.stroke(),a.setLineDash([])}const S=new ps(_);return S.colorSpace=nn,S.needsUpdate=!0,S})(),xt=(()=>{const[_,a]=fe(128,128);a.fillStyle="#9C4B3B",a.fillRect(0,0,128,128),a.strokeStyle="rgba(242, 224, 198, 0.45)",a.lineWidth=2;for(let w=8;w<128;w+=16)for(let S=0;S<128;S+=16)a.beginPath(),a.moveTo(S,w),a.lineTo(S+8,w+6),a.lineTo(S+16,w),a.stroke();return xe(a,128,128,i,.08),ye(_,2,2)})(),Lt=(()=>{const[_,a]=fe(128,160);a.fillStyle="#5C3D24",a.fillRect(0,0,128,160),a.fillStyle="#F2E8D2",a.fillRect(14,14,100,132),a.strokeStyle="#9B8768",a.lineWidth=2,a.strokeRect(20,20,88,120),a.strokeStyle="#4B633C",a.lineWidth=2.5,a.beginPath(),a.moveTo(64,132),a.quadraticCurveTo(56,86,66,38),a.stroke(),a.fillStyle="#658050";for(const[w,S,D]of[[50,102,-.6],[76,94,.6],[48,72,-.5],[78,66,.5]])a.save(),a.translate(w,S),a.rotate(D),a.beginPath(),a.ellipse(0,0,12,5,0,0,Math.PI*2),a.fill(),a.restore();a.fillStyle="#C4503B";for(const[w,S]of[[66,38],[54,48],[76,50],[62,58]])a.beginPath(),a.arc(w,S,6,0,Math.PI*2),a.fill();return xe(a,128,160,i,.08),ye(_,1,1,!0)})(),qt=(()=>{const[_,a]=fe(256,256);a.fillStyle="#6E695E",a.fillRect(0,0,256,256);for(let w=0;w<8;w++){const S=w*32,D=w%2*20;for(let V=-1;V<7;V++){const X=V*42+D,it=110+Math.floor(i()*44);a.fillStyle=`rgb(${it}, ${it-4}, ${it-10})`,a.beginPath(),a.roundRect(X+2,S+2,38,28,6),a.fill(),a.strokeStyle="rgba(42, 36, 28, 0.55)",a.lineWidth=2,a.stroke(),i()>.65&&(a.fillStyle="rgba(92, 118, 62, 0.45)",a.beginPath(),a.arc(X+12+i()*18,S+24,6+i()*6,0,Math.PI*2),a.fill())}}return xe(a,256,256,i,.1),ye(_,2,1)})(),Bt=(()=>{const[_,a]=fe(64,64),w=a.createLinearGradient(0,0,0,64);w.addColorStop(0,"rgba(30, 18, 8, 0.42)"),w.addColorStop(.5,"rgba(30, 18, 8, 0.14)"),w.addColorStop(1,"rgba(30, 18, 8, 0)"),a.fillStyle=w,a.fillRect(0,0,64,64);const S=new ps(_);return S.colorSpace=nn,S})(),ue=(()=>{const[_,a]=fe(128,128),w=a.createRadialGradient(64,64,2,64,64,60);w.addColorStop(0,"rgba(255, 240, 195, 0.95)"),w.addColorStop(.35,"rgba(255, 192, 92, 0.45)"),w.addColorStop(1,"rgba(255, 160, 60, 0)"),a.fillStyle=w,a.fillRect(0,0,128,128);const S=new ps(_);return S.colorSpace=nn,S})(),Jt=(()=>{const[_,a]=fe(512,512),w=a.createLinearGradient(0,0,512,512);w.addColorStop(0,"#BC8954"),w.addColorStop(.5,"#A97442"),w.addColorStop(1,"#986536"),a.fillStyle=w,a.fillRect(0,0,512,512);const S=4,D=512/S;for(let V=0;V<S;V++){const X=V*D;a.fillStyle=V%2===0?"rgba(255, 224, 172, 0.14)":"rgba(62, 34, 14, 0.11)",a.fillRect(0,X,512,D),a.strokeStyle="rgba(48, 28, 14, 0.48)",a.lineWidth=2.2,a.beginPath(),a.moveTo(0,X+1);for(let it=32;it<=512;it+=32)a.lineTo(it,X+1+(i()-.5)*2.2);a.stroke(),a.strokeStyle="rgba(248, 218, 168, 0.34)",a.lineWidth=1.4,a.beginPath(),a.moveTo(0,X+4),a.lineTo(512,X+4),a.stroke()}for(let V=0;V<68;V++){const X=i()*512,it=i()>.38;a.strokeStyle=it?"rgba(54, 30, 14, 0.28)":"rgba(242, 206, 152, 0.24)",a.lineWidth=it?1.2+i()*1.4:1+i()*1.2,a.beginPath(),a.moveTo(0,X),a.bezierCurveTo(170,X+(i()-.5)*18,340,X+(i()-.5)*18,512,X+(i()-.5)*8),a.stroke()}for(let V=0;V<5;V++){const X=54+i()*404,it=44+i()*424,Ct=14+i()*16,nt=6+i()*6;for(let pt=3;pt>=1;pt--)a.strokeStyle=pt===1?"rgba(42, 22, 10, 0.58)":"rgba(66, 38, 18, 0.32)",a.lineWidth=1.5,a.beginPath(),a.ellipse(X,it,Ct*(pt/3),nt*(pt/3),(i()-.5)*.2,0,Math.PI*2),a.stroke()}return a.strokeStyle="rgba(48, 28, 14, 0.36)",a.lineWidth=6,a.strokeRect(3,3,506,506),xe(a,512,512,i,.09),ye(_,1,1)})(),te=(()=>{const[_,a]=fe(512,512),w=a.createLinearGradient(0,0,512,512);w.addColorStop(0,"#E8DAC1"),w.addColorStop(.55,"#DECBA9"),w.addColorStop(1,"#CEB58E"),a.fillStyle=w,a.fillRect(0,0,512,512);for(let S=0;S<60;S++){const D=i()*512;a.strokeStyle=i()>.45?"rgba(138, 96, 56, 0.16)":"rgba(255, 248, 236, 0.26)",a.lineWidth=1.5+i()*2.5,a.beginPath(),a.moveTo(0,D),a.quadraticCurveTo(256,D+(i()-.5)*10,512,D),a.stroke()}return a.strokeStyle="rgba(56, 36, 20, 0.38)",a.lineWidth=5,a.strokeRect(4,4,504,504),xe(a,512,512,i,.08),ye(_,1,1)})(),Ot=(()=>{const[_,a]=fe(256,128);a.fillStyle="#C9954E",a.fillRect(0,0,256,128),a.fillStyle="#D7A862",a.fillRect(14,14,228,100),a.strokeStyle="#3C2414",a.lineWidth=3.5,a.strokeRect(6,6,244,116),a.strokeStyle="rgba(60, 36, 20, 0.65)",a.lineWidth=2,a.strokeRect(16,16,224,96);for(const[w,S]of[[30,30],[226,30],[30,98],[226,98]])a.fillStyle="#7A4B2E",a.beginPath(),a.arc(w,S,4.5,0,Math.PI*2),a.fill(),a.fillStyle="#F2E5C9",a.beginPath(),a.arc(w,S,2,0,Math.PI*2),a.fill();return xe(a,256,128,i,.08),ye(_,1,1,!0)})(),Te=(()=>{const[_,a]=fe(256,128);a.fillStyle="#788E6D",a.fillRect(0,0,256,128),a.fillStyle="#E8DAC0",a.fillRect(16,16,224,96),a.strokeStyle="#332012",a.lineWidth=3.8,a.strokeRect(5,5,246,118),a.strokeStyle="#4B321E",a.lineWidth=2.2,a.strokeRect(16,16,224,96);for(const w of[-1,1]){const S=128+w*66;a.strokeStyle="#536D48",a.lineWidth=2.4,a.beginPath(),a.moveTo(S-w*26,68),a.quadraticCurveTo(S,48,S+w*24,66),a.stroke(),a.fillStyle="#6B885A";for(const[D,V,X]of[[-12,-6,-.5],[10,-8,.5],[0,8,.1]])a.save(),a.translate(S+D*w,64+V),a.rotate(X*w),a.beginPath(),a.ellipse(0,0,8,4,0,0,Math.PI*2),a.fill(),a.restore();a.fillStyle="#B84D38";for(let D=0;D<5;D++){const V=D/5*Math.PI*2;a.beginPath(),a.arc(S+Math.cos(V)*7,62+Math.sin(V)*7,4.5,0,Math.PI*2),a.fill()}a.fillStyle="#E6B655",a.beginPath(),a.arc(S,62,4.2,0,Math.PI*2),a.fill(),a.strokeStyle="#3B2414",a.lineWidth=1.2,a.stroke()}return xe(a,256,128,i,.08),ye(_,1,1,!0)})(),we=(()=>{const[_,a]=fe(512,512),w=6,S=5,D=512/w,V=512/S,X=["#7C9068","#C89B58","#6B828C","#DFD1B4","#94A37A","#B57B4C"];for(let it=0;it<S;it++)for(let Ct=0;Ct<w;Ct++){const nt=Ct*D,pt=it*V,Ht=X[(it*3+Ct*2+it%2)%X.length];a.fillStyle=Ht,a.fillRect(nt,pt,D+1,V+1);const Kt=a.createRadialGradient(nt+D*.45,pt+V*.4,4,nt+D*.5,pt+V*.5,D*.72);Kt.addColorStop(0,"rgba(255, 248, 232, 0.18)"),Kt.addColorStop(1,"rgba(48, 30, 16, 0.14)"),a.fillStyle=Kt,a.fillRect(nt,pt,D,V);const Tt=(it+Ct*2)%4;if(Tt===0){a.strokeStyle="rgba(248, 238, 218, 0.28)",a.lineWidth=2;for(let oe=nt+10;oe<nt+D-6;oe+=12)a.beginPath(),a.moveTo(oe,pt+6),a.lineTo(oe,pt+V-6),a.stroke()}else if(Tt===1){a.fillStyle="rgba(252, 244, 224, 0.34)";for(let oe=pt+18;oe<pt+V-10;oe+=22)for(let ge=nt+16;ge<nt+D-10;ge+=22)a.beginPath(),a.arc(ge,oe,2.6,0,Math.PI*2),a.fill()}else Tt===2&&(a.strokeStyle="rgba(54, 34, 18, 0.28)",a.lineWidth=1.6,a.beginPath(),a.moveTo(nt+D/2,pt+18),a.lineTo(nt+D-18,pt+V/2),a.lineTo(nt+D/2,pt+V-18),a.lineTo(nt+18,pt+V/2),a.closePath(),a.stroke());a.strokeStyle="rgba(52, 32, 18, 0.56)",a.lineWidth=2,a.strokeRect(nt,pt,D,V),a.save(),a.setLineDash([5,5]),a.strokeStyle="rgba(246, 236, 212, 0.58)",a.lineWidth=1.6,a.strokeRect(nt+5,pt+5,D-10,V-10),a.restore()}return a.strokeStyle="#566948",a.lineWidth=14,a.strokeRect(7,7,498,498),a.strokeStyle="#332012",a.lineWidth=4,a.strokeRect(2,2,508,508),xe(a,512,512,i,.09),ye(_,1,1,!0)})(),B=(()=>{const[_,a]=fe(512,512),w=6,S=5,D=512/w,V=512/S,X=["#B34E39","#EDE0C8","#78916A","#D69F52","#C56A48","#E2CEAA"];for(let it=0;it<S;it++)for(let Ct=0;Ct<w;Ct++){const nt=Ct*D,pt=it*V,Ht=(it*2+Ct+(it%2===0?0:2))%X.length;a.fillStyle=X[Ht],a.fillRect(nt,pt,D+1,V+1);const Kt=a.createRadialGradient(nt+D*.44,pt+V*.38,4,nt+D*.5,pt+V*.5,D*.7);if(Kt.addColorStop(0,"rgba(255, 250, 236, 0.24)"),Kt.addColorStop(.75,"rgba(255, 240, 215, 0.0)"),Kt.addColorStop(1,"rgba(54, 28, 16, 0.22)"),a.fillStyle=Kt,a.fillRect(nt,pt,D,V),Ht===1||Ht===5){const Tt=nt+D/2,oe=pt+V/2;a.fillStyle="#B34E39";for(let ge=0;ge<6;ge++){const Ue=ge/6*Math.PI*2;a.beginPath(),a.ellipse(Tt+Math.cos(Ue)*11,oe+Math.sin(Ue)*11,6,3.6,Ue,0,Math.PI*2),a.fill()}a.fillStyle="#E0A84B",a.beginPath(),a.arc(Tt,oe,5.5,0,Math.PI*2),a.fill(),a.strokeStyle="rgba(58, 30, 16, 0.55)",a.lineWidth=1.2,a.stroke()}else if(Ht===0||Ht===2){const Tt=nt+D/2,oe=pt+V/2;a.strokeStyle="rgba(248, 236, 212, 0.55)",a.lineWidth=2,a.beginPath(),a.moveTo(Tt,oe-16),a.lineTo(Tt+16,oe),a.lineTo(Tt,oe+16),a.lineTo(Tt-16,oe),a.closePath(),a.stroke(),a.fillStyle="rgba(248, 236, 212, 0.65)",a.beginPath(),a.arc(Tt,oe,3.2,0,Math.PI*2),a.fill()}a.strokeStyle="rgba(54, 28, 16, 0.62)",a.lineWidth=2.2,a.strokeRect(nt,pt,D,V),a.save(),a.setLineDash([5,5]),a.strokeStyle="rgba(250, 240, 218, 0.65)",a.lineWidth=1.6,a.strokeRect(nt+6,pt+6,D-12,V-12),a.restore()}return a.strokeStyle="#993E2D",a.lineWidth=16,a.strokeRect(8,8,496,496),a.strokeStyle="#331D11",a.lineWidth=4.5,a.strokeRect(2,2,508,508),xe(a,512,512,i,.09),ye(_,1,1,!0)})(),cn=(()=>{const[_,a]=fe(256,256),w=a.createRadialGradient(128,122,16,128,128,148);w.addColorStop(0,"#F7EFE0"),w.addColorStop(.72,"#EAE0CB"),w.addColorStop(1,"#D2C2A6"),a.fillStyle=w,a.fillRect(0,0,256,256),a.strokeStyle="rgba(130, 108, 82, 0.12)",a.lineWidth=1;for(let S=0;S<256;S+=6)a.beginPath(),a.moveTo(0,S),a.lineTo(256,S),a.stroke(),a.beginPath(),a.moveTo(S,0),a.lineTo(S,256),a.stroke();return a.strokeStyle="rgba(155, 76, 56, 0.42)",a.lineWidth=2.5,a.setLineDash([6,4]),a.strokeRect(18,18,220,220),a.setLineDash([]),a.strokeStyle="rgba(72, 50, 32, 0.22)",a.lineWidth=3,a.beginPath(),a.moveTo(64,124),a.quadraticCurveTo(128,138,192,122),a.stroke(),xe(a,256,256,i,.08),ye(_,1,1,!0)})(),St=(()=>{const[_,a]=fe(512,512),w=a.createLinearGradient(0,0,0,360);w.addColorStop(0,"#E3D4B4"),w.addColorStop(.5,"#EADEC2"),w.addColorStop(1,"#DCCAA6"),a.fillStyle=w,a.fillRect(0,0,512,512);for(let S=0;S<512;S+=32)a.fillStyle=S/32%2===0?"rgba(196, 174, 136, 0.16)":"rgba(255, 248, 232, 0.12)",a.fillRect(S,0,14,350);for(let S=0;S<4;S++)for(let D=0;D<6;D++){const V=D*86+(S%2===0?28:70),X=S*82+44;if(!(X>325)){a.strokeStyle="rgba(104, 120, 86, 0.52)",a.lineWidth=1.8,a.beginPath(),a.moveTo(V,X+14),a.quadraticCurveTo(V-4,X,V+2,X-14),a.stroke(),a.fillStyle="rgba(116, 134, 96, 0.48)";for(const[it,Ct,nt]of[[-6,2,-.5],[6,-2,.5]])a.save(),a.translate(V+it,X+Ct),a.rotate(nt),a.beginPath(),a.ellipse(0,0,6,3,0,0,Math.PI*2),a.fill(),a.restore();a.fillStyle="rgba(184, 118, 62, 0.55)",a.beginPath(),a.arc(V+2,X-15,3.6,0,Math.PI*2),a.fill()}}return jr(a,512,512,"#CFC5AC","rgba(62, 44, 26, 0.32)","#8E6A45"),a.fillStyle="#7A5837",a.fillRect(0,0,512,12),a.fillStyle="rgba(42, 24, 12, 0.48)",a.fillRect(0,12,512,3),xe(a,512,512,i,.11),ye(_,1.4,1)})(),At=(()=>{const[_,a]=fe(512,256);a.clearRect(0,0,512,256);const w=44,S=26,D=424,V=204;a.strokeStyle="#DFD1B4",a.lineWidth=3;for(let Ct=S+12;Ct<=S+V-12;Ct+=11){const nt=(i()-.5)*6;a.beginPath(),a.moveTo(w+2,Ct),a.lineTo(w-28+nt,Ct+(i()-.5)*5),a.stroke(),a.beginPath(),a.moveTo(w+D-2,Ct),a.lineTo(w+D+28+nt,Ct+(i()-.5)*5),a.stroke()}a.strokeStyle="rgba(54, 34, 18, 0.45)",a.lineWidth=1.2;for(let Ct=S+12;Ct<=S+V-12;Ct+=11)a.beginPath(),a.moveTo(w-2,Ct+1.5),a.lineTo(w-24,Ct+1.5),a.stroke(),a.beginPath(),a.moveTo(w+D+2,Ct+1.5),a.lineTo(w+D+24,Ct+1.5),a.stroke();a.save(),a.beginPath(),a.roundRect(w,S,D,V,28),a.clip();const X=[{w:34,col:"#A84E3B"},{w:18,col:"#E5D5B6"},{w:28,col:"#778D64"},{w:16,col:"#D29A4E"},{w:40,col:"#DFCEAE"},{w:26,col:"#677E86"},{w:18,col:"#A84E3B"},{w:64,col:"#E4D4B4"},{w:18,col:"#A84E3B"},{w:26,col:"#677E86"},{w:40,col:"#DFCEAE"},{w:16,col:"#D29A4E"},{w:28,col:"#778D64"},{w:18,col:"#E5D5B6"},{w:44,col:"#A84E3B"}];let it=w;for(const Ct of X){a.fillStyle=Ct.col,a.fillRect(it,S,Ct.w+1,V),a.strokeStyle="rgba(48, 30, 16, 0.22)",a.lineWidth=1.5;for(let nt=S+6;nt<S+V;nt+=9)a.beginPath(),a.moveTo(it,nt),a.lineTo(it+Ct.w,nt+(i()-.5)*2.5),a.stroke();it+=Ct.w}return xe(a,512,256,i,.08),a.restore(),a.strokeStyle="#3B2414",a.lineWidth=4,a.beginPath(),a.roundRect(w,S,D,V,28),a.stroke(),ye(_,1,1,!0)})(),mt=(()=>{const[_,a]=fe(512,512),w=a.createLinearGradient(0,0,0,340);w.addColorStop(0,"#DFCDA8"),w.addColorStop(.55,"#E7D8B7"),w.addColorStop(1,"#D5BF96"),a.fillStyle=w,a.fillRect(0,0,512,512);for(let S=0;S<28;S++){const D=i()*512,V=i()*320,X=26+i()*44;a.fillStyle=S%2===0?"rgba(190, 152, 98, 0.11)":"rgba(255, 248, 232, 0.11)",a.beginPath(),a.arc(D,V,X,0,Math.PI*2),a.fill()}for(const S of[6,254,502])a.fillStyle="rgba(138, 98, 58, 0.28)",a.fillRect(S,14,10,326),a.strokeStyle="rgba(54, 34, 18, 0.26)",a.lineWidth=1.4,a.beginPath(),a.moveTo(S,14),a.lineTo(S,340),a.moveTo(S+10,14),a.lineTo(S+10,340),a.stroke();return jr(a,512,512,"#C8A572","rgba(58, 36, 18, 0.36)","#7C5532"),a.fillStyle="#734E2E",a.fillRect(0,0,512,14),a.fillStyle="rgba(42, 24, 12, 0.52)",a.fillRect(0,14,512,3),xe(a,512,512,i,.11),ye(_,1.4,1)})(),Ft=(()=>{const[_,a]=fe(512,512),w=a.createLinearGradient(0,0,0,345);w.addColorStop(0,"#DFE0CE"),w.addColorStop(.5,"#E7E4D1"),w.addColorStop(1,"#D7D2BA"),a.fillStyle=w,a.fillRect(0,0,512,512);for(let S=0;S<512;S+=28)a.fillStyle=S/28%2===0?"rgba(136, 150, 120, 0.15)":"rgba(255, 250, 238, 0.14)",a.fillRect(S,12,12,336);for(let S=0;S<4;S++)for(let D=0;D<7;D++){const V=D*74+(S%2===0?22:58),X=S*76+48;X>320||(a.fillStyle="rgba(116, 134, 98, 0.42)",a.beginPath(),a.moveTo(V,X-6),a.lineTo(V+5,X),a.lineTo(V,X+6),a.lineTo(V-5,X),a.closePath(),a.fill(),a.fillStyle="rgba(176, 102, 62, 0.36)",a.beginPath(),a.arc(V,X,1.8,0,Math.PI*2),a.fill())}return jr(a,512,512,"#B6BE9F","rgba(48, 42, 28, 0.34)","#825D3B"),a.fillStyle="#755233",a.fillRect(0,0,512,13),a.fillStyle="rgba(42, 24, 12, 0.50)",a.fillRect(0,13,512,3),xe(a,512,512,i,.1),ye(_,1.3,1)})(),gt=(()=>{const[_,a]=fe(512,256);a.clearRect(0,0,512,256);const w=38,S=22,D=436,V=212;a.strokeStyle="#D8C7A6",a.lineWidth=3;for(let Ct=S+12;Ct<=S+V-12;Ct+=12){const nt=(i()-.5)*5;a.beginPath(),a.moveTo(w+2,Ct),a.lineTo(w-22+nt,Ct+(i()-.5)*4),a.stroke(),a.beginPath(),a.moveTo(w+D-2,Ct),a.lineTo(w+D+22+nt,Ct+(i()-.5)*4),a.stroke()}a.save(),a.beginPath(),a.roundRect(w,S,D,V,24),a.clip();const X=[{w:38,col:"#697D5B"},{w:16,col:"#DFCEAC"},{w:22,col:"#A34A38"},{w:16,col:"#D29B4F"},{w:54,col:"#778A68"},{w:18,col:"#DFCEAC"},{w:34,col:"#5E726B"},{w:40,col:"#7A8C6B"},{w:34,col:"#5E726B"},{w:18,col:"#DFCEAC"},{w:54,col:"#778A68"},{w:16,col:"#D29B4F"},{w:22,col:"#A34A38"},{w:16,col:"#DFCEAC"},{w:42,col:"#697D5B"}];let it=w;for(const Ct of X){a.fillStyle=Ct.col,a.fillRect(it,S,Ct.w+1,V),a.strokeStyle="rgba(46, 28, 14, 0.22)",a.lineWidth=1.5;for(let nt=S+6;nt<S+V;nt+=9)a.beginPath(),a.moveTo(it,nt),a.lineTo(it+Ct.w,nt+(i()-.5)*2.5),a.stroke();it+=Ct.w}for(let Ct=0;Ct<40;Ct++)a.fillStyle="rgba(228, 196, 140, 0.34)",a.beginPath(),a.arc(w+60+i()*(D-120),S+30+i()*(V-60),1.5+i()*2.2,0,Math.PI*2),a.fill();return xe(a,512,256,i,.08),a.restore(),a.strokeStyle="#382212",a.lineWidth=4,a.beginPath(),a.roundRect(w,S,D,V,24),a.stroke(),ye(_,1,1,!0)})(),I=(()=>{const[_,a]=fe(256,256);a.fillStyle="#EFE3C6",a.fillRect(0,0,256,256),a.strokeStyle="rgba(90, 118, 132, 0.18)",a.lineWidth=1;for(let w=24;w<256;w+=24)a.beginPath(),a.moveTo(w,12),a.lineTo(w,244),a.stroke(),a.beginPath(),a.moveTo(12,w),a.lineTo(244,w),a.stroke();return a.strokeStyle="#4B321C",a.lineWidth=4,a.strokeRect(10,10,236,236),a.strokeStyle="#3B2718",a.lineWidth=3.5,a.beginPath(),a.moveTo(46,74),a.lineTo(46,200),a.moveTo(46,140),a.lineTo(108,140),a.lineTo(108,200),a.moveTo(46,92),a.lineTo(96,92),a.moveTo(46,114),a.lineTo(96,114),a.stroke(),a.beginPath(),a.moveTo(146,126),a.lineTo(182,86),a.lineTo(218,126),a.strokeRect(156,126,52,66),a.stroke(),a.beginPath(),a.arc(182,152,10,0,Math.PI*2),a.stroke(),a.lineWidth=2,a.beginPath(),a.moveTo(36,42),a.lineTo(132,42),a.moveTo(36,54),a.lineTo(102,54),a.stroke(),a.fillStyle="#B54032",a.beginPath(),a.arc(128,24,9,0,Math.PI*2),a.fill(),a.strokeStyle="#3B1E14",a.lineWidth=2,a.stroke(),xe(a,256,256,i,.09),ye(_,1,1)})();return{faluRed:t,wornPlaster:e,cleanPlaster:n,dustyFloor:s,allmogeCupboard:r,bookshelfTex:o,kitchenWallpaper:l,bedroomWallpaper:c,workshopWall:d,entryWallpaper:h,pineFloor:u,summerTerrain:M,winterTerrain:g,stoneFoundation:p,ragRug:A,woodFurniture:C,darkWood:E,quilt:U,curtainCheck:k,birchBark:N,birchFoliage:R,snowFoliage:b,spruceFoliage:T,snowSpruce:F,castIron:Q,roofShingle:et,snowRoof:ct,cardboard:lt,cottageArt:ht,contactShadow:yt,allmogePanel:dt,workbenchTop:zt,castIronRelief:$t,radioFront:ne,hallChestBlue:Me,braidedRug:Ve,knittedThrow:xt,botanicalPrint:Lt,mossyStone:qt,aoStrip:Bt,glowHalo:ue,storybookPine:Jt,storybookBirch:te,storybookFolkDrawerT1:Ot,storybookFolkDrawerT2:Te,quiltT1Patchwork:we,quiltT2Folk:B,pillowLinen:cn,bedroomWallT1:St,ragRugT1:At,workshopWallT1:mt,hallWallT1:Ft,workshopMatT1:gt,blueprintPinTex:I}}class ro{constructor(t,e,n,s,r,o=.52){ce(this,"group",new Zt);ce(this,"mesh");ce(this,"material");ce(this,"shadowMesh");ce(this,"shadowMat");ce(this,"textures",new Map);ce(this,"currentKey","");ce(this,"frame",0);ce(this,"accum",0);ce(this,"flipX",!1);ce(this,"playbackRate",1);ce(this,"craftOnTop",!1);ce(this,"seatSandwich",!1);ce(this,"currentTint",new se(16777215));for(const[h,u]of Object.entries(e)){const f=t.load(u.url);f.colorSpace=nn,f.wrapS=zi,f.wrapT=zi,f.minFilter=Gn,f.magFilter=Gn,f.generateMipmaps=!1;const m=.5/(u.frames*256);f.repeat.set(1/u.frames-m*2,1),f.offset.set(m,0),this.textures.set(h,{tex:f,def:u})}const l=new on(s,s);l.translate(0,s*.43,0);const c=this.textures.get(n);this.currentKey=n,this.material=new Be({map:c.tex,color:16777215,alphaTest:.35,transparent:!0,depthWrite:!0,side:Kn}),this.material.onBeforeCompile=h=>{h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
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
          }`)},this.material.customProgramCacheKey=()=>"hd2d-upright-foot-depth",this.mesh=new st(l,this.material),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.group.add(this.mesh);const d=new on(o*2,o*1.38);d.rotateX(-Math.PI/2),this.shadowMat=new Be({map:r,transparent:!0,depthWrite:!1,opacity:.82,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.shadowMesh=new st(d,this.shadowMat),this.shadowMesh.position.y=.014,this.group.add(this.shadowMesh)}setPlaybackRate(t){this.playbackRate=t}getAnim(){return this.currentKey}getFrame(){return this.frame}setAnim(t){if(this.currentKey===t)return;const e=this.textures.get(t);e&&(this.currentKey=t,this.frame=0,this.accum=0,this.material.map=e.tex,this.applyUV())}setCraftOnTop(t,e=15){this.craftOnTop===t&&(!t||this.mesh.renderOrder===e)||(this.craftOnTop=t,t?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!0,this.mesh.renderOrder=e):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setSeatSandwichMode(t,e=20){this.seatSandwich===t&&(!t||this.mesh.renderOrder===e)||(this.seatSandwich=t,t?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!1,this.mesh.renderOrder=e):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setDrawOnTop(t){this.setSeatSandwichMode(t)}getFlipX(){return this.flipX}setShadowVisible(t){this.shadowMesh.visible=t}setBodyVisible(t){this.mesh.visible=t}isBodyVisible(){return this.mesh.visible}setFlipX(t){this.flipX!==t&&(this.flipX=t,this.mesh.scale.x=t?-1:1)}setLighting(t,e,n){const s=Math.min(1,n*6);this.currentTint.lerp(t,s),this.material.color.copy(this.currentTint),this.shadowMat.opacity+=(e-this.shadowMat.opacity)*s}applyUV(){const t=this.textures.get(this.currentKey);if(!t)return;const e=t.def.frames,n=.5/(e*256);t.tex.repeat.set(1/e-n*2,1),t.tex.offset.set(this.frame/e+n,0)}update(t,e){const n=this.textures.get(this.currentKey);if(n){this.accum+=t*this.playbackRate;const s=1/n.def.fps;this.accum>=s&&(this.accum%=s,!(n.def.loop!==!1)&&this.frame>=n.def.frames-1?this.frame=n.def.frames-1:(this.frame=(this.frame+1)%n.def.frames,this.applyUV()))}this.mesh.quaternion.copy(e.quaternion)}}function Gf(i,t){i.setCraftOnTop(t)}const Ty={craft_wood:{url:"./sprites/player-craft-wood-strip.webp",frames:4,fps:6.2},craft_electronics:{url:"./sprites/player-craft-electronics-strip.webp",frames:4,fps:5},craft_textile:{url:"./sprites/player-craft-textile-strip.webp",frames:4,fps:5.2},craft_items:{url:"./sprites/player-craft-items-strip.webp",frames:4,fps:5.4}},Ey={ring:"#f2b53c",ringLight:"#ffe29a",inner:"#3a2a1c",portraitUrl:"",crop:{x:86,y:6,w:84,h:84},size:1.55},Ay={ring:"#6f9a8c",ringLight:"#b9d6cb",inner:"#22302c",portraitUrl:"",crop:{x:82,y:6,w:88,h:88},size:1.38},Is=256;class j0{constructor(t,e){ce(this,"group",new Zt);ce(this,"mesh");ce(this,"material");ce(this,"canvas");ce(this,"ctx");ce(this,"texture");ce(this,"portrait",null);ce(this,"facingLeft",!1);ce(this,"drawnFacingLeft",null);ce(this,"style");this.canvas=document.createElement("canvas"),this.canvas.width=Is,this.canvas.height=Is,this.ctx=this.canvas.getContext("2d"),this.texture=new ps(this.canvas),this.texture.colorSpace=nn,this.texture.minFilter=Gn,this.texture.magFilter=Gn,this.texture.generateMipmaps=!1,this.draw(e),t.load(e.portraitUrl,n=>{const s=n.image;s&&(this.portrait=s,this.drawnFacingLeft=null,this.draw(e))}),this.material=new Be({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:Kn}),this.mesh=new st(new on(e.size,e.size),this.material),this.mesh.renderOrder=60,this.mesh.frustumCulled=!1,this.group.add(this.mesh),this.group.visible=!1,this.style=e}setFacingLeft(t){this.facingLeft=t}placeAt(t,e,n){this.group.position.set(t,n+.12,e)}update(t){this.group.visible&&(this.drawnFacingLeft!==this.facingLeft&&this.draw(this.style),this.mesh.quaternion.copy(t.quaternion))}draw(t){const e=this.ctx,n=Is/2,s=92;e.clearRect(0,0,Is,Is),e.save(),e.shadowColor="rgba(0,0,0,0.55)",e.shadowBlur=18,e.shadowOffsetY=8,e.beginPath(),e.arc(n,n,s,0,Math.PI*2),e.fillStyle="#1b140e",e.fill(),e.restore(),e.beginPath(),e.arc(n,n,s,0,Math.PI*2),e.fillStyle="#1d1610",e.fill();const r=e.createLinearGradient(0,n-s,0,n+s);r.addColorStop(0,t.ringLight),r.addColorStop(.55,t.ring),r.addColorStop(1,t.ring),e.beginPath(),e.arc(n,n,s-6,0,Math.PI*2),e.fillStyle=r,e.fill();const o=s-20;if(e.save(),e.beginPath(),e.arc(n,n,o,0,Math.PI*2),e.clip(),e.fillStyle=t.inner,e.fillRect(0,0,Is,Is),this.portrait){const{x:d,y:h,w:u,h:f}=t.crop,m=o*2;e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",this.facingLeft&&(e.translate(Is,0),e.scale(-1,1)),e.drawImage(this.portrait,d,h,u,f,n-o,n-o+4,m,m)}e.restore(),e.beginPath(),e.arc(n,n,o+1.5,0,Math.PI*2),e.lineWidth=3,e.strokeStyle="rgba(20,14,9,0.85)",e.stroke();const l=this.facingLeft?-1:1,c=n+l*(s-12);e.beginPath(),e.moveTo(c+l*9,n),e.lineTo(c-l*6,n-11),e.lineTo(c-l*6,n+11),e.closePath(),e.fillStyle="#fff6df",e.fill(),e.lineWidth=3,e.strokeStyle="#1d1610",e.stroke(),this.drawnFacingLeft=this.facingLeft,this.texture.needsUpdate=!0}}const yr=[{id:"bondgard_mjolk",index:1,name:"Mjölkgård vid skog",shortName:"Mjölkgård",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster",icon:"🏡",ready:!0,tagline:"Faluröd timmergård vid skogsbrynet · Kohage med ligghall, hönsgård & stenbrunn",mirrorX:!1,features:{scale:"large",nearWater:!1,animalSlots:["kohage","honsgard"],builtInStoveDead:!0,additionSlots:["Vedspis / Kök","Verkstad","Sovrum & Radio","Kohage med ligghall","Hönsgård","Odlingsbäddar","Stenbrunn"]},spawns:{player:{x:-3.1,z:-1.35},erik:{x:1.2,z:5.2},cat:{x:2.4,z:-1.8},erikSpots:[{x:1.2,z:5.2},{x:-4.2,z:5.2},{x:2.6,z:1.05},{x:-3.2,z:-1.1},{x:3.1,z:-2.05},{x:7.4,z:2},{x:-8,z:2.2}]},stationLabels:{wellLabel:"Stenbrunn",wellAction:"Hämta vatten",wellToast:"Hämtar friskt källvatten ur stenbrunnen",wellCold:"Uppgradera Gård till T2 för att bygga stenbrunnen",utekokLabel:"Utekök",utekokAction:"Laga mat ute",utekokToast:"Kokar varm soppa vid uteköket",utekokCold:"Uppgradera Gård till T1 för att bygga uteköket"}},{id:"bondgard_sjo",index:2,name:"Gård vid sjö",shortName:"Gård vid sjö",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster · Nära vatten",icon:"🌊",ready:!0,tagline:"Ockragul sjögård med brygga · Sjöpump för råvatten, tvättplats vid vattnet & fiskrökeri",mirrorX:!0,features:{scale:"large",nearWater:!0,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["Sjövänt kök","Båt- & fiskeverkstad","Kustsovrum","Vattenbrygga & Sjöpump","Tvättplats vid sjön","Rökeri & Utekök"]},spawns:{player:{x:3.1,z:-1.35},erik:{x:-1.4,z:5.2},cat:{x:-2.4,z:-1.8},erikSpots:[{x:-1.4,z:5.2},{x:3.6,z:5.1},{x:-2.6,z:1.05},{x:3.2,z:-1.1},{x:-3.1,z:-2.05},{x:-7.8,z:2.2},{x:6.2,z:4.8}]},stationLabels:{wellLabel:"Sjöpump & Brygga",wellAction:"Hämta sjövatten",wellToast:"Pumpar upp råvatten vid sjöbryggan (kokas i köket)",wellCold:"Uppgradera Gård till T2 för handpump vid bryggan",utekokLabel:"Rökeri & Utekök",utekokAction:"Rök & laga mat",utekokToast:"Röker fisk och kokar soppa vid sjökanten",utekokCold:"Uppgradera Gård till T1 för att bygga rökeri & utekök"}},{id:"bondgard_hast",index:3,name:"Hästgård nära småby",shortName:"Hästgård",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster",icon:"🐴",ready:!0,tagline:"Grangrön & rödmålad hästgård · Hästhage med vindskydd, sadelkammare & rutigt bondkök",mirrorX:!1,features:{scale:"large",nearWater:!1,animalSlots:["hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["Bondkök med murspis","Sadelkammare / Verkstad","Lapptäckssovrum","Hästhage med vindskydd","Gårdsbrunn","Utekök vid hagen"]},spawns:{player:{x:-3.1,z:-1.35},erik:{x:1.4,z:5.1},cat:{x:2.4,z:-1.8},erikSpots:[{x:1.4,z:5.1},{x:-4,z:5.2},{x:2.6,z:1.05},{x:-3.2,z:-1.1},{x:3.1,z:-2.05},{x:6.8,z:3.4},{x:-8,z:2}]},stationLabels:{wellLabel:"Gårdsbrunn",wellAction:"Hämta vatten",wellToast:"Hämtar kallt vatten ur gårdsbrunnen till hus och hage",wellCold:"Uppgradera Gård till T2 för att bygga gårdsbrunnen",utekokLabel:"Utekök vid hagen",utekokAction:"Laga mat ute",utekokToast:"Kokar gryta vid uteköket bredvid vedboden",utekokCold:"Uppgradera Gård till T1 för att bygga uteköket"}},{id:"hus_radhus",index:4,name:"Radhus",shortName:"Radhus",type:"hus",typeLabel:"Vanligt hus",region:"Förorten i mitten",icon:"🏘️",ready:!1,tagline:"Kommer i Fas 2 · Förortsradhus med liten täppa & källarförråd",mirrorX:!1,features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:[]},spawns:{player:{x:-3.1,z:-1.35},erik:{x:1.2,z:5.2},cat:{x:2.4,z:-1.8},erikSpots:[{x:1.2,z:5.2}]},stationLabels:{wellLabel:"Regntunna",wellAction:"Hämta vatten",wellToast:"",wellCold:"",utekokLabel:"Utegrill",utekokAction:"Laga mat",utekokToast:"",utekokCold:""}},{id:"hus_villa",index:5,name:"Villa med garage",shortName:"Villa",type:"hus",typeLabel:"Vanligt hus",region:"Förorten i mitten",icon:"🏠",ready:!1,tagline:"Kommer i Fas 2 · Villatomt med garageverkstad & trädgårdsland",mirrorX:!1,features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:[]},spawns:{player:{x:-3.1,z:-1.35},erik:{x:1.2,z:5.2},cat:{x:2.4,z:-1.8},erikSpots:[{x:1.2,z:5.2}]},stationLabels:{wellLabel:"Cistern",wellAction:"Hämta vatten",wellToast:"",wellCold:"",utekokLabel:"Utekök",utekokAction:"Laga mat",utekokToast:"",utekokCold:""}},{id:"hus_sommarstuga",index:6,name:"Sommarstuga",shortName:"Sommarstuga",type:"hus",typeLabel:"Vanligt hus",region:"Förorten i mitten",icon:"🌲",ready:!1,tagline:"Kommer i Fas 2 · Mysig stuga med veranda, vedspis & utedass",mirrorX:!1,features:{scale:"medium",nearWater:!0,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:[]},spawns:{player:{x:-3.1,z:-1.35},erik:{x:1.2,z:5.2},cat:{x:2.4,z:-1.8},erikSpots:[{x:1.2,z:5.2}]},stationLabels:{wellLabel:"Handpump",wellAction:"Hämta vatten",wellToast:"",wellCold:"",utekokLabel:"Eldstad",utekokAction:"Laga mat",utekokToast:"",utekokCold:""}},{id:"lagenhet_dag_ett",index:7,name:"Lägenhet, dag ett",shortName:"Lägenhet",type:"lagenhet",typeLabel:"Lägenhet",region:"Staden i nordost",icon:"🏢",ready:!1,tagline:"Kommer i Fas 3 · Kompakt stadslägenhet med balkong & stormkök (inga djur)",mirrorX:!1,features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:[]},spawns:{player:{x:-3.1,z:-1.35},erik:{x:1.2,z:5.2},cat:{x:2.4,z:-1.8},erikSpots:[{x:1.2,z:5.2}]},stationLabels:{wellLabel:"Regntunna",wellAction:"Hämta vatten",wellToast:"",wellCold:"",utekokLabel:"Stormkök",utekokAction:"Laga mat",utekokToast:"",utekokCold:""}},{id:"lagenhet_takterrass",index:8,name:"Innerstadsvåning med takterrass",shortName:"Takterrass",type:"lagenhet",typeLabel:"Lägenhet",region:"Staden i nordost",icon:"🌆",ready:!1,tagline:"Kommer i Fas 3 · Takvåning med odlingslådor, regnvattentank & utkik (inga djur)",mirrorX:!1,features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:[]},spawns:{player:{x:-3.1,z:-1.35},erik:{x:1.2,z:5.2},cat:{x:2.4,z:-1.8},erikSpots:[{x:1.2,z:5.2}]},stationLabels:{wellLabel:"Taktank",wellAction:"Hämta vatten",wellToast:"",wellCold:"",utekokLabel:"Balkongkök",utekokAction:"Laga mat",utekokToast:"",utekokCold:""}},{id:"lagenhet_over_butik",index:9,name:"Lägenhet över en butik",shortName:"Över butik",type:"lagenhet",typeLabel:"Lägenhet",region:"Staden i nordost",icon:"🏪",ready:!1,tagline:"Kommer i Fas 3 · Övervåning ovanför närbutik med lagerrum & barrikad (inga djur)",mirrorX:!1,features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:[]},spawns:{player:{x:-3.1,z:-1.35},erik:{x:1.2,z:5.2},cat:{x:2.4,z:-1.8},erikSpots:[{x:1.2,z:5.2}]},stationLabels:{wellLabel:"Vattentank",wellAction:"Hämta vatten",wellToast:"",wellCold:"",utekokLabel:"Kamin",utekokAction:"Laga mat",utekokToast:"",utekokCold:""}}],Cy=[{type:"bondgard",label:"Bondgård (3)",region:"Landsbygden i väster",bases:yr.filter(i=>i.type==="bondgard")},{type:"hus",label:"Vanligt hus (3)",region:"Förorten i mitten",bases:yr.filter(i=>i.type==="hus")},{type:"lagenhet",label:"Lägenhet (3)",region:"Staden i nordost",bases:yr.filter(i=>i.type==="lagenhet")}];function Ry(i){return typeof i=="string"&&yr.some(t=>t.id===i)}function ha(i){return yr.find(t=>t.id===i)??yr[0]}function Py(){return yr.filter(i=>i.ready)}function J0(i,t){const e=Py(),n=e.findIndex(o=>o.id===i),r=((n>=0?n:0)+t+e.length)%e.length;return e[r]}const Ly=new Bl({color:3876632,transparent:!0,opacity:.32});function Je(i,t=.92,e=.02,n){return new Ei({color:i,roughness:t,metalness:e,map:void 0})}function de(i,t,e,n,s=0,r=0,o=0,l=!0,c=!0){const d=new Ys(i,t,e),h=new st(d,n);return h.position.set(s,r,o),h.castShadow=c,h.receiveShadow=!0,l&&h.add(new Ah(new Lh(d),Ly)),h}function Ze(i,t,e,n,s,r=0,o=0,l=0,c=!0){const d=new st(new Bn(i,t,e,n),s);return d.position.set(r,o,l),d.castShadow=c,d.receiveShadow=!0,d}function Hn(i,t,e=0,n=0,s=0,r=1,o=1,l=1){const c=new st(new tn(i,12,10),t);return c.position.set(e,n,s),c.scale.set(r,o,l),c.castShadow=!0,c.receiveShadow=!0,c}function Er(i,t,e,n=1,s=1){const r=document.createElement("canvas");r.width=i,r.height=t;const o=r.getContext("2d");e(o,i,t);const l=new ps(r);return l.colorSpace=nn,l.wrapS=xs,l.wrapT=xs,l.repeat.set(n,s),l.anisotropy=4,l}function Vf(i,t,e){return Er(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r);const o=8,l=s/o;for(let c=0;c<o;c++){const d=c*l;n.fillStyle=c%2===0?i:e,n.globalAlpha=.25,n.fillRect(d,0,l,r),n.globalAlpha=1;for(let h=0;h<18;h++){n.strokeStyle=h%3===0?e:t,n.globalAlpha=.14,n.lineWidth=1.5,n.beginPath();const u=d+3+(h*7+c*11)%(l-6);n.moveTo(u,0),n.quadraticCurveTo(u+Math.sin(h)*3,r*.5,u,r),n.stroke()}n.globalAlpha=.55,n.fillStyle=t,n.fillRect(d,0,2.2,r)}n.globalAlpha=1},2.2,1)}function Dy(){return Er(256,256,(i,t,e)=>{i.fillStyle="#ece8dd",i.fillRect(0,0,t,e);const n=Math.round(e*.48);i.fillStyle="#a8c3d1",i.fillRect(0,n,t,e-n);for(let s=0;s<t;s+=16)i.fillStyle="rgba(58, 86, 104, 0.22)",i.fillRect(s,n,2,e-n),i.fillStyle="rgba(255, 255, 255, 0.22)",i.fillRect(s+2,n,1.5,e-n);i.fillStyle="#e5dec9",i.fillRect(0,n-6,t,10),i.fillStyle="rgba(65, 52, 40, 0.24)",i.fillRect(0,n+4,t,2)},1.5,1)}function Iy(){return Er(256,256,(i,t,e)=>{i.fillStyle="#f2ede1",i.fillRect(0,0,t,e);for(let n=0;n<t;n+=28)i.fillStyle="rgba(116, 152, 176, 0.34)",i.fillRect(n,0,12,e),i.fillStyle="rgba(116, 152, 176, 0.16)",i.fillRect(n+15,0,3,e);i.fillStyle="#e8e2d2",i.fillRect(0,e-34,t,34),i.fillStyle="rgba(72, 62, 52, 0.25)",i.fillRect(0,e-35,t,2)},1.6,1)}function ky(){return Er(256,256,(i,t,e)=>{const s=t/4;for(let r=0;r<4;r++)for(let o=0;o<4;o++){const l=(r+o)%2===0;i.fillStyle=l?"#b56d49":"#eadcc2",i.fillRect(o*s,r*s,s,s),i.fillStyle=l?"rgba(92, 46, 26, 0.14)":"rgba(180, 154, 118, 0.14)",i.fillRect(o*s+4,r*s+4,s-8,s-8),i.strokeStyle="rgba(84, 56, 38, 0.28)",i.lineWidth=2,i.strokeRect(o*s,r*s,s,s)}},3.2,3.2)}function Uy(){return Er(256,256,(i,t,e)=>{i.fillStyle="#f1e4c9",i.fillRect(0,0,t,e),i.fillStyle="rgba(148, 72, 56, 0.22)";for(let s=18;s<e*.5;s+=28)for(let r=16;r<t;r+=32)i.beginPath(),i.arc(r+s/28%2*14,s,3.2,0,Math.PI*2),i.fill();const n=Math.round(e*.52);i.fillStyle="#6e8468",i.fillRect(0,n,t,e-n);for(let s=0;s<t;s+=20)i.fillStyle="rgba(38, 52, 36, 0.24)",i.fillRect(s,n,2,e-n);i.fillStyle="#b48a5c",i.fillRect(0,n-5,t,9)},1.5,1)}function Ny(){return Er(128,128,(i,t,e)=>{const n=["#8f3a30","#d19b48","#4d6b4c","#e6d7bb","#a85a3b"],r=t/4;for(let o=0;o<4;o++)for(let l=0;l<4;l++)i.fillStyle=n[(o*3+l*2)%n.length],i.fillRect(l*r,o*r,r,r),i.strokeStyle="rgba(56, 38, 24, 0.35)",i.lineWidth=2,i.strokeRect(l*r+1,o*r+1,r-2,r-2)},1,1)}function Fy(){return Er(128,128,(i,t,e)=>{i.fillStyle="#eee6d4",i.fillRect(0,0,t,e);for(let n=0;n<e;n+=22)i.fillStyle="#3f627d",i.fillRect(0,n,t,10),i.fillStyle="#7ea3bd",i.fillRect(0,n+12,t,3)},1,1)}function zy(i){if(i==="bondgard_sjo"){const t=Vf("#cf9f42","#8f6722","#e4bc68"),e=Dy(),n=Iy();return{exteriorTex:t,exteriorTint:16777215,trimColor:5207181,roofTint:8293785,kitchenWallT1:e,kitchenWallT2:e,kitchenWallTint:16054522,bedroomWallT1:n,bedroomWallT2:n,bedroomWallTint:16251644,workshopWallT1:null,workshopWallT2:null,workshopWallTint:14673899,entryWallTint:14936814,kitchenFloorUpgraded:null,kitchenFloorTint:15657176,bedroomFloorTint:15460056,workshopFloorTint:14275783,cabinetTint:6983334,bedQuiltTex:Fy(),bedQuiltColor:16777215,tableRunnerColor:5207181,hallChestTint:6063262,hillSummerColor:6717536}}if(i==="bondgard_hast"){const t=Vf("#4e6b4f","#2f4531","#698a69"),e=ky(),n=Uy();return{exteriorTex:t,exteriorTint:16777215,trimColor:9845552,roofTint:10183756,kitchenWallT1:null,kitchenWallT2:null,kitchenWallTint:16313296,bedroomWallT1:n,bedroomWallT2:n,bedroomWallTint:16775404,workshopWallT1:null,workshopWallT2:null,workshopWallTint:15390910,entryWallTint:15588548,kitchenFloorUpgraded:e,kitchenFloorTint:16777215,bedroomFloorTint:14204570,workshopFloorTint:13216644,cabinetTint:9391673,bedQuiltTex:Ny(),bedQuiltColor:16777215,tableRunnerColor:9320496,hallChestTint:8145458,hillSummerColor:7833932}}return{exteriorTex:null,exteriorTint:16777215,trimColor:15722197,roofTint:16777215,kitchenWallT1:null,kitchenWallT2:null,kitchenWallTint:16777215,bedroomWallT1:null,bedroomWallT2:null,bedroomWallTint:16777215,workshopWallT1:null,workshopWallT2:null,workshopWallTint:16777215,entryWallTint:16777215,kitchenFloorUpgraded:null,kitchenFloorTint:16777215,bedroomFloorTint:16777215,workshopFloorTint:16777215,cabinetTint:16777215,bedQuiltTex:null,bedQuiltColor:16777215,tableRunnerColor:16777215,hallChestTint:16777215,hillSummerColor:7307854}}function Yc(i,t,e,n,s){const r=new Zt;r.position.set(i,0,t),r.rotation.y=e,r.scale.setScalar(n);const o=Je(10177330,.92,0),l=Je(15919833,.94,0),c=Je(3812388,.88,.02),d=Je(14459542,.86,0),h=Je(14273704,.85,.02);for(const[g,p]of[[-.24,.38],[.24,.38],[-.24,-.38],[.24,-.38]])r.add(Ze(.06,.055,.56,8,l,g,.28,p)),r.add(Ze(.062,.065,.08,8,c,g,.04,p));r.add(Hn(.46,o,0,.78,0,.82,.78,1.38)),r.add(Hn(.42,l,.04,.8,-.05,.84,.72,.58)),r.add(Hn(.14,d,0,.48,-.22,1,.8,1.1));const u=new Zt;u.position.set(0,.86,.56),u.add(Hn(.22,o,0,.04,.14,.92,.88,1.25)),u.add(Hn(.15,l,0,.08,.26,.75,.75,.65)),u.add(Hn(.14,d,0,-.03,.38,1.05,.78,.72)),u.add(Hn(.07,o,-.2,.12,.14,1.5,.5,.7)),u.add(Hn(.07,o,.2,.12,.14,1.5,.5,.7));const f=Ze(.015,.03,.12,6,h,-.12,.22,.12);f.rotation.z=.45;const m=Ze(.015,.03,.12,6,h,.12,.22,.12);m.rotation.z=-.45,u.add(f,m),r.add(u);const x=Ze(.02,.015,.45,6,o,0,.62,-.64);x.rotation.x=.25,r.add(x);const M=i*.9+t*.7;return s.push({update(g){u.rotation.x=.18+Math.sin(g*.9+M)*.14,x.rotation.z=Math.sin(g*2.1+M)*.14}}),r}function Oy(i,t,e,n,s){const r=new Zt;r.position.set(i,0,t),r.rotation.y=e,r.scale.setScalar(n);const o=Je(9194027,.88,.02),l=Je(3547672,.94,0),c=Je(16051420,.92,0),d=Je(2760474,.85,.04);for(const[p,A]of[[-.22,.48],[.22,.48],[-.22,-.48],[.22,-.48]])r.add(Ze(.055,.044,.84,8,o,p,.42,A)),r.add(Ze(.052,.06,.09,8,d,p,.045,A));r.add(Hn(.42,o,0,1.04,0,.78,.82,1.58));const h=new Zt;h.position.set(0,1.12,.56);const u=Ze(.13,.21,.72,10,o,0,.28,.16);u.rotation.x=.45,h.add(u);const f=de(.08,.62,.14,l,0,.34,.04,!1);f.rotation.x=.45,h.add(f);const m=Hn(.17,o,0,.56,.44,.78,.84,1.65);m.rotation.x=.38,h.add(m);const x=de(.06,.06,.28,c,0,.62,.52,!1,!1);x.rotation.x=.38,h.add(x),h.add(Ze(.01,.04,.15,6,o,-.09,.74,.34)),h.add(Ze(.01,.04,.15,6,o,.09,.74,.34)),r.add(h);const M=Ze(.04,.07,.72,8,l,0,.82,-.74);M.rotation.x=.28,r.add(M);const g=i*.6+t*1.1;return s.push({update(p){h.rotation.x=Math.sin(p*1.1+g)*.09,M.rotation.z=Math.sin(p*1.8+g)*.12}}),r}function lh(i,t,e,n,s){for(let r=0;r<t.length-1;r++){const[o,l]=t[r],[c,d]=t[r+1],h=c-o,u=d-l,f=Math.hypot(h,u),m=Math.atan2(h,u),x=new Zt;x.position.set((o+c)/2,0,(l+d)/2),x.rotation.y=m;const M=Math.max(2,Math.round(f/1.9)+1);for(let g=0;g<M;g++){const p=-f/2+f*g/(M-1);x.add(de(.11,1.05,.11,e,0,.525,p)),s&&x.add(de(.14,.07,.14,s,0,1.07,p,!1))}x.add(de(.06,.08,f,n,.05,.84,0)),x.add(de(.06,.08,f,n,.05,.48,0)),i.add(x)}}function By(i,t,e,n){if(i==="bondgard_sjo"){const s=Je(5207181,.88,.02),r=Je(13218435,.96,0),o=Je(6203547,.25,.1),l=Je(13212742,.45,.35);for(const c of[1,2]){const d=t.workshop[c];for(const f of[-.55,.55]){const m=new Zt;m.position.set(4.8,e+1.32,-.45),m.rotation.z=f,m.add(Ze(.022,.022,1.45,8,n.woodMat,0,0,0)),m.add(de(.14,.46,.03,s,0,-.58,0,!0,!1)),d.add(m)}for(let f=0;f<3;f++){const m=new st(new Yn(.18-f*.03,.032,8,16),r);m.rotation.x=Math.PI/2,m.position.set(2.05,e+.035+f*.045,1.62),d.add(m)}const h=t.bedroom[c];h.add(Hn(.11,o,.45,e+.86,-3.55)),h.add(Ze(.05,.08,.18,10,l,1.85,e+.88,-3.52)),t.kitchen[c].add(Ze(.07,.1,.24,10,s,-3.35,e+.96,.25))}}else if(i==="bondgard_hast"){const s=Je(7027234,.78,.05),r=Je(13936196,.42,.4),o=Je(12888445,.96,0),l=Je(9845552,.9,0);for(const c of[1,2]){const d=t.workshop[c],h=new Zt;h.position.set(2.25,e,1.55),h.add(de(.68,.08,.14,n.darkWoodMat,0,.64,0)),h.add(de(.08,.66,.08,n.darkWoodMat,-.26,.33,-.14)),h.add(de(.08,.66,.08,n.darkWoodMat,-.26,.33,.14)),h.add(de(.08,.66,.08,n.darkWoodMat,.26,.33,-.14)),h.add(de(.08,.66,.08,n.darkWoodMat,.26,.33,.14)),h.add(Hn(.24,s,0,.72,0,1.35,.68,1.05)),h.add(de(.22,.32,.04,s,0,.52,.2,!1)),h.add(de(.22,.32,.04,s,0,.52,-.2,!1));const u=new st(new Yn(.055,.012,6,12),r);u.position.set(.06,.34,.22),h.add(u),d.add(h);const f=new st(new Yn(.11,.022,8,14,Math.PI*1.35),r);f.position.set(4.5,e+1.48,-.45),f.rotation.z=-Math.PI*.68,d.add(f),d.add(Hn(.24,o,5.7,e+.24,1.68,.95,1.15,.85));const m=t.bedroom[c];for(const M of[2.15,2.38])m.add(Ze(.062,.058,.38,8,s,M,e+.19,-2.02)),m.add(Hn(.068,s,M,e+.05,-1.94,.9,.7,1.45));const x=t.kitchen[c];x.add(de(1.15,.07,.18,l,-2.2,e+1.78,-4.02)),x.add(Hn(.12,n.copperMat,-2,e+1.9,-4,1.1,.88,1.1))}}}function Hy(i,t,e){const n=Je(14464092,.96,0),s=Je(6134448,.25,.1);{const r=i.yard[1];lh(r,[[3.8,5.1],[9.6,5.1],[9.6,8.1],[3.8,8.1],[3.8,5.1]],t.darkWoodMat,t.woodMat),r.add(de(1.15,.46,.68,n,4.9,.23,6.8)),r.add(Yc(7.1,6.6,-2.35,1.05,e))}{const r=i.yard[2];lh(r,[[3.7,5],[9.8,5],[9.8,8.1],[3.7,8.1],[3.7,5]],t.darkWoodMat,t.woodMat);const o=8.3,l=6.5;r.add(de(2.9,1.75,.16,t.faluMat,o,.88,l-1.05)),r.add(de(.16,1.75,2.2,t.faluMat,o+1.38,.88,l));for(const[d,h]of[[o-1.36,l-1],[o-1.36,l+1],[o+1.36,l+1]])r.add(de(.14,1.9,.14,t.darkWoodMat,d,.95,h));const c=de(3.3,.16,2.65,t.roofMat,o,1.95,l);c.rotation.x=.14,r.add(c),r.add(de(2.4,.14,1.7,n,o,.08,l,!1)),r.add(de(1.2,.42,.52,t.darkWoodMat,4.9,.21,5.8)),r.add(de(1.04,.06,.38,s,4.9,.4,5.8,!1,!1)),r.add(Yc(5.5,7,-2.4,1.08,e)),r.add(Yc(7.4,6.7,-1.85,.98,e))}}function Gy(i,t,e,n,s,r,o){const l=Je(13943448,.96,0),c=new Ei({color:6069936,roughness:.22,metalness:.12,transparent:!0,opacity:.88}),d=new Ei({color:3895180,roughness:.18,metalness:.18}),h=new Be({color:15136511,transparent:!0,opacity:.38,depthWrite:!1}),u=Je(6126150,.94,0),f=Je(7030312,.92,0),m=new st(new on(3.2,26),l);m.rotation.x=-Math.PI/2,m.position.set(8.2,.015,1.5),m.receiveShadow=!0,i.add(m);const x=new st(new on(6,30),c);x.rotation.x=-Math.PI/2,x.position.set(11.4,.03,1.5),i.add(x);const M=new st(new on(18,34),d);M.rotation.x=-Math.PI/2,M.position.set(20.5,.028,1.5),i.add(M);const g=[];for(let U=0;U<14;U++){const k=new st(new on(1.1+U%3*.45,.11),h);k.rotation.x=-Math.PI/2;const N=9.5+U%4*2.1,R=-7.5+U*1.35;k.position.set(N,.045,R),i.add(k),g.push({mesh:k,baseX:N,phase:U*.7})}for(const[U,k,N]of[[7.9,-4.6,.55],[8.3,-2.9,.42],[7.8,6.2,.58],[8.5,8,.48]])i.add(Hn(N,e.mossyStoneMat,U,N*.42,k,1.3,.7,1.1));const p=[];for(const[U,k]of[[8.4,-3.6],[8.6,.2],[8.5,5.4],[8.8,7.2]]){const N=new Zt;N.position.set(U,0,k);for(let R=0;R<6;R++){const b=(R-2.5)*.14,T=(R*7%5-2)*.12,F=.85+R%3*.22;N.add(Ze(.015,.025,F,5,u,b,F/2,T,!1)),R%2===0&&N.add(Ze(.032,.032,.16,6,f,b,F-.12,T,!1))}i.add(N),p.push(N)}const A=new Zt;A.position.set(9.8,0,2);for(const U of[-2.1,-.7,.7,2.1])for(const k of[-.72,.72])A.add(Ze(.08,.09,.65,8,e.darkWoodMat,U,.18,k));for(let U=0;U<12;U++)A.add(de(.36,.07,1.72,e.woodMat,-2.2+U*.41,.36,0));i.add(A);const C=new Zt;C.position.set(9.7,.14,3.6),C.rotation.y=.35;const E=Je(5403530,.86,.02);C.add(Hn(.75,E,0,.06,0,1.75,.42,.72)),C.add(de(1.8,.07,.78,e.woodMat,0,.22,0)),C.add(de(.26,.06,.84,e.darkWoodMat,-.25,.28,0)),C.add(de(.26,.06,.84,e.darkWoodMat,.45,.28,0)),i.add(C),o.push({update(U){for(const k of g)k.mesh.position.x=k.baseX+Math.sin(U*1.1+k.phase)*.28;for(let k=0;k<p.length;k++)p[k].rotation.z=Math.sin(U*1.5+k)*.055;C.position.y=.14+Math.sin(U*1.6)*.04,C.rotation.z=Math.sin(U*1.3)*.04}});{const U=t.yard[1],k=Je(15723232,.45,.15),N=Je(5207181,.96,0);U.add(de(1.35,.08,.48,e.woodMat,7.6,.46,-1.6)),U.add(de(.1,.46,.38,e.darkWoodMat,7.05,.23,-1.6)),U.add(de(.1,.46,.38,e.darkWoodMat,8.15,.23,-1.6)),U.add(Ze(.22,.17,.14,12,k,7.42,.56,-1.6)),U.add(Ze(.19,.19,.02,12,c,7.42,.62,-1.6,!1)),U.add(de(.32,.06,.26,N,7.98,.53,-1.6));const R=Ze(.18,.15,.32,10,e.woodMat,8.2,.16,4.55);R.userData.station="well",n.push(R),U.add(R),U.add(Ze(.17,.14,.3,10,e.woodMat,8.6,.15,4.85));const b=de(1.55,.88,.95,e.stoneMat,-9.4,.44,-1.8);b.userData.station="utekok",s.push(b),U.add(b),U.add(Ze(.11,.12,1.5,10,e.ironMat,-9.8,1.55,-2))}{const U=t.yard[2],k=Je(15723232,.45,.15),N=Je(5207181,.96,0);U.add(de(1.5,.1,.55,e.woodMat,7.6,.48,-1.6)),U.add(de(.12,.48,.42,e.darkWoodMat,7,.24,-1.6)),U.add(de(.12,.48,.42,e.darkWoodMat,8.2,.24,-1.6)),U.add(Ze(.24,.19,.16,12,k,7.38,.6,-1.6)),U.add(Ze(.21,.21,.02,12,c,7.38,.67,-1.6,!1)),U.add(de(.38,.08,.28,N,8,.57,-1.6));const R=new Zt;R.position.set(8.2,0,4.55);const b=de(1.35,.18,1.25,e.darkWoodMat,0,.09,0);b.userData.station="well",n.push(b),R.add(b);const T=Ze(.13,.17,1.12,10,e.ironMat,.15,.74,0);T.userData.station="well",n.push(T),R.add(T);const F=Ze(.04,.05,.36,8,e.ironMat,-.05,.92,0);F.rotation.z=Math.PI/2.2,R.add(F);const Q=Ze(.025,.025,.52,8,e.ironMat,.34,1.05,0);Q.rotation.z=-.65,R.add(Q);const et=Ze(.045,.045,2.4,8,e.ironMat,1.25,.14,0);et.rotation.z=Math.PI/2.08,R.add(et);const ct=Ze(.19,.15,.34,10,e.woodMat,-.22,.36,0);ct.userData.station="well",n.push(ct),r.push({mesh:ct,baseY:.36}),R.add(ct),U.add(R);const lt=de(2.1,.95,1.35,e.mossyStoneMat,-9.4,.475,-1.8);lt.userData.station="utekok",s.push(lt),U.add(lt),U.add(Ze(.24,.2,.3,12,e.copperMat,-8.9,1.1,-1.8));for(const[yt,dt]of[[-10.6,-2.8],[-8.2,-2.8],[-10.6,-.8],[-8.2,-.8]])U.add(de(.14,2.35,.14,e.darkWoodMat,yt,1.175,dt));const ht=de(2.9,.16,2.6,e.roofMat,-9.4,2.4,-1.8);ht.rotation.z=.06,U.add(ht),U.add(Ze(.13,.14,1.15,10,e.ironMat,-9.8,2.95,-2));for(const[yt,dt]of[[-5.6,5.2],[-3,5.6]]){U.add(de(1.85,.38,.95,e.darkWoodMat,yt,.19,dt)),U.add(de(1.68,.4,.8,Je(4930348,.96,0),yt,.2,dt,!1));for(let zt=-1;zt<=1;zt++)U.add(Hn(.18,u,yt+zt*.5,.48,dt,1.1,.8,1.1))}}}function Vy(i,t,e,n){const s=Je(9845552,.9,0),r=Je(14661722,.96,0),o=Je(6003632,.24,.12),l=new Zt;l.position.set(-1.8,0,7.2),l.add(de(.11,1.45,.11,e.darkWoodMat,0,.725,0)),l.add(de(.95,.24,.06,e.woodMat,.32,1.24,0)),l.add(de(.24,.34,.18,s,-.18,.98,0)),i.add(l);for(const c of[1,2]){const d=t.yard[c];lh(d,[[7.1,-3],[11.2,-3],[11.2,5.6],[7.1,5.6],[7.1,-3]],e.darkWoodMat,e.woodMat,s);const h=9.3,u=-1.3;d.add(de(3.4,2.05,.18,s,h,1.025,u-1.2)),d.add(de(.18,2.05,2.5,s,h+1.62,1.025,u)),d.add(de(.18,2.05,2.5,s,h-1.62,1.025,u));const f=de(3.85,.18,3,e.roofMat,h,2.2,u);f.rotation.x=.15,d.add(f),d.add(de(2.9,.15,2,r,h,.08,u,!1)),d.add(de(.95,.52,.62,r,8.1,.26,4.5)),d.add(de(.95,.52,.62,r,9.15,.26,4.5)),c===2&&d.add(de(.92,.5,.6,r,8.6,.76,4.5)),d.add(de(1.35,.48,.58,e.darkWoodMat,8.3,.24,.6)),d.add(de(1.18,.06,.42,o,8.3,.46,.6,!1,!1)),d.add(Oy(8.7,2.35,-1.75,1.08,n)),d.add(de(.12,.95,.12,s,5.2,.475,5.2)),d.add(de(.12,.95,.12,s,6.4,.475,5.2)),d.add(de(1.36,.09,.09,e.woodMat,5.8,.86,5.2))}}const Nh=10,Q0=20,Fh=30,tp=31,Wy=35,ep=40,np=10,Xy=15,ip=18;function Ge(i){return Math.round(i*1e3)/1e3}function Ul(i){const t=[];let e=i;for(;e;)t.push(e),e=e.parent;for(let n=t.length-1;n>=0;n--)t[n].updateMatrix(),t[n].updateMatrixWorld(!0);return new yo().setFromObject(i)}function zh(i){return{minX:Ge(i.min.x),maxX:Ge(i.max.x),minY:Ge(i.min.y),maxY:Ge(i.max.y),minZ:Ge(i.min.z),maxZ:Ge(i.max.z)}}function Ws(i,t,e=t){for(const n of i)n.traverse(s=>{if(s instanceof st){const r=Array.isArray(s.material)?s.material[0]:s.material,o=!!(r&&r.transparent&&(!("alphaTest"in r)||r.alphaTest===0));s.renderOrder=o?e:t}else s instanceof mo&&(s.renderOrder=e)})}function ul(i){const t=Ul(i.seatMesh),e={x:Ge((t.min.x+t.max.x)*.5),z:Ge((t.min.z+t.max.z)*.5)},n=Ge(t.max.y),s=Math.max(.25,t.max.x-t.min.x);let r,o=null;i.tableMesh?(o=Ul(i.tableMesh),r={x:Ge((o.min.x+o.max.x)*.5),z:Ge((o.min.z+o.max.z)*.5)}):i.tableCenter?r={x:Ge(i.tableCenter.x),z:Ge(i.tableCenter.z)}:r={x:Ge(e.x+1),z:e.z};const l=i.seatFacing??"side",c=r.x<e.x,d=c?-1:1;let h=0;if(l==="side"){const p=i.tuckFraction??.22;let A=s*p;if(o){const C=c?o.max.x:o.min.x,E=Math.abs(C-e.x);A=Math.min(A,Math.max(0,E-.26))}h=Ge(d*A)}const u=i.defaultHipOffset??.44,f=i.zBias??(l==="north"?-.04:.08),m={x:Ge(e.x+h),y:Ge(n-u),z:Ge(e.z+f)},x=i.backMeshes??[],M=i.tableTopMeshes??[];Ws(x,l==="north"?ep:Nh),Ws(M,Fh,tp);const g=l==="north"?{x:e.x,z:Ge(t.max.z+.16)}:{x:e.x,z:e.z};return{kind:"seat",id:i.id,tier:i.tier??0,seatFacing:l,seatCenter:e,seatTopY:n,tableCenter:r,facingFlipX:c,tuckOffsetX:h,anchorPos:m,standPos:g,faceTarget:{x:r.x,z:r.z},bounds:zh(t),backMeshes:x,tableTopMeshes:M}}function wi(i,t,e,n){const s=i.seatFacing==="north";Ws(i.backMeshes,s?ep:Nh),Ws(i.tableTopMeshes,Fh,tp);const r=s?Wy:Q0;if(t.setSeatSandwichMode(e,r),!e)return;const o=i.facingFlipX?-1:1,l=(n==null?void 0:n.hipOffset)??.44,c=s?0:((n==null?void 0:n.extraTuckX)??0)*o,d=s?0:((n==null?void 0:n.backrestRevealX)??0)*o,h=(n==null?void 0:n.extraZ)??0;t.group.position.set(Ge(i.seatCenter.x+i.tuckOffsetX+c+d),Ge(i.seatTopY-l),Ge(i.anchorPos.z+h)),t.setFlipX(i.facingFlipX)}function fl(i){const t=Ul(i.worktopMesh),e={x:Ge((t.min.x+t.max.x)*.5),z:Ge((t.min.z+t.max.z)*.5)},n=Ge(t.max.y),s=i.standClearance??.62,r=i.lateralOffset??0;let o=e.x,l=e.z;switch(i.standSide){case"front":o=e.x+r,l=t.max.z+s;break;case"back":o=e.x+r,l=t.min.z-s;break;case"left":o=t.min.x-s,l=e.z+r;break;case"right":o=t.max.x+s,l=e.z+r;break}i.minStandZ!==void 0&&(l=Math.max(i.minStandZ,l)),i.maxStandZ!==void 0&&(l=Math.min(i.maxStandZ,l));const c={x:Ge(o),z:Ge(l)},d=e.x<c.x,h=i.activeRenderOrder??Xy,u=i.backMeshes??[],f=i.frontMeshes??[];return Ws(u,np),Ws(f,ip),{kind:"worktop",id:i.id,tier:i.tier??0,worktopCenter:e,worktopY:n,standSide:i.standSide,standPos:c,faceTarget:{x:e.x,z:e.z},facingFlipX:d,activeRenderOrder:h,bounds:zh(t),backMeshes:u,frontMeshes:f}}class qy{constructor(){ce(this,"seats",new Map);ce(this,"worktops",new Map);ce(this,"seatCache",new Map);ce(this,"worktopCache",new Map);ce(this,"activeTierBySurface",new Map);ce(this,"beds",new Map);ce(this,"bedCache",new Map)}registerSeatSurface(t){const e=t.tier??0;let n=this.seats.get(t.id);n||(n=new Map,this.seats.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=ul(t);return this.seatCache.set(`${t.id}:${e}`,s),s}registerWorktopSurface(t){const e=t.tier??0;let n=this.worktops.get(t.id);n||(n=new Map,this.worktops.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=fl(t);return this.worktopCache.set(`${t.id}:${e}`,s),s}setActiveTierForIds(t,e){for(const n of t){this.activeTierBySurface.set(n,e);const s=this.resolveSeatOpts(n,e);s&&this.seatCache.set(`${n}:${s.tier??0}`,ul(s));const r=this.resolveWorktopOpts(n,e);r&&this.worktopCache.set(`${n}:${r.tier??0}`,fl(r))}}resolveSeatOpts(t,e){const n=this.seats.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;if(n.has(s))return n.get(s);const r=[...n.keys()].sort((l,c)=>l-c);let o=r[0];for(const l of r)l<=s&&(o=l);return n.get(o)}resolveWorktopOpts(t,e){const n=this.worktops.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;if(n.has(s))return n.get(s);const r=[...n.keys()].sort((l,c)=>l-c);let o=r[0];for(const l of r)l<=s&&(o=l);return n.get(o)}getSeat(t,e){const n=this.resolveSeatOpts(t,e);if(!n)return null;const s=`${t}:${n.tier??0}`;let r=this.seatCache.get(s);return r||(r=ul(n),this.seatCache.set(s,r)),r}getWorktop(t,e){const n=this.resolveWorktopOpts(t,e);if(!n)return null;const s=`${t}:${n.tier??0}`;let r=this.worktopCache.get(s);return r||(r=fl(n),this.worktopCache.set(s,r)),r}refreshAll(){var t;for(const e of this.seats.keys()){const n=this.resolveSeatOpts(e);n&&this.seatCache.set(`${e}:${n.tier??0}`,ul(n))}for(const e of this.worktops.keys()){const n=this.resolveWorktopOpts(e);n&&this.worktopCache.set(`${e}:${n.tier??0}`,fl(n))}for(const e of this.beds.keys())this.bedCache.delete(`${e}:${((t=this.getBed(e))==null?void 0:t.tier)??0}`)}registerBedSurface(t){const e=t.tier??0;let n=this.beds.get(t.id);n||(n=new Map,this.beds.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=Wf(t);return this.bedCache.set(`${t.id}:${e}`,s),s}getBed(t,e){const n=this.beds.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;let r=n.get(s);if(!r){const c=[...n.keys()].sort((h,u)=>h-u);let d=c[0];for(const h of c)h<=s&&(d=h);r=n.get(d)}const o=`${t}:${r.tier??0}`;let l=this.bedCache.get(o);return l||(l=Wf(r),this.bedCache.set(o,l)),l}getDebugSummary(){const t={};for(const e of this.seats.keys()){const n=this.getSeat(e);n&&(t[e]={kind:"seat",id:n.id,tier:n.tier,seatTopY:n.seatTopY,anchorPos:{...n.anchorPos},standPos:{...n.standPos},facingFlipX:n.facingFlipX,tuckOffsetX:n.tuckOffsetX,bounds:{...n.bounds},layerOrders:{back:Nh,character:Q0,front:Fh}})}for(const e of this.worktops.keys()){const n=this.getWorktop(e);n&&(t[e]={kind:"worktop",id:n.id,tier:n.tier,worktopY:n.worktopY,anchorPos:{x:n.standPos.x,y:n.worktopY,z:n.standPos.z},standPos:{...n.standPos},facingFlipX:n.facingFlipX,standSide:n.standSide,bounds:{...n.bounds},layerOrders:{back:np,character:n.activeRenderOrder,front:ip}})}for(const e of this.beds.keys()){const n=this.getBed(e);n&&(t[e]={kind:"bed",id:n.id,tier:n.tier,seatTopY:n.mattressTopY,anchorPos:{x:n.mattressCenter.x,y:n.mattressTopY,z:n.mattressCenter.z},standPos:{...n.standPos},facingFlipX:n.headSide==="right",bounds:{...n.bounds},layerOrders:{back:ch,character:sp,front:rp}})}return t}}const ch=10,sp=20,rp=30;function Wf(i){const t=Ul(i.mattressMesh),e={x:Ge((t.min.x+t.max.x)*.5),z:Ge((t.min.z+t.max.z)*.5)},n=t.max.x-t.min.x,s=i.headSide??"right",r=s==="right"?-1:1,o=i.standLateral??r*n*.35,l=i.standClearance??.42;return Ws(i.backMeshes??[],ch),Ws([i.mattressMesh],ch),{kind:"bed",id:i.id,tier:i.tier??0,mattressCenter:e,mattressTopY:Ge(t.max.y),headSide:s,standPos:{x:Ge(e.x+o),z:Ge(t.max.z+l)},faceTarget:{...e},bounds:zh(t),backMeshes:[i.mattressMesh,...i.backMeshes??[]],frontMeshes:i.frontMeshes??[]}}const pl=new WeakMap,Vo=new Map,Zc=new Map;function Yy(i,t){for(const e of i)e.traverse(n=>{if(!(n instanceof st)&&!(n instanceof mo))return;const s=(Array.isArray(n.material)?n.material:[n.material]).filter(o=>!!o&&o.side!==jn);if(s.length===0)return;const r=pl.has(n);if(t&&!r){pl.set(n,n.renderOrder),n.renderOrder=rp;for(const o of s){const l=Vo.get(o)??0;l===0&&Zc.set(o,o.depthTest),Vo.set(o,l+1),o.depthTest=!1}}else if(!t&&r){n.renderOrder=pl.get(n),pl.delete(n);for(const o of s){const l=(Vo.get(o)??1)-1;l<=0?(Vo.delete(o),o.depthTest=Zc.get(o)??!0,Zc.delete(o)):Vo.set(o,l)}}})}function Zy(i,t,e,n){var l;if(t.setSeatSandwichMode(e,sp),Yy(i.frontMeshes,e),(l=t.setShadowVisible)==null||l.call(t,!e),!e)return;const s=1.88,o=(.3125-.5)*s+.43*s;t.group.position.set(Ge(i.mattressCenter.x+.06),Ge(i.mattressTopY-o-.08),Ge(i.mattressCenter.z+.34)),t.setFlipX(i.headSide==="right")}const dh=new Bl({color:3876632,transparent:!0,opacity:.34});function Ut(i,t=16777215,e=.92,n=.02){return new Ei({map:i??void 0,color:t,roughness:e,metalness:n})}function at(i,t,e,n,s=0,r=0,o=0,l=!0,c=!0,d=!0){const h=new Ys(i,t,e),u=new st(h,n);return u.position.set(s,r,o),u.castShadow=c,u.receiveShadow=d,l&&u.add(new Ah(new Lh(h),dh)),u}function vt(i,t,e,n,s,r=0,o=0,l=0,c=!0){const d=new st(new Bn(i,t,e,n),s);return d.position.set(r,o,l),d.castShadow=c,d.receiveShadow=!0,d}function op(i,t,e="bondgard_mjolk"){const n=ha(e),s=n.mirrorX,r=zy(e),o=new Zt,l=new Zt;s&&(l.scale.x=-1),o.add(l);const c=[],d=[],h=[],u=[],f=[],m=[],x=[];let M=null,g=null;const p=[],A=[],C=[],E=[],U=[];let k=new Set,N=0,R=0;const b=[];let T=0;function F(v,L=1,y=1){const z=t.load(v);return z.colorSpace=nn,z.wrapS=xs,z.wrapT=xs,z.repeat.set(L,y),z.anisotropy=4,z}function Q(v,L,y,z,H,W,ut,bt=0){const q=t.load(L);q.colorSpace=nn,q.minFilter=Gn,q.magFilter=Gn;const J=new st(new on(W,ut),new Ei({map:q,alphaTest:.25,transparent:!0,roughness:.88,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2}));J.position.set(y,z,H),J.rotation.y=bt,v.add(J)}const et=F("./sprites/rooms/floor-base.webp",2.4,2.4),ct=F("./sprites/rooms/floor-upgraded.webp",2.4,2.4),lt=F("./sprites/rooms/wall-base.webp",1.4,1),ht=F("./sprites/rooms/wall-t1.webp",1.4,1),yt=F("./sprites/rooms/wall-kitchen-t2.webp",1.5,1),dt=F("./sprites/rooms/wall-bedroom-t2.webp",1.6,1),zt=F("./sprites/rooms/wall-workshop-t2.webp",1.5,1),$t=F("./sprites/rooms/wall-hall-t2.webp",1.3,1),ne=F("./sprites/rooms/wall-exterior-falu.webp",2.2,1),Me=t.load("./sprites/props/trasmatta.webp");Me.colorSpace=nn;const Ve=new Ei({map:Me,alphaTest:.2,transparent:!1,roughness:.95,metalness:0}),xt=Ut(i.summerTerrain,16777215,.96,0),Lt=Ut(i.stoneFoundation,16777215,.95,0),qt=Ut(r.exteriorTex??ne,r.exteriorTint,.92,0),Bt=Ut(null,r.trimColor,.9,0),ue=Ut(i.woodFurniture,14204569,.92,0),Jt=Ut(i.woodFurniture,16777215,.9,.02),te=Ut(i.woodFurniture,12100488,.94,0),Ot=Ut(i.darkWood,16777215,.92,.02),Te=Ut(i.woodFurniture,r.cabinetTint===16777215?10070411:r.cabinetTint,.9,0),we=Ut(i.hallChestBlue,r.hallChestTint,.9,0),B=Ut(i.allmogePanel,r.cabinetTint,.88,.02),cn=Ut(i.workbenchTop,16777215,.9,.02),St=Ut(i.castIronRelief,16777215,.82,.12);Ut(i.radioFront,16777215,.82,.04);const At=Ut(r.bedQuiltTex??i.knittedThrow,r.bedQuiltColor,.96,0),mt=Ut(i.botanicalPrint,16777215,.88,0),Ft=Ut(i.mossyStone,16777215,.95,0),gt=new Ei({map:i.braidedRug,alphaTest:.15,transparent:!0,roughness:.95}),I=new Be({map:i.aoStrip,transparent:!0,depthWrite:!1,opacity:.85});function _(v,L,y,z,H,W,ut=.56){const bt=new st(new on(H*2,W*2),new Be({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:ut}));bt.rotation.x=-Math.PI/2,bt.position.set(L,y+.01,z),v.add(bt)}function a(v,L,y,z,H,W,ut,bt=!1,q){const J=bt?.3:.42,G=new Be({color:bt?13946308:16446955,transparent:!0,opacity:J,depthWrite:!1});for(let $=0;$<H;$++){const Mt=new st(new tn(W*(.75+$*.12),8,6),G.clone());Mt.position.set(L,y,z),v.add(Mt),x.push({mesh:Mt,baseX:L,baseY:y,baseZ:z,phase:$*(1/H),speed:bt?.24:.38,maxRise:ut,baseOpacity:J,tag:q})}}function w(v,L,y,z,H=1.6){const W=new mo(new aa({map:i.glowHalo,transparent:!0,blending:Ko,depthWrite:!1,opacity:0}));W.position.set(L,y,z),W.scale.set(H,H,1),v.add(W),b.push(W)}const S=Ut(i.woodFurniture,13806702,.9,0),D=Ut(i.castIron,16777215,.84,.1),V=Ut(i.castIron,9341830,.92,.06);Ut(i.quilt,16777215,.94,0);const X=Ut(i.curtainCheck,16777215,.92,0),it=Ut(i.birchBark,16777215,.92,0),Ct=Ut(i.birchFoliage,16777215,.94,0),nt=Ut(i.spruceFoliage,16777215,.94,0),pt=Ut(i.roofShingle,r.roofTint,.93,0),Ht=Ut(null,12086587,.68,.18),Kt=Ut(null,9344668,.72,.18),Tt=Ut(null,13212748,.62,.22),oe=Ut(null,15919576,.94,0),ge=Ut(null,9209724,.96,0),Ue=Ut(null,7570532,.95,0);Ut(null,8360297,.96,0),Ut(null,6715471,.96,0),Ut(null,12174287,.95,0);const Y=Ut(null,15326402,.96,0),Pt=Ut(i.storybookPine,16777215,.9,.02),tt=Ut(i.storybookPine,10187598,.92,.02),wt=Ut(i.storybookBirch,16777215,.9,.02),jt=Ut(i.storybookFolkDrawerT1,16777215,.88,.02),Gt=Ut(i.storybookFolkDrawerT2,16777215,.88,.02),Se=Ut(i.pillowLinen,16777215,.95,0),un=new Ei({map:i.ragRugT1,alphaTest:.15,transparent:!0,roughness:.95,metalness:0}),Un=new Ei({map:i.workshopMatT1,alphaTest:.15,transparent:!0,roughness:.95,metalness:0}),Ye=Ut(i.blueprintPinTex,16777215,.9,0),oi=Ut(null,7570532,.95,0),Ai=Ut(i.quiltT1Patchwork,16777215,.94,0),ya=Ut(i.quiltT2Folk,16777215,.94,0),Ma=Ut(i.knittedThrow,15787212,.96,0),ts=Ut(i.knittedThrow,16777215,.96,0),wo=new Be({color:2890512,side:jn}),ni=Ut(null,11952190,.88,.02),xi=Ut(null,4549501,.45,.12),ai=Ut(null,10369582,.84,.08),Zs=new Ei({color:8825018,roughness:.45,metalness:.04,transparent:!0,opacity:.82}),li=Ut(lt,r.kitchenWallTint,.94,0),yi=Ut(lt,r.bedroomWallTint,.94,0),Vi=Ut(lt,r.workshopWallTint,.94,0),Ci=Ut(lt,r.entryWallTint,.94,0),To=Ut(et,r.kitchenFloorTint,.94,0),Eo=Ut(et,r.bedroomFloorTint,.94,0),Ao=Ut(et,r.workshopFloorTint,.94,0),$s=new st(new on(68,58),xt);$s.rotation.x=-Math.PI/2,$s.receiveShadow=!0,$s.userData.walkable=!0,o.add($s),c.push($s);const Co=t.load("./sprites/horizon-summer.webp");Co.colorSpace=nn;const P=t.load("./sprites/horizon-winter.webp");P.colorSpace=nn;const K=new Be({map:Co,fog:!1,color:16777215}),rt=new st(new on(88,34),K);rt.position.set(0,5.2,-24.5),rt.rotation.x=.16,o.add(rt);const ot=Ut(null,r.hillSummerColor,.96,0),j=new st(new tn(18,20,12),ot);j.scale.set(2,.26,.9),j.position.set(-19,-1.5,-20),o.add(j);const It=new st(new tn(20,20,12),ot);It.scale.set(2.1,.25,.95),It.position.set(0,-1.7,-21.5),o.add(It);const Vt=new st(new tn(19,20,12),ot);Vt.scale.set(2,.27,.9),Vt.position.set(19,-1.5,-20.5),o.add(Vt);const Z=.28;l.add(at(13.3,Z,6.7,Lt,0,Z/2,-1,!0,!0,!0));function ee(v,L,y,z,H){const W=new st(new on(v,L),H);W.rotation.x=-Math.PI/2,W.position.set(y,Z+.005,z),W.receiveShadow=!0,W.userData.walkable=!0,l.add(W),c.push(W)}ee(6,6.3,-3.5,-1,To),ee(7,3.6,3,-2.4,Eo),ee(7,2.8,3,.8,Ao);function me(v,L,y,z=0){const H=new st(new on(v,.48),I);H.rotation.x=-Math.PI/2,H.rotation.z=z,H.position.set(L,Z+.012,y),l.add(H)}me(12.8,0,-3.86,0),me(6,-6.16,-1,Math.PI/2),me(6,6.16,-1,-Math.PI/2),me(12.6,0,1.88,Math.PI),me(5.6,-.78,-.9,-Math.PI/2),me(5.6,-.22,-.9,Math.PI/2),l.add(at(1.5,.14,.55,Ot,2.9,.07,2.65)),l.add(at(1.4,.24,.35,Jt,2.9,.12,2.38)),l.add(at(.55,.14,1.5,Ot,-6.95,.07,-.8)),l.add(at(.35,.24,1.4,Jt,-6.68,.12,-.8));const ae=.22;function re(v,L,y,z,H,W,ut){const q=at(v,L,y,[W==="east"?qt:ut,W==="west"?qt:ut,ue,Ot,W==="south"?qt:ut,W==="north"?qt:ut],z,Z+L/2,H,!1,!0,!0);W==="south"&&(q.renderOrder=25,q.traverse(J=>{J.renderOrder=25})),l.add(q)}function Le(v,L,y,z,H,W,ut,bt,q){const J=at(v,L,y,[W,ut,ue,Ot,bt,q],z,Z+L/2,H,!1,!0,!0);return l.add(J),J}re(6,2.48,ae,-3.5,-4.2,"north",li),re(7,2.48,ae,3,-4.2,"north",yi),re(ae,2.28,2.6,-6.5,-2.9,"west",li),re(ae,2.28,2.2,-6.5,1.1,"west",li),re(ae,2.28,3.6,6.5,-2.4,"east",yi),re(ae,2.28,2.8,6.5,.8,"east",Vi),re(6,.94,ae,-3.5,2.2,"south",li),re(2.7,.94,ae,.85,2.2,"south",Ci),re(2.9,.94,ae,5.05,2.2,"south",Vi);for(const[v,L,y]of[[-6.56,-4.26,2.54],[6.56,-4.26,2.54],[-6.56,2.26,1.02],[6.56,2.26,1.02]])l.add(at(.18,y,.18,Bt,v,Z+y/2,L));for(const[v,L]of[[2.2,2.2],[3.6,2.2]]){const y=at(.14,1.04,.28,Bt,v,Z+.52,L);y.renderOrder=25,y.traverse(z=>{z.renderOrder=25}),l.add(y)}Le(ae,2.15,1.8,-.5,-3.3,yi,li,yi,yi),Le(ae,1.95,3,-.5,.7,Ci,li,Ci,Ci),l.add(at(.26,2.1,.1,Ot,-.5,Z+1.05,-2.4)),l.add(at(.26,1.96,.1,Ot,-.5,Z+.98,-.8)),Le(2.1,1.85,ae,.55,-.6,Ci,Ci,Ci,yi).traverse(v=>{v.renderOrder=42}),Le(3.3,1.85,ae,4.85,-.6,Vi,Vi,Vi,yi);const gn=at(.1,1.86,.26,Ot,1.6,Z+.93,-.6);gn.traverse(v=>{v.renderOrder=42}),l.add(gn),l.add(at(.1,1.86,.26,Ot,3.2,Z+.93,-.6));function Qe(v,L,y=1){const z=new Zt;z.position.set(v,0,L),z.add(vt(.13*y,.2*y,3.5*y,8,it,0,1.75*y,0));const H=[[0,3.6*y,0,1.4*y],[-.78*y,3.15*y,.42*y,1.05*y],[.75*y,3.2*y,-.35*y,1.1*y],[.15*y,4.35*y,.15*y,.92*y]];for(const[W,ut,bt,q]of H){const J=new st(new ui(q,1),Ct);J.position.set(W,ut,bt),J.scale.set(1.08,.84,1.02),J.castShadow=!0,z.add(J)}f.push({group:z,phase:v*.7+L*.5}),o.add(z)}function Ae(v,L,y=1){const z=new Zt;z.position.set(v,0,L),z.add(vt(.12*y,.2*y,1.2*y,7,Ot,0,.6*y,0));const H=[[1.45*y,1.7*y,1.55*y],[1.15*y,1.55*y,2.55*y],[.82*y,1.35*y,3.45*y],[.48*y,1.05*y,4.18*y]];for(const[W,ut,bt]of H){const q=new st(new qi(W,ut,8),nt);q.position.y=bt,q.castShadow=!0,z.add(q)}f.push({group:z,phase:v*.5+L*.8}),o.add(z)}Qe(-10.5,-9,1.15),Qe(-12.2,6.2,.98),e!=="bondgard_sjo"?(Qe(10.2,-8.5,1.08),Qe(13.2,3.4,.96)):(Qe(-12.8,-2.5,1.05),Qe(6.8,-8.8,1.06)),Ae(-14.5,-13.5,1.25),Ae(-6.2,-13.8,1.15),Ae(5.6,-14.2,1.2),e!=="bondgard_sjo"&&Ae(14.8,-12.8,1.28),e==="bondgard_mjolk"&&(Ae(-15.2,-6.5,1.22),Ae(-11.8,-13.2,1.18),Ae(1.2,-14.5,1.12));function he(v,L,y,z){const H=y-v,W=z-L,ut=Math.hypot(H,W),bt=Math.atan2(H,W),q=new Zt;q.position.set((v+y)/2,0,(L+z)/2),q.rotation.y=bt;const J=Math.max(2,Math.round(ut/2.2)+1);for(let G=0;G<J;G++){const $=-ut/2+ut*G/(J-1);q.add(at(.11,.95,.11,Ot,0,.475,$))}q.add(at(.06,.08,ut,Jt,.05,.72,0)),q.add(at(.06,.08,ut,Jt,.05,.38,0)),o.add(q)}he(-13,8.8,-2,8.8),he(3.8,8.8,13.5,8.8),he(-13,-7.8,-13,8.8),he(13.5,-7.8,13.5,8.8);const _n=t.load("./sprites/chickens-sheet.webp");_n.colorSpace=nn,_n.minFilter=Gn,_n.magFilter=Gn,_n.generateMipmaps=!1;function De(v,L,y,z,H=!1,W=.88){const ut=_n.clone();ut.needsUpdate=!0,ut.repeat.set(.25,1),ut.offset.set(z%4*.25,0),H&&(ut.repeat.x=-.25,ut.offset.x=(z%4+1)*.25);const bt=new Zt;bt.position.set(L,0,y);const q=new on(.76*W,.76*W);q.translate(0,.35*W,0);const J=new st(q,new Ei({map:ut,alphaTest:.35,transparent:!0,depthWrite:!0,side:Kn,roughness:.92}));bt.add(J);const G=new on(.56*W,.38*W);G.rotateX(-Math.PI/2);const $=new st(G,new Be({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:.7}));$.position.y=.015,bt.add($),v.add(bt),u.push({mesh:J,baseY:0,phase:z*1.7+L})}const Oe={kitchen:[new Zt,new Zt,new Zt],workshop:[new Zt,new Zt,new Zt],bedroom:[new Zt,new Zt,new Zt],yard:[new Zt,new Zt,new Zt]};for(const v of Object.keys(Oe)){const L=v==="yard"?o:l;for(const y of Oe[v])L.add(y)}const Mi=[],Pn=[],bs=[],sn=[],bn=[],Nn=[],wn=[],Mn=[];function Si(v,L,y,z,H,W,ut,bt,q,J,G){const $=new N1(H,0,ut,1.6);$.position.set(L,y,z),v.add($),h.push({light:$,baseIntensity:W,flicker:bt,zone:q,minTier:J,glowMesh:G})}const We=new qy,ci=new Zt,Ro=new Zt,es=new Zt;function Wi(v,L,y,z,H=0,W=!1){const ut=new Zt;ut.position.set(L,y,z),ut.rotation.y=H;const bt=W?te:Jt,q=[],J=at(.46,.055,.44,bt,0,.44,0);ut.add(J);for(const[Dt,kt]of[[-.17,-.16],[.17,-.16],[-.17,.16],[.17,.16]]){const Yt=vt(.024,.018,.44,7,Ot,Dt,.22,kt);ut.add(Yt),kt<0&&q.push(Yt)}const G=vt(.014,.014,.34,6,Ot,0,.16,-.16);ut.add(G),q.push(G);const $=vt(.014,.014,.32,6,Ot,-.17,.16,0);$.rotation.x=Math.PI/2,ut.add($);const Mt=vt(.014,.014,.32,6,Ot,.17,.16,0);Mt.rotation.x=Math.PI/2,ut.add(Mt);for(const Dt of[-.18,.18]){const kt=vt(.022,.024,.54,7,Ot,Dt,.7,-.19);kt.rotation.x=-.1,ut.add(kt),q.push(kt)}const _t=at(.44,.08,.045,bt,0,.94,-.22);_t.rotation.x=-.1,ut.add(_t),q.push(_t);for(const Dt of[-.09,0,.09]){const kt=vt(.012,.012,.46,6,bt,Dt,.68,-.19);kt.rotation.x=-.1,ut.add(kt),q.push(kt)}return v.add(ut),{group:ut,seatMesh:J,backMeshes:q}}function ql(v,L){const y=new Zt;y.position.set(-4.65,Z,-3.45);const z=L===0?V:St;_(y,0,0,.05,.95,.68,.58),y.add(at(1.56,.05,1.08,Lt,0,.025,.02));for(const[Et,ie]of[[-.56,-.34],[.56,-.34],[-.56,.34],[.56,.34]]){const le=vt(.055,.036,.24,7,z,Et,.14,ie);le.rotation.z=Et<0?.14:-.14,y.add(le)}y.add(at(1.24,.08,.82,z,0,.25,0));const H=at(1.18,.56,.78,z,0,.56,0);H.userData.station="stove",Mi.push(H),y.add(H);const W=at(1.3,.07,.88,z,0,.87,0);W.userData.station="stove",Mi.push(W),y.add(W),y.add(at(.42,.34,.04,z,.26,.56,.4)),y.add(at(.04,.12,.05,L===2?Tt:z,.09,.56,.42,!1)),y.add(at(.38,.24,.04,z,-.26,.62,.4)),y.add(at(.36,.12,.04,z,-.26,.4,.4));for(const[Et,ie,le]of[[-.28,.04,.18],[.24,-.04,.15]])y.add(vt(le,le+.015,.02,14,z,Et,.915,ie,!1));const ut=L===0?1.15:1.78,bt=vt(.085,.095,ut,12,z,-.36,.9+ut/2,-.22),q=vt(.13,.13,.05,12,L===2?Tt:z,-.36,.93,-.22,!1);y.add(bt),y.add(q);const J=[bt,q],G=L===0?13124630:L===1?15232040:16749629,$=new Be({color:G});L===0&&(M=$),L===1&&(g=$);const Mt=at(.28,.15,.03,$,-.26,.62,.425,!1,!1,!1);y.add(Mt);for(const Et of[-.33,-.26,-.19])y.add(at(.018,.16,.035,z,Et,.62,.435,!1,!1,!1));if(Si(v,-4.65,Z+.85,-2.75,L===0?16738342:L===1?16743984:16749115,L===0?1.65:L===1?2.85:4.4,L===0?4.8:L===1?6.5:8.4,L===0?.24:L===1?.34:.44,"kitchen",L,Mt),L===0&&(a(y,-.36,2.06,-.22,4,.08,1.15,!0,"base-stove"),a(y,-.26,.96,.12,3,.048,.58,!0,"base-stove")),L>=1){const Et=L===2?Ht:Kt,ie=new st(new tn(.16,12,10),Et);ie.scale.set(1,.78,1),ie.position.set(-.26,1.03,.04),ie.castShadow=!0,ie.userData.station="stove",Mi.push(ie),p.push({mesh:ie,baseY:1.03}),y.add(ie),y.add(vt(.05,.08,.05,10,Et,-.26,1.15,.04,!1));const le=new st(new tn(.025,8,6),Ot);le.position.set(-.26,1.19,.04),y.add(le);const yn=vt(.018,.03,.16,8,Et,-.1,1.08,.04,!1);yn.rotation.z=-.85,y.add(yn);const Ne=new st(new Yn(.14,.015,6,14,Math.PI),Ot);Ne.position.set(-.26,1.1,.04),y.add(Ne),L===1?(a(y,-.34,2.66,-.22,4,.08,1.25,!0,"t1-stove"),a(y,-.16,1.06,.08,3,.05,.65,!0,"t1-stove")):a(y,-.1,1.18,.04,4,.065,.95,!1,"t2-stove");const pn=L===2?.92:-.92;y.add(at(.46,.3,.42,L===2?Jt:Ot,pn,.15,.05));for(const[Ln,Fn]of[[-.1,.32],[.02,.33],[.12,.31],[-.04,.39],[.07,.38]]){const Tn=vt(.045,.048,.36,8,it,pn+Ln,Fn,.05);Tn.rotation.x=Math.PI/2,y.add(Tn)}}const _t=.22,Dt=.12,kt=vt(.165,.145,.17,14,D,_t,1.005,Dt);kt.userData.station="stove",Mi.push(kt),y.add(kt),y.add(vt(.176,.17,.024,14,D,_t,1.088,Dt,!1));for(const Et of[-.175,.175])y.add(at(.055,.024,.045,D,_t+Et,1.05,Dt,!1));const Yt=Ut(null,13134374,.42,.05);y.add(vt(.145,.145,.016,12,Yt,_t,1.082,Dt,!1));const Ce=Ut(null,15242298,.65,0),be=Ut(null,5211194,.75,0);for(const[Et,ie]of[[-.04,.03],[.05,-.02],[-.01,-.05]])y.add(vt(.022,.022,.014,7,Ce,_t+Et,1.092,Dt+ie,!1));for(const[Et,ie]of[[.03,.04],[-.05,-.02]])y.add(at(.032,.012,.02,be,_t+Et,1.093,Dt+ie,!1));if(a(y,_t,1.13,Dt,4,.055,.78,!1,"stove-pot"),L===2){const Et=vt(.014,.014,1.24,8,Tt,0,.85,.48,!1);Et.rotation.z=Math.PI/2,y.add(Et),y.add(vt(.14,.125,.045,14,D,-.02,.932,-.22));const ie=at(.22,.024,.038,D,.17,.95,-.25,!1);ie.rotation.y=.22,y.add(ie),y.add(at(.22,.28,.025,X,.34,.72,.5,!1)),w(y,-.26,.62,.48,1.35)}v.add(y),We.registerWorktopSurface({id:"stove",tier:L,worktopMesh:W,backMeshes:J,standSide:"front",standClearance:.14,lateralOffset:.64})}function Yl(v,L){const y=new Zt;y.position.set(-2.15,Z,-3.55);let z;const H=[];if(L===0){for(const[_t,Dt]of[[-.78,-.28],[.78,-.28],[-.78,.28],[.78,.28]])y.add(at(.08,.12,.08,Ot,_t,.06,Dt));y.add(at(1.75,.72,.68,te,0,.48,0));const G=at(1.84,.07,.74,Ot,0,.86,0);G.userData.station="counter",Pn.push(G),y.add(G),z=G,y.add(at(.68,.56,.03,te,-.42,.48,.35));const $=at(.68,.56,.03,te,.46,.48,.4);$.rotation.y=.22,y.add($);const Mt=new Ei({color:8825018,roughness:.45,metalness:.04});y.add(vt(.07,.07,.18,10,Mt,.68,.98,-.18,!1))}else if(L===1){for(const[Mt,_t]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])y.add(at(.09,.12,.09,Ot,Mt,.06,_t));y.add(at(1.9,.74,.72,Jt,0,.49,0));const G=at(2,.075,.78,Ot,0,.88,0);G.userData.station="counter",Pn.push(G),y.add(G),z=G;for(const Mt of[-.58,0,.58]){y.add(at(.52,.56,.03,Jt,Mt,.49,.37));const _t=new st(new tn(.025,8,6),D);_t.position.set(Mt+.16,.52,.4),y.add(_t)}y.add(at(.46,.035,.3,te,-.4,.935,.05)),y.add(vt(.08,.12,.28,12,oe,.58,1.05,-.05));const $=new st(new Yn(.07,.014,6,10,Math.PI),oe);$.position.set(.68,1.06,-.05),$.rotation.z=-Math.PI/2,y.add($)}else{for(const[_t,Dt]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])y.add(vt(.06,.04,.14,8,Ot,_t,.07,Dt));y.add(at(1.9,.78,.72,Te,0,.52,0));const G=at(2.02,.08,.78,Jt,0,.93,0);G.userData.station="counter",Pn.push(G),y.add(G),z=G,_(y,0,0,.02,1.12,.5,.52);for(const _t of[-.52,.52]){y.add(at(.76,.58,.035,B,_t,.52,.37));const Dt=new st(new tn(.03,8,6),Tt);Dt.position.set(_t>0?.22:-.22,.55,.41),y.add(Dt)}const $=at(1.84,1.12,.06,Te,0,1.52,-.3);y.add($),H.push($),y.add(at(.08,1.12,.36,Te,-.88,1.52,-.15)),y.add(at(.08,1.12,.36,Te,.88,1.52,-.15)),y.add(at(1.76,.05,.34,Jt,0,1.38,-.15)),y.add(at(1.76,.05,.34,Jt,0,1.76,-.15)),y.add(at(2.02,.12,.44,Te,0,2.1,-.15)),y.add(at(2.08,.05,.48,S,0,2.18,-.15));for(const _t of[-.58,-.2,.18,.56]){const Dt=vt(.14,.14,.025,14,oe,_t,1.92,-.24,!1);Dt.rotation.x=Math.PI/2-.15,y.add(Dt);const kt=vt(.09,.09,.028,12,xi,_t,1.92,-.235,!1);kt.rotation.x=Math.PI/2-.15,y.add(kt)}[12143160,14194232,7048022,12143160,13139250].forEach((_t,Dt)=>{const kt=-.64+Dt*.31;y.add(vt(.065,.068,.16,10,Ut(null,_t,.4,.05),kt,1.49,-.12,!1)),y.add(vt(.055,.055,.03,10,oe,kt,1.58,-.12,!1))}),y.add(vt(.12,.11,.15,12,Ht,-.58,1.04,.05)),y.add(vt(.13,.08,.1,12,ni,.45,1.02,.08))}const W=L===0?.905:.935,ut=at(.46,.03,.3,Jt,-.05,W,.12);ut.userData.station="counter",Pn.push(ut),y.add(ut);const bt=Ut(null,14511656,.88,0),q=Ut(null,5210683,.9,0);for(const[G,$]of[[-.14,.1],[-.08,.15],[-.02,.09]])y.add(vt(.028,.028,.022,8,bt,G,W+.026,$,!1));for(const[G,$]of[[.05,.14],[.1,.1]])y.add(at(.06,.018,.03,q,G,W+.024,$,!1));const J=at(.24,.022,.045,Kt,.02,W+.035,.12,!1);J.rotation.y=.25,A.push({mesh:J,baseY:W+.035}),y.add(J),v.add(y),We.registerWorktopSurface({id:"counter",tier:L,worktopMesh:z,backMeshes:[...H,ut,J],standSide:"front",standClearance:.16,lateralOffset:-.38})}const ns=-3.35,fn=.05;let Sa=0;const $h=[],Kh=[],jh=[],Jh=[],Qh=[],tu=[],eu=[],nu=[],Zl=[],$l=[],iu=[],su=[],ru=[],ou=[],au=[];function Kl(v,L){const y=new Zt;y.position.set(ns,Z,fn);const z=L===0?te:Jt,H=L===0?1.48:1.66,W=L===0?.84:.98;for(const[be,Et]of[[-H/2+.11,-W/2+.1],[H/2-.11,-W/2+.1],[-H/2+.11,W/2-.1],[H/2-.11,W/2-.1]])y.add(vt(.044,.03,.7,8,Ot,be,.35,Et));y.add(at(H-.2,.09,W-.2,Ot,0,.65,0,!1)),_(y,0,0,0,H*.56,W*.58,.45);const ut=at(H,.075,W,z,0,.72,0);ut.userData.station="table_serve",bs.push(ut),y.add(ut);const bt=Wi(v,-4.46,Z,fn,Math.PI/2,L===0),q=Wi(v,-4.53,Z,fn+.03,Math.PI/2-.12,L===0);q.group.visible=!1,bt.seatMesh.userData.station="table_seat_left",iu.push(bt.seatMesh),$h.push(bt.group),Kh.push(q.group);const J=Wi(v,-2.24,Z,fn,-Math.PI/2,L===0),G=Wi(v,-2.17,Z,fn+.03,-Math.PI/2+.12,L===0);G.group.visible=!1,J.seatMesh.userData.station="table_seat_right",su.push(J.seatMesh),jh.push(J.group),Jh.push(G.group);const $=Wi(v,-3.72,Z,fn+.79,Math.PI+.06,L===0),Mt=Wi(v,-3.72,Z,fn+.85,Math.PI+.08,L===0);$.group.visible=!1,Mt.group.visible=!1,$.seatMesh.userData.station="table_seat_front_left",ru.push($.seatMesh),Qh.push($.group),tu.push(Mt.group);const _t=Wi(v,-2.98,Z,fn+.79,Math.PI-.06,L===0),Dt=Wi(v,-2.98,Z,fn+.85,Math.PI-.08,L===0);if(_t.group.visible=!1,Dt.group.visible=!1,_t.seatMesh.userData.station="table_seat_front_right",ou.push(_t.seatMesh),eu.push(_t.group),nu.push(Dt.group),L>=1){const be=new st(new on(2.55,1.55),Ve);be.rotation.x=-Math.PI/2,be.position.set(.05,.018,-.35),y.add(be)}const kt=y.children.length;if(L===2){y.add(at(.56,.015,W+.04,X,0,.765,0,!1)),y.add(at(.56,.18,.015,X,0,.67,W/2+.015,!1)),y.add(at(.56,.18,.015,X,0,.67,-W/2-.015,!1)),y.add(vt(.07,.105,.22,12,xi,.16,.87,-.05));const be=new st(new tn(.02,8,6),D);be.position.set(.16,.99,-.05),y.add(be);const Et=vt(.014,.024,.12,8,xi,.27,.91,-.05,!1);Et.rotation.z=-.8,y.add(Et);const ie=new st(new Yn(.06,.012,6,10,Math.PI),D);ie.position.set(.07,.88,-.05),ie.rotation.z=Math.PI/2,y.add(ie),y.add(at(.38,.025,.24,te,-.26,.775,.06));const le=new st(new tn(.13,10,8),Ut(null,12221506,.92,0));le.scale.set(1.35,.65,.88),le.position.set(-.26,.84,.06),le.castShadow=!0,y.add(le),y.add(vt(.085,.055,.06,12,oe,.44,.79,.16,!1)),y.add(vt(.085,.055,.06,12,oe,-.54,.79,-.14,!1)),y.add(at(.16,.05,.11,S,.1,.79,.24,!1)),y.add(at(.24,.015,.03,Kt,-.04,.775,.18,!1)),y.add(vt(.042,.038,.08,10,xi,.56,.8,-.08,!1)),y.add(vt(.042,.038,.08,10,ni,-.58,.8,.14,!1))}v.add(y);const Yt=L===2?y.children.slice(kt):[],Ce=[ut,...Yt,ci];We.registerSeatSurface({id:"table_seat_left",tier:L,seatMesh:q.seatMesh,backMeshes:q.backMeshes,tableTopMeshes:Ce,tableMesh:ut,tuckFraction:.24,defaultHipOffset:.465,zBias:.14}),We.registerSeatSurface({id:"table_seat_right",tier:L,seatMesh:G.seatMesh,backMeshes:G.backMeshes,tableTopMeshes:Ce,tableMesh:ut,tuckFraction:.24,defaultHipOffset:.465,zBias:.14}),We.registerSeatSurface({id:"table_seat_front_left",tier:L,seatFacing:"north",seatMesh:Mt.seatMesh,backMeshes:Mt.backMeshes,tableTopMeshes:Ce,tableMesh:ut,defaultHipOffset:.48,zBias:-.02}),We.registerSeatSurface({id:"table_seat_front_right",tier:L,seatFacing:"north",seatMesh:Dt.seatMesh,backMeshes:Dt.backMeshes,tableTopMeshes:Ce,tableMesh:ut,defaultHipOffset:.48,zBias:-.02})}function jl(v,L){const y=new Zt;y.position.set(5.35,Z,.8);let z;if(L===0){for(const ut of[-.62,.62]){const bt=at(.08,.78,.08,te,-.28,.38,ut);bt.rotation.z=-.16,y.add(bt);const q=at(.08,.78,.08,te,.28,.38,ut);q.rotation.z=.16,y.add(q)}const H=at(.92,.08,1.78,te,0,.76,0);H.userData.station="workbench",sn.push(H),y.add(H),z=H;const W=at(.06,1.15,.24,Jt,-.58,.52,-.35);W.rotation.z=.32,y.add(W),y.add(at(.48,.24,.26,ai,-.35,.12,.55)),y.add(at(.22,.04,.03,D,-.35,.26,.55,!1))}else{for(const[$,Mt]of[[-.4,-.82],[.4,-.82],[-.4,.82],[.4,.82]]){const _t=Wt(.11,.8,.11,tt,$,.4,Mt,.025,.01,.009);y.add(_t)}y.add(Wt(.86,.065,1.66,Pt,0,.22,0,.03,.01,.009)),_(y,0,0,0,.7,1.14,.52);const H=Wt(1.06,.1,2.02,cn,0,.84,0,.035,.014,.011);H.userData.station="workbench",sn.push(H),y.add(H),z=H,y.add(Wt(.17,.16,.28,D,-.56,.79,.58,.025,.01,.008));const W=vt(.018,.018,.3,8,tt,-.68,.79,.58,!1);W.rotation.x=Math.PI/2,Nt(W,.006),y.add(W);const ut=new Zt;ut.add(Wt(.12,.022,.54,Kt,-.15,.902,-.25,.012,.005,.006,!1)),ut.add(Wt(.1,.055,.14,tt,-.15,.915,-.54,.018,.008,.007));const bt=vt(.019,.021,.28,8,Pt,.12,.912,.35,!1);bt.rotation.z=Math.PI/2,Nt(bt,.006),ut.add(bt),ut.add(Wt(.095,.095,.145,tt,.26,.925,.35,.022,.009,.007)),y.add(ut),au.push(ut);const q=new st(new on(1.04,1.66),Un);q.rotation.x=-Math.PI/2,q.rotation.z=.02,q.position.set(-.96,.016,.12),q.receiveShadow=!0,y.add(q);const J=$=>{const Mt=$?4.86:4.78,_t=$?2.02:1.72,Dt=$?.9:.82,kt=Z+($?1.12:1.14),Yt=-.46;v.add(Wt(_t,Dt,.048,tt,Mt,kt,Yt,.035,.011,.01,!1)),v.add(Wt(_t-.12,Dt-.12,.052,Pt,Mt,kt,Yt+.008,.025,.008,.006,!1));const Ce=Mt-_t*.34,be=Wt(.11,.44,.018,Kt,Ce,kt-.04,Yt+.044,.01,.004,.006,!1);be.rotation.z=.08,v.add(be);const Et=Wt(.14,.12,.034,tt,Ce+.02,kt+.19,Yt+.048,.022,.008,.007,!1);Et.rotation.z=.08,v.add(Et);const ie=$?[11028534,13079110,6060114,8016950]:[11028534,13079110,6060114];for(let dn=0;dn<ie.length;dn++){const Qn=Mt-_t*.14+dn*.14,Wn=.22+dn%2*.05;v.add(Wt(.032,Wn,.016,D,Qn,kt-.06,Yt+.044,.006,.003,.005,!1));const ii=vt(.022,.018,.13,8,Ut(null,ie[dn],.85,.02),Qn,kt+.11,Yt+.048,!1);Nt(ii,.005),v.add(ii)}const le=Mt+_t*.14,yn=vt(.016,.018,.3,8,Pt,le,kt-.06,Yt+.046,!1);Nt(yn,.005),v.add(yn),v.add(Wt(.15,.085,.075,tt,le,kt+.11,Yt+.056,.018,.008,.007,!1));const Ne=Mt+_t*.32,pn=new st(new Yn(.115,.028,7,14),S);pn.position.set(Ne,kt-.1,Yt+.055),Nt(pn,.007),v.add(pn);const Ln=vt(.018,.018,.08,8,tt,Ne,kt+.03,Yt+.05,!1);Ln.rotation.x=Math.PI/2,Nt(Ln,.005),v.add(Ln);const Fn=$?Mt+_t*.32:Mt+_t*.3,Tn=$?kt+.2:kt+.18,Vn=new st(new on(.32,.32),Ye);Vn.position.set(Fn,Tn,Yt+.046),Vn.rotation.z=-.06,v.add(Vn),$&&(v.add(Wt(.36,.032,.12,tt,Mt-.12,kt-.31,Yt+.08,.012,.005,.006,!1)),v.add(Wt(.18,.065,.075,Pt,Mt-.12,kt-.26,Yt+.09,.016,.006,.006,!1)))},G=($,Mt,_t,Dt)=>{const kt=new Zt;kt.position.set($,Mt,-.39),kt.add(Wt(_t,.052,.22,Pt,0,0,0,.025,.01,.009,!1));for(const Et of[-_t*.36,_t*.36]){const ie=new st(ws(.11,.14,.14),tt);ie.rotation.y=Math.PI/2,ie.position.set(Et,-.09,-.02),Nt(ie,.007),kt.add(ie)}for(const Et of[-_t*.34,-_t*.2]){const ie=vt(.044,.046,.11,10,Zs,Et,.082,.01,!1);Nt(ie,.005),kt.add(ie);const le=vt(.048,.048,.022,10,Tt,Et,.142,.01,!1);Nt(le,.004),kt.add(le)}const Yt=vt(.062,.064,.14,10,ai,_t*.04,.096,0,!1);Nt(Yt,.006),kt.add(Yt);const Ce=vt(.048,.058,.11,10,Tt,_t*.26,.082,.01,!1);Nt(Ce,.006),kt.add(Ce);const be=vt(.007,.016,.1,6,Tt,_t*.26,.17,.01,!1);if(Nt(be,.004),kt.add(be),Dt){const Et=vt(.058,.06,.13,10,Te,-_t*.06,.092,.01,!1);Nt(Et,.006),kt.add(Et);const ie=Wt(.11,.13,.1,S,_t*.4,.092,0,.016,.006,.006,!1);kt.add(ie);const le=new st(new qi(.095,.08,4),ni);le.rotation.y=Math.PI/4,le.position.set(_t*.4,.19,0),Nt(le,.006),kt.add(le)}v.add(kt)};if(L===1){const $=vt(.072,.072,.18,10,new Be({color:16764016}),.22,1,-.72,!1);y.add($);const Mt=vt(.095,.115,.045,10,Tt,.22,.91,-.72,!1);Nt(Mt,.006),y.add(Mt);const _t=vt(.045,.115,.065,10,Tt,.22,1.11,-.72,!1);Nt(_t,.006),y.add(_t),w(y,.22,1.02,-.72,1.15),Si(v,5.1,Z+1.25,.15,16757076,3.6,7.2,.2,"workshop",1,$),y.add(Wt(.32,.17,.36,S,.06,.98,.08,.024,.009,.008)),y.add(Wt(.28,.042,.32,Pt,.06,1.08,.08,.018,.006,.007,!1));const Dt=vt(.056,.06,.11,10,ai,-.22,.945,.44,!1);Nt(Dt,.006),y.add(Dt);const kt=vt(.042,.044,.095,10,Zs,.24,.938,.62,!1);Nt(kt,.005),y.add(kt);for(const[Yt,Ce,be]of[[-.82,.42,.4],[-.94,-.14,1.2],[-.76,.84,2.1],[-1.1,.26,.8]]){const Et=new st(new Yn(.044,.014,5,8,Math.PI*1.4),S);Et.rotation.x=Math.PI/2,Et.rotation.z=be,Et.position.set(Yt,.02,Ce),y.add(Et)}y.add(Wt(.42,.1,1.16,Pt,.08,.3,-.05,.02,.008,.008));for(let Yt=0;Yt<3;Yt++){const Ce=Wt(.065,1.08,.22,Pt,6.02+Yt*.1,Z+.52,1.9,.016,.007,.007);Ce.rotation.x=-.22,v.add(Ce)}J(!1),G(3.6,Z+1.44,.64,!1)}else{const $=new Zt;$.position.set(.05,.89,.08),$.rotation.y=-.35,$.add(Wt(.28,.27,.26,S,0,.14,0,.022,.009,.008));const Mt=Wt(.24,.036,.34,ni,-.09,.32,0,.012,.006,.007);Mt.rotation.z=.6,$.add(Mt);const _t=Wt(.24,.036,.34,ni,.09,.32,0,.012,.006,.007);_t.rotation.z=-.6,$.add(_t);const Dt=vt(.045,.045,.032,10,D,-.14,.16,0,!1);Dt.rotation.z=Math.PI/2,$.add(Dt),y.add($);const kt=vt(.095,.115,.045,10,Tt,.26,.91,-.72);Nt(kt,.007),y.add(kt);const Yt=vt(.018,.018,.44,8,Tt,.26,1.12,-.72);Yt.rotation.z=.22,Nt(Yt,.005),y.add(Yt);const Ce=vt(.055,.175,.15,12,xi,.12,1.3,-.68);Ce.rotation.z=.45,Nt(Ce,.008),y.add(Ce);const be=new st(new tn(.064,8,6),new Be({color:16766334}));be.position.set(.11,1.24,-.66),y.add(be),Si(v,5.15,Z+1.48,.2,16758876,4.4,8.2,.12,"workshop",2,be),w(y,.11,1.24,-.66,1.35);const Et=vt(.055,.066,.12,10,ai,-.22,.95,.42,!1);Nt(Et,.006),y.add(Et);const ie=vt(.008,.018,.12,6,Tt,-.22,1.06,.42,!1);y.add(ie);const le=vt(.062,.062,.11,10,Te,.26,.945,.48,!1);Nt(le,.006),y.add(le),y.add(Wt(.18,.065,.078,tt,-.2,.925,-.42,.016,.006,.006,!1));for(const[dn,Qn,Wn]of[[-.85,.45,.4],[-.95,-.15,1.2],[-.75,.88,2.1],[-1.15,.22,.8],[-.82,-.65,1.7]]){const ii=new st(new Yn(.046,.015,5,8,Math.PI*1.4),S);ii.rotation.x=Math.PI/2,ii.rotation.z=Wn,ii.position.set(dn,.02,Qn),y.add(ii)}const yn=new st(new Yn(.16,.038,7,14),S);yn.rotation.x=Math.PI/2,yn.position.set(-.78,.042,-.92),Nt(yn,.007),y.add(yn),y.add(Wt(.44,.22,.28,Pt,-.82,.11,.92,.028,.01,.009));const Ne=new Zt;Ne.position.set(3.84,Z,-.14);const pn=vt(.24,.19,.34,12,tt,0,.17,0);Nt(pn,.009),Ne.add(pn);for(const[dn,Qn,Wn]of[[-.08,-.04,.18],[.06,-.05,-.14],[0,.07,.08],[.09,.05,-.22]]){const ii=vt(.042,.046,.34,8,Pt,dn,.34,Qn,!1);ii.rotation.z=Wn,Nt(ii,.006),Ne.add(ii)}v.add(Ne);for(let dn=0;dn<3;dn++){const Qn=Wt(.065,1.15,.22,Pt,6.02+dn*.1,Z+.54,1.9,.016,.007,.007);Qn.rotation.x=-.22,v.add(Qn)}y.add(Wt(.42,.12,1.2,Pt,.1,.31,-.1,.02,.008,.008));const Ln=vt(.08,.08,.18,10,ai,-.22,.34,.45);Nt(Ln,.006),y.add(Ln);const Fn=vt(.075,.075,.16,10,Te,-.22,.33,.65);Nt(Fn,.006),y.add(Fn),J(!0),G(4.86,Z+1.66,1.78,!0);const Tn=Wt(.42,.42,.036,tt,3.54,Z+1.14,-.465,.028,.009,.009,!1);Tn.rotation.z=.03,v.add(Tn);const Vn=new st(new on(.32,.32),Ye);Vn.position.set(3.54,Z+1.14,-.442),Vn.rotation.z=.03,v.add(Vn)}}v.add(y),We.registerWorktopSurface({id:"workbench",tier:L,worktopMesh:z,frontMeshes:[Ro],standSide:s?"right":"left",standClearance:.36,lateralOffset:.3,minStandZ:.96})}function lu(v,L){const y=new Zt;y.position.set(.55,Z,L===2?-.12:-.15),_(y,0,0,0,.74,.36,.48);for(const[Et,ie]of[[-.44,-.16],[.44,-.16],[-.44,.16],[.44,.16]]){const le=new st(new tn(.052,10,8),tt);le.scale.set(1,.72,1),le.position.set(Et,.036,ie),Nt(le,.007),y.add(le)}const z=L===2?1.12:1.06,H=L===2?.48:.46;y.add(Wt(z,.39,H,we,0,.25,0,.045,.015,.012));const W=new st(ws(z-.12,.09,.032),we);W.position.set(0,.06,H/2+.004),Nt(W,.007),y.add(W);for(const Et of[-.3,.3])y.add(Wt(.042,.32,.018,D,Et,.27,H/2+.01,.008,.004,.005,!1));y.add(Wt(.07,.07,.02,Tt,0,.32,H/2+.012,.016,.004,.005,!1));const ut=Wt(z+.08,.068,H+.06,Pt,0,.46,0,.042,.014,.011);if(y.add(ut),L===2){for(const ie of[-.55,.55]){y.add(Wt(.068,.2,.46,we,ie,.55,0,.028,.01,.009));const le=new st(Ks(.24,.032,!0),tt);le.position.set(ie,.46,.21),Nt(le,.007),y.add(le)}const Et=Wt(.32,.075,.34,At,-.34,.525,0,.055,.018,.009,!1);Et.rotation.y=.08,y.add(Et)}y.add(Wt(.38,.022,.34,tt,.78,.014,.06,.045,.007,.007,!1));for(const[Et,ie]of[[.7,.08],[.85,-.1]]){const le=new Zt;le.position.set(Et,0,.06),le.rotation.y=ie;const yn=vt(.05,.054,.26,10,Ue,0,.145,0);Nt(yn,.007),le.add(yn);const Ne=vt(.055,.053,.035,10,S,0,.265,0,!1);Nt(Ne,.005),le.add(Ne);const pn=new st(new tn(.056,10,8),Ue);pn.scale.set(.95,.65,1.45),pn.position.set(0,.042,.055),Nt(pn,.007),le.add(pn),y.add(le)}v.add(y);const bt=L===2?.36:.48,q=L===2?.98:1.08;v.add(Wt(q,.13,.048,tt,bt,Z+1.24,-.465,.022,.009,.009,!1)),v.add(Wt(q+.08,.055,.22,Pt,bt,Z+1.44,-.39,.028,.011,.009,!1));for(const Et of[-q*.38,q*.38]){const ie=new st(ws(.11,.15,.14),tt);ie.rotation.y=Math.PI/2,ie.position.set(bt+Et,Z+1.34,-.41),Nt(ie,.007),v.add(ie)}for(let Et=0;Et<4;Et++){const ie=bt-q*.36+Et*(q*.24),le=vt(.017,.014,.085,8,Tt,ie,Z+1.23,-.42,!1);le.rotation.x=Math.PI/2,Nt(le,.005),v.add(le)}const J=bt-q*.34,G=Wt(.28,.54,.1,Ue,J,Z+.94,-.38,.055,.018,.009);G.rotation.z=.03,v.add(G);const $=Wt(.18,.08,.09,S,J,Z+1.2,-.38,.028,.008,.007,!1);v.add($);const Mt=bt-q*.08,_t=Wt(.12,.44,.06,ai,Mt,Z+1,-.37,.028,.01,.007,!1);_t.rotation.z=-.04,v.add(_t);const Dt=bt+q*.24,kt=vt(.16,.17,.024,12,S,Dt,Z+1.22,-.36,!1);kt.rotation.x=Math.PI/2,Nt(kt,.006),v.add(kt);const Yt=new st(new tn(.095,10,8),S);Yt.scale.set(1,.95,.72),Yt.position.set(Dt,Z+1.22,-.32),Nt(Yt,.006),v.add(Yt);const Ce=bt-q*.22;if(v.add(Wt(.28,.16,.18,S,Ce,Z+1.545,-.38,.038,.012,.008,!1)),L===1){const Et=vt(.048,.056,.14,10,Tt,bt+q*.24,Z+1.535,-.38,!1);Nt(Et,.006),v.add(Et)}else{const Et=bt+q*.22,ie=vt(.068,.05,.11,10,ni,Et,Z+1.52,-.38,!1);Nt(ie,.006),v.add(ie);for(const[pn,Ln,Fn]of[[-.04,.08,.02],[.04,.09,-.01],[0,.11,.03]]){const Tn=new st(new ui(.052,0),Te);Tn.position.set(Et+pn,Z+1.52+Ln,-.38+Fn),Nt(Tn,.005),v.add(Tn)}for(const[pn,Ln]of[[-.02,.15],[.035,.14]]){const Fn=new st(new ui(.034,0),ai);Fn.position.set(Et+pn,Z+1.52+Ln,-.36),Nt(Fn,.005),v.add(Fn)}v.add(Wt(.42,.56,.044,tt,1.16,Z+1.24,-.465,.04,.012,.009,!1)),v.add(Wt(.32,.44,.048,Zs,1.16,Z+1.24,-.452,.028,.006,.005,!1));const le=vt(.042,.052,.05,8,Tt,1.48,Z+1.38,-.41,!1);Nt(le,.005),v.add(le);const yn=vt(.048,.048,.13,10,new Be({color:16765048}),1.48,Z+1.46,-.41,!1);v.add(yn);const Ne=vt(.025,.068,.05,10,Tt,1.48,Z+1.55,-.41,!1);Nt(Ne,.005),v.add(Ne),w(v,1.48,Z+1.46,-.41,.95),Si(v,1.48,Z+1.5,-.15,16758876,2.4,5.2,.16,"workshop",2,yn)}const be=new st(new on(L===2?1.58:1.26,L===2?.8:.7),un);if(be.rotation.x=-Math.PI/2,be.rotation.z=.025,be.position.set(2.9,Z+.017,1.58),be.receiveShadow=!0,v.add(be),L===2){const Et=new st(new on(1.42,.76),gt);Et.rotation.x=-Math.PI/2,Et.rotation.z=-.02,Et.position.set(.72,Z+.016,.92),Et.receiveShadow=!0,v.add(Et)}We.registerWorktopSurface({id:"hall_storage",tier:L,worktopMesh:ut,frontMeshes:[es],standSide:"front",standClearance:L===2?.88:.92,lateralOffset:.16,minStandZ:.96})}function Nt(v,L=.013){const z=v.geometry.clone(),H=z.attributes.position;z.computeVertexNormals();const W=z.attributes.normal,ut=new Map;for(let q=0;q<H.count;q++){const J=`${Math.round(H.getX(q)*2e3)}_${Math.round(H.getY(q)*2e3)}_${Math.round(H.getZ(q)*2e3)}`,G=ut.get(J);G?(G[0]+=W.getX(q),G[1]+=W.getY(q),G[2]+=W.getZ(q)):ut.set(J,[W.getX(q),W.getY(q),W.getZ(q)])}for(let q=0;q<H.count;q++){const J=`${Math.round(H.getX(q)*2e3)}_${Math.round(H.getY(q)*2e3)}_${Math.round(H.getZ(q)*2e3)}`,G=ut.get(J),$=Math.hypot(G[0],G[1],G[2])||1;H.setXYZ(q,H.getX(q)+G[0]/$*L,H.getY(q)+G[1]/$*L,H.getZ(q)+G[2]/$*L)}H.needsUpdate=!0;const bt=new st(z,wo);return bt.castShadow=!1,bt.receiveShadow=!1,v.add(bt),v}function Tp(v,L,y,z=.045,H=.014){const W=Math.min(H,L*.32,v*.18,y*.18),ut=Math.max(.02,v-W*2),bt=Math.max(.02,y-W*2),q=Math.max(.008,L-W*2),J=Math.min(z,ut*.42,bt*.42),G=ut/2,$=bt/2,Mt=new dr;Mt.moveTo(-G+J,-$),Mt.lineTo(G-J,-$),Mt.quadraticCurveTo(G,-$,G,-$+J),Mt.lineTo(G,$-J),Mt.quadraticCurveTo(G,$,G-J,$),Mt.lineTo(-G+J,$),Mt.quadraticCurveTo(-G,$,-G,$-J),Mt.lineTo(-G,-$+J),Mt.quadraticCurveTo(-G,-$,-G+J,-$);const _t=new Qr(Mt,{depth:q,bevelEnabled:!0,bevelThickness:W,bevelSize:W,bevelSegments:3,curveSegments:8});_t.rotateX(-Math.PI/2),_t.center();const Dt=_t.attributes.position,kt=_t.attributes.uv;for(let Yt=0;Yt<Dt.count;Yt++)kt.setXY(Yt,Dt.getX(Yt)/v+.5,Dt.getZ(Yt)/y+.5);return kt.needsUpdate=!0,_t.computeVertexNormals(),_t}function Wt(v,L,y,z,H,W,ut,bt=.045,q=.014,J=.012,G=!0){const $=new st(Tp(v,L,y,bt,q),z);return $.position.set(H,W,ut),$.castShadow=G,$.receiveShadow=!0,J>0&&Nt($,J),$}function ba(v,L,y,z){const H=v/2,W=new dr;if(W.moveTo(-H,0),W.lineTo(H,0),z==="t1"){W.lineTo(H,L*.66),W.bezierCurveTo(H*.85,L*.72,H*.58,L*.98,0,L*1.04),W.bezierCurveTo(-H*.58,L*.98,-H*.85,L*.72,-H,L*.66);const J=new ih,G=L*.7;J.moveTo(0,G+.075),J.lineTo(.065,G),J.lineTo(0,G-.075),J.lineTo(-.065,G),J.closePath(),W.holes.push(J)}else z==="t2"?(W.lineTo(H,L*.62),W.bezierCurveTo(H*.92,L*.84,H*.64,L*.76,H*.44,L*.9),W.bezierCurveTo(H*.28,L*1.06,H*.12,L*1.08,0,L*1.12),W.bezierCurveTo(-H*.12,L*1.08,-H*.28,L*1.06,-H*.44,L*.9),W.bezierCurveTo(-H*.64,L*.76,-H*.92,L*.84,-H,L*.62)):(W.lineTo(H,L*.72),W.bezierCurveTo(H*.55,L*.98,-H*.55,L*.98,-H,L*.72));W.closePath();const ut=new Qr(W,{depth:y,bevelEnabled:!0,bevelThickness:.014,bevelSize:.012,bevelSegments:3,curveSegments:14});ut.translate(0,-L/2,-y/2),ut.rotateY(Math.PI/2);const bt=ut.attributes.position,q=ut.attributes.uv;for(let J=0;J<bt.count;J++)q.setXY(J,bt.getZ(J)/v+.5,bt.getY(J)/L+.5);return q.needsUpdate=!0,ut.computeVertexNormals(),ut}function Ks(v,L,y=!0){const z=[new ft(.001,0),new ft(L*.95,.01),new ft(L*1.12,v*.08),new ft(L*.82,v*.16),new ft(L*.92,v*.45),new ft(L*1.1,v*.62),new ft(L*.8,v*.76),new ft(L*1.18,v*.86),new ft(L*.72,v*.93)];y?z.push(new ft(L*1.32,v*1.01),new ft(L*1.18,v*1.07),new ft(L*.58,v*1.13),new ft(.001,v*1.16)):z.push(new ft(L*.96,v),new ft(.001,v));const H=new cr(z,12);return H.computeVertexNormals(),H}function ws(v,L,y){const z=v/2,H=new dr;H.moveTo(-z,L),H.lineTo(z,L),H.lineTo(z,0),H.quadraticCurveTo(z*.72,L*.02,z*.52,L*.42),H.quadraticCurveTo(0,L*.68,-z*.52,L*.42),H.quadraticCurveTo(-z*.72,L*.02,-z,0),H.closePath();const W=new Qr(H,{depth:y,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:2,curveSegments:10});return W.translate(0,-L/2,-y/2),W.computeVertexNormals(),W}function wa(v,L,y,z=.24,H=.14,W=1){const q=new on(v,L,26,20);q.rotateX(-Math.PI/2);const J=q.attributes.position,G=q.attributes.uv;for(let $=0;$<J.count;$++){const Mt=J.getX($),_t=J.getZ($),Dt=Mt/v+.5,kt=_t/L+.5,Yt=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,Dt))),.45),Ce=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,kt))),.42);let be=y*(.42+.58*Yt*Ce);if(be+=Math.sin(Dt*13.5+kt*4.2+W)*.018*Ce,be+=Math.cos(Dt*7.2-kt*9+W*1.7)*.012*Yt,kt>.76){const Et=(kt-.76)/.24,ie=Math.sin(Dt*18+W)*.025*Et;be-=Et*Et*z+ie,J.setZ($,_t-Et*Et*.035)}if(kt<.14){const Et=(.14-kt)/.14;be-=Et*Et*.1}if(Dt<.16){const Et=(.16-Dt)/.16;be-=Et*Et*H,J.setX($,Mt+Et*Et*.02)}if(Dt>.88){const Et=(Dt-.88)/.12;be+=Math.sin(Et*Math.PI)*.028-Et*Et*.05}J.setY($,be),G.setXY($,Dt,1-kt)}return J.needsUpdate=!0,G.needsUpdate=!0,q.computeVertexNormals(),q}function cu(v,L,y){const z=new tn(.5,18,14),H=z.attributes.position;for(let W=0;W<H.count;W++){const ut=H.getX(W),bt=H.getY(W),q=H.getZ(W),J=1+.24*Math.abs(ut*q)*4,G=Math.hypot(ut*2,q*1.4),$=bt>0?-.14*Math.exp(-G*G*2.8):0;H.setXYZ(W,ut*v*J,(bt+$)*L,q*y*J)}return H.needsUpdate=!0,z.computeVertexNormals(),z}function Ep(v,L,y){const z=v/2,H=new dr;H.moveTo(-z,0),H.lineTo(z,0),H.lineTo(z,L*.62),H.bezierCurveTo(z,L*.96,z*.45,L*1.06,0,L*1.06),H.bezierCurveTo(-z*.45,L*1.06,-z,L*.96,-z,L*.62),H.closePath();const W=new Qr(H,{depth:y,bevelEnabled:!0,bevelThickness:.016,bevelSize:.014,bevelSegments:3,curveSegments:12});return W.translate(0,-L/2,-y/2),W.computeVertexNormals(),W}function Ts(v,L,y,z,H,W,ut,bt,q=0,J=0){const G=new Zt;G.position.set(W,ut,bt),G.rotation.set(0,J,q);const $=Wt(L,y,z,Ut(null,H,.88,0),0,0,0,.012,.006,.007,!1);G.add($),v.add(G)}function Jl(v,L){const y=new Zt;y.position.set(4.7,Z,-3.05);const z=[],H=[];let W=null;if(L===0){const bt=at(1.92,.13,.96,ge,0,.065,-.44);bt.userData.station="bed",Nn.push(bt),y.add(bt),W=bt;const q=at(.9,.06,.98,oi,-.45,.15,-.44,!1);y.add(q),H.push(q);const J=new st(new tn(.24,10,8),oe);J.scale.set(.85,.32,1.4),J.position.set(.68,.17,-.44),y.add(J),z.push(J)}else if(L===1){const ut=[[-1.04,-.6,.68,.025],[-1.04,.6,.68,-.025],[1.04,-.6,1.06,-.02],[1.04,.6,1.06,.02]];for(const[Tn,Vn,dn,Qn]of ut){const Wn=new st(Ks(dn,.052,!0),tt);Wn.position.set(Tn,0,Vn),Wn.rotation.z=Qn,Wn.castShadow=!0,Wn.receiveShadow=!0,Nt(Wn,.012),z.push(Wn)}z.push(Wt(2.08,.17,1.2,Pt,0,.3,0,.06,.018,.012)),z.push(Wt(2.02,.14,.07,Pt,0,.37,-.59,.03,.012,.01));const bt=new st(ba(1.18,.78,.065,"t1"),Pt);bt.position.set(1.04,.74,0),bt.castShadow=!0,bt.receiveShadow=!0,Nt(bt,.014),z.push(bt);const q=new st(ba(1.18,.44,.06,"foot"),Pt);q.position.set(-1.04,.5,0),q.castShadow=!0,q.receiveShadow=!0,Nt(q,.013),z.push(q),_(y,0,0,0,1.32,.84,.52);const J=Wt(1.96,.2,1.1,Se,0,.48,0,.09,.028,.01);J.userData.station="bed",Nn.push(J),W=J,y.add(J);const G=new st(new Bn(.055,.058,1.12,12),Se);G.rotation.x=Math.PI/2,G.position.set(.46,.6,0),G.castShadow=!0,y.add(G),z.push(G);const $=wa(1.44,1.16,.14,.11,.13,1.3),Mt=new st($,Ai);Mt.position.set(-.26,.53,0),Mt.castShadow=!0,Mt.receiveShadow=!0,y.add(Mt),H.push(Mt);const _t=wa(.42,1.18,.09,.11,.11,4.1),Dt=new st(_t,Ma);Dt.position.set(-.78,.59,0),Dt.castShadow=!0,Dt.receiveShadow=!0,y.add(Dt),H.push(Dt);const kt=new st(cu(.48,.22,.78),Se);kt.position.set(.7,.65,0),kt.rotation.z=-.1,kt.castShadow=!0,kt.receiveShadow=!0,Nt(kt,.011),z.push(kt);const Yt=Wt(2.02,.15,.065,Pt,0,.33,.6,.025,.012,.011);y.add(Yt);const Ce=-1.52,be=-.34,Et=new Zt;Et.position.set(Ce,0,be),Et.rotation.y=.04,_(Et,0,0,0,.42,.38,.44);for(const[Tn,Vn]of[[-.21,-.17],[.21,-.17],[-.21,.17],[.21,.17]]){const dn=new st(Ks(.5,.032,!1),tt);dn.position.set(Tn,0,Vn),dn.rotation.z=Tn>0?.05:-.05,dn.rotation.x=Vn>0?-.04:.04,dn.castShadow=!0,Nt(dn,.009),Et.add(dn)}Et.add(Wt(.56,.28,.46,Pt,0,.56,0,.05,.016,.012)),Et.add(Wt(.66,.055,.56,tt,0,.725,0,.065,.016,.012)),Et.add(Wt(.48,.038,.4,Pt,0,.2,0,.04,.01,.009,!1));const ie=new st(ws(.46,.1,.025),tt);ie.position.set(0,.39,.21),Nt(ie,.008),Et.add(ie),Et.add(Wt(.44,.15,.035,jt,0,.57,.23,.025,.01,.009,!1));const le=new st(new tn(.028,10,8),Tt);le.position.set(0,.57,.265),Nt(le,.007),Et.add(le);const yn=[new ft(.001,0),new ft(.095,.01),new ft(.075,.04),new ft(.092,.1),new ft(.068,.15),new ft(.052,.17)],Ne=new st(new cr(yn,12),Tt);Ne.position.set(.02,.75,-.02),Nt(Ne,.008),Et.add(Ne);const pn=[new ft(.045,0),new ft(.078,.07),new ft(.07,.14),new ft(.044,.22),new ft(.05,.26),new ft(.001,.265)],Ln=new st(new cr(pn,12),new Be({color:16767370}));Ln.position.set(.02,.91,-.02),Nt(Ln,.008),Et.add(Ln),Si(v,3.18,Z+1.02,-3.32,16760166,3,6.8,.16,"bedroom",1,Ln),w(Et,.02,1.03,-.02,1.2),Ts(Et,.2,.036,.15,4943487,.02,.238,.02,0,.14),Ts(Et,.18,.032,.13,11030075,.01,.272,.01,0,-.18);const Fn=new st(new Bn(.042,.036,.075,10),xi);Fn.position.set(-.18,.79,.13),Nt(Fn,.007),Et.add(Fn),y.add(Et)}else{const ut=[[-1.08,-.62,.74],[-1.08,.62,.74],[1.08,-.62,1.14],[1.08,.62,1.14]];for(const[mn,En,An]of ut){const Dr=new st(Ks(An,.055,!1),tt);Dr.position.set(mn,0,En),Dr.castShadow=!0,Nt(Dr,.012),z.push(Dr);const Es=new st(new tn(.072,12,10),Tt);Es.scale.set(1,1.18,1),Es.position.set(mn,An+.06,En),Nt(Es,.009),z.push(Es)}z.push(Wt(2.14,.2,1.24,wt,0,.34,0,.06,.02,.012)),z.push(Wt(2.06,.15,.07,wt,0,.4,-.61,.03,.012,.01));const bt=new st(ba(1.24,.92,.075,"t2"),Pt);bt.position.set(1.08,.8,0),bt.castShadow=!0,bt.receiveShadow=!0,Nt(bt,.015),z.push(bt);const q=Wt(.03,.34,.56,Gt,1.03,.86,0,.08,.01,.008,!1);z.push(q);const J=new st(ba(1.24,.48,.068,"foot"),Pt);J.position.set(-1.08,.54,0),J.castShadow=!0,J.receiveShadow=!0,Nt(J,.014),z.push(J),_(y,0,0,0,1.36,.86,.54);const G=Wt(2.02,.22,1.14,Se,0,.52,0,.09,.028,.01);G.userData.station="bed",Nn.push(G),y.add(G),W=G;const $=wa(1.56,1.2,.16,.12,.14,2.7),Mt=new st($,ya);Mt.position.set(-.24,.57,0),Mt.castShadow=!0,Mt.receiveShadow=!0,Mt.userData.station="bed",Nn.push(Mt),y.add(Mt),H.push(Mt);const _t=wa(.48,1.22,.1,.12,.12,5.4),Dt=new st(_t,ts);Dt.position.set(-.78,.64,0),Dt.castShadow=!0,Dt.receiveShadow=!0,y.add(Dt),H.push(Dt);for(const mn of[-.27,.27]){const En=new st(cu(.46,.22,.52),Se);En.position.set(.72,.7,mn),En.rotation.z=-.11,En.rotation.y=mn>0?-.06:.06,En.castShadow=!0,Nt(En,.011),z.push(En)}const kt=Wt(2.06,.16,.068,wt,0,.36,.62,.025,.012,.011);y.add(kt);const Yt=new Zt;Yt.position.set(-1.5,0,-.34),_(Yt,0,0,0,.42,.38,.46);for(const[mn,En]of[[-.21,-.18],[.21,-.18],[-.21,.18],[.21,.18]]){const An=new st(Ks(.24,.034,!1),tt);An.position.set(mn,0,En),An.rotation.z=mn>0?.04:-.04,Nt(An,.009),Yt.add(An)}Yt.add(Wt(.56,.38,.5,wt,0,.41,0,.055,.018,.012)),Yt.add(Wt(.66,.06,.58,Pt,0,.62,0,.07,.018,.012));const Ce=new st(ws(.46,.09,.025),wt);Ce.position.set(0,.21,.23),Nt(Ce,.008),Yt.add(Ce),Yt.add(Wt(.44,.16,.035,Gt,0,.46,.25,.025,.01,.009,!1));const be=new st(new tn(.026,10,8),Tt);be.position.set(0,.46,.285),Nt(be,.007),Yt.add(be);const Et=[new ft(.001,0),new ft(.085,.01),new ft(.095,.08),new ft(.065,.16),new ft(.038,.21),new ft(.045,.24)],ie=new st(new cr(Et,12),ni);ie.position.set(0,.65,-.04),Nt(ie,.008),Yt.add(ie);const le=new st(new Bn(.11,.22,.23,14),new Be({color:16769694}));le.position.set(0,.9,-.04),Nt(le,.009),Yt.add(le),Si(v,3.22,Z+1.05,-3.15,16760166,3.8,7.6,.08,"bedroom",2,le),w(Yt,0,.9,-.04,1.28);const yn=new st(new Bn(.042,.034,.072,10),xi);yn.position.set(.17,.68,.14),Nt(yn,.007),Yt.add(yn),Ts(Yt,.21,.03,.15,15919316,-.15,.665,.15,0,.18),y.add(Yt);const Ne=new Zt;Ne.position.set(2.85,Z,-3.86),_(Ne,0,0,0,.78,.34,.48);for(const[mn,En]of[[-.5,-.14],[.5,-.14],[-.5,.14],[.5,.14]]){const An=new st(new tn(.06,10,8),tt);An.scale.set(1.1,.85,1.1),An.position.set(mn,.05,En),Nt(An,.009),Ne.add(An)}Ne.add(Wt(1.2,.88,.42,Pt,0,.54,0,.06,.022,.014)),Ne.add(Wt(1.32,.075,.5,tt,0,1,0,.07,.02,.013));const pn=new st(ws(1.02,.09,.03),tt);pn.position.set(0,.09,.19),Nt(pn,.009),Ne.add(pn);for(const mn of[.27,.51]){Ne.add(Wt(1.02,.18,.038,Gt,0,mn,.21,.03,.012,.01,!1));for(const En of[-.26,.26]){const An=new st(new tn(.026,10,8),Tt);An.position.set(En,mn,.245),Nt(An,.007),Ne.add(An)}}Ne.add(Wt(1.04,.28,.06,tt,0,.77,.17,.02,.008,0,!1));const Ln=[10108466,4943487,13079110,6061138,8211554,12085306,4152171,11032642];for(let mn=0;mn<8;mn++){const En=.19+mn*5%4*.018,An=mn===6?-.22:mn===2?.08:(mn%3-1)*.03;Ts(Ne,.085,En,.18,Ln[mn],-.4+mn*.112,.65+En/2,.13,An,0)}const Fn=[new ft(.001,0),new ft(.065,.01),new ft(.095,.08),new ft(.072,.16),new ft(.058,.2),new ft(.074,.23)],Tn=new st(new cr(Fn,12),xi);Tn.position.set(.36,1.04,.02),Nt(Tn,.008),Ne.add(Tn);for(const[mn,En,An,Dr]of[[.36,1.32,.02,5930568],[.3,1.36,.05,14854214],[.42,1.35,-.02,13193788],[.35,1.4,.04,15918276]]){const Es=new st(new ui(.068,0),Ut(null,Dr,.9,0));Es.position.set(mn,En,An),Nt(Es,.007),Ne.add(Es)}const Vn=new st(new Bn(.06,.072,.04,10),Tt);Vn.position.set(-.36,1.06,.04),Nt(Vn,.007),Ne.add(Vn);const dn=new st(new Bn(.052,.055,.13,10),new Be({color:16766850}));dn.position.set(-.36,1.14,.04),Nt(dn,.007),Ne.add(dn);const Qn=new st(new qi(.075,.065,10),Tt);Qn.position.set(-.36,1.24,.04),Nt(Qn,.007),Ne.add(Qn),v.add(Ne);const Wn=new st(new on(2.05,1.28),gt);Wn.rotation.x=-Math.PI/2,Wn.position.set(4.15,Z+.018,-1.65),v.add(Wn);const ii=Wt(.56,.68,.045,tt,2.85,Z+1.66,-4.06,.04,.01,.01,!1);ii.rotation.z=-.02,v.add(ii);const Au=at(.45,.56,.03,mt,2.85,Z+1.66,-4.045,!1,!1,!1);Au.rotation.z=-.02,v.add(Au)}for(const ut of z)y.add(ut);v.add(y),W&&We.registerBedSurface({id:"bed",tier:L,mattressMesh:W,backMeshes:z,frontMeshes:H,headSide:s?"left":"right"})}function du(v,L){const y=new Zt;y.position.set(1.35,Z,-3.45),_(y,0,0,0,.82,.48,.46);for(const[q,J]of[[-.56,-.25],[.56,-.25],[-.56,.25],[.56,.25]]){const G=new st(Ks(.71,.038,!1),tt);G.position.set(q,0,J),G.rotation.z=q>0?.04:-.04,G.rotation.x=J>0?-.035:.035,G.castShadow=!0,Nt(G,.01),y.add(G)}y.add(Wt(1.22,.14,.56,L===2?wt:Pt,0,.64,0,.05,.016,.012));const z=new st(ws(1.06,.11,.028),tt);z.position.set(0,.55,.26),Nt(z,.009),y.add(z),y.add(Wt(.46,.11,.032,L===2?Gt:jt,0,.64,.285,.02,.008,.008,!1));const H=new st(new tn(.022,8,6),Tt);H.position.set(0,.64,.315),Nt(H,.006),y.add(H);const W=Wt(1.4,.075,.72,L===2?Pt:tt,0,.745,0,.075,.02,.013);W.userData.station="radio",bn.push(W),y.add(W);const ut=(q,J,G,$)=>{const Mt=new aa({map:i.glowHalo,color:16761962,transparent:!1,opacity:.16,depthWrite:!1,depthTest:!0,blending:Ko}),_t=new mo(Mt);return _t.position.set(q,J,G),_t.scale.set($,$*.7,1),_t.renderOrder=32,E.push(_t),_t},bt=q=>{const J=new Zt;J.position.set(0,0,q);const G=new st(new Bn(.21,.2,.055,14),Pt);G.position.set(0,.42,0),G.castShadow=!0,Nt(G,.01),J.add(G);for(let $=0;$<3;$++){const Mt=$/3*Math.PI*2+.3,_t=new st(Ks(.42,.024,!1),tt);_t.position.set(Math.cos(Mt)*.13,0,Math.sin(Mt)*.13),_t.rotation.z=-Math.cos(Mt)*.12,_t.rotation.x=Math.sin(Mt)*.12,Nt(_t,.007),J.add(_t)}return{group:J,seatMesh:G}};if(L===1){const q=Wt(.44,.26,.25,Ue,-.2,.9,-.06,.05,.018,.011);q.rotation.y=.06,q.userData.station="radio",bn.push(q),y.add(q);const J=new Be({color:16762472});C.push(J);const G=Wt(.18,.085,.025,J,-.2,.92,.07,.02,.005,.006,!1);G.rotation.y=.06,y.add(G),y.add(ut(-.2,.92,.088,.24));for(const kt of[-.33,-.07]){const Yt=new st(new Bn(.024,.024,.03,10),Tt);Yt.rotation.x=Math.PI/2,Yt.position.set(kt,.84,.075),Nt(Yt,.006),y.add(Yt)}const $=vt(.007,.011,.56,6,D,-.38,1.24,-.1,!1);$.rotation.z=.16,y.add($),Ts(y,.26,.035,.22,15260868,.3,.8,.06,0,.12),Ts(y,.22,.03,.18,11031101,.32,.832,.04,0,-.15);const Mt=new st(new Bn(.042,.036,.078,10),ni);Mt.position.set(.52,.82,-.1),Nt(Mt,.007),y.add(Mt),v.add(y);const _t=bt(.46);_t.group.position.set(1.35,Z,-3.45+.46),_t.seatMesh.userData.station="radio",bn.push(_t.seatMesh),v.add(_t.group),Zl.push(_t.group);const Dt=bt(.5);Dt.group.position.set(1.35,Z,-3.45+.5),Dt.group.visible=!1,v.add(Dt.group),$l.push(Dt.group),We.registerSeatSurface({id:"radio",tier:1,seatFacing:"north",seatMesh:Dt.seatMesh,backMeshes:[],tableTopMeshes:[y],tableCenter:{x:1.15,z:-3.51},defaultHipOffset:.46,zBias:-.02})}else{const q=new st(Ep(.54,.38,.26),tt);q.position.set(-.22,.96,-.08),q.rotation.y=.05,q.castShadow=!0,q.userData.station="radio",bn.push(q),Nt(q,.012),y.add(q);const J=new Be({color:16764011});C.push(J);const G=Wt(.3,.13,.02,Ut(i.knittedThrow,14205851,.95,0),-.22,1.07,.058,.055,.006,.006,!1);G.rotation.y=.05,y.add(G);const $=Wt(.24,.085,.028,J,-.22,.94,.062,.025,.006,.006,!1);$.rotation.y=.05,$.userData.station="radio",bn.push($),y.add($),y.add(ut(-.22,.94,.082,.28));for(const Yt of[-.36,-.08]){const Ce=new st(new Bn(.028,.028,.032,10),Tt);Ce.rotation.x=Math.PI/2,Ce.position.set(Yt,.87,.07),Nt(Ce,.006),y.add(Ce)}const Mt=vt(.008,.012,.72,6,D,-.44,1.4,-.14,!1);Mt.rotation.z=.14,y.add(Mt),Ts(y,.36,.032,.26,15919058,.3,.8,.06,0,-.08);const _t=new st(new Bn(.03,.04,.062,10),Tt);_t.position.set(.54,.81,-.08),Nt(_t,.007),y.add(_t),v.add(y);const Dt=Wi(v,1.35,Z,-2.89,Math.PI);Dt.seatMesh.userData.station="radio",bn.push(Dt.seatMesh),Zl.push(Dt.group);const kt=Wi(v,1.35,Z,-2.85,Math.PI);kt.group.visible=!1,$l.push(kt.group),We.registerSeatSurface({id:"radio",tier:2,seatFacing:"north",seatMesh:kt.seatMesh,backMeshes:kt.backMeshes,tableTopMeshes:[y],tableCenter:{x:1.13,z:-3.53},defaultHipOffset:.46,zBias:-.02})}}function Ql(v,L,y,z){const H=new Zt;H.position.set(L,y,z),H.add(at(.56,.44,.48,te,0,.22,0));const W=at(.42,.34,.4,Ot,.46,.17,.18);W.rotation.y=.35,H.add(W);const ut=vt(.09,.09,.85,10,ge,-.34,.38,-.12);ut.rotation.z=.28,H.add(ut),v.add(H)}function Cr(v,L,y,z,H){const W=new Zt;W.position.set(L,0,y),W.add(vt(.24,.3,.16,8,Lt,0,.08,0)),W.add(at(.18,2.55,.18,Ot,0,1.4,0));const ut=at(.12,.85,.12,Jt,.32,.48,0);ut.rotation.z=.68,W.add(ut);const bt=new st(new qi(.17,.16,4),Ot);bt.position.set(0,2.75,0),W.add(bt),W.add(at(.76,.055,.055,D,-.38,2.46,0));const q=new st(new Yn(.22,.022,6,14,Math.PI*.85),D);q.position.set(-.24,2.24,0),q.rotation.z=.15,W.add(q);const J=-.68;W.add(vt(.015,.015,.16,6,D,J,2.36,0,!1));const G=new st(new qi(.23,.18,4),Ht);G.position.set(J,2.24,0),W.add(G);const $=vt(.16,.12,.32,4,new Be({color:16765562}),J,2.02,0,!1);$.rotation.y=Math.PI/4,W.add($);const Mt=vt(.14,.09,.08,4,D,J,1.84,0,!1);if(Mt.rotation.y=Math.PI/4,W.add(Mt),z){W.add(at(.78,.3,.44,ai,-.38,.15,.24));const _t=Ut(null,4943420,.94,0),Dt=Ut(null,13187890,.88,0);for(const[kt,Yt]of[[-.6,.24],[-.38,.22],[-.16,.26],[-.48,.34],[-.26,.16]]){const Ce=new st(new ui(.14,1),_t);Ce.position.set(kt,.34,Yt),W.add(Ce);const be=new st(new ui(.075,0),Dt);be.position.set(kt,.46,Yt),W.add(be)}}v.add(W),Si(v,L-.68,2.02,y,16757324,z?4.8:2.8,z?10:7,.22,"yard",H,$)}function hu(v,L,y){const z=new Zt;z.position.set(L,0,y),_(z,0,0,0,1.15,1.05,.52);const H=vt(.86,.92,.92,14,Ft,0,.46,0);H.userData.station="well",wn.push(H),z.add(H),z.add(vt(.94,.94,.12,14,Lt,0,.95,0)),z.add(vt(.72,.72,.06,12,Ut(null,2504770,.35,.05),0,.98,0,!1));for(const J of[-.74,.74])z.add(at(.12,1.48,.12,Ot,J,1.66,0));const W=at(1.88,.08,.98,pt,0,2.52,-.38);W.rotation.x=-.62,z.add(W);const ut=at(1.88,.08,.98,pt,0,2.52,.38);ut.rotation.x=.62,z.add(ut);const bt=vt(.06,.06,1.48,10,Jt,0,1.72,0);bt.rotation.z=Math.PI/2,z.add(bt),z.add(vt(.014,.014,.46,6,te,0,1.46,0,!1));const q=vt(.18,.14,.28,10,Jt,0,1.18,0);q.userData.station="well",wn.push(q),U.push({mesh:q,baseY:1.18}),z.add(q),v.add(z)}function uu(v,L,y){const z=new Zt;z.position.set(L,0,y),z.add(at(.62,.46,.52,Jt,0,.23,0));const H=at(.5,.38,.46,te,-.45,.19,.32);H.rotation.y=.38,z.add(H);const W=new st(new tn(.28,10,8),Ut(null,11046760,.96,0));W.scale.set(.95,1.15,.95),W.position.set(.45,.28,.24),W.castShadow=!0,z.add(W),z.add(vt(.14,.16,.52,12,Kt,.78,.26,-.1)),z.add(vt(.09,.12,.14,10,Kt,.78,.58,-.1)),v.add(z)}{const v=Oe.kitchen[0];Q(v,"./sprites/props/window-base.webp",-3.55,Z+1.48,-4.06,1.18,1.38,0),ql(v,0),Yl(v,0),Kl(v,0),Ql(v,-5.25,Z,.95)}{const v=Oe.kitchen[1];Q(v,"./sprites/props/window-base.webp",-3.55,Z+1.48,-4.06,1.18,1.38,0),ql(v,1),Yl(v,1),Kl(v,1)}{const v=Oe.kitchen[2];Q(v,"./sprites/props/window-t2.webp",-3.55,Z+1.48,-4.06,1.24,1.44,0),ql(v,2),Yl(v,2),Kl(v,2),v.add(at(.05,.05,1.35,D,-6.34,Z+1.65,-2.55,!1));for(let y=0;y<3;y++){const z=-2.95+y*.4,H=vt(.14-y*.015,.14-y*.015,.03,12,Ht,-6.3,Z+1.38,z,!1);H.rotation.z=Math.PI/2,v.add(H),v.add(at(.03,.22,.03,D,-6.3,Z+1.54,z,!1))}for(const[y,z]of[[-5.75,-4.04],[-5.45,-4.04]]){const H=new st(new qi(.09,.34,7),Ue);H.position.set(y,Z+1.72,z),v.add(H)}v.add(at(.24,.05,.95,Jt,-6.24,Z+1.15,-2.6)),[13191736,14393404,6061128,4943490].forEach((y,z)=>{v.add(vt(.045,.048,.13,8,Ut(null,y,.5,.05),-6.24,Z+1.24,-2.9+z*.2,!1))}),v.add(at(.56,.68,.04,mt,-1.05,Z+1.62,-4.06,!0,!1,!1)),v.add(vt(.11,.13,.06,12,ni,-1.15,Z+.03,-2.75,!1)),v.add(vt(.11,.13,.06,12,xi,-.88,Z+.03,-2.68,!1)),v.add(at(.45,.02,.85,te,-6.05,Z+.015,-.8,!1))}es.position.set(.55,Z+.48,-.14),es.add(at(.38,.22,.28,S,-.14,.11,0)),es.add(at(.4,.04,.3,Ot,-.14,.23,0));const Rr=new Zt;Rr.position.set(.24,0,.02),Rr.rotation.y=-.35,Rr.add(at(.22,.24,.2,Te,0,.12,0));const fu=at(.2,.03,.26,Ot,-.07,.27,0);fu.rotation.z=.58,Rr.add(fu);const pu=at(.2,.03,.26,Ot,.07,.27,0);pu.rotation.z=-.58,Rr.add(pu),es.add(Rr),es.visible=!1,o.add(es);function Ap(v){es.visible=v}Ro.position.set(5.35,Z+.895,.8),o.add(Ro);const Pr={wood:new Zt,electronics:new Zt,textile:new Zt,items:new Zt};for(const v of Object.values(Pr))v.visible=!1,Ro.add(v);const mu=Ut(i.woodFurniture,14728582,.9,0),Cp=Ut(null,3107653,.7,.05),tc=Ut(null,13073221,.5,.35),gu=Ut(null,9321266,.98,0),Rp=Ut(null,14206880,.98,0),Pp=Ut(null,15853256,.9,0),Lp=Ut(null,8014376,.9,0),Dp=Ut(null,9276036,.95,0),Ip=new Be({color:16762990}),kp=new Be({color:16751164});{const v=Pr.wood;v.add(at(.34,.035,.9,mu,-.22,.018,-.05)),v.add(at(.3,.035,.82,te,-.2,.053,-.02)),v.add(at(.26,.035,.7,mu,-.18,.088,0));const L=vt(.016,.018,.34,6,Jt,.2,.02,.42,!1);L.rotation.x=Math.PI/2,v.add(L),v.add(at(.06,.05,.16,D,.2,.025,.6,!1)),v.add(at(.1,.018,.5,Kt,.22,.012,-.42,!1)),v.add(at(.09,.04,.13,Ot,.22,.022,-.7,!1))}{const v=Pr.electronics;v.add(at(.42,.02,.34,Cp,-.12,.01,.02));for(const[H,W]of[[-.22,-.06],[-.08,.08],[0,-.04],[-.16,.1]])v.add(at(.05,.035,.04,D,H,.035,W,!1));v.add(vt(.035,.035,.06,10,tc,-.02,.04,.12,!1)),v.add(at(.2,.12,.16,Jt,.26,.06,-.36)),v.add(vt(.045,.045,.02,12,Tt,.26,.125,-.36,!1));const L=new st(new Yn(.06,.018,6,14),tc);L.rotation.x=Math.PI/2,L.position.set(.24,.02,.3),v.add(L);const y=vt(.018,.022,.3,8,Kt,.2,.025,.02,!1);y.rotation.x=Math.PI/2,y.rotation.z=.5,v.add(y);const z=vt(.006,.012,.08,6,kp,.1,.025,-.12,!1);z.rotation.x=Math.PI/2,z.rotation.z=.5,v.add(z);for(const[H,W,ut]of[[-.3,.3,11549230],[-.26,.36,2899536],[-.2,.32,13937722]]){const bt=vt(.008,.008,.22,5,Ut(null,ut,.8,0),H,.012,W,!1);bt.rotation.x=Math.PI/2,bt.rotation.z=H*3,v.add(bt)}}{const v=Pr.textile;v.add(at(.46,.04,.4,gu,-.14,.02,-.02)),v.add(at(.42,.035,.36,gu,-.13,.057,-.01)),v.add(at(.36,.03,.3,Rp,-.12,.09,0)),v.add(vt(.05,.05,.12,12,Pp,.24,.06,.32,!1)),v.add(vt(.065,.065,.012,12,Jt,.24,.006,.32,!1)),v.add(vt(.065,.065,.012,12,Jt,.24,.12,.32,!1)),v.add(vt(.045,.045,.1,12,tc,.26,.05,-.36,!1));const L=at(.025,.008,.22,Kt,.2,.008,-.02,!1);L.rotation.y=.25,v.add(L);const y=at(.025,.008,.22,Kt,.24,.008,-.02,!1);y.rotation.y=-.25,v.add(y)}{const v=Pr.items;v.add(vt(.085,.1,.03,10,Tt,-.12,.015,0,!1)),v.add(vt(.07,.07,.16,10,Ip,-.12,.11,0,!1)),v.add(vt(.05,.09,.05,10,Tt,-.12,.215,0,!1));const L=new st(new Yn(.06,.008,5,12,Math.PI),Tt);L.position.set(-.12,.24,0),v.add(L);for(const[z,H]of[[.36,.2],[.46,-.35]]){const W=at(.5,.012,.06,Lp,.12,.008,z,!1);W.rotation.y=H,v.add(W)}v.add(at(.12,.035,.3,Dp,.22,.018,-.34,!1));const y=at(.035,.01,.26,Kt,.22,.04,-.36,!1);y.rotation.y=.15,v.add(y),v.add(at(.03,.025,.1,Ot,.25,.04,-.2,!1))}const js=new Zt;js.visible=!1,o.add(js);const Up=Ut(i.woodFurniture,15123594,.92,0);Ut(null,14135930,.96,0);function Lr(v,L,y,z,H=1){const W=new st(new Yn(.038*H,.011*H,5,8,Math.PI*1.45),Up);W.rotation.x=Math.PI/2,W.rotation.z=z,W.position.set(v,L,y),js.add(W)}Lr(4.98,Z+.905,1.55,.5,1.05),Lr(5.08,Z+.905,1.42,1.7,.85),Lr(4.9,Z+.905,1.68,2.4,.75),Lr(4.42,Z+.028,1.22,.3,1.1),Lr(4.28,Z+.028,.98,1.4,.9),Lr(4.52,Z+.028,1.42,2.2,.8);const ec=new st(new kl(.16,12),new Be({color:14267772,transparent:!0,opacity:.38,depthWrite:!1}));ec.rotation.x=-Math.PI/2,ec.position.set(4.4,Z+.022,1.18),js.add(ec);const nc=new st(new kl(.11,12),new Be({color:14729354,transparent:!0,opacity:.34,depthWrite:!1}));nc.rotation.x=-Math.PI/2,nc.position.set(5,Z+.898,1.52),js.add(nc);let _u=!1,vu=!1;function Np(v){_u=v,v?(vu=!0,js.visible=!0):vu&&(js.visible=!0)}function Fp(v,L){for(const[y,z]of Object.entries(Pr))z.visible=L&&y===v}const Xi=new Map,Js=new O,Ta=new se;Xi.set("workbench",{id:"workbench",state:null,apply(){this.state=null;for(const v of au)v.visible=!0},update(){}});let ic=!1;const Po=[];function sc(){for(const v of Po){const L=Xi.get(v.seatId),y=!!(L!=null&&L.state)&&L.state.occupant===v.occupant;v.sprite.group.visible=y&&!ic}}function zp(v){ic!==v&&(ic=v,sc())}function Op(){const v={};for(const L of Po){const y=Xi.get(L.seatId);y!=null&&y.state&&y.state.occupant===L.occupant&&(L.sprite.group.getWorldPosition(Js),v[L.occupant]={x:Js.x,z:Js.z})}return v}function Ea(v,L,y,z=0,H=!1){const W=new Zt;W.visible=!1,o.add(W);const ut=H?"./sprites/player-eat-back-strip.webp":"./sprites/player-eat-strip.webp",bt=H?"./sprites/erik-eat-back-strip.webp":"./sprites/erik-eat-strip.webp",q=new ro(t,{eat:{url:ut,frames:4,fps:3.6}},"eat",1.88,i.contactShadow,.54);q.group.visible=!1,W.add(q.group);const J=new ro(t,{eat:{url:bt,frames:4,fps:3.8}},"eat",1.92,i.contactShadow,.54);J.group.visible=!1,W.add(J.group),Po.push({seatId:v,occupant:"player",sprite:q}),Po.push({seatId:v,occupant:"erik",sprite:J});const G=$=>{const Mt=We.getSeat(v);if(Mt){if(!$){wi(Mt,q,!1),wi(Mt,J,!1);return}if(H){$.occupant==="player"?(wi(Mt,J,!1),wi(Mt,q,!0,{hipOffset:.46,extraZ:-.02})):(wi(Mt,q,!1),wi(Mt,J,!0,{hipOffset:.62,extraZ:-.02}));return}$.occupant==="player"?(wi(Mt,J,!1),wi(Mt,q,!0,{hipOffset:.465,extraTuckX:.04,extraZ:.1})):(wi(Mt,q,!1),wi(Mt,J,!0,{hipOffset:.625,extraTuckX:.02,backrestRevealX:.12,extraZ:0}))}};Xi.set(v,{id:v,state:null,apply($){const Mt=Sa>=z,_t=Mt&&$!==null;for(const Dt of L)Dt.visible=Mt&&!_t;for(const Dt of y)Dt.visible=_t;if(W.visible=_t,!_t||!$){q.group.visible=!1,J.group.visible=!1,G(null);return}$.occupant==="player"?(q.group.visible=!0,J.group.visible=!1,q.setAnim("eat")):(q.group.visible=!1,J.group.visible=!0,J.setAnim("eat")),G($),sc()},update($,Mt,_t){if(!this.state||Sa<z)return;const Dt=this.state.occupant==="player"?q:J;Dt.group.getWorldPosition(Js);const kt=_t(Js,Ta);Dt.setLighting(Ta,kt,$),Dt.update($,Mt)}})}Ea("table_seat_left",$h,Kh,0,!1),Ea("table_seat_right",jh,Jh,0,!1),Ea("table_seat_front_left",Qh,tu,1,!0),Ea("table_seat_front_right",eu,nu,2,!0);{const v=new Zt;v.visible=!1,o.add(v);const L=new ro(t,{radio:{url:"./sprites/player-radio-strip.webp",frames:4,fps:4}},"radio",1.88,i.contactShadow,.54);L.group.visible=!1,v.add(L.group),Po.push({seatId:"radio",occupant:"player",sprite:L});const y=z=>{const H=We.getSeat("radio");if(H){if(!z){wi(H,L,!1);return}wi(H,L,!0,{hipOffset:.46,extraZ:-.02})}};Xi.set("radio",{id:"radio",state:null,apply(z){const H=z!==null;for(const W of Zl)W.visible=!H;for(const W of $l)W.visible=H;if(v.visible=H,!H||!z){L.group.visible=!1,y(null);return}L.group.visible=!0,L.setAnim("radio"),y(z),sc()},update(z,H,W){if(!this.state)return;L.group.getWorldPosition(Js);const ut=W(Js,Ta);L.setLighting(Ta,ut,z),L.update(z,H)}})}function Bp(v){Sa=Math.max(0,Math.min(2,Math.round(v)));for(const L of["table_seat_front_left","table_seat_front_right"]){const y=Xi.get(L);y&&y.apply(y.state)}}function Hp(){return Sa}function Gp(v,L){return v===L?!0:!v||!L?!1:v.occupant===L.occupant&&(v.variant??"")===(L.variant??"")}function Vp(v,L){const y=v==="table_seat"?"table_seat_left":v,z=Xi.get(y);z&&(Gp(z.state,L)||(z.state=L?{occupant:L.occupant,variant:L.variant}:null,z.apply(z.state)))}function Wp(){const v={};for(const[L,y]of Xi.entries())v[L]=y.state?{occupant:y.state.occupant,variant:y.state.variant}:null;return v}function Xp(v,L,y){for(const z of Xi.values())z.state&&z.update(v,L,y)}{const v=Oe.workshop[0];jl(v,0),Ql(v,.65,Z,1.1)}{const v=Oe.workshop[1];jl(v,1),lu(v,1)}{const v=Oe.workshop[2];jl(v,2),lu(v,2)}{const v=Oe.bedroom[0];Q(v,"./sprites/props/window-base.webp",1.3,Z+1.48,-4.06,1.16,1.36,0),Q(v,"./sprites/props/window-base.webp",4.6,Z+1.48,-4.06,1.16,1.36,0),Q(v,"./sprites/props/window-base.webp",6.36,Z+1.38,-2.3,1.08,1.28,-Math.PI/2),Jl(v,0),Ql(v,.75,Z,-3.3)}{const v=Oe.bedroom[1];Q(v,"./sprites/props/window-base.webp",1.3,Z+1.48,-4.06,1.16,1.36,0),Q(v,"./sprites/props/window-base.webp",4.6,Z+1.48,-4.06,1.16,1.36,0),Q(v,"./sprites/props/window-base.webp",6.36,Z+1.38,-2.3,1.08,1.28,-Math.PI/2),Jl(v,1),du(v,1);const L=new st(new on(1.38,.86),un);L.rotation.x=-Math.PI/2,L.rotation.z=.04,L.position.set(2.65,Z+.017,-2.28),L.receiveShadow=!0,v.add(L);for(const[J,G]of[[3.14,.28],[3.34,.14]]){const $=new st(new tn(.075,10,8),ni);$.scale.set(1.5,.45,.82),$.position.set(J,Z+.036,-2),$.rotation.y=G,$.castShadow=!0,Nt($,.007),v.add($)}const y=new Zt;y.position.set(2.95,Z+1.4,-4),y.add(Wt(.96,.055,.22,Pt,0,0,0,.03,.012,.01));for(const J of[-.34,.34]){const G=new st(ws(.12,.16,.14),tt);G.rotation.y=Math.PI/2,G.position.set(J,-.1,-.02),Nt(G,.008),y.add(G)}const z=[10108466,4943487,13079110,6061138,8737643];for(let J=0;J<5;J++){const G=.2+J%3*.025,$=J===4?-.24:J===0?.06:0;Ts(y,.058,G,.15,z[J],-.32+J*.072,.028+G/2,0,$,0)}const H=new st(new Bn(.042,.046,.11,10),Zs);H.position.set(.16,.082,0),Nt(H,.006),y.add(H);const W=new st(new ui(.055,0),Ut(null,14195778,.9,0));W.position.set(.16,.17,0),Nt(W,.006),y.add(W);const ut=new st(new Bn(.032,.036,.11,10),Y);ut.position.set(.32,.082,.02),Nt(ut,.006),y.add(ut),v.add(y);const bt=Wt(.4,.34,.038,tt,2.95,Z+1.88,-4.07,.03,.01,.009,!1);bt.rotation.z=.035,v.add(bt);const q=at(.31,.25,.032,mt,2.95,Z+1.88,-4.056,!1,!1,!1);q.rotation.z=.035,v.add(q)}{const v=Oe.bedroom[2];Q(v,"./sprites/props/window-t2.webp",1.3,Z+1.48,-4.06,1.22,1.42,0),Q(v,"./sprites/props/window-t2.webp",4.6,Z+1.48,-4.06,1.22,1.42,0),Q(v,"./sprites/props/window-t2.webp",6.36,Z+1.38,-2.3,1.12,1.32,-Math.PI/2),Jl(v,2),du(v,2)}if(By(e,Oe,Z,{woodMat:Jt,darkWoodMat:Ot,copperMat:Ht}),e==="bondgard_sjo"){Gy(o,Oe,{woodMat:Jt,darkWoodMat:Ot,mossyStoneMat:Ft,ironMat:D,copperMat:Ht,roofMat:pt,stoneMat:Lt},wn,Mn,U,d),Cr(Oe.yard[1],-1.15,5.2,!1,1),Cr(Oe.yard[2],-1.15,5.2,!0,2);for(const[v,L,y]of[[-2.85,3.5,.42],[-2.45,4.5,.38],[-2.75,5.5,.44],[-2.25,6.5,.4]])Oe.yard[2].add(vt(y,y*1.05,.05,9,Ft,v,.025,L,!1))}else if(e==="bondgard_hast"){Vy(o,Oe,{woodMat:Jt,darkWoodMat:Ot,roofMat:pt},d);{const v=Oe.yard[1];Cr(v,1.15,5.2,!1,1);const L=at(1.5,.85,.95,Lt,-9.8,.425,-2);L.userData.station="utekok",Mn.push(L),v.add(L),v.add(vt(.11,.12,1.5,10,D,-10.1,1.55,-2.2))}{const v=Oe.yard[2];Cr(v,1.15,5.2,!0,2),hu(v,-9.4,4.6),uu(v,-3.4,5.3);const L=at(2.1,.95,1.35,Ft,-9.8,.475,-2);L.userData.station="utekok",Mn.push(L),v.add(L),v.add(vt(.24,.2,.3,12,Ht,-9.3,1.1,-2));for(const[z,H]of[[-11,-3.1],[-8.5,-3.1],[-11,-.9],[-8.5,-.9]])v.add(at(.14,2.35,.14,Ot,z,1.175,H));const y=at(3,.16,2.8,pt,-9.75,2.4,-2);y.rotation.z=.06,v.add(y),v.add(vt(.13,.14,1.2,10,D,-10.1,2.95,-2.2)),v.add(at(2,1.6,1.5,Ot,-9,.8,-5)),v.add(at(2.3,.15,1.8,pt,-9,1.68,-5));for(const[z,H,W]of[[2.85,3.5,.42],[2.45,4.5,.38],[2.75,5.5,.44],[2.25,6.5,.4]])v.add(vt(W,W*1.05,.05,9,Ft,z,.025,H,!1))}}else{{const v=Oe.yard[1];Cr(v,1.15,5.2,!1,1),v.add(at(1.5,.08,.42,Jt,.5,.44,2.72)),v.add(at(.12,.44,.36,Ot,-.1,.22,2.72)),v.add(at(.12,.44,.36,Ot,1.1,.22,2.72));const L=at(1.5,.85,.95,Lt,-9.8,.425,-2);L.userData.station="utekok",Mn.push(L),v.add(L),v.add(vt(.11,.12,1.5,10,D,-10.1,1.55,-2.2)),v.add(at(1.6,1.25,1.4,qt,9.6,.625,-1.8));const y=new st(new qi(1.42,.78,4),pt);y.rotation.y=Math.PI/4,y.position.set(9.6,1.62,-1.8),y.castShadow=!0,v.add(y),De(v,8.2,-.4,0,!1,.92),De(v,9.3,.1,1,!0,.88),De(v,10.2,-.6,2,!1,.86),v.add(at(2.1,.35,1.05,Ot,8.8,.175,4.4)),v.add(at(1.9,.37,.88,Ut(null,4930348,.96,0),8.8,.18,4.4,!1))}{const v=Oe.yard[2];Cr(v,1.15,5.2,!0,2),hu(v,-9.4,4.6),uu(v,-3.4,5.3),v.add(at(1.6,.08,.45,Jt,.5,.46,2.75)),v.add(at(1.6,.42,.08,Jt,.5,.72,2.55)),v.add(at(.12,.46,.38,Ot,-.15,.23,2.75)),v.add(at(.12,.46,.38,Ot,1.15,.23,2.75));const L=at(2.1,.95,1.35,Ft,-9.8,.475,-2);L.userData.station="utekok",Mn.push(L),v.add(L),a(v,-9.3,1.28,-2,4,.08,1.1,!1,"utekok"),a(v,-10.1,3.6,-2.2,5,.16,2.2,!0,"utekok"),w(v,-9.8,.55,-1.25,1.3);const y=at(.45,.25,.05,new Be({color:16749112}),-9.8,.5,-1.31,!1,!1,!1);v.add(y),Si(v,-9.8,1.1,-1.2,16747318,3.6,7.6,.42,"yard",2,y),v.add(vt(.24,.2,.3,12,Ht,-9.3,1.1,-2));for(const[q,J]of[[-11,-3.1],[-8.5,-3.1],[-11,-.9],[-8.5,-.9]])v.add(at(.14,2.35,.14,Ot,q,1.175,J));const z=at(3,.16,2.8,pt,-9.75,2.4,-2);z.rotation.z=.06,v.add(z),v.add(vt(.13,.14,1.2,10,D,-10.1,2.95,-2.2)),v.add(at(2,1.6,1.5,Ot,-9,.8,-5)),v.add(at(2.3,.15,1.8,pt,-9,1.68,-5)),v.add(at(2.2,1.45,1.75,qt,9.6,.725,-2));const H=new st(new qi(1.9,.92,4),pt);H.rotation.y=Math.PI/4,H.position.set(9.6,1.9,-2),H.castShadow=!0,v.add(H);const W=at(.45,.08,.9,Jt,9.6,.25,-.82);W.rotation.x=.45,v.add(W),De(v,7.8,-.5,0,!1,.96),De(v,9.1,.2,1,!0,.9),De(v,10.6,.5,2,!1,.92),De(v,8.7,.95,3,!0,.86);for(const[q,J]of[[8.8,3.6],[9.4,5.4]]){v.add(at(2.3,.4,1.15,Ot,q,.2,J)),v.add(at(2.1,.42,.98,Ut(null,4930348,.96,0),q,.21,J,!1));for(let G=-1;G<=1;G++){const $=new st(new ui(.24,0),Ut(null,6061128,.92,0));$.position.set(q+G*.65,.52,J),$.scale.set(1.1,.78,1),v.add($)}}for(const q of[7.8,9.8])v.add(at(.08,1.4,.08,Jt,q,.7,2.95));v.add(at(2.1,.06,.06,Jt,8.8,1.32,2.95)),v.add(vt(.14,.16,.34,12,Kt,7.2,.17,4.1));const ut=vt(.02,.035,.32,8,Kt,7.42,.25,4.1,!1);ut.rotation.z=-.8,v.add(ut);for(const[q,J,G]of[[2.85,3.5,.42],[2.45,4.5,.38],[2.75,5.5,.44],[2.25,6.5,.4]])v.add(vt(G,G*1.05,.05,9,Ft,q,.025,J,!1));const bt=[15123277,13193796,15262416,9282768];for(const[q,J,G]of[[-5.6,3.2,0],[-4.9,3.5,1],[5.8,3.3,2],[6.4,3.1,0],[7.3,2.6,3],[-7.2,1.8,0]]){const $=new st(new ui(.15,0),Ue);$.position.set(q,.08,J),$.scale.set(1.2,.65,1.2),v.add($);const Mt=new st(new ui(.06,0),Ut(null,bt[G],.9,0));Mt.position.set(q,.17,J),v.add(Mt)}for(let q=0;q<3;q++)for(let J=0;J<5;J++){const G=vt(.055,.058,.48,8,it,-5.8+J*.13,.12+q*.11,2.55);G.rotation.x=Math.PI/2,v.add(G)}}Hy(Oe,{woodMat:Jt,darkWoodMat:Ot,roofMat:pt,faluMat:qt},d)}const Lo=new Zt;Lo.visible=!1,o.add(Lo);const Do=new Zt;Do.position.set(-7.5,.08,6);const Aa=new dr;Aa.moveTo(0,0);const qp=8.4,xu=.38;Aa.absarc(0,0,qp,-xu,xu,!1),Aa.lineTo(0,0);const rc=new Dh(Aa,18);rc.rotateX(-Math.PI/2);const Yp=new st(rc,new Be({color:15100482,transparent:!0,opacity:.24,side:Kn,depthWrite:!1}));Do.add(Yp);const Zp=new Yg(new Lh(rc),new Bl({color:16027752,transparent:!0,opacity:.75}));Do.add(Zp),Lo.add(Do);const $p=new Be({color:6731992,transparent:!0,opacity:.55,side:Kn,depthWrite:!1});for(const[v,L]of[[-4.8,2.6],[.5,3.3],[6.8,2.8],[-7.2,-1.8]]){const y=new st(new _a(.45,.62,18),$p);y.rotation.x=-Math.PI/2,y.position.set(v,.09,L),Lo.add(y)}let yu=!1;function Mu(){if(!yu)return;for(const y of cc){const z=We.getSeat(y.id);if(z){y.standPos.x=z.standPos.x,y.standPos.z=y.id==="radio"?Math.max(z.standPos.z,-2.06):z.standPos.z,y.faceTarget.x=z.faceTarget.x,y.faceTarget.z=z.faceTarget.z;continue}const H=We.getWorktop(y.id);H&&(y.standPos.x=H.standPos.x,y.standPos.z=H.standPos.z,y.faceTarget.x=H.faceTarget.x,y.faceTarget.z=H.faceTarget.z)}const v=We.getWorktop("workbench");v&&Ro.position.set(v.worktopCenter.x,v.worktopY+.005,v.worktopCenter.z);const L=We.getWorktop("hall_storage");L&&es.position.set(L.worktopCenter.x,L.worktopY,L.worktopCenter.z);for(const y of["table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right","radio"]){const z=Xi.get(y);z!=null&&z.state&&z.apply(z.state)}}function Io(v,L){Oe[v].forEach((y,z)=>{y.visible=z===L}),v==="kitchen"?(li.map=L===0?lt:L===1?r.kitchenWallT1??ht:r.kitchenWallT2??yt,li.needsUpdate=!0,To.map=L===0?et:r.kitchenFloorUpgraded??ct,To.needsUpdate=!0,We.setActiveTierForIds(["counter","stove","table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right"],L)):v==="bedroom"?(yi.map=L===0?lt:L===1?r.bedroomWallT1??i.bedroomWallT1:r.bedroomWallT2??dt,yi.needsUpdate=!0,Eo.map=L===0?et:ct,Eo.needsUpdate=!0,We.setActiveTierForIds(["bed","radio"],L)):v==="workshop"&&(Vi.map=L===0?lt:L===1?r.workshopWallT1??i.workshopWallT1:r.workshopWallT2??zt,Vi.needsUpdate=!0,Ci.map=L===0?lt:L===1?i.hallWallT1:$t,Ci.needsUpdate=!0,Ao.map=L===0?et:ct,Ao.needsUpdate=!0,We.setActiveTierForIds(["workbench","hall_storage"],L)),o.updateMatrixWorld(!0),Mu()}Io("kitchen",0),Io("workshop",0),Io("bedroom",0),Io("yard",0);function Kp(v){xt.map=v?i.winterTerrain:i.summerTerrain,xt.needsUpdate=!0,Ct.map=v?i.snowFoliage:i.birchFoliage,Ct.needsUpdate=!0,nt.map=v?i.snowSpruce:i.spruceFoliage,nt.needsUpdate=!0,pt.map=v?i.snowRoof:i.roofShingle,pt.needsUpdate=!0,ot.color.setHex(v?14279656:r.hillSummerColor),K.map=v?P:Co,K.needsUpdate=!0}const Ca=38,Ra=new Float32Array(Ca*3),Su=new Float32Array(Ca);for(let v=0;v<Ca;v++)Ra[v*3]=(Math.random()-.5)*11.5,Ra[v*3+1]=Z+.5+Math.random()*1.9,Ra[v*3+2]=-3.6+Math.random()*5.2,Su[v]=Math.random()*Math.PI*2;const oc=new xn;oc.setAttribute("position",new ri(Ra,3));const bu=new Il({color:16774096,size:.09,transparent:!0,opacity:.55,depthWrite:!1}),jp=new wl(oc,bu);o.add(jp);const Pa=18,La=new Float32Array(Pa*3),is=new Float32Array(Pa*3);for(let v=0;v<Pa;v++)is[v*3]=(Math.random()-.5)*18,is[v*3+1]=.5+Math.random()*1.8,is[v*3+2]=3+Math.random()*5.5,La[v*3]=is[v*3],La[v*3+1]=is[v*3+1],La[v*3+2]=is[v*3+2];const ac=new xn;ac.setAttribute("position",new ri(La,3));const wu=new Il({color:16770168,size:.16,transparent:!0,opacity:0,blending:Ko,depthWrite:!1}),Jp=new wl(ac,wu);o.add(Jp);const Tu=new se,Qp=new se(13124630),tm=new se(16743726),em=new se(15232040),nm=new se(16753738),im=new se(15119450),sm=new se(16773286);ci.position.set(ns,Z+.76,fn),ci.visible=!1;const Eu=Ut(null,13136942,.75,0),rm=Ut(null,15918799,.72,.05),lc=new st(new tn(.145,12,10),ni);lc.scale.set(1,.72,1),lc.position.set(.08,.09,-.06),ci.add(lc),ci.add(vt(.11,.11,.03,12,Eu,.08,.16,-.06,!1));for(const[v,L]of[[-.42,.02],[.42,.06]]){ci.add(vt(.115,.072,.08,12,rm,v,.042,L)),ci.add(vt(.095,.095,.018,12,Eu,v,.076,L,!1));const y=at(.16,.016,.026,Jt,v+.08,.09,L+.05,!1);y.rotation.y=.45,y.rotation.z=.18,ci.add(y)}a(ci,-.42,.14,.02,3,.055,.62,!1,"served-meal"),a(ci,.08,.22,-.06,3,.062,.72,!1,"served-meal"),a(ci,.42,.14,.06,3,.052,.58,!1,"served-meal"),o.add(ci);function om(v){ci.visible=v}function am(v){k=v}function lm(v){T=v,K.color.setRGB(1-v*.65,1-v*.62,1-v*.45),Tu.setRGB(1-v*.55,.98-v*.48,.95-v*.3);for(const L of u)L.mesh.material.color.copy(Tu);bu.opacity=(1-v)*.52,wu.opacity=v*.85;for(const L of b)L.material.opacity=v*.55}function cm(v,L){for(const G of u)G.mesh.quaternion.copy(L.quaternion),G.mesh.position.y=G.baseY+Math.max(0,Math.sin(v*4.2+G.phase))*.04;for(const G of d)G.update(v);for(const G of f)G.group.rotation.z=Math.sin(v*.9+G.phase)*.018,G.group.rotation.x=Math.cos(v*.7+G.phase)*.012;for(const G of m)G.group.rotation.z=Math.sin(v*1.3+G.phase)*.035;for(const G of h){if(G.zone!=="workshop"||!G.glowMesh)continue;const $=G.glowMesh.material;G.glowMesh.userData.baseGlow||(G.glowMesh.userData.baseGlow=$.color.clone(),G.glowMesh.userData.baseScale=G.glowMesh.scale.x);const Mt=G.glowMesh.userData.baseGlow,_t=G.glowMesh.userData.baseScale;if(_u){const Dt=.5+.5*Math.sin(v*3.4);$.color.copy(Mt).lerp(new se(1,.92,.62),.18+Dt*.28),G.glowMesh.scale.setScalar(_t*(1+Dt*.08))}else $.color.copy(Mt),G.glowMesh.scale.setScalar(_t)}const y=k.has("stove"),z=k.has("utekok"),H=k.has("radio"),W=k.has("well");N+=((y?1:0)-N)*.08,R+=((z?1:0)-R)*.08;const ut=.5+.5*Math.sin(v*4.2);M&&M.color.copy(Qp).lerp(tm,Math.min(1,N*.82+ut*.18)),g&&g.color.copy(em).lerp(nm,Math.min(1,N*.72+ut*.2));const bt=k.has("counter");for(const G of A)G.mesh.visible=!bt,G.mesh.position.y=G.baseY,G.mesh.rotation.z=0;for(const G of p)G.mesh.position.y=G.baseY+(N>.05?Math.abs(Math.sin(v*14))*.016*N:0);const q=H?.45+.55*(.5+.5*Math.sin(v*6.5)):.15;for(const G of C)G.color.copy(im).lerp(sm,q);const J=H?.16+.1*(.5+.5*Math.sin(v*7.2)):.06;for(const G of E)G.material.opacity=J;for(const G of U){const $=G.baseY+(W?Math.sin(v*3.8)*.16:0);G.mesh.position.y+=($-G.mesh.position.y)*.12}for(const G of x){const $=G.tag==="base-stove"||G.tag==="t1-stove"||G.tag==="t2-stove"||G.tag==="stove-pot"?N:G.tag==="utekok"?R:0,Mt=G.tag==="served-meal"?.22:0,_t=(v*(G.speed+$*.1)+G.phase)%1;G.mesh.position.set(G.baseX+Math.sin(_t*Math.PI*2+G.phase*6)*.14*_t,G.baseY+_t*G.maxRise*(1+$*.25),G.baseZ+Math.cos(_t*Math.PI*2+G.phase*5)*.08*_t);const Dt=(.65+_t*1.35)*(1+$*.28);G.mesh.scale.setScalar(Dt),G.mesh.material.opacity=Math.sin(_t*Math.PI)*(G.baseOpacity+$*.18+Mt)}if(T<.95){const G=oc.attributes.position;for(let $=0;$<Ca;$++)G.setY($,Z+.55+(Su[$]+v*.08)%1.8);G.needsUpdate=!0}if(T>.05){const G=ac.attributes.position;for(let $=0;$<Pa;$++)G.setXYZ($,is[$*3]+Math.sin(v*.8+$*1.7)*.55,is[$*3+1]+Math.sin(v*1.5+$*2.3)*.28,is[$*3+2]+Math.cos(v*.7+$*1.3)*.45);G.needsUpdate=!0}}const cc=[{id:"counter",zone:"kitchen",minTier:0,label:"Kitchen Counter",actionLabel:()=>"Prepare Meal",activeToast:()=>"Chopping ingredients at the counter",coldMessage:"Kitchen counter",verb:"chop",icon:"chop",standPos:{x:-2.42,z:-2.28},faceTarget:{x:-2.05,z:-3.55},iconPos:{x:-2.15,y:2.45,z:-3.45},hitMeshes:Pn,occupantId:null},{id:"stove",zone:"kitchen",minTier:0,label:"Stove",actionLabel:()=>"Prepare Meal",activeToast:v=>v===0?"Cooking over the low stove embers":v===1?"Cooking at the hearth stove":"Cooking at the cozy stove",coldMessage:"Stove embers",verb:"cook",icon:"pot",standPos:{x:-4.22,z:-2.18},faceTarget:{x:-4.75,z:-3.45},iconPos:{x:-4.65,y:2.55,z:-3.35},hitMeshes:Mi,occupantId:null},{id:"table_serve",zone:"kitchen",minTier:0,label:"Kitchen Table",actionLabel:()=>"Serve Meal",activeToast:()=>"Meal served on the kitchen table!",coldMessage:"Kitchen table",verb:"warm",icon:"meal",standPos:{x:ns,z:fn-.98},faceTarget:{x:ns,z:fn},iconPos:{x:ns,y:2.15,z:fn},hitMeshes:bs,occupantId:null},{id:"table_seat_left",zone:"kitchen",minTier:0,label:"Kitchen Chair (Left)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-4.46,z:fn},faceTarget:{x:ns,z:fn},iconPos:{x:-4.12,y:2.35,z:fn},hitMeshes:iu,occupantId:null},{id:"table_seat_right",zone:"kitchen",minTier:0,label:"Kitchen Chair (Right)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-2.24,z:fn},faceTarget:{x:ns,z:fn},iconPos:{x:-2.58,y:2.35,z:fn},hitMeshes:su,occupantId:null},{id:"table_seat_front_left",zone:"kitchen",minTier:0,label:"Kitchen Chair (Front Left)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Craft a chair at the workbench first",verb:"eat",icon:"meal",standPos:{x:-3.72,z:fn+1.18},faceTarget:{x:ns,z:fn},iconPos:{x:-3.72,y:2.35,z:fn+.84},hitMeshes:ru,occupantId:null},{id:"table_seat_front_right",zone:"kitchen",minTier:0,label:"Kitchen Chair (Front Right)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Craft a second chair at the workbench first",verb:"eat",icon:"meal",standPos:{x:-2.98,z:fn+1.18},faceTarget:{x:ns,z:fn},iconPos:{x:-2.98,y:2.35,z:fn+.84},hitMeshes:ou,occupantId:null},{id:"workbench",zone:"workshop",minTier:1,label:"Workbench",actionLabel:()=>"Tinker at Bench",activeToast:()=>"Sawing & crafting at the workbench",coldMessage:"Battered sawhorse — upgrade Workshop to T1 to craft",verb:"tinker",icon:"tools",standPos:{x:4.18,z:1.08},faceTarget:{x:5.25,z:.85},iconPos:{x:5.05,y:2.45,z:.72},hitMeshes:sn,occupantId:null},{id:"hall_storage",zone:"workshop",minTier:1,label:"Hallway Chest",actionLabel:()=>"Store Crafted Goods",activeToast:()=>"Storing finished woodworking on the hall chest",coldMessage:"Upgrade Workshop to T1 to store crafted goods",verb:"warm",icon:"tools",standPos:{x:.72,z:1.02},faceTarget:{x:.55,z:-.15},iconPos:{x:.55,y:2.15,z:-.15},hitMeshes:[],occupantId:null},{id:"radio",zone:"bedroom",minTier:1,label:"Kortvågsradio",actionLabel:()=>"Lyssna på radion",activeToast:()=>"Skruvar in kortvågsradion...",coldMessage:"Ingen radio ännu — uppgradera Sovrum till T1",verb:"radio",icon:"radio",standPos:{x:1.35,z:-2.06},faceTarget:{x:1.14,z:-3.52},iconPos:{x:1.18,y:2.42,z:-3.45},hitMeshes:bn,occupantId:null},{id:"bed",zone:"bedroom",minTier:0,label:"Bed",actionLabel:()=>"Rest in Bed",activeToast:()=>"Resting in bed...",coldMessage:"Simple floor mattress",verb:"rest",icon:"rest",standPos:{x:3.35,z:-2.15},faceTarget:{x:4.7,z:-3.05},iconPos:{x:4.4,y:2.15,z:-3},hitMeshes:Nn,occupantId:null},{id:"well",zone:"yard",minTier:2,label:n.stationLabels.wellLabel,actionLabel:()=>n.stationLabels.wellAction,activeToast:()=>n.stationLabels.wellToast,coldMessage:n.stationLabels.wellCold,verb:"warm",icon:"water",standPos:e==="bondgard_sjo"?{x:6.95,z:4.55}:{x:-7.95,z:4.65},faceTarget:e==="bondgard_sjo"?{x:8.2,z:4.55}:{x:-9.4,z:4.6},iconPos:e==="bondgard_sjo"?{x:8.2,y:2.65,z:4.55}:{x:-9.4,y:3.15,z:4.6},hitMeshes:wn,occupantId:null},{id:"utekok",zone:"yard",minTier:1,label:n.stationLabels.utekokLabel,actionLabel:()=>n.stationLabels.utekokAction,activeToast:()=>n.stationLabels.utekokToast,coldMessage:n.stationLabels.utekokCold,verb:"cook",icon:"pot",standPos:e==="bondgard_sjo"?{x:-7.95,z:-1.65}:{x:-8.15,z:-1.65},faceTarget:e==="bondgard_sjo"?{x:-9.4,z:-1.8}:{x:-9.8,z:-2},iconPos:e==="bondgard_sjo"?{x:-9.4,y:2.75,z:-1.8}:{x:-9.6,y:2.75,z:-2},hitMeshes:Mn,occupantId:null}];if(s)for(const v of cc)v.zone!=="yard"&&(v.standPos.x=-v.standPos.x,v.faceTarget.x=-v.faceTarget.x,v.iconPos.x=-v.iconPos.x);o.updateMatrixWorld(!0),yu=!0,Mu();const dc=s?-1:1,dm={kitchen:new O(-3.5*dc,1,-1),workshop:new O(4.5*dc,1,.8),bedroom:new O(3.2*dc,1,-2.5),yard:new O(.5,.8,5.2)};function hm(){o.traverse(v=>{var L;if(v instanceof st||v instanceof Ah||v instanceof wl){(L=v.geometry)==null||L.dispose();const y=v.material;if(Array.isArray(y))for(const z of y)z&&z!==dh&&z.dispose();else y&&y!==dh&&y.dispose()}})}return{baseId:e,root:o,dispose:hm,walkableMeshes:c,anchors:cc,warmLights:h,tacticalGroup:Lo,sightConePivot:Do,setZoneTier:Io,setSnow:Kp,setNight:lm,setActiveStations:am,setMealServed:om,setCraftedChairs:Bp,getCraftedChairs:Hp,setCraftStored:Ap,setCraftCategoryProps:Fp,setWorkbenchCrafting:Np,setStationOccupied:Vp,setSeatedBodiesHidden:zp,getSeatedPositions:Op,getStationStates:Wp,updateStationStates:Xp,updateProps:cm,getSeatSurface:v=>We.getSeat(v),getWorktopSurface:v=>We.getWorktop(v),getBedSurface:(v="bed")=>We.getBed(v),applyBedRest:(v,L,y="bed")=>{const z=We.getBed(y);return!z||!v.setSeatSandwichMode?!1:(Zy(z,v,L),!0)},getSurfacesSummary:()=>We.getDebugSummary(),zoneCenters:dm}}const ap=["table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right"];function Zn(i){return i==="table_seat"||i==="table_seat_left"||i==="table_seat_right"||i==="table_seat_front_left"||i==="table_seat_front_right"}const eo={wood:{id:"wood",shortLabel:"Trä",label:"Trä & Snickeri",icon:"🪚",benchPropHint:"Plankor, hammare & såg",animKey:"craft_wood",xp:24,rewardText:"Virke",startToast:"Går till hyvelbänken för att snickra...",workToast:"Hamrar & sågar vid hyvelbänken",carryToast:"Bär färdigt snickeri till hallkistan...",doneToast:"Snickeri klart & undanställt!"},electronics:{id:"electronics",shortLabel:"Elektronik",label:"Elektronik",icon:"📻",benchPropHint:"Kretskort, radiodelar & lödkolv",animKey:"craft_electronics",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att löda elektronik...",workToast:"Löder & kopplar radiodelar vid bänken",carryToast:"Bär den färdiga elektroniken till hallkistan...",doneToast:"Elektronik klar & undanställd!"},textile:{id:"textile",shortLabel:"Kläder",label:"Kläder & Textil",icon:"🧵",benchPropHint:"Vikt ylletyg & trådrulle",animKey:"craft_textile",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att sy kläder...",workToast:"Syr & lappar tyg vid bänken",carryToast:"Bär de färdiga kläderna till hallkistan...",doneToast:"Kläder klara & undanställda!"},items:{id:"items",shortLabel:"Prylar",label:"Prylar & Verktyg",icon:"🏮",benchPropHint:"Lykta, läderremmar & bryne",animKey:"craft_items",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att fixa prylar...",workToast:"Sätter ihop & slipar prylar vid bänken",carryToast:"Bär de färdiga prylarna till hallkistan...",doneToast:"Prylar klara & undanställda!"}},$y=["wood","electronics","textile","items"];function lp(i){return i==="wood"||i==="electronics"||i==="textile"||i==="items"}function ml(i,t,e){var d;const n=e==null?void 0:e.tier,s=e==null?void 0:e.anchor,r=(e==null?void 0:e.baseId)??(s==null?void 0:s.baseId)??"bondgarden",o=(e==null?void 0:e.buildingId)??(s==null?void 0:s.buildingId)??((s==null?void 0:s.zone)==="yard"?"yard":"torp");if(n!==void 0&&((d=s==null?void 0:s.animOverrides)!=null&&d[n])){const h=s.animOverrides[n];if(t.has(h))return h}if(n!==void 0){const h=`${r}_${o}_${i}_t${n}`;if(t.has(h))return h}const l=`${o}_${i}`;if(t.has(l))return l;const c=e==null?void 0:e.craftCategory;if(i==="tinker"&&c){if(n!==void 0){const f=`${r}_${o}_craft_${c}_t${n}`;if(t.has(f))return f}const h=`${o}_craft_${c}`;if(t.has(h))return h;const u=`craft_${c}`;if(t.has(u))return u}return i==="chop"&&t.has("chop")?"chop":i==="tinker"&&t.has("craft_wood")?"craft_wood":i==="cook"&&t.has("cook")?"cook":i==="tinker"&&t.has("craft")?"craft":i==="radio"&&t.has("radio")?"radio":i==="eat"&&t.has("eat")?"eat":i==="rest"&&t.has("sleep")?"sleep":"idle"}function Xf(i){return i.faceTarget.x<i.standPos.x-.05}function Ky(i){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,34,64,64,60);if(n.addColorStop(0,"rgba(255, 224, 158, 0.42)"),n.addColorStop(1,"rgba(255, 224, 158, 0)"),e.fillStyle=n,e.beginPath(),e.arc(64,64,60,0,Math.PI*2),e.fill(),e.fillStyle="#f6ecd6",e.strokeStyle="#4a321f",e.lineWidth=4.5,e.beginPath(),e.arc(64,58,39,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="rgba(168, 126, 76, 0.45)",e.lineWidth=2,e.beginPath(),e.arc(64,58,33,0,Math.PI*2),e.stroke(),e.lineCap="round",e.lineJoin="round",i==="chop")e.fillStyle="#c89b62",e.strokeStyle="#4a301a",e.lineWidth=3,e.beginPath(),e.roundRect(42,62,44,16,4),e.fill(),e.stroke(),e.fillStyle="#d96b27",e.beginPath(),e.arc(54,62,5,0,Math.PI*2),e.fill(),e.fillStyle="#5c8c42",e.beginPath(),e.arc(64,61,4.5,0,Math.PI*2),e.fill(),e.fillStyle="#cbd2d6",e.strokeStyle="#3b2818",e.beginPath(),e.moveTo(54,54),e.lineTo(79,40),e.lineTo(82,46),e.lineTo(58,59),e.closePath(),e.fill(),e.stroke();else if(i==="meal"){e.fillStyle="#b95c34",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.arc(64,58,20,0,Math.PI),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#e09b4a",e.beginPath(),e.ellipse(64,58,19,6,0,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=2.8;for(const r of[56,65,73])e.beginPath(),e.moveTo(r,48),e.quadraticCurveTo(r-3,41,r+2,35),e.stroke()}else if(i==="pot"||i==="warm"){e.fillStyle="#b96534",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.roundRect(44,56,40,22,7),e.fill(),e.stroke(),e.beginPath(),e.moveTo(41,56),e.lineTo(87,56),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=3;for(const r of[54,64,74])e.beginPath(),e.moveTo(r,49),e.quadraticCurveTo(r-4,42,r+2,35),e.stroke()}else if(i==="tools")e.strokeStyle="#5a3a22",e.lineWidth=5,e.beginPath(),e.moveTo(47,74),e.lineTo(75,46),e.stroke(),e.fillStyle="#6b6762",e.strokeStyle="#3b2818",e.lineWidth=3,e.save(),e.translate(73,48),e.rotate(Math.PI/4),e.beginPath(),e.roundRect(-13,-7,26,13,3),e.fill(),e.stroke(),e.restore(),e.strokeStyle="#c28d4b",e.lineWidth=3,e.beginPath(),e.arc(54,46,7,.3,Math.PI*1.6),e.stroke();else if(i==="radio"){e.fillStyle="#c97b2c",e.beginPath(),e.arc(64,66,6,0,Math.PI*2),e.fill(),e.strokeStyle="#8c521c",e.lineWidth=3.4;for(const r of[14,23,31])e.beginPath(),e.arc(64,66,r,-Math.PI*.78,-Math.PI*.22),e.stroke()}else i==="water"?(e.fillStyle="#5b96b8",e.strokeStyle="#2d4b5e",e.lineWidth=3.2,e.beginPath(),e.moveTo(64,34),e.bezierCurveTo(80,54,82,74,64,77),e.bezierCurveTo(46,74,48,54,64,34),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.65)",e.beginPath(),e.ellipse(58,58,3.5,6,-.3,0,Math.PI*2),e.fill()):i==="rest"&&(e.fillStyle="#73829e",e.strokeStyle="#364154",e.lineWidth=3,e.beginPath(),e.arc(60,58,17,.4,Math.PI*1.75),e.quadraticCurveTo(54,58,66,44),e.fill(),e.stroke(),e.fillStyle="#524030",e.font="bold 20px Georgia, serif",e.fillText("z",72,54));const s=new ps(t);return s.colorSpace=nn,s.needsUpdate=!0,s}class jy{constructor(){ce(this,"fxGroup",new Zt);ce(this,"anchors",new Map);ce(this,"iconSprites",new Map);ce(this,"iconTextures",new Map);ce(this,"particles",[]);ce(this,"radioRings",[]);ce(this,"sawdustGeo",new Ys(.055,.025,.035));ce(this,"dropletGeo",new tn(.042,6,5));ce(this,"ringGeo",new _a(.1,.145,22));ce(this,"radioNoteTex",null);ce(this,"radioNoteFlip",0);ce(this,"fxTimers",{counter:0,workbench:0,radio:0,well:0});ce(this,"craftCategory","wood")}getRadioNoteTexture(){if(this.radioNoteTex)return this.radioNoteTex;const t=document.createElement("canvas");t.width=96,t.height=96;const e=t.getContext("2d"),n=e.createRadialGradient(48,48,6,48,48,44);n.addColorStop(0,"rgba(255, 236, 170, 0.92)"),n.addColorStop(.6,"rgba(248, 206, 112, 0.35)"),n.addColorStop(1,"rgba(248, 206, 112, 0)"),e.fillStyle=n,e.beginPath(),e.arc(48,48,44,0,Math.PI*2),e.fill(),e.strokeStyle="#5c3c22",e.lineWidth=4.5,e.lineCap="round",e.fillStyle="#fff5cc";for(const r of[16,25])e.beginPath(),e.arc(54,42,r,-Math.PI*.42,Math.PI*.08),e.stroke();e.beginPath(),e.moveTo(42,62),e.lineTo(42,28),e.lineTo(58,24),e.stroke(),e.beginPath(),e.ellipse(36,63,8.5,6.2,-.35,0,Math.PI*2),e.fill(),e.stroke();const s=new ps(t);return s.colorSpace=nn,this.radioNoteTex=s,s}setCraftCategory(t){this.craftCategory=t}clear(){for(const t of this.iconSprites.values())this.fxGroup.remove(t),t.material.dispose();this.iconSprites.clear(),this.anchors.clear();for(const t of this.particles)this.fxGroup.remove(t.mesh),t.mesh.material.dispose();this.particles.length=0;for(const t of this.radioRings)this.fxGroup.remove(t.mesh),t.mesh.material.dispose();this.radioRings.length=0}register(t){this.anchors.set(t.id,t);let e=this.iconTextures.get(t.icon);e||(e=Ky(t.icon),this.iconTextures.set(t.icon,e));const n=new aa({map:e,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),s=new mo(n);s.position.set(t.iconPos.x,t.iconPos.y,t.iconPos.z),s.scale.set(.68,.68,1),s.renderOrder=10,this.fxGroup.add(s),this.iconSprites.set(t.id,s)}get(t){return this.anchors.get(t)}all(){return[...this.anchors.values()]}isUnlocked(t,e){const n=this.anchors.get(t);return n?e[n.zone]>=n.minTier:!1}reserve(t,e){const n=this.anchors.get(t);return!n||n.occupantId&&n.occupantId!==e?!1:(this.releaseByOccupant(e),n.occupantId=e,!0)}releaseByOccupant(t){for(const e of this.anchors.values())e.occupantId===t&&(e.occupantId=null)}getAnchorOf(t){for(const e of this.anchors.values())if(e.occupantId===t)return e;return null}getActiveStationIds(){const t=new Set;for(const e of this.anchors.values())e.occupantId&&t.add(e.id);return t}pickNpcAnchor(t,e,n){const s=[];for(const r of n){const o=this.anchors.get(r);o&&(e[o.zone]<o.minTier||o.occupantId&&o.occupantId!==t||s.push(o))}return s.length===0?null:s[Math.floor(Math.random()*s.length)]}update(t,e,n){for(const c of this.anchors.values()){const d=this.iconSprites.get(c.id);if(!d)continue;const h=c.occupantId!==null&&n[c.zone]>=c.minTier,u=d.material,f=h?.94:0;u.opacity+=(f-u.opacity)*Math.min(1,t*7),d.visible=u.opacity>.02,d.visible&&(d.position.y=c.iconPos.y+Math.sin(e*3.1+c.iconPos.x)*.09)}const s=this.anchors.get("counter");if(s&&s.occupantId&&n[s.zone]>=s.minTier&&(this.fxTimers.counter+=t,this.fxTimers.counter>=.22)){this.fxTimers.counter=0;const c=[14709803,6066498,15913364];for(let d=0;d<2;d++){const h=new Be({color:c[Math.floor(Math.random()*c.length)],transparent:!0,opacity:.94}),u=new st(this.sawdustGeo,h);u.position.set(s.faceTarget.x-.05+(Math.random()-.5)*.24,1.23,s.faceTarget.z+.06+(Math.random()-.5)*.16),this.fxGroup.add(u),this.particles.push({mesh:u,vel:new O((Math.random()-.5)*.9,.85+Math.random()*.55,(Math.random()-.5)*.6),age:0,maxAge:.55+Math.random()*.2,kind:"sawdust"})}}const r=this.anchors.get("workbench");if(r&&r.occupantId&&n[r.zone]>=r.minTier&&(this.fxTimers.workbench+=t,this.fxTimers.workbench>=.24)){this.fxTimers.workbench=0;for(let c=0;c<2;c++){const d=r.occupantId==="erik"?"wood":this.craftCategory,h={wood:[15056514,13211220],electronics:[16757575,16769162],textile:[14272419,11030591],items:[14212578,11569738]},u=new Be({color:h[d][c%2],transparent:!0,opacity:.92}),f=new st(d==="electronics"?this.dropletGeo:this.sawdustGeo,u);d==="electronics"&&f.scale.setScalar(.55+Math.random()*.35),f.position.set(r.faceTarget.x+(Math.random()-.5)*.7,1.15,r.faceTarget.z+(Math.random()-.5)*.4),f.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.fxGroup.add(f),this.particles.push({mesh:f,vel:d==="electronics"?new O((Math.random()-.5)*1.4,1.3+Math.random()*.8,(Math.random()-.5)*1):new O((Math.random()-.5)*1.1,.9+Math.random()*.65,(Math.random()-.5)*.8),age:0,maxAge:d==="electronics"?.4+Math.random()*.2:.65+Math.random()*.25,kind:"sawdust"})}}const o=this.anchors.get("radio");if(o&&o.occupantId&&n[o.zone]>=o.minTier&&(this.fxTimers.radio+=t,this.fxTimers.radio>=.45)){this.fxTimers.radio=0;const c=new Be({color:16766586,transparent:!0,opacity:.88,side:Kn,depthWrite:!1,depthTest:!1}),d=new st(this.ringGeo,c);if(d.position.set(o.faceTarget.x-.14,1.66,o.faceTarget.z+.08),d.rotation.x=-.35,d.renderOrder=45,this.fxGroup.add(d),this.particles.push({mesh:d,vel:new O(0,.34,.05),age:0,maxAge:1.05,kind:"ring"}),this.radioNoteFlip++,this.radioNoteFlip%2===1){const h=new aa({map:this.getRadioNoteTexture(),transparent:!0,opacity:.92,depthWrite:!1,depthTest:!1}),u=new mo(h),f=(this.radioNoteFlip%4===1?1:-1)*.11;u.position.set(o.faceTarget.x-.14+f*.5,1.72,o.faceTarget.z+.1),u.scale.set(.32,.32,1),u.renderOrder=46,this.fxGroup.add(u),this.particles.push({mesh:u,vel:new O(f,.42,.04),age:0,maxAge:1.45,kind:"note"})}}const l=this.anchors.get("well");if(l&&l.occupantId&&n[l.zone]>=l.minTier&&(this.fxTimers.well+=t,this.fxTimers.well>=.28)){this.fxTimers.well=0;for(let c=0;c<2;c++){const d=new Be({color:10147051,transparent:!0,opacity:.88}),h=new st(this.dropletGeo,d);h.position.set(l.faceTarget.x+(Math.random()-.5)*.45,1.15,l.faceTarget.z+(Math.random()-.5)*.45),this.fxGroup.add(h),this.particles.push({mesh:h,vel:new O((Math.random()-.5)*.8,1.15+Math.random()*.55,(Math.random()-.5)*.8),age:0,maxAge:.65,kind:"droplet"})}}for(let c=this.particles.length-1;c>=0;c--){const d=this.particles[c];if(d.age+=t,d.age>=d.maxAge){this.fxGroup.remove(d.mesh),d.mesh.material.dispose(),this.particles.splice(c,1);continue}const h=d.age/d.maxAge;if(d.mesh.position.addScaledVector(d.vel,t),d.kind==="sawdust"||d.kind==="droplet"||d.kind==="chop")d.vel.y-=3.6*t;else if(d.kind==="ring")d.mesh.scale.setScalar(.55+h*1.45);else if(d.kind==="note"){const u=.28+Math.sin(h*Math.PI)*.14;d.mesh.scale.set(u,u,1)}d.mesh.material.opacity=Math.max(0,(1-h)*.92)}}}let Oh=!1;function cp(i){Oh=i}function _o(i){return Oh?{x:-i.x,z:i.z}:i}function dp(i){return Oh?{x:-i.x,z:i.z}:i}const Jy={kitchen:{minX:-5.55,maxX:-1.15,minZ:-3.05,maxZ:1.42},bedroom:{minX:.25,maxX:5.45,minZ:-3.05,maxZ:-1.28},workshop:{minX:.25,maxX:5.35,minZ:.92,maxZ:1.48}},Jr={minX:-.55,maxX:1.68,minZ:-.75,maxZ:.88},Yo={minX:-6.65,maxX:-.5,minZ:-4.55,maxZ:-3.035},$c=-2.15,Qy=-2.55,tM=-2.55,eM={minX:-1.72,maxX:-.45,minZ:-4.55,maxZ:-2.2},nM=-1.8,iM={minX:-6.65,maxX:-5.12,minZ:-4.55,maxZ:-2.2},sM=-5.04,hp={minX:-.5,maxX:6.65,minZ:-4.55,maxZ:-2.13},rM=-2.1;function oM(i){return i.x>-.5&&i.x<=6.65&&ji(i,hp)?{x:i.x,z:rM}:i}function aM(i,t=!1){let{x:e,z:n}=i;return ji({x:e,z:n},Yo)?n=$c:!t&&e>=Yo.minX&&e<=Yo.maxX&&n>=Yo.minZ&&n<Qy&&(n=tM),ji({x:e,z:n},eM)&&(e=nM,n=Math.max(n,$c)),ji({x:e,z:n},iM)&&(e=sM,n=Math.max(n,$c)),{x:e,z:n}}const up=[{name:"workshop-north-wall-east",rect:{minX:3.05,maxX:6.65,minZ:-.95,maxZ:.78}},{name:"workshop-north-wall-west",rect:{minX:-.65,maxX:1.75,minZ:-.95,maxZ:.78}},{name:"kitchen-divider-south",rect:{minX:-1.02,maxX:.08,minZ:-.92,maxZ:2.35}},{name:"kitchen-divider-north",rect:{minX:-1.02,maxX:.08,minZ:-4.35,maxZ:-2.28}},{name:"ext-north-wall",rect:{minX:-6.65,maxX:6.65,minZ:-4.55,maxZ:-3.22}},{name:"ext-east-wall",rect:{minX:5.65,maxX:6.85,minZ:-4.35,maxZ:2.35}},{name:"ext-south-wall-west",rect:{minX:-6.95,maxX:2.25,minZ:1.65,maxZ:3.78}},{name:"ext-south-wall-east",rect:{minX:3.55,maxX:6.95,minZ:1.65,maxZ:3.78}}],Di={minX:-6.95,maxX:6.95,minZ:-4.65,maxZ:3.85},lM={minX:-12,maxX:11.8,minZ:-7.5,maxZ:9},cM=[{id:"kitchen-bedroom",a:"kitchen",b:"bedroom",pointA:{x:-1.25,z:-1.65},mid:{x:-.5,z:-1.65},pointB:{x:.32,z:-1.65}},{id:"bedroom-workshop",a:"bedroom",b:"workshop",pointA:{x:2.4,z:-1.32},mid:{x:2.4,z:-.6},pointB:{x:2.4,z:.96}},{id:"kitchen-yard",a:"kitchen",b:"yard",pointA:{x:-5.55,z:-.8},mid:{x:-6.5,z:-.8},pointB:{x:-7.5,z:-.8}},{id:"workshop-yard",a:"workshop",b:"yard",pointA:{x:2.9,z:1.45},mid:{x:2.9,z:2.2},pointB:{x:2.9,z:3.92}}];function ji(i,t){return i.x>=t.minX&&i.x<=t.maxX&&i.z>=t.minZ&&i.z<=t.maxZ}function qf(i,t){return{x:Math.max(t.minX,Math.min(t.maxX,i.x)),z:Math.max(t.minZ,Math.min(t.maxZ,i.z))}}function hh(i,t,e){for(let n=1;n<16;n++){const s=n/16;if(ji({x:i.x+(t.x-i.x)*s,z:i.z+(t.z-i.z)*s},e))return!0}return!1}function va(i){const t=_o(i);return t.x>=-6.5&&t.x<=-.5&&t.z>=-4.2&&t.z<=2.2?"kitchen":t.x>-.5&&t.x<=6.5&&t.z>=-4.2&&t.z<=-.6?"bedroom":t.x>-.5&&t.x<=6.5&&t.z>-.6&&t.z<=2.2?"workshop":"yard"}function Yf(i){const t=_o(i);for(const e of up)if(ji(t,e.rect))return e.name;return ji(t,Yo)?"kitchen-back-furniture":t.x>-.5&&t.x<=6.65&&ji(t,hp)?"bedroom-back-furniture":null}function Nl(i,t=!1){const e=_o(i);let n=e.x,s=e.z;for(const r of up){const o=r.rect;if(n>=o.minX&&n<=o.maxX&&s>=o.minZ&&s<=o.maxZ){const l=Math.abs(n-o.minX),c=Math.abs(o.maxX-n),d=Math.abs(s-o.minZ),h=Math.abs(o.maxZ-s),u=Math.min(l,c,d,h);u===h?s=o.maxZ+.04:u===d?s=o.minZ-.04:u===l?n=o.minX-.04:n=o.maxX+.04}}return dp(oM(aM({x:n,z:s},t)))}function dM(i,t=!1){const e=va(i);if(e!=="yard"){let s=qf(i,Jy[e]);if(e==="workshop"&&ji(s,Jr)){const r=Math.abs(Jr.maxX-s.x);Math.abs(Jr.maxZ-s.z)<=r?s.z=Jr.maxZ+.06:s.x=Jr.maxX+.06}return s=Nl(s,t),{point:s,region:e}}const n=qf(i,lM);if(ji(n,Di)){const s=Math.abs(n.x-Di.minX),r=Math.abs(Di.maxX-n.x),o=Math.abs(n.z-Di.minZ),l=Math.abs(Di.maxZ-n.z),c=Math.min(s,r,o,l);c===s?n.x=Di.minX-.1:c===r?n.x=Di.maxX+.1:c===o?n.z=Di.minZ-.1:n.z=Di.maxZ+.1}return{point:n,region:"yard"}}function hM(i,t){if(!hh(i,t,Di))return[t];const n=[i,...[{x:-7.5,z:-5.2},{x:7.5,z:-5.2},{x:-7.5,z:4.05},{x:7.5,z:4.05}],t],s=n.length,r=new Array(s).fill(1/0),o=new Array(s).fill(-1),l=new Array(s).fill(!1);r[0]=0;for(let h=0;h<s;h++){let u=-1;for(let f=0;f<s;f++)!l[f]&&(u===-1||r[f]<r[u])&&(u=f);if(u===-1||r[u]===1/0)break;l[u]=!0;for(let f=0;f<s;f++){if(l[f]||u===f||hh(n[u],n[f],Di))continue;const m=Math.hypot(n[u].x-n[f].x,n[u].z-n[f].z);r[u]+m<r[f]&&(r[f]=r[u]+m,o[f]=u)}}if(o[s-1]===-1)return[t];const c=[];let d=s-1;for(;d!==0&&d!==-1;)c.push(n[d]),d=o[d];return c.reverse()}function Kc(i,t,e,n){if(n==="yard"){i.push(...hM(t,e));return}n==="workshop"&&hh(t,e,Jr)&&i.push({x:1.95,z:1.15}),i.push(e)}function Zf(i,t=!1){const e=dM(_o(i),t);return{point:dp(e.point),region:e.region}}function Ns(i,t,e=!1){const n=_o(i),s=_o(t),r=Zf(n,e),o=Zf(s,e),l=r.point,c=o.point;if(r.region===o.region){const M=[];return Kc(M,l,c,r.region),M}const d=[{region:r.region,portals:[]}],h=new Set([r.region]);let u=null;for(;d.length>0;){const M=d.shift();for(const g of cM){let p=null,A=!0;if(g.a===M.region?(p=g.b,A=!0):g.b===M.region&&(p=g.a,A=!1),!p||h.has(p))continue;const C=[...M.portals,{portal:g,forward:A}];if(p===o.region){u=C;break}h.add(p),d.push({region:p,portals:C})}if(u)break}if(!u)return[c];const f=[];let m=l,x=r.region;for(const M of u){const g=M.forward?M.portal.pointA:M.portal.pointB,p=M.forward?M.portal.pointB:M.portal.pointA;Kc(f,m,g,x),f.push(M.portal.mid),f.push(p),m=p,x=M.forward?M.portal.b:M.portal.a}return Kc(f,m,c,x),f}const Fl={kitchen:{1:{virke:4,ved:3},2:{virke:8,ved:6}},workshop:{1:{virke:5,ved:2},2:{virke:10,ved:4}},bedroom:{1:{virke:4,ved:3},2:{virke:8,ved:5}},yard:{1:{virke:5,ved:2,vatten:2},2:{virke:10,ved:5,vatten:4}}},mr=2,$f="solstorm_hd2d_state_v2";function Dn(i){return Math.max(0,Math.min(100,Math.round(i)))}function gl(){return{currentBaseId:"bondgard_mjolk",day:1,freeUpgrades:!0,tableMealServed:!1,mealsCookedTotal:0,craftedChairs:0,resources:{ved:10,ravaror:6,vatten:8,virke:6,maltider:2,radioSignal:0},zoneTiers:{kitchen:0,workshop:0,bedroom:0,yard:0},characters:{player:{id:"player",name:"Spelaren",role:"Överlevare · Bas 1",portraitUrl:"../assets/animations/life/player-idle-strip.webp",needs:{hunger:76,energi:84,varme:74,humor:78},skills:{matlagning:{level:1,xp:15,xpToNext:100},snickeri:{level:1,xp:10,xpToNext:100},overlevnad:{level:1,xp:20,xpToNext:100}},equipment:[{id:"knife",name:"Skärkniv",slot:"Verktyg",bonus:"+15% matlagning",icon:"🔪"},{id:"sweater",name:"Ylletröja",slot:"Kläder",bonus:"+12 värme",icon:"🧶"},{id:"pack",name:"Fältryggsäck",slot:"Bärsäck",bonus:"+4 bärkapacitet",icon:"🎒"}]},erik:{id:"erik",name:"Erik",role:"Gårdshjälp · Snickare",portraitUrl:"../assets/animations/life/erik-idle-strip.webp",needs:{hunger:56,energi:76,varme:70,humor:72},skills:{matlagning:{level:1,xp:5,xpToNext:100},snickeri:{level:2,xp:35,xpToNext:140},overlevnad:{level:1,xp:40,xpToNext:100}},equipment:[{id:"belt",name:"Snickarbälte",slot:"Verktyg",bonus:"+15% snickeri",icon:"🔨"},{id:"boots",name:"Gummistövlar",slot:"Skor",bonus:"Tålig på gården",icon:"🥾"}]}}}}class uM{constructor(){ce(this,"state");ce(this,"listeners",new Set);this.state=this.load()}load(){var t,e;try{const n=window.localStorage.getItem($f);if(!n)return gl();const s=JSON.parse(n),r=gl();return{currentBaseId:Ry(s.currentBaseId)&&ha(s.currentBaseId).ready?s.currentBaseId:r.currentBaseId,day:typeof s.day=="number"?s.day:r.day,freeUpgrades:typeof s.freeUpgrades=="boolean"?s.freeUpgrades:!0,tableMealServed:typeof s.tableMealServed=="boolean"?s.tableMealServed:!1,mealsCookedTotal:typeof s.mealsCookedTotal=="number"?s.mealsCookedTotal:0,craftedChairs:typeof s.craftedChairs=="number"?Math.max(0,Math.min(mr,Math.round(s.craftedChairs))):0,resources:{...r.resources,...s.resources||{}},zoneTiers:{...r.zoneTiers,...s.zoneTiers||{}},characters:{player:(t=s.characters)!=null&&t.player?{...r.characters.player,...s.characters.player}:r.characters.player,erik:(e=s.characters)!=null&&e.erik?{...r.characters.erik,...s.characters.erik}:r.characters.erik}}}catch{return gl()}}save(){try{window.localStorage.setItem($f,JSON.stringify(this.state))}catch{}for(const t of this.listeners)t()}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}get(){return this.state}reset(){this.state=gl(),this.save()}getBaseId(){return this.state.currentBaseId}setBaseId(t){ha(t).ready&&(this.state.currentBaseId=t,this.save())}setFreeUpgrades(t){this.state.freeUpgrades=t,this.save()}setTableMealServed(t){this.state.tableMealServed=t,this.save()}setZoneTier(t,e){this.state.zoneTiers[t]=e,this.save()}canAffordUpgrade(t,e){if(this.state.freeUpgrades||e===0)return!0;const n=Fl[t][e],s=this.state.resources;return s.virke>=n.virke&&s.ved>=n.ved&&s.vatten>=(n.vatten??0)}payUpgradeIfEnabled(t,e){if(this.state.freeUpgrades||e===0)return!0;if(!this.canAffordUpgrade(t,e))return!1;const n=Fl[t][e];return this.state.resources.virke-=n.virke,this.state.resources.ved-=n.ved,n.vatten&&(this.state.resources.vatten-=n.vatten),this.save(),!0}addXp(t,e,n){const s=this.state.characters[t].skills[e];s.xp+=n;let r=!1;for(;s.xp>=s.xpToNext;)s.xp-=s.xpToNext,s.level+=1,s.xpToNext=Math.round(s.xpToNext*1.38),r=!0;return r}completeMealCook(t){const e=this.state.resources;e.ravaror>0&&(e.ravaror-=1),e.vatten>0&&(e.vatten-=1),e.ved>0&&(e.ved-=1);const n=this.state.characters.player.skills.matlagning.level>=2?1:0,s=(t===0?1:t===1?2:3)+n;e.maltider+=s,this.state.mealsCookedTotal+=1,this.state.tableMealServed=!0;const r=this.state.characters.player.needs;r.varme=Dn(r.varme+8),r.humor=Dn(r.humor+6),r.energi=Dn(r.energi-4);const o=this.addXp("player","matlagning",28);return this.save(),{yieldMeals:s,leveledUp:o}}eatTableMeal(t,e=!0){e&&this.state.resources.maltider>0&&(this.state.resources.maltider-=1),e&&(this.state.tableMealServed=!1);const n=this.state.characters[t].needs,s=n.hunger,r=n.humor;return n.hunger=Dn(n.hunger+34),n.humor=Dn(n.humor+18),n.energi=Dn(n.energi+10),n.varme=Dn(n.varme+8),this.save(),{hungerGain:n.hunger-s,humorGain:n.humor-r}}completeWellDraw(t,e){const n=e===2?4:e===1?3:2;this.state.resources.vatten+=n,this.state.characters[t].needs.energi=Dn(this.state.characters[t].needs.energi-4);const s=this.addXp(t,"overlevnad",18);return this.save(),{waterGain:n,leveledUp:s}}completeWorkbenchCraft(t,e){const n=this.state.characters.player.equipment.some(c=>c.id==="toolbox"),s=(e===2?4:e===1?3:2)+(n?1:0);this.state.resources.virke+=s,this.state.characters[t].needs.energi=Dn(this.state.characters[t].needs.energi-5);const r=this.addXp(t,"snickeri",24);let o=null;const l=this.state.characters.player.equipment;return e>=1&&!n&&(l.push({id:"toolbox",name:"Verktygslåda",slot:"Verktyg",bonus:"+1 Virke vid snickeri",icon:"🧰"}),o="Verktygslåda"),this.save(),{virkeGain:s,leveledUp:r,unlockedGear:o}}completeRadioScan(t){this.state.resources.radioSignal+=1,this.state.characters[t].needs.humor=Dn(this.state.characters[t].needs.humor+10);const e=this.addXp(t,"overlevnad",25);return this.save(),{signals:this.state.resources.radioSignal,leveledUp:e}}completeBedRest(t,e){const n=this.state.characters[t].needs;n.energi=Dn(n.energi+(e===2?32:e===1?24:18)),n.varme=Dn(n.varme+(e===2?14:8)),n.humor=Dn(n.humor+8),this.save()}advanceDay(t){this.state.day+=1;const e=this.state.resources,n=this.state.zoneTiers,s=Math.max(1,3-n.kitchen+(t?1:0));e.ved=Math.max(0,e.ved-s),e.vatten=Math.max(0,e.vatten-2),e.maltider>0&&(e.maltider-=1);const r=n.yard===2?4:n.yard===1?2:0,o=n.yard===2?2:1;e.ravaror+=r,e.ved+=o;for(const c of["player","erik"]){const d=this.state.characters[c].needs;d.hunger=Dn(d.hunger-14),d.energi=Dn(d.energi+10);const h=(n.kitchen+n.bedroom)*3-(t?12:4);d.varme=Dn(d.varme+h),d.humor=Dn(d.humor+(n.kitchen>=2?4:0)-(d.hunger<30?8:0))}this.save();const l=r>0?" · +"+r+" Råvaror från gården":"";return{summary:"Dag "+this.state.day+" · -"+s+" Ved, -2 Vatten"+l}}getCraftedChairs(){return this.state.craftedChairs}setCraftedChairs(t){const e=Math.max(0,Math.min(mr,Math.round(t)));return this.state.craftedChairs=e,this.save(),e}completeChairCraft(t){const e=this.state.craftedChairs,n=Math.min(mr,e+1);this.state.craftedChairs=n;const s=24,r=this.addXp(t,"snickeri",s),o=this.state.characters[t].needs;return o.humor=Dn(o.humor+6),o.energi=Dn(o.energi-3),this.save(),{craftedChairs:n,maxChairs:mr,xp:s,leveledUp:r}}getMilestones(){const t=this.state,e=t.zoneTiers,n=t.resources,s=["kitchen","workshop","bedroom","yard"].filter(l=>e[l]===2).length,r=[{id:"m1",title:"Laga första måltiden i köket",done:t.mealsCookedTotal>=1,progressText:Math.min(1,t.mealsCookedTotal)+"/1"},{id:"m2",title:"Uppgradera Köket till T1",done:e.kitchen>=1,progressText:e.kitchen>=1?"Klar":"Bas"},{id:"m3",title:"Samla förråd (10 Vatten & 8 Virke)",done:n.vatten>=10&&n.virke>=8,progressText:n.vatten+"/10 V · "+n.virke+"/8 Vi"},{id:"m4",title:"Lyssna på radion (1 signal)",done:n.radioSignal>=1,progressText:Math.min(1,n.radioSignal)+"/1"},{id:"m5",title:"Bygg ut hela Bondgården (alla 4 rum T2)",done:s===4,progressText:s+"/4 T2"}],o=r.filter(l=>l.done).length;return{milestones:r,readinessPct:Math.round(o/r.length*100)}}}const fM={matlagning:{name:"Matlagning",ico:"🍲"},snickeri:{name:"Snickeri",ico:"🪚"},overlevnad:{name:"Överlevnad",ico:"🧭"}},pM={kitchen:"Köket",workshop:"Verkstaden",bedroom:"Sovrum & Radio",yard:"Gården"};function _l(i,t,e,n){return'<div class="need-row'+(e<35?" need-low":"")+'"><div class="need-head"><span>'+t+" "+i+"</span><strong>"+e+'%</strong></div><div class="bar-track"><div class="bar-fill '+n+'" style="width:'+e+'%"></div></div></div>'}function mM(i){const t=["matlagning","snickeri","overlevnad"].map(n=>{const s=i.skills[n],r=Math.min(100,Math.round(s.xp/Math.max(1,s.xpToNext)*100)),o=fM[n];return'<div class="skill-row"><div class="skill-head"><span>'+o.ico+" "+o.name+'</span><span class="lv-pill">Nivå '+s.level+" · "+s.xp+"/"+s.xpToNext+' XP</span></div><div class="bar-track xp-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></div>'}).join(""),e=i.equipment.map(n=>'<div class="gear-card"><span class="gear-ico">'+n.icon+'</span><div class="gear-meta"><strong>'+n.name+"</strong><span>"+n.slot+" · "+n.bonus+"</span></div></div>").join("");return'<div class="char-hero"><div class="char-portrait" style="background-image:url('+i.portraitUrl+')"></div><div class="char-intro"><h3>'+i.name+"</h3><p>"+i.role+'</p></div></div><section class="sheet-sec"><h4>Behov</h4><div class="needs-grid">'+_l("Hunger","🍲",i.needs.hunger,"fill-hunger")+_l("Energi","⚡",i.needs.energi,"fill-energy")+_l("Värme","🔥",i.needs.varme,"fill-warmth")+_l("Humör","☀",i.needs.humor,"fill-morale")+'</div></section><section class="sheet-sec"><h4>Färdigheter</h4>'+t+'</section><section class="sheet-sec"><h4>Utrustning</h4><div class="gear-grid">'+e+"</div></section>"}class gM{constructor(t,e){ce(this,"activeTab","player");ce(this,"isOpen",!1);ce(this,"resBarEl");ce(this,"dayBadgeEl");ce(this,"modalEl");ce(this,"bodyEl");ce(this,"tabBtns");var n,s;this.store=t,this.cb=e,this.resBarEl=document.getElementById("res-bar"),this.dayBadgeEl=document.getElementById("day-badge"),this.modalEl=document.getElementById("sheet-modal"),this.bodyEl=document.getElementById("sheet-body"),this.tabBtns=document.querySelectorAll(".sheet-tab"),(n=document.getElementById("btn-sheet"))==null||n.addEventListener("click",()=>this.open("player")),(s=document.getElementById("sheet-close"))==null||s.addEventListener("click",()=>this.close()),this.modalEl.addEventListener("click",r=>{r.target===this.modalEl&&this.close()}),this.tabBtns.forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.tab;o&&this.setTab(o)})}),this.store.subscribe(()=>this.render()),this.render()}open(t="player"){this.isOpen=!0,this.activeTab=t,this.modalEl.classList.remove("hidden"),this.render()}close(){this.isOpen=!1,this.modalEl.classList.add("hidden")}setTab(t){this.activeTab=t,this.render()}isDrawerOpen(){return this.isOpen}render(){var c,d,h;const t=this.store.get(),e=t.resources;this.dayBadgeEl.textContent="Dag "+t.day;const n=t.tableMealServed?'<span class="res-chip res-waiting" title="Mat står på bordet">🍽 På bordet</span>':"";if(this.resBarEl.innerHTML='<span class="res-chip" title="Ved">🪵 <b>'+e.ved+'</b><small>Ved</small></span><span class="res-chip" title="Råvaror">🥕 <b>'+e.ravaror+'</b><small>Råv</small></span><span class="res-chip" title="Vatten">💧 <b>'+e.vatten+'</b><small>Vat</small></span><span class="res-chip" title="Virke">🪚 <b>'+e.virke+'</b><small>Virke</small></span><span class="res-chip" title="Måltider">🍲 <b>'+e.maltider+"</b><small>Mat</small></span>"+n+'<button id="btn-next-day" class="next-day-btn" type="button">+1 Dag</button>',(c=document.getElementById("btn-next-day"))==null||c.addEventListener("click",()=>this.cb.onAdvanceDay()),!this.isOpen)return;if(this.tabBtns.forEach(u=>u.classList.toggle("active",u.dataset.tab===this.activeTab)),this.activeTab==="player"||this.activeTab==="erik"){this.bodyEl.innerHTML=mM(t.characters[this.activeTab]);return}const{milestones:s,readinessPct:r}=this.store.getMilestones(),o=s.map(u=>'<div class="ms-row'+(u.done?" ms-done":"")+'"><span class="ms-check">'+(u.done?"✓":"○")+'</span><span class="ms-title">'+u.title+'</span><span class="ms-prog">'+u.progressText+"</span></div>").join(""),l=["kitchen","workshop","bedroom","yard"].map(u=>{const f=t.zoneTiers[u],m=f===0?"Bas":"T"+f,x=Fl[u][1],M=Fl[u][2],g=f===2?"Fullt utbyggd (T2)":(()=>{const p=f===0?x:M,A=p.vatten?", "+p.vatten+" Vatten":"";return"Nästa (T"+(f+1)+"): "+p.virke+" Virke, "+p.ved+" Ved"+A})();return'<div class="cost-row"><div><strong>'+pM[u]+'</strong> <span class="tier-tag">'+m+'</span><div class="cost-sub">'+g+'</div></div><span class="free-badge">'+(t.freeUpgrades?"Gratis i testläge":"Kostnad aktiv")+"</span></div>"}).join("");this.bodyEl.innerHTML='<div class="base-banner"><div><strong>Bas 1: Bondgården</strong><span>1 / 9 baser · Radiosignaler: '+e.radioSignal+'</span></div><span class="free-badge big">'+(t.freeUpgrades?"Gratis i testläge":"Betalningsläge")+'</span></div><section class="sheet-sec"><div class="need-head"><span>Bas-beredskap</span><strong>'+r+'%</strong></div><div class="bar-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></section><section class="sheet-sec"><h4>Milstolpar</h4>'+o+'</section><section class="sheet-sec"><h4>Planerade uppgraderingskostnader</h4>'+l+'</section><div class="sheet-footer"><label class="free-toggle"><input id="chk-free-upg" type="checkbox" '+(t.freeUpgrades?"checked":"")+' /> Gratis uppgraderingar (testläge)</label><button id="btn-reset-save" class="reset-btn" type="button">Nollställ</button></div>',(d=document.getElementById("chk-free-upg"))==null||d.addEventListener("change",u=>{this.store.setFreeUpgrades(u.target.checked)}),(h=document.getElementById("btn-reset-save"))==null||h.addEventListener("click",()=>this.cb.onResetState())}}class _M{constructor(t,e){ce(this,"root");ce(this,"selected","wood");ce(this,"visible",!1);ce(this,"chairBtn");const n=document.createElement("div");n.id="craft-picker",n.className="craft-picker hidden",n.setAttribute("role","toolbar"),n.setAttribute("aria-label","Välj vad du vill tillverka");const s=document.createElement("span");s.className="craft-picker-title",s.textContent="Tillverka",n.appendChild(s);for(const o of $y){const l=eo[o],c=document.createElement("button");c.type="button",c.className="craft-cat-btn"+(o===this.selected?" active":""),c.dataset.craft=o,c.title=l.label+" · "+l.benchPropHint,c.setAttribute("aria-label",l.label),c.innerHTML='<span class="craft-cat-ico">'+l.icon+'</span><span class="craft-cat-lbl">'+l.shortLabel+"</span>",c.addEventListener("click",d=>{d.stopPropagation(),t(o)}),n.appendChild(c)}const r=document.createElement("button");r.type="button",r.id="craft-chair-btn",r.className="craft-cat-btn craft-chair-btn",r.dataset.action="craft-chair",r.title="Snickra en köksstol som placeras framför köksbordet (Gratis i testläge)",r.setAttribute("aria-label","Snickra stol"),r.innerHTML='<span class="craft-cat-ico">🪑</span><span class="craft-cat-lbl">Snickra stol</span><span class="craft-chair-badge">Gratis · 0/2</span>',r.addEventListener("click",o=>{o.stopPropagation(),e&&e()}),n.appendChild(r),this.chairBtn=r;for(const o of["pointerdown","pointerup","click"])n.addEventListener(o,l=>l.stopPropagation());document.getElementById("app").appendChild(n),this.root=n}setChairProgress(t,e,n=!1){const s=this.chairBtn.querySelector(".craft-chair-badge"),r=t>=e;s&&(s.textContent=r?t+"/"+e+" Klar":"Gratis · "+t+"/"+e),this.chairBtn.classList.toggle("done",r),this.chairBtn.classList.toggle("active",n&&!r)}setSelected(t){this.selected=t,this.root.querySelectorAll(".craft-cat-btn[data-craft]").forEach(e=>{const n=e.dataset.craft===t;e.classList.toggle("active",n),e.setAttribute("aria-pressed",n?"true":"false")})}getSelected(){return this.selected}setVisible(t){t!==this.visible&&(this.visible=t,this.root.classList.toggle("hidden",!t))}isVisible(){return this.visible}}const Xs="../assets/animations/",Ms=document.getElementById("scene"),Ss=new by({canvas:Ms,antialias:!0,powerPreference:"high-performance"});Ss.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Ss.setSize(window.innerWidth,window.innerHeight);Ss.outputColorSpace=nn;Ss.toneMapping=h0;Ss.toneMappingExposure=1.06;Ss.shadowMap.enabled=!0;Ss.shadowMap.type=c0;const Sn=new Vg,fp=new se("#d8cdb8"),vM=new se("#cfdbe3"),xM=new se("#121b2a");Sn.background=fp.clone();Sn.fog=new Th("#d8cdb8",.014);const si=new mi(34,window.innerWidth/window.innerHeight,.5,95),pp=new k1(16774366,7037e3,.92);Sn.add(pp);const vi=new z1(16770749,1.55);vi.position.set(14,21,12);vi.castShadow=!0;vi.shadow.mapSize.set(1024,1024);vi.shadow.camera.left=-18;vi.shadow.camera.right=18;vi.shadow.camera.top=16;vi.shadow.camera.bottom=-16;vi.shadow.camera.near=2;vi.shadow.camera.far=52;vi.shadow.bias=-8e-4;Sn.add(vi);const He=new uM,gr=He.get();let je=ha(gr.currentBaseId);cp(je.mirrorX);const Ar=new I1,xa=wy();let _e=op(xa,Ar,je.id);Sn.add(_e.root);const ke=new jy;for(const i of _e.anchors)ke.register(i);Sn.add(ke.fxGroup);const Kf=new Set(["idle","walk","sleep","chop","cook","carry","carry_slow","carry_box","place_box","eat","craft","radio","craft_wood","craft_electronics","craft_textile","craft_items"]),jf=new Set(["idle","walk","eat","craft"]),Qt=new ro(Ar,{idle:{url:Xs+"life/player-idle-strip.webp",frames:6,fps:4.5},walk:{url:Xs+"life/player-walk-strip.webp",frames:6,fps:8},chop:{url:"./sprites/player-chop-strip.webp",frames:4,fps:6.5},cook:{url:"./sprites/player-stove-strip.webp",frames:4,fps:4.8},carry:{url:"./sprites/player-carry-strip.webp",frames:4,fps:7.5},carry_slow:{url:"./sprites/player-carry-strip.webp",frames:4,fps:5.4},carry_box:{url:"./sprites/player-carry-box-strip.webp",frames:8,fps:6.5},place_box:{url:"./sprites/player-place-box-strip.webp",frames:6,fps:3.6,loop:!1},eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6},craft:{url:"./sprites/player-workshop-strip.webp",frames:4,fps:5.5},...Ty,radio:{url:"./sprites/player-radio-strip.webp",frames:4,fps:4.2},sleep:{url:"./sprites/player-sleep-strip.webp",frames:4,fps:1.6}},"idle",1.88,xa.contactShadow,.54);Qt.group.position.set(je.spawns.player.x,.28,je.spawns.player.z);Sn.add(Qt.group);const pe=new ro(Ar,{idle:{url:Xs+"life/erik-idle-strip.webp",frames:6,fps:4.5},walk:{url:Xs+"life/erik-walk-strip.webp",frames:6,fps:8},eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8},craft:{url:"./sprites/erik-workshop-strip.webp",frames:4,fps:5.5}},"idle",1.92,xa.contactShadow,.54);pe.group.position.set(je.spawns.erik.x,0,je.spawns.erik.z);Sn.add(pe.group);const Yi=new ro(Ar,{idle:{url:Xs+"life/cat-tabby-idle-strip.webp",frames:6,fps:3.5},walk:{url:Xs+"life/cat-tabby-roam-strip.webp",frames:8,fps:8}},"idle",.86,xa.contactShadow,.28);Yi.group.position.set(je.spawns.cat.x,.28,je.spawns.cat.z);Sn.add(Yi.group);const Fs=new j0(Ar,{...Ey,portraitUrl:Xs+"life/player-idle-strip.webp"}),zs=new j0(Ar,{...Ay,portraitUrl:Xs+"life/erik-idle-strip.webp"});Sn.add(Fs.group);Sn.add(zs.group);function yM(){var s,r,o,l;const i=Ui;if(Fs.group.visible=i,zs.group.visible=i,(s=Qt.setBodyVisible)==null||s.call(Qt,!i),(r=pe.setBodyVisible)==null||r.call(pe,!i),_e.setSeatedBodiesHidden(i),!i)return;const t=_e.getSeatedPositions(),e=t.player??{x:Qt.group.position.x,z:Qt.group.position.z},n=t.erik??{x:pe.group.position.x,z:pe.group.position.z};Fs.placeAt(e.x,e.z,.28),zs.placeAt(n.x,n.z,.28),Fs.setFacingLeft(((o=Qt.getFlipX)==null?void 0:o.call(Qt))??!1),zs.setFacingLeft(((l=pe.getFlipX)==null?void 0:l.call(pe))??!1),Fs.update(si),zs.update(si)}const _s=new st(new _a(.18,.34,24),new Be({color:16770227,transparent:!0,opacity:0,side:Kn,depthWrite:!1}));_s.rotation.x=-Math.PI/2;_s.visible=!1;Sn.add(_s);let Zo=99;function MM(i,t,e){_s.position.set(i,t+.04,e),_s.scale.setScalar(.5),_s.visible=!0,Zo=0}const El=[],SM=new ui(.12,0);function mp(i){const t=[16768931,15906155,16774624,14187594];for(let e=0;e<16;e++){const n=new st(SM,new Be({color:t[e%t.length],transparent:!0,opacity:.9})),s=e/16*Math.PI*2+Math.random()*.4,r=1.4+Math.random()*2.1;n.position.copy(i).add(new O((Math.random()-.5)*1.6,.2,(Math.random()-.5)*1.6)),Sn.add(n),El.push({mesh:n,vel:new O(Math.cos(s)*r,1.8+Math.random()*1.8,Math.sin(s)*r),life:0,maxLife:.65+Math.random()*.35})}}const Gl=260,Al=new Float32Array(Gl*3),gp=new Float32Array(Gl);for(let i=0;i<Gl;i++)Al[i*3]=(Math.random()-.5)*32,Al[i*3+1]=Math.random()*14,Al[i*3+2]=(Math.random()-.5)*28,gp[i]=1.1+Math.random()*1.3;const Bh=new xn;Bh.setAttribute("position",new ri(Al,3));const Hh=new wl(Bh,new Il({color:16251903,size:.22,transparent:!0,opacity:.85,depthWrite:!1}));Hh.visible=!1;Sn.add(Hh);let ur=!1,pi=!1,Ui=!1,ta=!1,$n=0,jc=0;const Ie={kitchen:gr.zoneTiers.kitchen,workshop:gr.zoneTiers.workshop,bedroom:gr.zoneTiers.bedroom,yard:gr.zoneTiers.yard},uh=["Base","T1","T2"],bM={kitchen:"Kitchen",workshop:"Workshop",bedroom:"Bedroom & Radio",yard:"Yard"},Jc=document.getElementById("toast"),_p=document.getElementById("hint"),$o=document.getElementById("btn-action");let Jf=0;function Fe(i){Jc.textContent=i,Jc.classList.add("show"),_p.classList.add("faded"),window.clearTimeout(Jf),Jf=window.setTimeout(()=>Jc.classList.remove("show"),2e3)}function vp(){document.querySelectorAll(".upg-btn").forEach(i=>{const t=i.dataset.zone,e=Ie[t];_e.setZoneTier(t,e),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=uh[e])})}const Vl=new gM(He,{onAdvanceDay:()=>{const{summary:i}=He.advanceDay(pi);Fe(i)},onResetState:()=>{He.reset();const i=He.get();for(const t of["kitchen","workshop","bedroom","yard"])Ie[t]=i.zoneTiers[t];hs=!1,Fi=!1,_e.setMealServed(!1),So(),vp(),Fe("Testdata nollställd (Dag 1)")}}),oo=new _M(i=>{qh(i)},()=>{yp()});function So(i){const t=He.getCraftedChairs();_e.setCraftedChairs(t);const e=i!==void 0?i:hn==="craft_chair";oo.setChairProgress(t,mr,e)}vp();_e.setMealServed(gr.tableMealServed);So(!1);document.querySelectorAll(".upg-btn").forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.zone,e=(Ie[t]+1)%3;if(!He.payUpgradeIfEnabled(t,e)){Fe("För lite resurser (slå på Gratis i testläge i Bas-fliken)");return}Ie[t]=e,He.setZoneTier(t,e),_e.setZoneTier(t,e),Rt&&Rt.zone===t&&e<Rt.minTier&&(ke.releaseByOccupant("player"),Rt=null,Qt.setAnim("idle")),Xe&&Xe.zone===t&&e<Xe.minTier&&(Xe=null),ve&&ve.zone===t&&e<ve.minTier&&(ke.releaseByOccupant("erik"),ve=null,pe.setAnim("idle")),qe&&qe.zone===t&&e<qe.minTier&&(qe=null),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=uh[e]),mp(_e.zoneCenters[t]),Fe(`${bM[t]} → ${uh[e]}`)})});const Qc=document.getElementById("btn-night"),td=document.getElementById("btn-snow"),ed=document.getElementById("btn-cam");Qc.addEventListener("click",()=>{ur=!ur,Qc.setAttribute("aria-pressed",String(ur)),Qc.innerHTML=ur?'<span class="ico">☾</span><span class="lbl">Night</span>':'<span class="ico">☀</span><span class="lbl">Day</span>',Fe(ur?"Night · Warm lanterns lit":"Swedish afternoon sun")});td.addEventListener("click",()=>{pi=!pi,td.setAttribute("aria-pressed",String(pi)),td.innerHTML=pi?'<span class="ico">❄</span><span class="lbl">Winter</span>':'<span class="ico">❄</span><span class="lbl">Summer</span>',_e.setSnow(pi),Hh.visible=pi,Fe(pi?"Winter snow settled":"Summer meadow restored")});ed.addEventListener("click",()=>{Ui=!Ui,ed.setAttribute("aria-pressed",String(Ui)),ed.innerHTML=Ui?'<span class="ico">◎</span><span class="lbl">Tactical</span>':'<span class="ico">⌂</span><span class="lbl">Base Cam</span>',_e.tacticalGroup.visible=Ui,Fe(Ui?"Tactical Cam · Sight cone & cover":"Base Cam · 2.5D cutaway")});let Ti=[],Xe=null,Rt=null;const Qf=3.6;let On="none",fr=0,hs=gr.tableMealServed,Fi=!1,_r=0;const wM=2.8,fh=4.5;let ms=0;const t0=["P4 Beredskap: Solstormen bedarrar över Närke — klart och lugnt väder väntas imorgon.","Kortvåg: En gård nära Hallsberg meddelar att vägen söderut är farbar.","Kortvåg: Sprakig dragspelsmusik från en amatörradio i Örebro — stämningen stiger!","P4 Beredskap: Håll ved och vatten redo, nattfrosten dröjer sig kvar över slätten."],bo=document.createElement("div");bo.id="radio-progress";bo.style.cssText="position:fixed;left:50%;bottom:88px;transform:translateX(-50%);z-index:25;display:none;align-items:center;gap:10px;padding:7px 14px;border-radius:999px;background:rgba(42,30,20,0.88);border:1px solid rgba(235,186,102,0.55);color:#f8edd8;font:600 13px/1.2 system-ui,-apple-system,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,0.35);pointer-events:none;backdrop-filter:blur(4px);";bo.innerHTML='<span>📻 Lyssnar på radion</span><span style="width:92px;height:7px;border-radius:999px;background:rgba(255,240,200,0.18);overflow:hidden;display:inline-block;"><span id="radio-progress-fill" style="display:block;height:100%;width:0%;background:linear-gradient(90deg,#e6a84a,#ffe596);border-radius:999px;transition:width 80ms linear;"></span></span>';document.body.appendChild(bo);const TM=bo.querySelector("#radio-progress-fill");function ao(){const i=(Rt==null?void 0:Rt.id)==="radio"&&Ti.length===0&&ms>0;if(bo.style.display=i?"flex":"none",i){const t=Math.max(0,Math.min(100,(fh-ms)/fh*100));TM.style.width=t.toFixed(1)+"%"}}function EM(){ms=0,ao();const i=He.completeRadioScan("player"),t=t0[(i.signals-1)%t0.length],e=i.leveledUp?" · Överlevnad NIVÅ UPP!":"";Fe(`📻 ${t} (+10 Humör · +25 XP)${e}`),ke.releaseByOccupant("player"),Rt=null,_e.setStationOccupied("radio",null),Qt.group.visible=!0,Qt.setAnim("idle")}let hn="none",vr=0,Ii="wood",nd="wood",Wo=0,ua=[...je.spawns.erikSpots];const AM=["workbench","well","utekok"],CM=.72,RM=2.5;let fi=[],qe=null,ve=null,ds=1.6,Mr=0;function Gh(i){((ve==null?void 0:ve.id)===i||(qe==null?void 0:qe.id)===i)&&(ke.releaseByOccupant("erik"),ve=null,qe=null,Mr=(Mr+1)%ua.length,fi=Ns({x:pe.group.position.x,z:pe.group.position.z},ua[Mr]),ds=2.6)}function Vh(i){return i==="table_seat_front_left"?He.getCraftedChairs()>=1:i==="table_seat_front_right"?He.getCraftedChairs()>=2:!0}function Wh(i,t){let e=null,n=1/0;for(const s of ap){if(!Vh(s))continue;const r=ke.get(s);if(!r)continue;const o=t!=="player"&&((Rt==null?void 0:Rt.id)===s||(Xe==null?void 0:Xe.id)===s),l=t!=="erik"&&((ve==null?void 0:ve.id)===s||(qe==null?void 0:qe.id)===s);if(o||l)continue;const c=Math.hypot(i.x-r.standPos.x,i.z-r.standPos.z);c<n&&(n=c,e=r)}return e}function PM(){return Zn(ve==null?void 0:ve.id)||Zn(qe==null?void 0:qe.id)}function LM(){const i=Wh({x:pe.group.position.x,z:pe.group.position.z},"erik");i&&(ke.releaseByOccupant("erik"),ve=null,qe=i,fi=Ns({x:pe.group.position.x,z:pe.group.position.z},i.standPos))}function xp(){if(He.get().tableMealServed||hs)return Fe("Mat står redan på bordet — ät upp den först!"),!1;const i=ke.get("counter");return i?(On="chop",fr=0,_i(i.standPos,i,!0),Fe("Går till bänken för att laga mat..."),!0):!1}function Xh(i){Ii=i,oo.setSelected(i)}function qh(i){i&&lp(i)&&Xh(i);const t=ke.get("workbench");return t?Ie[t.zone]<t.minTier?(_i(t.standPos,null),Fe(t.coldMessage),!1):(hn="craft",vr=0,_i(t.standPos,t,!1,!0),So(),Fe(eo[Ii].startToast),!0):!1}function yp(){if(He.getCraftedChairs()>=mr)return Fe("Köksbordet har redan 2 snickrade stolar framför bordet (2/2)"),!1;const i=ke.get("workbench");return i?Ie[i.zone]<i.minTier?(_i(i.standPos,null),Fe("Uppgradera Verkstad till T1 (gratis) för att snickra stolar"),!1):(Xh("wood"),hn="craft_chair",vr=0,_i(i.standPos,i,!1,!0),So(),Fe("Går till arbetsbänken för att snickra en köksstol (Gratis)..."),!0):!1}function Yh(){return hs||He.get().tableMealServed}function DM(i){if(!Yh())return!1;if(Fi&&(!i||(Rt==null?void 0:Rt.id)===i||(Xe==null?void 0:Xe.id)===i))return!0;let t=null;if(i&&Zn(i)&&Vh(i)&&(t=ke.get(i)??null),t||(t=Wh({x:Qt.group.position.x,z:Qt.group.position.z},"player")),!t){if(t=ke.get("table_seat_left")??null,!t)return!1;Gh(t.id)}return _i(t.standPos,t),Fi=!0,_r=0,Fe("Sätter sig och äter varm gryta"),!0}function IM(){if(Fi=!1,_r=0,ms=0,ao(),Yh()){const i=PM();He.eatTableMeal("player",!i),i||(hs=!1,_e.setMealServed(!1)),Fe("Mätt & varm (+Hunger, +Energi)")}ke.releaseByOccupant("player"),Rt=null,Qt.setAnim("idle")}function _i(i,t=null,e=!1,n=!1){Fi=!1,_r=0,e||(On="none",fr=0),n||(hn="none",vr=0),ke.releaseByOccupant("player"),Rt=null,Xe=t,t&&Gh(t.id);const s=(t==null?void 0:t.id)==="counter"||(t==null?void 0:t.id)==="stove";Ti=Ns({x:Qt.group.position.x,z:Qt.group.position.z},i,s);const r=va(i)==="yard"?0:.28;MM(i.x,r,i.z),_p.classList.add("faded")}function Zh(i){if(i==="counter"||i==="stove")return xp();if(i==="workbench")return qh();if(Zn(i)&&!Vh(i))return Fe("Snickra en stol vid arbetsbänken först"),!1;if((i==="table_serve"||Zn(i))&&Yh())return DM(Zn(i)?i:void 0);const t=ke.get(i);return t?Ie[t.zone]<t.minTier?(_i(t.standPos,null),Fe(t.coldMessage),!1):(_i(t.standPos,t),Fe(`Walking to ${t.label}`),!0):!1}let ki=null;$o.addEventListener("click",()=>{ki&&Zh(ki.id)});const e0=[{x:-3.2,z:-.7},{x:4.1,z:-1.7},{x:1.8,z:.8},{x:-1.4,z:3.9}];let id=[],sd=1.6,rd=0;function n0(){const i=(Rt==null?void 0:Rt.id)??(Xe==null?void 0:Xe.id);return i==="counter"||i==="stove"}function od(i,t,e,n,s=!1){if(t.length===0)return!1;const r=t[0],o=r.x-i.group.position.x,l=r.z-i.group.position.z,c=Math.hypot(o,l);Math.abs(o)>.04&&i.setFlipX(o<0),c<=e*n+.04?(i.group.position.x=r.x,i.group.position.z=r.z,t.shift()):(i.group.position.x+=o/c*e*n,i.group.position.z+=l/c*e*n);const d=Nl({x:i.group.position.x,z:i.group.position.z},s);i.group.position.x=d.x,i.group.position.z=d.z;const h=va(d)==="yard"?0:.28;return i.group.position.y+=(h-i.group.position.y)*Math.min(1,n*12),t.length>0}const $i=new O(0,.4,.3);let vo=window.innerWidth<520?1.38:.96;function ph(){$i.x=Math.max(-7.5,Math.min(7.5,$i.x)),$i.z=Math.max(-5,Math.min(6.5,$i.z)),vo=Math.max(.68,Math.min(1.9,vo))}function Mp(i){jc+=((Ui?1:0)-jc)*Math.min(1,i*5.5);const e=new O(0,14.5,16.5),n=new O(0,22,6.2),s=e.lerp(n,jc).multiplyScalar(vo);si.position.copy($i).add(s),si.lookAt($i.x,.2,$i.z)}const ad=new B1,ld=new ft,Bi=new Map;let Sr=null,xr=null,fa=!1,lo=0;function kM(i,t){const e=Ms.getBoundingClientRect();ld.x=(i-e.left)/e.width*2-1,ld.y=-((t-e.top)/e.height)*2+1,ad.setFromCamera(ld,si);const n=[];for(const o of ke.all())for(const l of o.hitMeshes){let c=!0,d=l;for(;d;){if(!d.visible){c=!1;break}d=d.parent}c&&n.push(l)}const s=ad.intersectObjects(n,!1);if(s.length>0){const o=s[0].object.userData.station;if(ke.get(o)){Zh(o);return}}const r=ad.intersectObjects(_e.walkableMeshes,!1);if(r.length>0){const o=r[0].point;_i({x:o.x,z:o.z},null)}}Ms.addEventListener("pointerdown",i=>{if(!Vl.isDrawerOpen()){if(Ms.setPointerCapture(i.pointerId),Bi.set(i.pointerId,{x:i.clientX,y:i.clientY}),Bi.size===1)Sr={x:i.clientX,y:i.clientY},xr={x:i.clientX,y:i.clientY},fa=!1;else if(Bi.size===2){const t=[...Bi.values()];lo=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y),fa=!0}}});Ms.addEventListener("pointermove",i=>{if(Bi.has(i.pointerId)){if(Bi.set(i.pointerId,{x:i.clientX,y:i.clientY}),Bi.size===2){const t=[...Bi.values()],e=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y);lo>0&&(vo*=lo/Math.max(10,e),ph()),lo=e;return}if(Sr&&xr){if(Math.hypot(i.clientX-Sr.x,i.clientY-Sr.y)>9&&(fa=!0),fa){const e=i.clientX-xr.x,n=i.clientY-xr.y,s=.024*vo;$i.x-=e*s,$i.z-=n*s,ph()}xr={x:i.clientX,y:i.clientY}}}});Ms.addEventListener("pointerup",i=>{Bi.delete(i.pointerId),Bi.size===0&&(!fa&&Sr&&kM(i.clientX,i.clientY),Sr=null,xr=null,lo=0)});Ms.addEventListener("pointercancel",i=>{Bi.delete(i.pointerId),Sr=null,xr=null,lo=0});Ms.addEventListener("wheel",i=>{i.preventDefault(),vo*=i.deltaY>0?1.07:.93,ph()},{passive:!1});window.addEventListener("resize",()=>{si.aspect=window.innerWidth/window.innerHeight,si.updateProjectionMatrix(),Ss.setSize(window.innerWidth,window.innerHeight)});const UM={0:new se(11708828),1:new se(14143166),2:new se(15590095)},NM={0:new se(4871531),1:new se(6581373),2:new se(8156786)},FM=new se(16578282),zM=new se(14542576),OM=new se(6190745),BM=new se(16754773),HM=new se(16743994),cd=new se,i0=new se;function Sp(i,t,e){const n=va({x:i,z:t});if(n==="yard")cd.copy(pi?zM:FM).lerp(OM,$n);else{const o=Ie[n];cd.copy(UM[o]).lerp(NM[o],$n)}let s=0,r=!1;for(const o of _e.warmLights){if(o.light.intensity<=.05||o.light.parent&&!o.light.parent.visible||o.zone==="yard"!==(n==="yard"))continue;const c=i-o.light.position.x,d=t-o.light.position.z,h=c*c+d*d,u=Math.max(3.2,o.light.distance*.85);if(h<u*u){const f=Math.sqrt(h),x=Math.pow(1-f/u,1.5)*Math.min(1,o.light.intensity/3);o.zone==="kitchen"&&Ie.kitchen===0&&x>s&&(r=!0),s=Math.min(.78,s+x*(.42+$n*.36))}}if(e.copy(cd),s>.01){const o=r?HM:BM;e.lerp(o,s*.55),e.r=Math.min(1.08,e.r+s*.22),e.g=Math.min(1.02,e.g+s*.13),e.b=Math.min(.96,e.b+s*.04)}return n==="yard"?ks.lerp(.78,.42,$n):ks.lerp(.72,.48,$n)}function GM(i,t){return Sp(i.x,i.z,t)}function dd(i,t){const e=Sp(i.group.position.x,i.group.position.z,i0);i.setLighting(i0,e,t)}let s0=performance.now(),rr=0;const hd=new se;function bp(i){var k,N;requestAnimationFrame(bp);const t=Math.min(.05,(i-s0)/1e3);s0=i,rr+=t,Mp(t),$n+=((ur?1:0)-$n)*Math.min(1,t*3.8);const n=pi?vM:fp;hd.copy(n).lerp(xM,$n),Sn.background.copy(hd),Sn.fog.color.copy(hd),vi.intensity=ks.lerp(pi?1.45:1.55,.14,$n),vi.color.setRGB(ks.lerp(1,.48,$n),ks.lerp(.9,.58,$n),ks.lerp(.75,.85,$n)),pp.intensity=ks.lerp(.92,.21,$n),_e.setNight($n);const s=ke.getActiveStationIds();_e.setActiveStations(s);const r=s.has("stove"),o=s.has("workbench"),l=s.has("utekok");for(const R of _e.warmLights){const T=(!R.light.parent||R.light.parent.visible)&&Ie[R.zone]>=R.minTier,F=1+Math.sin(rr*7.5+R.light.position.x*2)*R.flicker*.25+Math.sin(rr*13.2)*R.flicker*.12,Q=R.zone==="kitchen"?Ie.kitchen===0?.48:Ie.kitchen===1?.54:.6:R.zone==="workshop"&&o?.55:.18,et=ks.lerp(Q,1.35,$n);let ct=1;R.zone==="kitchen"&&r&&(ct=Ie.kitchen===0?1.48:1.25),R.zone==="workshop"&&o&&(ct=1.38),R.zone==="yard"&&l&&R.light.position.x<-5&&(ct=1.32),R.light.intensity=T?R.baseIntensity*et*F*ct:0}const c=hn==="carry_store";if(od(Qt,Ti,c?Qf*CM:Qf,t,n0()))Qt.setAnim(c?"carry_box":On==="carry_serve"?"carry":"walk");else if(Xe)if(Ie[Xe.zone]>=Xe.minTier)if(Gh(Xe.id),ke.reserve(Xe.id,"player"),Rt=Xe,Xe=null,Qt.setFlipX(Xf(Rt)),Qt.setAnim(ml(Rt.verb,Kf,{tier:Ie[Rt.zone],anchor:Rt,craftCategory:Ii})),Fe(Rt.id==="workbench"?hn==="craft_chair"?"Snickrar en ny köksstol vid arbetsbänken...":eo[Ii].workToast:Rt.activeToast(Ie[Rt.zone])),On==="chop"&&Rt.id==="counter")fr=3.4;else if(On==="cook"&&Rt.id==="stove")fr=3.8;else if(Fi&&Zn(Rt.id))_r=wM,Qt.setAnim("eat");else if(On==="carry_serve"&&Rt.id==="table_serve"){const R=He.completeMealCook(Ie.kitchen);hs=!0,_e.setMealServed(!0);const b=R.leveledUp?" · Matlagning NIVA UPP!":"";Fe(`Mat serverad! +${R.yieldMeals} Måltid (+28 XP)${b}`),LM(),On="served_pause",fr=1.1}else if((hn==="craft"||hn==="craft_chair")&&Rt.id==="workbench")vr=hn==="craft_chair"?3.2:3.6;else if(hn==="carry_store"&&Rt.id==="hall_storage"){const R=He.completeWorkbenchCraft("player",Ie.workshop);_e.setCraftStored(!1),Qt.setAnim("place_box");const b=R.unlockedGear?` · Ny: ${R.unlockedGear}!`:"";Fe(`${eo[Ii].doneToast} +${R.virkeGain} Virke (+${eo[Ii].xp} XP)${b}`),hn="stored_pause",vr=RM}else Rt.id==="radio"?(ms=fh,ao()):(Rt.id==="well"||Rt.id==="bed"||Rt.id==="utekok")&&(Wo=2.8);else Fe(Xe.coldMessage),Xe=null,Rt=null,On="none",Qt.setAnim("idle");else if(Rt)if(Ie[Rt.zone]>=Rt.minTier){if(hn==="stored_pause"&&Rt.id==="hall_storage"?Qt.setAnim("place_box"):Qt.setAnim(Fi&&Zn(Rt.id)?"eat":ml(Rt.verb,Kf,{tier:Ie[Rt.zone],anchor:Rt,craftCategory:Ii})),Fi&&Zn(Rt.id)&&(_r-=t,_r<=0&&IM()),Rt.id==="radio"&&ms>0&&(ms-=t,ao(),ms<=0&&EM()),Wo>0&&(Wo-=t,Wo<=0&&Rt)){const R=Rt.id;if(R==="workbench"){const b=He.completeWorkbenchCraft("player",Ie.workshop),T=b.unlockedGear?` · Ny: ${b.unlockedGear}!`:"";Fe(`+${b.virkeGain} Virke (+24 Snickeri XP)${T}`)}else if(R==="well"){const b=He.completeWellDraw("player",Ie.yard);Fe(`+${b.waterGain} Vatten (+18 Överlevnad XP)`)}else if(R==="radio"){const b=He.completeRadioScan("player");Fe(`Radiosignal #${b.signals} mottagen! (+25 Överlevnad XP)`)}else if(R==="bed")He.completeBedRest("player",Ie.bedroom),Fe("Utvilad! +Energi & +Värme");else if(R==="utekok"){const b=He.completeMealCook(Ie.yard);Fe(`Utekök klart! +${b.yieldMeals} Måltider (+28 XP)`)}Wo=4.2}if(On!=="none"&&(fr-=t,fr<=0))if(On==="chop"){const R=ke.get("stove");R&&(On="cook",_i(R.standPos,R,!0))}else if(On==="cook"){const R=ke.get("table_serve");R&&(On="carry_serve",_i(R.standPos,R,!0),Fe("Carrying hot stew to the kitchen table..."))}else On==="served_pause"&&(ke.releaseByOccupant("player"),Rt=null,On="none",Qt.setAnim("idle"));if(hn!=="none"&&(vr-=t,vr<=0))if(hn==="craft"){const R=ke.get("hall_storage");R&&(hn="carry_store",_i(R.standPos,R,!1,!0),Fe(eo[Ii].carryToast))}else if(hn==="craft_chair"){const R=He.completeChairCraft("player");hn="none",ke.releaseByOccupant("player"),Rt=null,Qt.setAnim("idle"),So();const b=R.craftedChairs===1?"table_seat_front_left":"table_seat_front_right",T=_e.getSeatSurface(b);T&&mp(new O(T.seatCenter.x,T.seatTopY+.35,T.seatCenter.z));const F=R.leveledUp?" · Snickeri NIVÅ UPP!":"";Fe("Ny köksstol placerad framför bordet! ("+R.craftedChairs+"/"+R.maxChairs+" · +"+R.xp+" XP)"+F)}else hn==="stored_pause"&&(_e.setCraftStored(!0),ke.releaseByOccupant("player"),Rt=null,hn="none",Qt.setAnim("idle"))}else ke.releaseByOccupant("player"),Rt=null,On="none",Qt.setAnim("idle");else Qt.setAnim("idle");{const R=ke.get("workbench"),b=!!R&&Ie[R.zone]>=R.minTier,T=(Rt==null?void 0:Rt.id)==="workbench"||(Xe==null?void 0:Xe.id)==="workbench",F=(ve==null?void 0:ve.id)==="workbench",Q=(ki==null?void 0:ki.id)==="workbench",et=hn==="craft"||hn==="craft_chair",ct=b&&!Vl.isDrawerOpen()&&(Q||T||et);oo.setVisible(ct),oo.setChairProgress(He.getCraftedChairs(),mr,hn==="craft_chair");const lt=T||et?Ii:F?nd:Ii,ht=(Rt==null?void 0:Rt.id)==="workbench"||(ve==null?void 0:ve.id)==="workbench";_e.setCraftCategoryProps(lt,b&&ht),_e.setWorkbenchCrafting(b&&ht),ke.setCraftCategory(lt)}let h=null,u=2.45;for(const R of ke.all()){if(Zn(R.id)||R.id==="table_serve"||Ie[R.zone]<R.minTier)continue;const b=Math.hypot(Qt.group.position.x-R.standPos.x,Qt.group.position.z-R.standPos.z);b<u&&(u=b,h=R)}if(ki=h,ki&&!Rt?((ki.id==="counter"||ki.id==="stove")&&(He.get().tableMealServed||hs)?$o.textContent="Mat står på bordet":$o.textContent=ki.actionLabel(Ie[ki.zone]),$o.classList.remove("hidden")):$o.classList.add("hidden"),fi.length>0){const R=Zn(qe==null?void 0:qe.id)?2.85:1.85;od(pe,fi,R,t),pe.setAnim("walk")}else if(qe)if(Zn(qe.id)&&((Rt==null?void 0:Rt.id)===qe.id||(Xe==null?void 0:Xe.id)===qe.id)){const R=Wh({x:pe.group.position.x,z:pe.group.position.z},"erik");R?(qe=R,fi=Ns({x:pe.group.position.x,z:pe.group.position.z},R.standPos)):(qe=null,ds=1.5)}else Ie[qe.zone]>=qe.minTier&&ke.reserve(qe.id,"erik")?(ve=qe,qe=null,pe.setFlipX(Xf(ve)),pe.setAnim(ml(ve.verb,jf,{tier:Ie[ve.zone],anchor:ve,craftCategory:nd})),Zn(ve.id)?(ds=9.5,Fe("Erik sat down to enjoy the warm stew!")):ds=5.5+Math.random()*2.5):(qe=null,ds=1.2);else if(pe.setAnim(ve?ml(ve.verb,jf,{tier:Ie[ve.zone],anchor:ve,craftCategory:nd}):"idle"),ds-=t,ds<=0){if(ve){if(Zn(ve.id)&&(hs||He.get().tableMealServed)){const b=Fi||Zn(Rt==null?void 0:Rt.id)||Zn(Xe==null?void 0:Xe.id),T=He.eatTableMeal("erik",!b);b||(hs=!1,_e.setMealServed(!1)),Fe(`Erik åt upp grytan! +${T.hungerGain} Hunger, +${T.humorGain} Humör`)}else if(ve.id==="workbench"){const b=He.completeWorkbenchCraft("erik",Ie.workshop);Fe(`Erik snickrade: +${b.virkeGain} Virke`)}else if(ve.id==="well"){const b=He.completeWellDraw("erik",Ie.yard);Fe(`Erik hämtade vatten: +${b.waterGain} Vatten`)}ke.releaseByOccupant("erik"),ve=null}const R=Math.random()<.72?ke.pickNpcAnchor("erik",Ie,AM):null;R?(qe=R,fi=Ns({x:pe.group.position.x,z:pe.group.position.z},R.standPos)):(Mr=(Mr+1)%ua.length,fi=Ns({x:pe.group.position.x,z:pe.group.position.z},ua[Mr]),ds=3+Math.random()*2.2)}hn==="stored_pause"&&(Rt==null?void 0:Rt.id)==="hall_storage"?(Qt.setAnim("place_box"),Qt.setPlaybackRate(1),Qt.getFrame()>=3&&_e.setCraftStored(!0)):Qt.setPlaybackRate(1),_e.setStationOccupied("workbench",null);let f=!1,m=!1;for(const R of ap){const b=(Rt==null?void 0:Rt.id)===R&&Ti.length===0?{occupant:"player",variant:"eat"}:(ve==null?void 0:ve.id)===R&&fi.length===0?{occupant:"erik",variant:"eat"}:null;_e.setStationOccupied(R,b),(b==null?void 0:b.occupant)==="player"&&(f=!0),(b==null?void 0:b.occupant)==="erik"&&(m=!0)}const x=(Rt==null?void 0:Rt.id)==="radio"&&Ti.length===0&&Ie.bedroom>=1?{occupant:"player",variant:"radio"}:null;_e.setStationOccupied("radio",x),x&&(f=!0),ao(),Qt.group.visible=!f,pe.group.visible=!m;const M=Ti.length===0&&Rt?_e.getWorktopSurface(Rt.id):null,g=fi.length===0&&ve?_e.getWorktopSurface(ve.id):null,p=(Rt==null?void 0:Rt.id)==="workbench"&&Ti.length===0,A=(ve==null?void 0:ve.id)==="workbench"&&fi.length===0,C=hn==="stored_pause"&&(Rt==null?void 0:Rt.id)==="hall_storage"&&Ti.length===0,E=((Rt==null?void 0:Rt.id)==="counter"||(Rt==null?void 0:Rt.id)==="stove")&&Ti.length===0;Gf(Qt,p||C||E),Gf(pe,A),M&&(p||C||(Rt==null?void 0:Rt.id)==="counter"||(Rt==null?void 0:Rt.id)==="stove")&&(Qt.group.position.x=M.standPos.x,Qt.group.position.z=M.standPos.z,Qt.setFlipX(M.facingFlipX)),g&&A&&(pe.group.position.x=g.standPos.x,pe.group.position.z=g.standPos.z,pe.setFlipX(g.facingFlipX));{const R=Qt.group.position,b=pe.group.position,T=b.x-R.x,F=b.z-R.z,Q=Math.hypot(T,F);if(Q>.001&&Q<.72&&Ti.length===0&&fi.length===0){const lt=(.72-Q)*.5,ht=T/Q,yt=F/Q;ve?Rt||(R.x-=ht*lt,R.z-=yt*lt):(b.x+=ht*lt,b.z+=yt*lt)}const et=Nl({x:R.x,z:R.z},n0());R.x=et.x,R.z=et.z;const ct=Nl({x:b.x,z:b.z});b.x=ct.x,b.z=ct.z}if(!f&&Ti.length===0&&(Rt==null?void 0:Rt.id)==="bed"?(Qt.setAnim("sleep"),_e.applyBedRest(Qt,!0),ta=!0):ta&&(_e.applyBedRest(Qt,!1),ta=!1,Qt.group.position.y=va({x:Qt.group.position.x,z:Qt.group.position.z})==="yard"?0:.28,Qt.getAnim()==="sleep"&&Qt.setAnim("idle")),id.length>0?(od(Yi,id,1.45,t),Yi.setAnim("walk")):(Yi.setAnim("idle"),sd-=t,sd<=0&&(rd=(rd+1)%e0.length,id=Ns({x:Yi.group.position.x,z:Yi.group.position.z},e0[rd]),sd=2.8+Math.random()*3)),dd(Qt,t),dd(pe,t),dd(Yi,t),Qt.update(t,si),pe.update(t,si),Yi.update(t,si),_e.updateStationStates(t,si,GM),_e.updateProps(rr,si),ke.update(t,rr,Ie),window.__hd2dState={currentBaseId:je.id,currentBaseName:je.name,playerAnim:Qt.getAnim(),playerFrame:Qt.getFrame(),playerPos:{x:+Qt.group.position.x.toFixed(2),z:+Qt.group.position.z.toFixed(2)},playerWallViolation:Yf({x:Qt.group.position.x,z:Qt.group.position.z}),erikPos:{x:+pe.group.position.x.toFixed(2),z:+pe.group.position.z.toFixed(2)},erikWallViolation:Yf({x:pe.group.position.x,z:pe.group.position.z}),zoneTiers:{...Ie},isNight:ur,workingStation:(Rt==null?void 0:Rt.id)??null,erikStation:(ve==null?void 0:ve.id)??null,erikAnim:pe.getAnim(),mealStep:On,mealServed:hs,playerEatingMeal:Fi,playerEatTimer:+_r.toFixed(2),workshopStep:hn,craftCategory:Ii,craftedChairs:He.getCraftedChairs(),craftPickerVisible:oo.isVisible(),activeStations:[...s],stationStates:_e.getStationStates(),playerVisible:Qt.group.visible,erikVisible:pe.group.visible,isTactical:Ui,playerIconVisible:Fs.group.visible,erikIconVisible:zs.group.visible,playerBodyVisible:Qt.group.visible&&(((k=Qt.isBodyVisible)==null?void 0:k.call(Qt))??!0),erikBodyVisible:pe.group.visible&&(((N=pe.isBodyVisible)==null?void 0:N.call(pe))??!0),playerIconPos:{x:+Fs.group.position.x.toFixed(2),z:+Fs.group.position.z.toFixed(2)},erikIconPos:{x:+zs.group.position.x.toFixed(2),z:+zs.group.position.z.toFixed(2)},surfaces:_e.getSurfacesSummary()},Ui&&(_e.sightConePivot.rotation.y=Math.PI*.85+Math.sin(rr*.75)*.52),Zo<.55){Zo+=t;const R=Zo/.55;_s.scale.setScalar(.6+R*1.45),_s.material.opacity=(1-R)*.85,Zo>=.55&&(_s.visible=!1)}for(let R=El.length-1;R>=0;R--){const b=El[R];if(b.life+=t,b.life>=b.maxLife){Sn.remove(b.mesh),b.mesh.material.dispose(),El.splice(R,1);continue}b.vel.y-=4.2*t,b.mesh.position.addScaledVector(b.vel,t);const T=b.life/b.maxLife;b.mesh.scale.setScalar(1-T*.7),b.mesh.material.opacity=(1-T)*.9}if(pi){const R=Bh.attributes.position;for(let b=0;b<Gl;b++){let T=R.getY(b)-gp[b]*t,F=R.getX(b)+Math.sin(rr*1.2+b)*.35*t;T<.1&&(T=13.5,F=(Math.random()-.5)*32),R.setXY(b,F,T)}R.needsUpdate=!0}yM(),Ss.render(Sn,si)}window.__hd2dScene=Sn;window.__hd2dGoToStation=i=>Zh(i);window.__hd2dStartMealFlow=()=>xp();window.__hd2dProject=(i,t,e)=>{const n=new O(i,t,e).project(si),s=Ms.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}};window.__hd2dStartWorkshopFlow=i=>qh(i);window.__hd2dStartChairCraftFlow=()=>yp();window.__hd2dSetCraftedChairs=i=>{const t=He.setCraftedChairs(i);return So(),t};window.__hd2dSetCraftCategory=i=>lp(i)?(Xh(i),!0):!1;window.__hd2dWalkPlayerTo=(i,t)=>_i({x:i,z:t},null);window.__hd2dGameState=()=>He.get();window.__hd2dOpenSheet=i=>Vl.open(i);window.__hd2dCloseSheet=()=>Vl.close();window.__hd2dAssignErik=i=>{const t=ke.get(i);return!t||Ie[t.zone]<t.minTier?!1:(ke.releaseByOccupant("erik"),ve=null,qe=t,fi=Ns({x:pe.group.position.x,z:pe.group.position.z},t.standPos),!0)};const ud=document.getElementById("btn-base-prev"),fd=document.getElementById("btn-base-next"),vs=document.getElementById("btn-base-picker"),r0=document.getElementById("base-ico"),o0=document.getElementById("base-idx"),a0=document.getElementById("base-name"),Hi=document.getElementById("base-modal"),pd=document.getElementById("base-modal-body"),md=document.getElementById("base-modal-close");function wp(){r0&&(r0.textContent=je.icon),o0&&(o0.textContent=`${je.index}/9`),a0&&(a0.textContent=je.name)}function VM(){pd&&(pd.innerHTML=Cy.map(i=>{const t=i.bases.map(e=>{const n=e.id===je.id,s=n?'<span class="base-badge active">Aktiv</span>':e.ready?'<span class="base-badge ready">Redo</span>':'<span class="base-badge soon">Kommer snart</span>';return`<button class="base-item${n?" active":""}" type="button" data-base-id="${e.id}"${e.ready?"":" disabled"}>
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
    </section>`}).join(""),pd.querySelectorAll(".base-item[data-base-id]").forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.baseId;t&&(Xl(t),Wl())})}))}function WM(){Hi&&(VM(),Hi.classList.remove("hidden"),vs==null||vs.setAttribute("aria-expanded","true"))}function Wl(){Hi&&(Hi.classList.add("hidden"),vs==null||vs.setAttribute("aria-expanded","false"))}function Xl(i){const t=ha(i);if(!t.ready)return!1;if(t.id===je.id)return!0;ta&&(_e.applyBedRest(Qt,!1,"bed"),ta=!1),Ti=[],Xe=null,Rt=null,On="none",Fi=!1,ms=0,ao(),hn="none",oo.setVisible(!1),fi=[],qe=null,ve=null,ds=1.8,ke.clear(),Sn.remove(_e.root),_e.dispose(),je=t,He.setBaseId(je.id),cp(je.mirrorX),ua=[...je.spawns.erikSpots],Mr=0,_e=op(xa,Ar,je.id),Sn.add(_e.root);for(const e of _e.anchors)ke.register(e);for(const e of["kitchen","workshop","bedroom","yard"])_e.setZoneTier(e,Ie[e]);return _e.setSnow(pi),_e.setNight($n),_e.tacticalGroup.visible=Ui,_e.setCraftedChairs(He.getCraftedChairs()),_e.setMealServed(He.get().tableMealServed),Qt.group.visible=!0,Qt.setAnim("idle"),Qt.group.position.set(je.spawns.player.x,.28,je.spawns.player.z),pe.group.visible=!0,pe.setAnim("idle"),pe.group.position.set(je.spawns.erik.x,0,je.spawns.erik.z),Yi.group.position.set(je.spawns.cat.x,.28,je.spawns.cat.z),$i.set(0,0,0),wp(),Fe(`${je.icon} Bytte bas till ${je.name}`),!0}ud==null||ud.addEventListener("click",i=>{i.stopPropagation(),Xl(J0(je.id,-1).id)});fd==null||fd.addEventListener("click",i=>{i.stopPropagation(),Xl(J0(je.id,1).id)});vs==null||vs.addEventListener("click",i=>{i.stopPropagation(),Hi!=null&&Hi.classList.contains("hidden")?WM():Wl()});md==null||md.addEventListener("click",()=>Wl());Hi==null||Hi.addEventListener("click",i=>{i.target===Hi&&Wl()});wp();window.__hd2dSwitchBase=i=>Xl(i);Mp(1);requestAnimationFrame(bp);
