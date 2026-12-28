var p0=Object.defineProperty;var m0=(i,t,e)=>t in i?p0(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var ee=(i,t,e)=>m0(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Th="175",g0=0,Fd=1,_0=2,df=1,uf=2,Fi=3,ys=0,Vn=1,On=2,vs=0,Or=1,Ja=2,Od=3,kd=4,v0=5,Hs=100,x0=101,M0=102,y0=103,S0=104,b0=200,w0=201,E0=202,T0=203,Rc=204,Pc=205,A0=206,C0=207,R0=208,P0=209,L0=210,D0=211,I0=212,U0=213,N0=214,Lc=0,Dc=1,Ic=2,Gr=3,Uc=4,Nc=5,Fc=6,Oc=7,ff=0,F0=1,O0=2,xs=0,k0=1,z0=2,B0=3,pf=4,H0=5,G0=6,V0=7,mf=300,Vr=301,Wr=302,kc=303,zc=304,cl=306,tr=1e3,pi=1001,Bc=1002,_i=1003,W0=1004,ea=1005,Tn=1006,Cl=1007,Ys=1008,qi=1009,gf=1010,_f=1011,Po=1012,Ah=1013,er=1014,Hi=1015,Ho=1016,Ch=1017,Rh=1018,Lo=1020,vf=35902,xf=1021,Mf=1022,mi=1023,yf=1024,Sf=1025,Do=1026,Io=1027,bf=1028,Ph=1029,wf=1030,Lh=1031,Dh=1033,Ga=33776,Va=33777,Wa=33778,Xa=33779,Hc=35840,Gc=35841,Vc=35842,Wc=35843,Xc=36196,qc=37492,Yc=37496,Zc=37808,$c=37809,Kc=37810,Jc=37811,jc=37812,Qc=37813,th=37814,eh=37815,nh=37816,ih=37817,sh=37818,rh=37819,oh=37820,ah=37821,qa=36492,lh=36494,ch=36495,Ef=36283,hh=36284,dh=36285,uh=36286,X0=3200,q0=3201,Tf=0,Y0=1,ps="",tn="srgb",Xr="srgb-linear",ja="linear",Je="srgb",pr=7680,zd=519,Z0=512,$0=513,K0=514,Af=515,J0=516,j0=517,Q0=518,tm=519,fh=35044,Bd="300 es",Gi=2e3,Qa=2001;class $r{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Hd=1234567;const kr=Math.PI/180,Uo=180/Math.PI;function wi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function be(i,t,e){return Math.max(t,Math.min(e,i))}function Ih(i,t){return(i%t+t)%t}function em(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function nm(i,t,e){return i!==t?(e-i)/(t-i):0}function To(i,t,e){return(1-e)*i+e*t}function im(i,t,e,n){return To(i,t,1-Math.exp(-e*n))}function sm(i,t=1){return t-Math.abs(Ih(i,t*2)-t)}function rm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function om(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function am(i,t){return i+Math.floor(Math.random()*(t-i+1))}function lm(i,t){return i+Math.random()*(t-i)}function cm(i){return i*(.5-Math.random())}function hm(i){i!==void 0&&(Hd=i);let t=Hd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function dm(i){return i*kr}function um(i){return i*Uo}function fm(i){return(i&i-1)===0&&i!==0}function pm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function mm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gm(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+n)/2),d=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),x=o((n-t)/2);switch(s){case"XYX":i.set(a*d,c*u,c*f,a*h);break;case"YZY":i.set(c*f,a*d,c*u,a*h);break;case"ZXZ":i.set(c*u,c*f,a*d,a*h);break;case"XZX":i.set(a*d,c*x,c*p,a*h);break;case"YXY":i.set(c*p,a*d,c*x,a*h);break;case"ZYZ":i.set(c*x,c*p,a*d,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const fs={DEG2RAD:kr,RAD2DEG:Uo,generateUUID:wi,clamp:be,euclideanModulo:Ih,mapLinear:em,inverseLerp:nm,lerp:To,damp:im,pingpong:sm,smoothstep:rm,smootherstep:om,randInt:am,randFloat:lm,randFloatSpread:cm,seededRandom:hm,degToRad:dm,radToDeg:um,isPowerOfTwo:fm,ceilPowerOfTwo:pm,floorPowerOfTwo:mm,setQuaternionFromProperEuler:gm,normalize:$e,denormalize:fi};class ct{constructor(t=0,e=0){ct.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class _e{constructor(t,e,n,s,r,o,a,c,h){_e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h)}set(t,e,n,s,r,o,a,c,h){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],d=n[4],u=n[7],f=n[2],p=n[5],x=n[8],S=s[0],v=s[3],m=s[6],R=s[1],P=s[4],b=s[7],B=s[2],N=s[5],A=s[8];return r[0]=o*S+a*R+c*B,r[3]=o*v+a*P+c*N,r[6]=o*m+a*b+c*A,r[1]=h*S+d*R+u*B,r[4]=h*v+d*P+u*N,r[7]=h*m+d*b+u*A,r[2]=f*S+p*R+x*B,r[5]=f*v+p*P+x*N,r[8]=f*m+p*b+x*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],d=t[8];return e*o*d-e*a*h-n*r*d+n*a*c+s*r*h-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],d=t[8],u=d*o-a*h,f=a*c-d*r,p=h*r-o*c,x=e*u+n*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/x;return t[0]=u*S,t[1]=(s*h-d*n)*S,t[2]=(a*n-s*o)*S,t[3]=f*S,t[4]=(d*e-s*c)*S,t[5]=(s*r-a*e)*S,t[6]=p*S,t[7]=(n*c-h*e)*S,t[8]=(o*e-n*r)*S,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-s*h,s*c,-s*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Rl.makeScale(t,e)),this}rotate(t){return this.premultiply(Rl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Rl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Rl=new _e;function Cf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function No(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _m(){const i=No("canvas");return i.style.display="block",i}const Gd={};function Ya(i){i in Gd||(Gd[i]=!0,console.warn(i))}function vm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function xm(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Mm(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Vd=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wd=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ym(){const i={enabled:!0,workingColorSpace:Xr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Je&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Je&&(s.r=zr(s.r),s.g=zr(s.g),s.b=zr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ps?ja:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Xr]:{primaries:t,whitePoint:n,transfer:ja,toXYZ:Vd,fromXYZ:Wd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:Je,toXYZ:Vd,fromXYZ:Wd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}const Ve=ym();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let mr;class Sm{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{mr===void 0&&(mr=No("canvas")),mr.width=t.width,mr.height=t.height;const s=mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=mr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=No("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wi(e[n]/255)*255):e[n]=Wi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let bm=0;class Uh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=wi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Pl(s[o].image)):r.push(Pl(s[o]))}else r=Pl(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Pl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Sm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let wm=0;class kn extends $r{constructor(t=kn.DEFAULT_IMAGE,e=kn.DEFAULT_MAPPING,n=pi,s=pi,r=Tn,o=Ys,a=mi,c=qi,h=kn.DEFAULT_ANISOTROPY,d=ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=wi(),this.name="",this.source=new Uh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tr:t.x=t.x-Math.floor(t.x);break;case pi:t.x=t.x<0?0:1;break;case Bc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tr:t.y=t.y-Math.floor(t.y);break;case pi:t.y=t.y<0?0:1;break;case Bc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=mf;kn.DEFAULT_ANISOTROPY=1;class je{constructor(t=0,e=0,n=0,s=1){je.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,h=c[0],d=c[4],u=c[8],f=c[1],p=c[5],x=c[9],S=c[2],v=c[6],m=c[10];if(Math.abs(d-f)<.01&&Math.abs(u-S)<.01&&Math.abs(x-v)<.01){if(Math.abs(d+f)<.1&&Math.abs(u+S)<.1&&Math.abs(x+v)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const P=(h+1)/2,b=(p+1)/2,B=(m+1)/2,N=(d+f)/4,A=(u+S)/4,I=(x+v)/4;return P>b&&P>B?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=N/n,r=A/n):b>B?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=N/s,r=I/s):B<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(B),n=A/r,s=I/r),this.set(n,s,r,e),this}let R=Math.sqrt((v-x)*(v-x)+(u-S)*(u-S)+(f-d)*(f-d));return Math.abs(R)<.001&&(R=1),this.x=(v-x)/R,this.y=(u-S)/R,this.z=(f-d)/R,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this.w=be(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this.w=be(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Em extends $r{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new je(0,0,t,e),this.scissorTest=!1,this.viewport=new je(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new kn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Uh(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class nr extends Em{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Rf extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Tm extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_i,this.minFilter=_i,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Go{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],h=n[s+1],d=n[s+2],u=n[s+3];const f=r[o+0],p=r[o+1],x=r[o+2],S=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=d,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=x,t[e+3]=S;return}if(u!==S||c!==f||h!==p||d!==x){let v=1-a;const m=c*f+h*p+d*x+u*S,R=m>=0?1:-1,P=1-m*m;if(P>Number.EPSILON){const B=Math.sqrt(P),N=Math.atan2(B,m*R);v=Math.sin(v*N)/B,a=Math.sin(a*N)/B}const b=a*R;if(c=c*v+f*b,h=h*v+p*b,d=d*v+x*b,u=u*v+S*b,v===1-a){const B=1/Math.sqrt(c*c+h*h+d*d+u*u);c*=B,h*=B,d*=B,u*=B}}t[e]=c,t[e+1]=h,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],h=n[s+2],d=n[s+3],u=r[o],f=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+d*u+c*p-h*f,t[e+1]=c*x+d*f+h*u-a*p,t[e+2]=h*x+d*p+a*f-c*u,t[e+3]=d*x-a*u-c*f-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),d=a(s/2),u=a(r/2),f=c(n/2),p=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=f*d*u+h*p*x,this._y=h*p*u-f*d*x,this._z=h*d*x+f*p*u,this._w=h*d*u-f*p*x;break;case"YXZ":this._x=f*d*u+h*p*x,this._y=h*p*u-f*d*x,this._z=h*d*x-f*p*u,this._w=h*d*u+f*p*x;break;case"ZXY":this._x=f*d*u-h*p*x,this._y=h*p*u+f*d*x,this._z=h*d*x+f*p*u,this._w=h*d*u-f*p*x;break;case"ZYX":this._x=f*d*u-h*p*x,this._y=h*p*u+f*d*x,this._z=h*d*x-f*p*u,this._w=h*d*u+f*p*x;break;case"YZX":this._x=f*d*u+h*p*x,this._y=h*p*u+f*d*x,this._z=h*d*x-f*p*u,this._w=h*d*u-f*p*x;break;case"XZY":this._x=f*d*u-h*p*x,this._y=h*p*u-f*d*x,this._z=h*d*x+f*p*u,this._w=h*d*u+f*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],d=e[6],u=e[10],f=n+a+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-c)*p,this._y=(r-h)*p,this._z=(o-s)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(d-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+h)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(r-h)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+h)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(be(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,d=e._w;return this._x=n*d+o*a+s*h-r*c,this._y=s*d+o*c+r*a-n*h,this._z=r*d+o*h+n*c-s*a,this._w=o*d-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const h=Math.sqrt(c),d=Math.atan2(h,a),u=Math.sin((1-e)*d)/h,f=Math.sin(e*d)/h;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,n=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xd.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*s-a*n),d=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*h+o*u-a*d,this.y=n+c*d+a*h-r*u,this.z=s+c*u+r*d-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=be(this.x,t.x,e.x),this.y=be(this.y,t.y,e.y),this.z=be(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=be(this.x,t,e),this.y=be(this.y,t,e),this.z=be(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(be(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ll.copy(this).projectOnVector(t),this.sub(Ll)}reflect(t){return this.sub(Ll.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ll=new F,Xd=new Go;class Kr{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(oi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(oi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=oi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,oi):oi.fromBufferAttribute(r,o),oi.applyMatrix4(t.matrixWorld),this.expandByPoint(oi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),na.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(t.matrixWorld),this.union(na)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,oi),oi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(co),ia.subVectors(this.max,co),gr.subVectors(t.a,co),_r.subVectors(t.b,co),vr.subVectors(t.c,co),ss.subVectors(_r,gr),rs.subVectors(vr,_r),Ds.subVectors(gr,vr);let e=[0,-ss.z,ss.y,0,-rs.z,rs.y,0,-Ds.z,Ds.y,ss.z,0,-ss.x,rs.z,0,-rs.x,Ds.z,0,-Ds.x,-ss.y,ss.x,0,-rs.y,rs.x,0,-Ds.y,Ds.x,0];return!Dl(e,gr,_r,vr,ia)||(e=[1,0,0,0,1,0,0,0,1],!Dl(e,gr,_r,vr,ia))?!1:(sa.crossVectors(ss,rs),e=[sa.x,sa.y,sa.z],Dl(e,gr,_r,vr,ia))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,oi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(oi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Li=[new F,new F,new F,new F,new F,new F,new F,new F],oi=new F,na=new Kr,gr=new F,_r=new F,vr=new F,ss=new F,rs=new F,Ds=new F,co=new F,ia=new F,sa=new F,Is=new F;function Dl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Is.fromArray(i,r);const a=s.x*Math.abs(Is.x)+s.y*Math.abs(Is.y)+s.z*Math.abs(Is.z),c=t.dot(Is),h=e.dot(Is),d=n.dot(Is);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>a)return!1}return!0}const Am=new Kr,ho=new F,Il=new F;class Vo{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Am.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ho.subVectors(t,this.center);const e=ho.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ho,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Il.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ho.copy(t.center).add(Il)),this.expandByPoint(ho.copy(t.center).sub(Il))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Di=new F,Ul=new F,ra=new F,os=new F,Nl=new F,oa=new F,Fl=new F;class hl{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ul.copy(t).add(e).multiplyScalar(.5),ra.copy(e).sub(t).normalize(),os.copy(this.origin).sub(Ul);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ra),a=os.dot(this.direction),c=-os.dot(ra),h=os.lengthSq(),d=Math.abs(1-o*o);let u,f,p,x;if(d>0)if(u=o*c-a,f=o*a-c,x=r*d,u>=0)if(f>=-x)if(f<=x){const S=1/d;u*=S,f*=S,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+h}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+h;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+h;else f<=-x?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+h):f<=x?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+h):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+h);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ul).addScaledVector(ra,f),p}intersectSphere(t,e){Di.subVectors(t.center,this.origin);const n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const h=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),d>=0?(r=(t.min.y-f.y)*d,o=(t.max.y-f.y)*d):(r=(t.max.y-f.y)*d,o=(t.min.y-f.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,n,s,r){Nl.subVectors(e,t),oa.subVectors(n,t),Fl.crossVectors(Nl,oa);let o=this.direction.dot(Fl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;os.subVectors(this.origin,t);const c=a*this.direction.dot(oa.crossVectors(os,oa));if(c<0)return null;const h=a*this.direction.dot(Nl.cross(os));if(h<0||c+h>o)return null;const d=-a*os.dot(Fl);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Qe{constructor(t,e,n,s,r,o,a,c,h,d,u,f,p,x,S,v){Qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,h,d,u,f,p,x,S,v)}set(t,e,n,s,r,o,a,c,h,d,u,f,p,x,S,v){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=h,m[6]=d,m[10]=u,m[14]=f,m[3]=p,m[7]=x,m[11]=S,m[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),o=1/xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=o*d,p=o*u,x=a*d,S=a*u;e[0]=c*d,e[4]=-c*u,e[8]=h,e[1]=p+x*h,e[5]=f-S*h,e[9]=-a*c,e[2]=S-f*h,e[6]=x+p*h,e[10]=o*c}else if(t.order==="YXZ"){const f=c*d,p=c*u,x=h*d,S=h*u;e[0]=f+S*a,e[4]=x*a-p,e[8]=o*h,e[1]=o*u,e[5]=o*d,e[9]=-a,e[2]=p*a-x,e[6]=S+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*d,p=c*u,x=h*d,S=h*u;e[0]=f-S*a,e[4]=-o*u,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*d,e[9]=S-f*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*d,p=o*u,x=a*d,S=a*u;e[0]=c*d,e[4]=x*h-p,e[8]=f*h+S,e[1]=c*u,e[5]=S*h+f,e[9]=p*h-x,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,p=o*h,x=a*c,S=a*h;e[0]=c*d,e[4]=S-f*u,e[8]=x*u+p,e[1]=u,e[5]=o*d,e[9]=-a*d,e[2]=-h*d,e[6]=p*u+x,e[10]=f-S*u}else if(t.order==="XZY"){const f=o*c,p=o*h,x=a*c,S=a*h;e[0]=c*d,e[4]=-u,e[8]=h*d,e[1]=f*u+S,e[5]=o*d,e[9]=p*u-x,e[2]=x*u-p,e[6]=a*d,e[10]=S*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cm,t,Rm)}lookAt(t,e,n){const s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),as.crossVectors(n,qn),as.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),as.crossVectors(n,qn)),as.normalize(),aa.crossVectors(qn,as),s[0]=as.x,s[4]=aa.x,s[8]=qn.x,s[1]=as.y,s[5]=aa.y,s[9]=qn.y,s[2]=as.z,s[6]=aa.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],d=n[1],u=n[5],f=n[9],p=n[13],x=n[2],S=n[6],v=n[10],m=n[14],R=n[3],P=n[7],b=n[11],B=n[15],N=s[0],A=s[4],I=s[8],T=s[12],w=s[1],z=s[5],et=s[9],tt=s[13],ht=s[2],ft=s[6],dt=s[10],_t=s[14],at=s[3],Pt=s[7],Ht=s[11],Yt=s[15];return r[0]=o*N+a*w+c*ht+h*at,r[4]=o*A+a*z+c*ft+h*Pt,r[8]=o*I+a*et+c*dt+h*Ht,r[12]=o*T+a*tt+c*_t+h*Yt,r[1]=d*N+u*w+f*ht+p*at,r[5]=d*A+u*z+f*ft+p*Pt,r[9]=d*I+u*et+f*dt+p*Ht,r[13]=d*T+u*tt+f*_t+p*Yt,r[2]=x*N+S*w+v*ht+m*at,r[6]=x*A+S*z+v*ft+m*Pt,r[10]=x*I+S*et+v*dt+m*Ht,r[14]=x*T+S*tt+v*_t+m*Yt,r[3]=R*N+P*w+b*ht+B*at,r[7]=R*A+P*z+b*ft+B*Pt,r[11]=R*I+P*et+b*dt+B*Ht,r[15]=R*T+P*tt+b*_t+B*Yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],d=t[2],u=t[6],f=t[10],p=t[14],x=t[3],S=t[7],v=t[11],m=t[15];return x*(+r*c*u-s*h*u-r*a*f+n*h*f+s*a*p-n*c*p)+S*(+e*c*p-e*h*f+r*o*f-s*o*p+s*h*d-r*c*d)+v*(+e*h*u-e*a*p-r*o*u+n*o*p+r*a*d-n*h*d)+m*(-s*a*d-e*c*u+e*a*f+s*o*u-n*o*f+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],d=t[8],u=t[9],f=t[10],p=t[11],x=t[12],S=t[13],v=t[14],m=t[15],R=u*v*h-S*f*h+S*c*p-a*v*p-u*c*m+a*f*m,P=x*f*h-d*v*h-x*c*p+o*v*p+d*c*m-o*f*m,b=d*S*h-x*u*h+x*a*p-o*S*p-d*a*m+o*u*m,B=x*u*c-d*S*c-x*a*f+o*S*f+d*a*v-o*u*v,N=e*R+n*P+s*b+r*B;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/N;return t[0]=R*A,t[1]=(S*f*r-u*v*r-S*s*p+n*v*p+u*s*m-n*f*m)*A,t[2]=(a*v*r-S*c*r+S*s*h-n*v*h-a*s*m+n*c*m)*A,t[3]=(u*c*r-a*f*r-u*s*h+n*f*h+a*s*p-n*c*p)*A,t[4]=P*A,t[5]=(d*v*r-x*f*r+x*s*p-e*v*p-d*s*m+e*f*m)*A,t[6]=(x*c*r-o*v*r-x*s*h+e*v*h+o*s*m-e*c*m)*A,t[7]=(o*f*r-d*c*r+d*s*h-e*f*h-o*s*p+e*c*p)*A,t[8]=b*A,t[9]=(x*u*r-d*S*r-x*n*p+e*S*p+d*n*m-e*u*m)*A,t[10]=(o*S*r-x*a*r+x*n*h-e*S*h-o*n*m+e*a*m)*A,t[11]=(d*a*r-o*u*r-d*n*h+e*u*h+o*n*p-e*a*p)*A,t[12]=B*A,t[13]=(d*S*s-x*u*s+x*n*f-e*S*f-d*n*v+e*u*v)*A,t[14]=(x*a*s-o*S*s-x*n*c+e*S*c+o*n*v-e*a*v)*A,t[15]=(o*u*s-d*a*s+d*n*c-e*u*c-o*n*f+e*a*f)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,h=r*o,d=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,d*a+n,d*c-s*o,0,h*c-s*a,d*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,d=o+o,u=a+a,f=r*h,p=r*d,x=r*u,S=o*d,v=o*u,m=a*u,R=c*h,P=c*d,b=c*u,B=n.x,N=n.y,A=n.z;return s[0]=(1-(S+m))*B,s[1]=(p+b)*B,s[2]=(x-P)*B,s[3]=0,s[4]=(p-b)*N,s[5]=(1-(f+m))*N,s[6]=(v+R)*N,s[7]=0,s[8]=(x+P)*A,s[9]=(v-R)*A,s[10]=(1-(f+S))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=xr.set(s[0],s[1],s[2]).length();const o=xr.set(s[4],s[5],s[6]).length(),a=xr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ai.copy(this);const h=1/r,d=1/o,u=1/a;return ai.elements[0]*=h,ai.elements[1]*=h,ai.elements[2]*=h,ai.elements[4]*=d,ai.elements[5]*=d,ai.elements[6]*=d,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,e.setFromRotationMatrix(ai),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Gi){const c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let p,x;if(a===Gi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Qa)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Gi){const c=this.elements,h=1/(e-t),d=1/(n-s),u=1/(o-r),f=(e+t)*h,p=(n+s)*d;let x,S;if(a===Gi)x=(o+r)*u,S=-2*u;else if(a===Qa)x=r*u,S=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=S,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const xr=new F,ai=new Qe,Cm=new F(0,0,0),Rm=new F(1,1,1),as=new F,aa=new F,qn=new F,qd=new Qe,Yd=new Go;class Ti{constructor(t=0,e=0,n=0,s=Ti.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],d=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(be(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-be(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(be(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return qd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Yd.setFromEuler(this),this.setFromQuaternion(Yd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ti.DEFAULT_ORDER="XYZ";class Nh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Pm=0;const Zd=new F,Mr=new Go,Ii=new Qe,la=new F,uo=new F,Lm=new F,Dm=new Go,$d=new F(1,0,0),Kd=new F(0,1,0),Jd=new F(0,0,1),jd={type:"added"},Im={type:"removed"},yr={type:"childadded",child:null},Ol={type:"childremoved",child:null};class _n extends $r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_n.DEFAULT_UP.clone();const t=new F,e=new Ti,n=new Go,s=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new _e}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=_n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.premultiply(Mr),this}rotateX(t){return this.rotateOnAxis($d,t)}rotateY(t){return this.rotateOnAxis(Kd,t)}rotateZ(t){return this.rotateOnAxis(Jd,t)}translateOnAxis(t,e){return Zd.copy(t).applyQuaternion(this.quaternion),this.position.add(Zd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($d,t)}translateY(t){return this.translateOnAxis(Kd,t)}translateZ(t){return this.translateOnAxis(Jd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?la.copy(t):la.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(uo,la,this.up):Ii.lookAt(la,uo,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(Ii),this.quaternion.premultiply(Mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(jd),yr.child=t,this.dispatchEvent(yr),yr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Im),Ol.child=t,this.dispatchEvent(Ol),Ol.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(jd),yr.child=t,this.dispatchEvent(yr),yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,t,Lm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,Dm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){const u=c[h];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),h=o(t.textures),d=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){const c=[];for(const h in a){const d=a[h];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}_n.DEFAULT_UP=new F(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const li=new F,Ui=new F,kl=new F,Ni=new F,Sr=new F,br=new F,Qd=new F,zl=new F,Bl=new F,Hl=new F,Gl=new je,Vl=new je,Wl=new je;class $n{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),Ui.subVectors(n,e),kl.subVectors(t,e);const o=li.dot(li),a=li.dot(Ui),c=li.dot(kl),h=Ui.dot(Ui),d=Ui.dot(kl),u=o*h-a*a;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(h*c-a*d)*f,x=(o*d-a*c)*f;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ni.x),c.addScaledVector(o,Ni.y),c.addScaledVector(a,Ni.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Gl.setScalar(0),Vl.setScalar(0),Wl.setScalar(0),Gl.fromBufferAttribute(t,e),Vl.fromBufferAttribute(t,n),Wl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Gl,r.x),o.addScaledVector(Vl,r.y),o.addScaledVector(Wl,r.z),o}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),Ui.subVectors(t,e),li.cross(Ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),li.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return $n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return $n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return $n.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return $n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return $n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Sr.subVectors(s,n),br.subVectors(r,n),zl.subVectors(t,n);const c=Sr.dot(zl),h=br.dot(zl);if(c<=0&&h<=0)return e.copy(n);Bl.subVectors(t,s);const d=Sr.dot(Bl),u=br.dot(Bl);if(d>=0&&u<=d)return e.copy(s);const f=c*u-d*h;if(f<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(Sr,o);Hl.subVectors(t,r);const p=Sr.dot(Hl),x=br.dot(Hl);if(x>=0&&p<=x)return e.copy(r);const S=p*h-c*x;if(S<=0&&h>=0&&x<=0)return a=h/(h-x),e.copy(n).addScaledVector(br,a);const v=d*x-p*u;if(v<=0&&u-d>=0&&p-x>=0)return Qd.subVectors(r,s),a=(u-d)/(u-d+(p-x)),e.copy(s).addScaledVector(Qd,a);const m=1/(v+S+f);return o=S*m,a=f*m,e.copy(n).addScaledVector(Sr,o).addScaledVector(br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},ca={h:0,s:0,l:0};function Xl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ve.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ve.workingColorSpace){if(t=Ih(t,1),e=be(e,0,1),n=be(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Xl(o,r,t+1/3),this.g=Xl(o,r,t),this.b=Xl(o,r,t-1/3)}return Ve.toWorkingColorSpace(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){const n=Pf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=zr(t.r),this.g=zr(t.g),this.b=zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return Ve.fromWorkingColorSpace(Nn.copy(this),t),Math.round(be(Nn.r*255,0,255))*65536+Math.round(be(Nn.g*255,0,255))*256+Math.round(be(Nn.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ve.workingColorSpace){Ve.fromWorkingColorSpace(Nn.copy(this),e);const n=Nn.r,s=Nn.g,r=Nn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,h;const d=(a+o)/2;if(a===o)c=0,h=0;else{const u=o-a;switch(h=d<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=h,t.l=d,t}getRGB(t,e=Ve.workingColorSpace){return Ve.fromWorkingColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=tn){Ve.fromWorkingColorSpace(Nn.copy(this),t);const e=Nn.r,n=Nn.g,s=Nn.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ls),this.setHSL(ls.h+t,ls.s+e,ls.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ls),t.getHSL(ca);const n=To(ls.h,ca.h,e),s=To(ls.s,ca.s,e),r=To(ls.l,ca.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new Kt;Kt.NAMES=Pf;let Um=0;class Es extends $r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=wi(),this.name="",this.type="Material",this.blending=Or,this.side=ys,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Pc,this.blendEquation=Hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pr,this.stencilZFail=pr,this.stencilZPass=pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Or&&(n.blending=this.blending),this.side!==ys&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rc&&(n.blendSrc=this.blendSrc),this.blendDst!==Pc&&(n.blendDst=this.blendDst),this.blendEquation!==Hs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zd&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==pr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==pr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==pr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ke extends Es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=ff,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const gn=new F,ha=new ct;let Nm=0;class Xn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fh,this.updateRanges=[],this.gpuType=Hi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ha.fromBufferAttribute(this,e),ha.applyMatrix3(t),this.setXY(e,ha.x,ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fi(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fi(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fi(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==fh&&(t.usage=this.usage),t}}class Lf extends Xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Df extends Xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ie extends Xn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Fm=0;const ti=new Qe,ql=new _n,wr=new F,Yn=new Kr,fo=new Kr,En=new F;class hn extends $r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cf(t)?Df:Lf)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new _e().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return ql.lookAt(t),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ie(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];fo.setFromBufferAttribute(a),this.morphTargetsRelative?(En.addVectors(Yn.min,fo.min),Yn.expandByPoint(En),En.addVectors(Yn.max,fo.max),Yn.expandByPoint(En)):(Yn.expandByPoint(fo.min),Yn.expandByPoint(fo.max))}Yn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)En.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(En));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let h=0,d=a.count;h<d;h++)En.fromBufferAttribute(a,h),c&&(wr.fromBufferAttribute(t,h),En.add(wr)),s=Math.max(s,n.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new F,c[I]=new F;const h=new F,d=new F,u=new F,f=new ct,p=new ct,x=new ct,S=new F,v=new F;function m(I,T,w){h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,T),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,T),x.fromBufferAttribute(r,w),d.sub(h),u.sub(h),p.sub(f),x.sub(f);const z=1/(p.x*x.y-x.x*p.y);isFinite(z)&&(S.copy(d).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(z),v.copy(u).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(z),a[I].add(S),a[T].add(S),a[w].add(S),c[I].add(v),c[T].add(v),c[w].add(v))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let I=0,T=R.length;I<T;++I){const w=R[I],z=w.start,et=w.count;for(let tt=z,ht=z+et;tt<ht;tt+=3)m(t.getX(tt+0),t.getX(tt+1),t.getX(tt+2))}const P=new F,b=new F,B=new F,N=new F;function A(I){B.fromBufferAttribute(s,I),N.copy(B);const T=a[I];P.copy(T),P.sub(B.multiplyScalar(B.dot(T))).normalize(),b.crossVectors(N,T);const z=b.dot(c[I])<0?-1:1;o.setXYZW(I,P.x,P.y,P.z,z)}for(let I=0,T=R.length;I<T;++I){const w=R[I],z=w.start,et=w.count;for(let tt=z,ht=z+et;tt<ht;tt+=3)A(t.getX(tt+0)),A(t.getX(tt+1)),A(t.getX(tt+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new F,r=new F,o=new F,a=new F,c=new F,h=new F,d=new F,u=new F;if(t)for(let f=0,p=t.count;f<p;f+=3){const x=t.getX(f+0),S=t.getX(f+1),v=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,S),o.fromBufferAttribute(e,v),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,v),a.add(d),c.add(d),h.add(d),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)En.fromBufferAttribute(t,e),En.normalize(),t.setXYZ(e,En.x,En.y,En.z)}toNonIndexed(){function t(a,c){const h=a.array,d=a.itemSize,u=a.normalized,f=new h.constructor(c.length*d);let p=0,x=0;for(let S=0,v=c.length;S<v;S++){a.isInterleavedBufferAttribute?p=c[S]*a.data.stride+a.offset:p=c[S]*d;for(let m=0;m<d;m++)f[x++]=h[p++]}return new Xn(f,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new hn,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],h=t(c,n);e.setAttribute(a,h)}const r=this.morphAttributes;for(const a in r){const c=[],h=r[a];for(let d=0,u=h.length;d<u;d++){const f=h[d],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const h=n[c];t.data.attributes[c]=h.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],d=[];for(let u=0,f=h.length;u<f;u++){const p=h[u];d.push(p.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const h in s){const d=s[h];this.setAttribute(h,d.clone(e))}const r=t.morphAttributes;for(const h in r){const d=[],u=r[h];for(let f=0,p=u.length;f<p;f++)d.push(u[f].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let h=0,d=o.length;h<d;h++){const u=o[h];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const tu=new Qe,Us=new hl,da=new Vo,eu=new F,ua=new F,fa=new F,pa=new F,Yl=new F,ma=new F,nu=new F,ga=new F;class pt extends _n{constructor(t=new hn,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){ma.set(0,0,0);for(let c=0,h=r.length;c<h;c++){const d=a[c],u=r[c];d!==0&&(Yl.fromBufferAttribute(u,t),o?ma.addScaledVector(Yl,d):ma.addScaledVector(Yl.sub(e),d))}e.add(ma)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(r),Us.copy(t.ray).recast(t.near),!(da.containsPoint(Us.origin)===!1&&(Us.intersectSphere(da,eu)===null||Us.origin.distanceToSquared(eu)>(t.far-t.near)**2))&&(tu.copy(r).invert(),Us.copy(t.ray).applyMatrix4(tu),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,S=f.length;x<S;x++){const v=f[x],m=o[v.materialIndex],R=Math.max(v.start,p.start),P=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let b=R,B=P;b<B;b+=3){const N=a.getX(b),A=a.getX(b+1),I=a.getX(b+2);s=_a(this,m,t,n,h,d,u,N,A,I),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{const x=Math.max(0,p.start),S=Math.min(a.count,p.start+p.count);for(let v=x,m=S;v<m;v+=3){const R=a.getX(v),P=a.getX(v+1),b=a.getX(v+2);s=_a(this,o,t,n,h,d,u,R,P,b),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,S=f.length;x<S;x++){const v=f[x],m=o[v.materialIndex],R=Math.max(v.start,p.start),P=Math.min(c.count,Math.min(v.start+v.count,p.start+p.count));for(let b=R,B=P;b<B;b+=3){const N=b,A=b+1,I=b+2;s=_a(this,m,t,n,h,d,u,N,A,I),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{const x=Math.max(0,p.start),S=Math.min(c.count,p.start+p.count);for(let v=x,m=S;v<m;v+=3){const R=v,P=v+1,b=v+2;s=_a(this,o,t,n,h,d,u,R,P,b),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}}function Om(i,t,e,n,s,r,o,a){let c;if(t.side===Vn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ys,a),c===null)return null;ga.copy(a),ga.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(ga);return h<e.near||h>e.far?null:{distance:h,point:ga.clone(),object:i}}function _a(i,t,e,n,s,r,o,a,c,h){i.getVertexPosition(a,ua),i.getVertexPosition(c,fa),i.getVertexPosition(h,pa);const d=Om(i,t,e,n,ua,fa,pa,nu);if(d){const u=new F;$n.getBarycoord(nu,ua,fa,pa,u),s&&(d.uv=$n.getInterpolatedAttribute(s,a,c,h,u,new ct)),r&&(d.uv1=$n.getInterpolatedAttribute(r,a,c,h,u,new ct)),o&&(d.normal=$n.getInterpolatedAttribute(o,a,c,h,u,new F),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const f={a,b:c,c:h,normal:new F,materialIndex:0};$n.getNormal(ua,fa,pa,f.normal),d.face=f,d.barycoord=u}return d}class sr extends hn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],h=[],d=[],u=[];let f=0,p=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ie(h,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(u,2));function x(S,v,m,R,P,b,B,N,A,I,T){const w=b/A,z=B/I,et=b/2,tt=B/2,ht=N/2,ft=A+1,dt=I+1;let _t=0,at=0;const Pt=new F;for(let Ht=0;Ht<dt;Ht++){const Yt=Ht*z-tt;for(let Lt=0;Lt<ft;Lt++){const Qt=Lt*w-et;Pt[S]=Qt*R,Pt[v]=Yt*P,Pt[m]=ht,h.push(Pt.x,Pt.y,Pt.z),Pt[S]=0,Pt[v]=0,Pt[m]=N>0?1:-1,d.push(Pt.x,Pt.y,Pt.z),u.push(Lt/A),u.push(1-Ht/I),_t+=1}}for(let Ht=0;Ht<I;Ht++)for(let Yt=0;Yt<A;Yt++){const Lt=f+Yt+ft*Ht,Qt=f+Yt+ft*(Ht+1),j=f+(Yt+1)+ft*(Ht+1),wt=f+(Yt+1)+ft*Ht;c.push(Lt,Qt,wt),c.push(Qt,j,wt),at+=6}a.addGroup(p,at,T),p+=at,f+=_t}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sr(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function qr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Hn(i){const t={};for(let e=0;e<i.length;e++){const n=qr(i[e]);for(const s in n)t[s]=n[s]}return t}function km(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function If(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ve.workingColorSpace}const zm={clone:qr,merge:Hn};var Bm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ss extends Es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bm,this.fragmentShader=Hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qr(t.uniforms),this.uniformsGroups=km(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Uf extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=Gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const cs=new F,iu=new ct,su=new ct;class Zn extends Uf{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Uo*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cs.x,cs.y).multiplyScalar(-t/cs.z),cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cs.x,cs.y).multiplyScalar(-t/cs.z)}getViewSize(t,e){return this.getViewBounds(t,iu,su),e.subVectors(su,iu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(kr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Er=-90,Tr=1;class Gm extends _n{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Zn(Er,Tr,t,e);s.layers=this.layers,this.add(s);const r=new Zn(Er,Tr,t,e);r.layers=this.layers,this.add(r);const o=new Zn(Er,Tr,t,e);o.layers=this.layers,this.add(o);const a=new Zn(Er,Tr,t,e);a.layers=this.layers,this.add(a);const c=new Zn(Er,Tr,t,e);c.layers=this.layers,this.add(c);const h=new Zn(Er,Tr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const h of e)this.remove(h);if(t===Gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Qa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,h,d]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const S=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=S,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(u,f,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Nf extends kn{constructor(t=[],e=Vr,n,s,r,o,a,c,h,d){super(t,e,n,s,r,o,a,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Vm extends nr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Nf(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sr(5,5,5),r=new Ss({name:"CubemapFromEquirect",uniforms:qr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vn,blending:vs});r.uniforms.tEquirect.value=e;const o=new pt(s,r),a=e.minFilter;return e.minFilter===Ys&&(e.minFilter=Tn),new Gm(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class ne extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Wm={type:"move"};class Zl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(const S of t.hand.values()){const v=e.getJointPose(S,n),m=this._getHandJoint(h,S);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}const d=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=d.position.distanceTo(u.position),p=.02,x=.005;h.inputState.pinching&&f>p+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=p-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wm)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Fh{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new Fh(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Xm extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentIntensity=1,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class qm{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fh,this.updateRanges=[],this.version=0,this.uuid=wi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Bn=new F;class tl{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyMatrix4(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.applyNormalMatrix(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Bn.fromBufferAttribute(this,e),Bn.transformDirection(t),this.setXYZ(e,Bn.x,Bn.y,Bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=fi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new tl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Oh extends Es{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ar;const po=new F,Cr=new F,Rr=new F,Pr=new ct,mo=new ct,Ff=new Qe,va=new F,go=new F,xa=new F,ru=new ct,$l=new ct,ou=new ct;class dl extends _n{constructor(t=new Oh){if(super(),this.isSprite=!0,this.type="Sprite",Ar===void 0){Ar=new hn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qm(e,5);Ar.setIndex([0,1,2,0,2,3]),Ar.setAttribute("position",new tl(n,3,0,!1)),Ar.setAttribute("uv",new tl(n,2,3,!1))}this.geometry=Ar,this.material=t,this.center=new ct(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cr.setFromMatrixScale(this.matrixWorld),Ff.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Rr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cr.multiplyScalar(-Rr.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Ma(va.set(-.5,-.5,0),Rr,o,Cr,s,r),Ma(go.set(.5,-.5,0),Rr,o,Cr,s,r),Ma(xa.set(.5,.5,0),Rr,o,Cr,s,r),ru.set(0,0),$l.set(1,0),ou.set(1,1);let a=t.ray.intersectTriangle(va,go,xa,!1,po);if(a===null&&(Ma(go.set(-.5,.5,0),Rr,o,Cr,s,r),$l.set(0,1),a=t.ray.intersectTriangle(va,xa,go,!1,po),a===null))return;const c=t.ray.origin.distanceTo(po);c<t.near||c>t.far||e.push({distance:c,point:po.clone(),uv:$n.getInterpolation(po,va,go,xa,ru,$l,ou,new ct),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ma(i,t,e,n,s,r){Pr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(mo.x=r*Pr.x-s*Pr.y,mo.y=s*Pr.x+r*Pr.y):mo.copy(Pr),i.copy(t),i.x+=mo.x,i.y+=mo.y,i.applyMatrix4(Ff)}const Kl=new F,Ym=new F,Zm=new _e;class zs{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Kl.subVectors(n,e).cross(Ym.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Kl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Zm.getNormalMatrix(t),s=this.coplanarPoint(Kl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ns=new Vo,ya=new F;class kh{constructor(t=new zs,e=new zs,n=new zs,s=new zs,r=new zs,o=new zs){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gi){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],p=s[8],x=s[9],S=s[10],v=s[11],m=s[12],R=s[13],P=s[14],b=s[15];if(n[0].setComponents(c-r,f-h,v-p,b-m).normalize(),n[1].setComponents(c+r,f+h,v+p,b+m).normalize(),n[2].setComponents(c+o,f+d,v+x,b+R).normalize(),n[3].setComponents(c-o,f-d,v-x,b-R).normalize(),n[4].setComponents(c-a,f-u,v-S,b-P).normalize(),e===Gi)n[5].setComponents(c+a,f+u,v+S,b+P).normalize();else if(e===Qa)n[5].setComponents(a,u,S,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ns)}intersectsSprite(t){return Ns.center.set(0,0,0),Ns.radius=.7071067811865476,Ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ns)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ya.x=s.normal.x>0?t.max.x:t.min.x,ya.y=s.normal.y>0?t.max.y:t.min.y,ya.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ya)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zh extends Es{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const el=new F,nl=new F,au=new Qe,_o=new hl,Sa=new Vo,Jl=new F,lu=new F;class Of extends _n{constructor(t=new hn,e=new zh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)el.fromBufferAttribute(e,s-1),nl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=el.distanceTo(nl);t.setAttribute("lineDistance",new Ie(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,t.ray.intersectsSphere(Sa)===!1)return;au.copy(s).invert(),_o.copy(t.ray).applyMatrix4(au);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=this.isLineSegments?2:1,d=n.index,f=n.attributes.position;if(d!==null){const p=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let S=p,v=x-1;S<v;S+=h){const m=d.getX(S),R=d.getX(S+1),P=ba(this,t,_o,c,m,R,S);P&&e.push(P)}if(this.isLineLoop){const S=d.getX(x-1),v=d.getX(p),m=ba(this,t,_o,c,S,v,x-1);m&&e.push(m)}}else{const p=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let S=p,v=x-1;S<v;S+=h){const m=ba(this,t,_o,c,S,S+1,S);m&&e.push(m)}if(this.isLineLoop){const S=ba(this,t,_o,c,x-1,p,x-1);S&&e.push(S)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ba(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(el.fromBufferAttribute(a,s),nl.fromBufferAttribute(a,r),e.distanceSqToSegment(el,nl,Jl,lu)>n)return;Jl.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(Jl);if(!(h<t.near||h>t.far))return{distance:h,point:lu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const cu=new F,hu=new F;class kf extends Of{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)cu.fromBufferAttribute(e,s),hu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+cu.distanceTo(hu);t.setAttribute("lineDistance",new Ie(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $m extends Of{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class il extends Es{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const du=new Qe,ph=new hl,wa=new Vo,Ea=new F;class mh extends _n{constructor(t=new hn,e=new il){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,t.ray.intersectsSphere(wa)===!1)return;du.copy(s).invert(),ph.copy(t.ray).applyMatrix4(du);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,S=p;x<S;x++){const v=h.getX(x);Ea.fromBufferAttribute(u,v),uu(Ea,v,c,s,t,e,this)}}else{const f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,S=p;x<S;x++)Ea.fromBufferAttribute(u,x),uu(Ea,x,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function uu(i,t,e,n,s,r,o){const a=ph.distanceSqToPoint(i);if(a<e){const c=new F;ph.closestPointToPoint(i,c),c.applyMatrix4(n);const h=s.ray.origin.distanceTo(c);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Zs extends kn{constructor(t,e,n,s,r,o,a,c,h){super(t,e,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zf extends kn{constructor(t,e,n=er,s,r,o,a=_i,c=_i,h,d=Do){if(d!==Do&&d!==Io)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,o,a,c,d,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Uh(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ai{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const d=n[s],f=n[s+1]-d,p=(o-d)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ct:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new F,s=[],r=[],o=[],a=new F,c=new Qe;for(let p=0;p<=t;p++){const x=p/t;s[p]=this.getTangentAt(x,new F)}r[0]=new F,o[0]=new F;let h=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);d<=h&&(h=d,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),f<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(be(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(be(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Bh extends Ai{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ct){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=h-this.aY;c=f*d-p*u+this.aX,h=f*u+p*d+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Km extends Bh{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Hh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){s(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,d,u){let f=(o-r)/h-(a-r)/(h+d)+(a-o)/d,p=(a-o)/d-(c-o)/(d+u)+(c-a)/u;f*=d,p*=d,s(o,a,f,p)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Ta=new F,jl=new Hh,Ql=new Hh,tc=new Hh;class Jm extends Ai{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new F){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,d;this.closed||a>0?h=s[(a-1)%r]:(Ta.subVectors(s[0],s[1]).add(s[0]),h=Ta);const u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(Ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Ta),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let x=Math.pow(h.distanceToSquared(u),p),S=Math.pow(u.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(d),p);S<1e-4&&(S=1),x<1e-4&&(x=S),v<1e-4&&(v=S),jl.initNonuniformCatmullRom(h.x,u.x,f.x,d.x,x,S,v),Ql.initNonuniformCatmullRom(h.y,u.y,f.y,d.y,x,S,v),tc.initNonuniformCatmullRom(h.z,u.z,f.z,d.z,x,S,v)}else this.curveType==="catmullrom"&&(jl.initCatmullRom(h.x,u.x,f.x,d.x,this.tension),Ql.initCatmullRom(h.y,u.y,f.y,d.y,this.tension),tc.initCatmullRom(h.z,u.z,f.z,d.z,this.tension));return n.set(jl.calc(c),Ql.calc(c),tc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new F().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function fu(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function jm(i,t){const e=1-i;return e*e*t}function Qm(i,t){return 2*(1-i)*i*t}function tg(i,t){return i*i*t}function Ao(i,t,e,n){return jm(i,t)+Qm(i,e)+tg(i,n)}function eg(i,t){const e=1-i;return e*e*e*t}function ng(i,t){const e=1-i;return 3*e*e*i*t}function ig(i,t){return 3*(1-i)*i*i*t}function sg(i,t){return i*i*i*t}function Co(i,t,e,n,s){return eg(i,t)+ng(i,e)+ig(i,n)+sg(i,s)}class Bf extends Ai{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Co(t,s.x,r.x,o.x,a.x),Co(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class rg extends Ai{constructor(t=new F,e=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new F){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Co(t,s.x,r.x,o.x,a.x),Co(t,s.y,r.y,o.y,a.y),Co(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Hf extends Ai{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class og extends Ai{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gf extends Ai{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ao(t,s.x,r.x,o.x),Ao(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ag extends Ai{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Ao(t,s.x,r.x,o.x),Ao(t,s.y,r.y,o.y),Ao(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vf extends Ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],h=s[o],d=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(fu(a,c.x,h.x,d.x,u.x),fu(a,c.y,h.y,d.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ct().fromArray(s))}return this}}var gh=Object.freeze({__proto__:null,ArcCurve:Km,CatmullRomCurve3:Jm,CubicBezierCurve:Bf,CubicBezierCurve3:rg,EllipseCurve:Bh,LineCurve:Hf,LineCurve3:og,QuadraticBezierCurve:Gf,QuadraticBezierCurve3:ag,SplineCurve:Vf});class lg extends Ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gh[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){const d=c[h];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new gh[s.type]().fromJSON(s))}return this}}class _h extends lg{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Hf(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Gf(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Bf(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Vf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+h,e+d,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const h=new Bh(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Gs extends hn{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=be(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],h=[],d=1/e,u=new F,f=new ct,p=new F,x=new F,S=new F;let v=0,m=0;for(let R=0;R<=t.length-1;R++)switch(R){case 0:v=t[R+1].x-t[R].x,m=t[R+1].y-t[R].y,p.x=m*1,p.y=-v,p.z=m*0,S.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(S.x,S.y,S.z);break;default:v=t[R+1].x-t[R].x,m=t[R+1].y-t[R].y,p.x=m*1,p.y=-v,p.z=m*0,x.copy(p),p.x+=S.x,p.y+=S.y,p.z+=S.z,p.normalize(),c.push(p.x,p.y,p.z),S.copy(x)}for(let R=0;R<=e;R++){const P=n+R*d*s,b=Math.sin(P),B=Math.cos(P);for(let N=0;N<=t.length-1;N++){u.x=t[N].x*b,u.y=t[N].y,u.z=t[N].x*B,o.push(u.x,u.y,u.z),f.x=R/e,f.y=N/(t.length-1),a.push(f.x,f.y);const A=c[3*N+0]*b,I=c[3*N+1],T=c[3*N+0]*B;h.push(A,I,T)}}for(let R=0;R<e;R++)for(let P=0;P<t.length-1;P++){const b=P+R*t.length,B=b,N=b+t.length,A=b+t.length+1,I=b+1;r.push(B,N,I),r.push(A,I,N)}this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("uv",new Ie(a,2)),this.setAttribute("normal",new Ie(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gs(t.points,t.segments,t.phiStart,t.phiLength)}}class sl extends hn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],h=new F,d=new ct;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const p=n+u/e*s;h.x=t*Math.cos(p),h.y=t*Math.sin(p),o.push(h.x,h.y,h.z),a.push(0,0,1),d.x=(o[f]/t+1)/2,d.y=(o[f+1]/t+1)/2,c.push(d.x,d.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(a,3)),this.setAttribute("uv",new Ie(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sl(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Dn extends hn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const h=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],f=[],p=[];let x=0;const S=[],v=n/2;let m=0;R(),o===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(d),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(f,3)),this.setAttribute("uv",new Ie(p,2));function R(){const b=new F,B=new F;let N=0;const A=(e-t)/n;for(let I=0;I<=r;I++){const T=[],w=I/r,z=w*(e-t)+t;for(let et=0;et<=s;et++){const tt=et/s,ht=tt*c+a,ft=Math.sin(ht),dt=Math.cos(ht);B.x=z*ft,B.y=-w*n+v,B.z=z*dt,u.push(B.x,B.y,B.z),b.set(ft,A,dt).normalize(),f.push(b.x,b.y,b.z),p.push(tt,1-w),T.push(x++)}S.push(T)}for(let I=0;I<s;I++)for(let T=0;T<r;T++){const w=S[T][I],z=S[T+1][I],et=S[T+1][I+1],tt=S[T][I+1];(t>0||T!==0)&&(d.push(w,z,tt),N+=3),(e>0||T!==r-1)&&(d.push(z,et,tt),N+=3)}h.addGroup(m,N,0),m+=N}function P(b){const B=x,N=new ct,A=new F;let I=0;const T=b===!0?t:e,w=b===!0?1:-1;for(let et=1;et<=s;et++)u.push(0,v*w,0),f.push(0,w,0),p.push(.5,.5),x++;const z=x;for(let et=0;et<=s;et++){const ht=et/s*c+a,ft=Math.cos(ht),dt=Math.sin(ht);A.x=T*dt,A.y=v*w,A.z=T*ft,u.push(A.x,A.y,A.z),f.push(0,w,0),N.x=ft*.5+.5,N.y=dt*.5*w+.5,p.push(N.x,N.y),x++}for(let et=0;et<s;et++){const tt=B+et,ht=z+et;b===!0?d.push(ht,ht+1,tt):d.push(ht+1,ht,tt),I+=3}h.addGroup(m,I,b===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ki extends Dn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new ki(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gh extends hn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),h(n),d(),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(r.slice(),3)),this.setAttribute("uv",new Ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(R){const P=new F,b=new F,B=new F;for(let N=0;N<e.length;N+=3)p(e[N+0],P),p(e[N+1],b),p(e[N+2],B),c(P,b,B,R)}function c(R,P,b,B){const N=B+1,A=[];for(let I=0;I<=N;I++){A[I]=[];const T=R.clone().lerp(b,I/N),w=P.clone().lerp(b,I/N),z=N-I;for(let et=0;et<=z;et++)et===0&&I===N?A[I][et]=T:A[I][et]=T.clone().lerp(w,et/z)}for(let I=0;I<N;I++)for(let T=0;T<2*(N-I)-1;T++){const w=Math.floor(T/2);T%2===0?(f(A[I][w+1]),f(A[I+1][w]),f(A[I][w])):(f(A[I][w+1]),f(A[I+1][w+1]),f(A[I+1][w]))}}function h(R){const P=new F;for(let b=0;b<r.length;b+=3)P.x=r[b+0],P.y=r[b+1],P.z=r[b+2],P.normalize().multiplyScalar(R),r[b+0]=P.x,r[b+1]=P.y,r[b+2]=P.z}function d(){const R=new F;for(let P=0;P<r.length;P+=3){R.x=r[P+0],R.y=r[P+1],R.z=r[P+2];const b=v(R)/2/Math.PI+.5,B=m(R)/Math.PI+.5;o.push(b,1-B)}x(),u()}function u(){for(let R=0;R<o.length;R+=6){const P=o[R+0],b=o[R+2],B=o[R+4],N=Math.max(P,b,B),A=Math.min(P,b,B);N>.9&&A<.1&&(P<.2&&(o[R+0]+=1),b<.2&&(o[R+2]+=1),B<.2&&(o[R+4]+=1))}}function f(R){r.push(R.x,R.y,R.z)}function p(R,P){const b=R*3;P.x=t[b+0],P.y=t[b+1],P.z=t[b+2]}function x(){const R=new F,P=new F,b=new F,B=new F,N=new ct,A=new ct,I=new ct;for(let T=0,w=0;T<r.length;T+=9,w+=6){R.set(r[T+0],r[T+1],r[T+2]),P.set(r[T+3],r[T+4],r[T+5]),b.set(r[T+6],r[T+7],r[T+8]),N.set(o[w+0],o[w+1]),A.set(o[w+2],o[w+3]),I.set(o[w+4],o[w+5]),B.copy(R).add(P).add(b).divideScalar(3);const z=v(B);S(N,w+0,R,z),S(A,w+2,P,z),S(I,w+4,b,z)}}function S(R,P,b,B){B<0&&R.x===1&&(o[P]=R.x-1),b.x===0&&b.z===0&&(o[P]=B/2/Math.PI+.5)}function v(R){return Math.atan2(R.z,-R.x)}function m(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gh(t.vertices,t.indices,t.radius,t.details)}}class ui extends Gh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ui(t.radius,t.detail)}}const Aa=new F,Ca=new F,ec=new F,Ra=new $n;class Wf extends hn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(kr*e),o=t.getIndex(),a=t.getAttribute("position"),c=o?o.count:a.count,h=[0,0,0],d=["a","b","c"],u=new Array(3),f={},p=[];for(let x=0;x<c;x+=3){o?(h[0]=o.getX(x),h[1]=o.getX(x+1),h[2]=o.getX(x+2)):(h[0]=x,h[1]=x+1,h[2]=x+2);const{a:S,b:v,c:m}=Ra;if(S.fromBufferAttribute(a,h[0]),v.fromBufferAttribute(a,h[1]),m.fromBufferAttribute(a,h[2]),Ra.getNormal(ec),u[0]=`${Math.round(S.x*s)},${Math.round(S.y*s)},${Math.round(S.z*s)}`,u[1]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let R=0;R<3;R++){const P=(R+1)%3,b=u[R],B=u[P],N=Ra[d[R]],A=Ra[d[P]],I=`${b}_${B}`,T=`${B}_${b}`;T in f&&f[T]?(ec.dot(f[T].normal)<=r&&(p.push(N.x,N.y,N.z),p.push(A.x,A.y,A.z)),f[T]=null):I in f||(f[I]={index0:h[R],index1:h[P],normal:ec.clone()})}}for(const x in f)if(f[x]){const{index0:S,index1:v}=f[x];Aa.fromBufferAttribute(a,S),Ca.fromBufferAttribute(a,v),p.push(Aa.x,Aa.y,Aa.z),p.push(Ca.x,Ca.y,Ca.z)}this.setAttribute("position",new Ie(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Vs extends _h{constructor(t){super(t),this.uuid=wi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new _h().fromJSON(s))}return this}}function cg(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Xf(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,h;if(n&&(r=pg(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let d=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const p=i[f],x=i[f+1];p<a&&(a=p),x<c&&(c=x),p>d&&(d=p),x>u&&(u=x)}h=Math.max(d-a,u-c),h=h!==0?32767/h:0}return Fo(r,o,e,a,c,h,0),o}function Xf(i,t,e,n,s){let r;if(s===Eg(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=pu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=pu(o/n|0,i[o],i[o+1],r);return r&&Yr(r,r.next)&&(ko(r),r=r.next),r}function ir(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Yr(e,e.next)||cn(e.prev,e,e.next)===0)){if(ko(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&xg(i,n,s,r);let a=i;for(;i.prev!==i.next;){const c=i.prev,h=i.next;if(r?dg(i,n,s,r):hg(i)){t.push(c.i,i.i,h.i),ko(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=ug(ir(i),t),Fo(i,t,e,n,s,r,2)):o===2&&fg(i,t,e,n,s,r):Fo(ir(i),t,e,n,s,r,1);break}}}function hg(i){const t=i.prev,e=i,n=i.next;if(cn(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,h=n.y,d=Math.min(s,r,o),u=Math.min(a,c,h),f=Math.max(s,r,o),p=Math.max(a,c,h);let x=n.next;for(;x!==t;){if(x.x>=d&&x.x<=f&&x.y>=u&&x.y<=p&&yo(s,a,r,c,o,h,x.x,x.y)&&cn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function dg(i,t,e,n){const s=i.prev,r=i,o=i.next;if(cn(s,r,o)>=0)return!1;const a=s.x,c=r.x,h=o.x,d=s.y,u=r.y,f=o.y,p=Math.min(a,c,h),x=Math.min(d,u,f),S=Math.max(a,c,h),v=Math.max(d,u,f),m=vh(p,x,t,e,n),R=vh(S,v,t,e,n);let P=i.prevZ,b=i.nextZ;for(;P&&P.z>=m&&b&&b.z<=R;){if(P.x>=p&&P.x<=S&&P.y>=x&&P.y<=v&&P!==s&&P!==o&&yo(a,d,c,u,h,f,P.x,P.y)&&cn(P.prev,P,P.next)>=0||(P=P.prevZ,b.x>=p&&b.x<=S&&b.y>=x&&b.y<=v&&b!==s&&b!==o&&yo(a,d,c,u,h,f,b.x,b.y)&&cn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;P&&P.z>=m;){if(P.x>=p&&P.x<=S&&P.y>=x&&P.y<=v&&P!==s&&P!==o&&yo(a,d,c,u,h,f,P.x,P.y)&&cn(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;b&&b.z<=R;){if(b.x>=p&&b.x<=S&&b.y>=x&&b.y<=v&&b!==s&&b!==o&&yo(a,d,c,u,h,f,b.x,b.y)&&cn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ug(i,t){let e=i;do{const n=e.prev,s=e.next.next;!Yr(n,s)&&Yf(n,e,e.next,s)&&Oo(n,s)&&Oo(s,n)&&(t.push(n.i,e.i,s.i),ko(e),ko(e.next),e=i=s),e=e.next}while(e!==i);return ir(e)}function fg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Sg(o,a)){let c=Zf(o,a);o=ir(o,o.next),c=ir(c,c.next),Fo(o,t,e,n,s,r,0),Fo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function pg(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,h=Xf(i,a,c,n,!1);h===h.next&&(h.steiner=!0),s.push(yg(h))}s.sort(mg);for(let r=0;r<s.length;r++)e=gg(s[r],e);return e}function mg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function gg(i,t){const e=_g(i,t);if(!e)return t;const n=Zf(e,i);return ir(n,n.next),ir(e,e.next)}function _g(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(Yr(i,e))return e;do{if(Yr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,c=o.x,h=o.y;let d=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&qf(s<h?n:r,s,c,h,s<h?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Oo(e,i)&&(u<d||u===d&&(e.x>o.x||e.x===o.x&&vg(o,e)))&&(o=e,d=u)}e=e.next}while(e!==a);return o}function vg(i,t){return cn(i.prev,i,t.prev)<0&&cn(t.next,i,i.next)<0}function xg(i,t,e,n){let s=i;do s.z===0&&(s.z=vh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Mg(s)}function Mg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let h=0;h<e&&(a++,o=o.nextZ,!!o);h++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function vh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function yg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qf(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function yo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&qf(i,t,e,n,s,r,o,a)}function Sg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!bg(i,t)&&(Oo(i,t)&&Oo(t,i)&&wg(i,t)&&(cn(i.prev,i,t.prev)||cn(i,t.prev,t))||Yr(i,t)&&cn(i.prev,i,i.next)>0&&cn(t.prev,t,t.next)>0)}function cn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Yr(i,t){return i.x===t.x&&i.y===t.y}function Yf(i,t,e,n){const s=La(cn(i,t,e)),r=La(cn(i,t,n)),o=La(cn(e,n,i)),a=La(cn(e,n,t));return!!(s!==r&&o!==a||s===0&&Pa(i,e,t)||r===0&&Pa(i,n,t)||o===0&&Pa(e,i,n)||a===0&&Pa(e,t,n))}function Pa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function La(i){return i>0?1:i<0?-1:0}function bg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Yf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Oo(i,t){return cn(i.prev,i,i.next)<0?cn(i,t,i.next)>=0&&cn(i,i.prev,t)>=0:cn(i,t,i.prev)<0||cn(i,i.next,t)<0}function wg(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Zf(i,t){const e=xh(i.i,i.x,i.y),n=xh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function pu(i,t,e,n){const s=xh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ko(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Eg(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Tg{static triangulate(t,e,n=2){return cg(t,e,n)}}class Ms{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Ms.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];mu(t),gu(n,t);let o=t.length;e.forEach(mu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,gu(n,e[c]);const a=Tg.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function mu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function gu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ir extends hn{constructor(t=new Vs([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const h=t[a];o(h)}this.setAttribute("position",new Ie(s,3)),this.setAttribute("uv",new Ie(r,2)),this.computeVertexNormals();function o(a){const c=[],h=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:p-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,R=e.UVGenerator!==void 0?e.UVGenerator:Ag;let P,b=!1,B,N,A,I;m&&(P=m.getSpacedPoints(d),b=!0,f=!1,B=m.computeFrenetFrames(d,!1),N=new F,A=new F,I=new F),f||(v=0,p=0,x=0,S=0);const T=a.extractPoints(h);let w=T.shape;const z=T.holes;if(!Ms.isClockWise(w)){w=w.reverse();for(let mt=0,gt=z.length;mt<gt;mt++){const U=z[mt];Ms.isClockWise(U)&&(z[mt]=U.reverse())}}function tt(mt){const U=10000000000000001e-36;let l=mt[0];for(let E=1;E<=mt.length;E++){const _=E%mt.length,g=mt[_],L=g.x-l.x,O=g.y-l.y,V=L*L+O*O,q=Math.max(Math.abs(g.x),Math.abs(g.y),Math.abs(l.x),Math.abs(l.y)),st=U*q*q;if(V<=st){mt.splice(_,1),E--;continue}l=g}}tt(w),z.forEach(tt);const ht=z.length,ft=w;for(let mt=0;mt<ht;mt++){const gt=z[mt];w=w.concat(gt)}function dt(mt,gt,U){return gt||console.error("THREE.ExtrudeGeometry: vec does not exist"),mt.clone().addScaledVector(gt,U)}const _t=w.length;function at(mt,gt,U){let l,E,_;const g=mt.x-gt.x,L=mt.y-gt.y,O=U.x-mt.x,V=U.y-mt.y,q=g*g+L*L,st=g*V-L*O;if(Math.abs(st)>Number.EPSILON){const lt=Math.sqrt(q),Rt=Math.sqrt(O*O+V*V),se=gt.x-L/lt,yt=gt.y+g/lt,bt=U.x-V/Rt,kt=U.y+O/Rt,Jt=((bt-se)*V-(kt-yt)*O)/(g*V-L*O);l=se+g*Jt-mt.x,E=yt+L*Jt-mt.y;const Xt=l*l+E*E;if(Xt<=2)return new ct(l,E);_=Math.sqrt(Xt/2)}else{let lt=!1;g>Number.EPSILON?O>Number.EPSILON&&(lt=!0):g<-Number.EPSILON?O<-Number.EPSILON&&(lt=!0):Math.sign(L)===Math.sign(V)&&(lt=!0),lt?(l=-L,E=g,_=Math.sqrt(q)):(l=g,E=L,_=Math.sqrt(q/2))}return new ct(l/_,E/_)}const Pt=[];for(let mt=0,gt=ft.length,U=gt-1,l=mt+1;mt<gt;mt++,U++,l++)U===gt&&(U=0),l===gt&&(l=0),Pt[mt]=at(ft[mt],ft[U],ft[l]);const Ht=[];let Yt,Lt=Pt.concat();for(let mt=0,gt=ht;mt<gt;mt++){const U=z[mt];Yt=[];for(let l=0,E=U.length,_=E-1,g=l+1;l<E;l++,_++,g++)_===E&&(_=0),g===E&&(g=0),Yt[l]=at(U[l],U[_],U[g]);Ht.push(Yt),Lt=Lt.concat(Yt)}const Qt=[],j=[];for(let mt=0;mt<v;mt++){const gt=mt/v,U=p*Math.cos(gt*Math.PI/2),l=x*Math.sin(gt*Math.PI/2)+S;for(let E=0,_=ft.length;E<_;E++){const g=dt(ft[E],Pt[E],l);Ae(g.x,g.y,-U),gt==0&&Qt.push(g)}for(let E=0,_=ht;E<_;E++){const g=z[E];Yt=Ht[E];const L=[];for(let O=0,V=g.length;O<V;O++){const q=dt(g[O],Yt[O],l);Ae(q.x,q.y,-U),gt==0&&L.push(q)}gt==0&&j.push(L)}}const wt=Ms.triangulateShape(Qt,j),Vt=wt.length,Ot=x+S;for(let mt=0;mt<_t;mt++){const gt=f?dt(w[mt],Lt[mt],Ot):w[mt];b?(A.copy(B.normals[0]).multiplyScalar(gt.x),N.copy(B.binormals[0]).multiplyScalar(gt.y),I.copy(P[0]).add(A).add(N),Ae(I.x,I.y,I.z)):Ae(gt.x,gt.y,0)}for(let mt=1;mt<=d;mt++)for(let gt=0;gt<_t;gt++){const U=f?dt(w[gt],Lt[gt],Ot):w[gt];b?(A.copy(B.normals[mt]).multiplyScalar(U.x),N.copy(B.binormals[mt]).multiplyScalar(U.y),I.copy(P[mt]).add(A).add(N),Ae(I.x,I.y,I.z)):Ae(U.x,U.y,u/d*mt)}for(let mt=v-1;mt>=0;mt--){const gt=mt/v,U=p*Math.cos(gt*Math.PI/2),l=x*Math.sin(gt*Math.PI/2)+S;for(let E=0,_=ft.length;E<_;E++){const g=dt(ft[E],Pt[E],l);Ae(g.x,g.y,u+U)}for(let E=0,_=z.length;E<_;E++){const g=z[E];Yt=Ht[E];for(let L=0,O=g.length;L<O;L++){const V=dt(g[L],Yt[L],l);b?Ae(V.x,V.y+P[d-1].y,P[d-1].x+U):Ae(V.x,V.y,u+U)}}}re(),Te();function re(){const mt=s.length/3;if(f){let gt=0,U=_t*gt;for(let l=0;l<Vt;l++){const E=wt[l];ze(E[2]+U,E[1]+U,E[0]+U)}gt=d+v*2,U=_t*gt;for(let l=0;l<Vt;l++){const E=wt[l];ze(E[0]+U,E[1]+U,E[2]+U)}}else{for(let gt=0;gt<Vt;gt++){const U=wt[gt];ze(U[2],U[1],U[0])}for(let gt=0;gt<Vt;gt++){const U=wt[gt];ze(U[0]+_t*d,U[1]+_t*d,U[2]+_t*d)}}n.addGroup(mt,s.length/3-mt,0)}function Te(){const mt=s.length/3;let gt=0;ie(ft,gt),gt+=ft.length;for(let U=0,l=z.length;U<l;U++){const E=z[U];ie(E,gt),gt+=E.length}n.addGroup(mt,s.length/3-mt,1)}function ie(mt,gt){let U=mt.length;for(;--U>=0;){const l=U;let E=U-1;E<0&&(E=mt.length-1);for(let _=0,g=d+v*2;_<g;_++){const L=_t*_,O=_t*(_+1),V=gt+l+L,q=gt+E+L,st=gt+E+O,lt=gt+l+O;ve(V,q,st,lt)}}}function Ae(mt,gt,U){c.push(mt),c.push(gt),c.push(U)}function ze(mt,gt,U){k(mt),k(gt),k(U);const l=s.length/3,E=R.generateTopUV(n,s,l-3,l-2,l-1);Re(E[0]),Re(E[1]),Re(E[2])}function ve(mt,gt,U,l){k(mt),k(gt),k(l),k(gt),k(U),k(l);const E=s.length/3,_=R.generateSideWallUV(n,s,E-6,E-3,E-2,E-1);Re(_[0]),Re(_[1]),Re(_[3]),Re(_[1]),Re(_[2]),Re(_[3])}function k(mt){s.push(c[mt*3+0]),s.push(c[mt*3+1]),s.push(c[mt*3+2])}function Re(mt){r.push(mt.x),r.push(mt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Cg(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gh[s.type]().fromJSON(s)),new Ir(n,t.options)}}const Ag={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],h=t[s*3],d=t[s*3+1];return[new ct(r,o),new ct(a,c),new ct(h,d)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[n*3],d=t[n*3+1],u=t[n*3+2],f=t[s*3],p=t[s*3+1],x=t[s*3+2],S=t[r*3],v=t[r*3+1],m=t[r*3+2];return Math.abs(a-d)<Math.abs(o-h)?[new ct(o,1-c),new ct(h,1-u),new ct(f,1-x),new ct(S,1-m)]:[new ct(a,1-c),new ct(d,1-u),new ct(p,1-x),new ct(v,1-m)]}};function Cg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Mn extends hn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),h=a+1,d=c+1,u=t/a,f=e/c,p=[],x=[],S=[],v=[];for(let m=0;m<d;m++){const R=m*f-o;for(let P=0;P<h;P++){const b=P*u-r;x.push(b,-R,0),S.push(0,0,1),v.push(P/a),v.push(1-m/c)}}for(let m=0;m<c;m++)for(let R=0;R<a;R++){const P=R+h*m,b=R+h*(m+1),B=R+1+h*(m+1),N=R+1+h*m;p.push(P,b,N),p.push(b,B,N)}this.setIndex(p),this.setAttribute("position",new Ie(x,3)),this.setAttribute("normal",new Ie(S,3)),this.setAttribute("uv",new Ie(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Wo extends hn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],h=[],d=[];let u=t;const f=(e-t)/s,p=new F,x=new ct;for(let S=0;S<=s;S++){for(let v=0;v<=n;v++){const m=r+v/n*o;p.x=u*Math.cos(m),p.y=u*Math.sin(m),c.push(p.x,p.y,p.z),h.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,d.push(x.x,x.y)}u+=f}for(let S=0;S<s;S++){const v=S*(n+1);for(let m=0;m<n;m++){const R=m+v,P=R,b=R+n+1,B=R+n+2,N=R+1;a.push(P,b,N),a.push(b,B,N)}}this.setIndex(a),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Vh extends hn{constructor(t=new Vs([new ct(0,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let d=0;d<t.length;d++)h(t[d]),this.addGroup(a,c,d),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ie(s,3)),this.setAttribute("normal",new Ie(r,3)),this.setAttribute("uv",new Ie(o,2));function h(d){const u=s.length/3,f=d.extractPoints(e);let p=f.shape;const x=f.holes;Ms.isClockWise(p)===!1&&(p=p.reverse());for(let v=0,m=x.length;v<m;v++){const R=x[v];Ms.isClockWise(R)===!0&&(x[v]=R.reverse())}const S=Ms.triangulateShape(p,x);for(let v=0,m=x.length;v<m;v++){const R=x[v];p=p.concat(R)}for(let v=0,m=p.length;v<m;v++){const R=p[v];s.push(R.x,R.y,0),r.push(0,0,1),o.push(R.x,R.y)}for(let v=0,m=S.length;v<m;v++){const R=S[v],P=R[0]+u,b=R[1]+u,B=R[2]+u;n.push(P,b,B),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Rg(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Vh(n,t.curveSegments)}}function Rg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class sn extends hn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let h=0;const d=[],u=new F,f=new F,p=[],x=[],S=[],v=[];for(let m=0;m<=n;m++){const R=[],P=m/n;let b=0;m===0&&o===0?b=.5/e:m===n&&c===Math.PI&&(b=-.5/e);for(let B=0;B<=e;B++){const N=B/e;u.x=-t*Math.cos(s+N*r)*Math.sin(o+P*a),u.y=t*Math.cos(o+P*a),u.z=t*Math.sin(s+N*r)*Math.sin(o+P*a),x.push(u.x,u.y,u.z),f.copy(u).normalize(),S.push(f.x,f.y,f.z),v.push(N+b,1-P),R.push(h++)}d.push(R)}for(let m=0;m<n;m++)for(let R=0;R<e;R++){const P=d[m][R+1],b=d[m][R],B=d[m+1][R],N=d[m+1][R+1];(m!==0||o>0)&&p.push(P,b,N),(m!==n-1||c<Math.PI)&&p.push(b,B,N)}this.setIndex(p),this.setAttribute("position",new Ie(x,3)),this.setAttribute("normal",new Ie(S,3)),this.setAttribute("uv",new Ie(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ei extends hn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],h=[],d=new F,u=new F,f=new F;for(let p=0;p<=n;p++)for(let x=0;x<=s;x++){const S=x/s*r,v=p/n*Math.PI*2;u.x=(t+e*Math.cos(v))*Math.cos(S),u.y=(t+e*Math.cos(v))*Math.sin(S),u.z=e*Math.sin(v),a.push(u.x,u.y,u.z),d.x=t*Math.cos(S),d.y=t*Math.sin(S),f.subVectors(u,d).normalize(),c.push(f.x,f.y,f.z),h.push(x/s),h.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=s;x++){const S=(s+1)*p+x-1,v=(s+1)*(p-1)+x-1,m=(s+1)*(p-1)+x,R=(s+1)*p+x;o.push(S,v,R),o.push(v,m,R)}this.setIndex(o),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ei(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ds extends Es{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tf,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Pg extends Es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=X0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Lg extends Es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const _u={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Dg{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return h.push(d,u),this},this.removeHandler=function(d){const u=h.indexOf(d);return u!==-1&&h.splice(u,2),this},this.getHandler=function(d){for(let u=0,f=h.length;u<f;u+=2){const p=h[u],x=h[u+1];if(p.global&&(p.lastIndex=0),p.test(d))return x}return null}}}const Ig=new Dg;class Wh{constructor(t){this.manager=t!==void 0?t:Ig,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Wh.DEFAULT_MATERIAL_NAME="__DEFAULT";class Ug extends Wh{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=_u.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=No("img");function c(){d(),_u.add(t,this),e&&e(this),r.manager.itemEnd(t)}function h(u){d(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function d(){a.removeEventListener("load",c,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class Ng extends Wh{constructor(t){super(t)}load(t,e,n,s){const r=new kn,o=new Ug(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Xh extends _n{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Fg extends Xh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const nc=new Qe,vu=new F,xu=new F;class $f{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kh,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;vu.setFromMatrixPosition(t.matrixWorld),e.position.copy(vu),xu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xu),e.updateMatrixWorld(),nc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Mu=new Qe,vo=new F,ic=new F;class Og extends $f{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new je(2,1,1,1),new je(0,1,1,1),new je(3,1,1,1),new je(1,1,1,1),new je(3,0,1,1),new je(1,0,1,1)],this._cubeDirections=[new F(1,0,0),new F(-1,0,0),new F(0,0,1),new F(0,0,-1),new F(0,1,0),new F(0,-1,0)],this._cubeUps=[new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,1,0),new F(0,0,1),new F(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),vo.setFromMatrixPosition(t.matrixWorld),n.position.copy(vo),ic.copy(n.position),ic.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ic),n.updateMatrixWorld(),s.makeTranslation(-vo.x,-vo.y,-vo.z),Mu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mu)}}class kg extends Xh{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Og}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Kf extends Uf{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class zg extends $f{constructor(){super(new Kf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bg extends Xh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new zg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Hg extends Zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const yu=new Qe;class Gg{constructor(t,e,n=0,s=1/0){this.ray=new hl(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Nh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yu),this}intersectObject(t,e=!0,n=[]){return Mh(t,this,n,e),n.sort(Su),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Mh(t[s],this,n,e);return n.sort(Su),n}}function Su(i,t){return i.distance-t.distance}function Mh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Mh(r[o],t,e,!0)}}function bu(i,t,e,n){const s=Vg(n);switch(e){case xf:return i*t;case yf:return i*t;case Sf:return i*t*2;case bf:return i*t/s.components*s.byteLength;case Ph:return i*t/s.components*s.byteLength;case wf:return i*t*2/s.components*s.byteLength;case Lh:return i*t*2/s.components*s.byteLength;case Mf:return i*t*3/s.components*s.byteLength;case mi:return i*t*4/s.components*s.byteLength;case Dh:return i*t*4/s.components*s.byteLength;case Ga:case Va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:case Wc:return Math.max(i,16)*Math.max(t,8)/4;case Hc:case Vc:return Math.max(i,8)*Math.max(t,8)/2;case Xc:case qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case eh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ih:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case oh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ah:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case qa:case lh:case ch:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ef:case hh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case dh:case uh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vg(i){switch(i){case qi:case gf:return{byteLength:1,components:1};case Po:case _f:case Ho:return{byteLength:2,components:1};case Ch:case Rh:return{byteLength:2,components:4};case er:case Ah:case Hi:return{byteLength:4,components:1};case vf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Th}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Th);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Jf(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Wg(i){const t=new WeakMap;function e(a,c){const h=a.array,d=a.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),a.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,h){const d=c.array,u=c.updateRanges;if(i.bindBuffer(h,a),u.length===0)i.bufferSubData(h,0,d);else{u.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<u.length;p++){const x=u[f],S=u[p];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++f,u[f]=S)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){const S=u[p];i.bufferSubData(h,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}var Xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qg=`#ifdef USE_ALPHAHASH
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
#endif`,Yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$g=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jg=`#ifdef USE_AOMAP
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
#endif`,jg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qg=`#ifdef USE_BATCHING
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
#endif`,t1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s1=`#ifdef USE_IRIDESCENCE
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
#endif`,r1=`#ifdef USE_BUMPMAP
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
#endif`,o1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,a1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,d1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,u1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,f1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,p1=`#define PI 3.141592653589793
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
} // validated`,m1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,g1=`vec3 transformedNormal = objectNormal;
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
#endif`,_1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,x1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,y1="gl_FragColor = linearToOutputTexel( gl_FragColor );",S1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b1=`#ifdef USE_ENVMAP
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
#endif`,w1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,E1=`#ifdef USE_ENVMAP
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
#endif`,T1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A1=`#ifdef USE_ENVMAP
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
#endif`,C1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D1=`#ifdef USE_GRADIENTMAP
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
}`,I1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F1=`uniform bool receiveShadow;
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
#endif`,O1=`#ifdef USE_ENVMAP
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
#endif`,k1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,z1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G1=`PhysicalMaterial material;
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
#endif`,V1=`struct PhysicalMaterial {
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
}`,W1=`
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
#endif`,X1=`#if defined( RE_IndirectDiffuse )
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
#endif`,q1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y1=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z1=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$1=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K1=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t_=`#if defined( USE_POINTS_UV )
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
#endif`,e_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`#ifdef USE_MORPHTARGETS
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
#endif`,a_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f_=`#ifdef USE_NORMALMAP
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
#endif`,p_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,__=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,v_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,x_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,w_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R_=`float getShadowMask() {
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
}`,P_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L_=`#ifdef USE_SKINNING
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
#endif`,D_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I_=`#ifdef USE_SKINNING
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
#endif`,U_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k_=`#ifdef USE_TRANSMISSION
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
#endif`,z_=`#ifdef USE_TRANSMISSION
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const W_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X_=`uniform sampler2D t2D;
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K_=`#include <common>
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
}`,J_=`#if DEPTH_PACKING == 3200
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
}`,j_=`#define DISTANCE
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
}`,Q_=`#define DISTANCE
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ev=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nv=`uniform float scale;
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
}`,iv=`uniform vec3 diffuse;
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
}`,sv=`#include <common>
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
}`,rv=`uniform vec3 diffuse;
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
}`,ov=`#define LAMBERT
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
}`,av=`#define LAMBERT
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
}`,lv=`#define MATCAP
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
}`,cv=`#define MATCAP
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
}`,hv=`#define NORMAL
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
}`,dv=`#define NORMAL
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
}`,uv=`#define PHONG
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
}`,fv=`#define PHONG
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
}`,pv=`#define STANDARD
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
}`,mv=`#define STANDARD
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
}`,gv=`#define TOON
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
}`,_v=`#define TOON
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
}`,vv=`uniform float size;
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
}`,xv=`uniform vec3 diffuse;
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
}`,Mv=`#include <common>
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
}`,yv=`uniform vec3 color;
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
}`,Sv=`uniform float rotation;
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
}`,bv=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:Xg,alphahash_pars_fragment:qg,alphamap_fragment:Yg,alphamap_pars_fragment:Zg,alphatest_fragment:$g,alphatest_pars_fragment:Kg,aomap_fragment:Jg,aomap_pars_fragment:jg,batching_pars_vertex:Qg,batching_vertex:t1,begin_vertex:e1,beginnormal_vertex:n1,bsdfs:i1,iridescence_fragment:s1,bumpmap_pars_fragment:r1,clipping_planes_fragment:o1,clipping_planes_pars_fragment:a1,clipping_planes_pars_vertex:l1,clipping_planes_vertex:c1,color_fragment:h1,color_pars_fragment:d1,color_pars_vertex:u1,color_vertex:f1,common:p1,cube_uv_reflection_fragment:m1,defaultnormal_vertex:g1,displacementmap_pars_vertex:_1,displacementmap_vertex:v1,emissivemap_fragment:x1,emissivemap_pars_fragment:M1,colorspace_fragment:y1,colorspace_pars_fragment:S1,envmap_fragment:b1,envmap_common_pars_fragment:w1,envmap_pars_fragment:E1,envmap_pars_vertex:T1,envmap_physical_pars_fragment:O1,envmap_vertex:A1,fog_vertex:C1,fog_pars_vertex:R1,fog_fragment:P1,fog_pars_fragment:L1,gradientmap_pars_fragment:D1,lightmap_pars_fragment:I1,lights_lambert_fragment:U1,lights_lambert_pars_fragment:N1,lights_pars_begin:F1,lights_toon_fragment:k1,lights_toon_pars_fragment:z1,lights_phong_fragment:B1,lights_phong_pars_fragment:H1,lights_physical_fragment:G1,lights_physical_pars_fragment:V1,lights_fragment_begin:W1,lights_fragment_maps:X1,lights_fragment_end:q1,logdepthbuf_fragment:Y1,logdepthbuf_pars_fragment:Z1,logdepthbuf_pars_vertex:$1,logdepthbuf_vertex:K1,map_fragment:J1,map_pars_fragment:j1,map_particle_fragment:Q1,map_particle_pars_fragment:t_,metalnessmap_fragment:e_,metalnessmap_pars_fragment:n_,morphinstance_vertex:i_,morphcolor_vertex:s_,morphnormal_vertex:r_,morphtarget_pars_vertex:o_,morphtarget_vertex:a_,normal_fragment_begin:l_,normal_fragment_maps:c_,normal_pars_fragment:h_,normal_pars_vertex:d_,normal_vertex:u_,normalmap_pars_fragment:f_,clearcoat_normal_fragment_begin:p_,clearcoat_normal_fragment_maps:m_,clearcoat_pars_fragment:g_,iridescence_pars_fragment:__,opaque_fragment:v_,packing:x_,premultiplied_alpha_fragment:M_,project_vertex:y_,dithering_fragment:S_,dithering_pars_fragment:b_,roughnessmap_fragment:w_,roughnessmap_pars_fragment:E_,shadowmap_pars_fragment:T_,shadowmap_pars_vertex:A_,shadowmap_vertex:C_,shadowmask_pars_fragment:R_,skinbase_vertex:P_,skinning_pars_vertex:L_,skinning_vertex:D_,skinnormal_vertex:I_,specularmap_fragment:U_,specularmap_pars_fragment:N_,tonemapping_fragment:F_,tonemapping_pars_fragment:O_,transmission_fragment:k_,transmission_pars_fragment:z_,uv_pars_fragment:B_,uv_pars_vertex:H_,uv_vertex:G_,worldpos_vertex:V_,background_vert:W_,background_frag:X_,backgroundCube_vert:q_,backgroundCube_frag:Y_,cube_vert:Z_,cube_frag:$_,depth_vert:K_,depth_frag:J_,distanceRGBA_vert:j_,distanceRGBA_frag:Q_,equirect_vert:tv,equirect_frag:ev,linedashed_vert:nv,linedashed_frag:iv,meshbasic_vert:sv,meshbasic_frag:rv,meshlambert_vert:ov,meshlambert_frag:av,meshmatcap_vert:lv,meshmatcap_frag:cv,meshnormal_vert:hv,meshnormal_frag:dv,meshphong_vert:uv,meshphong_frag:fv,meshphysical_vert:pv,meshphysical_frag:mv,meshtoon_vert:gv,meshtoon_frag:_v,points_vert:vv,points_frag:xv,shadow_vert:Mv,shadow_frag:yv,sprite_vert:Sv,sprite_frag:bv},Bt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},yi={basic:{uniforms:Hn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:Hn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:Hn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:Hn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:Hn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:Hn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:Hn([Bt.points,Bt.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:Hn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:Hn([Bt.common,Bt.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:Hn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:Hn([Bt.sprite,Bt.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distanceRGBA:{uniforms:Hn([Bt.common,Bt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distanceRGBA_vert,fragmentShader:Me.distanceRGBA_frag},shadow:{uniforms:Hn([Bt.lights,Bt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};yi.physical={uniforms:Hn([yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};const Da={r:0,b:0,g:0},Fs=new Ti,wv=new Qe;function Ev(i,t,e,n,s,r,o){const a=new Kt(0);let c=r===!0?0:1,h,d,u=null,f=0,p=null;function x(P){let b=P.isScene===!0?P.background:null;return b&&b.isTexture&&(b=(P.backgroundBlurriness>0?e:t).get(b)),b}function S(P){let b=!1;const B=x(P);B===null?m(a,c):B&&B.isColor&&(m(B,1),b=!0);const N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,o):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(P,b){const B=x(b);B&&(B.isCubeTexture||B.mapping===cl)?(d===void 0&&(d=new pt(new sr(1,1,1),new Ss({name:"BackgroundCubeMaterial",uniforms:qr(yi.backgroundCube.uniforms),vertexShader:yi.backgroundCube.vertexShader,fragmentShader:yi.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(N,A,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Fs.copy(b.backgroundRotation),Fs.x*=-1,Fs.y*=-1,Fs.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Fs.y*=-1,Fs.z*=-1),d.material.uniforms.envMap.value=B,d.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(wv.makeRotationFromEuler(Fs)),d.material.toneMapped=Ve.getTransfer(B.colorSpace)!==Je,(u!==B||f!==B.version||p!==i.toneMapping)&&(d.material.needsUpdate=!0,u=B,f=B.version,p=i.toneMapping),d.layers.enableAll(),P.unshift(d,d.geometry,d.material,0,0,null)):B&&B.isTexture&&(h===void 0&&(h=new pt(new Mn(2,2),new Ss({name:"BackgroundMaterial",uniforms:qr(yi.background.uniforms),vertexShader:yi.background.vertexShader,fragmentShader:yi.background.fragmentShader,side:ys,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=B,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=Ve.getTransfer(B.colorSpace)!==Je,B.matrixAutoUpdate===!0&&B.updateMatrix(),h.material.uniforms.uvTransform.value.copy(B.matrix),(u!==B||f!==B.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=B,f=B.version,p=i.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null))}function m(P,b){P.getRGB(Da,If(i)),n.buffers.color.setClear(Da.r,Da.g,Da.b,b,o)}function R(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(P,b=1){a.set(P),c=b,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(P){c=P,m(a,c)},render:S,addToRenderList:v,dispose:R}}function Tv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(w,z,et,tt,ht){let ft=!1;const dt=u(tt,et,z);r!==dt&&(r=dt,h(r.object)),ft=p(w,tt,et,ht),ft&&x(w,tt,et,ht),ht!==null&&t.update(ht,i.ELEMENT_ARRAY_BUFFER),(ft||o)&&(o=!1,b(w,z,et,tt),ht!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ht).buffer))}function c(){return i.createVertexArray()}function h(w){return i.bindVertexArray(w)}function d(w){return i.deleteVertexArray(w)}function u(w,z,et){const tt=et.wireframe===!0;let ht=n[w.id];ht===void 0&&(ht={},n[w.id]=ht);let ft=ht[z.id];ft===void 0&&(ft={},ht[z.id]=ft);let dt=ft[tt];return dt===void 0&&(dt=f(c()),ft[tt]=dt),dt}function f(w){const z=[],et=[],tt=[];for(let ht=0;ht<e;ht++)z[ht]=0,et[ht]=0,tt[ht]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:et,attributeDivisors:tt,object:w,attributes:{},index:null}}function p(w,z,et,tt){const ht=r.attributes,ft=z.attributes;let dt=0;const _t=et.getAttributes();for(const at in _t)if(_t[at].location>=0){const Ht=ht[at];let Yt=ft[at];if(Yt===void 0&&(at==="instanceMatrix"&&w.instanceMatrix&&(Yt=w.instanceMatrix),at==="instanceColor"&&w.instanceColor&&(Yt=w.instanceColor)),Ht===void 0||Ht.attribute!==Yt||Yt&&Ht.data!==Yt.data)return!0;dt++}return r.attributesNum!==dt||r.index!==tt}function x(w,z,et,tt){const ht={},ft=z.attributes;let dt=0;const _t=et.getAttributes();for(const at in _t)if(_t[at].location>=0){let Ht=ft[at];Ht===void 0&&(at==="instanceMatrix"&&w.instanceMatrix&&(Ht=w.instanceMatrix),at==="instanceColor"&&w.instanceColor&&(Ht=w.instanceColor));const Yt={};Yt.attribute=Ht,Ht&&Ht.data&&(Yt.data=Ht.data),ht[at]=Yt,dt++}r.attributes=ht,r.attributesNum=dt,r.index=tt}function S(){const w=r.newAttributes;for(let z=0,et=w.length;z<et;z++)w[z]=0}function v(w){m(w,0)}function m(w,z){const et=r.newAttributes,tt=r.enabledAttributes,ht=r.attributeDivisors;et[w]=1,tt[w]===0&&(i.enableVertexAttribArray(w),tt[w]=1),ht[w]!==z&&(i.vertexAttribDivisor(w,z),ht[w]=z)}function R(){const w=r.newAttributes,z=r.enabledAttributes;for(let et=0,tt=z.length;et<tt;et++)z[et]!==w[et]&&(i.disableVertexAttribArray(et),z[et]=0)}function P(w,z,et,tt,ht,ft,dt){dt===!0?i.vertexAttribIPointer(w,z,et,ht,ft):i.vertexAttribPointer(w,z,et,tt,ht,ft)}function b(w,z,et,tt){S();const ht=tt.attributes,ft=et.getAttributes(),dt=z.defaultAttributeValues;for(const _t in ft){const at=ft[_t];if(at.location>=0){let Pt=ht[_t];if(Pt===void 0&&(_t==="instanceMatrix"&&w.instanceMatrix&&(Pt=w.instanceMatrix),_t==="instanceColor"&&w.instanceColor&&(Pt=w.instanceColor)),Pt!==void 0){const Ht=Pt.normalized,Yt=Pt.itemSize,Lt=t.get(Pt);if(Lt===void 0)continue;const Qt=Lt.buffer,j=Lt.type,wt=Lt.bytesPerElement,Vt=j===i.INT||j===i.UNSIGNED_INT||Pt.gpuType===Ah;if(Pt.isInterleavedBufferAttribute){const Ot=Pt.data,re=Ot.stride,Te=Pt.offset;if(Ot.isInstancedInterleavedBuffer){for(let ie=0;ie<at.locationSize;ie++)m(at.location+ie,Ot.meshPerAttribute);w.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=Ot.meshPerAttribute*Ot.count)}else for(let ie=0;ie<at.locationSize;ie++)v(at.location+ie);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let ie=0;ie<at.locationSize;ie++)P(at.location+ie,Yt/at.locationSize,j,Ht,re*wt,(Te+Yt/at.locationSize*ie)*wt,Vt)}else{if(Pt.isInstancedBufferAttribute){for(let Ot=0;Ot<at.locationSize;Ot++)m(at.location+Ot,Pt.meshPerAttribute);w.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let Ot=0;Ot<at.locationSize;Ot++)v(at.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let Ot=0;Ot<at.locationSize;Ot++)P(at.location+Ot,Yt/at.locationSize,j,Ht,Yt*wt,Yt/at.locationSize*Ot*wt,Vt)}}else if(dt!==void 0){const Ht=dt[_t];if(Ht!==void 0)switch(Ht.length){case 2:i.vertexAttrib2fv(at.location,Ht);break;case 3:i.vertexAttrib3fv(at.location,Ht);break;case 4:i.vertexAttrib4fv(at.location,Ht);break;default:i.vertexAttrib1fv(at.location,Ht)}}}}R()}function B(){I();for(const w in n){const z=n[w];for(const et in z){const tt=z[et];for(const ht in tt)d(tt[ht].object),delete tt[ht];delete z[et]}delete n[w]}}function N(w){if(n[w.id]===void 0)return;const z=n[w.id];for(const et in z){const tt=z[et];for(const ht in tt)d(tt[ht].object),delete tt[ht];delete z[et]}delete n[w.id]}function A(w){for(const z in n){const et=n[z];if(et[w.id]===void 0)continue;const tt=et[w.id];for(const ht in tt)d(tt[ht].object),delete tt[ht];delete et[w.id]}}function I(){T(),o=!0,r!==s&&(r=s,h(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:T,dispose:B,releaseStatesOfGeometry:N,releaseStatesOfProgram:A,initAttributes:S,enableAttribute:v,disableUnusedAttributes:R}}function Av(i,t,e){let n;function s(h){n=h}function r(h,d){i.drawArrays(n,h,d),e.update(d,n,1)}function o(h,d,u){u!==0&&(i.drawArraysInstanced(n,h,d,u),e.update(d,n,u))}function a(h,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,d,0,u);let p=0;for(let x=0;x<u;x++)p+=d[x];e.update(p,n,1)}function c(h,d,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<h.length;x++)o(h[x],d[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(n,h,0,d,0,f,0,u);let x=0;for(let S=0;S<u;S++)x+=d[S]*f[S];e.update(x,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Cv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==mi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const I=A===Ho&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==qi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Hi&&!I)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const d=c(h);d!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),B=x>0,N=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:v,maxAttributes:m,maxVertexUniforms:R,maxVaryings:P,maxFragmentUniforms:b,vertexTextures:B,maxSamples:N}}function Rv(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new zs,a=new _e,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=d(u,f,0)},this.setState=function(u,f,p){const x=u.clippingPlanes,S=u.clipIntersection,v=u.clipShadows,m=i.get(u);if(!s||x===null||x.length===0||r&&!v)r?d(null):h();else{const R=r?0:n,P=R*4;let b=m.clippingState||null;c.value=b,b=d(x,f,P,p);for(let B=0;B!==P;++B)b[B]=e[B];m.clippingState=b,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=R}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,f,p,x){const S=u!==null?u.length:0;let v=null;if(S!==0){if(v=c.value,x!==!0||v===null){const m=p+S*4,R=f.matrixWorldInverse;a.getNormalMatrix(R),(v===null||v.length<m)&&(v=new Float32Array(m));for(let P=0,b=p;P!==S;++P,b+=4)o.copy(u[P]).applyMatrix4(R,a),o.normal.toArray(v,b),v[b+3]=o.constant}c.value=v,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,v}}function Pv(i){let t=new WeakMap;function e(o,a){return a===kc?o.mapping=Vr:a===zc&&(o.mapping=Wr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===kc||a===zc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const h=new Vm(c.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ur=4,wu=[.125,.215,.35,.446,.526,.582],Ws=20,sc=new Kf,Eu=new Kt;let rc=null,oc=0,ac=0,lc=!1;const Bs=(1+Math.sqrt(5))/2,Lr=1/Bs,Tu=[new F(-Bs,Lr,0),new F(Bs,Lr,0),new F(-Lr,0,Bs),new F(Lr,0,Bs),new F(0,Bs,-Lr),new F(0,Bs,Lr),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Lv=new F;class Au{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=Lv}=r;rc=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rc,oc,ac),this._renderer.xr.enabled=lc,t.scissorTest=!1,Ia(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Vr||t.mapping===Wr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rc=this._renderer.getRenderTarget(),oc=this._renderer.getActiveCubeFace(),ac=this._renderer.getActiveMipmapLevel(),lc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:Ho,format:mi,colorSpace:Xr,depthBuffer:!1},s=Cu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Dv(r)),this._blurMaterial=Iv(r,t,e)}return s}_compileMaterial(t){const e=new pt(this._lodPlanes[0],t);this._renderer.compile(e,sc)}_sceneToCubeUV(t,e,n,s,r){const c=new Zn(90,1,e,n),h=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,p=u.toneMapping;u.getClearColor(Eu),u.toneMapping=xs,u.autoClear=!1;const x=new ke({name:"PMREM.Background",side:Vn,depthWrite:!1,depthTest:!1}),S=new pt(new sr,x);let v=!1;const m=t.background;m?m.isColor&&(x.color.copy(m),t.background=null,v=!0):(x.color.copy(Eu),v=!0);for(let R=0;R<6;R++){const P=R%3;P===0?(c.up.set(0,h[R],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+d[R],r.y,r.z)):P===1?(c.up.set(0,0,h[R]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+d[R],r.z)):(c.up.set(0,h[R],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+d[R]));const b=this._cubeSize;Ia(s,P*b,R>2?b:0,b,b),u.setRenderTarget(s),v&&u.render(S,c),u.render(t,c)}S.geometry.dispose(),S.material.dispose(),u.toneMapping=p,u.autoClear=f,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Vr||t.mapping===Wr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ru());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Ia(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,sc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Tu[(s-r-1)%Tu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new pt(this._lodPlanes[s],h),f=h.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ws-1),S=r/x,v=isFinite(r)?1+Math.floor(d*S):Ws;v>Ws&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Ws}`);const m=[];let R=0;for(let A=0;A<Ws;++A){const I=A/S,T=Math.exp(-I*I/2);m.push(T),A===0?R+=T:A<v&&(R+=2*T)}for(let A=0;A<m.length;A++)m[A]=m[A]/R;f.envMap.value=t.texture,f.samples.value=v,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:P}=this;f.dTheta.value=x,f.mipInt.value=P-n;const b=this._sizeLods[s],B=3*b*(s>P-Ur?s-P+Ur:0),N=4*(this._cubeSize-b);Ia(e,B,N,3*b,2*b),c.setRenderTarget(e),c.render(u,sc)}}function Dv(i){const t=[],e=[],n=[];let s=i;const r=i-Ur+1+wu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ur?c=wu[o-i+Ur-1]:o===0&&(c=0),n.push(c);const h=1/(a-2),d=-h,u=1+h,f=[d,d,u,d,u,u,d,d,u,u,d,u],p=6,x=6,S=3,v=2,m=1,R=new Float32Array(S*x*p),P=new Float32Array(v*x*p),b=new Float32Array(m*x*p);for(let N=0;N<p;N++){const A=N%3*2/3-1,I=N>2?0:-1,T=[A,I,0,A+2/3,I,0,A+2/3,I+1,0,A,I,0,A+2/3,I+1,0,A,I+1,0];R.set(T,S*x*N),P.set(f,v*x*N);const w=[N,N,N,N,N,N];b.set(w,m*x*N)}const B=new hn;B.setAttribute("position",new Xn(R,S)),B.setAttribute("uv",new Xn(P,v)),B.setAttribute("faceIndex",new Xn(b,m)),t.push(B),s>Ur&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Cu(i,t,e){const n=new nr(i,t,e);return n.texture.mapping=cl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ia(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Iv(i,t,e){const n=new Float32Array(Ws),s=new F(0,1,0);return new Ss({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qh(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function Ru(){return new Ss({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qh(),fragmentShader:`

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
		`,blending:vs,depthTest:!1,depthWrite:!1})}function Pu(){return new Ss({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vs,depthTest:!1,depthWrite:!1})}function qh(){return`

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
	`}function Uv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,h=c===kc||c===zc,d=c===Vr||c===Wr;if(h||d){let u=t.get(a);const f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Au(i)),u=h?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return h&&p&&p.height>0||d&&p&&s(p)?(e===null&&(e=new Au(i)),u=h?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const h=6;for(let d=0;d<h;d++)a[d]!==void 0&&c++;return c===h}function r(a){const c=a.target;c.removeEventListener("dispose",r);const h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Nv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ya("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Fv(i,t,e,n){const s={},r=new WeakMap;function o(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const x in f.attributes)t.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete s[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const p in f)t.update(f[p],i.ARRAY_BUFFER)}function h(u){const f=[],p=u.index,x=u.attributes.position;let S=0;if(p!==null){const R=p.array;S=p.version;for(let P=0,b=R.length;P<b;P+=3){const B=R[P+0],N=R[P+1],A=R[P+2];f.push(B,N,N,A,A,B)}}else if(x!==void 0){const R=x.array;S=x.version;for(let P=0,b=R.length/3-1;P<b;P+=3){const B=P+0,N=P+1,A=P+2;f.push(B,N,N,A,A,B)}}else return;const v=new(Cf(f)?Df:Lf)(f,1);v.version=S;const m=r.get(u);m&&t.remove(m),r.set(u,v)}function d(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&h(u)}else h(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:d}}function Ov(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function h(f,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,f*o,x),e.update(p,n,x))}function d(f,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,x);let v=0;for(let m=0;m<x;m++)v+=p[m];e.update(v,n,1)}function u(f,p,x,S){if(x===0)return;const v=t.get("WEBGL_multi_draw");if(v===null)for(let m=0;m<f.length;m++)h(f[m]/o,p[m],S[m]);else{v.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,S,0,x);let m=0;for(let R=0;R<x;R++)m+=p[R]*S[R];e.update(m,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function kv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function zv(i,t,e){const n=new WeakMap,s=new je;function r(o,a,c){const h=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0;let f=n.get(a);if(f===void 0||f.count!==u){let w=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",w)};var p=w;f!==void 0&&f.texture.dispose();const x=a.morphAttributes.position!==void 0,S=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],R=a.morphAttributes.normal||[],P=a.morphAttributes.color||[];let b=0;x===!0&&(b=1),S===!0&&(b=2),v===!0&&(b=3);let B=a.attributes.position.count*b,N=1;B>t.maxTextureSize&&(N=Math.ceil(B/t.maxTextureSize),B=t.maxTextureSize);const A=new Float32Array(B*N*4*u),I=new Rf(A,B,N,u);I.type=Hi,I.needsUpdate=!0;const T=b*4;for(let z=0;z<u;z++){const et=m[z],tt=R[z],ht=P[z],ft=B*N*4*z;for(let dt=0;dt<et.count;dt++){const _t=dt*T;x===!0&&(s.fromBufferAttribute(et,dt),A[ft+_t+0]=s.x,A[ft+_t+1]=s.y,A[ft+_t+2]=s.z,A[ft+_t+3]=0),S===!0&&(s.fromBufferAttribute(tt,dt),A[ft+_t+4]=s.x,A[ft+_t+5]=s.y,A[ft+_t+6]=s.z,A[ft+_t+7]=0),v===!0&&(s.fromBufferAttribute(ht,dt),A[ft+_t+8]=s.x,A[ft+_t+9]=s.y,A[ft+_t+10]=s.z,A[ft+_t+11]=ht.itemSize===4?s.w:1)}}f={count:u,texture:I,size:new ct(B,N)},n.set(a,f),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let x=0;for(let v=0;v<h.length;v++)x+=h[v];const S=a.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",S),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Bv(i,t,e,n){let s=new WeakMap;function r(c){const h=n.render.frame,d=c.geometry,u=t.get(c,d);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function a(c){const h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const jf=new kn,Lu=new zf(1,1),Qf=new Rf,tp=new Tm,ep=new Nf,Du=[],Iu=[],Uu=new Float32Array(16),Nu=new Float32Array(9),Fu=new Float32Array(4);function Jr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Du[s];if(r===void 0&&(r=new Float32Array(s),Du[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ul(i,t){let e=Iu[t];e===void 0&&(e=new Int32Array(t),Iu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Hv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Gv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2fv(this.addr,t),bn(e,t)}}function Vv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;i.uniform3fv(this.addr,t),bn(e,t)}}function Wv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4fv(this.addr,t),bn(e,t)}}function Xv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;Fu.set(n),i.uniformMatrix2fv(this.addr,!1,Fu),bn(e,n)}}function qv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;Nu.set(n),i.uniformMatrix3fv(this.addr,!1,Nu),bn(e,n)}}function Yv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;Uu.set(n),i.uniformMatrix4fv(this.addr,!1,Uu),bn(e,n)}}function Zv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function $v(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2iv(this.addr,t),bn(e,t)}}function Kv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3iv(this.addr,t),bn(e,t)}}function Jv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4iv(this.addr,t),bn(e,t)}}function jv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Qv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2uiv(this.addr,t),bn(e,t)}}function t2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3uiv(this.addr,t),bn(e,t)}}function e2(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4uiv(this.addr,t),bn(e,t)}}function n2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lu.compareFunction=Af,r=Lu):r=jf,e.setTexture2D(t||r,s)}function i2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||tp,s)}function s2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ep,s)}function r2(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Qf,s)}function o2(i){switch(i){case 5126:return Hv;case 35664:return Gv;case 35665:return Vv;case 35666:return Wv;case 35674:return Xv;case 35675:return qv;case 35676:return Yv;case 5124:case 35670:return Zv;case 35667:case 35671:return $v;case 35668:case 35672:return Kv;case 35669:case 35673:return Jv;case 5125:return jv;case 36294:return Qv;case 36295:return t2;case 36296:return e2;case 35678:case 36198:case 36298:case 36306:case 35682:return n2;case 35679:case 36299:case 36307:return i2;case 35680:case 36300:case 36308:case 36293:return s2;case 36289:case 36303:case 36311:case 36292:return r2}}function a2(i,t){i.uniform1fv(this.addr,t)}function l2(i,t){const e=Jr(t,this.size,2);i.uniform2fv(this.addr,e)}function c2(i,t){const e=Jr(t,this.size,3);i.uniform3fv(this.addr,e)}function h2(i,t){const e=Jr(t,this.size,4);i.uniform4fv(this.addr,e)}function d2(i,t){const e=Jr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function u2(i,t){const e=Jr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function f2(i,t){const e=Jr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function p2(i,t){i.uniform1iv(this.addr,t)}function m2(i,t){i.uniform2iv(this.addr,t)}function g2(i,t){i.uniform3iv(this.addr,t)}function _2(i,t){i.uniform4iv(this.addr,t)}function v2(i,t){i.uniform1uiv(this.addr,t)}function x2(i,t){i.uniform2uiv(this.addr,t)}function M2(i,t){i.uniform3uiv(this.addr,t)}function y2(i,t){i.uniform4uiv(this.addr,t)}function S2(i,t,e){const n=this.cache,s=t.length,r=ul(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||jf,r[o])}function b2(i,t,e){const n=this.cache,s=t.length,r=ul(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||tp,r[o])}function w2(i,t,e){const n=this.cache,s=t.length,r=ul(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ep,r[o])}function E2(i,t,e){const n=this.cache,s=t.length,r=ul(e,s);Sn(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Qf,r[o])}function T2(i){switch(i){case 5126:return a2;case 35664:return l2;case 35665:return c2;case 35666:return h2;case 35674:return d2;case 35675:return u2;case 35676:return f2;case 5124:case 35670:return p2;case 35667:case 35671:return m2;case 35668:case 35672:return g2;case 35669:case 35673:return _2;case 5125:return v2;case 36294:return x2;case 36295:return M2;case 36296:return y2;case 35678:case 36198:case 36298:case 36306:case 35682:return S2;case 35679:case 36299:case 36307:return b2;case 35680:case 36300:case 36308:case 36293:return w2;case 36289:case 36303:case 36311:case 36292:return E2}}class A2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=o2(e.type)}}class C2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=T2(e.type)}}class R2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const cc=/(\w+)(\])?(\[|\.)?/g;function Ou(i,t){i.seq.push(t),i.map[t.id]=t}function P2(i,t,e){const n=i.name,s=n.length;for(cc.lastIndex=0;;){const r=cc.exec(n),o=cc.lastIndex;let a=r[1];const c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){Ou(e,h===void 0?new A2(a,i,t):new C2(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new R2(a),Ou(e,u)),e=u}}}class Za{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);P2(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function ku(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const L2=37297;let D2=0;function I2(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const zu=new _e;function U2(i){Ve._getMatrix(zu,Ve.workingColorSpace,i);const t=`mat3( ${zu.elements.map(e=>e.toFixed(4))} )`;switch(Ve.getTransfer(i)){case ja:return[t,"LinearTransferOETF"];case Je:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Bu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+I2(i.getShaderSource(t),o)}else return s}function N2(i,t){const e=U2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function F2(i,t){let e;switch(t){case k0:e="Linear";break;case z0:e="Reinhard";break;case B0:e="Cineon";break;case pf:e="ACESFilmic";break;case G0:e="AgX";break;case V0:e="Neutral";break;case H0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ua=new F;function O2(){Ve.getLuminanceCoefficients(Ua);const i=Ua.x.toFixed(4),t=Ua.y.toFixed(4),e=Ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(So).join(`
`)}function z2(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function B2(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function So(i){return i!==""}function Hu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const H2=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(i){return i.replace(H2,V2)}const G2=new Map;function V2(i,t){let e=Me[t];if(e===void 0){const n=G2.get(t);if(n!==void 0)e=Me[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yh(e)}const W2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vu(i){return i.replace(W2,X2)}function X2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function q2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===df?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===uf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fi&&(t="SHADOWMAP_TYPE_VSM"),t}function Y2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Vr:case Wr:t="ENVMAP_TYPE_CUBE";break;case cl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Z2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Wr:t="ENVMAP_MODE_REFRACTION";break}return t}function $2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ff:t="ENVMAP_BLENDING_MULTIPLY";break;case F0:t="ENVMAP_BLENDING_MIX";break;case O0:t="ENVMAP_BLENDING_ADD";break}return t}function K2(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function J2(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=q2(e),h=Y2(e),d=Z2(e),u=$2(e),f=K2(e),p=k2(e),x=z2(r),S=s.createProgram();let v,m,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(So).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(So).join(`
`),m.length>0&&(m+=`
`)):(v=[Wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(So).join(`
`),m=[Wu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xs?"#define TONE_MAPPING":"",e.toneMapping!==xs?Me.tonemapping_pars_fragment:"",e.toneMapping!==xs?F2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,N2("linearToOutputTexel",e.outputColorSpace),O2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(So).join(`
`)),o=yh(o),o=Hu(o,e),o=Gu(o,e),a=yh(a),a=Hu(a,e),a=Gu(a,e),o=Vu(o),a=Vu(a),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Bd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const P=R+v+o,b=R+m+a,B=ku(s,s.VERTEX_SHADER,P),N=ku(s,s.FRAGMENT_SHADER,b);s.attachShader(S,B),s.attachShader(S,N),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function A(z){if(i.debug.checkShaderErrors){const et=s.getProgramInfoLog(S).trim(),tt=s.getShaderInfoLog(B).trim(),ht=s.getShaderInfoLog(N).trim();let ft=!0,dt=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(ft=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,B,N);else{const _t=Bu(s,B,"vertex"),at=Bu(s,N,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+et+`
`+_t+`
`+at)}else et!==""?console.warn("THREE.WebGLProgram: Program Info Log:",et):(tt===""||ht==="")&&(dt=!1);dt&&(z.diagnostics={runnable:ft,programLog:et,vertexShader:{log:tt,prefix:v},fragmentShader:{log:ht,prefix:m}})}s.deleteShader(B),s.deleteShader(N),I=new Za(s,S),T=B2(s,S)}let I;this.getUniforms=function(){return I===void 0&&A(this),I};let T;this.getAttributes=function(){return T===void 0&&A(this),T};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(S,L2)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=D2++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=B,this.fragmentShader=N,this}let j2=0;class Q2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new tx(t),e.set(t,n)),n}}class tx{constructor(t){this.id=j2++,this.code=t,this.usedTimes=0}}function ex(i,t,e,n,s,r,o){const a=new Nh,c=new Q2,h=new Set,d=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(T){return h.add(T),T===0?"uv":`uv${T}`}function v(T,w,z,et,tt){const ht=et.fog,ft=tt.geometry,dt=T.isMeshStandardMaterial?et.environment:null,_t=(T.isMeshStandardMaterial?e:t).get(T.envMap||dt),at=_t&&_t.mapping===cl?_t.image.height:null,Pt=x[T.type];T.precision!==null&&(p=s.getMaxPrecision(T.precision),p!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",p,"instead."));const Ht=ft.morphAttributes.position||ft.morphAttributes.normal||ft.morphAttributes.color,Yt=Ht!==void 0?Ht.length:0;let Lt=0;ft.morphAttributes.position!==void 0&&(Lt=1),ft.morphAttributes.normal!==void 0&&(Lt=2),ft.morphAttributes.color!==void 0&&(Lt=3);let Qt,j,wt,Vt;if(Pt){const we=yi[Pt];Qt=we.vertexShader,j=we.fragmentShader}else Qt=T.vertexShader,j=T.fragmentShader,c.update(T),wt=c.getVertexShaderID(T),Vt=c.getFragmentShaderID(T);const Ot=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),Te=tt.isInstancedMesh===!0,ie=tt.isBatchedMesh===!0,Ae=!!T.map,ze=!!T.matcap,ve=!!_t,k=!!T.aoMap,Re=!!T.lightMap,mt=!!T.bumpMap,gt=!!T.normalMap,U=!!T.displacementMap,l=!!T.emissiveMap,E=!!T.metalnessMap,_=!!T.roughnessMap,g=T.anisotropy>0,L=T.clearcoat>0,O=T.dispersion>0,V=T.iridescence>0,q=T.sheen>0,st=T.transmission>0,lt=g&&!!T.anisotropyMap,Rt=L&&!!T.clearcoatMap,se=L&&!!T.clearcoatNormalMap,yt=L&&!!T.clearcoatRoughnessMap,bt=V&&!!T.iridescenceMap,kt=V&&!!T.iridescenceThicknessMap,Jt=q&&!!T.sheenColorMap,Xt=q&&!!T.sheenRoughnessMap,ye=!!T.specularMap,ue=!!T.specularColorMap,Ke=!!T.specularIntensityMap,Y=st&&!!T.transmissionMap,Gt=st&&!!T.thicknessMap,ut=!!T.gradientMap,vt=!!T.alphaMap,Wt=T.alphaTest>0,Ft=!!T.alphaHash,ae=!!T.extensions;let Ye=xs;T.toneMapped&&(Ot===null||Ot.isXRRenderTarget===!0)&&(Ye=i.toneMapping);const vn={shaderID:Pt,shaderType:T.type,shaderName:T.name,vertexShader:Qt,fragmentShader:j,defines:T.defines,customVertexShaderID:wt,customFragmentShaderID:Vt,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:p,batching:ie,batchingColor:ie&&tt._colorsTexture!==null,instancing:Te,instancingColor:Te&&tt.instanceColor!==null,instancingMorph:Te&&tt.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ot===null?i.outputColorSpace:Ot.isXRRenderTarget===!0?Ot.texture.colorSpace:Xr,alphaToCoverage:!!T.alphaToCoverage,map:Ae,matcap:ze,envMap:ve,envMapMode:ve&&_t.mapping,envMapCubeUVHeight:at,aoMap:k,lightMap:Re,bumpMap:mt,normalMap:gt,displacementMap:f&&U,emissiveMap:l,normalMapObjectSpace:gt&&T.normalMapType===Y0,normalMapTangentSpace:gt&&T.normalMapType===Tf,metalnessMap:E,roughnessMap:_,anisotropy:g,anisotropyMap:lt,clearcoat:L,clearcoatMap:Rt,clearcoatNormalMap:se,clearcoatRoughnessMap:yt,dispersion:O,iridescence:V,iridescenceMap:bt,iridescenceThicknessMap:kt,sheen:q,sheenColorMap:Jt,sheenRoughnessMap:Xt,specularMap:ye,specularColorMap:ue,specularIntensityMap:Ke,transmission:st,transmissionMap:Y,thicknessMap:Gt,gradientMap:ut,opaque:T.transparent===!1&&T.blending===Or&&T.alphaToCoverage===!1,alphaMap:vt,alphaTest:Wt,alphaHash:Ft,combine:T.combine,mapUv:Ae&&S(T.map.channel),aoMapUv:k&&S(T.aoMap.channel),lightMapUv:Re&&S(T.lightMap.channel),bumpMapUv:mt&&S(T.bumpMap.channel),normalMapUv:gt&&S(T.normalMap.channel),displacementMapUv:U&&S(T.displacementMap.channel),emissiveMapUv:l&&S(T.emissiveMap.channel),metalnessMapUv:E&&S(T.metalnessMap.channel),roughnessMapUv:_&&S(T.roughnessMap.channel),anisotropyMapUv:lt&&S(T.anisotropyMap.channel),clearcoatMapUv:Rt&&S(T.clearcoatMap.channel),clearcoatNormalMapUv:se&&S(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&S(T.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&S(T.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&S(T.iridescenceThicknessMap.channel),sheenColorMapUv:Jt&&S(T.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&S(T.sheenRoughnessMap.channel),specularMapUv:ye&&S(T.specularMap.channel),specularColorMapUv:ue&&S(T.specularColorMap.channel),specularIntensityMapUv:Ke&&S(T.specularIntensityMap.channel),transmissionMapUv:Y&&S(T.transmissionMap.channel),thicknessMapUv:Gt&&S(T.thicknessMap.channel),alphaMapUv:vt&&S(T.alphaMap.channel),vertexTangents:!!ft.attributes.tangent&&(gt||g),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!ft.attributes.color&&ft.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!ft.attributes.uv&&(Ae||vt),fog:!!ht,useFog:T.fog===!0,fogExp2:!!ht&&ht.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:re,skinning:tt.isSkinnedMesh===!0,morphTargets:ft.morphAttributes.position!==void 0,morphNormals:ft.morphAttributes.normal!==void 0,morphColors:ft.morphAttributes.color!==void 0,morphTargetsCount:Yt,morphTextureStride:Lt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:Ae&&T.map.isVideoTexture===!0&&Ve.getTransfer(T.map.colorSpace)===Je,decodeVideoTextureEmissive:l&&T.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(T.emissiveMap.colorSpace)===Je,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===On,flipSided:T.side===Vn,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:ae&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&T.extensions.multiDraw===!0||ie)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return vn.vertexUv1s=h.has(1),vn.vertexUv2s=h.has(2),vn.vertexUv3s=h.has(3),h.clear(),vn}function m(T){const w=[];if(T.shaderID?w.push(T.shaderID):(w.push(T.customVertexShaderID),w.push(T.customFragmentShaderID)),T.defines!==void 0)for(const z in T.defines)w.push(z),w.push(T.defines[z]);return T.isRawShaderMaterial===!1&&(R(w,T),P(w,T),w.push(i.outputColorSpace)),w.push(T.customProgramCacheKey),w.join()}function R(T,w){T.push(w.precision),T.push(w.outputColorSpace),T.push(w.envMapMode),T.push(w.envMapCubeUVHeight),T.push(w.mapUv),T.push(w.alphaMapUv),T.push(w.lightMapUv),T.push(w.aoMapUv),T.push(w.bumpMapUv),T.push(w.normalMapUv),T.push(w.displacementMapUv),T.push(w.emissiveMapUv),T.push(w.metalnessMapUv),T.push(w.roughnessMapUv),T.push(w.anisotropyMapUv),T.push(w.clearcoatMapUv),T.push(w.clearcoatNormalMapUv),T.push(w.clearcoatRoughnessMapUv),T.push(w.iridescenceMapUv),T.push(w.iridescenceThicknessMapUv),T.push(w.sheenColorMapUv),T.push(w.sheenRoughnessMapUv),T.push(w.specularMapUv),T.push(w.specularColorMapUv),T.push(w.specularIntensityMapUv),T.push(w.transmissionMapUv),T.push(w.thicknessMapUv),T.push(w.combine),T.push(w.fogExp2),T.push(w.sizeAttenuation),T.push(w.morphTargetsCount),T.push(w.morphAttributeCount),T.push(w.numDirLights),T.push(w.numPointLights),T.push(w.numSpotLights),T.push(w.numSpotLightMaps),T.push(w.numHemiLights),T.push(w.numRectAreaLights),T.push(w.numDirLightShadows),T.push(w.numPointLightShadows),T.push(w.numSpotLightShadows),T.push(w.numSpotLightShadowsWithMaps),T.push(w.numLightProbes),T.push(w.shadowMapType),T.push(w.toneMapping),T.push(w.numClippingPlanes),T.push(w.numClipIntersection),T.push(w.depthPacking)}function P(T,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),T.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),T.push(a.mask)}function b(T){const w=x[T.type];let z;if(w){const et=yi[w];z=zm.clone(et.uniforms)}else z=T.uniforms;return z}function B(T,w){let z;for(let et=0,tt=d.length;et<tt;et++){const ht=d[et];if(ht.cacheKey===w){z=ht,++z.usedTimes;break}}return z===void 0&&(z=new J2(i,w,T,r),d.push(z)),z}function N(T){if(--T.usedTimes===0){const w=d.indexOf(T);d[w]=d[d.length-1],d.pop(),T.destroy()}}function A(T){c.remove(T)}function I(){c.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:b,acquireProgram:B,releaseProgram:N,releaseShaderCache:A,programs:d,dispose:I}}function nx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ix(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Xu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function qu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,p,x,S,v){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:p,groupOrder:x,renderOrder:u.renderOrder,z:S,group:v},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=p,m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=S,m.group=v),t++,m}function a(u,f,p,x,S,v){const m=o(u,f,p,x,S,v);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):e.push(m)}function c(u,f,p,x,S,v){const m=o(u,f,p,x,S,v);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function h(u,f){e.length>1&&e.sort(u||ix),n.length>1&&n.sort(f||Xu),s.length>1&&s.sort(f||Xu)}function d(){for(let u=t,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:d,sort:h}}function sx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new qu,i.set(n,[o])):s>=r.length?(o=new qu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function rx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new Kt};break;case"SpotLight":e={position:new F,direction:new F,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new F,halfWidth:new F,halfHeight:new F};break}return i[t.id]=e,e}}}function ox(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let ax=0;function lx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cx(i){const t=new rx,e=ox(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new F);const s=new F,r=new Qe,o=new Qe;function a(h){let d=0,u=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let p=0,x=0,S=0,v=0,m=0,R=0,P=0,b=0,B=0,N=0,A=0;h.sort(lx);for(let T=0,w=h.length;T<w;T++){const z=h[T],et=z.color,tt=z.intensity,ht=z.distance,ft=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)d+=et.r*tt,u+=et.g*tt,f+=et.b*tt;else if(z.isLightProbe){for(let dt=0;dt<9;dt++)n.probe[dt].addScaledVector(z.sh.coefficients[dt],tt);A++}else if(z.isDirectionalLight){const dt=t.get(z);if(dt.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){const _t=z.shadow,at=e.get(z);at.shadowIntensity=_t.intensity,at.shadowBias=_t.bias,at.shadowNormalBias=_t.normalBias,at.shadowRadius=_t.radius,at.shadowMapSize=_t.mapSize,n.directionalShadow[p]=at,n.directionalShadowMap[p]=ft,n.directionalShadowMatrix[p]=z.shadow.matrix,R++}n.directional[p]=dt,p++}else if(z.isSpotLight){const dt=t.get(z);dt.position.setFromMatrixPosition(z.matrixWorld),dt.color.copy(et).multiplyScalar(tt),dt.distance=ht,dt.coneCos=Math.cos(z.angle),dt.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),dt.decay=z.decay,n.spot[S]=dt;const _t=z.shadow;if(z.map&&(n.spotLightMap[B]=z.map,B++,_t.updateMatrices(z),z.castShadow&&N++),n.spotLightMatrix[S]=_t.matrix,z.castShadow){const at=e.get(z);at.shadowIntensity=_t.intensity,at.shadowBias=_t.bias,at.shadowNormalBias=_t.normalBias,at.shadowRadius=_t.radius,at.shadowMapSize=_t.mapSize,n.spotShadow[S]=at,n.spotShadowMap[S]=ft,b++}S++}else if(z.isRectAreaLight){const dt=t.get(z);dt.color.copy(et).multiplyScalar(tt),dt.halfWidth.set(z.width*.5,0,0),dt.halfHeight.set(0,z.height*.5,0),n.rectArea[v]=dt,v++}else if(z.isPointLight){const dt=t.get(z);if(dt.color.copy(z.color).multiplyScalar(z.intensity),dt.distance=z.distance,dt.decay=z.decay,z.castShadow){const _t=z.shadow,at=e.get(z);at.shadowIntensity=_t.intensity,at.shadowBias=_t.bias,at.shadowNormalBias=_t.normalBias,at.shadowRadius=_t.radius,at.shadowMapSize=_t.mapSize,at.shadowCameraNear=_t.camera.near,at.shadowCameraFar=_t.camera.far,n.pointShadow[x]=at,n.pointShadowMap[x]=ft,n.pointShadowMatrix[x]=z.shadow.matrix,P++}n.point[x]=dt,x++}else if(z.isHemisphereLight){const dt=t.get(z);dt.skyColor.copy(z.color).multiplyScalar(tt),dt.groundColor.copy(z.groundColor).multiplyScalar(tt),n.hemi[m]=dt,m++}}v>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==p||I.pointLength!==x||I.spotLength!==S||I.rectAreaLength!==v||I.hemiLength!==m||I.numDirectionalShadows!==R||I.numPointShadows!==P||I.numSpotShadows!==b||I.numSpotMaps!==B||I.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=S,n.rectArea.length=v,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=P,n.pointShadowMap.length=P,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=P,n.spotLightMatrix.length=b+B-N,n.spotLightMap.length=B,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=A,I.directionalLength=p,I.pointLength=x,I.spotLength=S,I.rectAreaLength=v,I.hemiLength=m,I.numDirectionalShadows=R,I.numPointShadows=P,I.numSpotShadows=b,I.numSpotMaps=B,I.numLightProbes=A,n.version=ax++)}function c(h,d){let u=0,f=0,p=0,x=0,S=0;const v=d.matrixWorldInverse;for(let m=0,R=h.length;m<R;m++){const P=h[m];if(P.isDirectionalLight){const b=n.directional[u];b.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(v),u++}else if(P.isSpotLight){const b=n.spot[p];b.position.setFromMatrixPosition(P.matrixWorld),b.position.applyMatrix4(v),b.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(v),p++}else if(P.isRectAreaLight){const b=n.rectArea[x];b.position.setFromMatrixPosition(P.matrixWorld),b.position.applyMatrix4(v),o.identity(),r.copy(P.matrixWorld),r.premultiply(v),o.extractRotation(r),b.halfWidth.set(P.width*.5,0,0),b.halfHeight.set(0,P.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(P.isPointLight){const b=n.point[f];b.position.setFromMatrixPosition(P.matrixWorld),b.position.applyMatrix4(v),f++}else if(P.isHemisphereLight){const b=n.hemi[S];b.direction.setFromMatrixPosition(P.matrixWorld),b.direction.transformDirection(v),S++}}}return{setup:a,setupView:c,state:n}}function Yu(i){const t=new cx(i),e=[],n=[];function s(d){h.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function hx(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Yu(i),t.set(s,[a])):r>=o.length?(a=new Yu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const dx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ux=`uniform sampler2D shadow_pass;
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
}`;function fx(i,t,e){let n=new kh;const s=new ct,r=new ct,o=new je,a=new Pg({depthPacking:q0}),c=new Lg,h={},d=e.maxTextureSize,u={[ys]:Vn,[Vn]:ys,[On]:On},f=new Ss({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:dx,fragmentShader:ux}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const x=new hn;x.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new pt(x,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=df;let m=this.type;this.render=function(N,A,I){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||N.length===0)return;const T=i.getRenderTarget(),w=i.getActiveCubeFace(),z=i.getActiveMipmapLevel(),et=i.state;et.setBlending(vs),et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);const tt=m!==Fi&&this.type===Fi,ht=m===Fi&&this.type!==Fi;for(let ft=0,dt=N.length;ft<dt;ft++){const _t=N[ft],at=_t.shadow;if(at===void 0){console.warn("THREE.WebGLShadowMap:",_t,"has no shadow.");continue}if(at.autoUpdate===!1&&at.needsUpdate===!1)continue;s.copy(at.mapSize);const Pt=at.getFrameExtents();if(s.multiply(Pt),r.copy(at.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Pt.x),s.x=r.x*Pt.x,at.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Pt.y),s.y=r.y*Pt.y,at.mapSize.y=r.y)),at.map===null||tt===!0||ht===!0){const Yt=this.type!==Fi?{minFilter:_i,magFilter:_i}:{};at.map!==null&&at.map.dispose(),at.map=new nr(s.x,s.y,Yt),at.map.texture.name=_t.name+".shadowMap",at.camera.updateProjectionMatrix()}i.setRenderTarget(at.map),i.clear();const Ht=at.getViewportCount();for(let Yt=0;Yt<Ht;Yt++){const Lt=at.getViewport(Yt);o.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),et.viewport(o),at.updateMatrices(_t,Yt),n=at.getFrustum(),b(A,I,at.camera,_t,this.type)}at.isPointLightShadow!==!0&&this.type===Fi&&R(at,I),at.needsUpdate=!1}m=this.type,v.needsUpdate=!1,i.setRenderTarget(T,w,z)};function R(N,A){const I=t.update(S);f.defines.VSM_SAMPLES!==N.blurSamples&&(f.defines.VSM_SAMPLES=N.blurSamples,p.defines.VSM_SAMPLES=N.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),N.mapPass===null&&(N.mapPass=new nr(s.x,s.y)),f.uniforms.shadow_pass.value=N.map.texture,f.uniforms.resolution.value=N.mapSize,f.uniforms.radius.value=N.radius,i.setRenderTarget(N.mapPass),i.clear(),i.renderBufferDirect(A,null,I,f,S,null),p.uniforms.shadow_pass.value=N.mapPass.texture,p.uniforms.resolution.value=N.mapSize,p.uniforms.radius.value=N.radius,i.setRenderTarget(N.map),i.clear(),i.renderBufferDirect(A,null,I,p,S,null)}function P(N,A,I,T){let w=null;const z=I.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(z!==void 0)w=z;else if(w=I.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const et=w.uuid,tt=A.uuid;let ht=h[et];ht===void 0&&(ht={},h[et]=ht);let ft=ht[tt];ft===void 0&&(ft=w.clone(),ht[tt]=ft,A.addEventListener("dispose",B)),w=ft}if(w.visible=A.visible,w.wireframe=A.wireframe,T===Fi?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:u[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,I.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const et=i.properties.get(w);et.light=I}return w}function b(N,A,I,T,w){if(N.visible===!1)return;if(N.layers.test(A.layers)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&w===Fi)&&(!N.frustumCulled||n.intersectsObject(N))){N.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,N.matrixWorld);const tt=t.update(N),ht=N.material;if(Array.isArray(ht)){const ft=tt.groups;for(let dt=0,_t=ft.length;dt<_t;dt++){const at=ft[dt],Pt=ht[at.materialIndex];if(Pt&&Pt.visible){const Ht=P(N,Pt,T,w);N.onBeforeShadow(i,N,A,I,tt,Ht,at),i.renderBufferDirect(I,null,tt,Ht,N,at),N.onAfterShadow(i,N,A,I,tt,Ht,at)}}}else if(ht.visible){const ft=P(N,ht,T,w);N.onBeforeShadow(i,N,A,I,tt,ft,null),i.renderBufferDirect(I,null,tt,ft,N,null),N.onAfterShadow(i,N,A,I,tt,ft,null)}}const et=N.children;for(let tt=0,ht=et.length;tt<ht;tt++)b(et[tt],A,I,T,w)}function B(N){N.target.removeEventListener("dispose",B);for(const I in h){const T=h[I],w=N.target.uuid;w in T&&(T[w].dispose(),delete T[w])}}}const px={[Lc]:Dc,[Ic]:Fc,[Uc]:Oc,[Gr]:Nc,[Dc]:Lc,[Fc]:Ic,[Oc]:Uc,[Nc]:Gr};function mx(i,t){function e(){let Y=!1;const Gt=new je;let ut=null;const vt=new je(0,0,0,0);return{setMask:function(Wt){ut!==Wt&&!Y&&(i.colorMask(Wt,Wt,Wt,Wt),ut=Wt)},setLocked:function(Wt){Y=Wt},setClear:function(Wt,Ft,ae,Ye,vn){vn===!0&&(Wt*=Ye,Ft*=Ye,ae*=Ye),Gt.set(Wt,Ft,ae,Ye),vt.equals(Gt)===!1&&(i.clearColor(Wt,Ft,ae,Ye),vt.copy(Gt))},reset:function(){Y=!1,ut=null,vt.set(-1,0,0,0)}}}function n(){let Y=!1,Gt=!1,ut=null,vt=null,Wt=null;return{setReversed:function(Ft){if(Gt!==Ft){const ae=t.get("EXT_clip_control");Ft?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),Gt=Ft;const Ye=Wt;Wt=null,this.setClear(Ye)}},getReversed:function(){return Gt},setTest:function(Ft){Ft?Ot(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(Ft){ut!==Ft&&!Y&&(i.depthMask(Ft),ut=Ft)},setFunc:function(Ft){if(Gt&&(Ft=px[Ft]),vt!==Ft){switch(Ft){case Lc:i.depthFunc(i.NEVER);break;case Dc:i.depthFunc(i.ALWAYS);break;case Ic:i.depthFunc(i.LESS);break;case Gr:i.depthFunc(i.LEQUAL);break;case Uc:i.depthFunc(i.EQUAL);break;case Nc:i.depthFunc(i.GEQUAL);break;case Fc:i.depthFunc(i.GREATER);break;case Oc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Ft}},setLocked:function(Ft){Y=Ft},setClear:function(Ft){Wt!==Ft&&(Gt&&(Ft=1-Ft),i.clearDepth(Ft),Wt=Ft)},reset:function(){Y=!1,ut=null,vt=null,Wt=null,Gt=!1}}}function s(){let Y=!1,Gt=null,ut=null,vt=null,Wt=null,Ft=null,ae=null,Ye=null,vn=null;return{setTest:function(we){Y||(we?Ot(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(we){Gt!==we&&!Y&&(i.stencilMask(we),Gt=we)},setFunc:function(we,fn,An){(ut!==we||vt!==fn||Wt!==An)&&(i.stencilFunc(we,fn,An),ut=we,vt=fn,Wt=An)},setOp:function(we,fn,An){(Ft!==we||ae!==fn||Ye!==An)&&(i.stencilOp(we,fn,An),Ft=we,ae=fn,Ye=An)},setLocked:function(we){Y=we},setClear:function(we){vn!==we&&(i.clearStencil(we),vn=we)},reset:function(){Y=!1,Gt=null,ut=null,vt=null,Wt=null,Ft=null,ae=null,Ye=null,vn=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,h=new WeakMap;let d={},u={},f=new WeakMap,p=[],x=null,S=!1,v=null,m=null,R=null,P=null,b=null,B=null,N=null,A=new Kt(0,0,0),I=0,T=!1,w=null,z=null,et=null,tt=null,ht=null;const ft=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let dt=!1,_t=0;const at=i.getParameter(i.VERSION);at.indexOf("WebGL")!==-1?(_t=parseFloat(/^WebGL (\d)/.exec(at)[1]),dt=_t>=1):at.indexOf("OpenGL ES")!==-1&&(_t=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),dt=_t>=2);let Pt=null,Ht={};const Yt=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),Qt=new je().fromArray(Yt),j=new je().fromArray(Lt);function wt(Y,Gt,ut,vt){const Wt=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(Y,Ft),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ae=0;ae<ut;ae++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Gt,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,Wt):i.texImage2D(Gt+ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Wt);return Ft}const Vt={};Vt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Ot(i.DEPTH_TEST),o.setFunc(Gr),mt(!1),gt(Fd),Ot(i.CULL_FACE),k(vs);function Ot(Y){d[Y]!==!0&&(i.enable(Y),d[Y]=!0)}function re(Y){d[Y]!==!1&&(i.disable(Y),d[Y]=!1)}function Te(Y,Gt){return u[Y]!==Gt?(i.bindFramebuffer(Y,Gt),u[Y]=Gt,Y===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Gt),Y===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Gt),!0):!1}function ie(Y,Gt){let ut=p,vt=!1;if(Y){ut=f.get(Gt),ut===void 0&&(ut=[],f.set(Gt,ut));const Wt=Y.textures;if(ut.length!==Wt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,ae=Wt.length;Ft<ae;Ft++)ut[Ft]=i.COLOR_ATTACHMENT0+Ft;ut.length=Wt.length,vt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,vt=!0);vt&&i.drawBuffers(ut)}function Ae(Y){return x!==Y?(i.useProgram(Y),x=Y,!0):!1}const ze={[Hs]:i.FUNC_ADD,[x0]:i.FUNC_SUBTRACT,[M0]:i.FUNC_REVERSE_SUBTRACT};ze[y0]=i.MIN,ze[S0]=i.MAX;const ve={[b0]:i.ZERO,[w0]:i.ONE,[E0]:i.SRC_COLOR,[Rc]:i.SRC_ALPHA,[L0]:i.SRC_ALPHA_SATURATE,[R0]:i.DST_COLOR,[A0]:i.DST_ALPHA,[T0]:i.ONE_MINUS_SRC_COLOR,[Pc]:i.ONE_MINUS_SRC_ALPHA,[P0]:i.ONE_MINUS_DST_COLOR,[C0]:i.ONE_MINUS_DST_ALPHA,[D0]:i.CONSTANT_COLOR,[I0]:i.ONE_MINUS_CONSTANT_COLOR,[U0]:i.CONSTANT_ALPHA,[N0]:i.ONE_MINUS_CONSTANT_ALPHA};function k(Y,Gt,ut,vt,Wt,Ft,ae,Ye,vn,we){if(Y===vs){S===!0&&(re(i.BLEND),S=!1);return}if(S===!1&&(Ot(i.BLEND),S=!0),Y!==v0){if(Y!==v||we!==T){if((m!==Hs||b!==Hs)&&(i.blendEquation(i.FUNC_ADD),m=Hs,b=Hs),we)switch(Y){case Or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ja:i.blendFunc(i.ONE,i.ONE);break;case Od:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kd:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ja:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Od:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kd:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}R=null,P=null,B=null,N=null,A.set(0,0,0),I=0,v=Y,T=we}return}Wt=Wt||Gt,Ft=Ft||ut,ae=ae||vt,(Gt!==m||Wt!==b)&&(i.blendEquationSeparate(ze[Gt],ze[Wt]),m=Gt,b=Wt),(ut!==R||vt!==P||Ft!==B||ae!==N)&&(i.blendFuncSeparate(ve[ut],ve[vt],ve[Ft],ve[ae]),R=ut,P=vt,B=Ft,N=ae),(Ye.equals(A)===!1||vn!==I)&&(i.blendColor(Ye.r,Ye.g,Ye.b,vn),A.copy(Ye),I=vn),v=Y,T=!1}function Re(Y,Gt){Y.side===On?re(i.CULL_FACE):Ot(i.CULL_FACE);let ut=Y.side===Vn;Gt&&(ut=!ut),mt(ut),Y.blending===Or&&Y.transparent===!1?k(vs):k(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);const vt=Y.stencilWrite;a.setTest(vt),vt&&(a.setMask(Y.stencilWriteMask),a.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),a.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),l(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Ot(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(Y){w!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),w=Y)}function gt(Y){Y!==g0?(Ot(i.CULL_FACE),Y!==z&&(Y===Fd?i.cullFace(i.BACK):Y===_0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),z=Y}function U(Y){Y!==et&&(dt&&i.lineWidth(Y),et=Y)}function l(Y,Gt,ut){Y?(Ot(i.POLYGON_OFFSET_FILL),(tt!==Gt||ht!==ut)&&(i.polygonOffset(Gt,ut),tt=Gt,ht=ut)):re(i.POLYGON_OFFSET_FILL)}function E(Y){Y?Ot(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function _(Y){Y===void 0&&(Y=i.TEXTURE0+ft-1),Pt!==Y&&(i.activeTexture(Y),Pt=Y)}function g(Y,Gt,ut){ut===void 0&&(Pt===null?ut=i.TEXTURE0+ft-1:ut=Pt);let vt=Ht[ut];vt===void 0&&(vt={type:void 0,texture:void 0},Ht[ut]=vt),(vt.type!==Y||vt.texture!==Gt)&&(Pt!==ut&&(i.activeTexture(ut),Pt=ut),i.bindTexture(Y,Gt||Vt[Y]),vt.type=Y,vt.texture=Gt)}function L(){const Y=Ht[Pt];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function O(){try{i.compressedTexImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function q(){try{i.texSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function st(){try{i.texSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function lt(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Rt(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function se(){try{i.texStorage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function yt(){try{i.texStorage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function bt(){try{i.texImage2D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function kt(){try{i.texImage3D(...arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Jt(Y){Qt.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),Qt.copy(Y))}function Xt(Y){j.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),j.copy(Y))}function ye(Y,Gt){let ut=h.get(Gt);ut===void 0&&(ut=new WeakMap,h.set(Gt,ut));let vt=ut.get(Y);vt===void 0&&(vt=i.getUniformBlockIndex(Gt,Y.name),ut.set(Y,vt))}function ue(Y,Gt){const vt=h.get(Gt).get(Y);c.get(Gt)!==vt&&(i.uniformBlockBinding(Gt,vt,Y.__bindingPointIndex),c.set(Gt,vt))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},Pt=null,Ht={},u={},f=new WeakMap,p=[],x=null,S=!1,v=null,m=null,R=null,P=null,b=null,B=null,N=null,A=new Kt(0,0,0),I=0,T=!1,w=null,z=null,et=null,tt=null,ht=null,Qt.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Ot,disable:re,bindFramebuffer:Te,drawBuffers:ie,useProgram:Ae,setBlending:k,setMaterial:Re,setFlipSided:mt,setCullFace:gt,setLineWidth:U,setPolygonOffset:l,setScissorTest:E,activeTexture:_,bindTexture:g,unbindTexture:L,compressedTexImage2D:O,compressedTexImage3D:V,texImage2D:bt,texImage3D:kt,updateUBOMapping:ye,uniformBlockBinding:ue,texStorage2D:se,texStorage3D:yt,texSubImage2D:q,texSubImage3D:st,compressedTexSubImage2D:lt,compressedTexSubImage3D:Rt,scissor:Jt,viewport:Xt,reset:Ke}}function gx(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ct,d=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(_,g){return p?new OffscreenCanvas(_,g):No("canvas")}function S(_,g,L){let O=1;const V=E(_);if((V.width>L||V.height>L)&&(O=L/Math.max(V.width,V.height)),O<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){const q=Math.floor(O*V.width),st=Math.floor(O*V.height);u===void 0&&(u=x(q,st));const lt=g?x(q,st):u;return lt.width=q,lt.height=st,lt.getContext("2d").drawImage(_,0,0,q,st),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+q+"x"+st+")."),lt}else return"data"in _&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),_;return _}function v(_){return _.generateMipmaps}function m(_){i.generateMipmap(_)}function R(_){return _.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?i.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(_,g,L,O,V=!1){if(_!==null){if(i[_]!==void 0)return i[_];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let q=g;if(g===i.RED&&(L===i.FLOAT&&(q=i.R32F),L===i.HALF_FLOAT&&(q=i.R16F),L===i.UNSIGNED_BYTE&&(q=i.R8)),g===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(q=i.R8UI),L===i.UNSIGNED_SHORT&&(q=i.R16UI),L===i.UNSIGNED_INT&&(q=i.R32UI),L===i.BYTE&&(q=i.R8I),L===i.SHORT&&(q=i.R16I),L===i.INT&&(q=i.R32I)),g===i.RG&&(L===i.FLOAT&&(q=i.RG32F),L===i.HALF_FLOAT&&(q=i.RG16F),L===i.UNSIGNED_BYTE&&(q=i.RG8)),g===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(q=i.RG8UI),L===i.UNSIGNED_SHORT&&(q=i.RG16UI),L===i.UNSIGNED_INT&&(q=i.RG32UI),L===i.BYTE&&(q=i.RG8I),L===i.SHORT&&(q=i.RG16I),L===i.INT&&(q=i.RG32I)),g===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(q=i.RGB8UI),L===i.UNSIGNED_SHORT&&(q=i.RGB16UI),L===i.UNSIGNED_INT&&(q=i.RGB32UI),L===i.BYTE&&(q=i.RGB8I),L===i.SHORT&&(q=i.RGB16I),L===i.INT&&(q=i.RGB32I)),g===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),L===i.UNSIGNED_INT&&(q=i.RGBA32UI),L===i.BYTE&&(q=i.RGBA8I),L===i.SHORT&&(q=i.RGBA16I),L===i.INT&&(q=i.RGBA32I)),g===i.RGB&&L===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),g===i.RGBA){const st=V?ja:Ve.getTransfer(O);L===i.FLOAT&&(q=i.RGBA32F),L===i.HALF_FLOAT&&(q=i.RGBA16F),L===i.UNSIGNED_BYTE&&(q=st===Je?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function b(_,g){let L;return _?g===null||g===er||g===Lo?L=i.DEPTH24_STENCIL8:g===Hi?L=i.DEPTH32F_STENCIL8:g===Po&&(L=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===er||g===Lo?L=i.DEPTH_COMPONENT24:g===Hi?L=i.DEPTH_COMPONENT32F:g===Po&&(L=i.DEPTH_COMPONENT16),L}function B(_,g){return v(_)===!0||_.isFramebufferTexture&&_.minFilter!==_i&&_.minFilter!==Tn?Math.log2(Math.max(g.width,g.height))+1:_.mipmaps!==void 0&&_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?g.mipmaps.length:1}function N(_){const g=_.target;g.removeEventListener("dispose",N),I(g),g.isVideoTexture&&d.delete(g)}function A(_){const g=_.target;g.removeEventListener("dispose",A),w(g)}function I(_){const g=n.get(_);if(g.__webglInit===void 0)return;const L=_.source,O=f.get(L);if(O){const V=O[g.__cacheKey];V.usedTimes--,V.usedTimes===0&&T(_),Object.keys(O).length===0&&f.delete(L)}n.remove(_)}function T(_){const g=n.get(_);i.deleteTexture(g.__webglTexture);const L=_.source,O=f.get(L);delete O[g.__cacheKey],o.memory.textures--}function w(_){const g=n.get(_);if(_.depthTexture&&(_.depthTexture.dispose(),n.remove(_.depthTexture)),_.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(g.__webglFramebuffer[O]))for(let V=0;V<g.__webglFramebuffer[O].length;V++)i.deleteFramebuffer(g.__webglFramebuffer[O][V]);else i.deleteFramebuffer(g.__webglFramebuffer[O]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[O])}else{if(Array.isArray(g.__webglFramebuffer))for(let O=0;O<g.__webglFramebuffer.length;O++)i.deleteFramebuffer(g.__webglFramebuffer[O]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let O=0;O<g.__webglColorRenderbuffer.length;O++)g.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[O]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const L=_.textures;for(let O=0,V=L.length;O<V;O++){const q=n.get(L[O]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(L[O])}n.remove(_)}let z=0;function et(){z=0}function tt(){const _=z;return _>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+_+" texture units while this GPU supports only "+s.maxTextures),z+=1,_}function ht(_){const g=[];return g.push(_.wrapS),g.push(_.wrapT),g.push(_.wrapR||0),g.push(_.magFilter),g.push(_.minFilter),g.push(_.anisotropy),g.push(_.internalFormat),g.push(_.format),g.push(_.type),g.push(_.generateMipmaps),g.push(_.premultiplyAlpha),g.push(_.flipY),g.push(_.unpackAlignment),g.push(_.colorSpace),g.join()}function ft(_,g){const L=n.get(_);if(_.isVideoTexture&&U(_),_.isRenderTargetTexture===!1&&_.version>0&&L.__version!==_.version){const O=_.image;if(O===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(O.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(L,_,g);return}}e.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+g)}function dt(_,g){const L=n.get(_);if(_.version>0&&L.__version!==_.version){j(L,_,g);return}e.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+g)}function _t(_,g){const L=n.get(_);if(_.version>0&&L.__version!==_.version){j(L,_,g);return}e.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+g)}function at(_,g){const L=n.get(_);if(_.version>0&&L.__version!==_.version){wt(L,_,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+g)}const Pt={[tr]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[Bc]:i.MIRRORED_REPEAT},Ht={[_i]:i.NEAREST,[W0]:i.NEAREST_MIPMAP_NEAREST,[ea]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[Cl]:i.LINEAR_MIPMAP_NEAREST,[Ys]:i.LINEAR_MIPMAP_LINEAR},Yt={[Z0]:i.NEVER,[tm]:i.ALWAYS,[$0]:i.LESS,[Af]:i.LEQUAL,[K0]:i.EQUAL,[Q0]:i.GEQUAL,[J0]:i.GREATER,[j0]:i.NOTEQUAL};function Lt(_,g){if(g.type===Hi&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===Tn||g.magFilter===Cl||g.magFilter===ea||g.magFilter===Ys||g.minFilter===Tn||g.minFilter===Cl||g.minFilter===ea||g.minFilter===Ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(_,i.TEXTURE_WRAP_S,Pt[g.wrapS]),i.texParameteri(_,i.TEXTURE_WRAP_T,Pt[g.wrapT]),(_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY)&&i.texParameteri(_,i.TEXTURE_WRAP_R,Pt[g.wrapR]),i.texParameteri(_,i.TEXTURE_MAG_FILTER,Ht[g.magFilter]),i.texParameteri(_,i.TEXTURE_MIN_FILTER,Ht[g.minFilter]),g.compareFunction&&(i.texParameteri(_,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(_,i.TEXTURE_COMPARE_FUNC,Yt[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===_i||g.minFilter!==ea&&g.minFilter!==Ys||g.type===Hi&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){const L=t.get("EXT_texture_filter_anisotropic");i.texParameterf(_,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function Qt(_,g){let L=!1;_.__webglInit===void 0&&(_.__webglInit=!0,g.addEventListener("dispose",N));const O=g.source;let V=f.get(O);V===void 0&&(V={},f.set(O,V));const q=ht(g);if(q!==_.__cacheKey){V[q]===void 0&&(V[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,L=!0),V[q].usedTimes++;const st=V[_.__cacheKey];st!==void 0&&(V[_.__cacheKey].usedTimes--,st.usedTimes===0&&T(g)),_.__cacheKey=q,_.__webglTexture=V[q].texture}return L}function j(_,g,L){let O=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(O=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(O=i.TEXTURE_3D);const V=Qt(_,g),q=g.source;e.bindTexture(O,_.__webglTexture,i.TEXTURE0+L);const st=n.get(q);if(q.version!==st.__version||V===!0){e.activeTexture(i.TEXTURE0+L);const lt=Ve.getPrimaries(Ve.workingColorSpace),Rt=g.colorSpace===ps?null:Ve.getPrimaries(g.colorSpace),se=g.colorSpace===ps||lt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let yt=S(g.image,!1,s.maxTextureSize);yt=l(g,yt);const bt=r.convert(g.format,g.colorSpace),kt=r.convert(g.type);let Jt=P(g.internalFormat,bt,kt,g.colorSpace,g.isVideoTexture);Lt(O,g);let Xt;const ye=g.mipmaps,ue=g.isVideoTexture!==!0,Ke=st.__version===void 0||V===!0,Y=q.dataReady,Gt=B(g,yt);if(g.isDepthTexture)Jt=b(g.format===Io,g.type),Ke&&(ue?e.texStorage2D(i.TEXTURE_2D,1,Jt,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,Jt,yt.width,yt.height,0,bt,kt,null));else if(g.isDataTexture)if(ye.length>0){ue&&Ke&&e.texStorage2D(i.TEXTURE_2D,Gt,Jt,ye[0].width,ye[0].height);for(let ut=0,vt=ye.length;ut<vt;ut++)Xt=ye[ut],ue?Y&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Xt.width,Xt.height,bt,kt,Xt.data):e.texImage2D(i.TEXTURE_2D,ut,Jt,Xt.width,Xt.height,0,bt,kt,Xt.data);g.generateMipmaps=!1}else ue?(Ke&&e.texStorage2D(i.TEXTURE_2D,Gt,Jt,yt.width,yt.height),Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt.width,yt.height,bt,kt,yt.data)):e.texImage2D(i.TEXTURE_2D,0,Jt,yt.width,yt.height,0,bt,kt,yt.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){ue&&Ke&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,Jt,ye[0].width,ye[0].height,yt.depth);for(let ut=0,vt=ye.length;ut<vt;ut++)if(Xt=ye[ut],g.format!==mi)if(bt!==null)if(ue){if(Y)if(g.layerUpdates.size>0){const Wt=bu(Xt.width,Xt.height,g.format,g.type);for(const Ft of g.layerUpdates){const ae=Xt.data.subarray(Ft*Wt/Xt.data.BYTES_PER_ELEMENT,(Ft+1)*Wt/Xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,Ft,Xt.width,Xt.height,1,bt,ae)}g.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Xt.width,Xt.height,yt.depth,bt,Xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,Jt,Xt.width,Xt.height,yt.depth,0,Xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?Y&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Xt.width,Xt.height,yt.depth,bt,kt,Xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,Jt,Xt.width,Xt.height,yt.depth,0,bt,kt,Xt.data)}else{ue&&Ke&&e.texStorage2D(i.TEXTURE_2D,Gt,Jt,ye[0].width,ye[0].height);for(let ut=0,vt=ye.length;ut<vt;ut++)Xt=ye[ut],g.format!==mi?bt!==null?ue?Y&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,Xt.width,Xt.height,bt,Xt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,Jt,Xt.width,Xt.height,0,Xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?Y&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Xt.width,Xt.height,bt,kt,Xt.data):e.texImage2D(i.TEXTURE_2D,ut,Jt,Xt.width,Xt.height,0,bt,kt,Xt.data)}else if(g.isDataArrayTexture)if(ue){if(Ke&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Gt,Jt,yt.width,yt.height,yt.depth),Y)if(g.layerUpdates.size>0){const ut=bu(yt.width,yt.height,g.format,g.type);for(const vt of g.layerUpdates){const Wt=yt.data.subarray(vt*ut/yt.data.BYTES_PER_ELEMENT,(vt+1)*ut/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,vt,yt.width,yt.height,1,bt,kt,Wt)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,bt,kt,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Jt,yt.width,yt.height,yt.depth,0,bt,kt,yt.data);else if(g.isData3DTexture)ue?(Ke&&e.texStorage3D(i.TEXTURE_3D,Gt,Jt,yt.width,yt.height,yt.depth),Y&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,bt,kt,yt.data)):e.texImage3D(i.TEXTURE_3D,0,Jt,yt.width,yt.height,yt.depth,0,bt,kt,yt.data);else if(g.isFramebufferTexture){if(Ke)if(ue)e.texStorage2D(i.TEXTURE_2D,Gt,Jt,yt.width,yt.height);else{let ut=yt.width,vt=yt.height;for(let Wt=0;Wt<Gt;Wt++)e.texImage2D(i.TEXTURE_2D,Wt,Jt,ut,vt,0,bt,kt,null),ut>>=1,vt>>=1}}else if(ye.length>0){if(ue&&Ke){const ut=E(ye[0]);e.texStorage2D(i.TEXTURE_2D,Gt,Jt,ut.width,ut.height)}for(let ut=0,vt=ye.length;ut<vt;ut++)Xt=ye[ut],ue?Y&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,bt,kt,Xt):e.texImage2D(i.TEXTURE_2D,ut,Jt,bt,kt,Xt);g.generateMipmaps=!1}else if(ue){if(Ke){const ut=E(yt);e.texStorage2D(i.TEXTURE_2D,Gt,Jt,ut.width,ut.height)}Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,kt,yt)}else e.texImage2D(i.TEXTURE_2D,0,Jt,bt,kt,yt);v(g)&&m(O),st.__version=q.version,g.onUpdate&&g.onUpdate(g)}_.__version=g.version}function wt(_,g,L){if(g.image.length!==6)return;const O=Qt(_,g),V=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+L);const q=n.get(V);if(V.version!==q.__version||O===!0){e.activeTexture(i.TEXTURE0+L);const st=Ve.getPrimaries(Ve.workingColorSpace),lt=g.colorSpace===ps?null:Ve.getPrimaries(g.colorSpace),Rt=g.colorSpace===ps||st===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);const se=g.isCompressedTexture||g.image[0].isCompressedTexture,yt=g.image[0]&&g.image[0].isDataTexture,bt=[];for(let vt=0;vt<6;vt++)!se&&!yt?bt[vt]=S(g.image[vt],!0,s.maxCubemapSize):bt[vt]=yt?g.image[vt].image:g.image[vt],bt[vt]=l(g,bt[vt]);const kt=bt[0],Jt=r.convert(g.format,g.colorSpace),Xt=r.convert(g.type),ye=P(g.internalFormat,Jt,Xt,g.colorSpace),ue=g.isVideoTexture!==!0,Ke=q.__version===void 0||O===!0,Y=V.dataReady;let Gt=B(g,kt);Lt(i.TEXTURE_CUBE_MAP,g);let ut;if(se){ue&&Ke&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,ye,kt.width,kt.height);for(let vt=0;vt<6;vt++){ut=bt[vt].mipmaps;for(let Wt=0;Wt<ut.length;Wt++){const Ft=ut[Wt];g.format!==mi?Jt!==null?ue?Y&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Wt,0,0,Ft.width,Ft.height,Jt,Ft.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Wt,ye,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Wt,0,0,Ft.width,Ft.height,Jt,Xt,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Wt,ye,Ft.width,Ft.height,0,Jt,Xt,Ft.data)}}}else{if(ut=g.mipmaps,ue&&Ke){ut.length>0&&Gt++;const vt=E(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,ye,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(yt){ue?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,bt[vt].width,bt[vt].height,Jt,Xt,bt[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ye,bt[vt].width,bt[vt].height,0,Jt,Xt,bt[vt].data);for(let Wt=0;Wt<ut.length;Wt++){const ae=ut[Wt].image[vt].image;ue?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Wt+1,0,0,ae.width,ae.height,Jt,Xt,ae.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Wt+1,ye,ae.width,ae.height,0,Jt,Xt,ae.data)}}else{ue?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,Jt,Xt,bt[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ye,Jt,Xt,bt[vt]);for(let Wt=0;Wt<ut.length;Wt++){const Ft=ut[Wt];ue?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Wt+1,0,0,Jt,Xt,Ft.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Wt+1,ye,Jt,Xt,Ft.image[vt])}}}v(g)&&m(i.TEXTURE_CUBE_MAP),q.__version=V.version,g.onUpdate&&g.onUpdate(g)}_.__version=g.version}function Vt(_,g,L,O,V,q){const st=r.convert(L.format,L.colorSpace),lt=r.convert(L.type),Rt=P(L.internalFormat,st,lt,L.colorSpace),se=n.get(g),yt=n.get(L);if(yt.__renderTarget=g,!se.__hasExternalTextures){const bt=Math.max(1,g.width>>q),kt=Math.max(1,g.height>>q);V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?e.texImage3D(V,q,Rt,bt,kt,g.depth,0,st,lt,null):e.texImage2D(V,q,Rt,bt,kt,0,st,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,_),gt(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,O,V,yt.__webglTexture,0,mt(g)):(V===i.TEXTURE_2D||V>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,O,V,yt.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ot(_,g,L){if(i.bindRenderbuffer(i.RENDERBUFFER,_),g.depthBuffer){const O=g.depthTexture,V=O&&O.isDepthTexture?O.type:null,q=b(g.stencilBuffer,V),st=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=mt(g);gt(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,q,g.width,g.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,q,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,q,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,_)}else{const O=g.textures;for(let V=0;V<O.length;V++){const q=O[V],st=r.convert(q.format,q.colorSpace),lt=r.convert(q.type),Rt=P(q.internalFormat,st,lt,q.colorSpace),se=mt(g);L&&gt(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,se,Rt,g.width,g.height):gt(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se,Rt,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function re(_,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,_),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const O=n.get(g.depthTexture);O.__renderTarget=g,(!O.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),ft(g.depthTexture,0);const V=O.__webglTexture,q=mt(g);if(g.depthTexture.format===Do)gt(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,V,0);else if(g.depthTexture.format===Io)gt(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,V,0);else throw new Error("Unknown depthTexture format")}function Te(_){const g=n.get(_),L=_.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==_.depthTexture){const O=_.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),O){const V=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,O.removeEventListener("dispose",V)};O.addEventListener("dispose",V),g.__depthDisposeCallback=V}g.__boundDepthTexture=O}if(_.depthTexture&&!g.__autoAllocateDepthBuffer){if(L)throw new Error("target.depthTexture not supported in Cube render targets");re(g.__webglFramebuffer,_)}else if(L){g.__webglDepthbuffer=[];for(let O=0;O<6;O++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[O]),g.__webglDepthbuffer[O]===void 0)g.__webglDepthbuffer[O]=i.createRenderbuffer(),Ot(g.__webglDepthbuffer[O],_,!1);else{const V=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=g.__webglDepthbuffer[O];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,V,i.RENDERBUFFER,q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),Ot(g.__webglDepthbuffer,_,!1);else{const O=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,V)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(_,g,L){const O=n.get(_);g!==void 0&&Vt(O.__webglFramebuffer,_,_.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&Te(_)}function Ae(_){const g=_.texture,L=n.get(_),O=n.get(g);_.addEventListener("dispose",A);const V=_.textures,q=_.isWebGLCubeRenderTarget===!0,st=V.length>1;if(st||(O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture()),O.__version=g.version,o.memory.textures++),q){L.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(g.mipmaps&&g.mipmaps.length>0){L.__webglFramebuffer[lt]=[];for(let Rt=0;Rt<g.mipmaps.length;Rt++)L.__webglFramebuffer[lt][Rt]=i.createFramebuffer()}else L.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){L.__webglFramebuffer=[];for(let lt=0;lt<g.mipmaps.length;lt++)L.__webglFramebuffer[lt]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(st)for(let lt=0,Rt=V.length;lt<Rt;lt++){const se=n.get(V[lt]);se.__webglTexture===void 0&&(se.__webglTexture=i.createTexture(),o.memory.textures++)}if(_.samples>0&&gt(_)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let lt=0;lt<V.length;lt++){const Rt=V[lt];L.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[lt]);const se=r.convert(Rt.format,Rt.colorSpace),yt=r.convert(Rt.type),bt=P(Rt.internalFormat,se,yt,Rt.colorSpace,_.isXRRenderTarget===!0),kt=mt(_);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,bt,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,L.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),_.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),Ot(L.__webglDepthRenderbuffer,_,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,g);for(let lt=0;lt<6;lt++)if(g.mipmaps&&g.mipmaps.length>0)for(let Rt=0;Rt<g.mipmaps.length;Rt++)Vt(L.__webglFramebuffer[lt][Rt],_,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Rt);else Vt(L.__webglFramebuffer[lt],_,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);v(g)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(st){for(let lt=0,Rt=V.length;lt<Rt;lt++){const se=V[lt],yt=n.get(se);e.bindTexture(i.TEXTURE_2D,yt.__webglTexture),Lt(i.TEXTURE_2D,se),Vt(L.__webglFramebuffer,_,se,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,0),v(se)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(lt=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,O.__webglTexture),Lt(lt,g),g.mipmaps&&g.mipmaps.length>0)for(let Rt=0;Rt<g.mipmaps.length;Rt++)Vt(L.__webglFramebuffer[Rt],_,g,i.COLOR_ATTACHMENT0,lt,Rt);else Vt(L.__webglFramebuffer,_,g,i.COLOR_ATTACHMENT0,lt,0);v(g)&&m(lt),e.unbindTexture()}_.depthBuffer&&Te(_)}function ze(_){const g=_.textures;for(let L=0,O=g.length;L<O;L++){const V=g[L];if(v(V)){const q=R(_),st=n.get(V).__webglTexture;e.bindTexture(q,st),m(q),e.unbindTexture()}}}const ve=[],k=[];function Re(_){if(_.samples>0){if(gt(_)===!1){const g=_.textures,L=_.width,O=_.height;let V=i.COLOR_BUFFER_BIT;const q=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=n.get(_),lt=g.length>1;if(lt)for(let Rt=0;Rt<g.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let Rt=0;Rt<g.length;Rt++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(V|=i.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(V|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,st.__webglColorRenderbuffer[Rt]);const se=n.get(g[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,se,0)}i.blitFramebuffer(0,0,L,O,0,0,L,O,V,i.NEAREST),c===!0&&(ve.length=0,k.length=0,ve.push(i.COLOR_ATTACHMENT0+Rt),_.depthBuffer&&_.resolveDepthBuffer===!1&&(ve.push(q),k.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Rt=0;Rt<g.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,st.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,st.__webglColorRenderbuffer[Rt]);const se=n.get(g[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,st.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,se,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.resolveDepthBuffer===!1&&c){const g=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function mt(_){return Math.min(s.maxSamples,_.samples)}function gt(_){const g=n.get(_);return _.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function U(_){const g=o.render.frame;d.get(_)!==g&&(d.set(_,g),_.update())}function l(_,g){const L=_.colorSpace,O=_.format,V=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||L!==Xr&&L!==ps&&(Ve.getTransfer(L)===Je?(O!==mi||V!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",L)),g}function E(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(h.width=_.naturalWidth||_.width,h.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(h.width=_.displayWidth,h.height=_.displayHeight):(h.width=_.width,h.height=_.height),h}this.allocateTextureUnit=tt,this.resetTextureUnits=et,this.setTexture2D=ft,this.setTexture2DArray=dt,this.setTexture3D=_t,this.setTextureCube=at,this.rebindTextures=ie,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=ze,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Vt,this.useMultisampledRTT=gt}function _x(i,t){function e(n,s=ps){let r;const o=Ve.getTransfer(s);if(n===qi)return i.UNSIGNED_BYTE;if(n===Ch)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gf)return i.BYTE;if(n===_f)return i.SHORT;if(n===Po)return i.UNSIGNED_SHORT;if(n===Ah)return i.INT;if(n===er)return i.UNSIGNED_INT;if(n===Hi)return i.FLOAT;if(n===Ho)return i.HALF_FLOAT;if(n===xf)return i.ALPHA;if(n===Mf)return i.RGB;if(n===mi)return i.RGBA;if(n===yf)return i.LUMINANCE;if(n===Sf)return i.LUMINANCE_ALPHA;if(n===Do)return i.DEPTH_COMPONENT;if(n===Io)return i.DEPTH_STENCIL;if(n===bf)return i.RED;if(n===Ph)return i.RED_INTEGER;if(n===wf)return i.RG;if(n===Lh)return i.RG_INTEGER;if(n===Dh)return i.RGBA_INTEGER;if(n===Ga||n===Va||n===Wa||n===Xa)if(o===Je)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hc||n===Gc||n===Vc||n===Wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xc||n===qc||n===Yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xc||n===qc)return o===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zc||n===$c||n===Kc||n===Jc||n===jc||n===Qc||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$c)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qc)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===th)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eh)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nh)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ih)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sh)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rh)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oh)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ah)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qa||n===lh||n===ch)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===qa)return o===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ch)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ef||n===hh||n===dh||n===uh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===qa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const vx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xx=`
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

}`;class Mx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new kn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ss({vertexShader:vx,fragmentShader:xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pt(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yx extends $r{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,h=null,d=null,u=null,f=null,p=null,x=null;const S=new Mx,v=e.getContextAttributes();let m=null,R=null;const P=[],b=[],B=new ct;let N=null;const A=new Zn;A.viewport=new je;const I=new Zn;I.viewport=new je;const T=[A,I],w=new Hg;let z=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let wt=P[j];return wt===void 0&&(wt=new Zl,P[j]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(j){let wt=P[j];return wt===void 0&&(wt=new Zl,P[j]=wt),wt.getGripSpace()},this.getHand=function(j){let wt=P[j];return wt===void 0&&(wt=new Zl,P[j]=wt),wt.getHandSpace()};function tt(j){const wt=b.indexOf(j.inputSource);if(wt===-1)return;const Vt=P[wt];Vt!==void 0&&(Vt.update(j.inputSource,j.frame,h||o),Vt.dispatchEvent({type:j.type,data:j.inputSource}))}function ht(){s.removeEventListener("select",tt),s.removeEventListener("selectstart",tt),s.removeEventListener("selectend",tt),s.removeEventListener("squeeze",tt),s.removeEventListener("squeezestart",tt),s.removeEventListener("squeezeend",tt),s.removeEventListener("end",ht),s.removeEventListener("inputsourceschange",ft);for(let j=0;j<P.length;j++){const wt=b[j];wt!==null&&(b[j]=null,P[j].disconnect(wt))}z=null,et=null,S.reset(),t.setRenderTarget(m),p=null,f=null,u=null,s=null,R=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(N),t.setSize(B.width,B.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(j){h=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",tt),s.addEventListener("selectstart",tt),s.addEventListener("selectend",tt),s.addEventListener("squeeze",tt),s.addEventListener("squeezestart",tt),s.addEventListener("squeezeend",tt),s.addEventListener("end",ht),s.addEventListener("inputsourceschange",ft),v.xrCompatible!==!0&&await e.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(B),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Vt=null,Ot=null,re=null;v.depth&&(re=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Vt=v.stencil?Io:Do,Ot=v.stencil?Lo:er);const Te={colorFormat:e.RGBA8,depthFormat:re,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Te),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),R=new nr(f.textureWidth,f.textureHeight,{format:mi,type:qi,depthTexture:new zf(f.textureWidth,f.textureHeight,Ot,void 0,void 0,void 0,void 0,void 0,void 0,Vt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Vt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Vt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),R=new nr(p.framebufferWidth,p.framebufferHeight,{format:mi,type:qi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),Qt.setContext(s),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function ft(j){for(let wt=0;wt<j.removed.length;wt++){const Vt=j.removed[wt],Ot=b.indexOf(Vt);Ot>=0&&(b[Ot]=null,P[Ot].disconnect(Vt))}for(let wt=0;wt<j.added.length;wt++){const Vt=j.added[wt];let Ot=b.indexOf(Vt);if(Ot===-1){for(let Te=0;Te<P.length;Te++)if(Te>=b.length){b.push(Vt),Ot=Te;break}else if(b[Te]===null){b[Te]=Vt,Ot=Te;break}if(Ot===-1)break}const re=P[Ot];re&&re.connect(Vt)}}const dt=new F,_t=new F;function at(j,wt,Vt){dt.setFromMatrixPosition(wt.matrixWorld),_t.setFromMatrixPosition(Vt.matrixWorld);const Ot=dt.distanceTo(_t),re=wt.projectionMatrix.elements,Te=Vt.projectionMatrix.elements,ie=re[14]/(re[10]-1),Ae=re[14]/(re[10]+1),ze=(re[9]+1)/re[5],ve=(re[9]-1)/re[5],k=(re[8]-1)/re[0],Re=(Te[8]+1)/Te[0],mt=ie*k,gt=ie*Re,U=Ot/(-k+Re),l=U*-k;if(wt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(l),j.translateZ(U),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),re[10]===-1)j.projectionMatrix.copy(wt.projectionMatrix),j.projectionMatrixInverse.copy(wt.projectionMatrixInverse);else{const E=ie+U,_=Ae+U,g=mt-l,L=gt+(Ot-l),O=ze*Ae/_*E,V=ve*Ae/_*E;j.projectionMatrix.makePerspective(g,L,O,V,E,_),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function Pt(j,wt){wt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(wt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let wt=j.near,Vt=j.far;S.texture!==null&&(S.depthNear>0&&(wt=S.depthNear),S.depthFar>0&&(Vt=S.depthFar)),w.near=I.near=A.near=wt,w.far=I.far=A.far=Vt,(z!==w.near||et!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),z=w.near,et=w.far),A.layers.mask=j.layers.mask|2,I.layers.mask=j.layers.mask|4,w.layers.mask=A.layers.mask|I.layers.mask;const Ot=j.parent,re=w.cameras;Pt(w,Ot);for(let Te=0;Te<re.length;Te++)Pt(re[Te],Ot);re.length===2?at(w,A,I):w.projectionMatrix.copy(A.projectionMatrix),Ht(j,w,Ot)};function Ht(j,wt,Vt){Vt===null?j.matrix.copy(wt.matrixWorld):(j.matrix.copy(Vt.matrixWorld),j.matrix.invert(),j.matrix.multiply(wt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(wt.projectionMatrix),j.projectionMatrixInverse.copy(wt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Uo*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(w)};let Yt=null;function Lt(j,wt){if(d=wt.getViewerPose(h||o),x=wt,d!==null){const Vt=d.views;p!==null&&(t.setRenderTargetFramebuffer(R,p.framebuffer),t.setRenderTarget(R));let Ot=!1;Vt.length!==w.cameras.length&&(w.cameras.length=0,Ot=!0);for(let ie=0;ie<Vt.length;ie++){const Ae=Vt[ie];let ze=null;if(p!==null)ze=p.getViewport(Ae);else{const k=u.getViewSubImage(f,Ae);ze=k.viewport,ie===0&&(t.setRenderTargetTextures(R,k.colorTexture,k.depthStencilTexture),t.setRenderTarget(R))}let ve=T[ie];ve===void 0&&(ve=new Zn,ve.layers.enable(ie),ve.viewport=new je,T[ie]=ve),ve.matrix.fromArray(Ae.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(Ae.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(ze.x,ze.y,ze.width,ze.height),ie===0&&(w.matrix.copy(ve.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Ot===!0&&w.cameras.push(ve)}const re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const ie=u.getDepthInformation(Vt[0]);ie&&ie.isValid&&ie.texture&&S.init(t,ie,s.renderState)}}for(let Vt=0;Vt<P.length;Vt++){const Ot=b[Vt],re=P[Vt];Ot!==null&&re!==void 0&&re.update(Ot,wt,h||o)}Yt&&Yt(j,wt),wt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:wt}),x=null}const Qt=new Jf;Qt.setAnimationLoop(Lt),this.setAnimationLoop=function(j){Yt=j},this.dispose=function(){}}}const Os=new Ti,Sx=new Qe;function bx(i,t){function e(v,m){v.matrixAutoUpdate===!0&&v.updateMatrix(),m.value.copy(v.matrix)}function n(v,m){m.color.getRGB(v.fogColor.value,If(i)),m.isFog?(v.fogNear.value=m.near,v.fogFar.value=m.far):m.isFogExp2&&(v.fogDensity.value=m.density)}function s(v,m,R,P,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(v,m):m.isMeshToonMaterial?(r(v,m),u(v,m)):m.isMeshPhongMaterial?(r(v,m),d(v,m)):m.isMeshStandardMaterial?(r(v,m),f(v,m),m.isMeshPhysicalMaterial&&p(v,m,b)):m.isMeshMatcapMaterial?(r(v,m),x(v,m)):m.isMeshDepthMaterial?r(v,m):m.isMeshDistanceMaterial?(r(v,m),S(v,m)):m.isMeshNormalMaterial?r(v,m):m.isLineBasicMaterial?(o(v,m),m.isLineDashedMaterial&&a(v,m)):m.isPointsMaterial?c(v,m,R,P):m.isSpriteMaterial?h(v,m):m.isShadowMaterial?(v.color.value.copy(m.color),v.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(v,m){v.opacity.value=m.opacity,m.color&&v.diffuse.value.copy(m.color),m.emissive&&v.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(v.map.value=m.map,e(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.bumpMap&&(v.bumpMap.value=m.bumpMap,e(m.bumpMap,v.bumpMapTransform),v.bumpScale.value=m.bumpScale,m.side===Vn&&(v.bumpScale.value*=-1)),m.normalMap&&(v.normalMap.value=m.normalMap,e(m.normalMap,v.normalMapTransform),v.normalScale.value.copy(m.normalScale),m.side===Vn&&v.normalScale.value.negate()),m.displacementMap&&(v.displacementMap.value=m.displacementMap,e(m.displacementMap,v.displacementMapTransform),v.displacementScale.value=m.displacementScale,v.displacementBias.value=m.displacementBias),m.emissiveMap&&(v.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,v.emissiveMapTransform)),m.specularMap&&(v.specularMap.value=m.specularMap,e(m.specularMap,v.specularMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest);const R=t.get(m),P=R.envMap,b=R.envMapRotation;P&&(v.envMap.value=P,Os.copy(b),Os.x*=-1,Os.y*=-1,Os.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Os.y*=-1,Os.z*=-1),v.envMapRotation.value.setFromMatrix4(Sx.makeRotationFromEuler(Os)),v.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=m.reflectivity,v.ior.value=m.ior,v.refractionRatio.value=m.refractionRatio),m.lightMap&&(v.lightMap.value=m.lightMap,v.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,v.lightMapTransform)),m.aoMap&&(v.aoMap.value=m.aoMap,v.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,v.aoMapTransform))}function o(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,m.map&&(v.map.value=m.map,e(m.map,v.mapTransform))}function a(v,m){v.dashSize.value=m.dashSize,v.totalSize.value=m.dashSize+m.gapSize,v.scale.value=m.scale}function c(v,m,R,P){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.size.value=m.size*R,v.scale.value=P*.5,m.map&&(v.map.value=m.map,e(m.map,v.uvTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function h(v,m){v.diffuse.value.copy(m.color),v.opacity.value=m.opacity,v.rotation.value=m.rotation,m.map&&(v.map.value=m.map,e(m.map,v.mapTransform)),m.alphaMap&&(v.alphaMap.value=m.alphaMap,e(m.alphaMap,v.alphaMapTransform)),m.alphaTest>0&&(v.alphaTest.value=m.alphaTest)}function d(v,m){v.specular.value.copy(m.specular),v.shininess.value=Math.max(m.shininess,1e-4)}function u(v,m){m.gradientMap&&(v.gradientMap.value=m.gradientMap)}function f(v,m){v.metalness.value=m.metalness,m.metalnessMap&&(v.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,v.metalnessMapTransform)),v.roughness.value=m.roughness,m.roughnessMap&&(v.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,v.roughnessMapTransform)),m.envMap&&(v.envMapIntensity.value=m.envMapIntensity)}function p(v,m,R){v.ior.value=m.ior,m.sheen>0&&(v.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),v.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(v.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,v.sheenColorMapTransform)),m.sheenRoughnessMap&&(v.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,v.sheenRoughnessMapTransform))),m.clearcoat>0&&(v.clearcoat.value=m.clearcoat,v.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(v.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,v.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(v.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Vn&&v.clearcoatNormalScale.value.negate())),m.dispersion>0&&(v.dispersion.value=m.dispersion),m.iridescence>0&&(v.iridescence.value=m.iridescence,v.iridescenceIOR.value=m.iridescenceIOR,v.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(v.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,v.iridescenceMapTransform)),m.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),m.transmission>0&&(v.transmission.value=m.transmission,v.transmissionSamplerMap.value=R.texture,v.transmissionSamplerSize.value.set(R.width,R.height),m.transmissionMap&&(v.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,v.transmissionMapTransform)),v.thickness.value=m.thickness,m.thicknessMap&&(v.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=m.attenuationDistance,v.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(v.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(v.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=m.specularIntensity,v.specularColor.value.copy(m.specularColor),m.specularColorMap&&(v.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,v.specularColorMapTransform)),m.specularIntensityMap&&(v.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,v.specularIntensityMapTransform))}function x(v,m){m.matcap&&(v.matcap.value=m.matcap)}function S(v,m){const R=t.get(m).light;v.referencePosition.value.setFromMatrixPosition(R.matrixWorld),v.nearDistance.value=R.shadow.camera.near,v.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wx(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(R,P){const b=P.program;n.uniformBlockBinding(R,b)}function h(R,P){let b=s[R.id];b===void 0&&(x(R),b=d(R),s[R.id]=b,R.addEventListener("dispose",v));const B=P.program;n.updateUBOMapping(R,B);const N=t.render.frame;r[R.id]!==N&&(f(R),r[R.id]=N)}function d(R){const P=u();R.__bindingPointIndex=P;const b=i.createBuffer(),B=R.__size,N=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,B,N),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,P,b),b}function u(){for(let R=0;R<a;R++)if(o.indexOf(R)===-1)return o.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(R){const P=s[R.id],b=R.uniforms,B=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let N=0,A=b.length;N<A;N++){const I=Array.isArray(b[N])?b[N]:[b[N]];for(let T=0,w=I.length;T<w;T++){const z=I[T];if(p(z,N,T,B)===!0){const et=z.__offset,tt=Array.isArray(z.value)?z.value:[z.value];let ht=0;for(let ft=0;ft<tt.length;ft++){const dt=tt[ft],_t=S(dt);typeof dt=="number"||typeof dt=="boolean"?(z.__data[0]=dt,i.bufferSubData(i.UNIFORM_BUFFER,et+ht,z.__data)):dt.isMatrix3?(z.__data[0]=dt.elements[0],z.__data[1]=dt.elements[1],z.__data[2]=dt.elements[2],z.__data[3]=0,z.__data[4]=dt.elements[3],z.__data[5]=dt.elements[4],z.__data[6]=dt.elements[5],z.__data[7]=0,z.__data[8]=dt.elements[6],z.__data[9]=dt.elements[7],z.__data[10]=dt.elements[8],z.__data[11]=0):(dt.toArray(z.__data,ht),ht+=_t.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,et,z.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(R,P,b,B){const N=R.value,A=P+"_"+b;if(B[A]===void 0)return typeof N=="number"||typeof N=="boolean"?B[A]=N:B[A]=N.clone(),!0;{const I=B[A];if(typeof N=="number"||typeof N=="boolean"){if(I!==N)return B[A]=N,!0}else if(I.equals(N)===!1)return I.copy(N),!0}return!1}function x(R){const P=R.uniforms;let b=0;const B=16;for(let A=0,I=P.length;A<I;A++){const T=Array.isArray(P[A])?P[A]:[P[A]];for(let w=0,z=T.length;w<z;w++){const et=T[w],tt=Array.isArray(et.value)?et.value:[et.value];for(let ht=0,ft=tt.length;ht<ft;ht++){const dt=tt[ht],_t=S(dt),at=b%B,Pt=at%_t.boundary,Ht=at+Pt;b+=Pt,Ht!==0&&B-Ht<_t.storage&&(b+=B-Ht),et.__data=new Float32Array(_t.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=b,b+=_t.storage}}}const N=b%B;return N>0&&(b+=B-N),R.__size=b,R.__cache={},this}function S(R){const P={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(P.boundary=4,P.storage=4):R.isVector2?(P.boundary=8,P.storage=8):R.isVector3||R.isColor?(P.boundary=16,P.storage=12):R.isVector4?(P.boundary=16,P.storage=16):R.isMatrix3?(P.boundary=48,P.storage=48):R.isMatrix4?(P.boundary=64,P.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),P}function v(R){const P=R.target;P.removeEventListener("dispose",v);const b=o.indexOf(P.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function m(){for(const R in s)i.deleteBuffer(s[R]);o=[],s={},r={}}return{bind:c,update:h,dispose:m}}class Ex{constructor(t={}){const{canvas:e=_m(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const x=new Uint32Array(4),S=new Int32Array(4);let v=null,m=null;const R=[],P=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let B=!1;this._outputColorSpace=tn;let N=0,A=0,I=null,T=-1,w=null;const z=new je,et=new je;let tt=null;const ht=new Kt(0);let ft=0,dt=e.width,_t=e.height,at=1,Pt=null,Ht=null;const Yt=new je(0,0,dt,_t),Lt=new je(0,0,dt,_t);let Qt=!1;const j=new kh;let wt=!1,Vt=!1;const Ot=new Qe,re=new Qe,Te=new F,ie=new je,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ze=!1;function ve(){return I===null?at:1}let k=n;function Re(C,Z){return e.getContext(C,Z)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Th}`),e.addEventListener("webglcontextlost",vt,!1),e.addEventListener("webglcontextrestored",Wt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),k===null){const Z="webgl2";if(k=Re(Z,C),k===null)throw Re(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let mt,gt,U,l,E,_,g,L,O,V,q,st,lt,Rt,se,yt,bt,kt,Jt,Xt,ye,ue,Ke,Y;function Gt(){mt=new Nv(k),mt.init(),ue=new _x(k,mt),gt=new Cv(k,mt,t,ue),U=new mx(k,mt),gt.reverseDepthBuffer&&f&&U.buffers.depth.setReversed(!0),l=new kv(k),E=new nx,_=new gx(k,mt,U,E,gt,ue,l),g=new Pv(b),L=new Uv(b),O=new Wg(k),Ke=new Tv(k,O),V=new Fv(k,O,l,Ke),q=new Bv(k,V,O,l),Jt=new zv(k,gt,_),yt=new Rv(E),st=new ex(b,g,L,mt,gt,Ke,yt),lt=new bx(b,E),Rt=new sx,se=new hx(mt),kt=new Ev(b,g,L,U,q,p,c),bt=new fx(b,q,gt),Y=new wx(k,l,gt,U),Xt=new Av(k,mt,l),ye=new Ov(k,mt,l),l.programs=st.programs,b.capabilities=gt,b.extensions=mt,b.properties=E,b.renderLists=Rt,b.shadowMap=bt,b.state=U,b.info=l}Gt();const ut=new yx(b,k);this.xr=ut,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const C=mt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=mt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(C){C!==void 0&&(at=C,this.setSize(dt,_t,!1))},this.getSize=function(C){return C.set(dt,_t)},this.setSize=function(C,Z,nt=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}dt=C,_t=Z,e.width=Math.floor(C*at),e.height=Math.floor(Z*at),nt===!0&&(e.style.width=C+"px",e.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(dt*at,_t*at).floor()},this.setDrawingBufferSize=function(C,Z,nt){dt=C,_t=Z,at=nt,e.width=Math.floor(C*nt),e.height=Math.floor(Z*nt),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(z)},this.getViewport=function(C){return C.copy(Yt)},this.setViewport=function(C,Z,nt,rt){C.isVector4?Yt.set(C.x,C.y,C.z,C.w):Yt.set(C,Z,nt,rt),U.viewport(z.copy(Yt).multiplyScalar(at).round())},this.getScissor=function(C){return C.copy(Lt)},this.setScissor=function(C,Z,nt,rt){C.isVector4?Lt.set(C.x,C.y,C.z,C.w):Lt.set(C,Z,nt,rt),U.scissor(et.copy(Lt).multiplyScalar(at).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(C){U.setScissorTest(Qt=C)},this.setOpaqueSort=function(C){Pt=C},this.setTransparentSort=function(C){Ht=C},this.getClearColor=function(C){return C.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,nt=!0){let rt=0;if(C){let K=!1;if(I!==null){const Et=I.texture.format;K=Et===Dh||Et===Lh||Et===Ph}if(K){const Et=I.texture.type,Dt=Et===qi||Et===er||Et===Po||Et===Lo||Et===Ch||Et===Rh,It=kt.getClearColor(),qt=kt.getClearAlpha(),oe=It.r,ce=It.g,te=It.b;Dt?(x[0]=oe,x[1]=ce,x[2]=te,x[3]=qt,k.clearBufferuiv(k.COLOR,0,x)):(S[0]=oe,S[1]=ce,S[2]=te,S[3]=qt,k.clearBufferiv(k.COLOR,0,S))}else rt|=k.COLOR_BUFFER_BIT}Z&&(rt|=k.DEPTH_BUFFER_BIT),nt&&(rt|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",vt,!1),e.removeEventListener("webglcontextrestored",Wt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),kt.dispose(),Rt.dispose(),se.dispose(),E.dispose(),g.dispose(),L.dispose(),q.dispose(),Ke.dispose(),Y.dispose(),st.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",jn),ut.removeEventListener("sessionend",rr),si.stop()};function vt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function Wt(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const C=l.autoReset,Z=bt.enabled,nt=bt.autoUpdate,rt=bt.needsUpdate,K=bt.type;Gt(),l.autoReset=C,bt.enabled=Z,bt.autoUpdate=nt,bt.needsUpdate=rt,bt.type=K}function Ft(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ae(C){const Z=C.target;Z.removeEventListener("dispose",ae),Ye(Z)}function Ye(C){vn(C),E.remove(C)}function vn(C){const Z=E.get(C).programs;Z!==void 0&&(Z.forEach(function(nt){st.releaseProgram(nt)}),C.isShaderMaterial&&st.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,nt,rt,K,Et){Z===null&&(Z=Ae);const Dt=K.isMesh&&K.matrixWorld.determinant()<0,It=to(C,Z,nt,rt,K);U.setMaterial(rt,Dt);let qt=nt.index,oe=1;if(rt.wireframe===!0){if(qt=V.getWireframeAttribute(nt),qt===void 0)return;oe=2}const ce=nt.drawRange,te=nt.attributes.position;let Se=ce.start*oe,Pe=(ce.start+ce.count)*oe;Et!==null&&(Se=Math.max(Se,Et.start*oe),Pe=Math.min(Pe,(Et.start+Et.count)*oe)),qt!==null?(Se=Math.max(Se,0),Pe=Math.min(Pe,qt.count)):te!=null&&(Se=Math.max(Se,0),Pe=Math.min(Pe,te.count));const on=Pe-Se;if(on<0||on===1/0)return;Ke.setup(K,rt,It,nt,qt);let en,xe=Xt;if(qt!==null&&(en=O.get(qt),xe=ye,xe.setIndex(en)),K.isMesh)rt.wireframe===!0?(U.setLineWidth(rt.wireframeLinewidth*ve()),xe.setMode(k.LINES)):xe.setMode(k.TRIANGLES);else if(K.isLine){let zt=rt.linewidth;zt===void 0&&(zt=1),U.setLineWidth(zt*ve()),K.isLineSegments?xe.setMode(k.LINES):K.isLineLoop?xe.setMode(k.LINE_LOOP):xe.setMode(k.LINE_STRIP)}else K.isPoints?xe.setMode(k.POINTS):K.isSprite&&xe.setMode(k.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Ya("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),xe.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))xe.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const zt=K._multiDrawStarts,We=K._multiDrawCounts,Le=K._multiDrawCount,dn=qt?O.get(qt).bytesPerElement:1,In=E.get(rt).currentProgram.getUniforms();for(let Cn=0;Cn<Le;Cn++)In.setValue(k,"_gl_DrawID",Cn),xe.render(zt[Cn]/dn,We[Cn])}else if(K.isInstancedMesh)xe.renderInstances(Se,on,K.count);else if(nt.isInstancedBufferGeometry){const zt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,We=Math.min(nt.instanceCount,zt);xe.renderInstances(Se,on,We)}else xe.render(Se,on)};function we(C,Z,nt){C.transparent===!0&&C.side===On&&C.forceSinglePass===!1?(C.side=Vn,C.needsUpdate=!0,Ki(C,Z,nt),C.side=ys,C.needsUpdate=!0,Ki(C,Z,nt),C.side=On):Ki(C,Z,nt)}this.compile=function(C,Z,nt=null){nt===null&&(nt=C),m=se.get(nt),m.init(Z),P.push(m),nt.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),C!==nt&&C.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(m.pushLight(K),K.castShadow&&m.pushShadow(K))}),m.setupLights();const rt=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Et=K.material;if(Et)if(Array.isArray(Et))for(let Dt=0;Dt<Et.length;Dt++){const It=Et[Dt];we(It,nt,K),rt.add(It)}else we(Et,nt,K),rt.add(Et)}),m=P.pop(),rt},this.compileAsync=function(C,Z,nt=null){const rt=this.compile(C,Z,nt);return new Promise(K=>{function Et(){if(rt.forEach(function(Dt){E.get(Dt).currentProgram.isReady()&&rt.delete(Dt)}),rt.size===0){K(C);return}setTimeout(Et,10)}mt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let fn=null;function An(C){fn&&fn(C)}function jn(){si.stop()}function rr(){si.start()}const si=new Jf;si.setAnimationLoop(An),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(C){fn=C,ut.setAnimationLoop(C),C===null?si.stop():si.start()},ut.addEventListener("sessionstart",jn),ut.addEventListener("sessionend",rr),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(Z),Z=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(b,C,Z,I),m=se.get(C,P.length),m.init(Z),P.push(m),re.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),j.setFromProjectionMatrix(re),Vt=this.localClippingEnabled,wt=yt.init(this.clippingPlanes,Vt),v=Rt.get(C,R.length),v.init(),R.push(v),ut.enabled===!0&&ut.isPresenting===!0){const Et=b.xr.getDepthSensingMesh();Et!==null&&Ts(Et,Z,-1/0,b.sortObjects)}Ts(C,Z,0,b.sortObjects),v.finish(),b.sortObjects===!0&&v.sort(Pt,Ht),ze=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,ze&&kt.addToRenderList(v,C),this.info.render.frame++,wt===!0&&yt.beginShadows();const nt=m.state.shadowsArray;bt.render(nt,C,Z),wt===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();const rt=v.opaque,K=v.transmissive;if(m.setupLights(),Z.isArrayCamera){const Et=Z.cameras;if(K.length>0)for(let Dt=0,It=Et.length;Dt<It;Dt++){const qt=Et[Dt];or(rt,K,C,qt)}ze&&kt.render(C);for(let Dt=0,It=Et.length;Dt<It;Dt++){const qt=Et[Dt];$i(v,C,qt,qt.viewport)}}else K.length>0&&or(rt,K,C,Z),ze&&kt.render(C),$i(v,C,Z);I!==null&&A===0&&(_.updateMultisampleRenderTarget(I),_.updateRenderTargetMipmap(I)),C.isScene===!0&&C.onAfterRender(b,C,Z),Ke.resetDefaultState(),T=-1,w=null,P.pop(),P.length>0?(m=P[P.length-1],wt===!0&&yt.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,R.pop(),R.length>0?v=R[R.length-1]:v=null};function Ts(C,Z,nt,rt){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)nt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||j.intersectsSprite(C)){rt&&ie.setFromMatrixPosition(C.matrixWorld).applyMatrix4(re);const Dt=q.update(C),It=C.material;It.visible&&v.push(C,Dt,It,nt,ie.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||j.intersectsObject(C))){const Dt=q.update(C),It=C.material;if(rt&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ie.copy(C.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),ie.copy(Dt.boundingSphere.center)),ie.applyMatrix4(C.matrixWorld).applyMatrix4(re)),Array.isArray(It)){const qt=Dt.groups;for(let oe=0,ce=qt.length;oe<ce;oe++){const te=qt[oe],Se=It[te.materialIndex];Se&&Se.visible&&v.push(C,Dt,Se,nt,ie.z,te)}}else It.visible&&v.push(C,Dt,It,nt,ie.z,null)}}const Et=C.children;for(let Dt=0,It=Et.length;Dt<It;Dt++)Ts(Et[Dt],Z,nt,rt)}function $i(C,Z,nt,rt){const K=C.opaque,Et=C.transmissive,Dt=C.transparent;m.setupLightsView(nt),wt===!0&&yt.setGlobalState(b.clippingPlanes,nt),rt&&U.viewport(z.copy(rt)),K.length>0&&As(K,Z,nt),Et.length>0&&As(Et,Z,nt),Dt.length>0&&As(Dt,Z,nt),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function or(C,Z,nt,rt){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[rt.id]===void 0&&(m.state.transmissionRenderTarget[rt.id]=new nr(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?Ho:qi,minFilter:Ys,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ve.workingColorSpace}));const Et=m.state.transmissionRenderTarget[rt.id],Dt=rt.viewport||z;Et.setSize(Dt.z*b.transmissionResolutionScale,Dt.w*b.transmissionResolutionScale);const It=b.getRenderTarget();b.setRenderTarget(Et),b.getClearColor(ht),ft=b.getClearAlpha(),ft<1&&b.setClearColor(16777215,.5),b.clear(),ze&&kt.render(nt);const qt=b.toneMapping;b.toneMapping=xs;const oe=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),m.setupLightsView(rt),wt===!0&&yt.setGlobalState(b.clippingPlanes,rt),As(C,nt,rt),_.updateMultisampleRenderTarget(Et),_.updateRenderTargetMipmap(Et),mt.has("WEBGL_multisampled_render_to_texture")===!1){let ce=!1;for(let te=0,Se=Z.length;te<Se;te++){const Pe=Z[te],on=Pe.object,en=Pe.geometry,xe=Pe.material,zt=Pe.group;if(xe.side===On&&on.layers.test(rt.layers)){const We=xe.side;xe.side=Vn,xe.needsUpdate=!0,Cs(on,nt,rt,en,xe,zt),xe.side=We,xe.needsUpdate=!0,ce=!0}}ce===!0&&(_.updateMultisampleRenderTarget(Et),_.updateRenderTargetMipmap(Et))}b.setRenderTarget(It),b.setClearColor(ht,ft),oe!==void 0&&(rt.viewport=oe),b.toneMapping=qt}function As(C,Z,nt){const rt=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,Et=C.length;K<Et;K++){const Dt=C[K],It=Dt.object,qt=Dt.geometry,oe=Dt.group;let ce=Dt.material;ce.allowOverride===!0&&rt!==null&&(ce=rt),It.layers.test(nt.layers)&&Cs(It,Z,nt,qt,ce,oe)}}function Cs(C,Z,nt,rt,K,Et){C.onBeforeRender(b,Z,nt,rt,K,Et),C.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(b,Z,nt,rt,C,Et),K.transparent===!0&&K.side===On&&K.forceSinglePass===!1?(K.side=Vn,K.needsUpdate=!0,b.renderBufferDirect(nt,Z,rt,K,C,Et),K.side=ys,K.needsUpdate=!0,b.renderBufferDirect(nt,Z,rt,K,C,Et),K.side=On):b.renderBufferDirect(nt,Z,rt,K,C,Et),C.onAfterRender(b,Z,nt,rt,K,Et)}function Ki(C,Z,nt){Z.isScene!==!0&&(Z=Ae);const rt=E.get(C),K=m.state.lights,Et=m.state.shadowsArray,Dt=K.state.version,It=st.getParameters(C,K.state,Et,Z,nt),qt=st.getProgramCacheKey(It);let oe=rt.programs;rt.environment=C.isMeshStandardMaterial?Z.environment:null,rt.fog=Z.fog,rt.envMap=(C.isMeshStandardMaterial?L:g).get(C.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,oe===void 0&&(C.addEventListener("dispose",ae),oe=new Map,rt.programs=oe);let ce=oe.get(qt);if(ce!==void 0){if(rt.currentProgram===ce&&rt.lightsStateVersion===Dt)return ar(C,It),ce}else It.uniforms=st.getUniforms(C),C.onBeforeCompile(It,b),ce=st.acquireProgram(It,qt),oe.set(qt,ce),rt.uniforms=It.uniforms;const te=rt.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(te.clippingPlanes=yt.uniform),ar(C,It),rt.needsLights=Mt(C),rt.lightsStateVersion=Dt,rt.needsLights&&(te.ambientLightColor.value=K.state.ambient,te.lightProbe.value=K.state.probe,te.directionalLights.value=K.state.directional,te.directionalLightShadows.value=K.state.directionalShadow,te.spotLights.value=K.state.spot,te.spotLightShadows.value=K.state.spotShadow,te.rectAreaLights.value=K.state.rectArea,te.ltc_1.value=K.state.rectAreaLTC1,te.ltc_2.value=K.state.rectAreaLTC2,te.pointLights.value=K.state.point,te.pointLightShadows.value=K.state.pointShadow,te.hemisphereLights.value=K.state.hemi,te.directionalShadowMap.value=K.state.directionalShadowMap,te.directionalShadowMatrix.value=K.state.directionalShadowMatrix,te.spotShadowMap.value=K.state.spotShadowMap,te.spotLightMatrix.value=K.state.spotLightMatrix,te.spotLightMap.value=K.state.spotLightMap,te.pointShadowMap.value=K.state.pointShadowMap,te.pointShadowMatrix.value=K.state.pointShadowMatrix),rt.currentProgram=ce,rt.uniformsList=null,ce}function Rs(C){if(C.uniformsList===null){const Z=C.currentProgram.getUniforms();C.uniformsList=Za.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function ar(C,Z){const nt=E.get(C);nt.outputColorSpace=Z.outputColorSpace,nt.batching=Z.batching,nt.batchingColor=Z.batchingColor,nt.instancing=Z.instancing,nt.instancingColor=Z.instancingColor,nt.instancingMorph=Z.instancingMorph,nt.skinning=Z.skinning,nt.morphTargets=Z.morphTargets,nt.morphNormals=Z.morphNormals,nt.morphColors=Z.morphColors,nt.morphTargetsCount=Z.morphTargetsCount,nt.numClippingPlanes=Z.numClippingPlanes,nt.numIntersection=Z.numClipIntersection,nt.vertexAlphas=Z.vertexAlphas,nt.vertexTangents=Z.vertexTangents,nt.toneMapping=Z.toneMapping}function to(C,Z,nt,rt,K){Z.isScene!==!0&&(Z=Ae),_.resetTextureUnits();const Et=Z.fog,Dt=rt.isMeshStandardMaterial?Z.environment:null,It=I===null?b.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Xr,qt=(rt.isMeshStandardMaterial?L:g).get(rt.envMap||Dt),oe=rt.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ce=!!nt.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),te=!!nt.morphAttributes.position,Se=!!nt.morphAttributes.normal,Pe=!!nt.morphAttributes.color;let on=xs;rt.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(on=b.toneMapping);const en=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,xe=en!==void 0?en.length:0,zt=E.get(rt),We=m.state.lights;if(wt===!0&&(Vt===!0||C!==w)){const wn=C===w&&rt.id===T;yt.setState(rt,C,wn)}let Le=!1;rt.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==We.state.version||zt.outputColorSpace!==It||K.isBatchedMesh&&zt.batching===!1||!K.isBatchedMesh&&zt.batching===!0||K.isBatchedMesh&&zt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&zt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&zt.instancing===!1||!K.isInstancedMesh&&zt.instancing===!0||K.isSkinnedMesh&&zt.skinning===!1||!K.isSkinnedMesh&&zt.skinning===!0||K.isInstancedMesh&&zt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&zt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&zt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&zt.instancingMorph===!1&&K.morphTexture!==null||zt.envMap!==qt||rt.fog===!0&&zt.fog!==Et||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==yt.numPlanes||zt.numIntersection!==yt.numIntersection)||zt.vertexAlphas!==oe||zt.vertexTangents!==ce||zt.morphTargets!==te||zt.morphNormals!==Se||zt.morphColors!==Pe||zt.toneMapping!==on||zt.morphTargetsCount!==xe)&&(Le=!0):(Le=!0,zt.__version=rt.version);let dn=zt.currentProgram;Le===!0&&(dn=Ki(rt,Z,K));let In=!1,Cn=!1,Ci=!1;const Oe=dn.getUniforms(),Ee=zt.uniforms;if(U.useProgram(dn.program)&&(In=!0,Cn=!0,Ci=!0),rt.id!==T&&(T=rt.id,Cn=!0),In||w!==C){U.buffers.depth.getReversed()?(Ot.copy(C.projectionMatrix),xm(Ot),Mm(Ot),Oe.setValue(k,"projectionMatrix",Ot)):Oe.setValue(k,"projectionMatrix",C.projectionMatrix),Oe.setValue(k,"viewMatrix",C.matrixWorldInverse);const Pn=Oe.map.cameraPosition;Pn!==void 0&&Pn.setValue(k,Te.setFromMatrixPosition(C.matrixWorld)),gt.logarithmicDepthBuffer&&Oe.setValue(k,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&Oe.setValue(k,"isOrthographic",C.isOrthographicCamera===!0),w!==C&&(w=C,Cn=!0,Ci=!0)}if(K.isSkinnedMesh){Oe.setOptional(k,K,"bindMatrix"),Oe.setOptional(k,K,"bindMatrixInverse");const wn=K.skeleton;wn&&(wn.boneTexture===null&&wn.computeBoneTexture(),Oe.setValue(k,"boneTexture",wn.boneTexture,_))}K.isBatchedMesh&&(Oe.setOptional(k,K,"batchingTexture"),Oe.setValue(k,"batchingTexture",K._matricesTexture,_),Oe.setOptional(k,K,"batchingIdTexture"),Oe.setValue(k,"batchingIdTexture",K._indirectTexture,_),Oe.setOptional(k,K,"batchingColorTexture"),K._colorsTexture!==null&&Oe.setValue(k,"batchingColorTexture",K._colorsTexture,_));const Rn=nt.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&Jt.update(K,nt,dn),(Cn||zt.receiveShadow!==K.receiveShadow)&&(zt.receiveShadow=K.receiveShadow,Oe.setValue(k,"receiveShadow",K.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Ee.envMap.value=qt,Ee.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&Z.environment!==null&&(Ee.envMapIntensity.value=Z.environmentIntensity),Cn&&(Oe.setValue(k,"toneMappingExposure",b.toneMappingExposure),zt.needsLights&&eo(Ee,Ci),Et&&rt.fog===!0&&lt.refreshFogUniforms(Ee,Et),lt.refreshMaterialUniforms(Ee,rt,at,_t,m.state.transmissionRenderTarget[C.id]),Za.upload(k,Rs(zt),Ee,_)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(Za.upload(k,Rs(zt),Ee,_),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&Oe.setValue(k,"center",K.center),Oe.setValue(k,"modelViewMatrix",K.modelViewMatrix),Oe.setValue(k,"normalMatrix",K.normalMatrix),Oe.setValue(k,"modelMatrix",K.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){const wn=rt.uniformsGroups;for(let Pn=0,lr=wn.length;Pn<lr;Pn++){const vi=wn[Pn];Y.update(vi,dn),Y.bind(vi,dn)}}return dn}function eo(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function Mt(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(C,Z,nt){const rt=E.get(C);rt.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,rt.__autoAllocateDepthBuffer===!1&&(rt.__useRenderToTexture=!1),E.get(C.texture).__webglTexture=Z,E.get(C.depthTexture).__webglTexture=rt.__autoAllocateDepthBuffer?void 0:nt,rt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){const nt=E.get(C);nt.__webglFramebuffer=Z,nt.__useDefaultFramebuffer=Z===void 0};const no=k.createFramebuffer();this.setRenderTarget=function(C,Z=0,nt=0){I=C,N=Z,A=nt;let rt=!0,K=null,Et=!1,Dt=!1;if(C){const qt=E.get(C);if(qt.__useDefaultFramebuffer!==void 0)U.bindFramebuffer(k.FRAMEBUFFER,null),rt=!1;else if(qt.__webglFramebuffer===void 0)_.setupRenderTarget(C);else if(qt.__hasExternalTextures)_.rebindTextures(C,E.get(C.texture).__webglTexture,E.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const te=C.depthTexture;if(qt.__boundDepthTexture!==te){if(te!==null&&E.has(te)&&(C.width!==te.image.width||C.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_.setupDepthRenderbuffer(C)}}const oe=C.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Dt=!0);const ce=E.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ce[Z])?K=ce[Z][nt]:K=ce[Z],Et=!0):C.samples>0&&_.useMultisampledRTT(C)===!1?K=E.get(C).__webglMultisampledFramebuffer:Array.isArray(ce)?K=ce[nt]:K=ce,z.copy(C.viewport),et.copy(C.scissor),tt=C.scissorTest}else z.copy(Yt).multiplyScalar(at).floor(),et.copy(Lt).multiplyScalar(at).floor(),tt=Qt;if(nt!==0&&(K=no),U.bindFramebuffer(k.FRAMEBUFFER,K)&&rt&&U.drawBuffers(C,K),U.viewport(z),U.scissor(et),U.setScissorTest(tt),Et){const qt=E.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+Z,qt.__webglTexture,nt)}else if(Dt){const qt=E.get(C.texture),oe=Z;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,qt.__webglTexture,nt,oe)}else if(C!==null&&nt!==0){const qt=E.get(C.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,qt.__webglTexture,nt)}T=-1},this.readRenderTargetPixels=function(C,Z,nt,rt,K,Et,Dt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=E.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt]),It){U.bindFramebuffer(k.FRAMEBUFFER,It);try{const qt=C.texture,oe=qt.format,ce=qt.type;if(!gt.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-rt&&nt>=0&&nt<=C.height-K&&k.readPixels(Z,nt,rt,K,ue.convert(oe),ue.convert(ce),Et)}finally{const qt=I!==null?E.get(I).__webglFramebuffer:null;U.bindFramebuffer(k.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(C,Z,nt,rt,K,Et,Dt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=E.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt]),It)if(Z>=0&&Z<=C.width-rt&&nt>=0&&nt<=C.height-K){U.bindFramebuffer(k.FRAMEBUFFER,It);const qt=C.texture,oe=qt.format,ce=qt.type;if(!gt.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const te=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,te),k.bufferData(k.PIXEL_PACK_BUFFER,Et.byteLength,k.STREAM_READ),k.readPixels(Z,nt,rt,K,ue.convert(oe),ue.convert(ce),0);const Se=I!==null?E.get(I).__webglFramebuffer:null;U.bindFramebuffer(k.FRAMEBUFFER,Se);const Pe=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await vm(k,Pe,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,te),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Et),k.deleteBuffer(te),k.deleteSync(Pe),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,nt=0){const rt=Math.pow(2,-nt),K=Math.floor(C.image.width*rt),Et=Math.floor(C.image.height*rt),Dt=Z!==null?Z.x:0,It=Z!==null?Z.y:0;_.setTexture2D(C,0),k.copyTexSubImage2D(k.TEXTURE_2D,nt,0,0,Dt,It,K,Et),U.unbindTexture()};const Ji=k.createFramebuffer(),zn=k.createFramebuffer();this.copyTextureToTexture=function(C,Z,nt=null,rt=null,K=0,Et=null){Et===null&&(K!==0?(Ya("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=K,K=0):Et=0);let Dt,It,qt,oe,ce,te,Se,Pe,on;const en=C.isCompressedTexture?C.mipmaps[Et]:C.image;if(nt!==null)Dt=nt.max.x-nt.min.x,It=nt.max.y-nt.min.y,qt=nt.isBox3?nt.max.z-nt.min.z:1,oe=nt.min.x,ce=nt.min.y,te=nt.isBox3?nt.min.z:0;else{const Rn=Math.pow(2,-K);Dt=Math.floor(en.width*Rn),It=Math.floor(en.height*Rn),C.isDataArrayTexture?qt=en.depth:C.isData3DTexture?qt=Math.floor(en.depth*Rn):qt=1,oe=0,ce=0,te=0}rt!==null?(Se=rt.x,Pe=rt.y,on=rt.z):(Se=0,Pe=0,on=0);const xe=ue.convert(Z.format),zt=ue.convert(Z.type);let We;Z.isData3DTexture?(_.setTexture3D(Z,0),We=k.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(_.setTexture2DArray(Z,0),We=k.TEXTURE_2D_ARRAY):(_.setTexture2D(Z,0),We=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Z.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Z.unpackAlignment);const Le=k.getParameter(k.UNPACK_ROW_LENGTH),dn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),In=k.getParameter(k.UNPACK_SKIP_PIXELS),Cn=k.getParameter(k.UNPACK_SKIP_ROWS),Ci=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,en.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,en.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,oe),k.pixelStorei(k.UNPACK_SKIP_ROWS,ce),k.pixelStorei(k.UNPACK_SKIP_IMAGES,te);const Oe=C.isDataArrayTexture||C.isData3DTexture,Ee=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){const Rn=E.get(C),wn=E.get(Z),Pn=E.get(Rn.__renderTarget),lr=E.get(wn.__renderTarget);U.bindFramebuffer(k.READ_FRAMEBUFFER,Pn.__webglFramebuffer),U.bindFramebuffer(k.DRAW_FRAMEBUFFER,lr.__webglFramebuffer);for(let vi=0;vi<qt;vi++)Oe&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,E.get(C).__webglTexture,K,te+vi),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,E.get(Z).__webglTexture,Et,on+vi)),k.blitFramebuffer(oe,ce,Dt,It,Se,Pe,Dt,It,k.DEPTH_BUFFER_BIT,k.NEAREST);U.bindFramebuffer(k.READ_FRAMEBUFFER,null),U.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||E.has(C)){const Rn=E.get(C),wn=E.get(Z);U.bindFramebuffer(k.READ_FRAMEBUFFER,Ji),U.bindFramebuffer(k.DRAW_FRAMEBUFFER,zn);for(let Pn=0;Pn<qt;Pn++)Oe?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Rn.__webglTexture,K,te+Pn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Rn.__webglTexture,K),Ee?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,wn.__webglTexture,Et,on+Pn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,wn.__webglTexture,Et),K!==0?k.blitFramebuffer(oe,ce,Dt,It,Se,Pe,Dt,It,k.COLOR_BUFFER_BIT,k.NEAREST):Ee?k.copyTexSubImage3D(We,Et,Se,Pe,on+Pn,oe,ce,Dt,It):k.copyTexSubImage2D(We,Et,Se,Pe,oe,ce,Dt,It);U.bindFramebuffer(k.READ_FRAMEBUFFER,null),U.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Ee?C.isDataTexture||C.isData3DTexture?k.texSubImage3D(We,Et,Se,Pe,on,Dt,It,qt,xe,zt,en.data):Z.isCompressedArrayTexture?k.compressedTexSubImage3D(We,Et,Se,Pe,on,Dt,It,qt,xe,en.data):k.texSubImage3D(We,Et,Se,Pe,on,Dt,It,qt,xe,zt,en):C.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Et,Se,Pe,Dt,It,xe,zt,en.data):C.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Et,Se,Pe,en.width,en.height,xe,en.data):k.texSubImage2D(k.TEXTURE_2D,Et,Se,Pe,Dt,It,xe,zt,en);k.pixelStorei(k.UNPACK_ROW_LENGTH,Le),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,dn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,In),k.pixelStorei(k.UNPACK_SKIP_ROWS,Cn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ci),Et===0&&Z.generateMipmaps&&k.generateMipmap(We),U.unbindTexture()},this.copyTextureToTexture3D=function(C,Z,nt=null,rt=null,K=0){return Ya('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Z,nt,rt,K)},this.initRenderTarget=function(C){E.get(C).__webglFramebuffer===void 0&&_.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?_.setTextureCube(C,0):C.isData3DTexture?_.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?_.setTexture2DArray(C,0):_.setTexture2D(C,0),U.unbindTexture()},this.resetState=function(){N=0,A=0,I=null,U.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ve._getUnpackColorSpace()}}function Zu(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function he(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");return[e,n]}function me(i,t,e,n,s=.08){for(let r=0;r<16;r++){const o=n()*t,a=n()*e,c=24+n()*(Math.min(t,e)*.28),h=i.createRadialGradient(o,a,2,o,a,c),d=n()>.45;h.addColorStop(0,d?`rgba(255, 244, 224, ${s*.85})`:`rgba(46, 32, 20, ${s*.7})`),h.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=h,i.fillRect(0,0,t,e)}for(let r=0;r<Math.floor(t*e/140);r++){const o=n()*t,a=n()*e,c=1+n()*1.8;i.fillStyle=n()>.5?`rgba(255,250,240,${s*.5})`:`rgba(42,28,16,${s*.48})`,i.fillRect(o,a,c,c)}}function ge(i,t=1,e=1,n=!1){const s=new Zs(i);return s.colorSpace=tn,s.wrapS=n?pi:tr,s.wrapT=n?pi:tr,s.repeat.set(t,e),s.anisotropy=4,s.needsUpdate=!0,s}function Na(i,t,e,n,s,r){const o=Math.floor(e*.68);i.fillStyle=n,i.fillRect(0,o,t,e-o);const a=16;for(let c=0;c<t;c+=a)i.fillStyle=s,i.fillRect(c,o,2,e-o),i.fillStyle="rgba(255, 250, 240, 0.25)",i.fillRect(c+2,o,2,e-o);i.fillStyle=r,i.fillRect(0,o-8,t,10),i.fillStyle="rgba(54, 34, 18, 0.42)",i.fillRect(0,o+2,t,3),i.fillRect(0,o-9,t,2),i.fillStyle="#6B4C30",i.fillRect(0,e-22,t,22),i.fillStyle="rgba(42, 26, 14, 0.48)",i.fillRect(0,e-23,t,2)}function Tx(){const i=Zu(4219),t=(()=>{const[U,l]=he(256,256);l.fillStyle="#8E3B2E",l.fillRect(0,0,256,256);const E=8,_=256/E;for(let g=0;g<E;g++){const L=(i()-.5)*18;l.fillStyle=`rgb(${142+L}, ${59+L*.45}, ${46+L*.35})`,l.fillRect(g*_,0,_-1,256),l.strokeStyle="rgba(54, 18, 12, 0.24)",l.lineWidth=1.1;for(let O=0;O<6;O++){const V=g*_+3+i()*(_-6);l.beginPath(),l.moveTo(V,0),l.bezierCurveTo(V+(i()-.5)*4,85,V+(i()-.5)*4,170,V,256),l.stroke()}l.fillStyle="rgba(42, 16, 12, 0.55)",l.fillRect(g*_+_-2,0,2,256)}return me(l,256,256,i,.08),ge(U,2,1)})(),e=(()=>{const[U,l]=he(256,256);l.fillStyle="#C9BCA6",l.fillRect(0,0,256,256);for(let E=0;E<28;E++){const _=i()*256,g=i()*256,L=16+i()*48,O=l.createRadialGradient(_,g,2,_,g,L);O.addColorStop(0,i()>.4?"rgba(112, 96, 76, 0.24)":"rgba(222, 210, 188, 0.26)"),O.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=O,l.fillRect(0,0,256,256)}l.strokeStyle="rgba(84, 68, 52, 0.36)",l.lineWidth=1.1;for(let E=0;E<6;E++){let _=i()*256,g=i()*200;l.beginPath(),l.moveTo(_,g);for(let L=0;L<5;L++)_+=(i()-.5)*22,g+=8+i()*16,l.lineTo(_,g);l.stroke()}return l.fillStyle="#735C44",l.fillRect(0,236,256,20),me(l,256,256,i,.11),ge(U,2,1)})(),n=(()=>{const[U,l]=he(256,256),E=l.createLinearGradient(0,0,0,256);return E.addColorStop(0,"#F0E4CE"),E.addColorStop(1,"#E2D2B4"),l.fillStyle=E,l.fillRect(0,0,256,256),l.fillStyle="#7D5C3C",l.fillRect(0,230,256,26),l.fillStyle="rgba(46, 30, 16, 0.4)",l.fillRect(0,229,256,2),me(l,256,256,i,.08),ge(U,2,1)})(),s=(()=>{const[U,l]=he(512,512);l.fillStyle="#8F7B64",l.fillRect(0,0,512,512);const E=10,_=512/E;for(let g=0;g<E;g++){const L=g*_,O=(i()-.5)*18;l.fillStyle=`rgb(${142+O}, ${122+O*.8}, ${98+O*.6})`,l.fillRect(0,L,512,_-1),l.fillStyle="rgba(54, 42, 30, 0.5)",l.fillRect(0,L+_-2,512,2)}for(let g=0;g<36;g++){const L=i()*512,O=i()*512,V=18+i()*52,q=l.createRadialGradient(L,O,2,L,O,V);q.addColorStop(0,"rgba(196, 186, 168, 0.24)"),q.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=q,l.fillRect(0,0,512,512)}return me(l,512,512,i,.1),ge(U,2,2)})(),r=(()=>{const[U,l]=he(256,128);l.fillStyle="#7C8E6E",l.fillRect(0,0,256,128);for(let E=0;E<3;E++){const _=10+E*82;l.fillStyle="#6B7D5E",l.fillRect(_,14,72,98),l.strokeStyle="#DFC89E",l.lineWidth=3,l.strokeRect(_+4,18,64,90),l.fillStyle="#D4A14E",l.beginPath(),l.moveTo(_+36,52),l.lineTo(_+44,63),l.lineTo(_+36,74),l.lineTo(_+28,63),l.closePath(),l.fill(),l.fillStyle="#523620",l.beginPath(),l.arc(_+60,62,4,0,Math.PI*2),l.fill()}return me(l,256,128,i,.08),ge(U,1,1,!0)})(),o=(()=>{const[U,l]=he(256,128);l.fillStyle="#5B3E26",l.fillRect(0,0,256,128);const E=["#A44638","#4E6B7B","#C99B4E","#6B8254","#8B5A42","#D4B67A","#5E4B6B"];for(let _=0;_<2;_++){const g=_===0?58:118;l.fillStyle="#7A5434",l.fillRect(6,g,244,8);let L=12;for(;L<236;){const O=10+Math.floor(i()*11),V=32+Math.floor(i()*16);l.fillStyle=E[Math.floor(i()*E.length)],l.fillRect(L,g-V,O-1,V),l.strokeStyle="rgba(34, 22, 12, 0.5)",l.strokeRect(L,g-V,O-1,V),L+=O+1}}return me(l,256,128,i,.07),ge(U,1,1,!0)})(),a=(()=>{const[U,l]=he(256,256);l.fillStyle="#F0E5CE",l.fillRect(0,0,256,256);const E=32;for(let _=0;_<256;_+=E){l.fillStyle="rgba(132, 149, 108, 0.26)",l.fillRect(_+4,0,12,176),l.fillStyle="rgba(196, 152, 86, 0.24)",l.fillRect(_+19,0,4,176);for(let g=18;g<168;g+=36)l.strokeStyle="rgba(92, 110, 68, 0.58)",l.lineWidth=1.4,l.beginPath(),l.moveTo(_+26,g+12),l.quadraticCurveTo(_+29,g,_+26,g-10),l.stroke(),l.fillStyle="rgba(104, 124, 74, 0.62)",l.beginPath(),l.ellipse(_+23,g+2,3.2,1.8,-.5,0,Math.PI*2),l.ellipse(_+29,g-3,3.2,1.8,.5,0,Math.PI*2),l.fill(),l.fillStyle="rgba(162, 68, 52, 0.72)",l.beginPath(),l.arc(_+26,g-10,2.2,0,Math.PI*2),l.fill()}return Na(l,256,256,"#D5D4BC","rgba(84, 88, 66, 0.34)","#B6A888"),me(l,256,256,i,.07),ge(U,2,1)})(),c=(()=>{const[U,l]=he(256,256);l.fillStyle="#EFE4CF",l.fillRect(0,0,256,256),l.strokeStyle="rgba(108, 132, 148, 0.22)",l.lineWidth=1.4;for(let g=-256;g<512;g+=42)l.beginPath(),l.moveTo(g,0),l.lineTo(g+176,176),l.moveTo(g+176,0),l.lineTo(g,176),l.stroke();const E=6,_=4;for(let g=0;g<_;g++)for(let L=0;L<E;L++){const O=(L+g%2*.5)*(256/E),V=20+g*40;l.fillStyle="rgba(112, 130, 84, 0.65)",l.beginPath(),l.ellipse(O-6,V+4,5,2.5,-.5,0,Math.PI*2),l.ellipse(O+6,V+4,5,2.5,.5,0,Math.PI*2),l.fill();const q=(g+L)%2===0?"rgba(98, 126, 148, 0.78)":"rgba(176, 98, 82, 0.72)";l.fillStyle=q;for(let st=0;st<5;st++){const lt=st/5*Math.PI*2;l.beginPath(),l.arc(O+Math.cos(lt)*4.2,V+Math.sin(lt)*4.2,2.8,0,Math.PI*2),l.fill()}l.fillStyle="#D8A852",l.beginPath(),l.arc(O,V,2.4,0,Math.PI*2),l.fill()}return Na(l,256,256,"#DECBA9","rgba(102, 78, 48, 0.34)","#A8865A"),me(l,256,256,i,.07),ge(U,2,1)})(),h=(()=>{const[U,l]=he(256,256);l.fillStyle="#B89266",l.fillRect(0,0,256,256);const E=8,_=256/E;for(let g=0;g<E;g++){const L=(i()-.5)*22;l.fillStyle=`rgb(${182+L}, ${144+L*.8}, ${100+L*.6})`,l.fillRect(g*_,0,_-1,256),l.strokeStyle="rgba(72, 46, 22, 0.25)",l.lineWidth=1.1;for(let O=0;O<6;O++){const V=g*_+4+i()*(_-8);l.beginPath(),l.moveTo(V,0),l.quadraticCurveTo(V+(i()-.5)*5,128,V,256),l.stroke()}i()>.5&&(l.fillStyle="rgba(74, 46, 22, 0.38)",l.beginPath(),l.ellipse(g*_+_*.5,40+i()*170,3.5,6,0,0,Math.PI*2),l.fill()),l.fillStyle="rgba(54, 34, 16, 0.52)",l.fillRect(g*_+_-2,0,2,256)}return l.fillStyle="#624328",l.fillRect(0,232,256,24),me(l,256,256,i,.08),ge(U,2,1)})(),d=(()=>{const[U,l]=he(256,256);l.fillStyle="#ECDDC2",l.fillRect(0,0,256,256);for(let E=16;E<170;E+=32)for(let _=16;_<256;_+=32)l.strokeStyle="rgba(154, 114, 62, 0.38)",l.lineWidth=1.4,l.beginPath(),l.moveTo(_,E-10),l.lineTo(_+10,E),l.lineTo(_,E+10),l.lineTo(_-10,E),l.closePath(),l.stroke(),l.fillStyle="rgba(148, 72, 54, 0.45)",l.beginPath(),l.arc(_,E,2.5,0,Math.PI*2),l.fill();return Na(l,256,256,"#D9C5A2","rgba(92, 68, 42, 0.34)","#9A784E"),me(l,256,256,i,.07),ge(U,2,1)})(),u=(()=>{const[U,l]=he(512,512);l.fillStyle="#B48A5E",l.fillRect(0,0,512,512);const E=10,_=512/E;for(let g=0;g<E;g++){const L=g*_,O=(i()-.5)*20;l.fillStyle=`rgb(${178+O}, ${136+O*.8}, ${92+O*.6})`,l.fillRect(0,L,512,_-1);const V=60+i()*390;l.fillStyle="rgba(62, 38, 18, 0.48)",l.fillRect(V,L,2,_),l.strokeStyle="rgba(84, 54, 28, 0.2)",l.lineWidth=1.2;for(let q=0;q<5;q++){const st=L+6+i()*(_-12);l.beginPath(),l.moveTo(0,st),l.quadraticCurveTo(256,st+(i()-.5)*6,512,st),l.stroke()}i()>.55&&(l.fillStyle="rgba(82, 50, 24, 0.36)",l.beginPath(),l.ellipse(40+i()*430,L+_*.5,6,3,0,0,Math.PI*2),l.fill()),l.fillStyle="rgba(58, 36, 18, 0.5)",l.fillRect(0,L+_-2,512,2)}return me(l,512,512,i,.08),ge(U,3,2)})();function f(U){return(U+34)/68*1024}function p(U){return(U+29)/58*1024}function x(U){const[l,E]=he(1024,1024),_=Zu(U?9921:7713);E.fillStyle=U?"#E4ECF0":"#6E804B",E.fillRect(0,0,1024,1024);for(let L=0;L<120;L++){const O=_()*1024,V=_()*1024,q=45+_()*135,st=E.createRadialGradient(O,V,4,O,V,q);if(U){const lt=["rgba(202, 216, 228, 0.24)","rgba(252, 253, 255, 0.36)","rgba(182, 198, 212, 0.18)"];st.addColorStop(0,lt[Math.floor(_()*lt.length)])}else{const lt=["rgba(134, 150, 82, 0.26)","rgba(84, 102, 54, 0.28)","rgba(166, 150, 88, 0.22)","rgba(104, 124, 68, 0.22)"];st.addColorStop(0,lt[Math.floor(_()*lt.length)])}st.addColorStop(1,"rgba(0,0,0,0)"),E.fillStyle=st,E.fillRect(0,0,1024,1024)}function g(L,O,V,q,st=.92){E.save(),E.translate(f(L),p(O)),E.scale(1,q/V*(68/58));const lt=V/68*1024,Rt=E.createRadialGradient(0,0,lt*.38,0,0,lt);U?(Rt.addColorStop(0,`rgba(206, 212, 214, ${st})`),Rt.addColorStop(.72,`rgba(216, 222, 226, ${st*.72})`),Rt.addColorStop(1,"rgba(216, 222, 226, 0)")):(Rt.addColorStop(0,`rgba(192, 170, 138, ${st})`),Rt.addColorStop(.7,`rgba(182, 160, 128, ${st*.74})`),Rt.addColorStop(1,"rgba(182, 160, 128, 0)")),E.fillStyle=Rt,E.beginPath(),E.arc(0,0,lt,0,Math.PI*2),E.fill(),E.restore()}g(.4,5.1,8.8,3.6,.95),g(.3,9.8,3.2,4.4,.85),g(-8.6,1,3.2,6.2,.92),g(-6.2,4.8,3.8,2.8,.85);for(let L=0;L<650;L++){const O=-10.5+_()*20.5,V=-2.5+_()*12;if(!(V>2.4&&V<8.4&&O>-8.5&&O<8.2||O>-10.8&&O<-6.4&&V>-3.5&&V<6.5))continue;const st=f(O),lt=p(V),Rt=1+_()*2.2;E.fillStyle=U?_()>.5?"rgba(156, 164, 170, 0.42)":"rgba(245, 250, 254, 0.55)":_()>.5?"rgba(136, 114, 86, 0.45)":"rgba(222, 206, 178, 0.48)",E.beginPath(),E.ellipse(st,lt,Rt,Rt*.72,_()*Math.PI,0,Math.PI*2),E.fill()}for(let L=0;L<720;L++){const O=_()*1024,V=_()*1024;if(U)E.strokeStyle="rgba(148, 146, 138, 0.28)",E.lineWidth=1,E.beginPath(),E.moveTo(O,V),E.lineTo(O+(_()-.5)*4,V-3-_()*4),E.stroke();else if(E.strokeStyle=_()>.45?"rgba(66, 82, 40, 0.42)":"rgba(148, 164, 90, 0.42)",E.lineWidth=1.3,E.beginPath(),E.moveTo(O,V),E.lineTo(O+(_()-.5)*5,V-4-_()*6),E.stroke(),_()>.9){const q=["#F6E6A2","#FAF6EC","#9AB4D2","#E29E84"][Math.floor(_()*4)];E.fillStyle=q,E.beginPath(),E.arc(O,V-5,1.8,0,Math.PI*2),E.fill()}}return me(E,1024,1024,_,U?.05:.07),ge(l,1,1,!0)}const S=x(!1),v=x(!0),m=(()=>{const[U,l]=he(256,128);l.fillStyle="#534F47",l.fillRect(0,0,256,128);for(let E=0;E<3;E++){let _=E%2*-18;for(;_<256;){const g=28+i()*26,L=36+(i()-.5)*6,O=E*42+3,V=110+Math.floor((i()-.5)*34);l.fillStyle=`rgb(${V}, ${V-4}, ${V-10})`,l.beginPath(),l.roundRect(_+2,O,g-4,L,6),l.fill(),l.strokeStyle="rgba(38, 34, 28, 0.55)",l.lineWidth=2,l.stroke(),_+=g}}return me(l,256,128,i,.07),ge(U,4,1)})(),R=(()=>{const[U,l]=he(256,128),E=["#9A4436","#E5D6BC","#4C5F6B","#C79B58","#E5D6BC","#7A8258","#9A4436"],_=256/16;for(let g=0;g<16;g++)l.fillStyle=E[g%E.length],l.fillRect(g*_,0,_+1,128);for(let g=0;g<128;g+=4)l.fillStyle=g%8===0?"rgba(255,248,236,0.18)":"rgba(42,28,18,0.16)",l.fillRect(0,g,256,2);return me(l,256,128,i,.07),ge(U,1,1)})(),P=(()=>{const[U,l]=he(256,256);l.fillStyle="#966A42",l.fillRect(0,0,256,256);for(let E=0;E<42;E++){l.strokeStyle=i()>.5?"rgba(54, 34, 16, 0.28)":"rgba(192, 148, 100, 0.22)",l.lineWidth=1.5;const _=i()*256;l.beginPath(),l.moveTo(0,_),l.quadraticCurveTo(128,_+(i()-.5)*10,256,_),l.stroke()}return me(l,256,256,i,.08),ge(U,1,1)})(),b=(()=>{const[U,l]=he(256,256);l.fillStyle="#5F422A",l.fillRect(0,0,256,256);for(let E=0;E<36;E++){l.strokeStyle="rgba(28, 16, 8, 0.32)",l.lineWidth=1.6;const _=i()*256;l.beginPath(),l.moveTo(0,_),l.lineTo(256,_+(i()-.5)*6),l.stroke()}return me(l,256,256,i,.08),ge(U,1,1)})(),B=(()=>{const[U,l]=he(256,256),E=8,_=256/E,g=["#A54A3A","#EFE3CE","#C98A54","#E5D3B3"];for(let L=0;L<E;L++)for(let O=0;O<E;O++)l.fillStyle=(O+L)%2===0?g[0]:g[(O+L*2)%2===0?1:3],(O*3+L)%5===0&&(l.fillStyle=g[2]),l.fillRect(O*_,L*_,_,_),l.strokeStyle="rgba(65, 36, 24, 0.28)",l.strokeRect(O*_,L*_,_,_);return me(l,256,256,i,.07),ge(U,1,1)})(),N=(()=>{const[U,l]=he(128,128);l.fillStyle="#F5EBDA",l.fillRect(0,0,128,128),l.fillStyle="rgba(168, 66, 52, 0.65)";for(let E=0;E<128;E+=16)l.fillRect(E,0,8,128),l.fillRect(0,E,128,8);return me(l,128,128,i,.06),ge(U,1,1)})(),A=(()=>{const[U,l]=he(128,256);l.fillStyle="#EAE4D8",l.fillRect(0,0,128,256);for(let E=0;E<48;E++){const _=i()*256,g=i()*110,L=10+i()*28;l.fillStyle=i()>.35?"rgba(54, 48, 42, 0.72)":"rgba(130, 114, 92, 0.45)",l.fillRect(g,_,L,2+i()*3)}return me(l,128,256,i,.06),ge(U,1,2)})(),I=(()=>{const[U,l]=he(256,256);l.fillStyle="#6A7D43",l.fillRect(0,0,256,256);const E=["#7E934E","#B4A54E","#566835","#93A259","#C8AC54"];for(let _=0;_<240;_++)l.fillStyle=E[Math.floor(i()*E.length)],l.beginPath(),l.ellipse(i()*256,i()*256,6+i()*10,4+i()*7,i()*Math.PI,0,Math.PI*2),l.fill();return me(l,256,256,i,.08),ge(U,1,1)})(),T=(()=>{const[U,l]=he(256,256);l.fillStyle="#CFD9DD",l.fillRect(0,0,256,256);const E=["#EBF2F6","#B7C6CE","#94A39B","#DCE6EB"];for(let _=0;_<200;_++)l.fillStyle=E[Math.floor(i()*E.length)],l.beginPath(),l.ellipse(i()*256,i()*256,7+i()*10,5+i()*7,i()*Math.PI,0,Math.PI*2),l.fill();return me(l,256,256,i,.06),ge(U,1,1)})(),w=(()=>{const[U,l]=he(256,256);l.fillStyle="#364A34",l.fillRect(0,0,256,256);const E=["#2B3D2A","#445C3E","#4F6946","#253524"];for(let _=0;_<240;_++)l.fillStyle=E[Math.floor(i()*E.length)],l.beginPath(),l.ellipse(i()*256,i()*256,5+i()*9,3+i()*5,i()*Math.PI,0,Math.PI*2),l.fill();return me(l,256,256,i,.07),ge(U,1,1)})(),z=(()=>{const[U,l]=he(256,256);l.fillStyle="#4B5E52",l.fillRect(0,0,256,256);const E=["#DCE6EC","#EFF5F8","#3B4F42","#BACAD2"];for(let _=0;_<240;_++)l.fillStyle=E[Math.floor(i()*E.length)],l.beginPath(),l.ellipse(i()*256,i()*256,6+i()*10,4+i()*6,i()*Math.PI,0,Math.PI*2),l.fill();return me(l,256,256,i,.06),ge(U,1,1)})(),et=(()=>{const[U,l]=he(128,128);return l.fillStyle="#333438",l.fillRect(0,0,128,128),me(l,128,128,i,.12),ge(U,1,1)})(),tt=(()=>{const[U,l]=he(256,256);l.fillStyle="#4B3E35",l.fillRect(0,0,256,256);for(let E=0;E<8;E++){const _=E*32;for(let g=0;g<8;g++){const L=g*32+E%2*16-16,O=(i()-.5)*18;l.fillStyle=`rgb(${78+O}, ${64+O*.8}, ${55+O*.7})`,l.fillRect(L,_,30,30),l.strokeStyle="rgba(26, 20, 16, 0.52)",l.strokeRect(L,_,30,30)}}return me(l,256,256,i,.08),ge(U,2,2)})(),ht=(()=>{const[U,l]=he(256,256);return l.fillStyle="#E6EEF2",l.fillRect(0,0,256,256),me(l,256,256,i,.06),ge(U,1,1)})(),ft=(()=>{const[U,l]=he(128,128);return l.fillStyle="#B89468",l.fillRect(0,0,128,128),l.fillStyle="#9C7A52",l.fillRect(0,58,128,12),l.strokeStyle="rgba(66, 46, 24, 0.48)",l.lineWidth=3,l.strokeRect(2,2,124,124),me(l,128,128,i,.1),ge(U,1,1)})(),dt=(()=>{const[U,l]=he(128,96);return l.fillStyle="#D9E4E8",l.fillRect(0,0,128,54),l.fillStyle="#849A5C",l.fillRect(0,54,128,42),l.fillStyle="#963C2E",l.fillRect(46,42,34,24),l.fillStyle="#4A3C32",l.beginPath(),l.moveTo(40,44),l.lineTo(63,26),l.lineTo(86,44),l.fill(),l.fillStyle="#F2E8D5",l.fillRect(58,50,8,8),me(l,128,96,i,.08),ge(U,1,1,!0)})(),_t=(()=>{const[U,l]=he(128,128),E=l.createRadialGradient(64,64,6,64,64,58);E.addColorStop(0,"rgba(28, 18, 10, 0.52)"),E.addColorStop(.6,"rgba(28, 18, 10, 0.24)"),E.addColorStop(1,"rgba(28, 18, 10, 0)"),l.fillStyle=E,l.fillRect(0,0,128,128);const _=new Zs(U);return _.colorSpace=tn,_})(),at=(()=>{const[U,l]=he(256,256);l.fillStyle="#8FA07F",l.fillRect(0,0,256,256),l.strokeStyle="#53432E",l.lineWidth=6,l.strokeRect(18,18,220,220),l.fillStyle="#D5B57B",l.fillRect(28,28,200,200),l.strokeStyle="#6E7F5E",l.lineWidth=4,l.strokeRect(36,36,184,184),l.strokeStyle="#4B3624",l.lineWidth=2.5,l.beginPath(),l.moveTo(128,198),l.quadraticCurveTo(116,140,128,72),l.stroke(),l.fillStyle="#5E784B";for(const[E,_,g]of[[104,154,-.6],[152,154,.6],[96,118,-.5],[160,118,.5]])l.save(),l.translate(E,_),l.rotate(g),l.beginPath(),l.ellipse(0,0,20,9,0,0,Math.PI*2),l.fill(),l.stroke(),l.restore();l.fillStyle="#B8543A";for(let E=0;E<6;E++){const _=E/6*Math.PI*2;l.beginPath(),l.arc(128+Math.cos(_)*16,86+Math.sin(_)*16,12,0,Math.PI*2),l.fill(),l.stroke()}return l.fillStyle="#E5B85B",l.beginPath(),l.arc(128,86,11,0,Math.PI*2),l.fill(),l.stroke(),l.fillStyle="#38312B",l.fillRect(4,52,30,10),l.fillRect(4,192,30,10),me(l,256,256,i,.1),ge(U,1,1,!0)})(),Pt=(()=>{const[U,l]=he(256,256);l.fillStyle="#B6844E",l.fillRect(0,0,256,256);for(let E=0;E<5;E++){const _=E*51;l.fillStyle=E%2===0?"rgba(138, 92, 46, 0.25)":"rgba(232, 188, 130, 0.18)",l.fillRect(0,_,256,51),l.strokeStyle="rgba(54, 34, 18, 0.55)",l.lineWidth=2,l.beginPath(),l.moveTo(0,_),l.lineTo(256,_),l.stroke();for(let g=0;g<6;g++){l.strokeStyle="rgba(66, 42, 20, 0.22)",l.lineWidth=1.2,l.beginPath();const L=_+8+g*7;l.moveTo(0,L),l.bezierCurveTo(85,L+(i()-.5)*8,170,L+(i()-.5)*8,256,L),l.stroke()}}for(const[E,_,g]of[[68,84,24],[185,166,18],[142,58,14]])l.strokeStyle="rgba(58, 36, 18, 0.34)",l.lineWidth=3,l.beginPath(),l.arc(E,_,g,0,Math.PI*2),l.stroke();for(let E=0;E<18;E++){l.strokeStyle="rgba(48, 28, 14, 0.38)",l.lineWidth=1.2;const _=20+i()*210,g=15+i()*220;l.beginPath(),l.moveTo(_,g),l.lineTo(_+(i()-.5)*28,g+(i()-.5)*14),l.stroke()}return me(l,256,256,i,.11),ge(U,1,1)})(),Ht=(()=>{const[U,l]=he(256,256);l.fillStyle="#332E2A",l.fillRect(0,0,256,256),l.strokeStyle="#534B44",l.lineWidth=5,l.strokeRect(14,14,228,228),l.strokeStyle="#201C19",l.lineWidth=3,l.strokeRect(22,22,212,212);for(let E=0;E<420;E++)l.fillStyle=i()>.5?"rgba(110, 96, 84, 0.16)":"rgba(16, 12, 10, 0.28)",l.fillRect(i()*256,i()*256,2+i()*4,2+i()*4);return l.strokeStyle="rgba(118, 106, 94, 0.42)",l.lineWidth=2.5,l.beginPath(),l.ellipse(128,128,56,36,0,0,Math.PI*2),l.stroke(),me(l,256,256,i,.08),ge(U,1,1,!0)})(),Yt=(()=>{const[U,l]=he(256,160);l.fillStyle="#5B3A24",l.fillRect(0,0,256,160),l.strokeStyle="#2D1A0E",l.lineWidth=6,l.strokeRect(4,4,248,152),l.fillStyle="#D8C59E",l.fillRect(18,20,118,92),l.strokeStyle="rgba(92, 68, 42, 0.45)",l.lineWidth=2;for(let _=22;_<136;_+=6)l.beginPath(),l.moveTo(_,20),l.lineTo(_,112),l.stroke();for(let _=24;_<112;_+=6)l.beginPath(),l.moveTo(18,_),l.lineTo(136,_),l.stroke();const E=l.createLinearGradient(148,22,238,96);E.addColorStop(0,"#FFE394"),E.addColorStop(1,"#F2A83B"),l.fillStyle=E,l.fillRect(148,24,90,56),l.strokeStyle="#382212",l.lineWidth=3,l.strokeRect(148,24,90,56),l.strokeStyle="#4E2E14",l.lineWidth=1.5;for(let _=156;_<=230;_+=8)l.beginPath(),l.moveTo(_,48),l.lineTo(_,58),l.stroke();l.strokeStyle="#B83024",l.lineWidth=2.5,l.beginPath(),l.moveTo(192,26),l.lineTo(192,78),l.stroke();for(const _ of[46,108,170,218])l.fillStyle="#C99A49",l.beginPath(),l.arc(_,134,11,0,Math.PI*2),l.fill(),l.strokeStyle="#3A2412",l.lineWidth=2,l.stroke();return me(l,256,160,i,.06),ge(U,1,1,!0)})(),Lt=(()=>{const[U,l]=he(256,160);l.fillStyle="#5C7485",l.fillRect(0,0,256,160),l.strokeStyle="rgba(32, 42, 50, 0.45)",l.lineWidth=2;for(const E of[40,80,120])l.beginPath(),l.moveTo(0,E),l.lineTo(256,E),l.stroke();return l.strokeStyle="#D5BC88",l.lineWidth=3,l.strokeRect(16,16,224,128),l.fillStyle="#2B2622",l.fillRect(42,0,16,135),l.fillRect(198,0,16,135),l.beginPath(),l.arc(128,48,12,0,Math.PI*2),l.fill(),me(l,256,160,i,.1),ge(U,1,1,!0)})(),Qt=(()=>{const[U,l]=he(256,160);l.clearRect(0,0,256,160);const E=["#8F3B2E","#D5B57B","#5E7552","#4F697A","#C88D48","#E2D4B8","#8F3B2E","#5E7552"];for(let g=0;g<E.length;g++){const L=120-g*13,O=72-g*7.8;if(L<=6||O<=4)break;l.fillStyle=E[g],l.beginPath(),l.ellipse(128,80,L,O,0,0,Math.PI*2),l.fill(),l.strokeStyle="rgba(54, 34, 18, 0.42)",l.lineWidth=2,l.setLineDash([5,3]),l.stroke(),l.setLineDash([])}const _=new Zs(U);return _.colorSpace=tn,_.needsUpdate=!0,_})(),j=(()=>{const[U,l]=he(128,128);l.fillStyle="#9C4B3B",l.fillRect(0,0,128,128),l.strokeStyle="rgba(242, 224, 198, 0.45)",l.lineWidth=2;for(let E=8;E<128;E+=16)for(let _=0;_<128;_+=16)l.beginPath(),l.moveTo(_,E),l.lineTo(_+8,E+6),l.lineTo(_+16,E),l.stroke();return me(l,128,128,i,.08),ge(U,2,2)})(),wt=(()=>{const[U,l]=he(128,160);l.fillStyle="#5C3D24",l.fillRect(0,0,128,160),l.fillStyle="#F2E8D2",l.fillRect(14,14,100,132),l.strokeStyle="#9B8768",l.lineWidth=2,l.strokeRect(20,20,88,120),l.strokeStyle="#4B633C",l.lineWidth=2.5,l.beginPath(),l.moveTo(64,132),l.quadraticCurveTo(56,86,66,38),l.stroke(),l.fillStyle="#658050";for(const[E,_,g]of[[50,102,-.6],[76,94,.6],[48,72,-.5],[78,66,.5]])l.save(),l.translate(E,_),l.rotate(g),l.beginPath(),l.ellipse(0,0,12,5,0,0,Math.PI*2),l.fill(),l.restore();l.fillStyle="#C4503B";for(const[E,_]of[[66,38],[54,48],[76,50],[62,58]])l.beginPath(),l.arc(E,_,6,0,Math.PI*2),l.fill();return me(l,128,160,i,.08),ge(U,1,1,!0)})(),Vt=(()=>{const[U,l]=he(256,256);l.fillStyle="#6E695E",l.fillRect(0,0,256,256);for(let E=0;E<8;E++){const _=E*32,g=E%2*20;for(let L=-1;L<7;L++){const O=L*42+g,V=110+Math.floor(i()*44);l.fillStyle=`rgb(${V}, ${V-4}, ${V-10})`,l.beginPath(),l.roundRect(O+2,_+2,38,28,6),l.fill(),l.strokeStyle="rgba(42, 36, 28, 0.55)",l.lineWidth=2,l.stroke(),i()>.65&&(l.fillStyle="rgba(92, 118, 62, 0.45)",l.beginPath(),l.arc(O+12+i()*18,_+24,6+i()*6,0,Math.PI*2),l.fill())}}return me(l,256,256,i,.1),ge(U,2,1)})(),Ot=(()=>{const[U,l]=he(64,64),E=l.createLinearGradient(0,0,0,64);E.addColorStop(0,"rgba(30, 18, 8, 0.42)"),E.addColorStop(.5,"rgba(30, 18, 8, 0.14)"),E.addColorStop(1,"rgba(30, 18, 8, 0)"),l.fillStyle=E,l.fillRect(0,0,64,64);const _=new Zs(U);return _.colorSpace=tn,_})(),re=(()=>{const[U,l]=he(128,128),E=l.createRadialGradient(64,64,2,64,64,60);E.addColorStop(0,"rgba(255, 240, 195, 0.95)"),E.addColorStop(.35,"rgba(255, 192, 92, 0.45)"),E.addColorStop(1,"rgba(255, 160, 60, 0)"),l.fillStyle=E,l.fillRect(0,0,128,128);const _=new Zs(U);return _.colorSpace=tn,_})(),Te=(()=>{const[U,l]=he(512,512),E=l.createLinearGradient(0,0,512,512);E.addColorStop(0,"#BC8954"),E.addColorStop(.5,"#A97442"),E.addColorStop(1,"#986536"),l.fillStyle=E,l.fillRect(0,0,512,512);const _=4,g=512/_;for(let L=0;L<_;L++){const O=L*g;l.fillStyle=L%2===0?"rgba(255, 224, 172, 0.14)":"rgba(62, 34, 14, 0.11)",l.fillRect(0,O,512,g),l.strokeStyle="rgba(48, 28, 14, 0.48)",l.lineWidth=2.2,l.beginPath(),l.moveTo(0,O+1);for(let V=32;V<=512;V+=32)l.lineTo(V,O+1+(i()-.5)*2.2);l.stroke(),l.strokeStyle="rgba(248, 218, 168, 0.34)",l.lineWidth=1.4,l.beginPath(),l.moveTo(0,O+4),l.lineTo(512,O+4),l.stroke()}for(let L=0;L<68;L++){const O=i()*512,V=i()>.38;l.strokeStyle=V?"rgba(54, 30, 14, 0.28)":"rgba(242, 206, 152, 0.24)",l.lineWidth=V?1.2+i()*1.4:1+i()*1.2,l.beginPath(),l.moveTo(0,O),l.bezierCurveTo(170,O+(i()-.5)*18,340,O+(i()-.5)*18,512,O+(i()-.5)*8),l.stroke()}for(let L=0;L<5;L++){const O=54+i()*404,V=44+i()*424,q=14+i()*16,st=6+i()*6;for(let lt=3;lt>=1;lt--)l.strokeStyle=lt===1?"rgba(42, 22, 10, 0.58)":"rgba(66, 38, 18, 0.32)",l.lineWidth=1.5,l.beginPath(),l.ellipse(O,V,q*(lt/3),st*(lt/3),(i()-.5)*.2,0,Math.PI*2),l.stroke()}return l.strokeStyle="rgba(48, 28, 14, 0.36)",l.lineWidth=6,l.strokeRect(3,3,506,506),me(l,512,512,i,.09),ge(U,1,1)})(),ie=(()=>{const[U,l]=he(512,512),E=l.createLinearGradient(0,0,512,512);E.addColorStop(0,"#E8DAC1"),E.addColorStop(.55,"#DECBA9"),E.addColorStop(1,"#CEB58E"),l.fillStyle=E,l.fillRect(0,0,512,512);for(let _=0;_<60;_++){const g=i()*512;l.strokeStyle=i()>.45?"rgba(138, 96, 56, 0.16)":"rgba(255, 248, 236, 0.26)",l.lineWidth=1.5+i()*2.5,l.beginPath(),l.moveTo(0,g),l.quadraticCurveTo(256,g+(i()-.5)*10,512,g),l.stroke()}return l.strokeStyle="rgba(56, 36, 20, 0.38)",l.lineWidth=5,l.strokeRect(4,4,504,504),me(l,512,512,i,.08),ge(U,1,1)})(),Ae=(()=>{const[U,l]=he(256,128);l.fillStyle="#C9954E",l.fillRect(0,0,256,128),l.fillStyle="#D7A862",l.fillRect(14,14,228,100),l.strokeStyle="#3C2414",l.lineWidth=3.5,l.strokeRect(6,6,244,116),l.strokeStyle="rgba(60, 36, 20, 0.65)",l.lineWidth=2,l.strokeRect(16,16,224,96);for(const[E,_]of[[30,30],[226,30],[30,98],[226,98]])l.fillStyle="#7A4B2E",l.beginPath(),l.arc(E,_,4.5,0,Math.PI*2),l.fill(),l.fillStyle="#F2E5C9",l.beginPath(),l.arc(E,_,2,0,Math.PI*2),l.fill();return me(l,256,128,i,.08),ge(U,1,1,!0)})(),ze=(()=>{const[U,l]=he(256,128);l.fillStyle="#788E6D",l.fillRect(0,0,256,128),l.fillStyle="#E8DAC0",l.fillRect(16,16,224,96),l.strokeStyle="#332012",l.lineWidth=3.8,l.strokeRect(5,5,246,118),l.strokeStyle="#4B321E",l.lineWidth=2.2,l.strokeRect(16,16,224,96);for(const E of[-1,1]){const _=128+E*66;l.strokeStyle="#536D48",l.lineWidth=2.4,l.beginPath(),l.moveTo(_-E*26,68),l.quadraticCurveTo(_,48,_+E*24,66),l.stroke(),l.fillStyle="#6B885A";for(const[g,L,O]of[[-12,-6,-.5],[10,-8,.5],[0,8,.1]])l.save(),l.translate(_+g*E,64+L),l.rotate(O*E),l.beginPath(),l.ellipse(0,0,8,4,0,0,Math.PI*2),l.fill(),l.restore();l.fillStyle="#B84D38";for(let g=0;g<5;g++){const L=g/5*Math.PI*2;l.beginPath(),l.arc(_+Math.cos(L)*7,62+Math.sin(L)*7,4.5,0,Math.PI*2),l.fill()}l.fillStyle="#E6B655",l.beginPath(),l.arc(_,62,4.2,0,Math.PI*2),l.fill(),l.strokeStyle="#3B2414",l.lineWidth=1.2,l.stroke()}return me(l,256,128,i,.08),ge(U,1,1,!0)})(),ve=(()=>{const[U,l]=he(512,512),E=6,_=5,g=512/E,L=512/_,O=["#7C9068","#C89B58","#6B828C","#DFD1B4","#94A37A","#B57B4C"];for(let V=0;V<_;V++)for(let q=0;q<E;q++){const st=q*g,lt=V*L,Rt=O[(V*3+q*2+V%2)%O.length];l.fillStyle=Rt,l.fillRect(st,lt,g+1,L+1);const se=l.createRadialGradient(st+g*.45,lt+L*.4,4,st+g*.5,lt+L*.5,g*.72);se.addColorStop(0,"rgba(255, 248, 232, 0.18)"),se.addColorStop(1,"rgba(48, 30, 16, 0.14)"),l.fillStyle=se,l.fillRect(st,lt,g,L);const yt=(V+q*2)%4;if(yt===0){l.strokeStyle="rgba(248, 238, 218, 0.28)",l.lineWidth=2;for(let bt=st+10;bt<st+g-6;bt+=12)l.beginPath(),l.moveTo(bt,lt+6),l.lineTo(bt,lt+L-6),l.stroke()}else if(yt===1){l.fillStyle="rgba(252, 244, 224, 0.34)";for(let bt=lt+18;bt<lt+L-10;bt+=22)for(let kt=st+16;kt<st+g-10;kt+=22)l.beginPath(),l.arc(kt,bt,2.6,0,Math.PI*2),l.fill()}else yt===2&&(l.strokeStyle="rgba(54, 34, 18, 0.28)",l.lineWidth=1.6,l.beginPath(),l.moveTo(st+g/2,lt+18),l.lineTo(st+g-18,lt+L/2),l.lineTo(st+g/2,lt+L-18),l.lineTo(st+18,lt+L/2),l.closePath(),l.stroke());l.strokeStyle="rgba(52, 32, 18, 0.56)",l.lineWidth=2,l.strokeRect(st,lt,g,L),l.save(),l.setLineDash([5,5]),l.strokeStyle="rgba(246, 236, 212, 0.58)",l.lineWidth=1.6,l.strokeRect(st+5,lt+5,g-10,L-10),l.restore()}return l.strokeStyle="#566948",l.lineWidth=14,l.strokeRect(7,7,498,498),l.strokeStyle="#332012",l.lineWidth=4,l.strokeRect(2,2,508,508),me(l,512,512,i,.09),ge(U,1,1,!0)})(),k=(()=>{const[U,l]=he(512,512),E=6,_=5,g=512/E,L=512/_,O=["#B34E39","#EDE0C8","#78916A","#D69F52","#C56A48","#E2CEAA"];for(let V=0;V<_;V++)for(let q=0;q<E;q++){const st=q*g,lt=V*L,Rt=(V*2+q+(V%2===0?0:2))%O.length;l.fillStyle=O[Rt],l.fillRect(st,lt,g+1,L+1);const se=l.createRadialGradient(st+g*.44,lt+L*.38,4,st+g*.5,lt+L*.5,g*.7);if(se.addColorStop(0,"rgba(255, 250, 236, 0.24)"),se.addColorStop(.75,"rgba(255, 240, 215, 0.0)"),se.addColorStop(1,"rgba(54, 28, 16, 0.22)"),l.fillStyle=se,l.fillRect(st,lt,g,L),Rt===1||Rt===5){const yt=st+g/2,bt=lt+L/2;l.fillStyle="#B34E39";for(let kt=0;kt<6;kt++){const Jt=kt/6*Math.PI*2;l.beginPath(),l.ellipse(yt+Math.cos(Jt)*11,bt+Math.sin(Jt)*11,6,3.6,Jt,0,Math.PI*2),l.fill()}l.fillStyle="#E0A84B",l.beginPath(),l.arc(yt,bt,5.5,0,Math.PI*2),l.fill(),l.strokeStyle="rgba(58, 30, 16, 0.55)",l.lineWidth=1.2,l.stroke()}else if(Rt===0||Rt===2){const yt=st+g/2,bt=lt+L/2;l.strokeStyle="rgba(248, 236, 212, 0.55)",l.lineWidth=2,l.beginPath(),l.moveTo(yt,bt-16),l.lineTo(yt+16,bt),l.lineTo(yt,bt+16),l.lineTo(yt-16,bt),l.closePath(),l.stroke(),l.fillStyle="rgba(248, 236, 212, 0.65)",l.beginPath(),l.arc(yt,bt,3.2,0,Math.PI*2),l.fill()}l.strokeStyle="rgba(54, 28, 16, 0.62)",l.lineWidth=2.2,l.strokeRect(st,lt,g,L),l.save(),l.setLineDash([5,5]),l.strokeStyle="rgba(250, 240, 218, 0.65)",l.lineWidth=1.6,l.strokeRect(st+6,lt+6,g-12,L-12),l.restore()}return l.strokeStyle="#993E2D",l.lineWidth=16,l.strokeRect(8,8,496,496),l.strokeStyle="#331D11",l.lineWidth=4.5,l.strokeRect(2,2,508,508),me(l,512,512,i,.09),ge(U,1,1,!0)})(),Re=(()=>{const[U,l]=he(256,256),E=l.createRadialGradient(128,122,16,128,128,148);E.addColorStop(0,"#F7EFE0"),E.addColorStop(.72,"#EAE0CB"),E.addColorStop(1,"#D2C2A6"),l.fillStyle=E,l.fillRect(0,0,256,256),l.strokeStyle="rgba(130, 108, 82, 0.12)",l.lineWidth=1;for(let _=0;_<256;_+=6)l.beginPath(),l.moveTo(0,_),l.lineTo(256,_),l.stroke(),l.beginPath(),l.moveTo(_,0),l.lineTo(_,256),l.stroke();return l.strokeStyle="rgba(155, 76, 56, 0.42)",l.lineWidth=2.5,l.setLineDash([6,4]),l.strokeRect(18,18,220,220),l.setLineDash([]),l.strokeStyle="rgba(72, 50, 32, 0.22)",l.lineWidth=3,l.beginPath(),l.moveTo(64,124),l.quadraticCurveTo(128,138,192,122),l.stroke(),me(l,256,256,i,.08),ge(U,1,1,!0)})(),mt=(()=>{const[U,l]=he(512,512),E=l.createLinearGradient(0,0,0,360);E.addColorStop(0,"#E3D4B4"),E.addColorStop(.5,"#EADEC2"),E.addColorStop(1,"#DCCAA6"),l.fillStyle=E,l.fillRect(0,0,512,512);for(let _=0;_<512;_+=32)l.fillStyle=_/32%2===0?"rgba(196, 174, 136, 0.16)":"rgba(255, 248, 232, 0.12)",l.fillRect(_,0,14,350);for(let _=0;_<4;_++)for(let g=0;g<6;g++){const L=g*86+(_%2===0?28:70),O=_*82+44;if(!(O>325)){l.strokeStyle="rgba(104, 120, 86, 0.52)",l.lineWidth=1.8,l.beginPath(),l.moveTo(L,O+14),l.quadraticCurveTo(L-4,O,L+2,O-14),l.stroke(),l.fillStyle="rgba(116, 134, 96, 0.48)";for(const[V,q,st]of[[-6,2,-.5],[6,-2,.5]])l.save(),l.translate(L+V,O+q),l.rotate(st),l.beginPath(),l.ellipse(0,0,6,3,0,0,Math.PI*2),l.fill(),l.restore();l.fillStyle="rgba(184, 118, 62, 0.55)",l.beginPath(),l.arc(L+2,O-15,3.6,0,Math.PI*2),l.fill()}}return Na(l,512,512,"#CFC5AC","rgba(62, 44, 26, 0.32)","#8E6A45"),l.fillStyle="#7A5837",l.fillRect(0,0,512,12),l.fillStyle="rgba(42, 24, 12, 0.48)",l.fillRect(0,12,512,3),me(l,512,512,i,.11),ge(U,1.4,1)})(),gt=(()=>{const[U,l]=he(512,256);l.clearRect(0,0,512,256);const E=44,_=26,g=424,L=204;l.strokeStyle="#DFD1B4",l.lineWidth=3;for(let q=_+12;q<=_+L-12;q+=11){const st=(i()-.5)*6;l.beginPath(),l.moveTo(E+2,q),l.lineTo(E-28+st,q+(i()-.5)*5),l.stroke(),l.beginPath(),l.moveTo(E+g-2,q),l.lineTo(E+g+28+st,q+(i()-.5)*5),l.stroke()}l.strokeStyle="rgba(54, 34, 18, 0.45)",l.lineWidth=1.2;for(let q=_+12;q<=_+L-12;q+=11)l.beginPath(),l.moveTo(E-2,q+1.5),l.lineTo(E-24,q+1.5),l.stroke(),l.beginPath(),l.moveTo(E+g+2,q+1.5),l.lineTo(E+g+24,q+1.5),l.stroke();l.save(),l.beginPath(),l.roundRect(E,_,g,L,28),l.clip();const O=[{w:34,col:"#A84E3B"},{w:18,col:"#E5D5B6"},{w:28,col:"#778D64"},{w:16,col:"#D29A4E"},{w:40,col:"#DFCEAE"},{w:26,col:"#677E86"},{w:18,col:"#A84E3B"},{w:64,col:"#E4D4B4"},{w:18,col:"#A84E3B"},{w:26,col:"#677E86"},{w:40,col:"#DFCEAE"},{w:16,col:"#D29A4E"},{w:28,col:"#778D64"},{w:18,col:"#E5D5B6"},{w:44,col:"#A84E3B"}];let V=E;for(const q of O){l.fillStyle=q.col,l.fillRect(V,_,q.w+1,L),l.strokeStyle="rgba(48, 30, 16, 0.22)",l.lineWidth=1.5;for(let st=_+6;st<_+L;st+=9)l.beginPath(),l.moveTo(V,st),l.lineTo(V+q.w,st+(i()-.5)*2.5),l.stroke();V+=q.w}return me(l,512,256,i,.08),l.restore(),l.strokeStyle="#3B2414",l.lineWidth=4,l.beginPath(),l.roundRect(E,_,g,L,28),l.stroke(),ge(U,1,1,!0)})();return{faluRed:t,wornPlaster:e,cleanPlaster:n,dustyFloor:s,allmogeCupboard:r,bookshelfTex:o,kitchenWallpaper:a,bedroomWallpaper:c,workshopWall:h,entryWallpaper:d,pineFloor:u,summerTerrain:S,winterTerrain:v,stoneFoundation:m,ragRug:R,woodFurniture:P,darkWood:b,quilt:B,curtainCheck:N,birchBark:A,birchFoliage:I,snowFoliage:T,spruceFoliage:w,snowSpruce:z,castIron:et,roofShingle:tt,snowRoof:ht,cardboard:ft,cottageArt:dt,contactShadow:_t,allmogePanel:at,workbenchTop:Pt,castIronRelief:Ht,radioFront:Yt,hallChestBlue:Lt,braidedRug:Qt,knittedThrow:j,botanicalPrint:wt,mossyStone:Vt,aoStrip:Ot,glowHalo:re,storybookPine:Te,storybookBirch:ie,storybookFolkDrawerT1:Ae,storybookFolkDrawerT2:ze,quiltT1Patchwork:ve,quiltT2Folk:k,pillowLinen:Re,bedroomWallT1:mt,ragRugT1:gt}}class zo{constructor(t,e,n,s,r,o=.52){ee(this,"group",new ne);ee(this,"mesh");ee(this,"material");ee(this,"shadowMesh");ee(this,"shadowMat");ee(this,"textures",new Map);ee(this,"currentKey","");ee(this,"frame",0);ee(this,"accum",0);ee(this,"flipX",!1);ee(this,"playbackRate",1);ee(this,"craftOnTop",!1);ee(this,"seatSandwich",!1);ee(this,"currentTint",new Kt(16777215));for(const[d,u]of Object.entries(e)){const f=t.load(u.url);f.colorSpace=tn,f.wrapS=pi,f.wrapT=pi,f.minFilter=Tn,f.magFilter=Tn,f.generateMipmaps=!1;const p=.5/(u.frames*256);f.repeat.set(1/u.frames-p*2,1),f.offset.set(p,0),this.textures.set(d,{tex:f,def:u})}const a=new Mn(s,s);a.translate(0,s*.43,0);const c=this.textures.get(n);this.currentKey=n,this.material=new ke({map:c.tex,color:16777215,alphaTest:.35,transparent:!0,depthWrite:!0,side:On}),this.material.onBeforeCompile=d=>{d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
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
          }`)},this.material.customProgramCacheKey=()=>"hd2d-upright-foot-depth",this.mesh=new pt(a,this.material),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.group.add(this.mesh);const h=new Mn(o*2,o*1.38);h.rotateX(-Math.PI/2),this.shadowMat=new ke({map:r,transparent:!0,depthWrite:!1,opacity:.82,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.shadowMesh=new pt(h,this.shadowMat),this.shadowMesh.position.y=.014,this.group.add(this.shadowMesh)}setPlaybackRate(t){this.playbackRate=t}getAnim(){return this.currentKey}getFrame(){return this.frame}setAnim(t){if(this.currentKey===t)return;const e=this.textures.get(t);e&&(this.currentKey=t,this.frame=0,this.accum=0,this.material.map=e.tex,this.applyUV())}setCraftOnTop(t,e=15){this.craftOnTop===t&&(!t||this.mesh.renderOrder===e)||(this.craftOnTop=t,t?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!0,this.mesh.renderOrder=e):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setSeatSandwichMode(t,e=20){this.seatSandwich===t&&(!t||this.mesh.renderOrder===e)||(this.seatSandwich=t,t?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!1,this.mesh.renderOrder=e):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setDrawOnTop(t){this.setSeatSandwichMode(t)}getFlipX(){return this.flipX}setShadowVisible(t){this.shadowMesh.visible=t}setBodyVisible(t){this.mesh.visible=t}isBodyVisible(){return this.mesh.visible}setFlipX(t){this.flipX!==t&&(this.flipX=t,this.mesh.scale.x=t?-1:1)}setLighting(t,e,n){const s=Math.min(1,n*6);this.currentTint.lerp(t,s),this.material.color.copy(this.currentTint),this.shadowMat.opacity+=(e-this.shadowMat.opacity)*s}applyUV(){const t=this.textures.get(this.currentKey);if(!t)return;const e=t.def.frames,n=.5/(e*256);t.tex.repeat.set(1/e-n*2,1),t.tex.offset.set(this.frame/e+n,0)}update(t,e){const n=this.textures.get(this.currentKey);if(n){this.accum+=t*this.playbackRate;const s=1/n.def.fps;this.accum>=s&&(this.accum%=s,!(n.def.loop!==!1)&&this.frame>=n.def.frames-1?this.frame=n.def.frames-1:(this.frame=(this.frame+1)%n.def.frames,this.applyUV()))}this.mesh.quaternion.copy(e.quaternion)}}function $u(i,t){i.setCraftOnTop(t)}const Ax={craft_wood:{url:"./sprites/player-craft-wood-strip.webp",frames:4,fps:6.2},craft_electronics:{url:"./sprites/player-craft-electronics-strip.webp",frames:4,fps:5},craft_textile:{url:"./sprites/player-craft-textile-strip.webp",frames:4,fps:5.2},craft_items:{url:"./sprites/player-craft-items-strip.webp",frames:4,fps:5.4}},Cx={ring:"#f2b53c",ringLight:"#ffe29a",inner:"#3a2a1c",portraitUrl:"",crop:{x:86,y:6,w:84,h:84},size:1.55},Rx={ring:"#6f9a8c",ringLight:"#b9d6cb",inner:"#22302c",portraitUrl:"",crop:{x:82,y:6,w:88,h:88},size:1.38},hs=256;class np{constructor(t,e){ee(this,"group",new ne);ee(this,"mesh");ee(this,"material");ee(this,"canvas");ee(this,"ctx");ee(this,"texture");ee(this,"portrait",null);ee(this,"facingLeft",!1);ee(this,"drawnFacingLeft",null);ee(this,"style");this.canvas=document.createElement("canvas"),this.canvas.width=hs,this.canvas.height=hs,this.ctx=this.canvas.getContext("2d"),this.texture=new Zs(this.canvas),this.texture.colorSpace=tn,this.texture.minFilter=Tn,this.texture.magFilter=Tn,this.texture.generateMipmaps=!1,this.draw(e),t.load(e.portraitUrl,n=>{const s=n.image;s&&(this.portrait=s,this.drawnFacingLeft=null,this.draw(e))}),this.material=new ke({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:On}),this.mesh=new pt(new Mn(e.size,e.size),this.material),this.mesh.renderOrder=60,this.mesh.frustumCulled=!1,this.group.add(this.mesh),this.group.visible=!1,this.style=e}setFacingLeft(t){this.facingLeft=t}placeAt(t,e,n){this.group.position.set(t,n+.12,e)}update(t){this.group.visible&&(this.drawnFacingLeft!==this.facingLeft&&this.draw(this.style),this.mesh.quaternion.copy(t.quaternion))}draw(t){const e=this.ctx,n=hs/2,s=92;e.clearRect(0,0,hs,hs),e.save(),e.shadowColor="rgba(0,0,0,0.55)",e.shadowBlur=18,e.shadowOffsetY=8,e.beginPath(),e.arc(n,n,s,0,Math.PI*2),e.fillStyle="#1b140e",e.fill(),e.restore(),e.beginPath(),e.arc(n,n,s,0,Math.PI*2),e.fillStyle="#1d1610",e.fill();const r=e.createLinearGradient(0,n-s,0,n+s);r.addColorStop(0,t.ringLight),r.addColorStop(.55,t.ring),r.addColorStop(1,t.ring),e.beginPath(),e.arc(n,n,s-6,0,Math.PI*2),e.fillStyle=r,e.fill();const o=s-20;if(e.save(),e.beginPath(),e.arc(n,n,o,0,Math.PI*2),e.clip(),e.fillStyle=t.inner,e.fillRect(0,0,hs,hs),this.portrait){const{x:h,y:d,w:u,h:f}=t.crop,p=o*2;e.imageSmoothingEnabled=!0,e.imageSmoothingQuality="high",this.facingLeft&&(e.translate(hs,0),e.scale(-1,1)),e.drawImage(this.portrait,h,d,u,f,n-o,n-o+4,p,p)}e.restore(),e.beginPath(),e.arc(n,n,o+1.5,0,Math.PI*2),e.lineWidth=3,e.strokeStyle="rgba(20,14,9,0.85)",e.stroke();const a=this.facingLeft?-1:1,c=n+a*(s-12);e.beginPath(),e.moveTo(c+a*9,n),e.lineTo(c-a*6,n-11),e.lineTo(c-a*6,n+11),e.closePath(),e.fillStyle="#fff6df",e.fill(),e.lineWidth=3,e.strokeStyle="#1d1610",e.stroke(),this.drawnFacingLeft=this.facingLeft,this.texture.needsUpdate=!0}}const Yh=10,ip=20,Zh=30,sp=31,Px=35,rp=40,op=10,Lx=15,ap=18;function Fe(i){return Math.round(i*1e3)/1e3}function rl(i){const t=[];let e=i;for(;e;)t.push(e),e=e.parent;for(let n=t.length-1;n>=0;n--)t[n].updateMatrix(),t[n].updateMatrixWorld(!0);return new Kr().setFromObject(i)}function $h(i){return{minX:Fe(i.min.x),maxX:Fe(i.max.x),minY:Fe(i.min.y),maxY:Fe(i.max.y),minZ:Fe(i.min.z),maxZ:Fe(i.max.z)}}function bs(i,t,e=t){for(const n of i)n.traverse(s=>{if(s instanceof pt){const r=Array.isArray(s.material)?s.material[0]:s.material,o=!!(r&&r.transparent&&(!("alphaTest"in r)||r.alphaTest===0));s.renderOrder=o?e:t}else s instanceof dl&&(s.renderOrder=e)})}function Fa(i){const t=rl(i.seatMesh),e={x:Fe((t.min.x+t.max.x)*.5),z:Fe((t.min.z+t.max.z)*.5)},n=Fe(t.max.y),s=Math.max(.25,t.max.x-t.min.x);let r,o=null;i.tableMesh?(o=rl(i.tableMesh),r={x:Fe((o.min.x+o.max.x)*.5),z:Fe((o.min.z+o.max.z)*.5)}):i.tableCenter?r={x:Fe(i.tableCenter.x),z:Fe(i.tableCenter.z)}:r={x:Fe(e.x+1),z:e.z};const a=i.seatFacing??"side",c=r.x<e.x,h=c?-1:1;let d=0;if(a==="side"){const m=i.tuckFraction??.22;let R=s*m;if(o){const P=c?o.max.x:o.min.x,b=Math.abs(P-e.x);R=Math.min(R,Math.max(0,b-.26))}d=Fe(h*R)}const u=i.defaultHipOffset??.44,f=i.zBias??(a==="north"?-.04:.08),p={x:Fe(e.x+d),y:Fe(n-u),z:Fe(e.z+f)},x=i.backMeshes??[],S=i.tableTopMeshes??[];bs(x,a==="north"?rp:Yh),bs(S,Zh,sp);const v=a==="north"?{x:e.x,z:Fe(t.max.z+.16)}:{x:e.x,z:e.z};return{kind:"seat",id:i.id,tier:i.tier??0,seatFacing:a,seatCenter:e,seatTopY:n,tableCenter:r,facingFlipX:c,tuckOffsetX:d,anchorPos:p,standPos:v,faceTarget:{x:r.x,z:r.z},bounds:$h(t),backMeshes:x,tableTopMeshes:S}}function Mi(i,t,e,n){const s=i.seatFacing==="north";bs(i.backMeshes,s?rp:Yh),bs(i.tableTopMeshes,Zh,sp);const r=s?Px:ip;if(t.setSeatSandwichMode(e,r),!e)return;const o=i.facingFlipX?-1:1,a=(n==null?void 0:n.hipOffset)??.44,c=s?0:((n==null?void 0:n.extraTuckX)??0)*o,h=s?0:((n==null?void 0:n.backrestRevealX)??0)*o,d=(n==null?void 0:n.extraZ)??0;t.group.position.set(Fe(i.seatCenter.x+i.tuckOffsetX+c+h),Fe(i.seatTopY-a),Fe(i.anchorPos.z+d)),t.setFlipX(i.facingFlipX)}function Oa(i){const t=rl(i.worktopMesh),e={x:Fe((t.min.x+t.max.x)*.5),z:Fe((t.min.z+t.max.z)*.5)},n=Fe(t.max.y),s=i.standClearance??.62,r=i.lateralOffset??0;let o=e.x,a=e.z;switch(i.standSide){case"front":o=e.x+r,a=t.max.z+s;break;case"back":o=e.x+r,a=t.min.z-s;break;case"left":o=t.min.x-s,a=e.z+r;break;case"right":o=t.max.x+s,a=e.z+r;break}i.minStandZ!==void 0&&(a=Math.max(i.minStandZ,a)),i.maxStandZ!==void 0&&(a=Math.min(i.maxStandZ,a));const c={x:Fe(o),z:Fe(a)},h=e.x<c.x,d=i.activeRenderOrder??Lx,u=i.backMeshes??[],f=i.frontMeshes??[];return bs(u,op),bs(f,ap),{kind:"worktop",id:i.id,tier:i.tier??0,worktopCenter:e,worktopY:n,standSide:i.standSide,standPos:c,faceTarget:{x:e.x,z:e.z},facingFlipX:h,activeRenderOrder:d,bounds:$h(t),backMeshes:u,frontMeshes:f}}class Dx{constructor(){ee(this,"seats",new Map);ee(this,"worktops",new Map);ee(this,"seatCache",new Map);ee(this,"worktopCache",new Map);ee(this,"activeTierBySurface",new Map);ee(this,"beds",new Map);ee(this,"bedCache",new Map)}registerSeatSurface(t){const e=t.tier??0;let n=this.seats.get(t.id);n||(n=new Map,this.seats.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=Fa(t);return this.seatCache.set(`${t.id}:${e}`,s),s}registerWorktopSurface(t){const e=t.tier??0;let n=this.worktops.get(t.id);n||(n=new Map,this.worktops.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=Oa(t);return this.worktopCache.set(`${t.id}:${e}`,s),s}setActiveTierForIds(t,e){for(const n of t){this.activeTierBySurface.set(n,e);const s=this.resolveSeatOpts(n,e);s&&this.seatCache.set(`${n}:${s.tier??0}`,Fa(s));const r=this.resolveWorktopOpts(n,e);r&&this.worktopCache.set(`${n}:${r.tier??0}`,Oa(r))}}resolveSeatOpts(t,e){const n=this.seats.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;if(n.has(s))return n.get(s);const r=[...n.keys()].sort((a,c)=>a-c);let o=r[0];for(const a of r)a<=s&&(o=a);return n.get(o)}resolveWorktopOpts(t,e){const n=this.worktops.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;if(n.has(s))return n.get(s);const r=[...n.keys()].sort((a,c)=>a-c);let o=r[0];for(const a of r)a<=s&&(o=a);return n.get(o)}getSeat(t,e){const n=this.resolveSeatOpts(t,e);if(!n)return null;const s=`${t}:${n.tier??0}`;let r=this.seatCache.get(s);return r||(r=Fa(n),this.seatCache.set(s,r)),r}getWorktop(t,e){const n=this.resolveWorktopOpts(t,e);if(!n)return null;const s=`${t}:${n.tier??0}`;let r=this.worktopCache.get(s);return r||(r=Oa(n),this.worktopCache.set(s,r)),r}refreshAll(){var t;for(const e of this.seats.keys()){const n=this.resolveSeatOpts(e);n&&this.seatCache.set(`${e}:${n.tier??0}`,Fa(n))}for(const e of this.worktops.keys()){const n=this.resolveWorktopOpts(e);n&&this.worktopCache.set(`${e}:${n.tier??0}`,Oa(n))}for(const e of this.beds.keys())this.bedCache.delete(`${e}:${((t=this.getBed(e))==null?void 0:t.tier)??0}`)}registerBedSurface(t){const e=t.tier??0;let n=this.beds.get(t.id);n||(n=new Map,this.beds.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=Ku(t);return this.bedCache.set(`${t.id}:${e}`,s),s}getBed(t,e){const n=this.beds.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;let r=n.get(s);if(!r){const c=[...n.keys()].sort((d,u)=>d-u);let h=c[0];for(const d of c)d<=s&&(h=d);r=n.get(h)}const o=`${t}:${r.tier??0}`;let a=this.bedCache.get(o);return a||(a=Ku(r),this.bedCache.set(o,a)),a}getDebugSummary(){const t={};for(const e of this.seats.keys()){const n=this.getSeat(e);n&&(t[e]={kind:"seat",id:n.id,tier:n.tier,seatTopY:n.seatTopY,anchorPos:{...n.anchorPos},standPos:{...n.standPos},facingFlipX:n.facingFlipX,tuckOffsetX:n.tuckOffsetX,bounds:{...n.bounds},layerOrders:{back:Yh,character:ip,front:Zh}})}for(const e of this.worktops.keys()){const n=this.getWorktop(e);n&&(t[e]={kind:"worktop",id:n.id,tier:n.tier,worktopY:n.worktopY,anchorPos:{x:n.standPos.x,y:n.worktopY,z:n.standPos.z},standPos:{...n.standPos},facingFlipX:n.facingFlipX,standSide:n.standSide,bounds:{...n.bounds},layerOrders:{back:op,character:n.activeRenderOrder,front:ap}})}for(const e of this.beds.keys()){const n=this.getBed(e);n&&(t[e]={kind:"bed",id:n.id,tier:n.tier,seatTopY:n.mattressTopY,anchorPos:{x:n.mattressCenter.x,y:n.mattressTopY,z:n.mattressCenter.z},standPos:{...n.standPos},facingFlipX:n.headSide==="right",bounds:{...n.bounds},layerOrders:{back:Sh,character:lp,front:cp}})}return t}}const Sh=10,lp=20,cp=30;function Ku(i){const t=rl(i.mattressMesh),e={x:Fe((t.min.x+t.max.x)*.5),z:Fe((t.min.z+t.max.z)*.5)},n=t.max.x-t.min.x,s=i.headSide??"right",r=s==="right"?-1:1,o=i.standLateral??r*n*.35,a=i.standClearance??.42;return bs(i.backMeshes??[],Sh),bs([i.mattressMesh],Sh),{kind:"bed",id:i.id,tier:i.tier??0,mattressCenter:e,mattressTopY:Fe(t.max.y),headSide:s,standPos:{x:Fe(e.x+o),z:Fe(t.max.z+a)},faceTarget:{...e},bounds:$h(t),backMeshes:[i.mattressMesh,...i.backMeshes??[]],frontMeshes:i.frontMeshes??[]}}const ka=new WeakMap,xo=new Map,hc=new Map;function Ix(i,t){for(const e of i)e.traverse(n=>{if(!(n instanceof pt)&&!(n instanceof dl)&&!(n instanceof kf))return;const s=(Array.isArray(n.material)?n.material:[n.material]).filter(Boolean),r=ka.has(n);if(t&&!r){ka.set(n,n.renderOrder),n.renderOrder=cp;for(const o of s){const a=xo.get(o)??0;a===0&&hc.set(o,o.depthTest),xo.set(o,a+1),o.depthTest=!1}}else if(!t&&r){n.renderOrder=ka.get(n),ka.delete(n);for(const o of s){const a=(xo.get(o)??1)-1;a<=0?(xo.delete(o),o.depthTest=hc.get(o)??!0,hc.delete(o)):xo.set(o,a)}}})}function Ux(i,t,e,n){var a;if(t.setSeatSandwichMode(e,lp),Ix(i.frontMeshes,e),(a=t.setShadowVisible)==null||a.call(t,!e),!e)return;const s=1.88,o=(.3125-.5)*s+.43*s;t.group.position.set(Fe(i.mattressCenter.x+0),Fe(i.mattressTopY-o-.02),Fe(i.mattressCenter.z+.06)),t.setFlipX(i.headSide==="right")}const Nx=new zh({color:3876632,transparent:!0,opacity:.34});function Ct(i,t=16777215,e=.92,n=.02){return new ds({map:i??void 0,color:t,roughness:e,metalness:n})}function $(i,t,e,n,s=0,r=0,o=0,a=!0,c=!0,h=!0){const d=new sr(i,t,e),u=new pt(d,n);return u.position.set(s,r,o),u.castShadow=c,u.receiveShadow=h,a&&u.add(new kf(new Wf(d),Nx)),u}function St(i,t,e,n,s,r=0,o=0,a=0,c=!0){const h=new pt(new Dn(i,t,e,n),s);return h.position.set(r,o,a),h.castShadow=c,h.receiveShadow=!0,h}function Fx(i,t){const e=new ne,n=[],s=[],r=[],o=[],a=[],c=[];let h=null,d=null;const u=[],f=[],p=[],x=[];let S=new Set,v=0,m=0;const R=[];let P=0;function b(M,D=1,y=1){const H=t.load(M);return H.colorSpace=tn,H.wrapS=tr,H.wrapT=tr,H.repeat.set(D,y),H.anisotropy=4,H}function B(M,D,y,H,W,X,it,xt=0){const J=t.load(D);J.colorSpace=tn,J.minFilter=Tn,J.magFilter=Tn;const G=new pt(new Mn(X,it),new ds({map:J,alphaTest:.25,transparent:!0,roughness:.88,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2}));G.position.set(y,H,W),G.rotation.y=xt,M.add(G)}const N=b("./sprites/rooms/floor-base.webp",2.4,2.4),A=b("./sprites/rooms/floor-upgraded.webp",2.4,2.4),I=b("./sprites/rooms/wall-base.webp",1.4,1),T=b("./sprites/rooms/wall-t1.webp",1.4,1),w=b("./sprites/rooms/wall-kitchen-t2.webp",1.5,1),z=b("./sprites/rooms/wall-bedroom-t2.webp",1.6,1),et=b("./sprites/rooms/wall-workshop-t2.webp",1.5,1),tt=b("./sprites/rooms/wall-hall-t2.webp",1.3,1),ht=b("./sprites/rooms/wall-exterior-falu.webp",2.2,1),ft=t.load("./sprites/props/trasmatta.webp");ft.colorSpace=tn;const dt=new ds({map:ft,alphaTest:.2,transparent:!1,roughness:.95,metalness:0}),_t=Ct(i.summerTerrain,16777215,.96,0),at=Ct(i.stoneFoundation,16777215,.95,0),Pt=Ct(ht,16777215,.92,0),Ht=Ct(null,15722197,.9,0),Yt=Ct(i.woodFurniture,14204569,.92,0),Lt=Ct(i.woodFurniture,16777215,.9,.02),Qt=Ct(i.woodFurniture,12100488,.94,0),j=Ct(i.darkWood,16777215,.92,.02),wt=Ct(i.woodFurniture,10070411,.9,0),Vt=Ct(i.hallChestBlue,16777215,.9,0),Ot=Ct(i.allmogePanel,16777215,.88,.02),re=Ct(i.workbenchTop,16777215,.9,.02),Te=Ct(i.castIronRelief,16777215,.82,.12);Ct(i.radioFront,16777215,.82,.04),Ct(i.knittedThrow,16777215,.96,0);const ie=Ct(i.botanicalPrint,16777215,.88,0),Ae=Ct(i.mossyStone,16777215,.95,0),ze=new ds({map:i.braidedRug,alphaTest:.15,transparent:!0,roughness:.95}),ve=new ke({map:i.aoStrip,transparent:!0,depthWrite:!1,opacity:.85});function k(M,D,y,H,W,X,it=.56){const xt=new pt(new Mn(W*2,X*2),new ke({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:it}));xt.rotation.x=-Math.PI/2,xt.position.set(D,y+.01,H),M.add(xt)}function Re(M,D,y,H,W,X,it,xt=!1,J){const G=xt?.3:.42,Q=new ke({color:xt?13946308:16446955,transparent:!0,opacity:G,depthWrite:!1});for(let ot=0;ot<W;ot++){const Tt=new pt(new sn(X*(.75+ot*.12),8,6),Q.clone());Tt.position.set(D,y,H),M.add(Tt),c.push({mesh:Tt,baseX:D,baseY:y,baseZ:H,phase:ot*(1/W),speed:xt?.24:.38,maxRise:it,baseOpacity:G,tag:J})}}function mt(M,D,y,H,W=1.6){const X=new dl(new Oh({map:i.glowHalo,transparent:!0,blending:Ja,depthWrite:!1,opacity:0}));X.position.set(D,y,H),X.scale.set(W,W,1),M.add(X),R.push(X)}const gt=Ct(i.woodFurniture,13806702,.9,0),U=Ct(i.castIron,16777215,.84,.1),l=Ct(i.castIron,9341830,.92,.06);Ct(i.quilt,16777215,.94,0);const E=Ct(i.curtainCheck,16777215,.92,0),_=Ct(i.birchBark,16777215,.92,0),g=Ct(i.birchFoliage,16777215,.94,0),L=Ct(i.spruceFoliage,16777215,.94,0),O=Ct(i.roofShingle,16777215,.93,0),V=Ct(null,12086587,.68,.18),q=Ct(null,9344668,.72,.18),st=Ct(null,13212748,.62,.22),lt=Ct(null,15919576,.94,0),Rt=Ct(null,9209724,.96,0),se=Ct(null,7570532,.95,0);Ct(null,8360297,.96,0),Ct(null,6715471,.96,0),Ct(null,12174287,.95,0);const yt=Ct(null,15326402,.96,0),bt=Ct(i.storybookPine,16777215,.9,.02),kt=Ct(i.storybookPine,10187598,.92,.02),Jt=Ct(i.storybookBirch,16777215,.9,.02),Xt=Ct(i.storybookFolkDrawerT1,16777215,.88,.02),ye=Ct(i.storybookFolkDrawerT2,16777215,.88,.02),ue=Ct(i.pillowLinen,16777215,.95,0),Ke=new ds({map:i.ragRugT1,alphaTest:.15,transparent:!0,roughness:.95,metalness:0}),Y=Ct(i.quiltT1Patchwork,16777215,.94,0),Gt=Ct(i.quiltT2Folk,16777215,.94,0),ut=Ct(i.knittedThrow,15787212,.96,0),vt=Ct(i.knittedThrow,16777215,.96,0),Wt=new ke({color:2890512,side:Vn}),Ft=Ct(null,11952190,.88,.02),ae=Ct(null,4549501,.45,.12),Ye=Ct(null,10369582,.84,.08),vn=new ds({color:8825018,roughness:.45,metalness:.04,transparent:!0,opacity:.82}),we=Ct(I,16777215,.94,0),fn=Ct(I,16777215,.94,0),An=Ct(I,16777215,.94,0),jn=Ct(I,16777215,.94,0),rr=Ct(N,16777215,.94,0),si=Ct(N,16777215,.94,0),Ts=Ct(N,16777215,.94,0),$i=new pt(new Mn(68,58),_t);$i.rotation.x=-Math.PI/2,$i.receiveShadow=!0,$i.userData.walkable=!0,e.add($i),n.push($i);const or=t.load("./sprites/horizon-summer.webp");or.colorSpace=tn;const As=t.load("./sprites/horizon-winter.webp");As.colorSpace=tn;const Cs=new ke({map:or,fog:!1,color:16777215}),Ki=new pt(new Mn(88,34),Cs);Ki.position.set(0,5.2,-24.5),Ki.rotation.x=.16,e.add(Ki);const Rs=Ct(null,7307854,.96,0),ar=new pt(new sn(18,20,12),Rs);ar.scale.set(2,.26,.9),ar.position.set(-19,-1.5,-20),e.add(ar);const to=new pt(new sn(20,20,12),Rs);to.scale.set(2.1,.25,.95),to.position.set(0,-1.7,-21.5),e.add(to);const eo=new pt(new sn(19,20,12),Rs);eo.scale.set(2,.27,.9),eo.position.set(19,-1.5,-20.5),e.add(eo);const Mt=.28;e.add($(13.3,Mt,6.7,at,0,Mt/2,-1,!0,!0,!0));function no(M,D,y,H,W){const X=new pt(new Mn(M,D),W);X.rotation.x=-Math.PI/2,X.position.set(y,Mt+.005,H),X.receiveShadow=!0,X.userData.walkable=!0,e.add(X),n.push(X)}no(6,6.3,-3.5,-1,rr),no(7,3.6,3,-2.4,si),no(7,2.8,3,.8,Ts);function Ji(M,D,y,H=0){const W=new pt(new Mn(M,.48),ve);W.rotation.x=-Math.PI/2,W.rotation.z=H,W.position.set(D,Mt+.012,y),e.add(W)}Ji(12.8,0,-3.86,0),Ji(6,-6.16,-1,Math.PI/2),Ji(6,6.16,-1,-Math.PI/2),Ji(12.6,0,1.88,Math.PI),Ji(5.6,-.78,-.9,-Math.PI/2),Ji(5.6,-.22,-.9,Math.PI/2),e.add($(1.5,.14,.55,j,2.9,.07,2.65)),e.add($(1.4,.24,.35,Lt,2.9,.12,2.38)),e.add($(.55,.14,1.5,j,-6.95,.07,-.8)),e.add($(.35,.24,1.4,Lt,-6.68,.12,-.8));const zn=.22;function C(M,D,y,H,W,X,it){const J=$(M,D,y,[X==="east"?Pt:it,X==="west"?Pt:it,Yt,j,X==="south"?Pt:it,X==="north"?Pt:it],H,Mt+D/2,W,!0,!0,!0);X==="south"&&(J.renderOrder=25,J.traverse(G=>{G.renderOrder=25})),e.add(J)}function Z(M,D,y,H,W,X,it,xt,J){e.add($(M,D,y,[X,it,Yt,j,xt,J],H,Mt+D/2,W,!0,!0,!0))}C(6,2.48,zn,-3.5,-4.2,"north",we),C(7,2.48,zn,3,-4.2,"north",fn),C(zn,2.28,2.6,-6.5,-2.9,"west",we),C(zn,2.28,2.2,-6.5,1.1,"west",we),C(zn,2.28,3.6,6.5,-2.4,"east",fn),C(zn,2.28,2.8,6.5,.8,"east",An),C(6,.94,zn,-3.5,2.2,"south",we),C(2.7,.94,zn,.85,2.2,"south",jn),C(2.9,.94,zn,5.05,2.2,"south",An);for(const[M,D,y]of[[-6.56,-4.26,2.54],[6.56,-4.26,2.54],[-6.56,2.26,1.02],[6.56,2.26,1.02]])e.add($(.18,y,.18,Ht,M,Mt+y/2,D));for(const[M,D]of[[2.2,2.2],[3.6,2.2]]){const y=$(.14,1.04,.28,Ht,M,Mt+.52,D);y.renderOrder=25,y.traverse(H=>{H.renderOrder=25}),e.add(y)}Z(zn,2.15,1.8,-.5,-3.3,fn,we,fn,fn),Z(zn,1.95,3,-.5,.7,jn,we,jn,jn),e.add($(.26,2.1,.1,j,-.5,Mt+1.05,-2.4)),e.add($(.26,1.96,.1,j,-.5,Mt+.98,-.8)),Z(2.1,1.85,zn,.55,-.6,jn,jn,jn,fn),Z(3.3,1.85,zn,4.85,-.6,An,An,An,fn),e.add($(.1,1.86,.26,j,1.6,Mt+.93,-.6)),e.add($(.1,1.86,.26,j,3.2,Mt+.93,-.6));function nt(M,D,y=1){const H=new ne;H.position.set(M,0,D),H.add(St(.13*y,.2*y,3.5*y,8,_,0,1.75*y,0));const W=[[0,3.6*y,0,1.4*y],[-.78*y,3.15*y,.42*y,1.05*y],[.75*y,3.2*y,-.35*y,1.1*y],[.15*y,4.35*y,.15*y,.92*y]];for(const[X,it,xt,J]of W){const G=new pt(new ui(J,1),g);G.position.set(X,it,xt),G.scale.set(1.08,.84,1.02),G.castShadow=!0,H.add(G)}o.push({group:H,phase:M*.7+D*.5}),e.add(H)}function rt(M,D,y=1){const H=new ne;H.position.set(M,0,D),H.add(St(.12*y,.2*y,1.2*y,7,j,0,.6*y,0));const W=[[1.45*y,1.7*y,1.55*y],[1.15*y,1.55*y,2.55*y],[.82*y,1.35*y,3.45*y],[.48*y,1.05*y,4.18*y]];for(const[X,it,xt]of W){const J=new pt(new ki(X,it,8),L);J.position.y=xt,J.castShadow=!0,H.add(J)}o.push({group:H,phase:M*.5+D*.8}),e.add(H)}nt(-10.5,-9,1.15),nt(10.2,-8.5,1.08),nt(-12.2,6.2,.98),nt(13.2,3.4,.96),rt(-14.5,-13.5,1.25),rt(-6.2,-13.8,1.15),rt(5.6,-14.2,1.2),rt(14.8,-12.8,1.28);function K(M,D,y,H){const W=y-M,X=H-D,it=Math.hypot(W,X),xt=Math.atan2(W,X),J=new ne;J.position.set((M+y)/2,0,(D+H)/2),J.rotation.y=xt;const G=Math.max(2,Math.round(it/2.2)+1);for(let Q=0;Q<G;Q++){const ot=-it/2+it*Q/(G-1);J.add($(.11,.95,.11,j,0,.475,ot))}J.add($(.06,.08,it,Lt,.05,.72,0)),J.add($(.06,.08,it,Lt,.05,.38,0)),e.add(J)}K(-13,8.8,-2,8.8),K(3.8,8.8,13.5,8.8),K(-13,-7.8,-13,8.8),K(13.5,-7.8,13.5,8.8);const Et=t.load("./sprites/chickens-sheet.webp");Et.colorSpace=tn,Et.minFilter=Tn,Et.magFilter=Tn,Et.generateMipmaps=!1;function Dt(M,D,y,H,W=!1,X=.88){const it=Et.clone();it.needsUpdate=!0,it.repeat.set(.25,1),it.offset.set(H%4*.25,0),W&&(it.repeat.x=-.25,it.offset.x=(H%4+1)*.25);const xt=new ne;xt.position.set(D,0,y);const J=new Mn(.76*X,.76*X);J.translate(0,.35*X,0);const G=new pt(J,new ds({map:it,alphaTest:.35,transparent:!0,depthWrite:!0,side:On,roughness:.92}));xt.add(G);const Q=new Mn(.56*X,.38*X);Q.rotateX(-Math.PI/2);const ot=new pt(Q,new ke({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:.7}));ot.position.y=.015,xt.add(ot),M.add(xt),r.push({mesh:G,baseY:0,phase:H*1.7+D})}const It={kitchen:[new ne,new ne,new ne],workshop:[new ne,new ne,new ne],bedroom:[new ne,new ne,new ne],yard:[new ne,new ne,new ne]};for(const M of Object.keys(It))for(const D of It[M])e.add(D);const qt=[],oe=[],ce=[],te=[],Se=[],Pe=[],on=[],en=[];function xe(M,D,y,H,W,X,it,xt,J,G,Q){const ot=new kg(W,0,it,1.6);ot.position.set(D,y,H),M.add(ot),s.push({light:ot,baseIntensity:X,flicker:xt,zone:J,minTier:G,glowMesh:Q})}const zt=new Dx,We=new ne,Le=new ne,dn=new ne;function In(M,D,y,H,W=0,X=!1){const it=new ne;it.position.set(D,y,H),it.rotation.y=W;const xt=X?Qt:Lt,J=[],G=$(.46,.055,.44,xt,0,.44,0);it.add(G);for(const[Nt,jt]of[[-.17,-.16],[.17,-.16],[-.17,.16],[.17,.16]]){const pe=St(.024,.018,.44,7,j,Nt,.22,jt);it.add(pe),jt<0&&J.push(pe)}const Q=St(.014,.014,.34,6,j,0,.16,-.16);it.add(Q),J.push(Q);const ot=St(.014,.014,.32,6,j,-.17,.16,0);ot.rotation.x=Math.PI/2,it.add(ot);const Tt=St(.014,.014,.32,6,j,.17,.16,0);Tt.rotation.x=Math.PI/2,it.add(Tt);for(const Nt of[-.18,.18]){const jt=St(.022,.024,.54,7,j,Nt,.7,-.19);jt.rotation.x=-.1,it.add(jt),J.push(jt)}const Ut=$(.44,.08,.045,xt,0,.94,-.22);Ut.rotation.x=-.1,it.add(Ut),J.push(Ut);for(const Nt of[-.09,0,.09]){const jt=St(.012,.012,.46,6,xt,Nt,.68,-.19);jt.rotation.x=-.1,it.add(jt),J.push(jt)}return M.add(it),{group:it,seatMesh:G,backMeshes:J}}function Cn(M,D){const y=new ne;y.position.set(-4.65,Mt,-3.45);const H=D===0?l:Te;k(y,0,0,.05,.95,.68,.58),y.add($(1.56,.05,1.08,at,0,.025,.02));for(const[Zt,Be]of[[-.56,-.34],[.56,-.34],[-.56,.34],[.56,.34]]){const un=St(.055,.036,.24,7,H,Zt,.14,Be);un.rotation.z=Zt<0?.14:-.14,y.add(un)}y.add($(1.24,.08,.82,H,0,.25,0));const W=$(1.18,.56,.78,H,0,.56,0);W.userData.station="stove",qt.push(W),y.add(W);const X=$(1.3,.07,.88,H,0,.87,0);X.userData.station="stove",qt.push(X),y.add(X),y.add($(.42,.34,.04,H,.26,.56,.4)),y.add($(.04,.12,.05,D===2?st:H,.09,.56,.42,!1)),y.add($(.38,.24,.04,H,-.26,.62,.4)),y.add($(.36,.12,.04,H,-.26,.4,.4));for(const[Zt,Be,un]of[[-.28,.04,.18],[.24,-.04,.15]])y.add(St(un,un+.015,.02,14,H,Zt,.915,Be,!1));const it=D===0?1.15:1.78,xt=St(.085,.095,it,12,H,-.36,.9+it/2,-.22),J=St(.13,.13,.05,12,D===2?st:H,-.36,.93,-.22,!1);y.add(xt),y.add(J);const G=[xt,J],Q=D===0?13124630:D===1?15232040:16749629,ot=new ke({color:Q});D===0&&(h=ot),D===1&&(d=ot);const Tt=$(.28,.15,.03,ot,-.26,.62,.425,!1,!1,!1);y.add(Tt);for(const Zt of[-.33,-.26,-.19])y.add($(.018,.16,.035,H,Zt,.62,.435,!1,!1,!1));if(xe(M,-4.65,Mt+.85,-2.75,D===0?16738342:D===1?16743984:16749115,D===0?1.65:D===1?2.85:4.4,D===0?4.8:D===1?6.5:8.4,D===0?.24:D===1?.34:.44,"kitchen",D,Tt),D===0&&(Re(y,-.36,2.06,-.22,4,.08,1.15,!0,"base-stove"),Re(y,-.26,.96,.12,3,.048,.58,!0,"base-stove")),D>=1){const Zt=D===2?V:q,Be=new pt(new sn(.16,12,10),Zt);Be.scale.set(1,.78,1),Be.position.set(-.26,1.03,.04),Be.castShadow=!0,Be.userData.station="stove",qt.push(Be),u.push({mesh:Be,baseY:1.03}),y.add(Be),y.add(St(.05,.08,.05,10,Zt,-.26,1.15,.04,!1));const un=new pt(new sn(.025,8,6),j);un.position.set(-.26,1.19,.04),y.add(un);const Qi=St(.018,.03,.16,8,Zt,-.1,1.08,.04,!1);Qi.rotation.z=-.85,y.add(Qi);const ln=new pt(new ei(.14,.015,6,14,Math.PI),j);ln.position.set(-.26,1.1,.04),y.add(ln),D===1?(Re(y,-.34,2.66,-.22,4,.08,1.25,!0,"t1-stove"),Re(y,-.16,1.06,.08,3,.05,.65,!0,"t1-stove")):Re(y,-.1,1.18,.04,4,.065,.95,!1,"t2-stove");const ts=D===2?.92:-.92;y.add($(.46,.3,.42,D===2?Lt:j,ts,.15,.05));for(const[es,Ls]of[[-.1,.32],[.02,.33],[.12,.31],[-.04,.39],[.07,.38]]){const ri=St(.045,.048,.36,8,_,ts+es,Ls,.05);ri.rotation.x=Math.PI/2,y.add(ri)}}const Ut=.22,Nt=.12,jt=St(.165,.145,.17,14,U,Ut,1.005,Nt);jt.userData.station="stove",qt.push(jt),y.add(jt),y.add(St(.176,.17,.024,14,U,Ut,1.088,Nt,!1));for(const Zt of[-.175,.175])y.add($(.055,.024,.045,U,Ut+Zt,1.05,Nt,!1));const pe=Ct(null,13134374,.42,.05);y.add(St(.145,.145,.016,12,pe,Ut,1.082,Nt,!1));const nn=Ct(null,15242298,.65,0),Ze=Ct(null,5211194,.75,0);for(const[Zt,Be]of[[-.04,.03],[.05,-.02],[-.01,-.05]])y.add(St(.022,.022,.014,7,nn,Ut+Zt,1.092,Nt+Be,!1));for(const[Zt,Be]of[[.03,.04],[-.05,-.02]])y.add($(.032,.012,.02,Ze,Ut+Zt,1.093,Nt+Be,!1));if(Re(y,Ut,1.13,Nt,4,.055,.78,!1,"stove-pot"),D===2){const Zt=St(.014,.014,1.24,8,st,0,.85,.48,!1);Zt.rotation.z=Math.PI/2,y.add(Zt),y.add(St(.14,.125,.045,14,U,-.02,.932,-.22));const Be=$(.22,.024,.038,U,.17,.95,-.25,!1);Be.rotation.y=.22,y.add(Be),y.add($(.22,.28,.025,E,.34,.72,.5,!1)),mt(y,-.26,.62,.48,1.35)}M.add(y),zt.registerWorktopSurface({id:"stove",tier:D,worktopMesh:X,backMeshes:G,standSide:"front",standClearance:.14,lateralOffset:.64})}function Ci(M,D){const y=new ne;y.position.set(-2.15,Mt,-3.55);let H;const W=[];if(D===0){for(const[Ut,Nt]of[[-.78,-.28],[.78,-.28],[-.78,.28],[.78,.28]])y.add($(.08,.12,.08,j,Ut,.06,Nt));y.add($(1.75,.72,.68,Qt,0,.48,0));const Q=$(1.84,.07,.74,j,0,.86,0);Q.userData.station="counter",oe.push(Q),y.add(Q),H=Q,y.add($(.68,.56,.03,Qt,-.42,.48,.35));const ot=$(.68,.56,.03,Qt,.46,.48,.4);ot.rotation.y=.22,y.add(ot);const Tt=new ds({color:8825018,roughness:.45,metalness:.04});y.add(St(.07,.07,.18,10,Tt,.68,.98,-.18,!1))}else if(D===1){for(const[Tt,Ut]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])y.add($(.09,.12,.09,j,Tt,.06,Ut));y.add($(1.9,.74,.72,Lt,0,.49,0));const Q=$(2,.075,.78,j,0,.88,0);Q.userData.station="counter",oe.push(Q),y.add(Q),H=Q;for(const Tt of[-.58,0,.58]){y.add($(.52,.56,.03,Lt,Tt,.49,.37));const Ut=new pt(new sn(.025,8,6),U);Ut.position.set(Tt+.16,.52,.4),y.add(Ut)}y.add($(.46,.035,.3,Qt,-.4,.935,.05)),y.add(St(.08,.12,.28,12,lt,.58,1.05,-.05));const ot=new pt(new ei(.07,.014,6,10,Math.PI),lt);ot.position.set(.68,1.06,-.05),ot.rotation.z=-Math.PI/2,y.add(ot)}else{for(const[Ut,Nt]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])y.add(St(.06,.04,.14,8,j,Ut,.07,Nt));y.add($(1.9,.78,.72,wt,0,.52,0));const Q=$(2.02,.08,.78,Lt,0,.93,0);Q.userData.station="counter",oe.push(Q),y.add(Q),H=Q,k(y,0,0,.02,1.12,.5,.52);for(const Ut of[-.52,.52]){y.add($(.76,.58,.035,Ot,Ut,.52,.37));const Nt=new pt(new sn(.03,8,6),st);Nt.position.set(Ut>0?.22:-.22,.55,.41),y.add(Nt)}const ot=$(1.84,1.12,.06,wt,0,1.52,-.3);y.add(ot),W.push(ot),y.add($(.08,1.12,.36,wt,-.88,1.52,-.15)),y.add($(.08,1.12,.36,wt,.88,1.52,-.15)),y.add($(1.76,.05,.34,Lt,0,1.38,-.15)),y.add($(1.76,.05,.34,Lt,0,1.76,-.15)),y.add($(2.02,.12,.44,wt,0,2.1,-.15)),y.add($(2.08,.05,.48,gt,0,2.18,-.15));for(const Ut of[-.58,-.2,.18,.56]){const Nt=St(.14,.14,.025,14,lt,Ut,1.92,-.24,!1);Nt.rotation.x=Math.PI/2-.15,y.add(Nt);const jt=St(.09,.09,.028,12,ae,Ut,1.92,-.235,!1);jt.rotation.x=Math.PI/2-.15,y.add(jt)}[12143160,14194232,7048022,12143160,13139250].forEach((Ut,Nt)=>{const jt=-.64+Nt*.31;y.add(St(.065,.068,.16,10,Ct(null,Ut,.4,.05),jt,1.49,-.12,!1)),y.add(St(.055,.055,.03,10,lt,jt,1.58,-.12,!1))}),y.add(St(.12,.11,.15,12,V,-.58,1.04,.05)),y.add(St(.13,.08,.1,12,Ft,.45,1.02,.08))}const X=D===0?.905:.935,it=$(.46,.03,.3,Lt,-.05,X,.12);it.userData.station="counter",oe.push(it),y.add(it);const xt=Ct(null,14511656,.88,0),J=Ct(null,5210683,.9,0);for(const[Q,ot]of[[-.14,.1],[-.08,.15],[-.02,.09]])y.add(St(.028,.028,.022,8,xt,Q,X+.026,ot,!1));for(const[Q,ot]of[[.05,.14],[.1,.1]])y.add($(.06,.018,.03,J,Q,X+.024,ot,!1));const G=$(.24,.022,.045,q,.02,X+.035,.12,!1);G.rotation.y=.25,f.push({mesh:G,baseY:X+.035}),y.add(G),M.add(y),zt.registerWorktopSurface({id:"counter",tier:D,worktopMesh:H,backMeshes:[...W,it,G],standSide:"front",standClearance:.16,lateralOffset:-.38})}const Oe=-3.35,Ee=.05;let Rn=0;const wn=[],Pn=[],lr=[],vi=[],rd=[],od=[],ad=[],ld=[],cd=[],hd=[],dd=[],ud=[],fd=[];function gl(M,D){const y=new ne;y.position.set(Oe,Mt,Ee);const H=D===0?Qt:Lt,W=D===0?1.48:1.66,X=D===0?.84:.98;for(const[Ze,Zt]of[[-W/2+.11,-X/2+.1],[W/2-.11,-X/2+.1],[-W/2+.11,X/2-.1],[W/2-.11,X/2-.1]])y.add(St(.044,.03,.7,8,j,Ze,.35,Zt));y.add($(W-.2,.09,X-.2,j,0,.65,0,!1)),k(y,0,0,0,W*.56,X*.58,.45);const it=$(W,.075,X,H,0,.72,0);it.userData.station="table_serve",ce.push(it),y.add(it);const xt=In(M,-4.46,Mt,Ee,Math.PI/2,D===0),J=In(M,-4.53,Mt,Ee+.03,Math.PI/2-.12,D===0);J.group.visible=!1,xt.seatMesh.userData.station="table_seat_left",cd.push(xt.seatMesh),wn.push(xt.group),Pn.push(J.group);const G=In(M,-2.24,Mt,Ee,-Math.PI/2,D===0),Q=In(M,-2.17,Mt,Ee+.03,-Math.PI/2+.12,D===0);Q.group.visible=!1,G.seatMesh.userData.station="table_seat_right",hd.push(G.seatMesh),lr.push(G.group),vi.push(Q.group);const ot=In(M,-3.72,Mt,Ee+.79,Math.PI+.06,D===0),Tt=In(M,-3.72,Mt,Ee+.85,Math.PI+.08,D===0);ot.group.visible=!1,Tt.group.visible=!1,ot.seatMesh.userData.station="table_seat_front_left",dd.push(ot.seatMesh),rd.push(ot.group),od.push(Tt.group);const Ut=In(M,-2.98,Mt,Ee+.79,Math.PI-.06,D===0),Nt=In(M,-2.98,Mt,Ee+.85,Math.PI-.08,D===0);if(Ut.group.visible=!1,Nt.group.visible=!1,Ut.seatMesh.userData.station="table_seat_front_right",ud.push(Ut.seatMesh),ad.push(Ut.group),ld.push(Nt.group),D>=1){const Ze=new pt(new Mn(2.55,1.55),dt);Ze.rotation.x=-Math.PI/2,Ze.position.set(.05,.018,-.35),y.add(Ze)}const jt=y.children.length;if(D===2){y.add($(.56,.015,X+.04,E,0,.765,0,!1)),y.add($(.56,.18,.015,E,0,.67,X/2+.015,!1)),y.add($(.56,.18,.015,E,0,.67,-X/2-.015,!1)),y.add(St(.07,.105,.22,12,ae,.16,.87,-.05));const Ze=new pt(new sn(.02,8,6),U);Ze.position.set(.16,.99,-.05),y.add(Ze);const Zt=St(.014,.024,.12,8,ae,.27,.91,-.05,!1);Zt.rotation.z=-.8,y.add(Zt);const Be=new pt(new ei(.06,.012,6,10,Math.PI),U);Be.position.set(.07,.88,-.05),Be.rotation.z=Math.PI/2,y.add(Be),y.add($(.38,.025,.24,Qt,-.26,.775,.06));const un=new pt(new sn(.13,10,8),Ct(null,12221506,.92,0));un.scale.set(1.35,.65,.88),un.position.set(-.26,.84,.06),un.castShadow=!0,y.add(un),y.add(St(.085,.055,.06,12,lt,.44,.79,.16,!1)),y.add(St(.085,.055,.06,12,lt,-.54,.79,-.14,!1)),y.add($(.16,.05,.11,gt,.1,.79,.24,!1)),y.add($(.24,.015,.03,q,-.04,.775,.18,!1)),y.add(St(.042,.038,.08,10,ae,.56,.8,-.08,!1)),y.add(St(.042,.038,.08,10,Ft,-.58,.8,.14,!1))}M.add(y);const pe=D===2?y.children.slice(jt):[],nn=[it,...pe,We];zt.registerSeatSurface({id:"table_seat_left",tier:D,seatMesh:J.seatMesh,backMeshes:J.backMeshes,tableTopMeshes:nn,tableMesh:it,tuckFraction:.24,defaultHipOffset:.465,zBias:.14}),zt.registerSeatSurface({id:"table_seat_right",tier:D,seatMesh:Q.seatMesh,backMeshes:Q.backMeshes,tableTopMeshes:nn,tableMesh:it,tuckFraction:.24,defaultHipOffset:.465,zBias:.14}),zt.registerSeatSurface({id:"table_seat_front_left",tier:D,seatFacing:"north",seatMesh:Tt.seatMesh,backMeshes:Tt.backMeshes,tableTopMeshes:nn,tableMesh:it,defaultHipOffset:.48,zBias:-.02}),zt.registerSeatSurface({id:"table_seat_front_right",tier:D,seatFacing:"north",seatMesh:Nt.seatMesh,backMeshes:Nt.backMeshes,tableTopMeshes:nn,tableMesh:it,defaultHipOffset:.48,zBias:-.02})}function _l(M,D){const y=new ne;y.position.set(5.35,Mt,.8);let H;if(D===0){for(const it of[-.62,.62]){const xt=$(.08,.78,.08,Qt,-.28,.38,it);xt.rotation.z=-.16,y.add(xt);const J=$(.08,.78,.08,Qt,.28,.38,it);J.rotation.z=.16,y.add(J)}const W=$(.92,.08,1.78,Qt,0,.76,0);W.userData.station="workbench",te.push(W),y.add(W),H=W;const X=$(.06,1.15,.24,Lt,-.58,.52,-.35);X.rotation.z=.32,y.add(X),y.add($(.48,.24,.26,Ye,-.35,.12,.55)),y.add($(.22,.04,.03,U,-.35,.26,.55,!1))}else{for(const[J,G]of[[-.4,-.82],[.4,-.82],[-.4,.82],[.4,.82]])y.add($(.1,.82,.1,j,J,.41,G));y.add($(.84,.06,1.66,Lt,0,.22,0)),k(y,0,0,0,.68,1.12,.52);const W=$(1.06,.1,2.02,re,0,.84,0);W.userData.station="workbench",te.push(W),y.add(W),H=W,y.add($(.18,.16,.28,U,-.56,.79,.58));const X=St(.016,.016,.28,8,U,-.68,.79,.58,!1);X.rotation.x=Math.PI/2,y.add(X);const it=new ne;it.add($(.12,.02,.55,q,-.15,.9,-.25,!1)),it.add($(.1,.05,.14,j,-.15,.91,-.54));const xt=St(.018,.018,.28,6,Lt,.12,.91,.35,!1);if(xt.rotation.z=Math.PI/2,it.add(xt),it.add($(.09,.09,.14,j,.26,.92,.35)),y.add(it),fd.push(it),D===1){const J=St(.07,.07,.18,10,new ke({color:16762990}),.22,1,-.72,!1);y.add(J),y.add(St(.09,.11,.04,10,st,.22,.91,-.72,!1)),y.add(St(.04,.11,.06,10,st,.22,1.11,-.72,!1)),mt(y,.22,1.02,-.72,1.05),xe(M,5.1,Mt+1.25,.15,16757076,3.2,6.8,.2,"workshop",1,J),y.add($(.32,.18,.36,gt,.06,.98,.08)),y.add($(.28,.04,.32,Qt,.06,1.08,.08,!1)),y.add(St(.055,.06,.11,10,Ye,-.22,.94,.44,!1));for(const[Q,ot,Tt]of[[-.82,.42,.4],[-.94,-.14,1.2],[-.76,.84,2.1],[-1.1,.26,.8]]){const Ut=new pt(new ei(.042,.013,5,8,Math.PI*1.4),Qt);Ut.rotation.x=Math.PI/2,Ut.rotation.z=Tt,Ut.position.set(Q,.018,ot),y.add(Ut)}const G=$(.92,.02,1.56,se,-.95,.012,.12,!1,!0);y.add(G),y.add($(.4,.1,1.15,Qt,.08,.3,-.05));for(let Q=0;Q<3;Q++){const ot=$(.06,1.08,.22,Lt,6.02+Q*.1,Mt+.52,1.9);ot.rotation.x=-.22,M.add(ot)}M.add($(.06,.84,1.62,j,6.35,Mt+1.46,.8)),M.add($(.07,.72,1.48,Qt,6.33,Mt+1.46,.8,!1));for(let Q=0;Q<4;Q++){const ot=.28+Q*.34;M.add($(.04,.36,.06,U,6.27,Mt+1.46,ot,!1)),M.add($(.05,.11,.13,Lt,6.27,Mt+1.62,ot,!1))}}else{const J=new ne;J.position.set(.05,.89,.08),J.rotation.y=-.35,J.add($(.28,.28,.26,gt,0,.14,0));const G=$(.24,.03,.34,j,-.09,.32,0);G.rotation.z=.6,J.add(G);const Q=$(.24,.03,.34,j,.09,.32,0);Q.rotation.z=-.6,J.add(Q);const ot=St(.045,.045,.03,10,U,-.14,.16,0,!1);ot.rotation.z=Math.PI/2,J.add(ot),y.add(J),y.add(St(.09,.11,.04,10,st,.26,.91,-.72));const Tt=St(.018,.018,.42,8,st,.26,1.11,-.72);Tt.rotation.z=.22,y.add(Tt);const Ut=St(.05,.16,.14,12,st,.12,1.28,-.68);Ut.rotation.z=.45,y.add(Ut);const Nt=new pt(new sn(.06,8,6),new ke({color:16765562}));Nt.position.set(.11,1.23,-.66),y.add(Nt),xe(M,5.15,Mt+1.48,.2,16758876,4,7.8,.12,"workshop",2,Nt),mt(y,.11,1.22,-.66,1.25),y.add(St(.055,.065,.12,10,Ye,-.22,.95,.42,!1)),y.add(St(.008,.018,.12,6,st,-.22,1.06,.42,!1)),y.add(St(.06,.06,.11,10,wt,.26,.94,.48,!1));for(const[pe,nn,Ze]of[[-.85,.45,.4],[-.95,-.15,1.2],[-.75,.88,2.1],[-1.15,.22,.8],[-.82,-.65,1.7]]){const Zt=new pt(new ei(.045,.014,5,8,Math.PI*1.4),Qt);Zt.rotation.x=Math.PI/2,Zt.rotation.z=Ze,Zt.position.set(pe,.018,nn),y.add(Zt)}const jt=new pt(new ei(.16,.038,7,14),Qt);jt.rotation.x=Math.PI/2,jt.position.set(-.78,.04,-.92),y.add(jt),y.add($(.46,.22,.28,Lt,-.82,.11,.92)),y.add($(.05,.28,.05,U,-.72,.24,.88,!1));for(let pe=0;pe<3;pe++){const nn=$(.06,1.15,.22,Lt,6.02+pe*.1,Mt+.54,1.9);nn.rotation.x=-.22,M.add(nn)}y.add($(.42,.12,1.2,Qt,.1,.31,-.1)),y.add(St(.08,.08,.18,10,Ye,-.22,.34,.45)),y.add(St(.075,.075,.16,10,wt,-.22,.33,.65)),M.add($(.06,.96,1.88,j,6.35,Mt+1.48,.8)),M.add($(.07,.84,1.74,Qt,6.33,Mt+1.48,.8,!1));for(let pe=0;pe<5;pe++){const nn=.16+pe*.32;M.add($(.04,.42,.06,U,6.27,Mt+1.48,nn,!1)),M.add($(.05,.12,.14,Lt,6.27,Mt+1.66,nn,!1))}}}M.add(y),zt.registerWorktopSurface({id:"workbench",tier:D,worktopMesh:H,frontMeshes:[Le],standSide:"left",standClearance:.36,lateralOffset:.3,minStandZ:.96})}function Ep(M){const D=new ne;D.position.set(.55,Mt,-.12),k(D,0,0,0,.72,.36,.48),D.add($(1.12,.44,.48,Vt,0,.22,0));const y=$(1.18,.06,.52,Lt,0,.46,0);D.add(y),D.add($(.06,.2,.48,Vt,-.54,.54,0)),D.add($(.06,.2,.48,Vt,.54,.54,0));for(const X of[.72,.86])D.add(St(.052,.055,.28,8,se,X,.14,.06)),D.add($(.09,.07,.16,se,X,.035,.11,!1));M.add(D),M.add($(.92,.12,.05,j,.35,Mt+1.28,-.46));for(let X=0;X<4;X++){const it=St(.016,.016,.09,6,st,.02+X*.22,Mt+1.26,-.42,!1);it.rotation.x=Math.PI/2,M.add(it)}M.add($(.44,.58,.05,j,1.15,Mt+1.32,-.46)),M.add($(.34,.46,.06,vn,1.15,Mt+1.32,-.45,!1)),M.add($(.28,.62,.1,se,.06,Mt+.96,-.38)),M.add($(.11,.48,.06,Ye,.32,Mt+1.02,-.37,!1));const H=St(.18,.18,.02,12,gt,.66,Mt+1.24,-.36,!1);H.rotation.x=Math.PI/2,M.add(H);const W=St(.09,.1,.08,10,gt,.66,Mt+1.24,-.32,!1);W.rotation.x=Math.PI/2,M.add(W),M.add($(1.15,.02,.58,Qt,2.9,Mt+.015,1.65,!1)),zt.registerWorktopSurface({id:"hall_storage",tier:2,worktopMesh:y,frontMeshes:[dn],standSide:"front",standClearance:.88,lateralOffset:.16,minStandZ:.96})}function fe(M,D=.013){const H=M.geometry.clone(),W=H.attributes.position;H.computeVertexNormals();const X=H.attributes.normal,it=new Map;for(let J=0;J<W.count;J++){const G=`${Math.round(W.getX(J)*2e3)}_${Math.round(W.getY(J)*2e3)}_${Math.round(W.getZ(J)*2e3)}`,Q=it.get(G);Q?(Q[0]+=X.getX(J),Q[1]+=X.getY(J),Q[2]+=X.getZ(J)):it.set(G,[X.getX(J),X.getY(J),X.getZ(J)])}for(let J=0;J<W.count;J++){const G=`${Math.round(W.getX(J)*2e3)}_${Math.round(W.getY(J)*2e3)}_${Math.round(W.getZ(J)*2e3)}`,Q=it.get(G),ot=Math.hypot(Q[0],Q[1],Q[2])||1;W.setXYZ(J,W.getX(J)+Q[0]/ot*D,W.getY(J)+Q[1]/ot*D,W.getZ(J)+Q[2]/ot*D)}W.needsUpdate=!0;const xt=new pt(H,Wt);return xt.castShadow=!1,xt.receiveShadow=!1,M.add(xt),M}function Tp(M,D,y,H=.045,W=.014){const X=Math.min(W,D*.32,M*.18,y*.18),it=Math.max(.02,M-X*2),xt=Math.max(.02,y-X*2),J=Math.max(.008,D-X*2),G=Math.min(H,it*.42,xt*.42),Q=it/2,ot=xt/2,Tt=new Vs;Tt.moveTo(-Q+G,-ot),Tt.lineTo(Q-G,-ot),Tt.quadraticCurveTo(Q,-ot,Q,-ot+G),Tt.lineTo(Q,ot-G),Tt.quadraticCurveTo(Q,ot,Q-G,ot),Tt.lineTo(-Q+G,ot),Tt.quadraticCurveTo(-Q,ot,-Q,ot-G),Tt.lineTo(-Q,-ot+G),Tt.quadraticCurveTo(-Q,-ot,-Q+G,-ot);const Ut=new Ir(Tt,{depth:J,bevelEnabled:!0,bevelThickness:X,bevelSize:X,bevelSegments:3,curveSegments:8});Ut.rotateX(-Math.PI/2),Ut.center();const Nt=Ut.attributes.position,jt=Ut.attributes.uv;for(let pe=0;pe<Nt.count;pe++)jt.setXY(pe,Nt.getX(pe)/M+.5,Nt.getZ(pe)/y+.5);return jt.needsUpdate=!0,Ut.computeVertexNormals(),Ut}function Xe(M,D,y,H,W,X,it,xt=.045,J=.014,G=.012,Q=!0){const ot=new pt(Tp(M,D,y,xt,J),H);return ot.position.set(W,X,it),ot.castShadow=Q,ot.receiveShadow=!0,G>0&&fe(ot,G),ot}function qo(M,D,y,H){const W=M/2,X=new Vs;if(X.moveTo(-W,0),X.lineTo(W,0),H==="t1"){X.lineTo(W,D*.66),X.bezierCurveTo(W*.85,D*.72,W*.58,D*.98,0,D*1.04),X.bezierCurveTo(-W*.58,D*.98,-W*.85,D*.72,-W,D*.66);const G=new _h,Q=D*.7;G.moveTo(0,Q+.075),G.lineTo(.065,Q),G.lineTo(0,Q-.075),G.lineTo(-.065,Q),G.closePath(),X.holes.push(G)}else H==="t2"?(X.lineTo(W,D*.62),X.bezierCurveTo(W*.92,D*.84,W*.64,D*.76,W*.44,D*.9),X.bezierCurveTo(W*.28,D*1.06,W*.12,D*1.08,0,D*1.12),X.bezierCurveTo(-W*.12,D*1.08,-W*.28,D*1.06,-W*.44,D*.9),X.bezierCurveTo(-W*.64,D*.76,-W*.92,D*.84,-W,D*.62)):(X.lineTo(W,D*.72),X.bezierCurveTo(W*.55,D*.98,-W*.55,D*.98,-W,D*.72));X.closePath();const it=new Ir(X,{depth:y,bevelEnabled:!0,bevelThickness:.014,bevelSize:.012,bevelSegments:3,curveSegments:14});it.translate(0,-D/2,-y/2),it.rotateY(Math.PI/2);const xt=it.attributes.position,J=it.attributes.uv;for(let G=0;G<xt.count;G++)J.setXY(G,xt.getZ(G)/M+.5,xt.getY(G)/D+.5);return J.needsUpdate=!0,it.computeVertexNormals(),it}function cr(M,D,y=!0){const H=[new ct(.001,0),new ct(D*.95,.01),new ct(D*1.12,M*.08),new ct(D*.82,M*.16),new ct(D*.92,M*.45),new ct(D*1.1,M*.62),new ct(D*.8,M*.76),new ct(D*1.18,M*.86),new ct(D*.72,M*.93)];y?H.push(new ct(D*1.32,M*1.01),new ct(D*1.18,M*1.07),new ct(D*.58,M*1.13),new ct(.001,M*1.16)):H.push(new ct(D*.96,M),new ct(.001,M));const W=new Gs(H,12);return W.computeVertexNormals(),W}function io(M,D,y){const H=M/2,W=new Vs;W.moveTo(-H,D),W.lineTo(H,D),W.lineTo(H,0),W.quadraticCurveTo(H*.72,D*.02,H*.52,D*.42),W.quadraticCurveTo(0,D*.68,-H*.52,D*.42),W.quadraticCurveTo(-H*.72,D*.02,-H,0),W.closePath();const X=new Ir(W,{depth:y,bevelEnabled:!0,bevelThickness:.008,bevelSize:.008,bevelSegments:2,curveSegments:10});return X.translate(0,-D/2,-y/2),X.computeVertexNormals(),X}function Yo(M,D,y,H=.24,W=.14,X=1){const J=new Mn(M,D,26,20);J.rotateX(-Math.PI/2);const G=J.attributes.position,Q=J.attributes.uv;for(let ot=0;ot<G.count;ot++){const Tt=G.getX(ot),Ut=G.getZ(ot),Nt=Tt/M+.5,jt=Ut/D+.5,pe=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,Nt))),.45),nn=Math.pow(Math.sin(Math.PI*Math.min(1,Math.max(0,jt))),.42);let Ze=y*(.42+.58*pe*nn);if(Ze+=Math.sin(Nt*13.5+jt*4.2+X)*.018*nn,Ze+=Math.cos(Nt*7.2-jt*9+X*1.7)*.012*pe,jt>.76){const Zt=(jt-.76)/.24,Be=Math.sin(Nt*18+X)*.025*Zt;Ze-=Zt*Zt*H+Be,G.setZ(ot,Ut-Zt*Zt*.035)}if(jt<.14){const Zt=(.14-jt)/.14;Ze-=Zt*Zt*.1}if(Nt<.16){const Zt=(.16-Nt)/.16;Ze-=Zt*Zt*W,G.setX(ot,Tt+Zt*Zt*.02)}if(Nt>.88){const Zt=(Nt-.88)/.12;Ze+=Math.sin(Zt*Math.PI)*.028-Zt*Zt*.05}G.setY(ot,Ze),Q.setXY(ot,Nt,1-jt)}return G.needsUpdate=!0,Q.needsUpdate=!0,J.computeVertexNormals(),J}function pd(M,D,y){const H=new sn(.5,18,14),W=H.attributes.position;for(let X=0;X<W.count;X++){const it=W.getX(X),xt=W.getY(X),J=W.getZ(X),G=1+.24*Math.abs(it*J)*4,Q=Math.hypot(it*2,J*1.4),ot=xt>0?-.14*Math.exp(-Q*Q*2.8):0;W.setXYZ(X,it*M*G,(xt+ot)*D,J*y*G)}return W.needsUpdate=!0,H.computeVertexNormals(),H}function Ap(M,D,y){const H=M/2,W=new Vs;W.moveTo(-H,0),W.lineTo(H,0),W.lineTo(H,D*.62),W.bezierCurveTo(H,D*.96,H*.45,D*1.06,0,D*1.06),W.bezierCurveTo(-H*.45,D*1.06,-H,D*.96,-H,D*.62),W.closePath();const X=new Ir(W,{depth:y,bevelEnabled:!0,bevelThickness:.016,bevelSize:.014,bevelSegments:3,curveSegments:12});return X.translate(0,-D/2,-y/2),X.computeVertexNormals(),X}function ji(M,D,y,H,W,X,it,xt,J=0,G=0){const Q=new ne;Q.position.set(X,it,xt),Q.rotation.set(0,G,J);const ot=Xe(D,y,H,Ct(null,W,.88,0),0,0,0,.012,.006,.007,!1);Q.add(ot),M.add(Q)}function vl(M,D){const y=new ne;y.position.set(4.7,Mt,-3.05);const H=[],W=[];let X=null;if(D===0){const it=$(1.92,.13,.96,Rt,0,.065,0);it.userData.station="bed",Pe.push(it),y.add(it),X=it;const xt=$(.9,.06,.98,se,-.45,.15,0);y.add(xt),W.push(xt);const J=new pt(new sn(.24,10,8),lt);J.scale.set(.85,.32,1.4),J.position.set(.68,.17,0),y.add(J),H.push(J)}else if(D===1){const it=[[-1.04,-.6,.68,.025],[-1.04,.6,.68,-.025],[1.04,-.6,1.06,-.02],[1.04,.6,1.06,.02]];for(const[ri,ns,Qn,lo]of it){const xi=new pt(cr(Qn,.052,!0),kt);xi.position.set(ri,0,ns),xi.rotation.z=lo,xi.castShadow=!0,xi.receiveShadow=!0,fe(xi,.012),H.push(xi)}H.push(Xe(2.08,.17,1.2,bt,0,.3,0,.06,.018,.012)),H.push(Xe(2.02,.14,.07,bt,0,.37,-.59,.03,.012,.01));const xt=new pt(qo(1.18,.78,.065,"t1"),bt);xt.position.set(1.04,.74,0),xt.castShadow=!0,xt.receiveShadow=!0,fe(xt,.014),H.push(xt);const J=new pt(qo(1.18,.44,.06,"foot"),bt);J.position.set(-1.04,.5,0),J.castShadow=!0,J.receiveShadow=!0,fe(J,.013),H.push(J),k(y,0,0,0,1.32,.84,.52);const G=Xe(1.96,.2,1.1,ue,0,.48,0,.09,.028,.01);G.userData.station="bed",Pe.push(G),X=G,y.add(G);const Q=new pt(new Dn(.055,.058,1.12,12),ue);Q.rotation.x=Math.PI/2,Q.position.set(.46,.6,0),Q.castShadow=!0,y.add(Q),H.push(Q);const ot=Yo(1.44,1.16,.14,.11,.13,1.3),Tt=new pt(ot,Y);Tt.position.set(-.26,.53,0),Tt.castShadow=!0,Tt.receiveShadow=!0,y.add(Tt),W.push(Tt);const Ut=Yo(.42,1.18,.09,.11,.11,4.1),Nt=new pt(Ut,ut);Nt.position.set(-.78,.59,0),Nt.castShadow=!0,Nt.receiveShadow=!0,y.add(Nt),W.push(Nt);const jt=new pt(pd(.48,.22,.78),ue);jt.position.set(.7,.65,0),jt.rotation.z=-.1,jt.castShadow=!0,jt.receiveShadow=!0,fe(jt,.011),H.push(jt);const pe=Xe(2.02,.15,.065,bt,0,.33,.6,.025,.012,.011);y.add(pe);const nn=-1.52,Ze=-.34,Zt=new ne;Zt.position.set(nn,0,Ze),Zt.rotation.y=.04,k(Zt,0,0,0,.42,.38,.44);for(const[ri,ns]of[[-.21,-.17],[.21,-.17],[-.21,.17],[.21,.17]]){const Qn=new pt(cr(.5,.032,!1),kt);Qn.position.set(ri,0,ns),Qn.rotation.z=ri>0?.05:-.05,Qn.rotation.x=ns>0?-.04:.04,Qn.castShadow=!0,fe(Qn,.009),Zt.add(Qn)}Zt.add(Xe(.56,.28,.46,bt,0,.56,0,.05,.016,.012)),Zt.add(Xe(.66,.055,.56,kt,0,.725,0,.065,.016,.012)),Zt.add(Xe(.48,.038,.4,bt,0,.2,0,.04,.01,.009,!1));const Be=new pt(io(.46,.1,.025),kt);Be.position.set(0,.39,.21),fe(Be,.008),Zt.add(Be),Zt.add(Xe(.44,.15,.035,Xt,0,.57,.23,.025,.01,.009,!1));const un=new pt(new sn(.028,10,8),st);un.position.set(0,.57,.265),fe(un,.007),Zt.add(un);const Qi=[new ct(.001,0),new ct(.095,.01),new ct(.075,.04),new ct(.092,.1),new ct(.068,.15),new ct(.052,.17)],ln=new pt(new Gs(Qi,12),st);ln.position.set(.02,.75,-.02),fe(ln,.008),Zt.add(ln);const ts=[new ct(.045,0),new ct(.078,.07),new ct(.07,.14),new ct(.044,.22),new ct(.05,.26),new ct(.001,.265)],es=new pt(new Gs(ts,12),new ke({color:16767370}));es.position.set(.02,.91,-.02),fe(es,.008),Zt.add(es),xe(M,3.18,Mt+1.02,-3.32,16760166,3,6.8,.16,"bedroom",1,es),mt(Zt,.02,1.03,-.02,1.2),ji(Zt,.2,.036,.15,4943487,.02,.238,.02,0,.14),ji(Zt,.18,.032,.13,11030075,.01,.272,.01,0,-.18);const Ls=new pt(new Dn(.042,.036,.075,10),ae);Ls.position.set(-.18,.79,.13),fe(Ls,.007),Zt.add(Ls),y.add(Zt)}else{const it=[[-1.08,-.62,.74],[-1.08,.62,.74],[1.08,-.62,1.14],[1.08,.62,1.14]];for(const[an,pn,mn]of it){const fr=new pt(cr(mn,.055,!1),kt);fr.position.set(an,0,pn),fr.castShadow=!0,fe(fr,.012),H.push(fr);const is=new pt(new sn(.072,12,10),st);is.scale.set(1,1.18,1),is.position.set(an,mn+.06,pn),fe(is,.009),H.push(is)}H.push(Xe(2.14,.2,1.24,Jt,0,.34,0,.06,.02,.012)),H.push(Xe(2.06,.15,.07,Jt,0,.4,-.61,.03,.012,.01));const xt=new pt(qo(1.24,.92,.075,"t2"),bt);xt.position.set(1.08,.8,0),xt.castShadow=!0,xt.receiveShadow=!0,fe(xt,.015),H.push(xt);const J=Xe(.03,.34,.56,ye,1.03,.86,0,.08,.01,.008,!1);H.push(J);const G=new pt(qo(1.24,.48,.068,"foot"),bt);G.position.set(-1.08,.54,0),G.castShadow=!0,G.receiveShadow=!0,fe(G,.014),H.push(G),k(y,0,0,0,1.36,.86,.54);const Q=Xe(2.02,.22,1.14,ue,0,.52,0,.09,.028,.01);Q.userData.station="bed",Pe.push(Q),y.add(Q),X=Q;const ot=Yo(1.56,1.2,.16,.12,.14,2.7),Tt=new pt(ot,Gt);Tt.position.set(-.24,.57,0),Tt.castShadow=!0,Tt.receiveShadow=!0,Tt.userData.station="bed",Pe.push(Tt),y.add(Tt),W.push(Tt);const Ut=Yo(.48,1.22,.1,.12,.12,5.4),Nt=new pt(Ut,vt);Nt.position.set(-.78,.64,0),Nt.castShadow=!0,Nt.receiveShadow=!0,y.add(Nt),W.push(Nt);for(const an of[-.27,.27]){const pn=new pt(pd(.46,.22,.52),ue);pn.position.set(.72,.7,an),pn.rotation.z=-.11,pn.rotation.y=an>0?-.06:.06,pn.castShadow=!0,fe(pn,.011),H.push(pn)}const jt=Xe(2.06,.16,.068,Jt,0,.36,.62,.025,.012,.011);y.add(jt);const pe=new ne;pe.position.set(-1.5,0,-.34),k(pe,0,0,0,.42,.38,.46);for(const[an,pn]of[[-.21,-.18],[.21,-.18],[-.21,.18],[.21,.18]]){const mn=new pt(cr(.24,.034,!1),kt);mn.position.set(an,0,pn),mn.rotation.z=an>0?.04:-.04,fe(mn,.009),pe.add(mn)}pe.add(Xe(.56,.38,.5,Jt,0,.41,0,.055,.018,.012)),pe.add(Xe(.66,.06,.58,bt,0,.62,0,.07,.018,.012));const nn=new pt(io(.46,.09,.025),Jt);nn.position.set(0,.21,.23),fe(nn,.008),pe.add(nn),pe.add(Xe(.44,.16,.035,ye,0,.46,.25,.025,.01,.009,!1));const Ze=new pt(new sn(.026,10,8),st);Ze.position.set(0,.46,.285),fe(Ze,.007),pe.add(Ze);const Zt=[new ct(.001,0),new ct(.085,.01),new ct(.095,.08),new ct(.065,.16),new ct(.038,.21),new ct(.045,.24)],Be=new pt(new Gs(Zt,12),Ft);Be.position.set(0,.65,-.04),fe(Be,.008),pe.add(Be);const un=new pt(new Dn(.11,.22,.23,14),new ke({color:16769694}));un.position.set(0,.9,-.04),fe(un,.009),pe.add(un),xe(M,3.22,Mt+1.05,-3.15,16760166,3.8,7.6,.08,"bedroom",2,un),mt(pe,0,.9,-.04,1.28);const Qi=new pt(new Dn(.042,.034,.072,10),ae);Qi.position.set(.17,.68,.14),fe(Qi,.007),pe.add(Qi),ji(pe,.21,.03,.15,15919316,-.15,.665,.15,0,.18),y.add(pe);const ln=new ne;ln.position.set(2.85,Mt,-3.86),k(ln,0,0,0,.78,.34,.48);for(const[an,pn]of[[-.5,-.14],[.5,-.14],[-.5,.14],[.5,.14]]){const mn=new pt(new sn(.06,10,8),kt);mn.scale.set(1.1,.85,1.1),mn.position.set(an,.05,pn),fe(mn,.009),ln.add(mn)}ln.add(Xe(1.2,.88,.42,bt,0,.54,0,.06,.022,.014)),ln.add(Xe(1.32,.075,.5,kt,0,1,0,.07,.02,.013));const ts=new pt(io(1.02,.09,.03),kt);ts.position.set(0,.09,.19),fe(ts,.009),ln.add(ts);for(const an of[.27,.51]){ln.add(Xe(1.02,.18,.038,ye,0,an,.21,.03,.012,.01,!1));for(const pn of[-.26,.26]){const mn=new pt(new sn(.026,10,8),st);mn.position.set(pn,an,.245),fe(mn,.007),ln.add(mn)}}ln.add(Xe(1.04,.28,.06,kt,0,.77,.17,.02,.008,0,!1));const es=[10108466,4943487,13079110,6061138,8211554,12085306,4152171,11032642];for(let an=0;an<8;an++){const pn=.19+an*5%4*.018,mn=an===6?-.22:an===2?.08:(an%3-1)*.03;ji(ln,.085,pn,.18,es[an],-.4+an*.112,.65+pn/2,.13,mn,0)}const Ls=[new ct(.001,0),new ct(.065,.01),new ct(.095,.08),new ct(.072,.16),new ct(.058,.2),new ct(.074,.23)],ri=new pt(new Gs(Ls,12),ae);ri.position.set(.36,1.04,.02),fe(ri,.008),ln.add(ri);for(const[an,pn,mn,fr]of[[.36,1.32,.02,5930568],[.3,1.36,.05,14854214],[.42,1.35,-.02,13193788],[.35,1.4,.04,15918276]]){const is=new pt(new ui(.068,0),Ct(null,fr,.9,0));is.position.set(an,pn,mn),fe(is,.007),ln.add(is)}const ns=new pt(new Dn(.06,.072,.04,10),st);ns.position.set(-.36,1.06,.04),fe(ns,.007),ln.add(ns);const Qn=new pt(new Dn(.052,.055,.13,10),new ke({color:16766850}));Qn.position.set(-.36,1.14,.04),fe(Qn,.007),ln.add(Qn);const lo=new pt(new ki(.075,.065,10),st);lo.position.set(-.36,1.24,.04),fe(lo,.007),ln.add(lo),M.add(ln);const xi=new pt(new Mn(2.05,1.28),ze);xi.rotation.x=-Math.PI/2,xi.position.set(4.15,Mt+.018,-1.65),M.add(xi);const Ud=Xe(.56,.68,.045,kt,2.85,Mt+1.66,-4.06,.04,.01,.01,!1);Ud.rotation.z=-.02,M.add(Ud);const Nd=$(.45,.56,.03,ie,2.85,Mt+1.66,-4.045,!1,!1,!1);Nd.rotation.z=-.02,M.add(Nd)}for(const it of H)y.add(it);M.add(y),X&&zt.registerBedSurface({id:"bed",tier:D,mattressMesh:X,backMeshes:H,frontMeshes:W,headSide:"right"})}function md(M,D){const y=new ne;y.position.set(1.35,Mt,-3.45),k(y,0,0,0,.82,.48,.46);for(const[it,xt]of[[-.56,-.25],[.56,-.25],[-.56,.25],[.56,.25]]){const J=new pt(cr(.71,.038,!1),kt);J.position.set(it,0,xt),J.rotation.z=it>0?.04:-.04,J.rotation.x=xt>0?-.035:.035,J.castShadow=!0,fe(J,.01),y.add(J)}y.add(Xe(1.22,.14,.56,D===2?Jt:bt,0,.64,0,.05,.016,.012));const H=new pt(io(1.06,.11,.028),kt);H.position.set(0,.55,.26),fe(H,.009),y.add(H),y.add(Xe(.46,.11,.032,D===2?ye:Xt,0,.64,.285,.02,.008,.008,!1));const W=new pt(new sn(.022,8,6),st);W.position.set(0,.64,.315),fe(W,.006),y.add(W);const X=Xe(1.4,.075,.72,D===2?bt:kt,0,.745,0,.075,.02,.013);if(X.userData.station="radio",Se.push(X),y.add(X),D===1){const it=Xe(.44,.26,.25,se,-.2,.9,-.06,.05,.018,.011);it.rotation.y=.06,it.userData.station="radio",Se.push(it),y.add(it);const xt=new ke({color:16762472});p.push(xt);const J=Xe(.18,.085,.025,xt,-.2,.92,.07,.02,.005,.006,!1);J.rotation.y=.06,y.add(J);for(const Ut of[-.33,-.07]){const Nt=new pt(new Dn(.024,.024,.03,10),st);Nt.rotation.x=Math.PI/2,Nt.position.set(Ut,.84,.075),fe(Nt,.006),y.add(Nt)}const G=St(.007,.011,.56,6,U,-.38,1.24,-.1,!1);G.rotation.z=.16,y.add(G),ji(y,.26,.035,.22,15260868,.3,.8,.06,0,.12),ji(y,.22,.03,.18,11031101,.32,.832,.04,0,-.15);const Q=new pt(new Dn(.042,.036,.078,10),Ft);Q.position.set(.52,.82,-.1),fe(Q,.007),y.add(Q);const ot=new ne;ot.position.set(.05,0,.44);const Tt=new pt(new Dn(.2,.19,.05,14),bt);Tt.position.set(0,.42,0),Tt.castShadow=!0,fe(Tt,.01),ot.add(Tt);for(let Ut=0;Ut<3;Ut++){const Nt=Ut/3*Math.PI*2+.3,jt=new pt(cr(.42,.024,!1),kt);jt.position.set(Math.cos(Nt)*.13,0,Math.sin(Nt)*.13),jt.rotation.z=-Math.cos(Nt)*.12,jt.rotation.x=Math.sin(Nt)*.12,fe(jt,.007),ot.add(jt)}y.add(ot)}else{const it=new pt(Ap(.54,.38,.26),kt);it.position.set(-.22,.96,-.08),it.rotation.y=.05,it.castShadow=!0,it.userData.station="radio",Se.push(it),fe(it,.012),y.add(it);const xt=new ke({color:16764011});p.push(xt);const J=Xe(.3,.13,.02,Ct(i.knittedThrow,14205851,.95,0),-.22,1.07,.058,.055,.006,.006,!1);J.rotation.y=.05,y.add(J);const G=Xe(.24,.085,.028,xt,-.22,.94,.062,.025,.006,.006,!1);G.rotation.y=.05,G.userData.station="radio",Se.push(G),y.add(G);for(const Tt of[-.36,-.08]){const Ut=new pt(new Dn(.028,.028,.032,10),st);Ut.rotation.x=Math.PI/2,Ut.position.set(Tt,.87,.07),fe(Ut,.006),y.add(Ut)}const Q=St(.008,.012,.72,6,U,-.44,1.4,-.14,!1);Q.rotation.z=.14,y.add(Q),ji(y,.36,.032,.26,15919058,.3,.8,.06,0,-.08);const ot=new pt(new Dn(.03,.04,.062,10),st);ot.position.set(.54,.81,-.08),fe(ot,.007),y.add(ot),In(M,1.35,Mt,-2.55,Math.PI)}M.add(y)}function xl(M,D,y,H){const W=new ne;W.position.set(D,y,H),W.add($(.56,.44,.48,Qt,0,.22,0));const X=$(.42,.34,.4,j,.46,.17,.18);X.rotation.y=.35,W.add(X);const it=St(.09,.09,.85,10,Rt,-.34,.38,-.12);it.rotation.z=.28,W.add(it),M.add(W)}function gd(M,D,y,H,W){const X=new ne;X.position.set(D,0,y),X.add(St(.24,.3,.16,8,at,0,.08,0)),X.add($(.18,2.55,.18,j,0,1.4,0));const it=$(.12,.85,.12,Lt,.32,.48,0);it.rotation.z=.68,X.add(it);const xt=new pt(new ki(.17,.16,4),j);xt.position.set(0,2.75,0),X.add(xt),X.add($(.76,.055,.055,U,-.38,2.46,0));const J=new pt(new ei(.22,.022,6,14,Math.PI*.85),U);J.position.set(-.24,2.24,0),J.rotation.z=.15,X.add(J);const G=-.68;X.add(St(.015,.015,.16,6,U,G,2.36,0,!1));const Q=new pt(new ki(.23,.18,4),V);Q.position.set(G,2.24,0),X.add(Q);const ot=St(.16,.12,.32,4,new ke({color:16765562}),G,2.02,0,!1);ot.rotation.y=Math.PI/4,X.add(ot);const Tt=St(.14,.09,.08,4,U,G,1.84,0,!1);if(Tt.rotation.y=Math.PI/4,X.add(Tt),H){X.add($(.78,.3,.44,Ye,-.38,.15,.24));const Ut=Ct(null,4943420,.94,0),Nt=Ct(null,13187890,.88,0);for(const[jt,pe]of[[-.6,.24],[-.38,.22],[-.16,.26],[-.48,.34],[-.26,.16]]){const nn=new pt(new ui(.14,1),Ut);nn.position.set(jt,.34,pe),X.add(nn);const Ze=new pt(new ui(.075,0),Nt);Ze.position.set(jt,.46,pe),X.add(Ze)}}M.add(X),xe(M,D-.68,2.02,y,16757324,H?4.8:2.8,H?10:7,.22,"yard",W,ot)}function Cp(M,D,y){const H=new ne;H.position.set(D,0,y),k(H,0,0,0,1.15,1.05,.52);const W=St(.86,.92,.92,14,Ae,0,.46,0);W.userData.station="well",on.push(W),H.add(W),H.add(St(.94,.94,.12,14,at,0,.95,0)),H.add(St(.72,.72,.06,12,Ct(null,2504770,.35,.05),0,.98,0,!1));for(const G of[-.74,.74])H.add($(.12,1.48,.12,j,G,1.66,0));const X=$(1.88,.08,.98,O,0,2.52,-.38);X.rotation.x=-.62,H.add(X);const it=$(1.88,.08,.98,O,0,2.52,.38);it.rotation.x=.62,H.add(it);const xt=St(.06,.06,1.48,10,Lt,0,1.72,0);xt.rotation.z=Math.PI/2,H.add(xt),H.add(St(.014,.014,.46,6,Qt,0,1.46,0,!1));const J=St(.18,.14,.28,10,Lt,0,1.18,0);J.userData.station="well",on.push(J),x.push({mesh:J,baseY:1.18}),H.add(J),M.add(H)}function Rp(M,D,y){const H=new ne;H.position.set(D,0,y),H.add($(.62,.46,.52,Lt,0,.23,0));const W=$(.5,.38,.46,Qt,-.45,.19,.32);W.rotation.y=.38,H.add(W);const X=new pt(new sn(.28,10,8),Ct(null,11046760,.96,0));X.scale.set(.95,1.15,.95),X.position.set(.45,.28,.24),X.castShadow=!0,H.add(X),H.add(St(.14,.16,.52,12,q,.78,.26,-.1)),H.add(St(.09,.12,.14,10,q,.78,.58,-.1)),M.add(H)}{const M=It.kitchen[0];B(M,"./sprites/props/window-base.webp",-3.55,Mt+1.48,-4.06,1.18,1.38,0),Cn(M,0),Ci(M,0),gl(M,0),xl(M,-5.25,Mt,.95)}{const M=It.kitchen[1];B(M,"./sprites/props/window-base.webp",-3.55,Mt+1.48,-4.06,1.18,1.38,0),Cn(M,1),Ci(M,1),gl(M,1)}{const M=It.kitchen[2];B(M,"./sprites/props/window-t2.webp",-3.55,Mt+1.48,-4.06,1.24,1.44,0),Cn(M,2),Ci(M,2),gl(M,2),M.add($(.05,.05,1.35,U,-6.34,Mt+1.65,-2.55,!1));for(let y=0;y<3;y++){const H=-2.95+y*.4,W=St(.14-y*.015,.14-y*.015,.03,12,V,-6.3,Mt+1.38,H,!1);W.rotation.z=Math.PI/2,M.add(W),M.add($(.03,.22,.03,U,-6.3,Mt+1.54,H,!1))}for(const[y,H]of[[-5.75,-4.04],[-5.45,-4.04]]){const W=new pt(new ki(.09,.34,7),se);W.position.set(y,Mt+1.72,H),M.add(W)}M.add($(.24,.05,.95,Lt,-6.24,Mt+1.15,-2.6)),[13191736,14393404,6061128,4943490].forEach((y,H)=>{M.add(St(.045,.048,.13,8,Ct(null,y,.5,.05),-6.24,Mt+1.24,-2.9+H*.2,!1))}),M.add($(.56,.68,.04,ie,-1.05,Mt+1.62,-4.06,!0,!1,!1)),M.add(St(.11,.13,.06,12,Ft,-1.15,Mt+.03,-2.75,!1)),M.add(St(.11,.13,.06,12,ae,-.88,Mt+.03,-2.68,!1)),M.add($(.45,.02,.85,Qt,-6.05,Mt+.015,-.8,!1))}dn.position.set(.55,Mt+.48,-.14),dn.add($(.38,.22,.28,gt,-.14,.11,0)),dn.add($(.4,.04,.3,j,-.14,.23,0));const hr=new ne;hr.position.set(.24,0,.02),hr.rotation.y=-.35,hr.add($(.22,.24,.2,wt,0,.12,0));const _d=$(.2,.03,.26,j,-.07,.27,0);_d.rotation.z=.58,hr.add(_d);const vd=$(.2,.03,.26,j,.07,.27,0);vd.rotation.z=-.58,hr.add(vd),dn.add(hr),dn.visible=!1,e.add(dn);function Pp(M){dn.visible=M}Le.position.set(5.35,Mt+.895,.8),e.add(Le);const dr={wood:new ne,electronics:new ne,textile:new ne,items:new ne};for(const M of Object.values(dr))M.visible=!1,Le.add(M);const xd=Ct(i.woodFurniture,14728582,.9,0),Lp=Ct(null,3107653,.7,.05),Ml=Ct(null,13073221,.5,.35),Md=Ct(null,9321266,.98,0),Dp=Ct(null,14206880,.98,0),Ip=Ct(null,15853256,.9,0),Up=Ct(null,8014376,.9,0),Np=Ct(null,9276036,.95,0),Fp=new ke({color:16762990}),Op=new ke({color:16751164});{const M=dr.wood;M.add($(.34,.035,.9,xd,-.22,.018,-.05)),M.add($(.3,.035,.82,Qt,-.2,.053,-.02)),M.add($(.26,.035,.7,xd,-.18,.088,0));const D=St(.016,.018,.34,6,Lt,.2,.02,.42,!1);D.rotation.x=Math.PI/2,M.add(D),M.add($(.06,.05,.16,U,.2,.025,.6,!1)),M.add($(.1,.018,.5,q,.22,.012,-.42,!1)),M.add($(.09,.04,.13,j,.22,.022,-.7,!1))}{const M=dr.electronics;M.add($(.42,.02,.34,Lp,-.12,.01,.02));for(const[W,X]of[[-.22,-.06],[-.08,.08],[0,-.04],[-.16,.1]])M.add($(.05,.035,.04,U,W,.035,X,!1));M.add(St(.035,.035,.06,10,Ml,-.02,.04,.12,!1)),M.add($(.2,.12,.16,Lt,.26,.06,-.36)),M.add(St(.045,.045,.02,12,st,.26,.125,-.36,!1));const D=new pt(new ei(.06,.018,6,14),Ml);D.rotation.x=Math.PI/2,D.position.set(.24,.02,.3),M.add(D);const y=St(.018,.022,.3,8,q,.2,.025,.02,!1);y.rotation.x=Math.PI/2,y.rotation.z=.5,M.add(y);const H=St(.006,.012,.08,6,Op,.1,.025,-.12,!1);H.rotation.x=Math.PI/2,H.rotation.z=.5,M.add(H);for(const[W,X,it]of[[-.3,.3,11549230],[-.26,.36,2899536],[-.2,.32,13937722]]){const xt=St(.008,.008,.22,5,Ct(null,it,.8,0),W,.012,X,!1);xt.rotation.x=Math.PI/2,xt.rotation.z=W*3,M.add(xt)}}{const M=dr.textile;M.add($(.46,.04,.4,Md,-.14,.02,-.02)),M.add($(.42,.035,.36,Md,-.13,.057,-.01)),M.add($(.36,.03,.3,Dp,-.12,.09,0)),M.add(St(.05,.05,.12,12,Ip,.24,.06,.32,!1)),M.add(St(.065,.065,.012,12,Lt,.24,.006,.32,!1)),M.add(St(.065,.065,.012,12,Lt,.24,.12,.32,!1)),M.add(St(.045,.045,.1,12,Ml,.26,.05,-.36,!1));const D=$(.025,.008,.22,q,.2,.008,-.02,!1);D.rotation.y=.25,M.add(D);const y=$(.025,.008,.22,q,.24,.008,-.02,!1);y.rotation.y=-.25,M.add(y)}{const M=dr.items;M.add(St(.085,.1,.03,10,st,-.12,.015,0,!1)),M.add(St(.07,.07,.16,10,Fp,-.12,.11,0,!1)),M.add(St(.05,.09,.05,10,st,-.12,.215,0,!1));const D=new pt(new ei(.06,.008,5,12,Math.PI),st);D.position.set(-.12,.24,0),M.add(D);for(const[H,W]of[[.36,.2],[.46,-.35]]){const X=$(.5,.012,.06,Up,.12,.008,H,!1);X.rotation.y=W,M.add(X)}M.add($(.12,.035,.3,Np,.22,.018,-.34,!1));const y=$(.035,.01,.26,q,.22,.04,-.36,!1);y.rotation.y=.15,M.add(y),M.add($(.03,.025,.1,j,.25,.04,-.2,!1))}const Ps=new ne;Ps.visible=!1,e.add(Ps);const kp=Ct(i.woodFurniture,15123594,.92,0);Ct(null,14135930,.96,0);function ur(M,D,y,H,W=1){const X=new pt(new ei(.038*W,.011*W,5,8,Math.PI*1.45),kp);X.rotation.x=Math.PI/2,X.rotation.z=H,X.position.set(M,D,y),Ps.add(X)}ur(4.98,Mt+.905,1.55,.5,1.05),ur(5.08,Mt+.905,1.42,1.7,.85),ur(4.9,Mt+.905,1.68,2.4,.75),ur(4.42,Mt+.028,1.22,.3,1.1),ur(4.28,Mt+.028,.98,1.4,.9),ur(4.52,Mt+.028,1.42,2.2,.8);const yl=new pt(new sl(.16,12),new ke({color:14267772,transparent:!0,opacity:.38,depthWrite:!1}));yl.rotation.x=-Math.PI/2,yl.position.set(4.4,Mt+.022,1.18),Ps.add(yl);const Sl=new pt(new sl(.11,12),new ke({color:14729354,transparent:!0,opacity:.34,depthWrite:!1}));Sl.rotation.x=-Math.PI/2,Sl.position.set(5,Mt+.898,1.52),Ps.add(Sl);let yd=!1,Sd=!1;function zp(M){yd=M,M?(Sd=!0,Ps.visible=!0):Sd&&(Ps.visible=!0)}function Bp(M,D){for(const[y,H]of Object.entries(dr))H.visible=D&&y===M}const Ri=new Map,so=new F,bd=new Kt;Ri.set("workbench",{id:"workbench",state:null,apply(){this.state=null;for(const M of fd)M.visible=!0},update(){}});let bl=!1;const Zo=[];function wd(){for(const M of Zo){const D=Ri.get(M.seatId),y=!!(D!=null&&D.state)&&D.state.occupant===M.occupant;M.sprite.group.visible=y&&!bl}}function Hp(M){bl!==M&&(bl=M,wd())}function Gp(){const M={};for(const D of Zo){const y=Ri.get(D.seatId);y!=null&&y.state&&y.state.occupant===D.occupant&&(D.sprite.group.getWorldPosition(so),M[D.occupant]={x:so.x,z:so.z})}return M}function $o(M,D,y,H=0,W=!1){const X=new ne;X.visible=!1,e.add(X);const it=W?"./sprites/player-eat-back-strip.webp":"./sprites/player-eat-strip.webp",xt=W?"./sprites/erik-eat-back-strip.webp":"./sprites/erik-eat-strip.webp",J=new zo(t,{eat:{url:it,frames:4,fps:3.6}},"eat",1.88,i.contactShadow,.54);J.group.visible=!1,X.add(J.group);const G=new zo(t,{eat:{url:xt,frames:4,fps:3.8}},"eat",1.92,i.contactShadow,.54);G.group.visible=!1,X.add(G.group),Zo.push({seatId:M,occupant:"player",sprite:J}),Zo.push({seatId:M,occupant:"erik",sprite:G});const Q=ot=>{const Tt=zt.getSeat(M);if(Tt){if(!ot){Mi(Tt,J,!1),Mi(Tt,G,!1);return}if(W){ot.occupant==="player"?(Mi(Tt,G,!1),Mi(Tt,J,!0,{hipOffset:.46,extraZ:-.02})):(Mi(Tt,J,!1),Mi(Tt,G,!0,{hipOffset:.62,extraZ:-.02}));return}ot.occupant==="player"?(Mi(Tt,G,!1),Mi(Tt,J,!0,{hipOffset:.465,extraTuckX:.04,extraZ:.1})):(Mi(Tt,J,!1),Mi(Tt,G,!0,{hipOffset:.625,extraTuckX:.02,backrestRevealX:.12,extraZ:0}))}};Ri.set(M,{id:M,state:null,apply(ot){const Tt=Rn>=H,Ut=Tt&&ot!==null;for(const Nt of D)Nt.visible=Tt&&!Ut;for(const Nt of y)Nt.visible=Ut;if(X.visible=Ut,!Ut||!ot){J.group.visible=!1,G.group.visible=!1,Q(null);return}ot.occupant==="player"?(J.group.visible=!0,G.group.visible=!1,J.setAnim("eat")):(J.group.visible=!1,G.group.visible=!0,G.setAnim("eat")),Q(ot),wd()},update(ot,Tt,Ut){if(!this.state||Rn<H)return;const Nt=this.state.occupant==="player"?J:G;Nt.group.getWorldPosition(so);const jt=Ut(so,bd);Nt.setLighting(bd,jt,ot),Nt.update(ot,Tt)}})}$o("table_seat_left",wn,Pn,0,!1),$o("table_seat_right",lr,vi,0,!1),$o("table_seat_front_left",rd,od,1,!0),$o("table_seat_front_right",ad,ld,2,!0);function Vp(M){Rn=Math.max(0,Math.min(2,Math.round(M)));for(const D of["table_seat_front_left","table_seat_front_right"]){const y=Ri.get(D);y&&y.apply(y.state)}}function Wp(){return Rn}function Xp(M,D){return M===D?!0:!M||!D?!1:M.occupant===D.occupant&&(M.variant??"")===(D.variant??"")}function qp(M,D){const y=M==="table_seat"?"table_seat_left":M,H=Ri.get(y);H&&(Xp(H.state,D)||(H.state=D?{occupant:D.occupant,variant:D.variant}:null,H.apply(H.state)))}function Yp(){const M={};for(const[D,y]of Ri.entries())M[D]=y.state?{occupant:y.state.occupant,variant:y.state.variant}:null;return M}function Zp(M,D,y){for(const H of Ri.values())H.state&&H.update(M,D,y)}{const M=It.workshop[0];_l(M,0),xl(M,.65,Mt,1.1)}{const M=It.workshop[1];_l(M,1),M.add($(1.06,.44,.46,Vt,.55,Mt+.22,-.15));const D=$(1.12,.06,.5,Lt,.55,Mt+.46,-.15);M.add(D),zt.registerWorktopSurface({id:"hall_storage",tier:1,worktopMesh:D,frontMeshes:[dn],standSide:"front",standClearance:.92,lateralOffset:.16,minStandZ:.96}),M.add($(.84,.1,.05,j,.52,Mt+1.24,-.46));for(const y of[1.22,1.36])M.add(St(.05,.052,.26,8,se,y,Mt+.13,-.08))}{const M=It.workshop[2];_l(M,2),Ep(M)}{const M=It.bedroom[0];B(M,"./sprites/props/window-base.webp",1.3,Mt+1.48,-4.06,1.16,1.36,0),B(M,"./sprites/props/window-base.webp",4.6,Mt+1.48,-4.06,1.16,1.36,0),B(M,"./sprites/props/window-base.webp",6.36,Mt+1.38,-2.3,1.08,1.28,-Math.PI/2),vl(M,0),xl(M,.75,Mt,-3.3)}{const M=It.bedroom[1];B(M,"./sprites/props/window-base.webp",1.3,Mt+1.48,-4.06,1.16,1.36,0),B(M,"./sprites/props/window-base.webp",4.6,Mt+1.48,-4.06,1.16,1.36,0),B(M,"./sprites/props/window-base.webp",6.36,Mt+1.38,-2.3,1.08,1.28,-Math.PI/2),vl(M,1),md(M,1);const D=new pt(new Mn(1.38,.86),Ke);D.rotation.x=-Math.PI/2,D.rotation.z=.04,D.position.set(2.65,Mt+.017,-2.28),D.receiveShadow=!0,M.add(D);for(const[G,Q]of[[3.14,.28],[3.34,.14]]){const ot=new pt(new sn(.075,10,8),Ft);ot.scale.set(1.5,.45,.82),ot.position.set(G,Mt+.036,-2),ot.rotation.y=Q,ot.castShadow=!0,fe(ot,.007),M.add(ot)}const y=new ne;y.position.set(2.95,Mt+1.4,-4),y.add(Xe(.96,.055,.22,bt,0,0,0,.03,.012,.01));for(const G of[-.34,.34]){const Q=new pt(io(.12,.16,.14),kt);Q.rotation.y=Math.PI/2,Q.position.set(G,-.1,-.02),fe(Q,.008),y.add(Q)}const H=[10108466,4943487,13079110,6061138,8737643];for(let G=0;G<5;G++){const Q=.2+G%3*.025,ot=G===4?-.24:G===0?.06:0;ji(y,.058,Q,.15,H[G],-.32+G*.072,.028+Q/2,0,ot,0)}const W=new pt(new Dn(.042,.046,.11,10),vn);W.position.set(.16,.082,0),fe(W,.006),y.add(W);const X=new pt(new ui(.055,0),Ct(null,14195778,.9,0));X.position.set(.16,.17,0),fe(X,.006),y.add(X);const it=new pt(new Dn(.032,.036,.11,10),yt);it.position.set(.32,.082,.02),fe(it,.006),y.add(it),M.add(y);const xt=Xe(.4,.34,.038,kt,2.95,Mt+1.88,-4.07,.03,.01,.009,!1);xt.rotation.z=.035,M.add(xt);const J=$(.31,.25,.032,ie,2.95,Mt+1.88,-4.056,!1,!1,!1);J.rotation.z=.035,M.add(J)}{const M=It.bedroom[2];B(M,"./sprites/props/window-t2.webp",1.3,Mt+1.48,-4.06,1.22,1.42,0),B(M,"./sprites/props/window-t2.webp",4.6,Mt+1.48,-4.06,1.22,1.42,0),B(M,"./sprites/props/window-t2.webp",6.36,Mt+1.38,-2.3,1.12,1.32,-Math.PI/2),vl(M,2),md(M,2)}{const M=It.yard[1];gd(M,1.15,5.2,!1,1),M.add($(1.5,.08,.42,Lt,.5,.44,2.72)),M.add($(.12,.44,.36,j,-.1,.22,2.72)),M.add($(.12,.44,.36,j,1.1,.22,2.72));const D=$(1.5,.85,.95,at,-9.8,.425,-2);D.userData.station="utekok",en.push(D),M.add(D),M.add(St(.11,.12,1.5,10,U,-10.1,1.55,-2.2)),M.add($(1.6,1.25,1.4,Pt,9.6,.625,-1.8));const y=new pt(new ki(1.42,.78,4),O);y.rotation.y=Math.PI/4,y.position.set(9.6,1.62,-1.8),y.castShadow=!0,M.add(y),Dt(M,8.2,-.4,0,!1,.92),Dt(M,9.3,.1,1,!0,.88),Dt(M,10.2,-.6,2,!1,.86),M.add($(2.1,.35,1.05,j,8.8,.175,4.4)),M.add($(1.9,.37,.88,Ct(null,4930348,.96,0),8.8,.18,4.4,!1))}{const M=It.yard[2];gd(M,1.15,5.2,!0,2),Cp(M,-9.4,4.6),Rp(M,-3.4,5.3),M.add($(1.6,.08,.45,Lt,.5,.46,2.75)),M.add($(1.6,.42,.08,Lt,.5,.72,2.55)),M.add($(.12,.46,.38,j,-.15,.23,2.75)),M.add($(.12,.46,.38,j,1.15,.23,2.75));const D=$(2.1,.95,1.35,Ae,-9.8,.475,-2);D.userData.station="utekok",en.push(D),M.add(D),Re(M,-9.3,1.28,-2,4,.08,1.1,!1,"utekok"),Re(M,-10.1,3.6,-2.2,5,.16,2.2,!0,"utekok"),mt(M,-9.8,.55,-1.25,1.3);const y=$(.45,.25,.05,new ke({color:16749112}),-9.8,.5,-1.31,!1,!1,!1);M.add(y),xe(M,-9.8,1.1,-1.2,16747318,3.6,7.6,.42,"yard",2,y),M.add(St(.24,.2,.3,12,V,-9.3,1.1,-2));for(const[J,G]of[[-11,-3.1],[-8.5,-3.1],[-11,-.9],[-8.5,-.9]])M.add($(.14,2.35,.14,j,J,1.175,G));const H=$(3,.16,2.8,O,-9.75,2.4,-2);H.rotation.z=.06,M.add(H),M.add(St(.13,.14,1.2,10,U,-10.1,2.95,-2.2)),M.add($(2,1.6,1.5,j,-9,.8,-5)),M.add($(2.3,.15,1.8,O,-9,1.68,-5)),M.add($(2.2,1.45,1.75,Pt,9.6,.725,-2));const W=new pt(new ki(1.9,.92,4),O);W.rotation.y=Math.PI/4,W.position.set(9.6,1.9,-2),W.castShadow=!0,M.add(W);const X=$(.45,.08,.9,Lt,9.6,.25,-.82);X.rotation.x=.45,M.add(X),Dt(M,7.8,-.5,0,!1,.96),Dt(M,9.1,.2,1,!0,.9),Dt(M,10.6,.5,2,!1,.92),Dt(M,8.7,.95,3,!0,.86);for(const[J,G]of[[8.8,3.6],[9.4,5.4]]){M.add($(2.3,.4,1.15,j,J,.2,G)),M.add($(2.1,.42,.98,Ct(null,4930348,.96,0),J,.21,G,!1));for(let Q=-1;Q<=1;Q++){const ot=new pt(new ui(.24,0),Ct(null,6061128,.92,0));ot.position.set(J+Q*.65,.52,G),ot.scale.set(1.1,.78,1),M.add(ot)}}for(const J of[7.8,9.8])M.add($(.08,1.4,.08,Lt,J,.7,2.95));M.add($(2.1,.06,.06,Lt,8.8,1.32,2.95)),M.add(St(.14,.16,.34,12,q,7.2,.17,4.1));const it=St(.02,.035,.32,8,q,7.42,.25,4.1,!1);it.rotation.z=-.8,M.add(it);for(const[J,G,Q]of[[2.85,3.5,.42],[2.45,4.5,.38],[2.75,5.5,.44],[2.25,6.5,.4]])M.add(St(Q,Q*1.05,.05,9,Ae,J,.025,G,!1));const xt=[15123277,13193796,15262416,9282768];for(const[J,G,Q]of[[-5.6,3.2,0],[-4.9,3.5,1],[5.8,3.3,2],[6.4,3.1,0],[7.3,2.6,3],[-7.2,1.8,0]]){const ot=new pt(new ui(.15,0),se);ot.position.set(J,.08,G),ot.scale.set(1.2,.65,1.2),M.add(ot);const Tt=new pt(new ui(.06,0),Ct(null,xt[Q],.9,0));Tt.position.set(J,.17,G),M.add(Tt)}for(let J=0;J<3;J++)for(let G=0;G<5;G++){const Q=St(.055,.058,.48,8,_,-5.8+G*.13,.12+J*.11,2.55);Q.rotation.x=Math.PI/2,M.add(Q)}}const ro=new ne;ro.visible=!1,e.add(ro);const oo=new ne;oo.position.set(-7.5,.08,6);const Ko=new Vs;Ko.moveTo(0,0);const $p=8.4,Ed=.38;Ko.absarc(0,0,$p,-Ed,Ed,!1),Ko.lineTo(0,0);const wl=new Vh(Ko,18);wl.rotateX(-Math.PI/2);const Kp=new pt(wl,new ke({color:15100482,transparent:!0,opacity:.24,side:On,depthWrite:!1}));oo.add(Kp);const Jp=new $m(new Wf(wl),new zh({color:16027752,transparent:!0,opacity:.75}));oo.add(Jp),ro.add(oo);const jp=new ke({color:6731992,transparent:!0,opacity:.55,side:On,depthWrite:!1});for(const[M,D]of[[-4.8,2.6],[.5,3.3],[6.8,2.8],[-7.2,-1.8]]){const y=new pt(new Wo(.45,.62,18),jp);y.rotation.x=-Math.PI/2,y.position.set(M,.09,D),ro.add(y)}let Td=!1;function Ad(){if(!Td)return;for(const y of Id){const H=zt.getSeat(y.id);if(H){y.standPos.x=H.standPos.x,y.standPos.z=H.standPos.z,y.faceTarget.x=H.faceTarget.x,y.faceTarget.z=H.faceTarget.z;continue}const W=zt.getWorktop(y.id);W&&(y.standPos.x=W.standPos.x,y.standPos.z=W.standPos.z,y.faceTarget.x=W.faceTarget.x,y.faceTarget.z=W.faceTarget.z)}const M=zt.getWorktop("workbench");M&&Le.position.set(M.worktopCenter.x,M.worktopY+.005,M.worktopCenter.z);const D=zt.getWorktop("hall_storage");D&&dn.position.set(D.worktopCenter.x,D.worktopY,D.worktopCenter.z);for(const y of["table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right"]){const H=Ri.get(y);H!=null&&H.state&&H.apply(H.state)}}function ao(M,D){It[M].forEach((y,H)=>{y.visible=H===D}),M==="kitchen"?(we.map=D===0?I:D===1?T:w,we.needsUpdate=!0,rr.map=D===0?N:A,rr.needsUpdate=!0,zt.setActiveTierForIds(["counter","stove","table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right"],D)):M==="bedroom"?(fn.map=D===0?I:D===1?i.bedroomWallT1:z,fn.needsUpdate=!0,si.map=D===0?N:A,si.needsUpdate=!0,zt.setActiveTierForIds(["bed"],D)):M==="workshop"&&(An.map=D===0?I:D===1?T:et,An.needsUpdate=!0,jn.map=D===0?I:D===1?T:tt,jn.needsUpdate=!0,Ts.map=D===0?N:A,Ts.needsUpdate=!0,zt.setActiveTierForIds(["workbench","hall_storage"],D)),Ad()}ao("kitchen",0),ao("workshop",0),ao("bedroom",0),ao("yard",0);function Qp(M){_t.map=M?i.winterTerrain:i.summerTerrain,_t.needsUpdate=!0,g.map=M?i.snowFoliage:i.birchFoliage,g.needsUpdate=!0,L.map=M?i.snowSpruce:i.spruceFoliage,L.needsUpdate=!0,O.map=M?i.snowRoof:i.roofShingle,O.needsUpdate=!0,Rs.color.setHex(M?14279656:7307854),Cs.map=M?As:or,Cs.needsUpdate=!0}const Jo=38,jo=new Float32Array(Jo*3),Cd=new Float32Array(Jo);for(let M=0;M<Jo;M++)jo[M*3]=(Math.random()-.5)*11.5,jo[M*3+1]=Mt+.5+Math.random()*1.9,jo[M*3+2]=-3.6+Math.random()*5.2,Cd[M]=Math.random()*Math.PI*2;const El=new hn;El.setAttribute("position",new Xn(jo,3));const Rd=new il({color:16774096,size:.09,transparent:!0,opacity:.55,depthWrite:!1}),t0=new mh(El,Rd);e.add(t0);const Qo=18,ta=new Float32Array(Qo*3),Pi=new Float32Array(Qo*3);for(let M=0;M<Qo;M++)Pi[M*3]=(Math.random()-.5)*18,Pi[M*3+1]=.5+Math.random()*1.8,Pi[M*3+2]=3+Math.random()*5.5,ta[M*3]=Pi[M*3],ta[M*3+1]=Pi[M*3+1],ta[M*3+2]=Pi[M*3+2];const Tl=new hn;Tl.setAttribute("position",new Xn(ta,3));const Pd=new il({color:16770168,size:.16,transparent:!0,opacity:0,blending:Ja,depthWrite:!1}),e0=new mh(Tl,Pd);e.add(e0);const Ld=new Kt,n0=new Kt(13124630),i0=new Kt(16743726),s0=new Kt(15232040),r0=new Kt(16753738),o0=new Kt(15119450),a0=new Kt(16773286);We.position.set(Oe,Mt+.76,Ee),We.visible=!1;const Dd=Ct(null,13136942,.75,0),l0=Ct(null,15918799,.72,.05),Al=new pt(new sn(.145,12,10),Ft);Al.scale.set(1,.72,1),Al.position.set(.08,.09,-.06),We.add(Al),We.add(St(.11,.11,.03,12,Dd,.08,.16,-.06,!1));for(const[M,D]of[[-.42,.02],[.42,.06]]){We.add(St(.115,.072,.08,12,l0,M,.042,D)),We.add(St(.095,.095,.018,12,Dd,M,.076,D,!1));const y=$(.16,.016,.026,Lt,M+.08,.09,D+.05,!1);y.rotation.y=.45,y.rotation.z=.18,We.add(y)}Re(We,-.42,.14,.02,3,.055,.62,!1,"served-meal"),Re(We,.08,.22,-.06,3,.062,.72,!1,"served-meal"),Re(We,.42,.14,.06,3,.052,.58,!1,"served-meal"),e.add(We);function c0(M){We.visible=M}function h0(M){S=M}function d0(M){P=M,Cs.color.setRGB(1-M*.65,1-M*.62,1-M*.45),Ld.setRGB(1-M*.55,.98-M*.48,.95-M*.3);for(const D of r)D.mesh.material.color.copy(Ld);Rd.opacity=(1-M)*.52,Pd.opacity=M*.85;for(const D of R)D.material.opacity=M*.55}function u0(M,D){for(const G of r)G.mesh.quaternion.copy(D.quaternion),G.mesh.position.y=G.baseY+Math.max(0,Math.sin(M*4.2+G.phase))*.04;for(const G of o)G.group.rotation.z=Math.sin(M*.9+G.phase)*.018,G.group.rotation.x=Math.cos(M*.7+G.phase)*.012;for(const G of a)G.group.rotation.z=Math.sin(M*1.3+G.phase)*.035;for(const G of s){if(G.zone!=="workshop"||!G.glowMesh)continue;const Q=G.glowMesh.material;G.glowMesh.userData.baseGlow||(G.glowMesh.userData.baseGlow=Q.color.clone(),G.glowMesh.userData.baseScale=G.glowMesh.scale.x);const ot=G.glowMesh.userData.baseGlow,Tt=G.glowMesh.userData.baseScale;if(yd){const Ut=.5+.5*Math.sin(M*3.4);Q.color.copy(ot).lerp(new Kt(1,.92,.62),.18+Ut*.28),G.glowMesh.scale.setScalar(Tt*(1+Ut*.08))}else Q.color.copy(ot),G.glowMesh.scale.setScalar(Tt)}const y=S.has("stove"),H=S.has("utekok"),W=S.has("radio"),X=S.has("well");v+=((y?1:0)-v)*.08,m+=((H?1:0)-m)*.08;const it=.5+.5*Math.sin(M*4.2);h&&h.color.copy(n0).lerp(i0,Math.min(1,v*.82+it*.18)),d&&d.color.copy(s0).lerp(r0,Math.min(1,v*.72+it*.2));const xt=S.has("counter");for(const G of f)G.mesh.visible=!xt,G.mesh.position.y=G.baseY,G.mesh.rotation.z=0;for(const G of u)G.mesh.position.y=G.baseY+(v>.05?Math.abs(Math.sin(M*14))*.016*v:0);const J=W?.45+.55*(.5+.5*Math.sin(M*6.5)):.15;for(const G of p)G.color.copy(o0).lerp(a0,J);for(const G of x){const Q=G.baseY+(X?Math.sin(M*3.8)*.16:0);G.mesh.position.y+=(Q-G.mesh.position.y)*.12}for(const G of c){const Q=G.tag==="base-stove"||G.tag==="t1-stove"||G.tag==="t2-stove"||G.tag==="stove-pot"?v:G.tag==="utekok"?m:0,ot=G.tag==="served-meal"?.22:0,Tt=(M*(G.speed+Q*.1)+G.phase)%1;G.mesh.position.set(G.baseX+Math.sin(Tt*Math.PI*2+G.phase*6)*.14*Tt,G.baseY+Tt*G.maxRise*(1+Q*.25),G.baseZ+Math.cos(Tt*Math.PI*2+G.phase*5)*.08*Tt);const Ut=(.65+Tt*1.35)*(1+Q*.28);G.mesh.scale.setScalar(Ut),G.mesh.material.opacity=Math.sin(Tt*Math.PI)*(G.baseOpacity+Q*.18+ot)}if(P<.95){const G=El.attributes.position;for(let Q=0;Q<Jo;Q++)G.setY(Q,Mt+.55+(Cd[Q]+M*.08)%1.8);G.needsUpdate=!0}if(P>.05){const G=Tl.attributes.position;for(let Q=0;Q<Qo;Q++)G.setXYZ(Q,Pi[Q*3]+Math.sin(M*.8+Q*1.7)*.55,Pi[Q*3+1]+Math.sin(M*1.5+Q*2.3)*.28,Pi[Q*3+2]+Math.cos(M*.7+Q*1.3)*.45);G.needsUpdate=!0}}const Id=[{id:"counter",zone:"kitchen",minTier:0,label:"Kitchen Counter",actionLabel:()=>"Prepare Meal",activeToast:()=>"Chopping ingredients at the counter",coldMessage:"Kitchen counter",verb:"chop",icon:"chop",standPos:{x:-2.42,z:-2.28},faceTarget:{x:-2.05,z:-3.55},iconPos:{x:-2.15,y:2.45,z:-3.45},hitMeshes:oe,occupantId:null},{id:"stove",zone:"kitchen",minTier:0,label:"Stove",actionLabel:()=>"Prepare Meal",activeToast:M=>M===0?"Cooking over the low stove embers":M===1?"Cooking at the hearth stove":"Cooking at the cozy stove",coldMessage:"Stove embers",verb:"cook",icon:"pot",standPos:{x:-4.22,z:-2.18},faceTarget:{x:-4.75,z:-3.45},iconPos:{x:-4.65,y:2.55,z:-3.35},hitMeshes:qt,occupantId:null},{id:"table_serve",zone:"kitchen",minTier:0,label:"Kitchen Table",actionLabel:()=>"Serve Meal",activeToast:()=>"Meal served on the kitchen table!",coldMessage:"Kitchen table",verb:"warm",icon:"meal",standPos:{x:Oe,z:Ee-.98},faceTarget:{x:Oe,z:Ee},iconPos:{x:Oe,y:2.15,z:Ee},hitMeshes:ce,occupantId:null},{id:"table_seat_left",zone:"kitchen",minTier:0,label:"Kitchen Chair (Left)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-4.46,z:Ee},faceTarget:{x:Oe,z:Ee},iconPos:{x:-4.12,y:2.35,z:Ee},hitMeshes:cd,occupantId:null},{id:"table_seat_right",zone:"kitchen",minTier:0,label:"Kitchen Chair (Right)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-2.24,z:Ee},faceTarget:{x:Oe,z:Ee},iconPos:{x:-2.58,y:2.35,z:Ee},hitMeshes:hd,occupantId:null},{id:"table_seat_front_left",zone:"kitchen",minTier:0,label:"Kitchen Chair (Front Left)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Craft a chair at the workbench first",verb:"eat",icon:"meal",standPos:{x:-3.72,z:Ee+1.18},faceTarget:{x:Oe,z:Ee},iconPos:{x:-3.72,y:2.35,z:Ee+.84},hitMeshes:dd,occupantId:null},{id:"table_seat_front_right",zone:"kitchen",minTier:0,label:"Kitchen Chair (Front Right)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Craft a second chair at the workbench first",verb:"eat",icon:"meal",standPos:{x:-2.98,z:Ee+1.18},faceTarget:{x:Oe,z:Ee},iconPos:{x:-2.98,y:2.35,z:Ee+.84},hitMeshes:ud,occupantId:null},{id:"workbench",zone:"workshop",minTier:1,label:"Workbench",actionLabel:()=>"Tinker at Bench",activeToast:()=>"Sawing & crafting at the workbench",coldMessage:"Battered sawhorse — upgrade Workshop to T1 to craft",verb:"tinker",icon:"tools",standPos:{x:4.18,z:1.08},faceTarget:{x:5.25,z:.85},iconPos:{x:5.05,y:2.45,z:.72},hitMeshes:te,occupantId:null},{id:"hall_storage",zone:"workshop",minTier:1,label:"Hallway Chest",actionLabel:()=>"Store Crafted Goods",activeToast:()=>"Storing finished woodworking on the hall chest",coldMessage:"Upgrade Workshop to T1 to store crafted goods",verb:"warm",icon:"tools",standPos:{x:.72,z:1.02},faceTarget:{x:.55,z:-.15},iconPos:{x:.55,y:2.15,z:-.15},hitMeshes:[],occupantId:null},{id:"radio",zone:"bedroom",minTier:1,label:"Vintage Radio",actionLabel:()=>"Tune Radio",activeToast:()=>"Tuning the Swedish shortwave radio",coldMessage:"No radio yet — upgrade Bedroom to T1",verb:"radio",icon:"radio",standPos:{x:1.72,z:-2.42},faceTarget:{x:1.15,z:-3.35},iconPos:{x:1.25,y:2.48,z:-3.35},hitMeshes:Se,occupantId:null},{id:"bed",zone:"bedroom",minTier:0,label:"Bed",actionLabel:()=>"Rest in Bed",activeToast:()=>"Resting in bed...",coldMessage:"Simple floor mattress",verb:"rest",icon:"rest",standPos:{x:3.35,z:-2.15},faceTarget:{x:4.7,z:-3.05},iconPos:{x:4.4,y:2.15,z:-3},hitMeshes:Pe,occupantId:null},{id:"well",zone:"yard",minTier:2,label:"Stone Well",actionLabel:()=>"Draw Water",activeToast:()=>"Drawing fresh water from the stone well",coldMessage:"Upgrade Yard to T2 to build the stone well",verb:"warm",icon:"water",standPos:{x:-7.95,z:4.65},faceTarget:{x:-9.4,z:4.6},iconPos:{x:-9.4,y:3.15,z:4.6},hitMeshes:on,occupantId:null},{id:"utekok",zone:"yard",minTier:1,label:"Outdoor Kitchen",actionLabel:()=>"Cook Outdoors",activeToast:()=>"Simmering soup at the outdoor kitchen",coldMessage:"Upgrade Yard to T1 to build the outdoor kitchen",verb:"cook",icon:"pot",standPos:{x:-8.15,z:-1.65},faceTarget:{x:-9.8,z:-2},iconPos:{x:-9.6,y:2.75,z:-2},hitMeshes:en,occupantId:null}];Td=!0,Ad();const f0={kitchen:new F(-3.5,1,-1),workshop:new F(4.5,1,.8),bedroom:new F(3.2,1,-2.5),yard:new F(.5,.8,5.2)};return{root:e,walkableMeshes:n,anchors:Id,warmLights:s,tacticalGroup:ro,sightConePivot:oo,setZoneTier:ao,setSnow:Qp,setNight:d0,setActiveStations:h0,setMealServed:c0,setCraftedChairs:Vp,getCraftedChairs:Wp,setCraftStored:Pp,setCraftCategoryProps:Bp,setWorkbenchCrafting:zp,setStationOccupied:qp,setSeatedBodiesHidden:Hp,getSeatedPositions:Gp,getStationStates:Yp,updateStationStates:Zp,updateProps:u0,getSeatSurface:M=>zt.getSeat(M),getWorktopSurface:M=>zt.getWorktop(M),getBedSurface:(M="bed")=>zt.getBed(M),applyBedRest:(M,D,y="bed")=>{const H=zt.getBed(y);return!H||!M.setSeatSandwichMode?!1:(Ux(H,M,D),!0)},getSurfacesSummary:()=>zt.getDebugSummary(),zoneCenters:f0}}const hp=["table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right"];function Fn(i){return i==="table_seat"||i==="table_seat_left"||i==="table_seat_right"||i==="table_seat_front_left"||i==="table_seat_front_right"}const Nr={wood:{id:"wood",shortLabel:"Trä",label:"Trä & Snickeri",icon:"🪚",benchPropHint:"Plankor, hammare & såg",animKey:"craft_wood",xp:24,rewardText:"Virke",startToast:"Går till hyvelbänken för att snickra...",workToast:"Hamrar & sågar vid hyvelbänken",carryToast:"Bär färdigt snickeri till hallkistan...",doneToast:"Snickeri klart & undanställt!"},electronics:{id:"electronics",shortLabel:"Elektronik",label:"Elektronik",icon:"📻",benchPropHint:"Kretskort, radiodelar & lödkolv",animKey:"craft_electronics",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att löda elektronik...",workToast:"Löder & kopplar radiodelar vid bänken",carryToast:"Bär den färdiga elektroniken till hallkistan...",doneToast:"Elektronik klar & undanställd!"},textile:{id:"textile",shortLabel:"Kläder",label:"Kläder & Textil",icon:"🧵",benchPropHint:"Vikt ylletyg & trådrulle",animKey:"craft_textile",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att sy kläder...",workToast:"Syr & lappar tyg vid bänken",carryToast:"Bär de färdiga kläderna till hallkistan...",doneToast:"Kläder klara & undanställda!"},items:{id:"items",shortLabel:"Prylar",label:"Prylar & Verktyg",icon:"🏮",benchPropHint:"Lykta, läderremmar & bryne",animKey:"craft_items",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att fixa prylar...",workToast:"Sätter ihop & slipar prylar vid bänken",carryToast:"Bär de färdiga prylarna till hallkistan...",doneToast:"Prylar klara & undanställda!"}},Ox=["wood","electronics","textile","items"];function dp(i){return i==="wood"||i==="electronics"||i==="textile"||i==="items"}function za(i,t,e){var h;const n=e==null?void 0:e.tier,s=e==null?void 0:e.anchor,r=(e==null?void 0:e.baseId)??(s==null?void 0:s.baseId)??"bondgarden",o=(e==null?void 0:e.buildingId)??(s==null?void 0:s.buildingId)??((s==null?void 0:s.zone)==="yard"?"yard":"torp");if(n!==void 0&&((h=s==null?void 0:s.animOverrides)!=null&&h[n])){const d=s.animOverrides[n];if(t.has(d))return d}if(n!==void 0){const d=`${r}_${o}_${i}_t${n}`;if(t.has(d))return d}const a=`${o}_${i}`;if(t.has(a))return a;const c=e==null?void 0:e.craftCategory;if(i==="tinker"&&c){if(n!==void 0){const f=`${r}_${o}_craft_${c}_t${n}`;if(t.has(f))return f}const d=`${o}_craft_${c}`;if(t.has(d))return d;const u=`craft_${c}`;if(t.has(u))return u}return i==="chop"&&t.has("chop")?"chop":i==="tinker"&&t.has("craft_wood")?"craft_wood":i==="cook"&&t.has("cook")?"cook":i==="tinker"&&t.has("craft")?"craft":i==="radio"&&t.has("radio")?"radio":i==="eat"&&t.has("eat")?"eat":i==="rest"&&t.has("sleep")?"sleep":"idle"}function Ju(i){return i.faceTarget.x<i.standPos.x-.05}function kx(i){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,34,64,64,60);if(n.addColorStop(0,"rgba(255, 224, 158, 0.42)"),n.addColorStop(1,"rgba(255, 224, 158, 0)"),e.fillStyle=n,e.beginPath(),e.arc(64,64,60,0,Math.PI*2),e.fill(),e.fillStyle="#f6ecd6",e.strokeStyle="#4a321f",e.lineWidth=4.5,e.beginPath(),e.arc(64,58,39,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="rgba(168, 126, 76, 0.45)",e.lineWidth=2,e.beginPath(),e.arc(64,58,33,0,Math.PI*2),e.stroke(),e.lineCap="round",e.lineJoin="round",i==="chop")e.fillStyle="#c89b62",e.strokeStyle="#4a301a",e.lineWidth=3,e.beginPath(),e.roundRect(42,62,44,16,4),e.fill(),e.stroke(),e.fillStyle="#d96b27",e.beginPath(),e.arc(54,62,5,0,Math.PI*2),e.fill(),e.fillStyle="#5c8c42",e.beginPath(),e.arc(64,61,4.5,0,Math.PI*2),e.fill(),e.fillStyle="#cbd2d6",e.strokeStyle="#3b2818",e.beginPath(),e.moveTo(54,54),e.lineTo(79,40),e.lineTo(82,46),e.lineTo(58,59),e.closePath(),e.fill(),e.stroke();else if(i==="meal"){e.fillStyle="#b95c34",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.arc(64,58,20,0,Math.PI),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#e09b4a",e.beginPath(),e.ellipse(64,58,19,6,0,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=2.8;for(const r of[56,65,73])e.beginPath(),e.moveTo(r,48),e.quadraticCurveTo(r-3,41,r+2,35),e.stroke()}else if(i==="pot"||i==="warm"){e.fillStyle="#b96534",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.roundRect(44,56,40,22,7),e.fill(),e.stroke(),e.beginPath(),e.moveTo(41,56),e.lineTo(87,56),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=3;for(const r of[54,64,74])e.beginPath(),e.moveTo(r,49),e.quadraticCurveTo(r-4,42,r+2,35),e.stroke()}else if(i==="tools")e.strokeStyle="#5a3a22",e.lineWidth=5,e.beginPath(),e.moveTo(47,74),e.lineTo(75,46),e.stroke(),e.fillStyle="#6b6762",e.strokeStyle="#3b2818",e.lineWidth=3,e.save(),e.translate(73,48),e.rotate(Math.PI/4),e.beginPath(),e.roundRect(-13,-7,26,13,3),e.fill(),e.stroke(),e.restore(),e.strokeStyle="#c28d4b",e.lineWidth=3,e.beginPath(),e.arc(54,46,7,.3,Math.PI*1.6),e.stroke();else if(i==="radio"){e.fillStyle="#c97b2c",e.beginPath(),e.arc(64,66,6,0,Math.PI*2),e.fill(),e.strokeStyle="#8c521c",e.lineWidth=3.4;for(const r of[14,23,31])e.beginPath(),e.arc(64,66,r,-Math.PI*.78,-Math.PI*.22),e.stroke()}else i==="water"?(e.fillStyle="#5b96b8",e.strokeStyle="#2d4b5e",e.lineWidth=3.2,e.beginPath(),e.moveTo(64,34),e.bezierCurveTo(80,54,82,74,64,77),e.bezierCurveTo(46,74,48,54,64,34),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.65)",e.beginPath(),e.ellipse(58,58,3.5,6,-.3,0,Math.PI*2),e.fill()):i==="rest"&&(e.fillStyle="#73829e",e.strokeStyle="#364154",e.lineWidth=3,e.beginPath(),e.arc(60,58,17,.4,Math.PI*1.75),e.quadraticCurveTo(54,58,66,44),e.fill(),e.stroke(),e.fillStyle="#524030",e.font="bold 20px Georgia, serif",e.fillText("z",72,54));const s=new Zs(t);return s.colorSpace=tn,s.needsUpdate=!0,s}class zx{constructor(){ee(this,"fxGroup",new ne);ee(this,"anchors",new Map);ee(this,"iconSprites",new Map);ee(this,"iconTextures",new Map);ee(this,"particles",[]);ee(this,"radioRings",[]);ee(this,"sawdustGeo",new sr(.055,.025,.035));ee(this,"dropletGeo",new sn(.042,6,5));ee(this,"ringGeo",new Wo(.1,.145,22));ee(this,"fxTimers",{counter:0,workbench:0,radio:0,well:0});ee(this,"craftCategory","wood")}setCraftCategory(t){this.craftCategory=t}register(t){this.anchors.set(t.id,t);let e=this.iconTextures.get(t.icon);e||(e=kx(t.icon),this.iconTextures.set(t.icon,e));const n=new Oh({map:e,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),s=new dl(n);s.position.set(t.iconPos.x,t.iconPos.y,t.iconPos.z),s.scale.set(.68,.68,1),s.renderOrder=10,this.fxGroup.add(s),this.iconSprites.set(t.id,s)}get(t){return this.anchors.get(t)}all(){return[...this.anchors.values()]}isUnlocked(t,e){const n=this.anchors.get(t);return n?e[n.zone]>=n.minTier:!1}reserve(t,e){const n=this.anchors.get(t);return!n||n.occupantId&&n.occupantId!==e?!1:(this.releaseByOccupant(e),n.occupantId=e,!0)}releaseByOccupant(t){for(const e of this.anchors.values())e.occupantId===t&&(e.occupantId=null)}getAnchorOf(t){for(const e of this.anchors.values())if(e.occupantId===t)return e;return null}getActiveStationIds(){const t=new Set;for(const e of this.anchors.values())e.occupantId&&t.add(e.id);return t}pickNpcAnchor(t,e,n){const s=[];for(const r of n){const o=this.anchors.get(r);o&&(e[o.zone]<o.minTier||o.occupantId&&o.occupantId!==t||s.push(o))}return s.length===0?null:s[Math.floor(Math.random()*s.length)]}update(t,e,n){for(const c of this.anchors.values()){const h=this.iconSprites.get(c.id);if(!h)continue;const d=c.occupantId!==null&&n[c.zone]>=c.minTier,u=h.material,f=d?.94:0;u.opacity+=(f-u.opacity)*Math.min(1,t*7),h.visible=u.opacity>.02,h.visible&&(h.position.y=c.iconPos.y+Math.sin(e*3.1+c.iconPos.x)*.09)}const s=this.anchors.get("counter");if(s&&s.occupantId&&n[s.zone]>=s.minTier&&(this.fxTimers.counter+=t,this.fxTimers.counter>=.22)){this.fxTimers.counter=0;const c=[14709803,6066498,15913364];for(let h=0;h<2;h++){const d=new ke({color:c[Math.floor(Math.random()*c.length)],transparent:!0,opacity:.94}),u=new pt(this.sawdustGeo,d);u.position.set(s.faceTarget.x-.05+(Math.random()-.5)*.24,1.23,s.faceTarget.z+.06+(Math.random()-.5)*.16),this.fxGroup.add(u),this.particles.push({mesh:u,vel:new F((Math.random()-.5)*.9,.85+Math.random()*.55,(Math.random()-.5)*.6),age:0,maxAge:.55+Math.random()*.2,kind:"sawdust"})}}const r=this.anchors.get("workbench");if(r&&r.occupantId&&n[r.zone]>=r.minTier&&(this.fxTimers.workbench+=t,this.fxTimers.workbench>=.24)){this.fxTimers.workbench=0;for(let c=0;c<2;c++){const h=r.occupantId==="erik"?"wood":this.craftCategory,d={wood:[15056514,13211220],electronics:[16757575,16769162],textile:[14272419,11030591],items:[14212578,11569738]},u=new ke({color:d[h][c%2],transparent:!0,opacity:.92}),f=new pt(h==="electronics"?this.dropletGeo:this.sawdustGeo,u);h==="electronics"&&f.scale.setScalar(.55+Math.random()*.35),f.position.set(r.faceTarget.x+(Math.random()-.5)*.7,1.15,r.faceTarget.z+(Math.random()-.5)*.4),f.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.fxGroup.add(f),this.particles.push({mesh:f,vel:h==="electronics"?new F((Math.random()-.5)*1.4,1.3+Math.random()*.8,(Math.random()-.5)*1):new F((Math.random()-.5)*1.1,.9+Math.random()*.65,(Math.random()-.5)*.8),age:0,maxAge:h==="electronics"?.4+Math.random()*.2:.65+Math.random()*.25,kind:"sawdust"})}}const o=this.anchors.get("radio");if(o&&o.occupantId&&n[o.zone]>=o.minTier&&(this.fxTimers.radio+=t,this.fxTimers.radio>=.45)){this.fxTimers.radio=0;const c=new ke({color:16766586,transparent:!0,opacity:.85,side:On,depthWrite:!1}),h=new pt(this.ringGeo,c);h.position.set(o.faceTarget.x,1.55,o.faceTarget.z+.08),h.rotation.x=-.35,this.fxGroup.add(h),this.particles.push({mesh:h,vel:new F(0,.32,.05),age:0,maxAge:1.05,kind:"ring"})}const a=this.anchors.get("well");if(a&&a.occupantId&&n[a.zone]>=a.minTier&&(this.fxTimers.well+=t,this.fxTimers.well>=.28)){this.fxTimers.well=0;for(let c=0;c<2;c++){const h=new ke({color:10147051,transparent:!0,opacity:.88}),d=new pt(this.dropletGeo,h);d.position.set(a.faceTarget.x+(Math.random()-.5)*.45,1.15,a.faceTarget.z+(Math.random()-.5)*.45),this.fxGroup.add(d),this.particles.push({mesh:d,vel:new F((Math.random()-.5)*.8,1.15+Math.random()*.55,(Math.random()-.5)*.8),age:0,maxAge:.65,kind:"droplet"})}}for(let c=this.particles.length-1;c>=0;c--){const h=this.particles[c];if(h.age+=t,h.age>=h.maxAge){this.fxGroup.remove(h.mesh),h.mesh.material.dispose(),this.particles.splice(c,1);continue}const d=h.age/h.maxAge;h.mesh.position.addScaledVector(h.vel,t),h.kind==="sawdust"||h.kind==="droplet"||h.kind==="chop"?h.vel.y-=3.6*t:h.kind==="ring"&&h.mesh.scale.setScalar(1+d*2.8),h.mesh.material.opacity=Math.max(0,(1-d)*.9)}}}const Bx={kitchen:{minX:-5.55,maxX:-1.15,minZ:-3.05,maxZ:1.42},bedroom:{minX:.25,maxX:5.45,minZ:-3.05,maxZ:-1.28},workshop:{minX:.25,maxX:5.35,minZ:.92,maxZ:1.48}},Dr={minX:-.55,maxX:1.68,minZ:-.75,maxZ:.88},bo={minX:-6.65,maxX:-.5,minZ:-4.55,maxZ:-3.035},dc=-2.15,Hx=-2.55,Gx=-2.55,Vx={minX:-1.72,maxX:-.45,minZ:-4.55,maxZ:-2.2},Wx=-1.8,Xx={minX:-6.65,maxX:-5.12,minZ:-4.55,maxZ:-2.2},qx=-5.04,up={minX:-.5,maxX:6.65,minZ:-4.55,maxZ:-2.13},Yx=-2.1;function Zx(i){return i.x>-.5&&i.x<=6.65&&Ei(i,up)?{x:i.x,z:Yx}:i}function $x(i,t=!1){let{x:e,z:n}=i;return Ei({x:e,z:n},bo)?n=dc:!t&&e>=bo.minX&&e<=bo.maxX&&n>=bo.minZ&&n<Hx&&(n=Gx),Ei({x:e,z:n},Vx)&&(e=Wx,n=Math.max(n,dc)),Ei({x:e,z:n},Xx)&&(e=qx,n=Math.max(n,dc)),{x:e,z:n}}const fp=[{name:"workshop-north-wall-east",rect:{minX:3.05,maxX:6.65,minZ:-.95,maxZ:.78}},{name:"workshop-north-wall-west",rect:{minX:-.65,maxX:1.75,minZ:-.95,maxZ:.78}},{name:"kitchen-divider-south",rect:{minX:-1.02,maxX:.08,minZ:-.92,maxZ:2.35}},{name:"kitchen-divider-north",rect:{minX:-1.02,maxX:.08,minZ:-4.35,maxZ:-2.28}},{name:"ext-north-wall",rect:{minX:-6.65,maxX:6.65,minZ:-4.55,maxZ:-3.22}},{name:"ext-east-wall",rect:{minX:5.65,maxX:6.85,minZ:-4.35,maxZ:2.35}},{name:"ext-south-wall-west",rect:{minX:-6.95,maxX:2.25,minZ:1.65,maxZ:3.78}},{name:"ext-south-wall-east",rect:{minX:3.55,maxX:6.95,minZ:1.65,maxZ:3.78}}],ci={minX:-6.95,maxX:6.95,minZ:-4.65,maxZ:3.85},Kx={minX:-12,maxX:11.8,minZ:-7.5,maxZ:9},Jx=[{id:"kitchen-bedroom",a:"kitchen",b:"bedroom",pointA:{x:-1.25,z:-1.65},mid:{x:-.5,z:-1.65},pointB:{x:.32,z:-1.65}},{id:"bedroom-workshop",a:"bedroom",b:"workshop",pointA:{x:2.4,z:-1.32},mid:{x:2.4,z:-.6},pointB:{x:2.4,z:.96}},{id:"kitchen-yard",a:"kitchen",b:"yard",pointA:{x:-5.55,z:-.8},mid:{x:-6.5,z:-.8},pointB:{x:-7.5,z:-.8}},{id:"workshop-yard",a:"workshop",b:"yard",pointA:{x:2.9,z:1.45},mid:{x:2.9,z:2.2},pointB:{x:2.9,z:3.92}}];function Ei(i,t){return i.x>=t.minX&&i.x<=t.maxX&&i.z>=t.minZ&&i.z<=t.maxZ}function ju(i,t){return{x:Math.max(t.minX,Math.min(t.maxX,i.x)),z:Math.max(t.minZ,Math.min(t.maxZ,i.z))}}function bh(i,t,e){for(let n=1;n<16;n++){const s=n/16;if(Ei({x:i.x+(t.x-i.x)*s,z:i.z+(t.z-i.z)*s},e))return!0}return!1}function Xo(i){return i.x>=-6.5&&i.x<=-.5&&i.z>=-4.2&&i.z<=2.2?"kitchen":i.x>-.5&&i.x<=6.5&&i.z>=-4.2&&i.z<=-.6?"bedroom":i.x>-.5&&i.x<=6.5&&i.z>-.6&&i.z<=2.2?"workshop":"yard"}function Qu(i){for(const t of fp)if(Ei(i,t.rect))return t.name;return Ei(i,bo)?"kitchen-back-furniture":i.x>-.5&&i.x<=6.65&&Ei(i,up)?"bedroom-back-furniture":null}function ol(i,t=!1){let e=i.x,n=i.z;for(const s of fp){const r=s.rect;if(e>=r.minX&&e<=r.maxX&&n>=r.minZ&&n<=r.maxZ){const o=Math.abs(e-r.minX),a=Math.abs(r.maxX-e),c=Math.abs(n-r.minZ),h=Math.abs(r.maxZ-n),d=Math.min(o,a,c,h);d===h?n=r.maxZ+.04:d===c?n=r.minZ-.04:d===o?e=r.minX-.04:e=r.maxX+.04}}return Zx($x({x:e,z:n},t))}function tf(i,t=!1){const e=Xo(i);if(e!=="yard"){let s=ju(i,Bx[e]);if(e==="workshop"&&Ei(s,Dr)){const r=Math.abs(Dr.maxX-s.x);Math.abs(Dr.maxZ-s.z)<=r?s.z=Dr.maxZ+.06:s.x=Dr.maxX+.06}return s=ol(s,t),{point:s,region:e}}const n=ju(i,Kx);if(Ei(n,ci)){const s=Math.abs(n.x-ci.minX),r=Math.abs(ci.maxX-n.x),o=Math.abs(n.z-ci.minZ),a=Math.abs(ci.maxZ-n.z),c=Math.min(s,r,o,a);c===s?n.x=ci.minX-.1:c===r?n.x=ci.maxX+.1:c===o?n.z=ci.minZ-.1:n.z=ci.maxZ+.1}return{point:n,region:"yard"}}function jx(i,t){if(!bh(i,t,ci))return[t];const n=[i,...[{x:-7.5,z:-5.2},{x:7.5,z:-5.2},{x:-7.5,z:4.05},{x:7.5,z:4.05}],t],s=n.length,r=new Array(s).fill(1/0),o=new Array(s).fill(-1),a=new Array(s).fill(!1);r[0]=0;for(let d=0;d<s;d++){let u=-1;for(let f=0;f<s;f++)!a[f]&&(u===-1||r[f]<r[u])&&(u=f);if(u===-1||r[u]===1/0)break;a[u]=!0;for(let f=0;f<s;f++){if(a[f]||u===f||bh(n[u],n[f],ci))continue;const p=Math.hypot(n[u].x-n[f].x,n[u].z-n[f].z);r[u]+p<r[f]&&(r[f]=r[u]+p,o[f]=u)}}if(o[s-1]===-1)return[t];const c=[];let h=s-1;for(;h!==0&&h!==-1;)c.push(n[h]),h=o[h];return c.reverse()}function uc(i,t,e,n){if(n==="yard"){i.push(...jx(t,e));return}n==="workshop"&&bh(t,e,Dr)&&i.push({x:1.95,z:1.15}),i.push(e)}function ms(i,t,e=!1){const n=tf(i,e),s=tf(t,e),r=n.point,o=s.point;if(n.region===s.region){const p=[];return uc(p,r,o,n.region),p}const a=[{region:n.region,portals:[]}],c=new Set([n.region]);let h=null;for(;a.length>0;){const p=a.shift();for(const x of Jx){let S=null,v=!0;if(x.a===p.region?(S=x.b,v=!0):x.b===p.region&&(S=x.a,v=!1),!S||c.has(S))continue;const m=[...p.portals,{portal:x,forward:v}];if(S===s.region){h=m;break}c.add(S),a.push({region:S,portals:m})}if(h)break}if(!h)return[o];const d=[];let u=r,f=n.region;for(const p of h){const x=p.forward?p.portal.pointA:p.portal.pointB,S=p.forward?p.portal.pointB:p.portal.pointA;uc(d,u,x,f),d.push(p.portal.mid),d.push(S),u=S,f=p.forward?p.portal.b:p.portal.a}return uc(d,u,o,f),d}const al={kitchen:{1:{virke:4,ved:3},2:{virke:8,ved:6}},workshop:{1:{virke:5,ved:2},2:{virke:10,ved:4}},bedroom:{1:{virke:4,ved:3},2:{virke:8,ved:5}},yard:{1:{virke:5,ved:2,vatten:2},2:{virke:10,ved:5,vatten:4}}},$s=2,ef="solstorm_hd2d_state_v2";function xn(i){return Math.max(0,Math.min(100,Math.round(i)))}function Ba(){return{day:1,freeUpgrades:!0,tableMealServed:!1,mealsCookedTotal:0,craftedChairs:0,resources:{ved:10,ravaror:6,vatten:8,virke:6,maltider:2,radioSignal:0},zoneTiers:{kitchen:0,workshop:0,bedroom:0,yard:0},characters:{player:{id:"player",name:"Spelaren",role:"Överlevare · Bas 1",portraitUrl:"../assets/animations/life/player-idle-strip.webp",needs:{hunger:76,energi:84,varme:74,humor:78},skills:{matlagning:{level:1,xp:15,xpToNext:100},snickeri:{level:1,xp:10,xpToNext:100},overlevnad:{level:1,xp:20,xpToNext:100}},equipment:[{id:"knife",name:"Skärkniv",slot:"Verktyg",bonus:"+15% matlagning",icon:"🔪"},{id:"sweater",name:"Ylletröja",slot:"Kläder",bonus:"+12 värme",icon:"🧶"},{id:"pack",name:"Fältryggsäck",slot:"Bärsäck",bonus:"+4 bärkapacitet",icon:"🎒"}]},erik:{id:"erik",name:"Erik",role:"Gårdshjälp · Snickare",portraitUrl:"../assets/animations/life/erik-idle-strip.webp",needs:{hunger:56,energi:76,varme:70,humor:72},skills:{matlagning:{level:1,xp:5,xpToNext:100},snickeri:{level:2,xp:35,xpToNext:140},overlevnad:{level:1,xp:40,xpToNext:100}},equipment:[{id:"belt",name:"Snickarbälte",slot:"Verktyg",bonus:"+15% snickeri",icon:"🔨"},{id:"boots",name:"Gummistövlar",slot:"Skor",bonus:"Tålig på gården",icon:"🥾"}]}}}}class Qx{constructor(){ee(this,"state");ee(this,"listeners",new Set);this.state=this.load()}load(){var t,e;try{const n=window.localStorage.getItem(ef);if(!n)return Ba();const s=JSON.parse(n),r=Ba();return{day:typeof s.day=="number"?s.day:r.day,freeUpgrades:typeof s.freeUpgrades=="boolean"?s.freeUpgrades:!0,tableMealServed:typeof s.tableMealServed=="boolean"?s.tableMealServed:!1,mealsCookedTotal:typeof s.mealsCookedTotal=="number"?s.mealsCookedTotal:0,craftedChairs:typeof s.craftedChairs=="number"?Math.max(0,Math.min($s,Math.round(s.craftedChairs))):0,resources:{...r.resources,...s.resources||{}},zoneTiers:{...r.zoneTiers,...s.zoneTiers||{}},characters:{player:(t=s.characters)!=null&&t.player?{...r.characters.player,...s.characters.player}:r.characters.player,erik:(e=s.characters)!=null&&e.erik?{...r.characters.erik,...s.characters.erik}:r.characters.erik}}}catch{return Ba()}}save(){try{window.localStorage.setItem(ef,JSON.stringify(this.state))}catch{}for(const t of this.listeners)t()}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}get(){return this.state}reset(){this.state=Ba(),this.save()}setFreeUpgrades(t){this.state.freeUpgrades=t,this.save()}setTableMealServed(t){this.state.tableMealServed=t,this.save()}setZoneTier(t,e){this.state.zoneTiers[t]=e,this.save()}canAffordUpgrade(t,e){if(this.state.freeUpgrades||e===0)return!0;const n=al[t][e],s=this.state.resources;return s.virke>=n.virke&&s.ved>=n.ved&&s.vatten>=(n.vatten??0)}payUpgradeIfEnabled(t,e){if(this.state.freeUpgrades||e===0)return!0;if(!this.canAffordUpgrade(t,e))return!1;const n=al[t][e];return this.state.resources.virke-=n.virke,this.state.resources.ved-=n.ved,n.vatten&&(this.state.resources.vatten-=n.vatten),this.save(),!0}addXp(t,e,n){const s=this.state.characters[t].skills[e];s.xp+=n;let r=!1;for(;s.xp>=s.xpToNext;)s.xp-=s.xpToNext,s.level+=1,s.xpToNext=Math.round(s.xpToNext*1.38),r=!0;return r}completeMealCook(t){const e=this.state.resources;e.ravaror>0&&(e.ravaror-=1),e.vatten>0&&(e.vatten-=1),e.ved>0&&(e.ved-=1);const n=this.state.characters.player.skills.matlagning.level>=2?1:0,s=(t===0?1:t===1?2:3)+n;e.maltider+=s,this.state.mealsCookedTotal+=1,this.state.tableMealServed=!0;const r=this.state.characters.player.needs;r.varme=xn(r.varme+8),r.humor=xn(r.humor+6),r.energi=xn(r.energi-4);const o=this.addXp("player","matlagning",28);return this.save(),{yieldMeals:s,leveledUp:o}}eatTableMeal(t,e=!0){e&&this.state.resources.maltider>0&&(this.state.resources.maltider-=1),e&&(this.state.tableMealServed=!1);const n=this.state.characters[t].needs,s=n.hunger,r=n.humor;return n.hunger=xn(n.hunger+34),n.humor=xn(n.humor+18),n.energi=xn(n.energi+10),n.varme=xn(n.varme+8),this.save(),{hungerGain:n.hunger-s,humorGain:n.humor-r}}completeWellDraw(t,e){const n=e===2?4:e===1?3:2;this.state.resources.vatten+=n,this.state.characters[t].needs.energi=xn(this.state.characters[t].needs.energi-4);const s=this.addXp(t,"overlevnad",18);return this.save(),{waterGain:n,leveledUp:s}}completeWorkbenchCraft(t,e){const n=this.state.characters.player.equipment.some(c=>c.id==="toolbox"),s=(e===2?4:e===1?3:2)+(n?1:0);this.state.resources.virke+=s,this.state.characters[t].needs.energi=xn(this.state.characters[t].needs.energi-5);const r=this.addXp(t,"snickeri",24);let o=null;const a=this.state.characters.player.equipment;return e>=1&&!n&&(a.push({id:"toolbox",name:"Verktygslåda",slot:"Verktyg",bonus:"+1 Virke vid snickeri",icon:"🧰"}),o="Verktygslåda"),this.save(),{virkeGain:s,leveledUp:r,unlockedGear:o}}completeRadioScan(t){this.state.resources.radioSignal+=1,this.state.characters[t].needs.humor=xn(this.state.characters[t].needs.humor+10);const e=this.addXp(t,"overlevnad",25);return this.save(),{signals:this.state.resources.radioSignal,leveledUp:e}}completeBedRest(t,e){const n=this.state.characters[t].needs;n.energi=xn(n.energi+(e===2?32:e===1?24:18)),n.varme=xn(n.varme+(e===2?14:8)),n.humor=xn(n.humor+8),this.save()}advanceDay(t){this.state.day+=1;const e=this.state.resources,n=this.state.zoneTiers,s=Math.max(1,3-n.kitchen+(t?1:0));e.ved=Math.max(0,e.ved-s),e.vatten=Math.max(0,e.vatten-2),e.maltider>0&&(e.maltider-=1);const r=n.yard===2?4:n.yard===1?2:0,o=n.yard===2?2:1;e.ravaror+=r,e.ved+=o;for(const c of["player","erik"]){const h=this.state.characters[c].needs;h.hunger=xn(h.hunger-14),h.energi=xn(h.energi+10);const d=(n.kitchen+n.bedroom)*3-(t?12:4);h.varme=xn(h.varme+d),h.humor=xn(h.humor+(n.kitchen>=2?4:0)-(h.hunger<30?8:0))}this.save();const a=r>0?" · +"+r+" Råvaror från gården":"";return{summary:"Dag "+this.state.day+" · -"+s+" Ved, -2 Vatten"+a}}getCraftedChairs(){return this.state.craftedChairs}setCraftedChairs(t){const e=Math.max(0,Math.min($s,Math.round(t)));return this.state.craftedChairs=e,this.save(),e}completeChairCraft(t){const e=this.state.craftedChairs,n=Math.min($s,e+1);this.state.craftedChairs=n;const s=24,r=this.addXp(t,"snickeri",s),o=this.state.characters[t].needs;return o.humor=xn(o.humor+6),o.energi=xn(o.energi-3),this.save(),{craftedChairs:n,maxChairs:$s,xp:s,leveledUp:r}}getMilestones(){const t=this.state,e=t.zoneTiers,n=t.resources,s=["kitchen","workshop","bedroom","yard"].filter(a=>e[a]===2).length,r=[{id:"m1",title:"Laga första måltiden i köket",done:t.mealsCookedTotal>=1,progressText:Math.min(1,t.mealsCookedTotal)+"/1"},{id:"m2",title:"Uppgradera Köket till T1",done:e.kitchen>=1,progressText:e.kitchen>=1?"Klar":"Bas"},{id:"m3",title:"Samla förråd (10 Vatten & 8 Virke)",done:n.vatten>=10&&n.virke>=8,progressText:n.vatten+"/10 V · "+n.virke+"/8 Vi"},{id:"m4",title:"Lyssna på radion (1 signal)",done:n.radioSignal>=1,progressText:Math.min(1,n.radioSignal)+"/1"},{id:"m5",title:"Bygg ut hela Bondgården (alla 4 rum T2)",done:s===4,progressText:s+"/4 T2"}],o=r.filter(a=>a.done).length;return{milestones:r,readinessPct:Math.round(o/r.length*100)}}}const tM={matlagning:{name:"Matlagning",ico:"🍲"},snickeri:{name:"Snickeri",ico:"🪚"},overlevnad:{name:"Överlevnad",ico:"🧭"}},eM={kitchen:"Köket",workshop:"Verkstaden",bedroom:"Sovrum & Radio",yard:"Gården"};function Ha(i,t,e,n){return'<div class="need-row'+(e<35?" need-low":"")+'"><div class="need-head"><span>'+t+" "+i+"</span><strong>"+e+'%</strong></div><div class="bar-track"><div class="bar-fill '+n+'" style="width:'+e+'%"></div></div></div>'}function nM(i){const t=["matlagning","snickeri","overlevnad"].map(n=>{const s=i.skills[n],r=Math.min(100,Math.round(s.xp/Math.max(1,s.xpToNext)*100)),o=tM[n];return'<div class="skill-row"><div class="skill-head"><span>'+o.ico+" "+o.name+'</span><span class="lv-pill">Nivå '+s.level+" · "+s.xp+"/"+s.xpToNext+' XP</span></div><div class="bar-track xp-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></div>'}).join(""),e=i.equipment.map(n=>'<div class="gear-card"><span class="gear-ico">'+n.icon+'</span><div class="gear-meta"><strong>'+n.name+"</strong><span>"+n.slot+" · "+n.bonus+"</span></div></div>").join("");return'<div class="char-hero"><div class="char-portrait" style="background-image:url('+i.portraitUrl+')"></div><div class="char-intro"><h3>'+i.name+"</h3><p>"+i.role+'</p></div></div><section class="sheet-sec"><h4>Behov</h4><div class="needs-grid">'+Ha("Hunger","🍲",i.needs.hunger,"fill-hunger")+Ha("Energi","⚡",i.needs.energi,"fill-energy")+Ha("Värme","🔥",i.needs.varme,"fill-warmth")+Ha("Humör","☀",i.needs.humor,"fill-morale")+'</div></section><section class="sheet-sec"><h4>Färdigheter</h4>'+t+'</section><section class="sheet-sec"><h4>Utrustning</h4><div class="gear-grid">'+e+"</div></section>"}class iM{constructor(t,e){ee(this,"activeTab","player");ee(this,"isOpen",!1);ee(this,"resBarEl");ee(this,"dayBadgeEl");ee(this,"modalEl");ee(this,"bodyEl");ee(this,"tabBtns");var n,s;this.store=t,this.cb=e,this.resBarEl=document.getElementById("res-bar"),this.dayBadgeEl=document.getElementById("day-badge"),this.modalEl=document.getElementById("sheet-modal"),this.bodyEl=document.getElementById("sheet-body"),this.tabBtns=document.querySelectorAll(".sheet-tab"),(n=document.getElementById("btn-sheet"))==null||n.addEventListener("click",()=>this.open("player")),(s=document.getElementById("sheet-close"))==null||s.addEventListener("click",()=>this.close()),this.modalEl.addEventListener("click",r=>{r.target===this.modalEl&&this.close()}),this.tabBtns.forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.tab;o&&this.setTab(o)})}),this.store.subscribe(()=>this.render()),this.render()}open(t="player"){this.isOpen=!0,this.activeTab=t,this.modalEl.classList.remove("hidden"),this.render()}close(){this.isOpen=!1,this.modalEl.classList.add("hidden")}setTab(t){this.activeTab=t,this.render()}isDrawerOpen(){return this.isOpen}render(){var c,h,d;const t=this.store.get(),e=t.resources;this.dayBadgeEl.textContent="Dag "+t.day;const n=t.tableMealServed?'<span class="res-chip res-waiting" title="Mat står på bordet">🍽 På bordet</span>':"";if(this.resBarEl.innerHTML='<span class="res-chip" title="Ved">🪵 <b>'+e.ved+'</b><small>Ved</small></span><span class="res-chip" title="Råvaror">🥕 <b>'+e.ravaror+'</b><small>Råv</small></span><span class="res-chip" title="Vatten">💧 <b>'+e.vatten+'</b><small>Vat</small></span><span class="res-chip" title="Virke">🪚 <b>'+e.virke+'</b><small>Virke</small></span><span class="res-chip" title="Måltider">🍲 <b>'+e.maltider+"</b><small>Mat</small></span>"+n+'<button id="btn-next-day" class="next-day-btn" type="button">+1 Dag</button>',(c=document.getElementById("btn-next-day"))==null||c.addEventListener("click",()=>this.cb.onAdvanceDay()),!this.isOpen)return;if(this.tabBtns.forEach(u=>u.classList.toggle("active",u.dataset.tab===this.activeTab)),this.activeTab==="player"||this.activeTab==="erik"){this.bodyEl.innerHTML=nM(t.characters[this.activeTab]);return}const{milestones:s,readinessPct:r}=this.store.getMilestones(),o=s.map(u=>'<div class="ms-row'+(u.done?" ms-done":"")+'"><span class="ms-check">'+(u.done?"✓":"○")+'</span><span class="ms-title">'+u.title+'</span><span class="ms-prog">'+u.progressText+"</span></div>").join(""),a=["kitchen","workshop","bedroom","yard"].map(u=>{const f=t.zoneTiers[u],p=f===0?"Bas":"T"+f,x=al[u][1],S=al[u][2],v=f===2?"Fullt utbyggd (T2)":(()=>{const m=f===0?x:S,R=m.vatten?", "+m.vatten+" Vatten":"";return"Nästa (T"+(f+1)+"): "+m.virke+" Virke, "+m.ved+" Ved"+R})();return'<div class="cost-row"><div><strong>'+eM[u]+'</strong> <span class="tier-tag">'+p+'</span><div class="cost-sub">'+v+'</div></div><span class="free-badge">'+(t.freeUpgrades?"Gratis i testläge":"Kostnad aktiv")+"</span></div>"}).join("");this.bodyEl.innerHTML='<div class="base-banner"><div><strong>Bas 1: Bondgården</strong><span>1 / 9 baser · Radiosignaler: '+e.radioSignal+'</span></div><span class="free-badge big">'+(t.freeUpgrades?"Gratis i testläge":"Betalningsläge")+'</span></div><section class="sheet-sec"><div class="need-head"><span>Bas-beredskap</span><strong>'+r+'%</strong></div><div class="bar-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></section><section class="sheet-sec"><h4>Milstolpar</h4>'+o+'</section><section class="sheet-sec"><h4>Planerade uppgraderingskostnader</h4>'+a+'</section><div class="sheet-footer"><label class="free-toggle"><input id="chk-free-upg" type="checkbox" '+(t.freeUpgrades?"checked":"")+' /> Gratis uppgraderingar (testläge)</label><button id="btn-reset-save" class="reset-btn" type="button">Nollställ</button></div>',(h=document.getElementById("chk-free-upg"))==null||h.addEventListener("change",u=>{this.store.setFreeUpgrades(u.target.checked)}),(d=document.getElementById("btn-reset-save"))==null||d.addEventListener("click",()=>this.cb.onResetState())}}class sM{constructor(t,e){ee(this,"root");ee(this,"selected","wood");ee(this,"visible",!1);ee(this,"chairBtn");const n=document.createElement("div");n.id="craft-picker",n.className="craft-picker hidden",n.setAttribute("role","toolbar"),n.setAttribute("aria-label","Välj vad du vill tillverka");const s=document.createElement("span");s.className="craft-picker-title",s.textContent="Tillverka",n.appendChild(s);for(const o of Ox){const a=Nr[o],c=document.createElement("button");c.type="button",c.className="craft-cat-btn"+(o===this.selected?" active":""),c.dataset.craft=o,c.title=a.label+" · "+a.benchPropHint,c.setAttribute("aria-label",a.label),c.innerHTML='<span class="craft-cat-ico">'+a.icon+'</span><span class="craft-cat-lbl">'+a.shortLabel+"</span>",c.addEventListener("click",h=>{h.stopPropagation(),t(o)}),n.appendChild(c)}const r=document.createElement("button");r.type="button",r.id="craft-chair-btn",r.className="craft-cat-btn craft-chair-btn",r.dataset.action="craft-chair",r.title="Snickra en köksstol som placeras framför köksbordet (Gratis i testläge)",r.setAttribute("aria-label","Snickra stol"),r.innerHTML='<span class="craft-cat-ico">🪑</span><span class="craft-cat-lbl">Snickra stol</span><span class="craft-chair-badge">Gratis · 0/2</span>',r.addEventListener("click",o=>{o.stopPropagation(),e&&e()}),n.appendChild(r),this.chairBtn=r;for(const o of["pointerdown","pointerup","click"])n.addEventListener(o,a=>a.stopPropagation());document.getElementById("app").appendChild(n),this.root=n}setChairProgress(t,e,n=!1){const s=this.chairBtn.querySelector(".craft-chair-badge"),r=t>=e;s&&(s.textContent=r?t+"/"+e+" Klar":"Gratis · "+t+"/"+e),this.chairBtn.classList.toggle("done",r),this.chairBtn.classList.toggle("active",n&&!r)}setSelected(t){this.selected=t,this.root.querySelectorAll(".craft-cat-btn[data-craft]").forEach(e=>{const n=e.dataset.craft===t;e.classList.toggle("active",n),e.setAttribute("aria-pressed",n?"true":"false")})}getSelected(){return this.selected}setVisible(t){t!==this.visible&&(this.visible=t,this.root.classList.toggle("hidden",!t))}isVisible(){return this.visible}}const ws="../assets/animations/",Yi=document.getElementById("scene"),Zi=new Ex({canvas:Yi,antialias:!0,powerPreference:"high-performance"});Zi.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Zi.setSize(window.innerWidth,window.innerHeight);Zi.outputColorSpace=tn;Zi.toneMapping=pf;Zi.toneMappingExposure=1.06;Zi.shadowMap.enabled=!0;Zi.shadowMap.type=uf;const yn=new Xm,pp=new Kt("#d8cdb8"),rM=new Kt("#cfdbe3"),oM=new Kt("#121b2a");yn.background=pp.clone();yn.fog=new Fh("#d8cdb8",.014);const Wn=new Zn(34,window.innerWidth/window.innerHeight,.5,95),mp=new Fg(16774366,7037e3,.92);yn.add(mp);const Jn=new Bg(16770749,1.55);Jn.position.set(14,21,12);Jn.castShadow=!0;Jn.shadow.mapSize.set(1024,1024);Jn.shadow.camera.left=-18;Jn.shadow.camera.right=18;Jn.shadow.camera.top=16;Jn.shadow.camera.bottom=-16;Jn.shadow.camera.near=2;Jn.shadow.camera.far=52;Jn.shadow.bias=-8e-4;yn.add(Jn);const jr=new Ng,fl=Tx(),Ce=Fx(fl,jr);yn.add(Ce.root);const Ue=new zx;for(const i of Ce.anchors)Ue.register(i);yn.add(Ue.fxGroup);const nf=new Set(["idle","walk","sleep","chop","cook","carry","carry_slow","carry_box","place_box","eat","craft","radio","craft_wood","craft_electronics","craft_textile","craft_items"]),sf=new Set(["idle","walk","eat","craft"]),$t=new zo(jr,{idle:{url:ws+"life/player-idle-strip.webp",frames:6,fps:4.5},walk:{url:ws+"life/player-walk-strip.webp",frames:6,fps:8},chop:{url:"./sprites/player-chop-strip.webp",frames:4,fps:6.5},cook:{url:"./sprites/player-stove-strip.webp",frames:4,fps:4.8},carry:{url:"./sprites/player-carry-strip.webp",frames:4,fps:7.5},carry_slow:{url:"./sprites/player-carry-strip.webp",frames:4,fps:5.4},carry_box:{url:"./sprites/player-carry-box-strip.webp",frames:8,fps:6.5},place_box:{url:"./sprites/player-place-box-strip.webp",frames:6,fps:3.6,loop:!1},eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6},craft:{url:"./sprites/player-workshop-strip.webp",frames:4,fps:5.5},...Ax,radio:{url:"./sprites/player-radio-strip.webp",frames:4,fps:4.2},sleep:{url:"./sprites/player-sleep-strip.webp",frames:4,fps:1.6}},"idle",1.88,fl.contactShadow,.54);$t.group.position.set(-3.1,.28,-1.35);yn.add($t.group);const le=new zo(jr,{idle:{url:ws+"life/erik-idle-strip.webp",frames:6,fps:4.5},walk:{url:ws+"life/erik-walk-strip.webp",frames:6,fps:8},eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8},craft:{url:"./sprites/erik-workshop-strip.webp",frames:4,fps:5.5}},"idle",1.92,fl.contactShadow,.54);le.group.position.set(1.2,0,5.2);yn.add(le.group);const zi=new zo(jr,{idle:{url:ws+"life/cat-tabby-idle-strip.webp",frames:6,fps:3.5},walk:{url:ws+"life/cat-tabby-roam-strip.webp",frames:8,fps:8}},"idle",.86,fl.contactShadow,.28);zi.group.position.set(2.4,.28,-1.8);yn.add(zi.group);const gs=new np(jr,{...Cx,portraitUrl:ws+"life/player-idle-strip.webp"}),_s=new np(jr,{...Rx,portraitUrl:ws+"life/erik-idle-strip.webp"});yn.add(gs.group);yn.add(_s.group);function aM(){var s,r,o,a;const i=Si;if(gs.group.visible=i,_s.group.visible=i,(s=$t.setBodyVisible)==null||s.call($t,!i),(r=le.setBodyVisible)==null||r.call(le,!i),Ce.setSeatedBodiesHidden(i),!i)return;const t=Ce.getSeatedPositions(),e=t.player??{x:$t.group.position.x,z:$t.group.position.z},n=t.erik??{x:le.group.position.x,z:le.group.position.z};gs.placeAt(e.x,e.z,.28),_s.placeAt(n.x,n.z,.28),gs.setFacingLeft(((o=$t.getFlipX)==null?void 0:o.call($t))??!1),_s.setFacingLeft(((a=le.getFlipX)==null?void 0:a.call(le))??!1),gs.update(Wn),_s.update(Wn)}const Xi=new pt(new Wo(.18,.34,24),new ke({color:16770227,transparent:!0,opacity:0,side:On,depthWrite:!1}));Xi.rotation.x=-Math.PI/2;Xi.visible=!1;yn.add(Xi);let wo=99;function lM(i,t,e){Xi.position.set(i,t+.04,e),Xi.scale.setScalar(.5),Xi.visible=!0,wo=0}const $a=[],cM=new ui(.12,0);function gp(i){const t=[16768931,15906155,16774624,14187594];for(let e=0;e<16;e++){const n=new pt(cM,new ke({color:t[e%t.length],transparent:!0,opacity:.9})),s=e/16*Math.PI*2+Math.random()*.4,r=1.4+Math.random()*2.1;n.position.copy(i).add(new F((Math.random()-.5)*1.6,.2,(Math.random()-.5)*1.6)),yn.add(n),$a.push({mesh:n,vel:new F(Math.cos(s)*r,1.8+Math.random()*1.8,Math.sin(s)*r),life:0,maxLife:.65+Math.random()*.35})}}const pl=260,Ka=new Float32Array(pl*3),_p=new Float32Array(pl);for(let i=0;i<pl;i++)Ka[i*3]=(Math.random()-.5)*32,Ka[i*3+1]=Math.random()*14,Ka[i*3+2]=(Math.random()-.5)*28,_p[i]=1.1+Math.random()*1.3;const Kh=new hn;Kh.setAttribute("position",new Xn(Ka,3));const Jh=new mh(Kh,new il({color:16251903,size:.22,transparent:!0,opacity:.85,depthWrite:!1}));Jh.visible=!1;yn.add(Jh);let Xs=!1,ii=!1,Si=!1,fc=!1,Gn=0,pc=0;const qe=new Qx,Fr=qe.get(),De={kitchen:Fr.zoneTiers.kitchen,workshop:Fr.zoneTiers.workshop,bedroom:Fr.zoneTiers.bedroom,yard:Fr.zoneTiers.yard},wh=["Base","T1","T2"],hM={kitchen:"Kitchen",workshop:"Workshop",bedroom:"Bedroom & Radio",yard:"Yard"},mc=document.getElementById("toast"),vp=document.getElementById("hint"),Eo=document.getElementById("btn-action");let rf=0;function Ne(i){mc.textContent=i,mc.classList.add("show"),vp.classList.add("faded"),window.clearTimeout(rf),rf=window.setTimeout(()=>mc.classList.remove("show"),2e3)}function xp(){document.querySelectorAll(".upg-btn").forEach(i=>{const t=i.dataset.zone,e=De[t];Ce.setZoneTier(t,e),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=wh[e])})}const ml=new iM(qe,{onAdvanceDay:()=>{const{summary:i}=qe.advanceDay(ii);Ne(i)},onResetState:()=>{qe.reset();const i=qe.get();for(const t of["kitchen","workshop","bedroom","yard"])De[t]=i.zoneTiers[t];Bi=!1,bi=!1,Ce.setMealServed(!1),Qr(),xp(),Ne("Testdata nollställd (Dag 1)")}}),Ro=new sM(i=>{nd(i)},()=>{yp()});function Qr(i){const t=qe.getCraftedChairs();Ce.setCraftedChairs(t);const e=i!==void 0?i:rn==="craft_chair";Ro.setChairProgress(t,$s,e)}xp();Ce.setMealServed(Fr.tableMealServed);Qr(!1);document.querySelectorAll(".upg-btn").forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.zone,e=(De[t]+1)%3;if(!qe.payUpgradeIfEnabled(t,e)){Ne("För lite resurser (slå på Gratis i testläge i Bas-fliken)");return}De[t]=e,qe.setZoneTier(t,e),Ce.setZoneTier(t,e),At&&At.zone===t&&e<At.minTier&&(Ue.releaseByOccupant("player"),At=null,$t.setAnim("idle")),He&&He.zone===t&&e<He.minTier&&(He=null),de&&de.zone===t&&e<de.minTier&&(Ue.releaseByOccupant("erik"),de=null,le.setAnim("idle")),Ge&&Ge.zone===t&&e<Ge.minTier&&(Ge=null),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=wh[e]),gp(Ce.zoneCenters[t]),Ne(`${hM[t]} → ${wh[e]}`)})});const gc=document.getElementById("btn-night"),_c=document.getElementById("btn-snow"),vc=document.getElementById("btn-cam");gc.addEventListener("click",()=>{Xs=!Xs,gc.setAttribute("aria-pressed",String(Xs)),gc.innerHTML=Xs?'<span class="ico">☾</span><span class="lbl">Night</span>':'<span class="ico">☀</span><span class="lbl">Day</span>',Ne(Xs?"Night · Warm lanterns lit":"Swedish afternoon sun")});_c.addEventListener("click",()=>{ii=!ii,_c.setAttribute("aria-pressed",String(ii)),_c.innerHTML=ii?'<span class="ico">❄</span><span class="lbl">Winter</span>':'<span class="ico">❄</span><span class="lbl">Summer</span>',Ce.setSnow(ii),Jh.visible=ii,Ne(ii?"Winter snow settled":"Summer meadow restored")});vc.addEventListener("click",()=>{Si=!Si,vc.setAttribute("aria-pressed",String(Si)),vc.innerHTML=Si?'<span class="ico">◎</span><span class="lbl">Tactical</span>':'<span class="ico">⌂</span><span class="lbl">Base Cam</span>',Ce.tacticalGroup.visible=Si,Ne(Si?"Tactical Cam · Sight cone & cover":"Base Cam · 2.5D cutaway")});let Oi=[],He=null,At=null;const of=3.6;let Ln="none",qs=0,Bi=Fr.tableMealServed,bi=!1,Ks=0;const dM=2.8;let rn="none",Js=0,hi="wood",xc="wood",Mo=0;const ll=[{x:1.4,z:5.2},{x:-2.2,z:4.5},{x:6.2,z:4.6},{x:-4.2,z:4.2}],uM=["workbench","well","utekok"],fM=.72,pM=2.5;let ni=[],Ge=null,de=null,us=1.6,Br=0;function jh(i){((de==null?void 0:de.id)===i||(Ge==null?void 0:Ge.id)===i)&&(Ue.releaseByOccupant("erik"),de=null,Ge=null,Br=(Br+1)%ll.length,ni=ms({x:le.group.position.x,z:le.group.position.z},ll[Br]),us=2.6)}function Qh(i){return i==="table_seat_front_left"?qe.getCraftedChairs()>=1:i==="table_seat_front_right"?qe.getCraftedChairs()>=2:!0}function td(i,t){let e=null,n=1/0;for(const s of hp){if(!Qh(s))continue;const r=Ue.get(s);if(!r)continue;const o=t!=="player"&&((At==null?void 0:At.id)===s||(He==null?void 0:He.id)===s),a=t!=="erik"&&((de==null?void 0:de.id)===s||(Ge==null?void 0:Ge.id)===s);if(o||a)continue;const c=Math.hypot(i.x-r.standPos.x,i.z-r.standPos.z);c<n&&(n=c,e=r)}return e}function mM(){return Fn(de==null?void 0:de.id)||Fn(Ge==null?void 0:Ge.id)}function gM(){const i=td({x:le.group.position.x,z:le.group.position.z},"erik");i&&(Ue.releaseByOccupant("erik"),de=null,Ge=i,ni=ms({x:le.group.position.x,z:le.group.position.z},i.standPos))}function Mp(){if(qe.get().tableMealServed||Bi)return Ne("Mat står redan på bordet — ät upp den först!"),!1;const i=Ue.get("counter");return i?(Ln="chop",qs=0,Kn(i.standPos,i,!0),Ne("Går till bänken för att laga mat..."),!0):!1}function ed(i){hi=i,Ro.setSelected(i)}function nd(i){i&&dp(i)&&ed(i);const t=Ue.get("workbench");return t?De[t.zone]<t.minTier?(Kn(t.standPos,null),Ne(t.coldMessage),!1):(rn="craft",Js=0,Kn(t.standPos,t,!1,!0),Qr(),Ne(Nr[hi].startToast),!0):!1}function yp(){if(qe.getCraftedChairs()>=$s)return Ne("Köksbordet har redan 2 snickrade stolar framför bordet (2/2)"),!1;const i=Ue.get("workbench");return i?De[i.zone]<i.minTier?(Kn(i.standPos,null),Ne("Uppgradera Verkstad till T1 (gratis) för att snickra stolar"),!1):(ed("wood"),rn="craft_chair",Js=0,Kn(i.standPos,i,!1,!0),Qr(),Ne("Går till arbetsbänken för att snickra en köksstol (Gratis)..."),!0):!1}function id(){return Bi||qe.get().tableMealServed}function _M(i){if(!id())return!1;if(bi&&(!i||(At==null?void 0:At.id)===i||(He==null?void 0:He.id)===i))return!0;let t=null;if(i&&Fn(i)&&Qh(i)&&(t=Ue.get(i)??null),t||(t=td({x:$t.group.position.x,z:$t.group.position.z},"player")),!t){if(t=Ue.get("table_seat_left")??null,!t)return!1;jh(t.id)}return Kn(t.standPos,t),bi=!0,Ks=0,Ne("Sätter sig och äter varm gryta"),!0}function vM(){if(bi=!1,Ks=0,id()){const i=mM();qe.eatTableMeal("player",!i),i||(Bi=!1,Ce.setMealServed(!1)),Ne("Mätt & varm (+Hunger, +Energi)")}Ue.releaseByOccupant("player"),At=null,$t.setAnim("idle")}function Kn(i,t=null,e=!1,n=!1){bi=!1,Ks=0,e||(Ln="none",qs=0),n||(rn="none",Js=0),Ue.releaseByOccupant("player"),At=null,He=t,t&&jh(t.id);const s=(t==null?void 0:t.id)==="counter"||(t==null?void 0:t.id)==="stove";Oi=ms({x:$t.group.position.x,z:$t.group.position.z},i,s);const r=Xo(i)==="yard"?0:.28;lM(i.x,r,i.z),vp.classList.add("faded")}function sd(i){if(i==="counter"||i==="stove")return Mp();if(i==="workbench")return nd();if(Fn(i)&&!Qh(i))return Ne("Snickra en stol vid arbetsbänken först"),!1;if((i==="table_serve"||Fn(i))&&id())return _M(Fn(i)?i:void 0);const t=Ue.get(i);return t?De[t.zone]<t.minTier?(Kn(t.standPos,null),Ne(t.coldMessage),!1):(Kn(t.standPos,t),Ne(`Walking to ${t.label}`),!0):!1}let di=null;Eo.addEventListener("click",()=>{di&&sd(di.id)});const af=[{x:-3.2,z:-.7},{x:4.1,z:-1.7},{x:1.8,z:.8},{x:-1.4,z:3.9}];let Mc=[],yc=1.6,Sc=0;function lf(){const i=(At==null?void 0:At.id)??(He==null?void 0:He.id);return i==="counter"||i==="stove"}function bc(i,t,e,n,s=!1){if(t.length===0)return!1;const r=t[0],o=r.x-i.group.position.x,a=r.z-i.group.position.z,c=Math.hypot(o,a);Math.abs(o)>.04&&i.setFlipX(o<0),c<=e*n+.04?(i.group.position.x=r.x,i.group.position.z=r.z,t.shift()):(i.group.position.x+=o/c*e*n,i.group.position.z+=a/c*e*n);const h=ol({x:i.group.position.x,z:i.group.position.z},s);i.group.position.x=h.x,i.group.position.z=h.z;const d=Xo(h)==="yard"?0:.28;return i.group.position.y+=(d-i.group.position.y)*Math.min(1,n*12),t.length>0}const Vi=new F(0,.4,.3);let Zr=window.innerWidth<520?1.38:.96;function Eh(){Vi.x=Math.max(-7.5,Math.min(7.5,Vi.x)),Vi.z=Math.max(-5,Math.min(6.5,Vi.z)),Zr=Math.max(.68,Math.min(1.9,Zr))}function Sp(i){pc+=((Si?1:0)-pc)*Math.min(1,i*5.5);const e=new F(0,14.5,16.5),n=new F(0,22,6.2),s=e.lerp(n,pc).multiplyScalar(Zr);Wn.position.copy(Vi).add(s),Wn.lookAt(Vi.x,.2,Vi.z)}const wc=new Gg,Ec=new ct,gi=new Map;let Qs=null,js=null,Bo=!1,Hr=0;function xM(i,t){const e=Yi.getBoundingClientRect();Ec.x=(i-e.left)/e.width*2-1,Ec.y=-((t-e.top)/e.height)*2+1,wc.setFromCamera(Ec,Wn);const n=[];for(const o of Ue.all())for(const a of o.hitMeshes){let c=!0,h=a;for(;h;){if(!h.visible){c=!1;break}h=h.parent}c&&n.push(a)}const s=wc.intersectObjects(n,!1);if(s.length>0){const o=s[0].object.userData.station;if(Ue.get(o)){sd(o);return}}const r=wc.intersectObjects(Ce.walkableMeshes,!1);if(r.length>0){const o=r[0].point;Kn({x:o.x,z:o.z},null)}}Yi.addEventListener("pointerdown",i=>{if(!ml.isDrawerOpen()){if(Yi.setPointerCapture(i.pointerId),gi.set(i.pointerId,{x:i.clientX,y:i.clientY}),gi.size===1)Qs={x:i.clientX,y:i.clientY},js={x:i.clientX,y:i.clientY},Bo=!1;else if(gi.size===2){const t=[...gi.values()];Hr=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y),Bo=!0}}});Yi.addEventListener("pointermove",i=>{if(gi.has(i.pointerId)){if(gi.set(i.pointerId,{x:i.clientX,y:i.clientY}),gi.size===2){const t=[...gi.values()],e=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y);Hr>0&&(Zr*=Hr/Math.max(10,e),Eh()),Hr=e;return}if(Qs&&js){if(Math.hypot(i.clientX-Qs.x,i.clientY-Qs.y)>9&&(Bo=!0),Bo){const e=i.clientX-js.x,n=i.clientY-js.y,s=.024*Zr;Vi.x-=e*s,Vi.z-=n*s,Eh()}js={x:i.clientX,y:i.clientY}}}});Yi.addEventListener("pointerup",i=>{gi.delete(i.pointerId),gi.size===0&&(!Bo&&Qs&&xM(i.clientX,i.clientY),Qs=null,js=null,Hr=0)});Yi.addEventListener("pointercancel",i=>{gi.delete(i.pointerId),Qs=null,js=null,Hr=0});Yi.addEventListener("wheel",i=>{i.preventDefault(),Zr*=i.deltaY>0?1.07:.93,Eh()},{passive:!1});window.addEventListener("resize",()=>{Wn.aspect=window.innerWidth/window.innerHeight,Wn.updateProjectionMatrix(),Zi.setSize(window.innerWidth,window.innerHeight)});const MM={0:new Kt(11708828),1:new Kt(14143166),2:new Kt(15590095)},yM={0:new Kt(4871531),1:new Kt(6581373),2:new Kt(8156786)},SM=new Kt(16578282),bM=new Kt(14542576),wM=new Kt(6190745),EM=new Kt(16754773),TM=new Kt(16743994),Tc=new Kt,cf=new Kt;function bp(i,t,e){const n=Xo({x:i,z:t});if(n==="yard")Tc.copy(ii?bM:SM).lerp(wM,Gn);else{const o=De[n];Tc.copy(MM[o]).lerp(yM[o],Gn)}let s=0,r=!1;for(const o of Ce.warmLights){if(o.light.intensity<=.05||o.light.parent&&!o.light.parent.visible||o.zone==="yard"!==(n==="yard"))continue;const c=i-o.light.position.x,h=t-o.light.position.z,d=c*c+h*h,u=Math.max(3.2,o.light.distance*.85);if(d<u*u){const f=Math.sqrt(d),x=Math.pow(1-f/u,1.5)*Math.min(1,o.light.intensity/3);o.zone==="kitchen"&&De.kitchen===0&&x>s&&(r=!0),s=Math.min(.78,s+x*(.42+Gn*.36))}}if(e.copy(Tc),s>.01){const o=r?TM:EM;e.lerp(o,s*.55),e.r=Math.min(1.08,e.r+s*.22),e.g=Math.min(1.02,e.g+s*.13),e.b=Math.min(.96,e.b+s*.04)}return n==="yard"?fs.lerp(.78,.42,Gn):fs.lerp(.72,.48,Gn)}function AM(i,t){return bp(i.x,i.z,t)}function Ac(i,t){const e=bp(i.group.position.x,i.group.position.z,cf);i.setLighting(cf,e,t)}let hf=performance.now(),ks=0;const Cc=new Kt;function wp(i){var B,N;requestAnimationFrame(wp);const t=Math.min(.05,(i-hf)/1e3);hf=i,ks+=t,Sp(t),Gn+=((Xs?1:0)-Gn)*Math.min(1,t*3.8);const n=ii?rM:pp;Cc.copy(n).lerp(oM,Gn),yn.background.copy(Cc),yn.fog.color.copy(Cc),Jn.intensity=fs.lerp(ii?1.45:1.55,.14,Gn),Jn.color.setRGB(fs.lerp(1,.48,Gn),fs.lerp(.9,.58,Gn),fs.lerp(.75,.85,Gn)),mp.intensity=fs.lerp(.92,.21,Gn),Ce.setNight(Gn);const s=Ue.getActiveStationIds();Ce.setActiveStations(s);const r=s.has("stove"),o=s.has("workbench"),a=s.has("utekok");for(const A of Ce.warmLights){const T=(!A.light.parent||A.light.parent.visible)&&De[A.zone]>=A.minTier,w=1+Math.sin(ks*7.5+A.light.position.x*2)*A.flicker*.25+Math.sin(ks*13.2)*A.flicker*.12,z=A.zone==="kitchen"?De.kitchen===0?.48:De.kitchen===1?.54:.6:A.zone==="workshop"&&o?.55:.18,et=fs.lerp(z,1.35,Gn);let tt=1;A.zone==="kitchen"&&r&&(tt=De.kitchen===0?1.48:1.25),A.zone==="workshop"&&o&&(tt=1.38),A.zone==="yard"&&a&&A.light.position.x<-5&&(tt=1.32),A.light.intensity=T?A.baseIntensity*et*w*tt:0}const c=rn==="carry_store";if(bc($t,Oi,c?of*fM:of,t,lf()))$t.setAnim(c?"carry_box":Ln==="carry_serve"?"carry":"walk");else if(He)if(De[He.zone]>=He.minTier)if(jh(He.id),Ue.reserve(He.id,"player"),At=He,He=null,$t.setFlipX(Ju(At)),$t.setAnim(za(At.verb,nf,{tier:De[At.zone],anchor:At,craftCategory:hi})),Ne(At.id==="workbench"?rn==="craft_chair"?"Snickrar en ny köksstol vid arbetsbänken...":Nr[hi].workToast:At.activeToast(De[At.zone])),Ln==="chop"&&At.id==="counter")qs=3.4;else if(Ln==="cook"&&At.id==="stove")qs=3.8;else if(bi&&Fn(At.id))Ks=dM,$t.setAnim("eat");else if(Ln==="carry_serve"&&At.id==="table_serve"){const A=qe.completeMealCook(De.kitchen);Bi=!0,Ce.setMealServed(!0);const I=A.leveledUp?" · Matlagning NIVA UPP!":"";Ne(`Mat serverad! +${A.yieldMeals} Måltid (+28 XP)${I}`),gM(),Ln="served_pause",qs=1.1}else if((rn==="craft"||rn==="craft_chair")&&At.id==="workbench")Js=rn==="craft_chair"?3.2:3.6;else if(rn==="carry_store"&&At.id==="hall_storage"){const A=qe.completeWorkbenchCraft("player",De.workshop);Ce.setCraftStored(!1),$t.setAnim("place_box");const I=A.unlockedGear?` · Ny: ${A.unlockedGear}!`:"";Ne(`${Nr[hi].doneToast} +${A.virkeGain} Virke (+${Nr[hi].xp} XP)${I}`),rn="stored_pause",Js=pM}else(At.id==="well"||At.id==="radio"||At.id==="bed"||At.id==="utekok")&&(Mo=2.8);else Ne(He.coldMessage),He=null,At=null,Ln="none",$t.setAnim("idle");else if(At)if(De[At.zone]>=At.minTier){if(rn==="stored_pause"&&At.id==="hall_storage"?$t.setAnim("place_box"):$t.setAnim(bi&&Fn(At.id)?"eat":za(At.verb,nf,{tier:De[At.zone],anchor:At,craftCategory:hi})),bi&&Fn(At.id)&&(Ks-=t,Ks<=0&&vM()),Mo>0&&(Mo-=t,Mo<=0&&At)){const A=At.id;if(A==="workbench"){const I=qe.completeWorkbenchCraft("player",De.workshop),T=I.unlockedGear?` · Ny: ${I.unlockedGear}!`:"";Ne(`+${I.virkeGain} Virke (+24 Snickeri XP)${T}`)}else if(A==="well"){const I=qe.completeWellDraw("player",De.yard);Ne(`+${I.waterGain} Vatten (+18 Överlevnad XP)`)}else if(A==="radio"){const I=qe.completeRadioScan("player");Ne(`Radiosignal #${I.signals} mottagen! (+25 Överlevnad XP)`)}else if(A==="bed")qe.completeBedRest("player",De.bedroom),Ne("Utvilad! +Energi & +Värme");else if(A==="utekok"){const I=qe.completeMealCook(De.yard);Ne(`Utekök klart! +${I.yieldMeals} Måltider (+28 XP)`)}Mo=4.2}if(Ln!=="none"&&(qs-=t,qs<=0))if(Ln==="chop"){const A=Ue.get("stove");A&&(Ln="cook",Kn(A.standPos,A,!0))}else if(Ln==="cook"){const A=Ue.get("table_serve");A&&(Ln="carry_serve",Kn(A.standPos,A,!0),Ne("Carrying hot stew to the kitchen table..."))}else Ln==="served_pause"&&(Ue.releaseByOccupant("player"),At=null,Ln="none",$t.setAnim("idle"));if(rn!=="none"&&(Js-=t,Js<=0))if(rn==="craft"){const A=Ue.get("hall_storage");A&&(rn="carry_store",Kn(A.standPos,A,!1,!0),Ne(Nr[hi].carryToast))}else if(rn==="craft_chair"){const A=qe.completeChairCraft("player");rn="none",Ue.releaseByOccupant("player"),At=null,$t.setAnim("idle"),Qr();const I=A.craftedChairs===1?"table_seat_front_left":"table_seat_front_right",T=Ce.getSeatSurface(I);T&&gp(new F(T.seatCenter.x,T.seatTopY+.35,T.seatCenter.z));const w=A.leveledUp?" · Snickeri NIVÅ UPP!":"";Ne("Ny köksstol placerad framför bordet! ("+A.craftedChairs+"/"+A.maxChairs+" · +"+A.xp+" XP)"+w)}else rn==="stored_pause"&&(Ce.setCraftStored(!0),Ue.releaseByOccupant("player"),At=null,rn="none",$t.setAnim("idle"))}else Ue.releaseByOccupant("player"),At=null,Ln="none",$t.setAnim("idle");else $t.setAnim("idle");{const A=Ue.get("workbench"),I=!!A&&De[A.zone]>=A.minTier,T=(At==null?void 0:At.id)==="workbench"||(He==null?void 0:He.id)==="workbench",w=(de==null?void 0:de.id)==="workbench",z=(di==null?void 0:di.id)==="workbench",et=rn==="craft"||rn==="craft_chair",tt=I&&!ml.isDrawerOpen()&&(z||T||et);Ro.setVisible(tt),Ro.setChairProgress(qe.getCraftedChairs(),$s,rn==="craft_chair");const ht=T||et?hi:w?xc:hi,ft=(At==null?void 0:At.id)==="workbench"||(de==null?void 0:de.id)==="workbench";Ce.setCraftCategoryProps(ht,I&&ft),Ce.setWorkbenchCrafting(I&&ft),Ue.setCraftCategory(ht)}let d=null,u=2.45;for(const A of Ue.all()){if(Fn(A.id)||A.id==="table_serve"||De[A.zone]<A.minTier)continue;const I=Math.hypot($t.group.position.x-A.standPos.x,$t.group.position.z-A.standPos.z);I<u&&(u=I,d=A)}if(di=d,di&&!At?((di.id==="counter"||di.id==="stove")&&(qe.get().tableMealServed||Bi)?Eo.textContent="Mat står på bordet":Eo.textContent=di.actionLabel(De[di.zone]),Eo.classList.remove("hidden")):Eo.classList.add("hidden"),ni.length>0){const A=Fn(Ge==null?void 0:Ge.id)?2.85:1.85;bc(le,ni,A,t),le.setAnim("walk")}else if(Ge)if(Fn(Ge.id)&&((At==null?void 0:At.id)===Ge.id||(He==null?void 0:He.id)===Ge.id)){const A=td({x:le.group.position.x,z:le.group.position.z},"erik");A?(Ge=A,ni=ms({x:le.group.position.x,z:le.group.position.z},A.standPos)):(Ge=null,us=1.5)}else De[Ge.zone]>=Ge.minTier&&Ue.reserve(Ge.id,"erik")?(de=Ge,Ge=null,le.setFlipX(Ju(de)),le.setAnim(za(de.verb,sf,{tier:De[de.zone],anchor:de,craftCategory:xc})),Fn(de.id)?(us=9.5,Ne("Erik sat down to enjoy the warm stew!")):us=5.5+Math.random()*2.5):(Ge=null,us=1.2);else if(le.setAnim(de?za(de.verb,sf,{tier:De[de.zone],anchor:de,craftCategory:xc}):"idle"),us-=t,us<=0){if(de){if(Fn(de.id)&&(Bi||qe.get().tableMealServed)){const I=bi||Fn(At==null?void 0:At.id)||Fn(He==null?void 0:He.id),T=qe.eatTableMeal("erik",!I);I||(Bi=!1,Ce.setMealServed(!1)),Ne(`Erik åt upp grytan! +${T.hungerGain} Hunger, +${T.humorGain} Humör`)}else if(de.id==="workbench"){const I=qe.completeWorkbenchCraft("erik",De.workshop);Ne(`Erik snickrade: +${I.virkeGain} Virke`)}else if(de.id==="well"){const I=qe.completeWellDraw("erik",De.yard);Ne(`Erik hämtade vatten: +${I.waterGain} Vatten`)}Ue.releaseByOccupant("erik"),de=null}const A=Math.random()<.72?Ue.pickNpcAnchor("erik",De,uM):null;A?(Ge=A,ni=ms({x:le.group.position.x,z:le.group.position.z},A.standPos)):(Br=(Br+1)%ll.length,ni=ms({x:le.group.position.x,z:le.group.position.z},ll[Br]),us=3+Math.random()*2.2)}rn==="stored_pause"&&(At==null?void 0:At.id)==="hall_storage"?($t.setAnim("place_box"),$t.setPlaybackRate(1),$t.getFrame()>=3&&Ce.setCraftStored(!0)):$t.setPlaybackRate(1),Ce.setStationOccupied("workbench",null);let f=!1,p=!1;for(const A of hp){const I=(At==null?void 0:At.id)===A&&Oi.length===0?{occupant:"player",variant:"eat"}:(de==null?void 0:de.id)===A&&ni.length===0?{occupant:"erik",variant:"eat"}:null;Ce.setStationOccupied(A,I),(I==null?void 0:I.occupant)==="player"&&(f=!0),(I==null?void 0:I.occupant)==="erik"&&(p=!0)}$t.group.visible=!f,le.group.visible=!p;const x=Oi.length===0&&At?Ce.getWorktopSurface(At.id):null,S=ni.length===0&&de?Ce.getWorktopSurface(de.id):null,v=(At==null?void 0:At.id)==="workbench"&&Oi.length===0,m=(de==null?void 0:de.id)==="workbench"&&ni.length===0,R=rn==="stored_pause"&&(At==null?void 0:At.id)==="hall_storage"&&Oi.length===0,P=((At==null?void 0:At.id)==="counter"||(At==null?void 0:At.id)==="stove")&&Oi.length===0;$u($t,v||R||P),$u(le,m),x&&(v||R||(At==null?void 0:At.id)==="counter"||(At==null?void 0:At.id)==="stove")&&($t.group.position.x=x.standPos.x,$t.group.position.z=x.standPos.z,$t.setFlipX(x.facingFlipX)),S&&m&&(le.group.position.x=S.standPos.x,le.group.position.z=S.standPos.z,le.setFlipX(S.facingFlipX));{const A=$t.group.position,I=le.group.position,T=I.x-A.x,w=I.z-A.z,z=Math.hypot(T,w);if(z>.001&&z<.72&&Oi.length===0&&ni.length===0){const ht=(.72-z)*.5,ft=T/z,dt=w/z;de?At||(A.x-=ft*ht,A.z-=dt*ht):(I.x+=ft*ht,I.z+=dt*ht)}const et=ol({x:A.x,z:A.z},lf());A.x=et.x,A.z=et.z;const tt=ol({x:I.x,z:I.z});I.x=tt.x,I.z=tt.z}if(!f&&Oi.length===0&&(At==null?void 0:At.id)==="bed"?($t.setAnim("sleep"),Ce.applyBedRest($t,!0),fc=!0):fc&&(Ce.applyBedRest($t,!1),fc=!1,$t.group.position.y=Xo({x:$t.group.position.x,z:$t.group.position.z})==="yard"?0:.28,$t.getAnim()==="sleep"&&$t.setAnim("idle")),Mc.length>0?(bc(zi,Mc,1.45,t),zi.setAnim("walk")):(zi.setAnim("idle"),yc-=t,yc<=0&&(Sc=(Sc+1)%af.length,Mc=ms({x:zi.group.position.x,z:zi.group.position.z},af[Sc]),yc=2.8+Math.random()*3)),Ac($t,t),Ac(le,t),Ac(zi,t),$t.update(t,Wn),le.update(t,Wn),zi.update(t,Wn),Ce.updateStationStates(t,Wn,AM),Ce.updateProps(ks,Wn),Ue.update(t,ks,De),window.__hd2dState={playerAnim:$t.getAnim(),playerFrame:$t.getFrame(),playerPos:{x:+$t.group.position.x.toFixed(2),z:+$t.group.position.z.toFixed(2)},playerWallViolation:Qu({x:$t.group.position.x,z:$t.group.position.z}),erikPos:{x:+le.group.position.x.toFixed(2),z:+le.group.position.z.toFixed(2)},erikWallViolation:Qu({x:le.group.position.x,z:le.group.position.z}),zoneTiers:{...De},isNight:Xs,workingStation:(At==null?void 0:At.id)??null,erikStation:(de==null?void 0:de.id)??null,erikAnim:le.getAnim(),mealStep:Ln,mealServed:Bi,playerEatingMeal:bi,playerEatTimer:+Ks.toFixed(2),workshopStep:rn,craftCategory:hi,craftedChairs:qe.getCraftedChairs(),craftPickerVisible:Ro.isVisible(),activeStations:[...s],stationStates:Ce.getStationStates(),playerVisible:$t.group.visible,erikVisible:le.group.visible,isTactical:Si,playerIconVisible:gs.group.visible,erikIconVisible:_s.group.visible,playerBodyVisible:$t.group.visible&&(((B=$t.isBodyVisible)==null?void 0:B.call($t))??!0),erikBodyVisible:le.group.visible&&(((N=le.isBodyVisible)==null?void 0:N.call(le))??!0),playerIconPos:{x:+gs.group.position.x.toFixed(2),z:+gs.group.position.z.toFixed(2)},erikIconPos:{x:+_s.group.position.x.toFixed(2),z:+_s.group.position.z.toFixed(2)},surfaces:Ce.getSurfacesSummary()},Si&&(Ce.sightConePivot.rotation.y=Math.PI*.85+Math.sin(ks*.75)*.52),wo<.55){wo+=t;const A=wo/.55;Xi.scale.setScalar(.6+A*1.45),Xi.material.opacity=(1-A)*.85,wo>=.55&&(Xi.visible=!1)}for(let A=$a.length-1;A>=0;A--){const I=$a[A];if(I.life+=t,I.life>=I.maxLife){yn.remove(I.mesh),I.mesh.material.dispose(),$a.splice(A,1);continue}I.vel.y-=4.2*t,I.mesh.position.addScaledVector(I.vel,t);const T=I.life/I.maxLife;I.mesh.scale.setScalar(1-T*.7),I.mesh.material.opacity=(1-T)*.9}if(ii){const A=Kh.attributes.position;for(let I=0;I<pl;I++){let T=A.getY(I)-_p[I]*t,w=A.getX(I)+Math.sin(ks*1.2+I)*.35*t;T<.1&&(T=13.5,w=(Math.random()-.5)*32),A.setXY(I,w,T)}A.needsUpdate=!0}aM(),Zi.render(yn,Wn)}window.__hd2dScene=yn;window.__hd2dGoToStation=i=>sd(i);window.__hd2dStartMealFlow=()=>Mp();window.__hd2dProject=(i,t,e)=>{const n=new F(i,t,e).project(Wn),s=Yi.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}};window.__hd2dStartWorkshopFlow=i=>nd(i);window.__hd2dStartChairCraftFlow=()=>yp();window.__hd2dSetCraftedChairs=i=>{const t=qe.setCraftedChairs(i);return Qr(),t};window.__hd2dSetCraftCategory=i=>dp(i)?(ed(i),!0):!1;window.__hd2dWalkPlayerTo=(i,t)=>Kn({x:i,z:t},null);window.__hd2dGameState=()=>qe.get();window.__hd2dOpenSheet=i=>ml.open(i);window.__hd2dCloseSheet=()=>ml.close();window.__hd2dAssignErik=i=>{const t=Ue.get(i);return!t||De[t.zone]<t.minTier?!1:(Ue.releaseByOccupant("erik"),de=null,Ge=t,ni=ms({x:le.group.position.x,z:le.group.position.z},t.standPos),!0)};Sp(1);requestAnimationFrame(wp);
