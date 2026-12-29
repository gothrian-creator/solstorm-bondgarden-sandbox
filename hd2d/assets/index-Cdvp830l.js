var Fh=Object.defineProperty;var Nh=(i,e,t)=>e in i?Fh(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Ue=(i,e,t)=>Nh(i,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nc="175",Bh=0,Nc=1,zh=2,_u=1,xu=2,jn=3,Ci=0,sn=1,ln=2,wi=0,Ir=1,Bc=2,zc=3,Oc=4,Oh=5,Wi=100,Hh=101,Gh=102,Vh=103,Wh=104,Xh=200,Zh=201,Yh=202,qh=203,tl=204,nl=205,$h=206,Kh=207,jh=208,Jh=209,Qh=210,ef=211,tf=212,nf=213,rf=214,il=0,rl=1,sl=2,Or=3,al=4,ol=5,ll=6,cl=7,vu=0,sf=1,af=2,Ai=0,of=1,lf=2,cf=3,Su=4,df=5,uf=6,hf=7,yu=300,Hr=301,Gr=302,dl=303,ul=304,Fa=306,ms=1e3,kn=1001,hl=1002,zn=1003,ff=1004,ks=1005,cn=1006,Ka=1007,$i=1008,li=1009,Mu=1010,bu=1011,gs=1012,ic=1013,rr=1014,ti=1015,ws=1016,rc=1017,sc=1018,_s=1020,Eu=35902,Tu=1021,wu=1022,Fn=1023,Au=1024,Ru=1025,xs=1026,vs=1027,Cu=1028,ac=1029,Pu=1030,oc=1031,lc=1033,_a=33776,xa=33777,va=33778,Sa=33779,fl=35840,pl=35841,ml=35842,gl=35843,_l=36196,xl=37492,vl=37496,Sl=37808,yl=37809,Ml=37810,bl=37811,El=37812,Tl=37813,wl=37814,Al=37815,Rl=37816,Cl=37817,Pl=37818,Ll=37819,Dl=37820,Il=37821,ya=36492,Ul=36494,kl=36495,Lu=36283,Fl=36284,Nl=36285,Bl=36286,pf=3200,mf=3201,Du=0,gf=1,yi="",Ft="srgb",Vr="srgb-linear",Ra="linear",bt="srgb",cr=7680,Hc=519,_f=512,xf=513,vf=514,Iu=515,Sf=516,yf=517,Mf=518,bf=519,zl=35044,Gc="300 es",ni=2e3,Ca=2001;class Yr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const r=n[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const $t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Vc=1234567;const Ur=Math.PI/180,Ss=180/Math.PI;function ri(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return($t[i&255]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[e&255]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[t&63|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[n&255]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function cc(i,e){return(i%e+e)%e}function Ef(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Tf(i,e,t){return i!==e?(t-i)/(e-i):0}function fs(i,e,t){return(1-t)*i+t*e}function wf(i,e,t,n){return fs(i,e,1-Math.exp(-t*n))}function Af(i,e=1){return e-Math.abs(cc(i,e*2)-e)}function Rf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Cf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Pf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Lf(i,e){return i+Math.random()*(e-i)}function Df(i){return i*(.5-Math.random())}function If(i){i!==void 0&&(Vc=i);let e=Vc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Uf(i){return i*Ur}function kf(i){return i*Ss}function Ff(i){return(i&i-1)===0&&i!==0}function Nf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zf(i,e,t,n,r){const s=Math.cos,o=Math.sin,l=s(t/2),c=o(t/2),d=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),f=o((e-n)/2),m=s((n-e)/2),x=o((n-e)/2);switch(r){case"XYX":i.set(l*u,c*h,c*f,l*d);break;case"YZY":i.set(c*f,l*u,c*h,l*d);break;case"ZXZ":i.set(c*h,c*f,l*u,l*d);break;case"XZX":i.set(l*u,c*x,c*m,l*d);break;case"YXY":i.set(c*m,l*u,c*x,l*d);break;case"ZYZ":i.set(c*x,c*m,l*u,l*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Dn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Si={DEG2RAD:Ur,RAD2DEG:Ss,generateUUID:ri,clamp:lt,euclideanModulo:cc,mapLinear:Ef,inverseLerp:Tf,lerp:fs,damp:wf,pingpong:Af,smoothstep:Rf,smootherstep:Cf,randInt:Pf,randFloat:Lf,randFloatSpread:Df,seededRandom:If,degToRad:Uf,radToDeg:kf,isPowerOfTwo:Ff,ceilPowerOfTwo:Nf,floorPowerOfTwo:Bf,setQuaternionFromProperEuler:zf,normalize:Mt,denormalize:Dn};class Ke{constructor(e=0,t=0){Ke.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Je{constructor(e,t,n,r,s,o,l,c,d){Je.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,l,c,d)}set(e,t,n,r,s,o,l,c,d){const u=this.elements;return u[0]=e,u[1]=r,u[2]=l,u[3]=t,u[4]=s,u[5]=c,u[6]=n,u[7]=o,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],l=n[3],c=n[6],d=n[1],u=n[4],h=n[7],f=n[2],m=n[5],x=n[8],b=r[0],_=r[3],p=r[6],R=r[1],C=r[4],E=r[7],H=r[2],k=r[5],F=r[8];return s[0]=o*b+l*R+c*H,s[3]=o*_+l*C+c*k,s[6]=o*p+l*E+c*F,s[1]=d*b+u*R+h*H,s[4]=d*_+u*C+h*k,s[7]=d*p+u*E+h*F,s[2]=f*b+m*R+x*H,s[5]=f*_+m*C+x*k,s[8]=f*p+m*E+x*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],d=e[7],u=e[8];return t*o*u-t*l*d-n*s*u+n*l*c+r*s*d-r*o*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],d=e[7],u=e[8],h=u*o-l*d,f=l*c-u*s,m=d*s-o*c,x=t*h+n*f+r*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const b=1/x;return e[0]=h*b,e[1]=(r*d-u*n)*b,e[2]=(l*n-r*o)*b,e[3]=f*b,e[4]=(u*t-r*c)*b,e[5]=(r*s-l*t)*b,e[6]=m*b,e[7]=(n*c-d*t)*b,e[8]=(o*t-n*s)*b,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,l){const c=Math.cos(s),d=Math.sin(s);return this.set(n*c,n*d,-n*(c*o+d*l)+o+e,-r*d,r*c,-r*(-d*o+c*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(ja.makeScale(e,t)),this}rotate(e){return this.premultiply(ja.makeRotation(-e)),this}translate(e,t){return this.premultiply(ja.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ja=new Je;function Uu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Of(){const i=ys("canvas");return i.style.display="block",i}const Wc={};function Ma(i){i in Wc||(Wc[i]=!0,console.warn(i))}function Hf(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function Gf(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Vf(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Xc=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zc=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wf(){const i={enabled:!0,workingColorSpace:Vr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===bt&&(r.r=si(r.r),r.g=si(r.g),r.b=si(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(r.r=kr(r.r),r.g=kr(r.g),r.b=kr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===yi?Ra:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vr]:{primaries:e,whitePoint:n,transfer:Ra,toXYZ:Xc,fromXYZ:Zc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:Xc,fromXYZ:Zc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}const _t=Wf();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let dr;class Xf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{dr===void 0&&(dr=ys("canvas")),dr.width=e.width,dr.height=e.height;const r=dr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=dr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ys("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=si(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(si(t[n]/255)*255):t[n]=si(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Zf=0;class dc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=ri(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(Ja(r[o].image)):s.push(Ja(r[o]))}else s=Ja(r);n.url=s}return t||(e.images[this.uuid]=n),n}}function Ja(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Xf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Yf=0;class Qt extends Yr{constructor(e=Qt.DEFAULT_IMAGE,t=Qt.DEFAULT_MAPPING,n=kn,r=kn,s=cn,o=$i,l=Fn,c=li,d=Qt.DEFAULT_ANISOTROPY,u=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=ri(),this.name="",this.source=new dc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=d,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ms:e.x=e.x-Math.floor(e.x);break;case kn:e.x=e.x<0?0:1;break;case hl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ms:e.y=e.y-Math.floor(e.y);break;case kn:e.y=e.y<0?0:1;break;case hl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=yu;Qt.DEFAULT_ANISOTROPY=1;class Et{constructor(e=0,t=0,n=0,r=1){Et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s;const c=e.elements,d=c[0],u=c[4],h=c[8],f=c[1],m=c[5],x=c[9],b=c[2],_=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-b)<.01&&Math.abs(x-_)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+b)<.1&&Math.abs(x+_)<.1&&Math.abs(d+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const C=(d+1)/2,E=(m+1)/2,H=(p+1)/2,k=(u+f)/4,F=(h+b)/4,w=(x+_)/4;return C>E&&C>H?C<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(C),r=k/n,s=F/n):E>H?E<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),n=k/r,s=w/r):H<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(H),n=F/s,r=w/s),this.set(n,r,s,t),this}let R=Math.sqrt((_-x)*(_-x)+(h-b)*(h-b)+(f-u)*(f-u));return Math.abs(R)<.001&&(R=1),this.x=(_-x)/R,this.y=(h-b)/R,this.z=(f-u)/R,this.w=Math.acos((d+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qf extends Yr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Qt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let l=0;l<o;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new dc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class sr extends qf{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ku extends Qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=zn,this.minFilter=zn,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $f extends Qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=zn,this.minFilter=zn,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class As{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,l){let c=n[r+0],d=n[r+1],u=n[r+2],h=n[r+3];const f=s[o+0],m=s[o+1],x=s[o+2],b=s[o+3];if(l===0){e[t+0]=c,e[t+1]=d,e[t+2]=u,e[t+3]=h;return}if(l===1){e[t+0]=f,e[t+1]=m,e[t+2]=x,e[t+3]=b;return}if(h!==b||c!==f||d!==m||u!==x){let _=1-l;const p=c*f+d*m+u*x+h*b,R=p>=0?1:-1,C=1-p*p;if(C>Number.EPSILON){const H=Math.sqrt(C),k=Math.atan2(H,p*R);_=Math.sin(_*k)/H,l=Math.sin(l*k)/H}const E=l*R;if(c=c*_+f*E,d=d*_+m*E,u=u*_+x*E,h=h*_+b*E,_===1-l){const H=1/Math.sqrt(c*c+d*d+u*u+h*h);c*=H,d*=H,u*=H,h*=H}}e[t]=c,e[t+1]=d,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,s,o){const l=n[r],c=n[r+1],d=n[r+2],u=n[r+3],h=s[o],f=s[o+1],m=s[o+2],x=s[o+3];return e[t]=l*x+u*h+c*m-d*f,e[t+1]=c*x+u*f+d*h-l*m,e[t+2]=d*x+u*m+l*f-c*h,e[t+3]=u*x-l*h-c*f-d*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,s=e._z,o=e._order,l=Math.cos,c=Math.sin,d=l(n/2),u=l(r/2),h=l(s/2),f=c(n/2),m=c(r/2),x=c(s/2);switch(o){case"XYZ":this._x=f*u*h+d*m*x,this._y=d*m*h-f*u*x,this._z=d*u*x+f*m*h,this._w=d*u*h-f*m*x;break;case"YXZ":this._x=f*u*h+d*m*x,this._y=d*m*h-f*u*x,this._z=d*u*x-f*m*h,this._w=d*u*h+f*m*x;break;case"ZXY":this._x=f*u*h-d*m*x,this._y=d*m*h+f*u*x,this._z=d*u*x+f*m*h,this._w=d*u*h-f*m*x;break;case"ZYX":this._x=f*u*h-d*m*x,this._y=d*m*h+f*u*x,this._z=d*u*x-f*m*h,this._w=d*u*h+f*m*x;break;case"YZX":this._x=f*u*h+d*m*x,this._y=d*m*h+f*u*x,this._z=d*u*x-f*m*h,this._w=d*u*h-f*m*x;break;case"XZY":this._x=f*u*h-d*m*x,this._y=d*m*h-f*u*x,this._z=d*u*x+f*m*h,this._w=d*u*h+f*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],l=t[5],c=t[9],d=t[2],u=t[6],h=t[10],f=n+l+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-d)*m,this._z=(o-r)*m}else if(n>l&&n>h){const m=2*Math.sqrt(1+n-l-h);this._w=(u-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+d)/m}else if(l>h){const m=2*Math.sqrt(1+l-n-h);this._w=(s-d)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+h-n-l);this._w=(o-r)/m,this._x=(s+d)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,s=e._z,o=e._w,l=t._x,c=t._y,d=t._z,u=t._w;return this._x=n*u+o*l+r*d-s*c,this._y=r*u+o*c+s*l-n*d,this._z=s*u+o*d+n*c-r*l,this._w=o*u-n*l-r*c-s*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,s=this._z,o=this._w;let l=o*e._w+n*e._x+r*e._y+s*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;const c=1-l*l;if(c<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const d=Math.sqrt(c),u=Math.atan2(d,l),h=Math.sin((1-t)*u)/d,f=Math.sin(t*u)/d;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,n=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,l=e.z,c=e.w,d=2*(o*r-l*n),u=2*(l*t-s*r),h=2*(s*n-o*t);return this.x=t+c*d+o*h-l*u,this.y=n+c*u+l*d-s*h,this.z=r+c*h+s*u-o*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,s=e.z,o=t.x,l=t.y,c=t.z;return this.x=r*c-s*l,this.y=s*o-n*c,this.z=n*l-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qa.copy(this).projectOnVector(e),this.sub(Qa)}reflect(e){return this.sub(Qa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qa=new O,Yc=new As;class qr{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=s.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,wn):wn.fromBufferAttribute(s,o),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fs.copy(n.boundingBox)),Fs.applyMatrix4(e.matrixWorld),this.union(Fs)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qr),Ns.subVectors(this.max,Qr),ur.subVectors(e.a,Qr),hr.subVectors(e.b,Qr),fr.subVectors(e.c,Qr),hi.subVectors(hr,ur),fi.subVectors(fr,hr),ki.subVectors(ur,fr);let t=[0,-hi.z,hi.y,0,-fi.z,fi.y,0,-ki.z,ki.y,hi.z,0,-hi.x,fi.z,0,-fi.x,ki.z,0,-ki.x,-hi.y,hi.x,0,-fi.y,fi.x,0,-ki.y,ki.x,0];return!eo(t,ur,hr,fr,Ns)||(t=[1,0,0,0,1,0,0,0,1],!eo(t,ur,hr,fr,Ns))?!1:(Bs.crossVectors(hi,fi),t=[Bs.x,Bs.y,Bs.z],eo(t,ur,hr,fr,Ns))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Zn=[new O,new O,new O,new O,new O,new O,new O,new O],wn=new O,Fs=new qr,ur=new O,hr=new O,fr=new O,hi=new O,fi=new O,ki=new O,Qr=new O,Ns=new O,Bs=new O,Fi=new O;function eo(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Fi.fromArray(i,s);const l=r.x*Math.abs(Fi.x)+r.y*Math.abs(Fi.y)+r.z*Math.abs(Fi.z),c=e.dot(Fi),d=t.dot(Fi),u=n.dot(Fi);if(Math.max(-Math.max(c,d,u),Math.min(c,d,u))>l)return!1}return!0}const Kf=new qr,es=new O,to=new O;class Rs{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Kf.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;es.subVectors(e,this.center);const t=es.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(es,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(to.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(es.copy(e.center).add(to)),this.expandByPoint(es.copy(e.center).sub(to))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Yn=new O,no=new O,zs=new O,pi=new O,io=new O,Os=new O,ro=new O;class Na{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yn.copy(this.origin).addScaledVector(this.direction,t),Yn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){no.copy(e).add(t).multiplyScalar(.5),zs.copy(t).sub(e).normalize(),pi.copy(this.origin).sub(no);const s=e.distanceTo(t)*.5,o=-this.direction.dot(zs),l=pi.dot(this.direction),c=-pi.dot(zs),d=pi.lengthSq(),u=Math.abs(1-o*o);let h,f,m,x;if(u>0)if(h=o*c-l,f=o*l-c,x=s*u,h>=0)if(f>=-x)if(f<=x){const b=1/u;h*=b,f*=b,m=h*(h+o*f+2*l)+f*(o*h+f+2*c)+d}else f=s,h=Math.max(0,-(o*f+l)),m=-h*h+f*(f+2*c)+d;else f=-s,h=Math.max(0,-(o*f+l)),m=-h*h+f*(f+2*c)+d;else f<=-x?(h=Math.max(0,-(-o*s+l)),f=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+d):f<=x?(h=0,f=Math.min(Math.max(-s,-c),s),m=f*(f+2*c)+d):(h=Math.max(0,-(o*s+l)),f=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+d);else f=o>0?-s:s,h=Math.max(0,-(o*f+l)),m=-h*h+f*(f+2*c)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(no).addScaledVector(zs,f),m}intersectSphere(e,t){Yn.subVectors(e.center,this.origin);const n=Yn.dot(this.direction),r=Yn.dot(Yn)-n*n,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),l=n-o,c=n+o;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,l,c;const d=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return d>=0?(n=(e.min.x-f.x)*d,r=(e.max.x-f.x)*d):(n=(e.max.x-f.x)*d,r=(e.min.x-f.x)*d),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),h>=0?(l=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(l=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||l>r)||((l>n||n!==n)&&(n=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Yn)!==null}intersectTriangle(e,t,n,r,s){io.subVectors(t,e),Os.subVectors(n,e),ro.crossVectors(io,Os);let o=this.direction.dot(ro),l;if(o>0){if(r)return null;l=1}else if(o<0)l=-1,o=-o;else return null;pi.subVectors(this.origin,e);const c=l*this.direction.dot(Os.crossVectors(pi,Os));if(c<0)return null;const d=l*this.direction.dot(io.cross(pi));if(d<0||c+d>o)return null;const u=-l*pi.dot(ro);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class At{constructor(e,t,n,r,s,o,l,c,d,u,h,f,m,x,b,_){At.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,l,c,d,u,h,f,m,x,b,_)}set(e,t,n,r,s,o,l,c,d,u,h,f,m,x,b,_){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=l,p[13]=c,p[2]=d,p[6]=u,p[10]=h,p[14]=f,p[3]=m,p[7]=x,p[11]=b,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new At().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/pr.setFromMatrixColumn(e,0).length(),s=1/pr.setFromMatrixColumn(e,1).length(),o=1/pr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),l=Math.sin(n),c=Math.cos(r),d=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*u,m=o*h,x=l*u,b=l*h;t[0]=c*u,t[4]=-c*h,t[8]=d,t[1]=m+x*d,t[5]=f-b*d,t[9]=-l*c,t[2]=b-f*d,t[6]=x+m*d,t[10]=o*c}else if(e.order==="YXZ"){const f=c*u,m=c*h,x=d*u,b=d*h;t[0]=f+b*l,t[4]=x*l-m,t[8]=o*d,t[1]=o*h,t[5]=o*u,t[9]=-l,t[2]=m*l-x,t[6]=b+f*l,t[10]=o*c}else if(e.order==="ZXY"){const f=c*u,m=c*h,x=d*u,b=d*h;t[0]=f-b*l,t[4]=-o*h,t[8]=x+m*l,t[1]=m+x*l,t[5]=o*u,t[9]=b-f*l,t[2]=-o*d,t[6]=l,t[10]=o*c}else if(e.order==="ZYX"){const f=o*u,m=o*h,x=l*u,b=l*h;t[0]=c*u,t[4]=x*d-m,t[8]=f*d+b,t[1]=c*h,t[5]=b*d+f,t[9]=m*d-x,t[2]=-d,t[6]=l*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,m=o*d,x=l*c,b=l*d;t[0]=c*u,t[4]=b-f*h,t[8]=x*h+m,t[1]=h,t[5]=o*u,t[9]=-l*u,t[2]=-d*u,t[6]=m*h+x,t[10]=f-b*h}else if(e.order==="XZY"){const f=o*c,m=o*d,x=l*c,b=l*d;t[0]=c*u,t[4]=-h,t[8]=d*u,t[1]=f*h+b,t[5]=o*u,t[9]=m*h-x,t[2]=x*h-m,t[6]=l*u,t[10]=b*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jf,e,Jf)}lookAt(e,t,n){const r=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),mi.crossVectors(n,un),mi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),mi.crossVectors(n,un)),mi.normalize(),Hs.crossVectors(un,mi),r[0]=mi.x,r[4]=Hs.x,r[8]=un.x,r[1]=mi.y,r[5]=Hs.y,r[9]=un.y,r[2]=mi.z,r[6]=Hs.z,r[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,s=this.elements,o=n[0],l=n[4],c=n[8],d=n[12],u=n[1],h=n[5],f=n[9],m=n[13],x=n[2],b=n[6],_=n[10],p=n[14],R=n[3],C=n[7],E=n[11],H=n[15],k=r[0],F=r[4],w=r[8],v=r[12],M=r[1],N=r[5],q=r[9],$=r[13],se=r[2],oe=r[6],ae=r[10],he=r[14],ne=r[3],pe=r[7],ge=r[11],we=r[15];return s[0]=o*k+l*M+c*se+d*ne,s[4]=o*F+l*N+c*oe+d*pe,s[8]=o*w+l*q+c*ae+d*ge,s[12]=o*v+l*$+c*he+d*we,s[1]=u*k+h*M+f*se+m*ne,s[5]=u*F+h*N+f*oe+m*pe,s[9]=u*w+h*q+f*ae+m*ge,s[13]=u*v+h*$+f*he+m*we,s[2]=x*k+b*M+_*se+p*ne,s[6]=x*F+b*N+_*oe+p*pe,s[10]=x*w+b*q+_*ae+p*ge,s[14]=x*v+b*$+_*he+p*we,s[3]=R*k+C*M+E*se+H*ne,s[7]=R*F+C*N+E*oe+H*pe,s[11]=R*w+C*q+E*ae+H*ge,s[15]=R*v+C*$+E*he+H*we,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],l=e[5],c=e[9],d=e[13],u=e[2],h=e[6],f=e[10],m=e[14],x=e[3],b=e[7],_=e[11],p=e[15];return x*(+s*c*h-r*d*h-s*l*f+n*d*f+r*l*m-n*c*m)+b*(+t*c*m-t*d*f+s*o*f-r*o*m+r*d*u-s*c*u)+_*(+t*d*h-t*l*m-s*o*h+n*o*m+s*l*u-n*d*u)+p*(-r*l*u-t*c*h+t*l*f+r*o*h-n*o*f+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],d=e[7],u=e[8],h=e[9],f=e[10],m=e[11],x=e[12],b=e[13],_=e[14],p=e[15],R=h*_*d-b*f*d+b*c*m-l*_*m-h*c*p+l*f*p,C=x*f*d-u*_*d-x*c*m+o*_*m+u*c*p-o*f*p,E=u*b*d-x*h*d+x*l*m-o*b*m-u*l*p+o*h*p,H=x*h*c-u*b*c-x*l*f+o*b*f+u*l*_-o*h*_,k=t*R+n*C+r*E+s*H;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const F=1/k;return e[0]=R*F,e[1]=(b*f*s-h*_*s-b*r*m+n*_*m+h*r*p-n*f*p)*F,e[2]=(l*_*s-b*c*s+b*r*d-n*_*d-l*r*p+n*c*p)*F,e[3]=(h*c*s-l*f*s-h*r*d+n*f*d+l*r*m-n*c*m)*F,e[4]=C*F,e[5]=(u*_*s-x*f*s+x*r*m-t*_*m-u*r*p+t*f*p)*F,e[6]=(x*c*s-o*_*s-x*r*d+t*_*d+o*r*p-t*c*p)*F,e[7]=(o*f*s-u*c*s+u*r*d-t*f*d-o*r*m+t*c*m)*F,e[8]=E*F,e[9]=(x*h*s-u*b*s-x*n*m+t*b*m+u*n*p-t*h*p)*F,e[10]=(o*b*s-x*l*s+x*n*d-t*b*d-o*n*p+t*l*p)*F,e[11]=(u*l*s-o*h*s-u*n*d+t*h*d+o*n*m-t*l*m)*F,e[12]=H*F,e[13]=(u*b*r-x*h*r+x*n*f-t*b*f-u*n*_+t*h*_)*F,e[14]=(x*l*r-o*b*r-x*n*c+t*b*c+o*n*_-t*l*_)*F,e[15]=(o*h*r-u*l*r+u*n*c-t*h*c-o*n*f+t*l*f)*F,this}scale(e){const t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,l=e.y,c=e.z,d=s*o,u=s*l;return this.set(d*o+n,d*l-r*c,d*c+r*l,0,d*l+r*c,u*l+n,u*c-r*o,0,d*c-r*l,u*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,s=t._x,o=t._y,l=t._z,c=t._w,d=s+s,u=o+o,h=l+l,f=s*d,m=s*u,x=s*h,b=o*u,_=o*h,p=l*h,R=c*d,C=c*u,E=c*h,H=n.x,k=n.y,F=n.z;return r[0]=(1-(b+p))*H,r[1]=(m+E)*H,r[2]=(x-C)*H,r[3]=0,r[4]=(m-E)*k,r[5]=(1-(f+p))*k,r[6]=(_+R)*k,r[7]=0,r[8]=(x+C)*F,r[9]=(_-R)*F,r[10]=(1-(f+b))*F,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let s=pr.set(r[0],r[1],r[2]).length();const o=pr.set(r[4],r[5],r[6]).length(),l=pr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],An.copy(this);const d=1/s,u=1/o,h=1/l;return An.elements[0]*=d,An.elements[1]*=d,An.elements[2]*=d,An.elements[4]*=u,An.elements[5]*=u,An.elements[6]*=u,An.elements[8]*=h,An.elements[9]*=h,An.elements[10]*=h,t.setFromRotationMatrix(An),n.x=s,n.y=o,n.z=l,this}makePerspective(e,t,n,r,s,o,l=ni){const c=this.elements,d=2*s/(t-e),u=2*s/(n-r),h=(t+e)/(t-e),f=(n+r)/(n-r);let m,x;if(l===ni)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(l===Ca)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,l=ni){const c=this.elements,d=1/(t-e),u=1/(n-r),h=1/(o-s),f=(t+e)*d,m=(n+r)*u;let x,b;if(l===ni)x=(o+s)*h,b=-2*h;else if(l===Ca)x=s*h,b=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=b,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const pr=new O,An=new At,jf=new O(0,0,0),Jf=new O(1,1,1),mi=new O,Hs=new O,un=new O,qc=new At,$c=new As;class Xn{constructor(e=0,t=0,n=0,r=Xn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,s=r[0],o=r[4],l=r[8],c=r[1],d=r[5],u=r[9],h=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,d),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,d),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return qc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(qc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $c.setFromEuler(this),this.setFromQuaternion($c,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xn.DEFAULT_ORDER="XYZ";class uc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Qf=0;const Kc=new O,mr=new As,qn=new At,Gs=new O,ts=new O,ep=new O,tp=new As,jc=new O(1,0,0),Jc=new O(0,1,0),Qc=new O(0,0,1),ed={type:"added"},np={type:"removed"},gr={type:"childadded",child:null},so={type:"childremoved",child:null};class Ht extends Yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();const e=new O,t=new Xn,n=new As,r=new O(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new At},normalMatrix:{value:new Je}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(jc,e)}rotateY(e){return this.rotateOnAxis(Jc,e)}rotateZ(e){return this.rotateOnAxis(Qc,e)}translateOnAxis(e,t){return Kc.copy(e).applyQuaternion(this.quaternion),this.position.add(Kc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jc,e)}translateY(e){return this.translateOnAxis(Jc,e)}translateZ(e){return this.translateOnAxis(Qc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Gs.copy(e):Gs.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qn.lookAt(ts,Gs,this.up):qn.lookAt(Gs,ts,this.up),this.quaternion.setFromRotationMatrix(qn),r&&(qn.extractRotation(r.matrixWorld),mr.setFromRotationMatrix(qn),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ed),gr.child=e,this.dispatchEvent(gr),gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(np),so.child=e,this.dispatchEvent(so),so.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ed),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,e,ep),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ts,tp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let d=0,u=c.length;d<u;d++){const h=c[d];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,d=this.material.length;c<d;c++)l.push(s(e.materials,this.material[c]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];r.animations.push(s(e.animations,c))}}if(t){const l=o(e.geometries),c=o(e.materials),d=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),m=o(e.animations),x=o(e.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),d.length>0&&(n.textures=d),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(l){const c=[];for(const d in l){const u=l[d];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Ht.DEFAULT_UP=new O(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Rn=new O,$n=new O,ao=new O,Kn=new O,_r=new O,xr=new O,td=new O,oo=new O,lo=new O,co=new O,uo=new Et,ho=new Et,fo=new Et;class gn{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Rn.subVectors(e,t),r.cross(Rn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Rn.subVectors(r,t),$n.subVectors(n,t),ao.subVectors(e,t);const o=Rn.dot(Rn),l=Rn.dot($n),c=Rn.dot(ao),d=$n.dot($n),u=$n.dot(ao),h=o*d-l*l;if(h===0)return s.set(0,0,0),null;const f=1/h,m=(d*c-l*u)*f,x=(o*u-l*c)*f;return s.set(1-m-x,x,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(e,t,n,r,s,o,l,c){return this.getBarycoord(e,t,n,r,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Kn.x),c.addScaledVector(o,Kn.y),c.addScaledVector(l,Kn.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return uo.setScalar(0),ho.setScalar(0),fo.setScalar(0),uo.fromBufferAttribute(e,t),ho.fromBufferAttribute(e,n),fo.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(uo,s.x),o.addScaledVector(ho,s.y),o.addScaledVector(fo,s.z),o}static isFrontFacing(e,t,n,r){return Rn.subVectors(n,t),$n.subVectors(e,t),Rn.cross($n).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Rn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Rn.cross($n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return gn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return gn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return gn.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return gn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return gn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,s=this.c;let o,l;_r.subVectors(r,n),xr.subVectors(s,n),oo.subVectors(e,n);const c=_r.dot(oo),d=xr.dot(oo);if(c<=0&&d<=0)return t.copy(n);lo.subVectors(e,r);const u=_r.dot(lo),h=xr.dot(lo);if(u>=0&&h<=u)return t.copy(r);const f=c*h-u*d;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(_r,o);co.subVectors(e,s);const m=_r.dot(co),x=xr.dot(co);if(x>=0&&m<=x)return t.copy(s);const b=m*d-c*x;if(b<=0&&d>=0&&x<=0)return l=d/(d-x),t.copy(n).addScaledVector(xr,l);const _=u*x-m*h;if(_<=0&&h-u>=0&&m-x>=0)return td.subVectors(s,r),l=(h-u)/(h-u+(m-x)),t.copy(r).addScaledVector(td,l);const p=1/(_+b+f);return o=b*p,l=f*p,t.copy(n).addScaledVector(_r,o).addScaledVector(xr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Vs={h:0,s:0,l:0};function po(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Fe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=_t.workingColorSpace){if(e=cc(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=po(o,s,e+1/3),this.g=po(o,s,e),this.b=po(o,s,e-1/3)}return _t.toWorkingColorSpace(this,r),this}setStyle(e,t=Ft){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){const n=Fu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return _t.fromWorkingColorSpace(Kt.copy(this),e),Math.round(lt(Kt.r*255,0,255))*65536+Math.round(lt(Kt.g*255,0,255))*256+Math.round(lt(Kt.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.fromWorkingColorSpace(Kt.copy(this),t);const n=Kt.r,r=Kt.g,s=Kt.b,o=Math.max(n,r,s),l=Math.min(n,r,s);let c,d;const u=(l+o)/2;if(l===o)c=0,d=0;else{const h=o-l;switch(d=u<=.5?h/(o+l):h/(2-o-l),o){case n:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-n)/h+2;break;case s:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=d,e.l=u,e}getRGB(e,t=_t.workingColorSpace){return _t.fromWorkingColorSpace(Kt.copy(this),t),e.r=Kt.r,e.g=Kt.g,e.b=Kt.b,e}getStyle(e=Ft){_t.fromWorkingColorSpace(Kt.copy(this),e);const t=Kt.r,n=Kt.g,r=Kt.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(Vs);const n=fs(gi.h,Vs.h,t),r=fs(gi.s,Vs.s,t),s=fs(gi.l,Vs.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Kt=new Fe;Fe.NAMES=Fu;let ip=0;class Di extends Yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=Ir,this.side=Ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tl,this.blendDst=nl,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cr,this.stencilZFail=cr,this.stencilZPass=cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ir&&(n.blending=this.blending),this.side!==Ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tl&&(n.blendSrc=this.blendSrc),this.blendDst!==nl&&(n.blendDst=this.blendDst),this.blendEquation!==Wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){const o=[];for(const l in s){const c=s[l];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class It extends Di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ot=new O,Ws=new Ke;let rp=0;class En{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=zl,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ws.fromBufferAttribute(this,t),Ws.applyMatrix3(e),this.setXY(t,Ws.x,Ws.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Dn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Dn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Dn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Dn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==zl&&(e.usage=this.usage),e}}class Nu extends En{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Bu extends En{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Nt extends En{constructor(e,t,n){super(new Float32Array(e),t,n)}}let sp=0;const yn=new At,mo=new Ht,vr=new O,hn=new qr,ns=new qr,Wt=new O;class en extends Yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uu(e)?Bu:Nu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Je().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yn.makeRotationFromQuaternion(e),this.applyMatrix4(yn),this}rotateX(e){return yn.makeRotationX(e),this.applyMatrix4(yn),this}rotateY(e){return yn.makeRotationY(e),this.applyMatrix4(yn),this}rotateZ(e){return yn.makeRotationZ(e),this.applyMatrix4(yn),this}translate(e,t,n){return yn.makeTranslation(e,t,n),this.applyMatrix4(yn),this}scale(e,t,n){return yn.makeScale(e,t,n),this.applyMatrix4(yn),this}lookAt(e){return mo.lookAt(e),mo.updateMatrix(),this.applyMatrix4(mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(n,3))}else{const n=Math.min(e.length,t.count);for(let r=0;r<n;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const s=t[n];hn.setFromBufferAttribute(s),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const l=t[s];ns.setFromBufferAttribute(l),this.morphTargetsRelative?(Wt.addVectors(hn.min,ns.min),hn.expandByPoint(Wt),Wt.addVectors(hn.max,ns.max),hn.expandByPoint(Wt)):(hn.expandByPoint(ns.min),hn.expandByPoint(ns.max))}hn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Wt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Wt));if(t)for(let s=0,o=t.length;s<o;s++){const l=t[s],c=this.morphTargetsRelative;for(let d=0,u=l.count;d<u;d++)Wt.fromBufferAttribute(l,d),c&&(vr.fromBufferAttribute(e,d),Wt.add(vr)),r=Math.max(r,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new En(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),l=[],c=[];for(let w=0;w<n.count;w++)l[w]=new O,c[w]=new O;const d=new O,u=new O,h=new O,f=new Ke,m=new Ke,x=new Ke,b=new O,_=new O;function p(w,v,M){d.fromBufferAttribute(n,w),u.fromBufferAttribute(n,v),h.fromBufferAttribute(n,M),f.fromBufferAttribute(s,w),m.fromBufferAttribute(s,v),x.fromBufferAttribute(s,M),u.sub(d),h.sub(d),m.sub(f),x.sub(f);const N=1/(m.x*x.y-x.x*m.y);isFinite(N)&&(b.copy(u).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(N),_.copy(h).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(N),l[w].add(b),l[v].add(b),l[M].add(b),c[w].add(_),c[v].add(_),c[M].add(_))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let w=0,v=R.length;w<v;++w){const M=R[w],N=M.start,q=M.count;for(let $=N,se=N+q;$<se;$+=3)p(e.getX($+0),e.getX($+1),e.getX($+2))}const C=new O,E=new O,H=new O,k=new O;function F(w){H.fromBufferAttribute(r,w),k.copy(H);const v=l[w];C.copy(v),C.sub(H.multiplyScalar(H.dot(v))).normalize(),E.crossVectors(k,v);const N=E.dot(c[w])<0?-1:1;o.setXYZW(w,C.x,C.y,C.z,N)}for(let w=0,v=R.length;w<v;++w){const M=R[w],N=M.start,q=M.count;for(let $=N,se=N+q;$<se;$+=3)F(e.getX($+0)),F(e.getX($+1)),F(e.getX($+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new En(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const r=new O,s=new O,o=new O,l=new O,c=new O,d=new O,u=new O,h=new O;if(e)for(let f=0,m=e.count;f<m;f+=3){const x=e.getX(f+0),b=e.getX(f+1),_=e.getX(f+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,b),o.fromBufferAttribute(t,_),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,b),d.fromBufferAttribute(n,_),l.add(u),c.add(u),d.add(u),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(_,d.x,d.y,d.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(l,c){const d=l.array,u=l.itemSize,h=l.normalized,f=new d.constructor(c.length*u);let m=0,x=0;for(let b=0,_=c.length;b<_;b++){l.isInterleavedBufferAttribute?m=c[b]*l.data.stride+l.offset:m=c[b]*u;for(let p=0;p<u;p++)f[x++]=d[m++]}return new En(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new en,n=this.index.array,r=this.attributes;for(const l in r){const c=r[l],d=e(c,n);t.setAttribute(l,d)}const s=this.morphAttributes;for(const l in s){const c=[],d=s[l];for(let u=0,h=d.length;u<h;u++){const f=d[u],m=e(f,n);c.push(m)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,c=o.length;l<c;l++){const d=o[l];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const d in c)c[d]!==void 0&&(e[d]=c[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const d=n[c];e.data.attributes[c]=d.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const d=this.morphAttributes[c],u=[];for(let h=0,f=d.length;h<f;h++){const m=d[h];u.push(m.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const r=e.attributes;for(const d in r){const u=r[d];this.setAttribute(d,u.clone(t))}const s=e.morphAttributes;for(const d in s){const u=[],h=s[d];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[d]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let d=0,u=o.length;d<u;d++){const h=o[d];this.addGroup(h.start,h.count,h.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nd=new At,Ni=new Na,Xs=new Rs,id=new O,Zs=new O,Ys=new O,qs=new O,go=new O,$s=new O,rd=new O,Ks=new O;class yt extends Ht{constructor(e=new en,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(s&&l){$s.set(0,0,0);for(let c=0,d=s.length;c<d;c++){const u=l[c],h=s[c];u!==0&&(go.fromBufferAttribute(h,e),o?$s.addScaledVector(go,u):$s.addScaledVector(go.sub(t),u))}t.add($s)}return t}raycast(e,t){const n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(s),Ni.copy(e.ray).recast(e.near),!(Xs.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(Xs,id)===null||Ni.origin.distanceToSquared(id)>(e.far-e.near)**2))&&(nd.copy(s).invert(),Ni.copy(e.ray).applyMatrix4(nd),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let r;const s=this.geometry,o=this.material,l=s.index,c=s.attributes.position,d=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,m=s.drawRange;if(l!==null)if(Array.isArray(o))for(let x=0,b=f.length;x<b;x++){const _=f[x],p=o[_.materialIndex],R=Math.max(_.start,m.start),C=Math.min(l.count,Math.min(_.start+_.count,m.start+m.count));for(let E=R,H=C;E<H;E+=3){const k=l.getX(E),F=l.getX(E+1),w=l.getX(E+2);r=js(this,p,e,n,d,u,h,k,F,w),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const x=Math.max(0,m.start),b=Math.min(l.count,m.start+m.count);for(let _=x,p=b;_<p;_+=3){const R=l.getX(_),C=l.getX(_+1),E=l.getX(_+2);r=js(this,o,e,n,d,u,h,R,C,E),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,b=f.length;x<b;x++){const _=f[x],p=o[_.materialIndex],R=Math.max(_.start,m.start),C=Math.min(c.count,Math.min(_.start+_.count,m.start+m.count));for(let E=R,H=C;E<H;E+=3){const k=E,F=E+1,w=E+2;r=js(this,p,e,n,d,u,h,k,F,w),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=_.materialIndex,t.push(r))}}else{const x=Math.max(0,m.start),b=Math.min(c.count,m.start+m.count);for(let _=x,p=b;_<p;_+=3){const R=_,C=_+1,E=_+2;r=js(this,o,e,n,d,u,h,R,C,E),r&&(r.faceIndex=Math.floor(_/3),t.push(r))}}}}function ap(i,e,t,n,r,s,o,l){let c;if(e.side===sn?c=n.intersectTriangle(o,s,r,!0,l):c=n.intersectTriangle(r,s,o,e.side===Ci,l),c===null)return null;Ks.copy(l),Ks.applyMatrix4(i.matrixWorld);const d=t.ray.origin.distanceTo(Ks);return d<t.near||d>t.far?null:{distance:d,point:Ks.clone(),object:i}}function js(i,e,t,n,r,s,o,l,c,d){i.getVertexPosition(l,Zs),i.getVertexPosition(c,Ys),i.getVertexPosition(d,qs);const u=ap(i,e,t,n,Zs,Ys,qs,rd);if(u){const h=new O;gn.getBarycoord(rd,Zs,Ys,qs,h),r&&(u.uv=gn.getInterpolatedAttribute(r,l,c,d,h,new Ke)),s&&(u.uv1=gn.getInterpolatedAttribute(s,l,c,d,h,new Ke)),o&&(u.normal=gn.getInterpolatedAttribute(o,l,c,d,h,new O),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:l,b:c,c:d,normal:new O,materialIndex:0};gn.getNormal(Zs,Ys,qs,f.normal),u.face=f,u.barycoord=h}return u}class ar extends en{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};const l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],d=[],u=[],h=[];let f=0,m=0;x("z","y","x",-1,-1,n,t,e,o,s,0),x("z","y","x",1,-1,n,t,-e,o,s,1),x("x","z","y",1,1,e,n,t,r,o,2),x("x","z","y",1,-1,e,n,-t,r,o,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Nt(d,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(h,2));function x(b,_,p,R,C,E,H,k,F,w,v){const M=E/F,N=H/w,q=E/2,$=H/2,se=k/2,oe=F+1,ae=w+1;let he=0,ne=0;const pe=new O;for(let ge=0;ge<ae;ge++){const we=ge*N-$;for(let je=0;je<oe;je++){const ct=je*M-q;pe[b]=ct*R,pe[_]=we*C,pe[p]=se,d.push(pe.x,pe.y,pe.z),pe[b]=0,pe[_]=0,pe[p]=k>0?1:-1,u.push(pe.x,pe.y,pe.z),h.push(je/F),h.push(1-ge/w),he+=1}}for(let ge=0;ge<w;ge++)for(let we=0;we<F;we++){const je=f+we+oe*ge,ct=f+we+oe*(ge+1),le=f+(we+1)+oe*(ge+1),ve=f+(we+1)+oe*ge;c.push(je,ct,ve),c.push(ct,le,ve),ne+=6}l.addGroup(m,ne,v),m+=ne,f+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ar(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Wr(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function rn(i){const e={};for(let t=0;t<i.length;t++){const n=Wr(i[t]);for(const r in n)e[r]=n[r]}return e}function op(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function zu(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}const lp={clone:Wr,merge:rn};var cp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Pi extends Di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cp,this.fragmentShader=dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Wr(e.uniforms),this.uniformsGroups=op(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Ou extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _i=new O,sd=new Ke,ad=new Ke;class mn extends Ou{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ss*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ur*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ss*2*Math.atan(Math.tan(Ur*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_i.x,_i.y).multiplyScalar(-e/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-e/_i.z)}getViewSize(e,t){return this.getViewBounds(e,sd,ad),t.subVectors(ad,sd)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ur*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,d=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/d,r*=o.width/c,n*=o.height/d}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Sr=-90,yr=1;class up extends Ht{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new mn(Sr,yr,e,t);r.layers=this.layers,this.add(r);const s=new mn(Sr,yr,e,t);s.layers=this.layers,this.add(s);const o=new mn(Sr,yr,e,t);o.layers=this.layers,this.add(o);const l=new mn(Sr,yr,e,t);l.layers=this.layers,this.add(l);const c=new mn(Sr,yr,e,t);c.layers=this.layers,this.add(c);const d=new mn(Sr,yr,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,l,c]=t;for(const d of t)this.remove(d);if(e===ni)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,l,c,d,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const b=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,l),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,d),n.texture.generateMipmaps=b,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class Hu extends Qt{constructor(e=[],t=Hr,n,r,s,o,l,c,d,u){super(e,t,n,r,s,o,l,c,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hp extends sr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Hu(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ar(5,5,5),s=new Pi({name:"CubemapFromEquirect",uniforms:Wr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:wi});s.uniforms.tEquirect.value=t;const o=new yt(r,s),l=t.minFilter;return t.minFilter===$i&&(t.minFilter=cn),new up(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}}class Pt extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fp={type:"move"};class _o{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null;const l=this._targetRay,c=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){o=!0;for(const b of e.hand.values()){const _=t.getJointPose(b,n),p=this._getHandJoint(d,b);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}const u=d.joints["index-finger-tip"],h=d.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,x=.005;d.inputState.pinching&&f>m+x?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&f<=m-x&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(fp)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class hc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Fe(e),this.density=t}clone(){return new hc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class pp extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class mp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=zl,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ri()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const nn=new O;class Pa{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Dn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Dn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Dn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Dn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new En(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Pa(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ol extends Di{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Mr;const is=new O,br=new O,Er=new O,Tr=new Ke,rs=new Ke,Gu=new At,Js=new O,ss=new O,Qs=new O,od=new Ke,xo=new Ke,ld=new Ke;class La extends Ht{constructor(e=new Ol){if(super(),this.isSprite=!0,this.type="Sprite",Mr===void 0){Mr=new en;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new mp(t,5);Mr.setIndex([0,1,2,0,2,3]),Mr.setAttribute("position",new Pa(n,3,0,!1)),Mr.setAttribute("uv",new Pa(n,2,3,!1))}this.geometry=Mr,this.material=e,this.center=new Ke(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),br.setFromMatrixScale(this.matrixWorld),Gu.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Er.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&br.multiplyScalar(-Er.z);const n=this.material.rotation;let r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));const o=this.center;ea(Js.set(-.5,-.5,0),Er,o,br,r,s),ea(ss.set(.5,-.5,0),Er,o,br,r,s),ea(Qs.set(.5,.5,0),Er,o,br,r,s),od.set(0,0),xo.set(1,0),ld.set(1,1);let l=e.ray.intersectTriangle(Js,ss,Qs,!1,is);if(l===null&&(ea(ss.set(-.5,.5,0),Er,o,br,r,s),xo.set(0,1),l=e.ray.intersectTriangle(Js,Qs,ss,!1,is),l===null))return;const c=e.ray.origin.distanceTo(is);c<e.near||c>e.far||t.push({distance:c,point:is.clone(),uv:gn.getInterpolation(is,Js,ss,Qs,od,xo,ld,new Ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ea(i,e,t,n,r,s){Tr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(rs.x=s*Tr.x-r*Tr.y,rs.y=r*Tr.x+s*Tr.y):rs.copy(Tr),i.copy(e),i.x+=rs.x,i.y+=rs.y,i.applyMatrix4(Gu)}const vo=new O,gp=new O,_p=new Je;class Gi{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=vo.subVectors(n,t).cross(gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(vo),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||_p.getNormalMatrix(e),r=this.coplanarPoint(vo).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bi=new Rs,ta=new O;class fc{constructor(e=new Gi,t=new Gi,n=new Gi,r=new Gi,s=new Gi,o=new Gi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(n),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ni){const n=this.planes,r=e.elements,s=r[0],o=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],f=r[7],m=r[8],x=r[9],b=r[10],_=r[11],p=r[12],R=r[13],C=r[14],E=r[15];if(n[0].setComponents(c-s,f-d,_-m,E-p).normalize(),n[1].setComponents(c+s,f+d,_+m,E+p).normalize(),n[2].setComponents(c+o,f+u,_+x,E+R).normalize(),n[3].setComponents(c-o,f-u,_-x,E-R).normalize(),n[4].setComponents(c-l,f-h,_-b,E-C).normalize(),t===ni)n[5].setComponents(c+l,f+h,_+b,E+C).normalize();else if(t===Ca)n[5].setComponents(l,h,b,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Bi)}intersectsSprite(e){return Bi.center.set(0,0,0),Bi.radius=.7071067811865476,Bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Bi)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(ta.x=r.normal.x>0?e.max.x:e.min.x,ta.y=r.normal.y>0?e.max.y:e.min.y,ta.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ta)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vu extends Di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Da=new O,Ia=new O,cd=new At,as=new Na,na=new Rs,So=new O,dd=new O;class xp extends Ht{constructor(e=new en,t=new Vu){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Da.fromBufferAttribute(t,r-1),Ia.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Da.distanceTo(Ia);e.setAttribute("lineDistance",new Nt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(r),na.radius+=s,e.ray.intersectsSphere(na)===!1)return;cd.copy(r).invert(),as.copy(e.ray).applyMatrix4(cd);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,d=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const m=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let b=m,_=x-1;b<_;b+=d){const p=u.getX(b),R=u.getX(b+1),C=ia(this,e,as,c,p,R,b);C&&t.push(C)}if(this.isLineLoop){const b=u.getX(x-1),_=u.getX(m),p=ia(this,e,as,c,b,_,x-1);p&&t.push(p)}}else{const m=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let b=m,_=x-1;b<_;b+=d){const p=ia(this,e,as,c,b,b+1,b);p&&t.push(p)}if(this.isLineLoop){const b=ia(this,e,as,c,x-1,m,x-1);b&&t.push(b)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function ia(i,e,t,n,r,s,o){const l=i.geometry.attributes.position;if(Da.fromBufferAttribute(l,r),Ia.fromBufferAttribute(l,s),t.distanceSqToSegment(Da,Ia,So,dd)>n)return;So.applyMatrix4(i.matrixWorld);const d=e.ray.origin.distanceTo(So);if(!(d<e.near||d>e.far))return{distance:d,point:dd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const ud=new O,hd=new O;class Wu extends xp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)ud.fromBufferAttribute(t,r),hd.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+ud.distanceTo(hd);e.setAttribute("lineDistance",new Nt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Xu extends Di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const fd=new At,Hl=new Na,ra=new Rs,sa=new O;class vp extends Ht{constructor(e=new en,t=new Xu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),ra.radius+=s,e.ray.intersectsSphere(ra)===!1)return;fd.copy(r).invert(),Hl.copy(e.ray).applyMatrix4(fd);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,d=n.index,h=n.attributes.position;if(d!==null){const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let x=f,b=m;x<b;x++){const _=d.getX(x);sa.fromBufferAttribute(h,_),pd(sa,_,c,r,e,t,this)}}else{const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=f,b=m;x<b;x++)sa.fromBufferAttribute(h,x),pd(sa,x,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function pd(i,e,t,n,r,s,o){const l=Hl.distanceSqToPoint(i);if(l<t){const c=new O;Hl.closestPointToPoint(i,c),c.applyMatrix4(n);const d=r.ray.origin.distanceTo(c);if(d<r.near||d>r.far)return;s.push({distance:d,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Mi extends Qt{constructor(e,t,n,r,s,o,l,c,d){super(e,t,n,r,s,o,l,c,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zu extends Qt{constructor(e,t,n=rr,r,s,o,l=zn,c=zn,d,u=xs){if(u!==xs&&u!==vs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,r,s,o,l,c,u,n,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ba extends en{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:l,thetaLength:c};const d=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],m=[];let x=0;const b=[],_=n/2;let p=0;R(),o===!1&&(e>0&&C(!0),t>0&&C(!1)),this.setIndex(u),this.setAttribute("position",new Nt(h,3)),this.setAttribute("normal",new Nt(f,3)),this.setAttribute("uv",new Nt(m,2));function R(){const E=new O,H=new O;let k=0;const F=(t-e)/n;for(let w=0;w<=s;w++){const v=[],M=w/s,N=M*(t-e)+e;for(let q=0;q<=r;q++){const $=q/r,se=$*c+l,oe=Math.sin(se),ae=Math.cos(se);H.x=N*oe,H.y=-M*n+_,H.z=N*ae,h.push(H.x,H.y,H.z),E.set(oe,F,ae).normalize(),f.push(E.x,E.y,E.z),m.push($,1-M),v.push(x++)}b.push(v)}for(let w=0;w<r;w++)for(let v=0;v<s;v++){const M=b[v][w],N=b[v+1][w],q=b[v+1][w+1],$=b[v][w+1];(e>0||v!==0)&&(u.push(M,N,$),k+=3),(t>0||v!==s-1)&&(u.push(N,q,$),k+=3)}d.addGroup(p,k,0),p+=k}function C(E){const H=x,k=new Ke,F=new O;let w=0;const v=E===!0?e:t,M=E===!0?1:-1;for(let q=1;q<=r;q++)h.push(0,_*M,0),f.push(0,M,0),m.push(.5,.5),x++;const N=x;for(let q=0;q<=r;q++){const se=q/r*c+l,oe=Math.cos(se),ae=Math.sin(se);F.x=v*ae,F.y=_*M,F.z=v*oe,h.push(F.x,F.y,F.z),f.push(0,M,0),k.x=oe*.5+.5,k.y=ae*.5*M+.5,m.push(k.x,k.y),x++}for(let q=0;q<r;q++){const $=H+q,se=N+q;E===!0?u.push(se,se+1,$):u.push(se+1,se,$),w+=3}d.addGroup(p,w,E===!0?1:2),p+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ba(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class pc extends Ba{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,l=Math.PI*2){super(0,e,t,n,r,s,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:l}}static fromJSON(e){return new pc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class mc extends en{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};const s=[],o=[];l(r),d(n),u(),this.setAttribute("position",new Nt(s,3)),this.setAttribute("normal",new Nt(s.slice(),3)),this.setAttribute("uv",new Nt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function l(R){const C=new O,E=new O,H=new O;for(let k=0;k<t.length;k+=3)m(t[k+0],C),m(t[k+1],E),m(t[k+2],H),c(C,E,H,R)}function c(R,C,E,H){const k=H+1,F=[];for(let w=0;w<=k;w++){F[w]=[];const v=R.clone().lerp(E,w/k),M=C.clone().lerp(E,w/k),N=k-w;for(let q=0;q<=N;q++)q===0&&w===k?F[w][q]=v:F[w][q]=v.clone().lerp(M,q/N)}for(let w=0;w<k;w++)for(let v=0;v<2*(k-w)-1;v++){const M=Math.floor(v/2);v%2===0?(f(F[w][M+1]),f(F[w+1][M]),f(F[w][M])):(f(F[w][M+1]),f(F[w+1][M+1]),f(F[w+1][M]))}}function d(R){const C=new O;for(let E=0;E<s.length;E+=3)C.x=s[E+0],C.y=s[E+1],C.z=s[E+2],C.normalize().multiplyScalar(R),s[E+0]=C.x,s[E+1]=C.y,s[E+2]=C.z}function u(){const R=new O;for(let C=0;C<s.length;C+=3){R.x=s[C+0],R.y=s[C+1],R.z=s[C+2];const E=_(R)/2/Math.PI+.5,H=p(R)/Math.PI+.5;o.push(E,1-H)}x(),h()}function h(){for(let R=0;R<o.length;R+=6){const C=o[R+0],E=o[R+2],H=o[R+4],k=Math.max(C,E,H),F=Math.min(C,E,H);k>.9&&F<.1&&(C<.2&&(o[R+0]+=1),E<.2&&(o[R+2]+=1),H<.2&&(o[R+4]+=1))}}function f(R){s.push(R.x,R.y,R.z)}function m(R,C){const E=R*3;C.x=e[E+0],C.y=e[E+1],C.z=e[E+2]}function x(){const R=new O,C=new O,E=new O,H=new O,k=new Ke,F=new Ke,w=new Ke;for(let v=0,M=0;v<s.length;v+=9,M+=6){R.set(s[v+0],s[v+1],s[v+2]),C.set(s[v+3],s[v+4],s[v+5]),E.set(s[v+6],s[v+7],s[v+8]),k.set(o[M+0],o[M+1]),F.set(o[M+2],o[M+3]),w.set(o[M+4],o[M+5]),H.copy(R).add(C).add(E).divideScalar(3);const N=_(H);b(k,M+0,R,N),b(F,M+2,C,N),b(w,M+4,E,N)}}function b(R,C,E,H){H<0&&R.x===1&&(o[C]=R.x-1),E.x===0&&E.z===0&&(o[C]=H/2/Math.PI+.5)}function _(R){return Math.atan2(R.z,-R.x)}function p(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mc(e.vertices,e.indices,e.radius,e.details)}}class Cs extends mc{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,r=1/n,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-n,0,-r,n,0,r,-n,0,r,n,-r,-n,0,-r,n,0,r,-n,0,r,n,0,-n,0,-r,n,0,-r,-n,0,r,n,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Cs(e.radius,e.detail)}}const aa=new O,oa=new O,yo=new O,la=new gn;class Sp extends en{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(Ur*t),o=e.getIndex(),l=e.getAttribute("position"),c=o?o.count:l.count,d=[0,0,0],u=["a","b","c"],h=new Array(3),f={},m=[];for(let x=0;x<c;x+=3){o?(d[0]=o.getX(x),d[1]=o.getX(x+1),d[2]=o.getX(x+2)):(d[0]=x,d[1]=x+1,d[2]=x+2);const{a:b,b:_,c:p}=la;if(b.fromBufferAttribute(l,d[0]),_.fromBufferAttribute(l,d[1]),p.fromBufferAttribute(l,d[2]),la.getNormal(yo),h[0]=`${Math.round(b.x*r)},${Math.round(b.y*r)},${Math.round(b.z*r)}`,h[1]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,h[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let R=0;R<3;R++){const C=(R+1)%3,E=h[R],H=h[C],k=la[u[R]],F=la[u[C]],w=`${E}_${H}`,v=`${H}_${E}`;v in f&&f[v]?(yo.dot(f[v].normal)<=s&&(m.push(k.x,k.y,k.z),m.push(F.x,F.y,F.z)),f[v]=null):w in f||(f[w]={index0:d[R],index1:d[C],normal:yo.clone()})}}for(const x in f)if(f[x]){const{index0:b,index1:_}=f[x];aa.fromBufferAttribute(l,b),oa.fromBufferAttribute(l,_),m.push(aa.x,aa.y,aa.z),m.push(oa.x,oa.y,oa.z)}this.setAttribute("position",new Nt(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class ci extends en{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const s=e/2,o=t/2,l=Math.floor(n),c=Math.floor(r),d=l+1,u=c+1,h=e/l,f=t/c,m=[],x=[],b=[],_=[];for(let p=0;p<u;p++){const R=p*f-o;for(let C=0;C<d;C++){const E=C*h-s;x.push(E,-R,0),b.push(0,0,1),_.push(C/l),_.push(1-p/c)}}for(let p=0;p<c;p++)for(let R=0;R<l;R++){const C=R+d*p,E=R+d*(p+1),H=R+1+d*(p+1),k=R+1+d*p;m.push(C,E,k),m.push(E,H,k)}this.setIndex(m),this.setAttribute("position",new Nt(x,3)),this.setAttribute("normal",new Nt(b,3)),this.setAttribute("uv",new Nt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ps extends en{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);const l=[],c=[],d=[],u=[];let h=e;const f=(t-e)/r,m=new O,x=new Ke;for(let b=0;b<=r;b++){for(let _=0;_<=n;_++){const p=s+_/n*o;m.x=h*Math.cos(p),m.y=h*Math.sin(p),c.push(m.x,m.y,m.z),d.push(0,0,1),x.x=(m.x/t+1)/2,x.y=(m.y/t+1)/2,u.push(x.x,x.y)}h+=f}for(let b=0;b<r;b++){const _=b*(n+1);for(let p=0;p<n;p++){const R=p+_,C=R,E=R+n+1,H=R+n+2,k=R+1;l.push(C,E,k),l.push(E,H,k)}}this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ps(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class za extends en{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+l,Math.PI);let d=0;const u=[],h=new O,f=new O,m=[],x=[],b=[],_=[];for(let p=0;p<=n;p++){const R=[],C=p/n;let E=0;p===0&&o===0?E=.5/t:p===n&&c===Math.PI&&(E=-.5/t);for(let H=0;H<=t;H++){const k=H/t;h.x=-e*Math.cos(r+k*s)*Math.sin(o+C*l),h.y=e*Math.cos(o+C*l),h.z=e*Math.sin(r+k*s)*Math.sin(o+C*l),x.push(h.x,h.y,h.z),f.copy(h).normalize(),b.push(f.x,f.y,f.z),_.push(k+E,1-C),R.push(d++)}u.push(R)}for(let p=0;p<n;p++)for(let R=0;R<t;R++){const C=u[p][R+1],E=u[p][R],H=u[p+1][R],k=u[p+1][R+1];(p!==0||o>0)&&m.push(C,E,k),(p!==n-1||c<Math.PI)&&m.push(E,H,k)}this.setIndex(m),this.setAttribute("position",new Nt(x,3)),this.setAttribute("normal",new Nt(b,3)),this.setAttribute("uv",new Nt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new za(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Gl extends Di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Du,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class yp extends Di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Mp extends Di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const md={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class bp{constructor(e,t,n){const r=this;let s=!1,o=0,l=0,c;const d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){l++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,l),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return d.push(u,h),this},this.removeHandler=function(u){const h=d.indexOf(u);return h!==-1&&d.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=d.length;h<f;h+=2){const m=d[h],x=d[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null}}}const Ep=new bp;class gc{constructor(e){this.manager=e!==void 0?e:Ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}gc.DEFAULT_MATERIAL_NAME="__DEFAULT";class Tp extends gc{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=md.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const l=ys("img");function c(){u(),md.add(e,this),t&&t(this),s.manager.itemEnd(e)}function d(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){l.removeEventListener("load",c,!1),l.removeEventListener("error",d,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),s.manager.itemStart(e),l.src=e,l}}class wp extends gc{constructor(e){super(e)}load(e,t,n,r){const s=new Qt,o=new Tp(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){s.image=l,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}}class _c extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Ap extends _c{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Mo=new At,gd=new O,_d=new O;class Yu{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fc,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(gd),_d.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_d),t.updateMatrixWorld(),Mo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Mo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Mo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const xd=new At,os=new O,bo=new O;class Rp extends Yu{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ke(4,2),this._viewportCount=6,this._viewports=[new Et(2,1,1,1),new Et(0,1,1,1),new Et(3,1,1,1),new Et(1,1,1,1),new Et(3,0,1,1),new Et(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),os.setFromMatrixPosition(e.matrixWorld),n.position.copy(os),bo.copy(n.position),bo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(bo),n.updateMatrixWorld(),r.makeTranslation(-os.x,-os.y,-os.z),xd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xd)}}class vd extends _c{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Rp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class qu extends Ou{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=n-e,o=n+e,l=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,o=s+d*this.view.width,l-=u*this.view.offsetY,c=l-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Cp extends Yu{constructor(){super(new qu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pp extends _c{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new Cp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Lp extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const Sd=new At;class Dp{constructor(e,t,n=0,r=1/0){this.ray=new Na(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new uc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Sd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Sd),this}intersectObject(e,t=!0,n=[]){return Vl(e,this,n,t),n.sort(yd),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Vl(e[r],this,n,t);return n.sort(yd),n}}function yd(i,e){return i.distance-e.distance}function Vl(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){const s=i.children;for(let o=0,l=s.length;o<l;o++)Vl(s[o],e,t,!0)}}function Md(i,e,t,n){const r=Ip(n);switch(t){case Tu:return i*e;case Au:return i*e;case Ru:return i*e*2;case Cu:return i*e/r.components*r.byteLength;case ac:return i*e/r.components*r.byteLength;case Pu:return i*e*2/r.components*r.byteLength;case oc:return i*e*2/r.components*r.byteLength;case wu:return i*e*3/r.components*r.byteLength;case Fn:return i*e*4/r.components*r.byteLength;case lc:return i*e*4/r.components*r.byteLength;case _a:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case va:case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:case gl:return Math.max(i,16)*Math.max(e,8)/4;case fl:case ml:return Math.max(i,8)*Math.max(e,8)/2;case _l:case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ya:case Ul:case kl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Lu:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Nl:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ip(i){switch(i){case li:case Mu:return{byteLength:1,components:1};case gs:case bu:case ws:return{byteLength:2,components:1};case rc:case sc:return{byteLength:2,components:4};case rr:case ic:case ti:return{byteLength:4,components:1};case Eu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function $u(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Up(i){const e=new WeakMap;function t(l,c){const d=l.array,u=l.usage,h=d.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,d,u),l.onUploadCallback();let m;if(d instanceof Float32Array)m=i.FLOAT;else if(d instanceof Uint16Array)l.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=i.SHORT;else if(d instanceof Uint32Array)m=i.UNSIGNED_INT;else if(d instanceof Int32Array)m=i.INT;else if(d instanceof Int8Array)m=i.BYTE;else if(d instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,d){const u=c.array,h=c.updateRanges;if(i.bindBuffer(d,l),h.length===0)i.bufferSubData(d,0,u);else{h.sort((m,x)=>m.start-x.start);let f=0;for(let m=1;m<h.length;m++){const x=h[f],b=h[m];b.start<=x.start+x.count+1?x.count=Math.max(x.count,b.start+b.count-x.start):(++f,h[f]=b)}h.length=f+1;for(let m=0,x=h.length;m<x;m++){const b=h[m];i.bufferSubData(d,b.start*u.BYTES_PER_ELEMENT,u,b.start,b.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,c),d.version=l.version}}return{get:r,remove:s,update:o}}var kp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fp=`#ifdef USE_ALPHAHASH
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
#endif`,Np=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Op=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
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
#endif`,Gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vp=`#ifdef USE_BATCHING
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
#endif`,Wp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qp=`#ifdef USE_IRIDESCENCE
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
#endif`,$p=`#ifdef USE_BUMPMAP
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
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,em=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,im=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rm=`#define PI 3.141592653589793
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
} // validated`,sm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,am=`vec3 transformedNormal = objectNormal;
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
#endif`,om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,um="gl_FragColor = linearToOutputTexel( gl_FragColor );",hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mm=`#ifdef USE_GRADIENTMAP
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
}`,bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Em=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wm=`uniform bool receiveShadow;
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
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dm=`PhysicalMaterial material;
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
#endif`,Im=`struct PhysicalMaterial {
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
}`,Um=`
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wm=`#if defined( USE_POINTS_UV )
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
#endif`,Xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$m=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`#ifdef USE_MORPHTARGETS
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
#endif`,jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,i0=`#ifdef USE_NORMALMAP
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
#endif`,r0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v0=`float getShadowMask() {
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
}`,S0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,M0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,E0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,A0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,C0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const U0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,k0=`uniform sampler2D t2D;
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
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,H0=`#if DEPTH_PACKING == 3200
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
}`,G0=`#define DISTANCE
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
}`,V0=`#define DISTANCE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`uniform float scale;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,q0=`#include <common>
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
}`,$0=`uniform vec3 diffuse;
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
}`,K0=`#define LAMBERT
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
}`,j0=`#define LAMBERT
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
}`,J0=`#define MATCAP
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
}`,Q0=`#define MATCAP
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
}`,eg=`#define NORMAL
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
}`,tg=`#define NORMAL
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
}`,ng=`#define PHONG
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
}`,ig=`#define PHONG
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
}`,rg=`#define STANDARD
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
}`,sg=`#define STANDARD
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
}`,ag=`#define TOON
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
}`,og=`#define TOON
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
}`,lg=`uniform float size;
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
}`,cg=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,ug=`uniform vec3 color;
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
}`,hg=`uniform float rotation;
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
}`,fg=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:kp,alphahash_pars_fragment:Fp,alphamap_fragment:Np,alphamap_pars_fragment:Bp,alphatest_fragment:zp,alphatest_pars_fragment:Op,aomap_fragment:Hp,aomap_pars_fragment:Gp,batching_pars_vertex:Vp,batching_vertex:Wp,begin_vertex:Xp,beginnormal_vertex:Zp,bsdfs:Yp,iridescence_fragment:qp,bumpmap_pars_fragment:$p,clipping_planes_fragment:Kp,clipping_planes_pars_fragment:jp,clipping_planes_pars_vertex:Jp,clipping_planes_vertex:Qp,color_fragment:em,color_pars_fragment:tm,color_pars_vertex:nm,color_vertex:im,common:rm,cube_uv_reflection_fragment:sm,defaultnormal_vertex:am,displacementmap_pars_vertex:om,displacementmap_vertex:lm,emissivemap_fragment:cm,emissivemap_pars_fragment:dm,colorspace_fragment:um,colorspace_pars_fragment:hm,envmap_fragment:fm,envmap_common_pars_fragment:pm,envmap_pars_fragment:mm,envmap_pars_vertex:gm,envmap_physical_pars_fragment:Am,envmap_vertex:_m,fog_vertex:xm,fog_pars_vertex:vm,fog_fragment:Sm,fog_pars_fragment:ym,gradientmap_pars_fragment:Mm,lightmap_pars_fragment:bm,lights_lambert_fragment:Em,lights_lambert_pars_fragment:Tm,lights_pars_begin:wm,lights_toon_fragment:Rm,lights_toon_pars_fragment:Cm,lights_phong_fragment:Pm,lights_phong_pars_fragment:Lm,lights_physical_fragment:Dm,lights_physical_pars_fragment:Im,lights_fragment_begin:Um,lights_fragment_maps:km,lights_fragment_end:Fm,logdepthbuf_fragment:Nm,logdepthbuf_pars_fragment:Bm,logdepthbuf_pars_vertex:zm,logdepthbuf_vertex:Om,map_fragment:Hm,map_pars_fragment:Gm,map_particle_fragment:Vm,map_particle_pars_fragment:Wm,metalnessmap_fragment:Xm,metalnessmap_pars_fragment:Zm,morphinstance_vertex:Ym,morphcolor_vertex:qm,morphnormal_vertex:$m,morphtarget_pars_vertex:Km,morphtarget_vertex:jm,normal_fragment_begin:Jm,normal_fragment_maps:Qm,normal_pars_fragment:e0,normal_pars_vertex:t0,normal_vertex:n0,normalmap_pars_fragment:i0,clearcoat_normal_fragment_begin:r0,clearcoat_normal_fragment_maps:s0,clearcoat_pars_fragment:a0,iridescence_pars_fragment:o0,opaque_fragment:l0,packing:c0,premultiplied_alpha_fragment:d0,project_vertex:u0,dithering_fragment:h0,dithering_pars_fragment:f0,roughnessmap_fragment:p0,roughnessmap_pars_fragment:m0,shadowmap_pars_fragment:g0,shadowmap_pars_vertex:_0,shadowmap_vertex:x0,shadowmask_pars_fragment:v0,skinbase_vertex:S0,skinning_pars_vertex:y0,skinning_vertex:M0,skinnormal_vertex:b0,specularmap_fragment:E0,specularmap_pars_fragment:T0,tonemapping_fragment:w0,tonemapping_pars_fragment:A0,transmission_fragment:R0,transmission_pars_fragment:C0,uv_pars_fragment:P0,uv_pars_vertex:L0,uv_vertex:D0,worldpos_vertex:I0,background_vert:U0,background_frag:k0,backgroundCube_vert:F0,backgroundCube_frag:N0,cube_vert:B0,cube_frag:z0,depth_vert:O0,depth_frag:H0,distanceRGBA_vert:G0,distanceRGBA_frag:V0,equirect_vert:W0,equirect_frag:X0,linedashed_vert:Z0,linedashed_frag:Y0,meshbasic_vert:q0,meshbasic_frag:$0,meshlambert_vert:K0,meshlambert_frag:j0,meshmatcap_vert:J0,meshmatcap_frag:Q0,meshnormal_vert:eg,meshnormal_frag:tg,meshphong_vert:ng,meshphong_frag:ig,meshphysical_vert:rg,meshphysical_frag:sg,meshtoon_vert:ag,meshtoon_frag:og,points_vert:lg,points_frag:cg,shadow_vert:dg,shadow_frag:ug,sprite_vert:hg,sprite_frag:fg},Me={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},Gn={basic:{uniforms:rn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:rn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:rn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:rn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:rn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Fe(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:rn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:rn([Me.points,Me.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:rn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:rn([Me.common,Me.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:rn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:rn([Me.sprite,Me.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:rn([Me.common,Me.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:rn([Me.lights,Me.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};Gn.physical={uniforms:rn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const ca={r:0,b:0,g:0},zi=new Xn,pg=new At;function mg(i,e,t,n,r,s,o){const l=new Fe(0);let c=s===!0?0:1,d,u,h=null,f=0,m=null;function x(C){let E=C.isScene===!0?C.background:null;return E&&E.isTexture&&(E=(C.backgroundBlurriness>0?t:e).get(E)),E}function b(C){let E=!1;const H=x(C);H===null?p(l,c):H&&H.isColor&&(p(H,1),E=!0);const k=i.xr.getEnvironmentBlendMode();k==="additive"?n.buffers.color.setClear(0,0,0,1,o):k==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(C,E){const H=x(E);H&&(H.isCubeTexture||H.mapping===Fa)?(u===void 0&&(u=new yt(new ar(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:Wr(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(k,F,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),zi.copy(E.backgroundRotation),zi.x*=-1,zi.y*=-1,zi.z*=-1,H.isCubeTexture&&H.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),u.material.uniforms.envMap.value=H,u.material.uniforms.flipEnvMap.value=H.isCubeTexture&&H.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(pg.makeRotationFromEuler(zi)),u.material.toneMapped=_t.getTransfer(H.colorSpace)!==bt,(h!==H||f!==H.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,h=H,f=H.version,m=i.toneMapping),u.layers.enableAll(),C.unshift(u,u.geometry,u.material,0,0,null)):H&&H.isTexture&&(d===void 0&&(d=new yt(new ci(2,2),new Pi({name:"BackgroundMaterial",uniforms:Wr(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:Ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=H,d.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,d.material.toneMapped=_t.getTransfer(H.colorSpace)!==bt,H.matrixAutoUpdate===!0&&H.updateMatrix(),d.material.uniforms.uvTransform.value.copy(H.matrix),(h!==H||f!==H.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,h=H,f=H.version,m=i.toneMapping),d.layers.enableAll(),C.unshift(d,d.geometry,d.material,0,0,null))}function p(C,E){C.getRGB(ca,zu(i)),n.buffers.color.setClear(ca.r,ca.g,ca.b,E,o)}function R(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return l},setClearColor:function(C,E=1){l.set(C),c=E,p(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(C){c=C,p(l,c)},render:b,addToRenderList:_,dispose:R}}function gg(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null);let s=r,o=!1;function l(M,N,q,$,se){let oe=!1;const ae=h($,q,N);s!==ae&&(s=ae,d(s.object)),oe=m(M,$,q,se),oe&&x(M,$,q,se),se!==null&&e.update(se,i.ELEMENT_ARRAY_BUFFER),(oe||o)&&(o=!1,E(M,N,q,$),se!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function c(){return i.createVertexArray()}function d(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,N,q){const $=q.wireframe===!0;let se=n[M.id];se===void 0&&(se={},n[M.id]=se);let oe=se[N.id];oe===void 0&&(oe={},se[N.id]=oe);let ae=oe[$];return ae===void 0&&(ae=f(c()),oe[$]=ae),ae}function f(M){const N=[],q=[],$=[];for(let se=0;se<t;se++)N[se]=0,q[se]=0,$[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:q,attributeDivisors:$,object:M,attributes:{},index:null}}function m(M,N,q,$){const se=s.attributes,oe=N.attributes;let ae=0;const he=q.getAttributes();for(const ne in he)if(he[ne].location>=0){const ge=se[ne];let we=oe[ne];if(we===void 0&&(ne==="instanceMatrix"&&M.instanceMatrix&&(we=M.instanceMatrix),ne==="instanceColor"&&M.instanceColor&&(we=M.instanceColor)),ge===void 0||ge.attribute!==we||we&&ge.data!==we.data)return!0;ae++}return s.attributesNum!==ae||s.index!==$}function x(M,N,q,$){const se={},oe=N.attributes;let ae=0;const he=q.getAttributes();for(const ne in he)if(he[ne].location>=0){let ge=oe[ne];ge===void 0&&(ne==="instanceMatrix"&&M.instanceMatrix&&(ge=M.instanceMatrix),ne==="instanceColor"&&M.instanceColor&&(ge=M.instanceColor));const we={};we.attribute=ge,ge&&ge.data&&(we.data=ge.data),se[ne]=we,ae++}s.attributes=se,s.attributesNum=ae,s.index=$}function b(){const M=s.newAttributes;for(let N=0,q=M.length;N<q;N++)M[N]=0}function _(M){p(M,0)}function p(M,N){const q=s.newAttributes,$=s.enabledAttributes,se=s.attributeDivisors;q[M]=1,$[M]===0&&(i.enableVertexAttribArray(M),$[M]=1),se[M]!==N&&(i.vertexAttribDivisor(M,N),se[M]=N)}function R(){const M=s.newAttributes,N=s.enabledAttributes;for(let q=0,$=N.length;q<$;q++)N[q]!==M[q]&&(i.disableVertexAttribArray(q),N[q]=0)}function C(M,N,q,$,se,oe,ae){ae===!0?i.vertexAttribIPointer(M,N,q,se,oe):i.vertexAttribPointer(M,N,q,$,se,oe)}function E(M,N,q,$){b();const se=$.attributes,oe=q.getAttributes(),ae=N.defaultAttributeValues;for(const he in oe){const ne=oe[he];if(ne.location>=0){let pe=se[he];if(pe===void 0&&(he==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),he==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor)),pe!==void 0){const ge=pe.normalized,we=pe.itemSize,je=e.get(pe);if(je===void 0)continue;const ct=je.buffer,le=je.type,ve=je.bytesPerElement,Ce=le===i.INT||le===i.UNSIGNED_INT||pe.gpuType===ic;if(pe.isInterleavedBufferAttribute){const Se=pe.data,ie=Se.stride,st=pe.offset;if(Se.isInstancedInterleavedBuffer){for(let ze=0;ze<ne.locationSize;ze++)p(ne.location+ze,Se.meshPerAttribute);M.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let ze=0;ze<ne.locationSize;ze++)_(ne.location+ze);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let ze=0;ze<ne.locationSize;ze++)C(ne.location+ze,we/ne.locationSize,le,ge,ie*ve,(st+we/ne.locationSize*ze)*ve,Ce)}else{if(pe.isInstancedBufferAttribute){for(let Se=0;Se<ne.locationSize;Se++)p(ne.location+Se,pe.meshPerAttribute);M.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Se=0;Se<ne.locationSize;Se++)_(ne.location+Se);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let Se=0;Se<ne.locationSize;Se++)C(ne.location+Se,we/ne.locationSize,le,ge,we*ve,we/ne.locationSize*Se*ve,Ce)}}else if(ae!==void 0){const ge=ae[he];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(ne.location,ge);break;case 3:i.vertexAttrib3fv(ne.location,ge);break;case 4:i.vertexAttrib4fv(ne.location,ge);break;default:i.vertexAttrib1fv(ne.location,ge)}}}}R()}function H(){w();for(const M in n){const N=n[M];for(const q in N){const $=N[q];for(const se in $)u($[se].object),delete $[se];delete N[q]}delete n[M]}}function k(M){if(n[M.id]===void 0)return;const N=n[M.id];for(const q in N){const $=N[q];for(const se in $)u($[se].object),delete $[se];delete N[q]}delete n[M.id]}function F(M){for(const N in n){const q=n[N];if(q[M.id]===void 0)continue;const $=q[M.id];for(const se in $)u($[se].object),delete $[se];delete q[M.id]}}function w(){v(),o=!0,s!==r&&(s=r,d(s.object))}function v(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:w,resetDefaultState:v,dispose:H,releaseStatesOfGeometry:k,releaseStatesOfProgram:F,initAttributes:b,enableAttribute:_,disableUnusedAttributes:R}}function _g(i,e,t){let n;function r(d){n=d}function s(d,u){i.drawArrays(n,d,u),t.update(u,n,1)}function o(d,u,h){h!==0&&(i.drawArraysInstanced(n,d,u,h),t.update(u,n,h))}function l(d,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,d,0,u,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x];t.update(m,n,1)}function c(d,u,h,f){if(h===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<d.length;x++)o(d[x],u[x],f[x]);else{m.multiDrawArraysInstancedWEBGL(n,d,0,u,0,f,0,h);let x=0;for(let b=0;b<h;b++)x+=u[b]*f[b];t.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function xg(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const F=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(F.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(F){return!(F!==Fn&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(F){const w=F===ws&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(F!==li&&n.convert(F)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&F!==ti&&!w)}function c(F){if(F==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";F="mediump"}return F==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const u=c(d);u!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),H=x>0,k=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:d,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:x,maxTextureSize:b,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:R,maxVaryings:C,maxFragmentUniforms:E,vertexTextures:H,maxSamples:k}}function vg(i){const e=this;let t=null,n=0,r=!1,s=!1;const o=new Gi,l=new Je,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||n!==0||r;return r=f,n=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){const x=h.clippingPlanes,b=h.clipIntersection,_=h.clipShadows,p=i.get(h);if(!r||x===null||x.length===0||s&&!_)s?u(null):d();else{const R=s?0:n,C=R*4;let E=p.clippingState||null;c.value=E,E=u(x,f,C,m);for(let H=0;H!==C;++H)E[H]=t[H];p.clippingState=E,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=R}};function d(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,m,x){const b=h!==null?h.length:0;let _=null;if(b!==0){if(_=c.value,x!==!0||_===null){const p=m+b*4,R=f.matrixWorldInverse;l.getNormalMatrix(R),(_===null||_.length<p)&&(_=new Float32Array(p));for(let C=0,E=m;C!==b;++C,E+=4)o.copy(h[C]).applyMatrix4(R,l),o.normal.toArray(_,E),_[E+3]=o.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,_}}function Sg(i){let e=new WeakMap;function t(o,l){return l===dl?o.mapping=Hr:l===ul&&(o.mapping=Gr),o}function n(o){if(o&&o.isTexture){const l=o.mapping;if(l===dl||l===ul)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const d=new hp(c.height);return d.fromEquirectangularTexture(i,o),e.set(o,d),o.addEventListener("dispose",r),t(d.texture,o.mapping)}else return null}}return o}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const Pr=4,bd=[.125,.215,.35,.446,.526,.582],Xi=20,Eo=new qu,Ed=new Fe;let To=null,wo=0,Ao=0,Ro=!1;const Vi=(1+Math.sqrt(5))/2,wr=1/Vi,Td=[new O(-Vi,wr,0),new O(Vi,wr,0),new O(-wr,0,Vi),new O(wr,0,Vi),new O(0,Vi,-wr),new O(0,Vi,wr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],yg=new O;class wd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){const{size:o=256,position:l=yg}=s;To=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,l),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(To,wo,Ao),this._renderer.xr.enabled=Ro,e.scissorTest=!1,da(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hr||e.mapping===Gr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),To=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Ao=this._renderer.getActiveMipmapLevel(),Ro=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:ws,format:Fn,colorSpace:Vr,depthBuffer:!1},r=Ad(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ad(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mg(s)),this._blurMaterial=bg(s,e,t)}return r}_compileMaterial(e){const t=new yt(this._lodPlanes[0],e);this._renderer.compile(t,Eo)}_sceneToCubeUV(e,t,n,r,s){const c=new mn(90,1,t,n),d=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,m=h.toneMapping;h.getClearColor(Ed),h.toneMapping=Ai,h.autoClear=!1;const x=new It({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),b=new yt(new ar,x);let _=!1;const p=e.background;p?p.isColor&&(x.color.copy(p),e.background=null,_=!0):(x.color.copy(Ed),_=!0);for(let R=0;R<6;R++){const C=R%3;C===0?(c.up.set(0,d[R],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[R],s.y,s.z)):C===1?(c.up.set(0,0,d[R]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[R],s.z)):(c.up.set(0,d[R],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[R]));const E=this._cubeSize;da(r,C*E,R>2?E:0,E,E),h.setRenderTarget(r),_&&h.render(b,c),h.render(e,c)}b.geometry.dispose(),b.material.dispose(),h.toneMapping=m,h.autoClear=f,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===Hr||e.mapping===Gr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rd());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new yt(this._lodPlanes[0],s),l=s.uniforms;l.envMap.value=e;const c=this._cubeSize;da(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Eo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),l=Td[(r-s-1)%Td.length];this._blur(e,s-1,s,o,l)}t.autoClear=n}_blur(e,t,n,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,l){const c=this._renderer,d=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new yt(this._lodPlanes[r],d),f=d.uniforms,m=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Xi-1),b=s/x,_=isFinite(s)?1+Math.floor(u*b):Xi;_>Xi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Xi}`);const p=[];let R=0;for(let F=0;F<Xi;++F){const w=F/b,v=Math.exp(-w*w/2);p.push(v),F===0?R+=v:F<_&&(R+=2*v)}for(let F=0;F<p.length;F++)p[F]=p[F]/R;f.envMap.value=e.texture,f.samples.value=_,f.weights.value=p,f.latitudinal.value=o==="latitudinal",l&&(f.poleAxis.value=l);const{_lodMax:C}=this;f.dTheta.value=x,f.mipInt.value=C-n;const E=this._sizeLods[r],H=3*E*(r>C-Pr?r-C+Pr:0),k=4*(this._cubeSize-E);da(t,H,k,3*E,2*E),c.setRenderTarget(t),c.render(h,Eo)}}function Mg(i){const e=[],t=[],n=[];let r=i;const s=i-Pr+1+bd.length;for(let o=0;o<s;o++){const l=Math.pow(2,r);t.push(l);let c=1/l;o>i-Pr?c=bd[o-i+Pr-1]:o===0&&(c=0),n.push(c);const d=1/(l-2),u=-d,h=1+d,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,x=6,b=3,_=2,p=1,R=new Float32Array(b*x*m),C=new Float32Array(_*x*m),E=new Float32Array(p*x*m);for(let k=0;k<m;k++){const F=k%3*2/3-1,w=k>2?0:-1,v=[F,w,0,F+2/3,w,0,F+2/3,w+1,0,F,w,0,F+2/3,w+1,0,F,w+1,0];R.set(v,b*x*k),C.set(f,_*x*k);const M=[k,k,k,k,k,k];E.set(M,p*x*k)}const H=new en;H.setAttribute("position",new En(R,b)),H.setAttribute("uv",new En(C,_)),H.setAttribute("faceIndex",new En(E,p)),e.push(H),r>Pr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ad(i,e,t){const n=new sr(i,e,t);return n.texture.mapping=Fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function da(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function bg(i,e,t){const n=new Float32Array(Xi),r=new O(0,1,0);return new Pi({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:xc(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Rd(){return new Pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xc(),fragmentShader:`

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
		`,blending:wi,depthTest:!1,depthWrite:!1})}function Cd(){return new Pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:wi,depthTest:!1,depthWrite:!1})}function xc(){return`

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
	`}function Eg(i){let e=new WeakMap,t=null;function n(l){if(l&&l.isTexture){const c=l.mapping,d=c===dl||c===ul,u=c===Hr||c===Gr;if(d||u){let h=e.get(l);const f=h!==void 0?h.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return t===null&&(t=new wd(i)),h=d?t.fromEquirectangular(l,h):t.fromCubemap(l,h),h.texture.pmremVersion=l.pmremVersion,e.set(l,h),h.texture;if(h!==void 0)return h.texture;{const m=l.image;return d&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new wd(i)),h=d?t.fromEquirectangular(l):t.fromCubemap(l),h.texture.pmremVersion=l.pmremVersion,e.set(l,h),l.addEventListener("dispose",s),h.texture):null}}}return l}function r(l){let c=0;const d=6;for(let u=0;u<d;u++)l[u]!==void 0&&c++;return c===d}function s(l){const c=l.target;c.removeEventListener("dispose",s);const d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Tg(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&Ma("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function wg(i,e,t,n){const r={},s=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",o),delete r[f.id];const m=s.get(f);m&&(e.remove(m),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function l(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(h){const f=h.attributes;for(const m in f)e.update(f[m],i.ARRAY_BUFFER)}function d(h){const f=[],m=h.index,x=h.attributes.position;let b=0;if(m!==null){const R=m.array;b=m.version;for(let C=0,E=R.length;C<E;C+=3){const H=R[C+0],k=R[C+1],F=R[C+2];f.push(H,k,k,F,F,H)}}else if(x!==void 0){const R=x.array;b=x.version;for(let C=0,E=R.length/3-1;C<E;C+=3){const H=C+0,k=C+1,F=C+2;f.push(H,k,k,F,F,H)}}else return;const _=new(Uu(f)?Bu:Nu)(f,1);_.version=b;const p=s.get(h);p&&e.remove(p),s.set(h,_)}function u(h){const f=s.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&d(h)}else d(h);return s.get(h)}return{get:l,update:c,getWireframeAttribute:u}}function Ag(i,e,t){let n;function r(f){n=f}let s,o;function l(f){s=f.type,o=f.bytesPerElement}function c(f,m){i.drawElements(n,m,s,f*o),t.update(m,n,1)}function d(f,m,x){x!==0&&(i.drawElementsInstanced(n,m,s,f*o,x),t.update(m,n,x))}function u(f,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,f,0,x);let _=0;for(let p=0;p<x;p++)_+=m[p];t.update(_,n,1)}function h(f,m,x,b){if(x===0)return;const _=e.get("WEBGL_multi_draw");if(_===null)for(let p=0;p<f.length;p++)d(f[p]/o,m[p],b[p]);else{_.multiDrawElementsInstancedWEBGL(n,m,0,s,f,0,b,0,x);let p=0;for(let R=0;R<x;R++)p+=m[R]*b[R];t.update(p,n,1)}}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Rg(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,l){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=l*(s/3);break;case i.LINES:t.lines+=l*(s/2);break;case i.LINE_STRIP:t.lines+=l*(s-1);break;case i.LINE_LOOP:t.lines+=l*s;break;case i.POINTS:t.points+=l*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Cg(i,e,t){const n=new WeakMap,r=new Et;function s(o,l,c){const d=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(l);if(f===void 0||f.count!==h){let M=function(){w.dispose(),n.delete(l),l.removeEventListener("dispose",M)};var m=M;f!==void 0&&f.texture.dispose();const x=l.morphAttributes.position!==void 0,b=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],R=l.morphAttributes.normal||[],C=l.morphAttributes.color||[];let E=0;x===!0&&(E=1),b===!0&&(E=2),_===!0&&(E=3);let H=l.attributes.position.count*E,k=1;H>e.maxTextureSize&&(k=Math.ceil(H/e.maxTextureSize),H=e.maxTextureSize);const F=new Float32Array(H*k*4*h),w=new ku(F,H,k,h);w.type=ti,w.needsUpdate=!0;const v=E*4;for(let N=0;N<h;N++){const q=p[N],$=R[N],se=C[N],oe=H*k*4*N;for(let ae=0;ae<q.count;ae++){const he=ae*v;x===!0&&(r.fromBufferAttribute(q,ae),F[oe+he+0]=r.x,F[oe+he+1]=r.y,F[oe+he+2]=r.z,F[oe+he+3]=0),b===!0&&(r.fromBufferAttribute($,ae),F[oe+he+4]=r.x,F[oe+he+5]=r.y,F[oe+he+6]=r.z,F[oe+he+7]=0),_===!0&&(r.fromBufferAttribute(se,ae),F[oe+he+8]=r.x,F[oe+he+9]=r.y,F[oe+he+10]=r.z,F[oe+he+11]=se.itemSize===4?r.w:1)}}f={count:h,texture:w,size:new Ke(H,k)},n.set(l,f),l.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let x=0;for(let _=0;_<d.length;_++)x+=d[_];const b=l.morphTargetsRelative?1:1-x;c.getUniforms().setValue(i,"morphTargetBaseInfluence",b),c.getUniforms().setValue(i,"morphTargetInfluences",d)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Pg(i,e,t,n){let r=new WeakMap;function s(c){const d=n.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return h}function o(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:o}}const Ku=new Qt,Pd=new Zu(1,1),ju=new ku,Ju=new $f,Qu=new Hu,Ld=[],Dd=[],Id=new Float32Array(16),Ud=new Float32Array(9),kd=new Float32Array(4);function $r(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let s=Ld[r];if(s===void 0&&(s=new Float32Array(r),Ld[r]=s),e!==0){n.toArray(s,0);for(let o=1,l=0;o!==e;++o)l+=t,i[o].toArray(s,l)}return s}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Vt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Oa(i,e){let t=Dd[e];t===void 0&&(t=new Int32Array(e),Dd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Lg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Dg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Vt(t,e)}}function Ig(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Vt(t,e)}}function Ug(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Vt(t,e)}}function kg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;kd.set(n),i.uniformMatrix2fv(this.addr,!1,kd),Vt(t,n)}}function Fg(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Ud.set(n),i.uniformMatrix3fv(this.addr,!1,Ud),Vt(t,n)}}function Ng(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Id.set(n),i.uniformMatrix4fv(this.addr,!1,Id),Vt(t,n)}}function Bg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function zg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Vt(t,e)}}function Og(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Vt(t,e)}}function Hg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Vt(t,e)}}function Gg(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Vg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Vt(t,e)}}function Wg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Vt(t,e)}}function Xg(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Vt(t,e)}}function Zg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Pd.compareFunction=Iu,s=Pd):s=Ku,t.setTexture2D(e||s,r)}function Yg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Ju,r)}function qg(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||Qu,r)}function $g(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ju,r)}function Kg(i){switch(i){case 5126:return Lg;case 35664:return Dg;case 35665:return Ig;case 35666:return Ug;case 35674:return kg;case 35675:return Fg;case 35676:return Ng;case 5124:case 35670:return Bg;case 35667:case 35671:return zg;case 35668:case 35672:return Og;case 35669:case 35673:return Hg;case 5125:return Gg;case 36294:return Vg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return qg;case 36289:case 36303:case 36311:case 36292:return $g}}function jg(i,e){i.uniform1fv(this.addr,e)}function Jg(i,e){const t=$r(e,this.size,2);i.uniform2fv(this.addr,t)}function Qg(i,e){const t=$r(e,this.size,3);i.uniform3fv(this.addr,t)}function e_(i,e){const t=$r(e,this.size,4);i.uniform4fv(this.addr,t)}function t_(i,e){const t=$r(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function n_(i,e){const t=$r(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function i_(i,e){const t=$r(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function r_(i,e){i.uniform1iv(this.addr,e)}function s_(i,e){i.uniform2iv(this.addr,e)}function a_(i,e){i.uniform3iv(this.addr,e)}function o_(i,e){i.uniform4iv(this.addr,e)}function l_(i,e){i.uniform1uiv(this.addr,e)}function c_(i,e){i.uniform2uiv(this.addr,e)}function d_(i,e){i.uniform3uiv(this.addr,e)}function u_(i,e){i.uniform4uiv(this.addr,e)}function h_(i,e,t){const n=this.cache,r=e.length,s=Oa(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Vt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Ku,s[o])}function f_(i,e,t){const n=this.cache,r=e.length,s=Oa(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Vt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Ju,s[o])}function p_(i,e,t){const n=this.cache,r=e.length,s=Oa(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Vt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Qu,s[o])}function m_(i,e,t){const n=this.cache,r=e.length,s=Oa(t,r);Gt(n,s)||(i.uniform1iv(this.addr,s),Vt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||ju,s[o])}function g_(i){switch(i){case 5126:return jg;case 35664:return Jg;case 35665:return Qg;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return r_;case 35667:case 35671:return s_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return c_;case 36295:return d_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}class __{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Kg(t.type)}}class x_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g_(t.type)}}class v_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const l=r[s];l.setValue(e,t[l.id],n)}}}const Co=/(\w+)(\])?(\[|\.)?/g;function Fd(i,e){i.seq.push(e),i.map[e.id]=e}function S_(i,e,t){const n=i.name,r=n.length;for(Co.lastIndex=0;;){const s=Co.exec(n),o=Co.lastIndex;let l=s[1];const c=s[2]==="]",d=s[3];if(c&&(l=l|0),d===void 0||d==="["&&o+2===r){Fd(t,d===void 0?new __(l,i,e):new x_(l,i,e));break}else{let h=t.map[l];h===void 0&&(h=new v_(l),Fd(t,h)),t=h}}}class ba{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);S_(s,o,this)}}setValue(e,t,n,r){const s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){const l=t[s],c=n[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&n.push(o)}return n}}function Nd(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const y_=37297;let M_=0;function b_(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const l=o+1;n.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return n.join(`
`)}const Bd=new Je;function E_(i){_t._getMatrix(Bd,_t.workingColorSpace,i);const e=`mat3( ${Bd.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case Ra:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function zd(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+b_(i.getShaderSource(e),o)}else return r}function T_(i,e){const t=E_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function w_(i,e){let t;switch(e){case of:t="Linear";break;case lf:t="Reinhard";break;case cf:t="Cineon";break;case Su:t="ACESFilmic";break;case uf:t="AgX";break;case hf:t="Neutral";break;case df:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ua=new O;function A_(){_t.getLuminanceCoefficients(ua);const i=ua.x.toFixed(4),e=ua.y.toFixed(4),t=ua.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function R_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ds).join(`
`)}function C_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function P_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const s=i.getActiveAttrib(e,r),o=s.name;let l=1;s.type===i.FLOAT_MAT2&&(l=2),s.type===i.FLOAT_MAT3&&(l=3),s.type===i.FLOAT_MAT4&&(l=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:l}}return t}function ds(i){return i!==""}function Od(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const L_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wl(i){return i.replace(L_,I_)}const D_=new Map;function I_(i,e){let t=Qe[e];if(t===void 0){const n=D_.get(e);if(n!==void 0)t=Qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Wl(t)}const U_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gd(i){return i.replace(U_,k_)}function k_(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Vd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function F_(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_u?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===xu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(e="SHADOWMAP_TYPE_VSM"),e}function N_(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hr:case Gr:e="ENVMAP_TYPE_CUBE";break;case Fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function B_(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Gr:e="ENVMAP_MODE_REFRACTION";break}return e}function z_(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vu:e="ENVMAP_BLENDING_MULTIPLY";break;case sf:e="ENVMAP_BLENDING_MIX";break;case af:e="ENVMAP_BLENDING_ADD";break}return e}function O_(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function H_(i,e,t,n){const r=i.getContext(),s=t.defines;let o=t.vertexShader,l=t.fragmentShader;const c=F_(t),d=N_(t),u=B_(t),h=z_(t),f=O_(t),m=R_(t),x=C_(s),b=r.createProgram();let _,p,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ds).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(ds).join(`
`),p.length>0&&(p+=`
`)):(_=[Vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ds).join(`
`),p=[Vd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ai?"#define TONE_MAPPING":"",t.toneMapping!==Ai?Qe.tonemapping_pars_fragment:"",t.toneMapping!==Ai?w_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,T_("linearToOutputTexel",t.outputColorSpace),A_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ds).join(`
`)),o=Wl(o),o=Od(o,t),o=Hd(o,t),l=Wl(l),l=Od(l,t),l=Hd(l,t),o=Gd(o),l=Gd(l),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,_=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===Gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const C=R+_+o,E=R+p+l,H=Nd(r,r.VERTEX_SHADER,C),k=Nd(r,r.FRAGMENT_SHADER,E);r.attachShader(b,H),r.attachShader(b,k),t.index0AttributeName!==void 0?r.bindAttribLocation(b,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(b,0,"position"),r.linkProgram(b);function F(N){if(i.debug.checkShaderErrors){const q=r.getProgramInfoLog(b).trim(),$=r.getShaderInfoLog(H).trim(),se=r.getShaderInfoLog(k).trim();let oe=!0,ae=!0;if(r.getProgramParameter(b,r.LINK_STATUS)===!1)if(oe=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,b,H,k);else{const he=zd(r,H,"vertex"),ne=zd(r,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(b,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+q+`
`+he+`
`+ne)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):($===""||se==="")&&(ae=!1);ae&&(N.diagnostics={runnable:oe,programLog:q,vertexShader:{log:$,prefix:_},fragmentShader:{log:se,prefix:p}})}r.deleteShader(H),r.deleteShader(k),w=new ba(r,b),v=P_(r,b)}let w;this.getUniforms=function(){return w===void 0&&F(this),w};let v;this.getAttributes=function(){return v===void 0&&F(this),v};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(b,y_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(b),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=M_++,this.cacheKey=e,this.usedTimes=1,this.program=b,this.vertexShader=H,this.fragmentShader=k,this}let G_=0;class V_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new W_(e),t.set(e,n)),n}}class W_{constructor(e){this.id=G_++,this.code=e,this.usedTimes=0}}function X_(i,e,t,n,r,s,o){const l=new uc,c=new V_,d=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function b(v){return d.add(v),v===0?"uv":`uv${v}`}function _(v,M,N,q,$){const se=q.fog,oe=$.geometry,ae=v.isMeshStandardMaterial?q.environment:null,he=(v.isMeshStandardMaterial?t:e).get(v.envMap||ae),ne=he&&he.mapping===Fa?he.image.height:null,pe=x[v.type];v.precision!==null&&(m=r.getMaxPrecision(v.precision),m!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",m,"instead."));const ge=oe.morphAttributes.position||oe.morphAttributes.normal||oe.morphAttributes.color,we=ge!==void 0?ge.length:0;let je=0;oe.morphAttributes.position!==void 0&&(je=1),oe.morphAttributes.normal!==void 0&&(je=2),oe.morphAttributes.color!==void 0&&(je=3);let ct,le,ve,Ce;if(pe){const He=Gn[pe];ct=He.vertexShader,le=He.fragmentShader}else ct=v.vertexShader,le=v.fragmentShader,c.update(v),ve=c.getVertexShaderID(v),Ce=c.getFragmentShaderID(v);const Se=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),st=$.isInstancedMesh===!0,ze=$.isBatchedMesh===!0,Lt=!!v.map,Tt=!!v.matcap,nt=!!he,B=!!v.aoMap,Yt=!!v.lightMap,ot=!!v.bumpMap,at=!!v.normalMap,Ie=!!v.displacementMap,dt=!!v.emissiveMap,De=!!v.metalnessMap,P=!!v.roughnessMap,g=v.anisotropy>0,a=v.clearcoat>0,S=v.dispersion>0,y=v.iridescence>0,A=v.sheen>0,G=v.transmission>0,W=g&&!!v.anisotropyMap,K=a&&!!v.clearcoatMap,me=a&&!!v.clearcoatNormalMap,j=a&&!!v.clearcoatRoughnessMap,ce=y&&!!v.iridescenceMap,D=y&&!!v.iridescenceThicknessMap,L=A&&!!v.sheenColorMap,z=A&&!!v.sheenRoughnessMap,X=!!v.specularMap,I=!!v.specularColorMap,ue=!!v.specularIntensityMap,U=G&&!!v.transmissionMap,re=G&&!!v.thicknessMap,V=!!v.gradientMap,Q=!!v.alphaMap,de=v.alphaTest>0,_e=!!v.alphaHash,Pe=!!v.extensions;let ye=Ai;v.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(ye=i.toneMapping);const Te={shaderID:pe,shaderType:v.type,shaderName:v.name,vertexShader:ct,fragmentShader:le,defines:v.defines,customVertexShaderID:ve,customFragmentShaderID:Ce,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:m,batching:ze,batchingColor:ze&&$._colorsTexture!==null,instancing:st,instancingColor:st&&$.instanceColor!==null,instancingMorph:st&&$.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Se===null?i.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:Vr,alphaToCoverage:!!v.alphaToCoverage,map:Lt,matcap:Tt,envMap:nt,envMapMode:nt&&he.mapping,envMapCubeUVHeight:ne,aoMap:B,lightMap:Yt,bumpMap:ot,normalMap:at,displacementMap:f&&Ie,emissiveMap:dt,normalMapObjectSpace:at&&v.normalMapType===gf,normalMapTangentSpace:at&&v.normalMapType===Du,metalnessMap:De,roughnessMap:P,anisotropy:g,anisotropyMap:W,clearcoat:a,clearcoatMap:K,clearcoatNormalMap:me,clearcoatRoughnessMap:j,dispersion:S,iridescence:y,iridescenceMap:ce,iridescenceThicknessMap:D,sheen:A,sheenColorMap:L,sheenRoughnessMap:z,specularMap:X,specularColorMap:I,specularIntensityMap:ue,transmission:G,transmissionMap:U,thicknessMap:re,gradientMap:V,opaque:v.transparent===!1&&v.blending===Ir&&v.alphaToCoverage===!1,alphaMap:Q,alphaTest:de,alphaHash:_e,combine:v.combine,mapUv:Lt&&b(v.map.channel),aoMapUv:B&&b(v.aoMap.channel),lightMapUv:Yt&&b(v.lightMap.channel),bumpMapUv:ot&&b(v.bumpMap.channel),normalMapUv:at&&b(v.normalMap.channel),displacementMapUv:Ie&&b(v.displacementMap.channel),emissiveMapUv:dt&&b(v.emissiveMap.channel),metalnessMapUv:De&&b(v.metalnessMap.channel),roughnessMapUv:P&&b(v.roughnessMap.channel),anisotropyMapUv:W&&b(v.anisotropyMap.channel),clearcoatMapUv:K&&b(v.clearcoatMap.channel),clearcoatNormalMapUv:me&&b(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&b(v.clearcoatRoughnessMap.channel),iridescenceMapUv:ce&&b(v.iridescenceMap.channel),iridescenceThicknessMapUv:D&&b(v.iridescenceThicknessMap.channel),sheenColorMapUv:L&&b(v.sheenColorMap.channel),sheenRoughnessMapUv:z&&b(v.sheenRoughnessMap.channel),specularMapUv:X&&b(v.specularMap.channel),specularColorMapUv:I&&b(v.specularColorMap.channel),specularIntensityMapUv:ue&&b(v.specularIntensityMap.channel),transmissionMapUv:U&&b(v.transmissionMap.channel),thicknessMapUv:re&&b(v.thicknessMap.channel),alphaMapUv:Q&&b(v.alphaMap.channel),vertexTangents:!!oe.attributes.tangent&&(at||g),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!oe.attributes.color&&oe.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!oe.attributes.uv&&(Lt||Q),fog:!!se,useFog:v.fog===!0,fogExp2:!!se&&se.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ie,skinning:$.isSkinnedMesh===!0,morphTargets:oe.morphAttributes.position!==void 0,morphNormals:oe.morphAttributes.normal!==void 0,morphColors:oe.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:je,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:Lt&&v.map.isVideoTexture===!0&&_t.getTransfer(v.map.colorSpace)===bt,decodeVideoTextureEmissive:dt&&v.emissiveMap.isVideoTexture===!0&&_t.getTransfer(v.emissiveMap.colorSpace)===bt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ln,flipSided:v.side===sn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Pe&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&v.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Te.vertexUv1s=d.has(1),Te.vertexUv2s=d.has(2),Te.vertexUv3s=d.has(3),d.clear(),Te}function p(v){const M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(const N in v.defines)M.push(N),M.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(R(M,v),C(M,v),M.push(i.outputColorSpace)),M.push(v.customProgramCacheKey),M.join()}function R(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapCubeUVHeight),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.morphAttributeCount),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbes),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function C(v,M){l.disableAll(),M.supportsVertexTextures&&l.enable(0),M.instancing&&l.enable(1),M.instancingColor&&l.enable(2),M.instancingMorph&&l.enable(3),M.matcap&&l.enable(4),M.envMap&&l.enable(5),M.normalMapObjectSpace&&l.enable(6),M.normalMapTangentSpace&&l.enable(7),M.clearcoat&&l.enable(8),M.iridescence&&l.enable(9),M.alphaTest&&l.enable(10),M.vertexColors&&l.enable(11),M.vertexAlphas&&l.enable(12),M.vertexUv1s&&l.enable(13),M.vertexUv2s&&l.enable(14),M.vertexUv3s&&l.enable(15),M.vertexTangents&&l.enable(16),M.anisotropy&&l.enable(17),M.alphaHash&&l.enable(18),M.batching&&l.enable(19),M.dispersion&&l.enable(20),M.batchingColor&&l.enable(21),v.push(l.mask),l.disableAll(),M.fog&&l.enable(0),M.useFog&&l.enable(1),M.flatShading&&l.enable(2),M.logarithmicDepthBuffer&&l.enable(3),M.reverseDepthBuffer&&l.enable(4),M.skinning&&l.enable(5),M.morphTargets&&l.enable(6),M.morphNormals&&l.enable(7),M.morphColors&&l.enable(8),M.premultipliedAlpha&&l.enable(9),M.shadowMapEnabled&&l.enable(10),M.doubleSided&&l.enable(11),M.flipSided&&l.enable(12),M.useDepthPacking&&l.enable(13),M.dithering&&l.enable(14),M.transmission&&l.enable(15),M.sheen&&l.enable(16),M.opaque&&l.enable(17),M.pointsUvs&&l.enable(18),M.decodeVideoTexture&&l.enable(19),M.decodeVideoTextureEmissive&&l.enable(20),M.alphaToCoverage&&l.enable(21),v.push(l.mask)}function E(v){const M=x[v.type];let N;if(M){const q=Gn[M];N=lp.clone(q.uniforms)}else N=v.uniforms;return N}function H(v,M){let N;for(let q=0,$=u.length;q<$;q++){const se=u[q];if(se.cacheKey===M){N=se,++N.usedTimes;break}}return N===void 0&&(N=new H_(i,M,v,s),u.push(N)),N}function k(v){if(--v.usedTimes===0){const M=u.indexOf(v);u[M]=u[u.length-1],u.pop(),v.destroy()}}function F(v){c.remove(v)}function w(){c.dispose()}return{getParameters:_,getProgramCacheKey:p,getUniforms:E,acquireProgram:H,releaseProgram:k,releaseShaderCache:F,programs:u,dispose:w}}function Z_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function r(o,l,c){i.get(o)[l]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Y_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Wd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Xd(){const i=[];let e=0;const t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(h,f,m,x,b,_){let p=i[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:m,groupOrder:x,renderOrder:h.renderOrder,z:b,group:_},i[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=m,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=b,p.group=_),e++,p}function l(h,f,m,x,b,_){const p=o(h,f,m,x,b,_);m.transmission>0?n.push(p):m.transparent===!0?r.push(p):t.push(p)}function c(h,f,m,x,b,_){const p=o(h,f,m,x,b,_);m.transmission>0?n.unshift(p):m.transparent===!0?r.unshift(p):t.unshift(p)}function d(h,f){t.length>1&&t.sort(h||Y_),n.length>1&&n.sort(f||Wd),r.length>1&&r.sort(f||Wd)}function u(){for(let h=e,f=i.length;h<f;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:l,unshift:c,finish:u,sort:d}}function q_(){let i=new WeakMap;function e(n,r){const s=i.get(n);let o;return s===void 0?(o=new Xd,i.set(n,[o])):r>=s.length?(o=new Xd,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function $_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new Fe};break;case"SpotLight":t={position:new O,direction:new O,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function K_(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let j_=0;function J_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Q_(i){const e=new $_,t=K_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)n.probe.push(new O);const r=new O,s=new At,o=new At;function l(d){let u=0,h=0,f=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let m=0,x=0,b=0,_=0,p=0,R=0,C=0,E=0,H=0,k=0,F=0;d.sort(J_);for(let v=0,M=d.length;v<M;v++){const N=d[v],q=N.color,$=N.intensity,se=N.distance,oe=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=q.r*$,h+=q.g*$,f+=q.b*$;else if(N.isLightProbe){for(let ae=0;ae<9;ae++)n.probe[ae].addScaledVector(N.sh.coefficients[ae],$);F++}else if(N.isDirectionalLight){const ae=e.get(N);if(ae.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const he=N.shadow,ne=t.get(N);ne.shadowIntensity=he.intensity,ne.shadowBias=he.bias,ne.shadowNormalBias=he.normalBias,ne.shadowRadius=he.radius,ne.shadowMapSize=he.mapSize,n.directionalShadow[m]=ne,n.directionalShadowMap[m]=oe,n.directionalShadowMatrix[m]=N.shadow.matrix,R++}n.directional[m]=ae,m++}else if(N.isSpotLight){const ae=e.get(N);ae.position.setFromMatrixPosition(N.matrixWorld),ae.color.copy(q).multiplyScalar($),ae.distance=se,ae.coneCos=Math.cos(N.angle),ae.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ae.decay=N.decay,n.spot[b]=ae;const he=N.shadow;if(N.map&&(n.spotLightMap[H]=N.map,H++,he.updateMatrices(N),N.castShadow&&k++),n.spotLightMatrix[b]=he.matrix,N.castShadow){const ne=t.get(N);ne.shadowIntensity=he.intensity,ne.shadowBias=he.bias,ne.shadowNormalBias=he.normalBias,ne.shadowRadius=he.radius,ne.shadowMapSize=he.mapSize,n.spotShadow[b]=ne,n.spotShadowMap[b]=oe,E++}b++}else if(N.isRectAreaLight){const ae=e.get(N);ae.color.copy(q).multiplyScalar($),ae.halfWidth.set(N.width*.5,0,0),ae.halfHeight.set(0,N.height*.5,0),n.rectArea[_]=ae,_++}else if(N.isPointLight){const ae=e.get(N);if(ae.color.copy(N.color).multiplyScalar(N.intensity),ae.distance=N.distance,ae.decay=N.decay,N.castShadow){const he=N.shadow,ne=t.get(N);ne.shadowIntensity=he.intensity,ne.shadowBias=he.bias,ne.shadowNormalBias=he.normalBias,ne.shadowRadius=he.radius,ne.shadowMapSize=he.mapSize,ne.shadowCameraNear=he.camera.near,ne.shadowCameraFar=he.camera.far,n.pointShadow[x]=ne,n.pointShadowMap[x]=oe,n.pointShadowMatrix[x]=N.shadow.matrix,C++}n.point[x]=ae,x++}else if(N.isHemisphereLight){const ae=e.get(N);ae.skyColor.copy(N.color).multiplyScalar($),ae.groundColor.copy(N.groundColor).multiplyScalar($),n.hemi[p]=ae,p++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const w=n.hash;(w.directionalLength!==m||w.pointLength!==x||w.spotLength!==b||w.rectAreaLength!==_||w.hemiLength!==p||w.numDirectionalShadows!==R||w.numPointShadows!==C||w.numSpotShadows!==E||w.numSpotMaps!==H||w.numLightProbes!==F)&&(n.directional.length=m,n.spot.length=b,n.rectArea.length=_,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=E+H-k,n.spotLightMap.length=H,n.numSpotLightShadowsWithMaps=k,n.numLightProbes=F,w.directionalLength=m,w.pointLength=x,w.spotLength=b,w.rectAreaLength=_,w.hemiLength=p,w.numDirectionalShadows=R,w.numPointShadows=C,w.numSpotShadows=E,w.numSpotMaps=H,w.numLightProbes=F,n.version=j_++)}function c(d,u){let h=0,f=0,m=0,x=0,b=0;const _=u.matrixWorldInverse;for(let p=0,R=d.length;p<R;p++){const C=d[p];if(C.isDirectionalLight){const E=n.directional[h];E.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(_),h++}else if(C.isSpotLight){const E=n.spot[m];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(C.matrixWorld),r.setFromMatrixPosition(C.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(_),m++}else if(C.isRectAreaLight){const E=n.rectArea[x];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(_),o.identity(),s.copy(C.matrixWorld),s.premultiply(_),o.extractRotation(s),E.halfWidth.set(C.width*.5,0,0),E.halfHeight.set(0,C.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),x++}else if(C.isPointLight){const E=n.point[f];E.position.setFromMatrixPosition(C.matrixWorld),E.position.applyMatrix4(_),f++}else if(C.isHemisphereLight){const E=n.hemi[b];E.direction.setFromMatrixPosition(C.matrixWorld),E.direction.transformDirection(_),b++}}}return{setup:l,setupView:c,state:n}}function Zd(i){const e=new Q_(i),t=[],n=[];function r(u){d.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function l(){e.setup(t)}function c(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:o}}function ex(i){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let l;return o===void 0?(l=new Zd(i),e.set(r,[l])):s>=o.length?(l=new Zd(i),o.push(l)):l=o[s],l}function n(){e=new WeakMap}return{get:t,dispose:n}}const tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nx=`uniform sampler2D shadow_pass;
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
}`;function ix(i,e,t){let n=new fc;const r=new Ke,s=new Ke,o=new Et,l=new yp({depthPacking:mf}),c=new Mp,d={},u=t.maxTextureSize,h={[Ci]:sn,[sn]:Ci,[ln]:ln},f=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:tx,fragmentShader:nx}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const x=new en;x.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const b=new yt(x,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_u;let p=this.type;this.render=function(k,F,w){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||k.length===0)return;const v=i.getRenderTarget(),M=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),q=i.state;q.setBlending(wi),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const $=p!==jn&&this.type===jn,se=p===jn&&this.type!==jn;for(let oe=0,ae=k.length;oe<ae;oe++){const he=k[oe],ne=he.shadow;if(ne===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;r.copy(ne.mapSize);const pe=ne.getFrameExtents();if(r.multiply(pe),s.copy(ne.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/pe.x),r.x=s.x*pe.x,ne.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/pe.y),r.y=s.y*pe.y,ne.mapSize.y=s.y)),ne.map===null||$===!0||se===!0){const we=this.type!==jn?{minFilter:zn,magFilter:zn}:{};ne.map!==null&&ne.map.dispose(),ne.map=new sr(r.x,r.y,we),ne.map.texture.name=he.name+".shadowMap",ne.camera.updateProjectionMatrix()}i.setRenderTarget(ne.map),i.clear();const ge=ne.getViewportCount();for(let we=0;we<ge;we++){const je=ne.getViewport(we);o.set(s.x*je.x,s.y*je.y,s.x*je.z,s.y*je.w),q.viewport(o),ne.updateMatrices(he,we),n=ne.getFrustum(),E(F,w,ne.camera,he,this.type)}ne.isPointLightShadow!==!0&&this.type===jn&&R(ne,w),ne.needsUpdate=!1}p=this.type,_.needsUpdate=!1,i.setRenderTarget(v,M,N)};function R(k,F){const w=e.update(b);f.defines.VSM_SAMPLES!==k.blurSamples&&(f.defines.VSM_SAMPLES=k.blurSamples,m.defines.VSM_SAMPLES=k.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new sr(r.x,r.y)),f.uniforms.shadow_pass.value=k.map.texture,f.uniforms.resolution.value=k.mapSize,f.uniforms.radius.value=k.radius,i.setRenderTarget(k.mapPass),i.clear(),i.renderBufferDirect(F,null,w,f,b,null),m.uniforms.shadow_pass.value=k.mapPass.texture,m.uniforms.resolution.value=k.mapSize,m.uniforms.radius.value=k.radius,i.setRenderTarget(k.map),i.clear(),i.renderBufferDirect(F,null,w,m,b,null)}function C(k,F,w,v){let M=null;const N=w.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(N!==void 0)M=N;else if(M=w.isPointLight===!0?c:l,i.localClippingEnabled&&F.clipShadows===!0&&Array.isArray(F.clippingPlanes)&&F.clippingPlanes.length!==0||F.displacementMap&&F.displacementScale!==0||F.alphaMap&&F.alphaTest>0||F.map&&F.alphaTest>0){const q=M.uuid,$=F.uuid;let se=d[q];se===void 0&&(se={},d[q]=se);let oe=se[$];oe===void 0&&(oe=M.clone(),se[$]=oe,F.addEventListener("dispose",H)),M=oe}if(M.visible=F.visible,M.wireframe=F.wireframe,v===jn?M.side=F.shadowSide!==null?F.shadowSide:F.side:M.side=F.shadowSide!==null?F.shadowSide:h[F.side],M.alphaMap=F.alphaMap,M.alphaTest=F.alphaTest,M.map=F.map,M.clipShadows=F.clipShadows,M.clippingPlanes=F.clippingPlanes,M.clipIntersection=F.clipIntersection,M.displacementMap=F.displacementMap,M.displacementScale=F.displacementScale,M.displacementBias=F.displacementBias,M.wireframeLinewidth=F.wireframeLinewidth,M.linewidth=F.linewidth,w.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const q=i.properties.get(M);q.light=w}return M}function E(k,F,w,v,M){if(k.visible===!1)return;if(k.layers.test(F.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&M===jn)&&(!k.frustumCulled||n.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,k.matrixWorld);const $=e.update(k),se=k.material;if(Array.isArray(se)){const oe=$.groups;for(let ae=0,he=oe.length;ae<he;ae++){const ne=oe[ae],pe=se[ne.materialIndex];if(pe&&pe.visible){const ge=C(k,pe,v,M);k.onBeforeShadow(i,k,F,w,$,ge,ne),i.renderBufferDirect(w,null,$,ge,k,ne),k.onAfterShadow(i,k,F,w,$,ge,ne)}}}else if(se.visible){const oe=C(k,se,v,M);k.onBeforeShadow(i,k,F,w,$,oe,null),i.renderBufferDirect(w,null,$,oe,k,null),k.onAfterShadow(i,k,F,w,$,oe,null)}}const q=k.children;for(let $=0,se=q.length;$<se;$++)E(q[$],F,w,v,M)}function H(k){k.target.removeEventListener("dispose",H);for(const w in d){const v=d[w],M=k.target.uuid;M in v&&(v[M].dispose(),delete v[M])}}}const rx={[il]:rl,[sl]:ll,[al]:cl,[Or]:ol,[rl]:il,[ll]:sl,[cl]:al,[ol]:Or};function sx(i,e){function t(){let U=!1;const re=new Et;let V=null;const Q=new Et(0,0,0,0);return{setMask:function(de){V!==de&&!U&&(i.colorMask(de,de,de,de),V=de)},setLocked:function(de){U=de},setClear:function(de,_e,Pe,ye,Te){Te===!0&&(de*=ye,_e*=ye,Pe*=ye),re.set(de,_e,Pe,ye),Q.equals(re)===!1&&(i.clearColor(de,_e,Pe,ye),Q.copy(re))},reset:function(){U=!1,V=null,Q.set(-1,0,0,0)}}}function n(){let U=!1,re=!1,V=null,Q=null,de=null;return{setReversed:function(_e){if(re!==_e){const Pe=e.get("EXT_clip_control");_e?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),re=_e;const ye=de;de=null,this.setClear(ye)}},getReversed:function(){return re},setTest:function(_e){_e?Se(i.DEPTH_TEST):ie(i.DEPTH_TEST)},setMask:function(_e){V!==_e&&!U&&(i.depthMask(_e),V=_e)},setFunc:function(_e){if(re&&(_e=rx[_e]),Q!==_e){switch(_e){case il:i.depthFunc(i.NEVER);break;case rl:i.depthFunc(i.ALWAYS);break;case sl:i.depthFunc(i.LESS);break;case Or:i.depthFunc(i.LEQUAL);break;case al:i.depthFunc(i.EQUAL);break;case ol:i.depthFunc(i.GEQUAL);break;case ll:i.depthFunc(i.GREATER);break;case cl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=_e}},setLocked:function(_e){U=_e},setClear:function(_e){de!==_e&&(re&&(_e=1-_e),i.clearDepth(_e),de=_e)},reset:function(){U=!1,V=null,Q=null,de=null,re=!1}}}function r(){let U=!1,re=null,V=null,Q=null,de=null,_e=null,Pe=null,ye=null,Te=null;return{setTest:function(He){U||(He?Se(i.STENCIL_TEST):ie(i.STENCIL_TEST))},setMask:function(He){re!==He&&!U&&(i.stencilMask(He),re=He)},setFunc:function(He,pt,Ut){(V!==He||Q!==pt||de!==Ut)&&(i.stencilFunc(He,pt,Ut),V=He,Q=pt,de=Ut)},setOp:function(He,pt,Ut){(_e!==He||Pe!==pt||ye!==Ut)&&(i.stencilOp(He,pt,Ut),_e=He,Pe=pt,ye=Ut)},setLocked:function(He){U=He},setClear:function(He){Te!==He&&(i.clearStencil(He),Te=He)},reset:function(){U=!1,re=null,V=null,Q=null,de=null,_e=null,Pe=null,ye=null,Te=null}}}const s=new t,o=new n,l=new r,c=new WeakMap,d=new WeakMap;let u={},h={},f=new WeakMap,m=[],x=null,b=!1,_=null,p=null,R=null,C=null,E=null,H=null,k=null,F=new Fe(0,0,0),w=0,v=!1,M=null,N=null,q=null,$=null,se=null;const oe=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ae=!1,he=0;const ne=i.getParameter(i.VERSION);ne.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(ne)[1]),ae=he>=1):ne.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),ae=he>=2);let pe=null,ge={};const we=i.getParameter(i.SCISSOR_BOX),je=i.getParameter(i.VIEWPORT),ct=new Et().fromArray(we),le=new Et().fromArray(je);function ve(U,re,V,Q){const de=new Uint8Array(4),_e=i.createTexture();i.bindTexture(U,_e),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<V;Pe++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(re+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return _e}const Ce={};Ce[i.TEXTURE_2D]=ve(i.TEXTURE_2D,i.TEXTURE_2D,1),Ce[i.TEXTURE_CUBE_MAP]=ve(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[i.TEXTURE_2D_ARRAY]=ve(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ce[i.TEXTURE_3D]=ve(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Se(i.DEPTH_TEST),o.setFunc(Or),ot(!1),at(Nc),Se(i.CULL_FACE),B(wi);function Se(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function ie(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function st(U,re){return h[U]!==re?(i.bindFramebuffer(U,re),h[U]=re,U===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=re),U===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=re),!0):!1}function ze(U,re){let V=m,Q=!1;if(U){V=f.get(re),V===void 0&&(V=[],f.set(re,V));const de=U.textures;if(V.length!==de.length||V[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Pe=de.length;_e<Pe;_e++)V[_e]=i.COLOR_ATTACHMENT0+_e;V.length=de.length,Q=!0}}else V[0]!==i.BACK&&(V[0]=i.BACK,Q=!0);Q&&i.drawBuffers(V)}function Lt(U){return x!==U?(i.useProgram(U),x=U,!0):!1}const Tt={[Wi]:i.FUNC_ADD,[Hh]:i.FUNC_SUBTRACT,[Gh]:i.FUNC_REVERSE_SUBTRACT};Tt[Vh]=i.MIN,Tt[Wh]=i.MAX;const nt={[Xh]:i.ZERO,[Zh]:i.ONE,[Yh]:i.SRC_COLOR,[tl]:i.SRC_ALPHA,[Qh]:i.SRC_ALPHA_SATURATE,[jh]:i.DST_COLOR,[$h]:i.DST_ALPHA,[qh]:i.ONE_MINUS_SRC_COLOR,[nl]:i.ONE_MINUS_SRC_ALPHA,[Jh]:i.ONE_MINUS_DST_COLOR,[Kh]:i.ONE_MINUS_DST_ALPHA,[ef]:i.CONSTANT_COLOR,[tf]:i.ONE_MINUS_CONSTANT_COLOR,[nf]:i.CONSTANT_ALPHA,[rf]:i.ONE_MINUS_CONSTANT_ALPHA};function B(U,re,V,Q,de,_e,Pe,ye,Te,He){if(U===wi){b===!0&&(ie(i.BLEND),b=!1);return}if(b===!1&&(Se(i.BLEND),b=!0),U!==Oh){if(U!==_||He!==v){if((p!==Wi||E!==Wi)&&(i.blendEquation(i.FUNC_ADD),p=Wi,E=Wi),He)switch(U){case Ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bc:i.blendFunc(i.ONE,i.ONE);break;case zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}R=null,C=null,H=null,k=null,F.set(0,0,0),w=0,_=U,v=He}return}de=de||re,_e=_e||V,Pe=Pe||Q,(re!==p||de!==E)&&(i.blendEquationSeparate(Tt[re],Tt[de]),p=re,E=de),(V!==R||Q!==C||_e!==H||Pe!==k)&&(i.blendFuncSeparate(nt[V],nt[Q],nt[_e],nt[Pe]),R=V,C=Q,H=_e,k=Pe),(ye.equals(F)===!1||Te!==w)&&(i.blendColor(ye.r,ye.g,ye.b,Te),F.copy(ye),w=Te),_=U,v=!1}function Yt(U,re){U.side===ln?ie(i.CULL_FACE):Se(i.CULL_FACE);let V=U.side===sn;re&&(V=!V),ot(V),U.blending===Ir&&U.transparent===!1?B(wi):B(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);const Q=U.stencilWrite;l.setTest(Q),Q&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),dt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Se(i.SAMPLE_ALPHA_TO_COVERAGE):ie(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function at(U){U!==Bh?(Se(i.CULL_FACE),U!==N&&(U===Nc?i.cullFace(i.BACK):U===zh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ie(i.CULL_FACE),N=U}function Ie(U){U!==q&&(ae&&i.lineWidth(U),q=U)}function dt(U,re,V){U?(Se(i.POLYGON_OFFSET_FILL),($!==re||se!==V)&&(i.polygonOffset(re,V),$=re,se=V)):ie(i.POLYGON_OFFSET_FILL)}function De(U){U?Se(i.SCISSOR_TEST):ie(i.SCISSOR_TEST)}function P(U){U===void 0&&(U=i.TEXTURE0+oe-1),pe!==U&&(i.activeTexture(U),pe=U)}function g(U,re,V){V===void 0&&(pe===null?V=i.TEXTURE0+oe-1:V=pe);let Q=ge[V];Q===void 0&&(Q={type:void 0,texture:void 0},ge[V]=Q),(Q.type!==U||Q.texture!==re)&&(pe!==V&&(i.activeTexture(V),pe=V),i.bindTexture(U,re||Ce[U]),Q.type=U,Q.texture=re)}function a(){const U=ge[pe];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function y(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function A(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function G(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function W(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ce(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function D(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function L(U){ct.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ct.copy(U))}function z(U){le.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),le.copy(U))}function X(U,re){let V=d.get(re);V===void 0&&(V=new WeakMap,d.set(re,V));let Q=V.get(U);Q===void 0&&(Q=i.getUniformBlockIndex(re,U.name),V.set(U,Q))}function I(U,re){const Q=d.get(re).get(U);c.get(re)!==Q&&(i.uniformBlockBinding(re,Q,U.__bindingPointIndex),c.set(re,Q))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},pe=null,ge={},h={},f=new WeakMap,m=[],x=null,b=!1,_=null,p=null,R=null,C=null,E=null,H=null,k=null,F=new Fe(0,0,0),w=0,v=!1,M=null,N=null,q=null,$=null,se=null,ct.set(0,0,i.canvas.width,i.canvas.height),le.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:Se,disable:ie,bindFramebuffer:st,drawBuffers:ze,useProgram:Lt,setBlending:B,setMaterial:Yt,setFlipSided:ot,setCullFace:at,setLineWidth:Ie,setPolygonOffset:dt,setScissorTest:De,activeTexture:P,bindTexture:g,unbindTexture:a,compressedTexImage2D:S,compressedTexImage3D:y,texImage2D:ce,texImage3D:D,updateUBOMapping:X,uniformBlockBinding:I,texStorage2D:me,texStorage3D:j,texSubImage2D:A,texSubImage3D:G,compressedTexSubImage2D:W,compressedTexSubImage3D:K,scissor:L,viewport:z,reset:ue}}function ax(i,e,t,n,r,s,o){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Ke,u=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,g){return m?new OffscreenCanvas(P,g):ys("canvas")}function b(P,g,a){let S=1;const y=De(P);if((y.width>a||y.height>a)&&(S=a/Math.max(y.width,y.height)),S<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const A=Math.floor(S*y.width),G=Math.floor(S*y.height);h===void 0&&(h=x(A,G));const W=g?x(A,G):h;return W.width=A,W.height=G,W.getContext("2d").drawImage(P,0,0,A,G),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+y.width+"x"+y.height+") to ("+A+"x"+G+")."),W}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+y.width+"x"+y.height+")."),P;return P}function _(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function C(P,g,a,S,y=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let A=g;if(g===i.RED&&(a===i.FLOAT&&(A=i.R32F),a===i.HALF_FLOAT&&(A=i.R16F),a===i.UNSIGNED_BYTE&&(A=i.R8)),g===i.RED_INTEGER&&(a===i.UNSIGNED_BYTE&&(A=i.R8UI),a===i.UNSIGNED_SHORT&&(A=i.R16UI),a===i.UNSIGNED_INT&&(A=i.R32UI),a===i.BYTE&&(A=i.R8I),a===i.SHORT&&(A=i.R16I),a===i.INT&&(A=i.R32I)),g===i.RG&&(a===i.FLOAT&&(A=i.RG32F),a===i.HALF_FLOAT&&(A=i.RG16F),a===i.UNSIGNED_BYTE&&(A=i.RG8)),g===i.RG_INTEGER&&(a===i.UNSIGNED_BYTE&&(A=i.RG8UI),a===i.UNSIGNED_SHORT&&(A=i.RG16UI),a===i.UNSIGNED_INT&&(A=i.RG32UI),a===i.BYTE&&(A=i.RG8I),a===i.SHORT&&(A=i.RG16I),a===i.INT&&(A=i.RG32I)),g===i.RGB_INTEGER&&(a===i.UNSIGNED_BYTE&&(A=i.RGB8UI),a===i.UNSIGNED_SHORT&&(A=i.RGB16UI),a===i.UNSIGNED_INT&&(A=i.RGB32UI),a===i.BYTE&&(A=i.RGB8I),a===i.SHORT&&(A=i.RGB16I),a===i.INT&&(A=i.RGB32I)),g===i.RGBA_INTEGER&&(a===i.UNSIGNED_BYTE&&(A=i.RGBA8UI),a===i.UNSIGNED_SHORT&&(A=i.RGBA16UI),a===i.UNSIGNED_INT&&(A=i.RGBA32UI),a===i.BYTE&&(A=i.RGBA8I),a===i.SHORT&&(A=i.RGBA16I),a===i.INT&&(A=i.RGBA32I)),g===i.RGB&&a===i.UNSIGNED_INT_5_9_9_9_REV&&(A=i.RGB9_E5),g===i.RGBA){const G=y?Ra:_t.getTransfer(S);a===i.FLOAT&&(A=i.RGBA32F),a===i.HALF_FLOAT&&(A=i.RGBA16F),a===i.UNSIGNED_BYTE&&(A=G===bt?i.SRGB8_ALPHA8:i.RGBA8),a===i.UNSIGNED_SHORT_4_4_4_4&&(A=i.RGBA4),a===i.UNSIGNED_SHORT_5_5_5_1&&(A=i.RGB5_A1)}return(A===i.R16F||A===i.R32F||A===i.RG16F||A===i.RG32F||A===i.RGBA16F||A===i.RGBA32F)&&e.get("EXT_color_buffer_float"),A}function E(P,g){let a;return P?g===null||g===rr||g===_s?a=i.DEPTH24_STENCIL8:g===ti?a=i.DEPTH32F_STENCIL8:g===gs&&(a=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===rr||g===_s?a=i.DEPTH_COMPONENT24:g===ti?a=i.DEPTH_COMPONENT32F:g===gs&&(a=i.DEPTH_COMPONENT16),a}function H(P,g){return _(P)===!0||P.isFramebufferTexture&&P.minFilter!==zn&&P.minFilter!==cn?Math.log2(Math.max(g.width,g.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?g.mipmaps.length:1}function k(P){const g=P.target;g.removeEventListener("dispose",k),w(g),g.isVideoTexture&&u.delete(g)}function F(P){const g=P.target;g.removeEventListener("dispose",F),M(g)}function w(P){const g=n.get(P);if(g.__webglInit===void 0)return;const a=P.source,S=f.get(a);if(S){const y=S[g.__cacheKey];y.usedTimes--,y.usedTimes===0&&v(P),Object.keys(S).length===0&&f.delete(a)}n.remove(P)}function v(P){const g=n.get(P);i.deleteTexture(g.__webglTexture);const a=P.source,S=f.get(a);delete S[g.__cacheKey],o.memory.textures--}function M(P){const g=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let S=0;S<6;S++){if(Array.isArray(g.__webglFramebuffer[S]))for(let y=0;y<g.__webglFramebuffer[S].length;y++)i.deleteFramebuffer(g.__webglFramebuffer[S][y]);else i.deleteFramebuffer(g.__webglFramebuffer[S]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[S])}else{if(Array.isArray(g.__webglFramebuffer))for(let S=0;S<g.__webglFramebuffer.length;S++)i.deleteFramebuffer(g.__webglFramebuffer[S]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let S=0;S<g.__webglColorRenderbuffer.length;S++)g.__webglColorRenderbuffer[S]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[S]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const a=P.textures;for(let S=0,y=a.length;S<y;S++){const A=n.get(a[S]);A.__webglTexture&&(i.deleteTexture(A.__webglTexture),o.memory.textures--),n.remove(a[S])}n.remove(P)}let N=0;function q(){N=0}function $(){const P=N;return P>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+r.maxTextures),N+=1,P}function se(P){const g=[];return g.push(P.wrapS),g.push(P.wrapT),g.push(P.wrapR||0),g.push(P.magFilter),g.push(P.minFilter),g.push(P.anisotropy),g.push(P.internalFormat),g.push(P.format),g.push(P.type),g.push(P.generateMipmaps),g.push(P.premultiplyAlpha),g.push(P.flipY),g.push(P.unpackAlignment),g.push(P.colorSpace),g.join()}function oe(P,g){const a=n.get(P);if(P.isVideoTexture&&Ie(P),P.isRenderTargetTexture===!1&&P.version>0&&a.__version!==P.version){const S=P.image;if(S===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(S.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{le(a,P,g);return}}t.bindTexture(i.TEXTURE_2D,a.__webglTexture,i.TEXTURE0+g)}function ae(P,g){const a=n.get(P);if(P.version>0&&a.__version!==P.version){le(a,P,g);return}t.bindTexture(i.TEXTURE_2D_ARRAY,a.__webglTexture,i.TEXTURE0+g)}function he(P,g){const a=n.get(P);if(P.version>0&&a.__version!==P.version){le(a,P,g);return}t.bindTexture(i.TEXTURE_3D,a.__webglTexture,i.TEXTURE0+g)}function ne(P,g){const a=n.get(P);if(P.version>0&&a.__version!==P.version){ve(a,P,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,a.__webglTexture,i.TEXTURE0+g)}const pe={[ms]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[hl]:i.MIRRORED_REPEAT},ge={[zn]:i.NEAREST,[ff]:i.NEAREST_MIPMAP_NEAREST,[ks]:i.NEAREST_MIPMAP_LINEAR,[cn]:i.LINEAR,[Ka]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},we={[_f]:i.NEVER,[bf]:i.ALWAYS,[xf]:i.LESS,[Iu]:i.LEQUAL,[vf]:i.EQUAL,[Mf]:i.GEQUAL,[Sf]:i.GREATER,[yf]:i.NOTEQUAL};function je(P,g){if(g.type===ti&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===cn||g.magFilter===Ka||g.magFilter===ks||g.magFilter===$i||g.minFilter===cn||g.minFilter===Ka||g.minFilter===ks||g.minFilter===$i)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,pe[g.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,pe[g.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,pe[g.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,ge[g.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,ge[g.minFilter]),g.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,we[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===zn||g.minFilter!==ks&&g.minFilter!==$i||g.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){const a=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,r.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function ct(P,g){let a=!1;P.__webglInit===void 0&&(P.__webglInit=!0,g.addEventListener("dispose",k));const S=g.source;let y=f.get(S);y===void 0&&(y={},f.set(S,y));const A=se(g);if(A!==P.__cacheKey){y[A]===void 0&&(y[A]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,a=!0),y[A].usedTimes++;const G=y[P.__cacheKey];G!==void 0&&(y[P.__cacheKey].usedTimes--,G.usedTimes===0&&v(g)),P.__cacheKey=A,P.__webglTexture=y[A].texture}return a}function le(P,g,a){let S=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(S=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(S=i.TEXTURE_3D);const y=ct(P,g),A=g.source;t.bindTexture(S,P.__webglTexture,i.TEXTURE0+a);const G=n.get(A);if(A.version!==G.__version||y===!0){t.activeTexture(i.TEXTURE0+a);const W=_t.getPrimaries(_t.workingColorSpace),K=g.colorSpace===yi?null:_t.getPrimaries(g.colorSpace),me=g.colorSpace===yi||W===K?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let j=b(g.image,!1,r.maxTextureSize);j=dt(g,j);const ce=s.convert(g.format,g.colorSpace),D=s.convert(g.type);let L=C(g.internalFormat,ce,D,g.colorSpace,g.isVideoTexture);je(S,g);let z;const X=g.mipmaps,I=g.isVideoTexture!==!0,ue=G.__version===void 0||y===!0,U=A.dataReady,re=H(g,j);if(g.isDepthTexture)L=E(g.format===vs,g.type),ue&&(I?t.texStorage2D(i.TEXTURE_2D,1,L,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,L,j.width,j.height,0,ce,D,null));else if(g.isDataTexture)if(X.length>0){I&&ue&&t.texStorage2D(i.TEXTURE_2D,re,L,X[0].width,X[0].height);for(let V=0,Q=X.length;V<Q;V++)z=X[V],I?U&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,z.width,z.height,ce,D,z.data):t.texImage2D(i.TEXTURE_2D,V,L,z.width,z.height,0,ce,D,z.data);g.generateMipmaps=!1}else I?(ue&&t.texStorage2D(i.TEXTURE_2D,re,L,j.width,j.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,j.width,j.height,ce,D,j.data)):t.texImage2D(i.TEXTURE_2D,0,L,j.width,j.height,0,ce,D,j.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){I&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,L,X[0].width,X[0].height,j.depth);for(let V=0,Q=X.length;V<Q;V++)if(z=X[V],g.format!==Fn)if(ce!==null)if(I){if(U)if(g.layerUpdates.size>0){const de=Md(z.width,z.height,g.format,g.type);for(const _e of g.layerUpdates){const Pe=z.data.subarray(_e*de/z.data.BYTES_PER_ELEMENT,(_e+1)*de/z.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,_e,z.width,z.height,1,ce,Pe)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,z.width,z.height,j.depth,ce,z.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,L,z.width,z.height,j.depth,0,z.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else I?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,z.width,z.height,j.depth,ce,D,z.data):t.texImage3D(i.TEXTURE_2D_ARRAY,V,L,z.width,z.height,j.depth,0,ce,D,z.data)}else{I&&ue&&t.texStorage2D(i.TEXTURE_2D,re,L,X[0].width,X[0].height);for(let V=0,Q=X.length;V<Q;V++)z=X[V],g.format!==Fn?ce!==null?I?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,z.width,z.height,ce,z.data):t.compressedTexImage2D(i.TEXTURE_2D,V,L,z.width,z.height,0,z.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):I?U&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,z.width,z.height,ce,D,z.data):t.texImage2D(i.TEXTURE_2D,V,L,z.width,z.height,0,ce,D,z.data)}else if(g.isDataArrayTexture)if(I){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,L,j.width,j.height,j.depth),U)if(g.layerUpdates.size>0){const V=Md(j.width,j.height,g.format,g.type);for(const Q of g.layerUpdates){const de=j.data.subarray(Q*V/j.data.BYTES_PER_ELEMENT,(Q+1)*V/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,j.width,j.height,1,ce,D,de)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ce,D,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,j.width,j.height,j.depth,0,ce,D,j.data);else if(g.isData3DTexture)I?(ue&&t.texStorage3D(i.TEXTURE_3D,re,L,j.width,j.height,j.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ce,D,j.data)):t.texImage3D(i.TEXTURE_3D,0,L,j.width,j.height,j.depth,0,ce,D,j.data);else if(g.isFramebufferTexture){if(ue)if(I)t.texStorage2D(i.TEXTURE_2D,re,L,j.width,j.height);else{let V=j.width,Q=j.height;for(let de=0;de<re;de++)t.texImage2D(i.TEXTURE_2D,de,L,V,Q,0,ce,D,null),V>>=1,Q>>=1}}else if(X.length>0){if(I&&ue){const V=De(X[0]);t.texStorage2D(i.TEXTURE_2D,re,L,V.width,V.height)}for(let V=0,Q=X.length;V<Q;V++)z=X[V],I?U&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,ce,D,z):t.texImage2D(i.TEXTURE_2D,V,L,ce,D,z);g.generateMipmaps=!1}else if(I){if(ue){const V=De(j);t.texStorage2D(i.TEXTURE_2D,re,L,V.width,V.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ce,D,j)}else t.texImage2D(i.TEXTURE_2D,0,L,ce,D,j);_(g)&&p(S),G.__version=A.version,g.onUpdate&&g.onUpdate(g)}P.__version=g.version}function ve(P,g,a){if(g.image.length!==6)return;const S=ct(P,g),y=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+a);const A=n.get(y);if(y.version!==A.__version||S===!0){t.activeTexture(i.TEXTURE0+a);const G=_t.getPrimaries(_t.workingColorSpace),W=g.colorSpace===yi?null:_t.getPrimaries(g.colorSpace),K=g.colorSpace===yi||G===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const me=g.isCompressedTexture||g.image[0].isCompressedTexture,j=g.image[0]&&g.image[0].isDataTexture,ce=[];for(let Q=0;Q<6;Q++)!me&&!j?ce[Q]=b(g.image[Q],!0,r.maxCubemapSize):ce[Q]=j?g.image[Q].image:g.image[Q],ce[Q]=dt(g,ce[Q]);const D=ce[0],L=s.convert(g.format,g.colorSpace),z=s.convert(g.type),X=C(g.internalFormat,L,z,g.colorSpace),I=g.isVideoTexture!==!0,ue=A.__version===void 0||S===!0,U=y.dataReady;let re=H(g,D);je(i.TEXTURE_CUBE_MAP,g);let V;if(me){I&&ue&&t.texStorage2D(i.TEXTURE_CUBE_MAP,re,X,D.width,D.height);for(let Q=0;Q<6;Q++){V=ce[Q].mipmaps;for(let de=0;de<V.length;de++){const _e=V[de];g.format!==Fn?L!==null?I?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,0,0,_e.width,_e.height,L,_e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,X,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):I?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,0,0,_e.width,_e.height,L,z,_e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,X,_e.width,_e.height,0,L,z,_e.data)}}}else{if(V=g.mipmaps,I&&ue){V.length>0&&re++;const Q=De(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,re,X,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(j){I?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ce[Q].width,ce[Q].height,L,z,ce[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,X,ce[Q].width,ce[Q].height,0,L,z,ce[Q].data);for(let de=0;de<V.length;de++){const Pe=V[de].image[Q].image;I?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,0,0,Pe.width,Pe.height,L,z,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,X,Pe.width,Pe.height,0,L,z,Pe.data)}}else{I?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,L,z,ce[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,X,L,z,ce[Q]);for(let de=0;de<V.length;de++){const _e=V[de];I?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,0,0,L,z,_e.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,X,L,z,_e.image[Q])}}}_(g)&&p(i.TEXTURE_CUBE_MAP),A.__version=y.version,g.onUpdate&&g.onUpdate(g)}P.__version=g.version}function Ce(P,g,a,S,y,A){const G=s.convert(a.format,a.colorSpace),W=s.convert(a.type),K=C(a.internalFormat,G,W,a.colorSpace),me=n.get(g),j=n.get(a);if(j.__renderTarget=g,!me.__hasExternalTextures){const ce=Math.max(1,g.width>>A),D=Math.max(1,g.height>>A);y===i.TEXTURE_3D||y===i.TEXTURE_2D_ARRAY?t.texImage3D(y,A,K,ce,D,g.depth,0,G,W,null):t.texImage2D(y,A,K,ce,D,0,G,W,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),at(g)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,S,y,j.__webglTexture,0,ot(g)):(y===i.TEXTURE_2D||y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,S,y,j.__webglTexture,A),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(P,g,a){if(i.bindRenderbuffer(i.RENDERBUFFER,P),g.depthBuffer){const S=g.depthTexture,y=S&&S.isDepthTexture?S.type:null,A=E(g.stencilBuffer,y),G=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=ot(g);at(g)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,W,A,g.width,g.height):a?i.renderbufferStorageMultisample(i.RENDERBUFFER,W,A,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,A,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,P)}else{const S=g.textures;for(let y=0;y<S.length;y++){const A=S[y],G=s.convert(A.format,A.colorSpace),W=s.convert(A.type),K=C(A.internalFormat,G,W,A.colorSpace),me=ot(g);a&&at(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,K,g.width,g.height):at(g)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,K,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,K,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(P,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const S=n.get(g.depthTexture);S.__renderTarget=g,(!S.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),oe(g.depthTexture,0);const y=S.__webglTexture,A=ot(g);if(g.depthTexture.format===xs)at(g)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,y,0,A):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,y,0);else if(g.depthTexture.format===vs)at(g)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,y,0,A):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,y,0);else throw new Error("Unknown depthTexture format")}function st(P){const g=n.get(P),a=P.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==P.depthTexture){const S=P.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),S){const y=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,S.removeEventListener("dispose",y)};S.addEventListener("dispose",y),g.__depthDisposeCallback=y}g.__boundDepthTexture=S}if(P.depthTexture&&!g.__autoAllocateDepthBuffer){if(a)throw new Error("target.depthTexture not supported in Cube render targets");ie(g.__webglFramebuffer,P)}else if(a){g.__webglDepthbuffer=[];for(let S=0;S<6;S++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[S]),g.__webglDepthbuffer[S]===void 0)g.__webglDepthbuffer[S]=i.createRenderbuffer(),Se(g.__webglDepthbuffer[S],P,!1);else{const y=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,A=g.__webglDepthbuffer[S];i.bindRenderbuffer(i.RENDERBUFFER,A),i.framebufferRenderbuffer(i.FRAMEBUFFER,y,i.RENDERBUFFER,A)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),Se(g.__webglDepthbuffer,P,!1);else{const S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,y=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,y),i.framebufferRenderbuffer(i.FRAMEBUFFER,S,i.RENDERBUFFER,y)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(P,g,a){const S=n.get(P);g!==void 0&&Ce(S.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),a!==void 0&&st(P)}function Lt(P){const g=P.texture,a=n.get(P),S=n.get(g);P.addEventListener("dispose",F);const y=P.textures,A=P.isWebGLCubeRenderTarget===!0,G=y.length>1;if(G||(S.__webglTexture===void 0&&(S.__webglTexture=i.createTexture()),S.__version=g.version,o.memory.textures++),A){a.__webglFramebuffer=[];for(let W=0;W<6;W++)if(g.mipmaps&&g.mipmaps.length>0){a.__webglFramebuffer[W]=[];for(let K=0;K<g.mipmaps.length;K++)a.__webglFramebuffer[W][K]=i.createFramebuffer()}else a.__webglFramebuffer[W]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){a.__webglFramebuffer=[];for(let W=0;W<g.mipmaps.length;W++)a.__webglFramebuffer[W]=i.createFramebuffer()}else a.__webglFramebuffer=i.createFramebuffer();if(G)for(let W=0,K=y.length;W<K;W++){const me=n.get(y[W]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&at(P)===!1){a.__webglMultisampledFramebuffer=i.createFramebuffer(),a.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let W=0;W<y.length;W++){const K=y[W];a.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,a.__webglColorRenderbuffer[W]);const me=s.convert(K.format,K.colorSpace),j=s.convert(K.type),ce=C(K.internalFormat,me,j,K.colorSpace,P.isXRRenderTarget===!0),D=ot(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,D,ce,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,a.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(a.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(a.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(A){t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture),je(i.TEXTURE_CUBE_MAP,g);for(let W=0;W<6;W++)if(g.mipmaps&&g.mipmaps.length>0)for(let K=0;K<g.mipmaps.length;K++)Ce(a.__webglFramebuffer[W][K],P,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,K);else Ce(a.__webglFramebuffer[W],P,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);_(g)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(G){for(let W=0,K=y.length;W<K;W++){const me=y[W],j=n.get(me);t.bindTexture(i.TEXTURE_2D,j.__webglTexture),je(i.TEXTURE_2D,me),Ce(a.__webglFramebuffer,P,me,i.COLOR_ATTACHMENT0+W,i.TEXTURE_2D,0),_(me)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let W=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(W=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(W,S.__webglTexture),je(W,g),g.mipmaps&&g.mipmaps.length>0)for(let K=0;K<g.mipmaps.length;K++)Ce(a.__webglFramebuffer[K],P,g,i.COLOR_ATTACHMENT0,W,K);else Ce(a.__webglFramebuffer,P,g,i.COLOR_ATTACHMENT0,W,0);_(g)&&p(W),t.unbindTexture()}P.depthBuffer&&st(P)}function Tt(P){const g=P.textures;for(let a=0,S=g.length;a<S;a++){const y=g[a];if(_(y)){const A=R(P),G=n.get(y).__webglTexture;t.bindTexture(A,G),p(A),t.unbindTexture()}}}const nt=[],B=[];function Yt(P){if(P.samples>0){if(at(P)===!1){const g=P.textures,a=P.width,S=P.height;let y=i.COLOR_BUFFER_BIT;const A=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=n.get(P),W=g.length>1;if(W)for(let K=0;K<g.length;K++)t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,G.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,G.__webglFramebuffer);for(let K=0;K<g.length;K++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(y|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(y|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,G.__webglColorRenderbuffer[K]);const me=n.get(g[K]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,a,S,0,0,a,S,y,i.NEAREST),c===!0&&(nt.length=0,B.length=0,nt.push(i.COLOR_ATTACHMENT0+K),P.depthBuffer&&P.resolveDepthBuffer===!1&&(nt.push(A),B.push(A),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,nt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let K=0;K<g.length;K++){t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,G.__webglColorRenderbuffer[K]);const me=n.get(g[K]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,G.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const g=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function ot(P){return Math.min(r.maxSamples,P.samples)}function at(P){const g=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Ie(P){const g=o.render.frame;u.get(P)!==g&&(u.set(P,g),P.update())}function dt(P,g){const a=P.colorSpace,S=P.format,y=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||a!==Vr&&a!==yi&&(_t.getTransfer(a)===bt?(S!==Fn||y!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",a)),g}function De(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(d.width=P.naturalWidth||P.width,d.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(d.width=P.displayWidth,d.height=P.displayHeight):(d.width=P.width,d.height=P.height),d}this.allocateTextureUnit=$,this.resetTextureUnits=q,this.setTexture2D=oe,this.setTexture2DArray=ae,this.setTexture3D=he,this.setTextureCube=ne,this.rebindTextures=ze,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=Tt,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=at}function ox(i,e){function t(n,r=yi){let s;const o=_t.getTransfer(r);if(n===li)return i.UNSIGNED_BYTE;if(n===rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mu)return i.BYTE;if(n===bu)return i.SHORT;if(n===gs)return i.UNSIGNED_SHORT;if(n===ic)return i.INT;if(n===rr)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===ws)return i.HALF_FLOAT;if(n===Tu)return i.ALPHA;if(n===wu)return i.RGB;if(n===Fn)return i.RGBA;if(n===Au)return i.LUMINANCE;if(n===Ru)return i.LUMINANCE_ALPHA;if(n===xs)return i.DEPTH_COMPONENT;if(n===vs)return i.DEPTH_STENCIL;if(n===Cu)return i.RED;if(n===ac)return i.RED_INTEGER;if(n===Pu)return i.RG;if(n===oc)return i.RG_INTEGER;if(n===lc)return i.RGBA_INTEGER;if(n===_a||n===xa||n===va||n===Sa)if(o===bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===_a)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===xa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===_a)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===xa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===va)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===pl||n===ml||n===gl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===fl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ml)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_l||n===xl||n===vl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===_l||n===xl)return o===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===vl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sl||n===yl||n===Ml||n===bl||n===El||n===Tl||n===wl||n===Al||n===Rl||n===Cl||n===Pl||n===Ll||n===Dl||n===Il)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Sl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===El)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Tl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Al)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Pl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ll)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Dl)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Il)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ya||n===Ul||n===kl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ya)return o===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ul)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lu||n===Fl||n===Nl||n===Bl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ya)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Fl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const lx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cx=`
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

}`;class dx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new Qt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Pi({vertexShader:lx,fragmentShader:cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new yt(new ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ux extends Yr{constructor(e,t){super();const n=this;let r=null,s=1,o=null,l="local-floor",c=1,d=null,u=null,h=null,f=null,m=null,x=null;const b=new dx,_=t.getContextAttributes();let p=null,R=null;const C=[],E=[],H=new Ke;let k=null;const F=new mn;F.viewport=new Et;const w=new mn;w.viewport=new Et;const v=[F,w],M=new Lp;let N=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let ve=C[le];return ve===void 0&&(ve=new _o,C[le]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(le){let ve=C[le];return ve===void 0&&(ve=new _o,C[le]=ve),ve.getGripSpace()},this.getHand=function(le){let ve=C[le];return ve===void 0&&(ve=new _o,C[le]=ve),ve.getHandSpace()};function $(le){const ve=E.indexOf(le.inputSource);if(ve===-1)return;const Ce=C[ve];Ce!==void 0&&(Ce.update(le.inputSource,le.frame,d||o),Ce.dispatchEvent({type:le.type,data:le.inputSource}))}function se(){r.removeEventListener("select",$),r.removeEventListener("selectstart",$),r.removeEventListener("selectend",$),r.removeEventListener("squeeze",$),r.removeEventListener("squeezestart",$),r.removeEventListener("squeezeend",$),r.removeEventListener("end",se),r.removeEventListener("inputsourceschange",oe);for(let le=0;le<C.length;le++){const ve=E[le];ve!==null&&(E[le]=null,C[le].disconnect(ve))}N=null,q=null,b.reset(),e.setRenderTarget(p),m=null,f=null,h=null,r=null,R=null,ct.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(H.width,H.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){s=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){l=le,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(le){d=le},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(le){if(r=le,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",$),r.addEventListener("selectstart",$),r.addEventListener("selectend",$),r.addEventListener("squeeze",$),r.addEventListener("squeezestart",$),r.addEventListener("squeezeend",$),r.addEventListener("end",se),r.addEventListener("inputsourceschange",oe),_.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(H),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Se=null,ie=null;_.depth&&(ie=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=_.stencil?vs:xs,Se=_.stencil?_s:rr);const st={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(st),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),R=new sr(f.textureWidth,f.textureHeight,{format:Fn,type:li,depthTexture:new Zu(f.textureWidth,f.textureHeight,Se,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Ce={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,Ce),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),R=new sr(m.framebufferWidth,m.framebufferHeight,{format:Fn,type:li,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),d=null,o=await r.requestReferenceSpace(l),ct.setContext(r),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function oe(le){for(let ve=0;ve<le.removed.length;ve++){const Ce=le.removed[ve],Se=E.indexOf(Ce);Se>=0&&(E[Se]=null,C[Se].disconnect(Ce))}for(let ve=0;ve<le.added.length;ve++){const Ce=le.added[ve];let Se=E.indexOf(Ce);if(Se===-1){for(let st=0;st<C.length;st++)if(st>=E.length){E.push(Ce),Se=st;break}else if(E[st]===null){E[st]=Ce,Se=st;break}if(Se===-1)break}const ie=C[Se];ie&&ie.connect(Ce)}}const ae=new O,he=new O;function ne(le,ve,Ce){ae.setFromMatrixPosition(ve.matrixWorld),he.setFromMatrixPosition(Ce.matrixWorld);const Se=ae.distanceTo(he),ie=ve.projectionMatrix.elements,st=Ce.projectionMatrix.elements,ze=ie[14]/(ie[10]-1),Lt=ie[14]/(ie[10]+1),Tt=(ie[9]+1)/ie[5],nt=(ie[9]-1)/ie[5],B=(ie[8]-1)/ie[0],Yt=(st[8]+1)/st[0],ot=ze*B,at=ze*Yt,Ie=Se/(-B+Yt),dt=Ie*-B;if(ve.matrixWorld.decompose(le.position,le.quaternion,le.scale),le.translateX(dt),le.translateZ(Ie),le.matrixWorld.compose(le.position,le.quaternion,le.scale),le.matrixWorldInverse.copy(le.matrixWorld).invert(),ie[10]===-1)le.projectionMatrix.copy(ve.projectionMatrix),le.projectionMatrixInverse.copy(ve.projectionMatrixInverse);else{const De=ze+Ie,P=Lt+Ie,g=ot-dt,a=at+(Se-dt),S=Tt*Lt/P*De,y=nt*Lt/P*De;le.projectionMatrix.makePerspective(g,a,S,y,De,P),le.projectionMatrixInverse.copy(le.projectionMatrix).invert()}}function pe(le,ve){ve===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(ve.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(r===null)return;let ve=le.near,Ce=le.far;b.texture!==null&&(b.depthNear>0&&(ve=b.depthNear),b.depthFar>0&&(Ce=b.depthFar)),M.near=w.near=F.near=ve,M.far=w.far=F.far=Ce,(N!==M.near||q!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,q=M.far),F.layers.mask=le.layers.mask|2,w.layers.mask=le.layers.mask|4,M.layers.mask=F.layers.mask|w.layers.mask;const Se=le.parent,ie=M.cameras;pe(M,Se);for(let st=0;st<ie.length;st++)pe(ie[st],Se);ie.length===2?ne(M,F,w):M.projectionMatrix.copy(F.projectionMatrix),ge(le,M,Se)};function ge(le,ve,Ce){Ce===null?le.matrix.copy(ve.matrixWorld):(le.matrix.copy(Ce.matrixWorld),le.matrix.invert(),le.matrix.multiply(ve.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(ve.projectionMatrix),le.projectionMatrixInverse.copy(ve.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=Ss*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(le){c=le,f!==null&&(f.fixedFoveation=le),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=le)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(M)};let we=null;function je(le,ve){if(u=ve.getViewerPose(d||o),x=ve,u!==null){const Ce=u.views;m!==null&&(e.setRenderTargetFramebuffer(R,m.framebuffer),e.setRenderTarget(R));let Se=!1;Ce.length!==M.cameras.length&&(M.cameras.length=0,Se=!0);for(let ze=0;ze<Ce.length;ze++){const Lt=Ce[ze];let Tt=null;if(m!==null)Tt=m.getViewport(Lt);else{const B=h.getViewSubImage(f,Lt);Tt=B.viewport,ze===0&&(e.setRenderTargetTextures(R,B.colorTexture,B.depthStencilTexture),e.setRenderTarget(R))}let nt=v[ze];nt===void 0&&(nt=new mn,nt.layers.enable(ze),nt.viewport=new Et,v[ze]=nt),nt.matrix.fromArray(Lt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Lt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(Tt.x,Tt.y,Tt.width,Tt.height),ze===0&&(M.matrix.copy(nt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Se===!0&&M.cameras.push(nt)}const ie=r.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&h){const ze=h.getDepthInformation(Ce[0]);ze&&ze.isValid&&ze.texture&&b.init(e,ze,r.renderState)}}for(let Ce=0;Ce<C.length;Ce++){const Se=E[Ce],ie=C[Ce];Se!==null&&ie!==void 0&&ie.update(Se,ve,d||o)}we&&we(le,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),x=null}const ct=new $u;ct.setAnimationLoop(je),this.setAnimationLoop=function(le){we=le},this.dispose=function(){}}}const Oi=new Xn,hx=new At;function fx(i,e){function t(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function n(_,p){p.color.getRGB(_.fogColor.value,zu(i)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function r(_,p,R,C,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(_,p):p.isMeshToonMaterial?(s(_,p),h(_,p)):p.isMeshPhongMaterial?(s(_,p),u(_,p)):p.isMeshStandardMaterial?(s(_,p),f(_,p),p.isMeshPhysicalMaterial&&m(_,p,E)):p.isMeshMatcapMaterial?(s(_,p),x(_,p)):p.isMeshDepthMaterial?s(_,p):p.isMeshDistanceMaterial?(s(_,p),b(_,p)):p.isMeshNormalMaterial?s(_,p):p.isLineBasicMaterial?(o(_,p),p.isLineDashedMaterial&&l(_,p)):p.isPointsMaterial?c(_,p,R,C):p.isSpriteMaterial?d(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,t(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===sn&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,t(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===sn&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,t(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,t(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);const R=e.get(p),C=R.envMap,E=R.envMapRotation;C&&(_.envMap.value=C,Oi.copy(E),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),_.envMapRotation.value.setFromMatrix4(hx.makeRotationFromEuler(Oi)),_.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,_.aoMapTransform))}function o(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform))}function l(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function c(_,p,R,C){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*R,_.scale.value=C*.5,p.map&&(_.map.value=p.map,t(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function d(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,t(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,t(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function u(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function h(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function f(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function m(_,p,R){_.ior.value=p.ior,p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===sn&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=R.texture,_.transmissionSamplerSize.value.set(R.width,R.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,p){p.matcap&&(_.matcap.value=p.matcap)}function b(_,p){const R=e.get(p).light;_.referencePosition.value.setFromMatrixPosition(R.matrixWorld),_.nearDistance.value=R.shadow.camera.near,_.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function px(i,e,t,n){let r={},s={},o=[];const l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(R,C){const E=C.program;n.uniformBlockBinding(R,E)}function d(R,C){let E=r[R.id];E===void 0&&(x(R),E=u(R),r[R.id]=E,R.addEventListener("dispose",_));const H=C.program;n.updateUBOMapping(R,H);const k=e.render.frame;s[R.id]!==k&&(f(R),s[R.id]=k)}function u(R){const C=h();R.__bindingPointIndex=C;const E=i.createBuffer(),H=R.__size,k=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,H,k),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,C,E),E}function h(){for(let R=0;R<l;R++)if(o.indexOf(R)===-1)return o.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(R){const C=r[R.id],E=R.uniforms,H=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let k=0,F=E.length;k<F;k++){const w=Array.isArray(E[k])?E[k]:[E[k]];for(let v=0,M=w.length;v<M;v++){const N=w[v];if(m(N,k,v,H)===!0){const q=N.__offset,$=Array.isArray(N.value)?N.value:[N.value];let se=0;for(let oe=0;oe<$.length;oe++){const ae=$[oe],he=b(ae);typeof ae=="number"||typeof ae=="boolean"?(N.__data[0]=ae,i.bufferSubData(i.UNIFORM_BUFFER,q+se,N.__data)):ae.isMatrix3?(N.__data[0]=ae.elements[0],N.__data[1]=ae.elements[1],N.__data[2]=ae.elements[2],N.__data[3]=0,N.__data[4]=ae.elements[3],N.__data[5]=ae.elements[4],N.__data[6]=ae.elements[5],N.__data[7]=0,N.__data[8]=ae.elements[6],N.__data[9]=ae.elements[7],N.__data[10]=ae.elements[8],N.__data[11]=0):(ae.toArray(N.__data,se),se+=he.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,N.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(R,C,E,H){const k=R.value,F=C+"_"+E;if(H[F]===void 0)return typeof k=="number"||typeof k=="boolean"?H[F]=k:H[F]=k.clone(),!0;{const w=H[F];if(typeof k=="number"||typeof k=="boolean"){if(w!==k)return H[F]=k,!0}else if(w.equals(k)===!1)return w.copy(k),!0}return!1}function x(R){const C=R.uniforms;let E=0;const H=16;for(let F=0,w=C.length;F<w;F++){const v=Array.isArray(C[F])?C[F]:[C[F]];for(let M=0,N=v.length;M<N;M++){const q=v[M],$=Array.isArray(q.value)?q.value:[q.value];for(let se=0,oe=$.length;se<oe;se++){const ae=$[se],he=b(ae),ne=E%H,pe=ne%he.boundary,ge=ne+pe;E+=pe,ge!==0&&H-ge<he.storage&&(E+=H-ge),q.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=E,E+=he.storage}}}const k=E%H;return k>0&&(E+=H-k),R.__size=E,R.__cache={},this}function b(R){const C={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(C.boundary=4,C.storage=4):R.isVector2?(C.boundary=8,C.storage=8):R.isVector3||R.isColor?(C.boundary=16,C.storage=12):R.isVector4?(C.boundary=16,C.storage=16):R.isMatrix3?(C.boundary=48,C.storage=48):R.isMatrix4?(C.boundary=64,C.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),C}function _(R){const C=R.target;C.removeEventListener("dispose",_);const E=o.indexOf(C.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(r[C.id]),delete r[C.id],delete s[C.id]}function p(){for(const R in r)i.deleteBuffer(r[R]);o=[],r={},s={}}return{bind:c,update:d,dispose:p}}class mx{constructor(e={}){const{canvas:t=Of(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const x=new Uint32Array(4),b=new Int32Array(4);let _=null,p=null;const R=[],C=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const E=this;let H=!1;this._outputColorSpace=Ft;let k=0,F=0,w=null,v=-1,M=null;const N=new Et,q=new Et;let $=null;const se=new Fe(0);let oe=0,ae=t.width,he=t.height,ne=1,pe=null,ge=null;const we=new Et(0,0,ae,he),je=new Et(0,0,ae,he);let ct=!1;const le=new fc;let ve=!1,Ce=!1;const Se=new At,ie=new At,st=new O,ze=new Et,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tt=!1;function nt(){return w===null?ne:1}let B=n;function Yt(T,Z){return t.getContext(T,Z)}try{const T={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${nc}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",_e,!1),B===null){const Z="webgl2";if(B=Yt(Z,T),B===null)throw Yt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ot,at,Ie,dt,De,P,g,a,S,y,A,G,W,K,me,j,ce,D,L,z,X,I,ue,U;function re(){ot=new Tg(B),ot.init(),I=new ox(B,ot),at=new xg(B,ot,e,I),Ie=new sx(B,ot),at.reverseDepthBuffer&&f&&Ie.buffers.depth.setReversed(!0),dt=new Rg(B),De=new Z_,P=new ax(B,ot,Ie,De,at,I,dt),g=new Sg(E),a=new Eg(E),S=new Up(B),ue=new gg(B,S),y=new wg(B,S,dt,ue),A=new Pg(B,y,S,dt),L=new Cg(B,at,P),j=new vg(De),G=new X_(E,g,a,ot,at,ue,j),W=new fx(E,De),K=new q_,me=new ex(ot),D=new mg(E,g,a,Ie,A,m,c),ce=new ix(E,A,at),U=new px(B,dt,at,Ie),z=new _g(B,ot,dt),X=new Ag(B,ot,dt),dt.programs=G.programs,E.capabilities=at,E.extensions=ot,E.properties=De,E.renderLists=K,E.shadowMap=ce,E.state=Ie,E.info=dt}re();const V=new ux(E,B);this.xr=V,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const T=ot.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ot.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(T){T!==void 0&&(ne=T,this.setSize(ae,he,!1))},this.getSize=function(T){return T.set(ae,he)},this.setSize=function(T,Z,ee=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ae=T,he=Z,t.width=Math.floor(T*ne),t.height=Math.floor(Z*ne),ee===!0&&(t.style.width=T+"px",t.style.height=Z+"px"),this.setViewport(0,0,T,Z)},this.getDrawingBufferSize=function(T){return T.set(ae*ne,he*ne).floor()},this.setDrawingBufferSize=function(T,Z,ee){ae=T,he=Z,ne=ee,t.width=Math.floor(T*ee),t.height=Math.floor(Z*ee),this.setViewport(0,0,T,Z)},this.getCurrentViewport=function(T){return T.copy(N)},this.getViewport=function(T){return T.copy(we)},this.setViewport=function(T,Z,ee,te){T.isVector4?we.set(T.x,T.y,T.z,T.w):we.set(T,Z,ee,te),Ie.viewport(N.copy(we).multiplyScalar(ne).round())},this.getScissor=function(T){return T.copy(je)},this.setScissor=function(T,Z,ee,te){T.isVector4?je.set(T.x,T.y,T.z,T.w):je.set(T,Z,ee,te),Ie.scissor(q.copy(je).multiplyScalar(ne).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(T){Ie.setScissorTest(ct=T)},this.setOpaqueSort=function(T){pe=T},this.setTransparentSort=function(T){ge=T},this.getClearColor=function(T){return T.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(T=!0,Z=!0,ee=!0){let te=0;if(T){let Y=!1;if(w!==null){const xe=w.texture.format;Y=xe===lc||xe===oc||xe===ac}if(Y){const xe=w.texture.type,Ee=xe===li||xe===rr||xe===gs||xe===_s||xe===rc||xe===sc,Re=D.getClearColor(),Le=D.getClearAlpha(),$e=Re.r,Ze=Re.g,Oe=Re.b;Ee?(x[0]=$e,x[1]=Ze,x[2]=Oe,x[3]=Le,B.clearBufferuiv(B.COLOR,0,x)):(b[0]=$e,b[1]=Ze,b[2]=Oe,b[3]=Le,B.clearBufferiv(B.COLOR,0,b))}else te|=B.COLOR_BUFFER_BIT}Z&&(te|=B.DEPTH_BUFFER_BIT),ee&&(te|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),D.dispose(),K.dispose(),me.dispose(),De.dispose(),g.dispose(),a.dispose(),A.dispose(),ue.dispose(),U.dispose(),G.dispose(),V.dispose(),V.removeEventListener("sessionstart",it),V.removeEventListener("sessionend",wt),Rt.stop()};function Q(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const T=dt.autoReset,Z=ce.enabled,ee=ce.autoUpdate,te=ce.needsUpdate,Y=ce.type;re(),dt.autoReset=T,ce.enabled=Z,ce.autoUpdate=ee,ce.needsUpdate=te,ce.type=Y}function _e(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Pe(T){const Z=T.target;Z.removeEventListener("dispose",Pe),ye(Z)}function ye(T){Te(T),De.remove(T)}function Te(T){const Z=De.get(T).programs;Z!==void 0&&(Z.forEach(function(ee){G.releaseProgram(ee)}),T.isShaderMaterial&&G.releaseShaderCache(T))}this.renderBufferDirect=function(T,Z,ee,te,Y,xe){Z===null&&(Z=Lt);const Ee=Y.isMesh&&Y.matrixWorld.determinant()<0,Re=Ph(T,Z,ee,te,Y);Ie.setMaterial(te,Ee);let Le=ee.index,$e=1;if(te.wireframe===!0){if(Le=y.getWireframeAttribute(ee),Le===void 0)return;$e=2}const Ze=ee.drawRange,Oe=ee.attributes.position;let ut=Ze.start*$e,xt=(Ze.start+Ze.count)*$e;xe!==null&&(ut=Math.max(ut,xe.start*$e),xt=Math.min(xt,(xe.start+xe.count)*$e)),Le!==null?(ut=Math.max(ut,0),xt=Math.min(xt,Le.count)):Oe!=null&&(ut=Math.max(ut,0),xt=Math.min(xt,Oe.count));const zt=xt-ut;if(zt<0||zt===1/0)return;ue.setup(Y,te,Re,ee,Le);let kt,mt=z;if(Le!==null&&(kt=S.get(Le),mt=X,mt.setIndex(kt)),Y.isMesh)te.wireframe===!0?(Ie.setLineWidth(te.wireframeLinewidth*nt()),mt.setMode(B.LINES)):mt.setMode(B.TRIANGLES);else if(Y.isLine){let Ge=te.linewidth;Ge===void 0&&(Ge=1),Ie.setLineWidth(Ge*nt()),Y.isLineSegments?mt.setMode(B.LINES):Y.isLineLoop?mt.setMode(B.LINE_LOOP):mt.setMode(B.LINE_STRIP)}else Y.isPoints?mt.setMode(B.POINTS):Y.isSprite&&mt.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)Ma("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),mt.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))mt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Ge=Y._multiDrawStarts,qt=Y._multiDrawCounts,vt=Y._multiDrawCount,Tn=Le?S.get(Le).bytesPerElement:1,lr=De.get(te).currentProgram.getUniforms();for(let dn=0;dn<vt;dn++)lr.setValue(B,"_gl_DrawID",dn),mt.render(Ge[dn]/Tn,qt[dn])}else if(Y.isInstancedMesh)mt.renderInstances(ut,zt,Y.count);else if(ee.isInstancedBufferGeometry){const Ge=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,qt=Math.min(ee.instanceCount,Ge);mt.renderInstances(ut,zt,qt)}else mt.render(ut,zt)};function He(T,Z,ee){T.transparent===!0&&T.side===ln&&T.forceSinglePass===!1?(T.side=sn,T.needsUpdate=!0,Us(T,Z,ee),T.side=Ci,T.needsUpdate=!0,Us(T,Z,ee),T.side=ln):Us(T,Z,ee)}this.compile=function(T,Z,ee=null){ee===null&&(ee=T),p=me.get(ee),p.init(Z),C.push(p),ee.traverseVisible(function(Y){Y.isLight&&Y.layers.test(Z.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),T!==ee&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(Z.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();const te=new Set;return T.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const xe=Y.material;if(xe)if(Array.isArray(xe))for(let Ee=0;Ee<xe.length;Ee++){const Re=xe[Ee];He(Re,ee,Y),te.add(Re)}else He(xe,ee,Y),te.add(xe)}),p=C.pop(),te},this.compileAsync=function(T,Z,ee=null){const te=this.compile(T,Z,ee);return new Promise(Y=>{function xe(){if(te.forEach(function(Ee){De.get(Ee).currentProgram.isReady()&&te.delete(Ee)}),te.size===0){Y(T);return}setTimeout(xe,10)}ot.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let pt=null;function Ut(T){pt&&pt(T)}function it(){Rt.stop()}function wt(){Rt.start()}const Rt=new $u;Rt.setAnimationLoop(Ut),typeof self<"u"&&Rt.setContext(self),this.setAnimationLoop=function(T){pt=T,V.setAnimationLoop(T),T===null?Rt.stop():Rt.start()},V.addEventListener("sessionstart",it),V.addEventListener("sessionend",wt),this.render=function(T,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(Z),Z=V.getCamera()),T.isScene===!0&&T.onBeforeRender(E,T,Z,w),p=me.get(T,C.length),p.init(Z),C.push(p),ie.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),le.setFromProjectionMatrix(ie),Ce=this.localClippingEnabled,ve=j.init(this.clippingPlanes,Ce),_=K.get(T,R.length),_.init(),R.push(_),V.enabled===!0&&V.isPresenting===!0){const xe=E.xr.getDepthSensingMesh();xe!==null&&On(xe,Z,-1/0,E.sortObjects)}On(T,Z,0,E.sortObjects),_.finish(),E.sortObjects===!0&&_.sort(pe,ge),Tt=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,Tt&&D.addToRenderList(_,T),this.info.render.frame++,ve===!0&&j.beginShadows();const ee=p.state.shadowsArray;ce.render(ee,T,Z),ve===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset();const te=_.opaque,Y=_.transmissive;if(p.setupLights(),Z.isArrayCamera){const xe=Z.cameras;if(Y.length>0)for(let Ee=0,Re=xe.length;Ee<Re;Ee++){const Le=xe[Ee];Ic(te,Y,T,Le)}Tt&&D.render(T);for(let Ee=0,Re=xe.length;Ee<Re;Ee++){const Le=xe[Ee];Ii(_,T,Le,Le.viewport)}}else Y.length>0&&Ic(te,Y,T,Z),Tt&&D.render(T),Ii(_,T,Z);w!==null&&F===0&&(P.updateMultisampleRenderTarget(w),P.updateRenderTargetMipmap(w)),T.isScene===!0&&T.onAfterRender(E,T,Z),ue.resetDefaultState(),v=-1,M=null,C.pop(),C.length>0?(p=C[C.length-1],ve===!0&&j.setGlobalState(E.clippingPlanes,p.state.camera)):p=null,R.pop(),R.length>0?_=R[R.length-1]:_=null};function On(T,Z,ee,te){if(T.visible===!1)return;if(T.layers.test(Z.layers)){if(T.isGroup)ee=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(Z);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||le.intersectsSprite(T)){te&&ze.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ie);const Ee=A.update(T),Re=T.material;Re.visible&&_.push(T,Ee,Re,ee,ze.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||le.intersectsObject(T))){const Ee=A.update(T),Re=T.material;if(te&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ze.copy(T.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ze.copy(Ee.boundingSphere.center)),ze.applyMatrix4(T.matrixWorld).applyMatrix4(ie)),Array.isArray(Re)){const Le=Ee.groups;for(let $e=0,Ze=Le.length;$e<Ze;$e++){const Oe=Le[$e],ut=Re[Oe.materialIndex];ut&&ut.visible&&_.push(T,Ee,ut,ee,ze.z,Oe)}}else Re.visible&&_.push(T,Ee,Re,ee,ze.z,null)}}const xe=T.children;for(let Ee=0,Re=xe.length;Ee<Re;Ee++)On(xe[Ee],Z,ee,te)}function Ii(T,Z,ee,te){const Y=T.opaque,xe=T.transmissive,Ee=T.transparent;p.setupLightsView(ee),ve===!0&&j.setGlobalState(E.clippingPlanes,ee),te&&Ie.viewport(N.copy(te)),Y.length>0&&Is(Y,Z,ee),xe.length>0&&Is(xe,Z,ee),Ee.length>0&&Is(Ee,Z,ee),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Ic(T,Z,ee,te){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[te.id]===void 0&&(p.state.transmissionRenderTarget[te.id]=new sr(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?ws:li,minFilter:$i,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));const xe=p.state.transmissionRenderTarget[te.id],Ee=te.viewport||N;xe.setSize(Ee.z*E.transmissionResolutionScale,Ee.w*E.transmissionResolutionScale);const Re=E.getRenderTarget();E.setRenderTarget(xe),E.getClearColor(se),oe=E.getClearAlpha(),oe<1&&E.setClearColor(16777215,.5),E.clear(),Tt&&D.render(ee);const Le=E.toneMapping;E.toneMapping=Ai;const $e=te.viewport;if(te.viewport!==void 0&&(te.viewport=void 0),p.setupLightsView(te),ve===!0&&j.setGlobalState(E.clippingPlanes,te),Is(T,ee,te),P.updateMultisampleRenderTarget(xe),P.updateRenderTargetMipmap(xe),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let Oe=0,ut=Z.length;Oe<ut;Oe++){const xt=Z[Oe],zt=xt.object,kt=xt.geometry,mt=xt.material,Ge=xt.group;if(mt.side===ln&&zt.layers.test(te.layers)){const qt=mt.side;mt.side=sn,mt.needsUpdate=!0,Uc(zt,ee,te,kt,mt,Ge),mt.side=qt,mt.needsUpdate=!0,Ze=!0}}Ze===!0&&(P.updateMultisampleRenderTarget(xe),P.updateRenderTargetMipmap(xe))}E.setRenderTarget(Re),E.setClearColor(se,oe),$e!==void 0&&(te.viewport=$e),E.toneMapping=Le}function Is(T,Z,ee){const te=Z.isScene===!0?Z.overrideMaterial:null;for(let Y=0,xe=T.length;Y<xe;Y++){const Ee=T[Y],Re=Ee.object,Le=Ee.geometry,$e=Ee.group;let Ze=Ee.material;Ze.allowOverride===!0&&te!==null&&(Ze=te),Re.layers.test(ee.layers)&&Uc(Re,Z,ee,Le,Ze,$e)}}function Uc(T,Z,ee,te,Y,xe){T.onBeforeRender(E,Z,ee,te,Y,xe),T.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(E,Z,ee,te,T,xe),Y.transparent===!0&&Y.side===ln&&Y.forceSinglePass===!1?(Y.side=sn,Y.needsUpdate=!0,E.renderBufferDirect(ee,Z,te,Y,T,xe),Y.side=Ci,Y.needsUpdate=!0,E.renderBufferDirect(ee,Z,te,Y,T,xe),Y.side=ln):E.renderBufferDirect(ee,Z,te,Y,T,xe),T.onAfterRender(E,Z,ee,te,Y,xe)}function Us(T,Z,ee){Z.isScene!==!0&&(Z=Lt);const te=De.get(T),Y=p.state.lights,xe=p.state.shadowsArray,Ee=Y.state.version,Re=G.getParameters(T,Y.state,xe,Z,ee),Le=G.getProgramCacheKey(Re);let $e=te.programs;te.environment=T.isMeshStandardMaterial?Z.environment:null,te.fog=Z.fog,te.envMap=(T.isMeshStandardMaterial?a:g).get(T.envMap||te.environment),te.envMapRotation=te.environment!==null&&T.envMap===null?Z.environmentRotation:T.envMapRotation,$e===void 0&&(T.addEventListener("dispose",Pe),$e=new Map,te.programs=$e);let Ze=$e.get(Le);if(Ze!==void 0){if(te.currentProgram===Ze&&te.lightsStateVersion===Ee)return Fc(T,Re),Ze}else Re.uniforms=G.getUniforms(T),T.onBeforeCompile(Re,E),Ze=G.acquireProgram(Re,Le),$e.set(Le,Ze),te.uniforms=Re.uniforms;const Oe=te.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Oe.clippingPlanes=j.uniform),Fc(T,Re),te.needsLights=Dh(T),te.lightsStateVersion=Ee,te.needsLights&&(Oe.ambientLightColor.value=Y.state.ambient,Oe.lightProbe.value=Y.state.probe,Oe.directionalLights.value=Y.state.directional,Oe.directionalLightShadows.value=Y.state.directionalShadow,Oe.spotLights.value=Y.state.spot,Oe.spotLightShadows.value=Y.state.spotShadow,Oe.rectAreaLights.value=Y.state.rectArea,Oe.ltc_1.value=Y.state.rectAreaLTC1,Oe.ltc_2.value=Y.state.rectAreaLTC2,Oe.pointLights.value=Y.state.point,Oe.pointLightShadows.value=Y.state.pointShadow,Oe.hemisphereLights.value=Y.state.hemi,Oe.directionalShadowMap.value=Y.state.directionalShadowMap,Oe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Oe.spotShadowMap.value=Y.state.spotShadowMap,Oe.spotLightMatrix.value=Y.state.spotLightMatrix,Oe.spotLightMap.value=Y.state.spotLightMap,Oe.pointShadowMap.value=Y.state.pointShadowMap,Oe.pointShadowMatrix.value=Y.state.pointShadowMatrix),te.currentProgram=Ze,te.uniformsList=null,Ze}function kc(T){if(T.uniformsList===null){const Z=T.currentProgram.getUniforms();T.uniformsList=ba.seqWithValue(Z.seq,T.uniforms)}return T.uniformsList}function Fc(T,Z){const ee=De.get(T);ee.outputColorSpace=Z.outputColorSpace,ee.batching=Z.batching,ee.batchingColor=Z.batchingColor,ee.instancing=Z.instancing,ee.instancingColor=Z.instancingColor,ee.instancingMorph=Z.instancingMorph,ee.skinning=Z.skinning,ee.morphTargets=Z.morphTargets,ee.morphNormals=Z.morphNormals,ee.morphColors=Z.morphColors,ee.morphTargetsCount=Z.morphTargetsCount,ee.numClippingPlanes=Z.numClippingPlanes,ee.numIntersection=Z.numClipIntersection,ee.vertexAlphas=Z.vertexAlphas,ee.vertexTangents=Z.vertexTangents,ee.toneMapping=Z.toneMapping}function Ph(T,Z,ee,te,Y){Z.isScene!==!0&&(Z=Lt),P.resetTextureUnits();const xe=Z.fog,Ee=te.isMeshStandardMaterial?Z.environment:null,Re=w===null?E.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Vr,Le=(te.isMeshStandardMaterial?a:g).get(te.envMap||Ee),$e=te.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Ze=!!ee.attributes.tangent&&(!!te.normalMap||te.anisotropy>0),Oe=!!ee.morphAttributes.position,ut=!!ee.morphAttributes.normal,xt=!!ee.morphAttributes.color;let zt=Ai;te.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(zt=E.toneMapping);const kt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,mt=kt!==void 0?kt.length:0,Ge=De.get(te),qt=p.state.lights;if(ve===!0&&(Ce===!0||T!==M)){const tn=T===M&&te.id===v;j.setState(te,T,tn)}let vt=!1;te.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==qt.state.version||Ge.outputColorSpace!==Re||Y.isBatchedMesh&&Ge.batching===!1||!Y.isBatchedMesh&&Ge.batching===!0||Y.isBatchedMesh&&Ge.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Ge.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Ge.instancing===!1||!Y.isInstancedMesh&&Ge.instancing===!0||Y.isSkinnedMesh&&Ge.skinning===!1||!Y.isSkinnedMesh&&Ge.skinning===!0||Y.isInstancedMesh&&Ge.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ge.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ge.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ge.instancingMorph===!1&&Y.morphTexture!==null||Ge.envMap!==Le||te.fog===!0&&Ge.fog!==xe||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==j.numPlanes||Ge.numIntersection!==j.numIntersection)||Ge.vertexAlphas!==$e||Ge.vertexTangents!==Ze||Ge.morphTargets!==Oe||Ge.morphNormals!==ut||Ge.morphColors!==xt||Ge.toneMapping!==zt||Ge.morphTargetsCount!==mt)&&(vt=!0):(vt=!0,Ge.__version=te.version);let Tn=Ge.currentProgram;vt===!0&&(Tn=Us(te,Z,Y));let lr=!1,dn=!1,Jr=!1;const Dt=Tn.getUniforms(),vn=Ge.uniforms;if(Ie.useProgram(Tn.program)&&(lr=!0,dn=!0,Jr=!0),te.id!==v&&(v=te.id,dn=!0),lr||M!==T){Ie.buffers.depth.getReversed()?(Se.copy(T.projectionMatrix),Gf(Se),Vf(Se),Dt.setValue(B,"projectionMatrix",Se)):Dt.setValue(B,"projectionMatrix",T.projectionMatrix),Dt.setValue(B,"viewMatrix",T.matrixWorldInverse);const an=Dt.map.cameraPosition;an!==void 0&&an.setValue(B,st.setFromMatrixPosition(T.matrixWorld)),at.logarithmicDepthBuffer&&Dt.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(te.isMeshPhongMaterial||te.isMeshToonMaterial||te.isMeshLambertMaterial||te.isMeshBasicMaterial||te.isMeshStandardMaterial||te.isShaderMaterial)&&Dt.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,dn=!0,Jr=!0)}if(Y.isSkinnedMesh){Dt.setOptional(B,Y,"bindMatrix"),Dt.setOptional(B,Y,"bindMatrixInverse");const tn=Y.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Dt.setValue(B,"boneTexture",tn.boneTexture,P))}Y.isBatchedMesh&&(Dt.setOptional(B,Y,"batchingTexture"),Dt.setValue(B,"batchingTexture",Y._matricesTexture,P),Dt.setOptional(B,Y,"batchingIdTexture"),Dt.setValue(B,"batchingIdTexture",Y._indirectTexture,P),Dt.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Dt.setValue(B,"batchingColorTexture",Y._colorsTexture,P));const Sn=ee.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&L.update(Y,ee,Tn),(dn||Ge.receiveShadow!==Y.receiveShadow)&&(Ge.receiveShadow=Y.receiveShadow,Dt.setValue(B,"receiveShadow",Y.receiveShadow)),te.isMeshGouraudMaterial&&te.envMap!==null&&(vn.envMap.value=Le,vn.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),te.isMeshStandardMaterial&&te.envMap===null&&Z.environment!==null&&(vn.envMapIntensity.value=Z.environmentIntensity),dn&&(Dt.setValue(B,"toneMappingExposure",E.toneMappingExposure),Ge.needsLights&&Lh(vn,Jr),xe&&te.fog===!0&&W.refreshFogUniforms(vn,xe),W.refreshMaterialUniforms(vn,te,ne,he,p.state.transmissionRenderTarget[T.id]),ba.upload(B,kc(Ge),vn,P)),te.isShaderMaterial&&te.uniformsNeedUpdate===!0&&(ba.upload(B,kc(Ge),vn,P),te.uniformsNeedUpdate=!1),te.isSpriteMaterial&&Dt.setValue(B,"center",Y.center),Dt.setValue(B,"modelViewMatrix",Y.modelViewMatrix),Dt.setValue(B,"normalMatrix",Y.normalMatrix),Dt.setValue(B,"modelMatrix",Y.matrixWorld),te.isShaderMaterial||te.isRawShaderMaterial){const tn=te.uniformsGroups;for(let an=0,$a=tn.length;an<$a;an++){const Ui=tn[an];U.update(Ui,Tn),U.bind(Ui,Tn)}}return Tn}function Lh(T,Z){T.ambientLightColor.needsUpdate=Z,T.lightProbe.needsUpdate=Z,T.directionalLights.needsUpdate=Z,T.directionalLightShadows.needsUpdate=Z,T.pointLights.needsUpdate=Z,T.pointLightShadows.needsUpdate=Z,T.spotLights.needsUpdate=Z,T.spotLightShadows.needsUpdate=Z,T.rectAreaLights.needsUpdate=Z,T.hemisphereLights.needsUpdate=Z}function Dh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(T,Z,ee){const te=De.get(T);te.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,te.__autoAllocateDepthBuffer===!1&&(te.__useRenderToTexture=!1),De.get(T.texture).__webglTexture=Z,De.get(T.depthTexture).__webglTexture=te.__autoAllocateDepthBuffer?void 0:ee,te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,Z){const ee=De.get(T);ee.__webglFramebuffer=Z,ee.__useDefaultFramebuffer=Z===void 0};const Ih=B.createFramebuffer();this.setRenderTarget=function(T,Z=0,ee=0){w=T,k=Z,F=ee;let te=!0,Y=null,xe=!1,Ee=!1;if(T){const Le=De.get(T);if(Le.__useDefaultFramebuffer!==void 0)Ie.bindFramebuffer(B.FRAMEBUFFER,null),te=!1;else if(Le.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(Le.__hasExternalTextures)P.rebindTextures(T,De.get(T.texture).__webglTexture,De.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Oe=T.depthTexture;if(Le.__boundDepthTexture!==Oe){if(Oe!==null&&De.has(Oe)&&(T.width!==Oe.image.width||T.height!==Oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}const $e=T.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Ee=!0);const Ze=De.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ze[Z])?Y=Ze[Z][ee]:Y=Ze[Z],xe=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?Y=De.get(T).__webglMultisampledFramebuffer:Array.isArray(Ze)?Y=Ze[ee]:Y=Ze,N.copy(T.viewport),q.copy(T.scissor),$=T.scissorTest}else N.copy(we).multiplyScalar(ne).floor(),q.copy(je).multiplyScalar(ne).floor(),$=ct;if(ee!==0&&(Y=Ih),Ie.bindFramebuffer(B.FRAMEBUFFER,Y)&&te&&Ie.drawBuffers(T,Y),Ie.viewport(N),Ie.scissor(q),Ie.setScissorTest($),xe){const Le=De.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Le.__webglTexture,ee)}else if(Ee){const Le=De.get(T.texture),$e=Z;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Le.__webglTexture,ee,$e)}else if(T!==null&&ee!==0){const Le=De.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Le.__webglTexture,ee)}v=-1},this.readRenderTargetPixels=function(T,Z,ee,te,Y,xe,Ee){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=De.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ee!==void 0&&(Re=Re[Ee]),Re){Ie.bindFramebuffer(B.FRAMEBUFFER,Re);try{const Le=T.texture,$e=Le.format,Ze=Le.type;if(!at.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=T.width-te&&ee>=0&&ee<=T.height-Y&&B.readPixels(Z,ee,te,Y,I.convert($e),I.convert(Ze),xe)}finally{const Le=w!==null?De.get(w).__webglFramebuffer:null;Ie.bindFramebuffer(B.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(T,Z,ee,te,Y,xe,Ee){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=De.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ee!==void 0&&(Re=Re[Ee]),Re)if(Z>=0&&Z<=T.width-te&&ee>=0&&ee<=T.height-Y){Ie.bindFramebuffer(B.FRAMEBUFFER,Re);const Le=T.texture,$e=Le.format,Ze=Le.type;if(!at.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Oe=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Oe),B.bufferData(B.PIXEL_PACK_BUFFER,xe.byteLength,B.STREAM_READ),B.readPixels(Z,ee,te,Y,I.convert($e),I.convert(Ze),0);const ut=w!==null?De.get(w).__webglFramebuffer:null;Ie.bindFramebuffer(B.FRAMEBUFFER,ut);const xt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Hf(B,xt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Oe),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,xe),B.deleteBuffer(Oe),B.deleteSync(xt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,Z=null,ee=0){const te=Math.pow(2,-ee),Y=Math.floor(T.image.width*te),xe=Math.floor(T.image.height*te),Ee=Z!==null?Z.x:0,Re=Z!==null?Z.y:0;P.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,ee,0,0,Ee,Re,Y,xe),Ie.unbindTexture()};const Uh=B.createFramebuffer(),kh=B.createFramebuffer();this.copyTextureToTexture=function(T,Z,ee=null,te=null,Y=0,xe=null){xe===null&&(Y!==0?(Ma("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),xe=Y,Y=0):xe=0);let Ee,Re,Le,$e,Ze,Oe,ut,xt,zt;const kt=T.isCompressedTexture?T.mipmaps[xe]:T.image;if(ee!==null)Ee=ee.max.x-ee.min.x,Re=ee.max.y-ee.min.y,Le=ee.isBox3?ee.max.z-ee.min.z:1,$e=ee.min.x,Ze=ee.min.y,Oe=ee.isBox3?ee.min.z:0;else{const Sn=Math.pow(2,-Y);Ee=Math.floor(kt.width*Sn),Re=Math.floor(kt.height*Sn),T.isDataArrayTexture?Le=kt.depth:T.isData3DTexture?Le=Math.floor(kt.depth*Sn):Le=1,$e=0,Ze=0,Oe=0}te!==null?(ut=te.x,xt=te.y,zt=te.z):(ut=0,xt=0,zt=0);const mt=I.convert(Z.format),Ge=I.convert(Z.type);let qt;Z.isData3DTexture?(P.setTexture3D(Z,0),qt=B.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(P.setTexture2DArray(Z,0),qt=B.TEXTURE_2D_ARRAY):(P.setTexture2D(Z,0),qt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,Z.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,Z.unpackAlignment);const vt=B.getParameter(B.UNPACK_ROW_LENGTH),Tn=B.getParameter(B.UNPACK_IMAGE_HEIGHT),lr=B.getParameter(B.UNPACK_SKIP_PIXELS),dn=B.getParameter(B.UNPACK_SKIP_ROWS),Jr=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,kt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,kt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,$e),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ze),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Oe);const Dt=T.isDataArrayTexture||T.isData3DTexture,vn=Z.isDataArrayTexture||Z.isData3DTexture;if(T.isDepthTexture){const Sn=De.get(T),tn=De.get(Z),an=De.get(Sn.__renderTarget),$a=De.get(tn.__renderTarget);Ie.bindFramebuffer(B.READ_FRAMEBUFFER,an.__webglFramebuffer),Ie.bindFramebuffer(B.DRAW_FRAMEBUFFER,$a.__webglFramebuffer);for(let Ui=0;Ui<Le;Ui++)Dt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,De.get(T).__webglTexture,Y,Oe+Ui),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,De.get(Z).__webglTexture,xe,zt+Ui)),B.blitFramebuffer($e,Ze,Ee,Re,ut,xt,Ee,Re,B.DEPTH_BUFFER_BIT,B.NEAREST);Ie.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||T.isRenderTargetTexture||De.has(T)){const Sn=De.get(T),tn=De.get(Z);Ie.bindFramebuffer(B.READ_FRAMEBUFFER,Uh),Ie.bindFramebuffer(B.DRAW_FRAMEBUFFER,kh);for(let an=0;an<Le;an++)Dt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Sn.__webglTexture,Y,Oe+an):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Sn.__webglTexture,Y),vn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,tn.__webglTexture,xe,zt+an):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,tn.__webglTexture,xe),Y!==0?B.blitFramebuffer($e,Ze,Ee,Re,ut,xt,Ee,Re,B.COLOR_BUFFER_BIT,B.NEAREST):vn?B.copyTexSubImage3D(qt,xe,ut,xt,zt+an,$e,Ze,Ee,Re):B.copyTexSubImage2D(qt,xe,ut,xt,$e,Ze,Ee,Re);Ie.bindFramebuffer(B.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else vn?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(qt,xe,ut,xt,zt,Ee,Re,Le,mt,Ge,kt.data):Z.isCompressedArrayTexture?B.compressedTexSubImage3D(qt,xe,ut,xt,zt,Ee,Re,Le,mt,kt.data):B.texSubImage3D(qt,xe,ut,xt,zt,Ee,Re,Le,mt,Ge,kt):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,xe,ut,xt,Ee,Re,mt,Ge,kt.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,xe,ut,xt,kt.width,kt.height,mt,kt.data):B.texSubImage2D(B.TEXTURE_2D,xe,ut,xt,Ee,Re,mt,Ge,kt);B.pixelStorei(B.UNPACK_ROW_LENGTH,vt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Tn),B.pixelStorei(B.UNPACK_SKIP_PIXELS,lr),B.pixelStorei(B.UNPACK_SKIP_ROWS,dn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Jr),xe===0&&Z.generateMipmaps&&B.generateMipmap(qt),Ie.unbindTexture()},this.copyTextureToTexture3D=function(T,Z,ee=null,te=null,Y=0){return Ma('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,Z,ee,te,Y)},this.initRenderTarget=function(T){De.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),Ie.unbindTexture()},this.resetState=function(){k=0,F=0,w=null,Ie.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}}function Yd(i){let e=i>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function Ne(i,e){const t=document.createElement("canvas");t.width=i,t.height=e;const n=t.getContext("2d");return[t,n]}function We(i,e,t,n,r=.08){for(let s=0;s<16;s++){const o=n()*e,l=n()*t,c=24+n()*(Math.min(e,t)*.28),d=i.createRadialGradient(o,l,2,o,l,c),u=n()>.45;d.addColorStop(0,u?`rgba(255, 244, 224, ${r*.85})`:`rgba(46, 32, 20, ${r*.7})`),d.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=d,i.fillRect(0,0,e,t)}for(let s=0;s<Math.floor(e*t/140);s++){const o=n()*e,l=n()*t,c=1+n()*1.8;i.fillStyle=n()>.5?`rgba(255,250,240,${r*.5})`:`rgba(42,28,16,${r*.48})`,i.fillRect(o,l,c,c)}}function Xe(i,e=1,t=1,n=!1){const r=new Mi(i);return r.colorSpace=Ft,r.wrapS=n?kn:ms,r.wrapT=n?kn:ms,r.repeat.set(e,t),r.anisotropy=4,r.needsUpdate=!0,r}function Ar(i,e,t,n,r,s){const o=Math.floor(t*.68);i.fillStyle=n,i.fillRect(0,o,e,t-o);const l=16;for(let c=0;c<e;c+=l)i.fillStyle=r,i.fillRect(c,o,2,t-o),i.fillStyle="rgba(255, 250, 240, 0.25)",i.fillRect(c+2,o,2,t-o);i.fillStyle=s,i.fillRect(0,o-8,e,10),i.fillStyle="rgba(54, 34, 18, 0.42)",i.fillRect(0,o+2,e,3),i.fillRect(0,o-9,e,2),i.fillStyle="#6B4C30",i.fillRect(0,t-22,e,22),i.fillStyle="rgba(42, 26, 14, 0.48)",i.fillRect(0,t-23,e,2)}function gx(){const i=Yd(4219),e=(()=>{const[g,a]=Ne(256,256);a.fillStyle="#8E3B2E",a.fillRect(0,0,256,256);const S=8,y=256/S;for(let A=0;A<S;A++){const G=(i()-.5)*18;a.fillStyle=`rgb(${142+G}, ${59+G*.45}, ${46+G*.35})`,a.fillRect(A*y,0,y-1,256),a.strokeStyle="rgba(54, 18, 12, 0.24)",a.lineWidth=1.1;for(let W=0;W<6;W++){const K=A*y+3+i()*(y-6);a.beginPath(),a.moveTo(K,0),a.bezierCurveTo(K+(i()-.5)*4,85,K+(i()-.5)*4,170,K,256),a.stroke()}a.fillStyle="rgba(42, 16, 12, 0.55)",a.fillRect(A*y+y-2,0,2,256)}return We(a,256,256,i,.08),Xe(g,2,1)})(),t=(()=>{const[g,a]=Ne(256,256);a.fillStyle="#C9BCA6",a.fillRect(0,0,256,256);for(let S=0;S<28;S++){const y=i()*256,A=i()*256,G=16+i()*48,W=a.createRadialGradient(y,A,2,y,A,G);W.addColorStop(0,i()>.4?"rgba(112, 96, 76, 0.24)":"rgba(222, 210, 188, 0.26)"),W.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=W,a.fillRect(0,0,256,256)}a.strokeStyle="rgba(84, 68, 52, 0.36)",a.lineWidth=1.1;for(let S=0;S<6;S++){let y=i()*256,A=i()*200;a.beginPath(),a.moveTo(y,A);for(let G=0;G<5;G++)y+=(i()-.5)*22,A+=8+i()*16,a.lineTo(y,A);a.stroke()}return a.fillStyle="#735C44",a.fillRect(0,236,256,20),We(a,256,256,i,.11),Xe(g,2,1)})(),n=(()=>{const[g,a]=Ne(256,256),S=a.createLinearGradient(0,0,0,256);return S.addColorStop(0,"#F0E4CE"),S.addColorStop(1,"#E2D2B4"),a.fillStyle=S,a.fillRect(0,0,256,256),a.fillStyle="#7D5C3C",a.fillRect(0,230,256,26),a.fillStyle="rgba(46, 30, 16, 0.4)",a.fillRect(0,229,256,2),We(a,256,256,i,.08),Xe(g,2,1)})(),r=(()=>{const[g,a]=Ne(512,512);a.fillStyle="#8F7B64",a.fillRect(0,0,512,512);const S=10,y=512/S;for(let A=0;A<S;A++){const G=A*y,W=(i()-.5)*18;a.fillStyle=`rgb(${142+W}, ${122+W*.8}, ${98+W*.6})`,a.fillRect(0,G,512,y-1),a.fillStyle="rgba(54, 42, 30, 0.5)",a.fillRect(0,G+y-2,512,2)}for(let A=0;A<36;A++){const G=i()*512,W=i()*512,K=18+i()*52,me=a.createRadialGradient(G,W,2,G,W,K);me.addColorStop(0,"rgba(196, 186, 168, 0.24)"),me.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=me,a.fillRect(0,0,512,512)}return We(a,512,512,i,.1),Xe(g,2,2)})(),s=(()=>{const[g,a]=Ne(256,128);a.fillStyle="#7C8E6E",a.fillRect(0,0,256,128);for(let S=0;S<3;S++){const y=10+S*82;a.fillStyle="#6B7D5E",a.fillRect(y,14,72,98),a.strokeStyle="#DFC89E",a.lineWidth=3,a.strokeRect(y+4,18,64,90),a.fillStyle="#D4A14E",a.beginPath(),a.moveTo(y+36,52),a.lineTo(y+44,63),a.lineTo(y+36,74),a.lineTo(y+28,63),a.closePath(),a.fill(),a.fillStyle="#523620",a.beginPath(),a.arc(y+60,62,4,0,Math.PI*2),a.fill()}return We(a,256,128,i,.08),Xe(g,1,1,!0)})(),o=(()=>{const[g,a]=Ne(256,128);a.fillStyle="#5B3E26",a.fillRect(0,0,256,128);const S=["#A44638","#4E6B7B","#C99B4E","#6B8254","#8B5A42","#D4B67A","#5E4B6B"];for(let y=0;y<2;y++){const A=y===0?58:118;a.fillStyle="#7A5434",a.fillRect(6,A,244,8);let G=12;for(;G<236;){const W=10+Math.floor(i()*11),K=32+Math.floor(i()*16);a.fillStyle=S[Math.floor(i()*S.length)],a.fillRect(G,A-K,W-1,K),a.strokeStyle="rgba(34, 22, 12, 0.5)",a.strokeRect(G,A-K,W-1,K),G+=W+1}}return We(a,256,128,i,.07),Xe(g,1,1,!0)})(),l=(()=>{const[g,a]=Ne(256,256);a.fillStyle="#F0E5CE",a.fillRect(0,0,256,256);const S=32;for(let y=0;y<256;y+=S){a.fillStyle="rgba(132, 149, 108, 0.26)",a.fillRect(y+4,0,12,176),a.fillStyle="rgba(196, 152, 86, 0.24)",a.fillRect(y+19,0,4,176);for(let A=18;A<168;A+=36)a.strokeStyle="rgba(92, 110, 68, 0.58)",a.lineWidth=1.4,a.beginPath(),a.moveTo(y+26,A+12),a.quadraticCurveTo(y+29,A,y+26,A-10),a.stroke(),a.fillStyle="rgba(104, 124, 74, 0.62)",a.beginPath(),a.ellipse(y+23,A+2,3.2,1.8,-.5,0,Math.PI*2),a.ellipse(y+29,A-3,3.2,1.8,.5,0,Math.PI*2),a.fill(),a.fillStyle="rgba(162, 68, 52, 0.72)",a.beginPath(),a.arc(y+26,A-10,2.2,0,Math.PI*2),a.fill()}return Ar(a,256,256,"#D5D4BC","rgba(84, 88, 66, 0.34)","#B6A888"),We(a,256,256,i,.07),Xe(g,2,1)})(),c=(()=>{const[g,a]=Ne(256,256);a.fillStyle="#EFE4CF",a.fillRect(0,0,256,256),a.strokeStyle="rgba(108, 132, 148, 0.22)",a.lineWidth=1.4;for(let A=-256;A<512;A+=42)a.beginPath(),a.moveTo(A,0),a.lineTo(A+176,176),a.moveTo(A+176,0),a.lineTo(A,176),a.stroke();const S=6,y=4;for(let A=0;A<y;A++)for(let G=0;G<S;G++){const W=(G+A%2*.5)*(256/S),K=20+A*40;a.fillStyle="rgba(112, 130, 84, 0.65)",a.beginPath(),a.ellipse(W-6,K+4,5,2.5,-.5,0,Math.PI*2),a.ellipse(W+6,K+4,5,2.5,.5,0,Math.PI*2),a.fill();const me=(A+G)%2===0?"rgba(98, 126, 148, 0.78)":"rgba(176, 98, 82, 0.72)";a.fillStyle=me;for(let j=0;j<5;j++){const ce=j/5*Math.PI*2;a.beginPath(),a.arc(W+Math.cos(ce)*4.2,K+Math.sin(ce)*4.2,2.8,0,Math.PI*2),a.fill()}a.fillStyle="#D8A852",a.beginPath(),a.arc(W,K,2.4,0,Math.PI*2),a.fill()}return Ar(a,256,256,"#DECBA9","rgba(102, 78, 48, 0.34)","#A8865A"),We(a,256,256,i,.07),Xe(g,2,1)})(),d=(()=>{const[g,a]=Ne(256,256);a.fillStyle="#B89266",a.fillRect(0,0,256,256);const S=8,y=256/S;for(let A=0;A<S;A++){const G=(i()-.5)*22;a.fillStyle=`rgb(${182+G}, ${144+G*.8}, ${100+G*.6})`,a.fillRect(A*y,0,y-1,256),a.strokeStyle="rgba(72, 46, 22, 0.25)",a.lineWidth=1.1;for(let W=0;W<6;W++){const K=A*y+4+i()*(y-8);a.beginPath(),a.moveTo(K,0),a.quadraticCurveTo(K+(i()-.5)*5,128,K,256),a.stroke()}i()>.5&&(a.fillStyle="rgba(74, 46, 22, 0.38)",a.beginPath(),a.ellipse(A*y+y*.5,40+i()*170,3.5,6,0,0,Math.PI*2),a.fill()),a.fillStyle="rgba(54, 34, 16, 0.52)",a.fillRect(A*y+y-2,0,2,256)}return a.fillStyle="#624328",a.fillRect(0,232,256,24),We(a,256,256,i,.08),Xe(g,2,1)})(),u=(()=>{const[g,a]=Ne(256,256);a.fillStyle="#ECDDC2",a.fillRect(0,0,256,256);for(let S=16;S<170;S+=32)for(let y=16;y<256;y+=32)a.strokeStyle="rgba(154, 114, 62, 0.38)",a.lineWidth=1.4,a.beginPath(),a.moveTo(y,S-10),a.lineTo(y+10,S),a.lineTo(y,S+10),a.lineTo(y-10,S),a.closePath(),a.stroke(),a.fillStyle="rgba(148, 72, 54, 0.45)",a.beginPath(),a.arc(y,S,2.5,0,Math.PI*2),a.fill();return Ar(a,256,256,"#D9C5A2","rgba(92, 68, 42, 0.34)","#9A784E"),We(a,256,256,i,.07),Xe(g,2,1)})(),h=(()=>{const[g,a]=Ne(512,512);a.fillStyle="#B48A5E",a.fillRect(0,0,512,512);const S=10,y=512/S;for(let A=0;A<S;A++){const G=A*y,W=(i()-.5)*20;a.fillStyle=`rgb(${178+W}, ${136+W*.8}, ${92+W*.6})`,a.fillRect(0,G,512,y-1);const K=60+i()*390;a.fillStyle="rgba(62, 38, 18, 0.48)",a.fillRect(K,G,2,y),a.strokeStyle="rgba(84, 54, 28, 0.2)",a.lineWidth=1.2;for(let me=0;me<5;me++){const j=G+6+i()*(y-12);a.beginPath(),a.moveTo(0,j),a.quadraticCurveTo(256,j+(i()-.5)*6,512,j),a.stroke()}i()>.55&&(a.fillStyle="rgba(82, 50, 24, 0.36)",a.beginPath(),a.ellipse(40+i()*430,G+y*.5,6,3,0,0,Math.PI*2),a.fill()),a.fillStyle="rgba(58, 36, 18, 0.5)",a.fillRect(0,G+y-2,512,2)}return We(a,512,512,i,.08),Xe(g,3,2)})();function f(g){return(g+34)/68*1024}function m(g){return(g+29)/58*1024}function x(g){const[a,S]=Ne(1024,1024),y=Yd(g?9921:7713);S.fillStyle=g?"#E4ECF0":"#6E804B",S.fillRect(0,0,1024,1024);for(let G=0;G<120;G++){const W=y()*1024,K=y()*1024,me=45+y()*135,j=S.createRadialGradient(W,K,4,W,K,me);if(g){const ce=["rgba(202, 216, 228, 0.24)","rgba(252, 253, 255, 0.36)","rgba(182, 198, 212, 0.18)"];j.addColorStop(0,ce[Math.floor(y()*ce.length)])}else{const ce=["rgba(134, 150, 82, 0.26)","rgba(84, 102, 54, 0.28)","rgba(166, 150, 88, 0.22)","rgba(104, 124, 68, 0.22)"];j.addColorStop(0,ce[Math.floor(y()*ce.length)])}j.addColorStop(1,"rgba(0,0,0,0)"),S.fillStyle=j,S.fillRect(0,0,1024,1024)}function A(G,W,K,me,j=.92){S.save(),S.translate(f(G),m(W)),S.scale(1,me/K*(68/58));const ce=K/68*1024,D=S.createRadialGradient(0,0,ce*.38,0,0,ce);g?(D.addColorStop(0,`rgba(206, 212, 214, ${j})`),D.addColorStop(.72,`rgba(216, 222, 226, ${j*.72})`),D.addColorStop(1,"rgba(216, 222, 226, 0)")):(D.addColorStop(0,`rgba(192, 170, 138, ${j})`),D.addColorStop(.7,`rgba(182, 160, 128, ${j*.74})`),D.addColorStop(1,"rgba(182, 160, 128, 0)")),S.fillStyle=D,S.beginPath(),S.arc(0,0,ce,0,Math.PI*2),S.fill(),S.restore()}A(.4,5.1,8.8,3.6,.95),A(.3,9.8,3.2,4.4,.85),A(-8.6,1,3.2,6.2,.92),A(-6.2,4.8,3.8,2.8,.85);for(let G=0;G<650;G++){const W=-10.5+y()*20.5,K=-2.5+y()*12;if(!(K>2.4&&K<8.4&&W>-8.5&&W<8.2||W>-10.8&&W<-6.4&&K>-3.5&&K<6.5))continue;const j=f(W),ce=m(K),D=1+y()*2.2;S.fillStyle=g?y()>.5?"rgba(156, 164, 170, 0.42)":"rgba(245, 250, 254, 0.55)":y()>.5?"rgba(136, 114, 86, 0.45)":"rgba(222, 206, 178, 0.48)",S.beginPath(),S.ellipse(j,ce,D,D*.72,y()*Math.PI,0,Math.PI*2),S.fill()}for(let G=0;G<720;G++){const W=y()*1024,K=y()*1024;if(g)S.strokeStyle="rgba(148, 146, 138, 0.28)",S.lineWidth=1,S.beginPath(),S.moveTo(W,K),S.lineTo(W+(y()-.5)*4,K-3-y()*4),S.stroke();else if(S.strokeStyle=y()>.45?"rgba(66, 82, 40, 0.42)":"rgba(148, 164, 90, 0.42)",S.lineWidth=1.3,S.beginPath(),S.moveTo(W,K),S.lineTo(W+(y()-.5)*5,K-4-y()*6),S.stroke(),y()>.9){const me=["#F6E6A2","#FAF6EC","#9AB4D2","#E29E84"][Math.floor(y()*4)];S.fillStyle=me,S.beginPath(),S.arc(W,K-5,1.8,0,Math.PI*2),S.fill()}}return We(S,1024,1024,y,g?.05:.07),Xe(a,1,1,!0)}const b=x(!1),_=x(!0),p=(()=>{const[g,a]=Ne(256,128);a.fillStyle="#534F47",a.fillRect(0,0,256,128);for(let S=0;S<3;S++){let y=S%2*-18;for(;y<256;){const A=28+i()*26,G=36+(i()-.5)*6,W=S*42+3,K=110+Math.floor((i()-.5)*34);a.fillStyle=`rgb(${K}, ${K-4}, ${K-10})`,a.beginPath(),a.roundRect(y+2,W,A-4,G,6),a.fill(),a.strokeStyle="rgba(38, 34, 28, 0.55)",a.lineWidth=2,a.stroke(),y+=A}}return We(a,256,128,i,.07),Xe(g,4,1)})(),R=(()=>{const[g,a]=Ne(256,128),S=["#9A4436","#E5D6BC","#4C5F6B","#C79B58","#E5D6BC","#7A8258","#9A4436"],y=256/16;for(let A=0;A<16;A++)a.fillStyle=S[A%S.length],a.fillRect(A*y,0,y+1,128);for(let A=0;A<128;A+=4)a.fillStyle=A%8===0?"rgba(255,248,236,0.18)":"rgba(42,28,18,0.16)",a.fillRect(0,A,256,2);return We(a,256,128,i,.07),Xe(g,1,1)})(),C=(()=>{const[g,a]=Ne(256,256);a.fillStyle="#966A42",a.fillRect(0,0,256,256);for(let S=0;S<42;S++){a.strokeStyle=i()>.5?"rgba(54, 34, 16, 0.28)":"rgba(192, 148, 100, 0.22)",a.lineWidth=1.5;const y=i()*256;a.beginPath(),a.moveTo(0,y),a.quadraticCurveTo(128,y+(i()-.5)*10,256,y),a.stroke()}return We(a,256,256,i,.08),Xe(g,1,1)})(),E=(()=>{const[g,a]=Ne(256,256);a.fillStyle="#5F422A",a.fillRect(0,0,256,256);for(let S=0;S<36;S++){a.strokeStyle="rgba(28, 16, 8, 0.32)",a.lineWidth=1.6;const y=i()*256;a.beginPath(),a.moveTo(0,y),a.lineTo(256,y+(i()-.5)*6),a.stroke()}return We(a,256,256,i,.08),Xe(g,1,1)})(),H=(()=>{const[g,a]=Ne(256,256),S=8,y=256/S,A=["#A54A3A","#EFE3CE","#C98A54","#E5D3B3"];for(let G=0;G<S;G++)for(let W=0;W<S;W++)a.fillStyle=(W+G)%2===0?A[0]:A[(W+G*2)%2===0?1:3],(W*3+G)%5===0&&(a.fillStyle=A[2]),a.fillRect(W*y,G*y,y,y),a.strokeStyle="rgba(65, 36, 24, 0.28)",a.strokeRect(W*y,G*y,y,y);return We(a,256,256,i,.07),Xe(g,1,1)})(),k=(()=>{const[g,a]=Ne(128,128);a.fillStyle="#F5EBDA",a.fillRect(0,0,128,128),a.fillStyle="rgba(168, 66, 52, 0.65)";for(let S=0;S<128;S+=16)a.fillRect(S,0,8,128),a.fillRect(0,S,128,8);return We(a,128,128,i,.06),Xe(g,1,1)})(),F=(()=>{const[g,a]=Ne(128,256);a.fillStyle="#EAE4D8",a.fillRect(0,0,128,256);for(let S=0;S<48;S++){const y=i()*256,A=i()*110,G=10+i()*28;a.fillStyle=i()>.35?"rgba(54, 48, 42, 0.72)":"rgba(130, 114, 92, 0.45)",a.fillRect(A,y,G,2+i()*3)}return We(a,128,256,i,.06),Xe(g,1,2)})(),w=(()=>{const[g,a]=Ne(256,256);a.fillStyle="#6A7D43",a.fillRect(0,0,256,256);const S=["#7E934E","#B4A54E","#566835","#93A259","#C8AC54"];for(let y=0;y<240;y++)a.fillStyle=S[Math.floor(i()*S.length)],a.beginPath(),a.ellipse(i()*256,i()*256,6+i()*10,4+i()*7,i()*Math.PI,0,Math.PI*2),a.fill();return We(a,256,256,i,.08),Xe(g,1,1)})(),v=(()=>{const[g,a]=Ne(256,256);a.fillStyle="#CFD9DD",a.fillRect(0,0,256,256);const S=["#EBF2F6","#B7C6CE","#94A39B","#DCE6EB"];for(let y=0;y<200;y++)a.fillStyle=S[Math.floor(i()*S.length)],a.beginPath(),a.ellipse(i()*256,i()*256,7+i()*10,5+i()*7,i()*Math.PI,0,Math.PI*2),a.fill();return We(a,256,256,i,.06),Xe(g,1,1)})(),M=(()=>{const[g,a]=Ne(256,256);a.fillStyle="#364A34",a.fillRect(0,0,256,256);const S=["#2B3D2A","#445C3E","#4F6946","#253524"];for(let y=0;y<240;y++)a.fillStyle=S[Math.floor(i()*S.length)],a.beginPath(),a.ellipse(i()*256,i()*256,5+i()*9,3+i()*5,i()*Math.PI,0,Math.PI*2),a.fill();return We(a,256,256,i,.07),Xe(g,1,1)})(),N=(()=>{const[g,a]=Ne(256,256);a.fillStyle="#4B5E52",a.fillRect(0,0,256,256);const S=["#DCE6EC","#EFF5F8","#3B4F42","#BACAD2"];for(let y=0;y<240;y++)a.fillStyle=S[Math.floor(i()*S.length)],a.beginPath(),a.ellipse(i()*256,i()*256,6+i()*10,4+i()*6,i()*Math.PI,0,Math.PI*2),a.fill();return We(a,256,256,i,.06),Xe(g,1,1)})(),q=(()=>{const[g,a]=Ne(128,128);return a.fillStyle="#333438",a.fillRect(0,0,128,128),We(a,128,128,i,.12),Xe(g,1,1)})(),$=(()=>{const[g,a]=Ne(256,256);a.fillStyle="#4B3E35",a.fillRect(0,0,256,256);for(let S=0;S<8;S++){const y=S*32;for(let A=0;A<8;A++){const G=A*32+S%2*16-16,W=(i()-.5)*18;a.fillStyle=`rgb(${78+W}, ${64+W*.8}, ${55+W*.7})`,a.fillRect(G,y,30,30),a.strokeStyle="rgba(26, 20, 16, 0.52)",a.strokeRect(G,y,30,30)}}return We(a,256,256,i,.08),Xe(g,2,2)})(),se=(()=>{const[g,a]=Ne(256,256);return a.fillStyle="#E6EEF2",a.fillRect(0,0,256,256),We(a,256,256,i,.06),Xe(g,1,1)})(),oe=(()=>{const[g,a]=Ne(128,128);return a.fillStyle="#B89468",a.fillRect(0,0,128,128),a.fillStyle="#9C7A52",a.fillRect(0,58,128,12),a.strokeStyle="rgba(66, 46, 24, 0.48)",a.lineWidth=3,a.strokeRect(2,2,124,124),We(a,128,128,i,.1),Xe(g,1,1)})(),ae=(()=>{const[g,a]=Ne(128,96);return a.fillStyle="#D9E4E8",a.fillRect(0,0,128,54),a.fillStyle="#849A5C",a.fillRect(0,54,128,42),a.fillStyle="#963C2E",a.fillRect(46,42,34,24),a.fillStyle="#4A3C32",a.beginPath(),a.moveTo(40,44),a.lineTo(63,26),a.lineTo(86,44),a.fill(),a.fillStyle="#F2E8D5",a.fillRect(58,50,8,8),We(a,128,96,i,.08),Xe(g,1,1,!0)})(),he=(()=>{const[g,a]=Ne(128,128),S=a.createRadialGradient(64,64,6,64,64,58);S.addColorStop(0,"rgba(28, 18, 10, 0.52)"),S.addColorStop(.6,"rgba(28, 18, 10, 0.24)"),S.addColorStop(1,"rgba(28, 18, 10, 0)"),a.fillStyle=S,a.fillRect(0,0,128,128);const y=new Mi(g);return y.colorSpace=Ft,y})(),ne=(()=>{const[g,a]=Ne(256,256);a.fillStyle="#8FA07F",a.fillRect(0,0,256,256),a.strokeStyle="#53432E",a.lineWidth=6,a.strokeRect(18,18,220,220),a.fillStyle="#D5B57B",a.fillRect(28,28,200,200),a.strokeStyle="#6E7F5E",a.lineWidth=4,a.strokeRect(36,36,184,184),a.strokeStyle="#4B3624",a.lineWidth=2.5,a.beginPath(),a.moveTo(128,198),a.quadraticCurveTo(116,140,128,72),a.stroke(),a.fillStyle="#5E784B";for(const[S,y,A]of[[104,154,-.6],[152,154,.6],[96,118,-.5],[160,118,.5]])a.save(),a.translate(S,y),a.rotate(A),a.beginPath(),a.ellipse(0,0,20,9,0,0,Math.PI*2),a.fill(),a.stroke(),a.restore();a.fillStyle="#B8543A";for(let S=0;S<6;S++){const y=S/6*Math.PI*2;a.beginPath(),a.arc(128+Math.cos(y)*16,86+Math.sin(y)*16,12,0,Math.PI*2),a.fill(),a.stroke()}return a.fillStyle="#E5B85B",a.beginPath(),a.arc(128,86,11,0,Math.PI*2),a.fill(),a.stroke(),a.fillStyle="#38312B",a.fillRect(4,52,30,10),a.fillRect(4,192,30,10),We(a,256,256,i,.1),Xe(g,1,1,!0)})(),pe=(()=>{const[g,a]=Ne(256,256);a.fillStyle="#B6844E",a.fillRect(0,0,256,256);for(let S=0;S<5;S++){const y=S*51;a.fillStyle=S%2===0?"rgba(138, 92, 46, 0.25)":"rgba(232, 188, 130, 0.18)",a.fillRect(0,y,256,51),a.strokeStyle="rgba(54, 34, 18, 0.55)",a.lineWidth=2,a.beginPath(),a.moveTo(0,y),a.lineTo(256,y),a.stroke();for(let A=0;A<6;A++){a.strokeStyle="rgba(66, 42, 20, 0.22)",a.lineWidth=1.2,a.beginPath();const G=y+8+A*7;a.moveTo(0,G),a.bezierCurveTo(85,G+(i()-.5)*8,170,G+(i()-.5)*8,256,G),a.stroke()}}for(const[S,y,A]of[[68,84,24],[185,166,18],[142,58,14]])a.strokeStyle="rgba(58, 36, 18, 0.34)",a.lineWidth=3,a.beginPath(),a.arc(S,y,A,0,Math.PI*2),a.stroke();for(let S=0;S<18;S++){a.strokeStyle="rgba(48, 28, 14, 0.38)",a.lineWidth=1.2;const y=20+i()*210,A=15+i()*220;a.beginPath(),a.moveTo(y,A),a.lineTo(y+(i()-.5)*28,A+(i()-.5)*14),a.stroke()}return We(a,256,256,i,.11),Xe(g,1,1)})(),ge=(()=>{const[g,a]=Ne(256,256);a.fillStyle="#332E2A",a.fillRect(0,0,256,256),a.strokeStyle="#534B44",a.lineWidth=5,a.strokeRect(14,14,228,228),a.strokeStyle="#201C19",a.lineWidth=3,a.strokeRect(22,22,212,212);for(let S=0;S<420;S++)a.fillStyle=i()>.5?"rgba(110, 96, 84, 0.16)":"rgba(16, 12, 10, 0.28)",a.fillRect(i()*256,i()*256,2+i()*4,2+i()*4);return a.strokeStyle="rgba(118, 106, 94, 0.42)",a.lineWidth=2.5,a.beginPath(),a.ellipse(128,128,56,36,0,0,Math.PI*2),a.stroke(),We(a,256,256,i,.08),Xe(g,1,1,!0)})(),we=(()=>{const[g,a]=Ne(256,160);a.fillStyle="#5B3A24",a.fillRect(0,0,256,160),a.strokeStyle="#2D1A0E",a.lineWidth=6,a.strokeRect(4,4,248,152),a.fillStyle="#D8C59E",a.fillRect(18,20,118,92),a.strokeStyle="rgba(92, 68, 42, 0.45)",a.lineWidth=2;for(let y=22;y<136;y+=6)a.beginPath(),a.moveTo(y,20),a.lineTo(y,112),a.stroke();for(let y=24;y<112;y+=6)a.beginPath(),a.moveTo(18,y),a.lineTo(136,y),a.stroke();const S=a.createLinearGradient(148,22,238,96);S.addColorStop(0,"#FFE394"),S.addColorStop(1,"#F2A83B"),a.fillStyle=S,a.fillRect(148,24,90,56),a.strokeStyle="#382212",a.lineWidth=3,a.strokeRect(148,24,90,56),a.strokeStyle="#4E2E14",a.lineWidth=1.5;for(let y=156;y<=230;y+=8)a.beginPath(),a.moveTo(y,48),a.lineTo(y,58),a.stroke();a.strokeStyle="#B83024",a.lineWidth=2.5,a.beginPath(),a.moveTo(192,26),a.lineTo(192,78),a.stroke();for(const y of[46,108,170,218])a.fillStyle="#C99A49",a.beginPath(),a.arc(y,134,11,0,Math.PI*2),a.fill(),a.strokeStyle="#3A2412",a.lineWidth=2,a.stroke();return We(a,256,160,i,.06),Xe(g,1,1,!0)})(),je=(()=>{const[g,a]=Ne(256,160);a.fillStyle="#5C7485",a.fillRect(0,0,256,160),a.strokeStyle="rgba(32, 42, 50, 0.45)",a.lineWidth=2;for(const S of[40,80,120])a.beginPath(),a.moveTo(0,S),a.lineTo(256,S),a.stroke();return a.strokeStyle="#D5BC88",a.lineWidth=3,a.strokeRect(16,16,224,128),a.fillStyle="#2B2622",a.fillRect(42,0,16,135),a.fillRect(198,0,16,135),a.beginPath(),a.arc(128,48,12,0,Math.PI*2),a.fill(),We(a,256,160,i,.1),Xe(g,1,1,!0)})(),ct=(()=>{const[g,a]=Ne(256,160);a.clearRect(0,0,256,160);const S=["#8F3B2E","#D5B57B","#5E7552","#4F697A","#C88D48","#E2D4B8","#8F3B2E","#5E7552"];for(let A=0;A<S.length;A++){const G=120-A*13,W=72-A*7.8;if(G<=6||W<=4)break;a.fillStyle=S[A],a.beginPath(),a.ellipse(128,80,G,W,0,0,Math.PI*2),a.fill(),a.strokeStyle="rgba(54, 34, 18, 0.42)",a.lineWidth=2,a.setLineDash([5,3]),a.stroke(),a.setLineDash([])}const y=new Mi(g);return y.colorSpace=Ft,y.needsUpdate=!0,y})(),le=(()=>{const[g,a]=Ne(128,128);a.fillStyle="#9C4B3B",a.fillRect(0,0,128,128),a.strokeStyle="rgba(242, 224, 198, 0.45)",a.lineWidth=2;for(let S=8;S<128;S+=16)for(let y=0;y<128;y+=16)a.beginPath(),a.moveTo(y,S),a.lineTo(y+8,S+6),a.lineTo(y+16,S),a.stroke();return We(a,128,128,i,.08),Xe(g,2,2)})(),ve=(()=>{const[g,a]=Ne(128,160);a.fillStyle="#5C3D24",a.fillRect(0,0,128,160),a.fillStyle="#F2E8D2",a.fillRect(14,14,100,132),a.strokeStyle="#9B8768",a.lineWidth=2,a.strokeRect(20,20,88,120),a.strokeStyle="#4B633C",a.lineWidth=2.5,a.beginPath(),a.moveTo(64,132),a.quadraticCurveTo(56,86,66,38),a.stroke(),a.fillStyle="#658050";for(const[S,y,A]of[[50,102,-.6],[76,94,.6],[48,72,-.5],[78,66,.5]])a.save(),a.translate(S,y),a.rotate(A),a.beginPath(),a.ellipse(0,0,12,5,0,0,Math.PI*2),a.fill(),a.restore();a.fillStyle="#C4503B";for(const[S,y]of[[66,38],[54,48],[76,50],[62,58]])a.beginPath(),a.arc(S,y,6,0,Math.PI*2),a.fill();return We(a,128,160,i,.08),Xe(g,1,1,!0)})(),Ce=(()=>{const[g,a]=Ne(256,256);a.fillStyle="#6E695E",a.fillRect(0,0,256,256);for(let S=0;S<8;S++){const y=S*32,A=S%2*20;for(let G=-1;G<7;G++){const W=G*42+A,K=110+Math.floor(i()*44);a.fillStyle=`rgb(${K}, ${K-4}, ${K-10})`,a.beginPath(),a.roundRect(W+2,y+2,38,28,6),a.fill(),a.strokeStyle="rgba(42, 36, 28, 0.55)",a.lineWidth=2,a.stroke(),i()>.65&&(a.fillStyle="rgba(92, 118, 62, 0.45)",a.beginPath(),a.arc(W+12+i()*18,y+24,6+i()*6,0,Math.PI*2),a.fill())}}return We(a,256,256,i,.1),Xe(g,2,1)})(),Se=(()=>{const[g,a]=Ne(64,64),S=a.createLinearGradient(0,0,0,64);S.addColorStop(0,"rgba(30, 18, 8, 0.42)"),S.addColorStop(.5,"rgba(30, 18, 8, 0.14)"),S.addColorStop(1,"rgba(30, 18, 8, 0)"),a.fillStyle=S,a.fillRect(0,0,64,64);const y=new Mi(g);return y.colorSpace=Ft,y})(),ie=(()=>{const[g,a]=Ne(128,128),S=a.createRadialGradient(64,64,2,64,64,60);S.addColorStop(0,"rgba(255, 240, 195, 0.95)"),S.addColorStop(.35,"rgba(255, 192, 92, 0.45)"),S.addColorStop(1,"rgba(255, 160, 60, 0)"),a.fillStyle=S,a.fillRect(0,0,128,128);const y=new Mi(g);return y.colorSpace=Ft,y})(),st=(()=>{const[g,a]=Ne(512,512),S=a.createLinearGradient(0,0,512,512);S.addColorStop(0,"#BC8954"),S.addColorStop(.5,"#A97442"),S.addColorStop(1,"#986536"),a.fillStyle=S,a.fillRect(0,0,512,512);const y=4,A=512/y;for(let G=0;G<y;G++){const W=G*A;a.fillStyle=G%2===0?"rgba(255, 224, 172, 0.14)":"rgba(62, 34, 14, 0.11)",a.fillRect(0,W,512,A),a.strokeStyle="rgba(48, 28, 14, 0.48)",a.lineWidth=2.2,a.beginPath(),a.moveTo(0,W+1);for(let K=32;K<=512;K+=32)a.lineTo(K,W+1+(i()-.5)*2.2);a.stroke(),a.strokeStyle="rgba(248, 218, 168, 0.34)",a.lineWidth=1.4,a.beginPath(),a.moveTo(0,W+4),a.lineTo(512,W+4),a.stroke()}for(let G=0;G<68;G++){const W=i()*512,K=i()>.38;a.strokeStyle=K?"rgba(54, 30, 14, 0.28)":"rgba(242, 206, 152, 0.24)",a.lineWidth=K?1.2+i()*1.4:1+i()*1.2,a.beginPath(),a.moveTo(0,W),a.bezierCurveTo(170,W+(i()-.5)*18,340,W+(i()-.5)*18,512,W+(i()-.5)*8),a.stroke()}for(let G=0;G<5;G++){const W=54+i()*404,K=44+i()*424,me=14+i()*16,j=6+i()*6;for(let ce=3;ce>=1;ce--)a.strokeStyle=ce===1?"rgba(42, 22, 10, 0.58)":"rgba(66, 38, 18, 0.32)",a.lineWidth=1.5,a.beginPath(),a.ellipse(W,K,me*(ce/3),j*(ce/3),(i()-.5)*.2,0,Math.PI*2),a.stroke()}return a.strokeStyle="rgba(48, 28, 14, 0.36)",a.lineWidth=6,a.strokeRect(3,3,506,506),We(a,512,512,i,.09),Xe(g,1,1)})(),ze=(()=>{const[g,a]=Ne(512,512),S=a.createLinearGradient(0,0,512,512);S.addColorStop(0,"#E8DAC1"),S.addColorStop(.55,"#DECBA9"),S.addColorStop(1,"#CEB58E"),a.fillStyle=S,a.fillRect(0,0,512,512);for(let y=0;y<60;y++){const A=i()*512;a.strokeStyle=i()>.45?"rgba(138, 96, 56, 0.16)":"rgba(255, 248, 236, 0.26)",a.lineWidth=1.5+i()*2.5,a.beginPath(),a.moveTo(0,A),a.quadraticCurveTo(256,A+(i()-.5)*10,512,A),a.stroke()}return a.strokeStyle="rgba(56, 36, 20, 0.38)",a.lineWidth=5,a.strokeRect(4,4,504,504),We(a,512,512,i,.08),Xe(g,1,1)})(),Lt=(()=>{const[g,a]=Ne(256,128);a.fillStyle="#C9954E",a.fillRect(0,0,256,128),a.fillStyle="#D7A862",a.fillRect(14,14,228,100),a.strokeStyle="#3C2414",a.lineWidth=3.5,a.strokeRect(6,6,244,116),a.strokeStyle="rgba(60, 36, 20, 0.65)",a.lineWidth=2,a.strokeRect(16,16,224,96);for(const[S,y]of[[30,30],[226,30],[30,98],[226,98]])a.fillStyle="#7A4B2E",a.beginPath(),a.arc(S,y,4.5,0,Math.PI*2),a.fill(),a.fillStyle="#F2E5C9",a.beginPath(),a.arc(S,y,2,0,Math.PI*2),a.fill();return We(a,256,128,i,.08),Xe(g,1,1,!0)})(),Tt=(()=>{const[g,a]=Ne(256,128);a.fillStyle="#788E6D",a.fillRect(0,0,256,128),a.fillStyle="#E8DAC0",a.fillRect(16,16,224,96),a.strokeStyle="#332012",a.lineWidth=3.8,a.strokeRect(5,5,246,118),a.strokeStyle="#4B321E",a.lineWidth=2.2,a.strokeRect(16,16,224,96);for(const S of[-1,1]){const y=128+S*66;a.strokeStyle="#536D48",a.lineWidth=2.4,a.beginPath(),a.moveTo(y-S*26,68),a.quadraticCurveTo(y,48,y+S*24,66),a.stroke(),a.fillStyle="#6B885A";for(const[A,G,W]of[[-12,-6,-.5],[10,-8,.5],[0,8,.1]])a.save(),a.translate(y+A*S,64+G),a.rotate(W*S),a.beginPath(),a.ellipse(0,0,8,4,0,0,Math.PI*2),a.fill(),a.restore();a.fillStyle="#B84D38";for(let A=0;A<5;A++){const G=A/5*Math.PI*2;a.beginPath(),a.arc(y+Math.cos(G)*7,62+Math.sin(G)*7,4.5,0,Math.PI*2),a.fill()}a.fillStyle="#E6B655",a.beginPath(),a.arc(y,62,4.2,0,Math.PI*2),a.fill(),a.strokeStyle="#3B2414",a.lineWidth=1.2,a.stroke()}return We(a,256,128,i,.08),Xe(g,1,1,!0)})(),nt=(()=>{const[g,a]=Ne(512,512),S=6,y=5,A=512/S,G=512/y,W=["#7C9068","#C89B58","#6B828C","#DFD1B4","#94A37A","#B57B4C"];for(let K=0;K<y;K++)for(let me=0;me<S;me++){const j=me*A,ce=K*G,D=W[(K*3+me*2+K%2)%W.length];a.fillStyle=D,a.fillRect(j,ce,A+1,G+1);const L=a.createRadialGradient(j+A*.45,ce+G*.4,4,j+A*.5,ce+G*.5,A*.72);L.addColorStop(0,"rgba(255, 248, 232, 0.18)"),L.addColorStop(1,"rgba(48, 30, 16, 0.14)"),a.fillStyle=L,a.fillRect(j,ce,A,G);const z=(K+me*2)%4;if(z===0){a.strokeStyle="rgba(248, 238, 218, 0.28)",a.lineWidth=2;for(let X=j+10;X<j+A-6;X+=12)a.beginPath(),a.moveTo(X,ce+6),a.lineTo(X,ce+G-6),a.stroke()}else if(z===1){a.fillStyle="rgba(252, 244, 224, 0.34)";for(let X=ce+18;X<ce+G-10;X+=22)for(let I=j+16;I<j+A-10;I+=22)a.beginPath(),a.arc(I,X,2.6,0,Math.PI*2),a.fill()}else z===2&&(a.strokeStyle="rgba(54, 34, 18, 0.28)",a.lineWidth=1.6,a.beginPath(),a.moveTo(j+A/2,ce+18),a.lineTo(j+A-18,ce+G/2),a.lineTo(j+A/2,ce+G-18),a.lineTo(j+18,ce+G/2),a.closePath(),a.stroke());a.strokeStyle="rgba(52, 32, 18, 0.56)",a.lineWidth=2,a.strokeRect(j,ce,A,G),a.save(),a.setLineDash([5,5]),a.strokeStyle="rgba(246, 236, 212, 0.58)",a.lineWidth=1.6,a.strokeRect(j+5,ce+5,A-10,G-10),a.restore()}return a.strokeStyle="#566948",a.lineWidth=14,a.strokeRect(7,7,498,498),a.strokeStyle="#332012",a.lineWidth=4,a.strokeRect(2,2,508,508),We(a,512,512,i,.09),Xe(g,1,1,!0)})(),B=(()=>{const[g,a]=Ne(512,512),S=6,y=5,A=512/S,G=512/y,W=["#B34E39","#EDE0C8","#78916A","#D69F52","#C56A48","#E2CEAA"];for(let K=0;K<y;K++)for(let me=0;me<S;me++){const j=me*A,ce=K*G,D=(K*2+me+(K%2===0?0:2))%W.length;a.fillStyle=W[D],a.fillRect(j,ce,A+1,G+1);const L=a.createRadialGradient(j+A*.44,ce+G*.38,4,j+A*.5,ce+G*.5,A*.7);if(L.addColorStop(0,"rgba(255, 250, 236, 0.24)"),L.addColorStop(.75,"rgba(255, 240, 215, 0.0)"),L.addColorStop(1,"rgba(54, 28, 16, 0.22)"),a.fillStyle=L,a.fillRect(j,ce,A,G),D===1||D===5){const z=j+A/2,X=ce+G/2;a.fillStyle="#B34E39";for(let I=0;I<6;I++){const ue=I/6*Math.PI*2;a.beginPath(),a.ellipse(z+Math.cos(ue)*11,X+Math.sin(ue)*11,6,3.6,ue,0,Math.PI*2),a.fill()}a.fillStyle="#E0A84B",a.beginPath(),a.arc(z,X,5.5,0,Math.PI*2),a.fill(),a.strokeStyle="rgba(58, 30, 16, 0.55)",a.lineWidth=1.2,a.stroke()}else if(D===0||D===2){const z=j+A/2,X=ce+G/2;a.strokeStyle="rgba(248, 236, 212, 0.55)",a.lineWidth=2,a.beginPath(),a.moveTo(z,X-16),a.lineTo(z+16,X),a.lineTo(z,X+16),a.lineTo(z-16,X),a.closePath(),a.stroke(),a.fillStyle="rgba(248, 236, 212, 0.65)",a.beginPath(),a.arc(z,X,3.2,0,Math.PI*2),a.fill()}a.strokeStyle="rgba(54, 28, 16, 0.62)",a.lineWidth=2.2,a.strokeRect(j,ce,A,G),a.save(),a.setLineDash([5,5]),a.strokeStyle="rgba(250, 240, 218, 0.65)",a.lineWidth=1.6,a.strokeRect(j+6,ce+6,A-12,G-12),a.restore()}return a.strokeStyle="#993E2D",a.lineWidth=16,a.strokeRect(8,8,496,496),a.strokeStyle="#331D11",a.lineWidth=4.5,a.strokeRect(2,2,508,508),We(a,512,512,i,.09),Xe(g,1,1,!0)})(),Yt=(()=>{const[g,a]=Ne(256,256),S=a.createRadialGradient(128,122,16,128,128,148);S.addColorStop(0,"#F7EFE0"),S.addColorStop(.72,"#EAE0CB"),S.addColorStop(1,"#D2C2A6"),a.fillStyle=S,a.fillRect(0,0,256,256),a.strokeStyle="rgba(130, 108, 82, 0.12)",a.lineWidth=1;for(let y=0;y<256;y+=6)a.beginPath(),a.moveTo(0,y),a.lineTo(256,y),a.stroke(),a.beginPath(),a.moveTo(y,0),a.lineTo(y,256),a.stroke();return a.strokeStyle="rgba(155, 76, 56, 0.42)",a.lineWidth=2.5,a.setLineDash([6,4]),a.strokeRect(18,18,220,220),a.setLineDash([]),a.strokeStyle="rgba(72, 50, 32, 0.22)",a.lineWidth=3,a.beginPath(),a.moveTo(64,124),a.quadraticCurveTo(128,138,192,122),a.stroke(),We(a,256,256,i,.08),Xe(g,1,1,!0)})(),ot=(()=>{const[g,a]=Ne(512,512),S=a.createLinearGradient(0,0,0,360);S.addColorStop(0,"#E3D4B4"),S.addColorStop(.5,"#EADEC2"),S.addColorStop(1,"#DCCAA6"),a.fillStyle=S,a.fillRect(0,0,512,512);for(let y=0;y<512;y+=32)a.fillStyle=y/32%2===0?"rgba(196, 174, 136, 0.16)":"rgba(255, 248, 232, 0.12)",a.fillRect(y,0,14,350);for(let y=0;y<4;y++)for(let A=0;A<6;A++){const G=A*86+(y%2===0?28:70),W=y*82+44;if(!(W>325)){a.strokeStyle="rgba(104, 120, 86, 0.52)",a.lineWidth=1.8,a.beginPath(),a.moveTo(G,W+14),a.quadraticCurveTo(G-4,W,G+2,W-14),a.stroke(),a.fillStyle="rgba(116, 134, 96, 0.48)";for(const[K,me,j]of[[-6,2,-.5],[6,-2,.5]])a.save(),a.translate(G+K,W+me),a.rotate(j),a.beginPath(),a.ellipse(0,0,6,3,0,0,Math.PI*2),a.fill(),a.restore();a.fillStyle="rgba(184, 118, 62, 0.55)",a.beginPath(),a.arc(G+2,W-15,3.6,0,Math.PI*2),a.fill()}}return Ar(a,512,512,"#CFC5AC","rgba(62, 44, 26, 0.32)","#8E6A45"),a.fillStyle="#7A5837",a.fillRect(0,0,512,12),a.fillStyle="rgba(42, 24, 12, 0.48)",a.fillRect(0,12,512,3),We(a,512,512,i,.11),Xe(g,1.4,1)})(),at=(()=>{const[g,a]=Ne(512,256);a.clearRect(0,0,512,256);const S=44,y=26,A=424,G=204;a.strokeStyle="#DFD1B4",a.lineWidth=3;for(let me=y+12;me<=y+G-12;me+=11){const j=(i()-.5)*6;a.beginPath(),a.moveTo(S+2,me),a.lineTo(S-28+j,me+(i()-.5)*5),a.stroke(),a.beginPath(),a.moveTo(S+A-2,me),a.lineTo(S+A+28+j,me+(i()-.5)*5),a.stroke()}a.strokeStyle="rgba(54, 34, 18, 0.45)",a.lineWidth=1.2;for(let me=y+12;me<=y+G-12;me+=11)a.beginPath(),a.moveTo(S-2,me+1.5),a.lineTo(S-24,me+1.5),a.stroke(),a.beginPath(),a.moveTo(S+A+2,me+1.5),a.lineTo(S+A+24,me+1.5),a.stroke();a.save(),a.beginPath(),a.roundRect(S,y,A,G,28),a.clip();const W=[{w:34,col:"#A84E3B"},{w:18,col:"#E5D5B6"},{w:28,col:"#778D64"},{w:16,col:"#D29A4E"},{w:40,col:"#DFCEAE"},{w:26,col:"#677E86"},{w:18,col:"#A84E3B"},{w:64,col:"#E4D4B4"},{w:18,col:"#A84E3B"},{w:26,col:"#677E86"},{w:40,col:"#DFCEAE"},{w:16,col:"#D29A4E"},{w:28,col:"#778D64"},{w:18,col:"#E5D5B6"},{w:44,col:"#A84E3B"}];let K=S;for(const me of W){a.fillStyle=me.col,a.fillRect(K,y,me.w+1,G),a.strokeStyle="rgba(48, 30, 16, 0.22)",a.lineWidth=1.5;for(let j=y+6;j<y+G;j+=9)a.beginPath(),a.moveTo(K,j),a.lineTo(K+me.w,j+(i()-.5)*2.5),a.stroke();K+=me.w}return We(a,512,256,i,.08),a.restore(),a.strokeStyle="#3B2414",a.lineWidth=4,a.beginPath(),a.roundRect(S,y,A,G,28),a.stroke(),Xe(g,1,1,!0)})(),Ie=(()=>{const[g,a]=Ne(512,512),S=a.createLinearGradient(0,0,0,340);S.addColorStop(0,"#DFCDA8"),S.addColorStop(.55,"#E7D8B7"),S.addColorStop(1,"#D5BF96"),a.fillStyle=S,a.fillRect(0,0,512,512);for(let y=0;y<28;y++){const A=i()*512,G=i()*320,W=26+i()*44;a.fillStyle=y%2===0?"rgba(190, 152, 98, 0.11)":"rgba(255, 248, 232, 0.11)",a.beginPath(),a.arc(A,G,W,0,Math.PI*2),a.fill()}for(const y of[6,254,502])a.fillStyle="rgba(138, 98, 58, 0.28)",a.fillRect(y,14,10,326),a.strokeStyle="rgba(54, 34, 18, 0.26)",a.lineWidth=1.4,a.beginPath(),a.moveTo(y,14),a.lineTo(y,340),a.moveTo(y+10,14),a.lineTo(y+10,340),a.stroke();return Ar(a,512,512,"#C8A572","rgba(58, 36, 18, 0.36)","#7C5532"),a.fillStyle="#734E2E",a.fillRect(0,0,512,14),a.fillStyle="rgba(42, 24, 12, 0.52)",a.fillRect(0,14,512,3),We(a,512,512,i,.11),Xe(g,1.4,1)})(),dt=(()=>{const[g,a]=Ne(512,512),S=a.createLinearGradient(0,0,0,345);S.addColorStop(0,"#DFE0CE"),S.addColorStop(.5,"#E7E4D1"),S.addColorStop(1,"#D7D2BA"),a.fillStyle=S,a.fillRect(0,0,512,512);for(let y=0;y<512;y+=28)a.fillStyle=y/28%2===0?"rgba(136, 150, 120, 0.15)":"rgba(255, 250, 238, 0.14)",a.fillRect(y,12,12,336);for(let y=0;y<4;y++)for(let A=0;A<7;A++){const G=A*74+(y%2===0?22:58),W=y*76+48;W>320||(a.fillStyle="rgba(116, 134, 98, 0.42)",a.beginPath(),a.moveTo(G,W-6),a.lineTo(G+5,W),a.lineTo(G,W+6),a.lineTo(G-5,W),a.closePath(),a.fill(),a.fillStyle="rgba(176, 102, 62, 0.36)",a.beginPath(),a.arc(G,W,1.8,0,Math.PI*2),a.fill())}return Ar(a,512,512,"#B6BE9F","rgba(48, 42, 28, 0.34)","#825D3B"),a.fillStyle="#755233",a.fillRect(0,0,512,13),a.fillStyle="rgba(42, 24, 12, 0.50)",a.fillRect(0,13,512,3),We(a,512,512,i,.1),Xe(g,1.3,1)})(),De=(()=>{const[g,a]=Ne(512,256);a.clearRect(0,0,512,256);const S=38,y=22,A=436,G=212;a.strokeStyle="#D8C7A6",a.lineWidth=3;for(let me=y+12;me<=y+G-12;me+=12){const j=(i()-.5)*5;a.beginPath(),a.moveTo(S+2,me),a.lineTo(S-22+j,me+(i()-.5)*4),a.stroke(),a.beginPath(),a.moveTo(S+A-2,me),a.lineTo(S+A+22+j,me+(i()-.5)*4),a.stroke()}a.save(),a.beginPath(),a.roundRect(S,y,A,G,24),a.clip();const W=[{w:38,col:"#697D5B"},{w:16,col:"#DFCEAC"},{w:22,col:"#A34A38"},{w:16,col:"#D29B4F"},{w:54,col:"#778A68"},{w:18,col:"#DFCEAC"},{w:34,col:"#5E726B"},{w:40,col:"#7A8C6B"},{w:34,col:"#5E726B"},{w:18,col:"#DFCEAC"},{w:54,col:"#778A68"},{w:16,col:"#D29B4F"},{w:22,col:"#A34A38"},{w:16,col:"#DFCEAC"},{w:42,col:"#697D5B"}];let K=S;for(const me of W){a.fillStyle=me.col,a.fillRect(K,y,me.w+1,G),a.strokeStyle="rgba(46, 28, 14, 0.22)",a.lineWidth=1.5;for(let j=y+6;j<y+G;j+=9)a.beginPath(),a.moveTo(K,j),a.lineTo(K+me.w,j+(i()-.5)*2.5),a.stroke();K+=me.w}for(let me=0;me<40;me++)a.fillStyle="rgba(228, 196, 140, 0.34)",a.beginPath(),a.arc(S+60+i()*(A-120),y+30+i()*(G-60),1.5+i()*2.2,0,Math.PI*2),a.fill();return We(a,512,256,i,.08),a.restore(),a.strokeStyle="#382212",a.lineWidth=4,a.beginPath(),a.roundRect(S,y,A,G,24),a.stroke(),Xe(g,1,1,!0)})(),P=(()=>{const[g,a]=Ne(256,256);a.fillStyle="#EFE3C6",a.fillRect(0,0,256,256),a.strokeStyle="rgba(90, 118, 132, 0.18)",a.lineWidth=1;for(let S=24;S<256;S+=24)a.beginPath(),a.moveTo(S,12),a.lineTo(S,244),a.stroke(),a.beginPath(),a.moveTo(12,S),a.lineTo(244,S),a.stroke();return a.strokeStyle="#4B321C",a.lineWidth=4,a.strokeRect(10,10,236,236),a.strokeStyle="#3B2718",a.lineWidth=3.5,a.beginPath(),a.moveTo(46,74),a.lineTo(46,200),a.moveTo(46,140),a.lineTo(108,140),a.lineTo(108,200),a.moveTo(46,92),a.lineTo(96,92),a.moveTo(46,114),a.lineTo(96,114),a.stroke(),a.beginPath(),a.moveTo(146,126),a.lineTo(182,86),a.lineTo(218,126),a.strokeRect(156,126,52,66),a.stroke(),a.beginPath(),a.arc(182,152,10,0,Math.PI*2),a.stroke(),a.lineWidth=2,a.beginPath(),a.moveTo(36,42),a.lineTo(132,42),a.moveTo(36,54),a.lineTo(102,54),a.stroke(),a.fillStyle="#B54032",a.beginPath(),a.arc(128,24,9,0,Math.PI*2),a.fill(),a.strokeStyle="#3B1E14",a.lineWidth=2,a.stroke(),We(a,256,256,i,.09),Xe(g,1,1)})();return{faluRed:e,wornPlaster:t,cleanPlaster:n,dustyFloor:r,allmogeCupboard:s,bookshelfTex:o,kitchenWallpaper:l,bedroomWallpaper:c,workshopWall:d,entryWallpaper:u,pineFloor:h,summerTerrain:b,winterTerrain:_,stoneFoundation:p,ragRug:R,woodFurniture:C,darkWood:E,quilt:H,curtainCheck:k,birchBark:F,birchFoliage:w,snowFoliage:v,spruceFoliage:M,snowSpruce:N,castIron:q,roofShingle:$,snowRoof:se,cardboard:oe,cottageArt:ae,contactShadow:he,allmogePanel:ne,workbenchTop:pe,castIronRelief:ge,radioFront:we,hallChestBlue:je,braidedRug:ct,knittedThrow:le,botanicalPrint:ve,mossyStone:Ce,aoStrip:Se,glowHalo:ie,storybookPine:st,storybookBirch:ze,storybookFolkDrawerT1:Lt,storybookFolkDrawerT2:Tt,quiltT1Patchwork:nt,quiltT2Folk:B,pillowLinen:Yt,bedroomWallT1:ot,ragRugT1:at,workshopWallT1:Ie,hallWallT1:dt,workshopMatT1:De,blueprintPinTex:P}}class vc{constructor(e,t,n,r,s,o=.52){Ue(this,"group",new Pt);Ue(this,"mesh");Ue(this,"material");Ue(this,"shadowMesh");Ue(this,"shadowMat");Ue(this,"textures",new Map);Ue(this,"currentKey","");Ue(this,"frame",0);Ue(this,"accum",0);Ue(this,"flipX",!1);Ue(this,"playbackRate",1);Ue(this,"craftOnTop",!1);Ue(this,"seatSandwich",!1);Ue(this,"currentTint",new Fe(16777215));for(const[u,h]of Object.entries(t)){const f=e.load(h.url);f.colorSpace=Ft,f.wrapS=kn,f.wrapT=kn,f.minFilter=cn,f.magFilter=cn,f.generateMipmaps=!1;const m=.5/(h.frames*256);f.repeat.set(1/h.frames-m*2,1),f.offset.set(m,0),this.textures.set(u,{tex:f,def:h})}const l=new ci(r,r);l.translate(0,r*.43,0);const c=this.textures.get(n);this.currentKey=n,this.material=new It({map:c.tex,color:16777215,alphaTest:.35,transparent:!0,depthWrite:!0,side:ln}),this.material.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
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
          }`)},this.material.customProgramCacheKey=()=>"hd2d-upright-foot-depth",this.mesh=new yt(l,this.material),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.group.add(this.mesh);const d=new ci(o*2,o*1.38);d.rotateX(-Math.PI/2),this.shadowMat=new It({map:s,transparent:!0,depthWrite:!1,opacity:.82,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.shadowMesh=new yt(d,this.shadowMat),this.shadowMesh.position.y=.014,this.group.add(this.shadowMesh)}setPlaybackRate(e){this.playbackRate=e}getAnim(){return this.currentKey}getFrame(){return this.frame}setAnim(e){if(this.currentKey===e)return;const t=this.textures.get(e);t&&(this.currentKey=e,this.frame=0,this.accum=0,this.material.map=t.tex,this.applyUV())}setCraftOnTop(e,t=15){this.craftOnTop===e&&(!e||this.mesh.renderOrder===t)||(this.craftOnTop=e,e?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!0,this.mesh.renderOrder=t):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setSeatSandwichMode(e,t=20){this.seatSandwich===e&&(!e||this.mesh.renderOrder===t)||(this.seatSandwich=e,e?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!1,this.mesh.renderOrder=t):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setDrawOnTop(e){this.setSeatSandwichMode(e)}getFlipX(){return this.flipX}setShadowVisible(e){this.shadowMesh.visible=e}setBodyVisible(e){this.mesh.visible=e}isBodyVisible(){return this.mesh.visible}setFlipX(e){this.flipX!==e&&(this.flipX=e,this.mesh.scale.x=e?-1:1)}setLighting(e,t,n){const r=Math.min(1,n*6);this.currentTint.lerp(e,r),this.material.color.copy(this.currentTint),this.shadowMat.opacity+=(t-this.shadowMat.opacity)*r}applyUV(){const e=this.textures.get(this.currentKey);if(!e)return;const t=e.def.frames,n=.5/(t*256);e.tex.repeat.set(1/t-n*2,1),e.tex.offset.set(this.frame/t+n,0)}update(e,t){const n=this.textures.get(this.currentKey);if(n){this.accum+=e*this.playbackRate;const r=1/n.def.fps;this.accum>=r&&(this.accum%=r,!(n.def.loop!==!1)&&this.frame>=n.def.frames-1?this.frame=n.def.frames-1:(this.frame=(this.frame+1)%n.def.frames,this.applyUV()))}this.mesh.quaternion.copy(t.quaternion)}}function qd(i,e){i.setCraftOnTop(e)}const _x={craft_wood:{url:"./sprites/player-craft-wood-strip.webp",frames:4,fps:6.2},craft_electronics:{url:"./sprites/player-craft-electronics-strip.webp",frames:4,fps:5},craft_textile:{url:"./sprites/player-craft-textile-strip.webp",frames:4,fps:5.2},craft_items:{url:"./sprites/player-craft-items-strip.webp",frames:4,fps:5.4}},xx={ring:"#f2b53c",ringLight:"#ffe29a",inner:"#3a2a1c",portraitUrl:"",crop:{x:86,y:6,w:84,h:84},size:1.55},vx={ring:"#6f9a8c",ringLight:"#b9d6cb",inner:"#22302c",portraitUrl:"",crop:{x:82,y:6,w:88,h:88},size:1.38},xi=256;class eh{constructor(e,t){Ue(this,"group",new Pt);Ue(this,"mesh");Ue(this,"material");Ue(this,"canvas");Ue(this,"ctx");Ue(this,"texture");Ue(this,"portrait",null);Ue(this,"facingLeft",!1);Ue(this,"drawnFacingLeft",null);Ue(this,"style");this.canvas=document.createElement("canvas"),this.canvas.width=xi,this.canvas.height=xi,this.ctx=this.canvas.getContext("2d"),this.texture=new Mi(this.canvas),this.texture.colorSpace=Ft,this.texture.minFilter=cn,this.texture.magFilter=cn,this.texture.generateMipmaps=!1,this.draw(t),e.load(t.portraitUrl,n=>{const r=n.image;r&&(this.portrait=r,this.drawnFacingLeft=null,this.draw(t))}),this.material=new It({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:ln}),this.mesh=new yt(new ci(t.size,t.size),this.material),this.mesh.renderOrder=60,this.mesh.frustumCulled=!1,this.group.add(this.mesh),this.group.visible=!1,this.style=t}setFacingLeft(e){this.facingLeft=e}placeAt(e,t,n){this.group.position.set(e,n+.12,t)}update(e){this.group.visible&&(this.drawnFacingLeft!==this.facingLeft&&this.draw(this.style),this.mesh.quaternion.copy(e.quaternion))}draw(e){const t=this.ctx,n=xi/2,r=92;t.clearRect(0,0,xi,xi),t.save(),t.shadowColor="rgba(0,0,0,0.55)",t.shadowBlur=18,t.shadowOffsetY=8,t.beginPath(),t.arc(n,n,r,0,Math.PI*2),t.fillStyle="#1b140e",t.fill(),t.restore(),t.beginPath(),t.arc(n,n,r,0,Math.PI*2),t.fillStyle="#1d1610",t.fill();const s=t.createLinearGradient(0,n-r,0,n+r);s.addColorStop(0,e.ringLight),s.addColorStop(.55,e.ring),s.addColorStop(1,e.ring),t.beginPath(),t.arc(n,n,r-6,0,Math.PI*2),t.fillStyle=s,t.fill();const o=r-20;if(t.save(),t.beginPath(),t.arc(n,n,o,0,Math.PI*2),t.clip(),t.fillStyle=e.inner,t.fillRect(0,0,xi,xi),this.portrait){const{x:d,y:u,w:h,h:f}=e.crop,m=o*2;t.imageSmoothingEnabled=!0,t.imageSmoothingQuality="high",this.facingLeft&&(t.translate(xi,0),t.scale(-1,1)),t.drawImage(this.portrait,d,u,h,f,n-o,n-o+4,m,m)}t.restore(),t.beginPath(),t.arc(n,n,o+1.5,0,Math.PI*2),t.lineWidth=3,t.strokeStyle="rgba(20,14,9,0.85)",t.stroke();const l=this.facingLeft?-1:1,c=n+l*(r-12);t.beginPath(),t.moveTo(c+l*9,n),t.lineTo(c-l*6,n-11),t.lineTo(c-l*6,n+11),t.closePath(),t.fillStyle="#fff6df",t.fill(),t.lineWidth=3,t.strokeStyle="#1d1610",t.stroke(),this.drawnFacingLeft=this.facingLeft,this.texture.needsUpdate=!0}}const In=[{key:"kitchen",label:"Kök & spis",icon:"🍳",maxTier:2,tierLabels:["Bas","T1 Enkel","T2 Elspis"],zone:"kitchen"},{key:"wash_sauna",label:"Tvätt & Bastu",icon:"🧖",maxTier:2,tierLabels:["Bas","T1 Balja","T2 Bastu"],zone:"yard"},{key:"barn_workshop",label:"Verkstad / Lada",icon:"🔨",maxTier:2,tierLabels:["Bas","T1 Bänk","T2 Smedja"],zone:"workshop"},{key:"crop_field",label:"Åker",icon:"🌾",maxTier:2,tierLabels:["Bas","T1 Spadvänd","T2 Plöjd"],zone:"yard"},{key:"cow_pasture",label:"Kohage",icon:"🐄",maxTier:2,tierLabels:["Bas","T1 Hage","T2 Ligghall"],zone:"yard"},{key:"horse_paddock",label:"Hästhage",icon:"🐴",maxTier:1,tierLabels:["Bas","T1 Vindskydd"],zone:"yard"},{key:"chicken_coop",label:"Hönsgård",icon:"🐔",maxTier:2,tierLabels:["Bas","T1 Bur","T2 Hönsgård"],zone:"yard"},{key:"well_water",label:"Brunn / Pump",icon:"💧",maxTier:2,tierLabels:["Bas","T1 Tunna","T2 Handpump"],zone:"yard"},{key:"outdoor_stove",label:"Ute-vedspis",icon:"🔥",maxTier:2,tierLabels:["Bas","T1 Eldstad","T2 Vedspis"],zone:"yard"},{key:"root_cellar",label:"Jordkällare",icon:"🥔",maxTier:2,tierLabels:["Bas","T1 Torkställ","T2 Källare"],zone:"yard"},{key:"latrine",label:"Utedass",icon:"🚽",maxTier:2,tierLabels:["Bas","T1 Hink","T2 Utedass"],zone:"yard"},{key:"generator",label:"Elverk + kablar",icon:"⚡",maxTier:2,tierLabels:["Bas","T1 Elverk","T2 Kabelnät"],zone:"yard"},{key:"fence_gate",label:"Staket & grind",icon:"🚧",maxTier:2,tierLabels:["Bas","T1 Pallar","T2 Trägrind"],zone:"yard"}],Xl=[{role:"empty",label:"Tomt rum",shortLabel:"Tomt",icon:"📦"},{role:"quarters",label:"Sovrum",shortLabel:"Sovrum",icon:"🛏️"},{role:"infirmary",label:"Sjukstuga",shortLabel:"Sjukstuga",icon:"🩺"},{role:"radio",label:"Radiohörna",shortLabel:"Radio",icon:"📻"},{role:"workshop",label:"Verkstad",shortLabel:"Verkstad",icon:"🔨"},{role:"storage_freezer",label:"Förråd + Frys",shortLabel:"Frys",icon:"❄️"}];function Sx(i){return Xl.find(e=>e.role===i)??Xl[0]}function Fr(i=2){const e={};for(const t of In)e[t.key]=i>t.maxTier?t.maxTier:i;return e}const Jn={id:"farm_1_courtyard",name:"Kringbyggd gård",floorY:.28,wallHeight:2.85,yardBounds:{minX:-16.5,maxX:17.5,minZ:-12.5,maxZ:13.5},houseFootprints:[{minX:-8.2,maxX:5.2,minZ:-6.2,maxZ:.6},{minX:1.4,maxX:5.2,minZ:.4,maxZ:5.2}],wallColor:9383972,trimColor:15788248,roofColor:4931382,groundStyle:"meadow",rooms:[{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-8,maxX:-3.2,minZ:-6,maxZ:-2.4},floorStyle:"checkered",doorways:[{wall:"S",pos:-4.4,width:1.35},{wall:"E",pos:-4.2,width:1.2}]},{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-3.2,maxX:1.4,minZ:-6,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"W",pos:-4.2,width:1.2},{wall:"S",pos:-1,width:1.35},{wall:"E",pos:-4.2,width:1.2}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:1.4,maxX:5,minZ:-6,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"W",pos:-4.2,width:1.2},{wall:"S",pos:3.1,width:1.25}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-8,maxX:-3.6,minZ:-2.4,maxZ:.4},floorStyle:"tile",doorways:[{wall:"N",pos:-4.4,width:1.35},{wall:"E",pos:-1,width:1.2}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-3.6,maxX:1.4,minZ:-2.4,maxZ:.4},floorStyle:"wood",doorways:[{wall:"W",pos:-1,width:1.2},{wall:"N",pos:-1,width:1.35},{wall:"E",pos:-1,width:1.25},{wall:"S",pos:-1.1,width:1.5,isExterior:!0}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:1.4,maxX:5,minZ:-2.4,maxZ:.6},floorStyle:"wood",doorways:[{wall:"W",pos:-1,width:1.25},{wall:"N",pos:3.1,width:1.25},{wall:"S",pos:3.1,width:1.35}]},{id:"barn_wing",label:"Lada & Verkstad (L-flygel)",kind:"barn",defaultRole:"barn_workshop",zone:"workshop",bounds:{minX:1.4,maxX:5,minZ:.6,maxZ:5},floorStyle:"barn_plank",doorways:[{wall:"N",pos:3.1,width:1.35},{wall:"W",pos:2.8,width:1.6,isExterior:!0}]}],outdoor:{courtyardRect:{minX:-7.6,maxX:1.3,minZ:.6,maxZ:8.8},dirtLanes:[{minX:-2.4,maxX:1.2,minZ:8.5,maxZ:13.5}],cropField:{bounds:{minX:-15.6,maxX:-9.5,minZ:-8.6,maxZ:1.8},rows:7,rowAxis:"z"},cowPasture:{bounds:{minX:7.4,maxX:15.8,minZ:-10.5,maxZ:-4.2},shelterSide:"N"},horsePaddock:{bounds:{minX:7.4,maxX:15.8,minZ:-3.4,maxZ:2.4},shelterSide:"N"},chickenCoop:{x:10.6,z:4.8,rotY:-.2},sauna:{x:7.4,z:7,rotY:-.35},latrine:{x:5.4,z:6.4,rotY:0},rootCellar:{x:5.8,z:9.2,rotY:-.45,earthBanked:!0},outdoorStove:{x:-.4,z:6.2,rotY:0},well:{x:-2.9,z:5.6},generator:{x:-5.4,z:6.6},powerCables:[{id:"cable_kitchen",targetLabel:"Elverk → Kök",points:[{x:-5.4,z:6.6},{x:-5.4,z:1.2},{x:-7.8,z:1.2},{x:-7.8,z:-3.5}],wallPassThrough:{x:-7.8,z:.45}},{id:"cable_radio",targetLabel:"Elverk → Radiohörna",points:[{x:-5.4,z:6.6},{x:-3.8,z:4.2},{x:-1.1,z:4.2},{x:-1.1,z:.55},{x:1.5,z:-.8}],wallPassThrough:{x:-1.1,z:.45}},{id:"cable_freezer",targetLabel:"Elverk → Frys i Lada",points:[{x:-5.4,z:6.6},{x:-1.8,z:3.4},{x:1.35,z:3.4},{x:2.2,z:3.4}],wallPassThrough:{x:1.38,z:3.4}}],frontFence:{z:9.8,xMin:-11.5,xMax:12,gateX:-.6,gateWidth:3.4,leftReturnZ:2.5},trees:[{x:-14.8,z:-10.8,kind:"spruce",scale:1.15},{x:-9.5,z:-10.8,kind:"birch",scale:1.05},{x:-2,z:-10.5,kind:"spruce",scale:1.2},{x:4.5,z:-10.8,kind:"birch",scale:1},{x:16.4,z:-8.5,kind:"spruce",scale:1.15},{x:16.5,z:3.2,kind:"birch",scale:1.1},{x:14.5,z:9.5,kind:"spruce",scale:1.1},{x:-14.5,z:6.8,kind:"birch",scale:1.05},{x:-12.8,z:10.2,kind:"spruce",scale:1.1}]},spawns:{player:{x:-1.1,z:-1},erik:{x:-1.8,z:3.2},cat:{x:-4.8,z:-3.8},erikSpots:[{x:-1.8,z:3.2},{x:-3.8,z:3.6},{x:3,z:2.6},{x:-1.1,z:-1},{x:-5.4,z:-4},{x:3,z:-.8}]}},th={id:"farm_2_hillside",name:"Sluttande småbruk",floorY:.42,wallHeight:2.85,yardBounds:{minX:-16.5,maxX:17.5,minZ:-12.5,maxZ:14},houseFootprints:[{minX:-6.8,maxX:3.2,minZ:-7.6,maxZ:-1.2},{minX:3,maxX:6.4,minZ:-8.2,maxZ:-1.6}],wallColor:9055266,trimColor:15919833,roofColor:4340277,groundStyle:"hillside",rooms:[{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-6.6,maxX:-2.6,minZ:-7.4,maxZ:-4.4},floorStyle:"wood",doorways:[{wall:"E",pos:-5.9,width:1.2},{wall:"S",pos:-4.6,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-2.6,maxX:3,minZ:-7.4,maxZ:-4.2},floorStyle:"checkered",doorways:[{wall:"W",pos:-5.9,width:1.2},{wall:"S",pos:-.4,width:1.35},{wall:"E",pos:-5.6,width:1.25}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-6.6,maxX:-3.2,minZ:-4.4,maxZ:-2.8},floorStyle:"tile",doorways:[{wall:"N",pos:-4.6,width:1.2},{wall:"E",pos:-3.6,width:1.1}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6.6,maxX:-2.6,minZ:-2.8,maxZ:-1.35},floorStyle:"wood",doorways:[{wall:"E",pos:-2.05,width:1.15}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-2.6,maxX:.4,minZ:-4.2,maxZ:-1.35},floorStyle:"wood",doorways:[{wall:"N",pos:-.4,width:1.35},{wall:"W",pos:-3.6,width:1.1},{wall:"W",pos:-2.05,width:1.15},{wall:"E",pos:-2.6,width:1.2},{wall:"S",pos:-.9,width:1.5,isExterior:!0}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:.4,maxX:3,minZ:-4.2,maxZ:-1.35},floorStyle:"wood",doorways:[{wall:"W",pos:-2.6,width:1.2},{wall:"E",pos:-2.8,width:1.2}]},{id:"barn_wing",label:"Lång lada & Verkstad",kind:"barn",defaultRole:"barn_workshop",zone:"workshop",bounds:{minX:3,maxX:6.2,minZ:-8,maxZ:-1.8},floorStyle:"barn_plank",doorways:[{wall:"W",pos:-5.6,width:1.25},{wall:"W",pos:-2.8,width:1.2},{wall:"S",pos:4.6,width:1.7,isExterior:!0}]}],outdoor:{courtyardRect:{minX:-4,maxX:8.5,minZ:-1.2,maxZ:3.8},dirtLanes:[{minX:4.2,maxX:8,minZ:3.5,maxZ:14}],cropField:{bounds:{minX:-6.8,maxX:3.4,minZ:4.6,maxZ:11.4},rows:8,rowAxis:"x"},stoneTerraces:[{x1:-12,z1:3.6,x2:3.8,z2:3.6,height:.65},{x1:3.8,z1:3.6,x2:3.8,z2:11.8,height:.55},{x1:-12,z1:-3.5,x2:-12,z2:3.6,height:.65}],cowPasture:{bounds:{minX:8.5,maxX:16,minZ:-10.8,maxZ:-5.4},shelterSide:"N"},horsePaddock:{bounds:{minX:8.5,maxX:16,minZ:-4.8,maxZ:-.2},shelterSide:"N"},chickenCoop:{x:-10.4,z:-2.2,rotY:.35},rootCellar:{x:-9.8,z:1.8,rotY:.45,earthBanked:!0},well:{x:-5.2,z:1.4},outdoorStove:{x:4.2,z:1.8,rotY:-.25},generator:{x:6.8,z:2.8},sauna:{x:9.8,z:2.2,rotY:-.4},latrine:{x:11.8,z:4.2,rotY:-.35},powerCables:[{id:"cable_kitchen_h2",targetLabel:"Elverk → Kök",points:[{x:6.8,z:2.8},{x:2.2,z:.4},{x:-.9,z:.4},{x:-.9,z:-5}],wallPassThrough:{x:-.9,z:-1.35}},{id:"cable_radio_h2",targetLabel:"Elverk → Radiohörna",points:[{x:6.8,z:2.8},{x:2.2,z:.4},{x:1.8,z:-1.35},{x:1.8,z:-2.6}],wallPassThrough:{x:1.8,z:-1.35}},{id:"cable_freezer_h2",targetLabel:"Elverk → Frys i Lada",points:[{x:6.8,z:2.8},{x:5.2,z:.4},{x:5.2,z:-2.4}],wallPassThrough:{x:5.2,z:-1.8}}],frontFence:{z:11.6,xMin:-10,xMax:12.5,gateX:6,gateWidth:3.4},trees:[{x:-13.5,z:-9.5,kind:"spruce",scale:1.2},{x:-9,z:-10.2,kind:"birch",scale:1.1},{x:-2,z:-10.8,kind:"spruce",scale:1.15},{x:5,z:-10.8,kind:"birch",scale:1.05},{x:14.5,z:2.4,kind:"birch",scale:1.15},{x:13.8,z:6,kind:"birch",scale:1.1},{x:15.6,z:8.8,kind:"spruce",scale:1.15},{x:-14.2,z:4.5,kind:"birch",scale:1.1},{x:-13,z:9.2,kind:"spruce",scale:1.15}]},spawns:{player:{x:-.9,z:-2.6},erik:{x:1.6,z:1.6},cat:{x:-.2,z:-5.4},erikSpots:[{x:1.6,z:1.6},{x:-3.2,z:1.4},{x:4.6,z:-3.8},{x:-.9,z:-2.6},{x:1.8,z:-2.8},{x:5.6,z:5}]}},nh={id:"farm_3_stream",name:"Gård vid vattendrag",floorY:.28,wallHeight:2.85,yardBounds:{minX:-12.2,maxX:17.5,minZ:-12.5,maxZ:13.5},houseFootprints:[{minX:-6.4,maxX:2.6,minZ:-6,maxZ:1.2},{minX:2.4,maxX:6.4,minZ:-6.8,maxZ:.6}],wallColor:9515046,trimColor:15787990,roofColor:4537655,groundStyle:"stream_meadow",rooms:[{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-6.2,maxX:-2,minZ:-5.8,maxZ:-2.6},floorStyle:"checkered",doorways:[{wall:"E",pos:-4.2,width:1.2},{wall:"S",pos:-3.2,width:1.2}]},{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-2,maxX:2.4,minZ:-5.8,maxZ:-2.6},floorStyle:"wood",doorways:[{wall:"W",pos:-4.2,width:1.2},{wall:"S",pos:.2,width:1.25},{wall:"E",pos:-4.2,width:1.25}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-6.2,maxX:-2.4,minZ:-2.6,maxZ:-.7},floorStyle:"tile",doorways:[{wall:"N",pos:-3.2,width:1.2},{wall:"E",pos:-1.65,width:1.1}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6.2,maxX:-2.4,minZ:-.7,maxZ:1},floorStyle:"wood",doorways:[{wall:"E",pos:.15,width:1.15}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-2.4,maxX:.4,minZ:-2.6,maxZ:1},floorStyle:"wood",doorways:[{wall:"N",pos:.2,width:1.25},{wall:"W",pos:-1.65,width:1.1},{wall:"W",pos:.15,width:1.15},{wall:"E",pos:-.9,width:1.2},{wall:"S",pos:-1,width:1.5,isExterior:!0}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:.4,maxX:2.4,minZ:-2.6,maxZ:1},floorStyle:"wood",doorways:[{wall:"W",pos:-.9,width:1.2},{wall:"E",pos:-.9,width:1.25}]},{id:"barn_wing",label:"Lada & Verkstad",kind:"barn",defaultRole:"barn_workshop",zone:"workshop",bounds:{minX:2.4,maxX:6.2,minZ:-6.6,maxZ:.4},floorStyle:"barn_plank",doorways:[{wall:"W",pos:-4.2,width:1.25},{wall:"W",pos:-.9,width:1.25},{wall:"S",pos:4.3,width:1.8,isExterior:!0}]}],outdoor:{courtyardRect:{minX:-5.5,maxX:9.2,minZ:1.2,maxZ:8.8},dirtLanes:[{minX:-3.2,maxX:1.5,minZ:8.5,maxZ:13.5}],streamCreek:{xMin:-17.5,xMax:-12.6,zMin:-14,zMax:15,deckPos:{x:-10.5,z:3.6}},cropField:{bounds:{minX:-12,maxX:-7.6,minZ:-9.8,maxZ:-1.6},rows:6,irrigated:!0,rowAxis:"z"},cowPasture:{bounds:{minX:8,maxX:16,minZ:-11,maxZ:-5},shelterSide:"N"},horsePaddock:{bounds:{minX:8,maxX:16,minZ:-4.4,maxZ:.8},shelterSide:"N"},chickenCoop:{x:8.2,z:2.4,rotY:-.25},sauna:{x:10.6,z:4.8,rotY:-.4},latrine:{x:11.4,z:7.4,rotY:-.3},outdoorStove:{x:5,z:4.8,rotY:-.2},generator:{x:7.6,z:5.8},well:{x:1.4,z:5.6},rootCellar:{x:4.6,z:8.2,rotY:-.35,earthBanked:!0},powerCables:[{id:"cable_kitchen_f3",targetLabel:"Elverk → Kök",points:[{x:7.6,z:5.8},{x:3.2,z:2.8},{x:-1,z:2.8},{x:-1,z:1},{x:-3.2,z:-3.6}],wallPassThrough:{x:-1,z:1.05}},{id:"cable_radio_f3",targetLabel:"Elverk → Radiohörna",points:[{x:7.6,z:5.8},{x:3.2,z:2.8},{x:1.4,z:1},{x:1.4,z:-.8}],wallPassThrough:{x:1.4,z:1.05}},{id:"cable_freezer_f3",targetLabel:"Elverk → Frys i Lada",points:[{x:7.6,z:5.8},{x:5.4,z:2.4},{x:5.4,z:-.6}],wallPassThrough:{x:5.4,z:.45}}],frontFence:{z:9.8,xMin:-10.2,xMax:12.2,gateX:-1,gateWidth:3.4},trees:[{x:-11,z:-11.4,kind:"birch",scale:1.1},{x:-4.5,z:-10.8,kind:"spruce",scale:1.2},{x:2.5,z:-11.2,kind:"birch",scale:1.05},{x:16.5,z:-8,kind:"spruce",scale:1.15},{x:15.8,z:3.2,kind:"birch",scale:1.1},{x:14.8,z:8.8,kind:"spruce",scale:1.15},{x:-10.8,z:8.4,kind:"birch",scale:1.05}]},spawns:{player:{x:-1,z:-.8},erik:{x:.5,z:3.4},cat:{x:-3.6,z:-4},erikSpots:[{x:.5,z:3.4},{x:-7.8,z:3.6},{x:4.3,z:-2.2},{x:-1,z:-.8},{x:1.4,z:-.8},{x:3.2,z:5.6}]}},yx={farm_1_courtyard:Jn,farm_2_hillside:th,farm_3_stream:nh};function Ls(i){return yx[i]??Jn}const Ri=[{id:"farm_1_courtyard",index:1,name:"Kringbyggd gård",shortName:"Kringbyggd gård",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster",icon:"🏡",ready:!0,tagline:"L-formad faluröd gård runt skyddad grusplan · Åker vänster · Kohage, hästhage, bastu & elverk",mirrorX:!1,yardButtonLabel:"Gård",features:{scale:"large",nearWater:!1,animalSlots:["kohage","hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["3 Flexrum","L-flygel Lada/Verkstad","Åker","Kohage","Hästhage","Hönsgård","Bastu","Jordkällare","Elverk + kablar"]},spawns:Jn.spawns,stationLabels:{wellLabel:"Stenbrunn",wellAction:"Hämta vatten",wellToast:"Pumpar upp friskt vatten ur stenbrunnen",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader",utekokLabel:"Ute-vedspis",utekokAction:"Laga mat ute",utekokToast:"Kokar varm mat på ute-vedspisen på gårdsplanen",utekokCold:"Uppgradera Ute-vedspis till T1/T2 i Byggnader"}},{id:"farm_2_hillside",index:2,name:"Sluttande småbruk",shortName:"Sluttande småbruk",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster",icon:"⛰️",ready:!0,tagline:"Boningshus på höjd med stenterrasser · Breda åkrar fram · Jordkällare i slänten · Bastu vid björkar",mirrorX:!1,yardButtonLabel:"Gård",features:{scale:"large",nearWater:!1,animalSlots:["kohage","hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["3 Flexrum","Lång lada bak/höger","Stenterrasser","Breda åkrar fram","Jordkällare i slänt","Kohage & Hästhage","Bastu vid björkar"]},spawns:th.spawns,stationLabels:{wellLabel:"Handpumpsbrunn",wellAction:"Hämta vatten",wellToast:"Pumpar vatten vid den övre terrassen",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader",utekokLabel:"Ute-vedspis",utekokAction:"Laga mat ute",utekokToast:"Lagar mat på ute-vedspisen vid björkarna",utekokCold:"Uppgradera Ute-vedspis till T1/T2 i Byggnader"}},{id:"farm_3_stream",index:3,name:"Gård vid vattendrag",shortName:"Gård vid vattendrag",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster · Nära vatten",icon:"🌊",ready:!0,tagline:"Glittrande bäck längs hela vänsterkanten · Vattenbrygga · Bevattnade åkrar · Lada & hagar höger",mirrorX:!1,yardButtonLabel:"Gård & Bäck",features:{scale:"large",nearWater:!0,animalSlots:["kohage","hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["3 Flexrum","Nordisk bäck & Vattenbrygga","Bevattnade åkrar","Lada/Verkstad","Kohage & Hästhage","Bastu","Elverk + kablar"]},spawns:nh.spawns,stationLabels:{wellLabel:"Vattenbrygga & Brunn",wellAction:"Hämta råvatten",wellToast:"Hämtar råvatten från bäcken (kokas/filtreras)",wellCold:"Uppgradera Brunn/Pump till T1/T2 i Byggnader",utekokLabel:"Ute-vedspis",utekokAction:"Laga mat ute",utekokToast:"Kokar råvatten och lagar mat på ute-vedspisen",utekokCold:"Uppgradera Ute-vedspis till T1/T2 i Byggnader"}},{id:"house_1_villa",index:4,name:"Fristående villa",shortName:"Fristående villa",type:"hus",typeLabel:"Vanligt hus",region:"Samhället i mitten",icon:"🏠",ready:!1,tagline:"Byggs efter ritning i Del 2 · Central hall, 5 flexrum & sidoträdgård till höger",mirrorX:!1,yardButtonLabel:"Trädgård",features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["5 Flexrum","Sidoträdgård","Hönsgård","Växthus","Elverk"]},spawns:Jn.spawns,stationLabels:{wellLabel:"Handpumpsbrunn",wellAction:"Hämta vatten",wellToast:"Hämtar vatten",wellCold:"Uppgradera Brunn",utekokLabel:"Ute-vedspis",utekokAction:"Laga mat ute",utekokToast:"Lagar mat ute",utekokCold:"Uppgradera Ute-vedspis"}},{id:"house_2_bungalow",index:5,name:"L-formad bungalow",shortName:"L-formad bungalow",type:"hus",typeLabel:"Vanligt hus",region:"Samhället i mitten",icon:"🏘️",ready:!1,tagline:"Byggs efter ritning i Del 2 · Skyddad innergård i L-fickan & garageverkstad",mirrorX:!1,yardButtonLabel:"Innergård",features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["Flexrum","Skyddad L-innergård","Garageverkstad","Hönsgård"]},spawns:Jn.spawns,stationLabels:{wellLabel:"Vattencistern",wellAction:"Hämta vatten",wellToast:"Hämtar vatten",wellCold:"Uppgradera Brunn",utekokLabel:"Ute-vedspis",utekokAction:"Laga mat ute",utekokToast:"Lagar mat ute",utekokCold:"Uppgradera Ute-vedspis"}},{id:"house_3_veranda",index:6,name:"Bred verandasstuga",shortName:"Verandasstuga",type:"hus",typeLabel:"Vanligt hus",region:"Samhället i mitten",icon:"🌲",ready:!1,tagline:"Byggs efter ritning i Del 2 · Hel bakgård i norr, veranda & elverk på vänster sida",mirrorX:!1,yardButtonLabel:"Bakgård",features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["Flexrum","Bakgård i norr","Veranda","Elverk"]},spawns:Jn.spawns,stationLabels:{wellLabel:"Handpump",wellAction:"Hämta vatten",wellToast:"Hämtar vatten",wellCold:"Uppgradera Brunn",utekokLabel:"Ute-vedspis",utekokAction:"Laga mat ute",utekokToast:"Lagar mat ute",utekokCold:"Uppgradera Ute-vedspis"}},{id:"urban_1_hall",index:7,name:"Stadshus (Entréhall)",shortName:"Stadshus Entréhall",type:"stadshus",typeLabel:"Hus i staden",region:"Staden i nordost",icon:"🏙️",ready:!1,tagline:"Byggs efter ritning i Del 3 · Enplans stadshus med entréhall & skyddad uteplats i norr",mirrorX:!1,yardButtonLabel:"Uteplats",features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:["Flexrum","Entréhall","Uteplats i norr","Regntunnor & odlingslådor"]},spawns:Jn.spawns,stationLabels:{wellLabel:"Vattentank",wellAction:"Hämta vatten",wellToast:"Hämtar vatten",wellCold:"Uppgradera vatten",utekokLabel:"Stormkök",utekokAction:"Laga mat",utekokToast:"Lagar mat",utekokCold:"Uppgradera kök"}},{id:"urban_2_lshape",index:8,name:"Stadshus (L-form)",shortName:"Stadshus L-form",type:"stadshus",typeLabel:"Hus i staden",region:"Staden i nordost",icon:"🏛️",ready:!1,tagline:"Byggs efter ritning i Del 3 · Enplans L-format hörnhus i staden med sidogård",mirrorX:!1,yardButtonLabel:"Sidogård",features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:["Flexrum","L-formad planlösning","Sidogård","Vattentank"]},spawns:Jn.spawns,stationLabels:{wellLabel:"Vattentank",wellAction:"Hämta vatten",wellToast:"Hämtar vatten",wellCold:"Uppgradera vatten",utekokLabel:"Stormkök",utekokAction:"Laga mat",utekokToast:"Lagar mat",utekokCold:"Uppgradera kök"}},{id:"urban_3_corridor",index:9,name:"Stadshus (Central hall)",shortName:"Stadshus Central hall",type:"stadshus",typeLabel:"Hus i staden",region:"Staden i nordost",icon:"🏪",ready:!1,tagline:"Byggs efter ritning i Del 3 · Enplans stadshus med 3+3 rum längs central hall & bakgård",mirrorX:!1,yardButtonLabel:"Bakgård",features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:["Flexrum","Central hall (3+3 rum)","Bakgård","Vattendunkar"]},spawns:Jn.spawns,stationLabels:{wellLabel:"Vattendunkar",wellAction:"Hämta vatten",wellToast:"Hämtar vatten",wellCold:"Uppgradera vatten",utekokLabel:"Stormkök",utekokAction:"Laga mat",utekokToast:"Lagar mat",utekokCold:"Uppgradera kök"}}],$d=Object.fromEntries(Ri.map(i=>[i.id,i]));function Ms(i){return i&&i in $d?$d[i]:Ri[0]}function ih(i,e){const t=Ri.filter(r=>r.ready);if(t.length===0)return Ri[0];const n=Math.max(0,t.findIndex(r=>r.id===i));return t[(n+e+t.length)%t.length]}const Mx=[{label:"Bondgård (3)",region:"Landsbygden i väster",bases:Ri.filter(i=>i.type==="bondgard")},{label:"Vanligt hus (3)",region:"Samhället i mitten",bases:Ri.filter(i=>i.type==="hus")},{label:"Hus i staden (3)",region:"Staden i nordost",bases:Ri.filter(i=>i.type==="stadshus")}],rh=10,bx=20,sh=30,Ex=31,Tx=40,ah=10,wx=15,oh=18;function gt(i){return Math.round(i*1e3)/1e3}function Ua(i){const e=[];let t=i;for(;t;)e.push(t),t=t.parent;for(let n=e.length-1;n>=0;n--)e[n].updateMatrix(),e[n].updateMatrixWorld(!0);return new qr().setFromObject(i)}function Sc(i){return{minX:gt(i.min.x),maxX:gt(i.max.x),minY:gt(i.min.y),maxY:gt(i.max.y),minZ:gt(i.min.z),maxZ:gt(i.max.z)}}function Xr(i,e,t=e){for(const n of i)n.traverse(r=>{if(r instanceof yt){const s=Array.isArray(r.material)?r.material[0]:r.material,o=!!(s&&s.transparent&&(!("alphaTest"in s)||s.alphaTest===0));r.renderOrder=o?t:e}else r instanceof La&&(r.renderOrder=t)})}function Lr(i){const e=Ua(i.seatMesh),t={x:gt((e.min.x+e.max.x)*.5),z:gt((e.min.z+e.max.z)*.5)},n=gt(e.max.y),r=Math.max(.25,e.max.x-e.min.x);let s,o=null;i.tableMesh?(o=Ua(i.tableMesh),s={x:gt((o.min.x+o.max.x)*.5),z:gt((o.min.z+o.max.z)*.5)}):i.tableCenter?s={x:gt(i.tableCenter.x),z:gt(i.tableCenter.z)}:s={x:gt(t.x+1),z:t.z};const l=i.seatFacing??"side",c=s.x<t.x,d=c?-1:1;let u=0;if(l==="side"){const p=i.tuckFraction??.22;let R=r*p;if(o){const C=c?o.max.x:o.min.x,E=Math.abs(C-t.x);R=Math.min(R,Math.max(0,E-.26))}u=gt(d*R)}const h=i.defaultHipOffset??.44,f=i.zBias??(l==="north"?-.04:.08),m={x:gt(t.x+u),y:gt(n-h),z:gt(t.z+f)},x=i.backMeshes??[],b=i.tableTopMeshes??[];Xr(x,l==="north"?Tx:rh),Xr(b,sh,Ex);const _=l==="north"?{x:t.x,z:gt(e.max.z+.16)}:{x:t.x,z:t.z};return{kind:"seat",id:i.id,tier:i.tier??0,seatFacing:l,seatCenter:t,seatTopY:n,tableCenter:s,facingFlipX:c,tuckOffsetX:u,anchorPos:m,standPos:_,faceTarget:{x:s.x,z:s.z},bounds:Sc(e),backMeshes:x,tableTopMeshes:b}}function Ki(i){const e=Ua(i.worktopMesh),t={x:gt((e.min.x+e.max.x)*.5),z:gt((e.min.z+e.max.z)*.5)},n=gt(e.max.y),r=i.standClearance??.62,s=i.lateralOffset??0;let o=t.x,l=t.z;switch(i.standSide){case"front":o=t.x+s,l=e.max.z+r;break;case"back":o=t.x+s,l=e.min.z-r;break;case"left":o=e.min.x-r,l=t.z+s;break;case"right":o=e.max.x+r,l=t.z+s;break}i.minStandZ!==void 0&&(l=Math.max(i.minStandZ,l)),i.maxStandZ!==void 0&&(l=Math.min(i.maxStandZ,l));const c={x:gt(o),z:gt(l)},d=t.x<c.x,u=i.activeRenderOrder??wx,h=i.backMeshes??[],f=i.frontMeshes??[];return Xr(h,ah),Xr(f,oh),{kind:"worktop",id:i.id,tier:i.tier??0,worktopCenter:t,worktopY:n,standSide:i.standSide,standPos:c,faceTarget:{x:t.x,z:t.z},facingFlipX:d,activeRenderOrder:u,bounds:Sc(e),backMeshes:h,frontMeshes:f}}class Ax{constructor(){Ue(this,"seats",new Map);Ue(this,"worktops",new Map);Ue(this,"seatCache",new Map);Ue(this,"worktopCache",new Map);Ue(this,"activeTierBySurface",new Map);Ue(this,"beds",new Map);Ue(this,"bedCache",new Map)}registerSeatSurface(e){const t=e.tier??0;let n=this.seats.get(e.id);n||(n=new Map,this.seats.set(e.id,n)),n.set(t,e),this.activeTierBySurface.has(e.id)||this.activeTierBySurface.set(e.id,t);const r=Lr(e);return this.seatCache.set(`${e.id}:${t}`,r),r}registerWorktopSurface(e){const t=e.tier??0;let n=this.worktops.get(e.id);n||(n=new Map,this.worktops.set(e.id,n)),n.set(t,e),this.activeTierBySurface.has(e.id)||this.activeTierBySurface.set(e.id,t);const r=Ki(e);return this.worktopCache.set(`${e.id}:${t}`,r),r}setActiveTierForIds(e,t){for(const n of e){this.activeTierBySurface.set(n,t);const r=this.resolveSeatOpts(n,t);r&&this.seatCache.set(`${n}:${r.tier??0}`,Lr(r));const s=this.resolveWorktopOpts(n,t);s&&this.worktopCache.set(`${n}:${s.tier??0}`,Ki(s))}}resolveSeatOpts(e,t){const n=this.seats.get(e);if(!n||n.size===0)return null;const r=t??this.activeTierBySurface.get(e)??0;if(n.has(r))return n.get(r);const s=[...n.keys()].sort((l,c)=>l-c);let o=s[0];for(const l of s)l<=r&&(o=l);return n.get(o)}resolveWorktopOpts(e,t){const n=this.worktops.get(e);if(!n||n.size===0)return null;const r=t??this.activeTierBySurface.get(e)??0;if(n.has(r))return n.get(r);const s=[...n.keys()].sort((l,c)=>l-c);let o=s[0];for(const l of s)l<=r&&(o=l);return n.get(o)}getSeat(e,t){const n=this.resolveSeatOpts(e,t);if(!n)return null;const r=`${e}:${n.tier??0}`;let s=this.seatCache.get(r);return s||(s=Lr(n),this.seatCache.set(r,s)),s}getWorktop(e,t){const n=this.resolveWorktopOpts(e,t);if(!n)return null;const r=`${e}:${n.tier??0}`;let s=this.worktopCache.get(r);return s||(s=Ki(n),this.worktopCache.set(r,s)),s}refreshAll(){var e;for(const t of this.seats.keys()){const n=this.resolveSeatOpts(t);n&&this.seatCache.set(`${t}:${n.tier??0}`,Lr(n))}for(const t of this.worktops.keys()){const n=this.resolveWorktopOpts(t);n&&this.worktopCache.set(`${t}:${n.tier??0}`,Ki(n))}for(const t of this.beds.keys())this.bedCache.delete(`${t}:${((e=this.getBed(t))==null?void 0:e.tier)??0}`)}registerBedSurface(e){const t=e.tier??0;let n=this.beds.get(e.id);n||(n=new Map,this.beds.set(e.id,n)),n.set(t,e),this.activeTierBySurface.has(e.id)||this.activeTierBySurface.set(e.id,t);const r=Yl(e);return this.bedCache.set(`${e.id}:${t}`,r),r}getBed(e,t){const n=this.beds.get(e);if(!n||n.size===0)return null;const r=t??this.activeTierBySurface.get(e)??0;let s=n.get(r);if(!s){const c=[...n.keys()].sort((u,h)=>u-h);let d=c[0];for(const u of c)u<=r&&(d=u);s=n.get(d)}const o=`${e}:${s.tier??0}`;let l=this.bedCache.get(o);return l||(l=Yl(s),this.bedCache.set(o,l)),l}getDebugSummary(){const e={};for(const t of this.seats.keys()){const n=this.getSeat(t);n&&(e[t]={kind:"seat",id:n.id,tier:n.tier,seatTopY:n.seatTopY,anchorPos:{...n.anchorPos},standPos:{...n.standPos},facingFlipX:n.facingFlipX,tuckOffsetX:n.tuckOffsetX,bounds:{...n.bounds},layerOrders:{back:rh,character:bx,front:sh}})}for(const t of this.worktops.keys()){const n=this.getWorktop(t);n&&(e[t]={kind:"worktop",id:n.id,tier:n.tier,worktopY:n.worktopY,anchorPos:{x:n.standPos.x,y:n.worktopY,z:n.standPos.z},standPos:{...n.standPos},facingFlipX:n.facingFlipX,standSide:n.standSide,bounds:{...n.bounds},layerOrders:{back:ah,character:n.activeRenderOrder,front:oh}})}for(const t of this.beds.keys()){const n=this.getBed(t);n&&(e[t]={kind:"bed",id:n.id,tier:n.tier,seatTopY:n.mattressTopY,anchorPos:{x:n.mattressCenter.x,y:n.mattressTopY,z:n.mattressCenter.z},standPos:{...n.standPos},facingFlipX:n.headSide==="right",bounds:{...n.bounds},layerOrders:{back:Zl,character:lh,front:ch}})}return e}}const Zl=10,lh=20,ch=30;function Yl(i){const e=Ua(i.mattressMesh),t={x:gt((e.min.x+e.max.x)*.5),z:gt((e.min.z+e.max.z)*.5)},n=e.max.x-e.min.x,r=i.headSide??"right",s=r==="right"?-1:1,o=i.standLateral??s*n*.35,l=i.standClearance??.42;return Xr(i.backMeshes??[],Zl),Xr([i.mattressMesh],Zl),{kind:"bed",id:i.id,tier:i.tier??0,mattressCenter:t,mattressTopY:gt(e.max.y),headSide:r,standPos:{x:gt(t.x+o),z:gt(e.max.z+l)},faceTarget:{...t},bounds:Sc(e),backMeshes:[i.mattressMesh,...i.backMeshes??[]],frontMeshes:i.frontMeshes??[]}}const ha=new WeakMap,ls=new Map,Po=new Map;function Rx(i,e){for(const t of i)t.traverse(n=>{if(!(n instanceof yt)&&!(n instanceof La))return;const r=(Array.isArray(n.material)?n.material:[n.material]).filter(o=>!!o&&o.side!==sn);if(r.length===0)return;const s=ha.has(n);if(e&&!s){ha.set(n,n.renderOrder),n.renderOrder=ch;for(const o of r){const l=ls.get(o)??0;l===0&&Po.set(o,o.depthTest),ls.set(o,l+1),o.depthTest=!1}}else if(!e&&s){n.renderOrder=ha.get(n),ha.delete(n);for(const o of r){const l=(ls.get(o)??1)-1;l<=0?(ls.delete(o),o.depthTest=Po.get(o)??!0,Po.delete(o)):ls.set(o,l)}}})}function Cx(i,e,t,n){var l;if(e.setSeatSandwichMode(t,lh),Rx(i.frontMeshes,t),(l=e.setShadowVisible)==null||l.call(e,!t),!t)return;const r=1.88,o=(.3125-.5)*r+.43*r;e.group.position.set(gt(i.mattressCenter.x+.06),gt(i.mattressTopY-o-.08),gt(i.mattressCenter.z+.34)),e.setFlipX(i.headSide==="right")}let Wn=null,ql=new Map,$l=new Map,Zi=[],Ea=[],yc=[];const vi=.22;function Ha(i,e){return i.x>=e.minX&&i.x<=e.maxX&&i.z>=e.minZ&&i.z<=e.maxZ}function Kl(i,e){return{x:Math.max(e.minX,Math.min(e.maxX,i.x)),z:Math.max(e.minZ,Math.min(e.maxZ,i.z))}}function dh(i,e){return Math.hypot(i.x-e.x,i.z-e.z)}function Px(i,e,t){let n=0,r=1;const s=e.x-i.x,o=e.z-i.z,l=[[-s,i.x-t.minX],[s,t.maxX-i.x],[-o,i.z-t.minZ],[o,t.maxZ-i.z]];for(const[c,d]of l)if(Math.abs(c)<1e-8){if(d<0)return!1}else{const u=d/c;if(c<0){if(u>r)return!1;u>n&&(n=u)}else{if(u<n)return!1;u<r&&(r=u)}}return n<=r}function fa(i,e,t){let n=[[i,e]];for(const r of t){const s=r.pos-r.width*.5-.08,o=r.pos+r.width*.5+.08,l=[];for(const[c,d]of n)o<=c||s>=d?l.push([c,d]):(s>c+.12&&l.push([c,s]),o<d-.12&&l.push([o,d]));n=l}return n}function Lx(i){if(Wn=i,ql=new Map,$l=new Map,Zi=[],Ea=[],yc=[],!i)return;for(const t of i.rooms){ql.set(t.id,t);const n=Math.min(.42,(t.bounds.maxX-t.bounds.minX)*.22),r=Math.min(.55,(t.bounds.maxZ-t.bounds.minZ)*.24),s=Math.min(.36,(t.bounds.maxZ-t.bounds.minZ)*.2);$l.set(t.id,{minX:t.bounds.minX+n,maxX:t.bounds.maxX-n,minZ:t.bounds.minZ+r,maxZ:t.bounds.maxZ-s});const o=t.doorways.filter(u=>u.wall==="N");for(const[u,h]of fa(t.bounds.minX,t.bounds.maxX,o))Zi.push({name:t.id+"-wall-N",rect:{minX:u,maxX:h,minZ:t.bounds.minZ-vi,maxZ:t.bounds.minZ+vi}});const l=t.doorways.filter(u=>u.wall==="S");for(const[u,h]of fa(t.bounds.minX,t.bounds.maxX,l))Zi.push({name:t.id+"-wall-S",rect:{minX:u,maxX:h,minZ:t.bounds.maxZ-vi,maxZ:t.bounds.maxZ+vi}});const c=t.doorways.filter(u=>u.wall==="W");for(const[u,h]of fa(t.bounds.minZ,t.bounds.maxZ,c))Zi.push({name:t.id+"-wall-W",rect:{minX:t.bounds.minX-vi,maxX:t.bounds.minX+vi,minZ:u,maxZ:h}});const d=t.doorways.filter(u=>u.wall==="E");for(const[u,h]of fa(t.bounds.minZ,t.bounds.maxZ,d))Zi.push({name:t.id+"-wall-E",rect:{minX:t.bounds.maxX-vi,maxX:t.bounds.maxX+vi,minZ:u,maxZ:h}})}const e=new Set;for(const t of i.rooms)for(const n of t.doorways){let r,s,o;const c=n.isExterior?1.15:.55;if(n.wall==="N"?(r={x:n.pos,z:t.bounds.minZ},s={x:n.pos,z:t.bounds.minZ+.55},o={x:n.pos,z:t.bounds.minZ-c}):n.wall==="S"?(r={x:n.pos,z:t.bounds.maxZ},s={x:n.pos,z:t.bounds.maxZ-.55},o={x:n.pos,z:t.bounds.maxZ+c}):n.wall==="W"?(r={x:t.bounds.minX,z:n.pos},s={x:t.bounds.minX+.55,z:n.pos},o={x:t.bounds.minX-c,z:n.pos}):(r={x:t.bounds.maxX,z:n.pos},s={x:t.bounds.maxX-.55,z:n.pos},o={x:t.bounds.maxX+c,z:n.pos}),n.isExterior)Ea.push({roomA:t.id,roomB:"yard",pointA:s,mid:r,pointB:o});else{const d=Mc(o);if(d&&d!==t.id){const u=[t.id,d].sort().join("|")+"@"+Math.round(r.x*10)+","+Math.round(r.z*10);e.has(u)||(e.add(u),Ea.push({roomA:t.id,roomB:d,pointA:s,mid:r,pointB:o}))}}}}function Dx(i){yc=i}function Mc(i){if(!Wn)return null;for(const e of Wn.rooms)if(Ha(i,e.bounds))return e.id;return null}function Ga(i){const e=Mc(i);if(e){const t=ql.get(e);if(t)return t.zone}return"yard"}function Kd(i){for(const e of Zi)if(Ha(i,e.rect))return e.name;return null}function bs(i,e=!1){let t=i.x,n=i.z;for(const r of Zi){const s=r.rect;if(t>=s.minX&&t<=s.maxX&&n>=s.minZ&&n<=s.maxZ){const o=Math.abs(t-s.minX),l=Math.abs(s.maxX-t),c=Math.abs(n-s.minZ),d=Math.abs(s.maxZ-n),u=Math.min(o,l,c,d);u===d?n=s.maxZ+.05:u===c?n=s.minZ-.05:u===o?t=s.minX-.05:t=s.maxX+.05}}for(const r of yc)if(t>=r.minX&&t<=r.maxX&&n>=r.minZ&&n<=r.maxZ){const s=Math.abs(t-r.minX),o=Math.abs(r.maxX-t),l=Math.abs(n-r.minZ),c=Math.abs(r.maxZ-n),d=Math.min(s,o,l,c);d===c?n=r.maxZ+.05:d===l?n=r.minZ-.05:d===s?t=r.minX-.05:t=r.maxX+.05}return{x:t,z:n}}function jd(i,e,t){for(const n of t)if(Px(i,e,n))return!0;return!1}function Lo(i,e){if(!Wn)return[e];const t=Wn.houseFootprints;if(!jd(i,e,t))return[e];const n=[],r=.95;for(const f of t){const m=[{x:f.minX-r,z:f.minZ-r},{x:f.maxX+r,z:f.minZ-r},{x:f.minX-r,z:f.maxZ+r},{x:f.maxX+r,z:f.maxZ+r}];for(const x of m)t.some(b=>Ha(x,b))||n.push(Kl(x,Wn.yardBounds))}const s=[i,...n,e],o=s.length,l=new Array(o).fill(1/0),c=new Array(o).fill(-1),d=new Array(o).fill(!1);l[0]=0;for(let f=0;f<o;f++){let m=-1;for(let x=0;x<o;x++)!d[x]&&(m===-1||l[x]<l[m])&&(m=x);if(m===-1||l[m]===1/0)break;d[m]=!0;for(let x=0;x<o;x++){if(d[x]||m===x||jd(s[m],s[x],t))continue;const b=l[m]+dh(s[m],s[x]);b<l[x]&&(l[x]=b,c[x]=m)}}if(c[o-1]===-1)return[e];const u=[];let h=o-1;for(;h!==0&&h!==-1;)u.push(s[h]),h=c[h];return u.reverse(),u}function Jd(i){if(!Wn)return{point:i,nodeId:"yard"};const e=Mc(i);if(e){const n=$l.get(e);return{point:bs(Kl(i,n)),nodeId:e}}let t=Kl(i,Wn.yardBounds);for(const n of Wn.houseFootprints)if(Ha(t,n)){const r=Math.abs(t.x-n.minX),s=Math.abs(n.maxX-t.x),o=Math.abs(t.z-n.minZ),l=Math.abs(n.maxZ-t.z),c=Math.min(r,s,o,l);c===r?t.x=n.minX-.35:c===s?t.x=n.maxX+.35:c===o?t.z=n.minZ-.35:t.z=n.maxZ+.35}return{point:bs(t),nodeId:"yard"}}function Ix(i,e,t=!1){if(!Wn)return[e];const n=Jd(i),r=Jd(e);if(n.nodeId===r.nodeId)return n.nodeId==="yard"?Lo(n.point,r.point):[r.point];const s=[{node:n.nodeId,steps:[]}],o=new Set([n.nodeId]);let l=null;for(;s.length>0;){const f=s.shift();if(f.node===r.nodeId){l=f.steps;break}for(const m of Ea){let x=null,b=!0;m.roomA===f.node?(x=m.roomB,b=!0):m.roomB===f.node&&(x=m.roomA,b=!1),x&&!o.has(x)&&(o.add(x),s.push({node:x,steps:[...f.steps,{portal:m,forward:b}]}))}}if(!l)return[r.point];const c=[];let d=n.point,u=n.nodeId;for(const f of l){const m=f.forward?f.portal.pointA:f.portal.pointB,x=f.forward?f.portal.pointB:f.portal.pointA;u==="yard"?c.push(...Lo(d,m)):c.push(m),c.push(f.portal.mid),c.push(x),d=x,u=f.forward?f.portal.roomB:f.portal.roomA}r.nodeId==="yard"?c.push(...Lo(d,r.point)):c.push(r.point);const h=[];for(const f of c){const m=h[h.length-1];(!m||dh(m,f)>.08)&&h.push(f)}return h.length>0?h:[r.point]}const bi=Ix,jl=new Vu({color:3876632,transparent:!0,opacity:.24});function be(i,e=16777215,t=.9,n=.04){return new Gl({map:i??void 0,color:e,roughness:t,metalness:n})}function J(i,e,t,n,r=0,s=0,o=0,l=!0,c=!0,d=!0){const u=new ar(i,e,t),h=new yt(u,n);return h.position.set(r,s,o),h.castShadow=c,h.receiveShadow=d,l&&h.add(new Wu(new Sp(u),jl)),h}function St(i,e,t,n,r,s=0,o=0,l=0,c=!0){const d=new yt(new Ba(i,e,t,n),r);return d.position.set(s,o,l),d.castShadow=c,d.receiveShadow=!0,d}function Do(i){const e=new Set;for(i.traverse(t=>{if(t instanceof yt||t instanceof Wu){t.geometry&&t.geometry.dispose();const n=t.material;Array.isArray(n)?n.forEach(r=>{r!==jl&&e.add(r)}):n&&n!==jl&&e.add(n)}}),e.forEach(t=>t.dispose());i.children.length>0;)i.remove(i.children[0])}function Qd(i,e,t){let n=[[i,e]];for(const r of t){const s=r.pos-r.width*.5,o=r.pos+r.width*.5,l=[];for(const[c,d]of n)o<=c||s>=d?l.push([c,d]):(s>c+.06&&l.push([c,s]),o<d-.06&&l.push([o,d]));n=l}return n}function eu(i,e,t){const n=new Pt;n.position.set(i,0,e),n.rotation.y=t;const r=be(null,15920352,.9),s=be(null,3877924,.92),o=be(null,14196630,.85);for(const[l,c]of[[-.45,-.2],[.45,-.2],[-.45,.2],[.45,.2]])n.add(J(.13,.55,.13,r,l,.275,c,!1));return n.add(J(1.25,.62,.58,r,0,.78,0,!0)),n.add(J(.45,.44,.6,s,-.18,.84,0,!1)),n.add(J(.32,.36,.6,s,.35,.82,0,!1)),n.add(J(.38,.36,.36,s,.78,.92,0,!0)),n.add(J(.14,.2,.3,o,.98,.84,0,!1)),n.add(J(.06,.14,.06,r,.74,1.15,-.14,!1)),n.add(J(.06,.14,.06,r,.74,1.15,.14,!1)),n}function Ux(i,e,t){const n=new Pt;n.position.set(i,0,e),n.rotation.y=t;const r=be(null,8013352,.88),s=be(null,2890514,.92),o=be(null,2366744,.95);for(const[c,d]of[[-.48,-.18],[.48,-.18],[-.48,.18],[.48,.18]])n.add(J(.12,.72,.12,r,c,.36,d,!1)),n.add(J(.13,.1,.13,o,c,.05,d,!1));n.add(J(1.32,.56,.52,r,0,.92,0,!0));const l=J(.28,.65,.26,r,.66,1.28,0,!0);return l.rotation.z=-.35,n.add(l),n.add(J(.42,.24,.24,r,.92,1.48,0,!0)),n.add(J(.1,.45,.1,s,.56,1.32,0,!1)),n.add(J(.12,.55,.12,s,-.72,.82,0,!1)),n}function Rr(i,e,t,n){const r=new Pt;r.position.set(i,0,e),r.rotation.y=t;const s=be(null,n,.9),o=be(null,13120038,.85),l=be(null,15247416,.85);return r.add(J(.3,.22,.2,s,0,.22,0,!1)),r.add(J(.14,.14,.14,s,.16,.34,0,!1)),r.add(J(.08,.07,.06,o,.16,.43,0,!1)),r.add(J(.08,.05,.06,l,.25,.33,0,!1)),r}function kx(i,e,t,n,r=1,s){const o=new Pt;if(o.position.set(e,0,t),o.scale.setScalar(r),n==="spruce"){o.add(St(.14,.22,1.8,7,be(i.darkWood,6045224),0,.9,0));const l=be(i.spruceFoliage,4943433,.94);for(let c=0;c<3;c++){const d=new yt(new pc(1.45-c*.32,1.85-c*.2,8),l);d.position.y=1.9+c*1.1,d.castShadow=!0,d.receiveShadow=!0,o.add(d),s.push({mesh:d,kind:"spruce"})}}else{o.add(St(.11,.16,2.5,7,be(i.birchBark,15920610),0,1.25,0));const l=be(i.birchFoliage,8299094,.92);for(const[c,d,u,h]of[[0,3,0,1.25],[-.65,2.55,.35,.85],[.6,2.6,-.25,.9]]){const f=new yt(new Cs(h,1),l);f.position.set(c,d,u),f.castShadow=!0,f.receiveShadow=!0,o.add(f),s.push({mesh:f,kind:"birch"})}}return o}function Io(i,e,t=1.6){const n=new Pt,r=1.05,s=1.8,o=(l,c,d,u,h=!1)=>{const f=Math.hypot(d-l,u-c),m=Math.max(2,Math.round(f/s));for(let _=0;_<=m;_++){const p=_/m,R=l+(d-l)*p,C=c+(u-c)*p;h&&Math.abs(p-.5)*f<t*.5||n.add(J(.11,r,.11,e,R,r*.5,C,!1))}const x=Math.atan2(u-c,d-l),b=(_,p)=>{const R=l+(d-l)*((_+p)*.5),C=c+(u-c)*((_+p)*.5),E=f*(p-_);if(!(E<.2))for(const H of[.42,.82]){const k=J(E,.08,.06,e,R,H,C,!1);k.rotation.y=-x,n.add(k)}};if(h&&f>t+.5){const _=t*.5/f;b(0,.5-_),b(.5+_,1)}else b(0,1)};return o(i.minX,i.minZ,i.maxX,i.minZ,!1),o(i.minX,i.maxZ,i.maxX,i.maxZ,!0),o(i.minX,i.minZ,i.minX,i.maxZ,!1),o(i.maxX,i.minZ,i.maxX,i.maxZ,!1),n}function tu(i,e,t,n,r,s){const o=new Pt;o.position.set(e,0,t);const l=be(i.darkWood,7293744,.92),c=be(i.roofShingle,4996918,.94),d=be(null,14201430,.95);o.add(J(n,s,.14,l,0,s*.5,-r*.5,!0)),o.add(J(.14,s,r,l,-n*.5,s*.5,0,!0)),o.add(J(.14,s,r,l,n*.5,s*.5,0,!0)),o.add(J(.16,s*1.05,.16,l,-n*.5+.08,s*.52,r*.5-.08,!1)),o.add(J(.16,s*1.05,.16,l,n*.5-.08,s*.52,r*.5-.08,!1));const u=J(n+.45,.14,r+.55,c,0,s+.12,.05,!0);return u.rotation.x=-.16,o.add(u),o.add(J(n*.6,.42,.55,d,0,.21,-r*.18,!1)),o}function Fx(i,e,t="farm_1_courtyard",n,r){const s=Ls(t),o=Ms(t),l=new Pt;l.name="BlueprintWorld_"+s.id,Lx(s);const c=[],d=[],u=[],h=new Map,f=new Map,m=new Ax,x=new Map,b=new Map,_=new Map,p={},R=new Set,C=[],E=[],H=[];let k=null,F=null,w=null,v=[],M=0;const N={...Fr(2),...n??{}},q=new Map;for(const D of s.rooms)if(D.kind==="flex"){const L=r==null?void 0:r[D.id];q.set(D.id,{role:(L==null?void 0:L.role)??D.defaultRole,tier:(L==null?void 0:L.tier)??2})}const $=be(i.summerTerrain,16777215,.96),se=be(i.faluRed,s.wallColor,.9),oe=be(i.cleanPlaster,s.trimColor,.85),ae=be(i.kitchenWallpaper,15391942,.9),he=be(i.roofShingle,s.roofColor,.92),ne=be(i.stoneFoundation,10196104,.94),pe=be(i.woodFurniture,12094298,.88),ge=be(i.darkWood,7031342,.9),we=be(i.castIron,3750976,.65,.35),je=be(null,12098676,.96),ct=be(null,9334602,.96),le=be(null,6045222,.98),ve=be(null,6196282,.92),Ce=new Gl({color:15755288,roughness:.55,metalness:.1,emissive:3674624,emissiveIntensity:.35}),Se=new yt(new ci(52,44),$);if(Se.rotation.x=-Math.PI/2,Se.position.y=0,Se.receiveShadow=!0,Se.name="ground-plane",l.add(Se),c.push(Se),s.outdoor.courtyardRect){const D=s.outdoor.courtyardRect,L=D.maxX-D.minX,z=D.maxZ-D.minZ,X=s.groundStyle==="hillside"?.14:.02,I=J(L,.04,z,je,(D.minX+D.maxX)*.5,X,(D.minZ+D.maxZ)*.5,!1,!1,!0);l.add(I),c.push(I)}for(const D of s.outdoor.dirtLanes??[]){const L=D.maxX-D.minX,z=D.maxZ-D.minZ,X=J(L,.03,z,ct,(D.minX+D.maxX)*.5,.015,(D.minZ+D.maxZ)*.5,!1,!1,!0);l.add(X),c.push(X)}if(s.groundStyle==="hillside"){const D=J(24,.18,15.5,be(i.summerTerrain,14209716,.96),-.5,.09,-4,!1,!1,!0);l.add(D),c.push(D)}if(s.outdoor.stoneTerraces){const D=be(i.mossyStone,9407101,.95);for(const L of s.outdoor.stoneTerraces){const z=Math.hypot(L.x2-L.x1,L.z2-L.z1),X=Math.atan2(L.z2-L.z1,L.x2-L.x1),I=J(z,L.height,.55,D,(L.x1+L.x2)*.5,L.height*.5,(L.z1+L.z2)*.5,!0);I.rotation.y=-X,l.add(I)}}if(s.outdoor.streamCreek){const D=s.outdoor.streamCreek,L=D.xMax-D.xMin,z=D.zMax-D.zMin,X=(D.xMin+D.xMax)*.5,I=(D.zMin+D.zMax)*.5;l.add(J(L+1,.06,z,be(i.mossyStone,6056024,.95),X,.01,I,!1,!1,!0));const ue=new Gl({color:3900584,roughness:.22,metalness:.18,emissive:1060932,emissiveIntensity:.3});k=new yt(new ci(L,z),ue),k.rotation.x=-Math.PI/2,k.position.set(X,.06,I),l.add(k);for(let U=0;U<14;U++){const re=D.zMin+1.5+U*2,V=D.xMax-.15+(U%3-1)*.22,Q=new yt(new Cs(.28+U%3*.08,0),be(i.mossyStone,8882562));Q.position.set(V,.12,re),Q.scale.set(1.2,.55,1),l.add(Q)}}for(const D of s.outdoor.trees)l.add(kx(i,D.x,D.z,D.kind,D.scale??1,C));const ie=s.floorY,st=s.wallHeight,ze=.22;for(const D of s.houseFootprints){const L=D.maxX-D.minX+.35,z=D.maxZ-D.minZ+.35;l.add(J(L,ie,z,ne,(D.minX+D.maxX)*.5,ie*.5,(D.minZ+D.maxZ)*.5,!0))}const Lt=(D,L)=>{const z=D.bounds,X=(z.minX+z.maxX)*.5,I=(z.minZ+z.maxZ)*.5,ue=L==="N"?{x:X,z:z.minZ-.35}:L==="S"?{x:X,z:z.maxZ+.35}:L==="W"?{x:z.minX-.35,z:I}:{x:z.maxX+.35,z:I};return s.rooms.some(U=>U.id!==D.id&&ue.x>=U.bounds.minX&&ue.x<=U.bounds.maxX&&ue.z>=U.bounds.minZ&&ue.z<=U.bounds.maxZ)},Tt={wood:be(i.pineFloor,15258804,.88),checkered:be(i.pineFloor,14206630,.85),tile:be(i.stoneFoundation,13225928,.82),barn_plank:be(i.dustyFloor,12097128,.94)},nt=new Set;for(const D of s.rooms){const L=D.bounds,z=L.maxX-L.minX,X=L.maxZ-L.minZ,I=(L.minX+L.maxX)*.5,ue=(L.minZ+L.maxZ)*.5,U=J(z,.06,X,Tt[D.floorStyle],I,ie,ue,!1,!1,!0);if(U.name="floor-"+D.id,l.add(U),c.push(U),D.floorStyle==="checkered"){const V=J(z*.55,.015,X*.42,be(i.ragRug,16777215,.95),I,ie+.036,ue+.25,!1,!1,!0);l.add(V)}const re=V=>{const Q=Lt(D,V);if(Q&&(V==="S"||V==="E"))return;const de=V==="N"?L.minZ:V==="S"?L.maxZ:V==="W"?L.minX:L.maxX,_e=V+"_"+Math.round(de*10)+"_"+D.id;if(nt.has(_e))return;nt.add(_e);const Pe=D.doorways.filter(pt=>pt.wall===V),ye=!Q&&V==="S",Te=ye?.65:Q?2.1:st,He=Q?ae:se;if(V==="N"||V==="S"){const pt=V==="N"?L.minZ:L.maxZ,Ut=Qd(L.minX,L.maxX,Pe);for(const[it,wt]of Ut){const Rt=wt-it;Rt<.08||(l.add(J(Rt,Te,ze,He,(it+wt)*.5,ie+Te*.5,pt,!0)),ye&&l.add(J(Rt,.07,ze+.05,oe,(it+wt)*.5,ie+Te+.03,pt,!1)))}for(const it of Pe)it.isExterior&&V==="S"&&(l.add(J(it.width+.4,ie*.55,.55,ge,it.pos,ie*.28,pt+.32,!0)),l.add(J(it.width+.5,ie*.28,.38,ge,it.pos,ie*.14,pt+.72,!0)))}else{const pt=V==="W"?L.minX:L.maxX,Ut=Qd(L.minZ,L.maxZ,Pe);for(const[it,wt]of Ut){const Rt=wt-it;Rt<.08||l.add(J(ze,Te,Rt,He,pt,ie+Te*.5,(it+wt)*.5,!0))}}};re("N"),re("S"),re("W"),re("E")}for(const D of s.houseFootprints){const L=D.maxX-D.minX;for(const[X,I,ue]of[[D.minX,D.minZ,st],[D.maxX,D.minZ,st],[D.minX,D.maxZ,.75],[D.maxX,D.maxZ,.75]])l.add(J(.18,ue,.18,oe,X,ie+ue*.5,I,!1));const z=J(L+.7,.16,1.45,he,(D.minX+D.maxX)*.5,ie+st+.32,D.minZ-.15,!0);z.rotation.x=-.35,l.add(z),E.push(z)}const B=new Map;for(const D of In){const L=new Pt;L.name="bldg-"+D.key,l.add(L),B.set(D.key,L)}const Yt=s.rooms.find(D=>D.id==="kitchen"),ot=s.rooms.find(D=>D.id==="washroom"),at=s.rooms.find(D=>D.id==="hallway"),Ie=s.rooms.find(D=>D.id==="barn_wing");function dt(D){const L=B.get(D);if(!L)return;Do(L);const z=N[D];if(D==="kitchen"){const X=Yt.bounds,I=(X.minX+X.maxX)*.5,ue=(X.minZ+X.maxZ)*.5,U=N.generator>=1,re=X.minX+1.05,V=X.minZ+.58,Q=J(1.1,.88,.72,we,re,ie+.44,V,!0);L.add(Q),L.add(St(.11,.12,2,8,we,re-.25,ie+1.85,V-.18)),z>=1&&(z===1||U)&&(L.add(J(.75,.04,.45,new It({color:z===2?16750648:15229984}),re,ie+.9,V,!1,!1,!1)),L.add(St(.18,.16,.22,10,be(i.castIron,2895667),re+.1,ie+1.01,V)));const de=X.minX+2.55,_e=X.minZ+.55,Pe=J(1.45,.84,.68,pe,de,ie+.42,_e,!0);L.add(Pe),z>=1&&L.add(J(.55,.05,.38,be(null,14267260),de,ie+.87,_e,!1)),z>=2&&L.add(J(1.4,.85,.36,be(i.allmogeCupboard,16777215),de,ie+1.9,X.minZ+.28,!0));const ye=I+.25,Te=ue+.55,He=J(1.55,.1,.92,pe,ye,ie+.72,Te,!0);L.add(He);for(const[it,wt]of[[-.65,-.35],[.65,-.35],[-.65,.35],[.65,.35]])L.add(J(.09,.72,.09,ge,ye+it,ie+.36,Te+wt,!1));w=new Pt,w.add(St(.22,.18,.18,10,be(null,12081202),ye,ie+.86,Te)),w.add(St(.14,.12,.05,10,be(null,15919058),ye-.42,ie+.8,Te+.1)),w.add(St(.14,.12,.05,10,be(null,15919058),ye+.42,ie+.8,Te-.08)),w.visible=!1,L.add(w);const pt=[{id:"kitchen_chair_left",ox:-1.05,side:"L"},{id:"kitchen_chair_right",ox:1.05,side:"R"}];for(const it of pt){const wt=J(.42,.07,.42,pe,ye+it.ox,ie+.44,Te,!0),Rt=J(.07,.52,.42,ge,ye+it.ox+(it.side==="L"?-.18:.18),ie+.7,Te,!0);L.add(wt,Rt),L.add(J(.06,.44,.06,ge,ye+it.ox-.16,ie+.22,Te-.16,!1)),L.add(J(.06,.44,.06,ge,ye+it.ox+.16,ie+.22,Te-.16,!1)),L.add(J(.06,.44,.06,ge,ye+it.ox-.16,ie+.22,Te+.16,!1)),L.add(J(.06,.44,.06,ge,ye+it.ox+.16,ie+.22,Te+.16,!1)),L.updateMatrixWorld(!0),x.set(it.id,Lr({id:it.id,tier:z,seatMesh:wt,backMeshes:[Rt],tableTopMeshes:[He,w],tableMesh:He,seatFacing:"side"}))}v=[];for(let it=0;it<2;it++){const wt=new Pt,Rt=it===0?-.35:.35,On=J(.42,.07,.42,pe,ye+Rt,ie+.44,Te+.72,!0),Ii=J(.42,.5,.07,ge,ye+Rt,ie+.7,Te+.9,!0);wt.add(On,Ii),wt.visible=it<M,L.add(wt),v.push(wt)}L.updateMatrixWorld(!0),b.set("stove",Ki({id:"stove",tier:z,worktopMesh:Q,standSide:"front",standClearance:.58})),b.set("counter",Ki({id:"counter",tier:z,worktopMesh:Pe,standSide:"front",standClearance:.58}));const Ut=at.bounds;L.add(J(1.05,.56,.55,be(i.hallChestBlue,16777215),Ut.minX+.8,ie+.28,Ut.minZ+.48,!0))}if(D==="wash_sauna"){const X=ot.bounds,I=(X.minX+X.maxX)*.5,ue=(X.minZ+X.maxZ)*.5;z===0?L.add(St(.22,.18,.32,10,pe,I,ie+.16,ue)):z===1?(L.add(J(.85,.52,.52,pe,I,ie+.26,X.minZ+.45,!0)),L.add(St(.24,.2,.18,12,be(null,14213348),I,ie+.58,X.minZ+.45))):(L.add(J(1.45,.56,.72,be(null,15394524,.45),I,ie+.28,X.minZ+.58,!0)),L.add(J(1.25,.1,.52,be(null,7252162,.3),I,ie+.52,X.minZ+.58,!1)));const U=s.outdoor.sauna,re=new Pt;if(re.position.set(U.x,0,U.z),re.rotation.y=U.rotY??0,z===0)re.add(J(2,.06,1.8,ct,0,.03,0,!1));else if(z===1)re.add(J(1.6,.08,1.4,pe,0,.04,0,!0)),re.add(J(1.2,.45,.42,pe,0,.26,-.25,!0)),re.add(St(.24,.2,.35,10,be(null,4945046),-.35,.65,-.25));else{re.add(J(2.6,1.95,2.2,ge,0,.98,0,!0));const V=J(3,.16,2.6,he,0,2.15,0,!0);V.rotation.x=.18,re.add(V),E.push(V),re.add(J(.68,1.35,.08,pe,0,.68,1.12,!0)),re.add(J(.45,1.2,.45,ne,.78,2.45,-.45,!0)),re.add(J(.48,.42,.06,new It({color:16761963}),-.78,1.15,1.12,!1))}L.add(re)}if(D==="barn_workshop"){const X=Ie.bounds,I=(X.minX+X.maxX)*.5,ue=(X.minZ+X.maxZ)*.5,U=be(null,14201430,.95);if(L.add(J(.95,.55,.62,U,X.maxX-.72,ie+.28,X.minZ+.65,!0)),z>=1){const re=J(.75,.85,1.85,be(i.workbenchTop,16777215),X.maxX-.65,ie+.42,ue+.2,!0);L.add(re),L.add(J(.12,.85,1.65,ge,X.maxX-.22,ie+1.45,ue+.2,!0)),L.updateMatrixWorld(!0),b.set("workbench",Ki({id:"workbench",tier:z,worktopMesh:re,standSide:"left",standClearance:.62}))}if(z>=2){L.add(J(.55,.52,.42,we,I-.55,ie+.26,X.minZ+.72,!0));const re=X.minX+.72,V=X.maxZ-.85;L.add(J(1.18,.82,.72,be(null,15659765,.35),re,ie+.41,V,!0));const Q=N.generator>=1?3729663:5592405;L.add(J(.12,.06,.04,new It({color:Q}),re+.35,ie+.72,V+.38,!1))}}if(D==="crop_field"){const X=s.outdoor.cropField,I=X.bounds,ue=I.maxX-I.minX,U=I.maxZ-I.minZ,re=(I.minX+I.maxX)*.5,V=(I.minZ+I.maxZ)*.5;for(const[Q,de]of[[I.minX,I.minZ],[I.maxX,I.minZ],[I.minX,I.maxZ],[I.maxX,I.maxZ]])L.add(J(.1,.65,.1,ge,Q,.32,de,!1));if(z>=1){const Q=z===1?.55:1;L.add(J(ue*Q,.06,U*Q,le,re,.03,V,!1,!1,!0));const de=z===1?Math.max(3,Math.floor(X.rows*.5)):X.rows,_e=X.rowAxis==="x";for(let Pe=0;Pe<de;Pe++){const ye=(Pe+.5)/de-.5;if(_e){const Te=V+ye*U*Q*.88;L.add(J(ue*Q*.9,.14,.36,le,re,.09,Te,!1)),L.add(J(ue*Q*.86,z===2?.24:.12,.22,ve,re,.2,Te,!1))}else{const Te=re+ye*ue*Q*.88;L.add(J(.36,.14,U*Q*.9,le,Te,.09,V,!1)),L.add(J(.22,z===2?.24:.12,U*Q*.86,ve,Te,.2,V,!1))}}if(z===2&&X.irrigated){const Pe=be(null,3900584,.3);L.add(J(.24,.05,U*.95,Pe,I.minX+.15,.04,V,!1)),L.add(J(ue*.92,.05,.22,Pe,re,.04,V,!1))}}}if(D==="cow_pasture"){const I=s.outdoor.cowPasture.bounds,ue=(I.minX+I.maxX)*.5,U=(I.minZ+I.maxZ)*.5;if(z===0)for(const[re,V]of[[I.minX,I.minZ],[I.maxX,I.minZ],[I.minX,I.maxZ],[I.maxX,I.maxZ]])L.add(J(.12,.75,.12,ge,re,.38,V,!1));else L.add(Io(I,ge)),L.add(eu(ue-1.1,U+.6,.4)),z===2&&(L.add(tu(i,ue+.6,I.minZ+1.55,3.6,2.2,1.9)),L.add(eu(ue+1.4,U+1.1,-.8)))}if(D==="horse_paddock"){const I=s.outdoor.horsePaddock.bounds,ue=(I.minX+I.maxX)*.5,U=(I.minZ+I.maxZ)*.5;if(z===0)for(const[re,V]of[[I.minX,I.minZ],[I.maxX,I.minZ],[I.minX,I.maxZ],[I.maxX,I.maxZ]])L.add(J(.12,.75,.12,ge,re,.38,V,!1));else L.add(Io(I,pe)),L.add(tu(i,ue-1.2,I.minZ+1.35,3,2,1.95)),L.add(Ux(ue+.9,U+.45,-.55)),L.add(J(1.1,.42,.52,ge,ue+2.4,.21,U-.5,!0)),L.add(J(.95,.08,.38,be(null,4951208,.25),ue+2.4,.4,U-.5,!1))}if(D==="chicken_coop"){const X=s.outdoor.chickenCoop,I=new Pt;if(I.position.set(X.x,0,X.z),I.rotation.y=X.rotY??0,z===0)I.add(J(1.8,.05,1.6,ct,0,.025,0,!1));else if(z===1)I.add(J(1.2,.95,1,pe,0,.48,0,!0)),I.add(Rr(-.8,.65,.5,15259832)),I.add(Rr(.7,.55,-.7,12085298));else{I.add(J(1.75,1.35,1.35,se,-.5,.68,-.35,!0));const ue=J(2,.14,1.65,he,-.5,1.48,-.35,!0);ue.rotation.x=.2,I.add(ue),E.push(ue),I.add(Io({minX:-1.5,maxX:1.8,minZ:-1.2,maxZ:1.4},pe,.8)),I.add(Rr(.6,.4,.3,15918280)),I.add(Rr(1.1,-.2,-1.2,12084272)),I.add(Rr(.2,.85,1.6,3877924)),I.add(Rr(-.6,.95,-.4,15258792))}L.add(I)}if(D==="well_water"){const X=s.outdoor.well;if(z===0)L.add(St(.22,.18,.35,10,pe,X.x,.18,X.z));else if(z===1){const I=be(null,3040394,.65);L.add(St(.38,.36,.88,12,I,X.x-.42,.44,X.z)),L.add(St(.38,.36,.88,12,I,X.x+.42,.44,X.z))}else L.add(St(.82,.88,.72,14,be(i.mossyStone,9604741),X.x,.36,X.z)),L.add(St(.62,.62,.08,14,be(null,3040384,.25),X.x,.68,X.z)),L.add(St(.1,.13,.95,8,we,X.x+.18,1.12,X.z)),L.add(J(.55,.08,.08,we,X.x+.42,1.38,X.z,!1)),L.add(St(.2,.16,.32,10,pe,X.x-.55,.16,X.z+.65));if(s.outdoor.streamCreek){const I=s.outdoor.streamCreek.deckPos,ue=z>=2?2.6:1.8,U=z>=2?2.2:1.6;L.add(J(ue,.14,U,pe,I.x-.8,.24,I.z,!0));for(const[re,V]of[[-1.9,-.9],[-1.9,.9],[.2,-.9],[.2,.9]])L.add(St(.08,.09,.6,6,ge,I.x+re,.15,I.z+V));z>=2&&(L.add(J(.14,1.65,.14,ge,I.x-1.5,1.05,I.z-.75,!1)),L.add(J(.14,1.65,.14,ge,I.x-1.5,1.05,I.z+.75,!1)),L.add(J(.16,.16,1.75,ge,I.x-1.5,1.82,I.z,!1)),L.add(St(.22,.18,.34,10,pe,I.x-1.4,.48,I.z)))}}if(D==="outdoor_stove"){const X=s.outdoor.outdoorStove,I=new Pt;I.position.set(X.x,0,X.z),I.rotation.y=X.rotY??0,z===0?I.add(St(.65,.72,.14,10,ne,0,.07,0)):z===1?(I.add(St(.75,.82,.22,12,ne,0,.11,0)),I.add(St(.45,.45,.08,10,new It({color:16739876}),0,.22,0)),I.add(St(.24,.2,.26,10,we,0,.52,0))):(I.add(J(1.55,.16,1.35,ne,0,.08,0,!0)),I.add(J(1.05,.88,.88,we,-.1,.6,0,!0)),I.add(St(.11,.13,1.95,10,we,-.2,1.95,-.15)),I.add(J(.32,.24,.06,new It({color:16742440}),-.1,.52,.46,!1)),I.add(St(.22,.19,.24,10,be(null,9386534),.05,1.16,.05)),I.add(J(.45,.45,.65,ge,.65,.36,0,!0))),L.add(I)}if(D==="root_cellar"){const X=s.outdoor.rootCellar,I=new Pt;if(I.position.set(X.x,0,X.z),I.rotation.y=X.rotY??0,z===0)I.add(J(1.6,.05,1.4,ct,0,.025,0,!1));else if(z===1){I.add(J(.12,1.4,.12,pe,-.8,.7,0,!1)),I.add(J(.12,1.4,.12,pe,.8,.7,0,!1)),I.add(J(1.8,.1,.1,pe,0,1.32,0,!1));for(const ue of[-.45,0,.45])I.add(J(.18,.36,.1,be(null,9190440),ue,1.05,0,!1))}else{const ue=new yt(new za(1.55,12,8,0,Math.PI*2,0,Math.PI*.5),be(i.summerTerrain,7308360,.96));ue.scale.set(1.25,.82,1.05),ue.castShadow=!0,ue.receiveShadow=!0,I.add(ue),I.add(J(1.15,1.15,.32,ge,0,.58,1.25,!0)),I.add(J(.82,.95,.12,pe,0,.5,1.4,!0))}L.add(I)}if(D==="latrine"){const X=s.outdoor.latrine,I=new Pt;if(I.position.set(X.x,0,X.z),I.rotation.y=X.rotY??0,z===0)I.add(J(1,.04,1,ct,0,.02,0,!1));else if(z===1)I.add(J(.95,1.2,.08,pe,0,.6,-.45,!0)),I.add(St(.22,.19,.38,10,be(null,6844536),0,.19,0));else{I.add(J(1.15,1.95,1.15,ge,0,.98,0,!0));const ue=J(1.38,.12,1.42,he,0,2.04,0,!0);ue.rotation.x=.22,I.add(ue),E.push(ue),I.add(J(.75,1.62,.06,pe,0,.84,.58,!0)),I.add(J(.18,.18,.04,new It({color:3875350}),0,1.38,.62,!1))}L.add(I)}if(D==="generator"){const X=s.outdoor.generator;if(F=null,L.add(J(1.45,.12,1.15,ne,X.x,.06,X.z,!0)),z>=1){const I=new Pt;I.position.set(X.x,.12,X.z),I.add(J(.95,.62,.68,be(null,12072484,.6,.3),0,.34,0,!0)),I.add(J(.32,.48,.56,we,-.32,.3,0,!1)),I.add(St(.06,.06,.55,8,we,-.36,.72,-.22)),I.add(J(.14,.1,.04,new It({color:5046120}),.32,.48,.36,!1)),L.add(I),F=I}if(z>=2)for(const I of s.outdoor.powerCables){for(let ue=0;ue<I.points.length-1;ue++){const U=I.points[ue],re=I.points[ue+1],V=Math.hypot(re.x-U.x,re.z-U.z);if(V<.05)continue;const Q=Math.atan2(re.z-U.z,re.x-U.x),de=s.groundStyle==="hillside"?.22:.06,_e=J(V,.08,.08,Ce,(U.x+re.x)*.5,de,(U.z+re.z)*.5,!1,!1,!0);_e.rotation.y=-Q,L.add(_e),ue>0&&L.add(St(.08,.08,.09,8,we,U.x,de+.005,U.z,!1))}I.wallPassThrough&&L.add(St(.11,.11,.22,8,we,I.wallPassThrough.x,.16,I.wallPassThrough.z))}}if(D==="fence_gate"){const X=s.outdoor.frontFence;if(z>=1){const I=z===1?pe:ge,ue=X.gateX-X.gateWidth*.5,U=X.gateX+X.gateWidth*.5,re=(V,Q)=>{const de=Q-V;if(de<.4)return;const _e=Math.max(2,Math.round(de/1.8));for(let Pe=0;Pe<=_e;Pe++){const ye=V+de*Pe/_e;L.add(J(.12,z===2?1.15:.92,.12,I,ye,.55,X.z,!1))}for(const Pe of[.38,.78])L.add(J(de,.09,.06,I,(V+Q)*.5,Pe,X.z,!1))};if(re(X.xMin,ue),re(U,X.xMax),L.add(J(.22,1.48,.22,ge,ue,.74,X.z,!0)),L.add(J(.22,1.48,.22,ge,U,.74,X.z,!0)),z===2){const V=X.gateWidth*.46,Q=J(V,.95,.08,pe,ue+V*.42,.58,X.z-.35,!0);Q.rotation.y=.55;const de=J(V,.95,.08,pe,U-V*.42,.58,X.z-.35,!0);de.rotation.y=-.55,L.add(Q,de)}}}}const De=new Map;for(const D of s.rooms)if(D.kind==="flex"){const L=new Pt;L.name="flex-"+D.id,l.add(L),De.set(D.id,L)}function P(){const D=[];for(const L of f.values())D.push(...L);Dx(D)}function g(D){const L=s.rooms.find(ye=>ye.id===D),z=De.get(D),X=q.get(D);if(!L||!z||!X)return;Do(z);const I=L.bounds,ue=(I.minX+I.maxX)*.5,U=(I.minZ+I.maxZ)*.5,re=I.maxX-I.minX,V=I.maxZ-I.minZ,{role:Q,tier:de}=X,_e=[],Pe=[];if(Q==="empty")z.add(J(.55,.45,.55,be(i.cardboard,12754542),I.minX+.55,ie+.23,I.minZ+.55,!0));else if(Q==="quarters"){const ye=ue+Math.min(.45,re*.12),Te=I.minZ+Math.min(1.05,V*.36),He=Math.min(1.55,re*.46),pt=Math.min(1.25,V*.42),Ut=de===2?i.quiltT2Folk:de===1?i.quiltT1Patchwork:i.quilt,it=J(He,de===0?.22:.44,pt,pe,ye,ie+(de===0?.11:.22),Te,!0),wt=J(He-.1,.18,pt-.1,be(Ut,16777215),ye,ie+(de===0?.25:.48),Te,!1),Rt=J(He*.55,.14,.32,be(i.pillowLinen,16315368),ye,ie+(de===0?.36:.58),Te-pt*.3,!1);z.add(it,wt,Rt),de>=1&&(z.add(J(.48,.54,.45,ge,ye-He*.5-.35,ie+.27,Te-.2,!0)),z.add(J(Math.min(1.8,re*.55),.015,Math.min(1.2,V*.36),be(i.braidedRug,16777215),ue,ie+.035,U+.35,!1,!1,!0))),de>=2&&z.add(J(.95,1.45,.36,be(i.bookshelfTex,16777215),I.minX+.65,ie+.72,I.minZ+.32,!0)),z.updateMatrixWorld(!0);const On=Yl({id:"bed",tier:de,mattressMesh:wt,backMeshes:[it],frontMeshes:[Rt],headSide:"left"});_.set("bed",On),_e.push({id:"bed",baseId:s.id,buildingId:D,zone:"bedroom",minTier:0,verb:"rest",icon:"rest",label:"Säng ("+L.label+")",actionLabel:()=>"Vila i sängen",activeToast:()=>"Vilar ut i "+L.label+"...",coldMessage:"Sängen är redo",standPos:{x:ye,z:Math.min(I.maxZ-.45,Te+pt*.5+.45)},faceTarget:{x:ye,z:Te},iconPos:{x:ye,y:ie+1.4,z:Te},hitMeshes:[it,wt],occupantId:null})}else if(Q==="infirmary"){const ye=ue-.35,Te=I.minZ+Math.min(.95,V*.35),He=J(1.35,.46,.78,be(null,15265264),ye,ie+.23,Te,!0),pt=J(.28,.03,.08,new It({color:13117476}),ye,ie+.48,Te,!1),Ut=J(.08,.03,.28,new It({color:13117476}),ye,ie+.48,Te,!1);z.add(He,pt,Ut),de>=1&&z.add(J(.85,1.15,.32,be(null,14410470),I.maxX-.65,ie+.58,I.minZ+.3,!0)),de>=2&&z.add(J(.08,1.35,1.15,be(null,15920868),ye+.92,ie+.68,Te+.15,!0)),_e.push({id:"bed",baseId:s.id,buildingId:D,zone:"bedroom",minTier:0,verb:"rest",icon:"rest",label:"Sjukstuga ("+L.label+")",actionLabel:()=>"Vila & plåstra om",activeToast:()=>"Vilar & läker i sjukstugan...",coldMessage:"Sjukstugan är redo",standPos:{x:ye,z:Math.min(I.maxZ-.45,Te+.78)},faceTarget:{x:ye,z:Te},iconPos:{x:ye,y:ie+1.4,z:Te},hitMeshes:[He],occupantId:null})}else if(Q==="radio"){const ye=ue,Te=I.minZ+.55,He=J(1.25,.74,.58,pe,ye,ie+.37,Te,!0),pt=J(.56,.34,.3,be(i.radioFront,16777215),ye,ie+.91,Te-.06,!0),Ut=St(.015,.02,.75,6,we,ye+.22,ie+1.38,Te-.1,!1),it=J(.28,.09,.03,new It({color:de>=1?16762968:6706500}),ye,ie+.92,Te+.1,!1,!1,!1);it.renderOrder=5,z.add(He,pt,Ut,it);const wt=new yt(new Ps(.14,.19,20),new It({color:16767083,transparent:!0,opacity:de>=1?.6:0,side:ln}));wt.position.set(ye+.22,ie+1.75,Te-.1),z.add(wt),H.push(wt);const Rt=J(.42,.07,.42,pe,ye,ie+.44,Te+.62,!0);z.add(Rt);const On=[];if(de>=2){const Ii=J(.42,.48,.06,ge,ye,ie+.68,Te+.8,!0);z.add(Ii),On.push(Ii)}z.updateMatrixWorld(!0),x.set("radio_seat",Lr({id:"radio_seat",tier:de,seatMesh:Rt,backMeshes:On,tableTopMeshes:[He],tableMesh:He,seatFacing:"north"})),_e.push({id:"radio",baseId:s.id,buildingId:D,zone:"bedroom",minTier:0,verb:"radio",icon:"radio",label:"Radio ("+L.label+")",actionLabel:()=>"Lyssna på radion",activeToast:()=>"Skruvar in kortvågsradion...",coldMessage:"Radion är redo",standPos:{x:ye,z:Math.min(I.maxZ-.42,Te+.88)},faceTarget:{x:ye,z:Te},iconPos:{x:ye,y:ie+1.6,z:Te},hitMeshes:[He,pt],occupantId:null})}else if(Q==="storage_freezer"){const ye=J(1.35,1.55,.46,ge,I.minX+.9,ie+.78,I.minZ+.42,!0),Te=J(1.15,.82,.68,be(null,15660022,.35),I.maxX-.85,ie+.41,I.minZ+.58,!0),He=J(.14,.06,.04,new It({color:N.generator>=1?3729663:5592405}),I.maxX-.55,ie+.72,I.minZ+.94,!1);z.add(ye,Te,He),de>=1&&z.add(J(.55,.45,.52,be(i.cardboard,13149298),ue,ie+.23,U+.4,!0))}else if(Q==="workshop"){const ye=J(1.45,.84,.64,be(i.workbenchTop,16777215),ue,ie+.42,I.minZ+.52,!0);z.add(ye),z.add(J(1.35,.72,.1,ge,ue,ie+1.38,I.minZ+.22,!0)),_e.push({id:"workbench",baseId:s.id,buildingId:D,zone:"workshop",minTier:0,verb:"tinker",icon:"tools",label:"Arbetsbänk ("+L.label+")",actionLabel:()=>"Snickra",activeToast:()=>"Snickrar i "+L.label+"...",coldMessage:"Arbetsbänken är redo",standPos:{x:ue,z:Math.min(I.maxZ-.42,I.minZ+1.25)},faceTarget:{x:ue,z:I.minZ+.52},iconPos:{x:ue,y:ie+1.5,z:I.minZ+.52},hitMeshes:[ye],occupantId:null})}h.set(D,_e),f.set(D,Pe),P()}for(const D of In)dt(D.key);for(const D of De.keys())g(D);const a=Yt.bounds;u.push({id:"stove",baseId:s.id,buildingId:"kitchen",zone:"kitchen",minTier:0,verb:"cook",icon:"pot",label:"Köksspis",actionLabel:()=>"Laga mat",activeToast:()=>"Lagar varm mat vid köksspisen...",coldMessage:"Spisen behöver ved eller elverk",standPos:{x:a.minX+1.05,z:a.minZ+1.35},faceTarget:{x:a.minX+1.05,z:a.minZ+.55},iconPos:{x:a.minX+1.05,y:ie+1.6,z:a.minZ+.55},hitMeshes:[B.get("kitchen")],occupantId:null}),u.push({id:"counter",baseId:s.id,buildingId:"kitchen",zone:"kitchen",minTier:0,verb:"chop",icon:"chop",label:"Köksbänk",actionLabel:()=>"Hacka råvaror",activeToast:()=>"Hackar grönsaker vid köksbänken...",coldMessage:"Köksbänken är redo",standPos:{x:a.minX+2.55,z:a.minZ+1.35},faceTarget:{x:a.minX+2.55,z:a.minZ+.55},iconPos:{x:a.minX+2.55,y:ie+1.6,z:a.minZ+.55},hitMeshes:[B.get("kitchen")],occupantId:null}),u.push({id:"table_seat_left",baseId:s.id,buildingId:"kitchen",zone:"kitchen",minTier:0,verb:"eat",icon:"meal",label:"Köksbord",actionLabel:()=>"Ät måltid",activeToast:()=>"Sätter sig vid köksbordet...",coldMessage:"Laga mat först",standPos:{x:(a.minX+a.maxX)*.5-.8,z:(a.minZ+a.maxZ)*.5+.55},faceTarget:{x:(a.minX+a.maxX)*.5+.25,z:(a.minZ+a.maxZ)*.5+.55},iconPos:{x:(a.minX+a.maxX)*.5+.25,y:ie+1.5,z:(a.minZ+a.maxZ)*.5+.55},hitMeshes:[B.get("kitchen")],occupantId:null});const S=Ie.bounds;u.push({id:"workbench",baseId:s.id,buildingId:"barn_wing",zone:"workshop",minTier:0,verb:"tinker",icon:"tools",label:"Verkstad i Ladan",actionLabel:()=>"Snickra",activeToast:()=>"Arbetar vid arbetsbänken i ladan...",coldMessage:"Uppgradera Verkstad i Byggnader",standPos:{x:S.maxX-1.35,z:(S.minZ+S.maxZ)*.5+.2},faceTarget:{x:S.maxX-.55,z:(S.minZ+S.maxZ)*.5+.2},iconPos:{x:S.maxX-.65,y:ie+1.6,z:(S.minZ+S.maxZ)*.5+.2},hitMeshes:[B.get("barn_workshop")],occupantId:null});const y=s.outdoor.outdoorStove;u.push({id:"utekok",baseId:s.id,buildingId:"yard",zone:"yard",minTier:0,verb:"cook",icon:"pot",label:o.stationLabels.utekokLabel,actionLabel:()=>o.stationLabels.utekokAction,activeToast:()=>o.stationLabels.utekokToast,coldMessage:o.stationLabels.utekokCold,standPos:{x:y.x,z:y.z+1.25},faceTarget:{x:y.x,z:y.z},iconPos:{x:y.x,y:1.7,z:y.z},hitMeshes:[B.get("outdoor_stove")],occupantId:null});const A=s.outdoor.well;u.push({id:"well",baseId:s.id,buildingId:"yard",zone:"yard",minTier:0,verb:"warm",icon:"water",label:o.stationLabels.wellLabel,actionLabel:()=>o.stationLabels.wellAction,activeToast:()=>o.stationLabels.wellToast,coldMessage:o.stationLabels.wellCold,standPos:{x:A.x,z:A.z+1.35},faceTarget:{x:A.x,z:A.z},iconPos:{x:A.x,y:1.6,z:A.z},hitMeshes:[B.get("well_water")],occupantId:null});const G=new vd(16758114,1.4,9);G.position.set((a.minX+a.maxX)*.5,ie+2.1,(a.minZ+a.maxZ)*.5),l.add(G),d.push({light:G,baseIntensity:1.4,flicker:.12,zone:"kitchen",minTier:0});const W=new vd(16753746,1.2,10);W.position.set(y.x,1.6,y.z),l.add(W),d.push({light:W,baseIntensity:1.2,flicker:.18,zone:"yard",minTier:1});const K=new Pt;K.visible=!1,l.add(K);const me=new Pt;K.add(me);function j(){const D=[...u];for(const L of h.values())D.push(...L);return D}const ce={kitchen:new O((a.minX+a.maxX)*.5,ie+.5,(a.minZ+a.maxZ)*.5),workshop:new O((S.minX+S.maxX)*.5,ie+.5,(S.minZ+S.maxZ)*.5),bedroom:new O(0,ie+.5,-3.2),yard:new O(A.x,.5,A.z)};return{baseId:o.id,root:l,dispose(){Do(l)},walkableMeshes:c,get anchors(){return j()},warmLights:d,tacticalGroup:K,sightConePivot:me,setZoneTier(D,L){for(const z of In)if(z.zone===D){const X=L>z.maxTier?z.maxTier:L;N[z.key]!==X&&(N[z.key]=X,dt(z.key))}if(D==="bedroom")for(const[z,X]of q.entries())X.tier!==L&&(q.set(z,{...X,tier:L}),g(z))},setBuildingTier(D,L){const z=In.find(ue=>ue.key===D),X=z?z.maxTier:2,I=Math.max(0,Math.min(X,L));if(N[D]=I,dt(D),D==="generator"){dt("kitchen"),dt("barn_workshop");for(const[ue,U]of q.entries())U.role==="storage_freezer"&&g(ue)}},setAllBuildingTiers(D){for(const L of In)N[L.key]=D>L.maxTier?L.maxTier:D,dt(L.key);for(const[L,z]of q.entries())q.set(L,{...z,tier:D}),g(L)},setFlexRoom(D,L,z){q.has(D)&&(q.set(D,{role:L,tier:z}),g(D))},setSnow(D){$.map=D?i.winterTerrain:i.summerTerrain,$.needsUpdate=!0;for(const L of E){const z=L.material;z.map=D?i.snowRoof:i.roofShingle,z.color.setHex(D?15660024:s.roofColor),z.needsUpdate=!0}for(const L of C){const z=L.mesh.material;L.kind==="spruce"?(z.map=D?i.snowSpruce:i.spruceFoliage,z.color.setHex(D?13293266:4943433)):(z.map=D?i.snowFoliage:i.birchFoliage,z.color.setHex(D?14410988:8299094)),z.needsUpdate=!0}},setNight(D){},setActiveStations(D){R.clear();for(const L of D)R.add(L)},setMealServed(D){w&&(w.visible=D)},setCraftedChairs(D){M=Math.max(0,Math.min(2,D)),v.forEach((L,z)=>{L.visible=z<M})},getCraftedChairs(){return M},setCraftStored(D){},setCraftCategoryProps(D,L){},setWorkbenchCrafting(D){},setStationOccupied(D,L){p[D]=L},getStationStates(){return{...p}},setSeatedBodiesHidden(D){},getSeatedPositions(){return{}},updateStationStates(D,L,z){},updateProps(D,L){if(k){const z=k.material;z.emissiveIntensity=.25+Math.sin(D*2.2)*.08}F&&(F.position.y=.12+Math.sin(D*32)*.008);for(const z of H){z.quaternion.copy(L.quaternion);const X=1+Math.sin(D*3.2)*.22;z.scale.setScalar(X)}},getSeatSurface(D){return x.get(D)??null},getWorktopSurface(D){return b.get(D)??null},getBedSurface(D="bed"){return _.get(D)??null},applyBedRest(D,L,z="bed"){const X=_.get(z);return!X||!D.setSeatSandwichMode?!1:(Cx(X,D,L),!0)},getSurfacesSummary(){return m.getDebugSummary()},zoneCenters:ce}}function uh(i,e,t="farm_1_courtyard",n,r){return Fx(i,e,t,n,r)}const hh=["table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right"];function jt(i){return i==="table_seat"||i==="table_seat_left"||i==="table_seat_right"||i==="table_seat_front_left"||i==="table_seat_front_right"}const Dr={wood:{id:"wood",shortLabel:"Trä",label:"Trä & Snickeri",icon:"🪚",benchPropHint:"Plankor, hammare & såg",animKey:"craft_wood",xp:24,rewardText:"Virke",startToast:"Går till hyvelbänken för att snickra...",workToast:"Hamrar & sågar vid hyvelbänken",carryToast:"Bär färdigt snickeri till hallkistan...",doneToast:"Snickeri klart & undanställt!"},electronics:{id:"electronics",shortLabel:"Elektronik",label:"Elektronik",icon:"📻",benchPropHint:"Kretskort, radiodelar & lödkolv",animKey:"craft_electronics",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att löda elektronik...",workToast:"Löder & kopplar radiodelar vid bänken",carryToast:"Bär den färdiga elektroniken till hallkistan...",doneToast:"Elektronik klar & undanställd!"},textile:{id:"textile",shortLabel:"Kläder",label:"Kläder & Textil",icon:"🧵",benchPropHint:"Vikt ylletyg & trådrulle",animKey:"craft_textile",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att sy kläder...",workToast:"Syr & lappar tyg vid bänken",carryToast:"Bär de färdiga kläderna till hallkistan...",doneToast:"Kläder klara & undanställda!"},items:{id:"items",shortLabel:"Prylar",label:"Prylar & Verktyg",icon:"🏮",benchPropHint:"Lykta, läderremmar & bryne",animKey:"craft_items",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att fixa prylar...",workToast:"Sätter ihop & slipar prylar vid bänken",carryToast:"Bär de färdiga prylarna till hallkistan...",doneToast:"Prylar klara & undanställda!"}},Nx=["wood","electronics","textile","items"];function fh(i){return i==="wood"||i==="electronics"||i==="textile"||i==="items"}function pa(i,e,t){var d;const n=t==null?void 0:t.tier,r=t==null?void 0:t.anchor,s=(t==null?void 0:t.baseId)??(r==null?void 0:r.baseId)??"bondgarden",o=(t==null?void 0:t.buildingId)??(r==null?void 0:r.buildingId)??((r==null?void 0:r.zone)==="yard"?"yard":"torp");if(n!==void 0&&((d=r==null?void 0:r.animOverrides)!=null&&d[n])){const u=r.animOverrides[n];if(e.has(u))return u}if(n!==void 0){const u=`${s}_${o}_${i}_t${n}`;if(e.has(u))return u}const l=`${o}_${i}`;if(e.has(l))return l;const c=t==null?void 0:t.craftCategory;if(i==="tinker"&&c){if(n!==void 0){const f=`${s}_${o}_craft_${c}_t${n}`;if(e.has(f))return f}const u=`${o}_craft_${c}`;if(e.has(u))return u;const h=`craft_${c}`;if(e.has(h))return h}return i==="chop"&&e.has("chop")?"chop":i==="tinker"&&e.has("craft_wood")?"craft_wood":i==="cook"&&e.has("cook")?"cook":i==="tinker"&&e.has("craft")?"craft":i==="radio"&&e.has("radio")?"radio":i==="eat"&&e.has("eat")?"eat":i==="rest"&&e.has("sleep")?"sleep":"idle"}function nu(i){return i.faceTarget.x<i.standPos.x-.05}function Bx(i){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),n=t.createRadialGradient(64,64,34,64,64,60);if(n.addColorStop(0,"rgba(255, 224, 158, 0.42)"),n.addColorStop(1,"rgba(255, 224, 158, 0)"),t.fillStyle=n,t.beginPath(),t.arc(64,64,60,0,Math.PI*2),t.fill(),t.fillStyle="#f6ecd6",t.strokeStyle="#4a321f",t.lineWidth=4.5,t.beginPath(),t.arc(64,58,39,0,Math.PI*2),t.fill(),t.stroke(),t.strokeStyle="rgba(168, 126, 76, 0.45)",t.lineWidth=2,t.beginPath(),t.arc(64,58,33,0,Math.PI*2),t.stroke(),t.lineCap="round",t.lineJoin="round",i==="chop")t.fillStyle="#c89b62",t.strokeStyle="#4a301a",t.lineWidth=3,t.beginPath(),t.roundRect(42,62,44,16,4),t.fill(),t.stroke(),t.fillStyle="#d96b27",t.beginPath(),t.arc(54,62,5,0,Math.PI*2),t.fill(),t.fillStyle="#5c8c42",t.beginPath(),t.arc(64,61,4.5,0,Math.PI*2),t.fill(),t.fillStyle="#cbd2d6",t.strokeStyle="#3b2818",t.beginPath(),t.moveTo(54,54),t.lineTo(79,40),t.lineTo(82,46),t.lineTo(58,59),t.closePath(),t.fill(),t.stroke();else if(i==="meal"){t.fillStyle="#b95c34",t.strokeStyle="#3f2616",t.lineWidth=3.2,t.beginPath(),t.arc(64,58,20,0,Math.PI),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#e09b4a",t.beginPath(),t.ellipse(64,58,19,6,0,0,Math.PI*2),t.fill(),t.stroke(),t.strokeStyle="#8b6d52",t.lineWidth=2.8;for(const s of[56,65,73])t.beginPath(),t.moveTo(s,48),t.quadraticCurveTo(s-3,41,s+2,35),t.stroke()}else if(i==="pot"||i==="warm"){t.fillStyle="#b96534",t.strokeStyle="#3f2616",t.lineWidth=3.2,t.beginPath(),t.roundRect(44,56,40,22,7),t.fill(),t.stroke(),t.beginPath(),t.moveTo(41,56),t.lineTo(87,56),t.stroke(),t.strokeStyle="#8b6d52",t.lineWidth=3;for(const s of[54,64,74])t.beginPath(),t.moveTo(s,49),t.quadraticCurveTo(s-4,42,s+2,35),t.stroke()}else if(i==="tools")t.strokeStyle="#5a3a22",t.lineWidth=5,t.beginPath(),t.moveTo(47,74),t.lineTo(75,46),t.stroke(),t.fillStyle="#6b6762",t.strokeStyle="#3b2818",t.lineWidth=3,t.save(),t.translate(73,48),t.rotate(Math.PI/4),t.beginPath(),t.roundRect(-13,-7,26,13,3),t.fill(),t.stroke(),t.restore(),t.strokeStyle="#c28d4b",t.lineWidth=3,t.beginPath(),t.arc(54,46,7,.3,Math.PI*1.6),t.stroke();else if(i==="radio"){t.fillStyle="#c97b2c",t.beginPath(),t.arc(64,66,6,0,Math.PI*2),t.fill(),t.strokeStyle="#8c521c",t.lineWidth=3.4;for(const s of[14,23,31])t.beginPath(),t.arc(64,66,s,-Math.PI*.78,-Math.PI*.22),t.stroke()}else i==="water"?(t.fillStyle="#5b96b8",t.strokeStyle="#2d4b5e",t.lineWidth=3.2,t.beginPath(),t.moveTo(64,34),t.bezierCurveTo(80,54,82,74,64,77),t.bezierCurveTo(46,74,48,54,64,34),t.fill(),t.stroke(),t.fillStyle="rgba(255,255,255,0.65)",t.beginPath(),t.ellipse(58,58,3.5,6,-.3,0,Math.PI*2),t.fill()):i==="rest"&&(t.fillStyle="#73829e",t.strokeStyle="#364154",t.lineWidth=3,t.beginPath(),t.arc(60,58,17,.4,Math.PI*1.75),t.quadraticCurveTo(54,58,66,44),t.fill(),t.stroke(),t.fillStyle="#524030",t.font="bold 20px Georgia, serif",t.fillText("z",72,54));const r=new Mi(e);return r.colorSpace=Ft,r.needsUpdate=!0,r}class zx{constructor(){Ue(this,"fxGroup",new Pt);Ue(this,"anchors",new Map);Ue(this,"iconSprites",new Map);Ue(this,"iconTextures",new Map);Ue(this,"particles",[]);Ue(this,"radioRings",[]);Ue(this,"sawdustGeo",new ar(.055,.025,.035));Ue(this,"dropletGeo",new za(.042,6,5));Ue(this,"ringGeo",new Ps(.1,.145,22));Ue(this,"radioNoteTex",null);Ue(this,"radioNoteFlip",0);Ue(this,"fxTimers",{counter:0,workbench:0,radio:0,well:0});Ue(this,"craftCategory","wood")}getRadioNoteTexture(){if(this.radioNoteTex)return this.radioNoteTex;const e=document.createElement("canvas");e.width=96,e.height=96;const t=e.getContext("2d"),n=t.createRadialGradient(48,48,6,48,48,44);n.addColorStop(0,"rgba(255, 236, 170, 0.92)"),n.addColorStop(.6,"rgba(248, 206, 112, 0.35)"),n.addColorStop(1,"rgba(248, 206, 112, 0)"),t.fillStyle=n,t.beginPath(),t.arc(48,48,44,0,Math.PI*2),t.fill(),t.strokeStyle="#5c3c22",t.lineWidth=4.5,t.lineCap="round",t.fillStyle="#fff5cc";for(const s of[16,25])t.beginPath(),t.arc(54,42,s,-Math.PI*.42,Math.PI*.08),t.stroke();t.beginPath(),t.moveTo(42,62),t.lineTo(42,28),t.lineTo(58,24),t.stroke(),t.beginPath(),t.ellipse(36,63,8.5,6.2,-.35,0,Math.PI*2),t.fill(),t.stroke();const r=new Mi(e);return r.colorSpace=Ft,this.radioNoteTex=r,r}setCraftCategory(e){this.craftCategory=e}clear(){for(const e of this.iconSprites.values())this.fxGroup.remove(e),e.material.dispose();this.iconSprites.clear(),this.anchors.clear();for(const e of this.particles)this.fxGroup.remove(e.mesh),e.mesh.material.dispose();this.particles.length=0;for(const e of this.radioRings)this.fxGroup.remove(e.mesh),e.mesh.material.dispose();this.radioRings.length=0}register(e){this.anchors.set(e.id,e);let t=this.iconTextures.get(e.icon);t||(t=Bx(e.icon),this.iconTextures.set(e.icon,t));const n=new Ol({map:t,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),r=new La(n);r.position.set(e.iconPos.x,e.iconPos.y,e.iconPos.z),r.scale.set(.68,.68,1),r.renderOrder=10,this.fxGroup.add(r),this.iconSprites.set(e.id,r)}get(e){return this.anchors.get(e)}all(){return[...this.anchors.values()]}isUnlocked(e,t){const n=this.anchors.get(e);return n?t[n.zone]>=n.minTier:!1}reserve(e,t){const n=this.anchors.get(e);return!n||n.occupantId&&n.occupantId!==t?!1:(this.releaseByOccupant(t),n.occupantId=t,!0)}releaseByOccupant(e){for(const t of this.anchors.values())t.occupantId===e&&(t.occupantId=null)}getAnchorOf(e){for(const t of this.anchors.values())if(t.occupantId===e)return t;return null}getActiveStationIds(){const e=new Set;for(const t of this.anchors.values())t.occupantId&&e.add(t.id);return e}pickNpcAnchor(e,t,n){const r=[];for(const s of n){const o=this.anchors.get(s);o&&(t[o.zone]<o.minTier||o.occupantId&&o.occupantId!==e||r.push(o))}return r.length===0?null:r[Math.floor(Math.random()*r.length)]}update(e,t,n){for(const c of this.anchors.values()){const d=this.iconSprites.get(c.id);if(!d)continue;const u=c.occupantId!==null&&n[c.zone]>=c.minTier,h=d.material,f=u?.94:0;h.opacity+=(f-h.opacity)*Math.min(1,e*7),d.visible=h.opacity>.02,d.visible&&(d.position.y=c.iconPos.y+Math.sin(t*3.1+c.iconPos.x)*.09)}const r=this.anchors.get("counter");if(r&&r.occupantId&&n[r.zone]>=r.minTier&&(this.fxTimers.counter+=e,this.fxTimers.counter>=.22)){this.fxTimers.counter=0;const c=[14709803,6066498,15913364];for(let d=0;d<2;d++){const u=new It({color:c[Math.floor(Math.random()*c.length)],transparent:!0,opacity:.94}),h=new yt(this.sawdustGeo,u);h.position.set(r.faceTarget.x-.05+(Math.random()-.5)*.24,1.23,r.faceTarget.z+.06+(Math.random()-.5)*.16),this.fxGroup.add(h),this.particles.push({mesh:h,vel:new O((Math.random()-.5)*.9,.85+Math.random()*.55,(Math.random()-.5)*.6),age:0,maxAge:.55+Math.random()*.2,kind:"sawdust"})}}const s=this.anchors.get("workbench");if(s&&s.occupantId&&n[s.zone]>=s.minTier&&(this.fxTimers.workbench+=e,this.fxTimers.workbench>=.24)){this.fxTimers.workbench=0;for(let c=0;c<2;c++){const d=s.occupantId==="erik"?"wood":this.craftCategory,u={wood:[15056514,13211220],electronics:[16757575,16769162],textile:[14272419,11030591],items:[14212578,11569738]},h=new It({color:u[d][c%2],transparent:!0,opacity:.92}),f=new yt(d==="electronics"?this.dropletGeo:this.sawdustGeo,h);d==="electronics"&&f.scale.setScalar(.55+Math.random()*.35),f.position.set(s.faceTarget.x+(Math.random()-.5)*.7,1.15,s.faceTarget.z+(Math.random()-.5)*.4),f.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.fxGroup.add(f),this.particles.push({mesh:f,vel:d==="electronics"?new O((Math.random()-.5)*1.4,1.3+Math.random()*.8,(Math.random()-.5)*1):new O((Math.random()-.5)*1.1,.9+Math.random()*.65,(Math.random()-.5)*.8),age:0,maxAge:d==="electronics"?.4+Math.random()*.2:.65+Math.random()*.25,kind:"sawdust"})}}const o=this.anchors.get("radio");if(o&&o.occupantId&&n[o.zone]>=o.minTier&&(this.fxTimers.radio+=e,this.fxTimers.radio>=.45)){this.fxTimers.radio=0;const c=new It({color:16766586,transparent:!0,opacity:.88,side:ln,depthWrite:!1,depthTest:!1}),d=new yt(this.ringGeo,c);if(d.position.set(o.faceTarget.x-.14,1.66,o.faceTarget.z+.08),d.rotation.x=-.35,d.renderOrder=45,this.fxGroup.add(d),this.particles.push({mesh:d,vel:new O(0,.34,.05),age:0,maxAge:1.05,kind:"ring"}),this.radioNoteFlip++,this.radioNoteFlip%2===1){const u=new Ol({map:this.getRadioNoteTexture(),transparent:!0,opacity:.92,depthWrite:!1,depthTest:!1}),h=new La(u),f=(this.radioNoteFlip%4===1?1:-1)*.11;h.position.set(o.faceTarget.x-.14+f*.5,1.72,o.faceTarget.z+.1),h.scale.set(.32,.32,1),h.renderOrder=46,this.fxGroup.add(h),this.particles.push({mesh:h,vel:new O(f,.42,.04),age:0,maxAge:1.45,kind:"note"})}}const l=this.anchors.get("well");if(l&&l.occupantId&&n[l.zone]>=l.minTier&&(this.fxTimers.well+=e,this.fxTimers.well>=.28)){this.fxTimers.well=0;for(let c=0;c<2;c++){const d=new It({color:10147051,transparent:!0,opacity:.88}),u=new yt(this.dropletGeo,d);u.position.set(l.faceTarget.x+(Math.random()-.5)*.45,1.15,l.faceTarget.z+(Math.random()-.5)*.45),this.fxGroup.add(u),this.particles.push({mesh:u,vel:new O((Math.random()-.5)*.8,1.15+Math.random()*.55,(Math.random()-.5)*.8),age:0,maxAge:.65,kind:"droplet"})}}for(let c=this.particles.length-1;c>=0;c--){const d=this.particles[c];if(d.age+=e,d.age>=d.maxAge){this.fxGroup.remove(d.mesh),d.mesh.material.dispose(),this.particles.splice(c,1);continue}const u=d.age/d.maxAge;if(d.mesh.position.addScaledVector(d.vel,e),d.kind==="sawdust"||d.kind==="droplet"||d.kind==="chop")d.vel.y-=3.6*e;else if(d.kind==="ring")d.mesh.scale.setScalar(.55+u*1.45);else if(d.kind==="note"){const h=.28+Math.sin(u*Math.PI)*.14;d.mesh.scale.set(h,h,1)}d.mesh.material.opacity=Math.max(0,(1-u)*.92)}}}const ji=2,ka={kitchen:{1:{virke:3,ved:2},2:{virke:6,ved:4,vatten:2}},workshop:{1:{virke:4,ved:2},2:{virke:7,ved:4}},bedroom:{1:{virke:3,ved:2},2:{virke:6,ved:3}},yard:{1:{virke:4,ved:3},2:{virke:8,ved:4,vatten:3}}},iu="solstorm_hd2d_state_v9_blueprint";function Xt(i){return Math.max(0,Math.min(100,Math.round(i)))}function Ox(i){return typeof i=="string"&&Ri.some(e=>e.id===i)}function Ta(i,e=2){const t=Ls(i),n={};for(const r of t.rooms)r.kind==="flex"&&(n[r.id]={role:r.defaultRole,tier:e});return n}function ma(){return{currentBaseId:"farm_1_courtyard",day:1,freeUpgrades:!0,tableMealServed:!1,mealsCookedTotal:0,craftedChairs:0,resources:{ved:10,ravaror:6,vatten:8,virke:6,maltider:2,radioSignal:0},zoneTiers:{kitchen:2,workshop:2,bedroom:2,yard:2},buildingTiers:{farm_1_courtyard:Fr(2),farm_2_hillside:Fr(2),farm_3_stream:Fr(2)},flexRooms:{farm_1_courtyard:Ta("farm_1_courtyard",2),farm_2_hillside:Ta("farm_2_hillside",2),farm_3_stream:Ta("farm_3_stream",2)},characters:{player:{id:"player",name:"Spelaren",role:"Överlevare · Gård",portraitUrl:"../assets/animations/life/player-idle-strip.webp",needs:{hunger:76,energi:84,varme:74,humor:78},skills:{matlagning:{level:1,xp:15,xpToNext:100},snickeri:{level:1,xp:10,xpToNext:100},overlevnad:{level:1,xp:20,xpToNext:100}},equipment:[{id:"knife",name:"Skärkniv",slot:"Verktyg",bonus:"+15% matlagning",icon:"🔪"},{id:"sweater",name:"Ylletröja",slot:"Kläder",bonus:"+12 värme",icon:"🧶"},{id:"pack",name:"Fältryggsäck",slot:"Bärsäck",bonus:"+4 bärkapacitet",icon:"🎒"}]},erik:{id:"erik",name:"Erik",role:"Gårdshjälp · Snickare",portraitUrl:"../assets/animations/life/erik-idle-strip.webp",needs:{hunger:56,energi:76,varme:70,humor:72},skills:{matlagning:{level:1,xp:5,xpToNext:100},snickeri:{level:2,xp:35,xpToNext:140},overlevnad:{level:1,xp:40,xpToNext:100}},equipment:[{id:"belt",name:"Snickarbälte",slot:"Verktyg",bonus:"+15% snickeri",icon:"🔨"},{id:"boots",name:"Gummistövlar",slot:"Skor",bonus:"Tålig på gården",icon:"🥾"}]}}}}class ph{constructor(){Ue(this,"state");Ue(this,"listeners",new Set);this.state=this.load()}load(){var e,t;try{const n=window.localStorage.getItem(iu);if(!n)return ma();const r=JSON.parse(n),s=ma();return{currentBaseId:Ox(r.currentBaseId)&&Ms(r.currentBaseId).ready?r.currentBaseId:s.currentBaseId,day:typeof r.day=="number"?r.day:s.day,freeUpgrades:typeof r.freeUpgrades=="boolean"?r.freeUpgrades:!0,tableMealServed:typeof r.tableMealServed=="boolean"?r.tableMealServed:!1,mealsCookedTotal:typeof r.mealsCookedTotal=="number"?r.mealsCookedTotal:0,craftedChairs:typeof r.craftedChairs=="number"?Math.max(0,Math.min(ji,Math.round(r.craftedChairs))):0,resources:{...s.resources,...r.resources||{}},zoneTiers:{...s.zoneTiers,...r.zoneTiers||{}},buildingTiers:{...s.buildingTiers,...r.buildingTiers||{}},flexRooms:{...s.flexRooms,...r.flexRooms||{}},characters:{player:(e=r.characters)!=null&&e.player?{...s.characters.player,...r.characters.player}:s.characters.player,erik:(t=r.characters)!=null&&t.erik?{...s.characters.erik,...r.characters.erik}:s.characters.erik}}}catch{return ma()}}save(){try{window.localStorage.setItem(iu,JSON.stringify(this.state))}catch{}for(const e of this.listeners)e()}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}get(){return this.state}reset(){this.state=ma(),this.save()}getBaseId(){return this.state.currentBaseId}setBaseId(e){Ms(e).ready&&(this.state.currentBaseId=e,this.save())}getBuildingTiers(e=this.state.currentBaseId){return this.state.buildingTiers[e]||(this.state.buildingTiers[e]=Fr(2)),this.state.buildingTiers[e]}getBuildingTier(e,t=this.state.currentBaseId){return this.getBuildingTiers(t)[e]??2}setBuildingTier(e,t,n=this.state.currentBaseId){const r=In.find(c=>c.key===e),s=r?r.maxTier:2,o=Math.max(0,Math.min(s,t)),l=this.getBuildingTiers(n);return l[e]=o,this.save(),o}setAllBuildingTiers(e,t=this.state.currentBaseId){this.state.buildingTiers[t]=Fr(e);const n=this.getFlexRooms(t);for(const r of Object.keys(n))n[r]={...n[r],tier:e};this.state.zoneTiers={kitchen:e,workshop:e,bedroom:e,yard:e},this.save()}getFlexRooms(e=this.state.currentBaseId){return this.state.flexRooms[e]||(this.state.flexRooms[e]=Ta(e,2)),this.state.flexRooms[e]}getFlexRoom(e,t=this.state.currentBaseId){const n=this.getFlexRooms(t);if(!n[e]){const s=Ls(t).rooms.find(o=>o.id===e);n[e]={role:(s==null?void 0:s.defaultRole)??"empty",tier:2}}return n[e]}setFlexRoom(e,t,n=this.state.currentBaseId){const r=this.getFlexRoom(e,n),s={role:t.role??r.role,tier:t.tier??r.tier};return this.getFlexRooms(n)[e]=s,this.save(),s}setFreeUpgrades(e){this.state.freeUpgrades=e,this.save()}setTableMealServed(e){this.state.tableMealServed=e,this.save()}setZoneTier(e,t){this.state.zoneTiers[e]=t;const n=this.getBuildingTiers(this.state.currentBaseId);for(const r of In)r.zone===e&&(n[r.key]=t>r.maxTier?r.maxTier:t);if(e==="bedroom"){const r=this.getFlexRooms(this.state.currentBaseId);for(const s of Object.keys(r))r[s]={...r[s],tier:t}}this.save()}canAffordUpgrade(e,t){if(this.state.freeUpgrades||t===0)return!0;const n=ka[e][t],r=this.state.resources;return r.virke>=n.virke&&r.ved>=n.ved&&r.vatten>=(n.vatten??0)}payUpgradeIfEnabled(e,t){if(this.state.freeUpgrades||t===0)return!0;if(!this.canAffordUpgrade(e,t))return!1;const n=ka[e][t];return this.state.resources.virke-=n.virke,this.state.resources.ved-=n.ved,n.vatten&&(this.state.resources.vatten-=n.vatten),this.save(),!0}addXp(e,t,n){const r=this.state.characters[e].skills[t];r.xp+=n;let s=!1;for(;r.xp>=r.xpToNext;)r.xp-=r.xpToNext,r.level+=1,r.xpToNext=Math.round(r.xpToNext*1.38),s=!0;return s}completeMealCook(e){const t=this.state.resources;t.ravaror>0&&(t.ravaror-=1),t.vatten>0&&(t.vatten-=1),t.ved>0&&(t.ved-=1);const n=this.state.characters.player.skills.matlagning.level>=2?1:0,r=(e===0?1:e===1?2:3)+n;t.maltider+=r,this.state.mealsCookedTotal+=1,this.state.tableMealServed=!0;const s=this.state.characters.player.needs;s.varme=Xt(s.varme+8),s.humor=Xt(s.humor+6),s.energi=Xt(s.energi-4);const o=this.addXp("player","matlagning",28);return this.save(),{yieldMeals:r,leveledUp:o}}eatTableMeal(e,t=!0){t&&this.state.resources.maltider>0&&(this.state.resources.maltider-=1),t&&(this.state.tableMealServed=!1);const n=this.state.characters[e].needs,r=n.hunger,s=n.humor;return n.hunger=Xt(n.hunger+34),n.humor=Xt(n.humor+18),n.energi=Xt(n.energi+10),n.varme=Xt(n.varme+8),this.save(),{hungerGain:n.hunger-r,humorGain:n.humor-s}}completeWellDraw(e,t){const n=t===2?4:t===1?3:2;this.state.resources.vatten+=n,this.state.characters[e].needs.energi=Xt(this.state.characters[e].needs.energi-4);const r=this.addXp(e,"overlevnad",18);return this.save(),{waterGain:n,leveledUp:r}}completeWorkbenchCraft(e,t){const n=this.state.characters.player.equipment.some(c=>c.id==="toolbox"),r=(t===2?4:t===1?3:2)+(n?1:0);this.state.resources.virke+=r,this.state.characters[e].needs.energi=Xt(this.state.characters[e].needs.energi-5);const s=this.addXp(e,"snickeri",24);let o=null;const l=this.state.characters.player.equipment;return t>=1&&!n&&(l.push({id:"toolbox",name:"Verktygslåda",slot:"Verktyg",bonus:"+1 Virke vid snickeri",icon:"🧰"}),o="Verktygslåda"),this.save(),{virkeGain:r,leveledUp:s,unlockedGear:o}}completeRadioScan(e){this.state.resources.radioSignal+=1,this.state.characters[e].needs.humor=Xt(this.state.characters[e].needs.humor+10);const t=this.addXp(e,"overlevnad",25);return this.save(),{signals:this.state.resources.radioSignal,leveledUp:t}}completeBedRest(e,t){const n=this.state.characters[e].needs;n.energi=Xt(n.energi+(t===2?32:t===1?24:18)),n.varme=Xt(n.varme+(t===2?14:8)),n.humor=Xt(n.humor+8),this.save()}advanceDay(e){this.state.day+=1;const t=this.state.resources,n=this.state.zoneTiers,r=Math.max(1,3-n.kitchen+(e?1:0));t.ved=Math.max(0,t.ved-r),t.vatten=Math.max(0,t.vatten-2),t.maltider>0&&(t.maltider-=1);const s=n.yard===2?4:n.yard===1?2:0,o=n.yard===2?2:1;t.ravaror+=s,t.ved+=o;for(const c of["player","erik"]){const d=this.state.characters[c].needs;d.hunger=Xt(d.hunger-14),d.energi=Xt(d.energi+10);const u=(n.kitchen+n.bedroom)*3-(e?12:4);d.varme=Xt(d.varme+u),d.humor=Xt(d.humor+(n.kitchen>=2?4:0)-(d.hunger<30?8:0))}this.save();const l=s>0?" · +"+s+" Råvaror från gården":"";return{summary:"Dag "+this.state.day+" · -"+r+" Ved, -2 Vatten"+l}}getCraftedChairs(){return this.state.craftedChairs}setCraftedChairs(e){const t=Math.max(0,Math.min(ji,Math.round(e)));return this.state.craftedChairs=t,this.save(),t}completeChairCraft(e){const t=Math.min(ji,this.state.craftedChairs+1);this.state.craftedChairs=t,this.state.characters[e].needs.energi=Xt(this.state.characters[e].needs.energi-4);const n=this.addXp(e,"snickeri",26);return this.save(),{craftedChairs:t,maxChairs:ji,xp:26,leveledUp:n}}getMilestones(){const e=this.state.zoneTiers,t=[{title:"Kök & matlagning (T2)",done:e.kitchen>=2,progressText:"T"+e.kitchen+"/2"},{title:"Lada & verkstad (T2)",done:e.workshop>=2,progressText:"T"+e.workshop+"/2"},{title:"Flexrum utbyggda (T2)",done:e.bedroom>=2,progressText:"T"+e.bedroom+"/2"},{title:"Gård & utestationer (T2)",done:e.yard>=2,progressText:"T"+e.yard+"/2"},{title:"Laga en måltid",done:this.state.mealsCookedTotal>=1,progressText:this.state.mealsCookedTotal+"/1"}],n=t.filter(r=>r.done).length;return{milestones:t,readinessPct:Math.round(n/t.length*100)}}}new ph;const Hx={matlagning:{name:"Matlagning",ico:"🍲"},snickeri:{name:"Snickeri",ico:"🪚"},overlevnad:{name:"Överlevnad",ico:"🧭"}},Gx={kitchen:"Köket",workshop:"Verkstaden",bedroom:"Sovrum & Radio",yard:"Gården"};function ga(i,e,t,n){return'<div class="need-row'+(t<35?" need-low":"")+'"><div class="need-head"><span>'+e+" "+i+"</span><strong>"+t+'%</strong></div><div class="bar-track"><div class="bar-fill '+n+'" style="width:'+t+'%"></div></div></div>'}function Vx(i){const e=["matlagning","snickeri","overlevnad"].map(n=>{const r=i.skills[n],s=Math.min(100,Math.round(r.xp/Math.max(1,r.xpToNext)*100)),o=Hx[n];return'<div class="skill-row"><div class="skill-head"><span>'+o.ico+" "+o.name+'</span><span class="lv-pill">Nivå '+r.level+" · "+r.xp+"/"+r.xpToNext+' XP</span></div><div class="bar-track xp-track"><div class="bar-fill fill-xp" style="width:'+s+'%"></div></div></div>'}).join(""),t=i.equipment.map(n=>'<div class="gear-card"><span class="gear-ico">'+n.icon+'</span><div class="gear-meta"><strong>'+n.name+"</strong><span>"+n.slot+" · "+n.bonus+"</span></div></div>").join("");return'<div class="char-hero"><div class="char-portrait" style="background-image:url('+i.portraitUrl+')"></div><div class="char-intro"><h3>'+i.name+"</h3><p>"+i.role+'</p></div></div><section class="sheet-sec"><h4>Behov</h4><div class="needs-grid">'+ga("Hunger","🍲",i.needs.hunger,"fill-hunger")+ga("Energi","⚡",i.needs.energi,"fill-energy")+ga("Värme","🔥",i.needs.varme,"fill-warmth")+ga("Humör","☀",i.needs.humor,"fill-morale")+'</div></section><section class="sheet-sec"><h4>Färdigheter</h4>'+e+'</section><section class="sheet-sec"><h4>Utrustning</h4><div class="gear-grid">'+t+"</div></section>"}class Wx{constructor(e,t){Ue(this,"activeTab","player");Ue(this,"isOpen",!1);Ue(this,"resBarEl");Ue(this,"dayBadgeEl");Ue(this,"modalEl");Ue(this,"bodyEl");Ue(this,"tabBtns");var n,r;this.store=e,this.cb=t,this.resBarEl=document.getElementById("res-bar"),this.dayBadgeEl=document.getElementById("day-badge"),this.modalEl=document.getElementById("sheet-modal"),this.bodyEl=document.getElementById("sheet-body"),this.tabBtns=document.querySelectorAll(".sheet-tab"),(n=document.getElementById("btn-sheet"))==null||n.addEventListener("click",()=>this.open("player")),(r=document.getElementById("sheet-close"))==null||r.addEventListener("click",()=>this.close()),this.modalEl.addEventListener("click",s=>{s.target===this.modalEl&&this.close()}),this.tabBtns.forEach(s=>{s.addEventListener("click",()=>{const o=s.dataset.tab;o&&this.setTab(o)})}),this.store.subscribe(()=>this.render()),this.render()}open(e="player"){this.isOpen=!0,this.activeTab=e,this.modalEl.classList.remove("hidden"),this.render()}close(){this.isOpen=!1,this.modalEl.classList.add("hidden")}setTab(e){this.activeTab=e,this.render()}isDrawerOpen(){return this.isOpen}render(){var c,d,u;const e=this.store.get(),t=e.resources;this.dayBadgeEl.textContent="Dag "+e.day;const n=e.tableMealServed?'<span class="res-chip res-waiting" title="Mat står på bordet">🍽 På bordet</span>':"";if(this.resBarEl.innerHTML='<span class="res-chip" title="Ved">🪵 <b>'+t.ved+'</b><small>Ved</small></span><span class="res-chip" title="Råvaror">🥕 <b>'+t.ravaror+'</b><small>Råv</small></span><span class="res-chip" title="Vatten">💧 <b>'+t.vatten+'</b><small>Vat</small></span><span class="res-chip" title="Virke">🪚 <b>'+t.virke+'</b><small>Virke</small></span><span class="res-chip" title="Måltider">🍲 <b>'+t.maltider+"</b><small>Mat</small></span>"+n+'<button id="btn-next-day" class="next-day-btn" type="button">+1 Dag</button>',(c=document.getElementById("btn-next-day"))==null||c.addEventListener("click",()=>this.cb.onAdvanceDay()),!this.isOpen)return;if(this.tabBtns.forEach(h=>h.classList.toggle("active",h.dataset.tab===this.activeTab)),this.activeTab==="player"||this.activeTab==="erik"){this.bodyEl.innerHTML=Vx(e.characters[this.activeTab]);return}const{milestones:r,readinessPct:s}=this.store.getMilestones(),o=r.map(h=>'<div class="ms-row'+(h.done?" ms-done":"")+'"><span class="ms-check">'+(h.done?"✓":"○")+'</span><span class="ms-title">'+h.title+'</span><span class="ms-prog">'+h.progressText+"</span></div>").join(""),l=["kitchen","workshop","bedroom","yard"].map(h=>{const f=e.zoneTiers[h],m=f===0?"Bas":"T"+f,x=ka[h][1],b=ka[h][2],_=f===2?"Fullt utbyggd (T2)":(()=>{const p=f===0?x:b,R=p.vatten?", "+p.vatten+" Vatten":"";return"Nästa (T"+(f+1)+"): "+p.virke+" Virke, "+p.ved+" Ved"+R})();return'<div class="cost-row"><div><strong>'+Gx[h]+'</strong> <span class="tier-tag">'+m+'</span><div class="cost-sub">'+_+'</div></div><span class="free-badge">'+(e.freeUpgrades?"Gratis i testläge":"Kostnad aktiv")+"</span></div>"}).join("");this.bodyEl.innerHTML='<div class="base-banner"><div><strong>Bas 1: Bondgården</strong><span>1 / 9 baser · Radiosignaler: '+t.radioSignal+'</span></div><span class="free-badge big">'+(e.freeUpgrades?"Gratis i testläge":"Betalningsläge")+'</span></div><section class="sheet-sec"><div class="need-head"><span>Bas-beredskap</span><strong>'+s+'%</strong></div><div class="bar-track"><div class="bar-fill fill-xp" style="width:'+s+'%"></div></div></section><section class="sheet-sec"><h4>Milstolpar</h4>'+o+'</section><section class="sheet-sec"><h4>Planerade uppgraderingskostnader</h4>'+l+'</section><div class="sheet-footer"><label class="free-toggle"><input id="chk-free-upg" type="checkbox" '+(e.freeUpgrades?"checked":"")+' /> Gratis uppgraderingar (testläge)</label><button id="btn-reset-save" class="reset-btn" type="button">Nollställ</button></div>',(d=document.getElementById("chk-free-upg"))==null||d.addEventListener("change",h=>{this.store.setFreeUpgrades(h.target.checked)}),(u=document.getElementById("btn-reset-save"))==null||u.addEventListener("click",()=>this.cb.onResetState())}}class Xx{constructor(e,t){Ue(this,"root");Ue(this,"selected","wood");Ue(this,"visible",!1);Ue(this,"chairBtn");const n=document.createElement("div");n.id="craft-picker",n.className="craft-picker hidden",n.setAttribute("role","toolbar"),n.setAttribute("aria-label","Välj vad du vill tillverka");const r=document.createElement("span");r.className="craft-picker-title",r.textContent="Tillverka",n.appendChild(r);for(const o of Nx){const l=Dr[o],c=document.createElement("button");c.type="button",c.className="craft-cat-btn"+(o===this.selected?" active":""),c.dataset.craft=o,c.title=l.label+" · "+l.benchPropHint,c.setAttribute("aria-label",l.label),c.innerHTML='<span class="craft-cat-ico">'+l.icon+'</span><span class="craft-cat-lbl">'+l.shortLabel+"</span>",c.addEventListener("click",d=>{d.stopPropagation(),e(o)}),n.appendChild(c)}const s=document.createElement("button");s.type="button",s.id="craft-chair-btn",s.className="craft-cat-btn craft-chair-btn",s.dataset.action="craft-chair",s.title="Snickra en köksstol som placeras framför köksbordet (Gratis i testläge)",s.setAttribute("aria-label","Snickra stol"),s.innerHTML='<span class="craft-cat-ico">🪑</span><span class="craft-cat-lbl">Snickra stol</span><span class="craft-chair-badge">Gratis · 0/2</span>',s.addEventListener("click",o=>{o.stopPropagation(),t&&t()}),n.appendChild(s),this.chairBtn=s;for(const o of["pointerdown","pointerup","click"])n.addEventListener(o,l=>l.stopPropagation());document.getElementById("app").appendChild(n),this.root=n}setChairProgress(e,t,n=!1){const r=this.chairBtn.querySelector(".craft-chair-badge"),s=e>=t;r&&(r.textContent=s?e+"/"+t+" Klar":"Gratis · "+e+"/"+t),this.chairBtn.classList.toggle("done",s),this.chairBtn.classList.toggle("active",n&&!s)}setSelected(e){this.selected=e,this.root.querySelectorAll(".craft-cat-btn[data-craft]").forEach(t=>{const n=t.dataset.craft===e;t.classList.toggle("active",n),t.setAttribute("aria-pressed",n?"true":"false")})}getSelected(){return this.selected}setVisible(e){e!==this.visible&&(this.visible=e,this.root.classList.toggle("hidden",!e))}isVisible(){return this.visible}}const Li="../assets/animations/",di=document.getElementById("scene"),ui=new mx({canvas:di,antialias:!0,powerPreference:"high-performance"});ui.setPixelRatio(Math.min(window.devicePixelRatio||1,2));ui.setSize(window.innerWidth,window.innerHeight);ui.outputColorSpace=Ft;ui.toneMapping=Su;ui.toneMappingExposure=1.06;ui.shadowMap.enabled=!0;ui.shadowMap.type=xu;const Bt=new pp,mh=new Fe("#d8cdb8"),Zx=new Fe("#cfdbe3"),Yx=new Fe("#121b2a");Bt.background=mh.clone();Bt.fog=new hc("#d8cdb8",.014);const on=new mn(34,window.innerWidth/window.innerHeight,.5,95),gh=new Ap(16774366,7037e3,.92);Bt.add(gh);const xn=new Pp(16770749,1.55);xn.position.set(14,21,12);xn.castShadow=!0;xn.shadow.mapSize.set(1024,1024);xn.shadow.camera.left=-18;xn.shadow.camera.right=18;xn.shadow.camera.top=16;xn.shadow.camera.bottom=-16;xn.shadow.camera.near=2;xn.shadow.camera.far=52;xn.shadow.bias=-8e-4;Bt.add(xn);const qe=new ph,Ji=qe.get();let Ye=Ms(Ji.currentBaseId);Ye.mirrorX;const or=new wp,Ds=gx();let ke=uh(Ds,or,Ye.id,qe.getBuildingTiers(Ye.id),qe.getFlexRooms(Ye.id));Bt.add(ke.root);const et=new zx;for(const i of ke.anchors)et.register(i);Bt.add(et.fxGroup);const ru=new Set(["idle","walk","sleep","chop","cook","carry","carry_slow","carry_box","place_box","eat","craft","radio","craft_wood","craft_electronics","craft_textile","craft_items"]),su=new Set(["idle","walk","eat","craft"]),Ae=new vc(or,{idle:{url:Li+"life/player-idle-strip.webp",frames:6,fps:4.5},walk:{url:Li+"life/player-walk-strip.webp",frames:6,fps:8},chop:{url:"./sprites/player-chop-strip.webp",frames:4,fps:6.5},cook:{url:"./sprites/player-stove-strip.webp",frames:4,fps:4.8},carry:{url:"./sprites/player-carry-strip.webp",frames:4,fps:7.5},carry_slow:{url:"./sprites/player-carry-strip.webp",frames:4,fps:5.4},carry_box:{url:"./sprites/player-carry-box-strip.webp",frames:8,fps:6.5},place_box:{url:"./sprites/player-place-box-strip.webp",frames:6,fps:3.6,loop:!1},eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6},craft:{url:"./sprites/player-workshop-strip.webp",frames:4,fps:5.5},..._x,radio:{url:"./sprites/player-radio-strip.webp",frames:4,fps:4.2},sleep:{url:"./sprites/player-sleep-strip.webp",frames:4,fps:1.6}},"idle",1.88,Ds.contactShadow,.54);Ae.group.position.set(Ye.spawns.player.x,.28,Ye.spawns.player.z);Bt.add(Ae.group);const Be=new vc(or,{idle:{url:Li+"life/erik-idle-strip.webp",frames:6,fps:4.5},walk:{url:Li+"life/erik-walk-strip.webp",frames:6,fps:8},eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8},craft:{url:"./sprites/erik-workshop-strip.webp",frames:4,fps:5.5}},"idle",1.92,Ds.contactShadow,.54);Be.group.position.set(Ye.spawns.erik.x,0,Ye.spawns.erik.z);Bt.add(Be.group);const Hn=new vc(or,{idle:{url:Li+"life/cat-tabby-idle-strip.webp",frames:6,fps:3.5},walk:{url:Li+"life/cat-tabby-roam-strip.webp",frames:8,fps:8}},"idle",.86,Ds.contactShadow,.28);Hn.group.position.set(Ye.spawns.cat.x,.28,Ye.spawns.cat.z);Bt.add(Hn.group);const Ei=new eh(or,{...xx,portraitUrl:Li+"life/player-idle-strip.webp"}),Ti=new eh(or,{...vx,portraitUrl:Li+"life/erik-idle-strip.webp"});Bt.add(Ei.group);Bt.add(Ti.group);function qx(){var r,s,o,l;const i=Ln;if(Ei.group.visible=i,Ti.group.visible=i,(r=Ae.setBodyVisible)==null||r.call(Ae,!i),(s=Be.setBodyVisible)==null||s.call(Be,!i),ke.setSeatedBodiesHidden(i),!i)return;const e=ke.getSeatedPositions(),t=e.player??{x:Ae.group.position.x,z:Ae.group.position.z},n=e.erik??{x:Be.group.position.x,z:Be.group.position.z};Ei.placeAt(t.x,t.z,.28),Ti.placeAt(n.x,n.z,.28),Ei.setFacingLeft(((o=Ae.getFlipX)==null?void 0:o.call(Ae))??!1),Ti.setFacingLeft(((l=Be.getFlipX)==null?void 0:l.call(Be))??!1),Ei.update(on),Ti.update(on)}const ai=new yt(new Ps(.18,.34,24),new It({color:16770227,transparent:!0,opacity:0,side:ln,depthWrite:!1}));ai.rotation.x=-Math.PI/2;ai.visible=!1;Bt.add(ai);let us=99;function $x(i,e,t){ai.position.set(i,e+.04,t),ai.scale.setScalar(.5),ai.visible=!0,us=0}const wa=[],Kx=new Cs(.12,0);function _h(i){const e=[16768931,15906155,16774624,14187594];for(let t=0;t<16;t++){const n=new yt(Kx,new It({color:e[t%e.length],transparent:!0,opacity:.9})),r=t/16*Math.PI*2+Math.random()*.4,s=1.4+Math.random()*2.1;n.position.copy(i).add(new O((Math.random()-.5)*1.6,.2,(Math.random()-.5)*1.6)),Bt.add(n),wa.push({mesh:n,vel:new O(Math.cos(r)*s,1.8+Math.random()*1.8,Math.sin(r)*s),life:0,maxLife:.65+Math.random()*.35})}}const Va=260,Aa=new Float32Array(Va*3),xh=new Float32Array(Va);for(let i=0;i<Va;i++)Aa[i*3]=(Math.random()-.5)*32,Aa[i*3+1]=Math.random()*14,Aa[i*3+2]=(Math.random()-.5)*28,xh[i]=1.1+Math.random()*1.3;const bc=new en;bc.setAttribute("position",new En(Aa,3));const Ec=new vp(bc,new Xu({color:16251903,size:.22,transparent:!0,opacity:.85,depthWrite:!1}));Ec.visible=!1;Bt.add(Ec);let Yi=!1,pn=!1,Ln=!1,ps=!1,Jt=0,Uo=0;const rt={kitchen:Ji.zoneTiers.kitchen,workshop:Ji.zoneTiers.workshop,bedroom:Ji.zoneTiers.bedroom,yard:Ji.zoneTiers.yard},Jl=["Base","T1","T2"],jx={kitchen:"Kitchen",workshop:"Workshop",bedroom:"Bedroom & Radio",yard:"Yard"},ko=document.getElementById("toast"),vh=document.getElementById("hint"),hs=document.getElementById("btn-action");let au=0;function tt(i){ko.textContent=i,ko.classList.add("show"),vh.classList.add("faded"),window.clearTimeout(au),au=window.setTimeout(()=>ko.classList.remove("show"),2e3)}function Sh(){document.querySelectorAll(".upg-btn").forEach(i=>{const e=i.dataset.zone,t=rt[e];ke.setZoneTier(e,t),i.dataset.tier=String(t);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=Jl[t])})}const Wa=new Wx(qe,{onAdvanceDay:()=>{const{summary:i}=qe.advanceDay(pn);tt(i)},onResetState:()=>{qe.reset();const i=qe.get();for(const e of["kitchen","workshop","bedroom","yard"])rt[e]=i.zoneTiers[e];ei=!1,Un=!1,ke.setMealServed(!1),Kr(),Sh(),tt("Testdata nollställd (Dag 1)")}}),Nr=new Xx(i=>{Cc(i)},()=>{Mh()});function Kr(i){const e=qe.getCraftedChairs();ke.setCraftedChairs(e);const t=i!==void 0?i:Ct==="craft_chair";Nr.setChairProgress(e,ji,t)}Sh();ke.setMealServed(Ji.tableMealServed);Kr(!1);document.querySelectorAll(".upg-btn").forEach(i=>{i.addEventListener("click",()=>{const e=i.dataset.zone,t=(rt[e]+1)%3;if(!qe.payUpgradeIfEnabled(e,t)){tt("För lite resurser (slå på Gratis i testläge i Bas-fliken)");return}rt[e]=t,qe.setZoneTier(e,t),ke.setZoneTier(e,t),fe&&fe.zone===e&&t<fe.minTier&&(et.releaseByOccupant("player"),fe=null,Ae.setAnim("idle")),ht&&ht.zone===e&&t<ht.minTier&&(ht=null),Ve&&Ve.zone===e&&t<Ve.minTier&&(et.releaseByOccupant("erik"),Ve=null,Be.setAnim("idle")),ft&&ft.zone===e&&t<ft.minTier&&(ft=null),i.dataset.tier=String(t);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=Jl[t]),_h(ke.zoneCenters[e]),tt(`${jx[e]} → ${Jl[t]}`)})});const Fo=document.getElementById("btn-night"),No=document.getElementById("btn-snow"),Bo=document.getElementById("btn-cam");Fo.addEventListener("click",()=>{Yi=!Yi,Fo.setAttribute("aria-pressed",String(Yi)),Fo.innerHTML=Yi?'<span class="ico">☾</span><span class="lbl">Night</span>':'<span class="ico">☀</span><span class="lbl">Day</span>',tt(Yi?"Night · Warm lanterns lit":"Swedish afternoon sun")});No.addEventListener("click",()=>{pn=!pn,No.setAttribute("aria-pressed",String(pn)),No.innerHTML=pn?'<span class="ico">❄</span><span class="lbl">Winter</span>':'<span class="ico">❄</span><span class="lbl">Summer</span>',ke.setSnow(pn),Ec.visible=pn,tt(pn?"Winter snow settled":"Summer meadow restored")});Bo.addEventListener("click",()=>{Ln=!Ln,Bo.setAttribute("aria-pressed",String(Ln)),Bo.innerHTML=Ln?'<span class="ico">◎</span><span class="lbl">Tactical</span>':'<span class="ico">⌂</span><span class="lbl">Base Cam</span>',ke.tacticalGroup.visible=Ln,tt(Ln?"Tactical Cam · Sight cone & cover":"Base Cam · 2.5D cutaway")});let Mn=[],ht=null,fe=null;const ou=3.6;let Zt="none",qi=0,ei=Ji.tableMealServed,Un=!1,Qi=0;const Jx=2.8,Ql=4.5;let ii=0;const lu=["P4 Beredskap: Solstormen bedarrar över Närke — klart och lugnt väder väntas imorgon.","Kortvåg: En gård nära Hallsberg meddelar att vägen söderut är farbar.","Kortvåg: Sprakig dragspelsmusik från en amatörradio i Örebro — stämningen stiger!","P4 Beredskap: Håll ved och vatten redo, nattfrosten dröjer sig kvar över slätten."],jr=document.createElement("div");jr.id="radio-progress";jr.style.cssText="position:fixed;left:50%;bottom:88px;transform:translateX(-50%);z-index:25;display:none;align-items:center;gap:10px;padding:7px 14px;border-radius:999px;background:rgba(42,30,20,0.88);border:1px solid rgba(235,186,102,0.55);color:#f8edd8;font:600 13px/1.2 system-ui,-apple-system,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,0.35);pointer-events:none;backdrop-filter:blur(4px);";jr.innerHTML='<span>📻 Lyssnar på radion</span><span style="width:92px;height:7px;border-radius:999px;background:rgba(255,240,200,0.18);overflow:hidden;display:inline-block;"><span id="radio-progress-fill" style="display:block;height:100%;width:0%;background:linear-gradient(90deg,#e6a84a,#ffe596);border-radius:999px;transition:width 80ms linear;"></span></span>';document.body.appendChild(jr);const Qx=jr.querySelector("#radio-progress-fill");function Br(){const i=(fe==null?void 0:fe.id)==="radio"&&Mn.length===0&&ii>0;if(jr.style.display=i?"flex":"none",i){const e=Math.max(0,Math.min(100,(Ql-ii)/Ql*100));Qx.style.width=e.toFixed(1)+"%"}}function ev(){ii=0,Br();const i=qe.completeRadioScan("player"),e=lu[(i.signals-1)%lu.length],t=i.leveledUp?" · Överlevnad NIVÅ UPP!":"";tt(`📻 ${e} (+10 Humör · +25 XP)${t}`),et.releaseByOccupant("player"),fe=null,ke.setStationOccupied("radio",null),Ae.group.visible=!0,Ae.setAnim("idle")}let Ct="none",er=0,Cn="wood",zo="wood",cs=0,Es=[...Ye.spawns.erikSpots];const tv=["workbench","well","utekok"],nv=.72,iv=2.5;let fn=[],ft=null,Ve=null,Qn=1.6,nr=0;function Tc(i){((Ve==null?void 0:Ve.id)===i||(ft==null?void 0:ft.id)===i)&&(et.releaseByOccupant("erik"),Ve=null,ft=null,nr=(nr+1)%Es.length,fn=bi({x:Be.group.position.x,z:Be.group.position.z},Es[nr]),Qn=2.6)}function wc(i){return i==="table_seat_front_left"?qe.getCraftedChairs()>=1:i==="table_seat_front_right"?qe.getCraftedChairs()>=2:!0}function Ac(i,e){let t=null,n=1/0;for(const r of hh){if(!wc(r))continue;const s=et.get(r);if(!s)continue;const o=e!=="player"&&((fe==null?void 0:fe.id)===r||(ht==null?void 0:ht.id)===r),l=e!=="erik"&&((Ve==null?void 0:Ve.id)===r||(ft==null?void 0:ft.id)===r);if(o||l)continue;const c=Math.hypot(i.x-s.standPos.x,i.z-s.standPos.z);c<n&&(n=c,t=s)}return t}function rv(){return jt(Ve==null?void 0:Ve.id)||jt(ft==null?void 0:ft.id)}function sv(){const i=Ac({x:Be.group.position.x,z:Be.group.position.z},"erik");i&&(et.releaseByOccupant("erik"),Ve=null,ft=i,fn=bi({x:Be.group.position.x,z:Be.group.position.z},i.standPos))}function yh(){if(qe.get().tableMealServed||ei)return tt("Mat står redan på bordet — ät upp den först!"),!1;const i=et.get("counter");return i?(Zt="chop",qi=0,_n(i.standPos,i,!0),tt("Går till bänken för att laga mat..."),!0):!1}function Rc(i){Cn=i,Nr.setSelected(i)}function Cc(i){i&&fh(i)&&Rc(i);const e=et.get("workbench");return e?rt[e.zone]<e.minTier?(_n(e.standPos,null),tt(e.coldMessage),!1):(Ct="craft",er=0,_n(e.standPos,e,!1,!0),Kr(),tt(Dr[Cn].startToast),!0):!1}function Mh(){if(qe.getCraftedChairs()>=ji)return tt("Köksbordet har redan 2 snickrade stolar framför bordet (2/2)"),!1;const i=et.get("workbench");return i?rt[i.zone]<i.minTier?(_n(i.standPos,null),tt("Uppgradera Verkstad till T1 (gratis) för att snickra stolar"),!1):(Rc("wood"),Ct="craft_chair",er=0,_n(i.standPos,i,!1,!0),Kr(),tt("Går till arbetsbänken för att snickra en köksstol (Gratis)..."),!0):!1}function Pc(){return ei||qe.get().tableMealServed}function av(i){if(!Pc())return!1;if(Un&&(!i||(fe==null?void 0:fe.id)===i||(ht==null?void 0:ht.id)===i))return!0;let e=null;if(i&&jt(i)&&wc(i)&&(e=et.get(i)??null),e||(e=Ac({x:Ae.group.position.x,z:Ae.group.position.z},"player")),!e){if(e=et.get("table_seat_left")??null,!e)return!1;Tc(e.id)}return _n(e.standPos,e),Un=!0,Qi=0,tt("Sätter sig och äter varm gryta"),!0}function ov(){if(Un=!1,Qi=0,ii=0,Br(),Pc()){const i=rv();qe.eatTableMeal("player",!i),i||(ei=!1,ke.setMealServed(!1)),tt("Mätt & varm (+Hunger, +Energi)")}et.releaseByOccupant("player"),fe=null,Ae.setAnim("idle")}function _n(i,e=null,t=!1,n=!1){Un=!1,Qi=0,t||(Zt="none",qi=0),n||(Ct="none",er=0),et.releaseByOccupant("player"),fe=null,ht=e,e&&Tc(e.id);const r=(e==null?void 0:e.id)==="counter"||(e==null?void 0:e.id)==="stove";Mn=bi({x:Ae.group.position.x,z:Ae.group.position.z},i,r);const s=Ga(i)==="yard"?0:.28;$x(i.x,s,i.z),vh.classList.add("faded")}function Lc(i){if(i==="counter"||i==="stove")return yh();if(i==="workbench")return Cc();if(jt(i)&&!wc(i))return tt("Snickra en stol vid arbetsbänken först"),!1;if((i==="table_serve"||jt(i))&&Pc())return av(jt(i)?i:void 0);const e=et.get(i);return e?rt[e.zone]<e.minTier?(_n(e.standPos,null),tt(e.coldMessage),!1):(_n(e.standPos,e),tt(`Walking to ${e.label}`),!0):!1}let Pn=null;hs.addEventListener("click",()=>{Pn&&Lc(Pn.id)});const cu=[{x:-3.2,z:-.7},{x:4.1,z:-1.7},{x:1.8,z:.8},{x:-1.4,z:3.9}];let Oo=[],Ho=1.6,Go=0;function du(){const i=(fe==null?void 0:fe.id)??(ht==null?void 0:ht.id);return i==="counter"||i==="stove"}function Vo(i,e,t,n,r=!1){if(e.length===0)return!1;const s=e[0],o=s.x-i.group.position.x,l=s.z-i.group.position.z,c=Math.hypot(o,l);Math.abs(o)>.04&&i.setFlipX(o<0),c<=t*n+.04?(i.group.position.x=s.x,i.group.position.z=s.z,e.shift()):(i.group.position.x+=o/c*t*n,i.group.position.z+=l/c*t*n);const d=bs({x:i.group.position.x,z:i.group.position.z},r);i.group.position.x=d.x,i.group.position.z=d.z;const u=Ga(d)==="yard"?0:.28;return i.group.position.y+=(u-i.group.position.y)*Math.min(1,n*12),e.length>0}const Vn=new O(0,.4,.3);let Zr=window.innerWidth<520?1.62:1.32;function ec(){Vn.x=Math.max(-14,Math.min(14,Vn.x)),Vn.z=Math.max(-10,Math.min(11,Vn.z)),Zr=Math.max(.62,Math.min(2.35,Zr))}function bh(i){Uo+=((Ln?1:0)-Uo)*Math.min(1,i*5.5);const t=new O(0,14.5,16.5),n=new O(0,22,6.2),r=t.lerp(n,Uo).multiplyScalar(Zr);on.position.copy(Vn).add(r),on.lookAt(Vn.x,.2,Vn.z)}const Wo=new Dp,Xo=new Ke,Nn=new Map;let ir=null,tr=null,Ts=!1,zr=0;function lv(i,e){const t=di.getBoundingClientRect();Xo.x=(i-t.left)/t.width*2-1,Xo.y=-((e-t.top)/t.height)*2+1,Wo.setFromCamera(Xo,on);const n=[];for(const o of et.all())for(const l of o.hitMeshes){let c=!0,d=l;for(;d;){if(!d.visible){c=!1;break}d=d.parent}c&&n.push(l)}const r=Wo.intersectObjects(n,!1);if(r.length>0){const o=r[0].object.userData.station;if(et.get(o)){Lc(o);return}}const s=Wo.intersectObjects(ke.walkableMeshes,!1);if(s.length>0){const o=s[0].point;_n({x:o.x,z:o.z},null)}}di.addEventListener("pointerdown",i=>{if(!Wa.isDrawerOpen()){if(di.setPointerCapture(i.pointerId),Nn.set(i.pointerId,{x:i.clientX,y:i.clientY}),Nn.size===1)ir={x:i.clientX,y:i.clientY},tr={x:i.clientX,y:i.clientY},Ts=!1;else if(Nn.size===2){const e=[...Nn.values()];zr=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y),Ts=!0}}});di.addEventListener("pointermove",i=>{if(Nn.has(i.pointerId)){if(Nn.set(i.pointerId,{x:i.clientX,y:i.clientY}),Nn.size===2){const e=[...Nn.values()],t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);zr>0&&(Zr*=zr/Math.max(10,t),ec()),zr=t;return}if(ir&&tr){if(Math.hypot(i.clientX-ir.x,i.clientY-ir.y)>9&&(Ts=!0),Ts){const t=i.clientX-tr.x,n=i.clientY-tr.y,r=.024*Zr;Vn.x-=t*r,Vn.z-=n*r,ec()}tr={x:i.clientX,y:i.clientY}}}});di.addEventListener("pointerup",i=>{Nn.delete(i.pointerId),Nn.size===0&&(!Ts&&ir&&lv(i.clientX,i.clientY),ir=null,tr=null,zr=0)});di.addEventListener("pointercancel",i=>{Nn.delete(i.pointerId),ir=null,tr=null,zr=0});di.addEventListener("wheel",i=>{i.preventDefault(),Zr*=i.deltaY>0?1.07:.93,ec()},{passive:!1});window.addEventListener("resize",()=>{on.aspect=window.innerWidth/window.innerHeight,on.updateProjectionMatrix(),ui.setSize(window.innerWidth,window.innerHeight)});const cv={0:new Fe(11708828),1:new Fe(14143166),2:new Fe(15590095)},dv={0:new Fe(4871531),1:new Fe(6581373),2:new Fe(8156786)},uv=new Fe(16578282),hv=new Fe(14542576),fv=new Fe(6190745),pv=new Fe(16754773),mv=new Fe(16743994),Zo=new Fe,uu=new Fe;function Eh(i,e,t){const n=Ga({x:i,z:e});if(n==="yard")Zo.copy(pn?hv:uv).lerp(fv,Jt);else{const o=rt[n];Zo.copy(cv[o]).lerp(dv[o],Jt)}let r=0,s=!1;for(const o of ke.warmLights){if(o.light.intensity<=.05||o.light.parent&&!o.light.parent.visible||o.zone==="yard"!==(n==="yard"))continue;const c=i-o.light.position.x,d=e-o.light.position.z,u=c*c+d*d,h=Math.max(3.2,o.light.distance*.85);if(u<h*h){const f=Math.sqrt(u),x=Math.pow(1-f/h,1.5)*Math.min(1,o.light.intensity/3);o.zone==="kitchen"&&rt.kitchen===0&&x>r&&(s=!0),r=Math.min(.78,r+x*(.42+Jt*.36))}}if(t.copy(Zo),r>.01){const o=s?mv:pv;t.lerp(o,r*.55),t.r=Math.min(1.08,t.r+r*.22),t.g=Math.min(1.02,t.g+r*.13),t.b=Math.min(.96,t.b+r*.04)}return n==="yard"?Si.lerp(.78,.42,Jt):Si.lerp(.72,.48,Jt)}function gv(i,e){return Eh(i.x,i.z,e)}function Yo(i,e){const t=Eh(i.group.position.x,i.group.position.z,uu);i.setLighting(uu,t,e)}let hu=performance.now(),Hi=0;const qo=new Fe;function Th(i){var k,F;requestAnimationFrame(Th);const e=Math.min(.05,(i-hu)/1e3);hu=i,Hi+=e,bh(e),Jt+=((Yi?1:0)-Jt)*Math.min(1,e*3.8);const n=pn?Zx:mh;qo.copy(n).lerp(Yx,Jt),Bt.background.copy(qo),Bt.fog.color.copy(qo),xn.intensity=Si.lerp(pn?1.45:1.55,.14,Jt),xn.color.setRGB(Si.lerp(1,.48,Jt),Si.lerp(.9,.58,Jt),Si.lerp(.75,.85,Jt)),gh.intensity=Si.lerp(.92,.21,Jt),ke.setNight(Jt);const r=et.getActiveStationIds();ke.setActiveStations(r);const s=r.has("stove"),o=r.has("workbench"),l=r.has("utekok");for(const w of ke.warmLights){const M=(!w.light.parent||w.light.parent.visible)&&rt[w.zone]>=w.minTier,N=1+Math.sin(Hi*7.5+w.light.position.x*2)*w.flicker*.25+Math.sin(Hi*13.2)*w.flicker*.12,q=w.zone==="kitchen"?rt.kitchen===0?.48:rt.kitchen===1?.54:.6:w.zone==="workshop"&&o?.55:.18,$=Si.lerp(q,1.35,Jt);let se=1;w.zone==="kitchen"&&s&&(se=rt.kitchen===0?1.48:1.25),w.zone==="workshop"&&o&&(se=1.38),w.zone==="yard"&&l&&w.light.position.x<-5&&(se=1.32),w.light.intensity=M?w.baseIntensity*$*N*se:0}const c=Ct==="carry_store";if(Vo(Ae,Mn,c?ou*nv:ou,e,du()))Ae.setAnim(c?"carry_box":Zt==="carry_serve"?"carry":"walk");else if(ht)if(rt[ht.zone]>=ht.minTier)if(Tc(ht.id),et.reserve(ht.id,"player"),fe=ht,ht=null,Ae.setFlipX(nu(fe)),Ae.setAnim(pa(fe.verb,ru,{tier:rt[fe.zone],anchor:fe,craftCategory:Cn})),tt(fe.id==="workbench"?Ct==="craft_chair"?"Snickrar en ny köksstol vid arbetsbänken...":Dr[Cn].workToast:fe.activeToast(rt[fe.zone])),Zt==="chop"&&fe.id==="counter")qi=3.4;else if(Zt==="cook"&&fe.id==="stove")qi=3.8;else if(Un&&jt(fe.id))Qi=Jx,Ae.setAnim("eat");else if(Zt==="carry_serve"&&fe.id==="table_serve"){const w=qe.completeMealCook(rt.kitchen);ei=!0,ke.setMealServed(!0);const v=w.leveledUp?" · Matlagning NIVA UPP!":"";tt(`Mat serverad! +${w.yieldMeals} Måltid (+28 XP)${v}`),sv(),Zt="served_pause",qi=1.1}else if((Ct==="craft"||Ct==="craft_chair")&&fe.id==="workbench")er=Ct==="craft_chair"?3.2:3.6;else if(Ct==="carry_store"&&fe.id==="hall_storage"){const w=qe.completeWorkbenchCraft("player",rt.workshop);ke.setCraftStored(!1),Ae.setAnim("place_box");const v=w.unlockedGear?` · Ny: ${w.unlockedGear}!`:"";tt(`${Dr[Cn].doneToast} +${w.virkeGain} Virke (+${Dr[Cn].xp} XP)${v}`),Ct="stored_pause",er=iv}else fe.id==="radio"?(ii=Ql,Br()):(fe.id==="well"||fe.id==="bed"||fe.id==="utekok")&&(cs=2.8);else tt(ht.coldMessage),ht=null,fe=null,Zt="none",Ae.setAnim("idle");else if(fe)if(rt[fe.zone]>=fe.minTier){if(Ct==="stored_pause"&&fe.id==="hall_storage"?Ae.setAnim("place_box"):Ae.setAnim(Un&&jt(fe.id)?"eat":pa(fe.verb,ru,{tier:rt[fe.zone],anchor:fe,craftCategory:Cn})),Un&&jt(fe.id)&&(Qi-=e,Qi<=0&&ov()),fe.id==="radio"&&ii>0&&(ii-=e,Br(),ii<=0&&ev()),cs>0&&(cs-=e,cs<=0&&fe)){const w=fe.id;if(w==="workbench"){const v=qe.completeWorkbenchCraft("player",rt.workshop),M=v.unlockedGear?` · Ny: ${v.unlockedGear}!`:"";tt(`+${v.virkeGain} Virke (+24 Snickeri XP)${M}`)}else if(w==="well"){const v=qe.completeWellDraw("player",rt.yard);tt(`+${v.waterGain} Vatten (+18 Överlevnad XP)`)}else if(w==="radio"){const v=qe.completeRadioScan("player");tt(`Radiosignal #${v.signals} mottagen! (+25 Överlevnad XP)`)}else if(w==="bed")qe.completeBedRest("player",rt.bedroom),tt("Utvilad! +Energi & +Värme");else if(w==="utekok"){const v=qe.completeMealCook(rt.yard);tt(`Utekök klart! +${v.yieldMeals} Måltider (+28 XP)`)}cs=4.2}if(Zt!=="none"&&(qi-=e,qi<=0))if(Zt==="chop"){const w=et.get("stove");w&&(Zt="cook",_n(w.standPos,w,!0))}else if(Zt==="cook"){const w=et.get("table_serve");w&&(Zt="carry_serve",_n(w.standPos,w,!0),tt("Carrying hot stew to the kitchen table..."))}else Zt==="served_pause"&&(et.releaseByOccupant("player"),fe=null,Zt="none",Ae.setAnim("idle"));if(Ct!=="none"&&(er-=e,er<=0))if(Ct==="craft"){const w=et.get("hall_storage");w&&(Ct="carry_store",_n(w.standPos,w,!1,!0),tt(Dr[Cn].carryToast))}else if(Ct==="craft_chair"){const w=qe.completeChairCraft("player");Ct="none",et.releaseByOccupant("player"),fe=null,Ae.setAnim("idle"),Kr();const v=w.craftedChairs===1?"table_seat_front_left":"table_seat_front_right",M=ke.getSeatSurface(v);M&&_h(new O(M.seatCenter.x,M.seatTopY+.35,M.seatCenter.z));const N=w.leveledUp?" · Snickeri NIVÅ UPP!":"";tt("Ny köksstol placerad framför bordet! ("+w.craftedChairs+"/"+w.maxChairs+" · +"+w.xp+" XP)"+N)}else Ct==="stored_pause"&&(ke.setCraftStored(!0),et.releaseByOccupant("player"),fe=null,Ct="none",Ae.setAnim("idle"))}else et.releaseByOccupant("player"),fe=null,Zt="none",Ae.setAnim("idle");else Ae.setAnim("idle");{const w=et.get("workbench"),v=!!w&&rt[w.zone]>=w.minTier,M=(fe==null?void 0:fe.id)==="workbench"||(ht==null?void 0:ht.id)==="workbench",N=(Ve==null?void 0:Ve.id)==="workbench",q=(Pn==null?void 0:Pn.id)==="workbench",$=Ct==="craft"||Ct==="craft_chair",se=v&&!Wa.isDrawerOpen()&&(q||M||$);Nr.setVisible(se),Nr.setChairProgress(qe.getCraftedChairs(),ji,Ct==="craft_chair");const oe=M||$?Cn:N?zo:Cn,ae=(fe==null?void 0:fe.id)==="workbench"||(Ve==null?void 0:Ve.id)==="workbench";ke.setCraftCategoryProps(oe,v&&ae),ke.setWorkbenchCrafting(v&&ae),et.setCraftCategory(oe)}let u=null,h=2.45;for(const w of et.all()){if(jt(w.id)||w.id==="table_serve"||rt[w.zone]<w.minTier)continue;const v=Math.hypot(Ae.group.position.x-w.standPos.x,Ae.group.position.z-w.standPos.z);v<h&&(h=v,u=w)}if(Pn=u,Pn&&!fe?((Pn.id==="counter"||Pn.id==="stove")&&(qe.get().tableMealServed||ei)?hs.textContent="Mat står på bordet":hs.textContent=Pn.actionLabel(rt[Pn.zone]),hs.classList.remove("hidden")):hs.classList.add("hidden"),fn.length>0){const w=jt(ft==null?void 0:ft.id)?2.85:1.85;Vo(Be,fn,w,e),Be.setAnim("walk")}else if(ft)if(jt(ft.id)&&((fe==null?void 0:fe.id)===ft.id||(ht==null?void 0:ht.id)===ft.id)){const w=Ac({x:Be.group.position.x,z:Be.group.position.z},"erik");w?(ft=w,fn=bi({x:Be.group.position.x,z:Be.group.position.z},w.standPos)):(ft=null,Qn=1.5)}else rt[ft.zone]>=ft.minTier&&et.reserve(ft.id,"erik")?(Ve=ft,ft=null,Be.setFlipX(nu(Ve)),Be.setAnim(pa(Ve.verb,su,{tier:rt[Ve.zone],anchor:Ve,craftCategory:zo})),jt(Ve.id)?(Qn=9.5,tt("Erik sat down to enjoy the warm stew!")):Qn=5.5+Math.random()*2.5):(ft=null,Qn=1.2);else if(Be.setAnim(Ve?pa(Ve.verb,su,{tier:rt[Ve.zone],anchor:Ve,craftCategory:zo}):"idle"),Qn-=e,Qn<=0){if(Ve){if(jt(Ve.id)&&(ei||qe.get().tableMealServed)){const v=Un||jt(fe==null?void 0:fe.id)||jt(ht==null?void 0:ht.id),M=qe.eatTableMeal("erik",!v);v||(ei=!1,ke.setMealServed(!1)),tt(`Erik åt upp grytan! +${M.hungerGain} Hunger, +${M.humorGain} Humör`)}else if(Ve.id==="workbench"){const v=qe.completeWorkbenchCraft("erik",rt.workshop);tt(`Erik snickrade: +${v.virkeGain} Virke`)}else if(Ve.id==="well"){const v=qe.completeWellDraw("erik",rt.yard);tt(`Erik hämtade vatten: +${v.waterGain} Vatten`)}et.releaseByOccupant("erik"),Ve=null}const w=Math.random()<.72?et.pickNpcAnchor("erik",rt,tv):null;w?(ft=w,fn=bi({x:Be.group.position.x,z:Be.group.position.z},w.standPos)):(nr=(nr+1)%Es.length,fn=bi({x:Be.group.position.x,z:Be.group.position.z},Es[nr]),Qn=3+Math.random()*2.2)}Ct==="stored_pause"&&(fe==null?void 0:fe.id)==="hall_storage"?(Ae.setAnim("place_box"),Ae.setPlaybackRate(1),Ae.getFrame()>=3&&ke.setCraftStored(!0)):Ae.setPlaybackRate(1),ke.setStationOccupied("workbench",null);let f=!1,m=!1;for(const w of hh){const v=(fe==null?void 0:fe.id)===w&&Mn.length===0?{occupant:"player",variant:"eat"}:(Ve==null?void 0:Ve.id)===w&&fn.length===0?{occupant:"erik",variant:"eat"}:null;ke.setStationOccupied(w,v),(v==null?void 0:v.occupant)==="player"&&(f=!0),(v==null?void 0:v.occupant)==="erik"&&(m=!0)}const x=(fe==null?void 0:fe.id)==="radio"&&Mn.length===0&&rt.bedroom>=1?{occupant:"player",variant:"radio"}:null;ke.setStationOccupied("radio",x),x&&(f=!0),Br(),Ae.group.visible=!f,Be.group.visible=!m;const b=Mn.length===0&&fe?ke.getWorktopSurface(fe.id):null,_=fn.length===0&&Ve?ke.getWorktopSurface(Ve.id):null,p=(fe==null?void 0:fe.id)==="workbench"&&Mn.length===0,R=(Ve==null?void 0:Ve.id)==="workbench"&&fn.length===0,C=Ct==="stored_pause"&&(fe==null?void 0:fe.id)==="hall_storage"&&Mn.length===0,E=((fe==null?void 0:fe.id)==="counter"||(fe==null?void 0:fe.id)==="stove")&&Mn.length===0;qd(Ae,p||C||E),qd(Be,R),b&&(p||C||(fe==null?void 0:fe.id)==="counter"||(fe==null?void 0:fe.id)==="stove")&&(Ae.group.position.x=b.standPos.x,Ae.group.position.z=b.standPos.z,Ae.setFlipX(b.facingFlipX)),_&&R&&(Be.group.position.x=_.standPos.x,Be.group.position.z=_.standPos.z,Be.setFlipX(_.facingFlipX));{const w=Ae.group.position,v=Be.group.position,M=v.x-w.x,N=v.z-w.z,q=Math.hypot(M,N);if(q>.001&&q<.72&&Mn.length===0&&fn.length===0){const oe=(.72-q)*.5,ae=M/q,he=N/q;Ve?fe||(w.x-=ae*oe,w.z-=he*oe):(v.x+=ae*oe,v.z+=he*oe)}const $=bs({x:w.x,z:w.z},du());w.x=$.x,w.z=$.z;const se=bs({x:v.x,z:v.z});v.x=se.x,v.z=se.z}if(!f&&Mn.length===0&&(fe==null?void 0:fe.id)==="bed"?(Ae.setAnim("sleep"),ke.applyBedRest(Ae,!0),ps=!0):ps&&(ke.applyBedRest(Ae,!1),ps=!1,Ae.group.position.y=Ga({x:Ae.group.position.x,z:Ae.group.position.z})==="yard"?0:.28,Ae.getAnim()==="sleep"&&Ae.setAnim("idle")),Oo.length>0?(Vo(Hn,Oo,1.45,e),Hn.setAnim("walk")):(Hn.setAnim("idle"),Ho-=e,Ho<=0&&(Go=(Go+1)%cu.length,Oo=bi({x:Hn.group.position.x,z:Hn.group.position.z},cu[Go]),Ho=2.8+Math.random()*3)),Yo(Ae,e),Yo(Be,e),Yo(Hn,e),Ae.update(e,on),Be.update(e,on),Hn.update(e,on),ke.updateStationStates(e,on,gv),ke.updateProps(Hi,on),et.update(e,Hi,rt),window.__hd2dState={currentBaseId:Ye.id,currentBaseName:Ye.name,playerAnim:Ae.getAnim(),playerFrame:Ae.getFrame(),playerPos:{x:+Ae.group.position.x.toFixed(2),z:+Ae.group.position.z.toFixed(2)},playerWallViolation:Kd({x:Ae.group.position.x,z:Ae.group.position.z}),erikPos:{x:+Be.group.position.x.toFixed(2),z:+Be.group.position.z.toFixed(2)},erikWallViolation:Kd({x:Be.group.position.x,z:Be.group.position.z}),zoneTiers:{...rt},isNight:Yi,workingStation:(fe==null?void 0:fe.id)??null,erikStation:(Ve==null?void 0:Ve.id)??null,erikAnim:Be.getAnim(),mealStep:Zt,mealServed:ei,playerEatingMeal:Un,playerEatTimer:+Qi.toFixed(2),workshopStep:Ct,craftCategory:Cn,craftedChairs:qe.getCraftedChairs(),craftPickerVisible:Nr.isVisible(),activeStations:[...r],stationStates:ke.getStationStates(),playerVisible:Ae.group.visible,erikVisible:Be.group.visible,isTactical:Ln,playerIconVisible:Ei.group.visible,erikIconVisible:Ti.group.visible,playerBodyVisible:Ae.group.visible&&(((k=Ae.isBodyVisible)==null?void 0:k.call(Ae))??!0),erikBodyVisible:Be.group.visible&&(((F=Be.isBodyVisible)==null?void 0:F.call(Be))??!0),playerIconPos:{x:+Ei.group.position.x.toFixed(2),z:+Ei.group.position.z.toFixed(2)},erikIconPos:{x:+Ti.group.position.x.toFixed(2),z:+Ti.group.position.z.toFixed(2)},surfaces:ke.getSurfacesSummary()},Ln&&(ke.sightConePivot.rotation.y=Math.PI*.85+Math.sin(Hi*.75)*.52),us<.55){us+=e;const w=us/.55;ai.scale.setScalar(.6+w*1.45),ai.material.opacity=(1-w)*.85,us>=.55&&(ai.visible=!1)}for(let w=wa.length-1;w>=0;w--){const v=wa[w];if(v.life+=e,v.life>=v.maxLife){Bt.remove(v.mesh),v.mesh.material.dispose(),wa.splice(w,1);continue}v.vel.y-=4.2*e,v.mesh.position.addScaledVector(v.vel,e);const M=v.life/v.maxLife;v.mesh.scale.setScalar(1-M*.7),v.mesh.material.opacity=(1-M)*.9}if(pn){const w=bc.attributes.position;for(let v=0;v<Va;v++){let M=w.getY(v)-xh[v]*e,N=w.getX(v)+Math.sin(Hi*1.2+v)*.35*e;M<.1&&(M=13.5,N=(Math.random()-.5)*32),w.setXY(v,N,M)}w.needsUpdate=!0}qx(),ui.render(Bt,on)}window.__hd2dScene=Bt;window.__hd2dGoToStation=i=>Lc(i);window.__hd2dStartMealFlow=()=>yh();window.__hd2dProject=(i,e,t)=>{const n=new O(i,e,t).project(on),r=di.getBoundingClientRect();return{x:r.left+(n.x+1)/2*r.width,y:r.top+(1-n.y)/2*r.height}};window.__hd2dStartWorkshopFlow=i=>Cc(i);window.__hd2dStartChairCraftFlow=()=>Mh();window.__hd2dSetCraftedChairs=i=>{const e=qe.setCraftedChairs(i);return Kr(),e};window.__hd2dSetCraftCategory=i=>fh(i)?(Rc(i),!0):!1;window.__hd2dWalkPlayerTo=(i,e)=>_n({x:i,z:e},null);window.__hd2dGameState=()=>qe.get();window.__hd2dOpenSheet=i=>Wa.open(i);window.__hd2dCloseSheet=()=>Wa.close();window.__hd2dAssignErik=i=>{const e=et.get(i);return!e||rt[e.zone]<e.minTier?!1:(et.releaseByOccupant("erik"),Ve=null,ft=e,fn=bi({x:Be.group.position.x,z:Be.group.position.z},e.standPos),!0)};const $o=document.getElementById("btn-base-prev"),Ko=document.getElementById("btn-base-next"),oi=document.getElementById("btn-base-picker"),fu=document.getElementById("base-ico"),pu=document.getElementById("base-idx"),mu=document.getElementById("base-name"),Bn=document.getElementById("base-modal"),jo=document.getElementById("base-modal-body"),Jo=document.getElementById("base-modal-close");function wh(){fu&&(fu.textContent=Ye.icon),pu&&(pu.textContent=`${Ye.index}/9`),mu&&(mu.textContent=Ye.name);const i=document.querySelector('.upg-btn[data-zone="yard"] .upg-name');i&&(i.textContent=Ye.yardButtonLabel??"Yard")}function _v(){jo&&(jo.innerHTML=Mx.map(i=>{const e=i.bases.map(t=>{const n=t.id===Ye.id,r=n?'<span class="base-badge active">Aktiv</span>':t.ready?'<span class="base-badge ready">Redo</span>':'<span class="base-badge soon">Kommer snart</span>';return`<button class="base-item${n?" active":""}" type="button" data-base-id="${t.id}"${t.ready?"":" disabled"}>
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
    </section>`}).join(""),jo.querySelectorAll(".base-item[data-base-id]").forEach(i=>{i.addEventListener("click",()=>{const e=i.dataset.baseId;e&&(Za(e),Xa())})}))}function xv(){Bn&&(_v(),Bn.classList.remove("hidden"),oi==null||oi.setAttribute("aria-expanded","true"))}function Xa(){Bn&&(Bn.classList.add("hidden"),oi==null||oi.setAttribute("aria-expanded","false"))}function Za(i){const e=Ms(i);if(!e.ready)return!1;if(e.id===Ye.id)return!0;ps&&(ke.applyBedRest(Ae,!1,"bed"),ps=!1),Mn=[],ht=null,fe=null,Zt="none",Un=!1,ii=0,Br(),Ct="none",Nr.setVisible(!1),fn=[],ft=null,Ve=null,Qn=1.8,et.clear(),Bt.remove(ke.root),ke.dispose(),Ye=e,qe.setBaseId(Ye.id),Ye.mirrorX,Es=[...Ye.spawns.erikSpots],nr=0,ke=uh(Ds,or,Ye.id,qe.getBuildingTiers(Ye.id),qe.getFlexRooms(Ye.id)),Bt.add(ke.root);for(const t of ke.anchors)et.register(t);for(const t of["kitchen","workshop","bedroom","yard"])ke.setZoneTier(t,rt[t]);return ke.setSnow(pn),ke.setNight(Jt),ke.tacticalGroup.visible=Ln,ke.setCraftedChairs(qe.getCraftedChairs()),ke.setMealServed(qe.get().tableMealServed),Ae.group.visible=!0,Ae.setAnim("idle"),Ae.group.position.set(Ye.spawns.player.x,.28,Ye.spawns.player.z),Be.group.visible=!0,Be.setAnim("idle"),Be.group.position.set(Ye.spawns.erik.x,0,Ye.spawns.erik.z),Hn.group.position.set(Ye.spawns.cat.x,.28,Ye.spawns.cat.z),Vn.set(0,0,0),wh(),tt(`${Ye.icon} Bytte bas till ${Ye.name}`),!0}$o==null||$o.addEventListener("click",i=>{i.stopPropagation(),Za(ih(Ye.id,-1).id)});Ko==null||Ko.addEventListener("click",i=>{i.stopPropagation(),Za(ih(Ye.id,1).id)});oi==null||oi.addEventListener("click",i=>{i.stopPropagation(),Bn!=null&&Bn.classList.contains("hidden")?xv():Xa()});Jo==null||Jo.addEventListener("click",()=>Xa());Bn==null||Bn.addEventListener("click",i=>{i.target===Bn&&Xa()});wh();window.__hd2dSwitchBase=i=>Za(i);const Qo=document.getElementById("btn-buildings"),bn=document.getElementById("buildings-modal"),gu=document.getElementById("buildings-modal-title"),Cr=document.getElementById("buildings-modal-body"),el=document.getElementById("buildings-modal-close");function Dc(){et.clear();for(const i of ke.anchors)et.register(i)}function tc(i,e,t){const n=qe.setFlexRoom(i,{role:e,tier:t},Ye.id);ke.setFlexRoom(i,n.role,n.tier),Dc();const r=Sx(n.role),o=Ls(Ye.id).rooms.find(l=>l.id===i);tt(`🧩 ${(o==null?void 0:o.label)??i}: ${r.icon} ${r.label} (T${n.tier})`),Ya()}function Ah(i,e){const t=qe.setBuildingTier(i,e,Ye.id);ke.setBuildingTier(i,t),Dc();const n=In.find(s=>s.key===i),r=(n==null?void 0:n.tierLabels[t])??"T"+t;tt(`${(n==null?void 0:n.icon)??"🧱"} ${(n==null?void 0:n.label)??i}: ${r}`),Ya()}function Rh(i){qe.setAllBuildingTiers(i,Ye.id);for(const e of["kitchen","workshop","bedroom","yard"])rt[e]=i;ke.setAllBuildingTiers(i),Dc(),tt(i===0?"🧱 Alla byggnader & flexrum satta till Bas":`🧱 Alla byggnader & flexrum satta till T${i}`),Ya()}function Ya(){if(!Cr)return;const i=Ls(Ye.id);gu&&(gu.textContent=`Byggnader & Flexrum · ${Ye.name}`);const e=i.rooms.filter(o=>o.kind==="flex"),t=qe.getFlexRooms(Ye.id),n=qe.getBuildingTiers(Ye.id),r=e.map(o=>{const l=t[o.id]??{role:o.defaultRole,tier:2},c=Xl.map(h=>`<button class="flex-role-pill${h.role===l.role?" active":""}" type="button" data-flex-room="${o.id}" data-flex-role="${h.role}">${h.icon} ${h.shortLabel}</button>`).join(""),d=l.tier===2?"t2":l.tier===1?"t1":"",u=l.tier===0?"Bas":"T"+l.tier;return`<div class="flex-room-card">
      <div class="flex-room-head">
        <span class="flex-room-name">🧩 ${o.label}</span>
        <button class="tier-pill ${d}" type="button" data-flex-tier-room="${o.id}" title="Byt tier (Bas → T1 → T2)">${u} ↻</button>
      </div>
      <div class="flex-role-pills">${c}</div>
    </div>`}).join(""),s=In.map(o=>{const l=n[o.key]??0,c=l===2?"t2":l===1?"t1":"",d=o.tierLabels[l]??"T"+l;return`<button class="bldg-row" type="button" data-bldg-key="${o.key}">
      <span class="bldg-row-left"><span>${o.icon}</span><span>${o.label}</span></span>
      <span class="tier-pill ${c}">${d}</span>
    </button>`}).join("");Cr.innerHTML=`
    <div class="bldg-shortcuts">
      <button class="bldg-shortcut-btn" type="button" data-all-tier="0">Alla Bas</button>
      <button class="bldg-shortcut-btn" type="button" data-all-tier="1">Alla T1</button>
      <button class="bldg-shortcut-btn primary" type="button" data-all-tier="2">Alla T2</button>
    </div>
    <div class="bldg-sec-title">Flexrum (välj funktion &amp; tier)</div>
    ${r}
    <div class="bldg-sec-title">Byggnader &amp; Utestationer (tryck för Bas → T1 → T2)</div>
    <div class="bldg-grid">${s}</div>
  `,Cr.querySelectorAll("[data-all-tier]").forEach(o=>{o.addEventListener("click",()=>{const l=Number(o.dataset.allTier);Rh(l)})}),Cr.querySelectorAll("[data-flex-room][data-flex-role]").forEach(o=>{o.addEventListener("click",()=>{tc(o.dataset.flexRoom,o.dataset.flexRole)})}),Cr.querySelectorAll("[data-flex-tier-room]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.flexTierRoom,c=qe.getFlexRoom(l,Ye.id),d=(c.tier+1)%3;tc(l,c.role,d)})}),Cr.querySelectorAll("[data-bldg-key]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.bldgKey,c=In.find(f=>f.key===l),d=qe.getBuildingTier(l,Ye.id),u=c?c.maxTier:2,h=(d+1)%(u+1);Ah(l,h)})})}function Ch(){bn&&(Ya(),bn.classList.remove("hidden"))}function qa(){bn==null||bn.classList.add("hidden")}Qo==null||Qo.addEventListener("click",i=>{i.stopPropagation(),bn!=null&&bn.classList.contains("hidden")?Ch():qa()});el==null||el.addEventListener("click",()=>qa());bn==null||bn.addEventListener("click",i=>{i.target===bn&&qa()});window.__hd2dSetFlexRoom=(i,e,t)=>tc(i,e,t);window.__hd2dSetBuildingTier=(i,e)=>Ah(i,e);window.__hd2dSetAllBuildingTiers=i=>Rh(i);window.__hd2dOpenBuildings=()=>Ch();window.__hd2dCloseBuildings=()=>qa();bh(1);requestAnimationFrame(Th);
