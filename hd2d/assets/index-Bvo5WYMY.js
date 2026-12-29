var th=Object.defineProperty;var nh=(n,e,t)=>e in n?th(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var We=(n,e,t)=>nh(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sc="175",ih=0,nd=1,rh=2,Uu=1,Fu=2,xi=3,Yi=0,bn=1,wn=2,Vi=0,Qr=1,bl=2,id=3,rd=4,sh=5,cr=100,ah=101,oh=102,lh=103,ch=104,dh=200,uh=201,fh=202,hh=203,Sl=204,Ml=205,ph=206,mh=207,gh=208,xh=209,_h=210,vh=211,yh=212,bh=213,Sh=214,wl=0,El=1,Tl=2,ss=3,Al=4,Rl=5,Cl=6,Pl=7,zu=0,Mh=1,wh=2,Wi=0,Eh=1,Th=2,Ah=3,Nu=4,Rh=5,Ch=6,Ph=7,Bu=300,as=301,os=302,Ll=303,Dl=304,io=306,ks=1e3,ei=1001,Il=1002,si=1003,Lh=1004,ta=1005,En=1006,go=1007,pr=1008,Ai=1009,Ou=1010,Hu=1011,Us=1012,Mc=1013,wr=1014,yi=1015,Ws=1016,wc=1017,Ec=1018,Fs=1020,Xu=35902,Gu=1021,Vu=1022,ti=1023,Wu=1024,Zu=1025,zs=1026,Ns=1027,Yu=1028,Tc=1029,qu=1030,Ac=1031,Rc=1033,Na=33776,Ba=33777,Oa=33778,Ha=33779,kl=35840,Ul=35841,Fl=35842,zl=35843,Nl=36196,Bl=37492,Ol=37496,Hl=37808,Xl=37809,Gl=37810,Vl=37811,Wl=37812,Zl=37813,Yl=37814,ql=37815,$l=37816,Kl=37817,jl=37818,Jl=37819,Ql=37820,ec=37821,Xa=36492,tc=36494,nc=36495,$u=36283,ic=36284,rc=36285,sc=36286,Dh=3200,Ih=3201,Ku=0,kh=1,Oi="",Kt="srgb",ls="srgb-linear",$a="linear",Ot="srgb",Cr=7680,sd=519,Uh=512,Fh=513,zh=514,ju=515,Nh=516,Bh=517,Oh=518,Hh=519,ac=35044,ad="300 es",bi=2e3,Ka=2001;class us{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let od=1234567;const es=Math.PI/180,Bs=180/Math.PI;function Mi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function Rt(n,e,t){return Math.max(e,Math.min(t,n))}function Cc(n,e){return(n%e+e)%e}function Xh(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Gh(n,e,t){return n!==e?(t-n)/(e-n):0}function Ds(n,e,t){return(1-t)*n+t*e}function Vh(n,e,t,i){return Ds(n,e,1-Math.exp(-t*i))}function Wh(n,e=1){return e-Math.abs(Cc(n,e*2)-e)}function Zh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Yh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function qh(n,e){return n+Math.floor(Math.random()*(e-n+1))}function $h(n,e){return n+Math.random()*(e-n)}function Kh(n){return n*(.5-Math.random())}function jh(n){n!==void 0&&(od=n);let e=od+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Jh(n){return n*es}function Qh(n){return n*Bs}function ep(n){return(n&n-1)===0&&n!==0}function tp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function np(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ip(n,e,t,i,r){const s=Math.cos,a=Math.sin,l=s(t/2),c=a(t/2),d=s((e+i)/2),u=a((e+i)/2),f=s((e-i)/2),h=a((e-i)/2),g=s((i-e)/2),x=a((i-e)/2);switch(r){case"XYX":n.set(l*u,c*f,c*h,l*d);break;case"YZY":n.set(c*h,l*u,c*f,l*d);break;case"ZXZ":n.set(c*f,c*h,l*u,l*d);break;case"XZX":n.set(l*u,c*x,c*g,l*d);break;case"YXY":n.set(c*g,l*u,c*x,l*d);break;case"ZYZ":n.set(c*x,c*g,l*u,l*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function jn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Bt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Bi={DEG2RAD:es,RAD2DEG:Bs,generateUUID:Mi,clamp:Rt,euclideanModulo:Cc,mapLinear:Xh,inverseLerp:Gh,lerp:Ds,damp:Vh,pingpong:Wh,smoothstep:Zh,smootherstep:Yh,randInt:qh,randFloat:$h,randFloatSpread:Kh,seededRandom:jh,degToRad:Jh,radToDeg:Qh,isPowerOfTwo:ep,ceilPowerOfTwo:tp,floorPowerOfTwo:np,setQuaternionFromProperEuler:ip,normalize:Bt,denormalize:jn};class pt{constructor(e=0,t=0){pt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class gt{constructor(e,t,i,r,s,a,l,c,d){gt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,l,c,d)}set(e,t,i,r,s,a,l,c,d){const u=this.elements;return u[0]=e,u[1]=r,u[2]=l,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],l=i[3],c=i[6],d=i[1],u=i[4],f=i[7],h=i[2],g=i[5],x=i[8],_=r[0],m=r[3],p=r[6],R=r[1],L=r[4],w=r[7],B=r[2],U=r[5],A=r[8];return s[0]=a*_+l*R+c*B,s[3]=a*m+l*L+c*U,s[6]=a*p+l*w+c*A,s[1]=d*_+u*R+f*B,s[4]=d*m+u*L+f*U,s[7]=d*p+u*w+f*A,s[2]=h*_+g*R+x*B,s[5]=h*m+g*L+x*U,s[8]=h*p+g*w+x*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],d=e[7],u=e[8];return t*a*u-t*l*d-i*s*u+i*l*c+r*s*d-r*a*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],d=e[7],u=e[8],f=u*a-l*d,h=l*c-u*s,g=d*s-a*c,x=t*f+i*h+r*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/x;return e[0]=f*_,e[1]=(r*d-u*i)*_,e[2]=(l*i-r*a)*_,e[3]=h*_,e[4]=(u*t-r*c)*_,e[5]=(r*s-l*t)*_,e[6]=g*_,e[7]=(i*c-d*t)*_,e[8]=(a*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,l){const c=Math.cos(s),d=Math.sin(s);return this.set(i*c,i*d,-i*(c*a+d*l)+a+e,-r*d,r*c,-r*(-d*a+c*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(xo.makeScale(e,t)),this}rotate(e){return this.premultiply(xo.makeRotation(-e)),this}translate(e,t){return this.premultiply(xo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const xo=new gt;function Ju(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Os(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rp(){const n=Os("canvas");return n.style.display="block",n}const ld={};function Ga(n){n in ld||(ld[n]=!0,console.warn(n))}function sp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function ap(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function op(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const cd=new gt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dd=new gt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lp(){const n={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===Ot&&(r.r=wi(r.r),r.g=wi(r.g),r.b=wi(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ot&&(r.r=ts(r.r),r.g=ts(r.g),r.b=ts(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Oi?$a:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ls]:{primaries:e,whitePoint:i,transfer:$a,toXYZ:cd,fromXYZ:dd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:i,transfer:Ot,toXYZ:cd,fromXYZ:dd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),n}const Ut=lp();function wi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ts(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Pr;class cp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Pr===void 0&&(Pr=Os("canvas")),Pr.width=e.width,Pr.height=e.height;const r=Pr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Pr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Os("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=wi(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(wi(t[i]/255)*255):t[i]=wi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let dp=0;class Pc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=Mi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?s.push(_o(r[a].image)):s.push(_o(r[a]))}else s=_o(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function _o(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?cp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let up=0;class xn extends us{constructor(e=xn.DEFAULT_IMAGE,t=xn.DEFAULT_MAPPING,i=ei,r=ei,s=En,a=pr,l=ti,c=Ai,d=xn.DEFAULT_ANISOTROPY,u=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Mi(),this.name="",this.source=new Pc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=d,this.format=l,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new gt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ks:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case Il:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ks:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case Il:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Bu;xn.DEFAULT_ANISOTROPY=1;class Ht{constructor(e=0,t=0,i=0,r=1){Ht.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,d=c[0],u=c[4],f=c[8],h=c[1],g=c[5],x=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(x+m)<.1&&Math.abs(d+g+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const L=(d+1)/2,w=(g+1)/2,B=(p+1)/2,U=(u+h)/4,A=(f+_)/4,P=(x+m)/4;return L>w&&L>B?L<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(L),r=U/i,s=A/i):w>B?w<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),i=U/r,s=P/r):B<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(B),i=A/s,r=P/s),this.set(i,r,s,t),this}let R=Math.sqrt((m-x)*(m-x)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(R)<.001&&(R=1),this.x=(m-x)/R,this.y=(f-_)/R,this.z=(h-u)/R,this.w=Math.acos((d+g+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fp extends us{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new xn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let l=0;l<a;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Pc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Er extends fp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Qu extends xn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=si,this.minFilter=si,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hp extends xn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=si,this.minFilter=si,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zs{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,l){let c=i[r+0],d=i[r+1],u=i[r+2],f=i[r+3];const h=s[a+0],g=s[a+1],x=s[a+2],_=s[a+3];if(l===0){e[t+0]=c,e[t+1]=d,e[t+2]=u,e[t+3]=f;return}if(l===1){e[t+0]=h,e[t+1]=g,e[t+2]=x,e[t+3]=_;return}if(f!==_||c!==h||d!==g||u!==x){let m=1-l;const p=c*h+d*g+u*x+f*_,R=p>=0?1:-1,L=1-p*p;if(L>Number.EPSILON){const B=Math.sqrt(L),U=Math.atan2(B,p*R);m=Math.sin(m*U)/B,l=Math.sin(l*U)/B}const w=l*R;if(c=c*m+h*w,d=d*m+g*w,u=u*m+x*w,f=f*m+_*w,m===1-l){const B=1/Math.sqrt(c*c+d*d+u*u+f*f);c*=B,d*=B,u*=B,f*=B}}e[t]=c,e[t+1]=d,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,a){const l=i[r],c=i[r+1],d=i[r+2],u=i[r+3],f=s[a],h=s[a+1],g=s[a+2],x=s[a+3];return e[t]=l*x+u*f+c*g-d*h,e[t+1]=c*x+u*h+d*f-l*g,e[t+2]=d*x+u*g+l*h-c*f,e[t+3]=u*x-l*f-c*h-d*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,l=Math.cos,c=Math.sin,d=l(i/2),u=l(r/2),f=l(s/2),h=c(i/2),g=c(r/2),x=c(s/2);switch(a){case"XYZ":this._x=h*u*f+d*g*x,this._y=d*g*f-h*u*x,this._z=d*u*x+h*g*f,this._w=d*u*f-h*g*x;break;case"YXZ":this._x=h*u*f+d*g*x,this._y=d*g*f-h*u*x,this._z=d*u*x-h*g*f,this._w=d*u*f+h*g*x;break;case"ZXY":this._x=h*u*f-d*g*x,this._y=d*g*f+h*u*x,this._z=d*u*x+h*g*f,this._w=d*u*f-h*g*x;break;case"ZYX":this._x=h*u*f-d*g*x,this._y=d*g*f+h*u*x,this._z=d*u*x-h*g*f,this._w=d*u*f+h*g*x;break;case"YZX":this._x=h*u*f+d*g*x,this._y=d*g*f+h*u*x,this._z=d*u*x-h*g*f,this._w=d*u*f-h*g*x;break;case"XZY":this._x=h*u*f-d*g*x,this._y=d*g*f-h*u*x,this._z=d*u*x+h*g*f,this._w=d*u*f+h*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],l=t[5],c=t[9],d=t[2],u=t[6],f=t[10],h=i+l+f;if(h>0){const g=.5/Math.sqrt(h+1);this._w=.25/g,this._x=(u-c)*g,this._y=(s-d)*g,this._z=(a-r)*g}else if(i>l&&i>f){const g=2*Math.sqrt(1+i-l-f);this._w=(u-c)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+d)/g}else if(l>f){const g=2*Math.sqrt(1+l-i-f);this._w=(s-d)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(c+u)/g}else{const g=2*Math.sqrt(1+f-i-l);this._w=(a-r)/g,this._x=(s+d)/g,this._y=(c+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,l=t._x,c=t._y,d=t._z,u=t._w;return this._x=i*u+a*l+r*d-s*c,this._y=r*u+a*c+s*l-i*d,this._z=s*u+a*d+i*c-r*l,this._w=a*u-i*l-r*c-s*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let l=a*e._w+i*e._x+r*e._y+s*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const c=1-l*l;if(c<=Number.EPSILON){const g=1-t;return this._w=g*a+t*this._w,this._x=g*i+t*this._x,this._y=g*r+t*this._y,this._z=g*s+t*this._z,this.normalize(),this}const d=Math.sqrt(c),u=Math.atan2(d,l),f=Math.sin((1-t)*u)/d,h=Math.sin(t*u)/d;return this._w=a*f+this._w*h,this._x=i*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(e=0,t=0,i=0){O.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ud.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ud.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,l=e.z,c=e.w,d=2*(a*r-l*i),u=2*(l*t-s*r),f=2*(s*i-a*t);return this.x=t+c*d+a*f-l*u,this.y=i+c*u+l*d-s*f,this.z=r+c*f+s*u-a*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Rt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,l=t.y,c=t.z;return this.x=r*c-s*l,this.y=s*a-i*c,this.z=i*l-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vo.copy(this).projectOnVector(e),this.sub(vo)}reflect(e){return this.sub(vo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Rt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vo=new O,ud=new Zs;class fs{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=s.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Wn):Wn.fromBufferAttribute(s,a),Wn.applyMatrix4(e.matrixWorld),this.expandByPoint(Wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),na.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),na.copy(i.boundingBox)),na.applyMatrix4(e.matrixWorld),this.union(na)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Wn),Wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xs),ia.subVectors(this.max,xs),Lr.subVectors(e.a,xs),Dr.subVectors(e.b,xs),Ir.subVectors(e.c,xs),Li.subVectors(Dr,Lr),Di.subVectors(Ir,Dr),Qi.subVectors(Lr,Ir);let t=[0,-Li.z,Li.y,0,-Di.z,Di.y,0,-Qi.z,Qi.y,Li.z,0,-Li.x,Di.z,0,-Di.x,Qi.z,0,-Qi.x,-Li.y,Li.x,0,-Di.y,Di.x,0,-Qi.y,Qi.x,0];return!yo(t,Lr,Dr,Ir,ia)||(t=[1,0,0,0,1,0,0,0,1],!yo(t,Lr,Dr,Ir,ia))?!1:(ra.crossVectors(Li,Di),t=[ra.x,ra.y,ra.z],yo(t,Lr,Dr,Ir,ia))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const fi=[new O,new O,new O,new O,new O,new O,new O,new O],Wn=new O,na=new fs,Lr=new O,Dr=new O,Ir=new O,Li=new O,Di=new O,Qi=new O,xs=new O,ia=new O,ra=new O,er=new O;function yo(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){er.fromArray(n,s);const l=r.x*Math.abs(er.x)+r.y*Math.abs(er.y)+r.z*Math.abs(er.z),c=e.dot(er),d=t.dot(er),u=i.dot(er);if(Math.max(-Math.max(c,d,u),Math.min(c,d,u))>l)return!1}return!0}const pp=new fs,_s=new O,bo=new O;class Ys{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):pp.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_s.subVectors(e,this.center);const t=_s.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(_s,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_s.copy(e.center).add(bo)),this.expandByPoint(_s.copy(e.center).sub(bo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const hi=new O,So=new O,sa=new O,Ii=new O,Mo=new O,aa=new O,wo=new O;class ro{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){So.copy(e).add(t).multiplyScalar(.5),sa.copy(t).sub(e).normalize(),Ii.copy(this.origin).sub(So);const s=e.distanceTo(t)*.5,a=-this.direction.dot(sa),l=Ii.dot(this.direction),c=-Ii.dot(sa),d=Ii.lengthSq(),u=Math.abs(1-a*a);let f,h,g,x;if(u>0)if(f=a*c-l,h=a*l-c,x=s*u,f>=0)if(h>=-x)if(h<=x){const _=1/u;f*=_,h*=_,g=f*(f+a*h+2*l)+h*(a*f+h+2*c)+d}else h=s,f=Math.max(0,-(a*h+l)),g=-f*f+h*(h+2*c)+d;else h=-s,f=Math.max(0,-(a*h+l)),g=-f*f+h*(h+2*c)+d;else h<=-x?(f=Math.max(0,-(-a*s+l)),h=f>0?-s:Math.min(Math.max(-s,-c),s),g=-f*f+h*(h+2*c)+d):h<=x?(f=0,h=Math.min(Math.max(-s,-c),s),g=h*(h+2*c)+d):(f=Math.max(0,-(a*s+l)),h=f>0?s:Math.min(Math.max(-s,-c),s),g=-f*f+h*(h+2*c)+d);else h=a>0?-s:s,f=Math.max(0,-(a*h+l)),g=-f*f+h*(h+2*c)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(So).addScaledVector(sa,h),g}intersectSphere(e,t){hi.subVectors(e.center,this.origin);const i=hi.dot(this.direction),r=hi.dot(hi)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),l=i-a,c=i+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,l,c;const d=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return d>=0?(i=(e.min.x-h.x)*d,r=(e.max.x-h.x)*d):(i=(e.max.x-h.x)*d,r=(e.min.x-h.x)*d),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),f>=0?(l=(e.min.z-h.z)*f,c=(e.max.z-h.z)*f):(l=(e.max.z-h.z)*f,c=(e.min.z-h.z)*f),i>c||l>r)||((l>i||i!==i)&&(i=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,i,r,s){Mo.subVectors(t,e),aa.subVectors(i,e),wo.crossVectors(Mo,aa);let a=this.direction.dot(wo),l;if(a>0){if(r)return null;l=1}else if(a<0)l=-1,a=-a;else return null;Ii.subVectors(this.origin,e);const c=l*this.direction.dot(aa.crossVectors(Ii,aa));if(c<0)return null;const d=l*this.direction.dot(Mo.cross(Ii));if(d<0||c+d>a)return null;const u=-l*Ii.dot(wo);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Xt{constructor(e,t,i,r,s,a,l,c,d,u,f,h,g,x,_,m){Xt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,l,c,d,u,f,h,g,x,_,m)}set(e,t,i,r,s,a,l,c,d,u,f,h,g,x,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=l,p[13]=c,p[2]=d,p[6]=u,p[10]=f,p[14]=h,p[3]=g,p[7]=x,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/kr.setFromMatrixColumn(e,0).length(),s=1/kr.setFromMatrixColumn(e,1).length(),a=1/kr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),l=Math.sin(i),c=Math.cos(r),d=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const h=a*u,g=a*f,x=l*u,_=l*f;t[0]=c*u,t[4]=-c*f,t[8]=d,t[1]=g+x*d,t[5]=h-_*d,t[9]=-l*c,t[2]=_-h*d,t[6]=x+g*d,t[10]=a*c}else if(e.order==="YXZ"){const h=c*u,g=c*f,x=d*u,_=d*f;t[0]=h+_*l,t[4]=x*l-g,t[8]=a*d,t[1]=a*f,t[5]=a*u,t[9]=-l,t[2]=g*l-x,t[6]=_+h*l,t[10]=a*c}else if(e.order==="ZXY"){const h=c*u,g=c*f,x=d*u,_=d*f;t[0]=h-_*l,t[4]=-a*f,t[8]=x+g*l,t[1]=g+x*l,t[5]=a*u,t[9]=_-h*l,t[2]=-a*d,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){const h=a*u,g=a*f,x=l*u,_=l*f;t[0]=c*u,t[4]=x*d-g,t[8]=h*d+_,t[1]=c*f,t[5]=_*d+h,t[9]=g*d-x,t[2]=-d,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){const h=a*c,g=a*d,x=l*c,_=l*d;t[0]=c*u,t[4]=_-h*f,t[8]=x*f+g,t[1]=f,t[5]=a*u,t[9]=-l*u,t[2]=-d*u,t[6]=g*f+x,t[10]=h-_*f}else if(e.order==="XZY"){const h=a*c,g=a*d,x=l*c,_=l*d;t[0]=c*u,t[4]=-f,t[8]=d*u,t[1]=h*f+_,t[5]=a*u,t[9]=g*f-x,t[2]=x*f-g,t[6]=l*u,t[10]=_*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(mp,e,gp)}lookAt(e,t,i){const r=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),ki.crossVectors(i,An),ki.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),ki.crossVectors(i,An)),ki.normalize(),oa.crossVectors(An,ki),r[0]=ki.x,r[4]=oa.x,r[8]=An.x,r[1]=ki.y,r[5]=oa.y,r[9]=An.y,r[2]=ki.z,r[6]=oa.z,r[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],l=i[4],c=i[8],d=i[12],u=i[1],f=i[5],h=i[9],g=i[13],x=i[2],_=i[6],m=i[10],p=i[14],R=i[3],L=i[7],w=i[11],B=i[15],U=r[0],A=r[4],P=r[8],S=r[12],y=r[1],F=r[5],Z=r[9],X=r[13],j=r[2],te=r[6],ne=r[10],ce=r[14],oe=r[3],be=r[7],Fe=r[11],ye=r[15];return s[0]=a*U+l*y+c*j+d*oe,s[4]=a*A+l*F+c*te+d*be,s[8]=a*P+l*Z+c*ne+d*Fe,s[12]=a*S+l*X+c*ce+d*ye,s[1]=u*U+f*y+h*j+g*oe,s[5]=u*A+f*F+h*te+g*be,s[9]=u*P+f*Z+h*ne+g*Fe,s[13]=u*S+f*X+h*ce+g*ye,s[2]=x*U+_*y+m*j+p*oe,s[6]=x*A+_*F+m*te+p*be,s[10]=x*P+_*Z+m*ne+p*Fe,s[14]=x*S+_*X+m*ce+p*ye,s[3]=R*U+L*y+w*j+B*oe,s[7]=R*A+L*F+w*te+B*be,s[11]=R*P+L*Z+w*ne+B*Fe,s[15]=R*S+L*X+w*ce+B*ye,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],l=e[5],c=e[9],d=e[13],u=e[2],f=e[6],h=e[10],g=e[14],x=e[3],_=e[7],m=e[11],p=e[15];return x*(+s*c*f-r*d*f-s*l*h+i*d*h+r*l*g-i*c*g)+_*(+t*c*g-t*d*h+s*a*h-r*a*g+r*d*u-s*c*u)+m*(+t*d*f-t*l*g-s*a*f+i*a*g+s*l*u-i*d*u)+p*(-r*l*u-t*c*f+t*l*h+r*a*f-i*a*h+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],d=e[7],u=e[8],f=e[9],h=e[10],g=e[11],x=e[12],_=e[13],m=e[14],p=e[15],R=f*m*d-_*h*d+_*c*g-l*m*g-f*c*p+l*h*p,L=x*h*d-u*m*d-x*c*g+a*m*g+u*c*p-a*h*p,w=u*_*d-x*f*d+x*l*g-a*_*g-u*l*p+a*f*p,B=x*f*c-u*_*c-x*l*h+a*_*h+u*l*m-a*f*m,U=t*R+i*L+r*w+s*B;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/U;return e[0]=R*A,e[1]=(_*h*s-f*m*s-_*r*g+i*m*g+f*r*p-i*h*p)*A,e[2]=(l*m*s-_*c*s+_*r*d-i*m*d-l*r*p+i*c*p)*A,e[3]=(f*c*s-l*h*s-f*r*d+i*h*d+l*r*g-i*c*g)*A,e[4]=L*A,e[5]=(u*m*s-x*h*s+x*r*g-t*m*g-u*r*p+t*h*p)*A,e[6]=(x*c*s-a*m*s-x*r*d+t*m*d+a*r*p-t*c*p)*A,e[7]=(a*h*s-u*c*s+u*r*d-t*h*d-a*r*g+t*c*g)*A,e[8]=w*A,e[9]=(x*f*s-u*_*s-x*i*g+t*_*g+u*i*p-t*f*p)*A,e[10]=(a*_*s-x*l*s+x*i*d-t*_*d-a*i*p+t*l*p)*A,e[11]=(u*l*s-a*f*s-u*i*d+t*f*d+a*i*g-t*l*g)*A,e[12]=B*A,e[13]=(u*_*r-x*f*r+x*i*h-t*_*h-u*i*m+t*f*m)*A,e[14]=(x*l*r-a*_*r-x*i*c+t*_*c+a*i*m-t*l*m)*A,e[15]=(a*f*r-u*l*r+u*i*c-t*f*c-a*i*h+t*l*h)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,l=e.y,c=e.z,d=s*a,u=s*l;return this.set(d*a+i,d*l-r*c,d*c+r*l,0,d*l+r*c,u*l+i,u*c-r*a,0,d*c-r*l,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,l=t._z,c=t._w,d=s+s,u=a+a,f=l+l,h=s*d,g=s*u,x=s*f,_=a*u,m=a*f,p=l*f,R=c*d,L=c*u,w=c*f,B=i.x,U=i.y,A=i.z;return r[0]=(1-(_+p))*B,r[1]=(g+w)*B,r[2]=(x-L)*B,r[3]=0,r[4]=(g-w)*U,r[5]=(1-(h+p))*U,r[6]=(m+R)*U,r[7]=0,r[8]=(x+L)*A,r[9]=(m-R)*A,r[10]=(1-(h+_))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=kr.set(r[0],r[1],r[2]).length();const a=kr.set(r[4],r[5],r[6]).length(),l=kr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Zn.copy(this);const d=1/s,u=1/a,f=1/l;return Zn.elements[0]*=d,Zn.elements[1]*=d,Zn.elements[2]*=d,Zn.elements[4]*=u,Zn.elements[5]*=u,Zn.elements[6]*=u,Zn.elements[8]*=f,Zn.elements[9]*=f,Zn.elements[10]*=f,t.setFromRotationMatrix(Zn),i.x=s,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,a,l=bi){const c=this.elements,d=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),h=(i+r)/(i-r);let g,x;if(l===bi)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(l===Ka)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=d,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,l=bi){const c=this.elements,d=1/(t-e),u=1/(i-r),f=1/(a-s),h=(t+e)*d,g=(i+r)*u;let x,_;if(l===bi)x=(a+s)*f,_=-2*f;else if(l===Ka)x=s*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-g,c[2]=0,c[6]=0,c[10]=_,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const kr=new O,Zn=new Xt,mp=new O(0,0,0),gp=new O(1,1,1),ki=new O,oa=new O,An=new O,fd=new Xt,hd=new Zs;class ui{constructor(e=0,t=0,i=0,r=ui.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],l=r[8],c=r[1],d=r[5],u=r[9],f=r[2],h=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(Rt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Rt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,g),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(Rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,d),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-u,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return fd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fd,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hd.setFromEuler(this),this.setFromQuaternion(hd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ui.DEFAULT_ORDER="XYZ";class Lc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let xp=0;const pd=new O,Ur=new Zs,pi=new Xt,la=new O,vs=new O,_p=new O,vp=new Zs,md=new O(1,0,0),gd=new O(0,1,0),xd=new O(0,0,1),_d={type:"added"},yp={type:"removed"},Fr={type:"childadded",child:null},Eo={type:"childremoved",child:null};class tn extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const e=new O,t=new ui,i=new Zs,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Xt},normalMatrix:{value:new gt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.premultiply(Ur),this}rotateX(e){return this.rotateOnAxis(md,e)}rotateY(e){return this.rotateOnAxis(gd,e)}rotateZ(e){return this.rotateOnAxis(xd,e)}translateOnAxis(e,t){return pd.copy(e).applyQuaternion(this.quaternion),this.position.add(pd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(md,e)}translateY(e){return this.translateOnAxis(gd,e)}translateZ(e){return this.translateOnAxis(xd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?la.copy(e):la.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(vs,la,this.up):pi.lookAt(la,vs,this.up),this.quaternion.setFromRotationMatrix(pi),r&&(pi.extractRotation(r.matrixWorld),Ur.setFromRotationMatrix(pi),this.quaternion.premultiply(Ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_d),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yp),Eo.child=e,this.dispatchEvent(Eo),Eo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_d),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,e,_p),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,vp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let d=0,u=c.length;d<u;d++){const f=c[d];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,d=this.material.length;c<d;c++)l.push(s(e.materials,this.material[c]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];r.animations.push(s(e.animations,c))}}if(t){const l=a(e.geometries),c=a(e.materials),d=a(e.textures),u=a(e.images),f=a(e.shapes),h=a(e.skeletons),g=a(e.animations),x=a(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),d.length>0&&(i.textures=d),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=r,i;function a(l){const c=[];for(const d in l){const u=l[d];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}tn.DEFAULT_UP=new O(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yn=new O,mi=new O,To=new O,gi=new O,zr=new O,Nr=new O,vd=new O,Ao=new O,Ro=new O,Co=new O,Po=new Ht,Lo=new Ht,Do=new Ht;class Dn{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Yn.subVectors(e,t),r.cross(Yn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Yn.subVectors(r,t),mi.subVectors(i,t),To.subVectors(e,t);const a=Yn.dot(Yn),l=Yn.dot(mi),c=Yn.dot(To),d=mi.dot(mi),u=mi.dot(To),f=a*d-l*l;if(f===0)return s.set(0,0,0),null;const h=1/f,g=(d*c-l*u)*h,x=(a*u-l*c)*h;return s.set(1-g-x,x,g)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(e,t,i,r,s,a,l,c){return this.getBarycoord(e,t,i,r,gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,gi.x),c.addScaledVector(a,gi.y),c.addScaledVector(l,gi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return Po.setScalar(0),Lo.setScalar(0),Do.setScalar(0),Po.fromBufferAttribute(e,t),Lo.fromBufferAttribute(e,i),Do.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Po,s.x),a.addScaledVector(Lo,s.y),a.addScaledVector(Do,s.z),a}static isFrontFacing(e,t,i,r){return Yn.subVectors(i,t),mi.subVectors(e,t),Yn.cross(mi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),Yn.cross(mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Dn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,l;zr.subVectors(r,i),Nr.subVectors(s,i),Ao.subVectors(e,i);const c=zr.dot(Ao),d=Nr.dot(Ao);if(c<=0&&d<=0)return t.copy(i);Ro.subVectors(e,r);const u=zr.dot(Ro),f=Nr.dot(Ro);if(u>=0&&f<=u)return t.copy(r);const h=c*f-u*d;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(zr,a);Co.subVectors(e,s);const g=zr.dot(Co),x=Nr.dot(Co);if(x>=0&&g<=x)return t.copy(s);const _=g*d-c*x;if(_<=0&&d>=0&&x<=0)return l=d/(d-x),t.copy(i).addScaledVector(Nr,l);const m=u*x-g*f;if(m<=0&&f-u>=0&&g-x>=0)return vd.subVectors(s,r),l=(f-u)/(f-u+(g-x)),t.copy(r).addScaledVector(vd,l);const p=1/(m+_+h);return a=_*p,l=h*p,t.copy(i).addScaledVector(zr,a).addScaledVector(Nr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},ca={h:0,s:0,l:0};function Io(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class qe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ut.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ut.workingColorSpace){if(e=Cc(e,1),t=Rt(t,0,1),i=Rt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Io(a,s,e+1/3),this.g=Io(a,s,e),this.b=Io(a,s,e-1/3)}return Ut.toWorkingColorSpace(this,r),this}setStyle(e,t=Kt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){const i=ef[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}copyLinearToSRGB(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return Ut.fromWorkingColorSpace(pn.copy(this),e),Math.round(Rt(pn.r*255,0,255))*65536+Math.round(Rt(pn.g*255,0,255))*256+Math.round(Rt(pn.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.fromWorkingColorSpace(pn.copy(this),t);const i=pn.r,r=pn.g,s=pn.b,a=Math.max(i,r,s),l=Math.min(i,r,s);let c,d;const u=(l+a)/2;if(l===a)c=0,d=0;else{const f=a-l;switch(d=u<=.5?f/(a+l):f/(2-a-l),a){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return e.h=c,e.s=d,e.l=u,e}getRGB(e,t=Ut.workingColorSpace){return Ut.fromWorkingColorSpace(pn.copy(this),t),e.r=pn.r,e.g=pn.g,e.b=pn.b,e}getStyle(e=Kt){Ut.fromWorkingColorSpace(pn.copy(this),e);const t=pn.r,i=pn.g,r=pn.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(ca);const i=Ds(Ui.h,ca.h,t),r=Ds(Ui.s,ca.s,t),s=Ds(Ui.l,ca.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const pn=new qe;qe.NAMES=ef;let bp=0;class ji extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=Qr,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sl,this.blendDst=Ml,this.blendEquation=cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cr,this.stencilZFail=Cr,this.stencilZPass=Cr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qr&&(i.blending=this.blending),this.side!==Yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Sl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ml&&(i.blendDst=this.blendDst),this.blendEquation!==cr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Cr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Cr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const l in s){const c=s[l];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Yt extends ji{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.combine=zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const en=new O,da=new pt;let Sp=0;class Xn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ac,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)da.fromBufferAttribute(this,t),da.applyMatrix3(e),this.setXY(t,da.x,da.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=jn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Bt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),r=Bt(r,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ac&&(e.usage=this.usage),e}}class tf extends Xn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class nf extends Xn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Wt extends Xn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Mp=0;const zn=new Xt,ko=new tn,Br=new O,Rn=new fs,ys=new fs,on=new O;class un extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ju(e)?nf:tf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new gt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,i){return zn.makeTranslation(e,t,i),this.applyMatrix4(zn),this}scale(e,t,i){return zn.makeScale(e,t,i),this.applyMatrix4(zn),this}lookAt(e){return ko.lookAt(e),ko.updateMatrix(),this.applyMatrix4(ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Br).negate(),this.translate(Br.x,Br.y,Br.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Wt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Rn.setFromBufferAttribute(s),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const l=t[s];ys.setFromBufferAttribute(l),this.morphTargetsRelative?(on.addVectors(Rn.min,ys.min),Rn.expandByPoint(on),on.addVectors(Rn.max,ys.max),Rn.expandByPoint(on)):(Rn.expandByPoint(ys.min),Rn.expandByPoint(ys.max))}Rn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)on.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(on));if(t)for(let s=0,a=t.length;s<a;s++){const l=t[s],c=this.morphTargetsRelative;for(let d=0,u=l.count;d<u;d++)on.fromBufferAttribute(l,d),c&&(Br.fromBufferAttribute(e,d),on.add(Br)),r=Math.max(r,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),l=[],c=[];for(let P=0;P<i.count;P++)l[P]=new O,c[P]=new O;const d=new O,u=new O,f=new O,h=new pt,g=new pt,x=new pt,_=new O,m=new O;function p(P,S,y){d.fromBufferAttribute(i,P),u.fromBufferAttribute(i,S),f.fromBufferAttribute(i,y),h.fromBufferAttribute(s,P),g.fromBufferAttribute(s,S),x.fromBufferAttribute(s,y),u.sub(d),f.sub(d),g.sub(h),x.sub(h);const F=1/(g.x*x.y-x.x*g.y);isFinite(F)&&(_.copy(u).multiplyScalar(x.y).addScaledVector(f,-g.y).multiplyScalar(F),m.copy(f).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(F),l[P].add(_),l[S].add(_),l[y].add(_),c[P].add(m),c[S].add(m),c[y].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:e.count}]);for(let P=0,S=R.length;P<S;++P){const y=R[P],F=y.start,Z=y.count;for(let X=F,j=F+Z;X<j;X+=3)p(e.getX(X+0),e.getX(X+1),e.getX(X+2))}const L=new O,w=new O,B=new O,U=new O;function A(P){B.fromBufferAttribute(r,P),U.copy(B);const S=l[P];L.copy(S),L.sub(B.multiplyScalar(B.dot(S))).normalize(),w.crossVectors(U,S);const F=w.dot(c[P])<0?-1:1;a.setXYZW(P,L.x,L.y,L.z,F)}for(let P=0,S=R.length;P<S;++P){const y=R[P],F=y.start,Z=y.count;for(let X=F,j=F+Z;X<j;X+=3)A(e.getX(X+0)),A(e.getX(X+1)),A(e.getX(X+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Xn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,g=i.count;h<g;h++)i.setXYZ(h,0,0,0);const r=new O,s=new O,a=new O,l=new O,c=new O,d=new O,u=new O,f=new O;if(e)for(let h=0,g=e.count;h<g;h+=3){const x=e.getX(h+0),_=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,_),d.fromBufferAttribute(i,m),l.add(u),c.add(u),d.add(u),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,d.x,d.y,d.z)}else for(let h=0,g=t.count;h<g;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(l,c){const d=l.array,u=l.itemSize,f=l.normalized,h=new d.constructor(c.length*u);let g=0,x=0;for(let _=0,m=c.length;_<m;_++){l.isInterleavedBufferAttribute?g=c[_]*l.data.stride+l.offset:g=c[_]*u;for(let p=0;p<u;p++)h[x++]=d[g++]}return new Xn(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new un,i=this.index.array,r=this.attributes;for(const l in r){const c=r[l],d=e(c,i);t.setAttribute(l,d)}const s=this.morphAttributes;for(const l in s){const c=[],d=s[l];for(let u=0,f=d.length;u<f;u++){const h=d[u],g=e(h,i);c.push(g)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,c=a.length;l<c;l++){const d=a[l];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const d in c)c[d]!==void 0&&(e[d]=c[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const d=i[c];e.data.attributes[c]=d.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const d=this.morphAttributes[c],u=[];for(let f=0,h=d.length;f<h;f++){const g=d[f];u.push(g.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const d in r){const u=r[d];this.setAttribute(d,u.clone(t))}const s=e.morphAttributes;for(const d in s){const u=[],f=s[d];for(let h=0,g=f.length;h<g;h++)u.push(f[h].clone(t));this.morphAttributes[d]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let d=0,u=a.length;d<u;d++){const f=a[d];this.addGroup(f.start,f.count,f.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const yd=new Xt,tr=new ro,ua=new Ys,bd=new O,fa=new O,ha=new O,pa=new O,Uo=new O,ma=new O,Sd=new O,ga=new O;class mt extends tn{constructor(e=new un,t=new Yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(s&&l){ma.set(0,0,0);for(let c=0,d=s.length;c<d;c++){const u=l[c],f=s[c];u!==0&&(Uo.fromBufferAttribute(f,e),a?ma.addScaledVector(Uo,u):ma.addScaledVector(Uo.sub(t),u))}t.add(ma)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ua.copy(i.boundingSphere),ua.applyMatrix4(s),tr.copy(e.ray).recast(e.near),!(ua.containsPoint(tr.origin)===!1&&(tr.intersectSphere(ua,bd)===null||tr.origin.distanceToSquared(bd)>(e.far-e.near)**2))&&(yd.copy(s).invert(),tr.copy(e.ray).applyMatrix4(yd),!(i.boundingBox!==null&&tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,l=s.index,c=s.attributes.position,d=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,g=s.drawRange;if(l!==null)if(Array.isArray(a))for(let x=0,_=h.length;x<_;x++){const m=h[x],p=a[m.materialIndex],R=Math.max(m.start,g.start),L=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let w=R,B=L;w<B;w+=3){const U=l.getX(w),A=l.getX(w+1),P=l.getX(w+2);r=xa(this,p,e,i,d,u,f,U,A,P),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const x=Math.max(0,g.start),_=Math.min(l.count,g.start+g.count);for(let m=x,p=_;m<p;m+=3){const R=l.getX(m),L=l.getX(m+1),w=l.getX(m+2);r=xa(this,a,e,i,d,u,f,R,L,w),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,_=h.length;x<_;x++){const m=h[x],p=a[m.materialIndex],R=Math.max(m.start,g.start),L=Math.min(c.count,Math.min(m.start+m.count,g.start+g.count));for(let w=R,B=L;w<B;w+=3){const U=w,A=w+1,P=w+2;r=xa(this,p,e,i,d,u,f,U,A,P),r&&(r.faceIndex=Math.floor(w/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const x=Math.max(0,g.start),_=Math.min(c.count,g.start+g.count);for(let m=x,p=_;m<p;m+=3){const R=m,L=m+1,w=m+2;r=xa(this,a,e,i,d,u,f,R,L,w),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function wp(n,e,t,i,r,s,a,l){let c;if(e.side===bn?c=i.intersectTriangle(a,s,r,!0,l):c=i.intersectTriangle(r,s,a,e.side===Yi,l),c===null)return null;ga.copy(l),ga.applyMatrix4(n.matrixWorld);const d=t.ray.origin.distanceTo(ga);return d<t.near||d>t.far?null:{distance:d,point:ga.clone(),object:n}}function xa(n,e,t,i,r,s,a,l,c,d){n.getVertexPosition(l,fa),n.getVertexPosition(c,ha),n.getVertexPosition(d,pa);const u=wp(n,e,t,i,fa,ha,pa,Sd);if(u){const f=new O;Dn.getBarycoord(Sd,fa,ha,pa,f),r&&(u.uv=Dn.getInterpolatedAttribute(r,l,c,d,f,new pt)),s&&(u.uv1=Dn.getInterpolatedAttribute(s,l,c,d,f,new pt)),a&&(u.normal=Dn.getInterpolatedAttribute(a,l,c,d,f,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:l,b:c,c:d,normal:new O,materialIndex:0};Dn.getNormal(fa,ha,pa,h.normal),u.face=h,u.barycoord=f}return u}class Ci extends un{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const l=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],d=[],u=[],f=[];let h=0,g=0;x("z","y","x",-1,-1,i,t,e,a,s,0),x("z","y","x",1,-1,i,t,-e,a,s,1),x("x","z","y",1,1,e,i,t,r,a,2),x("x","z","y",1,-1,e,i,-t,r,a,3),x("x","y","z",1,-1,e,t,i,r,s,4),x("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Wt(d,3)),this.setAttribute("normal",new Wt(u,3)),this.setAttribute("uv",new Wt(f,2));function x(_,m,p,R,L,w,B,U,A,P,S){const y=w/A,F=B/P,Z=w/2,X=B/2,j=U/2,te=A+1,ne=P+1;let ce=0,oe=0;const be=new O;for(let Fe=0;Fe<ne;Fe++){const ye=Fe*F-X;for(let De=0;De<te;De++){const st=De*y-Z;be[_]=st*R,be[m]=ye*L,be[p]=j,d.push(be.x,be.y,be.z),be[_]=0,be[m]=0,be[p]=U>0?1:-1,u.push(be.x,be.y,be.z),f.push(De/A),f.push(1-Fe/P),ce+=1}}for(let Fe=0;Fe<P;Fe++)for(let ye=0;ye<A;ye++){const De=h+ye+te*Fe,st=h+ye+te*(Fe+1),de=h+(ye+1)+te*(Fe+1),Se=h+(ye+1)+te*Fe;c.push(De,st,Se),c.push(st,de,Se),oe+=6}l.addGroup(g,oe,S),g+=oe,h+=ce}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ci(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function cs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function yn(n){const e={};for(let t=0;t<n.length;t++){const i=cs(n[t]);for(const r in i)e[r]=i[r]}return e}function Ep(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function rf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}const Tp={clone:cs,merge:yn};var Ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qi extends ji{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ap,this.fragmentShader=Rp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=Ep(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class sf extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=bi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fi=new O,Md=new pt,wd=new pt;class Ln extends sf{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,Md,wd),t.subVectors(wd,Md)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(es*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,d=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/d,r*=a.width/c,i*=a.height/d}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Or=-90,Hr=1;class Cp extends tn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ln(Or,Hr,e,t);r.layers=this.layers,this.add(r);const s=new Ln(Or,Hr,e,t);s.layers=this.layers,this.add(s);const a=new Ln(Or,Hr,e,t);a.layers=this.layers,this.add(a);const l=new Ln(Or,Hr,e,t);l.layers=this.layers,this.add(l);const c=new Ln(Or,Hr,e,t);c.layers=this.layers,this.add(c);const d=new Ln(Or,Hr,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,l,c]=t;for(const d of t)this.remove(d);if(e===bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ka)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,l,c,d,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,l),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,d),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,h,g),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class af extends xn{constructor(e=[],t=as,i,r,s,a,l,c,d,u){super(e,t,i,r,s,a,l,c,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Pp extends Er{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new af(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:En}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ci(5,5,5),s=new qi({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:Vi});s.uniforms.tEquirect.value=t;const a=new mt(r,s),l=t.minFilter;return t.minFilter===pr&&(t.minFilter=En),new Cp(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class Et extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Lp={type:"move"};class Fo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const l=this._targetRay,c=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),p=this._getHandJoint(d,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=d.joints["index-finger-tip"],f=d.joints["thumb-tip"],h=u.position.distanceTo(f.position),g=.02,x=.005;d.inputState.pinching&&h>g+x?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&h<=g-x&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Lp)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Et;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Dc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new Dc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Dp extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ui,this.environmentIntensity=1,this.environmentRotation=new ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ip{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ac,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const vn=new O;class ja{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=jn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Bt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=jn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=jn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=jn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=jn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),r=Bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),r=Bt(r,this.array),s=Bt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Xn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ja(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class oc extends ji{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Xr;const bs=new O,Gr=new O,Vr=new O,Wr=new pt,Ss=new pt,of=new Xt,_a=new O,Ms=new O,va=new O,Ed=new pt,zo=new pt,Td=new pt;class Ja extends tn{constructor(e=new oc){if(super(),this.isSprite=!0,this.type="Sprite",Xr===void 0){Xr=new un;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ip(t,5);Xr.setIndex([0,1,2,0,2,3]),Xr.setAttribute("position",new ja(i,3,0,!1)),Xr.setAttribute("uv",new ja(i,2,3,!1))}this.geometry=Xr,this.material=e,this.center=new pt(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gr.setFromMatrixScale(this.matrixWorld),of.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Vr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gr.multiplyScalar(-Vr.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;ya(_a.set(-.5,-.5,0),Vr,a,Gr,r,s),ya(Ms.set(.5,-.5,0),Vr,a,Gr,r,s),ya(va.set(.5,.5,0),Vr,a,Gr,r,s),Ed.set(0,0),zo.set(1,0),Td.set(1,1);let l=e.ray.intersectTriangle(_a,Ms,va,!1,bs);if(l===null&&(ya(Ms.set(-.5,.5,0),Vr,a,Gr,r,s),zo.set(0,1),l=e.ray.intersectTriangle(_a,va,Ms,!1,bs),l===null))return;const c=e.ray.origin.distanceTo(bs);c<e.near||c>e.far||t.push({distance:c,point:bs.clone(),uv:Dn.getInterpolation(bs,_a,Ms,va,Ed,zo,Td,new pt),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function ya(n,e,t,i,r,s){Wr.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(Ss.x=s*Wr.x-r*Wr.y,Ss.y=r*Wr.x+s*Wr.y):Ss.copy(Wr),n.copy(e),n.x+=Ss.x,n.y+=Ss.y,n.applyMatrix4(of)}const No=new O,kp=new O,Up=new gt;class or{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=No.subVectors(i,t).cross(kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(No),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Up.getNormalMatrix(e),r=this.coplanarPoint(No).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const nr=new Ys,ba=new O;class Ic{constructor(e=new or,t=new or,i=new or,r=new or,s=new or,a=new or){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(r),l[4].copy(s),l[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=bi){const i=this.planes,r=e.elements,s=r[0],a=r[1],l=r[2],c=r[3],d=r[4],u=r[5],f=r[6],h=r[7],g=r[8],x=r[9],_=r[10],m=r[11],p=r[12],R=r[13],L=r[14],w=r[15];if(i[0].setComponents(c-s,h-d,m-g,w-p).normalize(),i[1].setComponents(c+s,h+d,m+g,w+p).normalize(),i[2].setComponents(c+a,h+u,m+x,w+R).normalize(),i[3].setComponents(c-a,h-u,m-x,w-R).normalize(),i[4].setComponents(c-l,h-f,m-_,w-L).normalize(),t===bi)i[5].setComponents(c+l,h+f,m+_,w+L).normalize();else if(t===Ka)i[5].setComponents(l,f,_,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){return nr.center.set(0,0,0),nr.radius=.7071067811865476,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(ba.x=r.normal.x>0?e.max.x:e.min.x,ba.y=r.normal.y>0?e.max.y:e.min.y,ba.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ba)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class kc extends ji{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Qa=new O,eo=new O,Ad=new Xt,ws=new ro,Sa=new Ys,Bo=new O,Rd=new O;class Fp extends tn{constructor(e=new un,t=new kc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Qa.fromBufferAttribute(t,r-1),eo.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Qa.distanceTo(eo);e.setAttribute("lineDistance",new Wt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sa.copy(i.boundingSphere),Sa.applyMatrix4(r),Sa.radius+=s,e.ray.intersectsSphere(Sa)===!1)return;Ad.copy(r).invert(),ws.copy(e.ray).applyMatrix4(Ad);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,d=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){const g=Math.max(0,a.start),x=Math.min(u.count,a.start+a.count);for(let _=g,m=x-1;_<m;_+=d){const p=u.getX(_),R=u.getX(_+1),L=Ma(this,e,ws,c,p,R,_);L&&t.push(L)}if(this.isLineLoop){const _=u.getX(x-1),m=u.getX(g),p=Ma(this,e,ws,c,_,m,x-1);p&&t.push(p)}}else{const g=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let _=g,m=x-1;_<m;_+=d){const p=Ma(this,e,ws,c,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){const _=Ma(this,e,ws,c,x-1,g,x-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function Ma(n,e,t,i,r,s,a){const l=n.geometry.attributes.position;if(Qa.fromBufferAttribute(l,r),eo.fromBufferAttribute(l,s),t.distanceSqToSegment(Qa,eo,Bo,Rd)>i)return;Bo.applyMatrix4(n.matrixWorld);const d=e.ray.origin.distanceTo(Bo);if(!(d<e.near||d>e.far))return{distance:d,point:Rd.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Cd=new O,Pd=new O;class lf extends Fp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Cd.fromBufferAttribute(t,r),Pd.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Cd.distanceTo(Pd);e.setAttribute("lineDistance",new Wt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class cf extends ji{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Ld=new Xt,lc=new ro,wa=new Ys,Ea=new O;class zp extends tn{constructor(e=new un,t=new cf){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wa.copy(i.boundingSphere),wa.applyMatrix4(r),wa.radius+=s,e.ray.intersectsSphere(wa)===!1)return;Ld.copy(r).invert(),lc.copy(e.ray).applyMatrix4(Ld);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,d=i.index,f=i.attributes.position;if(d!==null){const h=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=h,_=g;x<_;x++){const m=d.getX(x);Ea.fromBufferAttribute(f,m),Dd(Ea,m,c,r,e,t,this)}}else{const h=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=h,_=g;x<_;x++)Ea.fromBufferAttribute(f,x),Dd(Ea,x,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function Dd(n,e,t,i,r,s,a){const l=lc.distanceSqToPoint(n);if(l<t){const c=new O;lc.closestPointToPoint(n,c),c.applyMatrix4(i);const d=r.ray.origin.distanceTo(c);if(d<r.near||d>r.far)return;s.push({distance:d,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class br extends xn{constructor(e,t,i,r,s,a,l,c,d){super(e,t,i,r,s,a,l,c,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class df extends xn{constructor(e,t,i=wr,r,s,a,l=si,c=si,d,u=zs){if(u!==zs&&u!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,r,s,a,l,c,u,i,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Pc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class qs extends un{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:l,thetaLength:c};const d=this;r=Math.floor(r),s=Math.floor(s);const u=[],f=[],h=[],g=[];let x=0;const _=[],m=i/2;let p=0;R(),a===!1&&(e>0&&L(!0),t>0&&L(!1)),this.setIndex(u),this.setAttribute("position",new Wt(f,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(g,2));function R(){const w=new O,B=new O;let U=0;const A=(t-e)/i;for(let P=0;P<=s;P++){const S=[],y=P/s,F=y*(t-e)+e;for(let Z=0;Z<=r;Z++){const X=Z/r,j=X*c+l,te=Math.sin(j),ne=Math.cos(j);B.x=F*te,B.y=-y*i+m,B.z=F*ne,f.push(B.x,B.y,B.z),w.set(te,A,ne).normalize(),h.push(w.x,w.y,w.z),g.push(X,1-y),S.push(x++)}_.push(S)}for(let P=0;P<r;P++)for(let S=0;S<s;S++){const y=_[S][P],F=_[S+1][P],Z=_[S+1][P+1],X=_[S][P+1];(e>0||S!==0)&&(u.push(y,F,X),U+=3),(t>0||S!==s-1)&&(u.push(F,Z,X),U+=3)}d.addGroup(p,U,0),p+=U}function L(w){const B=x,U=new pt,A=new O;let P=0;const S=w===!0?e:t,y=w===!0?1:-1;for(let Z=1;Z<=r;Z++)f.push(0,m*y,0),h.push(0,y,0),g.push(.5,.5),x++;const F=x;for(let Z=0;Z<=r;Z++){const j=Z/r*c+l,te=Math.cos(j),ne=Math.sin(j);A.x=S*ne,A.y=m*y,A.z=S*te,f.push(A.x,A.y,A.z),h.push(0,y,0),U.x=te*.5+.5,U.y=ne*.5*y+.5,g.push(U.x,U.y),x++}for(let Z=0;Z<r;Z++){const X=B+Z,j=F+Z;w===!0?u.push(j,j+1,X):u.push(j+1,j,X),P+=3}d.addGroup(p,P,w===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class $s extends qs{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,l=Math.PI*2){super(0,e,t,i,r,s,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:l}}static fromJSON(e){return new $s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Uc extends un{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];l(r),d(i),u(),this.setAttribute("position",new Wt(s,3)),this.setAttribute("normal",new Wt(s.slice(),3)),this.setAttribute("uv",new Wt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function l(R){const L=new O,w=new O,B=new O;for(let U=0;U<t.length;U+=3)g(t[U+0],L),g(t[U+1],w),g(t[U+2],B),c(L,w,B,R)}function c(R,L,w,B){const U=B+1,A=[];for(let P=0;P<=U;P++){A[P]=[];const S=R.clone().lerp(w,P/U),y=L.clone().lerp(w,P/U),F=U-P;for(let Z=0;Z<=F;Z++)Z===0&&P===U?A[P][Z]=S:A[P][Z]=S.clone().lerp(y,Z/F)}for(let P=0;P<U;P++)for(let S=0;S<2*(U-P)-1;S++){const y=Math.floor(S/2);S%2===0?(h(A[P][y+1]),h(A[P+1][y]),h(A[P][y])):(h(A[P][y+1]),h(A[P+1][y+1]),h(A[P+1][y]))}}function d(R){const L=new O;for(let w=0;w<s.length;w+=3)L.x=s[w+0],L.y=s[w+1],L.z=s[w+2],L.normalize().multiplyScalar(R),s[w+0]=L.x,s[w+1]=L.y,s[w+2]=L.z}function u(){const R=new O;for(let L=0;L<s.length;L+=3){R.x=s[L+0],R.y=s[L+1],R.z=s[L+2];const w=m(R)/2/Math.PI+.5,B=p(R)/Math.PI+.5;a.push(w,1-B)}x(),f()}function f(){for(let R=0;R<a.length;R+=6){const L=a[R+0],w=a[R+2],B=a[R+4],U=Math.max(L,w,B),A=Math.min(L,w,B);U>.9&&A<.1&&(L<.2&&(a[R+0]+=1),w<.2&&(a[R+2]+=1),B<.2&&(a[R+4]+=1))}}function h(R){s.push(R.x,R.y,R.z)}function g(R,L){const w=R*3;L.x=e[w+0],L.y=e[w+1],L.z=e[w+2]}function x(){const R=new O,L=new O,w=new O,B=new O,U=new pt,A=new pt,P=new pt;for(let S=0,y=0;S<s.length;S+=9,y+=6){R.set(s[S+0],s[S+1],s[S+2]),L.set(s[S+3],s[S+4],s[S+5]),w.set(s[S+6],s[S+7],s[S+8]),U.set(a[y+0],a[y+1]),A.set(a[y+2],a[y+3]),P.set(a[y+4],a[y+5]),B.copy(R).add(L).add(w).divideScalar(3);const F=m(B);_(U,y+0,R,F),_(A,y+2,L,F),_(P,y+4,w,F)}}function _(R,L,w,B){B<0&&R.x===1&&(a[L]=R.x-1),w.x===0&&w.z===0&&(a[L]=B/2/Math.PI+.5)}function m(R){return Math.atan2(R.z,-R.x)}function p(R){return Math.atan2(-R.y,Math.sqrt(R.x*R.x+R.z*R.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Uc(e.vertices,e.indices,e.radius,e.details)}}class Ks extends Uc{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Ks(e.radius,e.detail)}}const Ta=new O,Aa=new O,Oo=new O,Ra=new Dn;class Np extends un{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(es*t),a=e.getIndex(),l=e.getAttribute("position"),c=a?a.count:l.count,d=[0,0,0],u=["a","b","c"],f=new Array(3),h={},g=[];for(let x=0;x<c;x+=3){a?(d[0]=a.getX(x),d[1]=a.getX(x+1),d[2]=a.getX(x+2)):(d[0]=x,d[1]=x+1,d[2]=x+2);const{a:_,b:m,c:p}=Ra;if(_.fromBufferAttribute(l,d[0]),m.fromBufferAttribute(l,d[1]),p.fromBufferAttribute(l,d[2]),Ra.getNormal(Oo),f[0]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,f[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,f[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let R=0;R<3;R++){const L=(R+1)%3,w=f[R],B=f[L],U=Ra[u[R]],A=Ra[u[L]],P=`${w}_${B}`,S=`${B}_${w}`;S in h&&h[S]?(Oo.dot(h[S].normal)<=s&&(g.push(U.x,U.y,U.z),g.push(A.x,A.y,A.z)),h[S]=null):P in h||(h[P]={index0:d[R],index1:d[L],normal:Oo.clone()})}}for(const x in h)if(h[x]){const{index0:_,index1:m}=h[x];Ta.fromBufferAttribute(l,_),Aa.fromBufferAttribute(l,m),g.push(Ta.x,Ta.y,Ta.z),g.push(Aa.x,Aa.y,Aa.z)}this.setAttribute("position",new Wt(g,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Gn extends un{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,l=Math.floor(i),c=Math.floor(r),d=l+1,u=c+1,f=e/l,h=t/c,g=[],x=[],_=[],m=[];for(let p=0;p<u;p++){const R=p*h-a;for(let L=0;L<d;L++){const w=L*f-s;x.push(w,-R,0),_.push(0,0,1),m.push(L/l),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let R=0;R<l;R++){const L=R+d*p,w=R+d*(p+1),B=R+1+d*(p+1),U=R+1+d*p;g.push(L,w,U),g.push(w,B,U)}this.setIndex(g),this.setAttribute("position",new Wt(x,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gn(e.width,e.height,e.widthSegments,e.heightSegments)}}class js extends un{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const l=[],c=[],d=[],u=[];let f=e;const h=(t-e)/r,g=new O,x=new pt;for(let _=0;_<=r;_++){for(let m=0;m<=i;m++){const p=s+m/i*a;g.x=f*Math.cos(p),g.y=f*Math.sin(p),c.push(g.x,g.y,g.z),d.push(0,0,1),x.x=(g.x/t+1)/2,x.y=(g.y/t+1)/2,u.push(x.x,x.y)}f+=h}for(let _=0;_<r;_++){const m=_*(i+1);for(let p=0;p<i;p++){const R=p+m,L=R,w=R+i+1,B=R+i+2,U=R+1;l.push(L,w,U),l.push(w,B,U)}}this.setIndex(l),this.setAttribute("position",new Wt(c,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new js(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Js extends un{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+l,Math.PI);let d=0;const u=[],f=new O,h=new O,g=[],x=[],_=[],m=[];for(let p=0;p<=i;p++){const R=[],L=p/i;let w=0;p===0&&a===0?w=.5/t:p===i&&c===Math.PI&&(w=-.5/t);for(let B=0;B<=t;B++){const U=B/t;f.x=-e*Math.cos(r+U*s)*Math.sin(a+L*l),f.y=e*Math.cos(a+L*l),f.z=e*Math.sin(r+U*s)*Math.sin(a+L*l),x.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),m.push(U+w,1-L),R.push(d++)}u.push(R)}for(let p=0;p<i;p++)for(let R=0;R<t;R++){const L=u[p][R+1],w=u[p][R],B=u[p+1][R],U=u[p+1][R+1];(p!==0||a>0)&&g.push(L,w,U),(p!==i-1||c<Math.PI)&&g.push(w,B,U)}this.setIndex(g),this.setAttribute("position",new Wt(x,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Js(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class $r extends un{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const a=[],l=[],c=[],d=[],u=new O,f=new O,h=new O;for(let g=0;g<=i;g++)for(let x=0;x<=r;x++){const _=x/r*s,m=g/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(_),f.y=(e+t*Math.cos(m))*Math.sin(_),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),h.subVectors(f,u).normalize(),c.push(h.x,h.y,h.z),d.push(x/r),d.push(g/i)}for(let g=1;g<=i;g++)for(let x=1;x<=r;x++){const _=(r+1)*g+x-1,m=(r+1)*(g-1)+x-1,p=(r+1)*(g-1)+x,R=(r+1)*g+x;a.push(_,m,R),a.push(m,p,R)}this.setIndex(a),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $r(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class ci extends ji{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ku,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bp extends ji{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Op extends ji{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Id={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Hp{constructor(e,t,i){const r=this;let s=!1,a=0,l=0,c;const d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){l++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,l),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,l),a===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return d.push(u,f),this},this.removeHandler=function(u){const f=d.indexOf(u);return f!==-1&&d.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=d.length;f<h;f+=2){const g=d[f],x=d[f+1];if(g.global&&(g.lastIndex=0),g.test(u))return x}return null}}}const Xp=new Hp;class Fc{constructor(e){this.manager=e!==void 0?e:Xp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Fc.DEFAULT_MATERIAL_NAME="__DEFAULT";class Gp extends Fc{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Id.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;const l=Os("img");function c(){u(),Id.add(e,this),t&&t(this),s.manager.itemEnd(e)}function d(f){u(),r&&r(f),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){l.removeEventListener("load",c,!1),l.removeEventListener("error",d,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),s.manager.itemStart(e),l.src=e,l}}class Vp extends Fc{constructor(e){super(e)}load(e,t,i,r){const s=new xn,a=new Gp(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(l){s.image=l,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class zc extends tn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Wp extends zc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Ho=new Xt,kd=new O,Ud=new O;class uf{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ic,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;kd.setFromMatrixPosition(e.matrixWorld),t.position.copy(kd),Ud.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ud),t.updateMatrixWorld(),Ho.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ho),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ho)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Fd=new Xt,Es=new O,Xo=new O;class Zp extends uf{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new Ht(2,1,1,1),new Ht(0,1,1,1),new Ht(3,1,1,1),new Ht(1,1,1,1),new Ht(3,0,1,1),new Ht(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Es.setFromMatrixPosition(e.matrixWorld),i.position.copy(Es),Xo.copy(i.position),Xo.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Xo),i.updateMatrixWorld(),r.makeTranslation(-Es.x,-Es.y,-Es.z),Fd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fd)}}class Ca extends zc{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Zp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ff extends sf{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,l=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,a=s+d*this.view.width,l-=u*this.view.offsetY,c=l-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Yp extends uf{constructor(){super(new ff(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class qp extends zc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new Yp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class $p extends Ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const zd=new Xt;class Kp{constructor(e,t,i=0,r=1/0){this.ray=new ro(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Lc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zd),this}intersectObject(e,t=!0,i=[]){return cc(e,this,i,t),i.sort(Nd),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)cc(e[r],this,i,t);return i.sort(Nd),i}}function Nd(n,e){return n.distance-e.distance}function cc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,l=s.length;a<l;a++)cc(s[a],e,t,!0)}}function Bd(n,e,t,i){const r=jp(i);switch(t){case Gu:return n*e;case Wu:return n*e;case Zu:return n*e*2;case Yu:return n*e/r.components*r.byteLength;case Tc:return n*e/r.components*r.byteLength;case qu:return n*e*2/r.components*r.byteLength;case Ac:return n*e*2/r.components*r.byteLength;case Vu:return n*e*3/r.components*r.byteLength;case ti:return n*e*4/r.components*r.byteLength;case Rc:return n*e*4/r.components*r.byteLength;case Na:case Ba:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oa:case Ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ul:case zl:return Math.max(n,16)*Math.max(e,8)/4;case kl:case Fl:return Math.max(n,8)*Math.max(e,8)/2;case Nl:case Bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ql:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ec:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Xa:case tc:case nc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $u:case ic:return Math.ceil(n/4)*Math.ceil(e/4)*8;case rc:case sc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jp(n){switch(n){case Ai:case Ou:return{byteLength:1,components:1};case Us:case Hu:case Ws:return{byteLength:2,components:1};case wc:case Ec:return{byteLength:2,components:4};case wr:case Mc:case yi:return{byteLength:4,components:1};case Xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function hf(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Jp(n){const e=new WeakMap;function t(l,c){const d=l.array,u=l.usage,f=d.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,d,u),l.onUploadCallback();let g;if(d instanceof Float32Array)g=n.FLOAT;else if(d instanceof Uint16Array)l.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)g=n.SHORT;else if(d instanceof Uint32Array)g=n.UNSIGNED_INT;else if(d instanceof Int32Array)g=n.INT;else if(d instanceof Int8Array)g=n.BYTE;else if(d instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:h,type:g,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,d){const u=c.array,f=c.updateRanges;if(n.bindBuffer(d,l),f.length===0)n.bufferSubData(d,0,u);else{f.sort((g,x)=>g.start-x.start);let h=0;for(let g=1;g<f.length;g++){const x=f[h],_=f[g];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++h,f[h]=_)}f.length=h+1;for(let g=0,x=f.length;g<x;g++){const _=f[g];n.bufferSubData(d,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:r,remove:s,update:a}}var Qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e0=`#ifdef USE_ALPHAHASH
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
#endif`,t0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s0=`#ifdef USE_AOMAP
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
#endif`,a0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o0=`#ifdef USE_BATCHING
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
#endif`,l0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f0=`#ifdef USE_IRIDESCENCE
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
#endif`,h0=`#ifdef USE_BUMPMAP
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
#endif`,p0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,b0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,S0=`#define PI 3.141592653589793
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
} // validated`,M0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,w0=`vec3 transformedNormal = objectNormal;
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
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C0="gl_FragColor = linearToOutputTexel( gl_FragColor );",P0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L0=`#ifdef USE_ENVMAP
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
#endif`,D0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,I0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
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
#endif`,F0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O0=`#ifdef USE_GRADIENTMAP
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
}`,H0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V0=`uniform bool receiveShadow;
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
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,Z0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,q0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K0=`PhysicalMaterial material;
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
#endif`,j0=`struct PhysicalMaterial {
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
}`,J0=`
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
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,lm=`#if defined( USE_POINTS_UV )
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
#endif`,cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pm=`#ifdef USE_MORPHTARGETS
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
#endif`,mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bm=`#ifdef USE_NORMALMAP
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
#endif`,Sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Em=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zm=`float getShadowMask() {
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
}`,Nm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,Om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hm=`#ifdef USE_SKINNING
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
#endif`,Xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Vm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zm=`#ifdef USE_TRANSMISSION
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
#endif`,Ym=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Jm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qm=`uniform sampler2D t2D;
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ig=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`#include <common>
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
}`,sg=`#if DEPTH_PACKING == 3200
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
}`,ag=`#define DISTANCE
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
}`,og=`#define DISTANCE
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`uniform float scale;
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
}`,ug=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,hg=`uniform vec3 diffuse;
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
}`,pg=`#define LAMBERT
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define MATCAP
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
}`,xg=`#define MATCAP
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
}`,_g=`#define NORMAL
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
}`,vg=`#define NORMAL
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
}`,yg=`#define PHONG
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
}`,bg=`#define PHONG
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
}`,Sg=`#define STANDARD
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
}`,Mg=`#define STANDARD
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
}`,wg=`#define TOON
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
}`,Eg=`#define TOON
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
}`,Tg=`uniform float size;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Rg=`#include <common>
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
}`,Cg=`uniform vec3 color;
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
}`,Pg=`uniform float rotation;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:Qp,alphahash_pars_fragment:e0,alphamap_fragment:t0,alphamap_pars_fragment:n0,alphatest_fragment:i0,alphatest_pars_fragment:r0,aomap_fragment:s0,aomap_pars_fragment:a0,batching_pars_vertex:o0,batching_vertex:l0,begin_vertex:c0,beginnormal_vertex:d0,bsdfs:u0,iridescence_fragment:f0,bumpmap_pars_fragment:h0,clipping_planes_fragment:p0,clipping_planes_pars_fragment:m0,clipping_planes_pars_vertex:g0,clipping_planes_vertex:x0,color_fragment:_0,color_pars_fragment:v0,color_pars_vertex:y0,color_vertex:b0,common:S0,cube_uv_reflection_fragment:M0,defaultnormal_vertex:w0,displacementmap_pars_vertex:E0,displacementmap_vertex:T0,emissivemap_fragment:A0,emissivemap_pars_fragment:R0,colorspace_fragment:C0,colorspace_pars_fragment:P0,envmap_fragment:L0,envmap_common_pars_fragment:D0,envmap_pars_fragment:I0,envmap_pars_vertex:k0,envmap_physical_pars_fragment:W0,envmap_vertex:U0,fog_vertex:F0,fog_pars_vertex:z0,fog_fragment:N0,fog_pars_fragment:B0,gradientmap_pars_fragment:O0,lightmap_pars_fragment:H0,lights_lambert_fragment:X0,lights_lambert_pars_fragment:G0,lights_pars_begin:V0,lights_toon_fragment:Z0,lights_toon_pars_fragment:Y0,lights_phong_fragment:q0,lights_phong_pars_fragment:$0,lights_physical_fragment:K0,lights_physical_pars_fragment:j0,lights_fragment_begin:J0,lights_fragment_maps:Q0,lights_fragment_end:em,logdepthbuf_fragment:tm,logdepthbuf_pars_fragment:nm,logdepthbuf_pars_vertex:im,logdepthbuf_vertex:rm,map_fragment:sm,map_pars_fragment:am,map_particle_fragment:om,map_particle_pars_fragment:lm,metalnessmap_fragment:cm,metalnessmap_pars_fragment:dm,morphinstance_vertex:um,morphcolor_vertex:fm,morphnormal_vertex:hm,morphtarget_pars_vertex:pm,morphtarget_vertex:mm,normal_fragment_begin:gm,normal_fragment_maps:xm,normal_pars_fragment:_m,normal_pars_vertex:vm,normal_vertex:ym,normalmap_pars_fragment:bm,clearcoat_normal_fragment_begin:Sm,clearcoat_normal_fragment_maps:Mm,clearcoat_pars_fragment:wm,iridescence_pars_fragment:Em,opaque_fragment:Tm,packing:Am,premultiplied_alpha_fragment:Rm,project_vertex:Cm,dithering_fragment:Pm,dithering_pars_fragment:Lm,roughnessmap_fragment:Dm,roughnessmap_pars_fragment:Im,shadowmap_pars_fragment:km,shadowmap_pars_vertex:Um,shadowmap_vertex:Fm,shadowmask_pars_fragment:zm,skinbase_vertex:Nm,skinning_pars_vertex:Bm,skinning_vertex:Om,skinnormal_vertex:Hm,specularmap_fragment:Xm,specularmap_pars_fragment:Gm,tonemapping_fragment:Vm,tonemapping_pars_fragment:Wm,transmission_fragment:Zm,transmission_pars_fragment:Ym,uv_pars_fragment:qm,uv_pars_vertex:$m,uv_vertex:Km,worldpos_vertex:jm,background_vert:Jm,background_frag:Qm,backgroundCube_vert:eg,backgroundCube_frag:tg,cube_vert:ng,cube_frag:ig,depth_vert:rg,depth_frag:sg,distanceRGBA_vert:ag,distanceRGBA_frag:og,equirect_vert:lg,equirect_frag:cg,linedashed_vert:dg,linedashed_frag:ug,meshbasic_vert:fg,meshbasic_frag:hg,meshlambert_vert:pg,meshlambert_frag:mg,meshmatcap_vert:gg,meshmatcap_frag:xg,meshnormal_vert:_g,meshnormal_frag:vg,meshphong_vert:yg,meshphong_frag:bg,meshphysical_vert:Sg,meshphysical_frag:Mg,meshtoon_vert:wg,meshtoon_frag:Eg,points_vert:Tg,points_frag:Ag,shadow_vert:Rg,shadow_frag:Cg,sprite_vert:Pg,sprite_frag:Lg},Ue={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new gt}},envmap:{envMap:{value:null},envMapRotation:{value:new gt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new gt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new gt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new gt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new gt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new gt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new gt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new gt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new gt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0},uvTransform:{value:new gt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new gt},alphaMap:{value:null},alphaMapTransform:{value:new gt},alphaTest:{value:0}}},li={basic:{uniforms:yn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:yn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new qe(0)}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:yn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:yn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:yn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new qe(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:yn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:yn([Ue.points,Ue.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:yn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:yn([Ue.common,Ue.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:yn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:yn([Ue.sprite,Ue.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new gt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new gt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distanceRGBA:{uniforms:yn([Ue.common,Ue.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distanceRGBA_vert,fragmentShader:yt.distanceRGBA_frag},shadow:{uniforms:yn([Ue.lights,Ue.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};li.physical={uniforms:yn([li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new gt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new gt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new gt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new gt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new gt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new gt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new gt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new gt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new gt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new gt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new gt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new gt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};const Pa={r:0,b:0,g:0},ir=new ui,Dg=new Xt;function Ig(n,e,t,i,r,s,a){const l=new qe(0);let c=s===!0?0:1,d,u,f=null,h=0,g=null;function x(L){let w=L.isScene===!0?L.background:null;return w&&w.isTexture&&(w=(L.backgroundBlurriness>0?t:e).get(w)),w}function _(L){let w=!1;const B=x(L);B===null?p(l,c):B&&B.isColor&&(p(B,1),w=!0);const U=n.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(L,w){const B=x(w);B&&(B.isCubeTexture||B.mapping===io)?(u===void 0&&(u=new mt(new Ci(1,1,1),new qi({name:"BackgroundCubeMaterial",uniforms:cs(li.backgroundCube.uniforms),vertexShader:li.backgroundCube.vertexShader,fragmentShader:li.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ir.copy(w.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),u.material.uniforms.envMap.value=B,u.material.uniforms.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(ir)),u.material.toneMapped=Ut.getTransfer(B.colorSpace)!==Ot,(f!==B||h!==B.version||g!==n.toneMapping)&&(u.material.needsUpdate=!0,f=B,h=B.version,g=n.toneMapping),u.layers.enableAll(),L.unshift(u,u.geometry,u.material,0,0,null)):B&&B.isTexture&&(d===void 0&&(d=new mt(new Gn(2,2),new qi({name:"BackgroundMaterial",uniforms:cs(li.background.uniforms),vertexShader:li.background.vertexShader,fragmentShader:li.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=B,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.toneMapped=Ut.getTransfer(B.colorSpace)!==Ot,B.matrixAutoUpdate===!0&&B.updateMatrix(),d.material.uniforms.uvTransform.value.copy(B.matrix),(f!==B||h!==B.version||g!==n.toneMapping)&&(d.material.needsUpdate=!0,f=B,h=B.version,g=n.toneMapping),d.layers.enableAll(),L.unshift(d,d.geometry,d.material,0,0,null))}function p(L,w){L.getRGB(Pa,rf(n)),i.buffers.color.setClear(Pa.r,Pa.g,Pa.b,w,a)}function R(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return l},setClearColor:function(L,w=1){l.set(L),c=w,p(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(L){c=L,p(l,c)},render:_,addToRenderList:m,dispose:R}}function kg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function l(y,F,Z,X,j){let te=!1;const ne=f(X,Z,F);s!==ne&&(s=ne,d(s.object)),te=g(y,X,Z,j),te&&x(y,X,Z,j),j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(te||a)&&(a=!1,w(y,F,Z,X),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function c(){return n.createVertexArray()}function d(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function f(y,F,Z){const X=Z.wireframe===!0;let j=i[y.id];j===void 0&&(j={},i[y.id]=j);let te=j[F.id];te===void 0&&(te={},j[F.id]=te);let ne=te[X];return ne===void 0&&(ne=h(c()),te[X]=ne),ne}function h(y){const F=[],Z=[],X=[];for(let j=0;j<t;j++)F[j]=0,Z[j]=0,X[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Z,attributeDivisors:X,object:y,attributes:{},index:null}}function g(y,F,Z,X){const j=s.attributes,te=F.attributes;let ne=0;const ce=Z.getAttributes();for(const oe in ce)if(ce[oe].location>=0){const Fe=j[oe];let ye=te[oe];if(ye===void 0&&(oe==="instanceMatrix"&&y.instanceMatrix&&(ye=y.instanceMatrix),oe==="instanceColor"&&y.instanceColor&&(ye=y.instanceColor)),Fe===void 0||Fe.attribute!==ye||ye&&Fe.data!==ye.data)return!0;ne++}return s.attributesNum!==ne||s.index!==X}function x(y,F,Z,X){const j={},te=F.attributes;let ne=0;const ce=Z.getAttributes();for(const oe in ce)if(ce[oe].location>=0){let Fe=te[oe];Fe===void 0&&(oe==="instanceMatrix"&&y.instanceMatrix&&(Fe=y.instanceMatrix),oe==="instanceColor"&&y.instanceColor&&(Fe=y.instanceColor));const ye={};ye.attribute=Fe,Fe&&Fe.data&&(ye.data=Fe.data),j[oe]=ye,ne++}s.attributes=j,s.attributesNum=ne,s.index=X}function _(){const y=s.newAttributes;for(let F=0,Z=y.length;F<Z;F++)y[F]=0}function m(y){p(y,0)}function p(y,F){const Z=s.newAttributes,X=s.enabledAttributes,j=s.attributeDivisors;Z[y]=1,X[y]===0&&(n.enableVertexAttribArray(y),X[y]=1),j[y]!==F&&(n.vertexAttribDivisor(y,F),j[y]=F)}function R(){const y=s.newAttributes,F=s.enabledAttributes;for(let Z=0,X=F.length;Z<X;Z++)F[Z]!==y[Z]&&(n.disableVertexAttribArray(Z),F[Z]=0)}function L(y,F,Z,X,j,te,ne){ne===!0?n.vertexAttribIPointer(y,F,Z,j,te):n.vertexAttribPointer(y,F,Z,X,j,te)}function w(y,F,Z,X){_();const j=X.attributes,te=Z.getAttributes(),ne=F.defaultAttributeValues;for(const ce in te){const oe=te[ce];if(oe.location>=0){let be=j[ce];if(be===void 0&&(ce==="instanceMatrix"&&y.instanceMatrix&&(be=y.instanceMatrix),ce==="instanceColor"&&y.instanceColor&&(be=y.instanceColor)),be!==void 0){const Fe=be.normalized,ye=be.itemSize,De=e.get(be);if(De===void 0)continue;const st=De.buffer,de=De.type,Se=De.bytesPerElement,ke=de===n.INT||de===n.UNSIGNED_INT||be.gpuType===Mc;if(be.isInterleavedBufferAttribute){const Ce=be.data,Ae=Ce.stride,ze=be.offset;if(Ce.isInstancedInterleavedBuffer){for(let q=0;q<oe.locationSize;q++)p(oe.location+q,Ce.meshPerAttribute);y.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Ce.meshPerAttribute*Ce.count)}else for(let q=0;q<oe.locationSize;q++)m(oe.location+q);n.bindBuffer(n.ARRAY_BUFFER,st);for(let q=0;q<oe.locationSize;q++)L(oe.location+q,ye/oe.locationSize,de,Fe,Ae*Se,(ze+ye/oe.locationSize*q)*Se,ke)}else{if(be.isInstancedBufferAttribute){for(let Ce=0;Ce<oe.locationSize;Ce++)p(oe.location+Ce,be.meshPerAttribute);y.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let Ce=0;Ce<oe.locationSize;Ce++)m(oe.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,st);for(let Ce=0;Ce<oe.locationSize;Ce++)L(oe.location+Ce,ye/oe.locationSize,de,Fe,ye*Se,ye/oe.locationSize*Ce*Se,ke)}}else if(ne!==void 0){const Fe=ne[ce];if(Fe!==void 0)switch(Fe.length){case 2:n.vertexAttrib2fv(oe.location,Fe);break;case 3:n.vertexAttrib3fv(oe.location,Fe);break;case 4:n.vertexAttrib4fv(oe.location,Fe);break;default:n.vertexAttrib1fv(oe.location,Fe)}}}}R()}function B(){P();for(const y in i){const F=i[y];for(const Z in F){const X=F[Z];for(const j in X)u(X[j].object),delete X[j];delete F[Z]}delete i[y]}}function U(y){if(i[y.id]===void 0)return;const F=i[y.id];for(const Z in F){const X=F[Z];for(const j in X)u(X[j].object),delete X[j];delete F[Z]}delete i[y.id]}function A(y){for(const F in i){const Z=i[F];if(Z[y.id]===void 0)continue;const X=Z[y.id];for(const j in X)u(X[j].object),delete X[j];delete Z[y.id]}}function P(){S(),a=!0,s!==r&&(s=r,d(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:P,resetDefaultState:S,dispose:B,releaseStatesOfGeometry:U,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:R}}function Ug(n,e,t){let i;function r(d){i=d}function s(d,u){n.drawArrays(i,d,u),t.update(u,i,1)}function a(d,u,f){f!==0&&(n.drawArraysInstanced(i,d,u,f),t.update(u,i,f))}function l(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,u,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x];t.update(g,i,1)}function c(d,u,f,h){if(f===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<d.length;x++)a(d[x],u[x],h[x]);else{g.multiDrawArraysInstancedWEBGL(i,d,0,u,0,h,0,f);let x=0;for(let _=0;_<f;_++)x+=u[_]*h[_];t.update(x,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function Fg(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==ti&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(A){const P=A===Ws&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ai&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==yi&&!P)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const u=c(d);u!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);const f=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),R=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),L=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),B=x>0,U=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:d,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:g,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:R,maxVaryings:L,maxFragmentUniforms:w,vertexTextures:B,maxSamples:U}}function zg(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new or,l=new gt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const g=f.length!==0||h||i!==0||r;return r=h,i=f.length,g},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,g){const x=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!r||x===null||x.length===0||s&&!m)s?u(null):d();else{const R=s?0:i,L=R*4;let w=p.clippingState||null;c.value=w,w=u(x,h,L,g);for(let B=0;B!==L;++B)w[B]=t[B];p.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=R}};function d(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,g,x){const _=f!==null?f.length:0;let m=null;if(_!==0){if(m=c.value,x!==!0||m===null){const p=g+_*4,R=h.matrixWorldInverse;l.getNormalMatrix(R),(m===null||m.length<p)&&(m=new Float32Array(p));for(let L=0,w=g;L!==_;++L,w+=4)a.copy(f[L]).applyMatrix4(R,l),a.normal.toArray(m,w),m[w+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function Ng(n){let e=new WeakMap;function t(a,l){return l===Ll?a.mapping=as:l===Dl&&(a.mapping=os),a}function i(a){if(a&&a.isTexture){const l=a.mapping;if(l===Ll||l===Dl)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const d=new Pp(c.height);return d.fromEquirectangularTexture(n,a),e.set(a,d),a.addEventListener("dispose",r),t(d.texture,a.mapping)}else return null}}return a}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Kr=4,Od=[.125,.215,.35,.446,.526,.582],dr=20,Go=new ff,Hd=new qe;let Vo=null,Wo=0,Zo=0,Yo=!1;const lr=(1+Math.sqrt(5))/2,Zr=1/lr,Xd=[new O(-lr,Zr,0),new O(lr,Zr,0),new O(-Zr,0,lr),new O(Zr,0,lr),new O(0,lr,-Zr),new O(0,lr,Zr),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],Bg=new O;class Gd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:l=Bg}=s;Vo=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,l),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Vo,Wo,Zo),this._renderer.xr.enabled=Yo,e.scissorTest=!1,La(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===as||e.mapping===os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Vo=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Zo=this._renderer.getActiveMipmapLevel(),Yo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:En,minFilter:En,generateMipmaps:!1,type:Ws,format:ti,colorSpace:ls,depthBuffer:!1},r=Vd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vd(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Og(s)),this._blurMaterial=Hg(s,e,t)}return r}_compileMaterial(e){const t=new mt(this._lodPlanes[0],e);this._renderer.compile(t,Go)}_sceneToCubeUV(e,t,i,r,s){const c=new Ln(90,1,t,i),d=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,g=f.toneMapping;f.getClearColor(Hd),f.toneMapping=Wi,f.autoClear=!1;const x=new Yt({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),_=new mt(new Ci,x);let m=!1;const p=e.background;p?p.isColor&&(x.color.copy(p),e.background=null,m=!0):(x.color.copy(Hd),m=!0);for(let R=0;R<6;R++){const L=R%3;L===0?(c.up.set(0,d[R],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[R],s.y,s.z)):L===1?(c.up.set(0,0,d[R]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[R],s.z)):(c.up.set(0,d[R],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[R]));const w=this._cubeSize;La(r,L*w,R>2?w:0,w,w),f.setRenderTarget(r),m&&f.render(_,c),f.render(e,c)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=g,f.autoClear=h,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===as||e.mapping===os;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wd());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new mt(this._lodPlanes[0],s),l=s.uniforms;l.envMap.value=e;const c=this._cubeSize;La(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Go)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),l=Xd[(r-s-1)%Xd.length];this._blur(e,s-1,s,a,l)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,l){const c=this._renderer,d=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new mt(this._lodPlanes[r],d),h=d.uniforms,g=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*dr-1),_=s/x,m=isFinite(s)?1+Math.floor(u*_):dr;m>dr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${dr}`);const p=[];let R=0;for(let A=0;A<dr;++A){const P=A/_,S=Math.exp(-P*P/2);p.push(S),A===0?R+=S:A<m&&(R+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/R;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=a==="latitudinal",l&&(h.poleAxis.value=l);const{_lodMax:L}=this;h.dTheta.value=x,h.mipInt.value=L-i;const w=this._sizeLods[r],B=3*w*(r>L-Kr?r-L+Kr:0),U=4*(this._cubeSize-w);La(t,B,U,3*w,2*w),c.setRenderTarget(t),c.render(f,Go)}}function Og(n){const e=[],t=[],i=[];let r=n;const s=n-Kr+1+Od.length;for(let a=0;a<s;a++){const l=Math.pow(2,r);t.push(l);let c=1/l;a>n-Kr?c=Od[a-n+Kr-1]:a===0&&(c=0),i.push(c);const d=1/(l-2),u=-d,f=1+d,h=[u,u,f,u,f,f,u,u,f,f,u,f],g=6,x=6,_=3,m=2,p=1,R=new Float32Array(_*x*g),L=new Float32Array(m*x*g),w=new Float32Array(p*x*g);for(let U=0;U<g;U++){const A=U%3*2/3-1,P=U>2?0:-1,S=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];R.set(S,_*x*U),L.set(h,m*x*U);const y=[U,U,U,U,U,U];w.set(y,p*x*U)}const B=new un;B.setAttribute("position",new Xn(R,_)),B.setAttribute("uv",new Xn(L,m)),B.setAttribute("faceIndex",new Xn(w,p)),e.push(B),r>Kr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Vd(n,e,t){const i=new Er(n,e,t);return i.texture.mapping=io,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function La(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Hg(n,e,t){const i=new Float32Array(dr),r=new O(0,1,0);return new qi({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Wd(){return new qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Zd(){return new qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Nc(){return`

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
	`}function Xg(n){let e=new WeakMap,t=null;function i(l){if(l&&l.isTexture){const c=l.mapping,d=c===Ll||c===Dl,u=c===as||c===os;if(d||u){let f=e.get(l);const h=f!==void 0?f.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==h)return t===null&&(t=new Gd(n)),f=d?t.fromEquirectangular(l,f):t.fromCubemap(l,f),f.texture.pmremVersion=l.pmremVersion,e.set(l,f),f.texture;if(f!==void 0)return f.texture;{const g=l.image;return d&&g&&g.height>0||u&&g&&r(g)?(t===null&&(t=new Gd(n)),f=d?t.fromEquirectangular(l):t.fromCubemap(l),f.texture.pmremVersion=l.pmremVersion,e.set(l,f),l.addEventListener("dispose",s),f.texture):null}}}return l}function r(l){let c=0;const d=6;for(let u=0;u<d;u++)l[u]!==void 0&&c++;return c===d}function s(l){const c=l.target;c.removeEventListener("dispose",s);const d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Gg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ga("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Vg(n,e,t,i){const r={},s=new WeakMap;function a(f){const h=f.target;h.index!==null&&e.remove(h.index);for(const x in h.attributes)e.remove(h.attributes[x]);h.removeEventListener("dispose",a),delete r[h.id];const g=s.get(h);g&&(e.remove(g),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function l(f,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function c(f){const h=f.attributes;for(const g in h)e.update(h[g],n.ARRAY_BUFFER)}function d(f){const h=[],g=f.index,x=f.attributes.position;let _=0;if(g!==null){const R=g.array;_=g.version;for(let L=0,w=R.length;L<w;L+=3){const B=R[L+0],U=R[L+1],A=R[L+2];h.push(B,U,U,A,A,B)}}else if(x!==void 0){const R=x.array;_=x.version;for(let L=0,w=R.length/3-1;L<w;L+=3){const B=L+0,U=L+1,A=L+2;h.push(B,U,U,A,A,B)}}else return;const m=new(Ju(h)?nf:tf)(h,1);m.version=_;const p=s.get(f);p&&e.remove(p),s.set(f,m)}function u(f){const h=s.get(f);if(h){const g=f.index;g!==null&&h.version<g.version&&d(f)}else d(f);return s.get(f)}return{get:l,update:c,getWireframeAttribute:u}}function Wg(n,e,t){let i;function r(h){i=h}let s,a;function l(h){s=h.type,a=h.bytesPerElement}function c(h,g){n.drawElements(i,g,s,h*a),t.update(g,i,1)}function d(h,g,x){x!==0&&(n.drawElementsInstanced(i,g,s,h*a,x),t.update(g,i,x))}function u(h,g,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,s,h,0,x);let m=0;for(let p=0;p<x;p++)m+=g[p];t.update(m,i,1)}function f(h,g,x,_){if(x===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)d(h[p]/a,g[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,g,0,s,h,0,_,0,x);let p=0;for(let R=0;R<x;R++)p+=g[R]*_[R];t.update(p,i,1)}}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Zg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(s/3);break;case n.LINES:t.lines+=l*(s/2);break;case n.LINE_STRIP:t.lines+=l*(s-1);break;case n.LINE_LOOP:t.lines+=l*s;break;case n.POINTS:t.points+=l*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Yg(n,e,t){const i=new WeakMap,r=new Ht;function s(a,l,c){const d=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=u!==void 0?u.length:0;let h=i.get(l);if(h===void 0||h.count!==f){let y=function(){P.dispose(),i.delete(l),l.removeEventListener("dispose",y)};var g=y;h!==void 0&&h.texture.dispose();const x=l.morphAttributes.position!==void 0,_=l.morphAttributes.normal!==void 0,m=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],R=l.morphAttributes.normal||[],L=l.morphAttributes.color||[];let w=0;x===!0&&(w=1),_===!0&&(w=2),m===!0&&(w=3);let B=l.attributes.position.count*w,U=1;B>e.maxTextureSize&&(U=Math.ceil(B/e.maxTextureSize),B=e.maxTextureSize);const A=new Float32Array(B*U*4*f),P=new Qu(A,B,U,f);P.type=yi,P.needsUpdate=!0;const S=w*4;for(let F=0;F<f;F++){const Z=p[F],X=R[F],j=L[F],te=B*U*4*F;for(let ne=0;ne<Z.count;ne++){const ce=ne*S;x===!0&&(r.fromBufferAttribute(Z,ne),A[te+ce+0]=r.x,A[te+ce+1]=r.y,A[te+ce+2]=r.z,A[te+ce+3]=0),_===!0&&(r.fromBufferAttribute(X,ne),A[te+ce+4]=r.x,A[te+ce+5]=r.y,A[te+ce+6]=r.z,A[te+ce+7]=0),m===!0&&(r.fromBufferAttribute(j,ne),A[te+ce+8]=r.x,A[te+ce+9]=r.y,A[te+ce+10]=r.z,A[te+ce+11]=j.itemSize===4?r.w:1)}}h={count:f,texture:P,size:new pt(B,U)},i.set(l,h),l.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let x=0;for(let m=0;m<d.length;m++)x+=d[m];const _=l.morphTargetsRelative?1:1-x;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",d)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function qg(n,e,t,i){let r=new WeakMap;function s(c){const d=i.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==d&&(e.update(f),r.set(f,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const h=c.skeleton;r.get(h)!==d&&(h.update(),r.set(h,d))}return f}function a(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:a}}const pf=new xn,Yd=new df(1,1),mf=new Qu,gf=new hp,xf=new af,qd=[],$d=[],Kd=new Float32Array(16),jd=new Float32Array(9),Jd=new Float32Array(4);function hs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=qd[r];if(s===void 0&&(s=new Float32Array(r),qd[r]=s),e!==0){i.toArray(s,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(s,l)}return s}function sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function an(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function so(n,e){let t=$d[e];t===void 0&&(t=new Int32Array(e),$d[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $g(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Kg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2fv(this.addr,e),an(t,e)}}function jg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;n.uniform3fv(this.addr,e),an(t,e)}}function Jg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4fv(this.addr,e),an(t,e)}}function Qg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(sn(t,i))return;Jd.set(i),n.uniformMatrix2fv(this.addr,!1,Jd),an(t,i)}}function e1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(sn(t,i))return;jd.set(i),n.uniformMatrix3fv(this.addr,!1,jd),an(t,i)}}function t1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(sn(t,i))return;Kd.set(i),n.uniformMatrix4fv(this.addr,!1,Kd),an(t,i)}}function n1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function i1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2iv(this.addr,e),an(t,e)}}function r1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3iv(this.addr,e),an(t,e)}}function s1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4iv(this.addr,e),an(t,e)}}function a1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function o1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;n.uniform2uiv(this.addr,e),an(t,e)}}function l1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;n.uniform3uiv(this.addr,e),an(t,e)}}function c1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;n.uniform4uiv(this.addr,e),an(t,e)}}function d1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Yd.compareFunction=ju,s=Yd):s=pf,t.setTexture2D(e||s,r)}function u1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||gf,r)}function f1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||xf,r)}function h1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||mf,r)}function p1(n){switch(n){case 5126:return $g;case 35664:return Kg;case 35665:return jg;case 35666:return Jg;case 35674:return Qg;case 35675:return e1;case 35676:return t1;case 5124:case 35670:return n1;case 35667:case 35671:return i1;case 35668:case 35672:return r1;case 35669:case 35673:return s1;case 5125:return a1;case 36294:return o1;case 36295:return l1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return d1;case 35679:case 36299:case 36307:return u1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return h1}}function m1(n,e){n.uniform1fv(this.addr,e)}function g1(n,e){const t=hs(e,this.size,2);n.uniform2fv(this.addr,t)}function x1(n,e){const t=hs(e,this.size,3);n.uniform3fv(this.addr,t)}function _1(n,e){const t=hs(e,this.size,4);n.uniform4fv(this.addr,t)}function v1(n,e){const t=hs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function y1(n,e){const t=hs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function b1(n,e){const t=hs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function S1(n,e){n.uniform1iv(this.addr,e)}function M1(n,e){n.uniform2iv(this.addr,e)}function w1(n,e){n.uniform3iv(this.addr,e)}function E1(n,e){n.uniform4iv(this.addr,e)}function T1(n,e){n.uniform1uiv(this.addr,e)}function A1(n,e){n.uniform2uiv(this.addr,e)}function R1(n,e){n.uniform3uiv(this.addr,e)}function C1(n,e){n.uniform4uiv(this.addr,e)}function P1(n,e,t){const i=this.cache,r=e.length,s=so(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),an(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||pf,s[a])}function L1(n,e,t){const i=this.cache,r=e.length,s=so(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),an(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||gf,s[a])}function D1(n,e,t){const i=this.cache,r=e.length,s=so(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),an(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||xf,s[a])}function I1(n,e,t){const i=this.cache,r=e.length,s=so(t,r);sn(i,s)||(n.uniform1iv(this.addr,s),an(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||mf,s[a])}function k1(n){switch(n){case 5126:return m1;case 35664:return g1;case 35665:return x1;case 35666:return _1;case 35674:return v1;case 35675:return y1;case 35676:return b1;case 5124:case 35670:return S1;case 35667:case 35671:return M1;case 35668:case 35672:return w1;case 35669:case 35673:return E1;case 5125:return T1;case 36294:return A1;case 36295:return R1;case 36296:return C1;case 35678:case 36198:case 36298:case 36306:case 35682:return P1;case 35679:case 36299:case 36307:return L1;case 35680:case 36300:case 36308:case 36293:return D1;case 36289:case 36303:case 36311:case 36292:return I1}}class U1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=p1(t.type)}}class F1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=k1(t.type)}}class z1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const l=r[s];l.setValue(e,t[l.id],i)}}}const qo=/(\w+)(\])?(\[|\.)?/g;function Qd(n,e){n.seq.push(e),n.map[e.id]=e}function N1(n,e,t){const i=n.name,r=i.length;for(qo.lastIndex=0;;){const s=qo.exec(i),a=qo.lastIndex;let l=s[1];const c=s[2]==="]",d=s[3];if(c&&(l=l|0),d===void 0||d==="["&&a+2===r){Qd(t,d===void 0?new U1(l,n,e):new F1(l,n,e));break}else{let f=t.map[l];f===void 0&&(f=new z1(l),Qd(t,f)),t=f}}}class Va{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);N1(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const l=t[s],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function eu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const B1=37297;let O1=0;function H1(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}const tu=new gt;function X1(n){Ut._getMatrix(tu,Ut.workingColorSpace,n);const e=`mat3( ${tu.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(n)){case $a:return[e,"LinearTransferOETF"];case Ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function nu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+H1(n.getShaderSource(e),a)}else return r}function G1(n,e){const t=X1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function V1(n,e){let t;switch(e){case Eh:t="Linear";break;case Th:t="Reinhard";break;case Ah:t="Cineon";break;case Nu:t="ACESFilmic";break;case Ch:t="AgX";break;case Ph:t="Neutral";break;case Rh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Da=new O;function W1(){Ut.getLuminanceCoefficients(Da);const n=Da.x.toFixed(4),e=Da.y.toFixed(4),t=Da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Z1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cs).join(`
`)}function Y1(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function q1(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let l=1;s.type===n.FLOAT_MAT2&&(l=2),s.type===n.FLOAT_MAT3&&(l=3),s.type===n.FLOAT_MAT4&&(l=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function Cs(n){return n!==""}function iu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ru(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const $1=/^[ \t]*#include +<([\w\d./]+)>/gm;function dc(n){return n.replace($1,j1)}const K1=new Map;function j1(n,e){let t=yt[e];if(t===void 0){const i=K1.get(e);if(i!==void 0)t=yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return dc(t)}const J1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function su(n){return n.replace(J1,Q1)}function Q1(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function au(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ex(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Uu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Fu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===xi&&(e="SHADOWMAP_TYPE_VSM"),e}function tx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case as:case os:e="ENVMAP_TYPE_CUBE";break;case io:e="ENVMAP_TYPE_CUBE_UV";break}return e}function nx(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case os:e="ENVMAP_MODE_REFRACTION";break}return e}function ix(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case zu:e="ENVMAP_BLENDING_MULTIPLY";break;case Mh:e="ENVMAP_BLENDING_MIX";break;case wh:e="ENVMAP_BLENDING_ADD";break}return e}function rx(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function sx(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,l=t.fragmentShader;const c=ex(t),d=tx(t),u=nx(t),f=ix(t),h=rx(t),g=Z1(t),x=Y1(s),_=r.createProgram();let m,p,R=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Cs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Cs).join(`
`),p.length>0&&(p+=`
`)):(m=[au(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cs).join(`
`),p=[au(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?yt.tonemapping_pars_fragment:"",t.toneMapping!==Wi?V1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,G1("linearToOutputTexel",t.outputColorSpace),W1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cs).join(`
`)),a=dc(a),a=iu(a,t),a=ru(a,t),l=dc(l),l=iu(l,t),l=ru(l,t),a=su(a),l=su(l),t.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,m=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const L=R+m+a,w=R+p+l,B=eu(r,r.VERTEX_SHADER,L),U=eu(r,r.FRAGMENT_SHADER,w);r.attachShader(_,B),r.attachShader(_,U),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(F){if(n.debug.checkShaderErrors){const Z=r.getProgramInfoLog(_).trim(),X=r.getShaderInfoLog(B).trim(),j=r.getShaderInfoLog(U).trim();let te=!0,ne=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(te=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,B,U);else{const ce=nu(r,B,"vertex"),oe=nu(r,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+Z+`
`+ce+`
`+oe)}else Z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Z):(X===""||j==="")&&(ne=!1);ne&&(F.diagnostics={runnable:te,programLog:Z,vertexShader:{log:X,prefix:m},fragmentShader:{log:j,prefix:p}})}r.deleteShader(B),r.deleteShader(U),P=new Va(r,_),S=q1(r,_)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(_,B1)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O1++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=B,this.fragmentShader=U,this}let ax=0;class ox{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new lx(e),t.set(e,i)),i}}class lx{constructor(e){this.id=ax++,this.code=e,this.usedTimes=0}}function cx(n,e,t,i,r,s,a){const l=new Lc,c=new ox,d=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures;let g=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return d.add(S),S===0?"uv":`uv${S}`}function m(S,y,F,Z,X){const j=Z.fog,te=X.geometry,ne=S.isMeshStandardMaterial?Z.environment:null,ce=(S.isMeshStandardMaterial?t:e).get(S.envMap||ne),oe=ce&&ce.mapping===io?ce.image.height:null,be=x[S.type];S.precision!==null&&(g=r.getMaxPrecision(S.precision),g!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",g,"instead."));const Fe=te.morphAttributes.position||te.morphAttributes.normal||te.morphAttributes.color,ye=Fe!==void 0?Fe.length:0;let De=0;te.morphAttributes.position!==void 0&&(De=1),te.morphAttributes.normal!==void 0&&(De=2),te.morphAttributes.color!==void 0&&(De=3);let st,de,Se,ke;if(be){const pe=li[be];st=pe.vertexShader,de=pe.fragmentShader}else st=S.vertexShader,de=S.fragmentShader,c.update(S),Se=c.getVertexShaderID(S),ke=c.getFragmentShaderID(S);const Ce=n.getRenderTarget(),Ae=n.state.buffers.depth.getReversed(),ze=X.isInstancedMesh===!0,q=X.isBatchedMesh===!0,rt=!!S.map,Mt=!!S.matcap,_t=!!ce,H=!!S.aoMap,nn=!!S.lightMap,vt=!!S.bumpMap,at=!!S.normalMap,Be=!!S.displacementMap,Ct=!!S.emissiveMap,Ve=!!S.metalnessMap,D=!!S.roughnessMap,b=S.anisotropy>0,ee=S.clearcoat>0,he=S.dispersion>0,me=S.iridescence>0,ue=S.sheen>0,Y=S.transmission>0,o=b&&!!S.anisotropyMap,M=ee&&!!S.clearcoatMap,E=ee&&!!S.clearcoatNormalMap,k=ee&&!!S.clearcoatRoughnessMap,z=me&&!!S.iridescenceMap,J=me&&!!S.iridescenceThicknessMap,W=ue&&!!S.sheenColorMap,Q=ue&&!!S.sheenRoughnessMap,le=!!S.specularMap,fe=!!S.specularColorMap,Je=!!S.specularIntensityMap,V=Y&&!!S.transmissionMap,Te=Y&&!!S.thicknessMap,ie=!!S.gradientMap,v=!!S.alphaMap,C=S.alphaTest>0,N=!!S.alphaHash,G=!!S.extensions;let I=Wi;S.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(I=n.toneMapping);const ge={shaderID:be,shaderType:S.type,shaderName:S.name,vertexShader:st,fragmentShader:de,defines:S.defines,customVertexShaderID:Se,customFragmentShaderID:ke,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:g,batching:q,batchingColor:q&&X._colorsTexture!==null,instancing:ze,instancingColor:ze&&X.instanceColor!==null,instancingMorph:ze&&X.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:Ce===null?n.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:ls,alphaToCoverage:!!S.alphaToCoverage,map:rt,matcap:Mt,envMap:_t,envMapMode:_t&&ce.mapping,envMapCubeUVHeight:oe,aoMap:H,lightMap:nn,bumpMap:vt,normalMap:at,displacementMap:h&&Be,emissiveMap:Ct,normalMapObjectSpace:at&&S.normalMapType===kh,normalMapTangentSpace:at&&S.normalMapType===Ku,metalnessMap:Ve,roughnessMap:D,anisotropy:b,anisotropyMap:o,clearcoat:ee,clearcoatMap:M,clearcoatNormalMap:E,clearcoatRoughnessMap:k,dispersion:he,iridescence:me,iridescenceMap:z,iridescenceThicknessMap:J,sheen:ue,sheenColorMap:W,sheenRoughnessMap:Q,specularMap:le,specularColorMap:fe,specularIntensityMap:Je,transmission:Y,transmissionMap:V,thicknessMap:Te,gradientMap:ie,opaque:S.transparent===!1&&S.blending===Qr&&S.alphaToCoverage===!1,alphaMap:v,alphaTest:C,alphaHash:N,combine:S.combine,mapUv:rt&&_(S.map.channel),aoMapUv:H&&_(S.aoMap.channel),lightMapUv:nn&&_(S.lightMap.channel),bumpMapUv:vt&&_(S.bumpMap.channel),normalMapUv:at&&_(S.normalMap.channel),displacementMapUv:Be&&_(S.displacementMap.channel),emissiveMapUv:Ct&&_(S.emissiveMap.channel),metalnessMapUv:Ve&&_(S.metalnessMap.channel),roughnessMapUv:D&&_(S.roughnessMap.channel),anisotropyMapUv:o&&_(S.anisotropyMap.channel),clearcoatMapUv:M&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:E&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:z&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:J&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:W&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Q&&_(S.sheenRoughnessMap.channel),specularMapUv:le&&_(S.specularMap.channel),specularColorMapUv:fe&&_(S.specularColorMap.channel),specularIntensityMapUv:Je&&_(S.specularIntensityMap.channel),transmissionMapUv:V&&_(S.transmissionMap.channel),thicknessMapUv:Te&&_(S.thicknessMap.channel),alphaMapUv:v&&_(S.alphaMap.channel),vertexTangents:!!te.attributes.tangent&&(at||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!te.attributes.color&&te.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!te.attributes.uv&&(rt||v),fog:!!j,useFog:S.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Ae,skinning:X.isSkinnedMesh===!0,morphTargets:te.morphAttributes.position!==void 0,morphNormals:te.morphAttributes.normal!==void 0,morphColors:te.morphAttributes.color!==void 0,morphTargetsCount:ye,morphTextureStride:De,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:I,decodeVideoTexture:rt&&S.map.isVideoTexture===!0&&Ut.getTransfer(S.map.colorSpace)===Ot,decodeVideoTextureEmissive:Ct&&S.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(S.emissiveMap.colorSpace)===Ot,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===wn,flipSided:S.side===bn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:G&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(G&&S.extensions.multiDraw===!0||q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ge.vertexUv1s=d.has(1),ge.vertexUv2s=d.has(2),ge.vertexUv3s=d.has(3),d.clear(),ge}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const F in S.defines)y.push(F),y.push(S.defines[F]);return S.isRawShaderMaterial===!1&&(R(y,S),L(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function R(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function L(S,y){l.disableAll(),y.supportsVertexTextures&&l.enable(0),y.instancing&&l.enable(1),y.instancingColor&&l.enable(2),y.instancingMorph&&l.enable(3),y.matcap&&l.enable(4),y.envMap&&l.enable(5),y.normalMapObjectSpace&&l.enable(6),y.normalMapTangentSpace&&l.enable(7),y.clearcoat&&l.enable(8),y.iridescence&&l.enable(9),y.alphaTest&&l.enable(10),y.vertexColors&&l.enable(11),y.vertexAlphas&&l.enable(12),y.vertexUv1s&&l.enable(13),y.vertexUv2s&&l.enable(14),y.vertexUv3s&&l.enable(15),y.vertexTangents&&l.enable(16),y.anisotropy&&l.enable(17),y.alphaHash&&l.enable(18),y.batching&&l.enable(19),y.dispersion&&l.enable(20),y.batchingColor&&l.enable(21),S.push(l.mask),l.disableAll(),y.fog&&l.enable(0),y.useFog&&l.enable(1),y.flatShading&&l.enable(2),y.logarithmicDepthBuffer&&l.enable(3),y.reverseDepthBuffer&&l.enable(4),y.skinning&&l.enable(5),y.morphTargets&&l.enable(6),y.morphNormals&&l.enable(7),y.morphColors&&l.enable(8),y.premultipliedAlpha&&l.enable(9),y.shadowMapEnabled&&l.enable(10),y.doubleSided&&l.enable(11),y.flipSided&&l.enable(12),y.useDepthPacking&&l.enable(13),y.dithering&&l.enable(14),y.transmission&&l.enable(15),y.sheen&&l.enable(16),y.opaque&&l.enable(17),y.pointsUvs&&l.enable(18),y.decodeVideoTexture&&l.enable(19),y.decodeVideoTextureEmissive&&l.enable(20),y.alphaToCoverage&&l.enable(21),S.push(l.mask)}function w(S){const y=x[S.type];let F;if(y){const Z=li[y];F=Tp.clone(Z.uniforms)}else F=S.uniforms;return F}function B(S,y){let F;for(let Z=0,X=u.length;Z<X;Z++){const j=u[Z];if(j.cacheKey===y){F=j,++F.usedTimes;break}}return F===void 0&&(F=new sx(n,y,S,s),u.push(F)),F}function U(S){if(--S.usedTimes===0){const y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function A(S){c.remove(S)}function P(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:w,acquireProgram:B,releaseProgram:U,releaseShaderCache:A,programs:u,dispose:P}}function dx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function r(a,l,c){n.get(a)[l]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function ux(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function ou(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function lu(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(f,h,g,x,_,m){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:h,material:g,groupOrder:x,renderOrder:f.renderOrder,z:_,group:m},n[e]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=g,p.groupOrder=x,p.renderOrder=f.renderOrder,p.z=_,p.group=m),e++,p}function l(f,h,g,x,_,m){const p=a(f,h,g,x,_,m);g.transmission>0?i.push(p):g.transparent===!0?r.push(p):t.push(p)}function c(f,h,g,x,_,m){const p=a(f,h,g,x,_,m);g.transmission>0?i.unshift(p):g.transparent===!0?r.unshift(p):t.unshift(p)}function d(f,h){t.length>1&&t.sort(f||ux),i.length>1&&i.sort(h||ou),r.length>1&&r.sort(h||ou)}function u(){for(let f=e,h=n.length;f<h;f++){const g=n[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:d}}function fx(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new lu,n.set(i,[a])):r>=s.length?(a=new lu,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function hx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new qe};break;case"SpotLight":t={position:new O,direction:new O,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function px(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let mx=0;function gx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function xx(n){const e=new hx,t=px(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new O);const r=new O,s=new Xt,a=new Xt;function l(d){let u=0,f=0,h=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let g=0,x=0,_=0,m=0,p=0,R=0,L=0,w=0,B=0,U=0,A=0;d.sort(gx);for(let S=0,y=d.length;S<y;S++){const F=d[S],Z=F.color,X=F.intensity,j=F.distance,te=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=Z.r*X,f+=Z.g*X,h+=Z.b*X;else if(F.isLightProbe){for(let ne=0;ne<9;ne++)i.probe[ne].addScaledVector(F.sh.coefficients[ne],X);A++}else if(F.isDirectionalLight){const ne=e.get(F);if(ne.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const ce=F.shadow,oe=t.get(F);oe.shadowIntensity=ce.intensity,oe.shadowBias=ce.bias,oe.shadowNormalBias=ce.normalBias,oe.shadowRadius=ce.radius,oe.shadowMapSize=ce.mapSize,i.directionalShadow[g]=oe,i.directionalShadowMap[g]=te,i.directionalShadowMatrix[g]=F.shadow.matrix,R++}i.directional[g]=ne,g++}else if(F.isSpotLight){const ne=e.get(F);ne.position.setFromMatrixPosition(F.matrixWorld),ne.color.copy(Z).multiplyScalar(X),ne.distance=j,ne.coneCos=Math.cos(F.angle),ne.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ne.decay=F.decay,i.spot[_]=ne;const ce=F.shadow;if(F.map&&(i.spotLightMap[B]=F.map,B++,ce.updateMatrices(F),F.castShadow&&U++),i.spotLightMatrix[_]=ce.matrix,F.castShadow){const oe=t.get(F);oe.shadowIntensity=ce.intensity,oe.shadowBias=ce.bias,oe.shadowNormalBias=ce.normalBias,oe.shadowRadius=ce.radius,oe.shadowMapSize=ce.mapSize,i.spotShadow[_]=oe,i.spotShadowMap[_]=te,w++}_++}else if(F.isRectAreaLight){const ne=e.get(F);ne.color.copy(Z).multiplyScalar(X),ne.halfWidth.set(F.width*.5,0,0),ne.halfHeight.set(0,F.height*.5,0),i.rectArea[m]=ne,m++}else if(F.isPointLight){const ne=e.get(F);if(ne.color.copy(F.color).multiplyScalar(F.intensity),ne.distance=F.distance,ne.decay=F.decay,F.castShadow){const ce=F.shadow,oe=t.get(F);oe.shadowIntensity=ce.intensity,oe.shadowBias=ce.bias,oe.shadowNormalBias=ce.normalBias,oe.shadowRadius=ce.radius,oe.shadowMapSize=ce.mapSize,oe.shadowCameraNear=ce.camera.near,oe.shadowCameraFar=ce.camera.far,i.pointShadow[x]=oe,i.pointShadowMap[x]=te,i.pointShadowMatrix[x]=F.shadow.matrix,L++}i.point[x]=ne,x++}else if(F.isHemisphereLight){const ne=e.get(F);ne.skyColor.copy(F.color).multiplyScalar(X),ne.groundColor.copy(F.groundColor).multiplyScalar(X),i.hemi[p]=ne,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;const P=i.hash;(P.directionalLength!==g||P.pointLength!==x||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==R||P.numPointShadows!==L||P.numSpotShadows!==w||P.numSpotMaps!==B||P.numLightProbes!==A)&&(i.directional.length=g,i.spot.length=_,i.rectArea.length=m,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.pointShadow.length=L,i.pointShadowMap.length=L,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=R,i.pointShadowMatrix.length=L,i.spotLightMatrix.length=w+B-U,i.spotLightMap.length=B,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=A,P.directionalLength=g,P.pointLength=x,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=R,P.numPointShadows=L,P.numSpotShadows=w,P.numSpotMaps=B,P.numLightProbes=A,i.version=mx++)}function c(d,u){let f=0,h=0,g=0,x=0,_=0;const m=u.matrixWorldInverse;for(let p=0,R=d.length;p<R;p++){const L=d[p];if(L.isDirectionalLight){const w=i.directional[f];w.direction.setFromMatrixPosition(L.matrixWorld),r.setFromMatrixPosition(L.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),f++}else if(L.isSpotLight){const w=i.spot[g];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(L.matrixWorld),r.setFromMatrixPosition(L.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(m),g++}else if(L.isRectAreaLight){const w=i.rectArea[x];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(m),a.identity(),s.copy(L.matrixWorld),s.premultiply(m),a.extractRotation(s),w.halfWidth.set(L.width*.5,0,0),w.halfHeight.set(0,L.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),x++}else if(L.isPointLight){const w=i.point[h];w.position.setFromMatrixPosition(L.matrixWorld),w.position.applyMatrix4(m),h++}else if(L.isHemisphereLight){const w=i.hemi[_];w.direction.setFromMatrixPosition(L.matrixWorld),w.direction.transformDirection(m),_++}}}return{setup:l,setupView:c,state:i}}function cu(n){const e=new xx(n),t=[],i=[];function r(u){d.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function l(){e.setup(t)}function c(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:a}}function _x(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let l;return a===void 0?(l=new cu(n),e.set(r,[l])):s>=a.length?(l=new cu(n),a.push(l)):l=a[s],l}function i(){e=new WeakMap}return{get:t,dispose:i}}const vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yx=`uniform sampler2D shadow_pass;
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
}`;function bx(n,e,t){let i=new Ic;const r=new pt,s=new pt,a=new Ht,l=new Bp({depthPacking:Ih}),c=new Op,d={},u=t.maxTextureSize,f={[Yi]:bn,[bn]:Yi,[wn]:wn},h=new qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:vx,fragmentShader:yx}),g=h.clone();g.defines.HORIZONTAL_PASS=1;const x=new un;x.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new mt(x,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uu;let p=this.type;this.render=function(U,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||U.length===0)return;const S=n.getRenderTarget(),y=n.getActiveCubeFace(),F=n.getActiveMipmapLevel(),Z=n.state;Z.setBlending(Vi),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const X=p!==xi&&this.type===xi,j=p===xi&&this.type!==xi;for(let te=0,ne=U.length;te<ne;te++){const ce=U[te],oe=ce.shadow;if(oe===void 0){console.warn("THREE.WebGLShadowMap:",ce,"has no shadow.");continue}if(oe.autoUpdate===!1&&oe.needsUpdate===!1)continue;r.copy(oe.mapSize);const be=oe.getFrameExtents();if(r.multiply(be),s.copy(oe.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/be.x),r.x=s.x*be.x,oe.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/be.y),r.y=s.y*be.y,oe.mapSize.y=s.y)),oe.map===null||X===!0||j===!0){const ye=this.type!==xi?{minFilter:si,magFilter:si}:{};oe.map!==null&&oe.map.dispose(),oe.map=new Er(r.x,r.y,ye),oe.map.texture.name=ce.name+".shadowMap",oe.camera.updateProjectionMatrix()}n.setRenderTarget(oe.map),n.clear();const Fe=oe.getViewportCount();for(let ye=0;ye<Fe;ye++){const De=oe.getViewport(ye);a.set(s.x*De.x,s.y*De.y,s.x*De.z,s.y*De.w),Z.viewport(a),oe.updateMatrices(ce,ye),i=oe.getFrustum(),w(A,P,oe.camera,ce,this.type)}oe.isPointLightShadow!==!0&&this.type===xi&&R(oe,P),oe.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,y,F)};function R(U,A){const P=e.update(_);h.defines.VSM_SAMPLES!==U.blurSamples&&(h.defines.VSM_SAMPLES=U.blurSamples,g.defines.VSM_SAMPLES=U.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Er(r.x,r.y)),h.uniforms.shadow_pass.value=U.map.texture,h.uniforms.resolution.value=U.mapSize,h.uniforms.radius.value=U.radius,n.setRenderTarget(U.mapPass),n.clear(),n.renderBufferDirect(A,null,P,h,_,null),g.uniforms.shadow_pass.value=U.mapPass.texture,g.uniforms.resolution.value=U.mapSize,g.uniforms.radius.value=U.radius,n.setRenderTarget(U.map),n.clear(),n.renderBufferDirect(A,null,P,g,_,null)}function L(U,A,P,S){let y=null;const F=P.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(F!==void 0)y=F;else if(y=P.isPointLight===!0?c:l,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const Z=y.uuid,X=A.uuid;let j=d[Z];j===void 0&&(j={},d[Z]=j);let te=j[X];te===void 0&&(te=y.clone(),j[X]=te,A.addEventListener("dispose",B)),y=te}if(y.visible=A.visible,y.wireframe=A.wireframe,S===xi?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:f[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const Z=n.properties.get(y);Z.light=P}return y}function w(U,A,P,S,y){if(U.visible===!1)return;if(U.layers.test(A.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&y===xi)&&(!U.frustumCulled||i.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,U.matrixWorld);const X=e.update(U),j=U.material;if(Array.isArray(j)){const te=X.groups;for(let ne=0,ce=te.length;ne<ce;ne++){const oe=te[ne],be=j[oe.materialIndex];if(be&&be.visible){const Fe=L(U,be,S,y);U.onBeforeShadow(n,U,A,P,X,Fe,oe),n.renderBufferDirect(P,null,X,Fe,U,oe),U.onAfterShadow(n,U,A,P,X,Fe,oe)}}}else if(j.visible){const te=L(U,j,S,y);U.onBeforeShadow(n,U,A,P,X,te,null),n.renderBufferDirect(P,null,X,te,U,null),U.onAfterShadow(n,U,A,P,X,te,null)}}const Z=U.children;for(let X=0,j=Z.length;X<j;X++)w(Z[X],A,P,S,y)}function B(U){U.target.removeEventListener("dispose",B);for(const P in d){const S=d[P],y=U.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const Sx={[wl]:El,[Tl]:Cl,[Al]:Pl,[ss]:Rl,[El]:wl,[Cl]:Tl,[Pl]:Al,[Rl]:ss};function Mx(n,e){function t(){let V=!1;const Te=new Ht;let ie=null;const v=new Ht(0,0,0,0);return{setMask:function(C){ie!==C&&!V&&(n.colorMask(C,C,C,C),ie=C)},setLocked:function(C){V=C},setClear:function(C,N,G,I,ge){ge===!0&&(C*=I,N*=I,G*=I),Te.set(C,N,G,I),v.equals(Te)===!1&&(n.clearColor(C,N,G,I),v.copy(Te))},reset:function(){V=!1,ie=null,v.set(-1,0,0,0)}}}function i(){let V=!1,Te=!1,ie=null,v=null,C=null;return{setReversed:function(N){if(Te!==N){const G=e.get("EXT_clip_control");N?G.clipControlEXT(G.LOWER_LEFT_EXT,G.ZERO_TO_ONE_EXT):G.clipControlEXT(G.LOWER_LEFT_EXT,G.NEGATIVE_ONE_TO_ONE_EXT),Te=N;const I=C;C=null,this.setClear(I)}},getReversed:function(){return Te},setTest:function(N){N?Ce(n.DEPTH_TEST):Ae(n.DEPTH_TEST)},setMask:function(N){ie!==N&&!V&&(n.depthMask(N),ie=N)},setFunc:function(N){if(Te&&(N=Sx[N]),v!==N){switch(N){case wl:n.depthFunc(n.NEVER);break;case El:n.depthFunc(n.ALWAYS);break;case Tl:n.depthFunc(n.LESS);break;case ss:n.depthFunc(n.LEQUAL);break;case Al:n.depthFunc(n.EQUAL);break;case Rl:n.depthFunc(n.GEQUAL);break;case Cl:n.depthFunc(n.GREATER);break;case Pl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}v=N}},setLocked:function(N){V=N},setClear:function(N){C!==N&&(Te&&(N=1-N),n.clearDepth(N),C=N)},reset:function(){V=!1,ie=null,v=null,C=null,Te=!1}}}function r(){let V=!1,Te=null,ie=null,v=null,C=null,N=null,G=null,I=null,ge=null;return{setTest:function(pe){V||(pe?Ce(n.STENCIL_TEST):Ae(n.STENCIL_TEST))},setMask:function(pe){Te!==pe&&!V&&(n.stencilMask(pe),Te=pe)},setFunc:function(pe,ve,Pe){(ie!==pe||v!==ve||C!==Pe)&&(n.stencilFunc(pe,ve,Pe),ie=pe,v=ve,C=Pe)},setOp:function(pe,ve,Pe){(N!==pe||G!==ve||I!==Pe)&&(n.stencilOp(pe,ve,Pe),N=pe,G=ve,I=Pe)},setLocked:function(pe){V=pe},setClear:function(pe){ge!==pe&&(n.clearStencil(pe),ge=pe)},reset:function(){V=!1,Te=null,ie=null,v=null,C=null,N=null,G=null,I=null,ge=null}}}const s=new t,a=new i,l=new r,c=new WeakMap,d=new WeakMap;let u={},f={},h=new WeakMap,g=[],x=null,_=!1,m=null,p=null,R=null,L=null,w=null,B=null,U=null,A=new qe(0,0,0),P=0,S=!1,y=null,F=null,Z=null,X=null,j=null;const te=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ne=!1,ce=0;const oe=n.getParameter(n.VERSION);oe.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(oe)[1]),ne=ce>=1):oe.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),ne=ce>=2);let be=null,Fe={};const ye=n.getParameter(n.SCISSOR_BOX),De=n.getParameter(n.VIEWPORT),st=new Ht().fromArray(ye),de=new Ht().fromArray(De);function Se(V,Te,ie,v){const C=new Uint8Array(4),N=n.createTexture();n.bindTexture(V,N),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let G=0;G<ie;G++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(Te,0,n.RGBA,1,1,v,0,n.RGBA,n.UNSIGNED_BYTE,C):n.texImage2D(Te+G,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,C);return N}const ke={};ke[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),ke[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ke[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ke[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Ce(n.DEPTH_TEST),a.setFunc(ss),vt(!1),at(nd),Ce(n.CULL_FACE),H(Vi);function Ce(V){u[V]!==!0&&(n.enable(V),u[V]=!0)}function Ae(V){u[V]!==!1&&(n.disable(V),u[V]=!1)}function ze(V,Te){return f[V]!==Te?(n.bindFramebuffer(V,Te),f[V]=Te,V===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Te),V===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Te),!0):!1}function q(V,Te){let ie=g,v=!1;if(V){ie=h.get(Te),ie===void 0&&(ie=[],h.set(Te,ie));const C=V.textures;if(ie.length!==C.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let N=0,G=C.length;N<G;N++)ie[N]=n.COLOR_ATTACHMENT0+N;ie.length=C.length,v=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,v=!0);v&&n.drawBuffers(ie)}function rt(V){return x!==V?(n.useProgram(V),x=V,!0):!1}const Mt={[cr]:n.FUNC_ADD,[ah]:n.FUNC_SUBTRACT,[oh]:n.FUNC_REVERSE_SUBTRACT};Mt[lh]=n.MIN,Mt[ch]=n.MAX;const _t={[dh]:n.ZERO,[uh]:n.ONE,[fh]:n.SRC_COLOR,[Sl]:n.SRC_ALPHA,[_h]:n.SRC_ALPHA_SATURATE,[gh]:n.DST_COLOR,[ph]:n.DST_ALPHA,[hh]:n.ONE_MINUS_SRC_COLOR,[Ml]:n.ONE_MINUS_SRC_ALPHA,[xh]:n.ONE_MINUS_DST_COLOR,[mh]:n.ONE_MINUS_DST_ALPHA,[vh]:n.CONSTANT_COLOR,[yh]:n.ONE_MINUS_CONSTANT_COLOR,[bh]:n.CONSTANT_ALPHA,[Sh]:n.ONE_MINUS_CONSTANT_ALPHA};function H(V,Te,ie,v,C,N,G,I,ge,pe){if(V===Vi){_===!0&&(Ae(n.BLEND),_=!1);return}if(_===!1&&(Ce(n.BLEND),_=!0),V!==sh){if(V!==m||pe!==S){if((p!==cr||w!==cr)&&(n.blendEquation(n.FUNC_ADD),p=cr,w=cr),pe)switch(V){case Qr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bl:n.blendFunc(n.ONE,n.ONE);break;case id:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rd:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case id:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rd:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}R=null,L=null,B=null,U=null,A.set(0,0,0),P=0,m=V,S=pe}return}C=C||Te,N=N||ie,G=G||v,(Te!==p||C!==w)&&(n.blendEquationSeparate(Mt[Te],Mt[C]),p=Te,w=C),(ie!==R||v!==L||N!==B||G!==U)&&(n.blendFuncSeparate(_t[ie],_t[v],_t[N],_t[G]),R=ie,L=v,B=N,U=G),(I.equals(A)===!1||ge!==P)&&(n.blendColor(I.r,I.g,I.b,ge),A.copy(I),P=ge),m=V,S=!1}function nn(V,Te){V.side===wn?Ae(n.CULL_FACE):Ce(n.CULL_FACE);let ie=V.side===bn;Te&&(ie=!ie),vt(ie),V.blending===Qr&&V.transparent===!1?H(Vi):H(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),s.setMask(V.colorWrite);const v=V.stencilWrite;l.setTest(v),v&&(l.setMask(V.stencilWriteMask),l.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),l.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Ct(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Ce(n.SAMPLE_ALPHA_TO_COVERAGE):Ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function vt(V){y!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),y=V)}function at(V){V!==ih?(Ce(n.CULL_FACE),V!==F&&(V===nd?n.cullFace(n.BACK):V===rh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ae(n.CULL_FACE),F=V}function Be(V){V!==Z&&(ne&&n.lineWidth(V),Z=V)}function Ct(V,Te,ie){V?(Ce(n.POLYGON_OFFSET_FILL),(X!==Te||j!==ie)&&(n.polygonOffset(Te,ie),X=Te,j=ie)):Ae(n.POLYGON_OFFSET_FILL)}function Ve(V){V?Ce(n.SCISSOR_TEST):Ae(n.SCISSOR_TEST)}function D(V){V===void 0&&(V=n.TEXTURE0+te-1),be!==V&&(n.activeTexture(V),be=V)}function b(V,Te,ie){ie===void 0&&(be===null?ie=n.TEXTURE0+te-1:ie=be);let v=Fe[ie];v===void 0&&(v={type:void 0,texture:void 0},Fe[ie]=v),(v.type!==V||v.texture!==Te)&&(be!==ie&&(n.activeTexture(ie),be=ie),n.bindTexture(V,Te||ke[V]),v.type=V,v.texture=Te)}function ee(){const V=Fe[be];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function he(){try{n.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function me(){try{n.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ue(){try{n.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{n.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function o(){try{n.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function M(){try{n.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function E(){try{n.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function k(){try{n.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function z(){try{n.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function J(){try{n.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function W(V){st.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),st.copy(V))}function Q(V){de.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),de.copy(V))}function le(V,Te){let ie=d.get(Te);ie===void 0&&(ie=new WeakMap,d.set(Te,ie));let v=ie.get(V);v===void 0&&(v=n.getUniformBlockIndex(Te,V.name),ie.set(V,v))}function fe(V,Te){const v=d.get(Te).get(V);c.get(Te)!==v&&(n.uniformBlockBinding(Te,v,V.__bindingPointIndex),c.set(Te,v))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},be=null,Fe={},f={},h=new WeakMap,g=[],x=null,_=!1,m=null,p=null,R=null,L=null,w=null,B=null,U=null,A=new qe(0,0,0),P=0,S=!1,y=null,F=null,Z=null,X=null,j=null,st.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),l.reset()}return{buffers:{color:s,depth:a,stencil:l},enable:Ce,disable:Ae,bindFramebuffer:ze,drawBuffers:q,useProgram:rt,setBlending:H,setMaterial:nn,setFlipSided:vt,setCullFace:at,setLineWidth:Be,setPolygonOffset:Ct,setScissorTest:Ve,activeTexture:D,bindTexture:b,unbindTexture:ee,compressedTexImage2D:he,compressedTexImage3D:me,texImage2D:z,texImage3D:J,updateUBOMapping:le,uniformBlockBinding:fe,texStorage2D:E,texStorage3D:k,texSubImage2D:ue,texSubImage3D:Y,compressedTexSubImage2D:o,compressedTexSubImage3D:M,scissor:W,viewport:Q,reset:Je}}function wx(n,e,t,i,r,s,a){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new pt,u=new WeakMap;let f;const h=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,b){return g?new OffscreenCanvas(D,b):Os("canvas")}function _(D,b,ee){let he=1;const me=Ve(D);if((me.width>ee||me.height>ee)&&(he=ee/Math.max(me.width,me.height)),he<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ue=Math.floor(he*me.width),Y=Math.floor(he*me.height);f===void 0&&(f=x(ue,Y));const o=b?x(ue,Y):f;return o.width=ue,o.height=Y,o.getContext("2d").drawImage(D,0,0,ue,Y),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+ue+"x"+Y+")."),o}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){n.generateMipmap(D)}function R(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function L(D,b,ee,he,me=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ue=b;if(b===n.RED&&(ee===n.FLOAT&&(ue=n.R32F),ee===n.HALF_FLOAT&&(ue=n.R16F),ee===n.UNSIGNED_BYTE&&(ue=n.R8)),b===n.RED_INTEGER&&(ee===n.UNSIGNED_BYTE&&(ue=n.R8UI),ee===n.UNSIGNED_SHORT&&(ue=n.R16UI),ee===n.UNSIGNED_INT&&(ue=n.R32UI),ee===n.BYTE&&(ue=n.R8I),ee===n.SHORT&&(ue=n.R16I),ee===n.INT&&(ue=n.R32I)),b===n.RG&&(ee===n.FLOAT&&(ue=n.RG32F),ee===n.HALF_FLOAT&&(ue=n.RG16F),ee===n.UNSIGNED_BYTE&&(ue=n.RG8)),b===n.RG_INTEGER&&(ee===n.UNSIGNED_BYTE&&(ue=n.RG8UI),ee===n.UNSIGNED_SHORT&&(ue=n.RG16UI),ee===n.UNSIGNED_INT&&(ue=n.RG32UI),ee===n.BYTE&&(ue=n.RG8I),ee===n.SHORT&&(ue=n.RG16I),ee===n.INT&&(ue=n.RG32I)),b===n.RGB_INTEGER&&(ee===n.UNSIGNED_BYTE&&(ue=n.RGB8UI),ee===n.UNSIGNED_SHORT&&(ue=n.RGB16UI),ee===n.UNSIGNED_INT&&(ue=n.RGB32UI),ee===n.BYTE&&(ue=n.RGB8I),ee===n.SHORT&&(ue=n.RGB16I),ee===n.INT&&(ue=n.RGB32I)),b===n.RGBA_INTEGER&&(ee===n.UNSIGNED_BYTE&&(ue=n.RGBA8UI),ee===n.UNSIGNED_SHORT&&(ue=n.RGBA16UI),ee===n.UNSIGNED_INT&&(ue=n.RGBA32UI),ee===n.BYTE&&(ue=n.RGBA8I),ee===n.SHORT&&(ue=n.RGBA16I),ee===n.INT&&(ue=n.RGBA32I)),b===n.RGB&&ee===n.UNSIGNED_INT_5_9_9_9_REV&&(ue=n.RGB9_E5),b===n.RGBA){const Y=me?$a:Ut.getTransfer(he);ee===n.FLOAT&&(ue=n.RGBA32F),ee===n.HALF_FLOAT&&(ue=n.RGBA16F),ee===n.UNSIGNED_BYTE&&(ue=Y===Ot?n.SRGB8_ALPHA8:n.RGBA8),ee===n.UNSIGNED_SHORT_4_4_4_4&&(ue=n.RGBA4),ee===n.UNSIGNED_SHORT_5_5_5_1&&(ue=n.RGB5_A1)}return(ue===n.R16F||ue===n.R32F||ue===n.RG16F||ue===n.RG32F||ue===n.RGBA16F||ue===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function w(D,b){let ee;return D?b===null||b===wr||b===Fs?ee=n.DEPTH24_STENCIL8:b===yi?ee=n.DEPTH32F_STENCIL8:b===Us&&(ee=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===wr||b===Fs?ee=n.DEPTH_COMPONENT24:b===yi?ee=n.DEPTH_COMPONENT32F:b===Us&&(ee=n.DEPTH_COMPONENT16),ee}function B(D,b){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==si&&D.minFilter!==En?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function U(D){const b=D.target;b.removeEventListener("dispose",U),P(b),b.isVideoTexture&&u.delete(b)}function A(D){const b=D.target;b.removeEventListener("dispose",A),y(b)}function P(D){const b=i.get(D);if(b.__webglInit===void 0)return;const ee=D.source,he=h.get(ee);if(he){const me=he[b.__cacheKey];me.usedTimes--,me.usedTimes===0&&S(D),Object.keys(he).length===0&&h.delete(ee)}i.remove(D)}function S(D){const b=i.get(D);n.deleteTexture(b.__webglTexture);const ee=D.source,he=h.get(ee);delete he[b.__cacheKey],a.memory.textures--}function y(D){const b=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(b.__webglFramebuffer[he]))for(let me=0;me<b.__webglFramebuffer[he].length;me++)n.deleteFramebuffer(b.__webglFramebuffer[he][me]);else n.deleteFramebuffer(b.__webglFramebuffer[he]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[he])}else{if(Array.isArray(b.__webglFramebuffer))for(let he=0;he<b.__webglFramebuffer.length;he++)n.deleteFramebuffer(b.__webglFramebuffer[he]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let he=0;he<b.__webglColorRenderbuffer.length;he++)b.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[he]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const ee=D.textures;for(let he=0,me=ee.length;he<me;he++){const ue=i.get(ee[he]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),a.memory.textures--),i.remove(ee[he])}i.remove(D)}let F=0;function Z(){F=0}function X(){const D=F;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),F+=1,D}function j(D){const b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function te(D,b){const ee=i.get(D);if(D.isVideoTexture&&Be(D),D.isRenderTargetTexture===!1&&D.version>0&&ee.__version!==D.version){const he=D.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{de(ee,D,b);return}}t.bindTexture(n.TEXTURE_2D,ee.__webglTexture,n.TEXTURE0+b)}function ne(D,b){const ee=i.get(D);if(D.version>0&&ee.__version!==D.version){de(ee,D,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ee.__webglTexture,n.TEXTURE0+b)}function ce(D,b){const ee=i.get(D);if(D.version>0&&ee.__version!==D.version){de(ee,D,b);return}t.bindTexture(n.TEXTURE_3D,ee.__webglTexture,n.TEXTURE0+b)}function oe(D,b){const ee=i.get(D);if(D.version>0&&ee.__version!==D.version){Se(ee,D,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture,n.TEXTURE0+b)}const be={[ks]:n.REPEAT,[ei]:n.CLAMP_TO_EDGE,[Il]:n.MIRRORED_REPEAT},Fe={[si]:n.NEAREST,[Lh]:n.NEAREST_MIPMAP_NEAREST,[ta]:n.NEAREST_MIPMAP_LINEAR,[En]:n.LINEAR,[go]:n.LINEAR_MIPMAP_NEAREST,[pr]:n.LINEAR_MIPMAP_LINEAR},ye={[Uh]:n.NEVER,[Hh]:n.ALWAYS,[Fh]:n.LESS,[ju]:n.LEQUAL,[zh]:n.EQUAL,[Oh]:n.GEQUAL,[Nh]:n.GREATER,[Bh]:n.NOTEQUAL};function De(D,b){if(b.type===yi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===En||b.magFilter===go||b.magFilter===ta||b.magFilter===pr||b.minFilter===En||b.minFilter===go||b.minFilter===ta||b.minFilter===pr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,be[b.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,be[b.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,be[b.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Fe[b.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Fe[b.minFilter]),b.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,ye[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===si||b.minFilter!==ta&&b.minFilter!==pr||b.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function st(D,b){let ee=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",U));const he=b.source;let me=h.get(he);me===void 0&&(me={},h.set(he,me));const ue=j(b);if(ue!==D.__cacheKey){me[ue]===void 0&&(me[ue]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,ee=!0),me[ue].usedTimes++;const Y=me[D.__cacheKey];Y!==void 0&&(me[D.__cacheKey].usedTimes--,Y.usedTimes===0&&S(b)),D.__cacheKey=ue,D.__webglTexture=me[ue].texture}return ee}function de(D,b,ee){let he=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(he=n.TEXTURE_3D);const me=st(D,b),ue=b.source;t.bindTexture(he,D.__webglTexture,n.TEXTURE0+ee);const Y=i.get(ue);if(ue.version!==Y.__version||me===!0){t.activeTexture(n.TEXTURE0+ee);const o=Ut.getPrimaries(Ut.workingColorSpace),M=b.colorSpace===Oi?null:Ut.getPrimaries(b.colorSpace),E=b.colorSpace===Oi||o===M?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,E);let k=_(b.image,!1,r.maxTextureSize);k=Ct(b,k);const z=s.convert(b.format,b.colorSpace),J=s.convert(b.type);let W=L(b.internalFormat,z,J,b.colorSpace,b.isVideoTexture);De(he,b);let Q;const le=b.mipmaps,fe=b.isVideoTexture!==!0,Je=Y.__version===void 0||me===!0,V=ue.dataReady,Te=B(b,k);if(b.isDepthTexture)W=w(b.format===Ns,b.type),Je&&(fe?t.texStorage2D(n.TEXTURE_2D,1,W,k.width,k.height):t.texImage2D(n.TEXTURE_2D,0,W,k.width,k.height,0,z,J,null));else if(b.isDataTexture)if(le.length>0){fe&&Je&&t.texStorage2D(n.TEXTURE_2D,Te,W,le[0].width,le[0].height);for(let ie=0,v=le.length;ie<v;ie++)Q=le[ie],fe?V&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Q.width,Q.height,z,J,Q.data):t.texImage2D(n.TEXTURE_2D,ie,W,Q.width,Q.height,0,z,J,Q.data);b.generateMipmaps=!1}else fe?(Je&&t.texStorage2D(n.TEXTURE_2D,Te,W,k.width,k.height),V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,k.width,k.height,z,J,k.data)):t.texImage2D(n.TEXTURE_2D,0,W,k.width,k.height,0,z,J,k.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){fe&&Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,W,le[0].width,le[0].height,k.depth);for(let ie=0,v=le.length;ie<v;ie++)if(Q=le[ie],b.format!==ti)if(z!==null)if(fe){if(V)if(b.layerUpdates.size>0){const C=Bd(Q.width,Q.height,b.format,b.type);for(const N of b.layerUpdates){const G=Q.data.subarray(N*C/Q.data.BYTES_PER_ELEMENT,(N+1)*C/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,N,Q.width,Q.height,1,z,G)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Q.width,Q.height,k.depth,z,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,W,Q.width,Q.height,k.depth,0,Q.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?V&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Q.width,Q.height,k.depth,z,J,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,W,Q.width,Q.height,k.depth,0,z,J,Q.data)}else{fe&&Je&&t.texStorage2D(n.TEXTURE_2D,Te,W,le[0].width,le[0].height);for(let ie=0,v=le.length;ie<v;ie++)Q=le[ie],b.format!==ti?z!==null?fe?V&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,Q.width,Q.height,z,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,W,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?V&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Q.width,Q.height,z,J,Q.data):t.texImage2D(n.TEXTURE_2D,ie,W,Q.width,Q.height,0,z,J,Q.data)}else if(b.isDataArrayTexture)if(fe){if(Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Te,W,k.width,k.height,k.depth),V)if(b.layerUpdates.size>0){const ie=Bd(k.width,k.height,b.format,b.type);for(const v of b.layerUpdates){const C=k.data.subarray(v*ie/k.data.BYTES_PER_ELEMENT,(v+1)*ie/k.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,v,k.width,k.height,1,z,J,C)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,k.width,k.height,k.depth,z,J,k.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,W,k.width,k.height,k.depth,0,z,J,k.data);else if(b.isData3DTexture)fe?(Je&&t.texStorage3D(n.TEXTURE_3D,Te,W,k.width,k.height,k.depth),V&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,k.width,k.height,k.depth,z,J,k.data)):t.texImage3D(n.TEXTURE_3D,0,W,k.width,k.height,k.depth,0,z,J,k.data);else if(b.isFramebufferTexture){if(Je)if(fe)t.texStorage2D(n.TEXTURE_2D,Te,W,k.width,k.height);else{let ie=k.width,v=k.height;for(let C=0;C<Te;C++)t.texImage2D(n.TEXTURE_2D,C,W,ie,v,0,z,J,null),ie>>=1,v>>=1}}else if(le.length>0){if(fe&&Je){const ie=Ve(le[0]);t.texStorage2D(n.TEXTURE_2D,Te,W,ie.width,ie.height)}for(let ie=0,v=le.length;ie<v;ie++)Q=le[ie],fe?V&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,z,J,Q):t.texImage2D(n.TEXTURE_2D,ie,W,z,J,Q);b.generateMipmaps=!1}else if(fe){if(Je){const ie=Ve(k);t.texStorage2D(n.TEXTURE_2D,Te,W,ie.width,ie.height)}V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,z,J,k)}else t.texImage2D(n.TEXTURE_2D,0,W,z,J,k);m(b)&&p(he),Y.__version=ue.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Se(D,b,ee){if(b.image.length!==6)return;const he=st(D,b),me=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+ee);const ue=i.get(me);if(me.version!==ue.__version||he===!0){t.activeTexture(n.TEXTURE0+ee);const Y=Ut.getPrimaries(Ut.workingColorSpace),o=b.colorSpace===Oi?null:Ut.getPrimaries(b.colorSpace),M=b.colorSpace===Oi||Y===o?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,M);const E=b.isCompressedTexture||b.image[0].isCompressedTexture,k=b.image[0]&&b.image[0].isDataTexture,z=[];for(let v=0;v<6;v++)!E&&!k?z[v]=_(b.image[v],!0,r.maxCubemapSize):z[v]=k?b.image[v].image:b.image[v],z[v]=Ct(b,z[v]);const J=z[0],W=s.convert(b.format,b.colorSpace),Q=s.convert(b.type),le=L(b.internalFormat,W,Q,b.colorSpace),fe=b.isVideoTexture!==!0,Je=ue.__version===void 0||he===!0,V=me.dataReady;let Te=B(b,J);De(n.TEXTURE_CUBE_MAP,b);let ie;if(E){fe&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,le,J.width,J.height);for(let v=0;v<6;v++){ie=z[v].mipmaps;for(let C=0;C<ie.length;C++){const N=ie[C];b.format!==ti?W!==null?fe?V&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,C,0,0,N.width,N.height,W,N.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,C,le,N.width,N.height,0,N.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,C,0,0,N.width,N.height,W,Q,N.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,C,le,N.width,N.height,0,W,Q,N.data)}}}else{if(ie=b.mipmaps,fe&&Je){ie.length>0&&Te++;const v=Ve(z[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Te,le,v.width,v.height)}for(let v=0;v<6;v++)if(k){fe?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,0,0,0,z[v].width,z[v].height,W,Q,z[v].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,0,le,z[v].width,z[v].height,0,W,Q,z[v].data);for(let C=0;C<ie.length;C++){const G=ie[C].image[v].image;fe?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,C+1,0,0,G.width,G.height,W,Q,G.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,C+1,le,G.width,G.height,0,W,Q,G.data)}}else{fe?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,0,0,0,W,Q,z[v]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,0,le,W,Q,z[v]);for(let C=0;C<ie.length;C++){const N=ie[C];fe?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,C+1,0,0,W,Q,N.image[v]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+v,C+1,le,W,Q,N.image[v])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),ue.__version=me.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function ke(D,b,ee,he,me,ue){const Y=s.convert(ee.format,ee.colorSpace),o=s.convert(ee.type),M=L(ee.internalFormat,Y,o,ee.colorSpace),E=i.get(b),k=i.get(ee);if(k.__renderTarget=b,!E.__hasExternalTextures){const z=Math.max(1,b.width>>ue),J=Math.max(1,b.height>>ue);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,ue,M,z,J,b.depth,0,Y,o,null):t.texImage2D(me,ue,M,z,J,0,Y,o,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),at(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,me,k.__webglTexture,0,vt(b)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,me,k.__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(D,b,ee){if(n.bindRenderbuffer(n.RENDERBUFFER,D),b.depthBuffer){const he=b.depthTexture,me=he&&he.isDepthTexture?he.type:null,ue=w(b.stencilBuffer,me),Y=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,o=vt(b);at(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,o,ue,b.width,b.height):ee?n.renderbufferStorageMultisample(n.RENDERBUFFER,o,ue,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ue,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,D)}else{const he=b.textures;for(let me=0;me<he.length;me++){const ue=he[me],Y=s.convert(ue.format,ue.colorSpace),o=s.convert(ue.type),M=L(ue.internalFormat,Y,o,ue.colorSpace),E=vt(b);ee&&at(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,E,M,b.width,b.height):at(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,E,M,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,M,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ae(D,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const he=i.get(b.depthTexture);he.__renderTarget=b,(!he.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),te(b.depthTexture,0);const me=he.__webglTexture,ue=vt(b);if(b.depthTexture.format===zs)at(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,me,0);else if(b.depthTexture.format===Ns)at(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,me,0);else throw new Error("Unknown depthTexture format")}function ze(D){const b=i.get(D),ee=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){const he=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),he){const me=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,he.removeEventListener("dispose",me)};he.addEventListener("dispose",me),b.__depthDisposeCallback=me}b.__boundDepthTexture=he}if(D.depthTexture&&!b.__autoAllocateDepthBuffer){if(ee)throw new Error("target.depthTexture not supported in Cube render targets");Ae(b.__webglFramebuffer,D)}else if(ee){b.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[he]),b.__webglDepthbuffer[he]===void 0)b.__webglDepthbuffer[he]=n.createRenderbuffer(),Ce(b.__webglDepthbuffer[he],D,!1);else{const me=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=b.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,ue)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Ce(b.__webglDepthbuffer,D,!1);else{const he=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function q(D,b,ee){const he=i.get(D);b!==void 0&&ke(he.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ee!==void 0&&ze(D)}function rt(D){const b=D.texture,ee=i.get(D),he=i.get(b);D.addEventListener("dispose",A);const me=D.textures,ue=D.isWebGLCubeRenderTarget===!0,Y=me.length>1;if(Y||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=b.version,a.memory.textures++),ue){ee.__webglFramebuffer=[];for(let o=0;o<6;o++)if(b.mipmaps&&b.mipmaps.length>0){ee.__webglFramebuffer[o]=[];for(let M=0;M<b.mipmaps.length;M++)ee.__webglFramebuffer[o][M]=n.createFramebuffer()}else ee.__webglFramebuffer[o]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){ee.__webglFramebuffer=[];for(let o=0;o<b.mipmaps.length;o++)ee.__webglFramebuffer[o]=n.createFramebuffer()}else ee.__webglFramebuffer=n.createFramebuffer();if(Y)for(let o=0,M=me.length;o<M;o++){const E=i.get(me[o]);E.__webglTexture===void 0&&(E.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&at(D)===!1){ee.__webglMultisampledFramebuffer=n.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let o=0;o<me.length;o++){const M=me[o];ee.__webglColorRenderbuffer[o]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ee.__webglColorRenderbuffer[o]);const E=s.convert(M.format,M.colorSpace),k=s.convert(M.type),z=L(M.internalFormat,E,k,M.colorSpace,D.isXRRenderTarget===!0),J=vt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,J,z,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+o,n.RENDERBUFFER,ee.__webglColorRenderbuffer[o])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(ee.__webglDepthRenderbuffer=n.createRenderbuffer(),Ce(ee.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),De(n.TEXTURE_CUBE_MAP,b);for(let o=0;o<6;o++)if(b.mipmaps&&b.mipmaps.length>0)for(let M=0;M<b.mipmaps.length;M++)ke(ee.__webglFramebuffer[o][M],D,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+o,M);else ke(ee.__webglFramebuffer[o],D,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+o,0);m(b)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Y){for(let o=0,M=me.length;o<M;o++){const E=me[o],k=i.get(E);t.bindTexture(n.TEXTURE_2D,k.__webglTexture),De(n.TEXTURE_2D,E),ke(ee.__webglFramebuffer,D,E,n.COLOR_ATTACHMENT0+o,n.TEXTURE_2D,0),m(E)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let o=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(o=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(o,he.__webglTexture),De(o,b),b.mipmaps&&b.mipmaps.length>0)for(let M=0;M<b.mipmaps.length;M++)ke(ee.__webglFramebuffer[M],D,b,n.COLOR_ATTACHMENT0,o,M);else ke(ee.__webglFramebuffer,D,b,n.COLOR_ATTACHMENT0,o,0);m(b)&&p(o),t.unbindTexture()}D.depthBuffer&&ze(D)}function Mt(D){const b=D.textures;for(let ee=0,he=b.length;ee<he;ee++){const me=b[ee];if(m(me)){const ue=R(D),Y=i.get(me).__webglTexture;t.bindTexture(ue,Y),p(ue),t.unbindTexture()}}}const _t=[],H=[];function nn(D){if(D.samples>0){if(at(D)===!1){const b=D.textures,ee=D.width,he=D.height;let me=n.COLOR_BUFFER_BIT;const ue=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=i.get(D),o=b.length>1;if(o)for(let M=0;M<b.length;M++)t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+M,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+M,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Y.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Y.__webglFramebuffer);for(let M=0;M<b.length;M++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),o){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Y.__webglColorRenderbuffer[M]);const E=i.get(b[M]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,E,0)}n.blitFramebuffer(0,0,ee,he,0,0,ee,he,me,n.NEAREST),c===!0&&(_t.length=0,H.length=0,_t.push(n.COLOR_ATTACHMENT0+M),D.depthBuffer&&D.resolveDepthBuffer===!1&&(_t.push(ue),H.push(ue),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,H)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),o)for(let M=0;M<b.length;M++){t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+M,n.RENDERBUFFER,Y.__webglColorRenderbuffer[M]);const E=i.get(b[M]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Y.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+M,n.TEXTURE_2D,E,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Y.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const b=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function vt(D){return Math.min(r.maxSamples,D.samples)}function at(D){const b=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Be(D){const b=a.render.frame;u.get(D)!==b&&(u.set(D,b),D.update())}function Ct(D,b){const ee=D.colorSpace,he=D.format,me=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ee!==ls&&ee!==Oi&&(Ut.getTransfer(ee)===Ot?(he!==ti||me!==Ai)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ee)),b}function Ve(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(d.width=D.naturalWidth||D.width,d.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(d.width=D.displayWidth,d.height=D.displayHeight):(d.width=D.width,d.height=D.height),d}this.allocateTextureUnit=X,this.resetTextureUnits=Z,this.setTexture2D=te,this.setTexture2DArray=ne,this.setTexture3D=ce,this.setTextureCube=oe,this.rebindTextures=q,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=nn,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=at}function Ex(n,e){function t(i,r=Oi){let s;const a=Ut.getTransfer(r);if(i===Ai)return n.UNSIGNED_BYTE;if(i===wc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ec)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Xu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ou)return n.BYTE;if(i===Hu)return n.SHORT;if(i===Us)return n.UNSIGNED_SHORT;if(i===Mc)return n.INT;if(i===wr)return n.UNSIGNED_INT;if(i===yi)return n.FLOAT;if(i===Ws)return n.HALF_FLOAT;if(i===Gu)return n.ALPHA;if(i===Vu)return n.RGB;if(i===ti)return n.RGBA;if(i===Wu)return n.LUMINANCE;if(i===Zu)return n.LUMINANCE_ALPHA;if(i===zs)return n.DEPTH_COMPONENT;if(i===Ns)return n.DEPTH_STENCIL;if(i===Yu)return n.RED;if(i===Tc)return n.RED_INTEGER;if(i===qu)return n.RG;if(i===Ac)return n.RG_INTEGER;if(i===Rc)return n.RGBA_INTEGER;if(i===Na||i===Ba||i===Oa||i===Ha)if(a===Ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Na)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ha)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Na)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ba)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Oa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ha)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===kl||i===Ul||i===Fl||i===zl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===kl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ul)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nl||i===Bl||i===Ol)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Nl||i===Bl)return a===Ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ol)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Hl||i===Xl||i===Gl||i===Vl||i===Wl||i===Zl||i===Yl||i===ql||i===$l||i===Kl||i===jl||i===Jl||i===Ql||i===ec)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Hl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ql)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$l)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Kl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jl)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ql)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ec)return a===Ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xa||i===tc||i===nc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Xa)return a===Ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$u||i===ic||i===rc||i===sc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Xa)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ic)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===rc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===sc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ax=`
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

}`;class Rx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new xn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new qi({vertexShader:Tx,fragmentShader:Ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new Gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Cx extends us{constructor(e,t){super();const i=this;let r=null,s=1,a=null,l="local-floor",c=1,d=null,u=null,f=null,h=null,g=null,x=null;const _=new Rx,m=t.getContextAttributes();let p=null,R=null;const L=[],w=[],B=new pt;let U=null;const A=new Ln;A.viewport=new Ht;const P=new Ln;P.viewport=new Ht;const S=[A,P],y=new $p;let F=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(de){let Se=L[de];return Se===void 0&&(Se=new Fo,L[de]=Se),Se.getTargetRaySpace()},this.getControllerGrip=function(de){let Se=L[de];return Se===void 0&&(Se=new Fo,L[de]=Se),Se.getGripSpace()},this.getHand=function(de){let Se=L[de];return Se===void 0&&(Se=new Fo,L[de]=Se),Se.getHandSpace()};function X(de){const Se=w.indexOf(de.inputSource);if(Se===-1)return;const ke=L[Se];ke!==void 0&&(ke.update(de.inputSource,de.frame,d||a),ke.dispatchEvent({type:de.type,data:de.inputSource}))}function j(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",te);for(let de=0;de<L.length;de++){const Se=w[de];Se!==null&&(w[de]=null,L[de].disconnect(Se))}F=null,Z=null,_.reset(),e.setRenderTarget(p),g=null,h=null,f=null,r=null,R=null,st.stop(),i.isPresenting=!1,e.setPixelRatio(U),e.setSize(B.width,B.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(de){s=de,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(de){l=de,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(de){d=de},this.getBaseLayer=function(){return h!==null?h:g},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(de){if(r=de,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",j),r.addEventListener("inputsourceschange",te),m.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(B),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let ke=null,Ce=null,Ae=null;m.depth&&(Ae=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ke=m.stencil?Ns:zs,Ce=m.stencil?Fs:wr);const ze={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:s};f=new XRWebGLBinding(r,t),h=f.createProjectionLayer(ze),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),R=new Er(h.textureWidth,h.textureHeight,{format:ti,type:Ai,depthTexture:new df(h.textureWidth,h.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ke),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{const ke={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,ke),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),R=new Er(g.framebufferWidth,g.framebufferHeight,{format:ti,type:Ai,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(c),d=null,a=await r.requestReferenceSpace(l),st.setContext(r),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function te(de){for(let Se=0;Se<de.removed.length;Se++){const ke=de.removed[Se],Ce=w.indexOf(ke);Ce>=0&&(w[Ce]=null,L[Ce].disconnect(ke))}for(let Se=0;Se<de.added.length;Se++){const ke=de.added[Se];let Ce=w.indexOf(ke);if(Ce===-1){for(let ze=0;ze<L.length;ze++)if(ze>=w.length){w.push(ke),Ce=ze;break}else if(w[ze]===null){w[ze]=ke,Ce=ze;break}if(Ce===-1)break}const Ae=L[Ce];Ae&&Ae.connect(ke)}}const ne=new O,ce=new O;function oe(de,Se,ke){ne.setFromMatrixPosition(Se.matrixWorld),ce.setFromMatrixPosition(ke.matrixWorld);const Ce=ne.distanceTo(ce),Ae=Se.projectionMatrix.elements,ze=ke.projectionMatrix.elements,q=Ae[14]/(Ae[10]-1),rt=Ae[14]/(Ae[10]+1),Mt=(Ae[9]+1)/Ae[5],_t=(Ae[9]-1)/Ae[5],H=(Ae[8]-1)/Ae[0],nn=(ze[8]+1)/ze[0],vt=q*H,at=q*nn,Be=Ce/(-H+nn),Ct=Be*-H;if(Se.matrixWorld.decompose(de.position,de.quaternion,de.scale),de.translateX(Ct),de.translateZ(Be),de.matrixWorld.compose(de.position,de.quaternion,de.scale),de.matrixWorldInverse.copy(de.matrixWorld).invert(),Ae[10]===-1)de.projectionMatrix.copy(Se.projectionMatrix),de.projectionMatrixInverse.copy(Se.projectionMatrixInverse);else{const Ve=q+Be,D=rt+Be,b=vt-Ct,ee=at+(Ce-Ct),he=Mt*rt/D*Ve,me=_t*rt/D*Ve;de.projectionMatrix.makePerspective(b,ee,he,me,Ve,D),de.projectionMatrixInverse.copy(de.projectionMatrix).invert()}}function be(de,Se){Se===null?de.matrixWorld.copy(de.matrix):de.matrixWorld.multiplyMatrices(Se.matrixWorld,de.matrix),de.matrixWorldInverse.copy(de.matrixWorld).invert()}this.updateCamera=function(de){if(r===null)return;let Se=de.near,ke=de.far;_.texture!==null&&(_.depthNear>0&&(Se=_.depthNear),_.depthFar>0&&(ke=_.depthFar)),y.near=P.near=A.near=Se,y.far=P.far=A.far=ke,(F!==y.near||Z!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),F=y.near,Z=y.far),A.layers.mask=de.layers.mask|2,P.layers.mask=de.layers.mask|4,y.layers.mask=A.layers.mask|P.layers.mask;const Ce=de.parent,Ae=y.cameras;be(y,Ce);for(let ze=0;ze<Ae.length;ze++)be(Ae[ze],Ce);Ae.length===2?oe(y,A,P):y.projectionMatrix.copy(A.projectionMatrix),Fe(de,y,Ce)};function Fe(de,Se,ke){ke===null?de.matrix.copy(Se.matrixWorld):(de.matrix.copy(ke.matrixWorld),de.matrix.invert(),de.matrix.multiply(Se.matrixWorld)),de.matrix.decompose(de.position,de.quaternion,de.scale),de.updateMatrixWorld(!0),de.projectionMatrix.copy(Se.projectionMatrix),de.projectionMatrixInverse.copy(Se.projectionMatrixInverse),de.isPerspectiveCamera&&(de.fov=Bs*2*Math.atan(1/de.projectionMatrix.elements[5]),de.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&g===null))return c},this.setFoveation=function(de){c=de,h!==null&&(h.fixedFoveation=de),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=de)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let ye=null;function De(de,Se){if(u=Se.getViewerPose(d||a),x=Se,u!==null){const ke=u.views;g!==null&&(e.setRenderTargetFramebuffer(R,g.framebuffer),e.setRenderTarget(R));let Ce=!1;ke.length!==y.cameras.length&&(y.cameras.length=0,Ce=!0);for(let q=0;q<ke.length;q++){const rt=ke[q];let Mt=null;if(g!==null)Mt=g.getViewport(rt);else{const H=f.getViewSubImage(h,rt);Mt=H.viewport,q===0&&(e.setRenderTargetTextures(R,H.colorTexture,H.depthStencilTexture),e.setRenderTarget(R))}let _t=S[q];_t===void 0&&(_t=new Ln,_t.layers.enable(q),_t.viewport=new Ht,S[q]=_t),_t.matrix.fromArray(rt.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(rt.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),q===0&&(y.matrix.copy(_t.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Ce===!0&&y.cameras.push(_t)}const Ae=r.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&f){const q=f.getDepthInformation(ke[0]);q&&q.isValid&&q.texture&&_.init(e,q,r.renderState)}}for(let ke=0;ke<L.length;ke++){const Ce=w[ke],Ae=L[ke];Ce!==null&&Ae!==void 0&&Ae.update(Ce,Se,d||a)}ye&&ye(de,Se),Se.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Se}),x=null}const st=new hf;st.setAnimationLoop(De),this.setAnimationLoop=function(de){ye=de},this.dispose=function(){}}}const rr=new ui,Px=new Xt;function Lx(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,rf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,R,L,w){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),h(m,p),p.isMeshPhysicalMaterial&&g(m,p,w)):p.isMeshMatcapMaterial?(s(m,p),x(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),_(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&l(m,p)):p.isPointsMaterial?c(m,p,R,L):p.isSpriteMaterial?d(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===bn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===bn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const R=e.get(p),L=R.envMap,w=R.envMapRotation;L&&(m.envMap.value=L,rr.copy(w),rr.x*=-1,rr.y*=-1,rr.z*=-1,L.isCubeTexture&&L.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),m.envMapRotation.value.setFromMatrix4(Px.makeRotationFromEuler(rr)),m.flipEnvMap.value=L.isCubeTexture&&L.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function l(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,R,L){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*R,m.scale.value=L*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function g(m,p,R){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=R.texture,m.transmissionSamplerSize.value.set(R.width,R.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const R=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(R.matrixWorld),m.nearDistance.value=R.shadow.camera.near,m.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Dx(n,e,t,i){let r={},s={},a=[];const l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(R,L){const w=L.program;i.uniformBlockBinding(R,w)}function d(R,L){let w=r[R.id];w===void 0&&(x(R),w=u(R),r[R.id]=w,R.addEventListener("dispose",m));const B=L.program;i.updateUBOMapping(R,B);const U=e.render.frame;s[R.id]!==U&&(h(R),s[R.id]=U)}function u(R){const L=f();R.__bindingPointIndex=L;const w=n.createBuffer(),B=R.__size,U=R.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,B,U),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,L,w),w}function f(){for(let R=0;R<l;R++)if(a.indexOf(R)===-1)return a.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(R){const L=r[R.id],w=R.uniforms,B=R.__cache;n.bindBuffer(n.UNIFORM_BUFFER,L);for(let U=0,A=w.length;U<A;U++){const P=Array.isArray(w[U])?w[U]:[w[U]];for(let S=0,y=P.length;S<y;S++){const F=P[S];if(g(F,U,S,B)===!0){const Z=F.__offset,X=Array.isArray(F.value)?F.value:[F.value];let j=0;for(let te=0;te<X.length;te++){const ne=X[te],ce=_(ne);typeof ne=="number"||typeof ne=="boolean"?(F.__data[0]=ne,n.bufferSubData(n.UNIFORM_BUFFER,Z+j,F.__data)):ne.isMatrix3?(F.__data[0]=ne.elements[0],F.__data[1]=ne.elements[1],F.__data[2]=ne.elements[2],F.__data[3]=0,F.__data[4]=ne.elements[3],F.__data[5]=ne.elements[4],F.__data[6]=ne.elements[5],F.__data[7]=0,F.__data[8]=ne.elements[6],F.__data[9]=ne.elements[7],F.__data[10]=ne.elements[8],F.__data[11]=0):(ne.toArray(F.__data,j),j+=ce.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,Z,F.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(R,L,w,B){const U=R.value,A=L+"_"+w;if(B[A]===void 0)return typeof U=="number"||typeof U=="boolean"?B[A]=U:B[A]=U.clone(),!0;{const P=B[A];if(typeof U=="number"||typeof U=="boolean"){if(P!==U)return B[A]=U,!0}else if(P.equals(U)===!1)return P.copy(U),!0}return!1}function x(R){const L=R.uniforms;let w=0;const B=16;for(let A=0,P=L.length;A<P;A++){const S=Array.isArray(L[A])?L[A]:[L[A]];for(let y=0,F=S.length;y<F;y++){const Z=S[y],X=Array.isArray(Z.value)?Z.value:[Z.value];for(let j=0,te=X.length;j<te;j++){const ne=X[j],ce=_(ne),oe=w%B,be=oe%ce.boundary,Fe=oe+be;w+=be,Fe!==0&&B-Fe<ce.storage&&(w+=B-Fe),Z.__data=new Float32Array(ce.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=w,w+=ce.storage}}}const U=w%B;return U>0&&(w+=B-U),R.__size=w,R.__cache={},this}function _(R){const L={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(L.boundary=4,L.storage=4):R.isVector2?(L.boundary=8,L.storage=8):R.isVector3||R.isColor?(L.boundary=16,L.storage=12):R.isVector4?(L.boundary=16,L.storage=16):R.isMatrix3?(L.boundary=48,L.storage=48):R.isMatrix4?(L.boundary=64,L.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),L}function m(R){const L=R.target;L.removeEventListener("dispose",m);const w=a.indexOf(L.__bindingPointIndex);a.splice(w,1),n.deleteBuffer(r[L.id]),delete r[L.id],delete s[L.id]}function p(){for(const R in r)n.deleteBuffer(r[R]);a=[],r={},s={}}return{bind:c,update:d,dispose:p}}class Ix{constructor(e={}){const{canvas:t=rp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const x=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const R=[],L=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let B=!1;this._outputColorSpace=Kt;let U=0,A=0,P=null,S=-1,y=null;const F=new Ht,Z=new Ht;let X=null;const j=new qe(0);let te=0,ne=t.width,ce=t.height,oe=1,be=null,Fe=null;const ye=new Ht(0,0,ne,ce),De=new Ht(0,0,ne,ce);let st=!1;const de=new Ic;let Se=!1,ke=!1;const Ce=new Xt,Ae=new Xt,ze=new O,q=new Ht,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Mt=!1;function _t(){return P===null?oe:1}let H=i;function nn(T,$){return t.getContext(T,$)}try{const T={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Sc}`),t.addEventListener("webglcontextlost",v,!1),t.addEventListener("webglcontextrestored",C,!1),t.addEventListener("webglcontextcreationerror",N,!1),H===null){const $="webgl2";if(H=nn($,T),H===null)throw nn($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let vt,at,Be,Ct,Ve,D,b,ee,he,me,ue,Y,o,M,E,k,z,J,W,Q,le,fe,Je,V;function Te(){vt=new Gg(H),vt.init(),fe=new Ex(H,vt),at=new Fg(H,vt,e,fe),Be=new Mx(H,vt),at.reverseDepthBuffer&&h&&Be.buffers.depth.setReversed(!0),Ct=new Zg(H),Ve=new dx,D=new wx(H,vt,Be,Ve,at,fe,Ct),b=new Ng(w),ee=new Xg(w),he=new Jp(H),Je=new kg(H,he),me=new Vg(H,he,Ct,Je),ue=new qg(H,me,he,Ct),W=new Yg(H,at,D),k=new zg(Ve),Y=new cx(w,b,ee,vt,at,Je,k),o=new Lx(w,Ve),M=new fx,E=new _x(vt),J=new Ig(w,b,ee,Be,ue,g,c),z=new bx(w,ue,at),V=new Dx(H,Ct,at,Be),Q=new Ug(H,vt,Ct),le=new Wg(H,vt,Ct),Ct.programs=Y.programs,w.capabilities=at,w.extensions=vt,w.properties=Ve,w.renderLists=M,w.shadowMap=z,w.state=Be,w.info=Ct}Te();const ie=new Cx(w,H);this.xr=ie,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const T=vt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=vt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(T){T!==void 0&&(oe=T,this.setSize(ne,ce,!1))},this.getSize=function(T){return T.set(ne,ce)},this.setSize=function(T,$,re=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=T,ce=$,t.width=Math.floor(T*oe),t.height=Math.floor($*oe),re===!0&&(t.style.width=T+"px",t.style.height=$+"px"),this.setViewport(0,0,T,$)},this.getDrawingBufferSize=function(T){return T.set(ne*oe,ce*oe).floor()},this.setDrawingBufferSize=function(T,$,re){ne=T,ce=$,oe=re,t.width=Math.floor(T*re),t.height=Math.floor($*re),this.setViewport(0,0,T,$)},this.getCurrentViewport=function(T){return T.copy(F)},this.getViewport=function(T){return T.copy(ye)},this.setViewport=function(T,$,re,se){T.isVector4?ye.set(T.x,T.y,T.z,T.w):ye.set(T,$,re,se),Be.viewport(F.copy(ye).multiplyScalar(oe).round())},this.getScissor=function(T){return T.copy(De)},this.setScissor=function(T,$,re,se){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,$,re,se),Be.scissor(Z.copy(De).multiplyScalar(oe).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(T){Be.setScissorTest(st=T)},this.setOpaqueSort=function(T){be=T},this.setTransparentSort=function(T){Fe=T},this.getClearColor=function(T){return T.copy(J.getClearColor())},this.setClearColor=function(){J.setClearColor(...arguments)},this.getClearAlpha=function(){return J.getClearAlpha()},this.setClearAlpha=function(){J.setClearAlpha(...arguments)},this.clear=function(T=!0,$=!0,re=!0){let se=0;if(T){let K=!1;if(P!==null){const Ee=P.texture.format;K=Ee===Rc||Ee===Ac||Ee===Tc}if(K){const Ee=P.texture.type,Ne=Ee===Ai||Ee===wr||Ee===Us||Ee===Fs||Ee===wc||Ee===Ec,Xe=J.getClearColor(),Ge=J.getClearAlpha(),dt=Xe.r,ct=Xe.g,et=Xe.b;Ne?(x[0]=dt,x[1]=ct,x[2]=et,x[3]=Ge,H.clearBufferuiv(H.COLOR,0,x)):(_[0]=dt,_[1]=ct,_[2]=et,_[3]=Ge,H.clearBufferiv(H.COLOR,0,_))}else se|=H.COLOR_BUFFER_BIT}$&&(se|=H.DEPTH_BUFFER_BIT),re&&(se|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",v,!1),t.removeEventListener("webglcontextrestored",C,!1),t.removeEventListener("webglcontextcreationerror",N,!1),J.dispose(),M.dispose(),E.dispose(),Ve.dispose(),b.dispose(),ee.dispose(),ue.dispose(),Je.dispose(),V.dispose(),Y.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",Me),ie.removeEventListener("sessionend",Re),it.stop()};function v(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),B=!0}function C(){console.log("THREE.WebGLRenderer: Context Restored."),B=!1;const T=Ct.autoReset,$=z.enabled,re=z.autoUpdate,se=z.needsUpdate,K=z.type;Te(),Ct.autoReset=T,z.enabled=$,z.autoUpdate=re,z.needsUpdate=se,z.type=K}function N(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function G(T){const $=T.target;$.removeEventListener("dispose",G),I($)}function I(T){ge(T),Ve.remove(T)}function ge(T){const $=Ve.get(T).programs;$!==void 0&&($.forEach(function(re){Y.releaseProgram(re)}),T.isShaderMaterial&&Y.releaseShaderCache(T))}this.renderBufferDirect=function(T,$,re,se,K,Ee){$===null&&($=rt);const Ne=K.isMesh&&K.matrixWorld.determinant()<0,Xe=Jt(T,$,re,se,K);Be.setMaterial(se,Ne);let Ge=re.index,dt=1;if(se.wireframe===!0){if(Ge=me.getWireframeAttribute(re),Ge===void 0)return;dt=2}const ct=re.drawRange,et=re.attributes.position;let Pt=ct.start*dt,zt=(ct.start+ct.count)*dt;Ee!==null&&(Pt=Math.max(Pt,Ee.start*dt),zt=Math.min(zt,(Ee.start+Ee.count)*dt)),Ge!==null?(Pt=Math.max(Pt,0),zt=Math.min(zt,Ge.count)):et!=null&&(Pt=Math.max(Pt,0),zt=Math.min(zt,et.count));const Qt=zt-Pt;if(Qt<0||Qt===1/0)return;Je.setup(K,se,Xe,re,Ge);let qt,It=Q;if(Ge!==null&&(qt=he.get(Ge),It=le,It.setIndex(qt)),K.isMesh)se.wireframe===!0?(Be.setLineWidth(se.wireframeLinewidth*_t()),It.setMode(H.LINES)):It.setMode(H.TRIANGLES);else if(K.isLine){let tt=se.linewidth;tt===void 0&&(tt=1),Be.setLineWidth(tt*_t()),K.isLineSegments?It.setMode(H.LINES):K.isLineLoop?It.setMode(H.LINE_LOOP):It.setMode(H.LINE_STRIP)}else K.isPoints?It.setMode(H.POINTS):K.isSprite&&It.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Ga("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),It.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))It.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const tt=K._multiDrawStarts,dn=K._multiDrawCounts,Nt=K._multiDrawCount,Vn=Ge?he.get(Ge).bytesPerElement:1,Rr=Ve.get(se).currentProgram.getUniforms();for(let Tn=0;Tn<Nt;Tn++)Rr.setValue(H,"_gl_DrawID",Tn),It.render(tt[Tn]/Vn,dn[Tn])}else if(K.isInstancedMesh)It.renderInstances(Pt,Qt,K.count);else if(re.isInstancedBufferGeometry){const tt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,dn=Math.min(re.instanceCount,tt);It.renderInstances(Pt,Qt,dn)}else It.render(Pt,Qt)};function pe(T,$,re){T.transparent===!0&&T.side===wn&&T.forceSinglePass===!1?(T.side=bn,T.needsUpdate=!0,$t(T,$,re),T.side=Yi,T.needsUpdate=!0,$t(T,$,re),T.side=wn):$t(T,$,re)}this.compile=function(T,$,re=null){re===null&&(re=T),p=E.get(re),p.init($),L.push(p),re.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),T!==re&&T.traverseVisible(function(K){K.isLight&&K.layers.test($.layers)&&(p.pushLight(K),K.castShadow&&p.pushShadow(K))}),p.setupLights();const se=new Set;return T.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Ee=K.material;if(Ee)if(Array.isArray(Ee))for(let Ne=0;Ne<Ee.length;Ne++){const Xe=Ee[Ne];pe(Xe,re,K),se.add(Xe)}else pe(Ee,re,K),se.add(Ee)}),p=L.pop(),se},this.compileAsync=function(T,$,re=null){const se=this.compile(T,$,re);return new Promise(K=>{function Ee(){if(se.forEach(function(Ne){Ve.get(Ne).currentProgram.isReady()&&se.delete(Ne)}),se.size===0){K(T);return}setTimeout(Ee,10)}vt.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let ve=null;function Pe(T){ve&&ve(T)}function Me(){it.stop()}function Re(){it.start()}const it=new hf;it.setAnimationLoop(Pe),typeof self<"u"&&it.setContext(self),this.setAnimationLoop=function(T){ve=T,ie.setAnimationLoop(T),T===null?it.stop():it.start()},ie.addEventListener("sessionstart",Me),ie.addEventListener("sessionend",Re),this.render=function(T,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera($),$=ie.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,$,P),p=E.get(T,L.length),p.init($),L.push(p),Ae.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),de.setFromProjectionMatrix(Ae),ke=this.localClippingEnabled,Se=k.init(this.clippingPlanes,ke),m=M.get(T,R.length),m.init(),R.push(m),ie.enabled===!0&&ie.isPresenting===!0){const Ee=w.xr.getDepthSensingMesh();Ee!==null&&ht(Ee,$,-1/0,w.sortObjects)}ht(T,$,0,w.sortObjects),m.finish(),w.sortObjects===!0&&m.sort(be,Fe),Mt=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Mt&&J.addToRenderList(m,T),this.info.render.frame++,Se===!0&&k.beginShadows();const re=p.state.shadowsArray;z.render(re,T,$),Se===!0&&k.endShadows(),this.info.autoReset===!0&&this.info.reset();const se=m.opaque,K=m.transmissive;if(p.setupLights(),$.isArrayCamera){const Ee=$.cameras;if(K.length>0)for(let Ne=0,Xe=Ee.length;Ne<Xe;Ne++){const Ge=Ee[Ne];He(se,K,T,Ge)}Mt&&J.render(T);for(let Ne=0,Xe=Ee.length;Ne<Xe;Ne++){const Ge=Ee[Ne];Ie(m,T,Ge,Ge.viewport)}}else K.length>0&&He(se,K,T,$),Mt&&J.render(T),Ie(m,T,$);P!==null&&A===0&&(D.updateMultisampleRenderTarget(P),D.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(w,T,$),Je.resetDefaultState(),S=-1,y=null,L.pop(),L.length>0?(p=L[L.length-1],Se===!0&&k.setGlobalState(w.clippingPlanes,p.state.camera)):p=null,R.pop(),R.length>0?m=R[R.length-1]:m=null};function ht(T,$,re,se){if(T.visible===!1)return;if(T.layers.test($.layers)){if(T.isGroup)re=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update($);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||de.intersectsSprite(T)){se&&q.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ae);const Ne=ue.update(T),Xe=T.material;Xe.visible&&m.push(T,Ne,Xe,re,q.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||de.intersectsObject(T))){const Ne=ue.update(T),Xe=T.material;if(se&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),q.copy(T.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),q.copy(Ne.boundingSphere.center)),q.applyMatrix4(T.matrixWorld).applyMatrix4(Ae)),Array.isArray(Xe)){const Ge=Ne.groups;for(let dt=0,ct=Ge.length;dt<ct;dt++){const et=Ge[dt],Pt=Xe[et.materialIndex];Pt&&Pt.visible&&m.push(T,Ne,Pt,re,q.z,et)}}else Xe.visible&&m.push(T,Ne,Xe,re,q.z,null)}}const Ee=T.children;for(let Ne=0,Xe=Ee.length;Ne<Xe;Ne++)ht(Ee[Ne],$,re,se)}function Ie(T,$,re,se){const K=T.opaque,Ee=T.transmissive,Ne=T.transparent;p.setupLightsView(re),Se===!0&&k.setGlobalState(w.clippingPlanes,re),se&&Be.viewport(F.copy(se)),K.length>0&&Qe(K,$,re),Ee.length>0&&Qe(Ee,$,re),Ne.length>0&&Qe(Ne,$,re),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function He(T,$,re,se){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[se.id]===void 0&&(p.state.transmissionRenderTarget[se.id]=new Er(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?Ws:Ai,minFilter:pr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ut.workingColorSpace}));const Ee=p.state.transmissionRenderTarget[se.id],Ne=se.viewport||F;Ee.setSize(Ne.z*w.transmissionResolutionScale,Ne.w*w.transmissionResolutionScale);const Xe=w.getRenderTarget();w.setRenderTarget(Ee),w.getClearColor(j),te=w.getClearAlpha(),te<1&&w.setClearColor(16777215,.5),w.clear(),Mt&&J.render(re);const Ge=w.toneMapping;w.toneMapping=Wi;const dt=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),p.setupLightsView(se),Se===!0&&k.setGlobalState(w.clippingPlanes,se),Qe(T,re,se),D.updateMultisampleRenderTarget(Ee),D.updateRenderTargetMipmap(Ee),vt.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let et=0,Pt=$.length;et<Pt;et++){const zt=$[et],Qt=zt.object,qt=zt.geometry,It=zt.material,tt=zt.group;if(It.side===wn&&Qt.layers.test(se.layers)){const dn=It.side;It.side=bn,It.needsUpdate=!0,ot(Qt,re,se,qt,It,tt),It.side=dn,It.needsUpdate=!0,ct=!0}}ct===!0&&(D.updateMultisampleRenderTarget(Ee),D.updateRenderTargetMipmap(Ee))}w.setRenderTarget(Xe),w.setClearColor(j,te),dt!==void 0&&(se.viewport=dt),w.toneMapping=Ge}function Qe(T,$,re){const se=$.isScene===!0?$.overrideMaterial:null;for(let K=0,Ee=T.length;K<Ee;K++){const Ne=T[K],Xe=Ne.object,Ge=Ne.geometry,dt=Ne.group;let ct=Ne.material;ct.allowOverride===!0&&se!==null&&(ct=se),Xe.layers.test(re.layers)&&ot(Xe,$,re,Ge,ct,dt)}}function ot(T,$,re,se,K,Ee){T.onBeforeRender(w,$,re,se,K,Ee),T.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),K.onBeforeRender(w,$,re,se,T,Ee),K.transparent===!0&&K.side===wn&&K.forceSinglePass===!1?(K.side=bn,K.needsUpdate=!0,w.renderBufferDirect(re,$,se,K,T,Ee),K.side=Yi,K.needsUpdate=!0,w.renderBufferDirect(re,$,se,K,T,Ee),K.side=wn):w.renderBufferDirect(re,$,se,K,T,Ee),T.onAfterRender(w,$,re,se,K,Ee)}function $t(T,$,re){$.isScene!==!0&&($=rt);const se=Ve.get(T),K=p.state.lights,Ee=p.state.shadowsArray,Ne=K.state.version,Xe=Y.getParameters(T,K.state,Ee,$,re),Ge=Y.getProgramCacheKey(Xe);let dt=se.programs;se.environment=T.isMeshStandardMaterial?$.environment:null,se.fog=$.fog,se.envMap=(T.isMeshStandardMaterial?ee:b).get(T.envMap||se.environment),se.envMapRotation=se.environment!==null&&T.envMap===null?$.environmentRotation:T.envMapRotation,dt===void 0&&(T.addEventListener("dispose",G),dt=new Map,se.programs=dt);let ct=dt.get(Ge);if(ct!==void 0){if(se.currentProgram===ct&&se.lightsStateVersion===Ne)return Tt(T,Xe),ct}else Xe.uniforms=Y.getUniforms(T),T.onBeforeCompile(Xe,w),ct=Y.acquireProgram(Xe,Ge),dt.set(Ge,ct),se.uniforms=Xe.uniforms;const et=se.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(et.clippingPlanes=k.uniform),Tt(T,Xe),se.needsLights=Ft(T),se.lightsStateVersion=Ne,se.needsLights&&(et.ambientLightColor.value=K.state.ambient,et.lightProbe.value=K.state.probe,et.directionalLights.value=K.state.directional,et.directionalLightShadows.value=K.state.directionalShadow,et.spotLights.value=K.state.spot,et.spotLightShadows.value=K.state.spotShadow,et.rectAreaLights.value=K.state.rectArea,et.ltc_1.value=K.state.rectAreaLTC1,et.ltc_2.value=K.state.rectAreaLTC2,et.pointLights.value=K.state.point,et.pointLightShadows.value=K.state.pointShadow,et.hemisphereLights.value=K.state.hemi,et.directionalShadowMap.value=K.state.directionalShadowMap,et.directionalShadowMatrix.value=K.state.directionalShadowMatrix,et.spotShadowMap.value=K.state.spotShadowMap,et.spotLightMatrix.value=K.state.spotLightMatrix,et.spotLightMap.value=K.state.spotLightMap,et.pointShadowMap.value=K.state.pointShadowMap,et.pointShadowMatrix.value=K.state.pointShadowMatrix),se.currentProgram=ct,se.uniformsList=null,ct}function fn(T){if(T.uniformsList===null){const $=T.currentProgram.getUniforms();T.uniformsList=Va.seqWithValue($.seq,T.uniforms)}return T.uniformsList}function Tt(T,$){const re=Ve.get(T);re.outputColorSpace=$.outputColorSpace,re.batching=$.batching,re.batchingColor=$.batchingColor,re.instancing=$.instancing,re.instancingColor=$.instancingColor,re.instancingMorph=$.instancingMorph,re.skinning=$.skinning,re.morphTargets=$.morphTargets,re.morphNormals=$.morphNormals,re.morphColors=$.morphColors,re.morphTargetsCount=$.morphTargetsCount,re.numClippingPlanes=$.numClippingPlanes,re.numIntersection=$.numClipIntersection,re.vertexAlphas=$.vertexAlphas,re.vertexTangents=$.vertexTangents,re.toneMapping=$.toneMapping}function Jt(T,$,re,se,K){$.isScene!==!0&&($=rt),D.resetTextureUnits();const Ee=$.fog,Ne=se.isMeshStandardMaterial?$.environment:null,Xe=P===null?w.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ls,Ge=(se.isMeshStandardMaterial?ee:b).get(se.envMap||Ne),dt=se.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ct=!!re.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),et=!!re.morphAttributes.position,Pt=!!re.morphAttributes.normal,zt=!!re.morphAttributes.color;let Qt=Wi;se.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Qt=w.toneMapping);const qt=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,It=qt!==void 0?qt.length:0,tt=Ve.get(se),dn=p.state.lights;if(Se===!0&&(ke===!0||T!==y)){const _n=T===y&&se.id===S;k.setState(se,T,_n)}let Nt=!1;se.version===tt.__version?(tt.needsLights&&tt.lightsStateVersion!==dn.state.version||tt.outputColorSpace!==Xe||K.isBatchedMesh&&tt.batching===!1||!K.isBatchedMesh&&tt.batching===!0||K.isBatchedMesh&&tt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&tt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&tt.instancing===!1||!K.isInstancedMesh&&tt.instancing===!0||K.isSkinnedMesh&&tt.skinning===!1||!K.isSkinnedMesh&&tt.skinning===!0||K.isInstancedMesh&&tt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&tt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&tt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&tt.instancingMorph===!1&&K.morphTexture!==null||tt.envMap!==Ge||se.fog===!0&&tt.fog!==Ee||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==k.numPlanes||tt.numIntersection!==k.numIntersection)||tt.vertexAlphas!==dt||tt.vertexTangents!==ct||tt.morphTargets!==et||tt.morphNormals!==Pt||tt.morphColors!==zt||tt.toneMapping!==Qt||tt.morphTargetsCount!==It)&&(Nt=!0):(Nt=!0,tt.__version=se.version);let Vn=tt.currentProgram;Nt===!0&&(Vn=$t(se,$,K));let Rr=!1,Tn=!1,gs=!1;const Zt=Vn.getUniforms(),Un=tt.uniforms;if(Be.useProgram(Vn.program)&&(Rr=!0,Tn=!0,gs=!0),se.id!==S&&(S=se.id,Tn=!0),Rr||y!==T){Be.buffers.depth.getReversed()?(Ce.copy(T.projectionMatrix),ap(Ce),op(Ce),Zt.setValue(H,"projectionMatrix",Ce)):Zt.setValue(H,"projectionMatrix",T.projectionMatrix),Zt.setValue(H,"viewMatrix",T.matrixWorldInverse);const Sn=Zt.map.cameraPosition;Sn!==void 0&&Sn.setValue(H,ze.setFromMatrixPosition(T.matrixWorld)),at.logarithmicDepthBuffer&&Zt.setValue(H,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Zt.setValue(H,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,Tn=!0,gs=!0)}if(K.isSkinnedMesh){Zt.setOptional(H,K,"bindMatrix"),Zt.setOptional(H,K,"bindMatrixInverse");const _n=K.skeleton;_n&&(_n.boneTexture===null&&_n.computeBoneTexture(),Zt.setValue(H,"boneTexture",_n.boneTexture,D))}K.isBatchedMesh&&(Zt.setOptional(H,K,"batchingTexture"),Zt.setValue(H,"batchingTexture",K._matricesTexture,D),Zt.setOptional(H,K,"batchingIdTexture"),Zt.setValue(H,"batchingIdTexture",K._indirectTexture,D),Zt.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&Zt.setValue(H,"batchingColorTexture",K._colorsTexture,D));const Fn=re.morphAttributes;if((Fn.position!==void 0||Fn.normal!==void 0||Fn.color!==void 0)&&W.update(K,re,Vn),(Tn||tt.receiveShadow!==K.receiveShadow)&&(tt.receiveShadow=K.receiveShadow,Zt.setValue(H,"receiveShadow",K.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(Un.envMap.value=Ge,Un.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&$.environment!==null&&(Un.envMapIntensity.value=$.environmentIntensity),Tn&&(Zt.setValue(H,"toneMappingExposure",w.toneMappingExposure),tt.needsLights&&rn(Un,gs),Ee&&se.fog===!0&&o.refreshFogUniforms(Un,Ee),o.refreshMaterialUniforms(Un,se,oe,ce,p.state.transmissionRenderTarget[T.id]),Va.upload(H,fn(tt),Un,D)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Va.upload(H,fn(tt),Un,D),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Zt.setValue(H,"center",K.center),Zt.setValue(H,"modelViewMatrix",K.modelViewMatrix),Zt.setValue(H,"normalMatrix",K.normalMatrix),Zt.setValue(H,"modelMatrix",K.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){const _n=se.uniformsGroups;for(let Sn=0,mo=_n.length;Sn<mo;Sn++){const Ji=_n[Sn];V.update(Ji,Vn),V.bind(Ji,Vn)}}return Vn}function rn(T,$){T.ambientLightColor.needsUpdate=$,T.lightProbe.needsUpdate=$,T.directionalLights.needsUpdate=$,T.directionalLightShadows.needsUpdate=$,T.pointLights.needsUpdate=$,T.pointLightShadows.needsUpdate=$,T.spotLights.needsUpdate=$,T.spotLightShadows.needsUpdate=$,T.rectAreaLights.needsUpdate=$,T.hemisphereLights.needsUpdate=$}function Ft(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,$,re){const se=Ve.get(T);se.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),Ve.get(T.texture).__webglTexture=$,Ve.get(T.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:re,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,$){const re=Ve.get(T);re.__webglFramebuffer=$,re.__useDefaultFramebuffer=$===void 0};const Vt=H.createFramebuffer();this.setRenderTarget=function(T,$=0,re=0){P=T,U=$,A=re;let se=!0,K=null,Ee=!1,Ne=!1;if(T){const Ge=Ve.get(T);if(Ge.__useDefaultFramebuffer!==void 0)Be.bindFramebuffer(H.FRAMEBUFFER,null),se=!1;else if(Ge.__webglFramebuffer===void 0)D.setupRenderTarget(T);else if(Ge.__hasExternalTextures)D.rebindTextures(T,Ve.get(T.texture).__webglTexture,Ve.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const et=T.depthTexture;if(Ge.__boundDepthTexture!==et){if(et!==null&&Ve.has(et)&&(T.width!==et.image.width||T.height!==et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(T)}}const dt=T.texture;(dt.isData3DTexture||dt.isDataArrayTexture||dt.isCompressedArrayTexture)&&(Ne=!0);const ct=Ve.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ct[$])?K=ct[$][re]:K=ct[$],Ee=!0):T.samples>0&&D.useMultisampledRTT(T)===!1?K=Ve.get(T).__webglMultisampledFramebuffer:Array.isArray(ct)?K=ct[re]:K=ct,F.copy(T.viewport),Z.copy(T.scissor),X=T.scissorTest}else F.copy(ye).multiplyScalar(oe).floor(),Z.copy(De).multiplyScalar(oe).floor(),X=st;if(re!==0&&(K=Vt),Be.bindFramebuffer(H.FRAMEBUFFER,K)&&se&&Be.drawBuffers(T,K),Be.viewport(F),Be.scissor(Z),Be.setScissorTest(X),Ee){const Ge=Ve.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+$,Ge.__webglTexture,re)}else if(Ne){const Ge=Ve.get(T.texture),dt=$;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ge.__webglTexture,re,dt)}else if(T!==null&&re!==0){const Ge=Ve.get(T.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ge.__webglTexture,re)}S=-1},this.readRenderTargetPixels=function(T,$,re,se,K,Ee,Ne){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xe=Ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Xe=Xe[Ne]),Xe){Be.bindFramebuffer(H.FRAMEBUFFER,Xe);try{const Ge=T.texture,dt=Ge.format,ct=Ge.type;if(!at.textureFormatReadable(dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=T.width-se&&re>=0&&re<=T.height-K&&H.readPixels($,re,se,K,fe.convert(dt),fe.convert(ct),Ee)}finally{const Ge=P!==null?Ve.get(P).__webglFramebuffer:null;Be.bindFramebuffer(H.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(T,$,re,se,K,Ee,Ne){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xe=Ve.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ne!==void 0&&(Xe=Xe[Ne]),Xe)if($>=0&&$<=T.width-se&&re>=0&&re<=T.height-K){Be.bindFramebuffer(H.FRAMEBUFFER,Xe);const Ge=T.texture,dt=Ge.format,ct=Ge.type;if(!at.textureFormatReadable(dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,et),H.bufferData(H.PIXEL_PACK_BUFFER,Ee.byteLength,H.STREAM_READ),H.readPixels($,re,se,K,fe.convert(dt),fe.convert(ct),0);const Pt=P!==null?Ve.get(P).__webglFramebuffer:null;Be.bindFramebuffer(H.FRAMEBUFFER,Pt);const zt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await sp(H,zt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,et),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ee),H.deleteBuffer(et),H.deleteSync(zt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,$=null,re=0){const se=Math.pow(2,-re),K=Math.floor(T.image.width*se),Ee=Math.floor(T.image.height*se),Ne=$!==null?$.x:0,Xe=$!==null?$.y:0;D.setTexture2D(T,0),H.copyTexSubImage2D(H.TEXTURE_2D,re,0,0,Ne,Xe,K,Ee),Be.unbindTexture()};const ai=H.createFramebuffer(),Ar=H.createFramebuffer();this.copyTextureToTexture=function(T,$,re=null,se=null,K=0,Ee=null){Ee===null&&(K!==0?(Ga("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ee=K,K=0):Ee=0);let Ne,Xe,Ge,dt,ct,et,Pt,zt,Qt;const qt=T.isCompressedTexture?T.mipmaps[Ee]:T.image;if(re!==null)Ne=re.max.x-re.min.x,Xe=re.max.y-re.min.y,Ge=re.isBox3?re.max.z-re.min.z:1,dt=re.min.x,ct=re.min.y,et=re.isBox3?re.min.z:0;else{const Fn=Math.pow(2,-K);Ne=Math.floor(qt.width*Fn),Xe=Math.floor(qt.height*Fn),T.isDataArrayTexture?Ge=qt.depth:T.isData3DTexture?Ge=Math.floor(qt.depth*Fn):Ge=1,dt=0,ct=0,et=0}se!==null?(Pt=se.x,zt=se.y,Qt=se.z):(Pt=0,zt=0,Qt=0);const It=fe.convert($.format),tt=fe.convert($.type);let dn;$.isData3DTexture?(D.setTexture3D($,0),dn=H.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(D.setTexture2DArray($,0),dn=H.TEXTURE_2D_ARRAY):(D.setTexture2D($,0),dn=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,$.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,$.unpackAlignment);const Nt=H.getParameter(H.UNPACK_ROW_LENGTH),Vn=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Rr=H.getParameter(H.UNPACK_SKIP_PIXELS),Tn=H.getParameter(H.UNPACK_SKIP_ROWS),gs=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,qt.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,qt.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,dt),H.pixelStorei(H.UNPACK_SKIP_ROWS,ct),H.pixelStorei(H.UNPACK_SKIP_IMAGES,et);const Zt=T.isDataArrayTexture||T.isData3DTexture,Un=$.isDataArrayTexture||$.isData3DTexture;if(T.isDepthTexture){const Fn=Ve.get(T),_n=Ve.get($),Sn=Ve.get(Fn.__renderTarget),mo=Ve.get(_n.__renderTarget);Be.bindFramebuffer(H.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Be.bindFramebuffer(H.DRAW_FRAMEBUFFER,mo.__webglFramebuffer);for(let Ji=0;Ji<Ge;Ji++)Zt&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ve.get(T).__webglTexture,K,et+Ji),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ve.get($).__webglTexture,Ee,Qt+Ji)),H.blitFramebuffer(dt,ct,Ne,Xe,Pt,zt,Ne,Xe,H.DEPTH_BUFFER_BIT,H.NEAREST);Be.bindFramebuffer(H.READ_FRAMEBUFFER,null),Be.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||T.isRenderTargetTexture||Ve.has(T)){const Fn=Ve.get(T),_n=Ve.get($);Be.bindFramebuffer(H.READ_FRAMEBUFFER,ai),Be.bindFramebuffer(H.DRAW_FRAMEBUFFER,Ar);for(let Sn=0;Sn<Ge;Sn++)Zt?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Fn.__webglTexture,K,et+Sn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Fn.__webglTexture,K),Un?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,_n.__webglTexture,Ee,Qt+Sn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,_n.__webglTexture,Ee),K!==0?H.blitFramebuffer(dt,ct,Ne,Xe,Pt,zt,Ne,Xe,H.COLOR_BUFFER_BIT,H.NEAREST):Un?H.copyTexSubImage3D(dn,Ee,Pt,zt,Qt+Sn,dt,ct,Ne,Xe):H.copyTexSubImage2D(dn,Ee,Pt,zt,dt,ct,Ne,Xe);Be.bindFramebuffer(H.READ_FRAMEBUFFER,null),Be.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Un?T.isDataTexture||T.isData3DTexture?H.texSubImage3D(dn,Ee,Pt,zt,Qt,Ne,Xe,Ge,It,tt,qt.data):$.isCompressedArrayTexture?H.compressedTexSubImage3D(dn,Ee,Pt,zt,Qt,Ne,Xe,Ge,It,qt.data):H.texSubImage3D(dn,Ee,Pt,zt,Qt,Ne,Xe,Ge,It,tt,qt):T.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ee,Pt,zt,Ne,Xe,It,tt,qt.data):T.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ee,Pt,zt,qt.width,qt.height,It,qt.data):H.texSubImage2D(H.TEXTURE_2D,Ee,Pt,zt,Ne,Xe,It,tt,qt);H.pixelStorei(H.UNPACK_ROW_LENGTH,Nt),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Vn),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Rr),H.pixelStorei(H.UNPACK_SKIP_ROWS,Tn),H.pixelStorei(H.UNPACK_SKIP_IMAGES,gs),Ee===0&&$.generateMipmaps&&H.generateMipmap(dn),Be.unbindTexture()},this.copyTextureToTexture3D=function(T,$,re=null,se=null,K=0){return Ga('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,$,re,se,K)},this.initRenderTarget=function(T){Ve.get(T).__webglFramebuffer===void 0&&D.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?D.setTextureCube(T,0):T.isData3DTexture?D.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?D.setTexture2DArray(T,0):D.setTexture2D(T,0),Be.unbindTexture()},this.resetState=function(){U=0,A=0,P=null,Be.reset(),Je.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}}function du(n){let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function Ze(n,e){const t=document.createElement("canvas");t.width=n,t.height=e;const i=t.getContext("2d");return[t,i]}function $e(n,e,t,i,r=.08){for(let s=0;s<16;s++){const a=i()*e,l=i()*t,c=24+i()*(Math.min(e,t)*.28),d=n.createRadialGradient(a,l,2,a,l,c),u=i()>.45;d.addColorStop(0,u?`rgba(255, 244, 224, ${r*.85})`:`rgba(46, 32, 20, ${r*.7})`),d.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=d,n.fillRect(0,0,e,t)}for(let s=0;s<Math.floor(e*t/140);s++){const a=i()*e,l=i()*t,c=1+i()*1.8;n.fillStyle=i()>.5?`rgba(255,250,240,${r*.5})`:`rgba(42,28,16,${r*.48})`,n.fillRect(a,l,c,c)}}function Ke(n,e=1,t=1,i=!1){const r=new br(n);return r.colorSpace=Kt,r.wrapS=i?ei:ks,r.wrapT=i?ei:ks,r.repeat.set(e,t),r.anisotropy=4,r.needsUpdate=!0,r}function sr(n,e,t,i,r,s){const a=Math.floor(t*.68);n.fillStyle=i,n.fillRect(0,a,e,t-a);const l=16;for(let c=0;c<e;c+=l)n.fillStyle=r,n.fillRect(c,a,2,t-a),n.fillStyle="rgba(255, 250, 240, 0.25)",n.fillRect(c+2,a,2,t-a);n.fillStyle=s,n.fillRect(0,a-8,e,10),n.fillStyle="rgba(54, 34, 18, 0.42)",n.fillRect(0,a+2,e,3),n.fillRect(0,a-9,e,2),n.fillStyle="#6B4C30",n.fillRect(0,t-22,e,22),n.fillStyle="rgba(42, 26, 14, 0.48)",n.fillRect(0,t-23,e,2)}function kx(){const n=du(4219),e=(()=>{const[Y,o]=Ze(256,256);o.fillStyle="#8E3B2E",o.fillRect(0,0,256,256);const M=8,E=256/M;for(let k=0;k<M;k++){const z=(n()-.5)*18;o.fillStyle=`rgb(${142+z}, ${59+z*.45}, ${46+z*.35})`,o.fillRect(k*E,0,E-1,256),o.strokeStyle="rgba(54, 18, 12, 0.24)",o.lineWidth=1.1;for(let J=0;J<6;J++){const W=k*E+3+n()*(E-6);o.beginPath(),o.moveTo(W,0),o.bezierCurveTo(W+(n()-.5)*4,85,W+(n()-.5)*4,170,W,256),o.stroke()}o.fillStyle="rgba(42, 16, 12, 0.55)",o.fillRect(k*E+E-2,0,2,256)}return $e(o,256,256,n,.08),Ke(Y,2,1)})(),t=(()=>{const[Y,o]=Ze(256,256);o.fillStyle="#C9BCA6",o.fillRect(0,0,256,256);for(let M=0;M<28;M++){const E=n()*256,k=n()*256,z=16+n()*48,J=o.createRadialGradient(E,k,2,E,k,z);J.addColorStop(0,n()>.4?"rgba(112, 96, 76, 0.24)":"rgba(222, 210, 188, 0.26)"),J.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=J,o.fillRect(0,0,256,256)}o.strokeStyle="rgba(84, 68, 52, 0.36)",o.lineWidth=1.1;for(let M=0;M<6;M++){let E=n()*256,k=n()*200;o.beginPath(),o.moveTo(E,k);for(let z=0;z<5;z++)E+=(n()-.5)*22,k+=8+n()*16,o.lineTo(E,k);o.stroke()}return o.fillStyle="#735C44",o.fillRect(0,236,256,20),$e(o,256,256,n,.11),Ke(Y,2,1)})(),i=(()=>{const[Y,o]=Ze(256,256),M=o.createLinearGradient(0,0,0,256);return M.addColorStop(0,"#F0E4CE"),M.addColorStop(1,"#E2D2B4"),o.fillStyle=M,o.fillRect(0,0,256,256),o.fillStyle="#7D5C3C",o.fillRect(0,230,256,26),o.fillStyle="rgba(46, 30, 16, 0.4)",o.fillRect(0,229,256,2),$e(o,256,256,n,.08),Ke(Y,2,1)})(),r=(()=>{const[Y,o]=Ze(512,512);o.fillStyle="#8F7B64",o.fillRect(0,0,512,512);const M=10,E=512/M;for(let k=0;k<M;k++){const z=k*E,J=(n()-.5)*18;o.fillStyle=`rgb(${142+J}, ${122+J*.8}, ${98+J*.6})`,o.fillRect(0,z,512,E-1),o.fillStyle="rgba(54, 42, 30, 0.5)",o.fillRect(0,z+E-2,512,2)}for(let k=0;k<36;k++){const z=n()*512,J=n()*512,W=18+n()*52,Q=o.createRadialGradient(z,J,2,z,J,W);Q.addColorStop(0,"rgba(196, 186, 168, 0.24)"),Q.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=Q,o.fillRect(0,0,512,512)}return $e(o,512,512,n,.1),Ke(Y,2,2)})(),s=(()=>{const[Y,o]=Ze(256,128);o.fillStyle="#7C8E6E",o.fillRect(0,0,256,128);for(let M=0;M<3;M++){const E=10+M*82;o.fillStyle="#6B7D5E",o.fillRect(E,14,72,98),o.strokeStyle="#DFC89E",o.lineWidth=3,o.strokeRect(E+4,18,64,90),o.fillStyle="#D4A14E",o.beginPath(),o.moveTo(E+36,52),o.lineTo(E+44,63),o.lineTo(E+36,74),o.lineTo(E+28,63),o.closePath(),o.fill(),o.fillStyle="#523620",o.beginPath(),o.arc(E+60,62,4,0,Math.PI*2),o.fill()}return $e(o,256,128,n,.08),Ke(Y,1,1,!0)})(),a=(()=>{const[Y,o]=Ze(256,128);o.fillStyle="#5B3E26",o.fillRect(0,0,256,128);const M=["#A44638","#4E6B7B","#C99B4E","#6B8254","#8B5A42","#D4B67A","#5E4B6B"];for(let E=0;E<2;E++){const k=E===0?58:118;o.fillStyle="#7A5434",o.fillRect(6,k,244,8);let z=12;for(;z<236;){const J=10+Math.floor(n()*11),W=32+Math.floor(n()*16);o.fillStyle=M[Math.floor(n()*M.length)],o.fillRect(z,k-W,J-1,W),o.strokeStyle="rgba(34, 22, 12, 0.5)",o.strokeRect(z,k-W,J-1,W),z+=J+1}}return $e(o,256,128,n,.07),Ke(Y,1,1,!0)})(),l=(()=>{const[Y,o]=Ze(256,256);o.fillStyle="#F0E5CE",o.fillRect(0,0,256,256);const M=32;for(let E=0;E<256;E+=M){o.fillStyle="rgba(132, 149, 108, 0.26)",o.fillRect(E+4,0,12,176),o.fillStyle="rgba(196, 152, 86, 0.24)",o.fillRect(E+19,0,4,176);for(let k=18;k<168;k+=36)o.strokeStyle="rgba(92, 110, 68, 0.58)",o.lineWidth=1.4,o.beginPath(),o.moveTo(E+26,k+12),o.quadraticCurveTo(E+29,k,E+26,k-10),o.stroke(),o.fillStyle="rgba(104, 124, 74, 0.62)",o.beginPath(),o.ellipse(E+23,k+2,3.2,1.8,-.5,0,Math.PI*2),o.ellipse(E+29,k-3,3.2,1.8,.5,0,Math.PI*2),o.fill(),o.fillStyle="rgba(162, 68, 52, 0.72)",o.beginPath(),o.arc(E+26,k-10,2.2,0,Math.PI*2),o.fill()}return sr(o,256,256,"#D5D4BC","rgba(84, 88, 66, 0.34)","#B6A888"),$e(o,256,256,n,.07),Ke(Y,2,1)})(),c=(()=>{const[Y,o]=Ze(256,256);o.fillStyle="#EFE4CF",o.fillRect(0,0,256,256),o.strokeStyle="rgba(108, 132, 148, 0.22)",o.lineWidth=1.4;for(let k=-256;k<512;k+=42)o.beginPath(),o.moveTo(k,0),o.lineTo(k+176,176),o.moveTo(k+176,0),o.lineTo(k,176),o.stroke();const M=6,E=4;for(let k=0;k<E;k++)for(let z=0;z<M;z++){const J=(z+k%2*.5)*(256/M),W=20+k*40;o.fillStyle="rgba(112, 130, 84, 0.65)",o.beginPath(),o.ellipse(J-6,W+4,5,2.5,-.5,0,Math.PI*2),o.ellipse(J+6,W+4,5,2.5,.5,0,Math.PI*2),o.fill();const Q=(k+z)%2===0?"rgba(98, 126, 148, 0.78)":"rgba(176, 98, 82, 0.72)";o.fillStyle=Q;for(let le=0;le<5;le++){const fe=le/5*Math.PI*2;o.beginPath(),o.arc(J+Math.cos(fe)*4.2,W+Math.sin(fe)*4.2,2.8,0,Math.PI*2),o.fill()}o.fillStyle="#D8A852",o.beginPath(),o.arc(J,W,2.4,0,Math.PI*2),o.fill()}return sr(o,256,256,"#DECBA9","rgba(102, 78, 48, 0.34)","#A8865A"),$e(o,256,256,n,.07),Ke(Y,2,1)})(),d=(()=>{const[Y,o]=Ze(256,256);o.fillStyle="#B89266",o.fillRect(0,0,256,256);const M=8,E=256/M;for(let k=0;k<M;k++){const z=(n()-.5)*22;o.fillStyle=`rgb(${182+z}, ${144+z*.8}, ${100+z*.6})`,o.fillRect(k*E,0,E-1,256),o.strokeStyle="rgba(72, 46, 22, 0.25)",o.lineWidth=1.1;for(let J=0;J<6;J++){const W=k*E+4+n()*(E-8);o.beginPath(),o.moveTo(W,0),o.quadraticCurveTo(W+(n()-.5)*5,128,W,256),o.stroke()}n()>.5&&(o.fillStyle="rgba(74, 46, 22, 0.38)",o.beginPath(),o.ellipse(k*E+E*.5,40+n()*170,3.5,6,0,0,Math.PI*2),o.fill()),o.fillStyle="rgba(54, 34, 16, 0.52)",o.fillRect(k*E+E-2,0,2,256)}return o.fillStyle="#624328",o.fillRect(0,232,256,24),$e(o,256,256,n,.08),Ke(Y,2,1)})(),u=(()=>{const[Y,o]=Ze(256,256);o.fillStyle="#ECDDC2",o.fillRect(0,0,256,256);for(let M=16;M<170;M+=32)for(let E=16;E<256;E+=32)o.strokeStyle="rgba(154, 114, 62, 0.38)",o.lineWidth=1.4,o.beginPath(),o.moveTo(E,M-10),o.lineTo(E+10,M),o.lineTo(E,M+10),o.lineTo(E-10,M),o.closePath(),o.stroke(),o.fillStyle="rgba(148, 72, 54, 0.45)",o.beginPath(),o.arc(E,M,2.5,0,Math.PI*2),o.fill();return sr(o,256,256,"#D9C5A2","rgba(92, 68, 42, 0.34)","#9A784E"),$e(o,256,256,n,.07),Ke(Y,2,1)})(),f=(()=>{const[Y,o]=Ze(512,512);o.fillStyle="#B48A5E",o.fillRect(0,0,512,512);const M=10,E=512/M;for(let k=0;k<M;k++){const z=k*E,J=(n()-.5)*20;o.fillStyle=`rgb(${178+J}, ${136+J*.8}, ${92+J*.6})`,o.fillRect(0,z,512,E-1);const W=60+n()*390;o.fillStyle="rgba(62, 38, 18, 0.48)",o.fillRect(W,z,2,E),o.strokeStyle="rgba(84, 54, 28, 0.2)",o.lineWidth=1.2;for(let Q=0;Q<5;Q++){const le=z+6+n()*(E-12);o.beginPath(),o.moveTo(0,le),o.quadraticCurveTo(256,le+(n()-.5)*6,512,le),o.stroke()}n()>.55&&(o.fillStyle="rgba(82, 50, 24, 0.36)",o.beginPath(),o.ellipse(40+n()*430,z+E*.5,6,3,0,0,Math.PI*2),o.fill()),o.fillStyle="rgba(58, 36, 18, 0.5)",o.fillRect(0,z+E-2,512,2)}return $e(o,512,512,n,.08),Ke(Y,3,2)})();function h(Y){return(Y+34)/68*1024}function g(Y){return(Y+29)/58*1024}function x(Y){const[o,M]=Ze(1024,1024),E=du(Y?9921:7713);M.fillStyle=Y?"#E4ECF0":"#6E804B",M.fillRect(0,0,1024,1024);for(let z=0;z<120;z++){const J=E()*1024,W=E()*1024,Q=45+E()*135,le=M.createRadialGradient(J,W,4,J,W,Q);if(Y){const fe=["rgba(202, 216, 228, 0.24)","rgba(252, 253, 255, 0.36)","rgba(182, 198, 212, 0.18)"];le.addColorStop(0,fe[Math.floor(E()*fe.length)])}else{const fe=["rgba(134, 150, 82, 0.26)","rgba(84, 102, 54, 0.28)","rgba(166, 150, 88, 0.22)","rgba(104, 124, 68, 0.22)"];le.addColorStop(0,fe[Math.floor(E()*fe.length)])}le.addColorStop(1,"rgba(0,0,0,0)"),M.fillStyle=le,M.fillRect(0,0,1024,1024)}function k(z,J,W,Q,le=.92){M.save(),M.translate(h(z),g(J)),M.scale(1,Q/W*(68/58));const fe=W/68*1024,Je=M.createRadialGradient(0,0,fe*.38,0,0,fe);Y?(Je.addColorStop(0,`rgba(206, 212, 214, ${le})`),Je.addColorStop(.72,`rgba(216, 222, 226, ${le*.72})`),Je.addColorStop(1,"rgba(216, 222, 226, 0)")):(Je.addColorStop(0,`rgba(192, 170, 138, ${le})`),Je.addColorStop(.7,`rgba(182, 160, 128, ${le*.74})`),Je.addColorStop(1,"rgba(182, 160, 128, 0)")),M.fillStyle=Je,M.beginPath(),M.arc(0,0,fe,0,Math.PI*2),M.fill(),M.restore()}k(.4,5.1,8.8,3.6,.95),k(.3,9.8,3.2,4.4,.85),k(-8.6,1,3.2,6.2,.92),k(-6.2,4.8,3.8,2.8,.85);for(let z=0;z<650;z++){const J=-10.5+E()*20.5,W=-2.5+E()*12;if(!(W>2.4&&W<8.4&&J>-8.5&&J<8.2||J>-10.8&&J<-6.4&&W>-3.5&&W<6.5))continue;const le=h(J),fe=g(W),Je=1+E()*2.2;M.fillStyle=Y?E()>.5?"rgba(156, 164, 170, 0.42)":"rgba(245, 250, 254, 0.55)":E()>.5?"rgba(136, 114, 86, 0.45)":"rgba(222, 206, 178, 0.48)",M.beginPath(),M.ellipse(le,fe,Je,Je*.72,E()*Math.PI,0,Math.PI*2),M.fill()}for(let z=0;z<720;z++){const J=E()*1024,W=E()*1024;if(Y)M.strokeStyle="rgba(148, 146, 138, 0.28)",M.lineWidth=1,M.beginPath(),M.moveTo(J,W),M.lineTo(J+(E()-.5)*4,W-3-E()*4),M.stroke();else if(M.strokeStyle=E()>.45?"rgba(66, 82, 40, 0.42)":"rgba(148, 164, 90, 0.42)",M.lineWidth=1.3,M.beginPath(),M.moveTo(J,W),M.lineTo(J+(E()-.5)*5,W-4-E()*6),M.stroke(),E()>.9){const Q=["#F6E6A2","#FAF6EC","#9AB4D2","#E29E84"][Math.floor(E()*4)];M.fillStyle=Q,M.beginPath(),M.arc(J,W-5,1.8,0,Math.PI*2),M.fill()}}return $e(M,1024,1024,E,Y?.05:.07),Ke(o,1,1,!0)}const _=x(!1),m=x(!0),p=(()=>{const[Y,o]=Ze(256,128);o.fillStyle="#534F47",o.fillRect(0,0,256,128);for(let M=0;M<3;M++){let E=M%2*-18;for(;E<256;){const k=28+n()*26,z=36+(n()-.5)*6,J=M*42+3,W=110+Math.floor((n()-.5)*34);o.fillStyle=`rgb(${W}, ${W-4}, ${W-10})`,o.beginPath(),o.roundRect(E+2,J,k-4,z,6),o.fill(),o.strokeStyle="rgba(38, 34, 28, 0.55)",o.lineWidth=2,o.stroke(),E+=k}}return $e(o,256,128,n,.07),Ke(Y,4,1)})(),R=(()=>{const[Y,o]=Ze(256,128),M=["#9A4436","#E5D6BC","#4C5F6B","#C79B58","#E5D6BC","#7A8258","#9A4436"],E=256/16;for(let k=0;k<16;k++)o.fillStyle=M[k%M.length],o.fillRect(k*E,0,E+1,128);for(let k=0;k<128;k+=4)o.fillStyle=k%8===0?"rgba(255,248,236,0.18)":"rgba(42,28,18,0.16)",o.fillRect(0,k,256,2);return $e(o,256,128,n,.07),Ke(Y,1,1)})(),L=(()=>{const[Y,o]=Ze(256,256);o.fillStyle="#966A42",o.fillRect(0,0,256,256);for(let M=0;M<42;M++){o.strokeStyle=n()>.5?"rgba(54, 34, 16, 0.28)":"rgba(192, 148, 100, 0.22)",o.lineWidth=1.5;const E=n()*256;o.beginPath(),o.moveTo(0,E),o.quadraticCurveTo(128,E+(n()-.5)*10,256,E),o.stroke()}return $e(o,256,256,n,.08),Ke(Y,1,1)})(),w=(()=>{const[Y,o]=Ze(256,256);o.fillStyle="#5F422A",o.fillRect(0,0,256,256);for(let M=0;M<36;M++){o.strokeStyle="rgba(28, 16, 8, 0.32)",o.lineWidth=1.6;const E=n()*256;o.beginPath(),o.moveTo(0,E),o.lineTo(256,E+(n()-.5)*6),o.stroke()}return $e(o,256,256,n,.08),Ke(Y,1,1)})(),B=(()=>{const[Y,o]=Ze(256,256),M=8,E=256/M,k=["#A54A3A","#EFE3CE","#C98A54","#E5D3B3"];for(let z=0;z<M;z++)for(let J=0;J<M;J++)o.fillStyle=(J+z)%2===0?k[0]:k[(J+z*2)%2===0?1:3],(J*3+z)%5===0&&(o.fillStyle=k[2]),o.fillRect(J*E,z*E,E,E),o.strokeStyle="rgba(65, 36, 24, 0.28)",o.strokeRect(J*E,z*E,E,E);return $e(o,256,256,n,.07),Ke(Y,1,1)})(),U=(()=>{const[Y,o]=Ze(128,128);o.fillStyle="#F5EBDA",o.fillRect(0,0,128,128),o.fillStyle="rgba(168, 66, 52, 0.65)";for(let M=0;M<128;M+=16)o.fillRect(M,0,8,128),o.fillRect(0,M,128,8);return $e(o,128,128,n,.06),Ke(Y,1,1)})(),A=(()=>{const[Y,o]=Ze(128,256);o.fillStyle="#EAE4D8",o.fillRect(0,0,128,256);for(let M=0;M<48;M++){const E=n()*256,k=n()*110,z=10+n()*28;o.fillStyle=n()>.35?"rgba(54, 48, 42, 0.72)":"rgba(130, 114, 92, 0.45)",o.fillRect(k,E,z,2+n()*3)}return $e(o,128,256,n,.06),Ke(Y,1,2)})(),P=(()=>{const[Y,o]=Ze(256,256);o.fillStyle="#6A7D43",o.fillRect(0,0,256,256);const M=["#7E934E","#B4A54E","#566835","#93A259","#C8AC54"];for(let E=0;E<240;E++)o.fillStyle=M[Math.floor(n()*M.length)],o.beginPath(),o.ellipse(n()*256,n()*256,6+n()*10,4+n()*7,n()*Math.PI,0,Math.PI*2),o.fill();return $e(o,256,256,n,.08),Ke(Y,1,1)})(),S=(()=>{const[Y,o]=Ze(256,256);o.fillStyle="#CFD9DD",o.fillRect(0,0,256,256);const M=["#EBF2F6","#B7C6CE","#94A39B","#DCE6EB"];for(let E=0;E<200;E++)o.fillStyle=M[Math.floor(n()*M.length)],o.beginPath(),o.ellipse(n()*256,n()*256,7+n()*10,5+n()*7,n()*Math.PI,0,Math.PI*2),o.fill();return $e(o,256,256,n,.06),Ke(Y,1,1)})(),y=(()=>{const[Y,o]=Ze(256,256);o.fillStyle="#364A34",o.fillRect(0,0,256,256);const M=["#2B3D2A","#445C3E","#4F6946","#253524"];for(let E=0;E<240;E++)o.fillStyle=M[Math.floor(n()*M.length)],o.beginPath(),o.ellipse(n()*256,n()*256,5+n()*9,3+n()*5,n()*Math.PI,0,Math.PI*2),o.fill();return $e(o,256,256,n,.07),Ke(Y,1,1)})(),F=(()=>{const[Y,o]=Ze(256,256);o.fillStyle="#4B5E52",o.fillRect(0,0,256,256);const M=["#DCE6EC","#EFF5F8","#3B4F42","#BACAD2"];for(let E=0;E<240;E++)o.fillStyle=M[Math.floor(n()*M.length)],o.beginPath(),o.ellipse(n()*256,n()*256,6+n()*10,4+n()*6,n()*Math.PI,0,Math.PI*2),o.fill();return $e(o,256,256,n,.06),Ke(Y,1,1)})(),Z=(()=>{const[Y,o]=Ze(128,128);return o.fillStyle="#333438",o.fillRect(0,0,128,128),$e(o,128,128,n,.12),Ke(Y,1,1)})(),X=(()=>{const[Y,o]=Ze(256,256);o.fillStyle="#4B3E35",o.fillRect(0,0,256,256);for(let M=0;M<8;M++){const E=M*32;for(let k=0;k<8;k++){const z=k*32+M%2*16-16,J=(n()-.5)*18;o.fillStyle=`rgb(${78+J}, ${64+J*.8}, ${55+J*.7})`,o.fillRect(z,E,30,30),o.strokeStyle="rgba(26, 20, 16, 0.52)",o.strokeRect(z,E,30,30)}}return $e(o,256,256,n,.08),Ke(Y,2,2)})(),j=(()=>{const[Y,o]=Ze(256,256);return o.fillStyle="#E6EEF2",o.fillRect(0,0,256,256),$e(o,256,256,n,.06),Ke(Y,1,1)})(),te=(()=>{const[Y,o]=Ze(128,128);return o.fillStyle="#B89468",o.fillRect(0,0,128,128),o.fillStyle="#9C7A52",o.fillRect(0,58,128,12),o.strokeStyle="rgba(66, 46, 24, 0.48)",o.lineWidth=3,o.strokeRect(2,2,124,124),$e(o,128,128,n,.1),Ke(Y,1,1)})(),ne=(()=>{const[Y,o]=Ze(128,96);return o.fillStyle="#D9E4E8",o.fillRect(0,0,128,54),o.fillStyle="#849A5C",o.fillRect(0,54,128,42),o.fillStyle="#963C2E",o.fillRect(46,42,34,24),o.fillStyle="#4A3C32",o.beginPath(),o.moveTo(40,44),o.lineTo(63,26),o.lineTo(86,44),o.fill(),o.fillStyle="#F2E8D5",o.fillRect(58,50,8,8),$e(o,128,96,n,.08),Ke(Y,1,1,!0)})(),ce=(()=>{const[Y,o]=Ze(128,128),M=o.createRadialGradient(64,64,6,64,64,58);M.addColorStop(0,"rgba(28, 18, 10, 0.52)"),M.addColorStop(.6,"rgba(28, 18, 10, 0.24)"),M.addColorStop(1,"rgba(28, 18, 10, 0)"),o.fillStyle=M,o.fillRect(0,0,128,128);const E=new br(Y);return E.colorSpace=Kt,E})(),oe=(()=>{const[Y,o]=Ze(256,256);o.fillStyle="#8FA07F",o.fillRect(0,0,256,256),o.strokeStyle="#53432E",o.lineWidth=6,o.strokeRect(18,18,220,220),o.fillStyle="#D5B57B",o.fillRect(28,28,200,200),o.strokeStyle="#6E7F5E",o.lineWidth=4,o.strokeRect(36,36,184,184),o.strokeStyle="#4B3624",o.lineWidth=2.5,o.beginPath(),o.moveTo(128,198),o.quadraticCurveTo(116,140,128,72),o.stroke(),o.fillStyle="#5E784B";for(const[M,E,k]of[[104,154,-.6],[152,154,.6],[96,118,-.5],[160,118,.5]])o.save(),o.translate(M,E),o.rotate(k),o.beginPath(),o.ellipse(0,0,20,9,0,0,Math.PI*2),o.fill(),o.stroke(),o.restore();o.fillStyle="#B8543A";for(let M=0;M<6;M++){const E=M/6*Math.PI*2;o.beginPath(),o.arc(128+Math.cos(E)*16,86+Math.sin(E)*16,12,0,Math.PI*2),o.fill(),o.stroke()}return o.fillStyle="#E5B85B",o.beginPath(),o.arc(128,86,11,0,Math.PI*2),o.fill(),o.stroke(),o.fillStyle="#38312B",o.fillRect(4,52,30,10),o.fillRect(4,192,30,10),$e(o,256,256,n,.1),Ke(Y,1,1,!0)})(),be=(()=>{const[Y,o]=Ze(256,256);o.fillStyle="#B6844E",o.fillRect(0,0,256,256);for(let M=0;M<5;M++){const E=M*51;o.fillStyle=M%2===0?"rgba(138, 92, 46, 0.25)":"rgba(232, 188, 130, 0.18)",o.fillRect(0,E,256,51),o.strokeStyle="rgba(54, 34, 18, 0.55)",o.lineWidth=2,o.beginPath(),o.moveTo(0,E),o.lineTo(256,E),o.stroke();for(let k=0;k<6;k++){o.strokeStyle="rgba(66, 42, 20, 0.22)",o.lineWidth=1.2,o.beginPath();const z=E+8+k*7;o.moveTo(0,z),o.bezierCurveTo(85,z+(n()-.5)*8,170,z+(n()-.5)*8,256,z),o.stroke()}}for(const[M,E,k]of[[68,84,24],[185,166,18],[142,58,14]])o.strokeStyle="rgba(58, 36, 18, 0.34)",o.lineWidth=3,o.beginPath(),o.arc(M,E,k,0,Math.PI*2),o.stroke();for(let M=0;M<18;M++){o.strokeStyle="rgba(48, 28, 14, 0.38)",o.lineWidth=1.2;const E=20+n()*210,k=15+n()*220;o.beginPath(),o.moveTo(E,k),o.lineTo(E+(n()-.5)*28,k+(n()-.5)*14),o.stroke()}return $e(o,256,256,n,.11),Ke(Y,1,1)})(),Fe=(()=>{const[Y,o]=Ze(256,256);o.fillStyle="#332E2A",o.fillRect(0,0,256,256),o.strokeStyle="#534B44",o.lineWidth=5,o.strokeRect(14,14,228,228),o.strokeStyle="#201C19",o.lineWidth=3,o.strokeRect(22,22,212,212);for(let M=0;M<420;M++)o.fillStyle=n()>.5?"rgba(110, 96, 84, 0.16)":"rgba(16, 12, 10, 0.28)",o.fillRect(n()*256,n()*256,2+n()*4,2+n()*4);return o.strokeStyle="rgba(118, 106, 94, 0.42)",o.lineWidth=2.5,o.beginPath(),o.ellipse(128,128,56,36,0,0,Math.PI*2),o.stroke(),$e(o,256,256,n,.08),Ke(Y,1,1,!0)})(),ye=(()=>{const[Y,o]=Ze(256,160);o.fillStyle="#5B3A24",o.fillRect(0,0,256,160),o.strokeStyle="#2D1A0E",o.lineWidth=6,o.strokeRect(4,4,248,152),o.fillStyle="#D8C59E",o.fillRect(18,20,118,92),o.strokeStyle="rgba(92, 68, 42, 0.45)",o.lineWidth=2;for(let E=22;E<136;E+=6)o.beginPath(),o.moveTo(E,20),o.lineTo(E,112),o.stroke();for(let E=24;E<112;E+=6)o.beginPath(),o.moveTo(18,E),o.lineTo(136,E),o.stroke();const M=o.createLinearGradient(148,22,238,96);M.addColorStop(0,"#FFE394"),M.addColorStop(1,"#F2A83B"),o.fillStyle=M,o.fillRect(148,24,90,56),o.strokeStyle="#382212",o.lineWidth=3,o.strokeRect(148,24,90,56),o.strokeStyle="#4E2E14",o.lineWidth=1.5;for(let E=156;E<=230;E+=8)o.beginPath(),o.moveTo(E,48),o.lineTo(E,58),o.stroke();o.strokeStyle="#B83024",o.lineWidth=2.5,o.beginPath(),o.moveTo(192,26),o.lineTo(192,78),o.stroke();for(const E of[46,108,170,218])o.fillStyle="#C99A49",o.beginPath(),o.arc(E,134,11,0,Math.PI*2),o.fill(),o.strokeStyle="#3A2412",o.lineWidth=2,o.stroke();return $e(o,256,160,n,.06),Ke(Y,1,1,!0)})(),De=(()=>{const[Y,o]=Ze(256,160);o.fillStyle="#5C7485",o.fillRect(0,0,256,160),o.strokeStyle="rgba(32, 42, 50, 0.45)",o.lineWidth=2;for(const M of[40,80,120])o.beginPath(),o.moveTo(0,M),o.lineTo(256,M),o.stroke();return o.strokeStyle="#D5BC88",o.lineWidth=3,o.strokeRect(16,16,224,128),o.fillStyle="#2B2622",o.fillRect(42,0,16,135),o.fillRect(198,0,16,135),o.beginPath(),o.arc(128,48,12,0,Math.PI*2),o.fill(),$e(o,256,160,n,.1),Ke(Y,1,1,!0)})(),st=(()=>{const[Y,o]=Ze(256,160);o.fillStyle="#E6DAC4",o.fillRect(0,0,256,160);const M=[[14,10,"#C8B89E"],[28,6,"#8FA18B"],[38,12,"#DFD2BC"],[54,8,"#B8836E"],[66,28,"#E4D8C2"],[98,6,"#7E93A1"],[108,28,"#E4D8C2"],[140,8,"#B8836E"],[152,12,"#DFD2BC"],[168,6,"#8FA18B"],[178,10,"#C8B89E"],[194,48,"#E6DAC4"]];for(const[E,k,z]of M)o.fillStyle=z,o.fillRect(E,8,k,144);for(let E=10;E<150;E+=4)o.fillStyle=E%8===0?"rgba(84, 62, 42, 0.08)":"rgba(255, 250, 240, 0.14)",o.fillRect(10,E,236,1.5);o.fillStyle="#EFE6D5";for(let E=12;E<148;E+=6)o.fillRect(0,E,10,3),o.fillRect(246,E,10,3);return $e(o,256,160,n,.06),Ke(Y,1,1,!0)})(),de=(()=>{const[Y,o]=Ze(128,128);o.fillStyle="#9C4B3B",o.fillRect(0,0,128,128),o.strokeStyle="rgba(242, 224, 198, 0.45)",o.lineWidth=2;for(let M=8;M<128;M+=16)for(let E=0;E<128;E+=16)o.beginPath(),o.moveTo(E,M),o.lineTo(E+8,M+6),o.lineTo(E+16,M),o.stroke();return $e(o,128,128,n,.08),Ke(Y,2,2)})(),Se=(()=>{const[Y,o]=Ze(128,160);o.fillStyle="#5C3D24",o.fillRect(0,0,128,160),o.fillStyle="#F2E8D2",o.fillRect(14,14,100,132),o.strokeStyle="#9B8768",o.lineWidth=2,o.strokeRect(20,20,88,120),o.strokeStyle="#4B633C",o.lineWidth=2.5,o.beginPath(),o.moveTo(64,132),o.quadraticCurveTo(56,86,66,38),o.stroke(),o.fillStyle="#658050";for(const[M,E,k]of[[50,102,-.6],[76,94,.6],[48,72,-.5],[78,66,.5]])o.save(),o.translate(M,E),o.rotate(k),o.beginPath(),o.ellipse(0,0,12,5,0,0,Math.PI*2),o.fill(),o.restore();o.fillStyle="#C4503B";for(const[M,E]of[[66,38],[54,48],[76,50],[62,58]])o.beginPath(),o.arc(M,E,6,0,Math.PI*2),o.fill();return $e(o,128,160,n,.08),Ke(Y,1,1,!0)})(),ke=(()=>{const[Y,o]=Ze(256,256);o.fillStyle="#6E695E",o.fillRect(0,0,256,256);for(let M=0;M<8;M++){const E=M*32,k=M%2*20;for(let z=-1;z<7;z++){const J=z*42+k,W=110+Math.floor(n()*44);o.fillStyle=`rgb(${W}, ${W-4}, ${W-10})`,o.beginPath(),o.roundRect(J+2,E+2,38,28,6),o.fill(),o.strokeStyle="rgba(42, 36, 28, 0.55)",o.lineWidth=2,o.stroke(),n()>.65&&(o.fillStyle="rgba(92, 118, 62, 0.45)",o.beginPath(),o.arc(J+12+n()*18,E+24,6+n()*6,0,Math.PI*2),o.fill())}}return $e(o,256,256,n,.1),Ke(Y,2,1)})(),Ce=(()=>{const[Y,o]=Ze(64,64),M=o.createLinearGradient(0,0,0,64);M.addColorStop(0,"rgba(30, 18, 8, 0.42)"),M.addColorStop(.5,"rgba(30, 18, 8, 0.14)"),M.addColorStop(1,"rgba(30, 18, 8, 0)"),o.fillStyle=M,o.fillRect(0,0,64,64);const E=new br(Y);return E.colorSpace=Kt,E})(),Ae=(()=>{const[Y,o]=Ze(128,128),M=o.createRadialGradient(64,64,2,64,64,60);M.addColorStop(0,"rgba(255, 240, 195, 0.95)"),M.addColorStop(.35,"rgba(255, 192, 92, 0.45)"),M.addColorStop(1,"rgba(255, 160, 60, 0)"),o.fillStyle=M,o.fillRect(0,0,128,128);const E=new br(Y);return E.colorSpace=Kt,E})(),ze=(()=>{const[Y,o]=Ze(512,512),M=o.createLinearGradient(0,0,512,512);M.addColorStop(0,"#BC8954"),M.addColorStop(.5,"#A97442"),M.addColorStop(1,"#986536"),o.fillStyle=M,o.fillRect(0,0,512,512);const E=4,k=512/E;for(let z=0;z<E;z++){const J=z*k;o.fillStyle=z%2===0?"rgba(255, 224, 172, 0.14)":"rgba(62, 34, 14, 0.11)",o.fillRect(0,J,512,k),o.strokeStyle="rgba(48, 28, 14, 0.48)",o.lineWidth=2.2,o.beginPath(),o.moveTo(0,J+1);for(let W=32;W<=512;W+=32)o.lineTo(W,J+1+(n()-.5)*2.2);o.stroke(),o.strokeStyle="rgba(248, 218, 168, 0.34)",o.lineWidth=1.4,o.beginPath(),o.moveTo(0,J+4),o.lineTo(512,J+4),o.stroke()}for(let z=0;z<68;z++){const J=n()*512,W=n()>.38;o.strokeStyle=W?"rgba(54, 30, 14, 0.28)":"rgba(242, 206, 152, 0.24)",o.lineWidth=W?1.2+n()*1.4:1+n()*1.2,o.beginPath(),o.moveTo(0,J),o.bezierCurveTo(170,J+(n()-.5)*18,340,J+(n()-.5)*18,512,J+(n()-.5)*8),o.stroke()}for(let z=0;z<5;z++){const J=54+n()*404,W=44+n()*424,Q=14+n()*16,le=6+n()*6;for(let fe=3;fe>=1;fe--)o.strokeStyle=fe===1?"rgba(42, 22, 10, 0.58)":"rgba(66, 38, 18, 0.32)",o.lineWidth=1.5,o.beginPath(),o.ellipse(J,W,Q*(fe/3),le*(fe/3),(n()-.5)*.2,0,Math.PI*2),o.stroke()}return o.strokeStyle="rgba(48, 28, 14, 0.36)",o.lineWidth=6,o.strokeRect(3,3,506,506),$e(o,512,512,n,.09),Ke(Y,1,1)})(),q=(()=>{const[Y,o]=Ze(512,512),M=o.createLinearGradient(0,0,512,512);M.addColorStop(0,"#E8DAC1"),M.addColorStop(.55,"#DECBA9"),M.addColorStop(1,"#CEB58E"),o.fillStyle=M,o.fillRect(0,0,512,512);for(let E=0;E<60;E++){const k=n()*512;o.strokeStyle=n()>.45?"rgba(138, 96, 56, 0.16)":"rgba(255, 248, 236, 0.26)",o.lineWidth=1.5+n()*2.5,o.beginPath(),o.moveTo(0,k),o.quadraticCurveTo(256,k+(n()-.5)*10,512,k),o.stroke()}return o.strokeStyle="rgba(56, 36, 20, 0.38)",o.lineWidth=5,o.strokeRect(4,4,504,504),$e(o,512,512,n,.08),Ke(Y,1,1)})(),rt=(()=>{const[Y,o]=Ze(256,128);o.fillStyle="#C9954E",o.fillRect(0,0,256,128),o.fillStyle="#D7A862",o.fillRect(14,14,228,100),o.strokeStyle="#3C2414",o.lineWidth=3.5,o.strokeRect(6,6,244,116),o.strokeStyle="rgba(60, 36, 20, 0.65)",o.lineWidth=2,o.strokeRect(16,16,224,96);for(const[M,E]of[[30,30],[226,30],[30,98],[226,98]])o.fillStyle="#7A4B2E",o.beginPath(),o.arc(M,E,4.5,0,Math.PI*2),o.fill(),o.fillStyle="#F2E5C9",o.beginPath(),o.arc(M,E,2,0,Math.PI*2),o.fill();return $e(o,256,128,n,.08),Ke(Y,1,1,!0)})(),Mt=(()=>{const[Y,o]=Ze(256,128);o.fillStyle="#788E6D",o.fillRect(0,0,256,128),o.fillStyle="#E8DAC0",o.fillRect(16,16,224,96),o.strokeStyle="#332012",o.lineWidth=3.8,o.strokeRect(5,5,246,118),o.strokeStyle="#4B321E",o.lineWidth=2.2,o.strokeRect(16,16,224,96);for(const M of[-1,1]){const E=128+M*66;o.strokeStyle="#536D48",o.lineWidth=2.4,o.beginPath(),o.moveTo(E-M*26,68),o.quadraticCurveTo(E,48,E+M*24,66),o.stroke(),o.fillStyle="#6B885A";for(const[k,z,J]of[[-12,-6,-.5],[10,-8,.5],[0,8,.1]])o.save(),o.translate(E+k*M,64+z),o.rotate(J*M),o.beginPath(),o.ellipse(0,0,8,4,0,0,Math.PI*2),o.fill(),o.restore();o.fillStyle="#B84D38";for(let k=0;k<5;k++){const z=k/5*Math.PI*2;o.beginPath(),o.arc(E+Math.cos(z)*7,62+Math.sin(z)*7,4.5,0,Math.PI*2),o.fill()}o.fillStyle="#E6B655",o.beginPath(),o.arc(E,62,4.2,0,Math.PI*2),o.fill(),o.strokeStyle="#3B2414",o.lineWidth=1.2,o.stroke()}return $e(o,256,128,n,.08),Ke(Y,1,1,!0)})(),_t=(()=>{const[Y,o]=Ze(512,512),M=6,E=5,k=512/M,z=512/E,J=["#7C9068","#C89B58","#6B828C","#DFD1B4","#94A37A","#B57B4C"];for(let W=0;W<E;W++)for(let Q=0;Q<M;Q++){const le=Q*k,fe=W*z,Je=J[(W*3+Q*2+W%2)%J.length];o.fillStyle=Je,o.fillRect(le,fe,k+1,z+1);const V=o.createRadialGradient(le+k*.45,fe+z*.4,4,le+k*.5,fe+z*.5,k*.72);V.addColorStop(0,"rgba(255, 248, 232, 0.18)"),V.addColorStop(1,"rgba(48, 30, 16, 0.14)"),o.fillStyle=V,o.fillRect(le,fe,k,z);const Te=(W+Q*2)%4;if(Te===0){o.strokeStyle="rgba(248, 238, 218, 0.28)",o.lineWidth=2;for(let ie=le+10;ie<le+k-6;ie+=12)o.beginPath(),o.moveTo(ie,fe+6),o.lineTo(ie,fe+z-6),o.stroke()}else if(Te===1){o.fillStyle="rgba(252, 244, 224, 0.34)";for(let ie=fe+18;ie<fe+z-10;ie+=22)for(let v=le+16;v<le+k-10;v+=22)o.beginPath(),o.arc(v,ie,2.6,0,Math.PI*2),o.fill()}else Te===2&&(o.strokeStyle="rgba(54, 34, 18, 0.28)",o.lineWidth=1.6,o.beginPath(),o.moveTo(le+k/2,fe+18),o.lineTo(le+k-18,fe+z/2),o.lineTo(le+k/2,fe+z-18),o.lineTo(le+18,fe+z/2),o.closePath(),o.stroke());o.strokeStyle="rgba(52, 32, 18, 0.56)",o.lineWidth=2,o.strokeRect(le,fe,k,z),o.save(),o.setLineDash([5,5]),o.strokeStyle="rgba(246, 236, 212, 0.58)",o.lineWidth=1.6,o.strokeRect(le+5,fe+5,k-10,z-10),o.restore()}return o.strokeStyle="#566948",o.lineWidth=14,o.strokeRect(7,7,498,498),o.strokeStyle="#332012",o.lineWidth=4,o.strokeRect(2,2,508,508),$e(o,512,512,n,.09),Ke(Y,1,1,!0)})(),H=(()=>{const[Y,o]=Ze(512,512),M=6,E=5,k=512/M,z=512/E,J=["#B34E39","#EDE0C8","#78916A","#D69F52","#C56A48","#E2CEAA"];for(let W=0;W<E;W++)for(let Q=0;Q<M;Q++){const le=Q*k,fe=W*z,Je=(W*2+Q+(W%2===0?0:2))%J.length;o.fillStyle=J[Je],o.fillRect(le,fe,k+1,z+1);const V=o.createRadialGradient(le+k*.44,fe+z*.38,4,le+k*.5,fe+z*.5,k*.7);if(V.addColorStop(0,"rgba(255, 250, 236, 0.24)"),V.addColorStop(.75,"rgba(255, 240, 215, 0.0)"),V.addColorStop(1,"rgba(54, 28, 16, 0.22)"),o.fillStyle=V,o.fillRect(le,fe,k,z),Je===1||Je===5){const Te=le+k/2,ie=fe+z/2;o.fillStyle="#B34E39";for(let v=0;v<6;v++){const C=v/6*Math.PI*2;o.beginPath(),o.ellipse(Te+Math.cos(C)*11,ie+Math.sin(C)*11,6,3.6,C,0,Math.PI*2),o.fill()}o.fillStyle="#E0A84B",o.beginPath(),o.arc(Te,ie,5.5,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(58, 30, 16, 0.55)",o.lineWidth=1.2,o.stroke()}else if(Je===0||Je===2){const Te=le+k/2,ie=fe+z/2;o.strokeStyle="rgba(248, 236, 212, 0.55)",o.lineWidth=2,o.beginPath(),o.moveTo(Te,ie-16),o.lineTo(Te+16,ie),o.lineTo(Te,ie+16),o.lineTo(Te-16,ie),o.closePath(),o.stroke(),o.fillStyle="rgba(248, 236, 212, 0.65)",o.beginPath(),o.arc(Te,ie,3.2,0,Math.PI*2),o.fill()}o.strokeStyle="rgba(54, 28, 16, 0.62)",o.lineWidth=2.2,o.strokeRect(le,fe,k,z),o.save(),o.setLineDash([5,5]),o.strokeStyle="rgba(250, 240, 218, 0.65)",o.lineWidth=1.6,o.strokeRect(le+6,fe+6,k-12,z-12),o.restore()}return o.strokeStyle="#993E2D",o.lineWidth=16,o.strokeRect(8,8,496,496),o.strokeStyle="#331D11",o.lineWidth=4.5,o.strokeRect(2,2,508,508),$e(o,512,512,n,.09),Ke(Y,1,1,!0)})(),nn=(()=>{const[Y,o]=Ze(256,256),M=o.createRadialGradient(128,122,16,128,128,148);M.addColorStop(0,"#F7EFE0"),M.addColorStop(.72,"#EAE0CB"),M.addColorStop(1,"#D2C2A6"),o.fillStyle=M,o.fillRect(0,0,256,256),o.strokeStyle="rgba(130, 108, 82, 0.12)",o.lineWidth=1;for(let E=0;E<256;E+=6)o.beginPath(),o.moveTo(0,E),o.lineTo(256,E),o.stroke(),o.beginPath(),o.moveTo(E,0),o.lineTo(E,256),o.stroke();return o.strokeStyle="rgba(155, 76, 56, 0.42)",o.lineWidth=2.5,o.setLineDash([6,4]),o.strokeRect(18,18,220,220),o.setLineDash([]),o.strokeStyle="rgba(72, 50, 32, 0.22)",o.lineWidth=3,o.beginPath(),o.moveTo(64,124),o.quadraticCurveTo(128,138,192,122),o.stroke(),$e(o,256,256,n,.08),Ke(Y,1,1,!0)})(),vt=(()=>{const[Y,o]=Ze(512,512),M=o.createLinearGradient(0,0,0,360);M.addColorStop(0,"#E3D4B4"),M.addColorStop(.5,"#EADEC2"),M.addColorStop(1,"#DCCAA6"),o.fillStyle=M,o.fillRect(0,0,512,512);for(let E=0;E<512;E+=32)o.fillStyle=E/32%2===0?"rgba(196, 174, 136, 0.16)":"rgba(255, 248, 232, 0.12)",o.fillRect(E,0,14,350);for(let E=0;E<4;E++)for(let k=0;k<6;k++){const z=k*86+(E%2===0?28:70),J=E*82+44;if(!(J>325)){o.strokeStyle="rgba(104, 120, 86, 0.52)",o.lineWidth=1.8,o.beginPath(),o.moveTo(z,J+14),o.quadraticCurveTo(z-4,J,z+2,J-14),o.stroke(),o.fillStyle="rgba(116, 134, 96, 0.48)";for(const[W,Q,le]of[[-6,2,-.5],[6,-2,.5]])o.save(),o.translate(z+W,J+Q),o.rotate(le),o.beginPath(),o.ellipse(0,0,6,3,0,0,Math.PI*2),o.fill(),o.restore();o.fillStyle="rgba(184, 118, 62, 0.55)",o.beginPath(),o.arc(z+2,J-15,3.6,0,Math.PI*2),o.fill()}}return sr(o,512,512,"#CFC5AC","rgba(62, 44, 26, 0.32)","#8E6A45"),o.fillStyle="#7A5837",o.fillRect(0,0,512,12),o.fillStyle="rgba(42, 24, 12, 0.48)",o.fillRect(0,12,512,3),$e(o,512,512,n,.11),Ke(Y,1.4,1)})(),at=(()=>{const[Y,o]=Ze(512,256);o.clearRect(0,0,512,256);const M=44,E=26,k=424,z=204;o.strokeStyle="#DFD1B4",o.lineWidth=3;for(let Q=E+12;Q<=E+z-12;Q+=11){const le=(n()-.5)*6;o.beginPath(),o.moveTo(M+2,Q),o.lineTo(M-28+le,Q+(n()-.5)*5),o.stroke(),o.beginPath(),o.moveTo(M+k-2,Q),o.lineTo(M+k+28+le,Q+(n()-.5)*5),o.stroke()}o.strokeStyle="rgba(54, 34, 18, 0.45)",o.lineWidth=1.2;for(let Q=E+12;Q<=E+z-12;Q+=11)o.beginPath(),o.moveTo(M-2,Q+1.5),o.lineTo(M-24,Q+1.5),o.stroke(),o.beginPath(),o.moveTo(M+k+2,Q+1.5),o.lineTo(M+k+24,Q+1.5),o.stroke();o.save(),o.beginPath(),o.roundRect(M,E,k,z,28),o.clip();const J=[{w:34,col:"#A84E3B"},{w:18,col:"#E5D5B6"},{w:28,col:"#778D64"},{w:16,col:"#D29A4E"},{w:40,col:"#DFCEAE"},{w:26,col:"#677E86"},{w:18,col:"#A84E3B"},{w:64,col:"#E4D4B4"},{w:18,col:"#A84E3B"},{w:26,col:"#677E86"},{w:40,col:"#DFCEAE"},{w:16,col:"#D29A4E"},{w:28,col:"#778D64"},{w:18,col:"#E5D5B6"},{w:44,col:"#A84E3B"}];let W=M;for(const Q of J){o.fillStyle=Q.col,o.fillRect(W,E,Q.w+1,z),o.strokeStyle="rgba(48, 30, 16, 0.22)",o.lineWidth=1.5;for(let le=E+6;le<E+z;le+=9)o.beginPath(),o.moveTo(W,le),o.lineTo(W+Q.w,le+(n()-.5)*2.5),o.stroke();W+=Q.w}return $e(o,512,256,n,.08),o.restore(),o.strokeStyle="#3B2414",o.lineWidth=4,o.beginPath(),o.roundRect(M,E,k,z,28),o.stroke(),Ke(Y,1,1,!0)})(),Be=(()=>{const[Y,o]=Ze(512,512),M=o.createLinearGradient(0,0,0,340);M.addColorStop(0,"#DFCDA8"),M.addColorStop(.55,"#E7D8B7"),M.addColorStop(1,"#D5BF96"),o.fillStyle=M,o.fillRect(0,0,512,512);for(let E=0;E<28;E++){const k=n()*512,z=n()*320,J=26+n()*44;o.fillStyle=E%2===0?"rgba(190, 152, 98, 0.11)":"rgba(255, 248, 232, 0.11)",o.beginPath(),o.arc(k,z,J,0,Math.PI*2),o.fill()}for(const E of[6,254,502])o.fillStyle="rgba(138, 98, 58, 0.28)",o.fillRect(E,14,10,326),o.strokeStyle="rgba(54, 34, 18, 0.26)",o.lineWidth=1.4,o.beginPath(),o.moveTo(E,14),o.lineTo(E,340),o.moveTo(E+10,14),o.lineTo(E+10,340),o.stroke();return sr(o,512,512,"#C8A572","rgba(58, 36, 18, 0.36)","#7C5532"),o.fillStyle="#734E2E",o.fillRect(0,0,512,14),o.fillStyle="rgba(42, 24, 12, 0.52)",o.fillRect(0,14,512,3),$e(o,512,512,n,.11),Ke(Y,1.4,1)})(),Ct=(()=>{const[Y,o]=Ze(512,512),M=o.createLinearGradient(0,0,0,345);M.addColorStop(0,"#DFE0CE"),M.addColorStop(.5,"#E7E4D1"),M.addColorStop(1,"#D7D2BA"),o.fillStyle=M,o.fillRect(0,0,512,512);for(let E=0;E<512;E+=28)o.fillStyle=E/28%2===0?"rgba(136, 150, 120, 0.15)":"rgba(255, 250, 238, 0.14)",o.fillRect(E,12,12,336);for(let E=0;E<4;E++)for(let k=0;k<7;k++){const z=k*74+(E%2===0?22:58),J=E*76+48;J>320||(o.fillStyle="rgba(116, 134, 98, 0.42)",o.beginPath(),o.moveTo(z,J-6),o.lineTo(z+5,J),o.lineTo(z,J+6),o.lineTo(z-5,J),o.closePath(),o.fill(),o.fillStyle="rgba(176, 102, 62, 0.36)",o.beginPath(),o.arc(z,J,1.8,0,Math.PI*2),o.fill())}return sr(o,512,512,"#B6BE9F","rgba(48, 42, 28, 0.34)","#825D3B"),o.fillStyle="#755233",o.fillRect(0,0,512,13),o.fillStyle="rgba(42, 24, 12, 0.50)",o.fillRect(0,13,512,3),$e(o,512,512,n,.1),Ke(Y,1.3,1)})(),Ve=(()=>{const[Y,o]=Ze(512,256);o.clearRect(0,0,512,256);const M=38,E=22,k=436,z=212;o.strokeStyle="#D8C7A6",o.lineWidth=3;for(let Q=E+12;Q<=E+z-12;Q+=12){const le=(n()-.5)*5;o.beginPath(),o.moveTo(M+2,Q),o.lineTo(M-22+le,Q+(n()-.5)*4),o.stroke(),o.beginPath(),o.moveTo(M+k-2,Q),o.lineTo(M+k+22+le,Q+(n()-.5)*4),o.stroke()}o.save(),o.beginPath(),o.roundRect(M,E,k,z,24),o.clip();const J=[{w:38,col:"#697D5B"},{w:16,col:"#DFCEAC"},{w:22,col:"#A34A38"},{w:16,col:"#D29B4F"},{w:54,col:"#778A68"},{w:18,col:"#DFCEAC"},{w:34,col:"#5E726B"},{w:40,col:"#7A8C6B"},{w:34,col:"#5E726B"},{w:18,col:"#DFCEAC"},{w:54,col:"#778A68"},{w:16,col:"#D29B4F"},{w:22,col:"#A34A38"},{w:16,col:"#DFCEAC"},{w:42,col:"#697D5B"}];let W=M;for(const Q of J){o.fillStyle=Q.col,o.fillRect(W,E,Q.w+1,z),o.strokeStyle="rgba(46, 28, 14, 0.22)",o.lineWidth=1.5;for(let le=E+6;le<E+z;le+=9)o.beginPath(),o.moveTo(W,le),o.lineTo(W+Q.w,le+(n()-.5)*2.5),o.stroke();W+=Q.w}for(let Q=0;Q<40;Q++)o.fillStyle="rgba(228, 196, 140, 0.34)",o.beginPath(),o.arc(M+60+n()*(k-120),E+30+n()*(z-60),1.5+n()*2.2,0,Math.PI*2),o.fill();return $e(o,512,256,n,.08),o.restore(),o.strokeStyle="#382212",o.lineWidth=4,o.beginPath(),o.roundRect(M,E,k,z,24),o.stroke(),Ke(Y,1,1,!0)})(),D=(()=>{const[Y,o]=Ze(256,256);o.fillStyle="#EFE3C6",o.fillRect(0,0,256,256),o.strokeStyle="rgba(90, 118, 132, 0.18)",o.lineWidth=1;for(let M=24;M<256;M+=24)o.beginPath(),o.moveTo(M,12),o.lineTo(M,244),o.stroke(),o.beginPath(),o.moveTo(12,M),o.lineTo(244,M),o.stroke();return o.strokeStyle="#4B321C",o.lineWidth=4,o.strokeRect(10,10,236,236),o.strokeStyle="#3B2718",o.lineWidth=3.5,o.beginPath(),o.moveTo(46,74),o.lineTo(46,200),o.moveTo(46,140),o.lineTo(108,140),o.lineTo(108,200),o.moveTo(46,92),o.lineTo(96,92),o.moveTo(46,114),o.lineTo(96,114),o.stroke(),o.beginPath(),o.moveTo(146,126),o.lineTo(182,86),o.lineTo(218,126),o.strokeRect(156,126,52,66),o.stroke(),o.beginPath(),o.arc(182,152,10,0,Math.PI*2),o.stroke(),o.lineWidth=2,o.beginPath(),o.moveTo(36,42),o.lineTo(132,42),o.moveTo(36,54),o.lineTo(102,54),o.stroke(),o.fillStyle="#B54032",o.beginPath(),o.arc(128,24,9,0,Math.PI*2),o.fill(),o.strokeStyle="#3B1E14",o.lineWidth=2,o.stroke(),$e(o,256,256,n,.09),Ke(Y,1,1)})(),b=(Y,o,M=!1,E=!1)=>{const[k,z]=Ze(256,256);if(z.fillStyle=Y,z.fillRect(0,0,256,256),E){for(let Q=0;Q<10;Q++){const le=Q*22,fe=Q%2*(46*.5);for(let Je=-46;Je<302;Je+=46)z.fillStyle=n()>.5?"rgba(255,245,235,0.07)":"rgba(60,32,22,0.08)",z.fillRect(Je+fe+1,le+1,44,20),z.strokeStyle=o,z.lineWidth=1,z.strokeRect(Je+fe,le,46,22)}z.fillStyle="#8F8A80",z.fillRect(0,224,256,32)}else if(M){const W=28.444444444444443;for(let Q=0;Q<9;Q++)z.fillStyle=Q%2===0?"rgba(255,248,236,0.06)":"rgba(48,30,18,0.07)",z.fillRect(0,Q*W,256,W-2),z.fillStyle=o,z.fillRect(0,Q*W+W-2,256,2)}else for(let Q=0;Q<8;Q++)z.fillStyle=Q%2===0?"rgba(255,248,236,0.06)":"rgba(42,24,14,0.07)",z.fillRect(Q*32,0,30,256),z.fillStyle=o,z.fillRect(Q*32+32-2,0,2,256);return $e(z,256,256,n,.08),Ke(k,2,1)},ee=(Y,o)=>{const[M,E]=Ze(256,256);return E.fillStyle=Y,E.fillRect(0,0,256,256),E.fillStyle="rgba(255, 250, 240, 0.45)",E.fillRect(0,0,256,12),E.fillStyle="rgba(54, 42, 32, 0.22)",E.fillRect(0,12,256,3),E.fillStyle=o,E.fillRect(0,224,256,32),E.fillStyle="rgba(42, 36, 30, 0.28)",E.fillRect(0,222,256,3),$e(E,256,256,n,.1),Ke(M,2,1)},he={farm_1_courtyard:e,farm_2_hillside:b("#8A6343","rgba(44, 26, 14, 0.46)",!0),farm_3_stream:b("#6E2824","rgba(34, 10, 10, 0.50)",!1),house_1_villa:b("#E5D5B5","rgba(112, 92, 64, 0.34)",!0),house_2_bungalow:b("#8F9E84","rgba(48, 60, 42, 0.38)",!1),house_3_veranda:b("#E2BC64","rgba(110, 82, 32, 0.36)",!1),urban_1_hall:ee("#DFBA84","#8E887E"),urban_2_lshape:b("#C67F68","rgba(72, 38, 28, 0.28)",!1,!0),urban_3_corridor:ee("#8DA2B2","#7C7E80")},me=(Y,o,M,E,k,z)=>{const[J,W]=Ze(256,256);W.fillStyle=Y,W.fillRect(0,0,256,256);const Q=Math.floor(256*.68);if(o==="stripe"||o==="nordic_stripe"){const le=o==="stripe"?24:20;for(let fe=0;fe<256;fe+=le)W.fillStyle=M,W.fillRect(fe,0,le*.42,Q),W.fillStyle=E,W.fillRect(fe+le*.56,0,2,Q)}else if(o==="trellis"){W.strokeStyle=M,W.lineWidth=1.4;for(let le=-256;le<512;le+=32)W.beginPath(),W.moveTo(le,0),W.lineTo(le+Q,Q),W.stroke(),W.beginPath(),W.moveTo(le,0),W.lineTo(le-Q,Q),W.stroke();W.fillStyle=E;for(let le=16;le<Q;le+=32)for(let fe=16;fe<256;fe+=32)W.beginPath(),W.arc(fe,le,3.2,0,Math.PI*2),W.fill()}else if(o==="vine")for(let le=24;le<256;le+=48){W.strokeStyle=M,W.lineWidth=1.8,W.beginPath(),W.moveTo(le,0);for(let fe=0;fe<Q;fe+=16)W.lineTo(le+Math.sin(fe*.12)*7,fe);W.stroke(),W.fillStyle=E;for(let fe=14;fe<Q;fe+=26)W.beginPath(),W.ellipse(le+7,fe,5,2.5,.5,0,Math.PI*2),W.fill(),W.beginPath(),W.ellipse(le-7,fe+12,5,2.5,-.5,0,Math.PI*2),W.fill()}else for(let le=18;le<Q-8;le+=34)for(let fe=Math.floor(le/34)%2*18+16;fe<250;fe+=36)W.fillStyle=E,W.beginPath(),W.ellipse(fe-5,le+4,4.5,2.2,-.4,0,Math.PI*2),W.fill(),W.beginPath(),W.ellipse(fe+5,le+4,4.5,2.2,.4,0,Math.PI*2),W.fill(),W.fillStyle=M,W.beginPath(),W.arc(fe,le,o==="rose"?4.8:3.6,0,Math.PI*2),W.fill(),W.fillStyle="#F6E8C8",W.beginPath(),W.arc(fe,le,1.4,0,Math.PI*2),W.fill();return sr(W,256,256,k,"rgba(62, 46, 30, 0.24)",z),$e(W,256,256,n,.06),Ke(J,2,1)},ue={farm_1_courtyard:me("#F3E8D2","floral","#B85442","#6C8458","#E5D3B3","#B48858"),farm_2_hillside:me("#ECEAE0","stripe","rgba(130, 158, 178, 0.36)","rgba(194, 170, 128, 0.42)","#DCE2E4","#988062"),farm_3_stream:me("#E8ECD9","vine","#68825A","#88A274","#E6E2D2","#8B7454"),house_1_villa:me("#F6E6D4","meadow","#D6865A","#789264","#F4EFE4","#C8A67C"),house_2_bungalow:me("#E4ECF0","sprig","#5F7F96","#7F9872","#E2D0B4","#A8865C"),house_3_veranda:me("#F7EFC8","berry","#C45848","#6B8854","#F3ECD8","#B8925E"),urban_1_hall:me("#F4EBDC","trellis","rgba(176, 146, 102, 0.34)","#B88454","#EDE4D4","#A27C52"),urban_2_lshape:me("#F2E0DC","rose","#B86464","#728A62","#DCC8AC","#8C6240"),urban_3_corridor:me("#E5EAE6","nordic_stripe","rgba(128, 148, 138, 0.30)","rgba(162, 174, 166, 0.45)","#F5F2EA","#9E9484")};return{faluRed:e,wornPlaster:t,cleanPlaster:i,dustyFloor:r,allmogeCupboard:s,bookshelfTex:a,kitchenWallpaper:l,bedroomWallpaper:c,workshopWall:d,entryWallpaper:u,pineFloor:f,summerTerrain:_,winterTerrain:m,stoneFoundation:p,ragRug:R,woodFurniture:L,darkWood:w,quilt:B,curtainCheck:U,birchBark:A,birchFoliage:P,snowFoliage:S,spruceFoliage:y,snowSpruce:F,castIron:Z,roofShingle:X,snowRoof:j,cardboard:te,cottageArt:ne,contactShadow:ce,allmogePanel:oe,workbenchTop:be,castIronRelief:Fe,radioFront:ye,hallChestBlue:De,braidedRug:st,knittedThrow:de,botanicalPrint:Se,mossyStone:ke,aoStrip:Ce,glowHalo:Ae,storybookPine:ze,storybookBirch:q,storybookFolkDrawerT1:rt,storybookFolkDrawerT2:Mt,quiltT1Patchwork:_t,quiltT2Folk:H,pillowLinen:nn,bedroomWallT1:vt,ragRugT1:at,workshopWallT1:Be,hallWallT1:Ct,workshopMatT1:Ve,blueprintPinTex:D,baseFacades:he,baseWallpapers:ue}}class Bc{constructor(e,t,i,r,s,a=.52){We(this,"group",new Et);We(this,"mesh");We(this,"material");We(this,"shadowMesh");We(this,"shadowMat");We(this,"textures",new Map);We(this,"currentKey","");We(this,"frame",0);We(this,"accum",0);We(this,"flipX",!1);We(this,"playbackRate",1);We(this,"craftOnTop",!1);We(this,"seatSandwich",!1);We(this,"currentTint",new qe(16777215));for(const[u,f]of Object.entries(t)){const h=e.load(f.url);h.colorSpace=Kt,h.wrapS=ei,h.wrapT=ei,h.minFilter=En,h.magFilter=En,h.generateMipmaps=!1;const g=.5/(f.frames*256);h.repeat.set(1/f.frames-g*2,1),h.offset.set(g,0),this.textures.set(u,{tex:h,def:f})}const l=new Gn(r,r);l.translate(0,r*.43,0);const c=this.textures.get(i);this.currentKey=i,this.material=new Yt({map:c.tex,color:16777215,alphaTest:.35,transparent:!0,depthWrite:!0,side:wn}),this.material.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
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
          }`)},this.material.customProgramCacheKey=()=>"hd2d-upright-foot-depth",this.mesh=new mt(l,this.material),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.group.add(this.mesh);const d=new Gn(a*2,a*1.38);d.rotateX(-Math.PI/2),this.shadowMat=new Yt({map:s,transparent:!0,depthWrite:!1,opacity:.82,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.shadowMesh=new mt(d,this.shadowMat),this.shadowMesh.position.y=.014,this.group.add(this.shadowMesh)}setPlaybackRate(e){this.playbackRate=e}getAnim(){return this.currentKey}getFrame(){return this.frame}setAnim(e){if(this.currentKey===e)return;const t=this.textures.get(e);t&&(this.currentKey=e,this.frame=0,this.accum=0,this.material.map=t.tex,this.applyUV())}setCraftOnTop(e,t=15){this.craftOnTop===e&&(!e||this.mesh.renderOrder===t)||(this.craftOnTop=e,e?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!0,this.mesh.renderOrder=t):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setSeatSandwichMode(e,t=20){this.seatSandwich===e&&(!e||this.mesh.renderOrder===t)||(this.seatSandwich=e,e?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!1,this.mesh.renderOrder=t):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setDrawOnTop(e){this.setSeatSandwichMode(e)}getFlipX(){return this.flipX}setShadowVisible(e){this.shadowMesh.visible=e}setBodyVisible(e){this.mesh.visible=e}isBodyVisible(){return this.mesh.visible}setFlipX(e){this.flipX!==e&&(this.flipX=e,this.mesh.scale.x=e?-1:1)}setLighting(e,t,i){const r=Math.min(1,i*6);this.currentTint.lerp(e,r),this.material.color.copy(this.currentTint),this.shadowMat.opacity+=(t-this.shadowMat.opacity)*r}applyUV(){const e=this.textures.get(this.currentKey);if(!e)return;const t=e.def.frames,i=.5/(t*256);e.tex.repeat.set(1/t-i*2,1),e.tex.offset.set(this.frame/t+i,0)}update(e,t){const i=this.textures.get(this.currentKey);if(i){this.accum+=e*this.playbackRate;const r=1/i.def.fps;this.accum>=r&&(this.accum%=r,!(i.def.loop!==!1)&&this.frame>=i.def.frames-1?this.frame=i.def.frames-1:(this.frame=(this.frame+1)%i.def.frames,this.applyUV()))}this.mesh.quaternion.copy(t.quaternion)}}function uu(n,e){n.setCraftOnTop(e)}const Ux={craft_wood:{url:"./sprites/player-craft-wood-strip.webp",frames:4,fps:6.2},craft_electronics:{url:"./sprites/player-craft-electronics-strip.webp",frames:4,fps:5},craft_textile:{url:"./sprites/player-craft-textile-strip.webp",frames:4,fps:5.2},craft_items:{url:"./sprites/player-craft-items-strip.webp",frames:4,fps:5.4}},Fx={ring:"#f2b53c",ringLight:"#ffe29a",inner:"#3a2a1c",portraitUrl:"",crop:{x:86,y:6,w:84,h:84},size:1.55},zx={ring:"#6f9a8c",ringLight:"#b9d6cb",inner:"#22302c",portraitUrl:"",crop:{x:82,y:6,w:88,h:88},size:1.38},zi=256;class _f{constructor(e,t){We(this,"group",new Et);We(this,"mesh");We(this,"material");We(this,"canvas");We(this,"ctx");We(this,"texture");We(this,"portrait",null);We(this,"facingLeft",!1);We(this,"drawnFacingLeft",null);We(this,"style");this.canvas=document.createElement("canvas"),this.canvas.width=zi,this.canvas.height=zi,this.ctx=this.canvas.getContext("2d"),this.texture=new br(this.canvas),this.texture.colorSpace=Kt,this.texture.minFilter=En,this.texture.magFilter=En,this.texture.generateMipmaps=!1,this.draw(t),e.load(t.portraitUrl,i=>{const r=i.image;r&&(this.portrait=r,this.drawnFacingLeft=null,this.draw(t))}),this.material=new Yt({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:wn}),this.mesh=new mt(new Gn(t.size,t.size),this.material),this.mesh.renderOrder=60,this.mesh.frustumCulled=!1,this.group.add(this.mesh),this.group.visible=!1,this.style=t}setFacingLeft(e){this.facingLeft=e}placeAt(e,t,i){this.group.position.set(e,i+.12,t)}update(e){this.group.visible&&(this.drawnFacingLeft!==this.facingLeft&&this.draw(this.style),this.mesh.quaternion.copy(e.quaternion))}draw(e){const t=this.ctx,i=zi/2,r=92;t.clearRect(0,0,zi,zi),t.save(),t.shadowColor="rgba(0,0,0,0.55)",t.shadowBlur=18,t.shadowOffsetY=8,t.beginPath(),t.arc(i,i,r,0,Math.PI*2),t.fillStyle="#1b140e",t.fill(),t.restore(),t.beginPath(),t.arc(i,i,r,0,Math.PI*2),t.fillStyle="#1d1610",t.fill();const s=t.createLinearGradient(0,i-r,0,i+r);s.addColorStop(0,e.ringLight),s.addColorStop(.55,e.ring),s.addColorStop(1,e.ring),t.beginPath(),t.arc(i,i,r-6,0,Math.PI*2),t.fillStyle=s,t.fill();const a=r-20;if(t.save(),t.beginPath(),t.arc(i,i,a,0,Math.PI*2),t.clip(),t.fillStyle=e.inner,t.fillRect(0,0,zi,zi),this.portrait){const{x:d,y:u,w:f,h}=e.crop,g=a*2;t.imageSmoothingEnabled=!0,t.imageSmoothingQuality="high",this.facingLeft&&(t.translate(zi,0),t.scale(-1,1)),t.drawImage(this.portrait,d,u,f,h,i-a,i-a+4,g,g)}t.restore(),t.beginPath(),t.arc(i,i,a+1.5,0,Math.PI*2),t.lineWidth=3,t.strokeStyle="rgba(20,14,9,0.85)",t.stroke();const l=this.facingLeft?-1:1,c=i+l*(r-12);t.beginPath(),t.moveTo(c+l*9,i),t.lineTo(c-l*6,i-11),t.lineTo(c-l*6,i+11),t.closePath(),t.fillStyle="#fff6df",t.fill(),t.lineWidth=3,t.strokeStyle="#1d1610",t.stroke(),this.drawnFacingLeft=this.facingLeft,this.texture.needsUpdate=!0}}const Jn=[{key:"kitchen",label:"Kök & spis",icon:"🍳",maxTier:2,tierLabels:["Bas","T1 Enkel","T2 Elspis"],zone:"kitchen"},{key:"wash_sauna",label:"Tvätt & Bastu",icon:"🧖",maxTier:2,tierLabels:["Bas","T1 Balja","T2 Bastu"],zone:"yard"},{key:"barn_workshop",label:"Verkstad / Lada",icon:"🔨",maxTier:2,tierLabels:["Bas","T1 Bänk","T2 Smedja"],zone:"workshop"},{key:"crop_field",label:"Åker",icon:"🌾",maxTier:2,tierLabels:["Bas","T1 Spadvänd","T2 Plöjd"],zone:"yard"},{key:"cow_pasture",label:"Kohage",icon:"🐄",maxTier:2,tierLabels:["Bas","T1 Hage","T2 Ligghall"],zone:"yard"},{key:"horse_paddock",label:"Hästhage",icon:"🐴",maxTier:1,tierLabels:["Bas","T1 Vindskydd"],zone:"yard"},{key:"garden_greenhouse",label:"Trädgård / Växthus",icon:"🌱",maxTier:2,tierLabels:["Bas","T1 Lådor","T2 Växthus"],zone:"yard"},{key:"chicken_coop",label:"Hönsgård",icon:"🐔",maxTier:2,tierLabels:["Bas","T1 Bur","T2 Hönsgård"],zone:"yard"},{key:"well_water",label:"Brunn / Pump",icon:"💧",maxTier:2,tierLabels:["Bas","T1 Tunna","T2 Handpump"],zone:"yard"},{key:"root_cellar",label:"Jordkällare",icon:"🥔",maxTier:2,tierLabels:["Bas","T1 Torkställ","T2 Källare"],zone:"yard"},{key:"latrine",label:"Kompost",icon:"🌿",maxTier:2,tierLabels:["Bas","T1 Öppen binge","T2 Kompostbinge"],zone:"yard"},{key:"generator",label:"Elverk + kablar",icon:"⚡",maxTier:2,tierLabels:["Bas","T1 Elverk","T2 Kabelnät"],zone:"yard"},{key:"lookout",label:"Utkikspost",icon:"🔭",maxTier:2,tierLabels:["Bas","T1 Plattform","T2 Vakttorn"],zone:"yard"},{key:"fence_gate",label:"Staket & grind",icon:"🚧",maxTier:2,tierLabels:["Bas","T1 Pallar","T2 Trägrind"],zone:"yard"}],Nx=["kitchen","wash_sauna","barn_workshop","crop_field","cow_pasture","horse_paddock","chicken_coop","well_water","root_cellar","latrine","generator","fence_gate"],Oc=["kitchen","wash_sauna","garden_greenhouse","chicken_coop","well_water","root_cellar","latrine","generator","lookout","fence_gate"],Hc=["kitchen","wash_sauna","garden_greenhouse","well_water","generator","fence_gate"];function vf(n){const e=n.availableBuildings??Nx,t=new Set(e);return Jn.filter(i=>t.has(i.key))}const uc=[{role:"empty",label:"Tomt rum",shortLabel:"Tomt",icon:"📦"},{role:"quarters",label:"Sovrum",shortLabel:"Sovrum",icon:"🛏️"},{role:"infirmary",label:"Sjukstuga",shortLabel:"Sjukstuga",icon:"🩺"},{role:"radio",label:"Radiohörna",shortLabel:"Radio",icon:"📻"},{role:"workshop",label:"Verkstad",shortLabel:"Verkstad",icon:"🔨"},{role:"storage_freezer",label:"Förråd + Frys",shortLabel:"Frys",icon:"❄️"}];function Bx(n){return uc.find(e=>e.role===n)??uc[0]}function Bn(n=2){const e={};for(const t of Jn)e[t.key]=n>t.maxTier?t.maxTier:n;return e}const Xc={id:"farm_1_courtyard",name:"Kringbyggd gård",floorY:.28,wallHeight:2.85,yardBounds:{minX:-18.5,maxX:19.5,minZ:-13.5,maxZ:15},houseFootprints:[{minX:-8.2,maxX:5.2,minZ:-6.2,maxZ:.6},{minX:1.4,maxX:5.2,minZ:.4,maxZ:5.2}],wallColor:9383972,trimColor:15788248,roofColor:4931382,groundStyle:"meadow",rooms:[{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-8,maxX:-3.2,minZ:-6,maxZ:-2.4},floorStyle:"checkered",doorways:[{wall:"S",pos:-4.4,width:1.35},{wall:"E",pos:-4.2,width:1.2}]},{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-3.2,maxX:1.4,minZ:-6,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"W",pos:-4.2,width:1.2},{wall:"S",pos:-1,width:1.35},{wall:"E",pos:-4.2,width:1.2}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:1.4,maxX:5,minZ:-6,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"W",pos:-4.2,width:1.2},{wall:"S",pos:3.1,width:1.25}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-8,maxX:-3.6,minZ:-2.4,maxZ:.4},floorStyle:"tile",doorways:[{wall:"N",pos:-4.4,width:1.35},{wall:"E",pos:-1,width:1.2}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-3.6,maxX:1.4,minZ:-2.4,maxZ:.4},floorStyle:"wood",doorways:[{wall:"W",pos:-1,width:1.2},{wall:"N",pos:-1,width:1.35},{wall:"E",pos:-1,width:1.25},{wall:"S",pos:-1.1,width:1.5,isExterior:!0}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:1.4,maxX:5,minZ:-2.4,maxZ:.6},floorStyle:"wood",doorways:[{wall:"W",pos:-1,width:1.25},{wall:"N",pos:3.1,width:1.25},{wall:"S",pos:3.1,width:1.35}]},{id:"barn_wing",label:"Lada & Verkstad (L-flygel)",kind:"barn",defaultRole:"barn_workshop",zone:"workshop",bounds:{minX:1.4,maxX:5,minZ:.6,maxZ:5},floorStyle:"barn_plank",doorways:[{wall:"N",pos:3.1,width:1.35},{wall:"W",pos:2.8,width:1.6,isExterior:!0}]}],outdoor:{courtyardRect:{minX:-7.6,maxX:1.3,minZ:.6,maxZ:8.8},dirtLanes:[{minX:-2.4,maxX:1.2,minZ:8.5,maxZ:13.5}],cropField:{bounds:{minX:-15.6,maxX:-9.5,minZ:-8.6,maxZ:1.8},rows:7,rowAxis:"z"},cowPasture:{bounds:{minX:7.4,maxX:15.8,minZ:-10.5,maxZ:-4.2},shelterSide:"N"},horsePaddock:{bounds:{minX:7.4,maxX:15.8,minZ:-3.4,maxZ:2.4},shelterSide:"N"},chickenCoop:{x:12.2,z:5.4,rotY:-.2},sauna:{x:7.4,z:7,rotY:-.35},latrine:{x:4.4,z:8.6,rotY:0},rootCellar:{x:6.4,z:10.6,rotY:-.45,earthBanked:!0},well:{x:-1.8,z:6.2},generator:{x:-6.2,z:7.4},powerCables:[{id:"cable_kitchen",targetLabel:"Elverk → Kök",points:[{x:-5.4,z:6.6},{x:-5.4,z:1.2},{x:-7.8,z:1.2},{x:-7.8,z:-3.5}],wallPassThrough:{x:-7.8,z:.45}},{id:"cable_radio",targetLabel:"Elverk → Radiohörna",points:[{x:-5.4,z:6.6},{x:-3.8,z:4.2},{x:-1.1,z:4.2},{x:-1.1,z:.55},{x:1.5,z:-.8}],wallPassThrough:{x:-1.1,z:.45}},{id:"cable_freezer",targetLabel:"Elverk → Frys i Lada",points:[{x:-5.4,z:6.6},{x:-1.8,z:3.4},{x:1.35,z:3.4},{x:2.2,z:3.4}],wallPassThrough:{x:1.38,z:3.4}}],frontFence:{z:11.8,xMin:-13,xMax:13.8,gateX:-.6,gateWidth:3.6,leftReturnZ:2.5},trees:[{x:-14.8,z:-10.8,kind:"spruce",scale:1.15},{x:-9.5,z:-10.8,kind:"birch",scale:1.05},{x:-2,z:-10.5,kind:"spruce",scale:1.2},{x:4.5,z:-10.8,kind:"birch",scale:1},{x:16.4,z:-8.5,kind:"spruce",scale:1.15},{x:16.5,z:3.2,kind:"birch",scale:1.1},{x:14.5,z:9.5,kind:"spruce",scale:1.1},{x:-14.5,z:6.8,kind:"birch",scale:1.05},{x:-12.8,z:10.2,kind:"spruce",scale:1.1}]},spawns:{player:{x:-1.1,z:-1},erik:{x:-1.8,z:3.2},cat:{x:-4.8,z:-3.8},erikSpots:[{x:-1.8,z:3.2},{x:-3.8,z:3.6},{x:3,z:2.6},{x:-1.1,z:-1},{x:-5.4,z:-4},{x:3,z:-.8}]}},yf={id:"farm_2_hillside",name:"Sluttande småbruk",floorY:.42,wallHeight:2.85,yardBounds:{minX:-18.5,maxX:19.5,minZ:-13.5,maxZ:15.5},houseFootprints:[{minX:-6.8,maxX:3.2,minZ:-7.6,maxZ:-1.2},{minX:3,maxX:6.4,minZ:-8.2,maxZ:-1.6}],wallColor:9055266,trimColor:15919833,roofColor:4340277,groundStyle:"hillside",rooms:[{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-6.6,maxX:-2.6,minZ:-7.4,maxZ:-4.4},floorStyle:"wood",doorways:[{wall:"E",pos:-5.9,width:1.2},{wall:"S",pos:-4.6,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-2.6,maxX:3,minZ:-7.4,maxZ:-4.2},floorStyle:"checkered",doorways:[{wall:"W",pos:-5.9,width:1.2},{wall:"S",pos:-.4,width:1.35},{wall:"E",pos:-5.6,width:1.25}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-6.6,maxX:-3.2,minZ:-4.4,maxZ:-2.8},floorStyle:"tile",doorways:[{wall:"N",pos:-4.6,width:1.2},{wall:"E",pos:-3.6,width:1.1}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6.6,maxX:-2.6,minZ:-2.8,maxZ:-1.35},floorStyle:"wood",doorways:[{wall:"E",pos:-2.05,width:1.15}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-2.6,maxX:.4,minZ:-4.2,maxZ:-1.35},floorStyle:"wood",doorways:[{wall:"N",pos:-.4,width:1.35},{wall:"W",pos:-3.6,width:1.1},{wall:"W",pos:-2.05,width:1.15},{wall:"E",pos:-2.6,width:1.2},{wall:"S",pos:-.9,width:1.5,isExterior:!0}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:.4,maxX:3,minZ:-4.2,maxZ:-1.35},floorStyle:"wood",doorways:[{wall:"W",pos:-2.6,width:1.2},{wall:"E",pos:-2.8,width:1.2}]},{id:"barn_wing",label:"Lång lada & Verkstad",kind:"barn",defaultRole:"barn_workshop",zone:"workshop",bounds:{minX:3,maxX:6.2,minZ:-8,maxZ:-1.8},floorStyle:"barn_plank",doorways:[{wall:"W",pos:-5.6,width:1.25},{wall:"W",pos:-2.8,width:1.2},{wall:"S",pos:4.6,width:1.7,isExterior:!0}]}],outdoor:{courtyardRect:{minX:-4,maxX:8.5,minZ:-1.2,maxZ:3.8},dirtLanes:[{minX:4.2,maxX:8,minZ:3.5,maxZ:14}],cropField:{bounds:{minX:-6.8,maxX:3.4,minZ:4.6,maxZ:11.4},rows:8,rowAxis:"x"},stoneTerraces:[{x1:-12,z1:3.6,x2:3.8,z2:3.6,height:.65},{x1:3.8,z1:3.6,x2:3.8,z2:11.8,height:.55},{x1:-12,z1:-3.5,x2:-12,z2:3.6,height:.65}],cowPasture:{bounds:{minX:8.5,maxX:16,minZ:-10.8,maxZ:-5.4},shelterSide:"N"},horsePaddock:{bounds:{minX:8.5,maxX:16,minZ:-4.8,maxZ:-.2},shelterSide:"N"},chickenCoop:{x:-10.4,z:-2.2,rotY:.35},rootCellar:{x:-9.8,z:1.8,rotY:.45,earthBanked:!0},well:{x:-5.2,z:1.4},generator:{x:6.8,z:2.8},sauna:{x:9.8,z:2.2,rotY:-.4},latrine:{x:11.8,z:4.2,rotY:-.35},powerCables:[{id:"cable_kitchen_h2",targetLabel:"Elverk → Kök",points:[{x:6.8,z:2.8},{x:2.2,z:.4},{x:-.9,z:.4},{x:-.9,z:-5}],wallPassThrough:{x:-.9,z:-1.35}},{id:"cable_radio_h2",targetLabel:"Elverk → Radiohörna",points:[{x:6.8,z:2.8},{x:2.2,z:.4},{x:1.8,z:-1.35},{x:1.8,z:-2.6}],wallPassThrough:{x:1.8,z:-1.35}},{id:"cable_freezer_h2",targetLabel:"Elverk → Frys i Lada",points:[{x:6.8,z:2.8},{x:5.2,z:.4},{x:5.2,z:-2.4}],wallPassThrough:{x:5.2,z:-1.8}}],frontFence:{z:13.2,xMin:-11.5,xMax:14.2,gateX:6,gateWidth:3.6},trees:[{x:-13.5,z:-9.5,kind:"spruce",scale:1.2},{x:-9,z:-10.2,kind:"birch",scale:1.1},{x:-2,z:-10.8,kind:"spruce",scale:1.15},{x:5,z:-10.8,kind:"birch",scale:1.05},{x:14.5,z:2.4,kind:"birch",scale:1.15},{x:13.8,z:6,kind:"birch",scale:1.1},{x:15.6,z:8.8,kind:"spruce",scale:1.15},{x:-14.2,z:4.5,kind:"birch",scale:1.1},{x:-13,z:9.2,kind:"spruce",scale:1.15}]},spawns:{player:{x:-.9,z:-2.6},erik:{x:1.6,z:1.6},cat:{x:-.2,z:-5.4},erikSpots:[{x:1.6,z:1.6},{x:-3.2,z:1.4},{x:4.6,z:-3.8},{x:-.9,z:-2.6},{x:1.8,z:-2.8},{x:5.6,z:5}]}},bf={id:"farm_3_stream",name:"Gård vid vattendrag",floorY:.28,wallHeight:2.85,yardBounds:{minX:-13.2,maxX:19.5,minZ:-13.5,maxZ:15},houseFootprints:[{minX:-6.4,maxX:2.6,minZ:-6,maxZ:1.2},{minX:2.4,maxX:6.4,minZ:-6.8,maxZ:.6}],wallColor:9515046,trimColor:15787990,roofColor:4537655,groundStyle:"stream_meadow",rooms:[{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-6.2,maxX:-2,minZ:-5.8,maxZ:-2.6},floorStyle:"checkered",doorways:[{wall:"E",pos:-4.2,width:1.2},{wall:"S",pos:-3.2,width:1.2}]},{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-2,maxX:2.4,minZ:-5.8,maxZ:-2.6},floorStyle:"wood",doorways:[{wall:"W",pos:-4.2,width:1.2},{wall:"S",pos:.2,width:1.25},{wall:"E",pos:-4.2,width:1.25}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-6.2,maxX:-2.4,minZ:-2.6,maxZ:-.7},floorStyle:"tile",doorways:[{wall:"N",pos:-3.2,width:1.2},{wall:"E",pos:-1.65,width:1.1}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6.2,maxX:-2.4,minZ:-.7,maxZ:1},floorStyle:"wood",doorways:[{wall:"E",pos:.15,width:1.15}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-2.4,maxX:.4,minZ:-2.6,maxZ:1},floorStyle:"wood",doorways:[{wall:"N",pos:.2,width:1.25},{wall:"W",pos:-1.65,width:1.1},{wall:"W",pos:.15,width:1.15},{wall:"E",pos:-.9,width:1.2},{wall:"S",pos:-1,width:1.5,isExterior:!0}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:.4,maxX:2.4,minZ:-2.6,maxZ:1},floorStyle:"wood",doorways:[{wall:"W",pos:-.9,width:1.2},{wall:"E",pos:-.9,width:1.25}]},{id:"barn_wing",label:"Lada & Verkstad",kind:"barn",defaultRole:"barn_workshop",zone:"workshop",bounds:{minX:2.4,maxX:6.2,minZ:-6.6,maxZ:.4},floorStyle:"barn_plank",doorways:[{wall:"W",pos:-4.2,width:1.25},{wall:"W",pos:-.9,width:1.25},{wall:"S",pos:4.3,width:1.8,isExterior:!0}]}],outdoor:{courtyardRect:{minX:-5.5,maxX:9.2,minZ:1.2,maxZ:8.8},dirtLanes:[{minX:-3.2,maxX:1.5,minZ:8.5,maxZ:13.5}],streamCreek:{xMin:-17.5,xMax:-12.6,zMin:-14,zMax:15,deckPos:{x:-10.5,z:3.6}},cropField:{bounds:{minX:-12,maxX:-7.6,minZ:-9.8,maxZ:-1.6},rows:6,irrigated:!0,rowAxis:"z"},cowPasture:{bounds:{minX:8,maxX:16,minZ:-11,maxZ:-5},shelterSide:"N"},horsePaddock:{bounds:{minX:8,maxX:16,minZ:-4.4,maxZ:.8},shelterSide:"N"},chickenCoop:{x:8.2,z:2.4,rotY:-.25},sauna:{x:10.6,z:4.8,rotY:-.4},latrine:{x:11.4,z:7.4,rotY:-.3},generator:{x:7.6,z:5.8},well:{x:1.4,z:5.6},rootCellar:{x:4.6,z:8.2,rotY:-.35,earthBanked:!0},powerCables:[{id:"cable_kitchen_f3",targetLabel:"Elverk → Kök",points:[{x:7.6,z:5.8},{x:3.2,z:2.8},{x:-1,z:2.8},{x:-1,z:1},{x:-3.2,z:-3.6}],wallPassThrough:{x:-1,z:1.05}},{id:"cable_radio_f3",targetLabel:"Elverk → Radiohörna",points:[{x:7.6,z:5.8},{x:3.2,z:2.8},{x:1.4,z:1},{x:1.4,z:-.8}],wallPassThrough:{x:1.4,z:1.05}},{id:"cable_freezer_f3",targetLabel:"Elverk → Frys i Lada",points:[{x:7.6,z:5.8},{x:5.4,z:2.4},{x:5.4,z:-.6}],wallPassThrough:{x:5.4,z:.45}}],frontFence:{z:11.8,xMin:-10.8,xMax:14,gateX:-1,gateWidth:3.6},trees:[{x:-11,z:-11.4,kind:"birch",scale:1.1},{x:-4.5,z:-10.8,kind:"spruce",scale:1.2},{x:2.5,z:-11.2,kind:"birch",scale:1.05},{x:16.5,z:-8,kind:"spruce",scale:1.15},{x:15.8,z:3.2,kind:"birch",scale:1.1},{x:14.8,z:8.8,kind:"spruce",scale:1.15},{x:-10.8,z:8.4,kind:"birch",scale:1.05}]},spawns:{player:{x:-1,z:-.8},erik:{x:.5,z:3.4},cat:{x:-3.6,z:-4},erikSpots:[{x:.5,z:3.4},{x:-7.8,z:3.6},{x:4.3,z:-2.2},{x:-1,z:-.8},{x:1.4,z:-.8},{x:3.2,z:5.6}]}},Sf={id:"house_1_villa",name:"Fristående villa",floorY:.24,wallHeight:2.75,yardBounds:{minX:-14.2,maxX:17.2,minZ:-10.6,maxZ:12.6},wallColor:14271639,trimColor:16183780,roofColor:7551527,groundStyle:"suburban_lawn",availableBuildings:Oc,houseFootprints:[{minX:-10.5,maxX:1.8,minZ:-6.2,maxZ:3.4}],rooms:[{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-10.5,maxX:-6.2,minZ:-6.2,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"S",pos:-7,width:1.15}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6.2,maxX:-2.4,minZ:-6.2,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"S",pos:-4.3,width:1.15}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-2.4,maxX:1.8,minZ:-6.2,maxZ:-2.4},floorStyle:"checkered",doorways:[{wall:"S",pos:-.3,width:1.2},{wall:"E",pos:-4.3,width:1.25,isExterior:!0}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-10.5,maxX:-8,minZ:-2.4,maxZ:-.2},floorStyle:"tile",doorways:[{wall:"E",pos:-1.3,width:1.1}]},{id:"hallway",label:"Centralhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-8,maxX:1.8,minZ:-2.4,maxZ:-.2},floorStyle:"wood",doorways:[{wall:"W",pos:-1.3,width:1.1},{wall:"N",pos:-7,width:1.15},{wall:"N",pos:-4.3,width:1.15},{wall:"N",pos:-.3,width:1.2},{wall:"S",pos:-7.4,width:1.05},{wall:"S",pos:-5.8,width:1.2},{wall:"S",pos:-3.15,width:1.15},{wall:"S",pos:.15,width:1.15}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:-10.5,maxX:-6.8,minZ:-.2,maxZ:3.4},floorStyle:"wood",doorways:[{wall:"N",pos:-7.4,width:1.05},{wall:"E",pos:1.4,width:1.1}]},{id:"entry",label:"Entré (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-6.8,maxX:-4.8,minZ:-.2,maxZ:3.4},floorStyle:"tile",doorways:[{wall:"N",pos:-5.8,width:1.2},{wall:"W",pos:1.4,width:1.1},{wall:"S",pos:-5.8,width:1.35,isExterior:!0}]},{id:"flex_4",label:"Flexrum 4",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-4.8,maxX:-1.5,minZ:-.2,maxZ:3.4},floorStyle:"wood",doorways:[{wall:"N",pos:-3.15,width:1.15}]},{id:"flex_5",label:"Flexrum 5",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:-1.5,maxX:1.8,minZ:-.2,maxZ:3.4},floorStyle:"wood",doorways:[{wall:"N",pos:.15,width:1.15}]}],outdoor:{porch:{minX:-7,maxX:-4.6,minZ:3.4,maxZ:4.7},dirtLanes:[{minX:-6.5,maxX:-5.1,minZ:4.7,maxZ:8.4},{minX:1.9,maxX:3.8,minZ:-5.2,maxZ:6.8}],well:{x:9.8,z:-5.2},gardenGreenhouse:{bounds:{minX:4.6,maxX:12.6,minZ:-3.2,maxZ:-.4}},chickenCoop:{x:9.4,z:2.2},rootCellar:{x:5.4,z:5.2},latrine:{x:11.8,z:5.2},generator:{x:5.4,z:8.2},lookout:{x:12,z:8.2,rotY:-.25},powerCables:[],frontFence:{z:10.4,xMin:-12.4,xMax:14.8,gateX:-2.2,gateWidth:3.4},trees:[{x:-11.8,z:-7.8,kind:"birch",scale:1.1},{x:-5.2,z:-8.2,kind:"spruce",scale:1.05},{x:2.2,z:-8,kind:"birch",scale:1},{x:11.8,z:-6.8,kind:"birch",scale:1.12},{x:12.2,z:.8,kind:"spruce",scale:1.1},{x:-12,z:4.8,kind:"birch",scale:1}]},spawns:{player:{x:-5.8,z:-1.3},erik:{x:3.4,z:-3.2},cat:{x:-.4,z:-4.2},erikSpots:[{x:3.4,z:-3.2},{x:-5.8,z:-1.3},{x:6.8,z:-3.4},{x:-3.1,z:1.4},{x:.2,z:1.6},{x:-5.8,z:5.8}]}},Mf={id:"house_2_bungalow",name:"L-formad bungalow",floorY:.24,wallHeight:2.75,yardBounds:{minX:-14.2,maxX:16.4,minZ:-10.6,maxZ:12.4},wallColor:10135185,trimColor:16052195,roofColor:4407613,groundStyle:"suburban_lawn",availableBuildings:Oc,houseFootprints:[{minX:-10.8,maxX:8.8,minZ:-6.8,maxZ:-3.2},{minX:-10.8,maxX:-1.2,minZ:-3.2,maxZ:-.6},{minX:-10.8,maxX:-3.6,minZ:-.6,maxZ:5.2}],rooms:[{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-10.8,maxX:-6,minZ:-6.8,maxZ:-3.2},floorStyle:"wood",doorways:[{wall:"E",pos:-5,width:1.15}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6,maxX:-1.2,minZ:-6.8,maxZ:-3.2},floorStyle:"wood",doorways:[{wall:"W",pos:-5,width:1.15},{wall:"E",pos:-5,width:1.15},{wall:"S",pos:-3.6,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-1.2,maxX:3.8,minZ:-6.8,maxZ:-3.2},floorStyle:"checkered",doorways:[{wall:"W",pos:-5,width:1.15},{wall:"E",pos:-5,width:1.15}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:3.8,maxX:8.8,minZ:-6.8,maxZ:-3.2},floorStyle:"wood",doorways:[{wall:"W",pos:-5,width:1.15}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-10.8,maxX:-6,minZ:-3.2,maxZ:-.6},floorStyle:"tile",doorways:[{wall:"E",pos:-1.9,width:1.15}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-6,maxX:-1.2,minZ:-3.2,maxZ:-.6},floorStyle:"wood",doorways:[{wall:"N",pos:-3.6,width:1.2},{wall:"W",pos:-1.9,width:1.15},{wall:"S",pos:-4.7,width:1.15},{wall:"E",pos:-1.9,width:1.35,isExterior:!0}]},{id:"side_hall",label:"Sidogång (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-5.8,maxX:-3.6,minZ:-.6,maxZ:5.2},floorStyle:"wood",doorways:[{wall:"N",pos:-4.7,width:1.15},{wall:"W",pos:.85,width:1.1},{wall:"W",pos:3.75,width:1.1}]},{id:"flex_4",label:"Flexrum 4",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-10.8,maxX:-5.8,minZ:-.6,maxZ:2.3},floorStyle:"wood",doorways:[{wall:"E",pos:.85,width:1.1}]},{id:"flex_5",label:"Flexrum 5",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:-10.8,maxX:-5.8,minZ:2.3,maxZ:5.2},floorStyle:"wood",doorways:[{wall:"E",pos:3.75,width:1.1}]}],outdoor:{courtyardRect:{minX:-3.3,maxX:13,minZ:-2.9,maxZ:9.6},generator:{x:4.3,z:-1.4},gardenGreenhouse:{bounds:{minX:-2.4,maxX:2.6,minZ:.6,maxZ:3.2}},chickenCoop:{x:9.6,z:1.8},well:{x:-1.2,z:6.8},rootCellar:{x:4,z:6.8},latrine:{x:8.8,z:6.8},lookout:{x:12,z:6.8,rotY:-.3},powerCables:[{id:"cable_kitchen_h2",targetLabel:"Elverk → Kök (Elspis)",points:[{x:4.3,z:-1.4},{x:2.5,z:-1.4},{x:2.5,z:-3.9}],wallPassThrough:{x:2.5,z:-3.2}},{id:"cable_radio_h2",targetLabel:"Elverk → Radiohörna",points:[{x:4.3,z:-1.4},{x:6.3,z:-1.4},{x:6.3,z:-3.9}],wallPassThrough:{x:6.3,z:-3.2}},{id:"cable_freezer_h2",targetLabel:"Elverk → Frys i Förråd",points:[{x:4.3,z:-1.4},{x:4.3,z:3.1},{x:-6.4,z:3.1},{x:-6.4,z:1.6}],wallPassThrough:{x:-3.6,z:3.1}}],frontFence:{z:9.8,xMin:-3.6,xMax:13.8,gateX:3.4,gateWidth:3.4},trees:[{x:-11.8,z:-8,kind:"spruce",scale:1.15},{x:-4.2,z:-8.4,kind:"birch",scale:1.05},{x:4.6,z:-8.2,kind:"spruce",scale:1.1},{x:10.8,z:-5.4,kind:"birch",scale:1.05},{x:-12,z:1.2,kind:"birch",scale:1.1},{x:-11.6,z:6.6,kind:"spruce",scale:1.05}]},spawns:{player:{x:-3.6,z:-1.9},erik:{x:.2,z:-.2},cat:{x:1.2,z:-4.8},erikSpots:[{x:.2,z:-.2},{x:-3.6,z:-1.9},{x:3.2,z:3.5},{x:6.2,z:-4.8},{x:-8,z:3.8},{x:-1.4,z:6.1}]}},wf={id:"house_3_veranda",name:"Bred verandasstuga",floorY:.24,wallHeight:2.75,yardBounds:{minX:-14.8,maxX:18.8,minZ:-12.6,maxZ:16.4},wallColor:14464092,trimColor:16249575,roofColor:6044712,groundStyle:"suburban_lawn",availableBuildings:Oc,houseFootprints:[{minX:-6.8,maxX:10.2,minZ:-1.2,maxZ:5.8}],rooms:[{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-6.8,maxX:-1.4,minZ:-1.2,maxZ:2.2},floorStyle:"checkered",doorways:[{wall:"N",pos:-4.1,width:1.25,isExterior:!0},{wall:"S",pos:-2.2,width:1.15},{wall:"E",pos:.5,width:1.15}]},{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:-1.4,maxX:4.4,minZ:-1.2,maxZ:2.2},floorStyle:"wood",doorways:[{wall:"W",pos:.5,width:1.15},{wall:"E",pos:.5,width:1.15},{wall:"S",pos:-.3,width:1.15}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:4.4,maxX:10.2,minZ:-1.2,maxZ:2.2},floorStyle:"wood",doorways:[{wall:"W",pos:.5,width:1.15},{wall:"S",pos:5.6,width:1.15}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-6.8,maxX:-3.2,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"E",pos:4,width:1.1}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-3.2,maxX:.4,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.1},{wall:"N",pos:-2.2,width:1.15},{wall:"N",pos:-.3,width:1.15},{wall:"E",pos:4,width:1.1},{wall:"S",pos:-1.4,width:1.35,isExterior:!0}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:.4,maxX:3.6,minZ:2.2,maxZ:5.8},floorStyle:"tile",doorways:[{wall:"W",pos:4,width:1.1},{wall:"E",pos:4,width:1.1}]},{id:"flex_4",label:"Flexrum 4",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:3.6,maxX:6.9,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.1},{wall:"N",pos:5.6,width:1.15},{wall:"E",pos:4,width:1.1}]},{id:"flex_5",label:"Flexrum 5",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:6.9,maxX:10.2,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.1}]}],outdoor:{porch:{minX:-4.2,maxX:1.6,minZ:5.8,maxZ:7.1},dirtLanes:[{minX:-2.4,maxX:-.4,minZ:7.1,maxZ:14.6},{minX:-7.8,maxX:-3.6,minZ:-2.6,maxZ:-1.3}],well:{x:-7.6,z:10.4},gardenGreenhouse:{bounds:{minX:3,maxX:8.8,minZ:8.8,maxZ:12.2}},chickenCoop:{x:14.2,z:4.4},rootCellar:{x:14.6,z:-3.6},latrine:{x:14,z:.4},lookout:{x:14.4,z:8.6,rotY:.25},generator:{x:-9.6,z:2},powerCables:[{id:"cable_kitchen_radio_h3",targetLabel:"Elverk → Kök & Radio",points:[{x:-9.2,z:2},{x:-7.5,z:2},{x:-7.5,z:1},{x:-3.8,z:1},{x:1.6,z:1}],wallPassThrough:{x:-6.8,z:1}},{id:"cable_freezer_h3",targetLabel:"Elverk → Frys i Förråd",points:[{x:-9.2,z:2},{x:-7.5,z:2},{x:-7.5,z:4.8},{x:-4.8,z:4.8}],wallPassThrough:{x:-6.8,z:4.8}}],frontFence:{z:14.6,xMin:-12,xMax:10.4,gateX:-1.4,gateWidth:3.4,leftReturnZ:-2.2},trees:[{x:-13.2,z:-12.8,kind:"spruce",scale:1.15},{x:-4.2,z:-13.6,kind:"birch",scale:1.1},{x:5.2,z:-13.4,kind:"spruce",scale:1.12},{x:13.8,z:-11.2,kind:"birch",scale:1.08},{x:17.4,z:-8.6,kind:"birch",scale:1.05},{x:-11.6,z:6.2,kind:"spruce",scale:1}]},spawns:{player:{x:-1.4,z:4},erik:{x:-4.1,z:-2.4},cat:{x:1.4,z:.5},erikSpots:[{x:-4.1,z:-2.4},{x:-1.4,z:4},{x:1.4,z:.5},{x:-8.2,z:-5.2},{x:5.2,z:4},{x:-1.4,z:7.4}]}},Ef={id:"urban_1_hall",name:"Stadshus (Entréhall)",floorY:.22,wallHeight:2.75,yardBounds:{minX:-13.2,maxX:13.8,minZ:-12.2,maxZ:10.8},wallColor:14333568,trimColor:16249317,roofColor:8012846,groundStyle:"urban_cobble",availableBuildings:Hc,houseFootprints:[{minX:-9.6,maxX:-3.2,minZ:-6.6,maxZ:5.4},{minX:-3.2,maxX:9.2,minZ:-4.2,maxZ:5.4}],rooms:[{id:"flex_1",label:"Flexrum 1 (Sjukvrå)",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-9.6,maxX:-3.2,minZ:-6.6,maxZ:-.6},floorStyle:"wood",doorways:[{wall:"E",pos:-1.6,width:1.2}]},{id:"flex_2",label:"Flexrum 2 (Verkstad)",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:-9.6,maxX:-3.2,minZ:-.6,maxZ:5.4},floorStyle:"wood",doorways:[{wall:"E",pos:2.4,width:1.2}]},{id:"flex_3",label:"Flexrum 3 (Radio)",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:-3.2,maxX:3,minZ:-4.2,maxZ:.4},floorStyle:"wood",doorways:[{wall:"W",pos:-1.6,width:1.2},{wall:"N",pos:-.6,width:1.25,isExterior:!0},{wall:"E",pos:-1.2,width:1.2},{wall:"S",pos:-.1,width:1.25}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-3.2,maxX:3,minZ:.4,maxZ:5.4},floorStyle:"wood",doorways:[{wall:"N",pos:-.1,width:1.25},{wall:"W",pos:2.4,width:1.2},{wall:"E",pos:1.7,width:1.15},{wall:"E",pos:4.1,width:1.15},{wall:"S",pos:-.1,width:1.4,isExterior:!0}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:3,maxX:9.2,minZ:-4.2,maxZ:.4},floorStyle:"checkered",doorways:[{wall:"W",pos:-1.2,width:1.2}]},{id:"washroom",label:"Badrum (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:3,maxX:9.2,minZ:.4,maxZ:2.9},floorStyle:"tile",doorways:[{wall:"W",pos:1.7,width:1.15}]},{id:"flex_4",label:"Flexrum 4 (Förråd)",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:3,maxX:9.2,minZ:2.9,maxZ:5.4},floorStyle:"wood",doorways:[{wall:"W",pos:4.1,width:1.15}]}],outdoor:{urbanPatio:{minX:-3,maxX:11.6,minZ:-10.6,maxZ:-4.3},gardenGreenhouse:{bounds:{minX:-2,maxX:2.4,minZ:-9.8,maxZ:-7.6}},well:{x:4.8,z:-8.2},generator:{x:9.6,z:-8.2},powerCables:[{id:"cable_kitchen_u1",targetLabel:"Elverk → Kök",points:[{x:9.6,z:-8.2},{x:6.6,z:-8.2},{x:6.6,z:-2.5}],wallPassThrough:{x:6.6,z:-4.2}},{id:"cable_radio_u1",targetLabel:"Elverk → Radiohörna",points:[{x:9.6,z:-8.2},{x:1.6,z:-8.2},{x:1.6,z:-2.5}],wallPassThrough:{x:1.6,z:-4.2}}],frontFence:{z:8.8,xMin:-11.4,xMax:11.6,gateX:-.1,gateWidth:3.2},trees:[]},spawns:{player:{x:-.1,z:2.8},erik:{x:1.2,z:-5.5},cat:{x:5.4,z:-1.8},erikSpots:[{x:1.2,z:-5.5},{x:-.1,z:2.8},{x:.2,z:-1.8},{x:5.4,z:-1.8},{x:-6.2,z:2.4},{x:-.1,z:6.3}]}},Tf={id:"urban_2_lshape",name:"Stadshus (L-form)",floorY:.22,wallHeight:2.75,yardBounds:{minX:-13.6,maxX:15.4,minZ:-9.6,maxZ:10.8},wallColor:13208436,trimColor:16183268,roofColor:4933186,groundStyle:"urban_cobble",availableBuildings:Hc,houseFootprints:[{minX:-10.4,maxX:5.2,minZ:-6.4,maxZ:-1.4},{minX:-5.4,maxX:5.2,minZ:-1.4,maxZ:6.2}],rooms:[{id:"flex_1",label:"Flexrum 1 (Sjukvrå)",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-10.4,maxX:-5.4,minZ:-6.4,maxZ:-1.4},floorStyle:"wood",doorways:[{wall:"E",pos:-3.8,width:1.2}]},{id:"flex_2",label:"Flexrum 2 (Radio)",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:-5.4,maxX:0,minZ:-6.4,maxZ:-1.4},floorStyle:"wood",doorways:[{wall:"W",pos:-3.8,width:1.2},{wall:"E",pos:-3.8,width:1.2},{wall:"S",pos:-2.7,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:0,maxX:5.2,minZ:-6.4,maxZ:-1.4},floorStyle:"checkered",doorways:[{wall:"W",pos:-3.8,width:1.2},{wall:"E",pos:-4.2,width:1.25,isExterior:!0}]},{id:"hallway",label:"L-Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-5.4,maxX:0,minZ:-1.4,maxZ:1.8},floorStyle:"wood",doorways:[{wall:"W",pos:.2,width:1.35,isExterior:!0},{wall:"N",pos:-2.7,width:1.2},{wall:"E",pos:.2,width:1.15},{wall:"S",pos:-2.7,width:1.2}]},{id:"washroom",label:"Badrum (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:0,maxX:5.2,minZ:-1.4,maxZ:1.8},floorStyle:"tile",doorways:[{wall:"W",pos:.2,width:1.15}]},{id:"flex_3",label:"Flexrum 3 (Förråd)",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-5.4,maxX:0,minZ:1.8,maxZ:6.2},floorStyle:"wood",doorways:[{wall:"N",pos:-2.7,width:1.2},{wall:"E",pos:4,width:1.2}]},{id:"flex_4",label:"Flexrum 4 (Verkstad)",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:0,maxX:5.2,minZ:1.8,maxZ:6.2},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.2}]}],outdoor:{urbanPatio:{minX:5.3,maxX:13.4,minZ:-6.6,maxZ:3.2},gardenGreenhouse:{bounds:{minX:6.8,maxX:12.2,minZ:-6,maxZ:-3.8}},well:{x:10.8,z:-1.4},generator:{x:9.4,z:1.6},powerCables:[{id:"cable_kitchen_radio_u2",targetLabel:"Elverk → Kök & Radio",points:[{x:9.4,z:1.6},{x:7.4,z:1.6},{x:7.4,z:-3},{x:2.6,z:-3},{x:-2.7,z:-3}],wallPassThrough:{x:5.2,z:-3}}],frontFence:{z:9,xMin:-12,xMax:13.6,gateX:-7.8,gateWidth:3.2},trees:[]},spawns:{player:{x:-2.7,z:.2},erik:{x:6.6,z:-3.6},cat:{x:2.4,z:-3.8},erikSpots:[{x:6.6,z:-3.6},{x:-2.7,z:.2},{x:2.4,z:-3.8},{x:-2.7,z:-3.6},{x:2.4,z:4},{x:-7.6,z:1.8}]}},Af={id:"urban_3_corridor",name:"Stadshus (Central hall)",floorY:.22,wallHeight:2.75,yardBounds:{minX:-13.8,maxX:15.4,minZ:-9.4,maxZ:10.8},wallColor:10136246,trimColor:16184042,roofColor:5391932,groundStyle:"urban_cobble",availableBuildings:Hc,houseFootprints:[{minX:-10.6,maxX:5.2,minZ:-6.2,maxZ:5.6}],rooms:[{id:"washroom",label:"Badrum (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-10.6,maxX:-5.4,minZ:-6.2,maxZ:-1.4},floorStyle:"tile",doorways:[{wall:"S",pos:-8,width:1.2}]},{id:"flex_1",label:"Flexrum 1 (Förråd)",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-5.4,maxX:0,minZ:-6.2,maxZ:-1.4},floorStyle:"wood",doorways:[{wall:"S",pos:-2.7,width:1.2}]},{id:"flex_2",label:"Flexrum 2 (Radio)",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:0,maxX:5.2,minZ:-6.2,maxZ:-1.4},floorStyle:"wood",doorways:[{wall:"S",pos:2.6,width:1.2},{wall:"E",pos:-3.8,width:1.25,isExterior:!0}]},{id:"hallway",label:"Centralhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-10.6,maxX:5.2,minZ:-1.4,maxZ:.8},floorStyle:"wood",doorways:[{wall:"W",pos:-.3,width:1.4,isExterior:!0},{wall:"N",pos:-8,width:1.2},{wall:"N",pos:-2.7,width:1.2},{wall:"N",pos:2.6,width:1.2},{wall:"S",pos:-8,width:1.2},{wall:"S",pos:-2.7,width:1.2},{wall:"S",pos:2.6,width:1.2}]},{id:"flex_3",label:"Flexrum 3 (Sjukvrå)",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-10.6,maxX:-5.4,minZ:.8,maxZ:5.6},floorStyle:"wood",doorways:[{wall:"N",pos:-8,width:1.2}]},{id:"flex_4",label:"Flexrum 4 (Verkstad)",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:-5.4,maxX:0,minZ:.8,maxZ:5.6},floorStyle:"wood",doorways:[{wall:"N",pos:-2.7,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:0,maxX:5.2,minZ:.8,maxZ:5.6},floorStyle:"checkered",doorways:[{wall:"N",pos:2.6,width:1.2}]}],outdoor:{urbanPatio:{minX:5.3,maxX:13.4,minZ:-6.4,maxZ:5.8},gardenGreenhouse:{bounds:{minX:6.8,maxX:12.2,minZ:-5.8,maxZ:-3.6}},well:{x:10.8,z:-.6},generator:{x:9.4,z:3.6},powerCables:[{id:"cable_kitchen_u3",targetLabel:"Elverk → Kök",points:[{x:9.4,z:3.6},{x:2.6,z:3.6}],wallPassThrough:{x:5.2,z:3.6}},{id:"cable_radio_u3",targetLabel:"Elverk → Radiohörna",points:[{x:9.4,z:3.6},{x:7.6,z:3.6},{x:7.6,z:-2.6},{x:2.6,z:-2.6}],wallPassThrough:{x:5.2,z:-2.6}}],frontFence:{z:9,xMin:-12.4,xMax:13.6,gateX:-8.6,gateWidth:3.2},trees:[]},spawns:{player:{x:-2.7,z:-.3},erik:{x:6.6,z:-2.8},cat:{x:2.6,z:3},erikSpots:[{x:6.6,z:-2.8},{x:-2.7,z:-.3},{x:2.6,z:3},{x:2.6,z:-3.6},{x:-2.7,z:3},{x:-8,z:-.3}]}},Ox={farm_1_courtyard:Xc,farm_2_hillside:yf,farm_3_stream:bf,house_1_villa:Sf,house_2_bungalow:Mf,house_3_veranda:wf,urban_1_hall:Ef,urban_2_lshape:Tf,urban_3_corridor:Af};function Qs(n){return Ox[n]??Xc}const Zi=[{id:"farm_1_courtyard",index:1,name:"Kringbyggd gård",shortName:"Kringbyggd gård",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster",icon:"🏡",ready:!0,tagline:"L-formad faluröd gård runt skyddad grusplan · Åker vänster · Kohage, hästhage, bastu & elverk",mirrorX:!1,yardButtonLabel:"Gård",features:{scale:"large",nearWater:!1,animalSlots:["kohage","hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["3 Flexrum","L-flygel Lada/Verkstad","Åker","Kohage","Hästhage","Hönsgård","Bastu","Jordkällare","Elverk + kablar"]},spawns:Xc.spawns,stationLabels:{wellLabel:"Stenbrunn",wellAction:"Hämta vatten",wellToast:"Pumpar upp friskt vatten ur stenbrunnen",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader"}},{id:"farm_2_hillside",index:2,name:"Sluttande småbruk",shortName:"Sluttande småbruk",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster",icon:"⛰️",ready:!0,tagline:"Boningshus på höjd med stenterrasser · Breda åkrar fram · Jordkällare i slänten · Bastu vid björkar",mirrorX:!1,yardButtonLabel:"Gård",features:{scale:"large",nearWater:!1,animalSlots:["kohage","hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["3 Flexrum","Lång lada bak/höger","Stenterrasser","Breda åkrar fram","Jordkällare i slänt","Kohage & Hästhage","Bastu vid björkar"]},spawns:yf.spawns,stationLabels:{wellLabel:"Handpumpsbrunn",wellAction:"Hämta vatten",wellToast:"Pumpar vatten vid den övre terrassen",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader"}},{id:"farm_3_stream",index:3,name:"Gård vid vattendrag",shortName:"Gård vid vattendrag",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster · Nära vatten",icon:"🌊",ready:!0,tagline:"Glittrande bäck längs hela vänsterkanten · Vattenbrygga · Bevattnade åkrar · Lada & hagar höger",mirrorX:!1,yardButtonLabel:"Gård & Bäck",features:{scale:"large",nearWater:!0,animalSlots:["kohage","hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["3 Flexrum","Nordisk bäck & Vattenbrygga","Bevattnade åkrar","Lada/Verkstad","Kohage & Hästhage","Bastu","Elverk + kablar"]},spawns:bf.spawns,stationLabels:{wellLabel:"Vattenbrygga & Brunn",wellAction:"Hämta råvatten",wellToast:"Hämtar råvatten från bäcken (kokas/filtreras)",wellCold:"Uppgradera Brunn/Pump till T1/T2 i Byggnader"}},{id:"house_1_villa",index:4,name:"Fristående villa",shortName:"Fristående villa",type:"hus",typeLabel:"Vanligt hus",region:"Samhället i mitten",icon:"🏠",ready:!0,tagline:"Central hall med 5 flexrum · Sidoträdgård höger med växthus, hönsgård, utkik & dold elverkskoppling",mirrorX:!1,yardButtonLabel:"Sidoträdgård",features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["5 Flexrum","Centralhall","Sidoträdgård","Växthus","Hönsgård","Utkikspost","Elverk"]},spawns:Sf.spawns,stationLabels:{wellLabel:"Regntunnor / Handpump",wellAction:"Hämta vatten",wellToast:"Pumpar upp vatten i sidoträdgården",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader"}},{id:"house_2_bungalow",index:5,name:"L-formad bungalow",shortName:"L-formad bungalow",type:"hus",typeLabel:"Vanligt hus",region:"Samhället i mitten",icon:"🏘️",ready:!0,tagline:"L-formad planlösning runt skyddad innergård · 5 flexrum · Orange elkablar till kök, radio & frys",mirrorX:!1,yardButtonLabel:"Innergård",features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["5 Flexrum","Skyddad L-innergård","Växthus","Hönsgård","Elverk + kablar","Utkikspost"]},spawns:Mf.spawns,stationLabels:{wellLabel:"Regntunnor / Handpump",wellAction:"Hämta vatten",wellToast:"Pumpar vatten på den skyddade innergården",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader"}},{id:"house_3_veranda",index:6,name:"Bred verandasstuga",shortName:"Verandasstuga",type:"hus",typeLabel:"Vanligt hus",region:"Samhället i mitten",icon:"🌲",ready:!0,tagline:"Bred tvåradig stuga med vit farstukvist · Hel bakgård i norr · Elverk med kablar på vänster sida",mirrorX:!1,yardButtonLabel:"Bakgård",features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["5 Flexrum","Bakgård i norr","Veranda","Växthus","Hönsgård","Elverk + L-staket"]},spawns:wf.spawns,stationLabels:{wellLabel:"Handpumpsbrunn",wellAction:"Hämta vatten",wellToast:"Pumpar upp kallt vatten i bakgården",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader"}},{id:"urban_1_hall",index:7,name:"Stadshus (Entréhall)",shortName:"Stadshus Entréhall",type:"stadshus",typeLabel:"Hus i staden",region:"Staden i nordost",icon:"🏙️",ready:!0,tagline:"Enplans stadshus i ockraputs · Entréhall till alla rum · Norr-uteplats med odlingslådor & elverk",mirrorX:!1,yardButtonLabel:"Uteplats",features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:["4 Flexrum","Entréhall","Uteplats i norr","Odlingslådor","Regntunnor","Elverk + kablar"]},spawns:Ef.spawns,stationLabels:{wellLabel:"Regntunnor / Vattendunkar",wellAction:"Hämta vatten",wellToast:"Tappar upp vatten på uteplatsen",wellCold:"Uppgradera Vatten i Byggnader"}},{id:"urban_2_lshape",index:8,name:"Stadshus (L-form)",shortName:"Stadshus L-form",type:"stadshus",typeLabel:"Hus i staden",region:"Staden i nordost",icon:"🏛️",ready:!0,tagline:"Enplans L-format hörnhus i terrakottaputs · Gatuentré i väster · Öster-sidoterrass med elverk & kablar",mirrorX:!1,yardButtonLabel:"Sidogård",features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:["4 Flexrum","L-formad planlösning","Sidoterrass","Odlingslådor","Regntunnor","Elverk + kablar"]},spawns:Tf.spawns,stationLabels:{wellLabel:"Regntunnor / Vattendunkar",wellAction:"Hämta vatten",wellToast:"Hämtar vatten från regntunnorna på sidoterrassen",wellCold:"Uppgradera Vatten i Byggnader"}},{id:"urban_3_corridor",index:9,name:"Stadshus (Central hall)",shortName:"Stadshus Central hall",type:"stadshus",typeLabel:"Hus i staden",region:"Staden i nordost",icon:"🏪",ready:!0,tagline:"Enplans stadshus i duvblå puts · Lång central hall (3+3 rum) · Stadsbakgård med odlingslådor & elverk",mirrorX:!1,yardButtonLabel:"Bakgård",features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:["4 Flexrum","Central hall (3+3 rum)","Stadsbakgård","Odlingslådor","Vattendunkar","Elverk + kablar"]},spawns:Af.spawns,stationLabels:{wellLabel:"Regntunnor / Vattendunkar",wellAction:"Hämta vatten",wellToast:"Hämtar vatten från vattendunkarna på bakgården",wellCold:"Uppgradera Vatten i Byggnader"}}],fu=Object.fromEntries(Zi.map(n=>[n.id,n]));function Hs(n){return n&&n in fu?fu[n]:Zi[0]}function Rf(n,e){const t=Zi.filter(r=>r.ready);if(t.length===0)return Zi[0];const i=Math.max(0,t.findIndex(r=>r.id===n));return t[(i+e+t.length)%t.length]}const Hx=[{label:"Bondgård (3)",region:"Landsbygden i väster",bases:Zi.filter(n=>n.type==="bondgard")},{label:"Vanligt hus (3)",region:"Samhället i mitten",bases:Zi.filter(n=>n.type==="hus")},{label:"Hus i staden (3)",region:"Staden i nordost",bases:Zi.filter(n=>n.type==="stadshus")}],Cf=10,Xx=20,Pf=30,Gx=31,Vx=40,Lf=10,Wx=15,Df=18;function kt(n){return Math.round(n*1e3)/1e3}function to(n){const e=[];let t=n;for(;t;)e.push(t),t=t.parent;for(let i=e.length-1;i>=0;i--)e[i].updateMatrix(),e[i].updateMatrixWorld(!0);return new fs().setFromObject(n)}function Gc(n){return{minX:kt(n.min.x),maxX:kt(n.max.x),minY:kt(n.min.y),maxY:kt(n.max.y),minZ:kt(n.min.z),maxZ:kt(n.max.z)}}function ds(n,e,t=e){for(const i of n)i.traverse(r=>{if(r instanceof mt){const s=Array.isArray(r.material)?r.material[0]:r.material,a=!!(s&&s.transparent&&(!("alphaTest"in s)||s.alphaTest===0));r.renderOrder=a?t:e}else r instanceof Ja&&(r.renderOrder=t)})}function jr(n){const e=to(n.seatMesh),t={x:kt((e.min.x+e.max.x)*.5),z:kt((e.min.z+e.max.z)*.5)},i=kt(e.max.y),r=Math.max(.25,e.max.x-e.min.x);let s,a=null;n.tableMesh?(a=to(n.tableMesh),s={x:kt((a.min.x+a.max.x)*.5),z:kt((a.min.z+a.max.z)*.5)}):n.tableCenter?s={x:kt(n.tableCenter.x),z:kt(n.tableCenter.z)}:s={x:kt(t.x+1),z:t.z};const l=n.seatFacing??"side",c=s.x<t.x,d=c?-1:1;let u=0;if(l==="side"){const p=n.tuckFraction??.22;let R=r*p;if(a){const L=c?a.max.x:a.min.x,w=Math.abs(L-t.x);R=Math.min(R,Math.max(0,w-.26))}u=kt(d*R)}const f=n.defaultHipOffset??.44,h=n.zBias??(l==="north"?-.04:.08),g={x:kt(t.x+u),y:kt(i-f),z:kt(t.z+h)},x=n.backMeshes??[],_=n.tableTopMeshes??[];ds(x,l==="north"?Vx:Cf),ds(_,Pf,Gx);const m=l==="north"?{x:t.x,z:kt(e.max.z+.16)}:{x:t.x,z:t.z};return{kind:"seat",id:n.id,tier:n.tier??0,seatFacing:l,seatCenter:t,seatTopY:i,tableCenter:s,facingFlipX:c,tuckOffsetX:u,anchorPos:g,standPos:m,faceTarget:{x:s.x,z:s.z},bounds:Gc(e),backMeshes:x,tableTopMeshes:_}}function mr(n){const e=to(n.worktopMesh),t={x:kt((e.min.x+e.max.x)*.5),z:kt((e.min.z+e.max.z)*.5)},i=kt(e.max.y),r=n.standClearance??.62,s=n.lateralOffset??0;let a=t.x,l=t.z;switch(n.standSide){case"front":a=t.x+s,l=e.max.z+r;break;case"back":a=t.x+s,l=e.min.z-r;break;case"left":a=e.min.x-r,l=t.z+s;break;case"right":a=e.max.x+r,l=t.z+s;break}n.minStandZ!==void 0&&(l=Math.max(n.minStandZ,l)),n.maxStandZ!==void 0&&(l=Math.min(n.maxStandZ,l));const c={x:kt(a),z:kt(l)},d=t.x<c.x,u=n.activeRenderOrder??Wx,f=n.backMeshes??[],h=n.frontMeshes??[];return ds(f,Lf),ds(h,Df),{kind:"worktop",id:n.id,tier:n.tier??0,worktopCenter:t,worktopY:i,standSide:n.standSide,standPos:c,faceTarget:{x:t.x,z:t.z},facingFlipX:d,activeRenderOrder:u,bounds:Gc(e),backMeshes:f,frontMeshes:h}}class Zx{constructor(){We(this,"seats",new Map);We(this,"worktops",new Map);We(this,"seatCache",new Map);We(this,"worktopCache",new Map);We(this,"activeTierBySurface",new Map);We(this,"beds",new Map);We(this,"bedCache",new Map)}registerSeatSurface(e){const t=e.tier??0;let i=this.seats.get(e.id);i||(i=new Map,this.seats.set(e.id,i)),i.set(t,e),this.activeTierBySurface.has(e.id)||this.activeTierBySurface.set(e.id,t);const r=jr(e);return this.seatCache.set(`${e.id}:${t}`,r),r}registerWorktopSurface(e){const t=e.tier??0;let i=this.worktops.get(e.id);i||(i=new Map,this.worktops.set(e.id,i)),i.set(t,e),this.activeTierBySurface.has(e.id)||this.activeTierBySurface.set(e.id,t);const r=mr(e);return this.worktopCache.set(`${e.id}:${t}`,r),r}setActiveTierForIds(e,t){for(const i of e){this.activeTierBySurface.set(i,t);const r=this.resolveSeatOpts(i,t);r&&this.seatCache.set(`${i}:${r.tier??0}`,jr(r));const s=this.resolveWorktopOpts(i,t);s&&this.worktopCache.set(`${i}:${s.tier??0}`,mr(s))}}resolveSeatOpts(e,t){const i=this.seats.get(e);if(!i||i.size===0)return null;const r=t??this.activeTierBySurface.get(e)??0;if(i.has(r))return i.get(r);const s=[...i.keys()].sort((l,c)=>l-c);let a=s[0];for(const l of s)l<=r&&(a=l);return i.get(a)}resolveWorktopOpts(e,t){const i=this.worktops.get(e);if(!i||i.size===0)return null;const r=t??this.activeTierBySurface.get(e)??0;if(i.has(r))return i.get(r);const s=[...i.keys()].sort((l,c)=>l-c);let a=s[0];for(const l of s)l<=r&&(a=l);return i.get(a)}getSeat(e,t){const i=this.resolveSeatOpts(e,t);if(!i)return null;const r=`${e}:${i.tier??0}`;let s=this.seatCache.get(r);return s||(s=jr(i),this.seatCache.set(r,s)),s}getWorktop(e,t){const i=this.resolveWorktopOpts(e,t);if(!i)return null;const r=`${e}:${i.tier??0}`;let s=this.worktopCache.get(r);return s||(s=mr(i),this.worktopCache.set(r,s)),s}refreshAll(){var e;for(const t of this.seats.keys()){const i=this.resolveSeatOpts(t);i&&this.seatCache.set(`${t}:${i.tier??0}`,jr(i))}for(const t of this.worktops.keys()){const i=this.resolveWorktopOpts(t);i&&this.worktopCache.set(`${t}:${i.tier??0}`,mr(i))}for(const t of this.beds.keys())this.bedCache.delete(`${t}:${((e=this.getBed(t))==null?void 0:e.tier)??0}`)}registerBedSurface(e){const t=e.tier??0;let i=this.beds.get(e.id);i||(i=new Map,this.beds.set(e.id,i)),i.set(t,e),this.activeTierBySurface.has(e.id)||this.activeTierBySurface.set(e.id,t);const r=hc(e);return this.bedCache.set(`${e.id}:${t}`,r),r}getBed(e,t){const i=this.beds.get(e);if(!i||i.size===0)return null;const r=t??this.activeTierBySurface.get(e)??0;let s=i.get(r);if(!s){const c=[...i.keys()].sort((u,f)=>u-f);let d=c[0];for(const u of c)u<=r&&(d=u);s=i.get(d)}const a=`${e}:${s.tier??0}`;let l=this.bedCache.get(a);return l||(l=hc(s),this.bedCache.set(a,l)),l}getDebugSummary(){const e={};for(const t of this.seats.keys()){const i=this.getSeat(t);i&&(e[t]={kind:"seat",id:i.id,tier:i.tier,seatTopY:i.seatTopY,anchorPos:{...i.anchorPos},standPos:{...i.standPos},facingFlipX:i.facingFlipX,tuckOffsetX:i.tuckOffsetX,bounds:{...i.bounds},layerOrders:{back:Cf,character:Xx,front:Pf}})}for(const t of this.worktops.keys()){const i=this.getWorktop(t);i&&(e[t]={kind:"worktop",id:i.id,tier:i.tier,worktopY:i.worktopY,anchorPos:{x:i.standPos.x,y:i.worktopY,z:i.standPos.z},standPos:{...i.standPos},facingFlipX:i.facingFlipX,standSide:i.standSide,bounds:{...i.bounds},layerOrders:{back:Lf,character:i.activeRenderOrder,front:Df}})}for(const t of this.beds.keys()){const i=this.getBed(t);i&&(e[t]={kind:"bed",id:i.id,tier:i.tier,seatTopY:i.mattressTopY,anchorPos:{x:i.mattressCenter.x,y:i.mattressTopY,z:i.mattressCenter.z},standPos:{...i.standPos},facingFlipX:i.headSide==="right",bounds:{...i.bounds},layerOrders:{back:fc,character:If,front:kf}})}return e}}const fc=10,If=20,kf=30;function hc(n){const e=to(n.mattressMesh),t={x:kt((e.min.x+e.max.x)*.5),z:kt((e.min.z+e.max.z)*.5)},i=e.max.x-e.min.x,r=n.headSide??"right",s=r==="right"?-1:1,a=n.standLateral??s*i*.35,l=n.standClearance??.42;return ds(n.backMeshes??[],fc),ds([n.mattressMesh],fc),{kind:"bed",id:n.id,tier:n.tier??0,mattressCenter:t,mattressTopY:kt(e.max.y),headSide:r,standPos:{x:kt(t.x+a),z:kt(e.max.z+l)},faceTarget:{...t},bounds:Gc(e),backMeshes:[n.mattressMesh,...n.backMeshes??[]],frontMeshes:n.frontMeshes??[]}}const Ia=new WeakMap,Ts=new Map,$o=new Map;function Yx(n,e){for(const t of n)t.traverse(i=>{if(!(i instanceof mt)&&!(i instanceof Ja))return;const r=(Array.isArray(i.material)?i.material:[i.material]).filter(a=>!!a&&a.side!==bn);if(r.length===0)return;const s=Ia.has(i);if(e&&!s){Ia.set(i,i.renderOrder),i.renderOrder=kf;for(const a of r){const l=Ts.get(a)??0;l===0&&$o.set(a,a.depthTest),Ts.set(a,l+1),a.depthTest=!1}}else if(!e&&s){i.renderOrder=Ia.get(i),Ia.delete(i);for(const a of r){const l=(Ts.get(a)??1)-1;l<=0?(Ts.delete(a),a.depthTest=$o.get(a)??!0,$o.delete(a)):Ts.set(a,l)}}})}function qx(n,e,t,i){var l;if(e.setSeatSandwichMode(t,If),Yx(n.frontMeshes,t),(l=e.setShadowVisible)==null||l.call(e,!t),!t)return;const r=1.88,a=(.3125-.5)*r+.43*r;e.group.position.set(kt(n.mattressCenter.x+.06),kt(n.mattressTopY-a-.08),kt(n.mattressCenter.z+.34)),e.setFlipX(n.headSide==="right")}let di=null,pc=new Map,mc=new Map,ur=[],Wa=[],Vc=[];const Ni=.22;function ao(n,e){return n.x>=e.minX&&n.x<=e.maxX&&n.z>=e.minZ&&n.z<=e.maxZ}function gc(n,e){return{x:Math.max(e.minX,Math.min(e.maxX,n.x)),z:Math.max(e.minZ,Math.min(e.maxZ,n.z))}}function Uf(n,e){return Math.hypot(n.x-e.x,n.z-e.z)}function $x(n,e,t){let i=0,r=1;const s=e.x-n.x,a=e.z-n.z,l=[[-s,n.x-t.minX],[s,t.maxX-n.x],[-a,n.z-t.minZ],[a,t.maxZ-n.z]];for(const[c,d]of l)if(Math.abs(c)<1e-8){if(d<0)return!1}else{const u=d/c;if(c<0){if(u>r)return!1;u>i&&(i=u)}else{if(u<i)return!1;u<r&&(r=u)}}return i<=r}function ka(n,e,t){let i=[[n,e]];for(const r of t){const s=r.pos-r.width*.5-.08,a=r.pos+r.width*.5+.08,l=[];for(const[c,d]of i)a<=c||s>=d?l.push([c,d]):(s>c+.12&&l.push([c,s]),a<d-.12&&l.push([a,d]));i=l}return i}function Kx(n){if(di=n,pc=new Map,mc=new Map,ur=[],Wa=[],Vc=[],!n)return;for(const t of n.rooms){pc.set(t.id,t);const i=Math.min(.42,(t.bounds.maxX-t.bounds.minX)*.22),r=Math.min(.55,(t.bounds.maxZ-t.bounds.minZ)*.24),s=Math.min(.36,(t.bounds.maxZ-t.bounds.minZ)*.2);mc.set(t.id,{minX:t.bounds.minX+i,maxX:t.bounds.maxX-i,minZ:t.bounds.minZ+r,maxZ:t.bounds.maxZ-s});const a=t.doorways.filter(u=>u.wall==="N");for(const[u,f]of ka(t.bounds.minX,t.bounds.maxX,a))ur.push({name:t.id+"-wall-N",rect:{minX:u,maxX:f,minZ:t.bounds.minZ-Ni,maxZ:t.bounds.minZ+Ni}});const l=t.doorways.filter(u=>u.wall==="S");for(const[u,f]of ka(t.bounds.minX,t.bounds.maxX,l))ur.push({name:t.id+"-wall-S",rect:{minX:u,maxX:f,minZ:t.bounds.maxZ-Ni,maxZ:t.bounds.maxZ+Ni}});const c=t.doorways.filter(u=>u.wall==="W");for(const[u,f]of ka(t.bounds.minZ,t.bounds.maxZ,c))ur.push({name:t.id+"-wall-W",rect:{minX:t.bounds.minX-Ni,maxX:t.bounds.minX+Ni,minZ:u,maxZ:f}});const d=t.doorways.filter(u=>u.wall==="E");for(const[u,f]of ka(t.bounds.minZ,t.bounds.maxZ,d))ur.push({name:t.id+"-wall-E",rect:{minX:t.bounds.maxX-Ni,maxX:t.bounds.maxX+Ni,minZ:u,maxZ:f}})}const e=new Set;for(const t of n.rooms)for(const i of t.doorways){let r,s,a;const c=i.isExterior?1.15:.55;if(i.wall==="N"?(r={x:i.pos,z:t.bounds.minZ},s={x:i.pos,z:t.bounds.minZ+.55},a={x:i.pos,z:t.bounds.minZ-c}):i.wall==="S"?(r={x:i.pos,z:t.bounds.maxZ},s={x:i.pos,z:t.bounds.maxZ-.55},a={x:i.pos,z:t.bounds.maxZ+c}):i.wall==="W"?(r={x:t.bounds.minX,z:i.pos},s={x:t.bounds.minX+.55,z:i.pos},a={x:t.bounds.minX-c,z:i.pos}):(r={x:t.bounds.maxX,z:i.pos},s={x:t.bounds.maxX-.55,z:i.pos},a={x:t.bounds.maxX+c,z:i.pos}),i.isExterior)Wa.push({roomA:t.id,roomB:"yard",pointA:s,mid:r,pointB:a});else{const d=Wc(a);if(d&&d!==t.id){const u=[t.id,d].sort().join("|")+"@"+Math.round(r.x*10)+","+Math.round(r.z*10);e.has(u)||(e.add(u),Wa.push({roomA:t.id,roomB:d,pointA:s,mid:r,pointB:a}))}}}}function jx(n){Vc=n}function Wc(n){if(!di)return null;for(const e of di.rooms)if(ao(n,e.bounds))return e.id;return null}function oo(n){const e=Wc(n);if(e){const t=pc.get(e);if(t)return t.zone}return"yard"}function hu(n){for(const e of ur)if(ao(n,e.rect))return e.name;return null}function Xs(n,e=!1){let t=n.x,i=n.z;for(const r of ur){const s=r.rect;if(t>=s.minX&&t<=s.maxX&&i>=s.minZ&&i<=s.maxZ){const a=Math.abs(t-s.minX),l=Math.abs(s.maxX-t),c=Math.abs(i-s.minZ),d=Math.abs(s.maxZ-i),u=Math.min(a,l,c,d);u===d?i=s.maxZ+.05:u===c?i=s.minZ-.05:u===a?t=s.minX-.05:t=s.maxX+.05}}for(const r of Vc)if(t>=r.minX&&t<=r.maxX&&i>=r.minZ&&i<=r.maxZ){const s=Math.abs(t-r.minX),a=Math.abs(r.maxX-t),l=Math.abs(i-r.minZ),c=Math.abs(r.maxZ-i),d=Math.min(s,a,l,c);d===c?i=r.maxZ+.05:d===l?i=r.minZ-.05:d===s?t=r.minX-.05:t=r.maxX+.05}return{x:t,z:i}}function pu(n,e,t){for(const i of t)if($x(n,e,i))return!0;return!1}function Ko(n,e){if(!di)return[e];const t=di.houseFootprints;if(!pu(n,e,t))return[e];const i=[],r=.95;for(const h of t){const g=[{x:h.minX-r,z:h.minZ-r},{x:h.maxX+r,z:h.minZ-r},{x:h.minX-r,z:h.maxZ+r},{x:h.maxX+r,z:h.maxZ+r}];for(const x of g)t.some(_=>ao(x,_))||i.push(gc(x,di.yardBounds))}const s=[n,...i,e],a=s.length,l=new Array(a).fill(1/0),c=new Array(a).fill(-1),d=new Array(a).fill(!1);l[0]=0;for(let h=0;h<a;h++){let g=-1;for(let x=0;x<a;x++)!d[x]&&(g===-1||l[x]<l[g])&&(g=x);if(g===-1||l[g]===1/0)break;d[g]=!0;for(let x=0;x<a;x++){if(d[x]||g===x||pu(s[g],s[x],t))continue;const _=l[g]+Uf(s[g],s[x]);_<l[x]&&(l[x]=_,c[x]=g)}}if(c[a-1]===-1)return[e];const u=[];let f=a-1;for(;f!==0&&f!==-1;)u.push(s[f]),f=c[f];return u.reverse(),u}function mu(n){if(!di)return{point:n,nodeId:"yard"};const e=Wc(n);if(e){const i=mc.get(e);return{point:Xs(gc(n,i)),nodeId:e}}let t=gc(n,di.yardBounds);for(const i of di.houseFootprints)if(ao(t,i)){const r=Math.abs(t.x-i.minX),s=Math.abs(i.maxX-t.x),a=Math.abs(t.z-i.minZ),l=Math.abs(i.maxZ-t.z),c=Math.min(r,s,a,l);c===r?t.x=i.minX-.35:c===s?t.x=i.maxX+.35:c===a?t.z=i.minZ-.35:t.z=i.maxZ+.35}return{point:Xs(t),nodeId:"yard"}}function Jx(n,e,t=!1){if(!di)return[e];const i=mu(n),r=mu(e);if(i.nodeId===r.nodeId)return i.nodeId==="yard"?Ko(i.point,r.point):[r.point];const s=[{node:i.nodeId,steps:[]}],a=new Set([i.nodeId]);let l=null;for(;s.length>0;){const h=s.shift();if(h.node===r.nodeId){l=h.steps;break}for(const g of Wa){let x=null,_=!0;g.roomA===h.node?(x=g.roomB,_=!0):g.roomB===h.node&&(x=g.roomA,_=!1),x&&!a.has(x)&&(a.add(x),s.push({node:x,steps:[...h.steps,{portal:g,forward:_}]}))}}if(!l)return[r.point];const c=[];let d=i.point,u=i.nodeId;for(const h of l){const g=h.forward?h.portal.pointA:h.portal.pointB,x=h.forward?h.portal.pointB:h.portal.pointA;u==="yard"?c.push(...Ko(d,g)):c.push(g),c.push(h.portal.mid),c.push(x),d=x,u=h.forward?h.portal.roomB:h.portal.roomA}r.nodeId==="yard"?c.push(...Ko(d,r.point)):c.push(r.point);const f=[];for(const h of c){const g=f[f.length-1];(!g||Uf(g,h)>.08)&&f.push(h)}return f.length>0?f:[r.point]}const Hi=Jx,As=new O;function Nn(n,e,t,i,r,s){const a=2*Math.PI*r/4,l=Math.max(s-2*r,0),c=Math.PI/4;As.copy(e),As[i]=0,As.normalize();const d=.5*a/(a+l),u=1-As.angleTo(n)/c;return Math.sign(As[t])===1?u*d:l/(a+l)+d+d*(1-u)}class Qx extends Ci{constructor(e=1,t=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,i/2,s),super(1,1,1,r,r,r),r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new O,c=new O,d=new O(e,t,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,f=this.attributes.normal.array,h=this.attributes.uv.array,g=u.length/6,x=new O,_=.5/r;for(let m=0,p=0;m<u.length;m+=3,p+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),u[m+0]=d.x*Math.sign(l.x)+c.x*s,u[m+1]=d.y*Math.sign(l.y)+c.y*s,u[m+2]=d.z*Math.sign(l.z)+c.z*s,f[m+0]=c.x,f[m+1]=c.y,f[m+2]=c.z,Math.floor(m/g)){case 0:x.set(1,0,0),h[p+0]=Nn(x,c,"z","y",s,i),h[p+1]=1-Nn(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),h[p+0]=1-Nn(x,c,"z","y",s,i),h[p+1]=1-Nn(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),h[p+0]=1-Nn(x,c,"x","z",s,e),h[p+1]=Nn(x,c,"z","x",s,i);break;case 3:x.set(0,-1,0),h[p+0]=1-Nn(x,c,"x","z",s,e),h[p+1]=1-Nn(x,c,"z","x",s,i);break;case 4:x.set(0,0,1),h[p+0]=1-Nn(x,c,"x","y",s,e),h[p+1]=1-Nn(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),h[p+0]=Nn(x,c,"x","y",s,e),h[p+1]=1-Nn(x,c,"y","x",s,t);break}}}new kc({color:3876632,transparent:!0,opacity:.22});function Le(n,e=16777215,t=.88,i=.04){return new ci({map:n??void 0,color:e,roughness:t,metalness:i})}function ae(n,e,t,i,r=0,s=0,a=0,l,c=!0,d=!0){const u=Math.min(n,e,t),f=Math.min(l??u*.14,u*.35),h=f>.008?new Qx(n,e,t,2,f):new Ci(n,e,t),g=new mt(h,i);return g.position.set(r,s,a),g.castShadow=c,g.receiveShadow=d,g}function ut(n,e,t,i,r,s=0,a=0,l=0,c=!0){const d=new mt(new qs(n,e,t,i),r);return d.position.set(s,a,l),d.castShadow=c,d.receiveShadow=!0,d}function xt(n,e,t=0,i=0,r=0,s=1,a=1,l=1,c=!0){const d=new mt(new Js(n,12,10),e);return d.position.set(t,i,r),d.scale.set(s,a,l),d.castShadow=c,d.receiveShadow=!0,d}function e_(n,e=1.25,t=1.05,i=!0){const r=new Et,s=Le(n.cleanPlaster,16249574,.82),a=new ci({color:14676216,emissive:16770216,emissiveIntensity:.35,roughness:.2,metalness:.08}),l=Le(n.curtainCheck,16777215,.92),c=Le(n.woodFurniture,13082220,.85);r.add(ae(e-.12,t-.12,.04,a,0,0,0,.01,!1,!1));const d=.08;if(r.add(ae(e,d,.12,s,0,t*.5,.02,.015,!1)),r.add(ae(e+.08,d*1.15,.18,c,0,-t*.5,.04,.015,!1)),r.add(ae(d,t,.12,s,-e*.5,0,.02,.015,!1)),r.add(ae(d,t,.12,s,e*.5,0,.02,.015,!1)),r.add(ae(.04,t-.08,.07,s,0,0,.025,.008,!1)),r.add(ae(e-.08,.04,.07,s,0,.05,.025,.008,!1)),i){const u=Le(n.darkWood,6044708,.85);r.add(ut(.022,.022,e+.32,8,u,0,t*.5+.08,.09,!1).rotateZ(Math.PI/2));for(const x of[-1,1]){const _=ae(e*.24,t*.92,.05,l,x*(e*.41),-.02,.09,.02,!1);r.add(_)}const f=Le(null,12081722,.86),h=Le(null,4749884,.9),g=Le(null,14170930,.82);r.add(ut(.07,.055,.1,8,f,0,-t*.5+.08,.11,!1)),r.add(xt(.085,h,0,-t*.5+.16,.11,1.3,.8,1,!1)),r.add(xt(.042,g,-.04,-t*.5+.22,.12,1,1,1,!1)),r.add(xt(.042,g,.045,-t*.5+.21,.1,1,1,1,!1))}return r}function t_(n,e,t=.72,i=.56){const r=new Et,s=Le(n.darkWood,7030312,.82),a=Le(e==="cottage"?n.cottageArt:n.botanicalPrint,16777215,.9);return r.add(ae(t+.09,i+.09,.04,s,0,0,0,.012,!1)),r.add(ae(t,i,.02,a,0,0,.022,.005,!1,!1)),r}function gu(n,e,t,i,r=!1){const s=new Et;s.position.set(e,0,t),s.rotation.y=i;const a=Le(null,16183266,.9),l=Le(null,r?10242860:3812388,.92),c=Le(null,14985376,.85),d=Le(null,15261384,.82),u=Le(null,2826780,.95),f=new mt(new Gn(1.6,1),new Yt({map:n.contactShadow,transparent:!0,opacity:.42,depthWrite:!1}));f.rotation.x=-Math.PI/2,f.position.y=.02,s.add(f);for(const[x,_]of[[-.44,-.21],[.42,-.21],[-.44,.21],[.42,.21]])s.add(ut(.065,.055,.56,8,a,x,.3,_)),s.add(ut(.058,.064,.08,8,u,x,.04,_,!1));s.add(xt(.42,a,0,.8,0,1.65,.92,.88)),s.add(xt(.34,l,-.18,.88,.03,1.15,.88,.92,!1)),s.add(xt(.28,l,.34,.84,-.04,.95,.85,.92,!1)),s.add(xt(.14,c,-.26,.49,0,1.1,.78,.95,!1));const h=ut(.19,.24,.42,10,a,.62,.9,0);h.rotation.z=-.58,s.add(h),s.add(xt(.22,l,.84,1,0,1.25,.96,.92)),s.add(xt(.15,c,1.06,.92,0,.85,.82,1.05,!1));for(const x of[-1,1]){const _=xt(.075,l,.78,1.08,x*.23,.65,.45,1.35,!1);s.add(_);const m=ut(.014,.032,.16,6,d,.78,1.19,x*.13,!1);m.rotation.x=x*.32,s.add(m)}const g=ut(.025,.018,.48,6,a,-.72,.66,0,!1);return g.rotation.z=.28,s.add(g),s.add(xt(.055,l,-.79,.44,0,.8,1.3,.8,!1)),s}function n_(n,e,t,i){const r=new Et;r.position.set(e,0,t),r.rotation.y=i;const s=Le(null,8867116,.86),a=Le(null,6895902,.88),l=Le(null,2890256,.92),c=Le(null,15919320,.88),d=Le(null,2235158,.95),u=new mt(new Gn(1.75,1),new Yt({map:n.contactShadow,transparent:!0,opacity:.42,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.y=.02,r.add(u);for(const[x,_]of[[-.48,-.19],[.46,-.19],[-.48,.19],[.46,.19]])r.add(ut(.06,.048,.76,8,a,x,.4,_)),r.add(ut(.052,.06,.09,8,d,x,.045,_,!1));r.add(xt(.38,s,0,.96,0,1.78,.88,.78)),r.add(xt(.34,s,-.42,.98,0,1.05,.95,.82,!1));const f=ut(.15,.24,.72,10,s,.62,1.32,0);f.rotation.z=-.45,r.add(f);const h=xt(.17,s,.94,1.54,0,1.65,.85,.78);h.rotation.z=-.35,r.add(h),r.add(xt(.08,c,1.12,1.48,0,.8,.7,.75,!1));for(const x of[-1,1]){const _=new mt(new $s(.045,.14,6),s);_.position.set(.84,1.7,x*.09),r.add(_)}for(let x=0;x<4;x++)r.add(xt(.085,l,.46+x*.1,1.24+x*.13,0,.9,1.25,.65,!1));const g=ut(.06,.03,.68,8,l,-.78,.78,0);return g.rotation.z=.24,r.add(g),r}function Yr(n,e,t,i){const r=new Et;r.position.set(n,0,e),r.rotation.y=t;const s=Le(null,i,.9),a=Le(null,13185318,.85),l=Le(null,15444278,.85);r.add(xt(.16,s,0,.2,0,1.25,.92,.88)),r.add(xt(.09,s,.16,.34,0,1,1.05,.92)),r.add(xt(.042,a,.16,.44,0,1.2,.9,.55,!1));const c=new mt(new $s(.032,.09,6),l);return c.rotation.z=-Math.PI/2,c.position.set(.26,.33,0),r.add(c),r.add(xt(.08,s,-.17,.27,0,.7,1.15,.6,!1)),r}function i_(n,e,t,i,r,s){const a=new Et;a.position.set(e,t,i);const l=Le(n.castIronRelief,3882304,.62,.38),c=Le(null,13935690,.35,.65),d=Le(null,12084794,.4,.55),u=ae(1.12,.88,.74,l,0,.44,0,.05);a.add(u),a.add(ae(1.18,.07,.78,l,0,.89,0,.025));const f=ut(.018,.018,1.06,8,c,0,.82,.42,!1);f.rotation.z=Math.PI/2,a.add(f),a.add(ae(.42,.36,.05,l,.22,.46,.37,.02,!1)),a.add(ae(.32,.22,.05,l,-.26,.54,.37,.015,!1)),a.add(ut(.095,.11,2.05,10,l,-.28,1.92,-.2));for(const[h,g,x]of[[-.24,.02,.17],[.24,-.04,.15]])a.add(ut(x,x,.025,12,Le(null,r?s?16750648:15229984:2500651,.5),h,.935,g,!1));return r&&(a.add(ae(.24,.1,.04,new Yt({color:s?16754754:16739876}),-.26,.54,.39,.01,!1,!1)),a.add(xt(.14,d,.24,1.04,-.04,1,.82,1)),a.add(ut(.17,.15,.2,12,Le(n.castIron,3487804,.55,.35),-.24,1.04,.02))),{group:a,bodyMesh:u}}function jo(n,e,t,i,r=1){const s=new Et;s.position.set(e,t,i),s.scale.setScalar(r);const a=Le(null,10251836,.5,.35),l=new ci({color:16771256,emissive:16758872,emissiveIntensity:.75,roughness:.75});s.add(ut(.055,.075,.18,10,a,0,.09,0,!1)),s.add(ut(.085,.15,.18,12,l,0,.25,0,!1));const c=new mt(new Gn(.65,.65),new Yt({map:n.glowHalo,color:16764802,transparent:!0,opacity:.36,depthWrite:!1,blending:bl}));return c.position.set(0,.24,.04),s.add(c),s}function xu(n,e,t,i,r,s){const a=new Et;a.position.set(e,0,t);const l=Le(n.faluRed,10177336,.9),c=Le(n.darkWood,6373929,.9),d=Le(n.roofShingle,13149314,.88),u=Le(null,14728290,.94);a.add(ae(i,s,.16,l,0,s*.5,-r*.5,.02)),a.add(ae(.16,s,r,l,-i*.5,s*.5,0,.02)),a.add(ae(.16,s,r,l,i*.5,s*.5,0,.02));for(const h of[-i*.48,i*.48])a.add(ae(.17,s*1.06,.17,c,h,s*.53,r*.46,.02));a.add(ae(i+.15,.14,.14,c,0,s+.02,r*.46,.02));const f=ae(i+.55,.15,r+.65,d,0,s+.16,.04,.03);return f.rotation.x=-.17,a.add(f),a.add(xt(.55,u,-.3,.32,-r*.16,1.5,.72,.95)),a.add(xt(.42,u,.55,.26,-r*.14,1.25,.65,.85)),a}function r_(n,e,t){const i=new Et;i.position.set(e,.12,t);const r=Le(n.castIron,2895668,.55,.45),s=Le(null,12859943,.38,.22),a=Le(n.castIron,5659746,.5,.5),l=Le(null,13935690,.32,.68),c=Le(null,10377784,.42,.55),d=Le(null,1974050,.92,.05),u=.94,f=.66,h=.62;for(const[m,p]of[[-u*.5,-h*.5],[u*.5,-h*.5],[-u*.5,h*.5],[u*.5,h*.5]])i.add(ut(.024,.024,f,8,r,m,f*.5+.08,p));for(const m of[.1,f+.06]){for(const p of[-h*.5,h*.5]){const R=ut(.022,.022,u,8,r,0,m,p,!1);R.rotation.z=Math.PI/2,i.add(R)}for(const p of[-u*.5,u*.5]){const R=ut(.022,.022,h,8,r,p,m,0,!1);R.rotation.x=Math.PI/2,i.add(R)}}i.add(ae(.84,.22,.52,s,0,.58,0,.08)),i.add(ut(.055,.06,.06,10,l,-.18,.72,.04,!1));const g=ut(.18,.19,.42,12,a,-.14,.3,-.02);g.rotation.z=Math.PI/2,i.add(g);const x=ut(.14,.14,.09,12,s,-.37,.3,.02);x.rotation.z=Math.PI/2,i.add(x),i.add(ae(.04,.09,.04,d,-.43,.36,.08,.01,!1)),i.add(ut(.055,.06,.24,10,c,-.26,.46,-.24)),i.add(ut(.032,.036,.36,8,r,-.26,.7,-.26)),i.add(ae(.32,.34,.08,r,.28,.3,.26,.02)),i.add(ut(.055,.055,.025,12,Le(null,15920088,.4),.22,.36,.31,!1).rotateX(Math.PI/2)),i.add(ae(.06,.04,.03,new Yt({color:5046120}),.36,.38,.31,.008,!1,!1)),i.add(ut(.035,.035,.04,8,l,.32,.22,.31,!1).rotateX(Math.PI/2));for(const m of[-.33,.33]){const p=ut(.14,.14,.07,14,d,.34,.14,m);p.rotation.x=Math.PI/2,i.add(p);const R=ut(.055,.055,.08,10,l,.34,.14,m,!1);R.rotation.x=Math.PI/2,i.add(R)}for(const m of[-.26,.26])i.add(ut(.045,.05,.09,8,d,-.38,.045,m,!1));const _=ut(.02,.02,.44,8,d,-.62,.56,0,!1);return _.rotation.x=Math.PI/2,i.add(_),i}function s_(n,e,t,i=0,r=2){const s=new Et;s.position.set(e,0,t),s.rotation.y=i;const a=Le(n.woodFurniture,13804394,.86),l=Le(n.woodFurniture,12488022,.88),c=Le(n.darkWood,9068088,.88),d=Le(null,4074012,.98),u=Le(null,5913894,.97),f=[Le(null,7311166,.92),Le(null,10135114,.92),Le(null,11897404,.92)],h=Le(null,14204010,.94),g=Le(n.castIron,12107974,.35,.7),x=Le(n.cardboard,12755050,.96),_=r>=2,m=_?1.9:1.05,p=1,R=.86,L=.09,w=_?[-m/2,0,m/2]:[-m/2,m/2];for(const Z of w)for(const X of[-p/2,p/2])s.add(ae(L,R+.1,L,c,Z,(R+.1)/2,X,.02));const B=.12,U=4;for(let Z=0;Z<U;Z++){const X=.09+Z*.2,j=Z%2===0?a:l;for(const te of[-p/2-.012,p/2+.012])s.add(ae(m+L,B,.045,j,0,X,te,.018));for(const te of[-m/2-.012,m/2+.012])s.add(ae(.045,B,p+L,j,te,X,0,.018));_&&s.add(ae(.04,B,p,l,0,X,0,.014,!1))}const A=_?[-m/4,m/4]:[0],P=_?m/2:m;if(A.forEach((Z,X)=>{const j=X===0?.78:.66;s.add(xt(.42,d,Z,j-.08,0,P*.95/.84,.55,p*.8/.84)),s.add(xt(.2,u,Z+.1,j+.08,.08,1.3,.5,1,!1));for(let te=0;te<7;te++){const ne=Z+Math.sin(te*2.3+X)*P*.34,ce=Math.cos(te*1.7+X*.8)*p*.28,oe=ae(.13,.018,.08,te%3===0?h:f[te%3],ne,j+.12+te%2*.02,ce,.006,!1,!1);oe.rotation.set(te%3*.25,te*.9,te%2*.3-.15),s.add(oe)}}),_){const Z=new Et;Z.position.set(-m/4,R+.08,-p/2-.02),Z.rotation.x=-1.05;for(let X=0;X<4;X++)Z.add(ae(m/2-.06,.035,.22,X%2?l:a,0,.02,.14+X*.24,.012));Z.add(ae(.06,.04,p-.02,c,-m/4+.1,.045,p/2,.01,!1)),Z.add(ae(.06,.04,p-.02,c,m/4-.1,.045,p/2,.01,!1)),s.add(Z);for(const X of[-m/4-.25,-m/4+.25])s.add(ut(.025,.025,.1,8,Le(null,12884552,.35,.6),X,R+.08,-p/2-.03,!1).rotateZ(Math.PI/2))}const S=new Et;S.position.set(m/2+.16,0,.22),S.rotation.z=-.26,S.rotation.x=.08,S.add(ut(.02,.024,1.35,8,a,0,.72,0)),S.add(ae(.16,.05,.04,g,0,.1,0,.012,!1));for(const Z of[-.06,-.02,.02,.06])S.add(ut(.008,.012,.26,6,g,Z,.02,0,!1));S.add(ae(.12,.035,.035,c,0,1.42,0,.012,!1)),s.add(S);const y=xt(.26,x,-m/2-.28,.24,p/2-.05,1,.95,.9);s.add(y),s.add(ut(.07,.11,.12,8,x,-m/2-.28,.5,p/2-.05,!1));const F=ut(.075,.075,.025,8,c,-m/2-.28,.47,p/2-.05,!1);return s.add(F),s.add(xt(.07,d,-m/2-.2,.03,p/2+.2,1.4,.35,1.1,!1)),s}function _u(n,e,t,i,r=0,s=2){const a=new Et;a.position.set(e,t,i),a.rotation.y=r;const l=Le(n.storybookPine,14859654,.84),c=Le(n.storybookPine,13146722,.86),d=Le(n.workbenchTop,15981746,.78),u=Le(n.woodFurniture,13212258,.86),f=Le(n.castIron,5210022,.42,.45),h=Le(null,14081506,.28,.8),g=Le(n.darkWood,11038782,.8),x=Le(null,14270602,.95),_=Le(n.storybookPine,15255702,.84),m=1.5,p=.07;a.add(ae(m+.08,.1,.05,c,0,1.78,.04,.02,!1));for(const X of[1.62,1.28]){a.add(ae(m,.075,.06,l,0,X,p,.02,!1));for(const j of[-.6,-.3,0,.3,.6]){const te=ut(.014,.014,.07,6,c,j,X,p+.05,!1);te.rotation.x=Math.PI/2,a.add(te)}}for(const X of[-m/2,m/2])a.add(ae(.06,.62,.045,c,X,1.46,.04,.015,!1));const R=new Et;R.position.set(-.46,1.6,p+.07),R.rotation.z=-.08;const L=ae(.56,.13,.014,h,.06,-.2,0,.004,!1);R.add(L);for(let X=0;X<9;X++)R.add(ae(.025,.025,.012,h,-.18+X*.058,-.275,0,.003,!1,!1));R.add(ae(.1,.2,.035,g,-.27,-.17,.004,.02,!1)),R.add(ae(.05,.08,.04,Le(null,3811868,.8),-.27,-.17,.006,.01,!1,!1)),a.add(R);const w=new Et;w.position.set(-.02,1.6,p+.07),w.add(ae(.035,.36,.03,g,0,-.2,0,.01,!1)),w.add(ae(.2,.065,.06,Le(n.castIron,6975608,.4,.6),.01,-.02,0,.015,!1)),a.add(w);const B=new Et;B.position.set(.28,1.6,p+.07),B.rotation.z=.12,B.add(ae(.04,.32,.02,h,0,-.19,0,.006,!1)),B.add(ae(.1,.08,.025,h,0,-.02,0,.012,!1)),B.add(ae(.08,.06,.025,h,0,-.36,0,.012,!1)),a.add(B);const U=new mt(new $r(.11,.032,8,18),x);U.position.set(.58,1.42,p+.08),U.castShadow=!0,a.add(U);const A=new mt(new $r(.075,.026,8,16),x);A.position.set(.58,1.42,p+.1),a.add(A),a.add(ut(.012,.012,.16,6,x,.6,1.2,p+.09,!1));for(const[X,j]of[[-.5,13208138],[-.36,11892284]])a.add(ae(.035,.12,.03,Le(null,j,.8),X,1.2,p+.07,.008,!1)),a.add(ae(.022,.14,.012,h,X,1.07,p+.07,.004,!1));a.add(ae(.24,.07,.08,c,.02,1.12,p+.08,.02,!1));const P=.84,S=ae(1.62,.13,.7,d,0,P,.5,.03);S.castShadow=!1,a.add(S);for(const X of[.32,.5,.68])a.add(ae(1.58,.006,.012,c,0,P+.066,X,.002,!1,!1));const y=Le(n.darkWood,9067060,.86);for(const X of[-.62,.62]){for(const j of[.24,.76]){const te=ae(.11,P-.05,.11,y,X+(X<0?-.04:.04)*(j>.5?1:.4),(P-.05)/2,j,.025);te.rotation.x=j>.5?-.1:.1,te.rotation.z=X<0?.08:-.08,a.add(te)}for(const j of[-1,1]){const te=ae(.05,.62,.045,y,X,.4,.5,.012);te.rotation.x=j*.72,a.add(te)}a.add(ae(.12,.06,.66,y,X,.05,.5,.015))}a.add(ae(1.24,.07,.08,y,0,.16,.5,.018)),a.add(ae(.26,.2,.07,f,-.52,P-.1,.88,.02)),a.add(ae(.26,.16,.06,f,-.52,P+0,.93,.02));const F=ut(.018,.018,.2,8,h,-.52,P-.08,.98,!1);F.rotation.x=Math.PI/2,a.add(F);const Z=ut(.012,.012,.26,8,h,-.52,P-.08,1.07,!1);Z.rotation.z=Math.PI/2,a.add(Z);for(const X of[-.65,-.39])a.add(xt(.025,g,X,P-.08,1.07,1,1,1,!1));if(a.add(ae(.5,.06,.16,_,.18,P+.095,.46,.012)),a.add(ae(.16,.05,.07,c,.52,P+.09,.66,.015,!1)),s>=1){for(let j=0;j<3;j++){const te=ae(.16,1.25-j*.08,.035,j%2?_:l,1.02+j*.05,(1.25-j*.08)/2,.2+j*.06,.008);te.rotation.x=-.2,te.rotation.z=-.06,a.add(te)}a.add(ae(.42,.2,.24,c,-1.02,.1,.62,.02)),a.add(ae(.44,.04,.26,l,-1.02,.22,.62,.012));const X=new mt(new $r(.07,.012,6,12,Math.PI),u);X.position.set(-1.02,.24,.62),a.add(X);for(let j=0;j<7;j++){const te=new mt(new $r(.035+j%3*.012,.009,5,10,Math.PI*1.4),Le(null,j%2?15850672:15124624,.9));te.position.set(-.3+j*.13,.012,1+Math.sin(j*1.9)*.16),te.rotation.set(Math.PI/2,0,j*.8),a.add(te)}}return{group:a,bench:S}}function a_(n,e,t,i){const r=new Et,s=e.maxX-e.minX,a=e.maxZ-e.minZ,l=(e.minX+e.maxX)*.5,c=(e.minZ+e.maxZ)*.5,d=Math.max(.16,t*.85),u=s<3.4,f=Le(n.storybookPine,14725232,.82),h=Le(n.storybookPine,13671516,.84),g=Le(n.storybookPine,12157516,.86),x=Le(null,16315626,.62),_=Le(null,7312296,.7),m=Le(null,15853260,.72),p=Le(null,12608826,.86),R=Le(null,4862498,.98),L=Le(null,5209402,.9),w=Le(null,14168618,.78),B=Le(null,13935690,.32,.68),U=new ci({color:16770736,emissive:16757844,emissiveIntensity:.9,roughness:.35}),A=Le(null,13218958,.95),P=ae(s,d,a,f,l,d/2,c,.03);r.add(P);const S=Math.max(3,Math.round(a/.22));for(let Ae=1;Ae<S;Ae++){const ze=e.minZ+a*Ae/S;r.add(ae(s-.06,.008,.018,h,l,d+.003,ze,.002,!1,!1))}r.add(ae(s+.04,.06,.07,g,l,d-.03,e.maxZ+.01,.015,!1));const y=u?1.25:1.9,F=3;for(let Ae=0;Ae<F;Ae++){const ze=d*((F-Ae)/F),q=e.maxZ+.16+Ae*.3;r.add(ae(y-Ae*0,ze,.3,Ae%2?h:f,i,ze/2,q,.025))}const Z=.92,X=(Ae,ze,q=!1)=>{const rt=q?Z+.12:Z;r.add(ae(.11,rt,.11,x,Ae,d+rt/2,ze,.025)),r.add(xt(.075,x,Ae,d+rt+.06,ze)),r.add(ae(.15,.04,.15,x,Ae,d+.02,ze,.01,!1))},j=(Ae,ze,q,rt)=>{const Mt=Math.hypot(q-Ae,rt-ze);if(Mt<.25)return;const _t=Math.abs(q-Ae)>Math.abs(rt-ze),H=(Ae+q)/2,nn=(ze+rt)/2;for(const[at,Be]of[[Z-.02,.07],[.16,.05]])r.add(_t?ae(Mt,Be,.06,x,H,d+at,nn,.015,!1):ae(.06,Be,Mt,x,H,d+at,nn,.015,!1));const vt=Math.max(1,Math.floor(Mt/.2));for(let at=1;at<vt;at++){const Be=at/vt,Ct=Ae+(q-Ae)*Be,Ve=ze+(rt-ze)*Be;r.add(ae(.045,Z-.2,.045,x,Ct,d+.16+(Z-.2)/2,Ve,.012,!1)),at%2===0&&r.add(xt(.035,x,Ct,d+Z*.55,Ve,1,1.3,1,!1))}},te=.1,ne=e.minX+te,ce=e.maxX-te,oe=e.minZ+te,be=e.maxZ-te;X(ne,oe),X(ne,be,!0),X(ce,oe),X(ce,be,!0),j(ne,oe,ne,be),j(ce,oe,ce,be);const Fe=y/2+.12,ye=i-Fe,De=i+Fe;ye-ne>.3&&(X(ye,be,!0),j(ne,be,ye,be)),ce-De>.3&&(X(De,be,!0),j(De,be,ce,be));const st=u?l:Math.max(e.minX+.95,ye-1.05);if(!u){const ze=e.minZ+.42;r.add(ae(1.35,.08,.42,_,st,d+.42,ze,.025));for(const rt of[-1.35/2+.08,1.35/2-.08])r.add(ae(.06,.4,.38,m,st+rt,d+.2,ze,.015));r.add(ae(1.35,.07,.05,m,st,d+.86,ze-.18,.015,!1)),r.add(ae(1.35,.06,.05,_,st,d+.62,ze-.18,.015,!1));const q=Math.max(3,Math.round(1.35/.16));for(let rt=0;rt<=q;rt++){const Mt=st-.675+.06+1.23*rt/q;r.add(ut(.018,.022,.4,6,m,Mt,d+.64,ze-.18,!1))}for(const rt of[-1.35/2+.04,1.35/2-.04])r.add(ae(.05,.5,.05,_,st+rt,d+.66,ze-.18,.012,!1))}if(u){const Ae=e.minX+.42,ze=c;r.add(ae(.34,.07,.78,_,Ae,d+.4,ze,.02));for(const q of[-.3,.3])r.add(ae(.3,.38,.05,m,Ae,d+.19,ze+q,.012));r.add(ae(.05,.42,.78,m,Ae-.15,d+.64,ze,.012,!1)),r.add(ae(.05,.06,.8,_,Ae-.15,d+.86,ze,.012,!1))}const de=(Ae,ze)=>{r.add(ut(.16,.12,.24,10,p,Ae,d+.12,ze)),r.add(ut(.175,.175,.05,10,p,Ae,d+.25,ze,!1)),r.add(ut(.14,.14,.02,10,R,Ae,d+.27,ze,!1)),r.add(xt(.17,L,Ae,d+.36,ze,1.1,.7,1.1));for(let q=0;q<5;q++){const rt=q*1.3;r.add(xt(.055,w,Ae+Math.cos(rt)*.11,d+.44+q%2*.03,ze+Math.sin(rt)*.11,1,.8,1,!1))}};de(ye-.28,be-.3),de(De+.28,be-.3);const Se=u?.8:1.05;r.add(ae(Se,.018,.46,A,i,d+.012,e.minZ+.42,.006,!1,!0));for(const Ae of[-.14,0,.14])r.add(ae(Se-.12,.006,.05,Le(null,Ae===0?9194042:7307148,.95),i,d+.024,e.minZ+.34+Ae,.002,!1,!1));const ke=ce-.32,Ce=be-.22;return r.add(ut(.035,.045,1.55,8,Le(n.darkWood,4863012,.8),ke,d+.78,Ce)),r.add(ae(.2,.04,.2,B,ke,d+1.56,Ce,.01,!1)),r.add(ae(.17,.24,.17,U,ke,d+1.7,Ce,.03,!1)),r.add(ae(.22,.05,.22,B,ke,d+1.84,Ce,.012,!1)),r.add(xt(.035,B,ke,d+1.9,Ce,1,1,1,!1)),{group:r,deck:P}}const xc=new kc({color:3876632,transparent:!0,opacity:.24});function we(n,e=16777215,t=.9,i=.04){return new ci({map:n??void 0,color:e,roughness:t,metalness:i})}function xe(n,e,t,i,r=0,s=0,a=0,l=!0,c=!0,d=!0){const u=new Ci(n,e,t),f=new mt(u,i);return f.position.set(r,s,a),f.castShadow=c,f.receiveShadow=d,l&&f.add(new lf(new Np(u),xc)),f}function At(n,e,t,i,r,s=0,a=0,l=0,c=!0){const d=new mt(new qs(n,e,t,i),r);return d.position.set(s,a,l),d.castShadow=c,d.receiveShadow=!0,d}function Jo(n){const e=new Set;for(n.traverse(t=>{if(t instanceof mt||t instanceof lf){t.geometry&&t.geometry.dispose();const i=t.material;Array.isArray(i)?i.forEach(r=>{r!==xc&&e.add(r)}):i&&i!==xc&&e.add(i)}}),e.forEach(t=>t.dispose());n.children.length>0;)n.remove(n.children[0])}function vu(n,e,t){let i=[[n,e]];for(const r of t){const s=r.pos-r.width*.5,a=r.pos+r.width*.5,l=[];for(const[c,d]of i)a<=c||s>=d?l.push([c,d]):(s>c+.06&&l.push([c,s]),a<d-.06&&l.push([a,d]));i=l}return i}function o_(n,e,t,i,r=1,s){const a=new Et;if(a.position.set(e,0,t),a.scale.setScalar(r),i==="spruce"){a.add(At(.14,.22,1.8,7,we(n.darkWood,6045224),0,.9,0));const l=we(n.spruceFoliage,4943433,.94);for(let c=0;c<3;c++){const d=new mt(new $s(1.45-c*.32,1.85-c*.2,8),l);d.position.y=1.9+c*1.1,d.castShadow=!0,d.receiveShadow=!0,a.add(d),s.push({mesh:d,kind:"spruce"})}}else{a.add(At(.11,.16,2.5,7,we(n.birchBark,15920610),0,1.25,0));const l=we(n.birchFoliage,8299094,.92);for(const[c,d,u,f]of[[0,3,0,1.25],[-.65,2.55,.35,.85],[.6,2.6,-.25,.9]]){const h=new mt(new Ks(f,1),l);h.position.set(c,d,u),h.castShadow=!0,h.receiveShadow=!0,a.add(h),s.push({mesh:h,kind:"birch"})}}return a}function Qo(n,e,t=1.6){const i=new Et,r=1.05,s=1.8,a=(l,c,d,u,f=!1)=>{const h=Math.hypot(d-l,u-c),g=Math.max(2,Math.round(h/s));for(let m=0;m<=g;m++){const p=m/g,R=l+(d-l)*p,L=c+(u-c)*p;f&&Math.abs(p-.5)*h<t*.5||i.add(xe(.11,r,.11,e,R,r*.5,L,!1))}const x=Math.atan2(u-c,d-l),_=(m,p)=>{const R=l+(d-l)*((m+p)*.5),L=c+(u-c)*((m+p)*.5),w=h*(p-m);if(!(w<.2))for(const B of[.42,.82]){const U=xe(w,.08,.06,e,R,B,L,!1);U.rotation.y=-x,i.add(U)}};if(f&&h>t+.5){const m=t*.5/h;_(0,.5-m),_(.5+m,1)}else _(0,1)};return a(n.minX,n.minZ,n.maxX,n.minZ,!1),a(n.minX,n.maxZ,n.maxX,n.maxZ,!0),a(n.minX,n.minZ,n.minX,n.maxZ,!1),a(n.maxX,n.minZ,n.maxX,n.maxZ,!1),i}function l_(n,e,t="farm_1_courtyard",i,r){const s=Qs(t),a=Hs(t),l=new Et;l.name="BlueprintWorld_"+s.id,Kx(s);const c=[],d=[],u=[],f=new Map,h=new Map,g=new Zx,x=new Map,_=new Map,m=new Map,p={},R=new Set,L=[],w=[],B=[];let U=null,A=null,P=null,S=[],y=0;const F={...Bn(2),...i??{}},Z=new Map;for(const v of s.rooms)if(v.kind==="flex"){const C=r==null?void 0:r[v.id];Z.set(v.id,{role:(C==null?void 0:C.role)??v.defaultRole,tier:(C==null?void 0:C.tier)??2})}const X=s.groundStyle==="urban_cobble",j=X?we(n.stoneFoundation,10196363,.95):we(n.summerTerrain,s.groundStyle==="suburban_lawn"?14213828:16777215,.96),te=n.baseFacades[s.id]??n.faluRed,ne=we(te,16777215,.88),ce=we(n.cleanPlaster,s.trimColor,.84);we(n.kitchenWallpaper,15391942,.9);const oe=s.groundStyle==="suburban_lawn"||X?13939346:13215882,be=we(n.roofShingle,oe,.88),Fe=we(n.stoneFoundation,11051156,.94),ye=we(n.woodFurniture,13212776,.86),De=we(n.darkWood,10121288,.88),st=we(n.castIron,3750976,.65,.35),de=we(null,12098676,.96),Se=we(null,9334602,.96),ke=we(null,6045222,.98),Ce=we(null,6196282,.92),Ae=new ci({color:15755288,roughness:.55,metalness:.1,emissive:3674624,emissiveIntensity:.35}),ze=new mt(new Gn(78,68),j);if(ze.rotation.x=-Math.PI/2,ze.position.y=0,ze.receiveShadow=!0,ze.name="ground-plane",l.add(ze),c.push(ze),s.outdoor.courtyardRect){const v=s.outdoor.courtyardRect,C=v.maxX-v.minX,N=v.maxZ-v.minZ,G=s.groundStyle==="hillside"?.14:.02,I=xe(C,.04,N,de,(v.minX+v.maxX)*.5,G,(v.minZ+v.maxZ)*.5,!1,!1,!0);l.add(I),c.push(I)}if(s.outdoor.porch){const v=s.outdoor.porch,C=v.maxX-v.minX,N=v.maxZ-v.minZ,G=(v.minX+v.maxX)*.5,I=(v.minZ+v.maxZ)*.5,ge=xe(C,s.floorY*.85,N,ye,G,s.floorY*.425,I,!0);l.add(ge),c.push(ge);const pe=s.id==="house_3_veranda"?-1.4:G,ve=a_(n,v,s.floorY,pe);l.add(ve.group)}if(s.groundStyle==="suburban_lawn"){const v=s.outdoor.frontFence.z+1.8;l.add(xe(48,.03,2.6,we(null,7105124,.94),0,.015,v,!1,!1,!0))}if(X){const v=s.outdoor.frontFence.z+2.2;l.add(xe(52,.03,3.4,we(null,6052696,.94),0,.015,v,!1,!1,!0)),l.add(xe(52,.05,1.3,we(n.stoneFoundation,12104100,.92),0,.025,s.outdoor.frontFence.z+.65,!1,!1,!0));for(const I of[-10.6,10.6])l.add(At(.06,.09,3.3,8,st,I,1.65,s.outdoor.frontFence.z+.75)),l.add(xt(.2,new ci({color:16771252,emissive:16758861,emissiveIntensity:.85,roughness:.4}),I,3.42,s.outdoor.frontFence.z+.75,1,1.15,1,!1));const C=we(n.cleanPlaster,12089954,.9),N=we(n.cleanPlaster,13087882,.9);l.add(ae(4.2,4.4,16,C,-19.2,2.2,-1.2,.06)),l.add(ae(4.6,.25,16.5,be,-19.2,4.5,-1.2,.04)),l.add(ae(4.2,4.2,16,N,19.2,2.1,-1.2,.06)),l.add(ae(4.6,.25,16.5,be,19.2,4.3,-1.2,.04));const G=Math.min(-11.4,s.yardBounds.minZ-.6);for(let I=-12;I<=12;I+=3)l.add(xt(.75,we(null,4943426,.94),I,.55,G,1.4,.9,.85))}if(s.outdoor.urbanPatio){const v=s.outdoor.urbanPatio,C=v.maxX-v.minX,N=v.maxZ-v.minZ,G=(v.minX+v.maxX)*.5,I=(v.minZ+v.maxZ)*.5,ge=ae(C,.14,N,we(n.storybookPine,12754548,.88),G,.07,I,.03,!1,!0);l.add(ge),c.push(ge);const pe=.72,ve=(Pe,Me,Re,it)=>{const ht=Math.hypot(Re-Pe,it-Me),Ie=Math.atan2(it-Me,Re-Pe),He=xe(ht,.06,.06,st,(Pe+Re)*.5,pe,(Me+it)*.5,!1);He.rotation.y=-Ie,l.add(He);const Qe=Math.max(2,Math.round(ht/1.4));for(let ot=0;ot<=Qe;ot++){const $t=ot/Qe;l.add(xe(.05,pe,.05,st,Pe+(Re-Pe)*$t,pe*.5,Me+(it-Me)*$t,!1))}};ve(v.minX,v.minZ,v.maxX,v.minZ),ve(v.maxX,v.minZ,v.maxX,v.maxZ)}for(const v of s.outdoor.dirtLanes??[]){const C=v.maxX-v.minX,N=v.maxZ-v.minZ,G=xe(C,.03,N,Se,(v.minX+v.maxX)*.5,.015,(v.minZ+v.maxZ)*.5,!1,!1,!0);l.add(G),c.push(G)}if(s.groundStyle==="hillside"){const v=xe(24,.18,15.5,we(n.summerTerrain,14209716,.96),-.5,.09,-4,!1,!1,!0);l.add(v),c.push(v)}if(s.outdoor.stoneTerraces){const v=we(n.mossyStone,9407101,.95);for(const C of s.outdoor.stoneTerraces){const N=Math.hypot(C.x2-C.x1,C.z2-C.z1),G=Math.atan2(C.z2-C.z1,C.x2-C.x1),I=xe(N,C.height,.55,v,(C.x1+C.x2)*.5,C.height*.5,(C.z1+C.z2)*.5,!0);I.rotation.y=-G,l.add(I)}}if(s.outdoor.streamCreek){const v=s.outdoor.streamCreek,C=v.xMax-v.xMin,N=v.zMax-v.zMin,G=(v.xMin+v.xMax)*.5,I=(v.zMin+v.zMax)*.5;l.add(xe(C+1,.06,N,we(n.mossyStone,6056024,.95),G,.01,I,!1,!1,!0));const ge=new ci({color:3900584,roughness:.22,metalness:.18,emissive:1060932,emissiveIntensity:.3});U=new mt(new Gn(C,N),ge),U.rotation.x=-Math.PI/2,U.position.set(G,.06,I),l.add(U);for(let pe=0;pe<14;pe++){const ve=v.zMin+1.5+pe*2,Pe=v.xMax-.15+(pe%3-1)*.22,Me=new mt(new Ks(.28+pe%3*.08,0),we(n.mossyStone,8882562));Me.position.set(Pe,.12,ve),Me.scale.set(1.2,.55,1),l.add(Me)}}for(const v of s.outdoor.trees)l.add(o_(n,v.x,v.z,v.kind,v.scale??1,L));const q=s.floorY,rt=s.wallHeight,Mt=.22;for(const v of s.houseFootprints){const C=v.maxX-v.minX+.35,N=v.maxZ-v.minZ+.35;l.add(xe(C,q,N,Fe,(v.minX+v.maxX)*.5,q*.5,(v.minZ+v.maxZ)*.5,!0))}const _t=(v,C)=>{const N=v.bounds,G=(N.minX+N.maxX)*.5,I=(N.minZ+N.maxZ)*.5,ge=C==="N"?{x:G,z:N.minZ-.35}:C==="S"?{x:G,z:N.maxZ+.35}:C==="W"?{x:N.minX-.35,z:I}:{x:N.maxX+.35,z:I};return s.rooms.some(pe=>pe.id!==v.id&&ge.x>=pe.bounds.minX&&ge.x<=pe.bounds.maxX&&ge.z>=pe.bounds.minZ&&ge.z<=pe.bounds.maxZ)},H={wood:we(n.pineFloor,15258804,.88),checkered:we(n.pineFloor,14206630,.85),tile:we(n.stoneFoundation,13225928,.82),barn_plank:we(n.dustyFloor,12097128,.94)},nn=n.baseWallpapers[s.id]??n.bedroomWallpaper,vt=v=>v.kind==="barn"||v.defaultRole==="workshop"?we(n.workshopWall,15919318,.9):we(nn,16777215,.88),at=new Set;for(const v of s.rooms){const C=v.bounds,N=C.maxX-C.minX,G=C.maxZ-C.minZ,I=(C.minX+C.maxX)*.5,ge=(C.minZ+C.maxZ)*.5,pe=xe(N,.06,G,H[v.floorStyle],I,q,ge,!1,!1,!0);if(pe.name="floor-"+v.id,l.add(pe),c.push(pe),v.floorStyle==="checkered"){const Me=ae(Math.min(2.6,N*.58),.016,Math.min(1.6,G*.44),we(n.ragRug,16777215,.95),I,q+.038,ge+.28,.008,!1,!0);l.add(Me)}const ve=vt(v),Pe=Me=>{const Re=_t(v,Me);if(Re&&(Me==="S"||Me==="E"))return;const it=Me==="N"?C.minZ:Me==="S"?C.maxZ:Me==="W"?C.minX:C.maxX,ht=Me+"_"+Math.round(it*10)+"_"+v.id;if(at.has(ht))return;at.add(ht);const Ie=v.doorways.filter(ot=>ot.wall===Me),He=!Re&&Me==="S",Qe=He?.62:Re?2.05:rt;if(Me==="N"||Me==="S"){const ot=Me==="N"?C.minZ:C.maxZ,$t=vu(C.minX,C.maxX,Ie),fn=Re?[ce,ce,ce,ce,ve,ve]:Me==="N"?[ne,ne,ce,ne,ve,ne]:[ne,ne,ce,ne,ne,ve];for(const[Tt,Jt]of $t){const rn=Jt-Tt;if(rn<.08)continue;const Ft=(Tt+Jt)*.5;if(l.add(xe(rn,Qe,Mt,fn,Ft,q+Qe*.5,ot,!0)),He)l.add(ae(rn,.08,Mt+.06,ce,Ft,q+Qe+.03,ot,.02,!1));else if(!Re&&Me==="N"&&rn>=2){const Vt=e_(n,Math.min(1.25,rn*.44),1.02,v.kind!=="barn");Vt.position.set(Ft,q+Qe*.58,ot+Mt*.42),l.add(Vt)}else if(Re&&Me==="N"&&rn>=1.8&&v.kind!=="barn"){const Vt=t_(n,v.defaultRole==="kitchen"?"cottage":"botanical",.68,.52);Vt.position.set(Ft,q+1.48,ot+Mt*.52),l.add(Vt)}}for(const Tt of Ie)Tt.isExterior&&Me==="S"&&(l.add(ae(Tt.width+.45,q*.55,.55,De,Tt.pos,q*.28,ot+.32,.03)),l.add(ae(Tt.width+.55,q*.28,.38,De,Tt.pos,q*.14,ot+.72,.025)))}else{const ot=Me==="W"?C.minX:C.maxX,$t=vu(C.minZ,C.maxZ,Ie),fn=Re?[ve,ve,ce,ce,ce,ce]:Me==="W"?[ve,ne,ce,ne,ne,ne]:[ne,ve,ce,ne,ne,ne];for(const[Tt,Jt]of $t){const rn=Jt-Tt;rn<.08||l.add(xe(Mt,Qe,rn,fn,ot,q+Qe*.5,(Tt+Jt)*.5,!0))}}};Pe("N"),Pe("S"),Pe("W"),Pe("E")}for(const v of s.houseFootprints){const C=v.maxX-v.minX;for(const[G,I,ge]of[[v.minX,v.minZ,rt],[v.maxX,v.minZ,rt],[v.minX,v.maxZ,.75],[v.maxX,v.maxZ,.75]])l.add(xe(.18,ge,.18,ce,G,q+ge*.5,I,!1));if(!s.houseFootprints.some(G=>G!==v&&Math.abs(G.maxZ-v.minZ)<.25&&G.maxX>v.minX+.2&&G.minX<v.maxX-.2)){const G=xe(C+.7,.16,1.45,be,(v.minX+v.maxX)*.5,q+rt+.32,v.minZ-.15,!0);G.rotation.x=-.35,l.add(G),w.push(G)}}const Be=new Map;for(const v of Jn){const C=new Et;C.name="bldg-"+v.key,l.add(C),Be.set(v.key,C)}const Ct=s.rooms.find(v=>v.id==="kitchen"),Ve=s.rooms.find(v=>v.id==="washroom"),D=s.rooms.find(v=>v.id==="hallway"),b=s.rooms.find(v=>v.id==="barn_wing"),ee=new Set(vf(s).map(v=>v.key));function he(v){const C=Be.get(v);if(!C||(Jo(C),!ee.has(v)))return;const N=F[v];if(v==="kitchen"){const G=Ct.bounds,I=(G.minX+G.maxX)*.5,ge=(G.minZ+G.maxZ)*.5,pe=F.generator>=1,ve=G.minX+1.05,Pe=G.minZ+.58,Me=N>=1&&(N===1||pe),{group:Re,bodyMesh:it}=i_(n,ve,q,Pe,Me,N===2);C.add(Re);const ht=G.minX+2.55,Ie=G.minZ+.55,He=ae(1.48,.84,.68,we(n.storybookPine,13212776,.84),ht,q+.42,Ie,.04);C.add(He),C.add(ae(1.54,.07,.72,we(n.woodFurniture,14201214,.8),ht,q+.85,Ie,.02)),N>=1&&(C.add(ae(.52,.045,.36,we(null,14860170),ht-.18,q+.9,Ie+.04,.015,!1)),C.add(At(.08,.1,.22,10,we(null,14214378,.4),ht+.42,q+.98,Ie-.08)),C.add(At(.06,.06,.14,8,we(null,13125686,.5),ht+.22,q+.95,Ie-.14))),N>=2&&C.add(ae(1.44,.92,.38,we(n.allmogeCupboard,16777215,.82),ht,q+1.92,G.minZ+.28,.04));const Qe=I+.25,ot=ge+.55,$t=ae(1.58,.1,.94,we(n.storybookPine,13146724,.82),Qe,q+.72,ot,.03);C.add($t),C.add(ae(1.56,.018,.34,we(n.curtainCheck,16777215,.92),Qe,q+.775,ot,.008,!1));for(const[Ft,Vt]of[[-.64,-.34],[.64,-.34],[-.64,.34],[.64,.34]])C.add(At(.045,.038,.72,8,De,Qe+Ft,q+.36,ot+Vt,!1));P=new Et,P.add(At(.22,.18,.18,12,we(null,12081202,.65),Qe,q+.87,ot)),P.add(At(.14,.12,.05,12,we(null,16116952,.45),Qe-.42,q+.8,ot+.1)),P.add(At(.14,.12,.05,12,we(null,16116952,.45),Qe+.42,q+.8,ot-.08)),P.visible=!1,C.add(P);const fn=[{id:"kitchen_chair_left",ox:-1.05,side:"L"},{id:"kitchen_chair_right",ox:1.05,side:"R"}];for(const Ft of fn){const Vt=ae(.44,.07,.44,ye,Qe+Ft.ox,q+.44,ot,.025),ai=Qe+Ft.ox+(Ft.side==="L"?-.18:.18),Ar=ae(.06,.14,.44,De,ai,q+.9,ot,.02);C.add(Vt,Ar);for(const T of[-.15,-.05,.05,.15])C.add(At(.016,.018,.44,6,De,ai,q+.66,ot+T,!1));for(const[T,$]of[[-.16,-.16],[.16,-.16],[-.16,.16],[.16,.16]])C.add(At(.024,.02,.44,6,De,Qe+Ft.ox+T,q+.22,ot+$,!1));C.updateMatrixWorld(!0),x.set(Ft.id,jr({id:Ft.id,tier:N,seatMesh:Vt,backMeshes:[Ar],tableTopMeshes:[$t,P],tableMesh:$t,seatFacing:"side"}))}S=[];for(let Ft=0;Ft<2;Ft++){const Vt=new Et,ai=Ft===0?-.35:.35,Ar=xe(.42,.07,.42,ye,Qe+ai,q+.44,ot+.72,!0),T=xe(.42,.5,.07,De,Qe+ai,q+.7,ot+.9,!0);Vt.add(Ar,T),Vt.visible=Ft<y,C.add(Vt),S.push(Vt)}C.updateMatrixWorld(!0),_.set("stove",mr({id:"stove",tier:N,worktopMesh:it,standSide:"front",standClearance:.58})),_.set("counter",mr({id:"counter",tier:N,worktopMesh:He,standSide:"front",standClearance:.58}));const Tt=D.bounds,Jt=(Tt.minX+Tt.maxX)*.5,rn=(Tt.minZ+Tt.maxZ)*.5;C.add(ae(1.08,.56,.54,we(n.hallChestBlue,16777215,.84),Tt.minX+.82,q+.28,Tt.minZ+.46,.04)),C.add(ae(.95,.08,.24,De,Tt.minX+.82,q+1.68,Tt.minZ+.24,.02,!1)),C.add(ae(Math.min(2.1,(Tt.maxX-Tt.minX)*.56),.016,Math.min(1.15,(Tt.maxZ-Tt.minZ)*.48),we(n.braidedRug,16777215,.95),Jt,q+.038,rn,.008,!1,!0))}if(v==="wash_sauna"){const G=Ve.bounds,I=(G.minX+G.maxX)*.5,ge=(G.minZ+G.maxZ)*.5;if(N===0)C.add(At(.22,.18,.32,10,ye,I,q+.16,ge));else if(N===1)C.add(xe(.85,.52,.52,ye,I,q+.26,G.minZ+.45,!0)),C.add(At(.24,.2,.18,12,we(null,14213348),I,q+.58,G.minZ+.45));else{const ve=Math.min(1.48,(G.maxX-G.minX)*.72),Pe=we(null,15920868,.38,.08),Me=we(null,13935690,.35,.65);C.add(ae(ve,.54,.74,Pe,I,q+.31,G.minZ+.58,.16)),C.add(ae(ve-.18,.08,.54,we(null,7057612,.22),I,q+.54,G.minZ+.58,.06,!1)),C.add(At(.03,.035,.22,8,Me,I-ve*.42,q+.66,G.minZ+.58,!1))}const pe=s.outdoor.sauna;if(pe){const ve=new Et;if(ve.position.set(pe.x,0,pe.z),ve.rotation.y=pe.rotY??0,N===0)ve.add(xe(2,.06,1.8,Se,0,.03,0,!1));else if(N===1)ve.add(xe(1.6,.08,1.4,ye,0,.04,0,!0)),ve.add(xe(1.2,.45,.42,ye,0,.26,-.25,!0)),ve.add(At(.24,.2,.35,10,we(null,4945046),-.35,.65,-.25));else{ve.add(xe(2.6,1.95,2.2,De,0,.98,0,!0));const Pe=xe(3,.16,2.6,be,0,2.15,0,!0);Pe.rotation.x=.18,ve.add(Pe),w.push(Pe),ve.add(xe(.68,1.35,.08,ye,0,.68,1.12,!0)),ve.add(xe(.45,1.2,.45,Fe,.78,2.45,-.45,!0)),ve.add(xe(.48,.42,.06,new Yt({color:16761963}),-.78,1.15,1.12,!1))}C.add(ve)}else if(N===2&&!X){const ve=we(null,13076812,.85);C.add(xe(Math.min(1.4,(G.maxX-G.minX)*.55),.42,.48,ve,I,q+.21,G.maxZ-.45,!0)),C.add(At(.24,.26,.58,10,Fe,G.minX+.42,q+.29,G.maxZ-.45)),C.add(At(.18,.18,.08,10,new Yt({color:16747576}),G.minX+.42,q+.6,G.maxZ-.45))}}if(v==="barn_workshop"&&b){const G=b.bounds,I=(G.minX+G.maxX)*.5,ge=(G.minZ+G.maxZ)*.5,pe=we(null,14201430,.95);if(C.add(xe(.95,.55,.62,pe,G.maxX-.72,q+.28,G.minZ+.65,!0)),N>=1){const ve=_u(n,G.maxX-.1,q,ge+.2,-Math.PI/2,N);C.add(ve.group);const Pe=ve.bench;C.updateMatrixWorld(!0),_.set("workbench",mr({id:"workbench",tier:N,worktopMesh:Pe,standSide:"left",standClearance:.62}))}if(N>=2){C.add(xe(.55,.52,.42,st,I-.55,q+.26,G.minZ+.72,!0));const ve=G.minX+.72,Pe=G.maxZ-.85;C.add(xe(1.18,.82,.72,we(null,15659765,.35),ve,q+.41,Pe,!0));const Me=F.generator>=1?3729663:5592405;C.add(xe(.12,.06,.04,new Yt({color:Me}),ve+.35,q+.72,Pe+.38,!1))}}if(v==="crop_field"&&s.outdoor.cropField){const G=s.outdoor.cropField,I=G.bounds,ge=I.maxX-I.minX,pe=I.maxZ-I.minZ,ve=(I.minX+I.maxX)*.5,Pe=(I.minZ+I.maxZ)*.5;for(const[Me,Re]of[[I.minX,I.minZ],[I.maxX,I.minZ],[I.minX,I.maxZ],[I.maxX,I.maxZ]])C.add(xe(.1,.65,.1,De,Me,.32,Re,!1));if(N>=1){const Me=N===1?.55:1;C.add(xe(ge*Me,.06,pe*Me,ke,ve,.03,Pe,!1,!1,!0));const Re=N===1?Math.max(3,Math.floor(G.rows*.5)):G.rows,it=G.rowAxis==="x";for(let ht=0;ht<Re;ht++){const Ie=(ht+.5)/Re-.5;if(it){const He=Pe+Ie*pe*Me*.88;C.add(xe(ge*Me*.9,.14,.36,ke,ve,.09,He,!1)),C.add(xe(ge*Me*.86,N===2?.24:.12,.22,Ce,ve,.2,He,!1))}else{const He=ve+Ie*ge*Me*.88;C.add(xe(.36,.14,pe*Me*.9,ke,He,.09,Pe,!1)),C.add(xe(.22,N===2?.24:.12,pe*Me*.86,Ce,He,.2,Pe,!1))}}if(N===2&&G.irrigated){const ht=we(null,3900584,.3);C.add(xe(.24,.05,pe*.95,ht,I.minX+.15,.04,Pe,!1)),C.add(xe(ge*.92,.05,.22,ht,ve,.04,Pe,!1))}}}if(v==="cow_pasture"&&s.outdoor.cowPasture){const I=s.outdoor.cowPasture.bounds,ge=(I.minX+I.maxX)*.5,pe=(I.minZ+I.maxZ)*.5;if(N===0)for(const[ve,Pe]of[[I.minX,I.minZ],[I.maxX,I.minZ],[I.minX,I.maxZ],[I.maxX,I.maxZ]])C.add(xe(.12,.75,.12,De,ve,.38,Pe,!1));else C.add(Qo(I,De)),C.add(gu(n,ge-1.1,pe+.6,.4)),N===2&&(C.add(xu(n,ge+.6,I.minZ+1.55,3.6,2.2,1.9)),C.add(gu(n,ge+1.4,pe+1.1,-.8)))}if(v==="horse_paddock"&&s.outdoor.horsePaddock){const I=s.outdoor.horsePaddock.bounds,ge=(I.minX+I.maxX)*.5,pe=(I.minZ+I.maxZ)*.5;if(N===0)for(const[ve,Pe]of[[I.minX,I.minZ],[I.maxX,I.minZ],[I.minX,I.maxZ],[I.maxX,I.maxZ]])C.add(xe(.12,.75,.12,De,ve,.38,Pe,!1));else C.add(Qo(I,ye)),C.add(xu(n,ge-1.2,I.minZ+1.35,3,2,1.95)),C.add(n_(n,ge+.9,pe+.45,-.55)),C.add(xe(1.1,.42,.52,De,ge+2.4,.21,pe-.5,!0)),C.add(xe(.95,.08,.38,we(null,4951208,.25),ge+2.4,.4,pe-.5,!1))}if(v==="garden_greenhouse"&&s.outdoor.gardenGreenhouse){const I=s.outdoor.gardenGreenhouse.bounds,ge=I.maxX-I.minX,pe=I.maxZ-I.minZ,ve=(I.minX+I.maxX)*.5,Pe=(I.minZ+I.maxZ)*.5;if(N===0){C.add(xe(ge*.92,.05,pe*.9,ke,ve,.025,Pe,!1));for(const[Me,Re]of[[I.minX+.1,I.minZ+.1],[I.maxX-.1,I.minZ+.1],[I.minX+.1,I.maxZ-.1],[I.maxX-.1,I.maxZ-.1]])C.add(xe(.09,.55,.09,ye,Me,.28,Re,!1))}else if(N===1){const Me=ge>=4.2?3:2,Re=(ge-.5)/Me-.28;for(let it=0;it<Me;it++){const ht=I.minX+.35+Re*.5+it*(Re+.28);C.add(xe(Re,.34,pe*.82,ye,ht,.17,Pe,!0)),C.add(xe(Re-.14,.08,pe*.72,ke,ht,.33,Pe,!1)),C.add(xe(Re-.24,.2,pe*.62,Ce,ht,.44,Pe,!1))}}else if(X){const Me=ge>=3.2?2:1,Re=(ge-.3)/Me-.22,it=new ci({color:13954792,roughness:.2,transparent:!0,opacity:.48});for(let ht=0;ht<Me;ht++){const Ie=I.minX+.25+Re*.5+ht*(Re+.22);C.add(ae(Re,.42,pe*.86,ye,Ie,.21,Pe,.03)),C.add(ae(Re-.14,.1,pe*.72,ke,Ie,.4,Pe,.02,!1)),C.add(ae(Re-.22,.26,pe*.62,Ce,Ie,.54,Pe,.05,!1));const He=ae(Re-.06,.05,pe*.8,it,Ie,.72,Pe,.015,!1);He.rotation.x=.18,C.add(He)}}else{const Me=Math.min(ge*.94,5.4),Re=Math.min(pe*.92,2.5),it=new ci({color:13363426,roughness:.18,metalness:.1,transparent:!0,opacity:.52});C.add(xe(Me,.32,Re,De,ve,.16,Pe,!0)),C.add(xe(Me*.84,.22,Re*.32,ke,ve,.28,Pe-Re*.22,!1)),C.add(xe(Me*.8,.26,Re*.26,Ce,ve,.46,Pe-Re*.22,!1)),C.add(xe(Me*.84,.22,Re*.32,ke,ve,.28,Pe+Re*.22,!1)),C.add(xe(Me*.8,.26,Re*.26,Ce,ve,.46,Pe+Re*.22,!1)),C.add(xe(Me-.12,1.35,Re-.12,it,ve,.98,Pe,!1));const ht=xe(Me+.14,.08,Re*.58,it,ve,1.88,Pe-Re*.24,!1);ht.rotation.x=-.34;const Ie=xe(Me+.14,.08,Re*.58,it,ve,1.88,Pe+Re*.24,!1);Ie.rotation.x=.34,C.add(ht,Ie);for(const He of[ve-Me*.48,ve,ve+Me*.48])for(const Qe of[Pe-Re*.48,Pe+Re*.48])C.add(xe(.09,1.65,.09,ce,He,.85,Qe,!1));C.add(xe(Me+.1,.09,.09,ce,ve,2.08,Pe,!1))}}if(v==="chicken_coop"&&s.outdoor.chickenCoop){const G=s.outdoor.chickenCoop,I=new Et;if(I.position.set(G.x,0,G.z),I.rotation.y=G.rotY??0,N===0)I.add(xe(1.8,.05,1.6,Se,0,.025,0,!1));else if(N===1)I.add(xe(1.2,.95,1,ye,0,.48,0,!0)),I.add(Yr(-.8,.65,.5,15259832)),I.add(Yr(.7,.55,-.7,12085298));else{I.add(xe(1.75,1.35,1.35,ne,-.5,.68,-.35,!0));const ge=xe(2,.14,1.65,be,-.5,1.48,-.35,!0);ge.rotation.x=.2,I.add(ge),w.push(ge),I.add(Qo({minX:-1.5,maxX:1.8,minZ:-1.2,maxZ:1.4},ye,.8)),I.add(Yr(.6,.4,.3,15918280)),I.add(Yr(1.1,-.2,-1.2,12084272)),I.add(Yr(.2,.85,1.6,3877924)),I.add(Yr(-.6,.95,-.4,15258792))}C.add(I)}if(v==="well_water"){const G=s.outdoor.well;if(N===0)C.add(At(.22,.18,.35,10,ye,G.x,.18,G.z));else if(N===1){const I=we(null,3040394,.65);C.add(At(.38,.36,.88,12,I,G.x-.42,.44,G.z)),C.add(At(.38,.36,.88,12,I,G.x+.42,.44,G.z))}else C.add(At(.82,.88,.72,14,we(n.mossyStone,9604741),G.x,.36,G.z)),C.add(At(.62,.62,.08,14,we(null,3040384,.25),G.x,.68,G.z)),C.add(At(.1,.13,.95,8,st,G.x+.18,1.12,G.z)),C.add(xe(.55,.08,.08,st,G.x+.42,1.38,G.z,!1)),C.add(At(.2,.16,.32,10,ye,G.x-.55,.16,G.z+.65));if(s.outdoor.streamCreek){const I=s.outdoor.streamCreek.deckPos,ge=N>=2?2.6:1.8,pe=N>=2?2.2:1.6;C.add(xe(ge,.14,pe,ye,I.x-.8,.24,I.z,!0));for(const[ve,Pe]of[[-1.9,-.9],[-1.9,.9],[.2,-.9],[.2,.9]])C.add(At(.08,.09,.6,6,De,I.x+ve,.15,I.z+Pe));N>=2&&(C.add(xe(.14,1.65,.14,De,I.x-1.5,1.05,I.z-.75,!1)),C.add(xe(.14,1.65,.14,De,I.x-1.5,1.05,I.z+.75,!1)),C.add(xe(.16,.16,1.75,De,I.x-1.5,1.82,I.z,!1)),C.add(At(.22,.18,.34,10,ye,I.x-1.4,.48,I.z)))}}if(v==="root_cellar"&&s.outdoor.rootCellar){const G=s.outdoor.rootCellar,I=new Et;if(I.position.set(G.x,0,G.z),I.rotation.y=G.rotY??0,N===0)I.add(xe(1.6,.05,1.4,Se,0,.025,0,!1));else if(N===1){I.add(xe(.12,1.4,.12,ye,-.8,.7,0,!1)),I.add(xe(.12,1.4,.12,ye,.8,.7,0,!1)),I.add(xe(1.8,.1,.1,ye,0,1.32,0,!1));for(const ge of[-.45,0,.45])I.add(xe(.18,.36,.1,we(null,9190440),ge,1.05,0,!1))}else{const ge=new mt(new Js(1.55,12,8,0,Math.PI*2,0,Math.PI*.5),we(n.summerTerrain,7308360,.96));ge.scale.set(1.25,.82,1.05),ge.castShadow=!0,ge.receiveShadow=!0,I.add(ge),I.add(xe(1.15,1.15,.32,De,0,.58,1.25,!0)),I.add(xe(.82,.95,.12,ye,0,.5,1.4,!0))}C.add(I)}if(v==="latrine"&&s.outdoor.latrine){const G=s.outdoor.latrine;if(N===0){const I=new Et;I.position.set(G.x,0,G.z),I.rotation.y=G.rotY??0,I.add(xt(.42,Se,0,.08,0,1.3,.35,1,!1)),I.add(xt(.16,we(null,7311166,.92),.12,.2,.05,1.2,.4,1,!1)),C.add(I)}else C.add(s_(n,G.x,G.z,G.rotY??0,N))}if(v==="generator"){const G=s.outdoor.generator;if(A=null,C.add(xe(1.45,.12,1.15,Fe,G.x,.06,G.z,!0)),N>=1){const I=r_(n,G.x,G.z);C.add(I),A=I}if(N>=2)for(const I of s.outdoor.powerCables){for(let ge=0;ge<I.points.length-1;ge++){const pe=I.points[ge],ve=I.points[ge+1],Pe=Math.hypot(ve.x-pe.x,ve.z-pe.z);if(Pe<.05)continue;const Me=Math.atan2(ve.z-pe.z,ve.x-pe.x),Re=X?.18:s.groundStyle==="hillside"?.22:.06,it=xe(Pe,.08,.08,Ae,(pe.x+ve.x)*.5,Re,(pe.z+ve.z)*.5,!1,!1,!0);it.rotation.y=-Me,C.add(it),ge>0&&C.add(At(.08,.08,.09,8,st,pe.x,Re+.005,pe.z,!1))}I.wallPassThrough&&C.add(At(.11,.11,.22,8,st,I.wallPassThrough.x,.16,I.wallPassThrough.z))}}if(v==="lookout"&&s.outdoor.lookout){const G=s.outdoor.lookout,I=new Et;if(I.position.set(G.x,0,G.z),I.rotation.y=G.rotY??0,N===0)I.add(xe(1.3,.05,1.3,Se,0,.025,0,!1));else if(N===1){I.add(xe(1.45,.25,1.45,ye,0,.13,0,!0));for(const[ge,pe]of[[-.64,-.64],[.64,-.64],[-.64,.64],[.64,.64]])I.add(xe(.1,1.1,.1,De,ge,.65,pe,!1));I.add(xe(1.35,.08,.08,ye,0,1.05,.64,!1)),I.add(xe(.08,.08,1.35,ye,.64,1.05,0,!1))}else{for(const[pe,ve]of[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]])I.add(xe(.13,3.05,.13,De,pe,1.52,ve,!0));I.add(xe(1.65,.16,1.65,ye,0,1.55,0,!0)),I.add(xe(1.55,.58,.08,ye,0,1.92,.72,!0)),I.add(xe(1.55,.58,.08,ye,0,1.92,-.72,!0)),I.add(xe(.08,.58,1.55,ye,.72,1.92,0,!0)),I.add(xe(.08,.58,1.55,ye,-.72,1.92,0,!0));const ge=xe(1.95,.12,1.95,be,0,3.12,0,!0);ge.rotation.x=.16,I.add(ge),w.push(ge),I.add(xe(.07,1.65,.07,De,-.22,.82,.84,!1)),I.add(xe(.07,1.65,.07,De,.22,.82,.84,!1));for(let pe=0;pe<5;pe++)I.add(xe(.46,.05,.05,ye,0,.26+pe*.3,.84,!1))}C.add(I)}if(v==="fence_gate"){const G=s.outdoor.frontFence;if(N>=1){const I=N===1?ye:De,ge=G.gateX-G.gateWidth*.5,pe=G.gateX+G.gateWidth*.5,ve=(Me,Re)=>{const it=Re-Me;if(it<.4)return;const ht=Math.max(2,Math.round(it/1.8));for(let Ie=0;Ie<=ht;Ie++){const He=Me+it*Ie/ht;C.add(xe(.12,N===2?1.15:.92,.12,I,He,.55,G.z,!1))}for(const Ie of[.38,.78])C.add(xe(it,.09,.06,I,(Me+Re)*.5,Ie,G.z,!1))},Pe=(Me,Re,it)=>{const ht=Math.abs(it-Re);if(ht<.4)return;const Ie=Math.min(Re,it),He=Math.max(2,Math.round(ht/1.8));for(let Qe=0;Qe<=He;Qe++){const ot=Ie+ht*Qe/He;C.add(xe(.12,N===2?1.15:.92,.12,I,Me,.55,ot,!1))}for(const Qe of[.38,.78])C.add(xe(.06,.09,ht,I,Me,Qe,(Re+it)*.5,!1))};if(ve(G.xMin,ge),ve(pe,G.xMax),G.leftReturnZ!==void 0&&Pe(G.xMin,G.leftReturnZ,G.z),G.rightReturnZ!==void 0&&Pe(G.xMax,G.rightReturnZ,G.z),C.add(xe(.22,1.48,.22,De,ge,.74,G.z,!0)),C.add(xe(.22,1.48,.22,De,pe,.74,G.z,!0)),N===2){const Me=G.gateWidth*.46,Re=xe(Me,.95,.08,ye,ge+Me*.42,.58,G.z-.35,!0);Re.rotation.y=.55;const it=xe(Me,.95,.08,ye,pe-Me*.42,.58,G.z-.35,!0);it.rotation.y=-.55,C.add(Re,it)}}}}const me=new Map;for(const v of s.rooms)if(v.kind==="flex"){const C=new Et;C.name="flex-"+v.id,l.add(C),me.set(v.id,C)}function ue(){const v=[];for(const C of h.values())v.push(...C);jx(v)}function Y(v){const C=s.rooms.find(Ie=>Ie.id===v),N=me.get(v),G=Z.get(v);if(!C||!N||!G)return;Jo(N);const I=C.bounds,ge=(I.minX+I.maxX)*.5,pe=(I.minZ+I.maxZ)*.5,ve=I.maxX-I.minX,Pe=I.maxZ-I.minZ,{role:Me,tier:Re}=G,it=[],ht=[];if(Me==="empty")N.add(ae(.55,.44,.52,we(n.cardboard,13149298),I.minX+.55,q+.22,I.minZ+.55,.03)),N.add(ae(.42,.32,.42,we(n.cardboard,12096096),I.minX+.58,q+.6,I.minZ+.52,.03));else if(Me==="quarters"){const Ie=ge+Math.min(.42,ve*.11),He=I.minZ+Math.min(1.02,Pe*.36),Qe=Math.min(1.58,ve*.46),ot=Math.min(1.26,Pe*.42),$t=Re===2?n.quiltT2Folk:Re===1?n.quiltT1Patchwork:n.quilt,fn=ae(Qe,Re===0?.22:.4,ot,we(n.storybookPine,12158804,.84),Ie,q+(Re===0?.11:.2),He,.04),Tt=ae(Qe-.1,.2,ot-.1,we($t,16777215,.92),Ie,q+(Re===0?.25:.46),He,.08),Jt=xt(.22,we(n.pillowLinen,16446955,.9),Ie,q+(Re===0?.37:.58),He-ot*.3,Qe*.28/.22,.45,.72);if(N.add(fn,Tt,Jt),Re>=1){N.add(ae(Qe+.06,.78,.09,De,Ie,q+.56,He-ot*.5,.03));for(const Vt of[Ie-Qe*.5,Ie+Qe*.5])N.add(xt(.065,De,Vt,q+.98,He-ot*.5));const Ft=Math.max(I.minX+.42,Ie-Qe*.5-.36);N.add(ae(.48,.54,.44,we(n.storybookFolkDrawerT2,16777215,.85),Ft,q+.27,He-.22,.03)),N.add(jo(n,Ft,q+.54,He-.22,.95)),N.add(ae(Math.min(1.9,ve*.56),.016,Math.min(1.25,Pe*.36),we(n.ragRug,16777215,.95),ge,q+.036,pe+.36,.008,!1,!0))}Re>=2&&N.add(ae(.92,1.48,.36,we(n.bookshelfTex,16777215,.86),I.minX+.62,q+.74,I.minZ+.3,.03)),N.updateMatrixWorld(!0);const rn=hc({id:"bed",tier:Re,mattressMesh:Tt,backMeshes:[fn],frontMeshes:[Jt],headSide:"left"});m.set("bed",rn),it.push({id:"bed",baseId:s.id,buildingId:v,zone:"bedroom",minTier:0,verb:"rest",icon:"rest",label:"Säng ("+C.label+")",actionLabel:()=>"Vila i sängen",activeToast:()=>"Vilar ut i "+C.label+"...",coldMessage:"Sängen är redo",standPos:{x:Ie,z:Math.min(I.maxZ-.45,He+ot*.5+.45)},faceTarget:{x:Ie,z:He},iconPos:{x:Ie,y:q+1.4,z:He},hitMeshes:[fn,Tt],occupantId:null})}else if(Me==="infirmary"){const Ie=ge-.3,He=I.minZ+Math.min(.96,Pe*.35),Qe=ae(1.38,.34,.82,ye,Ie,q+.17,He,.03),ot=ae(1.3,.18,.74,we(null,15922418,.88),Ie,q+.41,He,.07),$t=xt(.18,we(n.pillowLinen,16777215,.9),Ie-.42,q+.52,He,.9,.45,1.35),fn=ae(.28,.025,.08,new Yt({color:13118246}),Ie+.12,q+.51,He,.008,!1),Tt=ae(.08,.025,.28,new Yt({color:13118246}),Ie+.12,q+.51,He,.008,!1);if(N.add(Qe,ot,$t,fn,Tt),Re>=1){const Jt=I.maxX-.65;N.add(ae(.86,1.25,.34,we(null,15265e3,.75),Jt,q+.63,I.minZ+.3,.03)),N.add(At(.045,.045,.14,8,we(null,12085284,.35),Jt-.16,q+1.32,I.minZ+.3,!1)),N.add(At(.045,.045,.16,8,we(null,3897938,.35),Jt+.02,q+1.33,I.minZ+.3,!1)),N.add(jo(n,Jt+.22,q+1.26,I.minZ+.3,.85)),N.add(ae(Math.min(1.6,ve*.5),.015,Math.min(1.1,Pe*.34),we(n.ragRugT1,16777215,.95),ge,q+.036,pe+.38,.008,!1,!0))}Re>=2&&N.add(ae(.08,1.38,1.15,we(n.pillowLinen,16183524,.9),Math.min(I.maxX-.35,Ie+.95),q+.69,He+.15,.02)),it.push({id:"bed",baseId:s.id,buildingId:v,zone:"bedroom",minTier:0,verb:"rest",icon:"rest",label:"Sjukstuga ("+C.label+")",actionLabel:()=>"Vila & plåstra om",activeToast:()=>"Vilar & läker i sjukstugan...",coldMessage:"Sjukstugan är redo",standPos:{x:Ie,z:Math.min(I.maxZ-.45,He+.78)},faceTarget:{x:Ie,z:He},iconPos:{x:Ie,y:q+1.4,z:He},hitMeshes:[ot,Qe],occupantId:null})}else if(Me==="radio"){const Ie=ge,He=I.minZ+.56,Qe=ae(1.32,.08,.6,we(n.storybookPine,12751454,.84),Ie,q+.72,He,.025);for(const[Ft,Vt]of[[-.56,-.22],[.56,-.22],[-.56,.22],[.56,.22]])N.add(At(.032,.026,.72,8,De,Ie+Ft,q+.36,He+Vt,!1));const ot=ae(.58,.36,.3,we(n.radioFront,16777215,.78),Ie,q+.94,He-.08,.04),$t=At(.012,.018,.78,6,st,Ie+.23,q+1.42,He-.12,!1),fn=ae(.24,.075,.02,new Yt({color:Re>=1?16763490:6049602}),Ie,q+.94,He+.065,.008,!1,!1);N.add(ae(.32,.24,.22,st,Ie-.42,q+.12,He,.02)),Re>=1&&(N.add(ae(.58,.36,.04,we(null,2374492,.25,.45),Ie-.48,q+1.38,I.minZ+.16,.01,!1)),N.add(ae(Math.min(1.85,ve*.52),.016,Math.min(1.15,Pe*.36),we(n.braidedRug,16777215,.95),Ie,q+.036,He+.78,.008,!1,!0))),N.add(Qe,ot,$t,fn);const Tt=new mt(new js(.12,.16,20),new Yt({color:16767083,transparent:!0,opacity:Re>=1?.52:0,side:wn}));Tt.position.set(Ie+.23,q+1.8,He-.12),N.add(Tt),B.push(Tt);const Jt=ae(.42,.07,.42,ye,Ie,q+.44,He+.62,.025);for(const[Ft,Vt]of[[-.15,-.15],[.15,-.15],[-.15,.15],[.15,.15]])N.add(At(.022,.018,.44,6,De,Ie+Ft,q+.22,He+.62+Vt,!1));N.add(Jt);const rn=[];if(Re>=2){const Ft=ae(.44,.14,.06,De,Ie,q+.88,He+.8,.02);N.add(Ft),rn.push(Ft);for(const Vt of[-.14,-.05,.05,.14]){const ai=At(.015,.017,.42,6,De,Ie+Vt,q+.66,He+.8,!1);N.add(ai),rn.push(ai)}}N.updateMatrixWorld(!0),x.set("radio_seat",jr({id:"radio_seat",tier:Re,seatMesh:Jt,backMeshes:rn,tableTopMeshes:[Qe],tableMesh:Qe,seatFacing:"north"})),it.push({id:"radio",baseId:s.id,buildingId:v,zone:"bedroom",minTier:0,verb:"radio",icon:"radio",label:"Radio ("+C.label+")",actionLabel:()=>"Lyssna på radion",activeToast:()=>"Skruvar in kortvågsradion...",coldMessage:"Radion är redo",standPos:{x:Ie,z:Math.min(I.maxZ-.42,He+.88)},faceTarget:{x:Ie,z:He},iconPos:{x:Ie,y:q+1.6,z:He},hitMeshes:[Qe,ot],occupantId:null})}else if(Me==="storage_freezer"){const Ie=ae(1.32,1.56,.44,we(n.bookshelfTex,16777215,.86),I.minX+.86,q+.78,I.minZ+.4,.03),He=ae(1.18,.82,.68,we(null,15922936,.32,.12),I.maxX-.84,q+.41,I.minZ+.56,.06),Qe=ae(.36,.04,.06,we(null,12107972,.3,.7),I.maxX-.84,q+.78,I.minZ+.91,.01,!1),ot=ae(.12,.05,.03,new Yt({color:F.generator>=1?3729663:5592405}),I.maxX-.48,q+.72,I.minZ+.91,.008,!1);N.add(Ie,He,Qe,ot),Re>=1&&(N.add(xt(.28,we(null,13215861,.94),ge-.25,q+.26,pe+.38,1,1.15,.9)),N.add(At(.26,.22,.34,12,we(n.woodFurniture,11830354,.9),ge+.32,q+.17,pe+.42)))}else if(Me==="workshop"){const Ie=_u(n,ge-.1,q,I.minZ+.1,0,Re);N.add(Ie.group);const He=Ie.bench;N.add(jo(n,Math.min(I.maxX-.3,ge+.72),q+.9,I.minZ+.5,.9)),Re>=1&&(N.add(ae(Math.min(1.65,ve*.52),.015,Math.min(1,Pe*.32),we(n.workshopMatT1,16777215,.95),ge,q+.036,I.minZ+1.25,.008,!1,!0)),N.add(At(.28,.26,.62,12,we(n.woodFurniture,9396794,.88),I.minX+.48,q+.31,I.minZ+.62))),it.push({id:"workbench",baseId:s.id,buildingId:v,zone:"workshop",minTier:0,verb:"tinker",icon:"tools",label:"Arbetsbänk ("+C.label+")",actionLabel:()=>"Snickra",activeToast:()=>"Snickrar i "+C.label+"...",coldMessage:"Arbetsbänken är redo",standPos:{x:ge,z:Math.min(I.maxZ-.42,I.minZ+1.25)},faceTarget:{x:ge,z:I.minZ+.52},iconPos:{x:ge,y:q+1.5,z:I.minZ+.52},hitMeshes:[He],occupantId:null})}f.set(v,it),h.set(v,ht),ue()}for(const v of Jn)he(v.key);for(const v of me.keys())Y(v);const o=Ct.bounds;if(u.push({id:"stove",baseId:s.id,buildingId:"kitchen",zone:"kitchen",minTier:0,verb:"cook",icon:"pot",label:"Köksspis",actionLabel:()=>"Laga mat",activeToast:()=>"Lagar varm mat vid köksspisen...",coldMessage:"Spisen behöver ved eller elverk",standPos:{x:o.minX+1.05,z:o.minZ+1.35},faceTarget:{x:o.minX+1.05,z:o.minZ+.55},iconPos:{x:o.minX+1.05,y:q+1.6,z:o.minZ+.55},hitMeshes:[Be.get("kitchen")],occupantId:null}),u.push({id:"counter",baseId:s.id,buildingId:"kitchen",zone:"kitchen",minTier:0,verb:"chop",icon:"chop",label:"Köksbänk",actionLabel:()=>"Hacka råvaror",activeToast:()=>"Hackar grönsaker vid köksbänken...",coldMessage:"Köksbänken är redo",standPos:{x:o.minX+2.55,z:o.minZ+1.35},faceTarget:{x:o.minX+2.55,z:o.minZ+.55},iconPos:{x:o.minX+2.55,y:q+1.6,z:o.minZ+.55},hitMeshes:[Be.get("kitchen")],occupantId:null}),u.push({id:"table_seat_left",baseId:s.id,buildingId:"kitchen",zone:"kitchen",minTier:0,verb:"eat",icon:"meal",label:"Köksbord",actionLabel:()=>"Ät måltid",activeToast:()=>"Sätter sig vid köksbordet...",coldMessage:"Laga mat först",standPos:{x:(o.minX+o.maxX)*.5-.8,z:(o.minZ+o.maxZ)*.5+.55},faceTarget:{x:(o.minX+o.maxX)*.5+.25,z:(o.minZ+o.maxZ)*.5+.55},iconPos:{x:(o.minX+o.maxX)*.5+.25,y:q+1.5,z:(o.minZ+o.maxZ)*.5+.55},hitMeshes:[Be.get("kitchen")],occupantId:null}),b){const v=b.bounds;u.push({id:"workbench",baseId:s.id,buildingId:"barn_wing",zone:"workshop",minTier:0,verb:"tinker",icon:"tools",label:"Verkstad i Ladan",actionLabel:()=>"Snickra",activeToast:()=>"Arbetar vid arbetsbänken i ladan...",coldMessage:"Uppgradera Verkstad i Byggnader",standPos:{x:v.maxX-1.35,z:(v.minZ+v.maxZ)*.5+.2},faceTarget:{x:v.maxX-.55,z:(v.minZ+v.maxZ)*.5+.2},iconPos:{x:v.maxX-.65,y:q+1.6,z:(v.minZ+v.maxZ)*.5+.2},hitMeshes:[Be.get("barn_workshop")],occupantId:null})}const M=s.outdoor.well;u.push({id:"well",baseId:s.id,buildingId:"yard",zone:"yard",minTier:0,verb:"warm",icon:"water",label:a.stationLabels.wellLabel,actionLabel:()=>a.stationLabels.wellAction,activeToast:()=>a.stationLabels.wellToast,coldMessage:a.stationLabels.wellCold,standPos:{x:M.x,z:M.z+1.35},faceTarget:{x:M.x,z:M.z},iconPos:{x:M.x,y:1.6,z:M.z},hitMeshes:[Be.get("well_water")],occupantId:null});const E=new Ca(16761976,1.9,11);E.position.set((o.minX+o.maxX)*.5,q+2.2,(o.minZ+o.maxZ)*.5),l.add(E),d.push({light:E,baseIntensity:1.9,flicker:.1,zone:"kitchen",minTier:0});const k=new Ca(16764808,1.6,12);k.position.set((D.bounds.minX+D.bounds.maxX)*.5,q+2.2,(D.bounds.minZ+D.bounds.maxZ)*.5),l.add(k),d.push({light:k,baseIntensity:1.6,flicker:.06,zone:"kitchen",minTier:0});const z=s.rooms.find(v=>v.kind==="flex");if(z){const v=new Ca(16763522,1.5,11);v.position.set((z.bounds.minX+z.bounds.maxX)*.5,q+2.1,(z.bounds.minZ+z.bounds.maxZ)*.5),l.add(v),d.push({light:v,baseIntensity:1.5,flicker:.08,zone:"bedroom",minTier:0})}const J=new Ca(16753746,1.2,10);J.position.set(M.x,1.8,M.z),l.add(J),d.push({light:J,baseIntensity:1.2,flicker:.18,zone:"yard",minTier:1});const W=new Et;W.visible=!1,l.add(W);const Q=new Et;W.add(Q);function le(){const v=[...u];for(const C of f.values())v.push(...C);return v}const fe=b??s.rooms.find(v=>v.defaultRole==="workshop")??D,Je=s.rooms.find(v=>v.defaultRole==="quarters")??D,V=fe.bounds,Te=Je.bounds,ie={kitchen:new O((o.minX+o.maxX)*.5,q+.5,(o.minZ+o.maxZ)*.5),workshop:new O((V.minX+V.maxX)*.5,q+.5,(V.minZ+V.maxZ)*.5),bedroom:new O((Te.minX+Te.maxX)*.5,q+.5,(Te.minZ+Te.maxZ)*.5),yard:new O(M.x,.5,M.z)};return{baseId:a.id,root:l,dispose(){Jo(l)},walkableMeshes:c,get anchors(){return le()},warmLights:d,tacticalGroup:W,sightConePivot:Q,setZoneTier(v,C){for(const N of Jn)if(N.zone===v){const G=C>N.maxTier?N.maxTier:C;F[N.key]!==G&&(F[N.key]=G,he(N.key))}if(v==="bedroom")for(const[N,G]of Z.entries())G.tier!==C&&(Z.set(N,{...G,tier:C}),Y(N))},setBuildingTier(v,C){const N=Jn.find(ge=>ge.key===v),G=N?N.maxTier:2,I=Math.max(0,Math.min(G,C));if(F[v]=I,he(v),v==="generator"){he("kitchen"),he("barn_workshop");for(const[ge,pe]of Z.entries())pe.role==="storage_freezer"&&Y(ge)}},setAllBuildingTiers(v){for(const C of Jn)F[C.key]=v>C.maxTier?C.maxTier:v,he(C.key);for(const[C,N]of Z.entries())Z.set(C,{...N,tier:v}),Y(C)},setFlexRoom(v,C,N){Z.has(v)&&(Z.set(v,{role:C,tier:N}),Y(v))},setSnow(v){j.map=X?n.stoneFoundation:v?n.winterTerrain:n.summerTerrain,j.color.setHex(X?v?14473940:10196363:s.groundStyle==="suburban_lawn"&&!v?14213828:16777215),j.needsUpdate=!0;for(const C of w){const N=C.material;N.map=v?n.snowRoof:n.roofShingle,N.color.setHex(v?15660024:s.roofColor),N.needsUpdate=!0}for(const C of L){const N=C.mesh.material;C.kind==="spruce"?(N.map=v?n.snowSpruce:n.spruceFoliage,N.color.setHex(v?13293266:4943433)):(N.map=v?n.snowFoliage:n.birchFoliage,N.color.setHex(v?14410988:8299094)),N.needsUpdate=!0}},setNight(v){},setActiveStations(v){R.clear();for(const C of v)R.add(C)},setMealServed(v){P&&(P.visible=v)},setCraftedChairs(v){y=Math.max(0,Math.min(2,v)),S.forEach((C,N)=>{C.visible=N<y})},getCraftedChairs(){return y},setCraftStored(v){},setCraftCategoryProps(v,C){},setWorkbenchCrafting(v){},setStationOccupied(v,C){p[v]=C},getStationStates(){return{...p}},setSeatedBodiesHidden(v){},getSeatedPositions(){return{}},updateStationStates(v,C,N){},updateProps(v,C){if(U){const N=U.material;N.emissiveIntensity=.25+Math.sin(v*2.2)*.08}A&&(A.position.y=.12+Math.sin(v*32)*.008);for(const N of B){N.quaternion.copy(C.quaternion);const G=1+Math.sin(v*3.2)*.22;N.scale.setScalar(G)}},getSeatSurface(v){return x.get(v)??null},getWorktopSurface(v){return _.get(v)??null},getBedSurface(v="bed"){return m.get(v)??null},applyBedRest(v,C,N="bed"){const G=m.get(N);return!G||!v.setSeatSandwichMode?!1:(qx(G,v,C),!0)},getSurfacesSummary(){return g.getDebugSummary()},zoneCenters:ie}}function Ff(n,e,t="farm_1_courtyard",i,r){return l_(n,e,t,i,r)}const zf=["table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right"];function mn(n){return n==="table_seat"||n==="table_seat_left"||n==="table_seat_right"||n==="table_seat_front_left"||n==="table_seat_front_right"}const Jr={wood:{id:"wood",shortLabel:"Trä",label:"Trä & Snickeri",icon:"🪚",benchPropHint:"Plankor, hammare & såg",animKey:"craft_wood",xp:24,rewardText:"Virke",startToast:"Går till hyvelbänken för att snickra...",workToast:"Hamrar & sågar vid hyvelbänken",carryToast:"Bär färdigt snickeri till hallkistan...",doneToast:"Snickeri klart & undanställt!"},electronics:{id:"electronics",shortLabel:"Elektronik",label:"Elektronik",icon:"📻",benchPropHint:"Kretskort, radiodelar & lödkolv",animKey:"craft_electronics",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att löda elektronik...",workToast:"Löder & kopplar radiodelar vid bänken",carryToast:"Bär den färdiga elektroniken till hallkistan...",doneToast:"Elektronik klar & undanställd!"},textile:{id:"textile",shortLabel:"Kläder",label:"Kläder & Textil",icon:"🧵",benchPropHint:"Vikt ylletyg & trådrulle",animKey:"craft_textile",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att sy kläder...",workToast:"Syr & lappar tyg vid bänken",carryToast:"Bär de färdiga kläderna till hallkistan...",doneToast:"Kläder klara & undanställda!"},items:{id:"items",shortLabel:"Prylar",label:"Prylar & Verktyg",icon:"🏮",benchPropHint:"Lykta, läderremmar & bryne",animKey:"craft_items",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att fixa prylar...",workToast:"Sätter ihop & slipar prylar vid bänken",carryToast:"Bär de färdiga prylarna till hallkistan...",doneToast:"Prylar klara & undanställda!"}},c_=["wood","electronics","textile","items"];function Nf(n){return n==="wood"||n==="electronics"||n==="textile"||n==="items"}function Ua(n,e,t){var d;const i=t==null?void 0:t.tier,r=t==null?void 0:t.anchor,s=(t==null?void 0:t.baseId)??(r==null?void 0:r.baseId)??"bondgarden",a=(t==null?void 0:t.buildingId)??(r==null?void 0:r.buildingId)??((r==null?void 0:r.zone)==="yard"?"yard":"torp");if(i!==void 0&&((d=r==null?void 0:r.animOverrides)!=null&&d[i])){const u=r.animOverrides[i];if(e.has(u))return u}if(i!==void 0){const u=`${s}_${a}_${n}_t${i}`;if(e.has(u))return u}const l=`${a}_${n}`;if(e.has(l))return l;const c=t==null?void 0:t.craftCategory;if(n==="tinker"&&c){if(i!==void 0){const h=`${s}_${a}_craft_${c}_t${i}`;if(e.has(h))return h}const u=`${a}_craft_${c}`;if(e.has(u))return u;const f=`craft_${c}`;if(e.has(f))return f}return n==="chop"&&e.has("chop")?"chop":n==="tinker"&&e.has("craft_wood")?"craft_wood":n==="cook"&&e.has("cook")?"cook":n==="tinker"&&e.has("craft")?"craft":n==="radio"&&e.has("radio")?"radio":n==="eat"&&e.has("eat")?"eat":n==="rest"&&e.has("sleep")?"sleep":"idle"}function yu(n){return n.faceTarget.x<n.standPos.x-.05}function d_(n){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),i=t.createRadialGradient(64,64,34,64,64,60);if(i.addColorStop(0,"rgba(255, 224, 158, 0.42)"),i.addColorStop(1,"rgba(255, 224, 158, 0)"),t.fillStyle=i,t.beginPath(),t.arc(64,64,60,0,Math.PI*2),t.fill(),t.fillStyle="#f6ecd6",t.strokeStyle="#4a321f",t.lineWidth=4.5,t.beginPath(),t.arc(64,58,39,0,Math.PI*2),t.fill(),t.stroke(),t.strokeStyle="rgba(168, 126, 76, 0.45)",t.lineWidth=2,t.beginPath(),t.arc(64,58,33,0,Math.PI*2),t.stroke(),t.lineCap="round",t.lineJoin="round",n==="chop")t.fillStyle="#c89b62",t.strokeStyle="#4a301a",t.lineWidth=3,t.beginPath(),t.roundRect(42,62,44,16,4),t.fill(),t.stroke(),t.fillStyle="#d96b27",t.beginPath(),t.arc(54,62,5,0,Math.PI*2),t.fill(),t.fillStyle="#5c8c42",t.beginPath(),t.arc(64,61,4.5,0,Math.PI*2),t.fill(),t.fillStyle="#cbd2d6",t.strokeStyle="#3b2818",t.beginPath(),t.moveTo(54,54),t.lineTo(79,40),t.lineTo(82,46),t.lineTo(58,59),t.closePath(),t.fill(),t.stroke();else if(n==="meal"){t.fillStyle="#b95c34",t.strokeStyle="#3f2616",t.lineWidth=3.2,t.beginPath(),t.arc(64,58,20,0,Math.PI),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#e09b4a",t.beginPath(),t.ellipse(64,58,19,6,0,0,Math.PI*2),t.fill(),t.stroke(),t.strokeStyle="#8b6d52",t.lineWidth=2.8;for(const s of[56,65,73])t.beginPath(),t.moveTo(s,48),t.quadraticCurveTo(s-3,41,s+2,35),t.stroke()}else if(n==="pot"||n==="warm"){t.fillStyle="#b96534",t.strokeStyle="#3f2616",t.lineWidth=3.2,t.beginPath(),t.roundRect(44,56,40,22,7),t.fill(),t.stroke(),t.beginPath(),t.moveTo(41,56),t.lineTo(87,56),t.stroke(),t.strokeStyle="#8b6d52",t.lineWidth=3;for(const s of[54,64,74])t.beginPath(),t.moveTo(s,49),t.quadraticCurveTo(s-4,42,s+2,35),t.stroke()}else if(n==="tools")t.strokeStyle="#5a3a22",t.lineWidth=5,t.beginPath(),t.moveTo(47,74),t.lineTo(75,46),t.stroke(),t.fillStyle="#6b6762",t.strokeStyle="#3b2818",t.lineWidth=3,t.save(),t.translate(73,48),t.rotate(Math.PI/4),t.beginPath(),t.roundRect(-13,-7,26,13,3),t.fill(),t.stroke(),t.restore(),t.strokeStyle="#c28d4b",t.lineWidth=3,t.beginPath(),t.arc(54,46,7,.3,Math.PI*1.6),t.stroke();else if(n==="radio"){t.fillStyle="#c97b2c",t.beginPath(),t.arc(64,66,6,0,Math.PI*2),t.fill(),t.strokeStyle="#8c521c",t.lineWidth=3.4;for(const s of[14,23,31])t.beginPath(),t.arc(64,66,s,-Math.PI*.78,-Math.PI*.22),t.stroke()}else n==="water"?(t.fillStyle="#5b96b8",t.strokeStyle="#2d4b5e",t.lineWidth=3.2,t.beginPath(),t.moveTo(64,34),t.bezierCurveTo(80,54,82,74,64,77),t.bezierCurveTo(46,74,48,54,64,34),t.fill(),t.stroke(),t.fillStyle="rgba(255,255,255,0.65)",t.beginPath(),t.ellipse(58,58,3.5,6,-.3,0,Math.PI*2),t.fill()):n==="rest"&&(t.fillStyle="#73829e",t.strokeStyle="#364154",t.lineWidth=3,t.beginPath(),t.arc(60,58,17,.4,Math.PI*1.75),t.quadraticCurveTo(54,58,66,44),t.fill(),t.stroke(),t.fillStyle="#524030",t.font="bold 20px Georgia, serif",t.fillText("z",72,54));const r=new br(e);return r.colorSpace=Kt,r.needsUpdate=!0,r}class u_{constructor(){We(this,"fxGroup",new Et);We(this,"anchors",new Map);We(this,"iconSprites",new Map);We(this,"iconTextures",new Map);We(this,"particles",[]);We(this,"radioRings",[]);We(this,"sawdustGeo",new Ci(.055,.025,.035));We(this,"dropletGeo",new Js(.042,6,5));We(this,"ringGeo",new js(.1,.145,22));We(this,"radioNoteTex",null);We(this,"radioNoteFlip",0);We(this,"fxTimers",{counter:0,workbench:0,radio:0,well:0});We(this,"craftCategory","wood")}getRadioNoteTexture(){if(this.radioNoteTex)return this.radioNoteTex;const e=document.createElement("canvas");e.width=96,e.height=96;const t=e.getContext("2d"),i=t.createRadialGradient(48,48,6,48,48,44);i.addColorStop(0,"rgba(255, 236, 170, 0.92)"),i.addColorStop(.6,"rgba(248, 206, 112, 0.35)"),i.addColorStop(1,"rgba(248, 206, 112, 0)"),t.fillStyle=i,t.beginPath(),t.arc(48,48,44,0,Math.PI*2),t.fill(),t.strokeStyle="#5c3c22",t.lineWidth=4.5,t.lineCap="round",t.fillStyle="#fff5cc";for(const s of[16,25])t.beginPath(),t.arc(54,42,s,-Math.PI*.42,Math.PI*.08),t.stroke();t.beginPath(),t.moveTo(42,62),t.lineTo(42,28),t.lineTo(58,24),t.stroke(),t.beginPath(),t.ellipse(36,63,8.5,6.2,-.35,0,Math.PI*2),t.fill(),t.stroke();const r=new br(e);return r.colorSpace=Kt,this.radioNoteTex=r,r}setCraftCategory(e){this.craftCategory=e}clear(){for(const e of this.iconSprites.values())this.fxGroup.remove(e),e.material.dispose();this.iconSprites.clear(),this.anchors.clear();for(const e of this.particles)this.fxGroup.remove(e.mesh),e.mesh.material.dispose();this.particles.length=0;for(const e of this.radioRings)this.fxGroup.remove(e.mesh),e.mesh.material.dispose();this.radioRings.length=0}register(e){this.anchors.set(e.id,e);let t=this.iconTextures.get(e.icon);t||(t=d_(e.icon),this.iconTextures.set(e.icon,t));const i=new oc({map:t,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),r=new Ja(i);r.position.set(e.iconPos.x,e.iconPos.y,e.iconPos.z),r.scale.set(.68,.68,1),r.renderOrder=10,this.fxGroup.add(r),this.iconSprites.set(e.id,r)}get(e){return this.anchors.get(e)}all(){return[...this.anchors.values()]}isUnlocked(e,t){const i=this.anchors.get(e);return i?t[i.zone]>=i.minTier:!1}reserve(e,t){const i=this.anchors.get(e);return!i||i.occupantId&&i.occupantId!==t?!1:(this.releaseByOccupant(t),i.occupantId=t,!0)}releaseByOccupant(e){for(const t of this.anchors.values())t.occupantId===e&&(t.occupantId=null)}getAnchorOf(e){for(const t of this.anchors.values())if(t.occupantId===e)return t;return null}getActiveStationIds(){const e=new Set;for(const t of this.anchors.values())t.occupantId&&e.add(t.id);return e}pickNpcAnchor(e,t,i){const r=[];for(const s of i){const a=this.anchors.get(s);a&&(t[a.zone]<a.minTier||a.occupantId&&a.occupantId!==e||r.push(a))}return r.length===0?null:r[Math.floor(Math.random()*r.length)]}update(e,t,i){for(const c of this.anchors.values()){const d=this.iconSprites.get(c.id);if(!d)continue;const u=c.occupantId!==null&&i[c.zone]>=c.minTier,f=d.material,h=u?.94:0;f.opacity+=(h-f.opacity)*Math.min(1,e*7),d.visible=f.opacity>.02,d.visible&&(d.position.y=c.iconPos.y+Math.sin(t*3.1+c.iconPos.x)*.09)}const r=this.anchors.get("counter");if(r&&r.occupantId&&i[r.zone]>=r.minTier&&(this.fxTimers.counter+=e,this.fxTimers.counter>=.22)){this.fxTimers.counter=0;const c=[14709803,6066498,15913364];for(let d=0;d<2;d++){const u=new Yt({color:c[Math.floor(Math.random()*c.length)],transparent:!0,opacity:.94}),f=new mt(this.sawdustGeo,u);f.position.set(r.faceTarget.x-.05+(Math.random()-.5)*.24,1.23,r.faceTarget.z+.06+(Math.random()-.5)*.16),this.fxGroup.add(f),this.particles.push({mesh:f,vel:new O((Math.random()-.5)*.9,.85+Math.random()*.55,(Math.random()-.5)*.6),age:0,maxAge:.55+Math.random()*.2,kind:"sawdust"})}}const s=this.anchors.get("workbench");if(s&&s.occupantId&&i[s.zone]>=s.minTier&&(this.fxTimers.workbench+=e,this.fxTimers.workbench>=.24)){this.fxTimers.workbench=0;for(let c=0;c<2;c++){const d=s.occupantId==="erik"?"wood":this.craftCategory,u={wood:[15056514,13211220],electronics:[16757575,16769162],textile:[14272419,11030591],items:[14212578,11569738]},f=new Yt({color:u[d][c%2],transparent:!0,opacity:.92}),h=new mt(d==="electronics"?this.dropletGeo:this.sawdustGeo,f);d==="electronics"&&h.scale.setScalar(.55+Math.random()*.35),h.position.set(s.faceTarget.x+(Math.random()-.5)*.7,1.15,s.faceTarget.z+(Math.random()-.5)*.4),h.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.fxGroup.add(h),this.particles.push({mesh:h,vel:d==="electronics"?new O((Math.random()-.5)*1.4,1.3+Math.random()*.8,(Math.random()-.5)*1):new O((Math.random()-.5)*1.1,.9+Math.random()*.65,(Math.random()-.5)*.8),age:0,maxAge:d==="electronics"?.4+Math.random()*.2:.65+Math.random()*.25,kind:"sawdust"})}}const a=this.anchors.get("radio");if(a&&a.occupantId&&i[a.zone]>=a.minTier&&(this.fxTimers.radio+=e,this.fxTimers.radio>=.45)){this.fxTimers.radio=0;const c=new Yt({color:16766586,transparent:!0,opacity:.88,side:wn,depthWrite:!1,depthTest:!1}),d=new mt(this.ringGeo,c);if(d.position.set(a.faceTarget.x-.14,1.66,a.faceTarget.z+.08),d.rotation.x=-.35,d.renderOrder=45,this.fxGroup.add(d),this.particles.push({mesh:d,vel:new O(0,.34,.05),age:0,maxAge:1.05,kind:"ring"}),this.radioNoteFlip++,this.radioNoteFlip%2===1){const u=new oc({map:this.getRadioNoteTexture(),transparent:!0,opacity:.92,depthWrite:!1,depthTest:!1}),f=new Ja(u),h=(this.radioNoteFlip%4===1?1:-1)*.11;f.position.set(a.faceTarget.x-.14+h*.5,1.72,a.faceTarget.z+.1),f.scale.set(.32,.32,1),f.renderOrder=46,this.fxGroup.add(f),this.particles.push({mesh:f,vel:new O(h,.42,.04),age:0,maxAge:1.45,kind:"note"})}}const l=this.anchors.get("well");if(l&&l.occupantId&&i[l.zone]>=l.minTier&&(this.fxTimers.well+=e,this.fxTimers.well>=.28)){this.fxTimers.well=0;for(let c=0;c<2;c++){const d=new Yt({color:10147051,transparent:!0,opacity:.88}),u=new mt(this.dropletGeo,d);u.position.set(l.faceTarget.x+(Math.random()-.5)*.45,1.15,l.faceTarget.z+(Math.random()-.5)*.45),this.fxGroup.add(u),this.particles.push({mesh:u,vel:new O((Math.random()-.5)*.8,1.15+Math.random()*.55,(Math.random()-.5)*.8),age:0,maxAge:.65,kind:"droplet"})}}for(let c=this.particles.length-1;c>=0;c--){const d=this.particles[c];if(d.age+=e,d.age>=d.maxAge){this.fxGroup.remove(d.mesh),d.mesh.material.dispose(),this.particles.splice(c,1);continue}const u=d.age/d.maxAge;if(d.mesh.position.addScaledVector(d.vel,e),d.kind==="sawdust"||d.kind==="droplet"||d.kind==="chop")d.vel.y-=3.6*e;else if(d.kind==="ring")d.mesh.scale.setScalar(.55+u*1.45);else if(d.kind==="note"){const f=.28+Math.sin(u*Math.PI)*.14;d.mesh.scale.set(f,f,1)}d.mesh.material.opacity=Math.max(0,(1-u)*.92)}}}const gr=2,no={kitchen:{1:{virke:3,ved:2},2:{virke:6,ved:4,vatten:2}},workshop:{1:{virke:4,ved:2},2:{virke:7,ved:4}},bedroom:{1:{virke:3,ved:2},2:{virke:6,ved:3}},yard:{1:{virke:4,ved:3},2:{virke:8,ved:4,vatten:3}}},bu="solstorm_hd2d_state_v9_blueprint";function ln(n){return Math.max(0,Math.min(100,Math.round(n)))}function f_(n){return typeof n=="string"&&Zi.some(e=>e.id===n)}function Za(n,e=2){const t=Qs(n),i={};for(const r of t.rooms)r.kind==="flex"&&(i[r.id]={role:r.defaultRole,tier:e});return i}function Fa(){return{currentBaseId:"farm_1_courtyard",day:1,freeUpgrades:!0,tableMealServed:!1,mealsCookedTotal:0,craftedChairs:0,resources:{ved:10,ravaror:6,vatten:8,virke:6,maltider:2,radioSignal:0},zoneTiers:{kitchen:2,workshop:2,bedroom:2,yard:2},buildingTiers:{farm_1_courtyard:Bn(2),farm_2_hillside:Bn(2),farm_3_stream:Bn(2),house_1_villa:Bn(2),house_2_bungalow:Bn(2),house_3_veranda:Bn(2),urban_1_hall:Bn(2),urban_2_lshape:Bn(2),urban_3_corridor:Bn(2)},flexRooms:{farm_1_courtyard:Za("farm_1_courtyard",2),farm_2_hillside:Za("farm_2_hillside",2),farm_3_stream:Za("farm_3_stream",2)},characters:{player:{id:"player",name:"Spelaren",role:"Överlevare · Gård",portraitUrl:"../assets/animations/life/player-idle-strip.webp",needs:{hunger:76,energi:84,varme:74,humor:78},skills:{matlagning:{level:1,xp:15,xpToNext:100},snickeri:{level:1,xp:10,xpToNext:100},overlevnad:{level:1,xp:20,xpToNext:100}},equipment:[{id:"knife",name:"Skärkniv",slot:"Verktyg",bonus:"+15% matlagning",icon:"🔪"},{id:"sweater",name:"Ylletröja",slot:"Kläder",bonus:"+12 värme",icon:"🧶"},{id:"pack",name:"Fältryggsäck",slot:"Bärsäck",bonus:"+4 bärkapacitet",icon:"🎒"}]},erik:{id:"erik",name:"Erik",role:"Gårdshjälp · Snickare",portraitUrl:"../assets/animations/life/erik-idle-strip.webp",needs:{hunger:56,energi:76,varme:70,humor:72},skills:{matlagning:{level:1,xp:5,xpToNext:100},snickeri:{level:2,xp:35,xpToNext:140},overlevnad:{level:1,xp:40,xpToNext:100}},equipment:[{id:"belt",name:"Snickarbälte",slot:"Verktyg",bonus:"+15% snickeri",icon:"🔨"},{id:"boots",name:"Gummistövlar",slot:"Skor",bonus:"Tålig på gården",icon:"🥾"}]}}}}class Bf{constructor(){We(this,"state");We(this,"listeners",new Set);this.state=this.load()}load(){var e,t;try{const i=window.localStorage.getItem(bu);if(!i)return Fa();const r=JSON.parse(i),s=Fa();return{currentBaseId:f_(r.currentBaseId)&&Hs(r.currentBaseId).ready?r.currentBaseId:s.currentBaseId,day:typeof r.day=="number"?r.day:s.day,freeUpgrades:typeof r.freeUpgrades=="boolean"?r.freeUpgrades:!0,tableMealServed:typeof r.tableMealServed=="boolean"?r.tableMealServed:!1,mealsCookedTotal:typeof r.mealsCookedTotal=="number"?r.mealsCookedTotal:0,craftedChairs:typeof r.craftedChairs=="number"?Math.max(0,Math.min(gr,Math.round(r.craftedChairs))):0,resources:{...s.resources,...r.resources||{}},zoneTiers:{...s.zoneTiers,...r.zoneTiers||{}},buildingTiers:{...s.buildingTiers,...r.buildingTiers||{}},flexRooms:{...s.flexRooms,...r.flexRooms||{}},characters:{player:(e=r.characters)!=null&&e.player?{...s.characters.player,...r.characters.player}:s.characters.player,erik:(t=r.characters)!=null&&t.erik?{...s.characters.erik,...r.characters.erik}:s.characters.erik}}}catch{return Fa()}}save(){try{window.localStorage.setItem(bu,JSON.stringify(this.state))}catch{}for(const e of this.listeners)e()}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}get(){return this.state}reset(){this.state=Fa(),this.save()}getBaseId(){return this.state.currentBaseId}setBaseId(e){Hs(e).ready&&(this.state.currentBaseId=e,this.save())}getBuildingTiers(e=this.state.currentBaseId){return this.state.buildingTiers[e]||(this.state.buildingTiers[e]=Bn(2)),this.state.buildingTiers[e]}getBuildingTier(e,t=this.state.currentBaseId){return this.getBuildingTiers(t)[e]??2}setBuildingTier(e,t,i=this.state.currentBaseId){const r=Jn.find(c=>c.key===e),s=r?r.maxTier:2,a=Math.max(0,Math.min(s,t)),l=this.getBuildingTiers(i);return l[e]=a,this.save(),a}setAllBuildingTiers(e,t=this.state.currentBaseId){this.state.buildingTiers[t]=Bn(e);const i=this.getFlexRooms(t);for(const r of Object.keys(i))i[r]={...i[r],tier:e};this.state.zoneTiers={kitchen:e,workshop:e,bedroom:e,yard:e},this.save()}getFlexRooms(e=this.state.currentBaseId){return this.state.flexRooms[e]||(this.state.flexRooms[e]=Za(e,2)),this.state.flexRooms[e]}getFlexRoom(e,t=this.state.currentBaseId){const i=this.getFlexRooms(t);if(!i[e]){const s=Qs(t).rooms.find(a=>a.id===e);i[e]={role:(s==null?void 0:s.defaultRole)??"empty",tier:2}}return i[e]}setFlexRoom(e,t,i=this.state.currentBaseId){const r=this.getFlexRoom(e,i),s={role:t.role??r.role,tier:t.tier??r.tier};return this.getFlexRooms(i)[e]=s,this.save(),s}setFreeUpgrades(e){this.state.freeUpgrades=e,this.save()}setTableMealServed(e){this.state.tableMealServed=e,this.save()}setZoneTier(e,t){this.state.zoneTiers[e]=t;const i=this.getBuildingTiers(this.state.currentBaseId);for(const r of Jn)r.zone===e&&(i[r.key]=t>r.maxTier?r.maxTier:t);if(e==="bedroom"){const r=this.getFlexRooms(this.state.currentBaseId);for(const s of Object.keys(r))r[s]={...r[s],tier:t}}this.save()}canAffordUpgrade(e,t){if(this.state.freeUpgrades||t===0)return!0;const i=no[e][t],r=this.state.resources;return r.virke>=i.virke&&r.ved>=i.ved&&r.vatten>=(i.vatten??0)}payUpgradeIfEnabled(e,t){if(this.state.freeUpgrades||t===0)return!0;if(!this.canAffordUpgrade(e,t))return!1;const i=no[e][t];return this.state.resources.virke-=i.virke,this.state.resources.ved-=i.ved,i.vatten&&(this.state.resources.vatten-=i.vatten),this.save(),!0}addXp(e,t,i){const r=this.state.characters[e].skills[t];r.xp+=i;let s=!1;for(;r.xp>=r.xpToNext;)r.xp-=r.xpToNext,r.level+=1,r.xpToNext=Math.round(r.xpToNext*1.38),s=!0;return s}completeMealCook(e){const t=this.state.resources;t.ravaror>0&&(t.ravaror-=1),t.vatten>0&&(t.vatten-=1),t.ved>0&&(t.ved-=1);const i=this.state.characters.player.skills.matlagning.level>=2?1:0,r=(e===0?1:e===1?2:3)+i;t.maltider+=r,this.state.mealsCookedTotal+=1,this.state.tableMealServed=!0;const s=this.state.characters.player.needs;s.varme=ln(s.varme+8),s.humor=ln(s.humor+6),s.energi=ln(s.energi-4);const a=this.addXp("player","matlagning",28);return this.save(),{yieldMeals:r,leveledUp:a}}eatTableMeal(e,t=!0){t&&this.state.resources.maltider>0&&(this.state.resources.maltider-=1),t&&(this.state.tableMealServed=!1);const i=this.state.characters[e].needs,r=i.hunger,s=i.humor;return i.hunger=ln(i.hunger+34),i.humor=ln(i.humor+18),i.energi=ln(i.energi+10),i.varme=ln(i.varme+8),this.save(),{hungerGain:i.hunger-r,humorGain:i.humor-s}}completeWellDraw(e,t){const i=t===2?4:t===1?3:2;this.state.resources.vatten+=i,this.state.characters[e].needs.energi=ln(this.state.characters[e].needs.energi-4);const r=this.addXp(e,"overlevnad",18);return this.save(),{waterGain:i,leveledUp:r}}completeWorkbenchCraft(e,t){const i=this.state.characters.player.equipment.some(c=>c.id==="toolbox"),r=(t===2?4:t===1?3:2)+(i?1:0);this.state.resources.virke+=r,this.state.characters[e].needs.energi=ln(this.state.characters[e].needs.energi-5);const s=this.addXp(e,"snickeri",24);let a=null;const l=this.state.characters.player.equipment;return t>=1&&!i&&(l.push({id:"toolbox",name:"Verktygslåda",slot:"Verktyg",bonus:"+1 Virke vid snickeri",icon:"🧰"}),a="Verktygslåda"),this.save(),{virkeGain:r,leveledUp:s,unlockedGear:a}}completeRadioScan(e){this.state.resources.radioSignal+=1,this.state.characters[e].needs.humor=ln(this.state.characters[e].needs.humor+10);const t=this.addXp(e,"overlevnad",25);return this.save(),{signals:this.state.resources.radioSignal,leveledUp:t}}completeBedRest(e,t){const i=this.state.characters[e].needs;i.energi=ln(i.energi+(t===2?32:t===1?24:18)),i.varme=ln(i.varme+(t===2?14:8)),i.humor=ln(i.humor+8),this.save()}advanceDay(e){this.state.day+=1;const t=this.state.resources,i=this.state.zoneTiers,r=Math.max(1,3-i.kitchen+(e?1:0));t.ved=Math.max(0,t.ved-r),t.vatten=Math.max(0,t.vatten-2),t.maltider>0&&(t.maltider-=1);const s=i.yard===2?4:i.yard===1?2:0,a=i.yard===2?2:1;t.ravaror+=s,t.ved+=a;for(const c of["player","erik"]){const d=this.state.characters[c].needs;d.hunger=ln(d.hunger-14),d.energi=ln(d.energi+10);const u=(i.kitchen+i.bedroom)*3-(e?12:4);d.varme=ln(d.varme+u),d.humor=ln(d.humor+(i.kitchen>=2?4:0)-(d.hunger<30?8:0))}this.save();const l=s>0?" · +"+s+" Råvaror från gården":"";return{summary:"Dag "+this.state.day+" · -"+r+" Ved, -2 Vatten"+l}}getCraftedChairs(){return this.state.craftedChairs}setCraftedChairs(e){const t=Math.max(0,Math.min(gr,Math.round(e)));return this.state.craftedChairs=t,this.save(),t}completeChairCraft(e){const t=Math.min(gr,this.state.craftedChairs+1);this.state.craftedChairs=t,this.state.characters[e].needs.energi=ln(this.state.characters[e].needs.energi-4);const i=this.addXp(e,"snickeri",26);return this.save(),{craftedChairs:t,maxChairs:gr,xp:26,leveledUp:i}}getMilestones(){const e=this.state.zoneTiers,t=[{title:"Kök & matlagning (T2)",done:e.kitchen>=2,progressText:"T"+e.kitchen+"/2"},{title:"Lada & verkstad (T2)",done:e.workshop>=2,progressText:"T"+e.workshop+"/2"},{title:"Flexrum utbyggda (T2)",done:e.bedroom>=2,progressText:"T"+e.bedroom+"/2"},{title:"Gård & utestationer (T2)",done:e.yard>=2,progressText:"T"+e.yard+"/2"},{title:"Laga en måltid",done:this.state.mealsCookedTotal>=1,progressText:this.state.mealsCookedTotal+"/1"}],i=t.filter(r=>r.done).length;return{milestones:t,readinessPct:Math.round(i/t.length*100)}}}new Bf;const h_={matlagning:{name:"Matlagning",ico:"🍲"},snickeri:{name:"Snickeri",ico:"🪚"},overlevnad:{name:"Överlevnad",ico:"🧭"}},p_={kitchen:"Köket",workshop:"Verkstaden",bedroom:"Sovrum & Radio",yard:"Gården"};function za(n,e,t,i){return'<div class="need-row'+(t<35?" need-low":"")+'"><div class="need-head"><span>'+e+" "+n+"</span><strong>"+t+'%</strong></div><div class="bar-track"><div class="bar-fill '+i+'" style="width:'+t+'%"></div></div></div>'}function m_(n){const e=["matlagning","snickeri","overlevnad"].map(i=>{const r=n.skills[i],s=Math.min(100,Math.round(r.xp/Math.max(1,r.xpToNext)*100)),a=h_[i];return'<div class="skill-row"><div class="skill-head"><span>'+a.ico+" "+a.name+'</span><span class="lv-pill">Nivå '+r.level+" · "+r.xp+"/"+r.xpToNext+' XP</span></div><div class="bar-track xp-track"><div class="bar-fill fill-xp" style="width:'+s+'%"></div></div></div>'}).join(""),t=n.equipment.map(i=>'<div class="gear-card"><span class="gear-ico">'+i.icon+'</span><div class="gear-meta"><strong>'+i.name+"</strong><span>"+i.slot+" · "+i.bonus+"</span></div></div>").join("");return'<div class="char-hero"><div class="char-portrait" style="background-image:url('+n.portraitUrl+')"></div><div class="char-intro"><h3>'+n.name+"</h3><p>"+n.role+'</p></div></div><section class="sheet-sec"><h4>Behov</h4><div class="needs-grid">'+za("Hunger","🍲",n.needs.hunger,"fill-hunger")+za("Energi","⚡",n.needs.energi,"fill-energy")+za("Värme","🔥",n.needs.varme,"fill-warmth")+za("Humör","☀",n.needs.humor,"fill-morale")+'</div></section><section class="sheet-sec"><h4>Färdigheter</h4>'+e+'</section><section class="sheet-sec"><h4>Utrustning</h4><div class="gear-grid">'+t+"</div></section>"}class g_{constructor(e,t){We(this,"activeTab","player");We(this,"isOpen",!1);We(this,"resBarEl");We(this,"dayBadgeEl");We(this,"modalEl");We(this,"bodyEl");We(this,"tabBtns");var i,r;this.store=e,this.cb=t,this.resBarEl=document.getElementById("res-bar"),this.dayBadgeEl=document.getElementById("day-badge"),this.modalEl=document.getElementById("sheet-modal"),this.bodyEl=document.getElementById("sheet-body"),this.tabBtns=document.querySelectorAll(".sheet-tab"),(i=document.getElementById("btn-sheet"))==null||i.addEventListener("click",()=>this.open("player")),(r=document.getElementById("sheet-close"))==null||r.addEventListener("click",()=>this.close()),this.modalEl.addEventListener("click",s=>{s.target===this.modalEl&&this.close()}),this.tabBtns.forEach(s=>{s.addEventListener("click",()=>{const a=s.dataset.tab;a&&this.setTab(a)})}),this.store.subscribe(()=>this.render()),this.render()}open(e="player"){this.isOpen=!0,this.activeTab=e,this.modalEl.classList.remove("hidden"),this.render()}close(){this.isOpen=!1,this.modalEl.classList.add("hidden")}setTab(e){this.activeTab=e,this.render()}isDrawerOpen(){return this.isOpen}render(){var c,d,u;const e=this.store.get(),t=e.resources;this.dayBadgeEl.textContent="Dag "+e.day;const i=e.tableMealServed?'<span class="res-chip res-waiting" title="Mat står på bordet">🍽 På bordet</span>':"";if(this.resBarEl.innerHTML='<span class="res-chip" title="Ved">🪵 <b>'+t.ved+'</b><small>Ved</small></span><span class="res-chip" title="Råvaror">🥕 <b>'+t.ravaror+'</b><small>Råv</small></span><span class="res-chip" title="Vatten">💧 <b>'+t.vatten+'</b><small>Vat</small></span><span class="res-chip" title="Virke">🪚 <b>'+t.virke+'</b><small>Virke</small></span><span class="res-chip" title="Måltider">🍲 <b>'+t.maltider+"</b><small>Mat</small></span>"+i+'<button id="btn-next-day" class="next-day-btn" type="button">+1 Dag</button>',(c=document.getElementById("btn-next-day"))==null||c.addEventListener("click",()=>this.cb.onAdvanceDay()),!this.isOpen)return;if(this.tabBtns.forEach(f=>f.classList.toggle("active",f.dataset.tab===this.activeTab)),this.activeTab==="player"||this.activeTab==="erik"){this.bodyEl.innerHTML=m_(e.characters[this.activeTab]);return}const{milestones:r,readinessPct:s}=this.store.getMilestones(),a=r.map(f=>'<div class="ms-row'+(f.done?" ms-done":"")+'"><span class="ms-check">'+(f.done?"✓":"○")+'</span><span class="ms-title">'+f.title+'</span><span class="ms-prog">'+f.progressText+"</span></div>").join(""),l=["kitchen","workshop","bedroom","yard"].map(f=>{const h=e.zoneTiers[f],g=h===0?"Bas":"T"+h,x=no[f][1],_=no[f][2],m=h===2?"Fullt utbyggd (T2)":(()=>{const p=h===0?x:_,R=p.vatten?", "+p.vatten+" Vatten":"";return"Nästa (T"+(h+1)+"): "+p.virke+" Virke, "+p.ved+" Ved"+R})();return'<div class="cost-row"><div><strong>'+p_[f]+'</strong> <span class="tier-tag">'+g+'</span><div class="cost-sub">'+m+'</div></div><span class="free-badge">'+(e.freeUpgrades?"Gratis i testläge":"Kostnad aktiv")+"</span></div>"}).join("");this.bodyEl.innerHTML='<div class="base-banner"><div><strong>Bas 1: Bondgården</strong><span>1 / 9 baser · Radiosignaler: '+t.radioSignal+'</span></div><span class="free-badge big">'+(e.freeUpgrades?"Gratis i testläge":"Betalningsläge")+'</span></div><section class="sheet-sec"><div class="need-head"><span>Bas-beredskap</span><strong>'+s+'%</strong></div><div class="bar-track"><div class="bar-fill fill-xp" style="width:'+s+'%"></div></div></section><section class="sheet-sec"><h4>Milstolpar</h4>'+a+'</section><section class="sheet-sec"><h4>Planerade uppgraderingskostnader</h4>'+l+'</section><div class="sheet-footer"><label class="free-toggle"><input id="chk-free-upg" type="checkbox" '+(e.freeUpgrades?"checked":"")+' /> Gratis uppgraderingar (testläge)</label><button id="btn-reset-save" class="reset-btn" type="button">Nollställ</button></div>',(d=document.getElementById("chk-free-upg"))==null||d.addEventListener("change",f=>{this.store.setFreeUpgrades(f.target.checked)}),(u=document.getElementById("btn-reset-save"))==null||u.addEventListener("click",()=>this.cb.onResetState())}}class x_{constructor(e,t){We(this,"root");We(this,"selected","wood");We(this,"visible",!1);We(this,"chairBtn");const i=document.createElement("div");i.id="craft-picker",i.className="craft-picker hidden",i.setAttribute("role","toolbar"),i.setAttribute("aria-label","Välj vad du vill tillverka");const r=document.createElement("span");r.className="craft-picker-title",r.textContent="Tillverka",i.appendChild(r);for(const a of c_){const l=Jr[a],c=document.createElement("button");c.type="button",c.className="craft-cat-btn"+(a===this.selected?" active":""),c.dataset.craft=a,c.title=l.label+" · "+l.benchPropHint,c.setAttribute("aria-label",l.label),c.innerHTML='<span class="craft-cat-ico">'+l.icon+'</span><span class="craft-cat-lbl">'+l.shortLabel+"</span>",c.addEventListener("click",d=>{d.stopPropagation(),e(a)}),i.appendChild(c)}const s=document.createElement("button");s.type="button",s.id="craft-chair-btn",s.className="craft-cat-btn craft-chair-btn",s.dataset.action="craft-chair",s.title="Snickra en köksstol som placeras framför köksbordet (Gratis i testläge)",s.setAttribute("aria-label","Snickra stol"),s.innerHTML='<span class="craft-cat-ico">🪑</span><span class="craft-cat-lbl">Snickra stol</span><span class="craft-chair-badge">Gratis · 0/2</span>',s.addEventListener("click",a=>{a.stopPropagation(),t&&t()}),i.appendChild(s),this.chairBtn=s;for(const a of["pointerdown","pointerup","click"])i.addEventListener(a,l=>l.stopPropagation());document.getElementById("app").appendChild(i),this.root=i}setChairProgress(e,t,i=!1){const r=this.chairBtn.querySelector(".craft-chair-badge"),s=e>=t;r&&(r.textContent=s?e+"/"+t+" Klar":"Gratis · "+e+"/"+t),this.chairBtn.classList.toggle("done",s),this.chairBtn.classList.toggle("active",i&&!s)}setSelected(e){this.selected=e,this.root.querySelectorAll(".craft-cat-btn[data-craft]").forEach(t=>{const i=t.dataset.craft===e;t.classList.toggle("active",i),t.setAttribute("aria-pressed",i?"true":"false")})}getSelected(){return this.selected}setVisible(e){e!==this.visible&&(this.visible=e,this.root.classList.toggle("hidden",!e))}isVisible(){return this.visible}}const $i="../assets/animations/",Ri=document.getElementById("scene"),Pi=new Ix({canvas:Ri,antialias:!0,powerPreference:"high-performance"});Pi.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Pi.setSize(window.innerWidth,window.innerHeight);Pi.outputColorSpace=Kt;Pi.toneMapping=Nu;Pi.toneMappingExposure=1.06;Pi.shadowMap.enabled=!0;Pi.shadowMap.type=Fu;const jt=new Dp,Of=new qe("#d8cdb8"),__=new qe("#cfdbe3"),v_=new qe("#121b2a");jt.background=Of.clone();jt.fog=new Dc("#d8cdb8",.014);const Mn=new Ln(34,window.innerWidth/window.innerHeight,.5,95),Hf=new Wp(16774366,7037e3,.92);jt.add(Hf);const kn=new qp(16770749,1.55);kn.position.set(14,21,12);kn.castShadow=!0;kn.shadow.mapSize.set(1024,1024);kn.shadow.camera.left=-18;kn.shadow.camera.right=18;kn.shadow.camera.top=16;kn.shadow.camera.bottom=-16;kn.shadow.camera.near=2;kn.shadow.camera.far=52;kn.shadow.bias=-8e-4;jt.add(kn);const ft=new Bf,xr=ft.get();let lt=Hs(xr.currentBaseId);lt.mirrorX;const Tr=new Vp,ea=kx();let Ye=Ff(ea,Tr,lt.id,ft.getBuildingTiers(lt.id),ft.getFlexRooms(lt.id));jt.add(Ye.root);const bt=new u_;for(const n of Ye.anchors)bt.register(n);jt.add(bt.fxGroup);const Su=new Set(["idle","walk","sleep","chop","cook","carry","carry_slow","carry_box","place_box","eat","craft","radio","craft_wood","craft_electronics","craft_textile","craft_items"]),Mu=new Set(["idle","walk","eat","craft"]),Oe=new Bc(Tr,{idle:{url:$i+"life/player-idle-strip.webp",frames:6,fps:4.5},walk:{url:$i+"life/player-walk-strip.webp",frames:6,fps:8},chop:{url:"./sprites/player-chop-strip.webp",frames:4,fps:6.5},cook:{url:"./sprites/player-stove-strip.webp",frames:4,fps:4.8},carry:{url:"./sprites/player-carry-strip.webp",frames:4,fps:7.5},carry_slow:{url:"./sprites/player-carry-strip.webp",frames:4,fps:5.4},carry_box:{url:"./sprites/player-carry-box-strip.webp",frames:8,fps:6.5},place_box:{url:"./sprites/player-place-box-strip.webp",frames:6,fps:3.6,loop:!1},eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6},craft:{url:"./sprites/player-workshop-strip.webp",frames:4,fps:5.5},...Ux,radio:{url:"./sprites/player-radio-strip.webp",frames:4,fps:4.2},sleep:{url:"./sprites/player-sleep-strip.webp",frames:4,fps:1.6}},"idle",1.88,ea.contactShadow,.54);Oe.group.position.set(lt.spawns.player.x,.28,lt.spawns.player.z);jt.add(Oe.group);const je=new Bc(Tr,{idle:{url:$i+"life/erik-idle-strip.webp",frames:6,fps:4.5},walk:{url:$i+"life/erik-walk-strip.webp",frames:6,fps:8},eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8},craft:{url:"./sprites/erik-workshop-strip.webp",frames:4,fps:5.5}},"idle",1.92,ea.contactShadow,.54);je.group.position.set(lt.spawns.erik.x,0,lt.spawns.erik.z);jt.add(je.group);const oi=new Bc(Tr,{idle:{url:$i+"life/cat-tabby-idle-strip.webp",frames:6,fps:3.5},walk:{url:$i+"life/cat-tabby-roam-strip.webp",frames:8,fps:8}},"idle",.86,ea.contactShadow,.28);oi.group.position.set(lt.spawns.cat.x,.28,lt.spawns.cat.z);jt.add(oi.group);const Xi=new _f(Tr,{...Fx,portraitUrl:$i+"life/player-idle-strip.webp"}),Gi=new _f(Tr,{...zx,portraitUrl:$i+"life/erik-idle-strip.webp"});jt.add(Xi.group);jt.add(Gi.group);function y_(){var r,s,a,l;const n=Kn;if(Xi.group.visible=n,Gi.group.visible=n,(r=Oe.setBodyVisible)==null||r.call(Oe,!n),(s=je.setBodyVisible)==null||s.call(je,!n),Ye.setSeatedBodiesHidden(n),!n)return;const e=Ye.getSeatedPositions(),t=e.player??{x:Oe.group.position.x,z:Oe.group.position.z},i=e.erik??{x:je.group.position.x,z:je.group.position.z};Xi.placeAt(t.x,t.z,.28),Gi.placeAt(i.x,i.z,.28),Xi.setFacingLeft(((a=Oe.getFlipX)==null?void 0:a.call(Oe))??!1),Gi.setFacingLeft(((l=je.getFlipX)==null?void 0:l.call(je))??!1),Xi.update(Mn),Gi.update(Mn)}const Ei=new mt(new js(.18,.34,24),new Yt({color:16770227,transparent:!0,opacity:0,side:wn,depthWrite:!1}));Ei.rotation.x=-Math.PI/2;Ei.visible=!1;jt.add(Ei);let Ps=99;function b_(n,e,t){Ei.position.set(n,e+.04,t),Ei.scale.setScalar(.5),Ei.visible=!0,Ps=0}const Ya=[],S_=new Ks(.12,0);function Xf(n){const e=[16768931,15906155,16774624,14187594];for(let t=0;t<16;t++){const i=new mt(S_,new Yt({color:e[t%e.length],transparent:!0,opacity:.9})),r=t/16*Math.PI*2+Math.random()*.4,s=1.4+Math.random()*2.1;i.position.copy(n).add(new O((Math.random()-.5)*1.6,.2,(Math.random()-.5)*1.6)),jt.add(i),Ya.push({mesh:i,vel:new O(Math.cos(r)*s,1.8+Math.random()*1.8,Math.sin(r)*s),life:0,maxLife:.65+Math.random()*.35})}}const lo=260,qa=new Float32Array(lo*3),Gf=new Float32Array(lo);for(let n=0;n<lo;n++)qa[n*3]=(Math.random()-.5)*32,qa[n*3+1]=Math.random()*14,qa[n*3+2]=(Math.random()-.5)*28,Gf[n]=1.1+Math.random()*1.3;const Zc=new un;Zc.setAttribute("position",new Xn(qa,3));const Yc=new zp(Zc,new cf({color:16251903,size:.22,transparent:!0,opacity:.85,depthWrite:!1}));Yc.visible=!1;jt.add(Yc);let fr=!1,Pn=!1,Kn=!1,Is=!1,gn=0,el=0;const wt={kitchen:xr.zoneTiers.kitchen,workshop:xr.zoneTiers.workshop,bedroom:xr.zoneTiers.bedroom,yard:xr.zoneTiers.yard},_c=["Base","T1","T2"],M_={kitchen:"Kitchen",workshop:"Workshop",bedroom:"Bedroom & Radio",yard:"Yard"},tl=document.getElementById("toast"),Vf=document.getElementById("hint"),Ls=document.getElementById("btn-action");let wu=0;function St(n){tl.textContent=n,tl.classList.add("show"),Vf.classList.add("faded"),window.clearTimeout(wu),wu=window.setTimeout(()=>tl.classList.remove("show"),2e3)}function Wf(){document.querySelectorAll(".upg-btn").forEach(n=>{const e=n.dataset.zone,t=wt[e];Ye.setZoneTier(e,t),n.dataset.tier=String(t);const i=n.querySelector("[data-tier-label]");i&&(i.textContent=_c[t])})}const co=new g_(ft,{onAdvanceDay:()=>{const{summary:n}=ft.advanceDay(Pn);St(n)},onResetState:()=>{ft.reset();const n=ft.get();for(const e of["kitchen","workshop","bedroom","yard"])wt[e]=n.zoneTiers[e];vi=!1,Qn=!1,Ye.setMealServed(!1),ps(),Wf(),St("Testdata nollställd (Dag 1)")}}),ns=new x_(n=>{Jc(n)},()=>{Yf()});function ps(n){const e=ft.getCraftedChairs();Ye.setCraftedChairs(e);const t=n!==void 0?n:Gt==="craft_chair";ns.setChairProgress(e,gr,t)}Wf();Ye.setMealServed(xr.tableMealServed);ps(!1);document.querySelectorAll(".upg-btn").forEach(n=>{n.addEventListener("click",()=>{const e=n.dataset.zone,t=(wt[e]+1)%3;if(!ft.payUpgradeIfEnabled(e,t)){St("För lite resurser (slå på Gratis i testläge i Bas-fliken)");return}wt[e]=t,ft.setZoneTier(e,t),Ye.setZoneTier(e,t),_e&&_e.zone===e&&t<_e.minTier&&(bt.releaseByOccupant("player"),_e=null,Oe.setAnim("idle")),Lt&&Lt.zone===e&&t<Lt.minTier&&(Lt=null),nt&&nt.zone===e&&t<nt.minTier&&(bt.releaseByOccupant("erik"),nt=null,je.setAnim("idle")),Dt&&Dt.zone===e&&t<Dt.minTier&&(Dt=null),n.dataset.tier=String(t);const i=n.querySelector("[data-tier-label]");i&&(i.textContent=_c[t]),Xf(Ye.zoneCenters[e]),St(`${M_[e]} → ${_c[t]}`)})});const nl=document.getElementById("btn-night"),il=document.getElementById("btn-snow"),rl=document.getElementById("btn-cam");nl.addEventListener("click",()=>{fr=!fr,nl.setAttribute("aria-pressed",String(fr)),nl.innerHTML=fr?'<span class="ico">☾</span><span class="lbl">Night</span>':'<span class="ico">☀</span><span class="lbl">Day</span>',St(fr?"Night · Warm lanterns lit":"Swedish afternoon sun")});il.addEventListener("click",()=>{Pn=!Pn,il.setAttribute("aria-pressed",String(Pn)),il.innerHTML=Pn?'<span class="ico">❄</span><span class="lbl">Winter</span>':'<span class="ico">❄</span><span class="lbl">Summer</span>',Ye.setSnow(Pn),Yc.visible=Pn,St(Pn?"Winter snow settled":"Summer meadow restored")});rl.addEventListener("click",()=>{Kn=!Kn,rl.setAttribute("aria-pressed",String(Kn)),rl.innerHTML=Kn?'<span class="ico">◎</span><span class="lbl">Tactical</span>':'<span class="ico">⌂</span><span class="lbl">Base Cam</span>',Ye.tacticalGroup.visible=Kn,St(Kn?"Tactical Cam · Sight cone & cover":"Base Cam · 2.5D cutaway")});let On=[],Lt=null,_e=null;const Eu=3.6;let cn="none",hr=0,vi=xr.tableMealServed,Qn=!1,_r=0;const w_=2.8,vc=4.5;let Si=0;const Tu=["P4 Beredskap: Solstormen bedarrar över Närke — klart och lugnt väder väntas imorgon.","Kortvåg: En gård nära Hallsberg meddelar att vägen söderut är farbar.","Kortvåg: Sprakig dragspelsmusik från en amatörradio i Örebro — stämningen stiger!","P4 Beredskap: Håll ved och vatten redo, nattfrosten dröjer sig kvar över slätten."],ms=document.createElement("div");ms.id="radio-progress";ms.style.cssText="position:fixed;left:50%;bottom:88px;transform:translateX(-50%);z-index:25;display:none;align-items:center;gap:10px;padding:7px 14px;border-radius:999px;background:rgba(42,30,20,0.88);border:1px solid rgba(235,186,102,0.55);color:#f8edd8;font:600 13px/1.2 system-ui,-apple-system,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,0.35);pointer-events:none;backdrop-filter:blur(4px);";ms.innerHTML='<span>📻 Lyssnar på radion</span><span style="width:92px;height:7px;border-radius:999px;background:rgba(255,240,200,0.18);overflow:hidden;display:inline-block;"><span id="radio-progress-fill" style="display:block;height:100%;width:0%;background:linear-gradient(90deg,#e6a84a,#ffe596);border-radius:999px;transition:width 80ms linear;"></span></span>';document.body.appendChild(ms);const E_=ms.querySelector("#radio-progress-fill");function is(){const n=(_e==null?void 0:_e.id)==="radio"&&On.length===0&&Si>0;if(ms.style.display=n?"flex":"none",n){const e=Math.max(0,Math.min(100,(vc-Si)/vc*100));E_.style.width=e.toFixed(1)+"%"}}function T_(){Si=0,is();const n=ft.completeRadioScan("player"),e=Tu[(n.signals-1)%Tu.length],t=n.leveledUp?" · Överlevnad NIVÅ UPP!":"";St(`📻 ${e} (+10 Humör · +25 XP)${t}`),bt.releaseByOccupant("player"),_e=null,Ye.setStationOccupied("radio",null),Oe.group.visible=!0,Oe.setAnim("idle")}let Gt="none",vr=0,qn="wood",sl="wood",Rs=0,Gs=[...lt.spawns.erikSpots];const A_=["workbench","well"],R_=.72,C_=2.5;let Cn=[],Dt=null,nt=null,_i=1.6,Sr=0;function qc(n){((nt==null?void 0:nt.id)===n||(Dt==null?void 0:Dt.id)===n)&&(bt.releaseByOccupant("erik"),nt=null,Dt=null,Sr=(Sr+1)%Gs.length,Cn=Hi({x:je.group.position.x,z:je.group.position.z},Gs[Sr]),_i=2.6)}function $c(n){return n==="table_seat_front_left"?ft.getCraftedChairs()>=1:n==="table_seat_front_right"?ft.getCraftedChairs()>=2:!0}function Kc(n,e){let t=null,i=1/0;for(const r of zf){if(!$c(r))continue;const s=bt.get(r);if(!s)continue;const a=e!=="player"&&((_e==null?void 0:_e.id)===r||(Lt==null?void 0:Lt.id)===r),l=e!=="erik"&&((nt==null?void 0:nt.id)===r||(Dt==null?void 0:Dt.id)===r);if(a||l)continue;const c=Math.hypot(n.x-s.standPos.x,n.z-s.standPos.z);c<i&&(i=c,t=s)}return t}function P_(){return mn(nt==null?void 0:nt.id)||mn(Dt==null?void 0:Dt.id)}function L_(){const n=Kc({x:je.group.position.x,z:je.group.position.z},"erik");n&&(bt.releaseByOccupant("erik"),nt=null,Dt=n,Cn=Hi({x:je.group.position.x,z:je.group.position.z},n.standPos))}function Zf(){if(ft.get().tableMealServed||vi)return St("Mat står redan på bordet — ät upp den först!"),!1;const n=bt.get("counter");return n?(cn="chop",hr=0,In(n.standPos,n,!0),St("Går till bänken för att laga mat..."),!0):!1}function jc(n){qn=n,ns.setSelected(n)}function Jc(n){n&&Nf(n)&&jc(n);const e=bt.get("workbench");return e?wt[e.zone]<e.minTier?(In(e.standPos,null),St(e.coldMessage),!1):(Gt="craft",vr=0,In(e.standPos,e,!1,!0),ps(),St(Jr[qn].startToast),!0):!1}function Yf(){if(ft.getCraftedChairs()>=gr)return St("Köksbordet har redan 2 snickrade stolar framför bordet (2/2)"),!1;const n=bt.get("workbench");return n?wt[n.zone]<n.minTier?(In(n.standPos,null),St("Uppgradera Verkstad till T1 (gratis) för att snickra stolar"),!1):(jc("wood"),Gt="craft_chair",vr=0,In(n.standPos,n,!1,!0),ps(),St("Går till arbetsbänken för att snickra en köksstol (Gratis)..."),!0):!1}function Qc(){return vi||ft.get().tableMealServed}function D_(n){if(!Qc())return!1;if(Qn&&(!n||(_e==null?void 0:_e.id)===n||(Lt==null?void 0:Lt.id)===n))return!0;let e=null;if(n&&mn(n)&&$c(n)&&(e=bt.get(n)??null),e||(e=Kc({x:Oe.group.position.x,z:Oe.group.position.z},"player")),!e){if(e=bt.get("table_seat_left")??null,!e)return!1;qc(e.id)}return In(e.standPos,e),Qn=!0,_r=0,St("Sätter sig och äter varm gryta"),!0}function I_(){if(Qn=!1,_r=0,Si=0,is(),Qc()){const n=P_();ft.eatTableMeal("player",!n),n||(vi=!1,Ye.setMealServed(!1)),St("Mätt & varm (+Hunger, +Energi)")}bt.releaseByOccupant("player"),_e=null,Oe.setAnim("idle")}function In(n,e=null,t=!1,i=!1){Qn=!1,_r=0,t||(cn="none",hr=0),i||(Gt="none",vr=0),bt.releaseByOccupant("player"),_e=null,Lt=e,e&&qc(e.id);const r=(e==null?void 0:e.id)==="counter"||(e==null?void 0:e.id)==="stove";On=Hi({x:Oe.group.position.x,z:Oe.group.position.z},n,r);const s=oo(n)==="yard"?0:.28;b_(n.x,s,n.z),Vf.classList.add("faded")}function ed(n){if(n==="counter"||n==="stove")return Zf();if(n==="workbench")return Jc();if(mn(n)&&!$c(n))return St("Snickra en stol vid arbetsbänken först"),!1;if((n==="table_serve"||mn(n))&&Qc())return D_(mn(n)?n:void 0);const e=bt.get(n);return e?wt[e.zone]<e.minTier?(In(e.standPos,null),St(e.coldMessage),!1):(In(e.standPos,e),St(`Walking to ${e.label}`),!0):!1}let $n=null;Ls.addEventListener("click",()=>{$n&&ed($n.id)});const Au=[{x:-3.2,z:-.7},{x:4.1,z:-1.7},{x:1.8,z:.8},{x:-1.4,z:3.9}];let al=[],ol=1.6,ll=0;function Ru(){const n=(_e==null?void 0:_e.id)??(Lt==null?void 0:Lt.id);return n==="counter"||n==="stove"}function cl(n,e,t,i,r=!1){if(e.length===0)return!1;const s=e[0],a=s.x-n.group.position.x,l=s.z-n.group.position.z,c=Math.hypot(a,l);Math.abs(a)>.04&&n.setFlipX(a<0),c<=t*i+.04?(n.group.position.x=s.x,n.group.position.z=s.z,e.shift()):(n.group.position.x+=a/c*t*i,n.group.position.z+=l/c*t*i);const d=Xs({x:n.group.position.x,z:n.group.position.z},r);n.group.position.x=d.x,n.group.position.z=d.z;const u=oo(d)==="yard"?0:.28;return n.group.position.y+=(u-n.group.position.y)*Math.min(1,i*12),e.length>0}const ni=new O(0,.4,-.4);let Ki=window.innerWidth<520?1.78:1.48;function yc(){ni.x=Math.max(-18,Math.min(18,ni.x)),ni.z=Math.max(-14,Math.min(14,ni.z)),Ki=Math.max(.62,Math.min(2.55,Ki))}function qf(n){el+=((Kn?1:0)-el)*Math.min(1,n*5.5);const t=new O(0,14.5,16.5),i=new O(0,22,6.2),r=t.lerp(i,el).multiplyScalar(Ki);Mn.position.copy(ni).add(r),Mn.lookAt(ni.x,.2,ni.z)}const dl=new Kp,ul=new pt,ii=new Map;let Mr=null,yr=null,Vs=!1,rs=0;function k_(n,e){const t=Ri.getBoundingClientRect();ul.x=(n-t.left)/t.width*2-1,ul.y=-((e-t.top)/t.height)*2+1,dl.setFromCamera(ul,Mn);const i=[];for(const a of bt.all())for(const l of a.hitMeshes){let c=!0,d=l;for(;d;){if(!d.visible){c=!1;break}d=d.parent}c&&i.push(l)}const r=dl.intersectObjects(i,!1);if(r.length>0){const a=r[0].object.userData.station;if(bt.get(a)){ed(a);return}}const s=dl.intersectObjects(Ye.walkableMeshes,!1);if(s.length>0){const a=s[0].point;In({x:a.x,z:a.z},null)}}Ri.addEventListener("pointerdown",n=>{if(!co.isDrawerOpen()){if(Ri.setPointerCapture(n.pointerId),ii.set(n.pointerId,{x:n.clientX,y:n.clientY}),ii.size===1)Mr={x:n.clientX,y:n.clientY},yr={x:n.clientX,y:n.clientY},Vs=!1;else if(ii.size===2){const e=[...ii.values()];rs=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y),Vs=!0}}});Ri.addEventListener("pointermove",n=>{if(ii.has(n.pointerId)){if(ii.set(n.pointerId,{x:n.clientX,y:n.clientY}),ii.size===2){const e=[...ii.values()],t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);rs>0&&(Ki*=rs/Math.max(10,t),yc()),rs=t;return}if(Mr&&yr){if(Math.hypot(n.clientX-Mr.x,n.clientY-Mr.y)>9&&(Vs=!0),Vs){const t=n.clientX-yr.x,i=n.clientY-yr.y,r=.024*Ki;ni.x-=t*r,ni.z-=i*r,yc()}yr={x:n.clientX,y:n.clientY}}}});Ri.addEventListener("pointerup",n=>{ii.delete(n.pointerId),ii.size===0&&(!Vs&&Mr&&k_(n.clientX,n.clientY),Mr=null,yr=null,rs=0)});Ri.addEventListener("pointercancel",n=>{ii.delete(n.pointerId),Mr=null,yr=null,rs=0});Ri.addEventListener("wheel",n=>{n.preventDefault(),Ki*=n.deltaY>0?1.07:.93,yc()},{passive:!1});window.addEventListener("resize",()=>{Mn.aspect=window.innerWidth/window.innerHeight,Mn.updateProjectionMatrix(),Pi.setSize(window.innerWidth,window.innerHeight)});const U_={0:new qe(11708828),1:new qe(14143166),2:new qe(15590095)},F_={0:new qe(4871531),1:new qe(6581373),2:new qe(8156786)},z_=new qe(16578282),N_=new qe(14542576),B_=new qe(6190745),O_=new qe(16754773),H_=new qe(16743994),fl=new qe,Cu=new qe;function $f(n,e,t){const i=oo({x:n,z:e});if(i==="yard")fl.copy(Pn?N_:z_).lerp(B_,gn);else{const a=wt[i];fl.copy(U_[a]).lerp(F_[a],gn)}let r=0,s=!1;for(const a of Ye.warmLights){if(a.light.intensity<=.05||a.light.parent&&!a.light.parent.visible||a.zone==="yard"!==(i==="yard"))continue;const c=n-a.light.position.x,d=e-a.light.position.z,u=c*c+d*d,f=Math.max(3.2,a.light.distance*.85);if(u<f*f){const h=Math.sqrt(u),x=Math.pow(1-h/f,1.5)*Math.min(1,a.light.intensity/3);a.zone==="kitchen"&&wt.kitchen===0&&x>r&&(s=!0),r=Math.min(.78,r+x*(.42+gn*.36))}}if(t.copy(fl),r>.01){const a=s?H_:O_;t.lerp(a,r*.55),t.r=Math.min(1.08,t.r+r*.22),t.g=Math.min(1.02,t.g+r*.13),t.b=Math.min(.96,t.b+r*.04)}return i==="yard"?Bi.lerp(.78,.42,gn):Bi.lerp(.72,.48,gn)}function X_(n,e){return $f(n.x,n.z,e)}function hl(n,e){const t=$f(n.group.position.x,n.group.position.z,Cu);n.setLighting(Cu,t,e)}let Pu=performance.now(),ar=0;const pl=new qe;function Kf(n){var B,U;requestAnimationFrame(Kf);const e=Math.min(.05,(n-Pu)/1e3);Pu=n,ar+=e,qf(e),gn+=((fr?1:0)-gn)*Math.min(1,e*3.8);const i=Pn?__:Of;pl.copy(i).lerp(v_,gn),jt.background.copy(pl),jt.fog.color.copy(pl),kn.intensity=Bi.lerp(Pn?1.45:1.55,.14,gn),kn.color.setRGB(Bi.lerp(1,.48,gn),Bi.lerp(.9,.58,gn),Bi.lerp(.75,.85,gn)),Hf.intensity=Bi.lerp(.92,.21,gn),Ye.setNight(gn);const r=bt.getActiveStationIds();Ye.setActiveStations(r);const s=r.has("stove"),a=r.has("workbench");for(const A of Ye.warmLights){const S=(!A.light.parent||A.light.parent.visible)&&wt[A.zone]>=A.minTier,y=1+Math.sin(ar*7.5+A.light.position.x*2)*A.flicker*.25+Math.sin(ar*13.2)*A.flicker*.12,F=A.zone==="kitchen"?wt.kitchen===0?.48:wt.kitchen===1?.54:.6:A.zone==="workshop"&&a?.55:.18,Z=Bi.lerp(F,1.35,gn);let X=1;A.zone==="kitchen"&&s&&(X=wt.kitchen===0?1.48:1.25),A.zone==="workshop"&&a&&(X=1.38),A.light.intensity=S?A.baseIntensity*Z*y*X:0}const l=Gt==="carry_store";if(cl(Oe,On,l?Eu*R_:Eu,e,Ru()))Oe.setAnim(l?"carry_box":cn==="carry_serve"?"carry":"walk");else if(Lt)if(wt[Lt.zone]>=Lt.minTier)if(qc(Lt.id),bt.reserve(Lt.id,"player"),_e=Lt,Lt=null,Oe.setFlipX(yu(_e)),Oe.setAnim(Ua(_e.verb,Su,{tier:wt[_e.zone],anchor:_e,craftCategory:qn})),St(_e.id==="workbench"?Gt==="craft_chair"?"Snickrar en ny köksstol vid arbetsbänken...":Jr[qn].workToast:_e.activeToast(wt[_e.zone])),cn==="chop"&&_e.id==="counter")hr=3.4;else if(cn==="cook"&&_e.id==="stove")hr=3.8;else if(Qn&&mn(_e.id))_r=w_,Oe.setAnim("eat");else if(cn==="carry_serve"&&_e.id==="table_serve"){const A=ft.completeMealCook(wt.kitchen);vi=!0,Ye.setMealServed(!0);const P=A.leveledUp?" · Matlagning NIVA UPP!":"";St(`Mat serverad! +${A.yieldMeals} Måltid (+28 XP)${P}`),L_(),cn="served_pause",hr=1.1}else if((Gt==="craft"||Gt==="craft_chair")&&_e.id==="workbench")vr=Gt==="craft_chair"?3.2:3.6;else if(Gt==="carry_store"&&_e.id==="hall_storage"){const A=ft.completeWorkbenchCraft("player",wt.workshop);Ye.setCraftStored(!1),Oe.setAnim("place_box");const P=A.unlockedGear?` · Ny: ${A.unlockedGear}!`:"";St(`${Jr[qn].doneToast} +${A.virkeGain} Virke (+${Jr[qn].xp} XP)${P}`),Gt="stored_pause",vr=C_}else _e.id==="radio"?(Si=vc,is()):(_e.id==="well"||_e.id==="bed")&&(Rs=2.8);else St(Lt.coldMessage),Lt=null,_e=null,cn="none",Oe.setAnim("idle");else if(_e)if(wt[_e.zone]>=_e.minTier){if(Gt==="stored_pause"&&_e.id==="hall_storage"?Oe.setAnim("place_box"):Oe.setAnim(Qn&&mn(_e.id)?"eat":Ua(_e.verb,Su,{tier:wt[_e.zone],anchor:_e,craftCategory:qn})),Qn&&mn(_e.id)&&(_r-=e,_r<=0&&I_()),_e.id==="radio"&&Si>0&&(Si-=e,is(),Si<=0&&T_()),Rs>0&&(Rs-=e,Rs<=0&&_e)){const A=_e.id;if(A==="workbench"){const P=ft.completeWorkbenchCraft("player",wt.workshop),S=P.unlockedGear?` · Ny: ${P.unlockedGear}!`:"";St(`+${P.virkeGain} Virke (+24 Snickeri XP)${S}`)}else if(A==="well"){const P=ft.completeWellDraw("player",wt.yard);St(`+${P.waterGain} Vatten (+18 Överlevnad XP)`)}else if(A==="radio"){const P=ft.completeRadioScan("player");St(`Radiosignal #${P.signals} mottagen! (+25 Överlevnad XP)`)}else A==="bed"&&(ft.completeBedRest("player",wt.bedroom),St("Utvilad! +Energi & +Värme"));Rs=4.2}if(cn!=="none"&&(hr-=e,hr<=0))if(cn==="chop"){const A=bt.get("stove");A&&(cn="cook",In(A.standPos,A,!0))}else if(cn==="cook"){const A=bt.get("table_serve");A&&(cn="carry_serve",In(A.standPos,A,!0),St("Carrying hot stew to the kitchen table..."))}else cn==="served_pause"&&(bt.releaseByOccupant("player"),_e=null,cn="none",Oe.setAnim("idle"));if(Gt!=="none"&&(vr-=e,vr<=0))if(Gt==="craft"){const A=bt.get("hall_storage");A&&(Gt="carry_store",In(A.standPos,A,!1,!0),St(Jr[qn].carryToast))}else if(Gt==="craft_chair"){const A=ft.completeChairCraft("player");Gt="none",bt.releaseByOccupant("player"),_e=null,Oe.setAnim("idle"),ps();const P=A.craftedChairs===1?"table_seat_front_left":"table_seat_front_right",S=Ye.getSeatSurface(P);S&&Xf(new O(S.seatCenter.x,S.seatTopY+.35,S.seatCenter.z));const y=A.leveledUp?" · Snickeri NIVÅ UPP!":"";St("Ny köksstol placerad framför bordet! ("+A.craftedChairs+"/"+A.maxChairs+" · +"+A.xp+" XP)"+y)}else Gt==="stored_pause"&&(Ye.setCraftStored(!0),bt.releaseByOccupant("player"),_e=null,Gt="none",Oe.setAnim("idle"))}else bt.releaseByOccupant("player"),_e=null,cn="none",Oe.setAnim("idle");else Oe.setAnim("idle");{const A=bt.get("workbench"),P=!!A&&wt[A.zone]>=A.minTier,S=(_e==null?void 0:_e.id)==="workbench"||(Lt==null?void 0:Lt.id)==="workbench",y=(nt==null?void 0:nt.id)==="workbench",F=($n==null?void 0:$n.id)==="workbench",Z=Gt==="craft"||Gt==="craft_chair",X=P&&!co.isDrawerOpen()&&(F||S||Z);ns.setVisible(X),ns.setChairProgress(ft.getCraftedChairs(),gr,Gt==="craft_chair");const j=S||Z?qn:y?sl:qn,te=(_e==null?void 0:_e.id)==="workbench"||(nt==null?void 0:nt.id)==="workbench";Ye.setCraftCategoryProps(j,P&&te),Ye.setWorkbenchCrafting(P&&te),bt.setCraftCategory(j)}let d=null,u=2.45;for(const A of bt.all()){if(mn(A.id)||A.id==="table_serve"||wt[A.zone]<A.minTier)continue;const P=Math.hypot(Oe.group.position.x-A.standPos.x,Oe.group.position.z-A.standPos.z);P<u&&(u=P,d=A)}if($n=d,$n&&!_e?(($n.id==="counter"||$n.id==="stove")&&(ft.get().tableMealServed||vi)?Ls.textContent="Mat står på bordet":Ls.textContent=$n.actionLabel(wt[$n.zone]),Ls.classList.remove("hidden")):Ls.classList.add("hidden"),Cn.length>0){const A=mn(Dt==null?void 0:Dt.id)?2.85:1.85;cl(je,Cn,A,e),je.setAnim("walk")}else if(Dt)if(mn(Dt.id)&&((_e==null?void 0:_e.id)===Dt.id||(Lt==null?void 0:Lt.id)===Dt.id)){const A=Kc({x:je.group.position.x,z:je.group.position.z},"erik");A?(Dt=A,Cn=Hi({x:je.group.position.x,z:je.group.position.z},A.standPos)):(Dt=null,_i=1.5)}else wt[Dt.zone]>=Dt.minTier&&bt.reserve(Dt.id,"erik")?(nt=Dt,Dt=null,je.setFlipX(yu(nt)),je.setAnim(Ua(nt.verb,Mu,{tier:wt[nt.zone],anchor:nt,craftCategory:sl})),mn(nt.id)?(_i=9.5,St("Erik sat down to enjoy the warm stew!")):_i=5.5+Math.random()*2.5):(Dt=null,_i=1.2);else if(je.setAnim(nt?Ua(nt.verb,Mu,{tier:wt[nt.zone],anchor:nt,craftCategory:sl}):"idle"),_i-=e,_i<=0){if(nt){if(mn(nt.id)&&(vi||ft.get().tableMealServed)){const P=Qn||mn(_e==null?void 0:_e.id)||mn(Lt==null?void 0:Lt.id),S=ft.eatTableMeal("erik",!P);P||(vi=!1,Ye.setMealServed(!1)),St(`Erik åt upp grytan! +${S.hungerGain} Hunger, +${S.humorGain} Humör`)}else if(nt.id==="workbench"){const P=ft.completeWorkbenchCraft("erik",wt.workshop);St(`Erik snickrade: +${P.virkeGain} Virke`)}else if(nt.id==="well"){const P=ft.completeWellDraw("erik",wt.yard);St(`Erik hämtade vatten: +${P.waterGain} Vatten`)}bt.releaseByOccupant("erik"),nt=null}const A=Math.random()<.72?bt.pickNpcAnchor("erik",wt,A_):null;A?(Dt=A,Cn=Hi({x:je.group.position.x,z:je.group.position.z},A.standPos)):(Sr=(Sr+1)%Gs.length,Cn=Hi({x:je.group.position.x,z:je.group.position.z},Gs[Sr]),_i=3+Math.random()*2.2)}Gt==="stored_pause"&&(_e==null?void 0:_e.id)==="hall_storage"?(Oe.setAnim("place_box"),Oe.setPlaybackRate(1),Oe.getFrame()>=3&&Ye.setCraftStored(!0)):Oe.setPlaybackRate(1),Ye.setStationOccupied("workbench",null);let f=!1,h=!1;for(const A of zf){const P=(_e==null?void 0:_e.id)===A&&On.length===0?{occupant:"player",variant:"eat"}:(nt==null?void 0:nt.id)===A&&Cn.length===0?{occupant:"erik",variant:"eat"}:null;Ye.setStationOccupied(A,P),(P==null?void 0:P.occupant)==="player"&&(f=!0),(P==null?void 0:P.occupant)==="erik"&&(h=!0)}const g=(_e==null?void 0:_e.id)==="radio"&&On.length===0&&wt.bedroom>=1?{occupant:"player",variant:"radio"}:null;Ye.setStationOccupied("radio",g),g&&(f=!0),is(),Oe.group.visible=!f,je.group.visible=!h;const x=On.length===0&&_e?Ye.getWorktopSurface(_e.id):null,_=Cn.length===0&&nt?Ye.getWorktopSurface(nt.id):null,m=(_e==null?void 0:_e.id)==="workbench"&&On.length===0,p=(nt==null?void 0:nt.id)==="workbench"&&Cn.length===0,R=Gt==="stored_pause"&&(_e==null?void 0:_e.id)==="hall_storage"&&On.length===0,L=((_e==null?void 0:_e.id)==="counter"||(_e==null?void 0:_e.id)==="stove")&&On.length===0;uu(Oe,m||R||L),uu(je,p),x&&(m||R||(_e==null?void 0:_e.id)==="counter"||(_e==null?void 0:_e.id)==="stove")&&(Oe.group.position.x=x.standPos.x,Oe.group.position.z=x.standPos.z,Oe.setFlipX(x.facingFlipX)),_&&p&&(je.group.position.x=_.standPos.x,je.group.position.z=_.standPos.z,je.setFlipX(_.facingFlipX));{const A=Oe.group.position,P=je.group.position,S=P.x-A.x,y=P.z-A.z,F=Math.hypot(S,y);if(F>.001&&F<.72&&On.length===0&&Cn.length===0){const j=(.72-F)*.5,te=S/F,ne=y/F;nt?_e||(A.x-=te*j,A.z-=ne*j):(P.x+=te*j,P.z+=ne*j)}const Z=Xs({x:A.x,z:A.z},Ru());A.x=Z.x,A.z=Z.z;const X=Xs({x:P.x,z:P.z});P.x=X.x,P.z=X.z}if(!f&&On.length===0&&(_e==null?void 0:_e.id)==="bed"?(Oe.setAnim("sleep"),Ye.applyBedRest(Oe,!0),Is=!0):Is&&(Ye.applyBedRest(Oe,!1),Is=!1,Oe.group.position.y=oo({x:Oe.group.position.x,z:Oe.group.position.z})==="yard"?0:.28,Oe.getAnim()==="sleep"&&Oe.setAnim("idle")),al.length>0?(cl(oi,al,1.45,e),oi.setAnim("walk")):(oi.setAnim("idle"),ol-=e,ol<=0&&(ll=(ll+1)%Au.length,al=Hi({x:oi.group.position.x,z:oi.group.position.z},Au[ll]),ol=2.8+Math.random()*3)),hl(Oe,e),hl(je,e),hl(oi,e),Oe.update(e,Mn),je.update(e,Mn),oi.update(e,Mn),Ye.updateStationStates(e,Mn,X_),Ye.updateProps(ar,Mn),bt.update(e,ar,wt),window.__hd2dState={currentBaseId:lt.id,currentBaseName:lt.name,playerAnim:Oe.getAnim(),playerFrame:Oe.getFrame(),playerPos:{x:+Oe.group.position.x.toFixed(2),z:+Oe.group.position.z.toFixed(2)},playerWallViolation:hu({x:Oe.group.position.x,z:Oe.group.position.z}),erikPos:{x:+je.group.position.x.toFixed(2),z:+je.group.position.z.toFixed(2)},erikWallViolation:hu({x:je.group.position.x,z:je.group.position.z}),zoneTiers:{...wt},isNight:fr,workingStation:(_e==null?void 0:_e.id)??null,erikStation:(nt==null?void 0:nt.id)??null,erikAnim:je.getAnim(),mealStep:cn,mealServed:vi,playerEatingMeal:Qn,playerEatTimer:+_r.toFixed(2),workshopStep:Gt,craftCategory:qn,craftedChairs:ft.getCraftedChairs(),craftPickerVisible:ns.isVisible(),activeStations:[...r],stationStates:Ye.getStationStates(),playerVisible:Oe.group.visible,erikVisible:je.group.visible,isTactical:Kn,playerIconVisible:Xi.group.visible,erikIconVisible:Gi.group.visible,playerBodyVisible:Oe.group.visible&&(((B=Oe.isBodyVisible)==null?void 0:B.call(Oe))??!0),erikBodyVisible:je.group.visible&&(((U=je.isBodyVisible)==null?void 0:U.call(je))??!0),playerIconPos:{x:+Xi.group.position.x.toFixed(2),z:+Xi.group.position.z.toFixed(2)},erikIconPos:{x:+Gi.group.position.x.toFixed(2),z:+Gi.group.position.z.toFixed(2)},surfaces:Ye.getSurfacesSummary()},Kn&&(Ye.sightConePivot.rotation.y=Math.PI*.85+Math.sin(ar*.75)*.52),Ps<.55){Ps+=e;const A=Ps/.55;Ei.scale.setScalar(.6+A*1.45),Ei.material.opacity=(1-A)*.85,Ps>=.55&&(Ei.visible=!1)}for(let A=Ya.length-1;A>=0;A--){const P=Ya[A];if(P.life+=e,P.life>=P.maxLife){jt.remove(P.mesh),P.mesh.material.dispose(),Ya.splice(A,1);continue}P.vel.y-=4.2*e,P.mesh.position.addScaledVector(P.vel,e);const S=P.life/P.maxLife;P.mesh.scale.setScalar(1-S*.7),P.mesh.material.opacity=(1-S)*.9}if(Pn){const A=Zc.attributes.position;for(let P=0;P<lo;P++){let S=A.getY(P)-Gf[P]*e,y=A.getX(P)+Math.sin(ar*1.2+P)*.35*e;S<.1&&(S=13.5,y=(Math.random()-.5)*32),A.setXY(P,y,S)}A.needsUpdate=!0}y_(),Pi.render(jt,Mn)}window.__hd2dScene=jt;window.__hd2dGoToStation=n=>ed(n);window.__hd2dStartMealFlow=()=>Zf();window.__hd2dProject=(n,e,t)=>{const i=new O(n,e,t).project(Mn),r=Ri.getBoundingClientRect();return{x:r.left+(i.x+1)/2*r.width,y:r.top+(1-i.y)/2*r.height}};window.__hd2dStartWorkshopFlow=n=>Jc(n);window.__hd2dStartChairCraftFlow=()=>Yf();window.__hd2dSetCraftedChairs=n=>{const e=ft.setCraftedChairs(n);return ps(),e};window.__hd2dSetCraftCategory=n=>Nf(n)?(jc(n),!0):!1;window.__hd2dWalkPlayerTo=(n,e)=>In({x:n,z:e},null);window.__hd2dGameState=()=>ft.get();window.__hd2dOpenSheet=n=>co.open(n);window.__hd2dCloseSheet=()=>co.close();window.__hd2dAssignErik=n=>{const e=bt.get(n);return!e||wt[e.zone]<e.minTier?!1:(bt.releaseByOccupant("erik"),nt=null,Dt=e,Cn=Hi({x:je.group.position.x,z:je.group.position.z},e.standPos),!0)};const ml=document.getElementById("btn-base-prev"),gl=document.getElementById("btn-base-next"),Ti=document.getElementById("btn-base-picker"),Lu=document.getElementById("base-ico"),Du=document.getElementById("base-idx"),Iu=document.getElementById("base-name"),ri=document.getElementById("base-modal"),xl=document.getElementById("base-modal-body"),_l=document.getElementById("base-modal-close");function jf(){Lu&&(Lu.textContent=lt.icon),Du&&(Du.textContent=`${lt.index}/9`),Iu&&(Iu.textContent=lt.name);const n=document.querySelector('.upg-btn[data-zone="yard"] .upg-name');n&&(n.textContent=lt.yardButtonLabel??"Yard")}function G_(){xl&&(xl.innerHTML=Hx.map(n=>{const e=n.bases.map(t=>{const i=t.id===lt.id,r=i?'<span class="base-badge active">Aktiv</span>':t.ready?'<span class="base-badge ready">Redo</span>':'<span class="base-badge soon">Kommer snart</span>';return`<button class="base-item${i?" active":""}" type="button" data-base-id="${t.id}"${t.ready?"":" disabled"}>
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
        <span class="base-group-title">${n.label}</span>
        <span class="base-group-region">${n.region}</span>
      </div>
      <div class="base-list">${e}</div>
    </section>`}).join(""),xl.querySelectorAll(".base-item[data-base-id]").forEach(n=>{n.addEventListener("click",()=>{const e=n.dataset.baseId;e&&(fo(e),uo())})}))}function V_(){ri&&(G_(),ri.classList.remove("hidden"),Ti==null||Ti.setAttribute("aria-expanded","true"))}function uo(){ri&&(ri.classList.add("hidden"),Ti==null||Ti.setAttribute("aria-expanded","false"))}function fo(n){const e=Hs(n);if(!e.ready)return!1;if(e.id===lt.id)return!0;Is&&(Ye.applyBedRest(Oe,!1,"bed"),Is=!1),On=[],Lt=null,_e=null,cn="none",Qn=!1,Si=0,is(),Gt="none",ns.setVisible(!1),Cn=[],Dt=null,nt=null,_i=1.8,bt.clear(),jt.remove(Ye.root),Ye.dispose(),lt=e,ft.setBaseId(lt.id),lt.mirrorX,Gs=[...lt.spawns.erikSpots],Sr=0,Ye=Ff(ea,Tr,lt.id,ft.getBuildingTiers(lt.id),ft.getFlexRooms(lt.id)),jt.add(Ye.root);for(const t of Ye.anchors)bt.register(t);for(const t of["kitchen","workshop","bedroom","yard"])Ye.setZoneTier(t,wt[t]);return Ye.setSnow(Pn),Ye.setNight(gn),Ye.tacticalGroup.visible=Kn,Ye.setCraftedChairs(ft.getCraftedChairs()),Ye.setMealServed(ft.get().tableMealServed),Oe.group.visible=!0,Oe.setAnim("idle"),Oe.group.position.set(lt.spawns.player.x,.28,lt.spawns.player.z),je.group.visible=!0,je.setAnim("idle"),je.group.position.set(lt.spawns.erik.x,0,lt.spawns.erik.z),oi.group.position.set(lt.spawns.cat.x,.28,lt.spawns.cat.z),lt.id==="house_3_veranda"?(ni.set(2.4,.4,3),Ki=window.innerWidth<520?2.15:1.92):(ni.set(0,0,0),Ki=window.innerWidth<520?1.78:1.48),jf(),St(`${lt.icon} Bytte bas till ${lt.name}`),!0}ml==null||ml.addEventListener("click",n=>{n.stopPropagation(),fo(Rf(lt.id,-1).id)});gl==null||gl.addEventListener("click",n=>{n.stopPropagation(),fo(Rf(lt.id,1).id)});Ti==null||Ti.addEventListener("click",n=>{n.stopPropagation(),ri!=null&&ri.classList.contains("hidden")?V_():uo()});_l==null||_l.addEventListener("click",()=>uo());ri==null||ri.addEventListener("click",n=>{n.target===ri&&uo()});jf();window.__hd2dSwitchBase=n=>fo(n);const vl=document.getElementById("btn-buildings"),Hn=document.getElementById("buildings-modal"),ku=document.getElementById("buildings-modal-title"),qr=document.getElementById("buildings-modal-body"),yl=document.getElementById("buildings-modal-close");function td(){bt.clear();for(const n of Ye.anchors)bt.register(n)}function bc(n,e,t){const i=ft.setFlexRoom(n,{role:e,tier:t},lt.id);Ye.setFlexRoom(n,i.role,i.tier),td();const r=Bx(i.role),a=Qs(lt.id).rooms.find(l=>l.id===n);St(`🧩 ${(a==null?void 0:a.label)??n}: ${r.icon} ${r.label} (T${i.tier})`),ho()}function Jf(n,e){const t=ft.setBuildingTier(n,e,lt.id);Ye.setBuildingTier(n,t),td();const i=Jn.find(s=>s.key===n),r=(i==null?void 0:i.tierLabels[t])??"T"+t;St(`${(i==null?void 0:i.icon)??"🧱"} ${(i==null?void 0:i.label)??n}: ${r}`),ho()}function Qf(n){ft.setAllBuildingTiers(n,lt.id);for(const e of["kitchen","workshop","bedroom","yard"])wt[e]=n;Ye.setAllBuildingTiers(n),td(),St(n===0?"🧱 Alla byggnader & flexrum satta till Bas":`🧱 Alla byggnader & flexrum satta till T${n}`),ho()}function ho(){if(!qr)return;const n=Qs(lt.id);ku&&(ku.textContent=`Byggnader & Flexrum · ${lt.name}`);const e=n.rooms.filter(a=>a.kind==="flex"),t=ft.getFlexRooms(lt.id),i=ft.getBuildingTiers(lt.id),r=e.map(a=>{const l=t[a.id]??{role:a.defaultRole,tier:2},c=uc.map(f=>`<button class="flex-role-pill${f.role===l.role?" active":""}" type="button" data-flex-room="${a.id}" data-flex-role="${f.role}">${f.icon} ${f.shortLabel}</button>`).join(""),d=l.tier===2?"t2":l.tier===1?"t1":"",u=l.tier===0?"Bas":"T"+l.tier;return`<div class="flex-room-card">
      <div class="flex-room-head">
        <span class="flex-room-name">🧩 ${a.label}</span>
        <button class="tier-pill ${d}" type="button" data-flex-tier-room="${a.id}" title="Byt tier (Bas → T1 → T2)">${u} ↻</button>
      </div>
      <div class="flex-role-pills">${c}</div>
    </div>`}).join(""),s=vf(n).map(a=>{const l=i[a.key]??0,c=l===2?"t2":l===1?"t1":"",d=a.tierLabels[l]??"T"+l;return`<button class="bldg-row" type="button" data-bldg-key="${a.key}">
      <span class="bldg-row-left"><span>${a.icon}</span><span>${a.label}</span></span>
      <span class="tier-pill ${c}">${d}</span>
    </button>`}).join("");qr.innerHTML=`
    <div class="bldg-shortcuts">
      <button class="bldg-shortcut-btn" type="button" data-all-tier="0">Alla Bas</button>
      <button class="bldg-shortcut-btn" type="button" data-all-tier="1">Alla T1</button>
      <button class="bldg-shortcut-btn primary" type="button" data-all-tier="2">Alla T2</button>
    </div>
    <div class="bldg-sec-title">Flexrum (välj funktion &amp; tier)</div>
    ${r}
    <div class="bldg-sec-title">Byggnader &amp; Utestationer (tryck för Bas → T1 → T2)</div>
    <div class="bldg-grid">${s}</div>
  `,qr.querySelectorAll("[data-all-tier]").forEach(a=>{a.addEventListener("click",()=>{const l=Number(a.dataset.allTier);Qf(l)})}),qr.querySelectorAll("[data-flex-room][data-flex-role]").forEach(a=>{a.addEventListener("click",()=>{bc(a.dataset.flexRoom,a.dataset.flexRole)})}),qr.querySelectorAll("[data-flex-tier-room]").forEach(a=>{a.addEventListener("click",()=>{const l=a.dataset.flexTierRoom,c=ft.getFlexRoom(l,lt.id),d=(c.tier+1)%3;bc(l,c.role,d)})}),qr.querySelectorAll("[data-bldg-key]").forEach(a=>{a.addEventListener("click",()=>{const l=a.dataset.bldgKey,c=Jn.find(h=>h.key===l),d=ft.getBuildingTier(l,lt.id),u=c?c.maxTier:2,f=(d+1)%(u+1);Jf(l,f)})})}function eh(){Hn&&(ho(),Hn.classList.remove("hidden"))}function po(){Hn==null||Hn.classList.add("hidden")}vl==null||vl.addEventListener("click",n=>{n.stopPropagation(),Hn!=null&&Hn.classList.contains("hidden")?eh():po()});yl==null||yl.addEventListener("click",()=>po());Hn==null||Hn.addEventListener("click",n=>{n.target===Hn&&po()});window.__hd2dSetFlexRoom=(n,e,t)=>bc(n,e,t);window.__hd2dSetBuildingTier=(n,e)=>Jf(n,e);window.__hd2dSetAllBuildingTiers=n=>Qf(n);window.__hd2dOpenBuildings=()=>eh();window.__hd2dCloseBuildings=()=>po();qf(1);requestAnimationFrame(Kf);
