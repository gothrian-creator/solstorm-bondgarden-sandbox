var Jh=Object.defineProperty;var Qh=(n,e,t)=>e in n?Jh(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var ze=(n,e,t)=>Qh(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bc="175",ef=0,td=1,tf=2,Du=1,Iu=2,mi=3,Yi=0,yn=1,Mn=2,Vi=0,jr=1,yl=2,nd=3,id=4,nf=5,lr=100,rf=101,sf=102,af=103,of=104,lf=200,cf=201,df=202,uf=203,bl=204,Sl=205,hf=206,ff=207,pf=208,mf=209,gf=210,xf=211,_f=212,vf=213,yf=214,Ml=0,wl=1,El=2,is=3,Tl=4,Al=5,Rl=6,Cl=7,Uu=0,bf=1,Sf=2,Wi=0,Mf=1,wf=2,Ef=3,zu=4,Tf=5,Af=6,Rf=7,Fu=300,rs=301,ss=302,Pl=303,Ll=304,no=306,Ds=1e3,Qn=1001,kl=1002,ii=1003,Cf=1004,ea=1005,wn=1006,mo=1007,fr=1008,Ti=1009,Nu=1010,Bu=1011,Is=1012,Sc=1013,Sr=1014,vi=1015,Vs=1016,Mc=1017,wc=1018,Us=1020,Ou=35902,Hu=1021,Gu=1022,ei=1023,Xu=1024,Vu=1025,zs=1026,Fs=1027,Wu=1028,Ec=1029,Zu=1030,Tc=1031,Ac=1033,Fa=33776,Na=33777,Ba=33778,Oa=33779,Dl=35840,Il=35841,Ul=35842,zl=35843,Fl=36196,Nl=37492,Bl=37496,Ol=37808,Hl=37809,Gl=37810,Xl=37811,Vl=37812,Wl=37813,Zl=37814,Yl=37815,ql=37816,$l=37817,Kl=37818,jl=37819,Jl=37820,Ql=37821,Ha=36492,ec=36494,tc=36495,Yu=36283,nc=36284,ic=36285,rc=36286,Pf=3200,Lf=3201,qu=0,kf=1,Bi="",Zt="srgb",as="srgb-linear",qa="linear",Ft="srgb",Ar=7680,rd=519,Df=512,If=513,Uf=514,$u=515,zf=516,Ff=517,Nf=518,Bf=519,sc=35044,sd="300 es",yi=2e3,$a=2001;class ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ad=1234567;const Jr=Math.PI/180,Ns=180/Math.PI;function Si(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function vt(n,e,t){return Math.max(e,Math.min(t,n))}function Rc(n,e){return(n%e+e)%e}function Of(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Hf(n,e,t){return n!==e?(t-n)/(e-n):0}function Ls(n,e,t){return(1-t)*n+t*e}function Gf(n,e,t,i){return Ls(n,e,1-Math.exp(-t*i))}function Xf(n,e=1){return e-Math.abs(Rc(n,e*2)-e)}function Vf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Wf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Zf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Yf(n,e){return n+Math.random()*(e-n)}function qf(n){return n*(.5-Math.random())}function $f(n){n!==void 0&&(ad=n);let e=ad+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Kf(n){return n*Jr}function jf(n){return n*Ns}function Jf(n){return(n&n-1)===0&&n!==0}function Qf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function ep(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function tp(n,e,t,i,r){const s=Math.cos,o=Math.sin,l=s(t/2),c=o(t/2),d=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),f=o((e-i)/2),m=s((i-e)/2),_=o((i-e)/2);switch(r){case"XYX":n.set(l*u,c*h,c*f,l*d);break;case"YZY":n.set(c*f,l*u,c*h,l*d);break;case"ZXZ":n.set(c*h,c*f,l*u,l*d);break;case"XZX":n.set(l*u,c*_,c*m,l*d);break;case"YXY":n.set(c*m,l*u,c*_,l*d);break;case"ZYZ":n.set(c*_,c*m,l*u,l*d);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Kn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ut(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ni={DEG2RAD:Jr,RAD2DEG:Ns,generateUUID:Si,clamp:vt,euclideanModulo:Rc,mapLinear:Of,inverseLerp:Hf,lerp:Ls,damp:Gf,pingpong:Xf,smoothstep:Vf,smootherstep:Wf,randInt:Zf,randFloat:Yf,randFloatSpread:qf,seededRandom:$f,degToRad:Kf,radToDeg:jf,isPowerOfTwo:Jf,ceilPowerOfTwo:Qf,floorPowerOfTwo:ep,setQuaternionFromProperEuler:tp,normalize:Ut,denormalize:Kn};class ct{constructor(e=0,t=0){ct.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class dt{constructor(e,t,i,r,s,o,l,c,d){dt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,l,c,d)}set(e,t,i,r,s,o,l,c,d){const u=this.elements;return u[0]=e,u[1]=r,u[2]=l,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],l=i[3],c=i[6],d=i[1],u=i[4],h=i[7],f=i[2],m=i[5],_=i[8],S=r[0],g=r[3],p=r[6],L=r[1],k=r[4],T=r[7],G=r[2],U=r[5],z=r[8];return s[0]=o*S+l*L+c*G,s[3]=o*g+l*k+c*U,s[6]=o*p+l*T+c*z,s[1]=d*S+u*L+h*G,s[4]=d*g+u*k+h*U,s[7]=d*p+u*T+h*z,s[2]=f*S+m*L+_*G,s[5]=f*g+m*k+_*U,s[8]=f*p+m*T+_*z,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],d=e[7],u=e[8];return t*o*u-t*l*d-i*s*u+i*l*c+r*s*d-r*o*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],d=e[7],u=e[8],h=u*o-l*d,f=l*c-u*s,m=d*s-o*c,_=t*h+i*f+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/_;return e[0]=h*S,e[1]=(r*d-u*i)*S,e[2]=(l*i-r*o)*S,e[3]=f*S,e[4]=(u*t-r*c)*S,e[5]=(r*s-l*t)*S,e[6]=m*S,e[7]=(i*c-d*t)*S,e[8]=(o*t-i*s)*S,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,l){const c=Math.cos(s),d=Math.sin(s);return this.set(i*c,i*d,-i*(c*o+d*l)+o+e,-r*d,r*c,-r*(-d*o+c*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(go.makeScale(e,t)),this}rotate(e){return this.premultiply(go.makeRotation(-e)),this}translate(e,t){return this.premultiply(go.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const go=new dt;function Ku(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Bs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function np(){const n=Bs("canvas");return n.style.display="block",n}const od={};function Ga(n){n in od||(od[n]=!0,console.warn(n))}function ip(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function rp(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function sp(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const ld=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cd=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ap(){const n={enabled:!0,workingColorSpace:as,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Ft&&(r.r=Mi(r.r),r.g=Mi(r.g),r.b=Mi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ft&&(r.r=Qr(r.r),r.g=Qr(r.g),r.b=Qr(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Bi?qa:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[as]:{primaries:e,whitePoint:i,transfer:qa,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:Ft,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),n}const At=ap();function Mi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Rr;class op{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Rr===void 0&&(Rr=Bs("canvas")),Rr.width=e.width,Rr.height=e.height;const r=Rr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Rr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Bs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Mi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mi(t[i]/255)*255):t[i]=Mi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let lp=0;class Cc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Si(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,l=r.length;o<l;o++)r[o].isDataTexture?s.push(xo(r[o].image)):s.push(xo(r[o]))}else s=xo(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function xo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?op.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let cp=0;class mn extends ds{constructor(e=mn.DEFAULT_IMAGE,t=mn.DEFAULT_MAPPING,i=Qn,r=Qn,s=wn,o=fr,l=ei,c=Ti,d=mn.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=Si(),this.name="",this.source=new Cc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=d,this.format=l,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ds:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case kl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ds:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case kl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=Fu;mn.DEFAULT_ANISOTROPY=1;class Nt{constructor(e=0,t=0,i=0,r=1){Nt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,d=c[0],u=c[4],h=c[8],f=c[1],m=c[5],_=c[9],S=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-S)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+S)<.1&&Math.abs(_+g)<.1&&Math.abs(d+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const k=(d+1)/2,T=(m+1)/2,G=(p+1)/2,U=(u+f)/4,z=(h+S)/4,C=(_+g)/4;return k>T&&k>G?k<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(k),r=U/i,s=z/i):T>G?T<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),i=U/r,s=C/r):G<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(G),i=z/s,r=C/s),this.set(i,r,s,t),this}let L=Math.sqrt((g-_)*(g-_)+(h-S)*(h-S)+(f-u)*(f-u));return Math.abs(L)<.001&&(L=1),this.x=(g-_)/L,this.y=(h-S)/L,this.z=(f-u)/L,this.w=Math.acos((d+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this.w=vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this.w=vt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dp extends ds{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new mn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let l=0;l<o;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Cc(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mr extends dp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class ju extends mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ii,this.minFilter=ii,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class up extends mn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ii,this.minFilter=ii,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ws{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,l){let c=i[r+0],d=i[r+1],u=i[r+2],h=i[r+3];const f=s[o+0],m=s[o+1],_=s[o+2],S=s[o+3];if(l===0){e[t+0]=c,e[t+1]=d,e[t+2]=u,e[t+3]=h;return}if(l===1){e[t+0]=f,e[t+1]=m,e[t+2]=_,e[t+3]=S;return}if(h!==S||c!==f||d!==m||u!==_){let g=1-l;const p=c*f+d*m+u*_+h*S,L=p>=0?1:-1,k=1-p*p;if(k>Number.EPSILON){const G=Math.sqrt(k),U=Math.atan2(G,p*L);g=Math.sin(g*U)/G,l=Math.sin(l*U)/G}const T=l*L;if(c=c*g+f*T,d=d*g+m*T,u=u*g+_*T,h=h*g+S*T,g===1-l){const G=1/Math.sqrt(c*c+d*d+u*u+h*h);c*=G,d*=G,u*=G,h*=G}}e[t]=c,e[t+1]=d,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){const l=i[r],c=i[r+1],d=i[r+2],u=i[r+3],h=s[o],f=s[o+1],m=s[o+2],_=s[o+3];return e[t]=l*_+u*h+c*m-d*f,e[t+1]=c*_+u*f+d*h-l*m,e[t+2]=d*_+u*m+l*f-c*h,e[t+3]=u*_-l*h-c*f-d*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,l=Math.cos,c=Math.sin,d=l(i/2),u=l(r/2),h=l(s/2),f=c(i/2),m=c(r/2),_=c(s/2);switch(o){case"XYZ":this._x=f*u*h+d*m*_,this._y=d*m*h-f*u*_,this._z=d*u*_+f*m*h,this._w=d*u*h-f*m*_;break;case"YXZ":this._x=f*u*h+d*m*_,this._y=d*m*h-f*u*_,this._z=d*u*_-f*m*h,this._w=d*u*h+f*m*_;break;case"ZXY":this._x=f*u*h-d*m*_,this._y=d*m*h+f*u*_,this._z=d*u*_+f*m*h,this._w=d*u*h-f*m*_;break;case"ZYX":this._x=f*u*h-d*m*_,this._y=d*m*h+f*u*_,this._z=d*u*_-f*m*h,this._w=d*u*h+f*m*_;break;case"YZX":this._x=f*u*h+d*m*_,this._y=d*m*h+f*u*_,this._z=d*u*_-f*m*h,this._w=d*u*h-f*m*_;break;case"XZY":this._x=f*u*h-d*m*_,this._y=d*m*h-f*u*_,this._z=d*u*_+f*m*h,this._w=d*u*h+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],l=t[5],c=t[9],d=t[2],u=t[6],h=t[10],f=i+l+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-d)*m,this._z=(o-r)*m}else if(i>l&&i>h){const m=2*Math.sqrt(1+i-l-h);this._w=(u-c)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+d)/m}else if(l>h){const m=2*Math.sqrt(1+l-i-h);this._w=(s-d)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+h-i-l);this._w=(o-r)/m,this._x=(s+d)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(vt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,l=t._x,c=t._y,d=t._z,u=t._w;return this._x=i*u+o*l+r*d-s*c,this._y=r*u+o*c+s*l-i*d,this._z=s*u+o*d+i*c-r*l,this._w=o*u-i*l-r*c-s*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let l=o*e._w+i*e._x+r*e._y+s*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const c=1-l*l;if(c<=Number.EPSILON){const m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const d=Math.sqrt(c),u=Math.atan2(d,l),h=Math.sin((1-t)*u)/d,f=Math.sin(t*u)/d;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(e=0,t=0,i=0){B.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dd.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,l=e.z,c=e.w,d=2*(o*r-l*i),u=2*(l*t-s*r),h=2*(s*i-o*t);return this.x=t+c*d+o*h-l*u,this.y=i+c*u+l*d-s*h,this.z=r+c*h+s*u-o*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=vt(this.x,e.x,t.x),this.y=vt(this.y,e.y,t.y),this.z=vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=vt(this.x,e,t),this.y=vt(this.y,e,t),this.z=vt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,l=t.y,c=t.z;return this.x=r*c-s*l,this.y=s*o-i*c,this.z=i*l-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _o.copy(this).projectOnVector(e),this.sub(_o)}reflect(e){return this.sub(_o.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _o=new B,dd=new Ws;class us{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,l=s.count;o<l;o++)e.isMesh===!0?e.getVertexPosition(o,Vn):Vn.fromBufferAttribute(s,o),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ta.copy(i.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(gs),na.subVectors(this.max,gs),Cr.subVectors(e.a,gs),Pr.subVectors(e.b,gs),Lr.subVectors(e.c,gs),Pi.subVectors(Pr,Cr),Li.subVectors(Lr,Pr),Qi.subVectors(Cr,Lr);let t=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-Qi.z,Qi.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,Qi.z,0,-Qi.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-Qi.y,Qi.x,0];return!vo(t,Cr,Pr,Lr,na)||(t=[1,0,0,0,1,0,0,0,1],!vo(t,Cr,Pr,Lr,na))?!1:(ia.crossVectors(Pi,Li),t=[ia.x,ia.y,ia.z],vo(t,Cr,Pr,Lr,na))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const di=[new B,new B,new B,new B,new B,new B,new B,new B],Vn=new B,ta=new us,Cr=new B,Pr=new B,Lr=new B,Pi=new B,Li=new B,Qi=new B,gs=new B,na=new B,ia=new B,er=new B;function vo(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){er.fromArray(n,s);const l=r.x*Math.abs(er.x)+r.y*Math.abs(er.y)+r.z*Math.abs(er.z),c=e.dot(er),d=t.dot(er),u=i.dot(er);if(Math.max(-Math.max(c,d,u),Math.min(c,d,u))>l)return!1}return!0}const hp=new us,xs=new B,yo=new B;class Zs{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):hp.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xs.subVectors(e,this.center);const t=xs.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(xs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xs.copy(e.center).add(yo)),this.expandByPoint(xs.copy(e.center).sub(yo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ui=new B,bo=new B,ra=new B,ki=new B,So=new B,sa=new B,Mo=new B;class io{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ui)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ui.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ui.copy(this.origin).addScaledVector(this.direction,t),ui.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){bo.copy(e).add(t).multiplyScalar(.5),ra.copy(t).sub(e).normalize(),ki.copy(this.origin).sub(bo);const s=e.distanceTo(t)*.5,o=-this.direction.dot(ra),l=ki.dot(this.direction),c=-ki.dot(ra),d=ki.lengthSq(),u=Math.abs(1-o*o);let h,f,m,_;if(u>0)if(h=o*c-l,f=o*l-c,_=s*u,h>=0)if(f>=-_)if(f<=_){const S=1/u;h*=S,f*=S,m=h*(h+o*f+2*l)+f*(o*h+f+2*c)+d}else f=s,h=Math.max(0,-(o*f+l)),m=-h*h+f*(f+2*c)+d;else f=-s,h=Math.max(0,-(o*f+l)),m=-h*h+f*(f+2*c)+d;else f<=-_?(h=Math.max(0,-(-o*s+l)),f=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+d):f<=_?(h=0,f=Math.min(Math.max(-s,-c),s),m=f*(f+2*c)+d):(h=Math.max(0,-(o*s+l)),f=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+d);else f=o>0?-s:s,h=Math.max(0,-(o*f+l)),m=-h*h+f*(f+2*c)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(bo).addScaledVector(ra,f),m}intersectSphere(e,t){ui.subVectors(e.center,this.origin);const i=ui.dot(this.direction),r=ui.dot(ui)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),l=i-o,c=i+o;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,l,c;const d=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return d>=0?(i=(e.min.x-f.x)*d,r=(e.max.x-f.x)*d):(i=(e.max.x-f.x)*d,r=(e.min.x-f.x)*d),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(l=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(l=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||l>r)||((l>i||i!==i)&&(i=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ui)!==null}intersectTriangle(e,t,i,r,s){So.subVectors(t,e),sa.subVectors(i,e),Mo.crossVectors(So,sa);let o=this.direction.dot(Mo),l;if(o>0){if(r)return null;l=1}else if(o<0)l=-1,o=-o;else return null;ki.subVectors(this.origin,e);const c=l*this.direction.dot(sa.crossVectors(ki,sa));if(c<0)return null;const d=l*this.direction.dot(So.cross(ki));if(d<0||c+d>o)return null;const u=-l*ki.dot(Mo);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ht{constructor(e,t,i,r,s,o,l,c,d,u,h,f,m,_,S,g){Ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,l,c,d,u,h,f,m,_,S,g)}set(e,t,i,r,s,o,l,c,d,u,h,f,m,_,S,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=l,p[13]=c,p[2]=d,p[6]=u,p[10]=h,p[14]=f,p[3]=m,p[7]=_,p[11]=S,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ht().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/kr.setFromMatrixColumn(e,0).length(),s=1/kr.setFromMatrixColumn(e,1).length(),o=1/kr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),l=Math.sin(i),c=Math.cos(r),d=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=o*u,m=o*h,_=l*u,S=l*h;t[0]=c*u,t[4]=-c*h,t[8]=d,t[1]=m+_*d,t[5]=f-S*d,t[9]=-l*c,t[2]=S-f*d,t[6]=_+m*d,t[10]=o*c}else if(e.order==="YXZ"){const f=c*u,m=c*h,_=d*u,S=d*h;t[0]=f+S*l,t[4]=_*l-m,t[8]=o*d,t[1]=o*h,t[5]=o*u,t[9]=-l,t[2]=m*l-_,t[6]=S+f*l,t[10]=o*c}else if(e.order==="ZXY"){const f=c*u,m=c*h,_=d*u,S=d*h;t[0]=f-S*l,t[4]=-o*h,t[8]=_+m*l,t[1]=m+_*l,t[5]=o*u,t[9]=S-f*l,t[2]=-o*d,t[6]=l,t[10]=o*c}else if(e.order==="ZYX"){const f=o*u,m=o*h,_=l*u,S=l*h;t[0]=c*u,t[4]=_*d-m,t[8]=f*d+S,t[1]=c*h,t[5]=S*d+f,t[9]=m*d-_,t[2]=-d,t[6]=l*c,t[10]=o*c}else if(e.order==="YZX"){const f=o*c,m=o*d,_=l*c,S=l*d;t[0]=c*u,t[4]=S-f*h,t[8]=_*h+m,t[1]=h,t[5]=o*u,t[9]=-l*u,t[2]=-d*u,t[6]=m*h+_,t[10]=f-S*h}else if(e.order==="XZY"){const f=o*c,m=o*d,_=l*c,S=l*d;t[0]=c*u,t[4]=-h,t[8]=d*u,t[1]=f*h+S,t[5]=o*u,t[9]=m*h-_,t[2]=_*h-m,t[6]=l*u,t[10]=S*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fp,e,pp)}lookAt(e,t,i){const r=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Di.crossVectors(i,Tn),Di.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Di.crossVectors(i,Tn)),Di.normalize(),aa.crossVectors(Tn,Di),r[0]=Di.x,r[4]=aa.x,r[8]=Tn.x,r[1]=Di.y,r[5]=aa.y,r[9]=Tn.y,r[2]=Di.z,r[6]=aa.z,r[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],l=i[4],c=i[8],d=i[12],u=i[1],h=i[5],f=i[9],m=i[13],_=i[2],S=i[6],g=i[10],p=i[14],L=i[3],k=i[7],T=i[11],G=i[15],U=r[0],z=r[4],C=r[8],y=r[12],w=r[1],N=r[5],q=r[9],Y=r[13],ie=r[2],ne=r[6],Q=r[10],ue=r[14],te=r[3],ye=r[7],ce=r[11],ge=r[15];return s[0]=o*U+l*w+c*ie+d*te,s[4]=o*z+l*N+c*ne+d*ye,s[8]=o*C+l*q+c*Q+d*ce,s[12]=o*y+l*Y+c*ue+d*ge,s[1]=u*U+h*w+f*ie+m*te,s[5]=u*z+h*N+f*ne+m*ye,s[9]=u*C+h*q+f*Q+m*ce,s[13]=u*y+h*Y+f*ue+m*ge,s[2]=_*U+S*w+g*ie+p*te,s[6]=_*z+S*N+g*ne+p*ye,s[10]=_*C+S*q+g*Q+p*ce,s[14]=_*y+S*Y+g*ue+p*ge,s[3]=L*U+k*w+T*ie+G*te,s[7]=L*z+k*N+T*ne+G*ye,s[11]=L*C+k*q+T*Q+G*ce,s[15]=L*y+k*Y+T*ue+G*ge,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],l=e[5],c=e[9],d=e[13],u=e[2],h=e[6],f=e[10],m=e[14],_=e[3],S=e[7],g=e[11],p=e[15];return _*(+s*c*h-r*d*h-s*l*f+i*d*f+r*l*m-i*c*m)+S*(+t*c*m-t*d*f+s*o*f-r*o*m+r*d*u-s*c*u)+g*(+t*d*h-t*l*m-s*o*h+i*o*m+s*l*u-i*d*u)+p*(-r*l*u-t*c*h+t*l*f+r*o*h-i*o*f+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],l=e[5],c=e[6],d=e[7],u=e[8],h=e[9],f=e[10],m=e[11],_=e[12],S=e[13],g=e[14],p=e[15],L=h*g*d-S*f*d+S*c*m-l*g*m-h*c*p+l*f*p,k=_*f*d-u*g*d-_*c*m+o*g*m+u*c*p-o*f*p,T=u*S*d-_*h*d+_*l*m-o*S*m-u*l*p+o*h*p,G=_*h*c-u*S*c-_*l*f+o*S*f+u*l*g-o*h*g,U=t*L+i*k+r*T+s*G;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/U;return e[0]=L*z,e[1]=(S*f*s-h*g*s-S*r*m+i*g*m+h*r*p-i*f*p)*z,e[2]=(l*g*s-S*c*s+S*r*d-i*g*d-l*r*p+i*c*p)*z,e[3]=(h*c*s-l*f*s-h*r*d+i*f*d+l*r*m-i*c*m)*z,e[4]=k*z,e[5]=(u*g*s-_*f*s+_*r*m-t*g*m-u*r*p+t*f*p)*z,e[6]=(_*c*s-o*g*s-_*r*d+t*g*d+o*r*p-t*c*p)*z,e[7]=(o*f*s-u*c*s+u*r*d-t*f*d-o*r*m+t*c*m)*z,e[8]=T*z,e[9]=(_*h*s-u*S*s-_*i*m+t*S*m+u*i*p-t*h*p)*z,e[10]=(o*S*s-_*l*s+_*i*d-t*S*d-o*i*p+t*l*p)*z,e[11]=(u*l*s-o*h*s-u*i*d+t*h*d+o*i*m-t*l*m)*z,e[12]=G*z,e[13]=(u*S*r-_*h*r+_*i*f-t*S*f-u*i*g+t*h*g)*z,e[14]=(_*l*r-o*S*r-_*i*c+t*S*c+o*i*g-t*l*g)*z,e[15]=(o*h*r-u*l*r+u*i*c-t*h*c-o*i*f+t*l*f)*z,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,l=e.y,c=e.z,d=s*o,u=s*l;return this.set(d*o+i,d*l-r*c,d*c+r*l,0,d*l+r*c,u*l+i,u*c-r*o,0,d*c-r*l,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,l=t._z,c=t._w,d=s+s,u=o+o,h=l+l,f=s*d,m=s*u,_=s*h,S=o*u,g=o*h,p=l*h,L=c*d,k=c*u,T=c*h,G=i.x,U=i.y,z=i.z;return r[0]=(1-(S+p))*G,r[1]=(m+T)*G,r[2]=(_-k)*G,r[3]=0,r[4]=(m-T)*U,r[5]=(1-(f+p))*U,r[6]=(g+L)*U,r[7]=0,r[8]=(_+k)*z,r[9]=(g-L)*z,r[10]=(1-(f+S))*z,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=kr.set(r[0],r[1],r[2]).length();const o=kr.set(r[4],r[5],r[6]).length(),l=kr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Wn.copy(this);const d=1/s,u=1/o,h=1/l;return Wn.elements[0]*=d,Wn.elements[1]*=d,Wn.elements[2]*=d,Wn.elements[4]*=u,Wn.elements[5]*=u,Wn.elements[6]*=u,Wn.elements[8]*=h,Wn.elements[9]*=h,Wn.elements[10]*=h,t.setFromRotationMatrix(Wn),i.x=s,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,o,l=yi){const c=this.elements,d=2*s/(t-e),u=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r);let m,_;if(l===yi)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(l===$a)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,l=yi){const c=this.elements,d=1/(t-e),u=1/(i-r),h=1/(o-s),f=(t+e)*d,m=(i+r)*u;let _,S;if(l===yi)_=(o+s)*h,S=-2*h;else if(l===$a)_=s*h,S=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=S,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const kr=new B,Wn=new Ht,fp=new B(0,0,0),pp=new B(1,1,1),Di=new B,aa=new B,Tn=new B,ud=new Ht,hd=new Ws;class ci{constructor(e=0,t=0,i=0,r=ci.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],l=r[8],c=r[1],d=r[5],u=r[9],h=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,d),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,d)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,d));break;case"YZX":this._z=Math.asin(vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,d),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ud.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ud,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return hd.setFromEuler(this),this.setFromQuaternion(hd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ci.DEFAULT_ORDER="XYZ";class Pc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let mp=0;const fd=new B,Dr=new Ws,hi=new Ht,oa=new B,_s=new B,gp=new B,xp=new Ws,pd=new B(1,0,0),md=new B(0,1,0),gd=new B(0,0,1),xd={type:"added"},_p={type:"removed"},Ir={type:"childadded",child:null},wo={type:"childremoved",child:null};class Jt extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Jt.DEFAULT_UP.clone();const e=new B,t=new ci,i=new Ws,r=new B(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ht},normalMatrix:{value:new dt}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=Jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.premultiply(Dr),this}rotateX(e){return this.rotateOnAxis(pd,e)}rotateY(e){return this.rotateOnAxis(md,e)}rotateZ(e){return this.rotateOnAxis(gd,e)}translateOnAxis(e,t){return fd.copy(e).applyQuaternion(this.quaternion),this.position.add(fd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pd,e)}translateY(e){return this.translateOnAxis(md,e)}translateZ(e){return this.translateOnAxis(gd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?oa.copy(e):oa.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(_s,oa,this.up):hi.lookAt(oa,_s,this.up),this.quaternion.setFromRotationMatrix(hi),r&&(hi.extractRotation(r.matrixWorld),Dr.setFromRotationMatrix(hi),this.quaternion.premultiply(Dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xd),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_p),wo.child=e,this.dispatchEvent(wo),wo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xd),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,e,gp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,xp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let d=0,u=c.length;d<u;d++){const h=c[d];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,d=this.material.length;c<d;c++)l.push(s(e.materials,this.material[c]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];r.animations.push(s(e.animations,c))}}if(t){const l=o(e.geometries),c=o(e.materials),d=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),m=o(e.animations),_=o(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),d.length>0&&(i.textures=d),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(l){const c=[];for(const d in l){const u=l[d];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Jt.DEFAULT_UP=new B(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zn=new B,fi=new B,Eo=new B,pi=new B,Ur=new B,zr=new B,_d=new B,To=new B,Ao=new B,Ro=new B,Co=new Nt,Po=new Nt,Lo=new Nt;class Ln{constructor(e=new B,t=new B,i=new B){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Zn.subVectors(e,t),r.cross(Zn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Zn.subVectors(r,t),fi.subVectors(i,t),Eo.subVectors(e,t);const o=Zn.dot(Zn),l=Zn.dot(fi),c=Zn.dot(Eo),d=fi.dot(fi),u=fi.dot(Eo),h=o*d-l*l;if(h===0)return s.set(0,0,0),null;const f=1/h,m=(d*c-l*u)*f,_=(o*u-l*c)*f;return s.set(1-m-_,_,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,pi)===null?!1:pi.x>=0&&pi.y>=0&&pi.x+pi.y<=1}static getInterpolation(e,t,i,r,s,o,l,c){return this.getBarycoord(e,t,i,r,pi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,pi.x),c.addScaledVector(o,pi.y),c.addScaledVector(l,pi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Co.setScalar(0),Po.setScalar(0),Lo.setScalar(0),Co.fromBufferAttribute(e,t),Po.fromBufferAttribute(e,i),Lo.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Co,s.x),o.addScaledVector(Po,s.y),o.addScaledVector(Lo,s.z),o}static isFrontFacing(e,t,i,r){return Zn.subVectors(i,t),fi.subVectors(e,t),Zn.cross(fi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),fi.subVectors(this.a,this.b),Zn.cross(fi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ln.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ln.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Ln.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Ln.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ln.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,l;Ur.subVectors(r,i),zr.subVectors(s,i),To.subVectors(e,i);const c=Ur.dot(To),d=zr.dot(To);if(c<=0&&d<=0)return t.copy(i);Ao.subVectors(e,r);const u=Ur.dot(Ao),h=zr.dot(Ao);if(u>=0&&h<=u)return t.copy(r);const f=c*h-u*d;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(Ur,o);Ro.subVectors(e,s);const m=Ur.dot(Ro),_=zr.dot(Ro);if(_>=0&&m<=_)return t.copy(s);const S=m*d-c*_;if(S<=0&&d>=0&&_<=0)return l=d/(d-_),t.copy(i).addScaledVector(zr,l);const g=u*_-m*h;if(g<=0&&h-u>=0&&m-_>=0)return _d.subVectors(s,r),l=(h-u)/(h-u+(m-_)),t.copy(r).addScaledVector(_d,l);const p=1/(g+S+f);return o=S*p,l=f*p,t.copy(i).addScaledVector(Ur,o).addScaledVector(zr,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Ju={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},la={h:0,s:0,l:0};function ko(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Xe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=At.workingColorSpace){return this.r=e,this.g=t,this.b=i,At.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=At.workingColorSpace){if(e=Rc(e,1),t=vt(t,0,1),i=vt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=ko(o,s,e+1/3),this.g=ko(o,s,e),this.b=ko(o,s,e-1/3)}return At.toWorkingColorSpace(this,r),this}setStyle(e,t=Zt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],l=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const i=Ju[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return At.fromWorkingColorSpace(hn.copy(this),e),Math.round(vt(hn.r*255,0,255))*65536+Math.round(vt(hn.g*255,0,255))*256+Math.round(vt(hn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.fromWorkingColorSpace(hn.copy(this),t);const i=hn.r,r=hn.g,s=hn.b,o=Math.max(i,r,s),l=Math.min(i,r,s);let c,d;const u=(l+o)/2;if(l===o)c=0,d=0;else{const h=o-l;switch(d=u<=.5?h/(o+l):h/(2-o-l),o){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=d,e.l=u,e}getRGB(e,t=At.workingColorSpace){return At.fromWorkingColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Zt){At.fromWorkingColorSpace(hn.copy(this),e);const t=hn.r,i=hn.g,r=hn.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(la);const i=Ls(Ii.h,la.h,t),r=Ls(Ii.s,la.s,t),s=Ls(Ii.l,la.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const hn=new Xe;Xe.NAMES=Ju;let vp=0;class Ki extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Si(),this.name="",this.type="Material",this.blending=jr,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bl,this.blendDst=Sl,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ar,this.stencilZFail=Ar,this.stencilZPass=Ar,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==jr&&(i.blending=this.blending),this.side!==Yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==bl&&(i.blendSrc=this.blendSrc),this.blendDst!==Sl&&(i.blendDst=this.blendDst),this.blendEquation!==lr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rd&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ar&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ar&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ar&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const l in s){const c=s[l];delete c.metadata,o.push(c)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ot extends Ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.combine=Uu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const jt=new B,ca=new ct;let yp=0;class Hn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=sc,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ca.fromBufferAttribute(this,t),ca.applyMatrix3(e),this.setXY(t,ca.x,ca.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix3(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyMatrix4(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.applyNormalMatrix(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)jt.fromBufferAttribute(this,t),jt.transformDirection(e),this.setXYZ(t,jt.x,jt.y,jt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Kn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ut(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),r=Ut(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),r=Ut(r,this.array),s=Ut(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==sc&&(e.usage=this.usage),e}}class Qu extends Hn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class eh extends Hn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Yt extends Hn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let bp=0;const zn=new Ht,Do=new Jt,Fr=new B,An=new us,vs=new us,sn=new B;class gn extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ku(e)?eh:Qu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new dt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,i){return zn.makeTranslation(e,t,i),this.applyMatrix4(zn),this}scale(e,t,i){return zn.makeScale(e,t,i),this.applyMatrix4(zn),this}lookAt(e){return Do.lookAt(e),Do.updateMatrix(),this.applyMatrix4(Do.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Yt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];An.setFromBufferAttribute(s),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){const i=this.boundingSphere.center;if(An.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const l=t[s];vs.setFromBufferAttribute(l),this.morphTargetsRelative?(sn.addVectors(An.min,vs.min),An.expandByPoint(sn),sn.addVectors(An.max,vs.max),An.expandByPoint(sn)):(An.expandByPoint(vs.min),An.expandByPoint(vs.max))}An.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)sn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(sn));if(t)for(let s=0,o=t.length;s<o;s++){const l=t[s],c=this.morphTargetsRelative;for(let d=0,u=l.count;d<u;d++)sn.fromBufferAttribute(l,d),c&&(Fr.fromBufferAttribute(e,d),sn.add(Fr)),r=Math.max(r,i.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Hn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),l=[],c=[];for(let C=0;C<i.count;C++)l[C]=new B,c[C]=new B;const d=new B,u=new B,h=new B,f=new ct,m=new ct,_=new ct,S=new B,g=new B;function p(C,y,w){d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,w),f.fromBufferAttribute(s,C),m.fromBufferAttribute(s,y),_.fromBufferAttribute(s,w),u.sub(d),h.sub(d),m.sub(f),_.sub(f);const N=1/(m.x*_.y-_.x*m.y);isFinite(N)&&(S.copy(u).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(N),g.copy(h).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(N),l[C].add(S),l[y].add(S),l[w].add(S),c[C].add(g),c[y].add(g),c[w].add(g))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let C=0,y=L.length;C<y;++C){const w=L[C],N=w.start,q=w.count;for(let Y=N,ie=N+q;Y<ie;Y+=3)p(e.getX(Y+0),e.getX(Y+1),e.getX(Y+2))}const k=new B,T=new B,G=new B,U=new B;function z(C){G.fromBufferAttribute(r,C),U.copy(G);const y=l[C];k.copy(y),k.sub(G.multiplyScalar(G.dot(y))).normalize(),T.crossVectors(U,y);const N=T.dot(c[C])<0?-1:1;o.setXYZW(C,k.x,k.y,k.z,N)}for(let C=0,y=L.length;C<y;++C){const w=L[C],N=w.start,q=w.count;for(let Y=N,ie=N+q;Y<ie;Y+=3)z(e.getX(Y+0)),z(e.getX(Y+1)),z(e.getX(Y+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Hn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const r=new B,s=new B,o=new B,l=new B,c=new B,d=new B,u=new B,h=new B;if(e)for(let f=0,m=e.count;f<m;f+=3){const _=e.getX(f+0),S=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,S),o.fromBufferAttribute(t,g),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,S),d.fromBufferAttribute(i,g),l.add(u),c.add(u),d.add(u),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(g,d.x,d.y,d.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(l,c){const d=l.array,u=l.itemSize,h=l.normalized,f=new d.constructor(c.length*u);let m=0,_=0;for(let S=0,g=c.length;S<g;S++){l.isInterleavedBufferAttribute?m=c[S]*l.data.stride+l.offset:m=c[S]*u;for(let p=0;p<u;p++)f[_++]=d[m++]}return new Hn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new gn,i=this.index.array,r=this.attributes;for(const l in r){const c=r[l],d=e(c,i);t.setAttribute(l,d)}const s=this.morphAttributes;for(const l in s){const c=[],d=s[l];for(let u=0,h=d.length;u<h;u++){const f=d[u],m=e(f,i);c.push(m)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let l=0,c=o.length;l<c;l++){const d=o[l];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const d in c)c[d]!==void 0&&(e[d]=c[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const d=i[c];e.data.attributes[c]=d.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const d=this.morphAttributes[c],u=[];for(let h=0,f=d.length;h<f;h++){const m=d[h];u.push(m.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const d in r){const u=r[d];this.setAttribute(d,u.clone(t))}const s=e.morphAttributes;for(const d in s){const u=[],h=s[d];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[d]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let d=0,u=o.length;d<u;d++){const h=o[d];this.addGroup(h.start,h.count,h.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vd=new Ht,tr=new io,da=new Zs,yd=new B,ua=new B,ha=new B,fa=new B,Io=new B,pa=new B,bd=new B,ma=new B;class xt extends Jt{constructor(e=new gn,t=new Ot){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(s&&l){pa.set(0,0,0);for(let c=0,d=s.length;c<d;c++){const u=l[c],h=s[c];u!==0&&(Io.fromBufferAttribute(h,e),o?pa.addScaledVector(Io,u):pa.addScaledVector(Io.sub(t),u))}t.add(pa)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),da.copy(i.boundingSphere),da.applyMatrix4(s),tr.copy(e.ray).recast(e.near),!(da.containsPoint(tr.origin)===!1&&(tr.intersectSphere(da,yd)===null||tr.origin.distanceToSquared(yd)>(e.far-e.near)**2))&&(vd.copy(s).invert(),tr.copy(e.ray).applyMatrix4(vd),!(i.boundingBox!==null&&tr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,l=s.index,c=s.attributes.position,d=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,m=s.drawRange;if(l!==null)if(Array.isArray(o))for(let _=0,S=f.length;_<S;_++){const g=f[_],p=o[g.materialIndex],L=Math.max(g.start,m.start),k=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let T=L,G=k;T<G;T+=3){const U=l.getX(T),z=l.getX(T+1),C=l.getX(T+2);r=ga(this,p,e,i,d,u,h,U,z,C),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const _=Math.max(0,m.start),S=Math.min(l.count,m.start+m.count);for(let g=_,p=S;g<p;g+=3){const L=l.getX(g),k=l.getX(g+1),T=l.getX(g+2);r=ga(this,o,e,i,d,u,h,L,k,T),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,S=f.length;_<S;_++){const g=f[_],p=o[g.materialIndex],L=Math.max(g.start,m.start),k=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let T=L,G=k;T<G;T+=3){const U=T,z=T+1,C=T+2;r=ga(this,p,e,i,d,u,h,U,z,C),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const _=Math.max(0,m.start),S=Math.min(c.count,m.start+m.count);for(let g=_,p=S;g<p;g+=3){const L=g,k=g+1,T=g+2;r=ga(this,o,e,i,d,u,h,L,k,T),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function Sp(n,e,t,i,r,s,o,l){let c;if(e.side===yn?c=i.intersectTriangle(o,s,r,!0,l):c=i.intersectTriangle(r,s,o,e.side===Yi,l),c===null)return null;ma.copy(l),ma.applyMatrix4(n.matrixWorld);const d=t.ray.origin.distanceTo(ma);return d<t.near||d>t.far?null:{distance:d,point:ma.clone(),object:n}}function ga(n,e,t,i,r,s,o,l,c,d){n.getVertexPosition(l,ua),n.getVertexPosition(c,ha),n.getVertexPosition(d,fa);const u=Sp(n,e,t,i,ua,ha,fa,bd);if(u){const h=new B;Ln.getBarycoord(bd,ua,ha,fa,h),r&&(u.uv=Ln.getInterpolatedAttribute(r,l,c,d,h,new ct)),s&&(u.uv1=Ln.getInterpolatedAttribute(s,l,c,d,h,new ct)),o&&(u.normal=Ln.getInterpolatedAttribute(o,l,c,d,h,new B),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:l,b:c,c:d,normal:new B,materialIndex:0};Ln.getNormal(ua,ha,fa,f.normal),u.face=f,u.barycoord=h}return u}class Ri extends gn{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const l=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const c=[],d=[],u=[],h=[];let f=0,m=0;_("z","y","x",-1,-1,i,t,e,o,s,0),_("z","y","x",1,-1,i,t,-e,o,s,1),_("x","z","y",1,1,e,i,t,r,o,2),_("x","z","y",1,-1,e,i,-t,r,o,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Yt(d,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(h,2));function _(S,g,p,L,k,T,G,U,z,C,y){const w=T/z,N=G/C,q=T/2,Y=G/2,ie=U/2,ne=z+1,Q=C+1;let ue=0,te=0;const ye=new B;for(let ce=0;ce<Q;ce++){const ge=ce*N-Y;for(let Oe=0;Oe<ne;Oe++){const Ct=Oe*w-q;ye[S]=Ct*L,ye[g]=ge*k,ye[p]=ie,d.push(ye.x,ye.y,ye.z),ye[S]=0,ye[g]=0,ye[p]=U>0?1:-1,u.push(ye.x,ye.y,ye.z),h.push(Oe/z),h.push(1-ce/C),ue+=1}}for(let ce=0;ce<C;ce++)for(let ge=0;ge<z;ge++){const Oe=f+ge+ne*ce,Ct=f+ge+ne*(ce+1),ae=f+(ge+1)+ne*(ce+1),xe=f+(ge+1)+ne*ce;c.push(Oe,Ct,xe),c.push(Ct,ae,xe),te+=6}l.addGroup(m,te,y),m+=te,f+=ue}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ri(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function os(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function vn(n){const e={};for(let t=0;t<n.length;t++){const i=os(n[t]);for(const r in i)e[r]=i[r]}return e}function Mp(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function th(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const wp={clone:os,merge:vn};var Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qi extends Ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=Tp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=Mp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class nh extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=yi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ui=new B,Sd=new ct,Md=new ct;class Pn extends nh{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ns*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-e/Ui.z)}getViewSize(e,t){return this.getViewBounds(e,Sd,Md),t.subVectors(Md,Sd)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Jr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,d=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/d,r*=o.width/c,i*=o.height/d}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Nr=-90,Br=1;class Ap extends Jt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Pn(Nr,Br,e,t);r.layers=this.layers,this.add(r);const s=new Pn(Nr,Br,e,t);s.layers=this.layers,this.add(s);const o=new Pn(Nr,Br,e,t);o.layers=this.layers,this.add(o);const l=new Pn(Nr,Br,e,t);l.layers=this.layers,this.add(l);const c=new Pn(Nr,Br,e,t);c.layers=this.layers,this.add(c);const d=new Pn(Nr,Br,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,l,c]=t;for(const d of t)this.remove(d);if(e===yi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===$a)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,l,c,d,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,l),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,d),i.texture.generateMipmaps=S,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class ih extends mn{constructor(e=[],t=rs,i,r,s,o,l,c,d,u){super(e,t,i,r,s,o,l,c,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Rp extends Mr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ih(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ri(5,5,5),s=new qi({name:"CubemapFromEquirect",uniforms:os(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Vi});s.uniforms.tEquirect.value=t;const o=new xt(r,s),l=t.minFilter;return t.minFilter===fr&&(t.minFilter=wn),new Ap(1,10,this).update(e,o),t.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}class Pt extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cp={type:"move"};class Uo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const l=this._targetRay,c=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){o=!0;for(const S of e.hand.values()){const g=t.getJointPose(S,i),p=this._getHandJoint(d,S);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=d.joints["index-finger-tip"],h=d.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,_=.005;d.inputState.pinching&&f>m+_?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&f<=m-_&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Cp)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),d!==null&&(d.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Lc{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xe(e),this.density=t}clone(){return new Lc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Pp extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ci,this.environmentIntensity=1,this.environmentRotation=new ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Lp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=sc,this.updateRanges=[],this.version=0,this.uuid=Si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Si()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const _n=new B;class Ka{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Kn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ut(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ut(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),r=Ut(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ut(t,this.array),i=Ut(i,this.array),r=Ut(r,this.array),s=Ut(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Ka(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ac extends Ki{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Or;const ys=new B,Hr=new B,Gr=new B,Xr=new ct,bs=new ct,rh=new Ht,xa=new B,Ss=new B,_a=new B,wd=new ct,zo=new ct,Ed=new ct;class ja extends Jt{constructor(e=new ac){if(super(),this.isSprite=!0,this.type="Sprite",Or===void 0){Or=new gn;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Lp(t,5);Or.setIndex([0,1,2,0,2,3]),Or.setAttribute("position",new Ka(i,3,0,!1)),Or.setAttribute("uv",new Ka(i,2,3,!1))}this.geometry=Or,this.material=e,this.center=new ct(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hr.setFromMatrixScale(this.matrixWorld),rh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hr.multiplyScalar(-Gr.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;va(xa.set(-.5,-.5,0),Gr,o,Hr,r,s),va(Ss.set(.5,-.5,0),Gr,o,Hr,r,s),va(_a.set(.5,.5,0),Gr,o,Hr,r,s),wd.set(0,0),zo.set(1,0),Ed.set(1,1);let l=e.ray.intersectTriangle(xa,Ss,_a,!1,ys);if(l===null&&(va(Ss.set(-.5,.5,0),Gr,o,Hr,r,s),zo.set(0,1),l=e.ray.intersectTriangle(xa,_a,Ss,!1,ys),l===null))return;const c=e.ray.origin.distanceTo(ys);c<e.near||c>e.far||t.push({distance:c,point:ys.clone(),uv:Ln.getInterpolation(ys,xa,Ss,_a,wd,zo,Ed,new ct),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function va(n,e,t,i,r,s){Xr.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(bs.x=s*Xr.x-r*Xr.y,bs.y=r*Xr.x+s*Xr.y):bs.copy(Xr),n.copy(e),n.x+=bs.x,n.y+=bs.y,n.applyMatrix4(rh)}const Fo=new B,kp=new B,Dp=new dt;class ar{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Fo.subVectors(i,t).cross(kp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Fo),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Dp.getNormalMatrix(e),r=this.coplanarPoint(Fo).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const nr=new Zs,ya=new B;class kc{constructor(e=new ar,t=new ar,i=new ar,r=new ar,s=new ar,o=new ar){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(r),l[4].copy(s),l[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yi){const i=this.planes,r=e.elements,s=r[0],o=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],f=r[7],m=r[8],_=r[9],S=r[10],g=r[11],p=r[12],L=r[13],k=r[14],T=r[15];if(i[0].setComponents(c-s,f-d,g-m,T-p).normalize(),i[1].setComponents(c+s,f+d,g+m,T+p).normalize(),i[2].setComponents(c+o,f+u,g+_,T+L).normalize(),i[3].setComponents(c-o,f-u,g-_,T-L).normalize(),i[4].setComponents(c-l,f-h,g-S,T-k).normalize(),t===yi)i[5].setComponents(c+l,f+h,g+S,T+k).normalize();else if(t===$a)i[5].setComponents(l,h,S,k).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){return nr.center.set(0,0,0),nr.radius=.7071067811865476,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(ya.x=r.normal.x>0?e.max.x:e.min.x,ya.y=r.normal.y>0?e.max.y:e.min.y,ya.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ya)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Dc extends Ki{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ja=new B,Qa=new B,Td=new Ht,Ms=new io,ba=new Zs,No=new B,Ad=new B;class Ip extends Jt{constructor(e=new gn,t=new Dc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Ja.fromBufferAttribute(t,r-1),Qa.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Ja.distanceTo(Qa);e.setAttribute("lineDistance",new Yt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(r),ba.radius+=s,e.ray.intersectsSphere(ba)===!1)return;Td.copy(r).invert(),Ms.copy(e.ray).applyMatrix4(Td);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,d=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const m=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let S=m,g=_-1;S<g;S+=d){const p=u.getX(S),L=u.getX(S+1),k=Sa(this,e,Ms,c,p,L,S);k&&t.push(k)}if(this.isLineLoop){const S=u.getX(_-1),g=u.getX(m),p=Sa(this,e,Ms,c,S,g,_-1);p&&t.push(p)}}else{const m=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let S=m,g=_-1;S<g;S+=d){const p=Sa(this,e,Ms,c,S,S+1,S);p&&t.push(p)}if(this.isLineLoop){const S=Sa(this,e,Ms,c,_-1,m,_-1);S&&t.push(S)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function Sa(n,e,t,i,r,s,o){const l=n.geometry.attributes.position;if(Ja.fromBufferAttribute(l,r),Qa.fromBufferAttribute(l,s),t.distanceSqToSegment(Ja,Qa,No,Ad)>i)return;No.applyMatrix4(n.matrixWorld);const d=e.ray.origin.distanceTo(No);if(!(d<e.near||d>e.far))return{distance:d,point:Ad.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}const Rd=new B,Cd=new B;class sh extends Ip{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Rd.fromBufferAttribute(t,r),Cd.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Rd.distanceTo(Cd);e.setAttribute("lineDistance",new Yt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ah extends Ki{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Pd=new Ht,oc=new io,Ma=new Zs,wa=new B;class Up extends Jt{constructor(e=new gn,t=new ah){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ma.copy(i.boundingSphere),Ma.applyMatrix4(r),Ma.radius+=s,e.ray.intersectsSphere(Ma)===!1)return;Pd.copy(r).invert(),oc.copy(e.ray).applyMatrix4(Pd);const l=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=l*l,d=i.index,h=i.attributes.position;if(d!==null){const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,S=m;_<S;_++){const g=d.getX(_);wa.fromBufferAttribute(h,g),Ld(wa,g,c,r,e,t,this)}}else{const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,S=m;_<S;_++)wa.fromBufferAttribute(h,_),Ld(wa,_,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}}function Ld(n,e,t,i,r,s,o){const l=oc.distanceSqToPoint(n);if(l<t){const c=new B;oc.closestPointToPoint(n,c),c.applyMatrix4(i);const d=r.ray.origin.distanceTo(c);if(d<r.near||d>r.far)return;s.push({distance:d,distanceToRay:Math.sqrt(l),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Oi extends mn{constructor(e,t,i,r,s,o,l,c,d){super(e,t,i,r,s,o,l,c,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class oh extends mn{constructor(e,t,i=Sr,r,s,o,l=ii,c=ii,d,u=zs){if(u!==zs&&u!==Fs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,r,s,o,l,c,u,i,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Cc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ys extends gn{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:l,thetaLength:c};const d=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],m=[];let _=0;const S=[],g=i/2;let p=0;L(),o===!1&&(e>0&&k(!0),t>0&&k(!1)),this.setIndex(u),this.setAttribute("position",new Yt(h,3)),this.setAttribute("normal",new Yt(f,3)),this.setAttribute("uv",new Yt(m,2));function L(){const T=new B,G=new B;let U=0;const z=(t-e)/i;for(let C=0;C<=s;C++){const y=[],w=C/s,N=w*(t-e)+e;for(let q=0;q<=r;q++){const Y=q/r,ie=Y*c+l,ne=Math.sin(ie),Q=Math.cos(ie);G.x=N*ne,G.y=-w*i+g,G.z=N*Q,h.push(G.x,G.y,G.z),T.set(ne,z,Q).normalize(),f.push(T.x,T.y,T.z),m.push(Y,1-w),y.push(_++)}S.push(y)}for(let C=0;C<r;C++)for(let y=0;y<s;y++){const w=S[y][C],N=S[y+1][C],q=S[y+1][C+1],Y=S[y][C+1];(e>0||y!==0)&&(u.push(w,N,Y),U+=3),(t>0||y!==s-1)&&(u.push(N,q,Y),U+=3)}d.addGroup(p,U,0),p+=U}function k(T){const G=_,U=new ct,z=new B;let C=0;const y=T===!0?e:t,w=T===!0?1:-1;for(let q=1;q<=r;q++)h.push(0,g*w,0),f.push(0,w,0),m.push(.5,.5),_++;const N=_;for(let q=0;q<=r;q++){const ie=q/r*c+l,ne=Math.cos(ie),Q=Math.sin(ie);z.x=y*Q,z.y=g*w,z.z=y*ne,h.push(z.x,z.y,z.z),f.push(0,w,0),U.x=ne*.5+.5,U.y=Q*.5*w+.5,m.push(U.x,U.y),_++}for(let q=0;q<r;q++){const Y=G+q,ie=N+q;T===!0?u.push(ie,ie+1,Y):u.push(ie+1,ie,Y),C+=3}d.addGroup(p,C,T===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ys(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class qs extends Ys{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,l=Math.PI*2){super(0,e,t,i,r,s,o,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:l}}static fromJSON(e){return new qs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ic extends gn{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],o=[];l(r),d(i),u(),this.setAttribute("position",new Yt(s,3)),this.setAttribute("normal",new Yt(s.slice(),3)),this.setAttribute("uv",new Yt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function l(L){const k=new B,T=new B,G=new B;for(let U=0;U<t.length;U+=3)m(t[U+0],k),m(t[U+1],T),m(t[U+2],G),c(k,T,G,L)}function c(L,k,T,G){const U=G+1,z=[];for(let C=0;C<=U;C++){z[C]=[];const y=L.clone().lerp(T,C/U),w=k.clone().lerp(T,C/U),N=U-C;for(let q=0;q<=N;q++)q===0&&C===U?z[C][q]=y:z[C][q]=y.clone().lerp(w,q/N)}for(let C=0;C<U;C++)for(let y=0;y<2*(U-C)-1;y++){const w=Math.floor(y/2);y%2===0?(f(z[C][w+1]),f(z[C+1][w]),f(z[C][w])):(f(z[C][w+1]),f(z[C+1][w+1]),f(z[C+1][w]))}}function d(L){const k=new B;for(let T=0;T<s.length;T+=3)k.x=s[T+0],k.y=s[T+1],k.z=s[T+2],k.normalize().multiplyScalar(L),s[T+0]=k.x,s[T+1]=k.y,s[T+2]=k.z}function u(){const L=new B;for(let k=0;k<s.length;k+=3){L.x=s[k+0],L.y=s[k+1],L.z=s[k+2];const T=g(L)/2/Math.PI+.5,G=p(L)/Math.PI+.5;o.push(T,1-G)}_(),h()}function h(){for(let L=0;L<o.length;L+=6){const k=o[L+0],T=o[L+2],G=o[L+4],U=Math.max(k,T,G),z=Math.min(k,T,G);U>.9&&z<.1&&(k<.2&&(o[L+0]+=1),T<.2&&(o[L+2]+=1),G<.2&&(o[L+4]+=1))}}function f(L){s.push(L.x,L.y,L.z)}function m(L,k){const T=L*3;k.x=e[T+0],k.y=e[T+1],k.z=e[T+2]}function _(){const L=new B,k=new B,T=new B,G=new B,U=new ct,z=new ct,C=new ct;for(let y=0,w=0;y<s.length;y+=9,w+=6){L.set(s[y+0],s[y+1],s[y+2]),k.set(s[y+3],s[y+4],s[y+5]),T.set(s[y+6],s[y+7],s[y+8]),U.set(o[w+0],o[w+1]),z.set(o[w+2],o[w+3]),C.set(o[w+4],o[w+5]),G.copy(L).add(k).add(T).divideScalar(3);const N=g(G);S(U,w+0,L,N),S(z,w+2,k,N),S(C,w+4,T,N)}}function S(L,k,T,G){G<0&&L.x===1&&(o[k]=L.x-1),T.x===0&&T.z===0&&(o[k]=G/2/Math.PI+.5)}function g(L){return Math.atan2(L.z,-L.x)}function p(L){return Math.atan2(-L.y,Math.sqrt(L.x*L.x+L.z*L.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ic(e.vertices,e.indices,e.radius,e.details)}}class $s extends Ic{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new $s(e.radius,e.detail)}}const Ea=new B,Ta=new B,Bo=new B,Aa=new Ln;class zp extends gn{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(Jr*t),o=e.getIndex(),l=e.getAttribute("position"),c=o?o.count:l.count,d=[0,0,0],u=["a","b","c"],h=new Array(3),f={},m=[];for(let _=0;_<c;_+=3){o?(d[0]=o.getX(_),d[1]=o.getX(_+1),d[2]=o.getX(_+2)):(d[0]=_,d[1]=_+1,d[2]=_+2);const{a:S,b:g,c:p}=Aa;if(S.fromBufferAttribute(l,d[0]),g.fromBufferAttribute(l,d[1]),p.fromBufferAttribute(l,d[2]),Aa.getNormal(Bo),h[0]=`${Math.round(S.x*r)},${Math.round(S.y*r)},${Math.round(S.z*r)}`,h[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,h[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let L=0;L<3;L++){const k=(L+1)%3,T=h[L],G=h[k],U=Aa[u[L]],z=Aa[u[k]],C=`${T}_${G}`,y=`${G}_${T}`;y in f&&f[y]?(Bo.dot(f[y].normal)<=s&&(m.push(U.x,U.y,U.z),m.push(z.x,z.y,z.z)),f[y]=null):C in f||(f[C]={index0:d[L],index1:d[k],normal:Bo.clone()})}}for(const _ in f)if(f[_]){const{index0:S,index1:g}=f[_];Ea.fromBufferAttribute(l,S),Ta.fromBufferAttribute(l,g),m.push(Ea.x,Ea.y,Ea.z),m.push(Ta.x,Ta.y,Ta.z)}this.setAttribute("position",new Yt(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Gn extends gn{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,l=Math.floor(i),c=Math.floor(r),d=l+1,u=c+1,h=e/l,f=t/c,m=[],_=[],S=[],g=[];for(let p=0;p<u;p++){const L=p*f-o;for(let k=0;k<d;k++){const T=k*h-s;_.push(T,-L,0),S.push(0,0,1),g.push(k/l),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let L=0;L<l;L++){const k=L+d*p,T=L+d*(p+1),G=L+1+d*(p+1),U=L+1+d*p;m.push(k,T,U),m.push(T,G,U)}this.setIndex(m),this.setAttribute("position",new Yt(_,3)),this.setAttribute("normal",new Yt(S,3)),this.setAttribute("uv",new Yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ks extends gn{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const l=[],c=[],d=[],u=[];let h=e;const f=(t-e)/r,m=new B,_=new ct;for(let S=0;S<=r;S++){for(let g=0;g<=i;g++){const p=s+g/i*o;m.x=h*Math.cos(p),m.y=h*Math.sin(p),c.push(m.x,m.y,m.z),d.push(0,0,1),_.x=(m.x/t+1)/2,_.y=(m.y/t+1)/2,u.push(_.x,_.y)}h+=f}for(let S=0;S<r;S++){const g=S*(i+1);for(let p=0;p<i;p++){const L=p+g,k=L,T=L+i+1,G=L+i+2,U=L+1;l.push(k,T,U),l.push(T,G,U)}}this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(d,3)),this.setAttribute("uv",new Yt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ks(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class js extends gn{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(o+l,Math.PI);let d=0;const u=[],h=new B,f=new B,m=[],_=[],S=[],g=[];for(let p=0;p<=i;p++){const L=[],k=p/i;let T=0;p===0&&o===0?T=.5/t:p===i&&c===Math.PI&&(T=-.5/t);for(let G=0;G<=t;G++){const U=G/t;h.x=-e*Math.cos(r+U*s)*Math.sin(o+k*l),h.y=e*Math.cos(o+k*l),h.z=e*Math.sin(r+U*s)*Math.sin(o+k*l),_.push(h.x,h.y,h.z),f.copy(h).normalize(),S.push(f.x,f.y,f.z),g.push(U+T,1-k),L.push(d++)}u.push(L)}for(let p=0;p<i;p++)for(let L=0;L<t;L++){const k=u[p][L+1],T=u[p][L],G=u[p+1][L],U=u[p+1][L+1];(p!==0||o>0)&&m.push(k,T,U),(p!==i-1||c<Math.PI)&&m.push(T,G,U)}this.setIndex(m),this.setAttribute("position",new Yt(_,3)),this.setAttribute("normal",new Yt(S,3)),this.setAttribute("uv",new Yt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new js(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class xi extends Ki{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qu,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Fp extends Ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Np extends Ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const kd={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Bp{constructor(e,t,i){const r=this;let s=!1,o=0,l=0,c;const d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){l++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,l),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,l),o===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return d.push(u,h),this},this.removeHandler=function(u){const h=d.indexOf(u);return h!==-1&&d.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=d.length;h<f;h+=2){const m=d[h],_=d[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null}}}const Op=new Bp;class Uc{constructor(e){this.manager=e!==void 0?e:Op,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Uc.DEFAULT_MATERIAL_NAME="__DEFAULT";class Hp extends Uc{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,o=kd.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;const l=Bs("img");function c(){u(),kd.add(e,this),t&&t(this),s.manager.itemEnd(e)}function d(h){u(),r&&r(h),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){l.removeEventListener("load",c,!1),l.removeEventListener("error",d,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",d,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),s.manager.itemStart(e),l.src=e,l}}class Gp extends Uc{constructor(e){super(e)}load(e,t,i,r){const s=new mn,o=new Hp(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(l){s.image=l,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class zc extends Jt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Xe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Xp extends zc{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Oo=new Ht,Dd=new B,Id=new B;class lh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new Ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kc,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Dd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dd),Id.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Id),t.updateMatrixWorld(),Oo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oo),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Oo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Ud=new Ht,ws=new B,Ho=new B;class Vp extends lh{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new Nt(2,1,1,1),new Nt(0,1,1,1),new Nt(3,1,1,1),new Nt(1,1,1,1),new Nt(3,0,1,1),new Nt(1,0,1,1)],this._cubeDirections=[new B(1,0,0),new B(-1,0,0),new B(0,0,1),new B(0,0,-1),new B(0,1,0),new B(0,-1,0)],this._cubeUps=[new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,1,0),new B(0,0,1),new B(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),ws.setFromMatrixPosition(e.matrixWorld),i.position.copy(ws),Ho.copy(i.position),Ho.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ho),i.updateMatrixWorld(),r.makeTranslation(-ws.x,-ws.y,-ws.z),Ud.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ud)}}class Ra extends zc{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Vp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class ch extends nh{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,l=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,o=s+d*this.view.width,l-=u*this.view.offsetY,c=l-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Wp extends lh{constructor(){super(new ch(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zp extends zc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Wp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Yp extends Pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const zd=new Ht;class qp{constructor(e,t,i=0,r=1/0){this.ray=new io(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Pc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zd.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zd),this}intersectObject(e,t=!0,i=[]){return lc(e,this,i,t),i.sort(Fd),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)lc(e[r],this,i,t);return i.sort(Fd),i}}function Fd(n,e){return n.distance-e.distance}function lc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let o=0,l=s.length;o<l;o++)lc(s[o],e,t,!0)}}function Nd(n,e,t,i){const r=$p(i);switch(t){case Hu:return n*e;case Xu:return n*e;case Vu:return n*e*2;case Wu:return n*e/r.components*r.byteLength;case Ec:return n*e/r.components*r.byteLength;case Zu:return n*e*2/r.components*r.byteLength;case Tc:return n*e*2/r.components*r.byteLength;case Gu:return n*e*3/r.components*r.byteLength;case ei:return n*e*4/r.components*r.byteLength;case Ac:return n*e*4/r.components*r.byteLength;case Fa:case Na:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ba:case Oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Il:case zl:return Math.max(n,16)*Math.max(e,8)/4;case Dl:case Ul:return Math.max(n,8)*Math.max(e,8)/2;case Fl:case Nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Gl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Xl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Wl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Yl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ql:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case $l:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Jl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Ql:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ha:case ec:case tc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Yu:case nc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ic:case rc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function $p(n){switch(n){case Ti:case Nu:return{byteLength:1,components:1};case Is:case Bu:case Vs:return{byteLength:2,components:1};case Mc:case wc:return{byteLength:2,components:4};case Sr:case Sc:case vi:return{byteLength:4,components:1};case Ou:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function dh(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Kp(n){const e=new WeakMap;function t(l,c){const d=l.array,u=l.usage,h=d.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,d,u),l.onUploadCallback();let m;if(d instanceof Float32Array)m=n.FLOAT;else if(d instanceof Uint16Array)l.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=n.SHORT;else if(d instanceof Uint32Array)m=n.UNSIGNED_INT;else if(d instanceof Int32Array)m=n.INT;else if(d instanceof Int8Array)m=n.BYTE;else if(d instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,d){const u=c.array,h=c.updateRanges;if(n.bindBuffer(d,l),h.length===0)n.bufferSubData(d,0,u);else{h.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<h.length;m++){const _=h[f],S=h[m];S.start<=_.start+_.count+1?_.count=Math.max(_.count,S.start+S.count-_.start):(++f,h[f]=S)}h.length=f+1;for(let m=0,_=h.length;m<_;m++){const S=h[m];n.bufferSubData(d,S.start*u.BYTES_PER_ELEMENT,u,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:r,remove:s,update:o}}var jp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jp=`#ifdef USE_ALPHAHASH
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
#endif`,Qp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,im=`#ifdef USE_AOMAP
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
#endif`,rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sm=`#ifdef USE_BATCHING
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
#endif`,am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,om=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dm=`#ifdef USE_IRIDESCENCE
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
#endif`,um=`#ifdef USE_BUMPMAP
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
#endif`,hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_m=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ym=`#define PI 3.141592653589793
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
} // validated`,bm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Sm=`vec3 transformedNormal = objectNormal;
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
#endif`,Mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Tm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Am="gl_FragColor = linearToOutputTexel( gl_FragColor );",Rm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cm=`#ifdef USE_ENVMAP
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
#endif`,Pm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nm=`#ifdef USE_GRADIENTMAP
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
}`,Bm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Om=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Gm=`uniform bool receiveShadow;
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
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qm=`PhysicalMaterial material;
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
#endif`,$m=`struct PhysicalMaterial {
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
}`,Km=`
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Qm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,e0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,i0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,a0=`#if defined( USE_POINTS_UV )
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
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,l0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,u0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`#ifdef USE_MORPHTARGETS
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
#endif`,f0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,m0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v0=`#ifdef USE_NORMALMAP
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
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,b0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,S0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,R0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,C0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,k0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U0=`float getShadowMask() {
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
}`,z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,N0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,O0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const K0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j0=`uniform sampler2D t2D;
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`#include <common>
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
}`,ig=`#if DEPTH_PACKING == 3200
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
}`,rg=`#define DISTANCE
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
}`,sg=`#define DISTANCE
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
}`,ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,og=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lg=`uniform float scale;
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
}`,cg=`uniform vec3 diffuse;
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
}`,dg=`#include <common>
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
}`,ug=`uniform vec3 diffuse;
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
}`,hg=`#define LAMBERT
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
}`,fg=`#define LAMBERT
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
}`,pg=`#define MATCAP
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
}`,mg=`#define MATCAP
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
}`,gg=`#define NORMAL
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
}`,xg=`#define NORMAL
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
}`,_g=`#define PHONG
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
}`,vg=`#define PHONG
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
}`,yg=`#define STANDARD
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
}`,bg=`#define STANDARD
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
}`,Sg=`#define TOON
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
}`,Mg=`#define TOON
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
}`,wg=`uniform float size;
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,Ag=`uniform vec3 color;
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
}`,Rg=`uniform float rotation;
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
}`,Cg=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:jp,alphahash_pars_fragment:Jp,alphamap_fragment:Qp,alphamap_pars_fragment:em,alphatest_fragment:tm,alphatest_pars_fragment:nm,aomap_fragment:im,aomap_pars_fragment:rm,batching_pars_vertex:sm,batching_vertex:am,begin_vertex:om,beginnormal_vertex:lm,bsdfs:cm,iridescence_fragment:dm,bumpmap_pars_fragment:um,clipping_planes_fragment:hm,clipping_planes_pars_fragment:fm,clipping_planes_pars_vertex:pm,clipping_planes_vertex:mm,color_fragment:gm,color_pars_fragment:xm,color_pars_vertex:_m,color_vertex:vm,common:ym,cube_uv_reflection_fragment:bm,defaultnormal_vertex:Sm,displacementmap_pars_vertex:Mm,displacementmap_vertex:wm,emissivemap_fragment:Em,emissivemap_pars_fragment:Tm,colorspace_fragment:Am,colorspace_pars_fragment:Rm,envmap_fragment:Cm,envmap_common_pars_fragment:Pm,envmap_pars_fragment:Lm,envmap_pars_vertex:km,envmap_physical_pars_fragment:Xm,envmap_vertex:Dm,fog_vertex:Im,fog_pars_vertex:Um,fog_fragment:zm,fog_pars_fragment:Fm,gradientmap_pars_fragment:Nm,lightmap_pars_fragment:Bm,lights_lambert_fragment:Om,lights_lambert_pars_fragment:Hm,lights_pars_begin:Gm,lights_toon_fragment:Vm,lights_toon_pars_fragment:Wm,lights_phong_fragment:Zm,lights_phong_pars_fragment:Ym,lights_physical_fragment:qm,lights_physical_pars_fragment:$m,lights_fragment_begin:Km,lights_fragment_maps:jm,lights_fragment_end:Jm,logdepthbuf_fragment:Qm,logdepthbuf_pars_fragment:e0,logdepthbuf_pars_vertex:t0,logdepthbuf_vertex:n0,map_fragment:i0,map_pars_fragment:r0,map_particle_fragment:s0,map_particle_pars_fragment:a0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:l0,morphinstance_vertex:c0,morphcolor_vertex:d0,morphnormal_vertex:u0,morphtarget_pars_vertex:h0,morphtarget_vertex:f0,normal_fragment_begin:p0,normal_fragment_maps:m0,normal_pars_fragment:g0,normal_pars_vertex:x0,normal_vertex:_0,normalmap_pars_fragment:v0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:b0,clearcoat_pars_fragment:S0,iridescence_pars_fragment:M0,opaque_fragment:w0,packing:E0,premultiplied_alpha_fragment:T0,project_vertex:A0,dithering_fragment:R0,dithering_pars_fragment:C0,roughnessmap_fragment:P0,roughnessmap_pars_fragment:L0,shadowmap_pars_fragment:k0,shadowmap_pars_vertex:D0,shadowmap_vertex:I0,shadowmask_pars_fragment:U0,skinbase_vertex:z0,skinning_pars_vertex:F0,skinning_vertex:N0,skinnormal_vertex:B0,specularmap_fragment:O0,specularmap_pars_fragment:H0,tonemapping_fragment:G0,tonemapping_pars_fragment:X0,transmission_fragment:V0,transmission_pars_fragment:W0,uv_pars_fragment:Z0,uv_pars_vertex:Y0,uv_vertex:q0,worldpos_vertex:$0,background_vert:K0,background_frag:j0,backgroundCube_vert:J0,backgroundCube_frag:Q0,cube_vert:eg,cube_frag:tg,depth_vert:ng,depth_frag:ig,distanceRGBA_vert:rg,distanceRGBA_frag:sg,equirect_vert:ag,equirect_frag:og,linedashed_vert:lg,linedashed_frag:cg,meshbasic_vert:dg,meshbasic_frag:ug,meshlambert_vert:hg,meshlambert_frag:fg,meshmatcap_vert:pg,meshmatcap_frag:mg,meshnormal_vert:gg,meshnormal_frag:xg,meshphong_vert:_g,meshphong_frag:vg,meshphysical_vert:yg,meshphysical_frag:bg,meshtoon_vert:Sg,meshtoon_frag:Mg,points_vert:wg,points_frag:Eg,shadow_vert:Tg,shadow_frag:Ag,sprite_vert:Rg,sprite_frag:Cg},Te={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},ai={basic:{uniforms:vn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:vn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:vn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:vn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:vn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Xe(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:vn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:vn([Te.points,Te.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:vn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:vn([Te.common,Te.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:vn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:vn([Te.sprite,Te.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:vn([Te.common,Te.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:vn([Te.lights,Te.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};ai.physical={uniforms:vn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const Ca={r:0,b:0,g:0},ir=new ci,Pg=new Ht;function Lg(n,e,t,i,r,s,o){const l=new Xe(0);let c=s===!0?0:1,d,u,h=null,f=0,m=null;function _(k){let T=k.isScene===!0?k.background:null;return T&&T.isTexture&&(T=(k.backgroundBlurriness>0?t:e).get(T)),T}function S(k){let T=!1;const G=_(k);G===null?p(l,c):G&&G.isColor&&(p(G,1),T=!0);const U=n.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(k,T){const G=_(T);G&&(G.isCubeTexture||G.mapping===no)?(u===void 0&&(u=new xt(new Ri(1,1,1),new qi({name:"BackgroundCubeMaterial",uniforms:os(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,z,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ir.copy(T.backgroundRotation),ir.x*=-1,ir.y*=-1,ir.z*=-1,G.isCubeTexture&&G.isRenderTargetTexture===!1&&(ir.y*=-1,ir.z*=-1),u.material.uniforms.envMap.value=G,u.material.uniforms.flipEnvMap.value=G.isCubeTexture&&G.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Pg.makeRotationFromEuler(ir)),u.material.toneMapped=At.getTransfer(G.colorSpace)!==Ft,(h!==G||f!==G.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=G,f=G.version,m=n.toneMapping),u.layers.enableAll(),k.unshift(u,u.geometry,u.material,0,0,null)):G&&G.isTexture&&(d===void 0&&(d=new xt(new Gn(2,2),new qi({name:"BackgroundMaterial",uniforms:os(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=G,d.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,d.material.toneMapped=At.getTransfer(G.colorSpace)!==Ft,G.matrixAutoUpdate===!0&&G.updateMatrix(),d.material.uniforms.uvTransform.value.copy(G.matrix),(h!==G||f!==G.version||m!==n.toneMapping)&&(d.material.needsUpdate=!0,h=G,f=G.version,m=n.toneMapping),d.layers.enableAll(),k.unshift(d,d.geometry,d.material,0,0,null))}function p(k,T){k.getRGB(Ca,th(n)),i.buffers.color.setClear(Ca.r,Ca.g,Ca.b,T,o)}function L(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return l},setClearColor:function(k,T=1){l.set(k),c=T,p(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(k){c=k,p(l,c)},render:S,addToRenderList:g,dispose:L}}function kg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,o=!1;function l(w,N,q,Y,ie){let ne=!1;const Q=h(Y,q,N);s!==Q&&(s=Q,d(s.object)),ne=m(w,Y,q,ie),ne&&_(w,Y,q,ie),ie!==null&&e.update(ie,n.ELEMENT_ARRAY_BUFFER),(ne||o)&&(o=!1,T(w,N,q,Y),ie!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(ie).buffer))}function c(){return n.createVertexArray()}function d(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function h(w,N,q){const Y=q.wireframe===!0;let ie=i[w.id];ie===void 0&&(ie={},i[w.id]=ie);let ne=ie[N.id];ne===void 0&&(ne={},ie[N.id]=ne);let Q=ne[Y];return Q===void 0&&(Q=f(c()),ne[Y]=Q),Q}function f(w){const N=[],q=[],Y=[];for(let ie=0;ie<t;ie++)N[ie]=0,q[ie]=0,Y[ie]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:q,attributeDivisors:Y,object:w,attributes:{},index:null}}function m(w,N,q,Y){const ie=s.attributes,ne=N.attributes;let Q=0;const ue=q.getAttributes();for(const te in ue)if(ue[te].location>=0){const ce=ie[te];let ge=ne[te];if(ge===void 0&&(te==="instanceMatrix"&&w.instanceMatrix&&(ge=w.instanceMatrix),te==="instanceColor"&&w.instanceColor&&(ge=w.instanceColor)),ce===void 0||ce.attribute!==ge||ge&&ce.data!==ge.data)return!0;Q++}return s.attributesNum!==Q||s.index!==Y}function _(w,N,q,Y){const ie={},ne=N.attributes;let Q=0;const ue=q.getAttributes();for(const te in ue)if(ue[te].location>=0){let ce=ne[te];ce===void 0&&(te==="instanceMatrix"&&w.instanceMatrix&&(ce=w.instanceMatrix),te==="instanceColor"&&w.instanceColor&&(ce=w.instanceColor));const ge={};ge.attribute=ce,ce&&ce.data&&(ge.data=ce.data),ie[te]=ge,Q++}s.attributes=ie,s.attributesNum=Q,s.index=Y}function S(){const w=s.newAttributes;for(let N=0,q=w.length;N<q;N++)w[N]=0}function g(w){p(w,0)}function p(w,N){const q=s.newAttributes,Y=s.enabledAttributes,ie=s.attributeDivisors;q[w]=1,Y[w]===0&&(n.enableVertexAttribArray(w),Y[w]=1),ie[w]!==N&&(n.vertexAttribDivisor(w,N),ie[w]=N)}function L(){const w=s.newAttributes,N=s.enabledAttributes;for(let q=0,Y=N.length;q<Y;q++)N[q]!==w[q]&&(n.disableVertexAttribArray(q),N[q]=0)}function k(w,N,q,Y,ie,ne,Q){Q===!0?n.vertexAttribIPointer(w,N,q,ie,ne):n.vertexAttribPointer(w,N,q,Y,ie,ne)}function T(w,N,q,Y){S();const ie=Y.attributes,ne=q.getAttributes(),Q=N.defaultAttributeValues;for(const ue in ne){const te=ne[ue];if(te.location>=0){let ye=ie[ue];if(ye===void 0&&(ue==="instanceMatrix"&&w.instanceMatrix&&(ye=w.instanceMatrix),ue==="instanceColor"&&w.instanceColor&&(ye=w.instanceColor)),ye!==void 0){const ce=ye.normalized,ge=ye.itemSize,Oe=e.get(ye);if(Oe===void 0)continue;const Ct=Oe.buffer,ae=Oe.type,xe=Oe.bytesPerElement,Le=ae===n.INT||ae===n.UNSIGNED_INT||ye.gpuType===Sc;if(ye.isInterleavedBufferAttribute){const Ee=ye.data,Fe=Ee.stride,j=ye.offset;if(Ee.isInstancedInterleavedBuffer){for(let Ve=0;Ve<te.locationSize;Ve++)p(te.location+Ve,Ee.meshPerAttribute);w.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Ve=0;Ve<te.locationSize;Ve++)g(te.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,Ct);for(let Ve=0;Ve<te.locationSize;Ve++)k(te.location+Ve,ge/te.locationSize,ae,ce,Fe*xe,(j+ge/te.locationSize*Ve)*xe,Le)}else{if(ye.isInstancedBufferAttribute){for(let Ee=0;Ee<te.locationSize;Ee++)p(te.location+Ee,ye.meshPerAttribute);w.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ee=0;Ee<te.locationSize;Ee++)g(te.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,Ct);for(let Ee=0;Ee<te.locationSize;Ee++)k(te.location+Ee,ge/te.locationSize,ae,ce,ge*xe,ge/te.locationSize*Ee*xe,Le)}}else if(Q!==void 0){const ce=Q[ue];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(te.location,ce);break;case 3:n.vertexAttrib3fv(te.location,ce);break;case 4:n.vertexAttrib4fv(te.location,ce);break;default:n.vertexAttrib1fv(te.location,ce)}}}}L()}function G(){C();for(const w in i){const N=i[w];for(const q in N){const Y=N[q];for(const ie in Y)u(Y[ie].object),delete Y[ie];delete N[q]}delete i[w]}}function U(w){if(i[w.id]===void 0)return;const N=i[w.id];for(const q in N){const Y=N[q];for(const ie in Y)u(Y[ie].object),delete Y[ie];delete N[q]}delete i[w.id]}function z(w){for(const N in i){const q=i[N];if(q[w.id]===void 0)continue;const Y=q[w.id];for(const ie in Y)u(Y[ie].object),delete Y[ie];delete q[w.id]}}function C(){y(),o=!0,s!==r&&(s=r,d(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:C,resetDefaultState:y,dispose:G,releaseStatesOfGeometry:U,releaseStatesOfProgram:z,initAttributes:S,enableAttribute:g,disableUnusedAttributes:L}}function Dg(n,e,t){let i;function r(d){i=d}function s(d,u){n.drawArrays(i,d,u),t.update(u,i,1)}function o(d,u,h){h!==0&&(n.drawArraysInstanced(i,d,u,h),t.update(u,i,h))}function l(d,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,u,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_];t.update(m,i,1)}function c(d,u,h,f){if(h===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<d.length;_++)o(d[_],u[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(i,d,0,u,0,f,0,h);let _=0;for(let S=0;S<h;S++)_+=u[S]*f[S];t.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function Ig(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const z=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(z){return!(z!==ei&&i.convert(z)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(z){const C=z===Vs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(z!==Ti&&i.convert(z)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==vi&&!C)}function c(z){if(z==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const u=c(d);u!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),L=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),k=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),G=_>0,U=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:d,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:S,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:L,maxVaryings:k,maxFragmentUniforms:T,vertexTextures:G,maxSamples:U}}function Ug(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new ar,l=new dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||i!==0||r;return r=f,i=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){const _=h.clippingPlanes,S=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!r||_===null||_.length===0||s&&!g)s?u(null):d();else{const L=s?0:i,k=L*4;let T=p.clippingState||null;c.value=T,T=u(_,f,k,m);for(let G=0;G!==k;++G)T[G]=t[G];p.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=L}};function d(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,m,_){const S=h!==null?h.length:0;let g=null;if(S!==0){if(g=c.value,_!==!0||g===null){const p=m+S*4,L=f.matrixWorldInverse;l.getNormalMatrix(L),(g===null||g.length<p)&&(g=new Float32Array(p));for(let k=0,T=m;k!==S;++k,T+=4)o.copy(h[k]).applyMatrix4(L,l),o.normal.toArray(g,T),g[T+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,g}}function zg(n){let e=new WeakMap;function t(o,l){return l===Pl?o.mapping=rs:l===Ll&&(o.mapping=ss),o}function i(o){if(o&&o.isTexture){const l=o.mapping;if(l===Pl||l===Ll)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const d=new Rp(c.height);return d.fromEquirectangularTexture(n,o),e.set(o,d),o.addEventListener("dispose",r),t(d.texture,o.mapping)}else return null}}return o}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const qr=4,Bd=[.125,.215,.35,.446,.526,.582],cr=20,Go=new ch,Od=new Xe;let Xo=null,Vo=0,Wo=0,Zo=!1;const or=(1+Math.sqrt(5))/2,Vr=1/or,Hd=[new B(-or,Vr,0),new B(or,Vr,0),new B(-Vr,0,or),new B(Vr,0,or),new B(0,or,-Vr),new B(0,or,Vr),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],Fg=new B;class Gd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:o=256,position:l=Fg}=s;Xo=this._renderer.getRenderTarget(),Vo=this._renderer.getActiveCubeFace(),Wo=this._renderer.getActiveMipmapLevel(),Zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,l),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xo,Vo,Wo),this._renderer.xr.enabled=Zo,e.scissorTest=!1,Pa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===rs||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xo=this._renderer.getRenderTarget(),Vo=this._renderer.getActiveCubeFace(),Wo=this._renderer.getActiveMipmapLevel(),Zo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:Vs,format:ei,colorSpace:as,depthBuffer:!1},r=Xd(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xd(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ng(s)),this._blurMaterial=Bg(s,e,t)}return r}_compileMaterial(e){const t=new xt(this._lodPlanes[0],e);this._renderer.compile(t,Go)}_sceneToCubeUV(e,t,i,r,s){const c=new Pn(90,1,t,i),d=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,m=h.toneMapping;h.getClearColor(Od),h.toneMapping=Wi,h.autoClear=!1;const _=new Ot({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),S=new xt(new Ri,_);let g=!1;const p=e.background;p?p.isColor&&(_.color.copy(p),e.background=null,g=!0):(_.color.copy(Od),g=!0);for(let L=0;L<6;L++){const k=L%3;k===0?(c.up.set(0,d[L],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[L],s.y,s.z)):k===1?(c.up.set(0,0,d[L]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[L],s.z)):(c.up.set(0,d[L],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[L]));const T=this._cubeSize;Pa(r,k*T,L>2?T:0,T,T),h.setRenderTarget(r),g&&h.render(S,c),h.render(e,c)}S.geometry.dispose(),S.material.dispose(),h.toneMapping=m,h.autoClear=f,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===rs||e.mapping===ss;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Vd());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new xt(this._lodPlanes[0],s),l=s.uniforms;l.envMap.value=e;const c=this._cubeSize;Pa(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Go)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),l=Hd[(r-s-1)%Hd.length];this._blur(e,s-1,s,o,l)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,l){const c=this._renderer,d=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new xt(this._lodPlanes[r],d),f=d.uniforms,m=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*cr-1),S=s/_,g=isFinite(s)?1+Math.floor(u*S):cr;g>cr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${cr}`);const p=[];let L=0;for(let z=0;z<cr;++z){const C=z/S,y=Math.exp(-C*C/2);p.push(y),z===0?L+=y:z<g&&(L+=2*y)}for(let z=0;z<p.length;z++)p[z]=p[z]/L;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",l&&(f.poleAxis.value=l);const{_lodMax:k}=this;f.dTheta.value=_,f.mipInt.value=k-i;const T=this._sizeLods[r],G=3*T*(r>k-qr?r-k+qr:0),U=4*(this._cubeSize-T);Pa(t,G,U,3*T,2*T),c.setRenderTarget(t),c.render(h,Go)}}function Ng(n){const e=[],t=[],i=[];let r=n;const s=n-qr+1+Bd.length;for(let o=0;o<s;o++){const l=Math.pow(2,r);t.push(l);let c=1/l;o>n-qr?c=Bd[o-n+qr-1]:o===0&&(c=0),i.push(c);const d=1/(l-2),u=-d,h=1+d,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,_=6,S=3,g=2,p=1,L=new Float32Array(S*_*m),k=new Float32Array(g*_*m),T=new Float32Array(p*_*m);for(let U=0;U<m;U++){const z=U%3*2/3-1,C=U>2?0:-1,y=[z,C,0,z+2/3,C,0,z+2/3,C+1,0,z,C,0,z+2/3,C+1,0,z,C+1,0];L.set(y,S*_*U),k.set(f,g*_*U);const w=[U,U,U,U,U,U];T.set(w,p*_*U)}const G=new gn;G.setAttribute("position",new Hn(L,S)),G.setAttribute("uv",new Hn(k,g)),G.setAttribute("faceIndex",new Hn(T,p)),e.push(G),r>qr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Xd(n,e,t){const i=new Mr(n,e,t);return i.texture.mapping=no,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Pa(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Bg(n,e,t){const i=new Float32Array(cr),r=new B(0,1,0);return new qi({name:"SphericalGaussianBlur",defines:{n:cr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Vd(){return new qi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Wd(){return new qi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Fc(){return`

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
	`}function Og(n){let e=new WeakMap,t=null;function i(l){if(l&&l.isTexture){const c=l.mapping,d=c===Pl||c===Ll,u=c===rs||c===ss;if(d||u){let h=e.get(l);const f=h!==void 0?h.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return t===null&&(t=new Gd(n)),h=d?t.fromEquirectangular(l,h):t.fromCubemap(l,h),h.texture.pmremVersion=l.pmremVersion,e.set(l,h),h.texture;if(h!==void 0)return h.texture;{const m=l.image;return d&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new Gd(n)),h=d?t.fromEquirectangular(l):t.fromCubemap(l),h.texture.pmremVersion=l.pmremVersion,e.set(l,h),l.addEventListener("dispose",s),h.texture):null}}}return l}function r(l){let c=0;const d=6;for(let u=0;u<d;u++)l[u]!==void 0&&c++;return c===d}function s(l){const c=l.target;c.removeEventListener("dispose",s);const d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Hg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ga("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Gg(n,e,t,i){const r={},s=new WeakMap;function o(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete r[f.id];const m=s.get(f);m&&(e.remove(m),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function l(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(h){const f=h.attributes;for(const m in f)e.update(f[m],n.ARRAY_BUFFER)}function d(h){const f=[],m=h.index,_=h.attributes.position;let S=0;if(m!==null){const L=m.array;S=m.version;for(let k=0,T=L.length;k<T;k+=3){const G=L[k+0],U=L[k+1],z=L[k+2];f.push(G,U,U,z,z,G)}}else if(_!==void 0){const L=_.array;S=_.version;for(let k=0,T=L.length/3-1;k<T;k+=3){const G=k+0,U=k+1,z=k+2;f.push(G,U,U,z,z,G)}}else return;const g=new(Ku(f)?eh:Qu)(f,1);g.version=S;const p=s.get(h);p&&e.remove(p),s.set(h,g)}function u(h){const f=s.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&d(h)}else d(h);return s.get(h)}return{get:l,update:c,getWireframeAttribute:u}}function Xg(n,e,t){let i;function r(f){i=f}let s,o;function l(f){s=f.type,o=f.bytesPerElement}function c(f,m){n.drawElements(i,m,s,f*o),t.update(m,i,1)}function d(f,m,_){_!==0&&(n.drawElementsInstanced(i,m,s,f*o,_),t.update(m,i,_))}function u(f,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,f,0,_);let g=0;for(let p=0;p<_;p++)g+=m[p];t.update(g,i,1)}function h(f,m,_,S){if(_===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)d(f[p]/o,m[p],S[p]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,s,f,0,S,0,_);let p=0;for(let L=0;L<_;L++)p+=m[L]*S[L];t.update(p,i,1)}}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Vg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,l){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=l*(s/3);break;case n.LINES:t.lines+=l*(s/2);break;case n.LINE_STRIP:t.lines+=l*(s-1);break;case n.LINE_LOOP:t.lines+=l*s;break;case n.POINTS:t.points+=l*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Wg(n,e,t){const i=new WeakMap,r=new Nt;function s(o,l,c){const d=o.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(l);if(f===void 0||f.count!==h){let w=function(){C.dispose(),i.delete(l),l.removeEventListener("dispose",w)};var m=w;f!==void 0&&f.texture.dispose();const _=l.morphAttributes.position!==void 0,S=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,p=l.morphAttributes.position||[],L=l.morphAttributes.normal||[],k=l.morphAttributes.color||[];let T=0;_===!0&&(T=1),S===!0&&(T=2),g===!0&&(T=3);let G=l.attributes.position.count*T,U=1;G>e.maxTextureSize&&(U=Math.ceil(G/e.maxTextureSize),G=e.maxTextureSize);const z=new Float32Array(G*U*4*h),C=new ju(z,G,U,h);C.type=vi,C.needsUpdate=!0;const y=T*4;for(let N=0;N<h;N++){const q=p[N],Y=L[N],ie=k[N],ne=G*U*4*N;for(let Q=0;Q<q.count;Q++){const ue=Q*y;_===!0&&(r.fromBufferAttribute(q,Q),z[ne+ue+0]=r.x,z[ne+ue+1]=r.y,z[ne+ue+2]=r.z,z[ne+ue+3]=0),S===!0&&(r.fromBufferAttribute(Y,Q),z[ne+ue+4]=r.x,z[ne+ue+5]=r.y,z[ne+ue+6]=r.z,z[ne+ue+7]=0),g===!0&&(r.fromBufferAttribute(ie,Q),z[ne+ue+8]=r.x,z[ne+ue+9]=r.y,z[ne+ue+10]=r.z,z[ne+ue+11]=ie.itemSize===4?r.w:1)}}f={count:h,texture:C,size:new ct(G,U)},i.set(l,f),l.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let _=0;for(let g=0;g<d.length;g++)_+=d[g];const S=l.morphTargetsRelative?1:1-_;c.getUniforms().setValue(n,"morphTargetBaseInfluence",S),c.getUniforms().setValue(n,"morphTargetInfluences",d)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Zg(n,e,t,i){let r=new WeakMap;function s(c){const d=i.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return h}function o(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:o}}const uh=new mn,Zd=new oh(1,1),hh=new ju,fh=new up,ph=new ih,Yd=[],qd=[],$d=new Float32Array(16),Kd=new Float32Array(9),jd=new Float32Array(4);function hs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Yd[r];if(s===void 0&&(s=new Float32Array(r),Yd[r]=s),e!==0){i.toArray(s,0);for(let o=1,l=0;o!==e;++o)l+=t,n[o].toArray(s,l)}return s}function tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function nn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ro(n,e){let t=qd[e];t===void 0&&(t=new Int32Array(e),qd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Yg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function qg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2fv(this.addr,e),nn(t,e)}}function $g(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;n.uniform3fv(this.addr,e),nn(t,e)}}function Kg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4fv(this.addr,e),nn(t,e)}}function jg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;jd.set(i),n.uniformMatrix2fv(this.addr,!1,jd),nn(t,i)}}function Jg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;Kd.set(i),n.uniformMatrix3fv(this.addr,!1,Kd),nn(t,i)}}function Qg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;$d.set(i),n.uniformMatrix4fv(this.addr,!1,$d),nn(t,i)}}function ex(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function tx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2iv(this.addr,e),nn(t,e)}}function nx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3iv(this.addr,e),nn(t,e)}}function ix(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4iv(this.addr,e),nn(t,e)}}function rx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function sx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2uiv(this.addr,e),nn(t,e)}}function ax(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3uiv(this.addr,e),nn(t,e)}}function ox(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4uiv(this.addr,e),nn(t,e)}}function lx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Zd.compareFunction=$u,s=Zd):s=uh,t.setTexture2D(e||s,r)}function cx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||fh,r)}function dx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ph,r)}function ux(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||hh,r)}function hx(n){switch(n){case 5126:return Yg;case 35664:return qg;case 35665:return $g;case 35666:return Kg;case 35674:return jg;case 35675:return Jg;case 35676:return Qg;case 5124:case 35670:return ex;case 35667:case 35671:return tx;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return rx;case 36294:return sx;case 36295:return ax;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return ux}}function fx(n,e){n.uniform1fv(this.addr,e)}function px(n,e){const t=hs(e,this.size,2);n.uniform2fv(this.addr,t)}function mx(n,e){const t=hs(e,this.size,3);n.uniform3fv(this.addr,t)}function gx(n,e){const t=hs(e,this.size,4);n.uniform4fv(this.addr,t)}function xx(n,e){const t=hs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function _x(n,e){const t=hs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function vx(n,e){const t=hs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function yx(n,e){n.uniform1iv(this.addr,e)}function bx(n,e){n.uniform2iv(this.addr,e)}function Sx(n,e){n.uniform3iv(this.addr,e)}function Mx(n,e){n.uniform4iv(this.addr,e)}function wx(n,e){n.uniform1uiv(this.addr,e)}function Ex(n,e){n.uniform2uiv(this.addr,e)}function Tx(n,e){n.uniform3uiv(this.addr,e)}function Ax(n,e){n.uniform4uiv(this.addr,e)}function Rx(n,e,t){const i=this.cache,r=e.length,s=ro(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||uh,s[o])}function Cx(n,e,t){const i=this.cache,r=e.length,s=ro(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||fh,s[o])}function Px(n,e,t){const i=this.cache,r=e.length,s=ro(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||ph,s[o])}function Lx(n,e,t){const i=this.cache,r=e.length,s=ro(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||hh,s[o])}function kx(n){switch(n){case 5126:return fx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return _x;case 35676:return vx;case 5124:case 35670:return yx;case 35667:case 35671:return bx;case 35668:case 35672:return Sx;case 35669:case 35673:return Mx;case 5125:return wx;case 36294:return Ex;case 36295:return Tx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Lx}}class Dx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=hx(t.type)}}class Ix{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=kx(t.type)}}class Ux{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const l=r[s];l.setValue(e,t[l.id],i)}}}const Yo=/(\w+)(\])?(\[|\.)?/g;function Jd(n,e){n.seq.push(e),n.map[e.id]=e}function zx(n,e,t){const i=n.name,r=i.length;for(Yo.lastIndex=0;;){const s=Yo.exec(i),o=Yo.lastIndex;let l=s[1];const c=s[2]==="]",d=s[3];if(c&&(l=l|0),d===void 0||d==="["&&o+2===r){Jd(t,d===void 0?new Dx(l,n,e):new Ix(l,n,e));break}else{let h=t.map[l];h===void 0&&(h=new Ux(l),Jd(t,h)),t=h}}}class Xa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);zx(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const l=t[s],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function Qd(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Fx=37297;let Nx=0;function Bx(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const l=o+1;i.push(`${l===e?">":" "} ${l}: ${t[o]}`)}return i.join(`
`)}const eu=new dt;function Ox(n){At._getMatrix(eu,At.workingColorSpace,n);const e=`mat3( ${eu.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(n)){case qa:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function tu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Bx(n.getShaderSource(e),o)}else return r}function Hx(n,e){const t=Ox(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Gx(n,e){let t;switch(e){case Mf:t="Linear";break;case wf:t="Reinhard";break;case Ef:t="Cineon";break;case zu:t="ACESFilmic";break;case Af:t="AgX";break;case Rf:t="Neutral";break;case Tf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const La=new B;function Xx(){At.getLuminanceCoefficients(La);const n=La.x.toFixed(4),e=La.y.toFixed(4),t=La.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function Wx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Zx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let l=1;s.type===n.FLOAT_MAT2&&(l=2),s.type===n.FLOAT_MAT3&&(l=3),s.type===n.FLOAT_MAT4&&(l=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:l}}return t}function Rs(n){return n!==""}function nu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function iu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function cc(n){return n.replace(Yx,$x)}const qx=new Map;function $x(n,e){let t=ut[e];if(t===void 0){const i=qx.get(e);if(i!==void 0)t=ut[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return cc(t)}const Kx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ru(n){return n.replace(Kx,jx)}function jx(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function su(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Jx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Du?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Iu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===mi&&(e="SHADOWMAP_TYPE_VSM"),e}function Qx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rs:case ss:e="ENVMAP_TYPE_CUBE";break;case no:e="ENVMAP_TYPE_CUBE_UV";break}return e}function e_(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ss:e="ENVMAP_MODE_REFRACTION";break}return e}function t_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Uu:e="ENVMAP_BLENDING_MULTIPLY";break;case bf:e="ENVMAP_BLENDING_MIX";break;case Sf:e="ENVMAP_BLENDING_ADD";break}return e}function n_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function i_(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,l=t.fragmentShader;const c=Jx(t),d=Qx(t),u=e_(t),h=t_(t),f=n_(t),m=Vx(t),_=Wx(s),S=r.createProgram();let g,p,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Rs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Rs).join(`
`),p.length>0&&(p+=`
`)):(g=[su(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),p=[su(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Wi?"#define TONE_MAPPING":"",t.toneMapping!==Wi?ut.tonemapping_pars_fragment:"",t.toneMapping!==Wi?Gx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Hx("linearToOutputTexel",t.outputColorSpace),Xx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rs).join(`
`)),o=cc(o),o=nu(o,t),o=iu(o,t),l=cc(l),l=nu(l,t),l=iu(l,t),o=ru(o),l=ru(l),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const k=L+g+o,T=L+p+l,G=Qd(r,r.VERTEX_SHADER,k),U=Qd(r,r.FRAGMENT_SHADER,T);r.attachShader(S,G),r.attachShader(S,U),t.index0AttributeName!==void 0?r.bindAttribLocation(S,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function z(N){if(n.debug.checkShaderErrors){const q=r.getProgramInfoLog(S).trim(),Y=r.getShaderInfoLog(G).trim(),ie=r.getShaderInfoLog(U).trim();let ne=!0,Q=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(ne=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,S,G,U);else{const ue=tu(r,G,"vertex"),te=tu(r,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+q+`
`+ue+`
`+te)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(Y===""||ie==="")&&(Q=!1);Q&&(N.diagnostics={runnable:ne,programLog:q,vertexShader:{log:Y,prefix:g},fragmentShader:{log:ie,prefix:p}})}r.deleteShader(G),r.deleteShader(U),C=new Xa(r,S),y=Zx(r,S)}let C;this.getUniforms=function(){return C===void 0&&z(this),C};let y;this.getAttributes=function(){return y===void 0&&z(this),y};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(S,Fx)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Nx++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=G,this.fragmentShader=U,this}let r_=0;class s_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new a_(e),t.set(e,i)),i}}class a_{constructor(e){this.id=r_++,this.code=e,this.usedTimes=0}}function o_(n,e,t,i,r,s,o){const l=new Pc,c=new s_,d=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function S(y){return d.add(y),y===0?"uv":`uv${y}`}function g(y,w,N,q,Y){const ie=q.fog,ne=Y.geometry,Q=y.isMeshStandardMaterial?q.environment:null,ue=(y.isMeshStandardMaterial?t:e).get(y.envMap||Q),te=ue&&ue.mapping===no?ue.image.height:null,ye=_[y.type];y.precision!==null&&(m=r.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const ce=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,ge=ce!==void 0?ce.length:0;let Oe=0;ne.morphAttributes.position!==void 0&&(Oe=1),ne.morphAttributes.normal!==void 0&&(Oe=2),ne.morphAttributes.color!==void 0&&(Oe=3);let Ct,ae,xe,Le;if(ye){const oe=ai[ye];Ct=oe.vertexShader,ae=oe.fragmentShader}else Ct=y.vertexShader,ae=y.fragmentShader,c.update(y),xe=c.getVertexShaderID(y),Le=c.getFragmentShaderID(y);const Ee=n.getRenderTarget(),Fe=n.state.buffers.depth.getReversed(),j=Y.isInstancedMesh===!0,Ve=Y.isBatchedMesh===!0,It=!!y.map,Bt=!!y.matcap,gt=!!ue,O=!!y.aoMap,ln=!!y.lightMap,ot=!!y.bumpMap,pt=!!y.normalMap,Ne=!!y.displacementMap,yt=!!y.emissiveMap,Ue=!!y.metalnessMap,D=!!y.roughnessMap,x=y.anisotropy>0,a=y.clearcoat>0,M=y.dispersion>0,b=y.iridescence>0,R=y.sheen>0,H=y.transmission>0,X=x&&!!y.anisotropyMap,K=a&&!!y.clearcoatMap,he=a&&!!y.clearcoatNormalMap,$=a&&!!y.clearcoatRoughnessMap,le=b&&!!y.iridescenceMap,Ce=b&&!!y.iridescenceThicknessMap,Be=R&&!!y.sheenColorMap,Me=R&&!!y.sheenRoughnessMap,Ge=!!y.specularMap,Ke=!!y.specularColorMap,bt=!!y.specularIntensityMap,V=H&&!!y.transmissionMap,Ae=H&&!!y.thicknessMap,v=!!y.gradientMap,E=!!y.alphaMap,F=y.alphaTest>0,I=!!y.alphaHash,P=!!y.extensions;let re=Wi;y.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(re=n.toneMapping);const pe={shaderID:ye,shaderType:y.type,shaderName:y.name,vertexShader:Ct,fragmentShader:ae,defines:y.defines,customVertexShaderID:xe,customFragmentShaderID:Le,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Ve,batchingColor:Ve&&Y._colorsTexture!==null,instancing:j,instancingColor:j&&Y.instanceColor!==null,instancingMorph:j&&Y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ee===null?n.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:as,alphaToCoverage:!!y.alphaToCoverage,map:It,matcap:Bt,envMap:gt,envMapMode:gt&&ue.mapping,envMapCubeUVHeight:te,aoMap:O,lightMap:ln,bumpMap:ot,normalMap:pt,displacementMap:f&&Ne,emissiveMap:yt,normalMapObjectSpace:pt&&y.normalMapType===kf,normalMapTangentSpace:pt&&y.normalMapType===qu,metalnessMap:Ue,roughnessMap:D,anisotropy:x,anisotropyMap:X,clearcoat:a,clearcoatMap:K,clearcoatNormalMap:he,clearcoatRoughnessMap:$,dispersion:M,iridescence:b,iridescenceMap:le,iridescenceThicknessMap:Ce,sheen:R,sheenColorMap:Be,sheenRoughnessMap:Me,specularMap:Ge,specularColorMap:Ke,specularIntensityMap:bt,transmission:H,transmissionMap:V,thicknessMap:Ae,gradientMap:v,opaque:y.transparent===!1&&y.blending===jr&&y.alphaToCoverage===!1,alphaMap:E,alphaTest:F,alphaHash:I,combine:y.combine,mapUv:It&&S(y.map.channel),aoMapUv:O&&S(y.aoMap.channel),lightMapUv:ln&&S(y.lightMap.channel),bumpMapUv:ot&&S(y.bumpMap.channel),normalMapUv:pt&&S(y.normalMap.channel),displacementMapUv:Ne&&S(y.displacementMap.channel),emissiveMapUv:yt&&S(y.emissiveMap.channel),metalnessMapUv:Ue&&S(y.metalnessMap.channel),roughnessMapUv:D&&S(y.roughnessMap.channel),anisotropyMapUv:X&&S(y.anisotropyMap.channel),clearcoatMapUv:K&&S(y.clearcoatMap.channel),clearcoatNormalMapUv:he&&S(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&S(y.clearcoatRoughnessMap.channel),iridescenceMapUv:le&&S(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&S(y.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&S(y.sheenColorMap.channel),sheenRoughnessMapUv:Me&&S(y.sheenRoughnessMap.channel),specularMapUv:Ge&&S(y.specularMap.channel),specularColorMapUv:Ke&&S(y.specularColorMap.channel),specularIntensityMapUv:bt&&S(y.specularIntensityMap.channel),transmissionMapUv:V&&S(y.transmissionMap.channel),thicknessMapUv:Ae&&S(y.thicknessMap.channel),alphaMapUv:E&&S(y.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(pt||x),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!ne.attributes.uv&&(It||E),fog:!!ie,useFog:y.fog===!0,fogExp2:!!ie&&ie.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Fe,skinning:Y.isSkinnedMesh===!0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:Oe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:re,decodeVideoTexture:It&&y.map.isVideoTexture===!0&&At.getTransfer(y.map.colorSpace)===Ft,decodeVideoTextureEmissive:yt&&y.emissiveMap.isVideoTexture===!0&&At.getTransfer(y.emissiveMap.colorSpace)===Ft,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Mn,flipSided:y.side===yn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:P&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(P&&y.extensions.multiDraw===!0||Ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return pe.vertexUv1s=d.has(1),pe.vertexUv2s=d.has(2),pe.vertexUv3s=d.has(3),d.clear(),pe}function p(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const N in y.defines)w.push(N),w.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(L(w,y),k(w,y),w.push(n.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function L(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapCubeUVHeight),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.morphAttributeCount),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function k(y,w){l.disableAll(),w.supportsVertexTextures&&l.enable(0),w.instancing&&l.enable(1),w.instancingColor&&l.enable(2),w.instancingMorph&&l.enable(3),w.matcap&&l.enable(4),w.envMap&&l.enable(5),w.normalMapObjectSpace&&l.enable(6),w.normalMapTangentSpace&&l.enable(7),w.clearcoat&&l.enable(8),w.iridescence&&l.enable(9),w.alphaTest&&l.enable(10),w.vertexColors&&l.enable(11),w.vertexAlphas&&l.enable(12),w.vertexUv1s&&l.enable(13),w.vertexUv2s&&l.enable(14),w.vertexUv3s&&l.enable(15),w.vertexTangents&&l.enable(16),w.anisotropy&&l.enable(17),w.alphaHash&&l.enable(18),w.batching&&l.enable(19),w.dispersion&&l.enable(20),w.batchingColor&&l.enable(21),y.push(l.mask),l.disableAll(),w.fog&&l.enable(0),w.useFog&&l.enable(1),w.flatShading&&l.enable(2),w.logarithmicDepthBuffer&&l.enable(3),w.reverseDepthBuffer&&l.enable(4),w.skinning&&l.enable(5),w.morphTargets&&l.enable(6),w.morphNormals&&l.enable(7),w.morphColors&&l.enable(8),w.premultipliedAlpha&&l.enable(9),w.shadowMapEnabled&&l.enable(10),w.doubleSided&&l.enable(11),w.flipSided&&l.enable(12),w.useDepthPacking&&l.enable(13),w.dithering&&l.enable(14),w.transmission&&l.enable(15),w.sheen&&l.enable(16),w.opaque&&l.enable(17),w.pointsUvs&&l.enable(18),w.decodeVideoTexture&&l.enable(19),w.decodeVideoTextureEmissive&&l.enable(20),w.alphaToCoverage&&l.enable(21),y.push(l.mask)}function T(y){const w=_[y.type];let N;if(w){const q=ai[w];N=wp.clone(q.uniforms)}else N=y.uniforms;return N}function G(y,w){let N;for(let q=0,Y=u.length;q<Y;q++){const ie=u[q];if(ie.cacheKey===w){N=ie,++N.usedTimes;break}}return N===void 0&&(N=new i_(n,w,y,s),u.push(N)),N}function U(y){if(--y.usedTimes===0){const w=u.indexOf(y);u[w]=u[u.length-1],u.pop(),y.destroy()}}function z(y){c.remove(y)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:T,acquireProgram:G,releaseProgram:U,releaseShaderCache:z,programs:u,dispose:C}}function l_(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let l=n.get(o);return l===void 0&&(l={},n.set(o,l)),l}function i(o){n.delete(o)}function r(o,l,c){n.get(o)[l]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function c_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function au(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ou(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,f,m,_,S,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:m,groupOrder:_,renderOrder:h.renderOrder,z:S,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=m,p.groupOrder=_,p.renderOrder=h.renderOrder,p.z=S,p.group=g),e++,p}function l(h,f,m,_,S,g){const p=o(h,f,m,_,S,g);m.transmission>0?i.push(p):m.transparent===!0?r.push(p):t.push(p)}function c(h,f,m,_,S,g){const p=o(h,f,m,_,S,g);m.transmission>0?i.unshift(p):m.transparent===!0?r.unshift(p):t.unshift(p)}function d(h,f){t.length>1&&t.sort(h||c_),i.length>1&&i.sort(f||au),r.length>1&&r.sort(f||au)}function u(){for(let h=e,f=n.length;h<f;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:d}}function d_(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new ou,n.set(i,[o])):r>=s.length?(o=new ou,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function u_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new B,color:new Xe};break;case"SpotLight":t={position:new B,direction:new B,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new B,halfWidth:new B,halfHeight:new B};break}return n[e.id]=t,t}}}function h_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let f_=0;function p_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function m_(n){const e=new u_,t=h_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new B);const r=new B,s=new Ht,o=new Ht;function l(d){let u=0,h=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let m=0,_=0,S=0,g=0,p=0,L=0,k=0,T=0,G=0,U=0,z=0;d.sort(p_);for(let y=0,w=d.length;y<w;y++){const N=d[y],q=N.color,Y=N.intensity,ie=N.distance,ne=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)u+=q.r*Y,h+=q.g*Y,f+=q.b*Y;else if(N.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(N.sh.coefficients[Q],Y);z++}else if(N.isDirectionalLight){const Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const ue=N.shadow,te=t.get(N);te.shadowIntensity=ue.intensity,te.shadowBias=ue.bias,te.shadowNormalBias=ue.normalBias,te.shadowRadius=ue.radius,te.shadowMapSize=ue.mapSize,i.directionalShadow[m]=te,i.directionalShadowMap[m]=ne,i.directionalShadowMatrix[m]=N.shadow.matrix,L++}i.directional[m]=Q,m++}else if(N.isSpotLight){const Q=e.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(q).multiplyScalar(Y),Q.distance=ie,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,i.spot[S]=Q;const ue=N.shadow;if(N.map&&(i.spotLightMap[G]=N.map,G++,ue.updateMatrices(N),N.castShadow&&U++),i.spotLightMatrix[S]=ue.matrix,N.castShadow){const te=t.get(N);te.shadowIntensity=ue.intensity,te.shadowBias=ue.bias,te.shadowNormalBias=ue.normalBias,te.shadowRadius=ue.radius,te.shadowMapSize=ue.mapSize,i.spotShadow[S]=te,i.spotShadowMap[S]=ne,T++}S++}else if(N.isRectAreaLight){const Q=e.get(N);Q.color.copy(q).multiplyScalar(Y),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),i.rectArea[g]=Q,g++}else if(N.isPointLight){const Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){const ue=N.shadow,te=t.get(N);te.shadowIntensity=ue.intensity,te.shadowBias=ue.bias,te.shadowNormalBias=ue.normalBias,te.shadowRadius=ue.radius,te.shadowMapSize=ue.mapSize,te.shadowCameraNear=ue.camera.near,te.shadowCameraFar=ue.camera.far,i.pointShadow[_]=te,i.pointShadowMap[_]=ne,i.pointShadowMatrix[_]=N.shadow.matrix,k++}i.point[_]=Q,_++}else if(N.isHemisphereLight){const Q=e.get(N);Q.skyColor.copy(N.color).multiplyScalar(Y),Q.groundColor.copy(N.groundColor).multiplyScalar(Y),i.hemi[p]=Q,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==m||C.pointLength!==_||C.spotLength!==S||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==L||C.numPointShadows!==k||C.numSpotShadows!==T||C.numSpotMaps!==G||C.numLightProbes!==z)&&(i.directional.length=m,i.spot.length=S,i.rectArea.length=g,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.pointShadow.length=k,i.pointShadowMap.length=k,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=L,i.pointShadowMatrix.length=k,i.spotLightMatrix.length=T+G-U,i.spotLightMap.length=G,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=z,C.directionalLength=m,C.pointLength=_,C.spotLength=S,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=L,C.numPointShadows=k,C.numSpotShadows=T,C.numSpotMaps=G,C.numLightProbes=z,i.version=f_++)}function c(d,u){let h=0,f=0,m=0,_=0,S=0;const g=u.matrixWorldInverse;for(let p=0,L=d.length;p<L;p++){const k=d[p];if(k.isDirectionalLight){const T=i.directional[h];T.direction.setFromMatrixPosition(k.matrixWorld),r.setFromMatrixPosition(k.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),h++}else if(k.isSpotLight){const T=i.spot[m];T.position.setFromMatrixPosition(k.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(k.matrixWorld),r.setFromMatrixPosition(k.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(g),m++}else if(k.isRectAreaLight){const T=i.rectArea[_];T.position.setFromMatrixPosition(k.matrixWorld),T.position.applyMatrix4(g),o.identity(),s.copy(k.matrixWorld),s.premultiply(g),o.extractRotation(s),T.halfWidth.set(k.width*.5,0,0),T.halfHeight.set(0,k.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(k.isPointLight){const T=i.point[f];T.position.setFromMatrixPosition(k.matrixWorld),T.position.applyMatrix4(g),f++}else if(k.isHemisphereLight){const T=i.hemi[S];T.direction.setFromMatrixPosition(k.matrixWorld),T.direction.transformDirection(g),S++}}}return{setup:l,setupView:c,state:i}}function lu(n){const e=new m_(n),t=[],i=[];function r(u){d.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function l(){e.setup(t)}function c(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:o}}function g_(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let l;return o===void 0?(l=new lu(n),e.set(r,[l])):s>=o.length?(l=new lu(n),o.push(l)):l=o[s],l}function i(){e=new WeakMap}return{get:t,dispose:i}}const x_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,__=`uniform sampler2D shadow_pass;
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
}`;function v_(n,e,t){let i=new kc;const r=new ct,s=new ct,o=new Nt,l=new Fp({depthPacking:Lf}),c=new Np,d={},u=t.maxTextureSize,h={[Yi]:yn,[yn]:Yi,[Mn]:Mn},f=new qi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:x_,fragmentShader:__}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new gn;_.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new xt(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Du;let p=this.type;this.render=function(U,z,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||U.length===0)return;const y=n.getRenderTarget(),w=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),q=n.state;q.setBlending(Vi),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const Y=p!==mi&&this.type===mi,ie=p===mi&&this.type!==mi;for(let ne=0,Q=U.length;ne<Q;ne++){const ue=U[ne],te=ue.shadow;if(te===void 0){console.warn("THREE.WebGLShadowMap:",ue,"has no shadow.");continue}if(te.autoUpdate===!1&&te.needsUpdate===!1)continue;r.copy(te.mapSize);const ye=te.getFrameExtents();if(r.multiply(ye),s.copy(te.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ye.x),r.x=s.x*ye.x,te.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ye.y),r.y=s.y*ye.y,te.mapSize.y=s.y)),te.map===null||Y===!0||ie===!0){const ge=this.type!==mi?{minFilter:ii,magFilter:ii}:{};te.map!==null&&te.map.dispose(),te.map=new Mr(r.x,r.y,ge),te.map.texture.name=ue.name+".shadowMap",te.camera.updateProjectionMatrix()}n.setRenderTarget(te.map),n.clear();const ce=te.getViewportCount();for(let ge=0;ge<ce;ge++){const Oe=te.getViewport(ge);o.set(s.x*Oe.x,s.y*Oe.y,s.x*Oe.z,s.y*Oe.w),q.viewport(o),te.updateMatrices(ue,ge),i=te.getFrustum(),T(z,C,te.camera,ue,this.type)}te.isPointLightShadow!==!0&&this.type===mi&&L(te,C),te.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(y,w,N)};function L(U,z){const C=e.update(S);f.defines.VSM_SAMPLES!==U.blurSamples&&(f.defines.VSM_SAMPLES=U.blurSamples,m.defines.VSM_SAMPLES=U.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new Mr(r.x,r.y)),f.uniforms.shadow_pass.value=U.map.texture,f.uniforms.resolution.value=U.mapSize,f.uniforms.radius.value=U.radius,n.setRenderTarget(U.mapPass),n.clear(),n.renderBufferDirect(z,null,C,f,S,null),m.uniforms.shadow_pass.value=U.mapPass.texture,m.uniforms.resolution.value=U.mapSize,m.uniforms.radius.value=U.radius,n.setRenderTarget(U.map),n.clear(),n.renderBufferDirect(z,null,C,m,S,null)}function k(U,z,C,y){let w=null;const N=C.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(N!==void 0)w=N;else if(w=C.isPointLight===!0?c:l,n.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0){const q=w.uuid,Y=z.uuid;let ie=d[q];ie===void 0&&(ie={},d[q]=ie);let ne=ie[Y];ne===void 0&&(ne=w.clone(),ie[Y]=ne,z.addEventListener("dispose",G)),w=ne}if(w.visible=z.visible,w.wireframe=z.wireframe,y===mi?w.side=z.shadowSide!==null?z.shadowSide:z.side:w.side=z.shadowSide!==null?z.shadowSide:h[z.side],w.alphaMap=z.alphaMap,w.alphaTest=z.alphaTest,w.map=z.map,w.clipShadows=z.clipShadows,w.clippingPlanes=z.clippingPlanes,w.clipIntersection=z.clipIntersection,w.displacementMap=z.displacementMap,w.displacementScale=z.displacementScale,w.displacementBias=z.displacementBias,w.wireframeLinewidth=z.wireframeLinewidth,w.linewidth=z.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const q=n.properties.get(w);q.light=C}return w}function T(U,z,C,y,w){if(U.visible===!1)return;if(U.layers.test(z.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&w===mi)&&(!U.frustumCulled||i.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,U.matrixWorld);const Y=e.update(U),ie=U.material;if(Array.isArray(ie)){const ne=Y.groups;for(let Q=0,ue=ne.length;Q<ue;Q++){const te=ne[Q],ye=ie[te.materialIndex];if(ye&&ye.visible){const ce=k(U,ye,y,w);U.onBeforeShadow(n,U,z,C,Y,ce,te),n.renderBufferDirect(C,null,Y,ce,U,te),U.onAfterShadow(n,U,z,C,Y,ce,te)}}}else if(ie.visible){const ne=k(U,ie,y,w);U.onBeforeShadow(n,U,z,C,Y,ne,null),n.renderBufferDirect(C,null,Y,ne,U,null),U.onAfterShadow(n,U,z,C,Y,ne,null)}}const q=U.children;for(let Y=0,ie=q.length;Y<ie;Y++)T(q[Y],z,C,y,w)}function G(U){U.target.removeEventListener("dispose",G);for(const C in d){const y=d[C],w=U.target.uuid;w in y&&(y[w].dispose(),delete y[w])}}}const y_={[Ml]:wl,[El]:Rl,[Tl]:Cl,[is]:Al,[wl]:Ml,[Rl]:El,[Cl]:Tl,[Al]:is};function b_(n,e){function t(){let V=!1;const Ae=new Nt;let v=null;const E=new Nt(0,0,0,0);return{setMask:function(F){v!==F&&!V&&(n.colorMask(F,F,F,F),v=F)},setLocked:function(F){V=F},setClear:function(F,I,P,re,pe){pe===!0&&(F*=re,I*=re,P*=re),Ae.set(F,I,P,re),E.equals(Ae)===!1&&(n.clearColor(F,I,P,re),E.copy(Ae))},reset:function(){V=!1,v=null,E.set(-1,0,0,0)}}}function i(){let V=!1,Ae=!1,v=null,E=null,F=null;return{setReversed:function(I){if(Ae!==I){const P=e.get("EXT_clip_control");I?P.clipControlEXT(P.LOWER_LEFT_EXT,P.ZERO_TO_ONE_EXT):P.clipControlEXT(P.LOWER_LEFT_EXT,P.NEGATIVE_ONE_TO_ONE_EXT),Ae=I;const re=F;F=null,this.setClear(re)}},getReversed:function(){return Ae},setTest:function(I){I?Ee(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(I){v!==I&&!V&&(n.depthMask(I),v=I)},setFunc:function(I){if(Ae&&(I=y_[I]),E!==I){switch(I){case Ml:n.depthFunc(n.NEVER);break;case wl:n.depthFunc(n.ALWAYS);break;case El:n.depthFunc(n.LESS);break;case is:n.depthFunc(n.LEQUAL);break;case Tl:n.depthFunc(n.EQUAL);break;case Al:n.depthFunc(n.GEQUAL);break;case Rl:n.depthFunc(n.GREATER);break;case Cl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}E=I}},setLocked:function(I){V=I},setClear:function(I){F!==I&&(Ae&&(I=1-I),n.clearDepth(I),F=I)},reset:function(){V=!1,v=null,E=null,F=null,Ae=!1}}}function r(){let V=!1,Ae=null,v=null,E=null,F=null,I=null,P=null,re=null,pe=null;return{setTest:function(oe){V||(oe?Ee(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(oe){Ae!==oe&&!V&&(n.stencilMask(oe),Ae=oe)},setFunc:function(oe,be,me){(v!==oe||E!==be||F!==me)&&(n.stencilFunc(oe,be,me),v=oe,E=be,F=me)},setOp:function(oe,be,me){(I!==oe||P!==be||re!==me)&&(n.stencilOp(oe,be,me),I=oe,P=be,re=me)},setLocked:function(oe){V=oe},setClear:function(oe){pe!==oe&&(n.clearStencil(oe),pe=oe)},reset:function(){V=!1,Ae=null,v=null,E=null,F=null,I=null,P=null,re=null,pe=null}}}const s=new t,o=new i,l=new r,c=new WeakMap,d=new WeakMap;let u={},h={},f=new WeakMap,m=[],_=null,S=!1,g=null,p=null,L=null,k=null,T=null,G=null,U=null,z=new Xe(0,0,0),C=0,y=!1,w=null,N=null,q=null,Y=null,ie=null;const ne=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,ue=0;const te=n.getParameter(n.VERSION);te.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(te)[1]),Q=ue>=1):te.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),Q=ue>=2);let ye=null,ce={};const ge=n.getParameter(n.SCISSOR_BOX),Oe=n.getParameter(n.VIEWPORT),Ct=new Nt().fromArray(ge),ae=new Nt().fromArray(Oe);function xe(V,Ae,v,E){const F=new Uint8Array(4),I=n.createTexture();n.bindTexture(V,I),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let P=0;P<v;P++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(Ae,0,n.RGBA,1,1,E,0,n.RGBA,n.UNSIGNED_BYTE,F):n.texImage2D(Ae+P,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,F);return I}const Le={};Le[n.TEXTURE_2D]=xe(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),l.setClear(0),Ee(n.DEPTH_TEST),o.setFunc(is),ot(!1),pt(td),Ee(n.CULL_FACE),O(Vi);function Ee(V){u[V]!==!0&&(n.enable(V),u[V]=!0)}function Fe(V){u[V]!==!1&&(n.disable(V),u[V]=!1)}function j(V,Ae){return h[V]!==Ae?(n.bindFramebuffer(V,Ae),h[V]=Ae,V===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=Ae),V===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=Ae),!0):!1}function Ve(V,Ae){let v=m,E=!1;if(V){v=f.get(Ae),v===void 0&&(v=[],f.set(Ae,v));const F=V.textures;if(v.length!==F.length||v[0]!==n.COLOR_ATTACHMENT0){for(let I=0,P=F.length;I<P;I++)v[I]=n.COLOR_ATTACHMENT0+I;v.length=F.length,E=!0}}else v[0]!==n.BACK&&(v[0]=n.BACK,E=!0);E&&n.drawBuffers(v)}function It(V){return _!==V?(n.useProgram(V),_=V,!0):!1}const Bt={[lr]:n.FUNC_ADD,[rf]:n.FUNC_SUBTRACT,[sf]:n.FUNC_REVERSE_SUBTRACT};Bt[af]=n.MIN,Bt[of]=n.MAX;const gt={[lf]:n.ZERO,[cf]:n.ONE,[df]:n.SRC_COLOR,[bl]:n.SRC_ALPHA,[gf]:n.SRC_ALPHA_SATURATE,[pf]:n.DST_COLOR,[hf]:n.DST_ALPHA,[uf]:n.ONE_MINUS_SRC_COLOR,[Sl]:n.ONE_MINUS_SRC_ALPHA,[mf]:n.ONE_MINUS_DST_COLOR,[ff]:n.ONE_MINUS_DST_ALPHA,[xf]:n.CONSTANT_COLOR,[_f]:n.ONE_MINUS_CONSTANT_COLOR,[vf]:n.CONSTANT_ALPHA,[yf]:n.ONE_MINUS_CONSTANT_ALPHA};function O(V,Ae,v,E,F,I,P,re,pe,oe){if(V===Vi){S===!0&&(Fe(n.BLEND),S=!1);return}if(S===!1&&(Ee(n.BLEND),S=!0),V!==nf){if(V!==g||oe!==y){if((p!==lr||T!==lr)&&(n.blendEquation(n.FUNC_ADD),p=lr,T=lr),oe)switch(V){case jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yl:n.blendFunc(n.ONE,n.ONE);break;case nd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case id:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case nd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case id:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}L=null,k=null,G=null,U=null,z.set(0,0,0),C=0,g=V,y=oe}return}F=F||Ae,I=I||v,P=P||E,(Ae!==p||F!==T)&&(n.blendEquationSeparate(Bt[Ae],Bt[F]),p=Ae,T=F),(v!==L||E!==k||I!==G||P!==U)&&(n.blendFuncSeparate(gt[v],gt[E],gt[I],gt[P]),L=v,k=E,G=I,U=P),(re.equals(z)===!1||pe!==C)&&(n.blendColor(re.r,re.g,re.b,pe),z.copy(re),C=pe),g=V,y=!1}function ln(V,Ae){V.side===Mn?Fe(n.CULL_FACE):Ee(n.CULL_FACE);let v=V.side===yn;Ae&&(v=!v),ot(v),V.blending===jr&&V.transparent===!1?O(Vi):O(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);const E=V.stencilWrite;l.setTest(E),E&&(l.setMask(V.stencilWriteMask),l.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),l.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),yt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Ee(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ot(V){w!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),w=V)}function pt(V){V!==ef?(Ee(n.CULL_FACE),V!==N&&(V===td?n.cullFace(n.BACK):V===tf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),N=V}function Ne(V){V!==q&&(Q&&n.lineWidth(V),q=V)}function yt(V,Ae,v){V?(Ee(n.POLYGON_OFFSET_FILL),(Y!==Ae||ie!==v)&&(n.polygonOffset(Ae,v),Y=Ae,ie=v)):Fe(n.POLYGON_OFFSET_FILL)}function Ue(V){V?Ee(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function D(V){V===void 0&&(V=n.TEXTURE0+ne-1),ye!==V&&(n.activeTexture(V),ye=V)}function x(V,Ae,v){v===void 0&&(ye===null?v=n.TEXTURE0+ne-1:v=ye);let E=ce[v];E===void 0&&(E={type:void 0,texture:void 0},ce[v]=E),(E.type!==V||E.texture!==Ae)&&(ye!==v&&(n.activeTexture(v),ye=v),n.bindTexture(V,Ae||Le[V]),E.type=V,E.texture=Ae)}function a(){const V=ce[ye];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function M(){try{n.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function b(){try{n.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function R(){try{n.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function H(){try{n.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function K(){try{n.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function he(){try{n.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function $(){try{n.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function le(){try{n.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ce(){try{n.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Be(V){Ct.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),Ct.copy(V))}function Me(V){ae.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),ae.copy(V))}function Ge(V,Ae){let v=d.get(Ae);v===void 0&&(v=new WeakMap,d.set(Ae,v));let E=v.get(V);E===void 0&&(E=n.getUniformBlockIndex(Ae,V.name),v.set(V,E))}function Ke(V,Ae){const E=d.get(Ae).get(V);c.get(Ae)!==E&&(n.uniformBlockBinding(Ae,E,V.__bindingPointIndex),c.set(Ae,E))}function bt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ye=null,ce={},h={},f=new WeakMap,m=[],_=null,S=!1,g=null,p=null,L=null,k=null,T=null,G=null,U=null,z=new Xe(0,0,0),C=0,y=!1,w=null,N=null,q=null,Y=null,ie=null,Ct.set(0,0,n.canvas.width,n.canvas.height),ae.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),l.reset()}return{buffers:{color:s,depth:o,stencil:l},enable:Ee,disable:Fe,bindFramebuffer:j,drawBuffers:Ve,useProgram:It,setBlending:O,setMaterial:ln,setFlipSided:ot,setCullFace:pt,setLineWidth:Ne,setPolygonOffset:yt,setScissorTest:Ue,activeTexture:D,bindTexture:x,unbindTexture:a,compressedTexImage2D:M,compressedTexImage3D:b,texImage2D:le,texImage3D:Ce,updateUBOMapping:Ge,uniformBlockBinding:Ke,texStorage2D:he,texStorage3D:$,texSubImage2D:R,texSubImage3D:H,compressedTexSubImage2D:X,compressedTexSubImage3D:K,scissor:Be,viewport:Me,reset:bt}}function S_(n,e,t,i,r,s,o){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new ct,u=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(D,x){return m?new OffscreenCanvas(D,x):Bs("canvas")}function S(D,x,a){let M=1;const b=Ue(D);if((b.width>a||b.height>a)&&(M=a/Math.max(b.width,b.height)),M<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const R=Math.floor(M*b.width),H=Math.floor(M*b.height);h===void 0&&(h=_(R,H));const X=x?_(R,H):h;return X.width=R,X.height=H,X.getContext("2d").drawImage(D,0,0,R,H),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+R+"x"+H+")."),X}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),D;return D}function g(D){return D.generateMipmaps}function p(D){n.generateMipmap(D)}function L(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function k(D,x,a,M,b=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let R=x;if(x===n.RED&&(a===n.FLOAT&&(R=n.R32F),a===n.HALF_FLOAT&&(R=n.R16F),a===n.UNSIGNED_BYTE&&(R=n.R8)),x===n.RED_INTEGER&&(a===n.UNSIGNED_BYTE&&(R=n.R8UI),a===n.UNSIGNED_SHORT&&(R=n.R16UI),a===n.UNSIGNED_INT&&(R=n.R32UI),a===n.BYTE&&(R=n.R8I),a===n.SHORT&&(R=n.R16I),a===n.INT&&(R=n.R32I)),x===n.RG&&(a===n.FLOAT&&(R=n.RG32F),a===n.HALF_FLOAT&&(R=n.RG16F),a===n.UNSIGNED_BYTE&&(R=n.RG8)),x===n.RG_INTEGER&&(a===n.UNSIGNED_BYTE&&(R=n.RG8UI),a===n.UNSIGNED_SHORT&&(R=n.RG16UI),a===n.UNSIGNED_INT&&(R=n.RG32UI),a===n.BYTE&&(R=n.RG8I),a===n.SHORT&&(R=n.RG16I),a===n.INT&&(R=n.RG32I)),x===n.RGB_INTEGER&&(a===n.UNSIGNED_BYTE&&(R=n.RGB8UI),a===n.UNSIGNED_SHORT&&(R=n.RGB16UI),a===n.UNSIGNED_INT&&(R=n.RGB32UI),a===n.BYTE&&(R=n.RGB8I),a===n.SHORT&&(R=n.RGB16I),a===n.INT&&(R=n.RGB32I)),x===n.RGBA_INTEGER&&(a===n.UNSIGNED_BYTE&&(R=n.RGBA8UI),a===n.UNSIGNED_SHORT&&(R=n.RGBA16UI),a===n.UNSIGNED_INT&&(R=n.RGBA32UI),a===n.BYTE&&(R=n.RGBA8I),a===n.SHORT&&(R=n.RGBA16I),a===n.INT&&(R=n.RGBA32I)),x===n.RGB&&a===n.UNSIGNED_INT_5_9_9_9_REV&&(R=n.RGB9_E5),x===n.RGBA){const H=b?qa:At.getTransfer(M);a===n.FLOAT&&(R=n.RGBA32F),a===n.HALF_FLOAT&&(R=n.RGBA16F),a===n.UNSIGNED_BYTE&&(R=H===Ft?n.SRGB8_ALPHA8:n.RGBA8),a===n.UNSIGNED_SHORT_4_4_4_4&&(R=n.RGBA4),a===n.UNSIGNED_SHORT_5_5_5_1&&(R=n.RGB5_A1)}return(R===n.R16F||R===n.R32F||R===n.RG16F||R===n.RG32F||R===n.RGBA16F||R===n.RGBA32F)&&e.get("EXT_color_buffer_float"),R}function T(D,x){let a;return D?x===null||x===Sr||x===Us?a=n.DEPTH24_STENCIL8:x===vi?a=n.DEPTH32F_STENCIL8:x===Is&&(a=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Sr||x===Us?a=n.DEPTH_COMPONENT24:x===vi?a=n.DEPTH_COMPONENT32F:x===Is&&(a=n.DEPTH_COMPONENT16),a}function G(D,x){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==ii&&D.minFilter!==wn?Math.log2(Math.max(x.width,x.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?x.mipmaps.length:1}function U(D){const x=D.target;x.removeEventListener("dispose",U),C(x),x.isVideoTexture&&u.delete(x)}function z(D){const x=D.target;x.removeEventListener("dispose",z),w(x)}function C(D){const x=i.get(D);if(x.__webglInit===void 0)return;const a=D.source,M=f.get(a);if(M){const b=M[x.__cacheKey];b.usedTimes--,b.usedTimes===0&&y(D),Object.keys(M).length===0&&f.delete(a)}i.remove(D)}function y(D){const x=i.get(D);n.deleteTexture(x.__webglTexture);const a=D.source,M=f.get(a);delete M[x.__cacheKey],o.memory.textures--}function w(D){const x=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let M=0;M<6;M++){if(Array.isArray(x.__webglFramebuffer[M]))for(let b=0;b<x.__webglFramebuffer[M].length;b++)n.deleteFramebuffer(x.__webglFramebuffer[M][b]);else n.deleteFramebuffer(x.__webglFramebuffer[M]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[M])}else{if(Array.isArray(x.__webglFramebuffer))for(let M=0;M<x.__webglFramebuffer.length;M++)n.deleteFramebuffer(x.__webglFramebuffer[M]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let M=0;M<x.__webglColorRenderbuffer.length;M++)x.__webglColorRenderbuffer[M]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[M]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const a=D.textures;for(let M=0,b=a.length;M<b;M++){const R=i.get(a[M]);R.__webglTexture&&(n.deleteTexture(R.__webglTexture),o.memory.textures--),i.remove(a[M])}i.remove(D)}let N=0;function q(){N=0}function Y(){const D=N;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),N+=1,D}function ie(D){const x=[];return x.push(D.wrapS),x.push(D.wrapT),x.push(D.wrapR||0),x.push(D.magFilter),x.push(D.minFilter),x.push(D.anisotropy),x.push(D.internalFormat),x.push(D.format),x.push(D.type),x.push(D.generateMipmaps),x.push(D.premultiplyAlpha),x.push(D.flipY),x.push(D.unpackAlignment),x.push(D.colorSpace),x.join()}function ne(D,x){const a=i.get(D);if(D.isVideoTexture&&Ne(D),D.isRenderTargetTexture===!1&&D.version>0&&a.__version!==D.version){const M=D.image;if(M===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(M.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ae(a,D,x);return}}t.bindTexture(n.TEXTURE_2D,a.__webglTexture,n.TEXTURE0+x)}function Q(D,x){const a=i.get(D);if(D.version>0&&a.__version!==D.version){ae(a,D,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,a.__webglTexture,n.TEXTURE0+x)}function ue(D,x){const a=i.get(D);if(D.version>0&&a.__version!==D.version){ae(a,D,x);return}t.bindTexture(n.TEXTURE_3D,a.__webglTexture,n.TEXTURE0+x)}function te(D,x){const a=i.get(D);if(D.version>0&&a.__version!==D.version){xe(a,D,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,a.__webglTexture,n.TEXTURE0+x)}const ye={[Ds]:n.REPEAT,[Qn]:n.CLAMP_TO_EDGE,[kl]:n.MIRRORED_REPEAT},ce={[ii]:n.NEAREST,[Cf]:n.NEAREST_MIPMAP_NEAREST,[ea]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[mo]:n.LINEAR_MIPMAP_NEAREST,[fr]:n.LINEAR_MIPMAP_LINEAR},ge={[Df]:n.NEVER,[Bf]:n.ALWAYS,[If]:n.LESS,[$u]:n.LEQUAL,[Uf]:n.EQUAL,[Nf]:n.GEQUAL,[zf]:n.GREATER,[Ff]:n.NOTEQUAL};function Oe(D,x){if(x.type===vi&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===wn||x.magFilter===mo||x.magFilter===ea||x.magFilter===fr||x.minFilter===wn||x.minFilter===mo||x.minFilter===ea||x.minFilter===fr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,ye[x.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,ye[x.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,ye[x.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,ce[x.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,ce[x.minFilter]),x.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,ge[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ii||x.minFilter!==ea&&x.minFilter!==fr||x.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const a=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,a.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Ct(D,x){let a=!1;D.__webglInit===void 0&&(D.__webglInit=!0,x.addEventListener("dispose",U));const M=x.source;let b=f.get(M);b===void 0&&(b={},f.set(M,b));const R=ie(x);if(R!==D.__cacheKey){b[R]===void 0&&(b[R]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,a=!0),b[R].usedTimes++;const H=b[D.__cacheKey];H!==void 0&&(b[D.__cacheKey].usedTimes--,H.usedTimes===0&&y(x)),D.__cacheKey=R,D.__webglTexture=b[R].texture}return a}function ae(D,x,a){let M=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(M=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(M=n.TEXTURE_3D);const b=Ct(D,x),R=x.source;t.bindTexture(M,D.__webglTexture,n.TEXTURE0+a);const H=i.get(R);if(R.version!==H.__version||b===!0){t.activeTexture(n.TEXTURE0+a);const X=At.getPrimaries(At.workingColorSpace),K=x.colorSpace===Bi?null:At.getPrimaries(x.colorSpace),he=x.colorSpace===Bi||X===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let $=S(x.image,!1,r.maxTextureSize);$=yt(x,$);const le=s.convert(x.format,x.colorSpace),Ce=s.convert(x.type);let Be=k(x.internalFormat,le,Ce,x.colorSpace,x.isVideoTexture);Oe(M,x);let Me;const Ge=x.mipmaps,Ke=x.isVideoTexture!==!0,bt=H.__version===void 0||b===!0,V=R.dataReady,Ae=G(x,$);if(x.isDepthTexture)Be=T(x.format===Fs,x.type),bt&&(Ke?t.texStorage2D(n.TEXTURE_2D,1,Be,$.width,$.height):t.texImage2D(n.TEXTURE_2D,0,Be,$.width,$.height,0,le,Ce,null));else if(x.isDataTexture)if(Ge.length>0){Ke&&bt&&t.texStorage2D(n.TEXTURE_2D,Ae,Be,Ge[0].width,Ge[0].height);for(let v=0,E=Ge.length;v<E;v++)Me=Ge[v],Ke?V&&t.texSubImage2D(n.TEXTURE_2D,v,0,0,Me.width,Me.height,le,Ce,Me.data):t.texImage2D(n.TEXTURE_2D,v,Be,Me.width,Me.height,0,le,Ce,Me.data);x.generateMipmaps=!1}else Ke?(bt&&t.texStorage2D(n.TEXTURE_2D,Ae,Be,$.width,$.height),V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,$.width,$.height,le,Ce,$.data)):t.texImage2D(n.TEXTURE_2D,0,Be,$.width,$.height,0,le,Ce,$.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ke&&bt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Be,Ge[0].width,Ge[0].height,$.depth);for(let v=0,E=Ge.length;v<E;v++)if(Me=Ge[v],x.format!==ei)if(le!==null)if(Ke){if(V)if(x.layerUpdates.size>0){const F=Nd(Me.width,Me.height,x.format,x.type);for(const I of x.layerUpdates){const P=Me.data.subarray(I*F/Me.data.BYTES_PER_ELEMENT,(I+1)*F/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,v,0,0,I,Me.width,Me.height,1,le,P)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,v,0,0,0,Me.width,Me.height,$.depth,le,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,v,Be,Me.width,Me.height,$.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ke?V&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,v,0,0,0,Me.width,Me.height,$.depth,le,Ce,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,v,Be,Me.width,Me.height,$.depth,0,le,Ce,Me.data)}else{Ke&&bt&&t.texStorage2D(n.TEXTURE_2D,Ae,Be,Ge[0].width,Ge[0].height);for(let v=0,E=Ge.length;v<E;v++)Me=Ge[v],x.format!==ei?le!==null?Ke?V&&t.compressedTexSubImage2D(n.TEXTURE_2D,v,0,0,Me.width,Me.height,le,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,v,Be,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ke?V&&t.texSubImage2D(n.TEXTURE_2D,v,0,0,Me.width,Me.height,le,Ce,Me.data):t.texImage2D(n.TEXTURE_2D,v,Be,Me.width,Me.height,0,le,Ce,Me.data)}else if(x.isDataArrayTexture)if(Ke){if(bt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ae,Be,$.width,$.height,$.depth),V)if(x.layerUpdates.size>0){const v=Nd($.width,$.height,x.format,x.type);for(const E of x.layerUpdates){const F=$.data.subarray(E*v/$.data.BYTES_PER_ELEMENT,(E+1)*v/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,E,$.width,$.height,1,le,Ce,F)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,le,Ce,$.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Be,$.width,$.height,$.depth,0,le,Ce,$.data);else if(x.isData3DTexture)Ke?(bt&&t.texStorage3D(n.TEXTURE_3D,Ae,Be,$.width,$.height,$.depth),V&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,le,Ce,$.data)):t.texImage3D(n.TEXTURE_3D,0,Be,$.width,$.height,$.depth,0,le,Ce,$.data);else if(x.isFramebufferTexture){if(bt)if(Ke)t.texStorage2D(n.TEXTURE_2D,Ae,Be,$.width,$.height);else{let v=$.width,E=$.height;for(let F=0;F<Ae;F++)t.texImage2D(n.TEXTURE_2D,F,Be,v,E,0,le,Ce,null),v>>=1,E>>=1}}else if(Ge.length>0){if(Ke&&bt){const v=Ue(Ge[0]);t.texStorage2D(n.TEXTURE_2D,Ae,Be,v.width,v.height)}for(let v=0,E=Ge.length;v<E;v++)Me=Ge[v],Ke?V&&t.texSubImage2D(n.TEXTURE_2D,v,0,0,le,Ce,Me):t.texImage2D(n.TEXTURE_2D,v,Be,le,Ce,Me);x.generateMipmaps=!1}else if(Ke){if(bt){const v=Ue($);t.texStorage2D(n.TEXTURE_2D,Ae,Be,v.width,v.height)}V&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,le,Ce,$)}else t.texImage2D(n.TEXTURE_2D,0,Be,le,Ce,$);g(x)&&p(M),H.__version=R.version,x.onUpdate&&x.onUpdate(x)}D.__version=x.version}function xe(D,x,a){if(x.image.length!==6)return;const M=Ct(D,x),b=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+a);const R=i.get(b);if(b.version!==R.__version||M===!0){t.activeTexture(n.TEXTURE0+a);const H=At.getPrimaries(At.workingColorSpace),X=x.colorSpace===Bi?null:At.getPrimaries(x.colorSpace),K=x.colorSpace===Bi||H===X?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);const he=x.isCompressedTexture||x.image[0].isCompressedTexture,$=x.image[0]&&x.image[0].isDataTexture,le=[];for(let E=0;E<6;E++)!he&&!$?le[E]=S(x.image[E],!0,r.maxCubemapSize):le[E]=$?x.image[E].image:x.image[E],le[E]=yt(x,le[E]);const Ce=le[0],Be=s.convert(x.format,x.colorSpace),Me=s.convert(x.type),Ge=k(x.internalFormat,Be,Me,x.colorSpace),Ke=x.isVideoTexture!==!0,bt=R.__version===void 0||M===!0,V=b.dataReady;let Ae=G(x,Ce);Oe(n.TEXTURE_CUBE_MAP,x);let v;if(he){Ke&&bt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Ge,Ce.width,Ce.height);for(let E=0;E<6;E++){v=le[E].mipmaps;for(let F=0;F<v.length;F++){const I=v[F];x.format!==ei?Be!==null?Ke?V&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,F,0,0,I.width,I.height,Be,I.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,F,Ge,I.width,I.height,0,I.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,F,0,0,I.width,I.height,Be,Me,I.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,F,Ge,I.width,I.height,0,Be,Me,I.data)}}}else{if(v=x.mipmaps,Ke&&bt){v.length>0&&Ae++;const E=Ue(le[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ae,Ge,E.width,E.height)}for(let E=0;E<6;E++)if($){Ke?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,0,0,le[E].width,le[E].height,Be,Me,le[E].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,Ge,le[E].width,le[E].height,0,Be,Me,le[E].data);for(let F=0;F<v.length;F++){const P=v[F].image[E].image;Ke?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,F+1,0,0,P.width,P.height,Be,Me,P.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,F+1,Ge,P.width,P.height,0,Be,Me,P.data)}}else{Ke?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,0,0,Be,Me,le[E]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,0,Ge,Be,Me,le[E]);for(let F=0;F<v.length;F++){const I=v[F];Ke?V&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,F+1,0,0,Be,Me,I.image[E]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+E,F+1,Ge,Be,Me,I.image[E])}}}g(x)&&p(n.TEXTURE_CUBE_MAP),R.__version=b.version,x.onUpdate&&x.onUpdate(x)}D.__version=x.version}function Le(D,x,a,M,b,R){const H=s.convert(a.format,a.colorSpace),X=s.convert(a.type),K=k(a.internalFormat,H,X,a.colorSpace),he=i.get(x),$=i.get(a);if($.__renderTarget=x,!he.__hasExternalTextures){const le=Math.max(1,x.width>>R),Ce=Math.max(1,x.height>>R);b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY?t.texImage3D(b,R,K,le,Ce,x.depth,0,H,X,null):t.texImage2D(b,R,K,le,Ce,0,H,X,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),pt(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,M,b,$.__webglTexture,0,ot(x)):(b===n.TEXTURE_2D||b>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,M,b,$.__webglTexture,R),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(D,x,a){if(n.bindRenderbuffer(n.RENDERBUFFER,D),x.depthBuffer){const M=x.depthTexture,b=M&&M.isDepthTexture?M.type:null,R=T(x.stencilBuffer,b),H=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=ot(x);pt(x)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,X,R,x.width,x.height):a?n.renderbufferStorageMultisample(n.RENDERBUFFER,X,R,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,R,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,H,n.RENDERBUFFER,D)}else{const M=x.textures;for(let b=0;b<M.length;b++){const R=M[b],H=s.convert(R.format,R.colorSpace),X=s.convert(R.type),K=k(R.internalFormat,H,X,R.colorSpace),he=ot(x);a&&pt(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,K,x.width,x.height):pt(x)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,K,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,K,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fe(D,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const M=i.get(x.depthTexture);M.__renderTarget=x,(!M.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),ne(x.depthTexture,0);const b=M.__webglTexture,R=ot(x);if(x.depthTexture.format===zs)pt(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,b,0,R):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,b,0);else if(x.depthTexture.format===Fs)pt(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,b,0,R):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,b,0);else throw new Error("Unknown depthTexture format")}function j(D){const x=i.get(D),a=D.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==D.depthTexture){const M=D.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),M){const b=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,M.removeEventListener("dispose",b)};M.addEventListener("dispose",b),x.__depthDisposeCallback=b}x.__boundDepthTexture=M}if(D.depthTexture&&!x.__autoAllocateDepthBuffer){if(a)throw new Error("target.depthTexture not supported in Cube render targets");Fe(x.__webglFramebuffer,D)}else if(a){x.__webglDepthbuffer=[];for(let M=0;M<6;M++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[M]),x.__webglDepthbuffer[M]===void 0)x.__webglDepthbuffer[M]=n.createRenderbuffer(),Ee(x.__webglDepthbuffer[M],D,!1);else{const b=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,R=x.__webglDepthbuffer[M];n.bindRenderbuffer(n.RENDERBUFFER,R),n.framebufferRenderbuffer(n.FRAMEBUFFER,b,n.RENDERBUFFER,R)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Ee(x.__webglDepthbuffer,D,!1);else{const M=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,b=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,b),n.framebufferRenderbuffer(n.FRAMEBUFFER,M,n.RENDERBUFFER,b)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ve(D,x,a){const M=i.get(D);x!==void 0&&Le(M.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),a!==void 0&&j(D)}function It(D){const x=D.texture,a=i.get(D),M=i.get(x);D.addEventListener("dispose",z);const b=D.textures,R=D.isWebGLCubeRenderTarget===!0,H=b.length>1;if(H||(M.__webglTexture===void 0&&(M.__webglTexture=n.createTexture()),M.__version=x.version,o.memory.textures++),R){a.__webglFramebuffer=[];for(let X=0;X<6;X++)if(x.mipmaps&&x.mipmaps.length>0){a.__webglFramebuffer[X]=[];for(let K=0;K<x.mipmaps.length;K++)a.__webglFramebuffer[X][K]=n.createFramebuffer()}else a.__webglFramebuffer[X]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){a.__webglFramebuffer=[];for(let X=0;X<x.mipmaps.length;X++)a.__webglFramebuffer[X]=n.createFramebuffer()}else a.__webglFramebuffer=n.createFramebuffer();if(H)for(let X=0,K=b.length;X<K;X++){const he=i.get(b[X]);he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&pt(D)===!1){a.__webglMultisampledFramebuffer=n.createFramebuffer(),a.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let X=0;X<b.length;X++){const K=b[X];a.__webglColorRenderbuffer[X]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,a.__webglColorRenderbuffer[X]);const he=s.convert(K.format,K.colorSpace),$=s.convert(K.type),le=k(K.internalFormat,he,$,K.colorSpace,D.isXRRenderTarget===!0),Ce=ot(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,le,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+X,n.RENDERBUFFER,a.__webglColorRenderbuffer[X])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(a.__webglDepthRenderbuffer=n.createRenderbuffer(),Ee(a.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(R){t.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture),Oe(n.TEXTURE_CUBE_MAP,x);for(let X=0;X<6;X++)if(x.mipmaps&&x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)Le(a.__webglFramebuffer[X][K],D,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,K);else Le(a.__webglFramebuffer[X],D,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);g(x)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(H){for(let X=0,K=b.length;X<K;X++){const he=b[X],$=i.get(he);t.bindTexture(n.TEXTURE_2D,$.__webglTexture),Oe(n.TEXTURE_2D,he),Le(a.__webglFramebuffer,D,he,n.COLOR_ATTACHMENT0+X,n.TEXTURE_2D,0),g(he)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let X=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(X=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(X,M.__webglTexture),Oe(X,x),x.mipmaps&&x.mipmaps.length>0)for(let K=0;K<x.mipmaps.length;K++)Le(a.__webglFramebuffer[K],D,x,n.COLOR_ATTACHMENT0,X,K);else Le(a.__webglFramebuffer,D,x,n.COLOR_ATTACHMENT0,X,0);g(x)&&p(X),t.unbindTexture()}D.depthBuffer&&j(D)}function Bt(D){const x=D.textures;for(let a=0,M=x.length;a<M;a++){const b=x[a];if(g(b)){const R=L(D),H=i.get(b).__webglTexture;t.bindTexture(R,H),p(R),t.unbindTexture()}}}const gt=[],O=[];function ln(D){if(D.samples>0){if(pt(D)===!1){const x=D.textures,a=D.width,M=D.height;let b=n.COLOR_BUFFER_BIT;const R=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,H=i.get(D),X=x.length>1;if(X)for(let K=0;K<x.length;K++)t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,H.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,H.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,H.__webglFramebuffer);for(let K=0;K<x.length;K++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(b|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(b|=n.STENCIL_BUFFER_BIT)),X){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,H.__webglColorRenderbuffer[K]);const he=i.get(x[K]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,a,M,0,0,a,M,b,n.NEAREST),c===!0&&(gt.length=0,O.length=0,gt.push(n.COLOR_ATTACHMENT0+K),D.depthBuffer&&D.resolveDepthBuffer===!1&&(gt.push(R),O.push(R),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),X)for(let K=0;K<x.length;K++){t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,H.__webglColorRenderbuffer[K]);const he=i.get(x[K]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,H.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.TEXTURE_2D,he,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,H.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const x=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function ot(D){return Math.min(r.maxSamples,D.samples)}function pt(D){const x=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ne(D){const x=o.render.frame;u.get(D)!==x&&(u.set(D,x),D.update())}function yt(D,x){const a=D.colorSpace,M=D.format,b=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||a!==as&&a!==Bi&&(At.getTransfer(a)===Ft?(M!==ei||b!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",a)),x}function Ue(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(d.width=D.naturalWidth||D.width,d.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(d.width=D.displayWidth,d.height=D.displayHeight):(d.width=D.width,d.height=D.height),d}this.allocateTextureUnit=Y,this.resetTextureUnits=q,this.setTexture2D=ne,this.setTexture2DArray=Q,this.setTexture3D=ue,this.setTextureCube=te,this.rebindTextures=Ve,this.setupRenderTarget=It,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=j,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=pt}function M_(n,e){function t(i,r=Bi){let s;const o=At.getTransfer(r);if(i===Ti)return n.UNSIGNED_BYTE;if(i===Mc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ou)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nu)return n.BYTE;if(i===Bu)return n.SHORT;if(i===Is)return n.UNSIGNED_SHORT;if(i===Sc)return n.INT;if(i===Sr)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===Vs)return n.HALF_FLOAT;if(i===Hu)return n.ALPHA;if(i===Gu)return n.RGB;if(i===ei)return n.RGBA;if(i===Xu)return n.LUMINANCE;if(i===Vu)return n.LUMINANCE_ALPHA;if(i===zs)return n.DEPTH_COMPONENT;if(i===Fs)return n.DEPTH_STENCIL;if(i===Wu)return n.RED;if(i===Ec)return n.RED_INTEGER;if(i===Zu)return n.RG;if(i===Tc)return n.RG_INTEGER;if(i===Ac)return n.RGBA_INTEGER;if(i===Fa||i===Na||i===Ba||i===Oa)if(o===Ft)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Fa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ba)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Fa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Na)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ba)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dl||i===Il||i===Ul||i===zl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Dl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Il)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ul)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fl||i===Nl||i===Bl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Fl||i===Nl)return o===Ft?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Bl)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ol||i===Hl||i===Gl||i===Xl||i===Vl||i===Wl||i===Zl||i===Yl||i===ql||i===$l||i===Kl||i===jl||i===Jl||i===Ql)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ol)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hl)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gl)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xl)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vl)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wl)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zl)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yl)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ql)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$l)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kl)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===jl)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jl)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ql)return o===Ft?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ha||i===ec||i===tc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ha)return o===Ft?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ec)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yu||i===nc||i===ic||i===rc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ha)return s.COMPRESSED_RED_RGTC1_EXT;if(i===nc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ic)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Us?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const w_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,E_=`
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

}`;class T_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new mn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new qi({vertexShader:w_,fragmentShader:E_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new Gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class A_ extends ds{constructor(e,t){super();const i=this;let r=null,s=1,o=null,l="local-floor",c=1,d=null,u=null,h=null,f=null,m=null,_=null;const S=new T_,g=t.getContextAttributes();let p=null,L=null;const k=[],T=[],G=new ct;let U=null;const z=new Pn;z.viewport=new Nt;const C=new Pn;C.viewport=new Nt;const y=[z,C],w=new Yp;let N=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ae){let xe=k[ae];return xe===void 0&&(xe=new Uo,k[ae]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(ae){let xe=k[ae];return xe===void 0&&(xe=new Uo,k[ae]=xe),xe.getGripSpace()},this.getHand=function(ae){let xe=k[ae];return xe===void 0&&(xe=new Uo,k[ae]=xe),xe.getHandSpace()};function Y(ae){const xe=T.indexOf(ae.inputSource);if(xe===-1)return;const Le=k[xe];Le!==void 0&&(Le.update(ae.inputSource,ae.frame,d||o),Le.dispatchEvent({type:ae.type,data:ae.inputSource}))}function ie(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",ie),r.removeEventListener("inputsourceschange",ne);for(let ae=0;ae<k.length;ae++){const xe=T[ae];xe!==null&&(T[ae]=null,k[ae].disconnect(xe))}N=null,q=null,S.reset(),e.setRenderTarget(p),m=null,f=null,h=null,r=null,L=null,Ct.stop(),i.isPresenting=!1,e.setPixelRatio(U),e.setSize(G.width,G.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ae){s=ae,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ae){l=ae,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||o},this.setReferenceSpace=function(ae){d=ae},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(ae){if(r=ae,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",ie),r.addEventListener("inputsourceschange",ne),g.xrCompatible!==!0&&await t.makeXRCompatible(),U=e.getPixelRatio(),e.getSize(G),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Le=null,Ee=null,Fe=null;g.depth&&(Fe=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Le=g.stencil?Fs:zs,Ee=g.stencil?Us:Sr);const j={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(j),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),L=new Mr(f.textureWidth,f.textureHeight,{format:ei,type:Ti,depthTexture:new oh(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,Le),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Le={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,Le),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),L=new Mr(m.framebufferWidth,m.framebufferHeight,{format:ei,type:Ti,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(c),d=null,o=await r.requestReferenceSpace(l),Ct.setContext(r),Ct.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function ne(ae){for(let xe=0;xe<ae.removed.length;xe++){const Le=ae.removed[xe],Ee=T.indexOf(Le);Ee>=0&&(T[Ee]=null,k[Ee].disconnect(Le))}for(let xe=0;xe<ae.added.length;xe++){const Le=ae.added[xe];let Ee=T.indexOf(Le);if(Ee===-1){for(let j=0;j<k.length;j++)if(j>=T.length){T.push(Le),Ee=j;break}else if(T[j]===null){T[j]=Le,Ee=j;break}if(Ee===-1)break}const Fe=k[Ee];Fe&&Fe.connect(Le)}}const Q=new B,ue=new B;function te(ae,xe,Le){Q.setFromMatrixPosition(xe.matrixWorld),ue.setFromMatrixPosition(Le.matrixWorld);const Ee=Q.distanceTo(ue),Fe=xe.projectionMatrix.elements,j=Le.projectionMatrix.elements,Ve=Fe[14]/(Fe[10]-1),It=Fe[14]/(Fe[10]+1),Bt=(Fe[9]+1)/Fe[5],gt=(Fe[9]-1)/Fe[5],O=(Fe[8]-1)/Fe[0],ln=(j[8]+1)/j[0],ot=Ve*O,pt=Ve*ln,Ne=Ee/(-O+ln),yt=Ne*-O;if(xe.matrixWorld.decompose(ae.position,ae.quaternion,ae.scale),ae.translateX(yt),ae.translateZ(Ne),ae.matrixWorld.compose(ae.position,ae.quaternion,ae.scale),ae.matrixWorldInverse.copy(ae.matrixWorld).invert(),Fe[10]===-1)ae.projectionMatrix.copy(xe.projectionMatrix),ae.projectionMatrixInverse.copy(xe.projectionMatrixInverse);else{const Ue=Ve+Ne,D=It+Ne,x=ot-yt,a=pt+(Ee-yt),M=Bt*It/D*Ue,b=gt*It/D*Ue;ae.projectionMatrix.makePerspective(x,a,M,b,Ue,D),ae.projectionMatrixInverse.copy(ae.projectionMatrix).invert()}}function ye(ae,xe){xe===null?ae.matrixWorld.copy(ae.matrix):ae.matrixWorld.multiplyMatrices(xe.matrixWorld,ae.matrix),ae.matrixWorldInverse.copy(ae.matrixWorld).invert()}this.updateCamera=function(ae){if(r===null)return;let xe=ae.near,Le=ae.far;S.texture!==null&&(S.depthNear>0&&(xe=S.depthNear),S.depthFar>0&&(Le=S.depthFar)),w.near=C.near=z.near=xe,w.far=C.far=z.far=Le,(N!==w.near||q!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),N=w.near,q=w.far),z.layers.mask=ae.layers.mask|2,C.layers.mask=ae.layers.mask|4,w.layers.mask=z.layers.mask|C.layers.mask;const Ee=ae.parent,Fe=w.cameras;ye(w,Ee);for(let j=0;j<Fe.length;j++)ye(Fe[j],Ee);Fe.length===2?te(w,z,C):w.projectionMatrix.copy(z.projectionMatrix),ce(ae,w,Ee)};function ce(ae,xe,Le){Le===null?ae.matrix.copy(xe.matrixWorld):(ae.matrix.copy(Le.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(xe.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(xe.projectionMatrix),ae.projectionMatrixInverse.copy(xe.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=Ns*2*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(ae){c=ae,f!==null&&(f.fixedFoveation=ae),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ae)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(w)};let ge=null;function Oe(ae,xe){if(u=xe.getViewerPose(d||o),_=xe,u!==null){const Le=u.views;m!==null&&(e.setRenderTargetFramebuffer(L,m.framebuffer),e.setRenderTarget(L));let Ee=!1;Le.length!==w.cameras.length&&(w.cameras.length=0,Ee=!0);for(let Ve=0;Ve<Le.length;Ve++){const It=Le[Ve];let Bt=null;if(m!==null)Bt=m.getViewport(It);else{const O=h.getViewSubImage(f,It);Bt=O.viewport,Ve===0&&(e.setRenderTargetTextures(L,O.colorTexture,O.depthStencilTexture),e.setRenderTarget(L))}let gt=y[Ve];gt===void 0&&(gt=new Pn,gt.layers.enable(Ve),gt.viewport=new Nt,y[Ve]=gt),gt.matrix.fromArray(It.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(It.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(Bt.x,Bt.y,Bt.width,Bt.height),Ve===0&&(w.matrix.copy(gt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Ee===!0&&w.cameras.push(gt)}const Fe=r.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&h){const Ve=h.getDepthInformation(Le[0]);Ve&&Ve.isValid&&Ve.texture&&S.init(e,Ve,r.renderState)}}for(let Le=0;Le<k.length;Le++){const Ee=T[Le],Fe=k[Le];Ee!==null&&Fe!==void 0&&Fe.update(Ee,xe,d||o)}ge&&ge(ae,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),_=null}const Ct=new dh;Ct.setAnimationLoop(Oe),this.setAnimationLoop=function(ae){ge=ae},this.dispose=function(){}}}const rr=new ci,R_=new Ht;function C_(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,th(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,L,k,T){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,T)):p.isMeshMatcapMaterial?(s(g,p),_(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),S(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&l(g,p)):p.isPointsMaterial?c(g,p,L,k):p.isSpriteMaterial?d(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===yn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===yn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const L=e.get(p),k=L.envMap,T=L.envMapRotation;k&&(g.envMap.value=k,rr.copy(T),rr.x*=-1,rr.y*=-1,rr.z*=-1,k.isCubeTexture&&k.isRenderTargetTexture===!1&&(rr.y*=-1,rr.z*=-1),g.envMapRotation.value.setFromMatrix4(R_.makeRotationFromEuler(rr)),g.flipEnvMap.value=k.isCubeTexture&&k.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function l(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,L,k){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*L,g.scale.value=k*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,L){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=L.texture,g.transmissionSamplerSize.value.set(L.width,L.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function S(g,p){const L=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(L.matrixWorld),g.nearDistance.value=L.shadow.camera.near,g.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function P_(n,e,t,i){let r={},s={},o=[];const l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(L,k){const T=k.program;i.uniformBlockBinding(L,T)}function d(L,k){let T=r[L.id];T===void 0&&(_(L),T=u(L),r[L.id]=T,L.addEventListener("dispose",g));const G=k.program;i.updateUBOMapping(L,G);const U=e.render.frame;s[L.id]!==U&&(f(L),s[L.id]=U)}function u(L){const k=h();L.__bindingPointIndex=k;const T=n.createBuffer(),G=L.__size,U=L.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,G,U),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,k,T),T}function h(){for(let L=0;L<l;L++)if(o.indexOf(L)===-1)return o.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(L){const k=r[L.id],T=L.uniforms,G=L.__cache;n.bindBuffer(n.UNIFORM_BUFFER,k);for(let U=0,z=T.length;U<z;U++){const C=Array.isArray(T[U])?T[U]:[T[U]];for(let y=0,w=C.length;y<w;y++){const N=C[y];if(m(N,U,y,G)===!0){const q=N.__offset,Y=Array.isArray(N.value)?N.value:[N.value];let ie=0;for(let ne=0;ne<Y.length;ne++){const Q=Y[ne],ue=S(Q);typeof Q=="number"||typeof Q=="boolean"?(N.__data[0]=Q,n.bufferSubData(n.UNIFORM_BUFFER,q+ie,N.__data)):Q.isMatrix3?(N.__data[0]=Q.elements[0],N.__data[1]=Q.elements[1],N.__data[2]=Q.elements[2],N.__data[3]=0,N.__data[4]=Q.elements[3],N.__data[5]=Q.elements[4],N.__data[6]=Q.elements[5],N.__data[7]=0,N.__data[8]=Q.elements[6],N.__data[9]=Q.elements[7],N.__data[10]=Q.elements[8],N.__data[11]=0):(Q.toArray(N.__data,ie),ie+=ue.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,q,N.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(L,k,T,G){const U=L.value,z=k+"_"+T;if(G[z]===void 0)return typeof U=="number"||typeof U=="boolean"?G[z]=U:G[z]=U.clone(),!0;{const C=G[z];if(typeof U=="number"||typeof U=="boolean"){if(C!==U)return G[z]=U,!0}else if(C.equals(U)===!1)return C.copy(U),!0}return!1}function _(L){const k=L.uniforms;let T=0;const G=16;for(let z=0,C=k.length;z<C;z++){const y=Array.isArray(k[z])?k[z]:[k[z]];for(let w=0,N=y.length;w<N;w++){const q=y[w],Y=Array.isArray(q.value)?q.value:[q.value];for(let ie=0,ne=Y.length;ie<ne;ie++){const Q=Y[ie],ue=S(Q),te=T%G,ye=te%ue.boundary,ce=te+ye;T+=ye,ce!==0&&G-ce<ue.storage&&(T+=G-ce),q.__data=new Float32Array(ue.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=T,T+=ue.storage}}}const U=T%G;return U>0&&(T+=G-U),L.__size=T,L.__cache={},this}function S(L){const k={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(k.boundary=4,k.storage=4):L.isVector2?(k.boundary=8,k.storage=8):L.isVector3||L.isColor?(k.boundary=16,k.storage=12):L.isVector4?(k.boundary=16,k.storage=16):L.isMatrix3?(k.boundary=48,k.storage=48):L.isMatrix4?(k.boundary=64,k.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),k}function g(L){const k=L.target;k.removeEventListener("dispose",g);const T=o.indexOf(k.__bindingPointIndex);o.splice(T,1),n.deleteBuffer(r[k.id]),delete r[k.id],delete s[k.id]}function p(){for(const L in r)n.deleteBuffer(r[L]);o=[],r={},s={}}return{bind:c,update:d,dispose:p}}class L_{constructor(e={}){const{canvas:t=np(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;const _=new Uint32Array(4),S=new Int32Array(4);let g=null,p=null;const L=[],k=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let G=!1;this._outputColorSpace=Zt;let U=0,z=0,C=null,y=-1,w=null;const N=new Nt,q=new Nt;let Y=null;const ie=new Xe(0);let ne=0,Q=t.width,ue=t.height,te=1,ye=null,ce=null;const ge=new Nt(0,0,Q,ue),Oe=new Nt(0,0,Q,ue);let Ct=!1;const ae=new kc;let xe=!1,Le=!1;const Ee=new Ht,Fe=new Ht,j=new B,Ve=new Nt,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Bt=!1;function gt(){return C===null?te:1}let O=i;function ln(A,W){return t.getContext(A,W)}try{const A={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${bc}`),t.addEventListener("webglcontextlost",E,!1),t.addEventListener("webglcontextrestored",F,!1),t.addEventListener("webglcontextcreationerror",I,!1),O===null){const W="webgl2";if(O=ln(W,A),O===null)throw ln(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ot,pt,Ne,yt,Ue,D,x,a,M,b,R,H,X,K,he,$,le,Ce,Be,Me,Ge,Ke,bt,V;function Ae(){ot=new Hg(O),ot.init(),Ke=new M_(O,ot),pt=new Ig(O,ot,e,Ke),Ne=new b_(O,ot),pt.reverseDepthBuffer&&f&&Ne.buffers.depth.setReversed(!0),yt=new Vg(O),Ue=new l_,D=new S_(O,ot,Ne,Ue,pt,Ke,yt),x=new zg(T),a=new Og(T),M=new Kp(O),bt=new kg(O,M),b=new Gg(O,M,yt,bt),R=new Zg(O,b,M,yt),Be=new Wg(O,pt,D),$=new Ug(Ue),H=new o_(T,x,a,ot,pt,bt,$),X=new C_(T,Ue),K=new d_,he=new g_(ot),Ce=new Lg(T,x,a,Ne,R,m,c),le=new v_(T,R,pt),V=new P_(O,yt,pt,Ne),Me=new Dg(O,ot,yt),Ge=new Xg(O,ot,yt),yt.programs=H.programs,T.capabilities=pt,T.extensions=ot,T.properties=Ue,T.renderLists=K,T.shadowMap=le,T.state=Ne,T.info=yt}Ae();const v=new A_(T,O);this.xr=v,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const A=ot.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ot.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return te},this.setPixelRatio=function(A){A!==void 0&&(te=A,this.setSize(Q,ue,!1))},this.getSize=function(A){return A.set(Q,ue)},this.setSize=function(A,W,J=!0){if(v.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=A,ue=W,t.width=Math.floor(A*te),t.height=Math.floor(W*te),J===!0&&(t.style.width=A+"px",t.style.height=W+"px"),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(Q*te,ue*te).floor()},this.setDrawingBufferSize=function(A,W,J){Q=A,ue=W,te=J,t.width=Math.floor(A*J),t.height=Math.floor(W*J),this.setViewport(0,0,A,W)},this.getCurrentViewport=function(A){return A.copy(N)},this.getViewport=function(A){return A.copy(ge)},this.setViewport=function(A,W,J,ee){A.isVector4?ge.set(A.x,A.y,A.z,A.w):ge.set(A,W,J,ee),Ne.viewport(N.copy(ge).multiplyScalar(te).round())},this.getScissor=function(A){return A.copy(Oe)},this.setScissor=function(A,W,J,ee){A.isVector4?Oe.set(A.x,A.y,A.z,A.w):Oe.set(A,W,J,ee),Ne.scissor(q.copy(Oe).multiplyScalar(te).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(A){Ne.setScissorTest(Ct=A)},this.setOpaqueSort=function(A){ye=A},this.setTransparentSort=function(A){ce=A},this.getClearColor=function(A){return A.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor(...arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,J=!0){let ee=0;if(A){let Z=!1;if(C!==null){const _e=C.texture.format;Z=_e===Ac||_e===Tc||_e===Ec}if(Z){const _e=C.texture.type,Re=_e===Ti||_e===Sr||_e===Is||_e===Us||_e===Mc||_e===wc,De=Ce.getClearColor(),Ie=Ce.getClearAlpha(),at=De.r,nt=De.g,qe=De.b;Re?(_[0]=at,_[1]=nt,_[2]=qe,_[3]=Ie,O.clearBufferuiv(O.COLOR,0,_)):(S[0]=at,S[1]=nt,S[2]=qe,S[3]=Ie,O.clearBufferiv(O.COLOR,0,S))}else ee|=O.COLOR_BUFFER_BIT}W&&(ee|=O.DEPTH_BUFFER_BIT),J&&(ee|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",E,!1),t.removeEventListener("webglcontextrestored",F,!1),t.removeEventListener("webglcontextcreationerror",I,!1),Ce.dispose(),K.dispose(),he.dispose(),Ue.dispose(),x.dispose(),a.dispose(),R.dispose(),bt.dispose(),V.dispose(),H.dispose(),v.dispose(),v.removeEventListener("sessionstart",ve),v.removeEventListener("sessionend",lt),tt.stop()};function E(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),G=!0}function F(){console.log("THREE.WebGLRenderer: Context Restored."),G=!1;const A=yt.autoReset,W=le.enabled,J=le.autoUpdate,ee=le.needsUpdate,Z=le.type;Ae(),yt.autoReset=A,le.enabled=W,le.autoUpdate=J,le.needsUpdate=ee,le.type=Z}function I(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function P(A){const W=A.target;W.removeEventListener("dispose",P),re(W)}function re(A){pe(A),Ue.remove(A)}function pe(A){const W=Ue.get(A).programs;W!==void 0&&(W.forEach(function(J){H.releaseProgram(J)}),A.isShaderMaterial&&H.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,J,ee,Z,_e){W===null&&(W=It);const Re=Z.isMesh&&Z.matrixWorld.determinant()<0,De=en(A,W,J,ee,Z);Ne.setMaterial(ee,Re);let Ie=J.index,at=1;if(ee.wireframe===!0){if(Ie=b.getWireframeAttribute(J),Ie===void 0)return;at=2}const nt=J.drawRange,qe=J.attributes.position;let St=nt.start*at,kt=(nt.start+nt.count)*at;_e!==null&&(St=Math.max(St,_e.start*at),kt=Math.min(kt,(_e.start+_e.count)*at)),Ie!==null?(St=Math.max(St,0),kt=Math.min(kt,Ie.count)):qe!=null&&(St=Math.max(St,0),kt=Math.min(kt,qe.count));const Kt=kt-St;if(Kt<0||Kt===1/0)return;bt.setup(Z,ee,De,J,Ie);let Wt,Et=Me;if(Ie!==null&&(Wt=M.get(Ie),Et=Ge,Et.setIndex(Wt)),Z.isMesh)ee.wireframe===!0?(Ne.setLineWidth(ee.wireframeLinewidth*gt()),Et.setMode(O.LINES)):Et.setMode(O.TRIANGLES);else if(Z.isLine){let $e=ee.linewidth;$e===void 0&&($e=1),Ne.setLineWidth($e*gt()),Z.isLineSegments?Et.setMode(O.LINES):Z.isLineLoop?Et.setMode(O.LINE_LOOP):Et.setMode(O.LINE_STRIP)}else Z.isPoints?Et.setMode(O.POINTS):Z.isSprite&&Et.setMode(O.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)Ga("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Et.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))Et.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const $e=Z._multiDrawStarts,cn=Z._multiDrawCounts,Dt=Z._multiDrawCount,Xn=Ie?M.get(Ie).bytesPerElement:1,Tr=Ue.get(ee).currentProgram.getUniforms();for(let En=0;En<Dt;En++)Tr.setValue(O,"_gl_DrawID",En),Et.render($e[En]/Xn,cn[En])}else if(Z.isInstancedMesh)Et.renderInstances(St,Kt,Z.count);else if(J.isInstancedBufferGeometry){const $e=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,cn=Math.min(J.instanceCount,$e);Et.renderInstances(St,Kt,cn)}else Et.render(St,Kt)};function oe(A,W,J){A.transparent===!0&&A.side===Mn&&A.forceSinglePass===!1?(A.side=yn,A.needsUpdate=!0,rn(A,W,J),A.side=Yi,A.needsUpdate=!0,rn(A,W,J),A.side=Mn):rn(A,W,J)}this.compile=function(A,W,J=null){J===null&&(J=A),p=he.get(J),p.init(W),k.push(p),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),A!==J&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(W.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();const ee=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const _e=Z.material;if(_e)if(Array.isArray(_e))for(let Re=0;Re<_e.length;Re++){const De=_e[Re];oe(De,J,Z),ee.add(De)}else oe(_e,J,Z),ee.add(_e)}),p=k.pop(),ee},this.compileAsync=function(A,W,J=null){const ee=this.compile(A,W,J);return new Promise(Z=>{function _e(){if(ee.forEach(function(Re){Ue.get(Re).currentProgram.isReady()&&ee.delete(Re)}),ee.size===0){Z(A);return}setTimeout(_e,10)}ot.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let be=null;function me(A){be&&be(A)}function ve(){tt.stop()}function lt(){tt.start()}const tt=new dh;tt.setAnimationLoop(me),typeof self<"u"&&tt.setContext(self),this.setAnimationLoop=function(A){be=A,v.setAnimationLoop(A),A===null?tt.stop():tt.start()},v.addEventListener("sessionstart",ve),v.addEventListener("sessionend",lt),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),v.enabled===!0&&v.isPresenting===!0&&(v.cameraAutoUpdate===!0&&v.updateCamera(W),W=v.getCamera()),A.isScene===!0&&A.onBeforeRender(T,A,W,C),p=he.get(A,k.length),p.init(W),k.push(p),Fe.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),ae.setFromProjectionMatrix(Fe),Le=this.localClippingEnabled,xe=$.init(this.clippingPlanes,Le),g=K.get(A,L.length),g.init(),L.push(g),v.enabled===!0&&v.isPresenting===!0){const _e=T.xr.getDepthSensingMesh();_e!==null&&Se(_e,W,-1/0,T.sortObjects)}Se(A,W,0,T.sortObjects),g.finish(),T.sortObjects===!0&&g.sort(ye,ce),Bt=v.enabled===!1||v.isPresenting===!1||v.hasDepthSensing()===!1,Bt&&Ce.addToRenderList(g,A),this.info.render.frame++,xe===!0&&$.beginShadows();const J=p.state.shadowsArray;le.render(J,A,W),xe===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();const ee=g.opaque,Z=g.transmissive;if(p.setupLights(),W.isArrayCamera){const _e=W.cameras;if(Z.length>0)for(let Re=0,De=_e.length;Re<De;Re++){const Ie=_e[Re];Ye(ee,Z,A,Ie)}Bt&&Ce.render(A);for(let Re=0,De=_e.length;Re<De;Re++){const Ie=_e[Re];ke(g,A,Ie,Ie.viewport)}}else Z.length>0&&Ye(ee,Z,A,W),Bt&&Ce.render(A),ke(g,A,W);C!==null&&z===0&&(D.updateMultisampleRenderTarget(C),D.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(T,A,W),bt.resetDefaultState(),y=-1,w=null,k.pop(),k.length>0?(p=k[k.length-1],xe===!0&&$.setGlobalState(T.clippingPlanes,p.state.camera)):p=null,L.pop(),L.length>0?g=L[L.length-1]:g=null};function Se(A,W,J,ee){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ae.intersectsSprite(A)){ee&&Ve.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Fe);const Re=R.update(A),De=A.material;De.visible&&g.push(A,Re,De,J,Ve.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ae.intersectsObject(A))){const Re=R.update(A),De=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ve.copy(A.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Ve.copy(Re.boundingSphere.center)),Ve.applyMatrix4(A.matrixWorld).applyMatrix4(Fe)),Array.isArray(De)){const Ie=Re.groups;for(let at=0,nt=Ie.length;at<nt;at++){const qe=Ie[at],St=De[qe.materialIndex];St&&St.visible&&g.push(A,Re,St,J,Ve.z,qe)}}else De.visible&&g.push(A,Re,De,J,Ve.z,null)}}const _e=A.children;for(let Re=0,De=_e.length;Re<De;Re++)Se(_e[Re],W,J,ee)}function ke(A,W,J,ee){const Z=A.opaque,_e=A.transmissive,Re=A.transparent;p.setupLightsView(J),xe===!0&&$.setGlobalState(T.clippingPlanes,J),ee&&Ne.viewport(N.copy(ee)),Z.length>0&&Je(Z,W,J),_e.length>0&&Je(_e,W,J),Re.length>0&&Je(Re,W,J),Ne.buffers.depth.setTest(!0),Ne.buffers.depth.setMask(!0),Ne.buffers.color.setMask(!0),Ne.setPolygonOffset(!1)}function Ye(A,W,J,ee){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ee.id]===void 0&&(p.state.transmissionRenderTarget[ee.id]=new Mr(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?Vs:Ti,minFilter:fr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace}));const _e=p.state.transmissionRenderTarget[ee.id],Re=ee.viewport||N;_e.setSize(Re.z*T.transmissionResolutionScale,Re.w*T.transmissionResolutionScale);const De=T.getRenderTarget();T.setRenderTarget(_e),T.getClearColor(ie),ne=T.getClearAlpha(),ne<1&&T.setClearColor(16777215,.5),T.clear(),Bt&&Ce.render(J);const Ie=T.toneMapping;T.toneMapping=Wi;const at=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),p.setupLightsView(ee),xe===!0&&$.setGlobalState(T.clippingPlanes,ee),Je(A,J,ee),D.updateMultisampleRenderTarget(_e),D.updateRenderTargetMipmap(_e),ot.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let qe=0,St=W.length;qe<St;qe++){const kt=W[qe],Kt=kt.object,Wt=kt.geometry,Et=kt.material,$e=kt.group;if(Et.side===Mn&&Kt.layers.test(ee.layers)){const cn=Et.side;Et.side=yn,Et.needsUpdate=!0,Qt(Kt,J,ee,Wt,Et,$e),Et.side=cn,Et.needsUpdate=!0,nt=!0}}nt===!0&&(D.updateMultisampleRenderTarget(_e),D.updateRenderTargetMipmap(_e))}T.setRenderTarget(De),T.setClearColor(ie,ne),at!==void 0&&(ee.viewport=at),T.toneMapping=Ie}function Je(A,W,J){const ee=W.isScene===!0?W.overrideMaterial:null;for(let Z=0,_e=A.length;Z<_e;Z++){const Re=A[Z],De=Re.object,Ie=Re.geometry,at=Re.group;let nt=Re.material;nt.allowOverride===!0&&ee!==null&&(nt=ee),De.layers.test(J.layers)&&Qt(De,W,J,Ie,nt,at)}}function Qt(A,W,J,ee,Z,_e){A.onBeforeRender(T,W,J,ee,Z,_e),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(T,W,J,ee,A,_e),Z.transparent===!0&&Z.side===Mn&&Z.forceSinglePass===!1?(Z.side=yn,Z.needsUpdate=!0,T.renderBufferDirect(J,W,ee,Z,A,_e),Z.side=Yi,Z.needsUpdate=!0,T.renderBufferDirect(J,W,ee,Z,A,_e),Z.side=Mn):T.renderBufferDirect(J,W,ee,Z,A,_e),A.onAfterRender(T,W,J,ee,Z,_e)}function rn(A,W,J){W.isScene!==!0&&(W=It);const ee=Ue.get(A),Z=p.state.lights,_e=p.state.shadowsArray,Re=Z.state.version,De=H.getParameters(A,Z.state,_e,W,J),Ie=H.getProgramCacheKey(De);let at=ee.programs;ee.environment=A.isMeshStandardMaterial?W.environment:null,ee.fog=W.fog,ee.envMap=(A.isMeshStandardMaterial?a:x).get(A.envMap||ee.environment),ee.envMapRotation=ee.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,at===void 0&&(A.addEventListener("dispose",P),at=new Map,ee.programs=at);let nt=at.get(Ie);if(nt!==void 0){if(ee.currentProgram===nt&&ee.lightsStateVersion===Re)return qt(A,De),nt}else De.uniforms=H.getUniforms(A),A.onBeforeCompile(De,T),nt=H.acquireProgram(De,Ie),at.set(Ie,nt),ee.uniforms=De.uniforms;const qe=ee.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(qe.clippingPlanes=$.uniform),qt(A,De),ee.needsLights=Xt(A),ee.lightsStateVersion=Re,ee.needsLights&&(qe.ambientLightColor.value=Z.state.ambient,qe.lightProbe.value=Z.state.probe,qe.directionalLights.value=Z.state.directional,qe.directionalLightShadows.value=Z.state.directionalShadow,qe.spotLights.value=Z.state.spot,qe.spotLightShadows.value=Z.state.spotShadow,qe.rectAreaLights.value=Z.state.rectArea,qe.ltc_1.value=Z.state.rectAreaLTC1,qe.ltc_2.value=Z.state.rectAreaLTC2,qe.pointLights.value=Z.state.point,qe.pointLightShadows.value=Z.state.pointShadow,qe.hemisphereLights.value=Z.state.hemi,qe.directionalShadowMap.value=Z.state.directionalShadowMap,qe.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,qe.spotShadowMap.value=Z.state.spotShadowMap,qe.spotLightMatrix.value=Z.state.spotLightMatrix,qe.spotLightMap.value=Z.state.spotLightMap,qe.pointShadowMap.value=Z.state.pointShadowMap,qe.pointShadowMatrix.value=Z.state.pointShadowMatrix),ee.currentProgram=nt,ee.uniformsList=null,nt}function _t(A){if(A.uniformsList===null){const W=A.currentProgram.getUniforms();A.uniformsList=Xa.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function qt(A,W){const J=Ue.get(A);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function en(A,W,J,ee,Z){W.isScene!==!0&&(W=It),D.resetTextureUnits();const _e=W.fog,Re=ee.isMeshStandardMaterial?W.environment:null,De=C===null?T.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:as,Ie=(ee.isMeshStandardMaterial?a:x).get(ee.envMap||Re),at=ee.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,nt=!!J.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),qe=!!J.morphAttributes.position,St=!!J.morphAttributes.normal,kt=!!J.morphAttributes.color;let Kt=Wi;ee.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Kt=T.toneMapping);const Wt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Et=Wt!==void 0?Wt.length:0,$e=Ue.get(ee),cn=p.state.lights;if(xe===!0&&(Le===!0||A!==w)){const xn=A===w&&ee.id===y;$.setState(ee,A,xn)}let Dt=!1;ee.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==cn.state.version||$e.outputColorSpace!==De||Z.isBatchedMesh&&$e.batching===!1||!Z.isBatchedMesh&&$e.batching===!0||Z.isBatchedMesh&&$e.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&$e.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&$e.instancing===!1||!Z.isInstancedMesh&&$e.instancing===!0||Z.isSkinnedMesh&&$e.skinning===!1||!Z.isSkinnedMesh&&$e.skinning===!0||Z.isInstancedMesh&&$e.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&$e.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&$e.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&$e.instancingMorph===!1&&Z.morphTexture!==null||$e.envMap!==Ie||ee.fog===!0&&$e.fog!==_e||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==$.numPlanes||$e.numIntersection!==$.numIntersection)||$e.vertexAlphas!==at||$e.vertexTangents!==nt||$e.morphTargets!==qe||$e.morphNormals!==St||$e.morphColors!==kt||$e.toneMapping!==Kt||$e.morphTargetsCount!==Et)&&(Dt=!0):(Dt=!0,$e.__version=ee.version);let Xn=$e.currentProgram;Dt===!0&&(Xn=rn(ee,W,Z));let Tr=!1,En=!1,ms=!1;const Vt=Xn.getUniforms(),In=$e.uniforms;if(Ne.useProgram(Xn.program)&&(Tr=!0,En=!0,ms=!0),ee.id!==y&&(y=ee.id,En=!0),Tr||w!==A){Ne.buffers.depth.getReversed()?(Ee.copy(A.projectionMatrix),rp(Ee),sp(Ee),Vt.setValue(O,"projectionMatrix",Ee)):Vt.setValue(O,"projectionMatrix",A.projectionMatrix),Vt.setValue(O,"viewMatrix",A.matrixWorldInverse);const bn=Vt.map.cameraPosition;bn!==void 0&&bn.setValue(O,j.setFromMatrixPosition(A.matrixWorld)),pt.logarithmicDepthBuffer&&Vt.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Vt.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),w!==A&&(w=A,En=!0,ms=!0)}if(Z.isSkinnedMesh){Vt.setOptional(O,Z,"bindMatrix"),Vt.setOptional(O,Z,"bindMatrixInverse");const xn=Z.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Vt.setValue(O,"boneTexture",xn.boneTexture,D))}Z.isBatchedMesh&&(Vt.setOptional(O,Z,"batchingTexture"),Vt.setValue(O,"batchingTexture",Z._matricesTexture,D),Vt.setOptional(O,Z,"batchingIdTexture"),Vt.setValue(O,"batchingIdTexture",Z._indirectTexture,D),Vt.setOptional(O,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Vt.setValue(O,"batchingColorTexture",Z._colorsTexture,D));const Un=J.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&Be.update(Z,J,Xn),(En||$e.receiveShadow!==Z.receiveShadow)&&($e.receiveShadow=Z.receiveShadow,Vt.setValue(O,"receiveShadow",Z.receiveShadow)),ee.isMeshGouraudMaterial&&ee.envMap!==null&&(In.envMap.value=Ie,In.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),ee.isMeshStandardMaterial&&ee.envMap===null&&W.environment!==null&&(In.envMapIntensity.value=W.environmentIntensity),En&&(Vt.setValue(O,"toneMappingExposure",T.toneMappingExposure),$e.needsLights&&Lt(In,ms),_e&&ee.fog===!0&&X.refreshFogUniforms(In,_e),X.refreshMaterialUniforms(In,ee,te,ue,p.state.transmissionRenderTarget[A.id]),Xa.upload(O,_t($e),In,D)),ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Xa.upload(O,_t($e),In,D),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Vt.setValue(O,"center",Z.center),Vt.setValue(O,"modelViewMatrix",Z.modelViewMatrix),Vt.setValue(O,"normalMatrix",Z.normalMatrix),Vt.setValue(O,"modelMatrix",Z.matrixWorld),ee.isShaderMaterial||ee.isRawShaderMaterial){const xn=ee.uniformsGroups;for(let bn=0,po=xn.length;bn<po;bn++){const Ji=xn[bn];V.update(Ji,Xn),V.bind(Ji,Xn)}}return Xn}function Lt(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function Xt(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,W,J){const ee=Ue.get(A);ee.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),Ue.get(A.texture).__webglTexture=W,Ue.get(A.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:J,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){const J=Ue.get(A);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0};const ri=O.createFramebuffer();this.setRenderTarget=function(A,W=0,J=0){C=A,U=W,z=J;let ee=!0,Z=null,_e=!1,Re=!1;if(A){const Ie=Ue.get(A);if(Ie.__useDefaultFramebuffer!==void 0)Ne.bindFramebuffer(O.FRAMEBUFFER,null),ee=!1;else if(Ie.__webglFramebuffer===void 0)D.setupRenderTarget(A);else if(Ie.__hasExternalTextures)D.rebindTextures(A,Ue.get(A.texture).__webglTexture,Ue.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const qe=A.depthTexture;if(Ie.__boundDepthTexture!==qe){if(qe!==null&&Ue.has(qe)&&(A.width!==qe.image.width||A.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(A)}}const at=A.texture;(at.isData3DTexture||at.isDataArrayTexture||at.isCompressedArrayTexture)&&(Re=!0);const nt=Ue.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(nt[W])?Z=nt[W][J]:Z=nt[W],_e=!0):A.samples>0&&D.useMultisampledRTT(A)===!1?Z=Ue.get(A).__webglMultisampledFramebuffer:Array.isArray(nt)?Z=nt[J]:Z=nt,N.copy(A.viewport),q.copy(A.scissor),Y=A.scissorTest}else N.copy(ge).multiplyScalar(te).floor(),q.copy(Oe).multiplyScalar(te).floor(),Y=Ct;if(J!==0&&(Z=ri),Ne.bindFramebuffer(O.FRAMEBUFFER,Z)&&ee&&Ne.drawBuffers(A,Z),Ne.viewport(N),Ne.scissor(q),Ne.setScissorTest(Y),_e){const Ie=Ue.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+W,Ie.__webglTexture,J)}else if(Re){const Ie=Ue.get(A.texture),at=W;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ie.__webglTexture,J,at)}else if(A!==null&&J!==0){const Ie=Ue.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ie.__webglTexture,J)}y=-1},this.readRenderTargetPixels=function(A,W,J,ee,Z,_e,Re){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(De=De[Re]),De){Ne.bindFramebuffer(O.FRAMEBUFFER,De);try{const Ie=A.texture,at=Ie.format,nt=Ie.type;if(!pt.textureFormatReadable(at)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!pt.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-ee&&J>=0&&J<=A.height-Z&&O.readPixels(W,J,ee,Z,Ke.convert(at),Ke.convert(nt),_e)}finally{const Ie=C!==null?Ue.get(C).__webglFramebuffer:null;Ne.bindFramebuffer(O.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(A,W,J,ee,Z,_e,Re){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Re!==void 0&&(De=De[Re]),De)if(W>=0&&W<=A.width-ee&&J>=0&&J<=A.height-Z){Ne.bindFramebuffer(O.FRAMEBUFFER,De);const Ie=A.texture,at=Ie.format,nt=Ie.type;if(!pt.textureFormatReadable(at))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!pt.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,qe),O.bufferData(O.PIXEL_PACK_BUFFER,_e.byteLength,O.STREAM_READ),O.readPixels(W,J,ee,Z,Ke.convert(at),Ke.convert(nt),0);const St=C!==null?Ue.get(C).__webglFramebuffer:null;Ne.bindFramebuffer(O.FRAMEBUFFER,St);const kt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await ip(O,kt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,qe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,_e),O.deleteBuffer(qe),O.deleteSync(kt),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,J=0){const ee=Math.pow(2,-J),Z=Math.floor(A.image.width*ee),_e=Math.floor(A.image.height*ee),Re=W!==null?W.x:0,De=W!==null?W.y:0;D.setTexture2D(A,0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,Re,De,Z,_e),Ne.unbindTexture()};const Er=O.createFramebuffer(),ji=O.createFramebuffer();this.copyTextureToTexture=function(A,W,J=null,ee=null,Z=0,_e=null){_e===null&&(Z!==0?(Ga("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),_e=Z,Z=0):_e=0);let Re,De,Ie,at,nt,qe,St,kt,Kt;const Wt=A.isCompressedTexture?A.mipmaps[_e]:A.image;if(J!==null)Re=J.max.x-J.min.x,De=J.max.y-J.min.y,Ie=J.isBox3?J.max.z-J.min.z:1,at=J.min.x,nt=J.min.y,qe=J.isBox3?J.min.z:0;else{const Un=Math.pow(2,-Z);Re=Math.floor(Wt.width*Un),De=Math.floor(Wt.height*Un),A.isDataArrayTexture?Ie=Wt.depth:A.isData3DTexture?Ie=Math.floor(Wt.depth*Un):Ie=1,at=0,nt=0,qe=0}ee!==null?(St=ee.x,kt=ee.y,Kt=ee.z):(St=0,kt=0,Kt=0);const Et=Ke.convert(W.format),$e=Ke.convert(W.type);let cn;W.isData3DTexture?(D.setTexture3D(W,0),cn=O.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(D.setTexture2DArray(W,0),cn=O.TEXTURE_2D_ARRAY):(D.setTexture2D(W,0),cn=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,W.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,W.unpackAlignment);const Dt=O.getParameter(O.UNPACK_ROW_LENGTH),Xn=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Tr=O.getParameter(O.UNPACK_SKIP_PIXELS),En=O.getParameter(O.UNPACK_SKIP_ROWS),ms=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,Wt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Wt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,at),O.pixelStorei(O.UNPACK_SKIP_ROWS,nt),O.pixelStorei(O.UNPACK_SKIP_IMAGES,qe);const Vt=A.isDataArrayTexture||A.isData3DTexture,In=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){const Un=Ue.get(A),xn=Ue.get(W),bn=Ue.get(Un.__renderTarget),po=Ue.get(xn.__renderTarget);Ne.bindFramebuffer(O.READ_FRAMEBUFFER,bn.__webglFramebuffer),Ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,po.__webglFramebuffer);for(let Ji=0;Ji<Ie;Ji++)Vt&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.get(A).__webglTexture,Z,qe+Ji),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ue.get(W).__webglTexture,_e,Kt+Ji)),O.blitFramebuffer(at,nt,Re,De,St,kt,Re,De,O.DEPTH_BUFFER_BIT,O.NEAREST);Ne.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Ue.has(A)){const Un=Ue.get(A),xn=Ue.get(W);Ne.bindFramebuffer(O.READ_FRAMEBUFFER,Er),Ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,ji);for(let bn=0;bn<Ie;bn++)Vt?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Un.__webglTexture,Z,qe+bn):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Un.__webglTexture,Z),In?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xn.__webglTexture,_e,Kt+bn):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xn.__webglTexture,_e),Z!==0?O.blitFramebuffer(at,nt,Re,De,St,kt,Re,De,O.COLOR_BUFFER_BIT,O.NEAREST):In?O.copyTexSubImage3D(cn,_e,St,kt,Kt+bn,at,nt,Re,De):O.copyTexSubImage2D(cn,_e,St,kt,at,nt,Re,De);Ne.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ne.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else In?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(cn,_e,St,kt,Kt,Re,De,Ie,Et,$e,Wt.data):W.isCompressedArrayTexture?O.compressedTexSubImage3D(cn,_e,St,kt,Kt,Re,De,Ie,Et,Wt.data):O.texSubImage3D(cn,_e,St,kt,Kt,Re,De,Ie,Et,$e,Wt):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,_e,St,kt,Re,De,Et,$e,Wt.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,_e,St,kt,Wt.width,Wt.height,Et,Wt.data):O.texSubImage2D(O.TEXTURE_2D,_e,St,kt,Re,De,Et,$e,Wt);O.pixelStorei(O.UNPACK_ROW_LENGTH,Dt),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Xn),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Tr),O.pixelStorei(O.UNPACK_SKIP_ROWS,En),O.pixelStorei(O.UNPACK_SKIP_IMAGES,ms),_e===0&&W.generateMipmaps&&O.generateMipmap(cn),Ne.unbindTexture()},this.copyTextureToTexture3D=function(A,W,J=null,ee=null,Z=0){return Ga('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,W,J,ee,Z)},this.initRenderTarget=function(A){Ue.get(A).__webglFramebuffer===void 0&&D.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?D.setTextureCube(A,0):A.isData3DTexture?D.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?D.setTexture2DArray(A,0):D.setTexture2D(A,0),Ne.unbindTexture()},this.resetState=function(){U=0,z=0,C=null,Ne.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}function cu(n){let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function We(n,e){const t=document.createElement("canvas");t.width=n,t.height=e;const i=t.getContext("2d");return[t,i]}function Qe(n,e,t,i,r=.08){for(let s=0;s<16;s++){const o=i()*e,l=i()*t,c=24+i()*(Math.min(e,t)*.28),d=n.createRadialGradient(o,l,2,o,l,c),u=i()>.45;d.addColorStop(0,u?`rgba(255, 244, 224, ${r*.85})`:`rgba(46, 32, 20, ${r*.7})`),d.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=d,n.fillRect(0,0,e,t)}for(let s=0;s<Math.floor(e*t/140);s++){const o=i()*e,l=i()*t,c=1+i()*1.8;n.fillStyle=i()>.5?`rgba(255,250,240,${r*.5})`:`rgba(42,28,16,${r*.48})`,n.fillRect(o,l,c,c)}}function et(n,e=1,t=1,i=!1){const r=new Oi(n);return r.colorSpace=Zt,r.wrapS=i?Qn:Ds,r.wrapT=i?Qn:Ds,r.repeat.set(e,t),r.anisotropy=4,r.needsUpdate=!0,r}function Wr(n,e,t,i,r,s){const o=Math.floor(t*.68);n.fillStyle=i,n.fillRect(0,o,e,t-o);const l=16;for(let c=0;c<e;c+=l)n.fillStyle=r,n.fillRect(c,o,2,t-o),n.fillStyle="rgba(255, 250, 240, 0.25)",n.fillRect(c+2,o,2,t-o);n.fillStyle=s,n.fillRect(0,o-8,e,10),n.fillStyle="rgba(54, 34, 18, 0.42)",n.fillRect(0,o+2,e,3),n.fillRect(0,o-9,e,2),n.fillStyle="#6B4C30",n.fillRect(0,t-22,e,22),n.fillStyle="rgba(42, 26, 14, 0.48)",n.fillRect(0,t-23,e,2)}function k_(){const n=cu(4219),e=(()=>{const[x,a]=We(256,256);a.fillStyle="#8E3B2E",a.fillRect(0,0,256,256);const M=8,b=256/M;for(let R=0;R<M;R++){const H=(n()-.5)*18;a.fillStyle=`rgb(${142+H}, ${59+H*.45}, ${46+H*.35})`,a.fillRect(R*b,0,b-1,256),a.strokeStyle="rgba(54, 18, 12, 0.24)",a.lineWidth=1.1;for(let X=0;X<6;X++){const K=R*b+3+n()*(b-6);a.beginPath(),a.moveTo(K,0),a.bezierCurveTo(K+(n()-.5)*4,85,K+(n()-.5)*4,170,K,256),a.stroke()}a.fillStyle="rgba(42, 16, 12, 0.55)",a.fillRect(R*b+b-2,0,2,256)}return Qe(a,256,256,n,.08),et(x,2,1)})(),t=(()=>{const[x,a]=We(256,256);a.fillStyle="#C9BCA6",a.fillRect(0,0,256,256);for(let M=0;M<28;M++){const b=n()*256,R=n()*256,H=16+n()*48,X=a.createRadialGradient(b,R,2,b,R,H);X.addColorStop(0,n()>.4?"rgba(112, 96, 76, 0.24)":"rgba(222, 210, 188, 0.26)"),X.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=X,a.fillRect(0,0,256,256)}a.strokeStyle="rgba(84, 68, 52, 0.36)",a.lineWidth=1.1;for(let M=0;M<6;M++){let b=n()*256,R=n()*200;a.beginPath(),a.moveTo(b,R);for(let H=0;H<5;H++)b+=(n()-.5)*22,R+=8+n()*16,a.lineTo(b,R);a.stroke()}return a.fillStyle="#735C44",a.fillRect(0,236,256,20),Qe(a,256,256,n,.11),et(x,2,1)})(),i=(()=>{const[x,a]=We(256,256),M=a.createLinearGradient(0,0,0,256);return M.addColorStop(0,"#F0E4CE"),M.addColorStop(1,"#E2D2B4"),a.fillStyle=M,a.fillRect(0,0,256,256),a.fillStyle="#7D5C3C",a.fillRect(0,230,256,26),a.fillStyle="rgba(46, 30, 16, 0.4)",a.fillRect(0,229,256,2),Qe(a,256,256,n,.08),et(x,2,1)})(),r=(()=>{const[x,a]=We(512,512);a.fillStyle="#8F7B64",a.fillRect(0,0,512,512);const M=10,b=512/M;for(let R=0;R<M;R++){const H=R*b,X=(n()-.5)*18;a.fillStyle=`rgb(${142+X}, ${122+X*.8}, ${98+X*.6})`,a.fillRect(0,H,512,b-1),a.fillStyle="rgba(54, 42, 30, 0.5)",a.fillRect(0,H+b-2,512,2)}for(let R=0;R<36;R++){const H=n()*512,X=n()*512,K=18+n()*52,he=a.createRadialGradient(H,X,2,H,X,K);he.addColorStop(0,"rgba(196, 186, 168, 0.24)"),he.addColorStop(1,"rgba(0,0,0,0)"),a.fillStyle=he,a.fillRect(0,0,512,512)}return Qe(a,512,512,n,.1),et(x,2,2)})(),s=(()=>{const[x,a]=We(256,128);a.fillStyle="#7C8E6E",a.fillRect(0,0,256,128);for(let M=0;M<3;M++){const b=10+M*82;a.fillStyle="#6B7D5E",a.fillRect(b,14,72,98),a.strokeStyle="#DFC89E",a.lineWidth=3,a.strokeRect(b+4,18,64,90),a.fillStyle="#D4A14E",a.beginPath(),a.moveTo(b+36,52),a.lineTo(b+44,63),a.lineTo(b+36,74),a.lineTo(b+28,63),a.closePath(),a.fill(),a.fillStyle="#523620",a.beginPath(),a.arc(b+60,62,4,0,Math.PI*2),a.fill()}return Qe(a,256,128,n,.08),et(x,1,1,!0)})(),o=(()=>{const[x,a]=We(256,128);a.fillStyle="#5B3E26",a.fillRect(0,0,256,128);const M=["#A44638","#4E6B7B","#C99B4E","#6B8254","#8B5A42","#D4B67A","#5E4B6B"];for(let b=0;b<2;b++){const R=b===0?58:118;a.fillStyle="#7A5434",a.fillRect(6,R,244,8);let H=12;for(;H<236;){const X=10+Math.floor(n()*11),K=32+Math.floor(n()*16);a.fillStyle=M[Math.floor(n()*M.length)],a.fillRect(H,R-K,X-1,K),a.strokeStyle="rgba(34, 22, 12, 0.5)",a.strokeRect(H,R-K,X-1,K),H+=X+1}}return Qe(a,256,128,n,.07),et(x,1,1,!0)})(),l=(()=>{const[x,a]=We(256,256);a.fillStyle="#F0E5CE",a.fillRect(0,0,256,256);const M=32;for(let b=0;b<256;b+=M){a.fillStyle="rgba(132, 149, 108, 0.26)",a.fillRect(b+4,0,12,176),a.fillStyle="rgba(196, 152, 86, 0.24)",a.fillRect(b+19,0,4,176);for(let R=18;R<168;R+=36)a.strokeStyle="rgba(92, 110, 68, 0.58)",a.lineWidth=1.4,a.beginPath(),a.moveTo(b+26,R+12),a.quadraticCurveTo(b+29,R,b+26,R-10),a.stroke(),a.fillStyle="rgba(104, 124, 74, 0.62)",a.beginPath(),a.ellipse(b+23,R+2,3.2,1.8,-.5,0,Math.PI*2),a.ellipse(b+29,R-3,3.2,1.8,.5,0,Math.PI*2),a.fill(),a.fillStyle="rgba(162, 68, 52, 0.72)",a.beginPath(),a.arc(b+26,R-10,2.2,0,Math.PI*2),a.fill()}return Wr(a,256,256,"#D5D4BC","rgba(84, 88, 66, 0.34)","#B6A888"),Qe(a,256,256,n,.07),et(x,2,1)})(),c=(()=>{const[x,a]=We(256,256);a.fillStyle="#EFE4CF",a.fillRect(0,0,256,256),a.strokeStyle="rgba(108, 132, 148, 0.22)",a.lineWidth=1.4;for(let R=-256;R<512;R+=42)a.beginPath(),a.moveTo(R,0),a.lineTo(R+176,176),a.moveTo(R+176,0),a.lineTo(R,176),a.stroke();const M=6,b=4;for(let R=0;R<b;R++)for(let H=0;H<M;H++){const X=(H+R%2*.5)*(256/M),K=20+R*40;a.fillStyle="rgba(112, 130, 84, 0.65)",a.beginPath(),a.ellipse(X-6,K+4,5,2.5,-.5,0,Math.PI*2),a.ellipse(X+6,K+4,5,2.5,.5,0,Math.PI*2),a.fill();const he=(R+H)%2===0?"rgba(98, 126, 148, 0.78)":"rgba(176, 98, 82, 0.72)";a.fillStyle=he;for(let $=0;$<5;$++){const le=$/5*Math.PI*2;a.beginPath(),a.arc(X+Math.cos(le)*4.2,K+Math.sin(le)*4.2,2.8,0,Math.PI*2),a.fill()}a.fillStyle="#D8A852",a.beginPath(),a.arc(X,K,2.4,0,Math.PI*2),a.fill()}return Wr(a,256,256,"#DECBA9","rgba(102, 78, 48, 0.34)","#A8865A"),Qe(a,256,256,n,.07),et(x,2,1)})(),d=(()=>{const[x,a]=We(256,256);a.fillStyle="#B89266",a.fillRect(0,0,256,256);const M=8,b=256/M;for(let R=0;R<M;R++){const H=(n()-.5)*22;a.fillStyle=`rgb(${182+H}, ${144+H*.8}, ${100+H*.6})`,a.fillRect(R*b,0,b-1,256),a.strokeStyle="rgba(72, 46, 22, 0.25)",a.lineWidth=1.1;for(let X=0;X<6;X++){const K=R*b+4+n()*(b-8);a.beginPath(),a.moveTo(K,0),a.quadraticCurveTo(K+(n()-.5)*5,128,K,256),a.stroke()}n()>.5&&(a.fillStyle="rgba(74, 46, 22, 0.38)",a.beginPath(),a.ellipse(R*b+b*.5,40+n()*170,3.5,6,0,0,Math.PI*2),a.fill()),a.fillStyle="rgba(54, 34, 16, 0.52)",a.fillRect(R*b+b-2,0,2,256)}return a.fillStyle="#624328",a.fillRect(0,232,256,24),Qe(a,256,256,n,.08),et(x,2,1)})(),u=(()=>{const[x,a]=We(256,256);a.fillStyle="#ECDDC2",a.fillRect(0,0,256,256);for(let M=16;M<170;M+=32)for(let b=16;b<256;b+=32)a.strokeStyle="rgba(154, 114, 62, 0.38)",a.lineWidth=1.4,a.beginPath(),a.moveTo(b,M-10),a.lineTo(b+10,M),a.lineTo(b,M+10),a.lineTo(b-10,M),a.closePath(),a.stroke(),a.fillStyle="rgba(148, 72, 54, 0.45)",a.beginPath(),a.arc(b,M,2.5,0,Math.PI*2),a.fill();return Wr(a,256,256,"#D9C5A2","rgba(92, 68, 42, 0.34)","#9A784E"),Qe(a,256,256,n,.07),et(x,2,1)})(),h=(()=>{const[x,a]=We(512,512);a.fillStyle="#B48A5E",a.fillRect(0,0,512,512);const M=10,b=512/M;for(let R=0;R<M;R++){const H=R*b,X=(n()-.5)*20;a.fillStyle=`rgb(${178+X}, ${136+X*.8}, ${92+X*.6})`,a.fillRect(0,H,512,b-1);const K=60+n()*390;a.fillStyle="rgba(62, 38, 18, 0.48)",a.fillRect(K,H,2,b),a.strokeStyle="rgba(84, 54, 28, 0.2)",a.lineWidth=1.2;for(let he=0;he<5;he++){const $=H+6+n()*(b-12);a.beginPath(),a.moveTo(0,$),a.quadraticCurveTo(256,$+(n()-.5)*6,512,$),a.stroke()}n()>.55&&(a.fillStyle="rgba(82, 50, 24, 0.36)",a.beginPath(),a.ellipse(40+n()*430,H+b*.5,6,3,0,0,Math.PI*2),a.fill()),a.fillStyle="rgba(58, 36, 18, 0.5)",a.fillRect(0,H+b-2,512,2)}return Qe(a,512,512,n,.08),et(x,3,2)})();function f(x){return(x+34)/68*1024}function m(x){return(x+29)/58*1024}function _(x){const[a,M]=We(1024,1024),b=cu(x?9921:7713);M.fillStyle=x?"#E4ECF0":"#6E804B",M.fillRect(0,0,1024,1024);for(let H=0;H<120;H++){const X=b()*1024,K=b()*1024,he=45+b()*135,$=M.createRadialGradient(X,K,4,X,K,he);if(x){const le=["rgba(202, 216, 228, 0.24)","rgba(252, 253, 255, 0.36)","rgba(182, 198, 212, 0.18)"];$.addColorStop(0,le[Math.floor(b()*le.length)])}else{const le=["rgba(134, 150, 82, 0.26)","rgba(84, 102, 54, 0.28)","rgba(166, 150, 88, 0.22)","rgba(104, 124, 68, 0.22)"];$.addColorStop(0,le[Math.floor(b()*le.length)])}$.addColorStop(1,"rgba(0,0,0,0)"),M.fillStyle=$,M.fillRect(0,0,1024,1024)}function R(H,X,K,he,$=.92){M.save(),M.translate(f(H),m(X)),M.scale(1,he/K*(68/58));const le=K/68*1024,Ce=M.createRadialGradient(0,0,le*.38,0,0,le);x?(Ce.addColorStop(0,`rgba(206, 212, 214, ${$})`),Ce.addColorStop(.72,`rgba(216, 222, 226, ${$*.72})`),Ce.addColorStop(1,"rgba(216, 222, 226, 0)")):(Ce.addColorStop(0,`rgba(192, 170, 138, ${$})`),Ce.addColorStop(.7,`rgba(182, 160, 128, ${$*.74})`),Ce.addColorStop(1,"rgba(182, 160, 128, 0)")),M.fillStyle=Ce,M.beginPath(),M.arc(0,0,le,0,Math.PI*2),M.fill(),M.restore()}R(.4,5.1,8.8,3.6,.95),R(.3,9.8,3.2,4.4,.85),R(-8.6,1,3.2,6.2,.92),R(-6.2,4.8,3.8,2.8,.85);for(let H=0;H<650;H++){const X=-10.5+b()*20.5,K=-2.5+b()*12;if(!(K>2.4&&K<8.4&&X>-8.5&&X<8.2||X>-10.8&&X<-6.4&&K>-3.5&&K<6.5))continue;const $=f(X),le=m(K),Ce=1+b()*2.2;M.fillStyle=x?b()>.5?"rgba(156, 164, 170, 0.42)":"rgba(245, 250, 254, 0.55)":b()>.5?"rgba(136, 114, 86, 0.45)":"rgba(222, 206, 178, 0.48)",M.beginPath(),M.ellipse($,le,Ce,Ce*.72,b()*Math.PI,0,Math.PI*2),M.fill()}for(let H=0;H<720;H++){const X=b()*1024,K=b()*1024;if(x)M.strokeStyle="rgba(148, 146, 138, 0.28)",M.lineWidth=1,M.beginPath(),M.moveTo(X,K),M.lineTo(X+(b()-.5)*4,K-3-b()*4),M.stroke();else if(M.strokeStyle=b()>.45?"rgba(66, 82, 40, 0.42)":"rgba(148, 164, 90, 0.42)",M.lineWidth=1.3,M.beginPath(),M.moveTo(X,K),M.lineTo(X+(b()-.5)*5,K-4-b()*6),M.stroke(),b()>.9){const he=["#F6E6A2","#FAF6EC","#9AB4D2","#E29E84"][Math.floor(b()*4)];M.fillStyle=he,M.beginPath(),M.arc(X,K-5,1.8,0,Math.PI*2),M.fill()}}return Qe(M,1024,1024,b,x?.05:.07),et(a,1,1,!0)}const S=_(!1),g=_(!0),p=(()=>{const[x,a]=We(256,128);a.fillStyle="#534F47",a.fillRect(0,0,256,128);for(let M=0;M<3;M++){let b=M%2*-18;for(;b<256;){const R=28+n()*26,H=36+(n()-.5)*6,X=M*42+3,K=110+Math.floor((n()-.5)*34);a.fillStyle=`rgb(${K}, ${K-4}, ${K-10})`,a.beginPath(),a.roundRect(b+2,X,R-4,H,6),a.fill(),a.strokeStyle="rgba(38, 34, 28, 0.55)",a.lineWidth=2,a.stroke(),b+=R}}return Qe(a,256,128,n,.07),et(x,4,1)})(),L=(()=>{const[x,a]=We(256,128),M=["#9A4436","#E5D6BC","#4C5F6B","#C79B58","#E5D6BC","#7A8258","#9A4436"],b=256/16;for(let R=0;R<16;R++)a.fillStyle=M[R%M.length],a.fillRect(R*b,0,b+1,128);for(let R=0;R<128;R+=4)a.fillStyle=R%8===0?"rgba(255,248,236,0.18)":"rgba(42,28,18,0.16)",a.fillRect(0,R,256,2);return Qe(a,256,128,n,.07),et(x,1,1)})(),k=(()=>{const[x,a]=We(256,256);a.fillStyle="#966A42",a.fillRect(0,0,256,256);for(let M=0;M<42;M++){a.strokeStyle=n()>.5?"rgba(54, 34, 16, 0.28)":"rgba(192, 148, 100, 0.22)",a.lineWidth=1.5;const b=n()*256;a.beginPath(),a.moveTo(0,b),a.quadraticCurveTo(128,b+(n()-.5)*10,256,b),a.stroke()}return Qe(a,256,256,n,.08),et(x,1,1)})(),T=(()=>{const[x,a]=We(256,256);a.fillStyle="#5F422A",a.fillRect(0,0,256,256);for(let M=0;M<36;M++){a.strokeStyle="rgba(28, 16, 8, 0.32)",a.lineWidth=1.6;const b=n()*256;a.beginPath(),a.moveTo(0,b),a.lineTo(256,b+(n()-.5)*6),a.stroke()}return Qe(a,256,256,n,.08),et(x,1,1)})(),G=(()=>{const[x,a]=We(256,256),M=8,b=256/M,R=["#A54A3A","#EFE3CE","#C98A54","#E5D3B3"];for(let H=0;H<M;H++)for(let X=0;X<M;X++)a.fillStyle=(X+H)%2===0?R[0]:R[(X+H*2)%2===0?1:3],(X*3+H)%5===0&&(a.fillStyle=R[2]),a.fillRect(X*b,H*b,b,b),a.strokeStyle="rgba(65, 36, 24, 0.28)",a.strokeRect(X*b,H*b,b,b);return Qe(a,256,256,n,.07),et(x,1,1)})(),U=(()=>{const[x,a]=We(128,128);a.fillStyle="#F5EBDA",a.fillRect(0,0,128,128),a.fillStyle="rgba(168, 66, 52, 0.65)";for(let M=0;M<128;M+=16)a.fillRect(M,0,8,128),a.fillRect(0,M,128,8);return Qe(a,128,128,n,.06),et(x,1,1)})(),z=(()=>{const[x,a]=We(128,256);a.fillStyle="#EAE4D8",a.fillRect(0,0,128,256);for(let M=0;M<48;M++){const b=n()*256,R=n()*110,H=10+n()*28;a.fillStyle=n()>.35?"rgba(54, 48, 42, 0.72)":"rgba(130, 114, 92, 0.45)",a.fillRect(R,b,H,2+n()*3)}return Qe(a,128,256,n,.06),et(x,1,2)})(),C=(()=>{const[x,a]=We(256,256);a.fillStyle="#6A7D43",a.fillRect(0,0,256,256);const M=["#7E934E","#B4A54E","#566835","#93A259","#C8AC54"];for(let b=0;b<240;b++)a.fillStyle=M[Math.floor(n()*M.length)],a.beginPath(),a.ellipse(n()*256,n()*256,6+n()*10,4+n()*7,n()*Math.PI,0,Math.PI*2),a.fill();return Qe(a,256,256,n,.08),et(x,1,1)})(),y=(()=>{const[x,a]=We(256,256);a.fillStyle="#CFD9DD",a.fillRect(0,0,256,256);const M=["#EBF2F6","#B7C6CE","#94A39B","#DCE6EB"];for(let b=0;b<200;b++)a.fillStyle=M[Math.floor(n()*M.length)],a.beginPath(),a.ellipse(n()*256,n()*256,7+n()*10,5+n()*7,n()*Math.PI,0,Math.PI*2),a.fill();return Qe(a,256,256,n,.06),et(x,1,1)})(),w=(()=>{const[x,a]=We(256,256);a.fillStyle="#364A34",a.fillRect(0,0,256,256);const M=["#2B3D2A","#445C3E","#4F6946","#253524"];for(let b=0;b<240;b++)a.fillStyle=M[Math.floor(n()*M.length)],a.beginPath(),a.ellipse(n()*256,n()*256,5+n()*9,3+n()*5,n()*Math.PI,0,Math.PI*2),a.fill();return Qe(a,256,256,n,.07),et(x,1,1)})(),N=(()=>{const[x,a]=We(256,256);a.fillStyle="#4B5E52",a.fillRect(0,0,256,256);const M=["#DCE6EC","#EFF5F8","#3B4F42","#BACAD2"];for(let b=0;b<240;b++)a.fillStyle=M[Math.floor(n()*M.length)],a.beginPath(),a.ellipse(n()*256,n()*256,6+n()*10,4+n()*6,n()*Math.PI,0,Math.PI*2),a.fill();return Qe(a,256,256,n,.06),et(x,1,1)})(),q=(()=>{const[x,a]=We(128,128);return a.fillStyle="#333438",a.fillRect(0,0,128,128),Qe(a,128,128,n,.12),et(x,1,1)})(),Y=(()=>{const[x,a]=We(256,256);a.fillStyle="#4B3E35",a.fillRect(0,0,256,256);for(let M=0;M<8;M++){const b=M*32;for(let R=0;R<8;R++){const H=R*32+M%2*16-16,X=(n()-.5)*18;a.fillStyle=`rgb(${78+X}, ${64+X*.8}, ${55+X*.7})`,a.fillRect(H,b,30,30),a.strokeStyle="rgba(26, 20, 16, 0.52)",a.strokeRect(H,b,30,30)}}return Qe(a,256,256,n,.08),et(x,2,2)})(),ie=(()=>{const[x,a]=We(256,256);return a.fillStyle="#E6EEF2",a.fillRect(0,0,256,256),Qe(a,256,256,n,.06),et(x,1,1)})(),ne=(()=>{const[x,a]=We(128,128);return a.fillStyle="#B89468",a.fillRect(0,0,128,128),a.fillStyle="#9C7A52",a.fillRect(0,58,128,12),a.strokeStyle="rgba(66, 46, 24, 0.48)",a.lineWidth=3,a.strokeRect(2,2,124,124),Qe(a,128,128,n,.1),et(x,1,1)})(),Q=(()=>{const[x,a]=We(128,96);return a.fillStyle="#D9E4E8",a.fillRect(0,0,128,54),a.fillStyle="#849A5C",a.fillRect(0,54,128,42),a.fillStyle="#963C2E",a.fillRect(46,42,34,24),a.fillStyle="#4A3C32",a.beginPath(),a.moveTo(40,44),a.lineTo(63,26),a.lineTo(86,44),a.fill(),a.fillStyle="#F2E8D5",a.fillRect(58,50,8,8),Qe(a,128,96,n,.08),et(x,1,1,!0)})(),ue=(()=>{const[x,a]=We(128,128),M=a.createRadialGradient(64,64,6,64,64,58);M.addColorStop(0,"rgba(28, 18, 10, 0.52)"),M.addColorStop(.6,"rgba(28, 18, 10, 0.24)"),M.addColorStop(1,"rgba(28, 18, 10, 0)"),a.fillStyle=M,a.fillRect(0,0,128,128);const b=new Oi(x);return b.colorSpace=Zt,b})(),te=(()=>{const[x,a]=We(256,256);a.fillStyle="#8FA07F",a.fillRect(0,0,256,256),a.strokeStyle="#53432E",a.lineWidth=6,a.strokeRect(18,18,220,220),a.fillStyle="#D5B57B",a.fillRect(28,28,200,200),a.strokeStyle="#6E7F5E",a.lineWidth=4,a.strokeRect(36,36,184,184),a.strokeStyle="#4B3624",a.lineWidth=2.5,a.beginPath(),a.moveTo(128,198),a.quadraticCurveTo(116,140,128,72),a.stroke(),a.fillStyle="#5E784B";for(const[M,b,R]of[[104,154,-.6],[152,154,.6],[96,118,-.5],[160,118,.5]])a.save(),a.translate(M,b),a.rotate(R),a.beginPath(),a.ellipse(0,0,20,9,0,0,Math.PI*2),a.fill(),a.stroke(),a.restore();a.fillStyle="#B8543A";for(let M=0;M<6;M++){const b=M/6*Math.PI*2;a.beginPath(),a.arc(128+Math.cos(b)*16,86+Math.sin(b)*16,12,0,Math.PI*2),a.fill(),a.stroke()}return a.fillStyle="#E5B85B",a.beginPath(),a.arc(128,86,11,0,Math.PI*2),a.fill(),a.stroke(),a.fillStyle="#38312B",a.fillRect(4,52,30,10),a.fillRect(4,192,30,10),Qe(a,256,256,n,.1),et(x,1,1,!0)})(),ye=(()=>{const[x,a]=We(256,256);a.fillStyle="#B6844E",a.fillRect(0,0,256,256);for(let M=0;M<5;M++){const b=M*51;a.fillStyle=M%2===0?"rgba(138, 92, 46, 0.25)":"rgba(232, 188, 130, 0.18)",a.fillRect(0,b,256,51),a.strokeStyle="rgba(54, 34, 18, 0.55)",a.lineWidth=2,a.beginPath(),a.moveTo(0,b),a.lineTo(256,b),a.stroke();for(let R=0;R<6;R++){a.strokeStyle="rgba(66, 42, 20, 0.22)",a.lineWidth=1.2,a.beginPath();const H=b+8+R*7;a.moveTo(0,H),a.bezierCurveTo(85,H+(n()-.5)*8,170,H+(n()-.5)*8,256,H),a.stroke()}}for(const[M,b,R]of[[68,84,24],[185,166,18],[142,58,14]])a.strokeStyle="rgba(58, 36, 18, 0.34)",a.lineWidth=3,a.beginPath(),a.arc(M,b,R,0,Math.PI*2),a.stroke();for(let M=0;M<18;M++){a.strokeStyle="rgba(48, 28, 14, 0.38)",a.lineWidth=1.2;const b=20+n()*210,R=15+n()*220;a.beginPath(),a.moveTo(b,R),a.lineTo(b+(n()-.5)*28,R+(n()-.5)*14),a.stroke()}return Qe(a,256,256,n,.11),et(x,1,1)})(),ce=(()=>{const[x,a]=We(256,256);a.fillStyle="#332E2A",a.fillRect(0,0,256,256),a.strokeStyle="#534B44",a.lineWidth=5,a.strokeRect(14,14,228,228),a.strokeStyle="#201C19",a.lineWidth=3,a.strokeRect(22,22,212,212);for(let M=0;M<420;M++)a.fillStyle=n()>.5?"rgba(110, 96, 84, 0.16)":"rgba(16, 12, 10, 0.28)",a.fillRect(n()*256,n()*256,2+n()*4,2+n()*4);return a.strokeStyle="rgba(118, 106, 94, 0.42)",a.lineWidth=2.5,a.beginPath(),a.ellipse(128,128,56,36,0,0,Math.PI*2),a.stroke(),Qe(a,256,256,n,.08),et(x,1,1,!0)})(),ge=(()=>{const[x,a]=We(256,160);a.fillStyle="#5B3A24",a.fillRect(0,0,256,160),a.strokeStyle="#2D1A0E",a.lineWidth=6,a.strokeRect(4,4,248,152),a.fillStyle="#D8C59E",a.fillRect(18,20,118,92),a.strokeStyle="rgba(92, 68, 42, 0.45)",a.lineWidth=2;for(let b=22;b<136;b+=6)a.beginPath(),a.moveTo(b,20),a.lineTo(b,112),a.stroke();for(let b=24;b<112;b+=6)a.beginPath(),a.moveTo(18,b),a.lineTo(136,b),a.stroke();const M=a.createLinearGradient(148,22,238,96);M.addColorStop(0,"#FFE394"),M.addColorStop(1,"#F2A83B"),a.fillStyle=M,a.fillRect(148,24,90,56),a.strokeStyle="#382212",a.lineWidth=3,a.strokeRect(148,24,90,56),a.strokeStyle="#4E2E14",a.lineWidth=1.5;for(let b=156;b<=230;b+=8)a.beginPath(),a.moveTo(b,48),a.lineTo(b,58),a.stroke();a.strokeStyle="#B83024",a.lineWidth=2.5,a.beginPath(),a.moveTo(192,26),a.lineTo(192,78),a.stroke();for(const b of[46,108,170,218])a.fillStyle="#C99A49",a.beginPath(),a.arc(b,134,11,0,Math.PI*2),a.fill(),a.strokeStyle="#3A2412",a.lineWidth=2,a.stroke();return Qe(a,256,160,n,.06),et(x,1,1,!0)})(),Oe=(()=>{const[x,a]=We(256,160);a.fillStyle="#5C7485",a.fillRect(0,0,256,160),a.strokeStyle="rgba(32, 42, 50, 0.45)",a.lineWidth=2;for(const M of[40,80,120])a.beginPath(),a.moveTo(0,M),a.lineTo(256,M),a.stroke();return a.strokeStyle="#D5BC88",a.lineWidth=3,a.strokeRect(16,16,224,128),a.fillStyle="#2B2622",a.fillRect(42,0,16,135),a.fillRect(198,0,16,135),a.beginPath(),a.arc(128,48,12,0,Math.PI*2),a.fill(),Qe(a,256,160,n,.1),et(x,1,1,!0)})(),Ct=(()=>{const[x,a]=We(256,160);a.clearRect(0,0,256,160);const M=["#8F3B2E","#D5B57B","#5E7552","#4F697A","#C88D48","#E2D4B8","#8F3B2E","#5E7552"];for(let R=0;R<M.length;R++){const H=120-R*13,X=72-R*7.8;if(H<=6||X<=4)break;a.fillStyle=M[R],a.beginPath(),a.ellipse(128,80,H,X,0,0,Math.PI*2),a.fill(),a.strokeStyle="rgba(54, 34, 18, 0.42)",a.lineWidth=2,a.setLineDash([5,3]),a.stroke(),a.setLineDash([])}const b=new Oi(x);return b.colorSpace=Zt,b.needsUpdate=!0,b})(),ae=(()=>{const[x,a]=We(128,128);a.fillStyle="#9C4B3B",a.fillRect(0,0,128,128),a.strokeStyle="rgba(242, 224, 198, 0.45)",a.lineWidth=2;for(let M=8;M<128;M+=16)for(let b=0;b<128;b+=16)a.beginPath(),a.moveTo(b,M),a.lineTo(b+8,M+6),a.lineTo(b+16,M),a.stroke();return Qe(a,128,128,n,.08),et(x,2,2)})(),xe=(()=>{const[x,a]=We(128,160);a.fillStyle="#5C3D24",a.fillRect(0,0,128,160),a.fillStyle="#F2E8D2",a.fillRect(14,14,100,132),a.strokeStyle="#9B8768",a.lineWidth=2,a.strokeRect(20,20,88,120),a.strokeStyle="#4B633C",a.lineWidth=2.5,a.beginPath(),a.moveTo(64,132),a.quadraticCurveTo(56,86,66,38),a.stroke(),a.fillStyle="#658050";for(const[M,b,R]of[[50,102,-.6],[76,94,.6],[48,72,-.5],[78,66,.5]])a.save(),a.translate(M,b),a.rotate(R),a.beginPath(),a.ellipse(0,0,12,5,0,0,Math.PI*2),a.fill(),a.restore();a.fillStyle="#C4503B";for(const[M,b]of[[66,38],[54,48],[76,50],[62,58]])a.beginPath(),a.arc(M,b,6,0,Math.PI*2),a.fill();return Qe(a,128,160,n,.08),et(x,1,1,!0)})(),Le=(()=>{const[x,a]=We(256,256);a.fillStyle="#6E695E",a.fillRect(0,0,256,256);for(let M=0;M<8;M++){const b=M*32,R=M%2*20;for(let H=-1;H<7;H++){const X=H*42+R,K=110+Math.floor(n()*44);a.fillStyle=`rgb(${K}, ${K-4}, ${K-10})`,a.beginPath(),a.roundRect(X+2,b+2,38,28,6),a.fill(),a.strokeStyle="rgba(42, 36, 28, 0.55)",a.lineWidth=2,a.stroke(),n()>.65&&(a.fillStyle="rgba(92, 118, 62, 0.45)",a.beginPath(),a.arc(X+12+n()*18,b+24,6+n()*6,0,Math.PI*2),a.fill())}}return Qe(a,256,256,n,.1),et(x,2,1)})(),Ee=(()=>{const[x,a]=We(64,64),M=a.createLinearGradient(0,0,0,64);M.addColorStop(0,"rgba(30, 18, 8, 0.42)"),M.addColorStop(.5,"rgba(30, 18, 8, 0.14)"),M.addColorStop(1,"rgba(30, 18, 8, 0)"),a.fillStyle=M,a.fillRect(0,0,64,64);const b=new Oi(x);return b.colorSpace=Zt,b})(),Fe=(()=>{const[x,a]=We(128,128),M=a.createRadialGradient(64,64,2,64,64,60);M.addColorStop(0,"rgba(255, 240, 195, 0.95)"),M.addColorStop(.35,"rgba(255, 192, 92, 0.45)"),M.addColorStop(1,"rgba(255, 160, 60, 0)"),a.fillStyle=M,a.fillRect(0,0,128,128);const b=new Oi(x);return b.colorSpace=Zt,b})(),j=(()=>{const[x,a]=We(512,512),M=a.createLinearGradient(0,0,512,512);M.addColorStop(0,"#BC8954"),M.addColorStop(.5,"#A97442"),M.addColorStop(1,"#986536"),a.fillStyle=M,a.fillRect(0,0,512,512);const b=4,R=512/b;for(let H=0;H<b;H++){const X=H*R;a.fillStyle=H%2===0?"rgba(255, 224, 172, 0.14)":"rgba(62, 34, 14, 0.11)",a.fillRect(0,X,512,R),a.strokeStyle="rgba(48, 28, 14, 0.48)",a.lineWidth=2.2,a.beginPath(),a.moveTo(0,X+1);for(let K=32;K<=512;K+=32)a.lineTo(K,X+1+(n()-.5)*2.2);a.stroke(),a.strokeStyle="rgba(248, 218, 168, 0.34)",a.lineWidth=1.4,a.beginPath(),a.moveTo(0,X+4),a.lineTo(512,X+4),a.stroke()}for(let H=0;H<68;H++){const X=n()*512,K=n()>.38;a.strokeStyle=K?"rgba(54, 30, 14, 0.28)":"rgba(242, 206, 152, 0.24)",a.lineWidth=K?1.2+n()*1.4:1+n()*1.2,a.beginPath(),a.moveTo(0,X),a.bezierCurveTo(170,X+(n()-.5)*18,340,X+(n()-.5)*18,512,X+(n()-.5)*8),a.stroke()}for(let H=0;H<5;H++){const X=54+n()*404,K=44+n()*424,he=14+n()*16,$=6+n()*6;for(let le=3;le>=1;le--)a.strokeStyle=le===1?"rgba(42, 22, 10, 0.58)":"rgba(66, 38, 18, 0.32)",a.lineWidth=1.5,a.beginPath(),a.ellipse(X,K,he*(le/3),$*(le/3),(n()-.5)*.2,0,Math.PI*2),a.stroke()}return a.strokeStyle="rgba(48, 28, 14, 0.36)",a.lineWidth=6,a.strokeRect(3,3,506,506),Qe(a,512,512,n,.09),et(x,1,1)})(),Ve=(()=>{const[x,a]=We(512,512),M=a.createLinearGradient(0,0,512,512);M.addColorStop(0,"#E8DAC1"),M.addColorStop(.55,"#DECBA9"),M.addColorStop(1,"#CEB58E"),a.fillStyle=M,a.fillRect(0,0,512,512);for(let b=0;b<60;b++){const R=n()*512;a.strokeStyle=n()>.45?"rgba(138, 96, 56, 0.16)":"rgba(255, 248, 236, 0.26)",a.lineWidth=1.5+n()*2.5,a.beginPath(),a.moveTo(0,R),a.quadraticCurveTo(256,R+(n()-.5)*10,512,R),a.stroke()}return a.strokeStyle="rgba(56, 36, 20, 0.38)",a.lineWidth=5,a.strokeRect(4,4,504,504),Qe(a,512,512,n,.08),et(x,1,1)})(),It=(()=>{const[x,a]=We(256,128);a.fillStyle="#C9954E",a.fillRect(0,0,256,128),a.fillStyle="#D7A862",a.fillRect(14,14,228,100),a.strokeStyle="#3C2414",a.lineWidth=3.5,a.strokeRect(6,6,244,116),a.strokeStyle="rgba(60, 36, 20, 0.65)",a.lineWidth=2,a.strokeRect(16,16,224,96);for(const[M,b]of[[30,30],[226,30],[30,98],[226,98]])a.fillStyle="#7A4B2E",a.beginPath(),a.arc(M,b,4.5,0,Math.PI*2),a.fill(),a.fillStyle="#F2E5C9",a.beginPath(),a.arc(M,b,2,0,Math.PI*2),a.fill();return Qe(a,256,128,n,.08),et(x,1,1,!0)})(),Bt=(()=>{const[x,a]=We(256,128);a.fillStyle="#788E6D",a.fillRect(0,0,256,128),a.fillStyle="#E8DAC0",a.fillRect(16,16,224,96),a.strokeStyle="#332012",a.lineWidth=3.8,a.strokeRect(5,5,246,118),a.strokeStyle="#4B321E",a.lineWidth=2.2,a.strokeRect(16,16,224,96);for(const M of[-1,1]){const b=128+M*66;a.strokeStyle="#536D48",a.lineWidth=2.4,a.beginPath(),a.moveTo(b-M*26,68),a.quadraticCurveTo(b,48,b+M*24,66),a.stroke(),a.fillStyle="#6B885A";for(const[R,H,X]of[[-12,-6,-.5],[10,-8,.5],[0,8,.1]])a.save(),a.translate(b+R*M,64+H),a.rotate(X*M),a.beginPath(),a.ellipse(0,0,8,4,0,0,Math.PI*2),a.fill(),a.restore();a.fillStyle="#B84D38";for(let R=0;R<5;R++){const H=R/5*Math.PI*2;a.beginPath(),a.arc(b+Math.cos(H)*7,62+Math.sin(H)*7,4.5,0,Math.PI*2),a.fill()}a.fillStyle="#E6B655",a.beginPath(),a.arc(b,62,4.2,0,Math.PI*2),a.fill(),a.strokeStyle="#3B2414",a.lineWidth=1.2,a.stroke()}return Qe(a,256,128,n,.08),et(x,1,1,!0)})(),gt=(()=>{const[x,a]=We(512,512),M=6,b=5,R=512/M,H=512/b,X=["#7C9068","#C89B58","#6B828C","#DFD1B4","#94A37A","#B57B4C"];for(let K=0;K<b;K++)for(let he=0;he<M;he++){const $=he*R,le=K*H,Ce=X[(K*3+he*2+K%2)%X.length];a.fillStyle=Ce,a.fillRect($,le,R+1,H+1);const Be=a.createRadialGradient($+R*.45,le+H*.4,4,$+R*.5,le+H*.5,R*.72);Be.addColorStop(0,"rgba(255, 248, 232, 0.18)"),Be.addColorStop(1,"rgba(48, 30, 16, 0.14)"),a.fillStyle=Be,a.fillRect($,le,R,H);const Me=(K+he*2)%4;if(Me===0){a.strokeStyle="rgba(248, 238, 218, 0.28)",a.lineWidth=2;for(let Ge=$+10;Ge<$+R-6;Ge+=12)a.beginPath(),a.moveTo(Ge,le+6),a.lineTo(Ge,le+H-6),a.stroke()}else if(Me===1){a.fillStyle="rgba(252, 244, 224, 0.34)";for(let Ge=le+18;Ge<le+H-10;Ge+=22)for(let Ke=$+16;Ke<$+R-10;Ke+=22)a.beginPath(),a.arc(Ke,Ge,2.6,0,Math.PI*2),a.fill()}else Me===2&&(a.strokeStyle="rgba(54, 34, 18, 0.28)",a.lineWidth=1.6,a.beginPath(),a.moveTo($+R/2,le+18),a.lineTo($+R-18,le+H/2),a.lineTo($+R/2,le+H-18),a.lineTo($+18,le+H/2),a.closePath(),a.stroke());a.strokeStyle="rgba(52, 32, 18, 0.56)",a.lineWidth=2,a.strokeRect($,le,R,H),a.save(),a.setLineDash([5,5]),a.strokeStyle="rgba(246, 236, 212, 0.58)",a.lineWidth=1.6,a.strokeRect($+5,le+5,R-10,H-10),a.restore()}return a.strokeStyle="#566948",a.lineWidth=14,a.strokeRect(7,7,498,498),a.strokeStyle="#332012",a.lineWidth=4,a.strokeRect(2,2,508,508),Qe(a,512,512,n,.09),et(x,1,1,!0)})(),O=(()=>{const[x,a]=We(512,512),M=6,b=5,R=512/M,H=512/b,X=["#B34E39","#EDE0C8","#78916A","#D69F52","#C56A48","#E2CEAA"];for(let K=0;K<b;K++)for(let he=0;he<M;he++){const $=he*R,le=K*H,Ce=(K*2+he+(K%2===0?0:2))%X.length;a.fillStyle=X[Ce],a.fillRect($,le,R+1,H+1);const Be=a.createRadialGradient($+R*.44,le+H*.38,4,$+R*.5,le+H*.5,R*.7);if(Be.addColorStop(0,"rgba(255, 250, 236, 0.24)"),Be.addColorStop(.75,"rgba(255, 240, 215, 0.0)"),Be.addColorStop(1,"rgba(54, 28, 16, 0.22)"),a.fillStyle=Be,a.fillRect($,le,R,H),Ce===1||Ce===5){const Me=$+R/2,Ge=le+H/2;a.fillStyle="#B34E39";for(let Ke=0;Ke<6;Ke++){const bt=Ke/6*Math.PI*2;a.beginPath(),a.ellipse(Me+Math.cos(bt)*11,Ge+Math.sin(bt)*11,6,3.6,bt,0,Math.PI*2),a.fill()}a.fillStyle="#E0A84B",a.beginPath(),a.arc(Me,Ge,5.5,0,Math.PI*2),a.fill(),a.strokeStyle="rgba(58, 30, 16, 0.55)",a.lineWidth=1.2,a.stroke()}else if(Ce===0||Ce===2){const Me=$+R/2,Ge=le+H/2;a.strokeStyle="rgba(248, 236, 212, 0.55)",a.lineWidth=2,a.beginPath(),a.moveTo(Me,Ge-16),a.lineTo(Me+16,Ge),a.lineTo(Me,Ge+16),a.lineTo(Me-16,Ge),a.closePath(),a.stroke(),a.fillStyle="rgba(248, 236, 212, 0.65)",a.beginPath(),a.arc(Me,Ge,3.2,0,Math.PI*2),a.fill()}a.strokeStyle="rgba(54, 28, 16, 0.62)",a.lineWidth=2.2,a.strokeRect($,le,R,H),a.save(),a.setLineDash([5,5]),a.strokeStyle="rgba(250, 240, 218, 0.65)",a.lineWidth=1.6,a.strokeRect($+6,le+6,R-12,H-12),a.restore()}return a.strokeStyle="#993E2D",a.lineWidth=16,a.strokeRect(8,8,496,496),a.strokeStyle="#331D11",a.lineWidth=4.5,a.strokeRect(2,2,508,508),Qe(a,512,512,n,.09),et(x,1,1,!0)})(),ln=(()=>{const[x,a]=We(256,256),M=a.createRadialGradient(128,122,16,128,128,148);M.addColorStop(0,"#F7EFE0"),M.addColorStop(.72,"#EAE0CB"),M.addColorStop(1,"#D2C2A6"),a.fillStyle=M,a.fillRect(0,0,256,256),a.strokeStyle="rgba(130, 108, 82, 0.12)",a.lineWidth=1;for(let b=0;b<256;b+=6)a.beginPath(),a.moveTo(0,b),a.lineTo(256,b),a.stroke(),a.beginPath(),a.moveTo(b,0),a.lineTo(b,256),a.stroke();return a.strokeStyle="rgba(155, 76, 56, 0.42)",a.lineWidth=2.5,a.setLineDash([6,4]),a.strokeRect(18,18,220,220),a.setLineDash([]),a.strokeStyle="rgba(72, 50, 32, 0.22)",a.lineWidth=3,a.beginPath(),a.moveTo(64,124),a.quadraticCurveTo(128,138,192,122),a.stroke(),Qe(a,256,256,n,.08),et(x,1,1,!0)})(),ot=(()=>{const[x,a]=We(512,512),M=a.createLinearGradient(0,0,0,360);M.addColorStop(0,"#E3D4B4"),M.addColorStop(.5,"#EADEC2"),M.addColorStop(1,"#DCCAA6"),a.fillStyle=M,a.fillRect(0,0,512,512);for(let b=0;b<512;b+=32)a.fillStyle=b/32%2===0?"rgba(196, 174, 136, 0.16)":"rgba(255, 248, 232, 0.12)",a.fillRect(b,0,14,350);for(let b=0;b<4;b++)for(let R=0;R<6;R++){const H=R*86+(b%2===0?28:70),X=b*82+44;if(!(X>325)){a.strokeStyle="rgba(104, 120, 86, 0.52)",a.lineWidth=1.8,a.beginPath(),a.moveTo(H,X+14),a.quadraticCurveTo(H-4,X,H+2,X-14),a.stroke(),a.fillStyle="rgba(116, 134, 96, 0.48)";for(const[K,he,$]of[[-6,2,-.5],[6,-2,.5]])a.save(),a.translate(H+K,X+he),a.rotate($),a.beginPath(),a.ellipse(0,0,6,3,0,0,Math.PI*2),a.fill(),a.restore();a.fillStyle="rgba(184, 118, 62, 0.55)",a.beginPath(),a.arc(H+2,X-15,3.6,0,Math.PI*2),a.fill()}}return Wr(a,512,512,"#CFC5AC","rgba(62, 44, 26, 0.32)","#8E6A45"),a.fillStyle="#7A5837",a.fillRect(0,0,512,12),a.fillStyle="rgba(42, 24, 12, 0.48)",a.fillRect(0,12,512,3),Qe(a,512,512,n,.11),et(x,1.4,1)})(),pt=(()=>{const[x,a]=We(512,256);a.clearRect(0,0,512,256);const M=44,b=26,R=424,H=204;a.strokeStyle="#DFD1B4",a.lineWidth=3;for(let he=b+12;he<=b+H-12;he+=11){const $=(n()-.5)*6;a.beginPath(),a.moveTo(M+2,he),a.lineTo(M-28+$,he+(n()-.5)*5),a.stroke(),a.beginPath(),a.moveTo(M+R-2,he),a.lineTo(M+R+28+$,he+(n()-.5)*5),a.stroke()}a.strokeStyle="rgba(54, 34, 18, 0.45)",a.lineWidth=1.2;for(let he=b+12;he<=b+H-12;he+=11)a.beginPath(),a.moveTo(M-2,he+1.5),a.lineTo(M-24,he+1.5),a.stroke(),a.beginPath(),a.moveTo(M+R+2,he+1.5),a.lineTo(M+R+24,he+1.5),a.stroke();a.save(),a.beginPath(),a.roundRect(M,b,R,H,28),a.clip();const X=[{w:34,col:"#A84E3B"},{w:18,col:"#E5D5B6"},{w:28,col:"#778D64"},{w:16,col:"#D29A4E"},{w:40,col:"#DFCEAE"},{w:26,col:"#677E86"},{w:18,col:"#A84E3B"},{w:64,col:"#E4D4B4"},{w:18,col:"#A84E3B"},{w:26,col:"#677E86"},{w:40,col:"#DFCEAE"},{w:16,col:"#D29A4E"},{w:28,col:"#778D64"},{w:18,col:"#E5D5B6"},{w:44,col:"#A84E3B"}];let K=M;for(const he of X){a.fillStyle=he.col,a.fillRect(K,b,he.w+1,H),a.strokeStyle="rgba(48, 30, 16, 0.22)",a.lineWidth=1.5;for(let $=b+6;$<b+H;$+=9)a.beginPath(),a.moveTo(K,$),a.lineTo(K+he.w,$+(n()-.5)*2.5),a.stroke();K+=he.w}return Qe(a,512,256,n,.08),a.restore(),a.strokeStyle="#3B2414",a.lineWidth=4,a.beginPath(),a.roundRect(M,b,R,H,28),a.stroke(),et(x,1,1,!0)})(),Ne=(()=>{const[x,a]=We(512,512),M=a.createLinearGradient(0,0,0,340);M.addColorStop(0,"#DFCDA8"),M.addColorStop(.55,"#E7D8B7"),M.addColorStop(1,"#D5BF96"),a.fillStyle=M,a.fillRect(0,0,512,512);for(let b=0;b<28;b++){const R=n()*512,H=n()*320,X=26+n()*44;a.fillStyle=b%2===0?"rgba(190, 152, 98, 0.11)":"rgba(255, 248, 232, 0.11)",a.beginPath(),a.arc(R,H,X,0,Math.PI*2),a.fill()}for(const b of[6,254,502])a.fillStyle="rgba(138, 98, 58, 0.28)",a.fillRect(b,14,10,326),a.strokeStyle="rgba(54, 34, 18, 0.26)",a.lineWidth=1.4,a.beginPath(),a.moveTo(b,14),a.lineTo(b,340),a.moveTo(b+10,14),a.lineTo(b+10,340),a.stroke();return Wr(a,512,512,"#C8A572","rgba(58, 36, 18, 0.36)","#7C5532"),a.fillStyle="#734E2E",a.fillRect(0,0,512,14),a.fillStyle="rgba(42, 24, 12, 0.52)",a.fillRect(0,14,512,3),Qe(a,512,512,n,.11),et(x,1.4,1)})(),yt=(()=>{const[x,a]=We(512,512),M=a.createLinearGradient(0,0,0,345);M.addColorStop(0,"#DFE0CE"),M.addColorStop(.5,"#E7E4D1"),M.addColorStop(1,"#D7D2BA"),a.fillStyle=M,a.fillRect(0,0,512,512);for(let b=0;b<512;b+=28)a.fillStyle=b/28%2===0?"rgba(136, 150, 120, 0.15)":"rgba(255, 250, 238, 0.14)",a.fillRect(b,12,12,336);for(let b=0;b<4;b++)for(let R=0;R<7;R++){const H=R*74+(b%2===0?22:58),X=b*76+48;X>320||(a.fillStyle="rgba(116, 134, 98, 0.42)",a.beginPath(),a.moveTo(H,X-6),a.lineTo(H+5,X),a.lineTo(H,X+6),a.lineTo(H-5,X),a.closePath(),a.fill(),a.fillStyle="rgba(176, 102, 62, 0.36)",a.beginPath(),a.arc(H,X,1.8,0,Math.PI*2),a.fill())}return Wr(a,512,512,"#B6BE9F","rgba(48, 42, 28, 0.34)","#825D3B"),a.fillStyle="#755233",a.fillRect(0,0,512,13),a.fillStyle="rgba(42, 24, 12, 0.50)",a.fillRect(0,13,512,3),Qe(a,512,512,n,.1),et(x,1.3,1)})(),Ue=(()=>{const[x,a]=We(512,256);a.clearRect(0,0,512,256);const M=38,b=22,R=436,H=212;a.strokeStyle="#D8C7A6",a.lineWidth=3;for(let he=b+12;he<=b+H-12;he+=12){const $=(n()-.5)*5;a.beginPath(),a.moveTo(M+2,he),a.lineTo(M-22+$,he+(n()-.5)*4),a.stroke(),a.beginPath(),a.moveTo(M+R-2,he),a.lineTo(M+R+22+$,he+(n()-.5)*4),a.stroke()}a.save(),a.beginPath(),a.roundRect(M,b,R,H,24),a.clip();const X=[{w:38,col:"#697D5B"},{w:16,col:"#DFCEAC"},{w:22,col:"#A34A38"},{w:16,col:"#D29B4F"},{w:54,col:"#778A68"},{w:18,col:"#DFCEAC"},{w:34,col:"#5E726B"},{w:40,col:"#7A8C6B"},{w:34,col:"#5E726B"},{w:18,col:"#DFCEAC"},{w:54,col:"#778A68"},{w:16,col:"#D29B4F"},{w:22,col:"#A34A38"},{w:16,col:"#DFCEAC"},{w:42,col:"#697D5B"}];let K=M;for(const he of X){a.fillStyle=he.col,a.fillRect(K,b,he.w+1,H),a.strokeStyle="rgba(46, 28, 14, 0.22)",a.lineWidth=1.5;for(let $=b+6;$<b+H;$+=9)a.beginPath(),a.moveTo(K,$),a.lineTo(K+he.w,$+(n()-.5)*2.5),a.stroke();K+=he.w}for(let he=0;he<40;he++)a.fillStyle="rgba(228, 196, 140, 0.34)",a.beginPath(),a.arc(M+60+n()*(R-120),b+30+n()*(H-60),1.5+n()*2.2,0,Math.PI*2),a.fill();return Qe(a,512,256,n,.08),a.restore(),a.strokeStyle="#382212",a.lineWidth=4,a.beginPath(),a.roundRect(M,b,R,H,24),a.stroke(),et(x,1,1,!0)})(),D=(()=>{const[x,a]=We(256,256);a.fillStyle="#EFE3C6",a.fillRect(0,0,256,256),a.strokeStyle="rgba(90, 118, 132, 0.18)",a.lineWidth=1;for(let M=24;M<256;M+=24)a.beginPath(),a.moveTo(M,12),a.lineTo(M,244),a.stroke(),a.beginPath(),a.moveTo(12,M),a.lineTo(244,M),a.stroke();return a.strokeStyle="#4B321C",a.lineWidth=4,a.strokeRect(10,10,236,236),a.strokeStyle="#3B2718",a.lineWidth=3.5,a.beginPath(),a.moveTo(46,74),a.lineTo(46,200),a.moveTo(46,140),a.lineTo(108,140),a.lineTo(108,200),a.moveTo(46,92),a.lineTo(96,92),a.moveTo(46,114),a.lineTo(96,114),a.stroke(),a.beginPath(),a.moveTo(146,126),a.lineTo(182,86),a.lineTo(218,126),a.strokeRect(156,126,52,66),a.stroke(),a.beginPath(),a.arc(182,152,10,0,Math.PI*2),a.stroke(),a.lineWidth=2,a.beginPath(),a.moveTo(36,42),a.lineTo(132,42),a.moveTo(36,54),a.lineTo(102,54),a.stroke(),a.fillStyle="#B54032",a.beginPath(),a.arc(128,24,9,0,Math.PI*2),a.fill(),a.strokeStyle="#3B1E14",a.lineWidth=2,a.stroke(),Qe(a,256,256,n,.09),et(x,1,1)})();return{faluRed:e,wornPlaster:t,cleanPlaster:i,dustyFloor:r,allmogeCupboard:s,bookshelfTex:o,kitchenWallpaper:l,bedroomWallpaper:c,workshopWall:d,entryWallpaper:u,pineFloor:h,summerTerrain:S,winterTerrain:g,stoneFoundation:p,ragRug:L,woodFurniture:k,darkWood:T,quilt:G,curtainCheck:U,birchBark:z,birchFoliage:C,snowFoliage:y,spruceFoliage:w,snowSpruce:N,castIron:q,roofShingle:Y,snowRoof:ie,cardboard:ne,cottageArt:Q,contactShadow:ue,allmogePanel:te,workbenchTop:ye,castIronRelief:ce,radioFront:ge,hallChestBlue:Oe,braidedRug:Ct,knittedThrow:ae,botanicalPrint:xe,mossyStone:Le,aoStrip:Ee,glowHalo:Fe,storybookPine:j,storybookBirch:Ve,storybookFolkDrawerT1:It,storybookFolkDrawerT2:Bt,quiltT1Patchwork:gt,quiltT2Folk:O,pillowLinen:ln,bedroomWallT1:ot,ragRugT1:pt,workshopWallT1:Ne,hallWallT1:yt,workshopMatT1:Ue,blueprintPinTex:D}}class Nc{constructor(e,t,i,r,s,o=.52){ze(this,"group",new Pt);ze(this,"mesh");ze(this,"material");ze(this,"shadowMesh");ze(this,"shadowMat");ze(this,"textures",new Map);ze(this,"currentKey","");ze(this,"frame",0);ze(this,"accum",0);ze(this,"flipX",!1);ze(this,"playbackRate",1);ze(this,"craftOnTop",!1);ze(this,"seatSandwich",!1);ze(this,"currentTint",new Xe(16777215));for(const[u,h]of Object.entries(t)){const f=e.load(h.url);f.colorSpace=Zt,f.wrapS=Qn,f.wrapT=Qn,f.minFilter=wn,f.magFilter=wn,f.generateMipmaps=!1;const m=.5/(h.frames*256);f.repeat.set(1/h.frames-m*2,1),f.offset.set(m,0),this.textures.set(u,{tex:f,def:h})}const l=new Gn(r,r);l.translate(0,r*.43,0);const c=this.textures.get(i);this.currentKey=i,this.material=new Ot({map:c.tex,color:16777215,alphaTest:.35,transparent:!0,depthWrite:!0,side:Mn}),this.material.onBeforeCompile=u=>{u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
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
          }`)},this.material.customProgramCacheKey=()=>"hd2d-upright-foot-depth",this.mesh=new xt(l,this.material),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.group.add(this.mesh);const d=new Gn(o*2,o*1.38);d.rotateX(-Math.PI/2),this.shadowMat=new Ot({map:s,transparent:!0,depthWrite:!1,opacity:.82,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.shadowMesh=new xt(d,this.shadowMat),this.shadowMesh.position.y=.014,this.group.add(this.shadowMesh)}setPlaybackRate(e){this.playbackRate=e}getAnim(){return this.currentKey}getFrame(){return this.frame}setAnim(e){if(this.currentKey===e)return;const t=this.textures.get(e);t&&(this.currentKey=e,this.frame=0,this.accum=0,this.material.map=t.tex,this.applyUV())}setCraftOnTop(e,t=15){this.craftOnTop===e&&(!e||this.mesh.renderOrder===t)||(this.craftOnTop=e,e?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!0,this.mesh.renderOrder=t):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setSeatSandwichMode(e,t=20){this.seatSandwich===e&&(!e||this.mesh.renderOrder===t)||(this.seatSandwich=e,e?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!1,this.mesh.renderOrder=t):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setDrawOnTop(e){this.setSeatSandwichMode(e)}getFlipX(){return this.flipX}setShadowVisible(e){this.shadowMesh.visible=e}setBodyVisible(e){this.mesh.visible=e}isBodyVisible(){return this.mesh.visible}setFlipX(e){this.flipX!==e&&(this.flipX=e,this.mesh.scale.x=e?-1:1)}setLighting(e,t,i){const r=Math.min(1,i*6);this.currentTint.lerp(e,r),this.material.color.copy(this.currentTint),this.shadowMat.opacity+=(t-this.shadowMat.opacity)*r}applyUV(){const e=this.textures.get(this.currentKey);if(!e)return;const t=e.def.frames,i=.5/(t*256);e.tex.repeat.set(1/t-i*2,1),e.tex.offset.set(this.frame/t+i,0)}update(e,t){const i=this.textures.get(this.currentKey);if(i){this.accum+=e*this.playbackRate;const r=1/i.def.fps;this.accum>=r&&(this.accum%=r,!(i.def.loop!==!1)&&this.frame>=i.def.frames-1?this.frame=i.def.frames-1:(this.frame=(this.frame+1)%i.def.frames,this.applyUV()))}this.mesh.quaternion.copy(t.quaternion)}}function du(n,e){n.setCraftOnTop(e)}const D_={craft_wood:{url:"./sprites/player-craft-wood-strip.webp",frames:4,fps:6.2},craft_electronics:{url:"./sprites/player-craft-electronics-strip.webp",frames:4,fps:5},craft_textile:{url:"./sprites/player-craft-textile-strip.webp",frames:4,fps:5.2},craft_items:{url:"./sprites/player-craft-items-strip.webp",frames:4,fps:5.4}},I_={ring:"#f2b53c",ringLight:"#ffe29a",inner:"#3a2a1c",portraitUrl:"",crop:{x:86,y:6,w:84,h:84},size:1.55},U_={ring:"#6f9a8c",ringLight:"#b9d6cb",inner:"#22302c",portraitUrl:"",crop:{x:82,y:6,w:88,h:88},size:1.38},zi=256;class mh{constructor(e,t){ze(this,"group",new Pt);ze(this,"mesh");ze(this,"material");ze(this,"canvas");ze(this,"ctx");ze(this,"texture");ze(this,"portrait",null);ze(this,"facingLeft",!1);ze(this,"drawnFacingLeft",null);ze(this,"style");this.canvas=document.createElement("canvas"),this.canvas.width=zi,this.canvas.height=zi,this.ctx=this.canvas.getContext("2d"),this.texture=new Oi(this.canvas),this.texture.colorSpace=Zt,this.texture.minFilter=wn,this.texture.magFilter=wn,this.texture.generateMipmaps=!1,this.draw(t),e.load(t.portraitUrl,i=>{const r=i.image;r&&(this.portrait=r,this.drawnFacingLeft=null,this.draw(t))}),this.material=new Ot({map:this.texture,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:Mn}),this.mesh=new xt(new Gn(t.size,t.size),this.material),this.mesh.renderOrder=60,this.mesh.frustumCulled=!1,this.group.add(this.mesh),this.group.visible=!1,this.style=t}setFacingLeft(e){this.facingLeft=e}placeAt(e,t,i){this.group.position.set(e,i+.12,t)}update(e){this.group.visible&&(this.drawnFacingLeft!==this.facingLeft&&this.draw(this.style),this.mesh.quaternion.copy(e.quaternion))}draw(e){const t=this.ctx,i=zi/2,r=92;t.clearRect(0,0,zi,zi),t.save(),t.shadowColor="rgba(0,0,0,0.55)",t.shadowBlur=18,t.shadowOffsetY=8,t.beginPath(),t.arc(i,i,r,0,Math.PI*2),t.fillStyle="#1b140e",t.fill(),t.restore(),t.beginPath(),t.arc(i,i,r,0,Math.PI*2),t.fillStyle="#1d1610",t.fill();const s=t.createLinearGradient(0,i-r,0,i+r);s.addColorStop(0,e.ringLight),s.addColorStop(.55,e.ring),s.addColorStop(1,e.ring),t.beginPath(),t.arc(i,i,r-6,0,Math.PI*2),t.fillStyle=s,t.fill();const o=r-20;if(t.save(),t.beginPath(),t.arc(i,i,o,0,Math.PI*2),t.clip(),t.fillStyle=e.inner,t.fillRect(0,0,zi,zi),this.portrait){const{x:d,y:u,w:h,h:f}=e.crop,m=o*2;t.imageSmoothingEnabled=!0,t.imageSmoothingQuality="high",this.facingLeft&&(t.translate(zi,0),t.scale(-1,1)),t.drawImage(this.portrait,d,u,h,f,i-o,i-o+4,m,m)}t.restore(),t.beginPath(),t.arc(i,i,o+1.5,0,Math.PI*2),t.lineWidth=3,t.strokeStyle="rgba(20,14,9,0.85)",t.stroke();const l=this.facingLeft?-1:1,c=i+l*(r-12);t.beginPath(),t.moveTo(c+l*9,i),t.lineTo(c-l*6,i-11),t.lineTo(c-l*6,i+11),t.closePath(),t.fillStyle="#fff6df",t.fill(),t.lineWidth=3,t.strokeStyle="#1d1610",t.stroke(),this.drawnFacingLeft=this.facingLeft,this.texture.needsUpdate=!0}}const jn=[{key:"kitchen",label:"Kök & spis",icon:"🍳",maxTier:2,tierLabels:["Bas","T1 Enkel","T2 Elspis"],zone:"kitchen"},{key:"wash_sauna",label:"Tvätt & Bastu",icon:"🧖",maxTier:2,tierLabels:["Bas","T1 Balja","T2 Bastu"],zone:"yard"},{key:"barn_workshop",label:"Verkstad / Lada",icon:"🔨",maxTier:2,tierLabels:["Bas","T1 Bänk","T2 Smedja"],zone:"workshop"},{key:"crop_field",label:"Åker",icon:"🌾",maxTier:2,tierLabels:["Bas","T1 Spadvänd","T2 Plöjd"],zone:"yard"},{key:"cow_pasture",label:"Kohage",icon:"🐄",maxTier:2,tierLabels:["Bas","T1 Hage","T2 Ligghall"],zone:"yard"},{key:"horse_paddock",label:"Hästhage",icon:"🐴",maxTier:1,tierLabels:["Bas","T1 Vindskydd"],zone:"yard"},{key:"garden_greenhouse",label:"Trädgård / Växthus",icon:"🌱",maxTier:2,tierLabels:["Bas","T1 Lådor","T2 Växthus"],zone:"yard"},{key:"chicken_coop",label:"Hönsgård",icon:"🐔",maxTier:2,tierLabels:["Bas","T1 Bur","T2 Hönsgård"],zone:"yard"},{key:"well_water",label:"Brunn / Pump",icon:"💧",maxTier:2,tierLabels:["Bas","T1 Tunna","T2 Handpump"],zone:"yard"},{key:"outdoor_stove",label:"Ute-vedspis",icon:"🔥",maxTier:2,tierLabels:["Bas","T1 Eldstad","T2 Vedspis"],zone:"yard"},{key:"root_cellar",label:"Jordkällare",icon:"🥔",maxTier:2,tierLabels:["Bas","T1 Torkställ","T2 Källare"],zone:"yard"},{key:"latrine",label:"Utedass",icon:"🚽",maxTier:2,tierLabels:["Bas","T1 Hink","T2 Utedass"],zone:"yard"},{key:"generator",label:"Elverk + kablar",icon:"⚡",maxTier:2,tierLabels:["Bas","T1 Elverk","T2 Kabelnät"],zone:"yard"},{key:"lookout",label:"Utkikspost",icon:"🔭",maxTier:2,tierLabels:["Bas","T1 Plattform","T2 Vakttorn"],zone:"yard"},{key:"fence_gate",label:"Staket & grind",icon:"🚧",maxTier:2,tierLabels:["Bas","T1 Pallar","T2 Trägrind"],zone:"yard"}],z_=["kitchen","wash_sauna","barn_workshop","crop_field","cow_pasture","horse_paddock","chicken_coop","well_water","outdoor_stove","root_cellar","latrine","generator","fence_gate"],Bc=["kitchen","wash_sauna","garden_greenhouse","chicken_coop","well_water","outdoor_stove","root_cellar","latrine","generator","lookout","fence_gate"],Oc=["kitchen","wash_sauna","garden_greenhouse","well_water","outdoor_stove","generator","fence_gate"];function gh(n){const e=n.availableBuildings??z_,t=new Set(e);return jn.filter(i=>t.has(i.key))}const dc=[{role:"empty",label:"Tomt rum",shortLabel:"Tomt",icon:"📦"},{role:"quarters",label:"Sovrum",shortLabel:"Sovrum",icon:"🛏️"},{role:"infirmary",label:"Sjukstuga",shortLabel:"Sjukstuga",icon:"🩺"},{role:"radio",label:"Radiohörna",shortLabel:"Radio",icon:"📻"},{role:"workshop",label:"Verkstad",shortLabel:"Verkstad",icon:"🔨"},{role:"storage_freezer",label:"Förråd + Frys",shortLabel:"Frys",icon:"❄️"}];function F_(n){return dc.find(e=>e.role===n)??dc[0]}function Nn(n=2){const e={};for(const t of jn)e[t.key]=n>t.maxTier?t.maxTier:n;return e}const Hc={id:"farm_1_courtyard",name:"Kringbyggd gård",floorY:.28,wallHeight:2.85,yardBounds:{minX:-16.5,maxX:17.5,minZ:-12.5,maxZ:13.5},houseFootprints:[{minX:-8.2,maxX:5.2,minZ:-6.2,maxZ:.6},{minX:1.4,maxX:5.2,minZ:.4,maxZ:5.2}],wallColor:9383972,trimColor:15788248,roofColor:4931382,groundStyle:"meadow",rooms:[{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-8,maxX:-3.2,minZ:-6,maxZ:-2.4},floorStyle:"checkered",doorways:[{wall:"S",pos:-4.4,width:1.35},{wall:"E",pos:-4.2,width:1.2}]},{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-3.2,maxX:1.4,minZ:-6,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"W",pos:-4.2,width:1.2},{wall:"S",pos:-1,width:1.35},{wall:"E",pos:-4.2,width:1.2}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:1.4,maxX:5,minZ:-6,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"W",pos:-4.2,width:1.2},{wall:"S",pos:3.1,width:1.25}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-8,maxX:-3.6,minZ:-2.4,maxZ:.4},floorStyle:"tile",doorways:[{wall:"N",pos:-4.4,width:1.35},{wall:"E",pos:-1,width:1.2}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-3.6,maxX:1.4,minZ:-2.4,maxZ:.4},floorStyle:"wood",doorways:[{wall:"W",pos:-1,width:1.2},{wall:"N",pos:-1,width:1.35},{wall:"E",pos:-1,width:1.25},{wall:"S",pos:-1.1,width:1.5,isExterior:!0}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:1.4,maxX:5,minZ:-2.4,maxZ:.6},floorStyle:"wood",doorways:[{wall:"W",pos:-1,width:1.25},{wall:"N",pos:3.1,width:1.25},{wall:"S",pos:3.1,width:1.35}]},{id:"barn_wing",label:"Lada & Verkstad (L-flygel)",kind:"barn",defaultRole:"barn_workshop",zone:"workshop",bounds:{minX:1.4,maxX:5,minZ:.6,maxZ:5},floorStyle:"barn_plank",doorways:[{wall:"N",pos:3.1,width:1.35},{wall:"W",pos:2.8,width:1.6,isExterior:!0}]}],outdoor:{courtyardRect:{minX:-7.6,maxX:1.3,minZ:.6,maxZ:8.8},dirtLanes:[{minX:-2.4,maxX:1.2,minZ:8.5,maxZ:13.5}],cropField:{bounds:{minX:-15.6,maxX:-9.5,minZ:-8.6,maxZ:1.8},rows:7,rowAxis:"z"},cowPasture:{bounds:{minX:7.4,maxX:15.8,minZ:-10.5,maxZ:-4.2},shelterSide:"N"},horsePaddock:{bounds:{minX:7.4,maxX:15.8,minZ:-3.4,maxZ:2.4},shelterSide:"N"},chickenCoop:{x:10.6,z:4.8,rotY:-.2},sauna:{x:7.4,z:7,rotY:-.35},latrine:{x:5.4,z:6.4,rotY:0},rootCellar:{x:5.8,z:9.2,rotY:-.45,earthBanked:!0},outdoorStove:{x:-.4,z:6.2,rotY:0},well:{x:-2.9,z:5.6},generator:{x:-5.4,z:6.6},powerCables:[{id:"cable_kitchen",targetLabel:"Elverk → Kök",points:[{x:-5.4,z:6.6},{x:-5.4,z:1.2},{x:-7.8,z:1.2},{x:-7.8,z:-3.5}],wallPassThrough:{x:-7.8,z:.45}},{id:"cable_radio",targetLabel:"Elverk → Radiohörna",points:[{x:-5.4,z:6.6},{x:-3.8,z:4.2},{x:-1.1,z:4.2},{x:-1.1,z:.55},{x:1.5,z:-.8}],wallPassThrough:{x:-1.1,z:.45}},{id:"cable_freezer",targetLabel:"Elverk → Frys i Lada",points:[{x:-5.4,z:6.6},{x:-1.8,z:3.4},{x:1.35,z:3.4},{x:2.2,z:3.4}],wallPassThrough:{x:1.38,z:3.4}}],frontFence:{z:9.8,xMin:-11.5,xMax:12,gateX:-.6,gateWidth:3.4,leftReturnZ:2.5},trees:[{x:-14.8,z:-10.8,kind:"spruce",scale:1.15},{x:-9.5,z:-10.8,kind:"birch",scale:1.05},{x:-2,z:-10.5,kind:"spruce",scale:1.2},{x:4.5,z:-10.8,kind:"birch",scale:1},{x:16.4,z:-8.5,kind:"spruce",scale:1.15},{x:16.5,z:3.2,kind:"birch",scale:1.1},{x:14.5,z:9.5,kind:"spruce",scale:1.1},{x:-14.5,z:6.8,kind:"birch",scale:1.05},{x:-12.8,z:10.2,kind:"spruce",scale:1.1}]},spawns:{player:{x:-1.1,z:-1},erik:{x:-1.8,z:3.2},cat:{x:-4.8,z:-3.8},erikSpots:[{x:-1.8,z:3.2},{x:-3.8,z:3.6},{x:3,z:2.6},{x:-1.1,z:-1},{x:-5.4,z:-4},{x:3,z:-.8}]}},xh={id:"farm_2_hillside",name:"Sluttande småbruk",floorY:.42,wallHeight:2.85,yardBounds:{minX:-16.5,maxX:17.5,minZ:-12.5,maxZ:14},houseFootprints:[{minX:-6.8,maxX:3.2,minZ:-7.6,maxZ:-1.2},{minX:3,maxX:6.4,minZ:-8.2,maxZ:-1.6}],wallColor:9055266,trimColor:15919833,roofColor:4340277,groundStyle:"hillside",rooms:[{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-6.6,maxX:-2.6,minZ:-7.4,maxZ:-4.4},floorStyle:"wood",doorways:[{wall:"E",pos:-5.9,width:1.2},{wall:"S",pos:-4.6,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-2.6,maxX:3,minZ:-7.4,maxZ:-4.2},floorStyle:"checkered",doorways:[{wall:"W",pos:-5.9,width:1.2},{wall:"S",pos:-.4,width:1.35},{wall:"E",pos:-5.6,width:1.25}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-6.6,maxX:-3.2,minZ:-4.4,maxZ:-2.8},floorStyle:"tile",doorways:[{wall:"N",pos:-4.6,width:1.2},{wall:"E",pos:-3.6,width:1.1}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6.6,maxX:-2.6,minZ:-2.8,maxZ:-1.35},floorStyle:"wood",doorways:[{wall:"E",pos:-2.05,width:1.15}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-2.6,maxX:.4,minZ:-4.2,maxZ:-1.35},floorStyle:"wood",doorways:[{wall:"N",pos:-.4,width:1.35},{wall:"W",pos:-3.6,width:1.1},{wall:"W",pos:-2.05,width:1.15},{wall:"E",pos:-2.6,width:1.2},{wall:"S",pos:-.9,width:1.5,isExterior:!0}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:.4,maxX:3,minZ:-4.2,maxZ:-1.35},floorStyle:"wood",doorways:[{wall:"W",pos:-2.6,width:1.2},{wall:"E",pos:-2.8,width:1.2}]},{id:"barn_wing",label:"Lång lada & Verkstad",kind:"barn",defaultRole:"barn_workshop",zone:"workshop",bounds:{minX:3,maxX:6.2,minZ:-8,maxZ:-1.8},floorStyle:"barn_plank",doorways:[{wall:"W",pos:-5.6,width:1.25},{wall:"W",pos:-2.8,width:1.2},{wall:"S",pos:4.6,width:1.7,isExterior:!0}]}],outdoor:{courtyardRect:{minX:-4,maxX:8.5,minZ:-1.2,maxZ:3.8},dirtLanes:[{minX:4.2,maxX:8,minZ:3.5,maxZ:14}],cropField:{bounds:{minX:-6.8,maxX:3.4,minZ:4.6,maxZ:11.4},rows:8,rowAxis:"x"},stoneTerraces:[{x1:-12,z1:3.6,x2:3.8,z2:3.6,height:.65},{x1:3.8,z1:3.6,x2:3.8,z2:11.8,height:.55},{x1:-12,z1:-3.5,x2:-12,z2:3.6,height:.65}],cowPasture:{bounds:{minX:8.5,maxX:16,minZ:-10.8,maxZ:-5.4},shelterSide:"N"},horsePaddock:{bounds:{minX:8.5,maxX:16,minZ:-4.8,maxZ:-.2},shelterSide:"N"},chickenCoop:{x:-10.4,z:-2.2,rotY:.35},rootCellar:{x:-9.8,z:1.8,rotY:.45,earthBanked:!0},well:{x:-5.2,z:1.4},outdoorStove:{x:4.2,z:1.8,rotY:-.25},generator:{x:6.8,z:2.8},sauna:{x:9.8,z:2.2,rotY:-.4},latrine:{x:11.8,z:4.2,rotY:-.35},powerCables:[{id:"cable_kitchen_h2",targetLabel:"Elverk → Kök",points:[{x:6.8,z:2.8},{x:2.2,z:.4},{x:-.9,z:.4},{x:-.9,z:-5}],wallPassThrough:{x:-.9,z:-1.35}},{id:"cable_radio_h2",targetLabel:"Elverk → Radiohörna",points:[{x:6.8,z:2.8},{x:2.2,z:.4},{x:1.8,z:-1.35},{x:1.8,z:-2.6}],wallPassThrough:{x:1.8,z:-1.35}},{id:"cable_freezer_h2",targetLabel:"Elverk → Frys i Lada",points:[{x:6.8,z:2.8},{x:5.2,z:.4},{x:5.2,z:-2.4}],wallPassThrough:{x:5.2,z:-1.8}}],frontFence:{z:11.6,xMin:-10,xMax:12.5,gateX:6,gateWidth:3.4},trees:[{x:-13.5,z:-9.5,kind:"spruce",scale:1.2},{x:-9,z:-10.2,kind:"birch",scale:1.1},{x:-2,z:-10.8,kind:"spruce",scale:1.15},{x:5,z:-10.8,kind:"birch",scale:1.05},{x:14.5,z:2.4,kind:"birch",scale:1.15},{x:13.8,z:6,kind:"birch",scale:1.1},{x:15.6,z:8.8,kind:"spruce",scale:1.15},{x:-14.2,z:4.5,kind:"birch",scale:1.1},{x:-13,z:9.2,kind:"spruce",scale:1.15}]},spawns:{player:{x:-.9,z:-2.6},erik:{x:1.6,z:1.6},cat:{x:-.2,z:-5.4},erikSpots:[{x:1.6,z:1.6},{x:-3.2,z:1.4},{x:4.6,z:-3.8},{x:-.9,z:-2.6},{x:1.8,z:-2.8},{x:5.6,z:5}]}},_h={id:"farm_3_stream",name:"Gård vid vattendrag",floorY:.28,wallHeight:2.85,yardBounds:{minX:-12.2,maxX:17.5,minZ:-12.5,maxZ:13.5},houseFootprints:[{minX:-6.4,maxX:2.6,minZ:-6,maxZ:1.2},{minX:2.4,maxX:6.4,minZ:-6.8,maxZ:.6}],wallColor:9515046,trimColor:15787990,roofColor:4537655,groundStyle:"stream_meadow",rooms:[{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-6.2,maxX:-2,minZ:-5.8,maxZ:-2.6},floorStyle:"checkered",doorways:[{wall:"E",pos:-4.2,width:1.2},{wall:"S",pos:-3.2,width:1.2}]},{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-2,maxX:2.4,minZ:-5.8,maxZ:-2.6},floorStyle:"wood",doorways:[{wall:"W",pos:-4.2,width:1.2},{wall:"S",pos:.2,width:1.25},{wall:"E",pos:-4.2,width:1.25}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-6.2,maxX:-2.4,minZ:-2.6,maxZ:-.7},floorStyle:"tile",doorways:[{wall:"N",pos:-3.2,width:1.2},{wall:"E",pos:-1.65,width:1.1}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6.2,maxX:-2.4,minZ:-.7,maxZ:1},floorStyle:"wood",doorways:[{wall:"E",pos:.15,width:1.15}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-2.4,maxX:.4,minZ:-2.6,maxZ:1},floorStyle:"wood",doorways:[{wall:"N",pos:.2,width:1.25},{wall:"W",pos:-1.65,width:1.1},{wall:"W",pos:.15,width:1.15},{wall:"E",pos:-.9,width:1.2},{wall:"S",pos:-1,width:1.5,isExterior:!0}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:.4,maxX:2.4,minZ:-2.6,maxZ:1},floorStyle:"wood",doorways:[{wall:"W",pos:-.9,width:1.2},{wall:"E",pos:-.9,width:1.25}]},{id:"barn_wing",label:"Lada & Verkstad",kind:"barn",defaultRole:"barn_workshop",zone:"workshop",bounds:{minX:2.4,maxX:6.2,minZ:-6.6,maxZ:.4},floorStyle:"barn_plank",doorways:[{wall:"W",pos:-4.2,width:1.25},{wall:"W",pos:-.9,width:1.25},{wall:"S",pos:4.3,width:1.8,isExterior:!0}]}],outdoor:{courtyardRect:{minX:-5.5,maxX:9.2,minZ:1.2,maxZ:8.8},dirtLanes:[{minX:-3.2,maxX:1.5,minZ:8.5,maxZ:13.5}],streamCreek:{xMin:-17.5,xMax:-12.6,zMin:-14,zMax:15,deckPos:{x:-10.5,z:3.6}},cropField:{bounds:{minX:-12,maxX:-7.6,minZ:-9.8,maxZ:-1.6},rows:6,irrigated:!0,rowAxis:"z"},cowPasture:{bounds:{minX:8,maxX:16,minZ:-11,maxZ:-5},shelterSide:"N"},horsePaddock:{bounds:{minX:8,maxX:16,minZ:-4.4,maxZ:.8},shelterSide:"N"},chickenCoop:{x:8.2,z:2.4,rotY:-.25},sauna:{x:10.6,z:4.8,rotY:-.4},latrine:{x:11.4,z:7.4,rotY:-.3},outdoorStove:{x:5,z:4.8,rotY:-.2},generator:{x:7.6,z:5.8},well:{x:1.4,z:5.6},rootCellar:{x:4.6,z:8.2,rotY:-.35,earthBanked:!0},powerCables:[{id:"cable_kitchen_f3",targetLabel:"Elverk → Kök",points:[{x:7.6,z:5.8},{x:3.2,z:2.8},{x:-1,z:2.8},{x:-1,z:1},{x:-3.2,z:-3.6}],wallPassThrough:{x:-1,z:1.05}},{id:"cable_radio_f3",targetLabel:"Elverk → Radiohörna",points:[{x:7.6,z:5.8},{x:3.2,z:2.8},{x:1.4,z:1},{x:1.4,z:-.8}],wallPassThrough:{x:1.4,z:1.05}},{id:"cable_freezer_f3",targetLabel:"Elverk → Frys i Lada",points:[{x:7.6,z:5.8},{x:5.4,z:2.4},{x:5.4,z:-.6}],wallPassThrough:{x:5.4,z:.45}}],frontFence:{z:9.8,xMin:-10.2,xMax:12.2,gateX:-1,gateWidth:3.4},trees:[{x:-11,z:-11.4,kind:"birch",scale:1.1},{x:-4.5,z:-10.8,kind:"spruce",scale:1.2},{x:2.5,z:-11.2,kind:"birch",scale:1.05},{x:16.5,z:-8,kind:"spruce",scale:1.15},{x:15.8,z:3.2,kind:"birch",scale:1.1},{x:14.8,z:8.8,kind:"spruce",scale:1.15},{x:-10.8,z:8.4,kind:"birch",scale:1.05}]},spawns:{player:{x:-1,z:-.8},erik:{x:.5,z:3.4},cat:{x:-3.6,z:-4},erikSpots:[{x:.5,z:3.4},{x:-7.8,z:3.6},{x:4.3,z:-2.2},{x:-1,z:-.8},{x:1.4,z:-.8},{x:3.2,z:5.6}]}},vh={id:"house_1_villa",name:"Fristående villa",floorY:.24,wallHeight:2.75,yardBounds:{minX:-12.8,maxX:13.4,minZ:-9,maxZ:10.2},wallColor:14271639,trimColor:16183780,roofColor:7551527,groundStyle:"suburban_lawn",availableBuildings:Bc,houseFootprints:[{minX:-10.5,maxX:1.8,minZ:-6.2,maxZ:3.4}],rooms:[{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-10.5,maxX:-6.2,minZ:-6.2,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"S",pos:-7,width:1.15}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6.2,maxX:-2.4,minZ:-6.2,maxZ:-2.4},floorStyle:"wood",doorways:[{wall:"S",pos:-4.3,width:1.15}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-2.4,maxX:1.8,minZ:-6.2,maxZ:-2.4},floorStyle:"checkered",doorways:[{wall:"S",pos:-.3,width:1.2},{wall:"E",pos:-4.3,width:1.25,isExterior:!0}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-10.5,maxX:-8,minZ:-2.4,maxZ:-.2},floorStyle:"tile",doorways:[{wall:"E",pos:-1.3,width:1.1}]},{id:"hallway",label:"Centralhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-8,maxX:1.8,minZ:-2.4,maxZ:-.2},floorStyle:"wood",doorways:[{wall:"W",pos:-1.3,width:1.1},{wall:"N",pos:-7,width:1.15},{wall:"N",pos:-4.3,width:1.15},{wall:"N",pos:-.3,width:1.2},{wall:"S",pos:-7.4,width:1.05},{wall:"S",pos:-5.8,width:1.2},{wall:"S",pos:-3.15,width:1.15},{wall:"S",pos:.15,width:1.15}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:-10.5,maxX:-6.8,minZ:-.2,maxZ:3.4},floorStyle:"wood",doorways:[{wall:"N",pos:-7.4,width:1.05},{wall:"E",pos:1.4,width:1.1}]},{id:"entry",label:"Entré (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-6.8,maxX:-4.8,minZ:-.2,maxZ:3.4},floorStyle:"tile",doorways:[{wall:"N",pos:-5.8,width:1.2},{wall:"W",pos:1.4,width:1.1},{wall:"S",pos:-5.8,width:1.35,isExterior:!0}]},{id:"flex_4",label:"Flexrum 4",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-4.8,maxX:-1.5,minZ:-.2,maxZ:3.4},floorStyle:"wood",doorways:[{wall:"N",pos:-3.15,width:1.15}]},{id:"flex_5",label:"Flexrum 5",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:-1.5,maxX:1.8,minZ:-.2,maxZ:3.4},floorStyle:"wood",doorways:[{wall:"N",pos:.15,width:1.15}]}],outdoor:{porch:{minX:-7,maxX:-4.6,minZ:3.4,maxZ:4.7},dirtLanes:[{minX:-6.5,maxX:-5.1,minZ:4.7,maxZ:8.4},{minX:1.9,maxX:3.8,minZ:-5.2,maxZ:6.8}],outdoorStove:{x:4.6,z:-4.6},well:{x:8.8,z:-4.6},gardenGreenhouse:{bounds:{minX:3.6,maxX:10.6,minZ:-2.8,maxZ:-.4}},chickenCoop:{x:7,z:1.2},rootCellar:{x:4.8,z:3.9},latrine:{x:9.2,z:3.9},generator:{x:4.8,z:6.4},lookout:{x:9.4,z:6.4,rotY:-.25},powerCables:[],frontFence:{z:8.4,xMin:-11.2,xMax:11.4,gateX:-2.2,gateWidth:3.2},trees:[{x:-11.8,z:-7.8,kind:"birch",scale:1.1},{x:-5.2,z:-8.2,kind:"spruce",scale:1.05},{x:2.2,z:-8,kind:"birch",scale:1},{x:11.8,z:-6.8,kind:"birch",scale:1.12},{x:12.2,z:.8,kind:"spruce",scale:1.1},{x:-12,z:4.8,kind:"birch",scale:1}]},spawns:{player:{x:-5.8,z:-1.3},erik:{x:3.4,z:-3.2},cat:{x:-.4,z:-4.2},erikSpots:[{x:3.4,z:-3.2},{x:-5.8,z:-1.3},{x:6.8,z:-3.4},{x:-3.1,z:1.4},{x:.2,z:1.6},{x:-5.8,z:5.8}]}},yh={id:"house_2_bungalow",name:"L-formad bungalow",floorY:.24,wallHeight:2.75,yardBounds:{minX:-12.6,maxX:12.6,minZ:-9.2,maxZ:9.8},wallColor:10135185,trimColor:16052195,roofColor:4407613,groundStyle:"suburban_lawn",availableBuildings:Bc,houseFootprints:[{minX:-10.8,maxX:8.8,minZ:-6.8,maxZ:-3.2},{minX:-10.8,maxX:-1.2,minZ:-3.2,maxZ:-.6},{minX:-10.8,maxX:-3.6,minZ:-.6,maxZ:5.2}],rooms:[{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:-10.8,maxX:-6,minZ:-6.8,maxZ:-3.2},floorStyle:"wood",doorways:[{wall:"E",pos:-5,width:1.15}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-6,maxX:-1.2,minZ:-6.8,maxZ:-3.2},floorStyle:"wood",doorways:[{wall:"W",pos:-5,width:1.15},{wall:"E",pos:-5,width:1.15},{wall:"S",pos:-3.6,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-1.2,maxX:3.8,minZ:-6.8,maxZ:-3.2},floorStyle:"checkered",doorways:[{wall:"W",pos:-5,width:1.15},{wall:"E",pos:-5,width:1.15}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:3.8,maxX:8.8,minZ:-6.8,maxZ:-3.2},floorStyle:"wood",doorways:[{wall:"W",pos:-5,width:1.15}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-10.8,maxX:-6,minZ:-3.2,maxZ:-.6},floorStyle:"tile",doorways:[{wall:"E",pos:-1.9,width:1.15}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-6,maxX:-1.2,minZ:-3.2,maxZ:-.6},floorStyle:"wood",doorways:[{wall:"N",pos:-3.6,width:1.2},{wall:"W",pos:-1.9,width:1.15},{wall:"S",pos:-4.7,width:1.15},{wall:"E",pos:-1.9,width:1.35,isExterior:!0}]},{id:"side_hall",label:"Sidogång (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-5.8,maxX:-3.6,minZ:-.6,maxZ:5.2},floorStyle:"wood",doorways:[{wall:"N",pos:-4.7,width:1.15},{wall:"W",pos:.85,width:1.1},{wall:"W",pos:3.75,width:1.1}]},{id:"flex_4",label:"Flexrum 4",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-10.8,maxX:-5.8,minZ:-.6,maxZ:2.3},floorStyle:"wood",doorways:[{wall:"E",pos:.85,width:1.1}]},{id:"flex_5",label:"Flexrum 5",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:-10.8,maxX:-5.8,minZ:2.3,maxZ:5.2},floorStyle:"wood",doorways:[{wall:"E",pos:3.75,width:1.1}]}],outdoor:{courtyardRect:{minX:-3.3,maxX:9.6,minZ:-2.9,maxZ:7.3},outdoorStove:{x:.9,z:-1.4},generator:{x:4.3,z:-1.4},gardenGreenhouse:{bounds:{minX:-2.6,maxX:2.2,minZ:.4,maxZ:2.7}},chickenCoop:{x:7.4,z:1.6},well:{x:-1.4,z:5},rootCellar:{x:3,z:5},latrine:{x:6.9,z:5},lookout:{x:9.4,z:5,rotY:-.3},powerCables:[{id:"cable_kitchen_h2",targetLabel:"Elverk → Kök (Elspis)",points:[{x:4.3,z:-1.4},{x:2.5,z:-1.4},{x:2.5,z:-3.9}],wallPassThrough:{x:2.5,z:-3.2}},{id:"cable_radio_h2",targetLabel:"Elverk → Radiohörna",points:[{x:4.3,z:-1.4},{x:6.3,z:-1.4},{x:6.3,z:-3.9}],wallPassThrough:{x:6.3,z:-3.2}},{id:"cable_freezer_h2",targetLabel:"Elverk → Frys i Förråd",points:[{x:4.3,z:-1.4},{x:4.3,z:3.1},{x:-6.4,z:3.1},{x:-6.4,z:1.6}],wallPassThrough:{x:-3.6,z:3.1}}],frontFence:{z:7.4,xMin:-3.6,xMax:10.6,gateX:3,gateWidth:3},trees:[{x:-11.8,z:-8,kind:"spruce",scale:1.15},{x:-4.2,z:-8.4,kind:"birch",scale:1.05},{x:4.6,z:-8.2,kind:"spruce",scale:1.1},{x:10.8,z:-5.4,kind:"birch",scale:1.05},{x:-12,z:1.2,kind:"birch",scale:1.1},{x:-11.6,z:6.6,kind:"spruce",scale:1.05}]},spawns:{player:{x:-3.6,z:-1.9},erik:{x:.2,z:-.2},cat:{x:1.2,z:-4.8},erikSpots:[{x:.2,z:-.2},{x:-3.6,z:-1.9},{x:3.2,z:3.5},{x:6.2,z:-4.8},{x:-8,z:3.8},{x:-1.4,z:6.1}]}},bh={id:"house_3_veranda",name:"Bred verandasstuga",floorY:.24,wallHeight:2.75,yardBounds:{minX:-12.4,maxX:12.6,minZ:-9.8,maxZ:10.2},wallColor:14464092,trimColor:16249575,roofColor:6044712,groundStyle:"suburban_lawn",availableBuildings:Bc,houseFootprints:[{minX:-6.8,maxX:10.2,minZ:-1.2,maxZ:5.8}],rooms:[{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:-6.8,maxX:-1.4,minZ:-1.2,maxZ:2.2},floorStyle:"checkered",doorways:[{wall:"N",pos:-4.1,width:1.25,isExterior:!0},{wall:"S",pos:-2.2,width:1.15},{wall:"E",pos:.5,width:1.15}]},{id:"flex_1",label:"Flexrum 1",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:-1.4,maxX:4.4,minZ:-1.2,maxZ:2.2},floorStyle:"wood",doorways:[{wall:"W",pos:.5,width:1.15},{wall:"E",pos:.5,width:1.15},{wall:"S",pos:-.3,width:1.15}]},{id:"flex_2",label:"Flexrum 2",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:4.4,maxX:10.2,minZ:-1.2,maxZ:2.2},floorStyle:"wood",doorways:[{wall:"W",pos:.5,width:1.15},{wall:"S",pos:5.6,width:1.15}]},{id:"flex_3",label:"Flexrum 3",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-6.8,maxX:-3.2,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"E",pos:4,width:1.1}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-3.2,maxX:.4,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.1},{wall:"N",pos:-2.2,width:1.15},{wall:"N",pos:-.3,width:1.15},{wall:"E",pos:4,width:1.1},{wall:"S",pos:-1.4,width:1.35,isExterior:!0}]},{id:"washroom",label:"Tvätt / Bad (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:.4,maxX:3.6,minZ:2.2,maxZ:5.8},floorStyle:"tile",doorways:[{wall:"W",pos:4,width:1.1},{wall:"E",pos:4,width:1.1}]},{id:"flex_4",label:"Flexrum 4",kind:"flex",defaultRole:"quarters",zone:"bedroom",bounds:{minX:3.6,maxX:6.9,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.1},{wall:"N",pos:5.6,width:1.15},{wall:"E",pos:4,width:1.1}]},{id:"flex_5",label:"Flexrum 5",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:6.9,maxX:10.2,minZ:2.2,maxZ:5.8},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.1}]}],outdoor:{porch:{minX:-4.2,maxX:1.6,minZ:5.8,maxZ:7.1},dirtLanes:[{minX:-2.4,maxX:-.4,minZ:7.1,maxZ:9},{minX:-7.8,maxX:-3.6,minZ:-2.6,maxZ:-1.3}],well:{x:-8.2,z:-6.8},outdoorStove:{x:-8.2,z:-3.6},gardenGreenhouse:{bounds:{minX:-5.6,maxX:-.6,minZ:-7.6,maxZ:-3.2}},chickenCoop:{x:2.6,z:-5.2},rootCellar:{x:7.8,z:-6.8},latrine:{x:6.6,z:-3.6},lookout:{x:9.6,z:-3.6,rotY:.25},generator:{x:-9.2,z:2},powerCables:[{id:"cable_kitchen_radio_h3",targetLabel:"Elverk → Kök & Radio",points:[{x:-9.2,z:2},{x:-7.5,z:2},{x:-7.5,z:1},{x:-3.8,z:1},{x:1.6,z:1}],wallPassThrough:{x:-6.8,z:1}},{id:"cable_freezer_h3",targetLabel:"Elverk → Frys i Förråd",points:[{x:-9.2,z:2},{x:-7.5,z:2},{x:-7.5,z:4.8},{x:-4.8,z:4.8}],wallPassThrough:{x:-6.8,z:4.8}}],frontFence:{z:8.4,xMin:-10.8,xMax:4.6,gateX:-1.4,gateWidth:3.2,leftReturnZ:-1.2},trees:[{x:-11.4,z:-8.6,kind:"spruce",scale:1.15},{x:-3.2,z:-9,kind:"birch",scale:1.1},{x:4.8,z:-8.8,kind:"spruce",scale:1.12},{x:11.4,z:-7.2,kind:"birch",scale:1.08},{x:11.8,z:2.4,kind:"birch",scale:1.05},{x:-11.6,z:6.2,kind:"spruce",scale:1}]},spawns:{player:{x:-1.4,z:4},erik:{x:-4.1,z:-2.4},cat:{x:1.4,z:.5},erikSpots:[{x:-4.1,z:-2.4},{x:-1.4,z:4},{x:1.4,z:.5},{x:-8.2,z:-5.2},{x:5.2,z:4},{x:-1.4,z:7.4}]}},Sh={id:"urban_1_hall",name:"Stadshus (Entréhall)",floorY:.22,wallHeight:2.75,yardBounds:{minX:-11.6,maxX:11.4,minZ:-8.6,maxZ:9.2},wallColor:14333568,trimColor:16249317,roofColor:8012846,groundStyle:"urban_cobble",availableBuildings:Oc,houseFootprints:[{minX:-9.6,maxX:-3.2,minZ:-6.6,maxZ:5.4},{minX:-3.2,maxX:9.2,minZ:-4.2,maxZ:5.4}],rooms:[{id:"flex_1",label:"Flexrum 1 (Sjukvrå)",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-9.6,maxX:-3.2,minZ:-6.6,maxZ:-.6},floorStyle:"wood",doorways:[{wall:"E",pos:-1.6,width:1.2}]},{id:"flex_2",label:"Flexrum 2 (Verkstad)",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:-9.6,maxX:-3.2,minZ:-.6,maxZ:5.4},floorStyle:"wood",doorways:[{wall:"E",pos:2.4,width:1.2}]},{id:"flex_3",label:"Flexrum 3 (Radio)",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:-3.2,maxX:3,minZ:-4.2,maxZ:.4},floorStyle:"wood",doorways:[{wall:"W",pos:-1.6,width:1.2},{wall:"N",pos:-.6,width:1.25,isExterior:!0},{wall:"E",pos:-1.2,width:1.2},{wall:"S",pos:-.1,width:1.25}]},{id:"hallway",label:"Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-3.2,maxX:3,minZ:.4,maxZ:5.4},floorStyle:"wood",doorways:[{wall:"N",pos:-.1,width:1.25},{wall:"W",pos:2.4,width:1.2},{wall:"E",pos:1.7,width:1.15},{wall:"E",pos:4.1,width:1.15},{wall:"S",pos:-.1,width:1.4,isExterior:!0}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:3,maxX:9.2,minZ:-4.2,maxZ:.4},floorStyle:"checkered",doorways:[{wall:"W",pos:-1.2,width:1.2}]},{id:"washroom",label:"Badrum (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:3,maxX:9.2,minZ:.4,maxZ:2.9},floorStyle:"tile",doorways:[{wall:"W",pos:1.7,width:1.15}]},{id:"flex_4",label:"Flexrum 4 (Förråd)",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:3,maxX:9.2,minZ:2.9,maxZ:5.4},floorStyle:"wood",doorways:[{wall:"W",pos:4.1,width:1.15}]}],outdoor:{urbanPatio:{minX:-3,maxX:9.4,minZ:-7.1,maxZ:-4.3},gardenGreenhouse:{bounds:{minX:-2.2,maxX:1.5,minZ:-6.8,maxZ:-5.4}},well:{x:2.8,z:-5.8},outdoorStove:{x:5.1,z:-5.8},generator:{x:8.1,z:-5.8},powerCables:[{id:"cable_kitchen_u1",targetLabel:"Elverk → Kök",points:[{x:8.1,z:-5.8},{x:6.6,z:-5.8},{x:6.6,z:-2.5}],wallPassThrough:{x:6.6,z:-4.2}},{id:"cable_radio_u1",targetLabel:"Elverk → Radiohörna",points:[{x:8.1,z:-5.8},{x:1.6,z:-5.8},{x:1.6,z:-2.5}],wallPassThrough:{x:1.6,z:-4.2}}],frontFence:{z:7.4,xMin:-10.2,xMax:9.8,gateX:-.1,gateWidth:3},trees:[]},spawns:{player:{x:-.1,z:2.8},erik:{x:1.2,z:-5.5},cat:{x:5.4,z:-1.8},erikSpots:[{x:1.2,z:-5.5},{x:-.1,z:2.8},{x:.2,z:-1.8},{x:5.4,z:-1.8},{x:-6.2,z:2.4},{x:-.1,z:6.3}]}},Mh={id:"urban_2_lshape",name:"Stadshus (L-form)",floorY:.22,wallHeight:2.75,yardBounds:{minX:-12,maxX:12.2,minZ:-8.4,maxZ:9.2},wallColor:13208436,trimColor:16183268,roofColor:4933186,groundStyle:"urban_cobble",availableBuildings:Oc,houseFootprints:[{minX:-10.4,maxX:5.2,minZ:-6.4,maxZ:-1.4},{minX:-5.4,maxX:5.2,minZ:-1.4,maxZ:6.2}],rooms:[{id:"flex_1",label:"Flexrum 1 (Sjukvrå)",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-10.4,maxX:-5.4,minZ:-6.4,maxZ:-1.4},floorStyle:"wood",doorways:[{wall:"E",pos:-3.8,width:1.2}]},{id:"flex_2",label:"Flexrum 2 (Radio)",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:-5.4,maxX:0,minZ:-6.4,maxZ:-1.4},floorStyle:"wood",doorways:[{wall:"W",pos:-3.8,width:1.2},{wall:"E",pos:-3.8,width:1.2},{wall:"S",pos:-2.7,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:0,maxX:5.2,minZ:-6.4,maxZ:-1.4},floorStyle:"checkered",doorways:[{wall:"W",pos:-3.8,width:1.2},{wall:"E",pos:-4.2,width:1.25,isExterior:!0}]},{id:"hallway",label:"L-Entréhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-5.4,maxX:0,minZ:-1.4,maxZ:1.8},floorStyle:"wood",doorways:[{wall:"W",pos:.2,width:1.35,isExterior:!0},{wall:"N",pos:-2.7,width:1.2},{wall:"E",pos:.2,width:1.15},{wall:"S",pos:-2.7,width:1.2}]},{id:"washroom",label:"Badrum (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:0,maxX:5.2,minZ:-1.4,maxZ:1.8},floorStyle:"tile",doorways:[{wall:"W",pos:.2,width:1.15}]},{id:"flex_3",label:"Flexrum 3 (Förråd)",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-5.4,maxX:0,minZ:1.8,maxZ:6.2},floorStyle:"wood",doorways:[{wall:"N",pos:-2.7,width:1.2},{wall:"E",pos:4,width:1.2}]},{id:"flex_4",label:"Flexrum 4 (Verkstad)",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:0,maxX:5.2,minZ:1.8,maxZ:6.2},floorStyle:"wood",doorways:[{wall:"W",pos:4,width:1.2}]}],outdoor:{urbanPatio:{minX:5.3,maxX:10.6,minZ:-6.4,maxZ:2.2},gardenGreenhouse:{bounds:{minX:6.2,maxX:9.8,minZ:-6,maxZ:-4.2}},outdoorStove:{x:7.2,z:-2.4},well:{x:9.2,z:-2.4},generator:{x:8.2,z:.8},powerCables:[{id:"cable_kitchen_radio_u2",targetLabel:"Elverk → Kök & Radio",points:[{x:8.2,z:.8},{x:8.2,z:-3},{x:2.6,z:-3},{x:-2.7,z:-3}],wallPassThrough:{x:5.2,z:-3}}],frontFence:{z:7.6,xMin:-10.8,xMax:10.8,gateX:-7.8,gateWidth:3},trees:[]},spawns:{player:{x:-2.7,z:.2},erik:{x:6.6,z:-3.6},cat:{x:2.4,z:-3.8},erikSpots:[{x:6.6,z:-3.6},{x:-2.7,z:.2},{x:2.4,z:-3.8},{x:-2.7,z:-3.6},{x:2.4,z:4},{x:-7.6,z:1.8}]}},wh={id:"urban_3_corridor",name:"Stadshus (Central hall)",floorY:.22,wallHeight:2.75,yardBounds:{minX:-12.4,maxX:12.2,minZ:-8.2,maxZ:9.2},wallColor:10136246,trimColor:16184042,roofColor:5391932,groundStyle:"urban_cobble",availableBuildings:Oc,houseFootprints:[{minX:-10.6,maxX:5.2,minZ:-6.2,maxZ:5.6}],rooms:[{id:"washroom",label:"Badrum (Fast)",kind:"fixed",defaultRole:"washroom",zone:"kitchen",bounds:{minX:-10.6,maxX:-5.4,minZ:-6.2,maxZ:-1.4},floorStyle:"tile",doorways:[{wall:"S",pos:-8,width:1.2}]},{id:"flex_1",label:"Flexrum 1 (Förråd)",kind:"flex",defaultRole:"storage_freezer",zone:"bedroom",bounds:{minX:-5.4,maxX:0,minZ:-6.2,maxZ:-1.4},floorStyle:"wood",doorways:[{wall:"S",pos:-2.7,width:1.2}]},{id:"flex_2",label:"Flexrum 2 (Radio)",kind:"flex",defaultRole:"radio",zone:"bedroom",bounds:{minX:0,maxX:5.2,minZ:-6.2,maxZ:-1.4},floorStyle:"wood",doorways:[{wall:"S",pos:2.6,width:1.2},{wall:"E",pos:-3.8,width:1.25,isExterior:!0}]},{id:"hallway",label:"Centralhall (Fast)",kind:"fixed",defaultRole:"hallway",zone:"kitchen",bounds:{minX:-10.6,maxX:5.2,minZ:-1.4,maxZ:.8},floorStyle:"wood",doorways:[{wall:"W",pos:-.3,width:1.4,isExterior:!0},{wall:"N",pos:-8,width:1.2},{wall:"N",pos:-2.7,width:1.2},{wall:"N",pos:2.6,width:1.2},{wall:"S",pos:-8,width:1.2},{wall:"S",pos:-2.7,width:1.2},{wall:"S",pos:2.6,width:1.2}]},{id:"flex_3",label:"Flexrum 3 (Sjukvrå)",kind:"flex",defaultRole:"infirmary",zone:"bedroom",bounds:{minX:-10.6,maxX:-5.4,minZ:.8,maxZ:5.6},floorStyle:"wood",doorways:[{wall:"N",pos:-8,width:1.2}]},{id:"flex_4",label:"Flexrum 4 (Verkstad)",kind:"flex",defaultRole:"workshop",zone:"workshop",bounds:{minX:-5.4,maxX:0,minZ:.8,maxZ:5.6},floorStyle:"wood",doorways:[{wall:"N",pos:-2.7,width:1.2}]},{id:"kitchen",label:"Kök (Fast)",kind:"fixed",defaultRole:"kitchen",zone:"kitchen",bounds:{minX:0,maxX:5.2,minZ:.8,maxZ:5.6},floorStyle:"checkered",doorways:[{wall:"N",pos:2.6,width:1.2}]}],outdoor:{urbanPatio:{minX:5.3,maxX:10.6,minZ:-6.2,maxZ:5.6},gardenGreenhouse:{bounds:{minX:6.2,maxX:9.8,minZ:-5.6,maxZ:-3.8}},outdoorStove:{x:7.2,z:-1.4},well:{x:9.2,z:-1.4},generator:{x:8.2,z:3.4},powerCables:[{id:"cable_kitchen_u3",targetLabel:"Elverk → Kök",points:[{x:8.2,z:3.4},{x:2.6,z:3.4}],wallPassThrough:{x:5.2,z:3.4}},{id:"cable_radio_u3",targetLabel:"Elverk → Radiohörna",points:[{x:8.2,z:3.4},{x:8.2,z:-2.6},{x:2.6,z:-2.6}],wallPassThrough:{x:5.2,z:-2.6}}],frontFence:{z:7.6,xMin:-11.4,xMax:10.8,gateX:-8.6,gateWidth:3},trees:[]},spawns:{player:{x:-2.7,z:-.3},erik:{x:6.6,z:-2.8},cat:{x:2.6,z:3},erikSpots:[{x:6.6,z:-2.8},{x:-2.7,z:-.3},{x:2.6,z:3},{x:2.6,z:-3.6},{x:-2.7,z:3},{x:-8,z:-.3}]}},N_={farm_1_courtyard:Hc,farm_2_hillside:xh,farm_3_stream:_h,house_1_villa:vh,house_2_bungalow:yh,house_3_veranda:bh,urban_1_hall:Sh,urban_2_lshape:Mh,urban_3_corridor:wh};function Js(n){return N_[n]??Hc}const Zi=[{id:"farm_1_courtyard",index:1,name:"Kringbyggd gård",shortName:"Kringbyggd gård",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster",icon:"🏡",ready:!0,tagline:"L-formad faluröd gård runt skyddad grusplan · Åker vänster · Kohage, hästhage, bastu & elverk",mirrorX:!1,yardButtonLabel:"Gård",features:{scale:"large",nearWater:!1,animalSlots:["kohage","hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["3 Flexrum","L-flygel Lada/Verkstad","Åker","Kohage","Hästhage","Hönsgård","Bastu","Jordkällare","Elverk + kablar"]},spawns:Hc.spawns,stationLabels:{wellLabel:"Stenbrunn",wellAction:"Hämta vatten",wellToast:"Pumpar upp friskt vatten ur stenbrunnen",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader",utekokLabel:"Ute-vedspis",utekokAction:"Laga mat ute",utekokToast:"Kokar varm mat på ute-vedspisen på gårdsplanen",utekokCold:"Uppgradera Ute-vedspis till T1/T2 i Byggnader"}},{id:"farm_2_hillside",index:2,name:"Sluttande småbruk",shortName:"Sluttande småbruk",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster",icon:"⛰️",ready:!0,tagline:"Boningshus på höjd med stenterrasser · Breda åkrar fram · Jordkällare i slänten · Bastu vid björkar",mirrorX:!1,yardButtonLabel:"Gård",features:{scale:"large",nearWater:!1,animalSlots:["kohage","hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["3 Flexrum","Lång lada bak/höger","Stenterrasser","Breda åkrar fram","Jordkällare i slänt","Kohage & Hästhage","Bastu vid björkar"]},spawns:xh.spawns,stationLabels:{wellLabel:"Handpumpsbrunn",wellAction:"Hämta vatten",wellToast:"Pumpar vatten vid den övre terrassen",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader",utekokLabel:"Ute-vedspis",utekokAction:"Laga mat ute",utekokToast:"Lagar mat på ute-vedspisen vid björkarna",utekokCold:"Uppgradera Ute-vedspis till T1/T2 i Byggnader"}},{id:"farm_3_stream",index:3,name:"Gård vid vattendrag",shortName:"Gård vid vattendrag",type:"bondgard",typeLabel:"Bondgård",region:"Landsbygden i väster · Nära vatten",icon:"🌊",ready:!0,tagline:"Glittrande bäck längs hela vänsterkanten · Vattenbrygga · Bevattnade åkrar · Lada & hagar höger",mirrorX:!1,yardButtonLabel:"Gård & Bäck",features:{scale:"large",nearWater:!0,animalSlots:["kohage","hasthage","honsgard"],builtInStoveDead:!0,additionSlots:["3 Flexrum","Nordisk bäck & Vattenbrygga","Bevattnade åkrar","Lada/Verkstad","Kohage & Hästhage","Bastu","Elverk + kablar"]},spawns:_h.spawns,stationLabels:{wellLabel:"Vattenbrygga & Brunn",wellAction:"Hämta råvatten",wellToast:"Hämtar råvatten från bäcken (kokas/filtreras)",wellCold:"Uppgradera Brunn/Pump till T1/T2 i Byggnader",utekokLabel:"Ute-vedspis",utekokAction:"Laga mat ute",utekokToast:"Kokar råvatten och lagar mat på ute-vedspisen",utekokCold:"Uppgradera Ute-vedspis till T1/T2 i Byggnader"}},{id:"house_1_villa",index:4,name:"Fristående villa",shortName:"Fristående villa",type:"hus",typeLabel:"Vanligt hus",region:"Samhället i mitten",icon:"🏠",ready:!0,tagline:"Central hall med 5 flexrum · Sidoträdgård höger med växthus, hönsgård, utkik & dold elverkskoppling",mirrorX:!1,yardButtonLabel:"Sidoträdgård",features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["5 Flexrum","Centralhall","Sidoträdgård","Växthus","Hönsgård","Utkikspost","Elverk"]},spawns:vh.spawns,stationLabels:{wellLabel:"Regntunnor / Handpump",wellAction:"Hämta vatten",wellToast:"Pumpar upp vatten i sidoträdgården",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader",utekokLabel:"Ute-vedspis",utekokAction:"Laga mat ute",utekokToast:"Kokar varm mat på ute-vedspisen utanför köksdörren",utekokCold:"Uppgradera Ute-vedspis till T1/T2 i Byggnader"}},{id:"house_2_bungalow",index:5,name:"L-formad bungalow",shortName:"L-formad bungalow",type:"hus",typeLabel:"Vanligt hus",region:"Samhället i mitten",icon:"🏘️",ready:!0,tagline:"L-formad planlösning runt skyddad innergård · 5 flexrum · Orange elkablar till kök, radio & frys",mirrorX:!1,yardButtonLabel:"Innergård",features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["5 Flexrum","Skyddad L-innergård","Växthus","Hönsgård","Elverk + kablar","Utkikspost"]},spawns:yh.spawns,stationLabels:{wellLabel:"Regntunnor / Handpump",wellAction:"Hämta vatten",wellToast:"Pumpar vatten på den skyddade innergården",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader",utekokLabel:"Ute-vedspis",utekokAction:"Laga mat ute",utekokToast:"Lagar mat på ute-vedspisen i L-fickan",utekokCold:"Uppgradera Ute-vedspis till T1/T2 i Byggnader"}},{id:"house_3_veranda",index:6,name:"Bred verandasstuga",shortName:"Verandasstuga",type:"hus",typeLabel:"Vanligt hus",region:"Samhället i mitten",icon:"🌲",ready:!0,tagline:"Bred tvåradig stuga med vit farstukvist · Hel bakgård i norr · Elverk med kablar på vänster sida",mirrorX:!1,yardButtonLabel:"Bakgård",features:{scale:"medium",nearWater:!1,animalSlots:["honsgard"],builtInStoveDead:!0,additionSlots:["5 Flexrum","Bakgård i norr","Veranda","Växthus","Hönsgård","Elverk + L-staket"]},spawns:bh.spawns,stationLabels:{wellLabel:"Handpumpsbrunn",wellAction:"Hämta vatten",wellToast:"Pumpar upp kallt vatten i bakgården",wellCold:"Uppgradera Brunn till T1/T2 i Byggnader",utekokLabel:"Ute-vedspis",utekokAction:"Laga mat ute",utekokToast:"Lagar mat på ute-vedspisen i bakgården",utekokCold:"Uppgradera Ute-vedspis till T1/T2 i Byggnader"}},{id:"urban_1_hall",index:7,name:"Stadshus (Entréhall)",shortName:"Stadshus Entréhall",type:"stadshus",typeLabel:"Hus i staden",region:"Staden i nordost",icon:"🏙️",ready:!0,tagline:"Enplans stadshus i ockraputs · Entréhall till alla rum · Norr-uteplats med odlingslådor, stormkök & elverk",mirrorX:!1,yardButtonLabel:"Uteplats",features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:["4 Flexrum","Entréhall","Uteplats i norr","Odlingslådor","Regntunnor","Elverk + kablar"]},spawns:Sh.spawns,stationLabels:{wellLabel:"Regntunnor / Vattendunkar",wellAction:"Hämta vatten",wellToast:"Tappar upp vatten på uteplatsen",wellCold:"Uppgradera Vatten i Byggnader",utekokLabel:"Stormkök",utekokAction:"Laga mat",utekokToast:"Kokar varm mat på stormköket på uteplatsen",utekokCold:"Uppgradera Stormkök i Byggnader"}},{id:"urban_2_lshape",index:8,name:"Stadshus (L-form)",shortName:"Stadshus L-form",type:"stadshus",typeLabel:"Hus i staden",region:"Staden i nordost",icon:"🏛️",ready:!0,tagline:"Enplans L-format hörnhus i terrakottaputs · Gatuentré i väster · Öster-sidoterrass med elverk & kablar",mirrorX:!1,yardButtonLabel:"Sidogård",features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:["4 Flexrum","L-formad planlösning","Sidoterrass","Odlingslådor","Regntunnor","Elverk + kablar"]},spawns:Mh.spawns,stationLabels:{wellLabel:"Regntunnor / Vattendunkar",wellAction:"Hämta vatten",wellToast:"Hämtar vatten från regntunnorna på sidoterrassen",wellCold:"Uppgradera Vatten i Byggnader",utekokLabel:"Stormkök",utekokAction:"Laga mat",utekokToast:"Lagar mat på stormköket på sidoterrassen",utekokCold:"Uppgradera Stormkök i Byggnader"}},{id:"urban_3_corridor",index:9,name:"Stadshus (Central hall)",shortName:"Stadshus Central hall",type:"stadshus",typeLabel:"Hus i staden",region:"Staden i nordost",icon:"🏪",ready:!0,tagline:"Enplans stadshus i duvblå puts · Lång central hall (3+3 rum) · Stadsbakgård med odlingslådor & elverk",mirrorX:!1,yardButtonLabel:"Bakgård",features:{scale:"small",nearWater:!1,animalSlots:[],builtInStoveDead:!0,additionSlots:["4 Flexrum","Central hall (3+3 rum)","Stadsbakgård","Odlingslådor","Vattendunkar","Elverk + kablar"]},spawns:wh.spawns,stationLabels:{wellLabel:"Regntunnor / Vattendunkar",wellAction:"Hämta vatten",wellToast:"Hämtar vatten från vattendunkarna på bakgården",wellCold:"Uppgradera Vatten i Byggnader",utekokLabel:"Stormkök",utekokAction:"Laga mat",utekokToast:"Lagar varm mat på stormköket på stadsbakgården",utekokCold:"Uppgradera Stormkök i Byggnader"}}],uu=Object.fromEntries(Zi.map(n=>[n.id,n]));function Os(n){return n&&n in uu?uu[n]:Zi[0]}function Eh(n,e){const t=Zi.filter(r=>r.ready);if(t.length===0)return Zi[0];const i=Math.max(0,t.findIndex(r=>r.id===n));return t[(i+e+t.length)%t.length]}const B_=[{label:"Bondgård (3)",region:"Landsbygden i väster",bases:Zi.filter(n=>n.type==="bondgard")},{label:"Vanligt hus (3)",region:"Samhället i mitten",bases:Zi.filter(n=>n.type==="hus")},{label:"Hus i staden (3)",region:"Staden i nordost",bases:Zi.filter(n=>n.type==="stadshus")}],Th=10,O_=20,Ah=30,H_=31,G_=40,Rh=10,X_=15,Ch=18;function Tt(n){return Math.round(n*1e3)/1e3}function eo(n){const e=[];let t=n;for(;t;)e.push(t),t=t.parent;for(let i=e.length-1;i>=0;i--)e[i].updateMatrix(),e[i].updateMatrixWorld(!0);return new us().setFromObject(n)}function Gc(n){return{minX:Tt(n.min.x),maxX:Tt(n.max.x),minY:Tt(n.min.y),maxY:Tt(n.max.y),minZ:Tt(n.min.z),maxZ:Tt(n.max.z)}}function ls(n,e,t=e){for(const i of n)i.traverse(r=>{if(r instanceof xt){const s=Array.isArray(r.material)?r.material[0]:r.material,o=!!(s&&s.transparent&&(!("alphaTest"in s)||s.alphaTest===0));r.renderOrder=o?t:e}else r instanceof ja&&(r.renderOrder=t)})}function $r(n){const e=eo(n.seatMesh),t={x:Tt((e.min.x+e.max.x)*.5),z:Tt((e.min.z+e.max.z)*.5)},i=Tt(e.max.y),r=Math.max(.25,e.max.x-e.min.x);let s,o=null;n.tableMesh?(o=eo(n.tableMesh),s={x:Tt((o.min.x+o.max.x)*.5),z:Tt((o.min.z+o.max.z)*.5)}):n.tableCenter?s={x:Tt(n.tableCenter.x),z:Tt(n.tableCenter.z)}:s={x:Tt(t.x+1),z:t.z};const l=n.seatFacing??"side",c=s.x<t.x,d=c?-1:1;let u=0;if(l==="side"){const p=n.tuckFraction??.22;let L=r*p;if(o){const k=c?o.max.x:o.min.x,T=Math.abs(k-t.x);L=Math.min(L,Math.max(0,T-.26))}u=Tt(d*L)}const h=n.defaultHipOffset??.44,f=n.zBias??(l==="north"?-.04:.08),m={x:Tt(t.x+u),y:Tt(i-h),z:Tt(t.z+f)},_=n.backMeshes??[],S=n.tableTopMeshes??[];ls(_,l==="north"?G_:Th),ls(S,Ah,H_);const g=l==="north"?{x:t.x,z:Tt(e.max.z+.16)}:{x:t.x,z:t.z};return{kind:"seat",id:n.id,tier:n.tier??0,seatFacing:l,seatCenter:t,seatTopY:i,tableCenter:s,facingFlipX:c,tuckOffsetX:u,anchorPos:m,standPos:g,faceTarget:{x:s.x,z:s.z},bounds:Gc(e),backMeshes:_,tableTopMeshes:S}}function pr(n){const e=eo(n.worktopMesh),t={x:Tt((e.min.x+e.max.x)*.5),z:Tt((e.min.z+e.max.z)*.5)},i=Tt(e.max.y),r=n.standClearance??.62,s=n.lateralOffset??0;let o=t.x,l=t.z;switch(n.standSide){case"front":o=t.x+s,l=e.max.z+r;break;case"back":o=t.x+s,l=e.min.z-r;break;case"left":o=e.min.x-r,l=t.z+s;break;case"right":o=e.max.x+r,l=t.z+s;break}n.minStandZ!==void 0&&(l=Math.max(n.minStandZ,l)),n.maxStandZ!==void 0&&(l=Math.min(n.maxStandZ,l));const c={x:Tt(o),z:Tt(l)},d=t.x<c.x,u=n.activeRenderOrder??X_,h=n.backMeshes??[],f=n.frontMeshes??[];return ls(h,Rh),ls(f,Ch),{kind:"worktop",id:n.id,tier:n.tier??0,worktopCenter:t,worktopY:i,standSide:n.standSide,standPos:c,faceTarget:{x:t.x,z:t.z},facingFlipX:d,activeRenderOrder:u,bounds:Gc(e),backMeshes:h,frontMeshes:f}}class V_{constructor(){ze(this,"seats",new Map);ze(this,"worktops",new Map);ze(this,"seatCache",new Map);ze(this,"worktopCache",new Map);ze(this,"activeTierBySurface",new Map);ze(this,"beds",new Map);ze(this,"bedCache",new Map)}registerSeatSurface(e){const t=e.tier??0;let i=this.seats.get(e.id);i||(i=new Map,this.seats.set(e.id,i)),i.set(t,e),this.activeTierBySurface.has(e.id)||this.activeTierBySurface.set(e.id,t);const r=$r(e);return this.seatCache.set(`${e.id}:${t}`,r),r}registerWorktopSurface(e){const t=e.tier??0;let i=this.worktops.get(e.id);i||(i=new Map,this.worktops.set(e.id,i)),i.set(t,e),this.activeTierBySurface.has(e.id)||this.activeTierBySurface.set(e.id,t);const r=pr(e);return this.worktopCache.set(`${e.id}:${t}`,r),r}setActiveTierForIds(e,t){for(const i of e){this.activeTierBySurface.set(i,t);const r=this.resolveSeatOpts(i,t);r&&this.seatCache.set(`${i}:${r.tier??0}`,$r(r));const s=this.resolveWorktopOpts(i,t);s&&this.worktopCache.set(`${i}:${s.tier??0}`,pr(s))}}resolveSeatOpts(e,t){const i=this.seats.get(e);if(!i||i.size===0)return null;const r=t??this.activeTierBySurface.get(e)??0;if(i.has(r))return i.get(r);const s=[...i.keys()].sort((l,c)=>l-c);let o=s[0];for(const l of s)l<=r&&(o=l);return i.get(o)}resolveWorktopOpts(e,t){const i=this.worktops.get(e);if(!i||i.size===0)return null;const r=t??this.activeTierBySurface.get(e)??0;if(i.has(r))return i.get(r);const s=[...i.keys()].sort((l,c)=>l-c);let o=s[0];for(const l of s)l<=r&&(o=l);return i.get(o)}getSeat(e,t){const i=this.resolveSeatOpts(e,t);if(!i)return null;const r=`${e}:${i.tier??0}`;let s=this.seatCache.get(r);return s||(s=$r(i),this.seatCache.set(r,s)),s}getWorktop(e,t){const i=this.resolveWorktopOpts(e,t);if(!i)return null;const r=`${e}:${i.tier??0}`;let s=this.worktopCache.get(r);return s||(s=pr(i),this.worktopCache.set(r,s)),s}refreshAll(){var e;for(const t of this.seats.keys()){const i=this.resolveSeatOpts(t);i&&this.seatCache.set(`${t}:${i.tier??0}`,$r(i))}for(const t of this.worktops.keys()){const i=this.resolveWorktopOpts(t);i&&this.worktopCache.set(`${t}:${i.tier??0}`,pr(i))}for(const t of this.beds.keys())this.bedCache.delete(`${t}:${((e=this.getBed(t))==null?void 0:e.tier)??0}`)}registerBedSurface(e){const t=e.tier??0;let i=this.beds.get(e.id);i||(i=new Map,this.beds.set(e.id,i)),i.set(t,e),this.activeTierBySurface.has(e.id)||this.activeTierBySurface.set(e.id,t);const r=hc(e);return this.bedCache.set(`${e.id}:${t}`,r),r}getBed(e,t){const i=this.beds.get(e);if(!i||i.size===0)return null;const r=t??this.activeTierBySurface.get(e)??0;let s=i.get(r);if(!s){const c=[...i.keys()].sort((u,h)=>u-h);let d=c[0];for(const u of c)u<=r&&(d=u);s=i.get(d)}const o=`${e}:${s.tier??0}`;let l=this.bedCache.get(o);return l||(l=hc(s),this.bedCache.set(o,l)),l}getDebugSummary(){const e={};for(const t of this.seats.keys()){const i=this.getSeat(t);i&&(e[t]={kind:"seat",id:i.id,tier:i.tier,seatTopY:i.seatTopY,anchorPos:{...i.anchorPos},standPos:{...i.standPos},facingFlipX:i.facingFlipX,tuckOffsetX:i.tuckOffsetX,bounds:{...i.bounds},layerOrders:{back:Th,character:O_,front:Ah}})}for(const t of this.worktops.keys()){const i=this.getWorktop(t);i&&(e[t]={kind:"worktop",id:i.id,tier:i.tier,worktopY:i.worktopY,anchorPos:{x:i.standPos.x,y:i.worktopY,z:i.standPos.z},standPos:{...i.standPos},facingFlipX:i.facingFlipX,standSide:i.standSide,bounds:{...i.bounds},layerOrders:{back:Rh,character:i.activeRenderOrder,front:Ch}})}for(const t of this.beds.keys()){const i=this.getBed(t);i&&(e[t]={kind:"bed",id:i.id,tier:i.tier,seatTopY:i.mattressTopY,anchorPos:{x:i.mattressCenter.x,y:i.mattressTopY,z:i.mattressCenter.z},standPos:{...i.standPos},facingFlipX:i.headSide==="right",bounds:{...i.bounds},layerOrders:{back:uc,character:Ph,front:Lh}})}return e}}const uc=10,Ph=20,Lh=30;function hc(n){const e=eo(n.mattressMesh),t={x:Tt((e.min.x+e.max.x)*.5),z:Tt((e.min.z+e.max.z)*.5)},i=e.max.x-e.min.x,r=n.headSide??"right",s=r==="right"?-1:1,o=n.standLateral??s*i*.35,l=n.standClearance??.42;return ls(n.backMeshes??[],uc),ls([n.mattressMesh],uc),{kind:"bed",id:n.id,tier:n.tier??0,mattressCenter:t,mattressTopY:Tt(e.max.y),headSide:r,standPos:{x:Tt(t.x+o),z:Tt(e.max.z+l)},faceTarget:{...t},bounds:Gc(e),backMeshes:[n.mattressMesh,...n.backMeshes??[]],frontMeshes:n.frontMeshes??[]}}const ka=new WeakMap,Es=new Map,qo=new Map;function W_(n,e){for(const t of n)t.traverse(i=>{if(!(i instanceof xt)&&!(i instanceof ja))return;const r=(Array.isArray(i.material)?i.material:[i.material]).filter(o=>!!o&&o.side!==yn);if(r.length===0)return;const s=ka.has(i);if(e&&!s){ka.set(i,i.renderOrder),i.renderOrder=Lh;for(const o of r){const l=Es.get(o)??0;l===0&&qo.set(o,o.depthTest),Es.set(o,l+1),o.depthTest=!1}}else if(!e&&s){i.renderOrder=ka.get(i),ka.delete(i);for(const o of r){const l=(Es.get(o)??1)-1;l<=0?(Es.delete(o),o.depthTest=qo.get(o)??!0,qo.delete(o)):Es.set(o,l)}}})}function Z_(n,e,t,i){var l;if(e.setSeatSandwichMode(t,Ph),W_(n.frontMeshes,t),(l=e.setShadowVisible)==null||l.call(e,!t),!t)return;const r=1.88,o=(.3125-.5)*r+.43*r;e.group.position.set(Tt(n.mattressCenter.x+.06),Tt(n.mattressTopY-o-.08),Tt(n.mattressCenter.z+.34)),e.setFlipX(n.headSide==="right")}let li=null,fc=new Map,pc=new Map,dr=[],Va=[],Xc=[];const Fi=.22;function so(n,e){return n.x>=e.minX&&n.x<=e.maxX&&n.z>=e.minZ&&n.z<=e.maxZ}function mc(n,e){return{x:Math.max(e.minX,Math.min(e.maxX,n.x)),z:Math.max(e.minZ,Math.min(e.maxZ,n.z))}}function kh(n,e){return Math.hypot(n.x-e.x,n.z-e.z)}function Y_(n,e,t){let i=0,r=1;const s=e.x-n.x,o=e.z-n.z,l=[[-s,n.x-t.minX],[s,t.maxX-n.x],[-o,n.z-t.minZ],[o,t.maxZ-n.z]];for(const[c,d]of l)if(Math.abs(c)<1e-8){if(d<0)return!1}else{const u=d/c;if(c<0){if(u>r)return!1;u>i&&(i=u)}else{if(u<i)return!1;u<r&&(r=u)}}return i<=r}function Da(n,e,t){let i=[[n,e]];for(const r of t){const s=r.pos-r.width*.5-.08,o=r.pos+r.width*.5+.08,l=[];for(const[c,d]of i)o<=c||s>=d?l.push([c,d]):(s>c+.12&&l.push([c,s]),o<d-.12&&l.push([o,d]));i=l}return i}function q_(n){if(li=n,fc=new Map,pc=new Map,dr=[],Va=[],Xc=[],!n)return;for(const t of n.rooms){fc.set(t.id,t);const i=Math.min(.42,(t.bounds.maxX-t.bounds.minX)*.22),r=Math.min(.55,(t.bounds.maxZ-t.bounds.minZ)*.24),s=Math.min(.36,(t.bounds.maxZ-t.bounds.minZ)*.2);pc.set(t.id,{minX:t.bounds.minX+i,maxX:t.bounds.maxX-i,minZ:t.bounds.minZ+r,maxZ:t.bounds.maxZ-s});const o=t.doorways.filter(u=>u.wall==="N");for(const[u,h]of Da(t.bounds.minX,t.bounds.maxX,o))dr.push({name:t.id+"-wall-N",rect:{minX:u,maxX:h,minZ:t.bounds.minZ-Fi,maxZ:t.bounds.minZ+Fi}});const l=t.doorways.filter(u=>u.wall==="S");for(const[u,h]of Da(t.bounds.minX,t.bounds.maxX,l))dr.push({name:t.id+"-wall-S",rect:{minX:u,maxX:h,minZ:t.bounds.maxZ-Fi,maxZ:t.bounds.maxZ+Fi}});const c=t.doorways.filter(u=>u.wall==="W");for(const[u,h]of Da(t.bounds.minZ,t.bounds.maxZ,c))dr.push({name:t.id+"-wall-W",rect:{minX:t.bounds.minX-Fi,maxX:t.bounds.minX+Fi,minZ:u,maxZ:h}});const d=t.doorways.filter(u=>u.wall==="E");for(const[u,h]of Da(t.bounds.minZ,t.bounds.maxZ,d))dr.push({name:t.id+"-wall-E",rect:{minX:t.bounds.maxX-Fi,maxX:t.bounds.maxX+Fi,minZ:u,maxZ:h}})}const e=new Set;for(const t of n.rooms)for(const i of t.doorways){let r,s,o;const c=i.isExterior?1.15:.55;if(i.wall==="N"?(r={x:i.pos,z:t.bounds.minZ},s={x:i.pos,z:t.bounds.minZ+.55},o={x:i.pos,z:t.bounds.minZ-c}):i.wall==="S"?(r={x:i.pos,z:t.bounds.maxZ},s={x:i.pos,z:t.bounds.maxZ-.55},o={x:i.pos,z:t.bounds.maxZ+c}):i.wall==="W"?(r={x:t.bounds.minX,z:i.pos},s={x:t.bounds.minX+.55,z:i.pos},o={x:t.bounds.minX-c,z:i.pos}):(r={x:t.bounds.maxX,z:i.pos},s={x:t.bounds.maxX-.55,z:i.pos},o={x:t.bounds.maxX+c,z:i.pos}),i.isExterior)Va.push({roomA:t.id,roomB:"yard",pointA:s,mid:r,pointB:o});else{const d=Vc(o);if(d&&d!==t.id){const u=[t.id,d].sort().join("|")+"@"+Math.round(r.x*10)+","+Math.round(r.z*10);e.has(u)||(e.add(u),Va.push({roomA:t.id,roomB:d,pointA:s,mid:r,pointB:o}))}}}}function $_(n){Xc=n}function Vc(n){if(!li)return null;for(const e of li.rooms)if(so(n,e.bounds))return e.id;return null}function ao(n){const e=Vc(n);if(e){const t=fc.get(e);if(t)return t.zone}return"yard"}function hu(n){for(const e of dr)if(so(n,e.rect))return e.name;return null}function Hs(n,e=!1){let t=n.x,i=n.z;for(const r of dr){const s=r.rect;if(t>=s.minX&&t<=s.maxX&&i>=s.minZ&&i<=s.maxZ){const o=Math.abs(t-s.minX),l=Math.abs(s.maxX-t),c=Math.abs(i-s.minZ),d=Math.abs(s.maxZ-i),u=Math.min(o,l,c,d);u===d?i=s.maxZ+.05:u===c?i=s.minZ-.05:u===o?t=s.minX-.05:t=s.maxX+.05}}for(const r of Xc)if(t>=r.minX&&t<=r.maxX&&i>=r.minZ&&i<=r.maxZ){const s=Math.abs(t-r.minX),o=Math.abs(r.maxX-t),l=Math.abs(i-r.minZ),c=Math.abs(r.maxZ-i),d=Math.min(s,o,l,c);d===c?i=r.maxZ+.05:d===l?i=r.minZ-.05:d===s?t=r.minX-.05:t=r.maxX+.05}return{x:t,z:i}}function fu(n,e,t){for(const i of t)if(Y_(n,e,i))return!0;return!1}function $o(n,e){if(!li)return[e];const t=li.houseFootprints;if(!fu(n,e,t))return[e];const i=[],r=.95;for(const f of t){const m=[{x:f.minX-r,z:f.minZ-r},{x:f.maxX+r,z:f.minZ-r},{x:f.minX-r,z:f.maxZ+r},{x:f.maxX+r,z:f.maxZ+r}];for(const _ of m)t.some(S=>so(_,S))||i.push(mc(_,li.yardBounds))}const s=[n,...i,e],o=s.length,l=new Array(o).fill(1/0),c=new Array(o).fill(-1),d=new Array(o).fill(!1);l[0]=0;for(let f=0;f<o;f++){let m=-1;for(let _=0;_<o;_++)!d[_]&&(m===-1||l[_]<l[m])&&(m=_);if(m===-1||l[m]===1/0)break;d[m]=!0;for(let _=0;_<o;_++){if(d[_]||m===_||fu(s[m],s[_],t))continue;const S=l[m]+kh(s[m],s[_]);S<l[_]&&(l[_]=S,c[_]=m)}}if(c[o-1]===-1)return[e];const u=[];let h=o-1;for(;h!==0&&h!==-1;)u.push(s[h]),h=c[h];return u.reverse(),u}function pu(n){if(!li)return{point:n,nodeId:"yard"};const e=Vc(n);if(e){const i=pc.get(e);return{point:Hs(mc(n,i)),nodeId:e}}let t=mc(n,li.yardBounds);for(const i of li.houseFootprints)if(so(t,i)){const r=Math.abs(t.x-i.minX),s=Math.abs(i.maxX-t.x),o=Math.abs(t.z-i.minZ),l=Math.abs(i.maxZ-t.z),c=Math.min(r,s,o,l);c===r?t.x=i.minX-.35:c===s?t.x=i.maxX+.35:c===o?t.z=i.minZ-.35:t.z=i.maxZ+.35}return{point:Hs(t),nodeId:"yard"}}function K_(n,e,t=!1){if(!li)return[e];const i=pu(n),r=pu(e);if(i.nodeId===r.nodeId)return i.nodeId==="yard"?$o(i.point,r.point):[r.point];const s=[{node:i.nodeId,steps:[]}],o=new Set([i.nodeId]);let l=null;for(;s.length>0;){const f=s.shift();if(f.node===r.nodeId){l=f.steps;break}for(const m of Va){let _=null,S=!0;m.roomA===f.node?(_=m.roomB,S=!0):m.roomB===f.node&&(_=m.roomA,S=!1),_&&!o.has(_)&&(o.add(_),s.push({node:_,steps:[...f.steps,{portal:m,forward:S}]}))}}if(!l)return[r.point];const c=[];let d=i.point,u=i.nodeId;for(const f of l){const m=f.forward?f.portal.pointA:f.portal.pointB,_=f.forward?f.portal.pointB:f.portal.pointA;u==="yard"?c.push(...$o(d,m)):c.push(m),c.push(f.portal.mid),c.push(_),d=_,u=f.forward?f.portal.roomB:f.portal.roomA}r.nodeId==="yard"?c.push(...$o(d,r.point)):c.push(r.point);const h=[];for(const f of c){const m=h[h.length-1];(!m||kh(m,f)>.08)&&h.push(f)}return h.length>0?h:[r.point]}const Hi=K_,Ts=new B;function Fn(n,e,t,i,r,s){const o=2*Math.PI*r/4,l=Math.max(s-2*r,0),c=Math.PI/4;Ts.copy(e),Ts[i]=0,Ts.normalize();const d=.5*o/(o+l),u=1-Ts.angleTo(n)/c;return Math.sign(Ts[t])===1?u*d:l/(o+l)+d+d*(1-u)}class j_ extends Ri{constructor(e=1,t=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,i/2,s),super(1,1,1,r,r,r),r===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new B,c=new B,d=new B(e,t,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,_=new B,S=.5/r;for(let g=0,p=0;g<u.length;g+=3,p+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*S,c.y-=Math.sign(c.y)*S,c.z-=Math.sign(c.z)*S,c.normalize(),u[g+0]=d.x*Math.sign(l.x)+c.x*s,u[g+1]=d.y*Math.sign(l.y)+c.y*s,u[g+2]=d.z*Math.sign(l.z)+c.z*s,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/m)){case 0:_.set(1,0,0),f[p+0]=Fn(_,c,"z","y",s,i),f[p+1]=1-Fn(_,c,"y","z",s,t);break;case 1:_.set(-1,0,0),f[p+0]=1-Fn(_,c,"z","y",s,i),f[p+1]=1-Fn(_,c,"y","z",s,t);break;case 2:_.set(0,1,0),f[p+0]=1-Fn(_,c,"x","z",s,e),f[p+1]=Fn(_,c,"z","x",s,i);break;case 3:_.set(0,-1,0),f[p+0]=1-Fn(_,c,"x","z",s,e),f[p+1]=1-Fn(_,c,"z","x",s,i);break;case 4:_.set(0,0,1),f[p+0]=1-Fn(_,c,"x","y",s,e),f[p+1]=1-Fn(_,c,"y","x",s,t);break;case 5:_.set(0,0,-1),f[p+0]=Fn(_,c,"x","y",s,e),f[p+1]=1-Fn(_,c,"y","x",s,t);break}}}new Dc({color:3876632,transparent:!0,opacity:.22});function Rt(n,e=16777215,t=.88,i=.04){return new xi({map:n??void 0,color:e,roughness:t,metalness:i})}function we(n,e,t,i,r=0,s=0,o=0,l,c=!0,d=!0){const u=Math.min(n,e,t),h=Math.min(l??u*.14,u*.35),f=h>.008?new j_(n,e,t,2,h):new Ri(n,e,t),m=new xt(f,i);return m.position.set(r,s,o),m.castShadow=c,m.receiveShadow=d,m}function dn(n,e,t,i,r,s=0,o=0,l=0,c=!0){const d=new xt(new Ys(n,e,t,i),r);return d.position.set(s,o,l),d.castShadow=c,d.receiveShadow=!0,d}function zt(n,e,t=0,i=0,r=0,s=1,o=1,l=1,c=!0){const d=new xt(new js(n,12,10),e);return d.position.set(t,i,r),d.scale.set(s,o,l),d.castShadow=c,d.receiveShadow=!0,d}function J_(n,e=1.25,t=1.05,i=!0){const r=new Pt,s=Rt(n.cleanPlaster,16249574,.82),o=new xi({color:14676216,emissive:16770216,emissiveIntensity:.35,roughness:.2,metalness:.08}),l=Rt(n.curtainCheck,16777215,.92),c=Rt(n.woodFurniture,13082220,.85);r.add(we(e-.12,t-.12,.04,o,0,0,0,.01,!1,!1));const d=.08;if(r.add(we(e,d,.12,s,0,t*.5,.02,.015,!1)),r.add(we(e+.08,d*1.15,.18,c,0,-t*.5,.04,.015,!1)),r.add(we(d,t,.12,s,-e*.5,0,.02,.015,!1)),r.add(we(d,t,.12,s,e*.5,0,.02,.015,!1)),r.add(we(.04,t-.08,.07,s,0,0,.025,.008,!1)),r.add(we(e-.08,.04,.07,s,0,.05,.025,.008,!1)),i){const u=Rt(n.darkWood,6044708,.85);r.add(dn(.022,.022,e+.32,8,u,0,t*.5+.08,.09,!1).rotateZ(Math.PI/2));for(const _ of[-1,1]){const S=we(e*.24,t*.92,.05,l,_*(e*.41),-.02,.09,.02,!1);r.add(S)}const h=Rt(null,12081722,.86),f=Rt(null,4749884,.9),m=Rt(null,14170930,.82);r.add(dn(.07,.055,.1,8,h,0,-t*.5+.08,.11,!1)),r.add(zt(.085,f,0,-t*.5+.16,.11,1.3,.8,1,!1)),r.add(zt(.042,m,-.04,-t*.5+.22,.12,1,1,1,!1)),r.add(zt(.042,m,.045,-t*.5+.21,.1,1,1,1,!1))}return r}function Q_(n,e,t=.72,i=.56){const r=new Pt,s=Rt(n.darkWood,7030312,.82),o=Rt(e==="cottage"?n.cottageArt:n.botanicalPrint,16777215,.9);return r.add(we(t+.09,i+.09,.04,s,0,0,0,.012,!1)),r.add(we(t,i,.02,o,0,0,.022,.005,!1,!1)),r}function mu(n,e,t,i,r=!1){const s=new Pt;s.position.set(e,0,t),s.rotation.y=i;const o=Rt(null,16183266,.9),l=Rt(null,r?10242860:3812388,.92),c=Rt(null,14985376,.85),d=Rt(null,15261384,.82),u=Rt(null,2826780,.95),h=new xt(new Gn(1.6,1),new Ot({map:n.contactShadow,transparent:!0,opacity:.42,depthWrite:!1}));h.rotation.x=-Math.PI/2,h.position.y=.02,s.add(h);for(const[_,S]of[[-.44,-.21],[.42,-.21],[-.44,.21],[.42,.21]])s.add(dn(.065,.055,.56,8,o,_,.3,S)),s.add(dn(.058,.064,.08,8,u,_,.04,S,!1));s.add(zt(.42,o,0,.8,0,1.65,.92,.88)),s.add(zt(.34,l,-.18,.88,.03,1.15,.88,.92,!1)),s.add(zt(.28,l,.34,.84,-.04,.95,.85,.92,!1)),s.add(zt(.14,c,-.26,.49,0,1.1,.78,.95,!1));const f=dn(.19,.24,.42,10,o,.62,.9,0);f.rotation.z=-.58,s.add(f),s.add(zt(.22,l,.84,1,0,1.25,.96,.92)),s.add(zt(.15,c,1.06,.92,0,.85,.82,1.05,!1));for(const _ of[-1,1]){const S=zt(.075,l,.78,1.08,_*.23,.65,.45,1.35,!1);s.add(S);const g=dn(.014,.032,.16,6,d,.78,1.19,_*.13,!1);g.rotation.x=_*.32,s.add(g)}const m=dn(.025,.018,.48,6,o,-.72,.66,0,!1);return m.rotation.z=.28,s.add(m),s.add(zt(.055,l,-.79,.44,0,.8,1.3,.8,!1)),s}function e1(n,e,t,i){const r=new Pt;r.position.set(e,0,t),r.rotation.y=i;const s=Rt(null,8867116,.86),o=Rt(null,6895902,.88),l=Rt(null,2890256,.92),c=Rt(null,15919320,.88),d=Rt(null,2235158,.95),u=new xt(new Gn(1.75,1),new Ot({map:n.contactShadow,transparent:!0,opacity:.42,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.y=.02,r.add(u);for(const[_,S]of[[-.48,-.19],[.46,-.19],[-.48,.19],[.46,.19]])r.add(dn(.06,.048,.76,8,o,_,.4,S)),r.add(dn(.052,.06,.09,8,d,_,.045,S,!1));r.add(zt(.38,s,0,.96,0,1.78,.88,.78)),r.add(zt(.34,s,-.42,.98,0,1.05,.95,.82,!1));const h=dn(.15,.24,.72,10,s,.62,1.32,0);h.rotation.z=-.45,r.add(h);const f=zt(.17,s,.94,1.54,0,1.65,.85,.78);f.rotation.z=-.35,r.add(f),r.add(zt(.08,c,1.12,1.48,0,.8,.7,.75,!1));for(const _ of[-1,1]){const S=new xt(new qs(.045,.14,6),s);S.position.set(.84,1.7,_*.09),r.add(S)}for(let _=0;_<4;_++)r.add(zt(.085,l,.46+_*.1,1.24+_*.13,0,.9,1.25,.65,!1));const m=dn(.06,.03,.68,8,l,-.78,.78,0);return m.rotation.z=.24,r.add(m),r}function Zr(n,e,t,i){const r=new Pt;r.position.set(n,0,e),r.rotation.y=t;const s=Rt(null,i,.9),o=Rt(null,13185318,.85),l=Rt(null,15444278,.85);r.add(zt(.16,s,0,.2,0,1.25,.92,.88)),r.add(zt(.09,s,.16,.34,0,1,1.05,.92)),r.add(zt(.042,o,.16,.44,0,1.2,.9,.55,!1));const c=new xt(new qs(.032,.09,6),l);return c.rotation.z=-Math.PI/2,c.position.set(.26,.33,0),r.add(c),r.add(zt(.08,s,-.17,.27,0,.7,1.15,.6,!1)),r}function t1(n,e,t,i,r,s){const o=new Pt;o.position.set(e,t,i);const l=Rt(n.castIronRelief,3882304,.62,.38),c=Rt(null,13935690,.35,.65),d=Rt(null,12084794,.4,.55),u=we(1.12,.88,.74,l,0,.44,0,.05);o.add(u),o.add(we(1.18,.07,.78,l,0,.89,0,.025));const h=dn(.018,.018,1.06,8,c,0,.82,.42,!1);h.rotation.z=Math.PI/2,o.add(h),o.add(we(.42,.36,.05,l,.22,.46,.37,.02,!1)),o.add(we(.32,.22,.05,l,-.26,.54,.37,.015,!1)),o.add(dn(.095,.11,2.05,10,l,-.28,1.92,-.2));for(const[f,m,_]of[[-.24,.02,.17],[.24,-.04,.15]])o.add(dn(_,_,.025,12,Rt(null,r?s?16750648:15229984:2500651,.5),f,.935,m,!1));return r&&(o.add(we(.24,.1,.04,new Ot({color:s?16754754:16739876}),-.26,.54,.39,.01,!1,!1)),o.add(zt(.14,d,.24,1.04,-.04,1,.82,1)),o.add(dn(.17,.15,.2,12,Rt(n.castIron,3487804,.55,.35),-.24,1.04,.02))),{group:o,bodyMesh:u}}function Ko(n,e,t,i,r=1){const s=new Pt;s.position.set(e,t,i),s.scale.setScalar(r);const o=Rt(null,10251836,.5,.35),l=new xi({color:16771256,emissive:16758872,emissiveIntensity:.75,roughness:.75});s.add(dn(.055,.075,.18,10,o,0,.09,0,!1)),s.add(dn(.085,.15,.18,12,l,0,.25,0,!1));const c=new xt(new Gn(.65,.65),new Ot({map:n.glowHalo,color:16764802,transparent:!0,opacity:.36,depthWrite:!1,blending:yl}));return c.position.set(0,.24,.04),s.add(c),s}function gu(n,e,t,i,r,s){const o=new Pt;o.position.set(e,0,t);const l=Rt(n.faluRed,10177336,.9),c=Rt(n.darkWood,6373929,.9),d=Rt(n.roofShingle,13149314,.88),u=Rt(null,14728290,.94);o.add(we(i,s,.16,l,0,s*.5,-r*.5,.02)),o.add(we(.16,s,r,l,-i*.5,s*.5,0,.02)),o.add(we(.16,s,r,l,i*.5,s*.5,0,.02));for(const f of[-i*.48,i*.48])o.add(we(.17,s*1.06,.17,c,f,s*.53,r*.46,.02));o.add(we(i+.15,.14,.14,c,0,s+.02,r*.46,.02));const h=we(i+.55,.15,r+.65,d,0,s+.16,.04,.03);return h.rotation.x=-.17,o.add(h),o.add(zt(.55,u,-.3,.32,-r*.16,1.5,.72,.95)),o.add(zt(.42,u,.55,.26,-r*.14,1.25,.65,.85)),o}const gc=new Dc({color:3876632,transparent:!0,opacity:.24});function fe(n,e=16777215,t=.9,i=.04){return new xi({map:n??void 0,color:e,roughness:t,metalness:i})}function se(n,e,t,i,r=0,s=0,o=0,l=!0,c=!0,d=!0){const u=new Ri(n,e,t),h=new xt(u,i);return h.position.set(r,s,o),h.castShadow=c,h.receiveShadow=d,l&&h.add(new sh(new zp(u),gc)),h}function it(n,e,t,i,r,s=0,o=0,l=0,c=!0){const d=new xt(new Ys(n,e,t,i),r);return d.position.set(s,o,l),d.castShadow=c,d.receiveShadow=!0,d}function jo(n){const e=new Set;for(n.traverse(t=>{if(t instanceof xt||t instanceof sh){t.geometry&&t.geometry.dispose();const i=t.material;Array.isArray(i)?i.forEach(r=>{r!==gc&&e.add(r)}):i&&i!==gc&&e.add(i)}}),e.forEach(t=>t.dispose());n.children.length>0;)n.remove(n.children[0])}function xu(n,e,t){let i=[[n,e]];for(const r of t){const s=r.pos-r.width*.5,o=r.pos+r.width*.5,l=[];for(const[c,d]of i)o<=c||s>=d?l.push([c,d]):(s>c+.06&&l.push([c,s]),o<d-.06&&l.push([o,d]));i=l}return i}function n1(n,e,t,i,r=1,s){const o=new Pt;if(o.position.set(e,0,t),o.scale.setScalar(r),i==="spruce"){o.add(it(.14,.22,1.8,7,fe(n.darkWood,6045224),0,.9,0));const l=fe(n.spruceFoliage,4943433,.94);for(let c=0;c<3;c++){const d=new xt(new qs(1.45-c*.32,1.85-c*.2,8),l);d.position.y=1.9+c*1.1,d.castShadow=!0,d.receiveShadow=!0,o.add(d),s.push({mesh:d,kind:"spruce"})}}else{o.add(it(.11,.16,2.5,7,fe(n.birchBark,15920610),0,1.25,0));const l=fe(n.birchFoliage,8299094,.92);for(const[c,d,u,h]of[[0,3,0,1.25],[-.65,2.55,.35,.85],[.6,2.6,-.25,.9]]){const f=new xt(new $s(h,1),l);f.position.set(c,d,u),f.castShadow=!0,f.receiveShadow=!0,o.add(f),s.push({mesh:f,kind:"birch"})}}return o}function Jo(n,e,t=1.6){const i=new Pt,r=1.05,s=1.8,o=(l,c,d,u,h=!1)=>{const f=Math.hypot(d-l,u-c),m=Math.max(2,Math.round(f/s));for(let g=0;g<=m;g++){const p=g/m,L=l+(d-l)*p,k=c+(u-c)*p;h&&Math.abs(p-.5)*f<t*.5||i.add(se(.11,r,.11,e,L,r*.5,k,!1))}const _=Math.atan2(u-c,d-l),S=(g,p)=>{const L=l+(d-l)*((g+p)*.5),k=c+(u-c)*((g+p)*.5),T=f*(p-g);if(!(T<.2))for(const G of[.42,.82]){const U=se(T,.08,.06,e,L,G,k,!1);U.rotation.y=-_,i.add(U)}};if(h&&f>t+.5){const g=t*.5/f;S(0,.5-g),S(.5+g,1)}else S(0,1)};return o(n.minX,n.minZ,n.maxX,n.minZ,!1),o(n.minX,n.maxZ,n.maxX,n.maxZ,!0),o(n.minX,n.minZ,n.minX,n.maxZ,!1),o(n.maxX,n.minZ,n.maxX,n.maxZ,!1),i}function i1(n,e,t="farm_1_courtyard",i,r){const s=Js(t),o=Os(t),l=new Pt;l.name="BlueprintWorld_"+s.id,q_(s);const c=[],d=[],u=[],h=new Map,f=new Map,m=new V_,_=new Map,S=new Map,g=new Map,p={},L=new Set,k=[],T=[],G=[];let U=null,z=null,C=null,y=[],w=0;const N={...Nn(2),...i??{}},q=new Map;for(const v of s.rooms)if(v.kind==="flex"){const E=r==null?void 0:r[v.id];q.set(v.id,{role:(E==null?void 0:E.role)??v.defaultRole,tier:(E==null?void 0:E.tier)??2})}const Y=s.groundStyle==="urban_cobble",ie=Y?fe(n.stoneFoundation,10196363,.95):fe(n.summerTerrain,s.groundStyle==="suburban_lawn"?14213828:16777215,.96),ne=s.groundStyle==="suburban_lawn"||Y?fe(n.cleanPlaster,s.wallColor,.88):fe(n.faluRed,s.wallColor,.9),Q=fe(n.cleanPlaster,s.trimColor,.84);fe(n.kitchenWallpaper,15391942,.9);const ue=s.groundStyle==="suburban_lawn"||Y?13939346:13215882,te=fe(n.roofShingle,ue,.88),ye=fe(n.stoneFoundation,11051156,.94),ce=fe(n.woodFurniture,13212776,.86),ge=fe(n.darkWood,10121288,.88),Oe=fe(n.castIron,3750976,.65,.35),Ct=fe(null,12098676,.96),ae=fe(null,9334602,.96),xe=fe(null,6045222,.98),Le=fe(null,6196282,.92),Ee=new xi({color:15755288,roughness:.55,metalness:.1,emissive:3674624,emissiveIntensity:.35}),Fe=new xt(new Gn(52,44),ie);if(Fe.rotation.x=-Math.PI/2,Fe.position.y=0,Fe.receiveShadow=!0,Fe.name="ground-plane",l.add(Fe),c.push(Fe),s.outdoor.courtyardRect){const v=s.outdoor.courtyardRect,E=v.maxX-v.minX,F=v.maxZ-v.minZ,I=s.groundStyle==="hillside"?.14:.02,P=se(E,.04,F,Ct,(v.minX+v.maxX)*.5,I,(v.minZ+v.maxZ)*.5,!1,!1,!0);l.add(P),c.push(P)}if(s.outdoor.porch){const v=s.outdoor.porch,E=v.maxX-v.minX,F=v.maxZ-v.minZ,I=(v.minX+v.maxX)*.5,P=(v.minZ+v.maxZ)*.5,re=se(E,s.floorY*.85,F,ce,I,s.floorY*.425,P,!0);l.add(re),c.push(re);for(const pe of[v.minX+.14,v.maxX-.14])l.add(se(.14,2.25,.14,Q,pe,s.floorY*.85+1.12,v.maxZ-.14,!1));l.add(se(E+.25,.12,F+.2,te,I,s.floorY*.85+2.26,P,!0)),l.add(se(1.5,.1,.36,ye,I,.05,v.maxZ+.18,!1))}if(s.groundStyle==="suburban_lawn"){const v=s.outdoor.frontFence.z+1.8;l.add(se(48,.03,2.6,fe(null,7105124,.94),0,.015,v,!1,!1,!0))}if(Y){const v=s.outdoor.frontFence.z+2.2;l.add(se(52,.03,3.4,fe(null,6052696,.94),0,.015,v,!1,!1,!0)),l.add(se(52,.05,1.3,fe(n.stoneFoundation,12104100,.92),0,.025,s.outdoor.frontFence.z+.65,!1,!1,!0));for(const I of[-10.6,10.6])l.add(it(.06,.09,3.3,8,Oe,I,1.65,s.outdoor.frontFence.z+.75)),l.add(zt(.2,new xi({color:16771252,emissive:16758861,emissiveIntensity:.85,roughness:.4}),I,3.42,s.outdoor.frontFence.z+.75,1,1.15,1,!1));const E=fe(n.cleanPlaster,12089954,.9),F=fe(n.cleanPlaster,13087882,.9);l.add(we(4.2,4.4,13.5,E,-15.4,2.2,-.8,.06)),l.add(we(4.6,.25,14,te,-15.4,4.5,-.8,.04)),l.add(we(4.2,4.2,13.5,F,15.4,2.1,-.8,.06)),l.add(we(4.6,.25,14,te,15.4,4.3,-.8,.04));for(let I=-10;I<=10;I+=2.8)l.add(zt(.75,fe(null,4943426,.94),I,.55,-8.8,1.4,.9,.85))}if(s.outdoor.urbanPatio){const v=s.outdoor.urbanPatio,E=v.maxX-v.minX,F=v.maxZ-v.minZ,I=(v.minX+v.maxX)*.5,P=(v.minZ+v.maxZ)*.5,re=we(E,.14,F,fe(n.storybookPine,12754548,.88),I,.07,P,.03,!1,!0);l.add(re),c.push(re);const pe=.72,oe=(be,me,ve,lt)=>{const tt=Math.hypot(ve-be,lt-me),Se=Math.atan2(lt-me,ve-be),ke=se(tt,.06,.06,Oe,(be+ve)*.5,pe,(me+lt)*.5,!1);ke.rotation.y=-Se,l.add(ke);const Ye=Math.max(2,Math.round(tt/1.4));for(let Je=0;Je<=Ye;Je++){const Qt=Je/Ye;l.add(se(.05,pe,.05,Oe,be+(ve-be)*Qt,pe*.5,me+(lt-me)*Qt,!1))}};oe(v.minX,v.minZ,v.maxX,v.minZ),oe(v.maxX,v.minZ,v.maxX,v.maxZ)}for(const v of s.outdoor.dirtLanes??[]){const E=v.maxX-v.minX,F=v.maxZ-v.minZ,I=se(E,.03,F,ae,(v.minX+v.maxX)*.5,.015,(v.minZ+v.maxZ)*.5,!1,!1,!0);l.add(I),c.push(I)}if(s.groundStyle==="hillside"){const v=se(24,.18,15.5,fe(n.summerTerrain,14209716,.96),-.5,.09,-4,!1,!1,!0);l.add(v),c.push(v)}if(s.outdoor.stoneTerraces){const v=fe(n.mossyStone,9407101,.95);for(const E of s.outdoor.stoneTerraces){const F=Math.hypot(E.x2-E.x1,E.z2-E.z1),I=Math.atan2(E.z2-E.z1,E.x2-E.x1),P=se(F,E.height,.55,v,(E.x1+E.x2)*.5,E.height*.5,(E.z1+E.z2)*.5,!0);P.rotation.y=-I,l.add(P)}}if(s.outdoor.streamCreek){const v=s.outdoor.streamCreek,E=v.xMax-v.xMin,F=v.zMax-v.zMin,I=(v.xMin+v.xMax)*.5,P=(v.zMin+v.zMax)*.5;l.add(se(E+1,.06,F,fe(n.mossyStone,6056024,.95),I,.01,P,!1,!1,!0));const re=new xi({color:3900584,roughness:.22,metalness:.18,emissive:1060932,emissiveIntensity:.3});U=new xt(new Gn(E,F),re),U.rotation.x=-Math.PI/2,U.position.set(I,.06,P),l.add(U);for(let pe=0;pe<14;pe++){const oe=v.zMin+1.5+pe*2,be=v.xMax-.15+(pe%3-1)*.22,me=new xt(new $s(.28+pe%3*.08,0),fe(n.mossyStone,8882562));me.position.set(be,.12,oe),me.scale.set(1.2,.55,1),l.add(me)}}for(const v of s.outdoor.trees)l.add(n1(n,v.x,v.z,v.kind,v.scale??1,k));const j=s.floorY,Ve=s.wallHeight,It=.22;for(const v of s.houseFootprints){const E=v.maxX-v.minX+.35,F=v.maxZ-v.minZ+.35;l.add(se(E,j,F,ye,(v.minX+v.maxX)*.5,j*.5,(v.minZ+v.maxZ)*.5,!0))}const Bt=(v,E)=>{const F=v.bounds,I=(F.minX+F.maxX)*.5,P=(F.minZ+F.maxZ)*.5,re=E==="N"?{x:I,z:F.minZ-.35}:E==="S"?{x:I,z:F.maxZ+.35}:E==="W"?{x:F.minX-.35,z:P}:{x:F.maxX+.35,z:P};return s.rooms.some(pe=>pe.id!==v.id&&re.x>=pe.bounds.minX&&re.x<=pe.bounds.maxX&&re.z>=pe.bounds.minZ&&re.z<=pe.bounds.maxZ)},gt={wood:fe(n.pineFloor,15258804,.88),checkered:fe(n.pineFloor,14206630,.85),tile:fe(n.stoneFoundation,13225928,.82),barn_plank:fe(n.dustyFloor,12097128,.94)},O=v=>v.kind==="barn"||v.defaultRole==="workshop"?fe(n.workshopWall,15919318,.9):v.defaultRole==="kitchen"?fe(n.kitchenWallpaper,16775404,.88):v.defaultRole==="hallway"||v.defaultRole==="washroom"?fe(n.entryWallpaper,16774888,.88):fe(n.bedroomWallpaper,16775406,.88),ln=new Set;for(const v of s.rooms){const E=v.bounds,F=E.maxX-E.minX,I=E.maxZ-E.minZ,P=(E.minX+E.maxX)*.5,re=(E.minZ+E.maxZ)*.5,pe=se(F,.06,I,gt[v.floorStyle],P,j,re,!1,!1,!0);if(pe.name="floor-"+v.id,l.add(pe),c.push(pe),v.floorStyle==="checkered"){const me=we(Math.min(2.6,F*.58),.016,Math.min(1.6,I*.44),fe(n.ragRug,16777215,.95),P,j+.038,re+.28,.008,!1,!0);l.add(me)}const oe=O(v),be=me=>{const ve=Bt(v,me);if(ve&&(me==="S"||me==="E"))return;const lt=me==="N"?E.minZ:me==="S"?E.maxZ:me==="W"?E.minX:E.maxX,tt=me+"_"+Math.round(lt*10)+"_"+v.id;if(ln.has(tt))return;ln.add(tt);const Se=v.doorways.filter(Je=>Je.wall===me),ke=!ve&&me==="S",Ye=ke?.62:ve?2.05:Ve;if(me==="N"||me==="S"){const Je=me==="N"?E.minZ:E.maxZ,Qt=xu(E.minX,E.maxX,Se),rn=ve?[Q,Q,Q,Q,oe,oe]:me==="N"?[ne,ne,Q,ne,oe,ne]:[ne,ne,Q,ne,ne,oe];for(const[_t,qt]of Qt){const en=qt-_t;if(en<.08)continue;const Lt=(_t+qt)*.5;if(l.add(se(en,Ye,It,rn,Lt,j+Ye*.5,Je,!0)),ke)l.add(we(en,.08,It+.06,Q,Lt,j+Ye+.03,Je,.02,!1));else if(!ve&&me==="N"&&en>=2){const Xt=J_(n,Math.min(1.25,en*.44),1.02,v.kind!=="barn");Xt.position.set(Lt,j+Ye*.58,Je+It*.42),l.add(Xt)}else if(ve&&me==="N"&&en>=1.8&&v.kind!=="barn"){const Xt=Q_(n,v.defaultRole==="kitchen"?"cottage":"botanical",.68,.52);Xt.position.set(Lt,j+1.48,Je+It*.52),l.add(Xt)}}for(const _t of Se)_t.isExterior&&me==="S"&&(l.add(we(_t.width+.45,j*.55,.55,ge,_t.pos,j*.28,Je+.32,.03)),l.add(we(_t.width+.55,j*.28,.38,ge,_t.pos,j*.14,Je+.72,.025)))}else{const Je=me==="W"?E.minX:E.maxX,Qt=xu(E.minZ,E.maxZ,Se),rn=ve?[oe,oe,Q,Q,Q,Q]:me==="W"?[oe,ne,Q,ne,ne,ne]:[ne,oe,Q,ne,ne,ne];for(const[_t,qt]of Qt){const en=qt-_t;en<.08||l.add(se(It,Ye,en,rn,Je,j+Ye*.5,(_t+qt)*.5,!0))}}};be("N"),be("S"),be("W"),be("E")}for(const v of s.houseFootprints){const E=v.maxX-v.minX;for(const[I,P,re]of[[v.minX,v.minZ,Ve],[v.maxX,v.minZ,Ve],[v.minX,v.maxZ,.75],[v.maxX,v.maxZ,.75]])l.add(se(.18,re,.18,Q,I,j+re*.5,P,!1));if(!s.houseFootprints.some(I=>I!==v&&Math.abs(I.maxZ-v.minZ)<.25&&I.maxX>v.minX+.2&&I.minX<v.maxX-.2)){const I=se(E+.7,.16,1.45,te,(v.minX+v.maxX)*.5,j+Ve+.32,v.minZ-.15,!0);I.rotation.x=-.35,l.add(I),T.push(I)}}const ot=new Map;for(const v of jn){const E=new Pt;E.name="bldg-"+v.key,l.add(E),ot.set(v.key,E)}const pt=s.rooms.find(v=>v.id==="kitchen"),Ne=s.rooms.find(v=>v.id==="washroom"),yt=s.rooms.find(v=>v.id==="hallway"),Ue=s.rooms.find(v=>v.id==="barn_wing"),D=new Set(gh(s).map(v=>v.key));function x(v){const E=ot.get(v);if(!E||(jo(E),!D.has(v)))return;const F=N[v];if(v==="kitchen"){const I=pt.bounds,P=(I.minX+I.maxX)*.5,re=(I.minZ+I.maxZ)*.5,pe=N.generator>=1,oe=I.minX+1.05,be=I.minZ+.58,me=F>=1&&(F===1||pe),{group:ve,bodyMesh:lt}=t1(n,oe,j,be,me,F===2);E.add(ve);const tt=I.minX+2.55,Se=I.minZ+.55,ke=we(1.48,.84,.68,fe(n.storybookPine,13212776,.84),tt,j+.42,Se,.04);E.add(ke),E.add(we(1.54,.07,.72,fe(n.woodFurniture,14201214,.8),tt,j+.85,Se,.02)),F>=1&&(E.add(we(.52,.045,.36,fe(null,14860170),tt-.18,j+.9,Se+.04,.015,!1)),E.add(it(.08,.1,.22,10,fe(null,14214378,.4),tt+.42,j+.98,Se-.08)),E.add(it(.06,.06,.14,8,fe(null,13125686,.5),tt+.22,j+.95,Se-.14))),F>=2&&E.add(we(1.44,.92,.38,fe(n.allmogeCupboard,16777215,.82),tt,j+1.92,I.minZ+.28,.04));const Ye=P+.25,Je=re+.55,Qt=we(1.58,.1,.94,fe(n.storybookPine,13146724,.82),Ye,j+.72,Je,.03);E.add(Qt),E.add(we(1.56,.018,.34,fe(n.curtainCheck,16777215,.92),Ye,j+.775,Je,.008,!1));for(const[Lt,Xt]of[[-.64,-.34],[.64,-.34],[-.64,.34],[.64,.34]])E.add(it(.045,.038,.72,8,ge,Ye+Lt,j+.36,Je+Xt,!1));C=new Pt,C.add(it(.22,.18,.18,12,fe(null,12081202,.65),Ye,j+.87,Je)),C.add(it(.14,.12,.05,12,fe(null,16116952,.45),Ye-.42,j+.8,Je+.1)),C.add(it(.14,.12,.05,12,fe(null,16116952,.45),Ye+.42,j+.8,Je-.08)),C.visible=!1,E.add(C);const rn=[{id:"kitchen_chair_left",ox:-1.05,side:"L"},{id:"kitchen_chair_right",ox:1.05,side:"R"}];for(const Lt of rn){const Xt=we(.44,.07,.44,ce,Ye+Lt.ox,j+.44,Je,.025),ri=Ye+Lt.ox+(Lt.side==="L"?-.18:.18),Er=we(.06,.14,.44,ge,ri,j+.9,Je,.02);E.add(Xt,Er);for(const ji of[-.15,-.05,.05,.15])E.add(it(.016,.018,.44,6,ge,ri,j+.66,Je+ji,!1));for(const[ji,A]of[[-.16,-.16],[.16,-.16],[-.16,.16],[.16,.16]])E.add(it(.024,.02,.44,6,ge,Ye+Lt.ox+ji,j+.22,Je+A,!1));E.updateMatrixWorld(!0),_.set(Lt.id,$r({id:Lt.id,tier:F,seatMesh:Xt,backMeshes:[Er],tableTopMeshes:[Qt,C],tableMesh:Qt,seatFacing:"side"}))}y=[];for(let Lt=0;Lt<2;Lt++){const Xt=new Pt,ri=Lt===0?-.35:.35,Er=se(.42,.07,.42,ce,Ye+ri,j+.44,Je+.72,!0),ji=se(.42,.5,.07,ge,Ye+ri,j+.7,Je+.9,!0);Xt.add(Er,ji),Xt.visible=Lt<w,E.add(Xt),y.push(Xt)}E.updateMatrixWorld(!0),S.set("stove",pr({id:"stove",tier:F,worktopMesh:lt,standSide:"front",standClearance:.58})),S.set("counter",pr({id:"counter",tier:F,worktopMesh:ke,standSide:"front",standClearance:.58}));const _t=yt.bounds,qt=(_t.minX+_t.maxX)*.5,en=(_t.minZ+_t.maxZ)*.5;E.add(we(1.08,.56,.54,fe(n.hallChestBlue,16777215,.84),_t.minX+.82,j+.28,_t.minZ+.46,.04)),E.add(we(.95,.08,.24,ge,_t.minX+.82,j+1.68,_t.minZ+.24,.02,!1)),E.add(it(Math.min(.85,(_t.maxZ-_t.minZ)*.36),Math.min(.85,(_t.maxZ-_t.minZ)*.36),.016,18,fe(n.braidedRug,16777215,.95),qt,j+.038,en,!1))}if(v==="wash_sauna"){const I=Ne.bounds,P=(I.minX+I.maxX)*.5,re=(I.minZ+I.maxZ)*.5;if(F===0)E.add(it(.22,.18,.32,10,ce,P,j+.16,re));else if(F===1)E.add(se(.85,.52,.52,ce,P,j+.26,I.minZ+.45,!0)),E.add(it(.24,.2,.18,12,fe(null,14213348),P,j+.58,I.minZ+.45));else{const oe=Math.min(1.48,(I.maxX-I.minX)*.72),be=fe(null,15920868,.38,.08),me=fe(null,13935690,.35,.65);E.add(we(oe,.54,.74,be,P,j+.31,I.minZ+.58,.16)),E.add(we(oe-.18,.08,.54,fe(null,7057612,.22),P,j+.54,I.minZ+.58,.06,!1)),E.add(it(.03,.035,.22,8,me,P-oe*.42,j+.66,I.minZ+.58,!1))}const pe=s.outdoor.sauna;if(pe){const oe=new Pt;if(oe.position.set(pe.x,0,pe.z),oe.rotation.y=pe.rotY??0,F===0)oe.add(se(2,.06,1.8,ae,0,.03,0,!1));else if(F===1)oe.add(se(1.6,.08,1.4,ce,0,.04,0,!0)),oe.add(se(1.2,.45,.42,ce,0,.26,-.25,!0)),oe.add(it(.24,.2,.35,10,fe(null,4945046),-.35,.65,-.25));else{oe.add(se(2.6,1.95,2.2,ge,0,.98,0,!0));const be=se(3,.16,2.6,te,0,2.15,0,!0);be.rotation.x=.18,oe.add(be),T.push(be),oe.add(se(.68,1.35,.08,ce,0,.68,1.12,!0)),oe.add(se(.45,1.2,.45,ye,.78,2.45,-.45,!0)),oe.add(se(.48,.42,.06,new Ot({color:16761963}),-.78,1.15,1.12,!1))}E.add(oe)}else if(F===2&&!Y){const oe=fe(null,13076812,.85);E.add(se(Math.min(1.4,(I.maxX-I.minX)*.55),.42,.48,oe,P,j+.21,I.maxZ-.45,!0)),E.add(it(.24,.26,.58,10,ye,I.minX+.42,j+.29,I.maxZ-.45)),E.add(it(.18,.18,.08,10,new Ot({color:16747576}),I.minX+.42,j+.6,I.maxZ-.45))}}if(v==="barn_workshop"&&Ue){const I=Ue.bounds,P=(I.minX+I.maxX)*.5,re=(I.minZ+I.maxZ)*.5,pe=fe(null,14201430,.95);if(E.add(se(.95,.55,.62,pe,I.maxX-.72,j+.28,I.minZ+.65,!0)),F>=1){const oe=se(.75,.85,1.85,fe(n.workbenchTop,16777215),I.maxX-.65,j+.42,re+.2,!0);E.add(oe),E.add(se(.12,.85,1.65,ge,I.maxX-.22,j+1.45,re+.2,!0)),E.updateMatrixWorld(!0),S.set("workbench",pr({id:"workbench",tier:F,worktopMesh:oe,standSide:"left",standClearance:.62}))}if(F>=2){E.add(se(.55,.52,.42,Oe,P-.55,j+.26,I.minZ+.72,!0));const oe=I.minX+.72,be=I.maxZ-.85;E.add(se(1.18,.82,.72,fe(null,15659765,.35),oe,j+.41,be,!0));const me=N.generator>=1?3729663:5592405;E.add(se(.12,.06,.04,new Ot({color:me}),oe+.35,j+.72,be+.38,!1))}}if(v==="crop_field"&&s.outdoor.cropField){const I=s.outdoor.cropField,P=I.bounds,re=P.maxX-P.minX,pe=P.maxZ-P.minZ,oe=(P.minX+P.maxX)*.5,be=(P.minZ+P.maxZ)*.5;for(const[me,ve]of[[P.minX,P.minZ],[P.maxX,P.minZ],[P.minX,P.maxZ],[P.maxX,P.maxZ]])E.add(se(.1,.65,.1,ge,me,.32,ve,!1));if(F>=1){const me=F===1?.55:1;E.add(se(re*me,.06,pe*me,xe,oe,.03,be,!1,!1,!0));const ve=F===1?Math.max(3,Math.floor(I.rows*.5)):I.rows,lt=I.rowAxis==="x";for(let tt=0;tt<ve;tt++){const Se=(tt+.5)/ve-.5;if(lt){const ke=be+Se*pe*me*.88;E.add(se(re*me*.9,.14,.36,xe,oe,.09,ke,!1)),E.add(se(re*me*.86,F===2?.24:.12,.22,Le,oe,.2,ke,!1))}else{const ke=oe+Se*re*me*.88;E.add(se(.36,.14,pe*me*.9,xe,ke,.09,be,!1)),E.add(se(.22,F===2?.24:.12,pe*me*.86,Le,ke,.2,be,!1))}}if(F===2&&I.irrigated){const tt=fe(null,3900584,.3);E.add(se(.24,.05,pe*.95,tt,P.minX+.15,.04,be,!1)),E.add(se(re*.92,.05,.22,tt,oe,.04,be,!1))}}}if(v==="cow_pasture"&&s.outdoor.cowPasture){const P=s.outdoor.cowPasture.bounds,re=(P.minX+P.maxX)*.5,pe=(P.minZ+P.maxZ)*.5;if(F===0)for(const[oe,be]of[[P.minX,P.minZ],[P.maxX,P.minZ],[P.minX,P.maxZ],[P.maxX,P.maxZ]])E.add(se(.12,.75,.12,ge,oe,.38,be,!1));else E.add(Jo(P,ge)),E.add(mu(n,re-1.1,pe+.6,.4)),F===2&&(E.add(gu(n,re+.6,P.minZ+1.55,3.6,2.2,1.9)),E.add(mu(n,re+1.4,pe+1.1,-.8)))}if(v==="horse_paddock"&&s.outdoor.horsePaddock){const P=s.outdoor.horsePaddock.bounds,re=(P.minX+P.maxX)*.5,pe=(P.minZ+P.maxZ)*.5;if(F===0)for(const[oe,be]of[[P.minX,P.minZ],[P.maxX,P.minZ],[P.minX,P.maxZ],[P.maxX,P.maxZ]])E.add(se(.12,.75,.12,ge,oe,.38,be,!1));else E.add(Jo(P,ce)),E.add(gu(n,re-1.2,P.minZ+1.35,3,2,1.95)),E.add(e1(n,re+.9,pe+.45,-.55)),E.add(se(1.1,.42,.52,ge,re+2.4,.21,pe-.5,!0)),E.add(se(.95,.08,.38,fe(null,4951208,.25),re+2.4,.4,pe-.5,!1))}if(v==="garden_greenhouse"&&s.outdoor.gardenGreenhouse){const P=s.outdoor.gardenGreenhouse.bounds,re=P.maxX-P.minX,pe=P.maxZ-P.minZ,oe=(P.minX+P.maxX)*.5,be=(P.minZ+P.maxZ)*.5;if(F===0){E.add(se(re*.92,.05,pe*.9,xe,oe,.025,be,!1));for(const[me,ve]of[[P.minX+.1,P.minZ+.1],[P.maxX-.1,P.minZ+.1],[P.minX+.1,P.maxZ-.1],[P.maxX-.1,P.maxZ-.1]])E.add(se(.09,.55,.09,ce,me,.28,ve,!1))}else if(F===1){const me=re>=4.2?3:2,ve=(re-.5)/me-.28;for(let lt=0;lt<me;lt++){const tt=P.minX+.35+ve*.5+lt*(ve+.28);E.add(se(ve,.34,pe*.82,ce,tt,.17,be,!0)),E.add(se(ve-.14,.08,pe*.72,xe,tt,.33,be,!1)),E.add(se(ve-.24,.2,pe*.62,Le,tt,.44,be,!1))}}else if(Y){const me=re>=3.2?2:1,ve=(re-.3)/me-.22,lt=new xi({color:13954792,roughness:.2,transparent:!0,opacity:.48});for(let tt=0;tt<me;tt++){const Se=P.minX+.25+ve*.5+tt*(ve+.22);E.add(we(ve,.42,pe*.86,ce,Se,.21,be,.03)),E.add(we(ve-.14,.1,pe*.72,xe,Se,.4,be,.02,!1)),E.add(we(ve-.22,.26,pe*.62,Le,Se,.54,be,.05,!1));const ke=we(ve-.06,.05,pe*.8,lt,Se,.72,be,.015,!1);ke.rotation.x=.18,E.add(ke)}}else{const me=Math.min(re*.94,5.4),ve=Math.min(pe*.92,2.5),lt=new xi({color:13363426,roughness:.18,metalness:.1,transparent:!0,opacity:.52});E.add(se(me,.32,ve,ge,oe,.16,be,!0)),E.add(se(me*.84,.22,ve*.32,xe,oe,.28,be-ve*.22,!1)),E.add(se(me*.8,.26,ve*.26,Le,oe,.46,be-ve*.22,!1)),E.add(se(me*.84,.22,ve*.32,xe,oe,.28,be+ve*.22,!1)),E.add(se(me*.8,.26,ve*.26,Le,oe,.46,be+ve*.22,!1)),E.add(se(me-.12,1.35,ve-.12,lt,oe,.98,be,!1));const tt=se(me+.14,.08,ve*.58,lt,oe,1.88,be-ve*.24,!1);tt.rotation.x=-.34;const Se=se(me+.14,.08,ve*.58,lt,oe,1.88,be+ve*.24,!1);Se.rotation.x=.34,E.add(tt,Se);for(const ke of[oe-me*.48,oe,oe+me*.48])for(const Ye of[be-ve*.48,be+ve*.48])E.add(se(.09,1.65,.09,Q,ke,.85,Ye,!1));E.add(se(me+.1,.09,.09,Q,oe,2.08,be,!1))}}if(v==="chicken_coop"&&s.outdoor.chickenCoop){const I=s.outdoor.chickenCoop,P=new Pt;if(P.position.set(I.x,0,I.z),P.rotation.y=I.rotY??0,F===0)P.add(se(1.8,.05,1.6,ae,0,.025,0,!1));else if(F===1)P.add(se(1.2,.95,1,ce,0,.48,0,!0)),P.add(Zr(-.8,.65,.5,15259832)),P.add(Zr(.7,.55,-.7,12085298));else{P.add(se(1.75,1.35,1.35,ne,-.5,.68,-.35,!0));const re=se(2,.14,1.65,te,-.5,1.48,-.35,!0);re.rotation.x=.2,P.add(re),T.push(re),P.add(Jo({minX:-1.5,maxX:1.8,minZ:-1.2,maxZ:1.4},ce,.8)),P.add(Zr(.6,.4,.3,15918280)),P.add(Zr(1.1,-.2,-1.2,12084272)),P.add(Zr(.2,.85,1.6,3877924)),P.add(Zr(-.6,.95,-.4,15258792))}E.add(P)}if(v==="well_water"){const I=s.outdoor.well;if(F===0)E.add(it(.22,.18,.35,10,ce,I.x,.18,I.z));else if(F===1){const P=fe(null,3040394,.65);E.add(it(.38,.36,.88,12,P,I.x-.42,.44,I.z)),E.add(it(.38,.36,.88,12,P,I.x+.42,.44,I.z))}else E.add(it(.82,.88,.72,14,fe(n.mossyStone,9604741),I.x,.36,I.z)),E.add(it(.62,.62,.08,14,fe(null,3040384,.25),I.x,.68,I.z)),E.add(it(.1,.13,.95,8,Oe,I.x+.18,1.12,I.z)),E.add(se(.55,.08,.08,Oe,I.x+.42,1.38,I.z,!1)),E.add(it(.2,.16,.32,10,ce,I.x-.55,.16,I.z+.65));if(s.outdoor.streamCreek){const P=s.outdoor.streamCreek.deckPos,re=F>=2?2.6:1.8,pe=F>=2?2.2:1.6;E.add(se(re,.14,pe,ce,P.x-.8,.24,P.z,!0));for(const[oe,be]of[[-1.9,-.9],[-1.9,.9],[.2,-.9],[.2,.9]])E.add(it(.08,.09,.6,6,ge,P.x+oe,.15,P.z+be));F>=2&&(E.add(se(.14,1.65,.14,ge,P.x-1.5,1.05,P.z-.75,!1)),E.add(se(.14,1.65,.14,ge,P.x-1.5,1.05,P.z+.75,!1)),E.add(se(.16,.16,1.75,ge,P.x-1.5,1.82,P.z,!1)),E.add(it(.22,.18,.34,10,ce,P.x-1.4,.48,P.z)))}}if(v==="outdoor_stove"){const I=s.outdoor.outdoorStove,P=new Pt;P.position.set(I.x,0,I.z),P.rotation.y=I.rotY??0,F===0?P.add(it(.65,.72,.14,10,ye,0,.07,0)):F===1?(P.add(it(.75,.82,.22,12,ye,0,.11,0)),P.add(it(.45,.45,.08,10,new Ot({color:16739876}),0,.22,0)),P.add(it(.24,.2,.26,10,Oe,0,.52,0))):(P.add(se(1.55,.16,1.35,ye,0,.08,0,!0)),P.add(se(1.05,.88,.88,Oe,-.1,.6,0,!0)),P.add(it(.11,.13,1.95,10,Oe,-.2,1.95,-.15)),P.add(se(.32,.24,.06,new Ot({color:16742440}),-.1,.52,.46,!1)),P.add(it(.22,.19,.24,10,fe(null,9386534),.05,1.16,.05)),P.add(se(.45,.45,.65,ge,.65,.36,0,!0))),E.add(P)}if(v==="root_cellar"&&s.outdoor.rootCellar){const I=s.outdoor.rootCellar,P=new Pt;if(P.position.set(I.x,0,I.z),P.rotation.y=I.rotY??0,F===0)P.add(se(1.6,.05,1.4,ae,0,.025,0,!1));else if(F===1){P.add(se(.12,1.4,.12,ce,-.8,.7,0,!1)),P.add(se(.12,1.4,.12,ce,.8,.7,0,!1)),P.add(se(1.8,.1,.1,ce,0,1.32,0,!1));for(const re of[-.45,0,.45])P.add(se(.18,.36,.1,fe(null,9190440),re,1.05,0,!1))}else{const re=new xt(new js(1.55,12,8,0,Math.PI*2,0,Math.PI*.5),fe(n.summerTerrain,7308360,.96));re.scale.set(1.25,.82,1.05),re.castShadow=!0,re.receiveShadow=!0,P.add(re),P.add(se(1.15,1.15,.32,ge,0,.58,1.25,!0)),P.add(se(.82,.95,.12,ce,0,.5,1.4,!0))}E.add(P)}if(v==="latrine"&&s.outdoor.latrine){const I=s.outdoor.latrine,P=new Pt;if(P.position.set(I.x,0,I.z),P.rotation.y=I.rotY??0,F===0)P.add(se(1,.04,1,ae,0,.02,0,!1));else if(F===1)P.add(se(.95,1.2,.08,ce,0,.6,-.45,!0)),P.add(it(.22,.19,.38,10,fe(null,6844536),0,.19,0));else{P.add(se(1.15,1.95,1.15,ge,0,.98,0,!0));const re=se(1.38,.12,1.42,te,0,2.04,0,!0);re.rotation.x=.22,P.add(re),T.push(re),P.add(se(.75,1.62,.06,ce,0,.84,.58,!0)),P.add(se(.18,.18,.04,new Ot({color:3875350}),0,1.38,.62,!1))}E.add(P)}if(v==="generator"){const I=s.outdoor.generator;if(z=null,E.add(se(1.45,.12,1.15,ye,I.x,.06,I.z,!0)),F>=1){const P=new Pt;P.position.set(I.x,.12,I.z),P.add(se(.95,.62,.68,fe(null,12072484,.6,.3),0,.34,0,!0)),P.add(se(.32,.48,.56,Oe,-.32,.3,0,!1)),P.add(it(.06,.06,.55,8,Oe,-.36,.72,-.22)),P.add(se(.14,.1,.04,new Ot({color:5046120}),.32,.48,.36,!1)),E.add(P),z=P}if(F>=2)for(const P of s.outdoor.powerCables){for(let re=0;re<P.points.length-1;re++){const pe=P.points[re],oe=P.points[re+1],be=Math.hypot(oe.x-pe.x,oe.z-pe.z);if(be<.05)continue;const me=Math.atan2(oe.z-pe.z,oe.x-pe.x),ve=Y?.18:s.groundStyle==="hillside"?.22:.06,lt=se(be,.08,.08,Ee,(pe.x+oe.x)*.5,ve,(pe.z+oe.z)*.5,!1,!1,!0);lt.rotation.y=-me,E.add(lt),re>0&&E.add(it(.08,.08,.09,8,Oe,pe.x,ve+.005,pe.z,!1))}P.wallPassThrough&&E.add(it(.11,.11,.22,8,Oe,P.wallPassThrough.x,.16,P.wallPassThrough.z))}}if(v==="lookout"&&s.outdoor.lookout){const I=s.outdoor.lookout,P=new Pt;if(P.position.set(I.x,0,I.z),P.rotation.y=I.rotY??0,F===0)P.add(se(1.3,.05,1.3,ae,0,.025,0,!1));else if(F===1){P.add(se(1.45,.25,1.45,ce,0,.13,0,!0));for(const[re,pe]of[[-.64,-.64],[.64,-.64],[-.64,.64],[.64,.64]])P.add(se(.1,1.1,.1,ge,re,.65,pe,!1));P.add(se(1.35,.08,.08,ce,0,1.05,.64,!1)),P.add(se(.08,.08,1.35,ce,.64,1.05,0,!1))}else{for(const[pe,oe]of[[-.68,-.68],[.68,-.68],[-.68,.68],[.68,.68]])P.add(se(.13,3.05,.13,ge,pe,1.52,oe,!0));P.add(se(1.65,.16,1.65,ce,0,1.55,0,!0)),P.add(se(1.55,.58,.08,ce,0,1.92,.72,!0)),P.add(se(1.55,.58,.08,ce,0,1.92,-.72,!0)),P.add(se(.08,.58,1.55,ce,.72,1.92,0,!0)),P.add(se(.08,.58,1.55,ce,-.72,1.92,0,!0));const re=se(1.95,.12,1.95,te,0,3.12,0,!0);re.rotation.x=.16,P.add(re),T.push(re),P.add(se(.07,1.65,.07,ge,-.22,.82,.84,!1)),P.add(se(.07,1.65,.07,ge,.22,.82,.84,!1));for(let pe=0;pe<5;pe++)P.add(se(.46,.05,.05,ce,0,.26+pe*.3,.84,!1))}E.add(P)}if(v==="fence_gate"){const I=s.outdoor.frontFence;if(F>=1){const P=F===1?ce:ge,re=I.gateX-I.gateWidth*.5,pe=I.gateX+I.gateWidth*.5,oe=(me,ve)=>{const lt=ve-me;if(lt<.4)return;const tt=Math.max(2,Math.round(lt/1.8));for(let Se=0;Se<=tt;Se++){const ke=me+lt*Se/tt;E.add(se(.12,F===2?1.15:.92,.12,P,ke,.55,I.z,!1))}for(const Se of[.38,.78])E.add(se(lt,.09,.06,P,(me+ve)*.5,Se,I.z,!1))},be=(me,ve,lt)=>{const tt=Math.abs(lt-ve);if(tt<.4)return;const Se=Math.min(ve,lt),ke=Math.max(2,Math.round(tt/1.8));for(let Ye=0;Ye<=ke;Ye++){const Je=Se+tt*Ye/ke;E.add(se(.12,F===2?1.15:.92,.12,P,me,.55,Je,!1))}for(const Ye of[.38,.78])E.add(se(.06,.09,tt,P,me,Ye,(ve+lt)*.5,!1))};if(oe(I.xMin,re),oe(pe,I.xMax),I.leftReturnZ!==void 0&&be(I.xMin,I.leftReturnZ,I.z),I.rightReturnZ!==void 0&&be(I.xMax,I.rightReturnZ,I.z),E.add(se(.22,1.48,.22,ge,re,.74,I.z,!0)),E.add(se(.22,1.48,.22,ge,pe,.74,I.z,!0)),F===2){const me=I.gateWidth*.46,ve=se(me,.95,.08,ce,re+me*.42,.58,I.z-.35,!0);ve.rotation.y=.55;const lt=se(me,.95,.08,ce,pe-me*.42,.58,I.z-.35,!0);lt.rotation.y=-.55,E.add(ve,lt)}}}}const a=new Map;for(const v of s.rooms)if(v.kind==="flex"){const E=new Pt;E.name="flex-"+v.id,l.add(E),a.set(v.id,E)}function M(){const v=[];for(const E of f.values())v.push(...E);$_(v)}function b(v){const E=s.rooms.find(Se=>Se.id===v),F=a.get(v),I=q.get(v);if(!E||!F||!I)return;jo(F);const P=E.bounds,re=(P.minX+P.maxX)*.5,pe=(P.minZ+P.maxZ)*.5,oe=P.maxX-P.minX,be=P.maxZ-P.minZ,{role:me,tier:ve}=I,lt=[],tt=[];if(me==="empty")F.add(we(.55,.44,.52,fe(n.cardboard,13149298),P.minX+.55,j+.22,P.minZ+.55,.03)),F.add(we(.42,.32,.42,fe(n.cardboard,12096096),P.minX+.58,j+.6,P.minZ+.52,.03));else if(me==="quarters"){const Se=re+Math.min(.42,oe*.11),ke=P.minZ+Math.min(1.02,be*.36),Ye=Math.min(1.58,oe*.46),Je=Math.min(1.26,be*.42),Qt=ve===2?n.quiltT2Folk:ve===1?n.quiltT1Patchwork:n.quilt,rn=we(Ye,ve===0?.22:.4,Je,fe(n.storybookPine,12158804,.84),Se,j+(ve===0?.11:.2),ke,.04),_t=we(Ye-.1,.2,Je-.1,fe(Qt,16777215,.92),Se,j+(ve===0?.25:.46),ke,.08),qt=zt(.22,fe(n.pillowLinen,16446955,.9),Se,j+(ve===0?.37:.58),ke-Je*.3,Ye*.28/.22,.45,.72);if(F.add(rn,_t,qt),ve>=1){F.add(we(Ye+.06,.78,.09,ge,Se,j+.56,ke-Je*.5,.03));for(const Xt of[Se-Ye*.5,Se+Ye*.5])F.add(zt(.065,ge,Xt,j+.98,ke-Je*.5));const Lt=Math.max(P.minX+.42,Se-Ye*.5-.36);F.add(we(.48,.54,.44,fe(n.storybookFolkDrawerT2,16777215,.85),Lt,j+.27,ke-.22,.03)),F.add(Ko(n,Lt,j+.54,ke-.22,.95)),F.add(we(Math.min(1.9,oe*.56),.016,Math.min(1.25,be*.36),fe(n.ragRug,16777215,.95),re,j+.036,pe+.36,.008,!1,!0))}ve>=2&&F.add(we(.92,1.48,.36,fe(n.bookshelfTex,16777215,.86),P.minX+.62,j+.74,P.minZ+.3,.03)),F.updateMatrixWorld(!0);const en=hc({id:"bed",tier:ve,mattressMesh:_t,backMeshes:[rn],frontMeshes:[qt],headSide:"left"});g.set("bed",en),lt.push({id:"bed",baseId:s.id,buildingId:v,zone:"bedroom",minTier:0,verb:"rest",icon:"rest",label:"Säng ("+E.label+")",actionLabel:()=>"Vila i sängen",activeToast:()=>"Vilar ut i "+E.label+"...",coldMessage:"Sängen är redo",standPos:{x:Se,z:Math.min(P.maxZ-.45,ke+Je*.5+.45)},faceTarget:{x:Se,z:ke},iconPos:{x:Se,y:j+1.4,z:ke},hitMeshes:[rn,_t],occupantId:null})}else if(me==="infirmary"){const Se=re-.3,ke=P.minZ+Math.min(.96,be*.35),Ye=we(1.38,.34,.82,ce,Se,j+.17,ke,.03),Je=we(1.3,.18,.74,fe(null,15922418,.88),Se,j+.41,ke,.07),Qt=zt(.18,fe(n.pillowLinen,16777215,.9),Se-.42,j+.52,ke,.9,.45,1.35),rn=we(.28,.025,.08,new Ot({color:13118246}),Se+.12,j+.51,ke,.008,!1),_t=we(.08,.025,.28,new Ot({color:13118246}),Se+.12,j+.51,ke,.008,!1);if(F.add(Ye,Je,Qt,rn,_t),ve>=1){const qt=P.maxX-.65;F.add(we(.86,1.25,.34,fe(null,15265e3,.75),qt,j+.63,P.minZ+.3,.03)),F.add(it(.045,.045,.14,8,fe(null,12085284,.35),qt-.16,j+1.32,P.minZ+.3,!1)),F.add(it(.045,.045,.16,8,fe(null,3897938,.35),qt+.02,j+1.33,P.minZ+.3,!1)),F.add(Ko(n,qt+.22,j+1.26,P.minZ+.3,.85)),F.add(we(Math.min(1.6,oe*.5),.015,Math.min(1.1,be*.34),fe(n.ragRugT1,16777215,.95),re,j+.036,pe+.38,.008,!1,!0))}ve>=2&&F.add(we(.08,1.38,1.15,fe(n.pillowLinen,16183524,.9),Math.min(P.maxX-.35,Se+.95),j+.69,ke+.15,.02)),lt.push({id:"bed",baseId:s.id,buildingId:v,zone:"bedroom",minTier:0,verb:"rest",icon:"rest",label:"Sjukstuga ("+E.label+")",actionLabel:()=>"Vila & plåstra om",activeToast:()=>"Vilar & läker i sjukstugan...",coldMessage:"Sjukstugan är redo",standPos:{x:Se,z:Math.min(P.maxZ-.45,ke+.78)},faceTarget:{x:Se,z:ke},iconPos:{x:Se,y:j+1.4,z:ke},hitMeshes:[Je,Ye],occupantId:null})}else if(me==="radio"){const Se=re,ke=P.minZ+.56,Ye=we(1.32,.08,.6,fe(n.storybookPine,12751454,.84),Se,j+.72,ke,.025);for(const[Lt,Xt]of[[-.56,-.22],[.56,-.22],[-.56,.22],[.56,.22]])F.add(it(.032,.026,.72,8,ge,Se+Lt,j+.36,ke+Xt,!1));const Je=we(.58,.36,.3,fe(n.radioFront,16777215,.78),Se,j+.94,ke-.08,.04),Qt=it(.012,.018,.78,6,Oe,Se+.23,j+1.42,ke-.12,!1),rn=we(.24,.075,.02,new Ot({color:ve>=1?16763490:6049602}),Se,j+.94,ke+.065,.008,!1,!1);F.add(we(.32,.24,.22,Oe,Se-.42,j+.12,ke,.02)),ve>=1&&(F.add(we(.58,.36,.04,fe(null,2374492,.25,.45),Se-.48,j+1.38,P.minZ+.16,.01,!1)),F.add(it(.85,.85,.016,18,fe(n.braidedRug,16777215,.95),Se,j+.036,ke+.78,!1))),F.add(Ye,Je,Qt,rn);const _t=new xt(new Ks(.12,.16,20),new Ot({color:16767083,transparent:!0,opacity:ve>=1?.52:0,side:Mn}));_t.position.set(Se+.23,j+1.8,ke-.12),F.add(_t),G.push(_t);const qt=we(.42,.07,.42,ce,Se,j+.44,ke+.62,.025);for(const[Lt,Xt]of[[-.15,-.15],[.15,-.15],[-.15,.15],[.15,.15]])F.add(it(.022,.018,.44,6,ge,Se+Lt,j+.22,ke+.62+Xt,!1));F.add(qt);const en=[];if(ve>=2){const Lt=we(.44,.14,.06,ge,Se,j+.88,ke+.8,.02);F.add(Lt),en.push(Lt);for(const Xt of[-.14,-.05,.05,.14]){const ri=it(.015,.017,.42,6,ge,Se+Xt,j+.66,ke+.8,!1);F.add(ri),en.push(ri)}}F.updateMatrixWorld(!0),_.set("radio_seat",$r({id:"radio_seat",tier:ve,seatMesh:qt,backMeshes:en,tableTopMeshes:[Ye],tableMesh:Ye,seatFacing:"north"})),lt.push({id:"radio",baseId:s.id,buildingId:v,zone:"bedroom",minTier:0,verb:"radio",icon:"radio",label:"Radio ("+E.label+")",actionLabel:()=>"Lyssna på radion",activeToast:()=>"Skruvar in kortvågsradion...",coldMessage:"Radion är redo",standPos:{x:Se,z:Math.min(P.maxZ-.42,ke+.88)},faceTarget:{x:Se,z:ke},iconPos:{x:Se,y:j+1.6,z:ke},hitMeshes:[Ye,Je],occupantId:null})}else if(me==="storage_freezer"){const Se=we(1.32,1.56,.44,fe(n.bookshelfTex,16777215,.86),P.minX+.86,j+.78,P.minZ+.4,.03),ke=we(1.18,.82,.68,fe(null,15922936,.32,.12),P.maxX-.84,j+.41,P.minZ+.56,.06),Ye=we(.36,.04,.06,fe(null,12107972,.3,.7),P.maxX-.84,j+.78,P.minZ+.91,.01,!1),Je=we(.12,.05,.03,new Ot({color:N.generator>=1?3729663:5592405}),P.maxX-.48,j+.72,P.minZ+.91,.008,!1);F.add(Se,ke,Ye,Je),ve>=1&&(F.add(zt(.28,fe(null,13215861,.94),re-.25,j+.26,pe+.38,1,1.15,.9)),F.add(it(.26,.22,.34,12,fe(n.woodFurniture,11830354,.9),re+.32,j+.17,pe+.42)))}else if(me==="workshop"){const Se=we(1.52,.84,.66,fe(n.workbenchTop,16777215,.84),re,j+.42,P.minZ+.54,.04),ke=we(.22,.18,.24,Oe,re-.58,j+.88,P.minZ+.84,.02),Ye=we(1.42,.74,.08,fe(n.darkWood,7557170,.88),re,j+1.42,P.minZ+.22,.02);F.add(Se,ke,Ye),F.add(we(.45,.1,.03,fe(null,10134184,.4,.6),re-.32,j+1.48,P.minZ+.28,.008,!1)),F.add(we(.08,.38,.03,fe(null,12751448,.8),re+.24,j+1.42,P.minZ+.28,.008,!1)),F.add(Ko(n,re+.55,j+.84,P.minZ+.42,.9)),ve>=1&&(F.add(we(Math.min(1.65,oe*.52),.015,Math.min(1,be*.32),fe(n.workshopMatT1,16777215,.95),re,j+.036,P.minZ+1.25,.008,!1,!0)),F.add(it(.28,.26,.62,12,fe(n.woodFurniture,9396794,.88),P.minX+.48,j+.31,P.minZ+.62))),lt.push({id:"workbench",baseId:s.id,buildingId:v,zone:"workshop",minTier:0,verb:"tinker",icon:"tools",label:"Arbetsbänk ("+E.label+")",actionLabel:()=>"Snickra",activeToast:()=>"Snickrar i "+E.label+"...",coldMessage:"Arbetsbänken är redo",standPos:{x:re,z:Math.min(P.maxZ-.42,P.minZ+1.25)},faceTarget:{x:re,z:P.minZ+.52},iconPos:{x:re,y:j+1.5,z:P.minZ+.52},hitMeshes:[Se],occupantId:null})}h.set(v,lt),f.set(v,tt),M()}for(const v of jn)x(v.key);for(const v of a.keys())b(v);const R=pt.bounds;if(u.push({id:"stove",baseId:s.id,buildingId:"kitchen",zone:"kitchen",minTier:0,verb:"cook",icon:"pot",label:"Köksspis",actionLabel:()=>"Laga mat",activeToast:()=>"Lagar varm mat vid köksspisen...",coldMessage:"Spisen behöver ved eller elverk",standPos:{x:R.minX+1.05,z:R.minZ+1.35},faceTarget:{x:R.minX+1.05,z:R.minZ+.55},iconPos:{x:R.minX+1.05,y:j+1.6,z:R.minZ+.55},hitMeshes:[ot.get("kitchen")],occupantId:null}),u.push({id:"counter",baseId:s.id,buildingId:"kitchen",zone:"kitchen",minTier:0,verb:"chop",icon:"chop",label:"Köksbänk",actionLabel:()=>"Hacka råvaror",activeToast:()=>"Hackar grönsaker vid köksbänken...",coldMessage:"Köksbänken är redo",standPos:{x:R.minX+2.55,z:R.minZ+1.35},faceTarget:{x:R.minX+2.55,z:R.minZ+.55},iconPos:{x:R.minX+2.55,y:j+1.6,z:R.minZ+.55},hitMeshes:[ot.get("kitchen")],occupantId:null}),u.push({id:"table_seat_left",baseId:s.id,buildingId:"kitchen",zone:"kitchen",minTier:0,verb:"eat",icon:"meal",label:"Köksbord",actionLabel:()=>"Ät måltid",activeToast:()=>"Sätter sig vid köksbordet...",coldMessage:"Laga mat först",standPos:{x:(R.minX+R.maxX)*.5-.8,z:(R.minZ+R.maxZ)*.5+.55},faceTarget:{x:(R.minX+R.maxX)*.5+.25,z:(R.minZ+R.maxZ)*.5+.55},iconPos:{x:(R.minX+R.maxX)*.5+.25,y:j+1.5,z:(R.minZ+R.maxZ)*.5+.55},hitMeshes:[ot.get("kitchen")],occupantId:null}),Ue){const v=Ue.bounds;u.push({id:"workbench",baseId:s.id,buildingId:"barn_wing",zone:"workshop",minTier:0,verb:"tinker",icon:"tools",label:"Verkstad i Ladan",actionLabel:()=>"Snickra",activeToast:()=>"Arbetar vid arbetsbänken i ladan...",coldMessage:"Uppgradera Verkstad i Byggnader",standPos:{x:v.maxX-1.35,z:(v.minZ+v.maxZ)*.5+.2},faceTarget:{x:v.maxX-.55,z:(v.minZ+v.maxZ)*.5+.2},iconPos:{x:v.maxX-.65,y:j+1.6,z:(v.minZ+v.maxZ)*.5+.2},hitMeshes:[ot.get("barn_workshop")],occupantId:null})}const H=s.outdoor.outdoorStove;u.push({id:"utekok",baseId:s.id,buildingId:"yard",zone:"yard",minTier:0,verb:"cook",icon:"pot",label:o.stationLabels.utekokLabel,actionLabel:()=>o.stationLabels.utekokAction,activeToast:()=>o.stationLabels.utekokToast,coldMessage:o.stationLabels.utekokCold,standPos:{x:H.x,z:H.z+1.25},faceTarget:{x:H.x,z:H.z},iconPos:{x:H.x,y:1.7,z:H.z},hitMeshes:[ot.get("outdoor_stove")],occupantId:null});const X=s.outdoor.well;u.push({id:"well",baseId:s.id,buildingId:"yard",zone:"yard",minTier:0,verb:"warm",icon:"water",label:o.stationLabels.wellLabel,actionLabel:()=>o.stationLabels.wellAction,activeToast:()=>o.stationLabels.wellToast,coldMessage:o.stationLabels.wellCold,standPos:{x:X.x,z:X.z+1.35},faceTarget:{x:X.x,z:X.z},iconPos:{x:X.x,y:1.6,z:X.z},hitMeshes:[ot.get("well_water")],occupantId:null});const K=new Ra(16761976,1.9,11);K.position.set((R.minX+R.maxX)*.5,j+2.2,(R.minZ+R.maxZ)*.5),l.add(K),d.push({light:K,baseIntensity:1.9,flicker:.1,zone:"kitchen",minTier:0});const he=new Ra(16764808,1.6,12);he.position.set((yt.bounds.minX+yt.bounds.maxX)*.5,j+2.2,(yt.bounds.minZ+yt.bounds.maxZ)*.5),l.add(he),d.push({light:he,baseIntensity:1.6,flicker:.06,zone:"kitchen",minTier:0});const $=s.rooms.find(v=>v.kind==="flex");if($){const v=new Ra(16763522,1.5,11);v.position.set(($.bounds.minX+$.bounds.maxX)*.5,j+2.1,($.bounds.minZ+$.bounds.maxZ)*.5),l.add(v),d.push({light:v,baseIntensity:1.5,flicker:.08,zone:"bedroom",minTier:0})}const le=new Ra(16753746,1.2,10);le.position.set(H.x,1.6,H.z),l.add(le),d.push({light:le,baseIntensity:1.2,flicker:.18,zone:"yard",minTier:1});const Ce=new Pt;Ce.visible=!1,l.add(Ce);const Be=new Pt;Ce.add(Be);function Me(){const v=[...u];for(const E of h.values())v.push(...E);return v}const Ge=Ue??s.rooms.find(v=>v.defaultRole==="workshop")??yt,Ke=s.rooms.find(v=>v.defaultRole==="quarters")??yt,bt=Ge.bounds,V=Ke.bounds,Ae={kitchen:new B((R.minX+R.maxX)*.5,j+.5,(R.minZ+R.maxZ)*.5),workshop:new B((bt.minX+bt.maxX)*.5,j+.5,(bt.minZ+bt.maxZ)*.5),bedroom:new B((V.minX+V.maxX)*.5,j+.5,(V.minZ+V.maxZ)*.5),yard:new B(X.x,.5,X.z)};return{baseId:o.id,root:l,dispose(){jo(l)},walkableMeshes:c,get anchors(){return Me()},warmLights:d,tacticalGroup:Ce,sightConePivot:Be,setZoneTier(v,E){for(const F of jn)if(F.zone===v){const I=E>F.maxTier?F.maxTier:E;N[F.key]!==I&&(N[F.key]=I,x(F.key))}if(v==="bedroom")for(const[F,I]of q.entries())I.tier!==E&&(q.set(F,{...I,tier:E}),b(F))},setBuildingTier(v,E){const F=jn.find(re=>re.key===v),I=F?F.maxTier:2,P=Math.max(0,Math.min(I,E));if(N[v]=P,x(v),v==="generator"){x("kitchen"),x("barn_workshop");for(const[re,pe]of q.entries())pe.role==="storage_freezer"&&b(re)}},setAllBuildingTiers(v){for(const E of jn)N[E.key]=v>E.maxTier?E.maxTier:v,x(E.key);for(const[E,F]of q.entries())q.set(E,{...F,tier:v}),b(E)},setFlexRoom(v,E,F){q.has(v)&&(q.set(v,{role:E,tier:F}),b(v))},setSnow(v){ie.map=Y?n.stoneFoundation:v?n.winterTerrain:n.summerTerrain,ie.color.setHex(Y?v?14473940:10196363:s.groundStyle==="suburban_lawn"&&!v?14213828:16777215),ie.needsUpdate=!0;for(const E of T){const F=E.material;F.map=v?n.snowRoof:n.roofShingle,F.color.setHex(v?15660024:s.roofColor),F.needsUpdate=!0}for(const E of k){const F=E.mesh.material;E.kind==="spruce"?(F.map=v?n.snowSpruce:n.spruceFoliage,F.color.setHex(v?13293266:4943433)):(F.map=v?n.snowFoliage:n.birchFoliage,F.color.setHex(v?14410988:8299094)),F.needsUpdate=!0}},setNight(v){},setActiveStations(v){L.clear();for(const E of v)L.add(E)},setMealServed(v){C&&(C.visible=v)},setCraftedChairs(v){w=Math.max(0,Math.min(2,v)),y.forEach((E,F)=>{E.visible=F<w})},getCraftedChairs(){return w},setCraftStored(v){},setCraftCategoryProps(v,E){},setWorkbenchCrafting(v){},setStationOccupied(v,E){p[v]=E},getStationStates(){return{...p}},setSeatedBodiesHidden(v){},getSeatedPositions(){return{}},updateStationStates(v,E,F){},updateProps(v,E){if(U){const F=U.material;F.emissiveIntensity=.25+Math.sin(v*2.2)*.08}z&&(z.position.y=.12+Math.sin(v*32)*.008);for(const F of G){F.quaternion.copy(E.quaternion);const I=1+Math.sin(v*3.2)*.22;F.scale.setScalar(I)}},getSeatSurface(v){return _.get(v)??null},getWorktopSurface(v){return S.get(v)??null},getBedSurface(v="bed"){return g.get(v)??null},applyBedRest(v,E,F="bed"){const I=g.get(F);return!I||!v.setSeatSandwichMode?!1:(Z_(I,v,E),!0)},getSurfacesSummary(){return m.getDebugSummary()},zoneCenters:Ae}}function Dh(n,e,t="farm_1_courtyard",i,r){return i1(n,e,t,i,r)}const Ih=["table_seat_left","table_seat_right","table_seat_front_left","table_seat_front_right"];function fn(n){return n==="table_seat"||n==="table_seat_left"||n==="table_seat_right"||n==="table_seat_front_left"||n==="table_seat_front_right"}const Kr={wood:{id:"wood",shortLabel:"Trä",label:"Trä & Snickeri",icon:"🪚",benchPropHint:"Plankor, hammare & såg",animKey:"craft_wood",xp:24,rewardText:"Virke",startToast:"Går till hyvelbänken för att snickra...",workToast:"Hamrar & sågar vid hyvelbänken",carryToast:"Bär färdigt snickeri till hallkistan...",doneToast:"Snickeri klart & undanställt!"},electronics:{id:"electronics",shortLabel:"Elektronik",label:"Elektronik",icon:"📻",benchPropHint:"Kretskort, radiodelar & lödkolv",animKey:"craft_electronics",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att löda elektronik...",workToast:"Löder & kopplar radiodelar vid bänken",carryToast:"Bär den färdiga elektroniken till hallkistan...",doneToast:"Elektronik klar & undanställd!"},textile:{id:"textile",shortLabel:"Kläder",label:"Kläder & Textil",icon:"🧵",benchPropHint:"Vikt ylletyg & trådrulle",animKey:"craft_textile",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att sy kläder...",workToast:"Syr & lappar tyg vid bänken",carryToast:"Bär de färdiga kläderna till hallkistan...",doneToast:"Kläder klara & undanställda!"},items:{id:"items",shortLabel:"Prylar",label:"Prylar & Verktyg",icon:"🏮",benchPropHint:"Lykta, läderremmar & bryne",animKey:"craft_items",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att fixa prylar...",workToast:"Sätter ihop & slipar prylar vid bänken",carryToast:"Bär de färdiga prylarna till hallkistan...",doneToast:"Prylar klara & undanställda!"}},r1=["wood","electronics","textile","items"];function Uh(n){return n==="wood"||n==="electronics"||n==="textile"||n==="items"}function Ia(n,e,t){var d;const i=t==null?void 0:t.tier,r=t==null?void 0:t.anchor,s=(t==null?void 0:t.baseId)??(r==null?void 0:r.baseId)??"bondgarden",o=(t==null?void 0:t.buildingId)??(r==null?void 0:r.buildingId)??((r==null?void 0:r.zone)==="yard"?"yard":"torp");if(i!==void 0&&((d=r==null?void 0:r.animOverrides)!=null&&d[i])){const u=r.animOverrides[i];if(e.has(u))return u}if(i!==void 0){const u=`${s}_${o}_${n}_t${i}`;if(e.has(u))return u}const l=`${o}_${n}`;if(e.has(l))return l;const c=t==null?void 0:t.craftCategory;if(n==="tinker"&&c){if(i!==void 0){const f=`${s}_${o}_craft_${c}_t${i}`;if(e.has(f))return f}const u=`${o}_craft_${c}`;if(e.has(u))return u;const h=`craft_${c}`;if(e.has(h))return h}return n==="chop"&&e.has("chop")?"chop":n==="tinker"&&e.has("craft_wood")?"craft_wood":n==="cook"&&e.has("cook")?"cook":n==="tinker"&&e.has("craft")?"craft":n==="radio"&&e.has("radio")?"radio":n==="eat"&&e.has("eat")?"eat":n==="rest"&&e.has("sleep")?"sleep":"idle"}function _u(n){return n.faceTarget.x<n.standPos.x-.05}function s1(n){const e=document.createElement("canvas");e.width=128,e.height=128;const t=e.getContext("2d"),i=t.createRadialGradient(64,64,34,64,64,60);if(i.addColorStop(0,"rgba(255, 224, 158, 0.42)"),i.addColorStop(1,"rgba(255, 224, 158, 0)"),t.fillStyle=i,t.beginPath(),t.arc(64,64,60,0,Math.PI*2),t.fill(),t.fillStyle="#f6ecd6",t.strokeStyle="#4a321f",t.lineWidth=4.5,t.beginPath(),t.arc(64,58,39,0,Math.PI*2),t.fill(),t.stroke(),t.strokeStyle="rgba(168, 126, 76, 0.45)",t.lineWidth=2,t.beginPath(),t.arc(64,58,33,0,Math.PI*2),t.stroke(),t.lineCap="round",t.lineJoin="round",n==="chop")t.fillStyle="#c89b62",t.strokeStyle="#4a301a",t.lineWidth=3,t.beginPath(),t.roundRect(42,62,44,16,4),t.fill(),t.stroke(),t.fillStyle="#d96b27",t.beginPath(),t.arc(54,62,5,0,Math.PI*2),t.fill(),t.fillStyle="#5c8c42",t.beginPath(),t.arc(64,61,4.5,0,Math.PI*2),t.fill(),t.fillStyle="#cbd2d6",t.strokeStyle="#3b2818",t.beginPath(),t.moveTo(54,54),t.lineTo(79,40),t.lineTo(82,46),t.lineTo(58,59),t.closePath(),t.fill(),t.stroke();else if(n==="meal"){t.fillStyle="#b95c34",t.strokeStyle="#3f2616",t.lineWidth=3.2,t.beginPath(),t.arc(64,58,20,0,Math.PI),t.closePath(),t.fill(),t.stroke(),t.fillStyle="#e09b4a",t.beginPath(),t.ellipse(64,58,19,6,0,0,Math.PI*2),t.fill(),t.stroke(),t.strokeStyle="#8b6d52",t.lineWidth=2.8;for(const s of[56,65,73])t.beginPath(),t.moveTo(s,48),t.quadraticCurveTo(s-3,41,s+2,35),t.stroke()}else if(n==="pot"||n==="warm"){t.fillStyle="#b96534",t.strokeStyle="#3f2616",t.lineWidth=3.2,t.beginPath(),t.roundRect(44,56,40,22,7),t.fill(),t.stroke(),t.beginPath(),t.moveTo(41,56),t.lineTo(87,56),t.stroke(),t.strokeStyle="#8b6d52",t.lineWidth=3;for(const s of[54,64,74])t.beginPath(),t.moveTo(s,49),t.quadraticCurveTo(s-4,42,s+2,35),t.stroke()}else if(n==="tools")t.strokeStyle="#5a3a22",t.lineWidth=5,t.beginPath(),t.moveTo(47,74),t.lineTo(75,46),t.stroke(),t.fillStyle="#6b6762",t.strokeStyle="#3b2818",t.lineWidth=3,t.save(),t.translate(73,48),t.rotate(Math.PI/4),t.beginPath(),t.roundRect(-13,-7,26,13,3),t.fill(),t.stroke(),t.restore(),t.strokeStyle="#c28d4b",t.lineWidth=3,t.beginPath(),t.arc(54,46,7,.3,Math.PI*1.6),t.stroke();else if(n==="radio"){t.fillStyle="#c97b2c",t.beginPath(),t.arc(64,66,6,0,Math.PI*2),t.fill(),t.strokeStyle="#8c521c",t.lineWidth=3.4;for(const s of[14,23,31])t.beginPath(),t.arc(64,66,s,-Math.PI*.78,-Math.PI*.22),t.stroke()}else n==="water"?(t.fillStyle="#5b96b8",t.strokeStyle="#2d4b5e",t.lineWidth=3.2,t.beginPath(),t.moveTo(64,34),t.bezierCurveTo(80,54,82,74,64,77),t.bezierCurveTo(46,74,48,54,64,34),t.fill(),t.stroke(),t.fillStyle="rgba(255,255,255,0.65)",t.beginPath(),t.ellipse(58,58,3.5,6,-.3,0,Math.PI*2),t.fill()):n==="rest"&&(t.fillStyle="#73829e",t.strokeStyle="#364154",t.lineWidth=3,t.beginPath(),t.arc(60,58,17,.4,Math.PI*1.75),t.quadraticCurveTo(54,58,66,44),t.fill(),t.stroke(),t.fillStyle="#524030",t.font="bold 20px Georgia, serif",t.fillText("z",72,54));const r=new Oi(e);return r.colorSpace=Zt,r.needsUpdate=!0,r}class a1{constructor(){ze(this,"fxGroup",new Pt);ze(this,"anchors",new Map);ze(this,"iconSprites",new Map);ze(this,"iconTextures",new Map);ze(this,"particles",[]);ze(this,"radioRings",[]);ze(this,"sawdustGeo",new Ri(.055,.025,.035));ze(this,"dropletGeo",new js(.042,6,5));ze(this,"ringGeo",new Ks(.1,.145,22));ze(this,"radioNoteTex",null);ze(this,"radioNoteFlip",0);ze(this,"fxTimers",{counter:0,workbench:0,radio:0,well:0});ze(this,"craftCategory","wood")}getRadioNoteTexture(){if(this.radioNoteTex)return this.radioNoteTex;const e=document.createElement("canvas");e.width=96,e.height=96;const t=e.getContext("2d"),i=t.createRadialGradient(48,48,6,48,48,44);i.addColorStop(0,"rgba(255, 236, 170, 0.92)"),i.addColorStop(.6,"rgba(248, 206, 112, 0.35)"),i.addColorStop(1,"rgba(248, 206, 112, 0)"),t.fillStyle=i,t.beginPath(),t.arc(48,48,44,0,Math.PI*2),t.fill(),t.strokeStyle="#5c3c22",t.lineWidth=4.5,t.lineCap="round",t.fillStyle="#fff5cc";for(const s of[16,25])t.beginPath(),t.arc(54,42,s,-Math.PI*.42,Math.PI*.08),t.stroke();t.beginPath(),t.moveTo(42,62),t.lineTo(42,28),t.lineTo(58,24),t.stroke(),t.beginPath(),t.ellipse(36,63,8.5,6.2,-.35,0,Math.PI*2),t.fill(),t.stroke();const r=new Oi(e);return r.colorSpace=Zt,this.radioNoteTex=r,r}setCraftCategory(e){this.craftCategory=e}clear(){for(const e of this.iconSprites.values())this.fxGroup.remove(e),e.material.dispose();this.iconSprites.clear(),this.anchors.clear();for(const e of this.particles)this.fxGroup.remove(e.mesh),e.mesh.material.dispose();this.particles.length=0;for(const e of this.radioRings)this.fxGroup.remove(e.mesh),e.mesh.material.dispose();this.radioRings.length=0}register(e){this.anchors.set(e.id,e);let t=this.iconTextures.get(e.icon);t||(t=s1(e.icon),this.iconTextures.set(e.icon,t));const i=new ac({map:t,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),r=new ja(i);r.position.set(e.iconPos.x,e.iconPos.y,e.iconPos.z),r.scale.set(.68,.68,1),r.renderOrder=10,this.fxGroup.add(r),this.iconSprites.set(e.id,r)}get(e){return this.anchors.get(e)}all(){return[...this.anchors.values()]}isUnlocked(e,t){const i=this.anchors.get(e);return i?t[i.zone]>=i.minTier:!1}reserve(e,t){const i=this.anchors.get(e);return!i||i.occupantId&&i.occupantId!==t?!1:(this.releaseByOccupant(t),i.occupantId=t,!0)}releaseByOccupant(e){for(const t of this.anchors.values())t.occupantId===e&&(t.occupantId=null)}getAnchorOf(e){for(const t of this.anchors.values())if(t.occupantId===e)return t;return null}getActiveStationIds(){const e=new Set;for(const t of this.anchors.values())t.occupantId&&e.add(t.id);return e}pickNpcAnchor(e,t,i){const r=[];for(const s of i){const o=this.anchors.get(s);o&&(t[o.zone]<o.minTier||o.occupantId&&o.occupantId!==e||r.push(o))}return r.length===0?null:r[Math.floor(Math.random()*r.length)]}update(e,t,i){for(const c of this.anchors.values()){const d=this.iconSprites.get(c.id);if(!d)continue;const u=c.occupantId!==null&&i[c.zone]>=c.minTier,h=d.material,f=u?.94:0;h.opacity+=(f-h.opacity)*Math.min(1,e*7),d.visible=h.opacity>.02,d.visible&&(d.position.y=c.iconPos.y+Math.sin(t*3.1+c.iconPos.x)*.09)}const r=this.anchors.get("counter");if(r&&r.occupantId&&i[r.zone]>=r.minTier&&(this.fxTimers.counter+=e,this.fxTimers.counter>=.22)){this.fxTimers.counter=0;const c=[14709803,6066498,15913364];for(let d=0;d<2;d++){const u=new Ot({color:c[Math.floor(Math.random()*c.length)],transparent:!0,opacity:.94}),h=new xt(this.sawdustGeo,u);h.position.set(r.faceTarget.x-.05+(Math.random()-.5)*.24,1.23,r.faceTarget.z+.06+(Math.random()-.5)*.16),this.fxGroup.add(h),this.particles.push({mesh:h,vel:new B((Math.random()-.5)*.9,.85+Math.random()*.55,(Math.random()-.5)*.6),age:0,maxAge:.55+Math.random()*.2,kind:"sawdust"})}}const s=this.anchors.get("workbench");if(s&&s.occupantId&&i[s.zone]>=s.minTier&&(this.fxTimers.workbench+=e,this.fxTimers.workbench>=.24)){this.fxTimers.workbench=0;for(let c=0;c<2;c++){const d=s.occupantId==="erik"?"wood":this.craftCategory,u={wood:[15056514,13211220],electronics:[16757575,16769162],textile:[14272419,11030591],items:[14212578,11569738]},h=new Ot({color:u[d][c%2],transparent:!0,opacity:.92}),f=new xt(d==="electronics"?this.dropletGeo:this.sawdustGeo,h);d==="electronics"&&f.scale.setScalar(.55+Math.random()*.35),f.position.set(s.faceTarget.x+(Math.random()-.5)*.7,1.15,s.faceTarget.z+(Math.random()-.5)*.4),f.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.fxGroup.add(f),this.particles.push({mesh:f,vel:d==="electronics"?new B((Math.random()-.5)*1.4,1.3+Math.random()*.8,(Math.random()-.5)*1):new B((Math.random()-.5)*1.1,.9+Math.random()*.65,(Math.random()-.5)*.8),age:0,maxAge:d==="electronics"?.4+Math.random()*.2:.65+Math.random()*.25,kind:"sawdust"})}}const o=this.anchors.get("radio");if(o&&o.occupantId&&i[o.zone]>=o.minTier&&(this.fxTimers.radio+=e,this.fxTimers.radio>=.45)){this.fxTimers.radio=0;const c=new Ot({color:16766586,transparent:!0,opacity:.88,side:Mn,depthWrite:!1,depthTest:!1}),d=new xt(this.ringGeo,c);if(d.position.set(o.faceTarget.x-.14,1.66,o.faceTarget.z+.08),d.rotation.x=-.35,d.renderOrder=45,this.fxGroup.add(d),this.particles.push({mesh:d,vel:new B(0,.34,.05),age:0,maxAge:1.05,kind:"ring"}),this.radioNoteFlip++,this.radioNoteFlip%2===1){const u=new ac({map:this.getRadioNoteTexture(),transparent:!0,opacity:.92,depthWrite:!1,depthTest:!1}),h=new ja(u),f=(this.radioNoteFlip%4===1?1:-1)*.11;h.position.set(o.faceTarget.x-.14+f*.5,1.72,o.faceTarget.z+.1),h.scale.set(.32,.32,1),h.renderOrder=46,this.fxGroup.add(h),this.particles.push({mesh:h,vel:new B(f,.42,.04),age:0,maxAge:1.45,kind:"note"})}}const l=this.anchors.get("well");if(l&&l.occupantId&&i[l.zone]>=l.minTier&&(this.fxTimers.well+=e,this.fxTimers.well>=.28)){this.fxTimers.well=0;for(let c=0;c<2;c++){const d=new Ot({color:10147051,transparent:!0,opacity:.88}),u=new xt(this.dropletGeo,d);u.position.set(l.faceTarget.x+(Math.random()-.5)*.45,1.15,l.faceTarget.z+(Math.random()-.5)*.45),this.fxGroup.add(u),this.particles.push({mesh:u,vel:new B((Math.random()-.5)*.8,1.15+Math.random()*.55,(Math.random()-.5)*.8),age:0,maxAge:.65,kind:"droplet"})}}for(let c=this.particles.length-1;c>=0;c--){const d=this.particles[c];if(d.age+=e,d.age>=d.maxAge){this.fxGroup.remove(d.mesh),d.mesh.material.dispose(),this.particles.splice(c,1);continue}const u=d.age/d.maxAge;if(d.mesh.position.addScaledVector(d.vel,e),d.kind==="sawdust"||d.kind==="droplet"||d.kind==="chop")d.vel.y-=3.6*e;else if(d.kind==="ring")d.mesh.scale.setScalar(.55+u*1.45);else if(d.kind==="note"){const h=.28+Math.sin(u*Math.PI)*.14;d.mesh.scale.set(h,h,1)}d.mesh.material.opacity=Math.max(0,(1-u)*.92)}}}const mr=2,to={kitchen:{1:{virke:3,ved:2},2:{virke:6,ved:4,vatten:2}},workshop:{1:{virke:4,ved:2},2:{virke:7,ved:4}},bedroom:{1:{virke:3,ved:2},2:{virke:6,ved:3}},yard:{1:{virke:4,ved:3},2:{virke:8,ved:4,vatten:3}}},vu="solstorm_hd2d_state_v9_blueprint";function an(n){return Math.max(0,Math.min(100,Math.round(n)))}function o1(n){return typeof n=="string"&&Zi.some(e=>e.id===n)}function Wa(n,e=2){const t=Js(n),i={};for(const r of t.rooms)r.kind==="flex"&&(i[r.id]={role:r.defaultRole,tier:e});return i}function Ua(){return{currentBaseId:"farm_1_courtyard",day:1,freeUpgrades:!0,tableMealServed:!1,mealsCookedTotal:0,craftedChairs:0,resources:{ved:10,ravaror:6,vatten:8,virke:6,maltider:2,radioSignal:0},zoneTiers:{kitchen:2,workshop:2,bedroom:2,yard:2},buildingTiers:{farm_1_courtyard:Nn(2),farm_2_hillside:Nn(2),farm_3_stream:Nn(2),house_1_villa:Nn(2),house_2_bungalow:Nn(2),house_3_veranda:Nn(2),urban_1_hall:Nn(2),urban_2_lshape:Nn(2),urban_3_corridor:Nn(2)},flexRooms:{farm_1_courtyard:Wa("farm_1_courtyard",2),farm_2_hillside:Wa("farm_2_hillside",2),farm_3_stream:Wa("farm_3_stream",2)},characters:{player:{id:"player",name:"Spelaren",role:"Överlevare · Gård",portraitUrl:"../assets/animations/life/player-idle-strip.webp",needs:{hunger:76,energi:84,varme:74,humor:78},skills:{matlagning:{level:1,xp:15,xpToNext:100},snickeri:{level:1,xp:10,xpToNext:100},overlevnad:{level:1,xp:20,xpToNext:100}},equipment:[{id:"knife",name:"Skärkniv",slot:"Verktyg",bonus:"+15% matlagning",icon:"🔪"},{id:"sweater",name:"Ylletröja",slot:"Kläder",bonus:"+12 värme",icon:"🧶"},{id:"pack",name:"Fältryggsäck",slot:"Bärsäck",bonus:"+4 bärkapacitet",icon:"🎒"}]},erik:{id:"erik",name:"Erik",role:"Gårdshjälp · Snickare",portraitUrl:"../assets/animations/life/erik-idle-strip.webp",needs:{hunger:56,energi:76,varme:70,humor:72},skills:{matlagning:{level:1,xp:5,xpToNext:100},snickeri:{level:2,xp:35,xpToNext:140},overlevnad:{level:1,xp:40,xpToNext:100}},equipment:[{id:"belt",name:"Snickarbälte",slot:"Verktyg",bonus:"+15% snickeri",icon:"🔨"},{id:"boots",name:"Gummistövlar",slot:"Skor",bonus:"Tålig på gården",icon:"🥾"}]}}}}class zh{constructor(){ze(this,"state");ze(this,"listeners",new Set);this.state=this.load()}load(){var e,t;try{const i=window.localStorage.getItem(vu);if(!i)return Ua();const r=JSON.parse(i),s=Ua();return{currentBaseId:o1(r.currentBaseId)&&Os(r.currentBaseId).ready?r.currentBaseId:s.currentBaseId,day:typeof r.day=="number"?r.day:s.day,freeUpgrades:typeof r.freeUpgrades=="boolean"?r.freeUpgrades:!0,tableMealServed:typeof r.tableMealServed=="boolean"?r.tableMealServed:!1,mealsCookedTotal:typeof r.mealsCookedTotal=="number"?r.mealsCookedTotal:0,craftedChairs:typeof r.craftedChairs=="number"?Math.max(0,Math.min(mr,Math.round(r.craftedChairs))):0,resources:{...s.resources,...r.resources||{}},zoneTiers:{...s.zoneTiers,...r.zoneTiers||{}},buildingTiers:{...s.buildingTiers,...r.buildingTiers||{}},flexRooms:{...s.flexRooms,...r.flexRooms||{}},characters:{player:(e=r.characters)!=null&&e.player?{...s.characters.player,...r.characters.player}:s.characters.player,erik:(t=r.characters)!=null&&t.erik?{...s.characters.erik,...r.characters.erik}:s.characters.erik}}}catch{return Ua()}}save(){try{window.localStorage.setItem(vu,JSON.stringify(this.state))}catch{}for(const e of this.listeners)e()}subscribe(e){return this.listeners.add(e),()=>this.listeners.delete(e)}get(){return this.state}reset(){this.state=Ua(),this.save()}getBaseId(){return this.state.currentBaseId}setBaseId(e){Os(e).ready&&(this.state.currentBaseId=e,this.save())}getBuildingTiers(e=this.state.currentBaseId){return this.state.buildingTiers[e]||(this.state.buildingTiers[e]=Nn(2)),this.state.buildingTiers[e]}getBuildingTier(e,t=this.state.currentBaseId){return this.getBuildingTiers(t)[e]??2}setBuildingTier(e,t,i=this.state.currentBaseId){const r=jn.find(c=>c.key===e),s=r?r.maxTier:2,o=Math.max(0,Math.min(s,t)),l=this.getBuildingTiers(i);return l[e]=o,this.save(),o}setAllBuildingTiers(e,t=this.state.currentBaseId){this.state.buildingTiers[t]=Nn(e);const i=this.getFlexRooms(t);for(const r of Object.keys(i))i[r]={...i[r],tier:e};this.state.zoneTiers={kitchen:e,workshop:e,bedroom:e,yard:e},this.save()}getFlexRooms(e=this.state.currentBaseId){return this.state.flexRooms[e]||(this.state.flexRooms[e]=Wa(e,2)),this.state.flexRooms[e]}getFlexRoom(e,t=this.state.currentBaseId){const i=this.getFlexRooms(t);if(!i[e]){const s=Js(t).rooms.find(o=>o.id===e);i[e]={role:(s==null?void 0:s.defaultRole)??"empty",tier:2}}return i[e]}setFlexRoom(e,t,i=this.state.currentBaseId){const r=this.getFlexRoom(e,i),s={role:t.role??r.role,tier:t.tier??r.tier};return this.getFlexRooms(i)[e]=s,this.save(),s}setFreeUpgrades(e){this.state.freeUpgrades=e,this.save()}setTableMealServed(e){this.state.tableMealServed=e,this.save()}setZoneTier(e,t){this.state.zoneTiers[e]=t;const i=this.getBuildingTiers(this.state.currentBaseId);for(const r of jn)r.zone===e&&(i[r.key]=t>r.maxTier?r.maxTier:t);if(e==="bedroom"){const r=this.getFlexRooms(this.state.currentBaseId);for(const s of Object.keys(r))r[s]={...r[s],tier:t}}this.save()}canAffordUpgrade(e,t){if(this.state.freeUpgrades||t===0)return!0;const i=to[e][t],r=this.state.resources;return r.virke>=i.virke&&r.ved>=i.ved&&r.vatten>=(i.vatten??0)}payUpgradeIfEnabled(e,t){if(this.state.freeUpgrades||t===0)return!0;if(!this.canAffordUpgrade(e,t))return!1;const i=to[e][t];return this.state.resources.virke-=i.virke,this.state.resources.ved-=i.ved,i.vatten&&(this.state.resources.vatten-=i.vatten),this.save(),!0}addXp(e,t,i){const r=this.state.characters[e].skills[t];r.xp+=i;let s=!1;for(;r.xp>=r.xpToNext;)r.xp-=r.xpToNext,r.level+=1,r.xpToNext=Math.round(r.xpToNext*1.38),s=!0;return s}completeMealCook(e){const t=this.state.resources;t.ravaror>0&&(t.ravaror-=1),t.vatten>0&&(t.vatten-=1),t.ved>0&&(t.ved-=1);const i=this.state.characters.player.skills.matlagning.level>=2?1:0,r=(e===0?1:e===1?2:3)+i;t.maltider+=r,this.state.mealsCookedTotal+=1,this.state.tableMealServed=!0;const s=this.state.characters.player.needs;s.varme=an(s.varme+8),s.humor=an(s.humor+6),s.energi=an(s.energi-4);const o=this.addXp("player","matlagning",28);return this.save(),{yieldMeals:r,leveledUp:o}}eatTableMeal(e,t=!0){t&&this.state.resources.maltider>0&&(this.state.resources.maltider-=1),t&&(this.state.tableMealServed=!1);const i=this.state.characters[e].needs,r=i.hunger,s=i.humor;return i.hunger=an(i.hunger+34),i.humor=an(i.humor+18),i.energi=an(i.energi+10),i.varme=an(i.varme+8),this.save(),{hungerGain:i.hunger-r,humorGain:i.humor-s}}completeWellDraw(e,t){const i=t===2?4:t===1?3:2;this.state.resources.vatten+=i,this.state.characters[e].needs.energi=an(this.state.characters[e].needs.energi-4);const r=this.addXp(e,"overlevnad",18);return this.save(),{waterGain:i,leveledUp:r}}completeWorkbenchCraft(e,t){const i=this.state.characters.player.equipment.some(c=>c.id==="toolbox"),r=(t===2?4:t===1?3:2)+(i?1:0);this.state.resources.virke+=r,this.state.characters[e].needs.energi=an(this.state.characters[e].needs.energi-5);const s=this.addXp(e,"snickeri",24);let o=null;const l=this.state.characters.player.equipment;return t>=1&&!i&&(l.push({id:"toolbox",name:"Verktygslåda",slot:"Verktyg",bonus:"+1 Virke vid snickeri",icon:"🧰"}),o="Verktygslåda"),this.save(),{virkeGain:r,leveledUp:s,unlockedGear:o}}completeRadioScan(e){this.state.resources.radioSignal+=1,this.state.characters[e].needs.humor=an(this.state.characters[e].needs.humor+10);const t=this.addXp(e,"overlevnad",25);return this.save(),{signals:this.state.resources.radioSignal,leveledUp:t}}completeBedRest(e,t){const i=this.state.characters[e].needs;i.energi=an(i.energi+(t===2?32:t===1?24:18)),i.varme=an(i.varme+(t===2?14:8)),i.humor=an(i.humor+8),this.save()}advanceDay(e){this.state.day+=1;const t=this.state.resources,i=this.state.zoneTiers,r=Math.max(1,3-i.kitchen+(e?1:0));t.ved=Math.max(0,t.ved-r),t.vatten=Math.max(0,t.vatten-2),t.maltider>0&&(t.maltider-=1);const s=i.yard===2?4:i.yard===1?2:0,o=i.yard===2?2:1;t.ravaror+=s,t.ved+=o;for(const c of["player","erik"]){const d=this.state.characters[c].needs;d.hunger=an(d.hunger-14),d.energi=an(d.energi+10);const u=(i.kitchen+i.bedroom)*3-(e?12:4);d.varme=an(d.varme+u),d.humor=an(d.humor+(i.kitchen>=2?4:0)-(d.hunger<30?8:0))}this.save();const l=s>0?" · +"+s+" Råvaror från gården":"";return{summary:"Dag "+this.state.day+" · -"+r+" Ved, -2 Vatten"+l}}getCraftedChairs(){return this.state.craftedChairs}setCraftedChairs(e){const t=Math.max(0,Math.min(mr,Math.round(e)));return this.state.craftedChairs=t,this.save(),t}completeChairCraft(e){const t=Math.min(mr,this.state.craftedChairs+1);this.state.craftedChairs=t,this.state.characters[e].needs.energi=an(this.state.characters[e].needs.energi-4);const i=this.addXp(e,"snickeri",26);return this.save(),{craftedChairs:t,maxChairs:mr,xp:26,leveledUp:i}}getMilestones(){const e=this.state.zoneTiers,t=[{title:"Kök & matlagning (T2)",done:e.kitchen>=2,progressText:"T"+e.kitchen+"/2"},{title:"Lada & verkstad (T2)",done:e.workshop>=2,progressText:"T"+e.workshop+"/2"},{title:"Flexrum utbyggda (T2)",done:e.bedroom>=2,progressText:"T"+e.bedroom+"/2"},{title:"Gård & utestationer (T2)",done:e.yard>=2,progressText:"T"+e.yard+"/2"},{title:"Laga en måltid",done:this.state.mealsCookedTotal>=1,progressText:this.state.mealsCookedTotal+"/1"}],i=t.filter(r=>r.done).length;return{milestones:t,readinessPct:Math.round(i/t.length*100)}}}new zh;const l1={matlagning:{name:"Matlagning",ico:"🍲"},snickeri:{name:"Snickeri",ico:"🪚"},overlevnad:{name:"Överlevnad",ico:"🧭"}},c1={kitchen:"Köket",workshop:"Verkstaden",bedroom:"Sovrum & Radio",yard:"Gården"};function za(n,e,t,i){return'<div class="need-row'+(t<35?" need-low":"")+'"><div class="need-head"><span>'+e+" "+n+"</span><strong>"+t+'%</strong></div><div class="bar-track"><div class="bar-fill '+i+'" style="width:'+t+'%"></div></div></div>'}function d1(n){const e=["matlagning","snickeri","overlevnad"].map(i=>{const r=n.skills[i],s=Math.min(100,Math.round(r.xp/Math.max(1,r.xpToNext)*100)),o=l1[i];return'<div class="skill-row"><div class="skill-head"><span>'+o.ico+" "+o.name+'</span><span class="lv-pill">Nivå '+r.level+" · "+r.xp+"/"+r.xpToNext+' XP</span></div><div class="bar-track xp-track"><div class="bar-fill fill-xp" style="width:'+s+'%"></div></div></div>'}).join(""),t=n.equipment.map(i=>'<div class="gear-card"><span class="gear-ico">'+i.icon+'</span><div class="gear-meta"><strong>'+i.name+"</strong><span>"+i.slot+" · "+i.bonus+"</span></div></div>").join("");return'<div class="char-hero"><div class="char-portrait" style="background-image:url('+n.portraitUrl+')"></div><div class="char-intro"><h3>'+n.name+"</h3><p>"+n.role+'</p></div></div><section class="sheet-sec"><h4>Behov</h4><div class="needs-grid">'+za("Hunger","🍲",n.needs.hunger,"fill-hunger")+za("Energi","⚡",n.needs.energi,"fill-energy")+za("Värme","🔥",n.needs.varme,"fill-warmth")+za("Humör","☀",n.needs.humor,"fill-morale")+'</div></section><section class="sheet-sec"><h4>Färdigheter</h4>'+e+'</section><section class="sheet-sec"><h4>Utrustning</h4><div class="gear-grid">'+t+"</div></section>"}class u1{constructor(e,t){ze(this,"activeTab","player");ze(this,"isOpen",!1);ze(this,"resBarEl");ze(this,"dayBadgeEl");ze(this,"modalEl");ze(this,"bodyEl");ze(this,"tabBtns");var i,r;this.store=e,this.cb=t,this.resBarEl=document.getElementById("res-bar"),this.dayBadgeEl=document.getElementById("day-badge"),this.modalEl=document.getElementById("sheet-modal"),this.bodyEl=document.getElementById("sheet-body"),this.tabBtns=document.querySelectorAll(".sheet-tab"),(i=document.getElementById("btn-sheet"))==null||i.addEventListener("click",()=>this.open("player")),(r=document.getElementById("sheet-close"))==null||r.addEventListener("click",()=>this.close()),this.modalEl.addEventListener("click",s=>{s.target===this.modalEl&&this.close()}),this.tabBtns.forEach(s=>{s.addEventListener("click",()=>{const o=s.dataset.tab;o&&this.setTab(o)})}),this.store.subscribe(()=>this.render()),this.render()}open(e="player"){this.isOpen=!0,this.activeTab=e,this.modalEl.classList.remove("hidden"),this.render()}close(){this.isOpen=!1,this.modalEl.classList.add("hidden")}setTab(e){this.activeTab=e,this.render()}isDrawerOpen(){return this.isOpen}render(){var c,d,u;const e=this.store.get(),t=e.resources;this.dayBadgeEl.textContent="Dag "+e.day;const i=e.tableMealServed?'<span class="res-chip res-waiting" title="Mat står på bordet">🍽 På bordet</span>':"";if(this.resBarEl.innerHTML='<span class="res-chip" title="Ved">🪵 <b>'+t.ved+'</b><small>Ved</small></span><span class="res-chip" title="Råvaror">🥕 <b>'+t.ravaror+'</b><small>Råv</small></span><span class="res-chip" title="Vatten">💧 <b>'+t.vatten+'</b><small>Vat</small></span><span class="res-chip" title="Virke">🪚 <b>'+t.virke+'</b><small>Virke</small></span><span class="res-chip" title="Måltider">🍲 <b>'+t.maltider+"</b><small>Mat</small></span>"+i+'<button id="btn-next-day" class="next-day-btn" type="button">+1 Dag</button>',(c=document.getElementById("btn-next-day"))==null||c.addEventListener("click",()=>this.cb.onAdvanceDay()),!this.isOpen)return;if(this.tabBtns.forEach(h=>h.classList.toggle("active",h.dataset.tab===this.activeTab)),this.activeTab==="player"||this.activeTab==="erik"){this.bodyEl.innerHTML=d1(e.characters[this.activeTab]);return}const{milestones:r,readinessPct:s}=this.store.getMilestones(),o=r.map(h=>'<div class="ms-row'+(h.done?" ms-done":"")+'"><span class="ms-check">'+(h.done?"✓":"○")+'</span><span class="ms-title">'+h.title+'</span><span class="ms-prog">'+h.progressText+"</span></div>").join(""),l=["kitchen","workshop","bedroom","yard"].map(h=>{const f=e.zoneTiers[h],m=f===0?"Bas":"T"+f,_=to[h][1],S=to[h][2],g=f===2?"Fullt utbyggd (T2)":(()=>{const p=f===0?_:S,L=p.vatten?", "+p.vatten+" Vatten":"";return"Nästa (T"+(f+1)+"): "+p.virke+" Virke, "+p.ved+" Ved"+L})();return'<div class="cost-row"><div><strong>'+c1[h]+'</strong> <span class="tier-tag">'+m+'</span><div class="cost-sub">'+g+'</div></div><span class="free-badge">'+(e.freeUpgrades?"Gratis i testläge":"Kostnad aktiv")+"</span></div>"}).join("");this.bodyEl.innerHTML='<div class="base-banner"><div><strong>Bas 1: Bondgården</strong><span>1 / 9 baser · Radiosignaler: '+t.radioSignal+'</span></div><span class="free-badge big">'+(e.freeUpgrades?"Gratis i testläge":"Betalningsläge")+'</span></div><section class="sheet-sec"><div class="need-head"><span>Bas-beredskap</span><strong>'+s+'%</strong></div><div class="bar-track"><div class="bar-fill fill-xp" style="width:'+s+'%"></div></div></section><section class="sheet-sec"><h4>Milstolpar</h4>'+o+'</section><section class="sheet-sec"><h4>Planerade uppgraderingskostnader</h4>'+l+'</section><div class="sheet-footer"><label class="free-toggle"><input id="chk-free-upg" type="checkbox" '+(e.freeUpgrades?"checked":"")+' /> Gratis uppgraderingar (testläge)</label><button id="btn-reset-save" class="reset-btn" type="button">Nollställ</button></div>',(d=document.getElementById("chk-free-upg"))==null||d.addEventListener("change",h=>{this.store.setFreeUpgrades(h.target.checked)}),(u=document.getElementById("btn-reset-save"))==null||u.addEventListener("click",()=>this.cb.onResetState())}}class h1{constructor(e,t){ze(this,"root");ze(this,"selected","wood");ze(this,"visible",!1);ze(this,"chairBtn");const i=document.createElement("div");i.id="craft-picker",i.className="craft-picker hidden",i.setAttribute("role","toolbar"),i.setAttribute("aria-label","Välj vad du vill tillverka");const r=document.createElement("span");r.className="craft-picker-title",r.textContent="Tillverka",i.appendChild(r);for(const o of r1){const l=Kr[o],c=document.createElement("button");c.type="button",c.className="craft-cat-btn"+(o===this.selected?" active":""),c.dataset.craft=o,c.title=l.label+" · "+l.benchPropHint,c.setAttribute("aria-label",l.label),c.innerHTML='<span class="craft-cat-ico">'+l.icon+'</span><span class="craft-cat-lbl">'+l.shortLabel+"</span>",c.addEventListener("click",d=>{d.stopPropagation(),e(o)}),i.appendChild(c)}const s=document.createElement("button");s.type="button",s.id="craft-chair-btn",s.className="craft-cat-btn craft-chair-btn",s.dataset.action="craft-chair",s.title="Snickra en köksstol som placeras framför köksbordet (Gratis i testläge)",s.setAttribute("aria-label","Snickra stol"),s.innerHTML='<span class="craft-cat-ico">🪑</span><span class="craft-cat-lbl">Snickra stol</span><span class="craft-chair-badge">Gratis · 0/2</span>',s.addEventListener("click",o=>{o.stopPropagation(),t&&t()}),i.appendChild(s),this.chairBtn=s;for(const o of["pointerdown","pointerup","click"])i.addEventListener(o,l=>l.stopPropagation());document.getElementById("app").appendChild(i),this.root=i}setChairProgress(e,t,i=!1){const r=this.chairBtn.querySelector(".craft-chair-badge"),s=e>=t;r&&(r.textContent=s?e+"/"+t+" Klar":"Gratis · "+e+"/"+t),this.chairBtn.classList.toggle("done",s),this.chairBtn.classList.toggle("active",i&&!s)}setSelected(e){this.selected=e,this.root.querySelectorAll(".craft-cat-btn[data-craft]").forEach(t=>{const i=t.dataset.craft===e;t.classList.toggle("active",i),t.setAttribute("aria-pressed",i?"true":"false")})}getSelected(){return this.selected}setVisible(e){e!==this.visible&&(this.visible=e,this.root.classList.toggle("hidden",!e))}isVisible(){return this.visible}}const $i="../assets/animations/",Ai=document.getElementById("scene"),Ci=new L_({canvas:Ai,antialias:!0,powerPreference:"high-performance"});Ci.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Ci.setSize(window.innerWidth,window.innerHeight);Ci.outputColorSpace=Zt;Ci.toneMapping=zu;Ci.toneMappingExposure=1.06;Ci.shadowMap.enabled=!0;Ci.shadowMap.type=Iu;const $t=new Pp,Fh=new Xe("#d8cdb8"),f1=new Xe("#cfdbe3"),p1=new Xe("#121b2a");$t.background=Fh.clone();$t.fog=new Lc("#d8cdb8",.014);const Sn=new Pn(34,window.innerWidth/window.innerHeight,.5,95),Nh=new Xp(16774366,7037e3,.92);$t.add(Nh);const Dn=new Zp(16770749,1.55);Dn.position.set(14,21,12);Dn.castShadow=!0;Dn.shadow.mapSize.set(1024,1024);Dn.shadow.camera.left=-18;Dn.shadow.camera.right=18;Dn.shadow.camera.top=16;Dn.shadow.camera.bottom=-16;Dn.shadow.camera.near=2;Dn.shadow.camera.far=52;Dn.shadow.bias=-8e-4;$t.add(Dn);const st=new zh,gr=st.get();let rt=Os(gr.currentBaseId);rt.mirrorX;const wr=new Gp,Qs=k_();let He=Dh(Qs,wr,rt.id,st.getBuildingTiers(rt.id),st.getFlexRooms(rt.id));$t.add(He.root);const ht=new a1;for(const n of He.anchors)ht.register(n);$t.add(ht.fxGroup);const yu=new Set(["idle","walk","sleep","chop","cook","carry","carry_slow","carry_box","place_box","eat","craft","radio","craft_wood","craft_electronics","craft_textile","craft_items"]),bu=new Set(["idle","walk","eat","craft"]),Pe=new Nc(wr,{idle:{url:$i+"life/player-idle-strip.webp",frames:6,fps:4.5},walk:{url:$i+"life/player-walk-strip.webp",frames:6,fps:8},chop:{url:"./sprites/player-chop-strip.webp",frames:4,fps:6.5},cook:{url:"./sprites/player-stove-strip.webp",frames:4,fps:4.8},carry:{url:"./sprites/player-carry-strip.webp",frames:4,fps:7.5},carry_slow:{url:"./sprites/player-carry-strip.webp",frames:4,fps:5.4},carry_box:{url:"./sprites/player-carry-box-strip.webp",frames:8,fps:6.5},place_box:{url:"./sprites/player-place-box-strip.webp",frames:6,fps:3.6,loop:!1},eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6},craft:{url:"./sprites/player-workshop-strip.webp",frames:4,fps:5.5},...D_,radio:{url:"./sprites/player-radio-strip.webp",frames:4,fps:4.2},sleep:{url:"./sprites/player-sleep-strip.webp",frames:4,fps:1.6}},"idle",1.88,Qs.contactShadow,.54);Pe.group.position.set(rt.spawns.player.x,.28,rt.spawns.player.z);$t.add(Pe.group);const Ze=new Nc(wr,{idle:{url:$i+"life/erik-idle-strip.webp",frames:6,fps:4.5},walk:{url:$i+"life/erik-walk-strip.webp",frames:6,fps:8},eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8},craft:{url:"./sprites/erik-workshop-strip.webp",frames:4,fps:5.5}},"idle",1.92,Qs.contactShadow,.54);Ze.group.position.set(rt.spawns.erik.x,0,rt.spawns.erik.z);$t.add(Ze.group);const si=new Nc(wr,{idle:{url:$i+"life/cat-tabby-idle-strip.webp",frames:6,fps:3.5},walk:{url:$i+"life/cat-tabby-roam-strip.webp",frames:8,fps:8}},"idle",.86,Qs.contactShadow,.28);si.group.position.set(rt.spawns.cat.x,.28,rt.spawns.cat.z);$t.add(si.group);const Gi=new mh(wr,{...I_,portraitUrl:$i+"life/player-idle-strip.webp"}),Xi=new mh(wr,{...U_,portraitUrl:$i+"life/erik-idle-strip.webp"});$t.add(Gi.group);$t.add(Xi.group);function m1(){var r,s,o,l;const n=$n;if(Gi.group.visible=n,Xi.group.visible=n,(r=Pe.setBodyVisible)==null||r.call(Pe,!n),(s=Ze.setBodyVisible)==null||s.call(Ze,!n),He.setSeatedBodiesHidden(n),!n)return;const e=He.getSeatedPositions(),t=e.player??{x:Pe.group.position.x,z:Pe.group.position.z},i=e.erik??{x:Ze.group.position.x,z:Ze.group.position.z};Gi.placeAt(t.x,t.z,.28),Xi.placeAt(i.x,i.z,.28),Gi.setFacingLeft(((o=Pe.getFlipX)==null?void 0:o.call(Pe))??!1),Xi.setFacingLeft(((l=Ze.getFlipX)==null?void 0:l.call(Ze))??!1),Gi.update(Sn),Xi.update(Sn)}const wi=new xt(new Ks(.18,.34,24),new Ot({color:16770227,transparent:!0,opacity:0,side:Mn,depthWrite:!1}));wi.rotation.x=-Math.PI/2;wi.visible=!1;$t.add(wi);let Cs=99;function g1(n,e,t){wi.position.set(n,e+.04,t),wi.scale.setScalar(.5),wi.visible=!0,Cs=0}const Za=[],x1=new $s(.12,0);function Bh(n){const e=[16768931,15906155,16774624,14187594];for(let t=0;t<16;t++){const i=new xt(x1,new Ot({color:e[t%e.length],transparent:!0,opacity:.9})),r=t/16*Math.PI*2+Math.random()*.4,s=1.4+Math.random()*2.1;i.position.copy(n).add(new B((Math.random()-.5)*1.6,.2,(Math.random()-.5)*1.6)),$t.add(i),Za.push({mesh:i,vel:new B(Math.cos(r)*s,1.8+Math.random()*1.8,Math.sin(r)*s),life:0,maxLife:.65+Math.random()*.35})}}const oo=260,Ya=new Float32Array(oo*3),Oh=new Float32Array(oo);for(let n=0;n<oo;n++)Ya[n*3]=(Math.random()-.5)*32,Ya[n*3+1]=Math.random()*14,Ya[n*3+2]=(Math.random()-.5)*28,Oh[n]=1.1+Math.random()*1.3;const Wc=new gn;Wc.setAttribute("position",new Hn(Ya,3));const Zc=new Up(Wc,new ah({color:16251903,size:.22,transparent:!0,opacity:.85,depthWrite:!1}));Zc.visible=!1;$t.add(Zc);let ur=!1,Cn=!1,$n=!1,ks=!1,pn=0,Qo=0;const mt={kitchen:gr.zoneTiers.kitchen,workshop:gr.zoneTiers.workshop,bedroom:gr.zoneTiers.bedroom,yard:gr.zoneTiers.yard},xc=["Base","T1","T2"],_1={kitchen:"Kitchen",workshop:"Workshop",bedroom:"Bedroom & Radio",yard:"Yard"},el=document.getElementById("toast"),Hh=document.getElementById("hint"),Ps=document.getElementById("btn-action");let Su=0;function ft(n){el.textContent=n,el.classList.add("show"),Hh.classList.add("faded"),window.clearTimeout(Su),Su=window.setTimeout(()=>el.classList.remove("show"),2e3)}function Gh(){document.querySelectorAll(".upg-btn").forEach(n=>{const e=n.dataset.zone,t=mt[e];He.setZoneTier(e,t),n.dataset.tier=String(t);const i=n.querySelector("[data-tier-label]");i&&(i.textContent=xc[t])})}const lo=new u1(st,{onAdvanceDay:()=>{const{summary:n}=st.advanceDay(Cn);ft(n)},onResetState:()=>{st.reset();const n=st.get();for(const e of["kitchen","workshop","bedroom","yard"])mt[e]=n.zoneTiers[e];_i=!1,Jn=!1,He.setMealServed(!1),fs(),Gh(),ft("Testdata nollställd (Dag 1)")}}),es=new h1(n=>{jc(n)},()=>{Vh()});function fs(n){const e=st.getCraftedChairs();He.setCraftedChairs(e);const t=n!==void 0?n:Gt==="craft_chair";es.setChairProgress(e,mr,t)}Gh();He.setMealServed(gr.tableMealServed);fs(!1);document.querySelectorAll(".upg-btn").forEach(n=>{n.addEventListener("click",()=>{const e=n.dataset.zone,t=(mt[e]+1)%3;if(!st.payUpgradeIfEnabled(e,t)){ft("För lite resurser (slå på Gratis i testläge i Bas-fliken)");return}mt[e]=t,st.setZoneTier(e,t),He.setZoneTier(e,t),de&&de.zone===e&&t<de.minTier&&(ht.releaseByOccupant("player"),de=null,Pe.setAnim("idle")),Mt&&Mt.zone===e&&t<Mt.minTier&&(Mt=null),je&&je.zone===e&&t<je.minTier&&(ht.releaseByOccupant("erik"),je=null,Ze.setAnim("idle")),wt&&wt.zone===e&&t<wt.minTier&&(wt=null),n.dataset.tier=String(t);const i=n.querySelector("[data-tier-label]");i&&(i.textContent=xc[t]),Bh(He.zoneCenters[e]),ft(`${_1[e]} → ${xc[t]}`)})});const tl=document.getElementById("btn-night"),nl=document.getElementById("btn-snow"),il=document.getElementById("btn-cam");tl.addEventListener("click",()=>{ur=!ur,tl.setAttribute("aria-pressed",String(ur)),tl.innerHTML=ur?'<span class="ico">☾</span><span class="lbl">Night</span>':'<span class="ico">☀</span><span class="lbl">Day</span>',ft(ur?"Night · Warm lanterns lit":"Swedish afternoon sun")});nl.addEventListener("click",()=>{Cn=!Cn,nl.setAttribute("aria-pressed",String(Cn)),nl.innerHTML=Cn?'<span class="ico">❄</span><span class="lbl">Winter</span>':'<span class="ico">❄</span><span class="lbl">Summer</span>',He.setSnow(Cn),Zc.visible=Cn,ft(Cn?"Winter snow settled":"Summer meadow restored")});il.addEventListener("click",()=>{$n=!$n,il.setAttribute("aria-pressed",String($n)),il.innerHTML=$n?'<span class="ico">◎</span><span class="lbl">Tactical</span>':'<span class="ico">⌂</span><span class="lbl">Base Cam</span>',He.tacticalGroup.visible=$n,ft($n?"Tactical Cam · Sight cone & cover":"Base Cam · 2.5D cutaway")});let Bn=[],Mt=null,de=null;const Mu=3.6;let on="none",hr=0,_i=gr.tableMealServed,Jn=!1,xr=0;const v1=2.8,_c=4.5;let bi=0;const wu=["P4 Beredskap: Solstormen bedarrar över Närke — klart och lugnt väder väntas imorgon.","Kortvåg: En gård nära Hallsberg meddelar att vägen söderut är farbar.","Kortvåg: Sprakig dragspelsmusik från en amatörradio i Örebro — stämningen stiger!","P4 Beredskap: Håll ved och vatten redo, nattfrosten dröjer sig kvar över slätten."],ps=document.createElement("div");ps.id="radio-progress";ps.style.cssText="position:fixed;left:50%;bottom:88px;transform:translateX(-50%);z-index:25;display:none;align-items:center;gap:10px;padding:7px 14px;border-radius:999px;background:rgba(42,30,20,0.88);border:1px solid rgba(235,186,102,0.55);color:#f8edd8;font:600 13px/1.2 system-ui,-apple-system,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,0.35);pointer-events:none;backdrop-filter:blur(4px);";ps.innerHTML='<span>📻 Lyssnar på radion</span><span style="width:92px;height:7px;border-radius:999px;background:rgba(255,240,200,0.18);overflow:hidden;display:inline-block;"><span id="radio-progress-fill" style="display:block;height:100%;width:0%;background:linear-gradient(90deg,#e6a84a,#ffe596);border-radius:999px;transition:width 80ms linear;"></span></span>';document.body.appendChild(ps);const y1=ps.querySelector("#radio-progress-fill");function ts(){const n=(de==null?void 0:de.id)==="radio"&&Bn.length===0&&bi>0;if(ps.style.display=n?"flex":"none",n){const e=Math.max(0,Math.min(100,(_c-bi)/_c*100));y1.style.width=e.toFixed(1)+"%"}}function b1(){bi=0,ts();const n=st.completeRadioScan("player"),e=wu[(n.signals-1)%wu.length],t=n.leveledUp?" · Överlevnad NIVÅ UPP!":"";ft(`📻 ${e} (+10 Humör · +25 XP)${t}`),ht.releaseByOccupant("player"),de=null,He.setStationOccupied("radio",null),Pe.group.visible=!0,Pe.setAnim("idle")}let Gt="none",_r=0,Yn="wood",rl="wood",As=0,Gs=[...rt.spawns.erikSpots];const S1=["workbench","well","utekok"],M1=.72,w1=2.5;let Rn=[],wt=null,je=null,gi=1.6,yr=0;function Yc(n){((je==null?void 0:je.id)===n||(wt==null?void 0:wt.id)===n)&&(ht.releaseByOccupant("erik"),je=null,wt=null,yr=(yr+1)%Gs.length,Rn=Hi({x:Ze.group.position.x,z:Ze.group.position.z},Gs[yr]),gi=2.6)}function qc(n){return n==="table_seat_front_left"?st.getCraftedChairs()>=1:n==="table_seat_front_right"?st.getCraftedChairs()>=2:!0}function $c(n,e){let t=null,i=1/0;for(const r of Ih){if(!qc(r))continue;const s=ht.get(r);if(!s)continue;const o=e!=="player"&&((de==null?void 0:de.id)===r||(Mt==null?void 0:Mt.id)===r),l=e!=="erik"&&((je==null?void 0:je.id)===r||(wt==null?void 0:wt.id)===r);if(o||l)continue;const c=Math.hypot(n.x-s.standPos.x,n.z-s.standPos.z);c<i&&(i=c,t=s)}return t}function E1(){return fn(je==null?void 0:je.id)||fn(wt==null?void 0:wt.id)}function T1(){const n=$c({x:Ze.group.position.x,z:Ze.group.position.z},"erik");n&&(ht.releaseByOccupant("erik"),je=null,wt=n,Rn=Hi({x:Ze.group.position.x,z:Ze.group.position.z},n.standPos))}function Xh(){if(st.get().tableMealServed||_i)return ft("Mat står redan på bordet — ät upp den först!"),!1;const n=ht.get("counter");return n?(on="chop",hr=0,kn(n.standPos,n,!0),ft("Går till bänken för att laga mat..."),!0):!1}function Kc(n){Yn=n,es.setSelected(n)}function jc(n){n&&Uh(n)&&Kc(n);const e=ht.get("workbench");return e?mt[e.zone]<e.minTier?(kn(e.standPos,null),ft(e.coldMessage),!1):(Gt="craft",_r=0,kn(e.standPos,e,!1,!0),fs(),ft(Kr[Yn].startToast),!0):!1}function Vh(){if(st.getCraftedChairs()>=mr)return ft("Köksbordet har redan 2 snickrade stolar framför bordet (2/2)"),!1;const n=ht.get("workbench");return n?mt[n.zone]<n.minTier?(kn(n.standPos,null),ft("Uppgradera Verkstad till T1 (gratis) för att snickra stolar"),!1):(Kc("wood"),Gt="craft_chair",_r=0,kn(n.standPos,n,!1,!0),fs(),ft("Går till arbetsbänken för att snickra en köksstol (Gratis)..."),!0):!1}function Jc(){return _i||st.get().tableMealServed}function A1(n){if(!Jc())return!1;if(Jn&&(!n||(de==null?void 0:de.id)===n||(Mt==null?void 0:Mt.id)===n))return!0;let e=null;if(n&&fn(n)&&qc(n)&&(e=ht.get(n)??null),e||(e=$c({x:Pe.group.position.x,z:Pe.group.position.z},"player")),!e){if(e=ht.get("table_seat_left")??null,!e)return!1;Yc(e.id)}return kn(e.standPos,e),Jn=!0,xr=0,ft("Sätter sig och äter varm gryta"),!0}function R1(){if(Jn=!1,xr=0,bi=0,ts(),Jc()){const n=E1();st.eatTableMeal("player",!n),n||(_i=!1,He.setMealServed(!1)),ft("Mätt & varm (+Hunger, +Energi)")}ht.releaseByOccupant("player"),de=null,Pe.setAnim("idle")}function kn(n,e=null,t=!1,i=!1){Jn=!1,xr=0,t||(on="none",hr=0),i||(Gt="none",_r=0),ht.releaseByOccupant("player"),de=null,Mt=e,e&&Yc(e.id);const r=(e==null?void 0:e.id)==="counter"||(e==null?void 0:e.id)==="stove";Bn=Hi({x:Pe.group.position.x,z:Pe.group.position.z},n,r);const s=ao(n)==="yard"?0:.28;g1(n.x,s,n.z),Hh.classList.add("faded")}function Qc(n){if(n==="counter"||n==="stove")return Xh();if(n==="workbench")return jc();if(fn(n)&&!qc(n))return ft("Snickra en stol vid arbetsbänken först"),!1;if((n==="table_serve"||fn(n))&&Jc())return A1(fn(n)?n:void 0);const e=ht.get(n);return e?mt[e.zone]<e.minTier?(kn(e.standPos,null),ft(e.coldMessage),!1):(kn(e.standPos,e),ft(`Walking to ${e.label}`),!0):!1}let qn=null;Ps.addEventListener("click",()=>{qn&&Qc(qn.id)});const Eu=[{x:-3.2,z:-.7},{x:4.1,z:-1.7},{x:1.8,z:.8},{x:-1.4,z:3.9}];let sl=[],al=1.6,ol=0;function Tu(){const n=(de==null?void 0:de.id)??(Mt==null?void 0:Mt.id);return n==="counter"||n==="stove"}function ll(n,e,t,i,r=!1){if(e.length===0)return!1;const s=e[0],o=s.x-n.group.position.x,l=s.z-n.group.position.z,c=Math.hypot(o,l);Math.abs(o)>.04&&n.setFlipX(o<0),c<=t*i+.04?(n.group.position.x=s.x,n.group.position.z=s.z,e.shift()):(n.group.position.x+=o/c*t*i,n.group.position.z+=l/c*t*i);const d=Hs({x:n.group.position.x,z:n.group.position.z},r);n.group.position.x=d.x,n.group.position.z=d.z;const u=ao(d)==="yard"?0:.28;return n.group.position.y+=(u-n.group.position.y)*Math.min(1,i*12),e.length>0}const oi=new B(0,.4,.3);let cs=window.innerWidth<520?1.62:1.32;function vc(){oi.x=Math.max(-14,Math.min(14,oi.x)),oi.z=Math.max(-10,Math.min(11,oi.z)),cs=Math.max(.62,Math.min(2.35,cs))}function Wh(n){Qo+=(($n?1:0)-Qo)*Math.min(1,n*5.5);const t=new B(0,14.5,16.5),i=new B(0,22,6.2),r=t.lerp(i,Qo).multiplyScalar(cs);Sn.position.copy(oi).add(r),Sn.lookAt(oi.x,.2,oi.z)}const cl=new qp,dl=new ct,ti=new Map;let br=null,vr=null,Xs=!1,ns=0;function C1(n,e){const t=Ai.getBoundingClientRect();dl.x=(n-t.left)/t.width*2-1,dl.y=-((e-t.top)/t.height)*2+1,cl.setFromCamera(dl,Sn);const i=[];for(const o of ht.all())for(const l of o.hitMeshes){let c=!0,d=l;for(;d;){if(!d.visible){c=!1;break}d=d.parent}c&&i.push(l)}const r=cl.intersectObjects(i,!1);if(r.length>0){const o=r[0].object.userData.station;if(ht.get(o)){Qc(o);return}}const s=cl.intersectObjects(He.walkableMeshes,!1);if(s.length>0){const o=s[0].point;kn({x:o.x,z:o.z},null)}}Ai.addEventListener("pointerdown",n=>{if(!lo.isDrawerOpen()){if(Ai.setPointerCapture(n.pointerId),ti.set(n.pointerId,{x:n.clientX,y:n.clientY}),ti.size===1)br={x:n.clientX,y:n.clientY},vr={x:n.clientX,y:n.clientY},Xs=!1;else if(ti.size===2){const e=[...ti.values()];ns=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y),Xs=!0}}});Ai.addEventListener("pointermove",n=>{if(ti.has(n.pointerId)){if(ti.set(n.pointerId,{x:n.clientX,y:n.clientY}),ti.size===2){const e=[...ti.values()],t=Math.hypot(e[0].x-e[1].x,e[0].y-e[1].y);ns>0&&(cs*=ns/Math.max(10,t),vc()),ns=t;return}if(br&&vr){if(Math.hypot(n.clientX-br.x,n.clientY-br.y)>9&&(Xs=!0),Xs){const t=n.clientX-vr.x,i=n.clientY-vr.y,r=.024*cs;oi.x-=t*r,oi.z-=i*r,vc()}vr={x:n.clientX,y:n.clientY}}}});Ai.addEventListener("pointerup",n=>{ti.delete(n.pointerId),ti.size===0&&(!Xs&&br&&C1(n.clientX,n.clientY),br=null,vr=null,ns=0)});Ai.addEventListener("pointercancel",n=>{ti.delete(n.pointerId),br=null,vr=null,ns=0});Ai.addEventListener("wheel",n=>{n.preventDefault(),cs*=n.deltaY>0?1.07:.93,vc()},{passive:!1});window.addEventListener("resize",()=>{Sn.aspect=window.innerWidth/window.innerHeight,Sn.updateProjectionMatrix(),Ci.setSize(window.innerWidth,window.innerHeight)});const P1={0:new Xe(11708828),1:new Xe(14143166),2:new Xe(15590095)},L1={0:new Xe(4871531),1:new Xe(6581373),2:new Xe(8156786)},k1=new Xe(16578282),D1=new Xe(14542576),I1=new Xe(6190745),U1=new Xe(16754773),z1=new Xe(16743994),ul=new Xe,Au=new Xe;function Zh(n,e,t){const i=ao({x:n,z:e});if(i==="yard")ul.copy(Cn?D1:k1).lerp(I1,pn);else{const o=mt[i];ul.copy(P1[o]).lerp(L1[o],pn)}let r=0,s=!1;for(const o of He.warmLights){if(o.light.intensity<=.05||o.light.parent&&!o.light.parent.visible||o.zone==="yard"!==(i==="yard"))continue;const c=n-o.light.position.x,d=e-o.light.position.z,u=c*c+d*d,h=Math.max(3.2,o.light.distance*.85);if(u<h*h){const f=Math.sqrt(u),_=Math.pow(1-f/h,1.5)*Math.min(1,o.light.intensity/3);o.zone==="kitchen"&&mt.kitchen===0&&_>r&&(s=!0),r=Math.min(.78,r+_*(.42+pn*.36))}}if(t.copy(ul),r>.01){const o=s?z1:U1;t.lerp(o,r*.55),t.r=Math.min(1.08,t.r+r*.22),t.g=Math.min(1.02,t.g+r*.13),t.b=Math.min(.96,t.b+r*.04)}return i==="yard"?Ni.lerp(.78,.42,pn):Ni.lerp(.72,.48,pn)}function F1(n,e){return Zh(n.x,n.z,e)}function hl(n,e){const t=Zh(n.group.position.x,n.group.position.z,Au);n.setLighting(Au,t,e)}let Ru=performance.now(),sr=0;const fl=new Xe;function Yh(n){var U,z;requestAnimationFrame(Yh);const e=Math.min(.05,(n-Ru)/1e3);Ru=n,sr+=e,Wh(e),pn+=((ur?1:0)-pn)*Math.min(1,e*3.8);const i=Cn?f1:Fh;fl.copy(i).lerp(p1,pn),$t.background.copy(fl),$t.fog.color.copy(fl),Dn.intensity=Ni.lerp(Cn?1.45:1.55,.14,pn),Dn.color.setRGB(Ni.lerp(1,.48,pn),Ni.lerp(.9,.58,pn),Ni.lerp(.75,.85,pn)),Nh.intensity=Ni.lerp(.92,.21,pn),He.setNight(pn);const r=ht.getActiveStationIds();He.setActiveStations(r);const s=r.has("stove"),o=r.has("workbench"),l=r.has("utekok");for(const C of He.warmLights){const w=(!C.light.parent||C.light.parent.visible)&&mt[C.zone]>=C.minTier,N=1+Math.sin(sr*7.5+C.light.position.x*2)*C.flicker*.25+Math.sin(sr*13.2)*C.flicker*.12,q=C.zone==="kitchen"?mt.kitchen===0?.48:mt.kitchen===1?.54:.6:C.zone==="workshop"&&o?.55:.18,Y=Ni.lerp(q,1.35,pn);let ie=1;C.zone==="kitchen"&&s&&(ie=mt.kitchen===0?1.48:1.25),C.zone==="workshop"&&o&&(ie=1.38),C.zone==="yard"&&l&&C.light.position.x<-5&&(ie=1.32),C.light.intensity=w?C.baseIntensity*Y*N*ie:0}const c=Gt==="carry_store";if(ll(Pe,Bn,c?Mu*M1:Mu,e,Tu()))Pe.setAnim(c?"carry_box":on==="carry_serve"?"carry":"walk");else if(Mt)if(mt[Mt.zone]>=Mt.minTier)if(Yc(Mt.id),ht.reserve(Mt.id,"player"),de=Mt,Mt=null,Pe.setFlipX(_u(de)),Pe.setAnim(Ia(de.verb,yu,{tier:mt[de.zone],anchor:de,craftCategory:Yn})),ft(de.id==="workbench"?Gt==="craft_chair"?"Snickrar en ny köksstol vid arbetsbänken...":Kr[Yn].workToast:de.activeToast(mt[de.zone])),on==="chop"&&de.id==="counter")hr=3.4;else if(on==="cook"&&de.id==="stove")hr=3.8;else if(Jn&&fn(de.id))xr=v1,Pe.setAnim("eat");else if(on==="carry_serve"&&de.id==="table_serve"){const C=st.completeMealCook(mt.kitchen);_i=!0,He.setMealServed(!0);const y=C.leveledUp?" · Matlagning NIVA UPP!":"";ft(`Mat serverad! +${C.yieldMeals} Måltid (+28 XP)${y}`),T1(),on="served_pause",hr=1.1}else if((Gt==="craft"||Gt==="craft_chair")&&de.id==="workbench")_r=Gt==="craft_chair"?3.2:3.6;else if(Gt==="carry_store"&&de.id==="hall_storage"){const C=st.completeWorkbenchCraft("player",mt.workshop);He.setCraftStored(!1),Pe.setAnim("place_box");const y=C.unlockedGear?` · Ny: ${C.unlockedGear}!`:"";ft(`${Kr[Yn].doneToast} +${C.virkeGain} Virke (+${Kr[Yn].xp} XP)${y}`),Gt="stored_pause",_r=w1}else de.id==="radio"?(bi=_c,ts()):(de.id==="well"||de.id==="bed"||de.id==="utekok")&&(As=2.8);else ft(Mt.coldMessage),Mt=null,de=null,on="none",Pe.setAnim("idle");else if(de)if(mt[de.zone]>=de.minTier){if(Gt==="stored_pause"&&de.id==="hall_storage"?Pe.setAnim("place_box"):Pe.setAnim(Jn&&fn(de.id)?"eat":Ia(de.verb,yu,{tier:mt[de.zone],anchor:de,craftCategory:Yn})),Jn&&fn(de.id)&&(xr-=e,xr<=0&&R1()),de.id==="radio"&&bi>0&&(bi-=e,ts(),bi<=0&&b1()),As>0&&(As-=e,As<=0&&de)){const C=de.id;if(C==="workbench"){const y=st.completeWorkbenchCraft("player",mt.workshop),w=y.unlockedGear?` · Ny: ${y.unlockedGear}!`:"";ft(`+${y.virkeGain} Virke (+24 Snickeri XP)${w}`)}else if(C==="well"){const y=st.completeWellDraw("player",mt.yard);ft(`+${y.waterGain} Vatten (+18 Överlevnad XP)`)}else if(C==="radio"){const y=st.completeRadioScan("player");ft(`Radiosignal #${y.signals} mottagen! (+25 Överlevnad XP)`)}else if(C==="bed")st.completeBedRest("player",mt.bedroom),ft("Utvilad! +Energi & +Värme");else if(C==="utekok"){const y=st.completeMealCook(mt.yard);ft(`Utekök klart! +${y.yieldMeals} Måltider (+28 XP)`)}As=4.2}if(on!=="none"&&(hr-=e,hr<=0))if(on==="chop"){const C=ht.get("stove");C&&(on="cook",kn(C.standPos,C,!0))}else if(on==="cook"){const C=ht.get("table_serve");C&&(on="carry_serve",kn(C.standPos,C,!0),ft("Carrying hot stew to the kitchen table..."))}else on==="served_pause"&&(ht.releaseByOccupant("player"),de=null,on="none",Pe.setAnim("idle"));if(Gt!=="none"&&(_r-=e,_r<=0))if(Gt==="craft"){const C=ht.get("hall_storage");C&&(Gt="carry_store",kn(C.standPos,C,!1,!0),ft(Kr[Yn].carryToast))}else if(Gt==="craft_chair"){const C=st.completeChairCraft("player");Gt="none",ht.releaseByOccupant("player"),de=null,Pe.setAnim("idle"),fs();const y=C.craftedChairs===1?"table_seat_front_left":"table_seat_front_right",w=He.getSeatSurface(y);w&&Bh(new B(w.seatCenter.x,w.seatTopY+.35,w.seatCenter.z));const N=C.leveledUp?" · Snickeri NIVÅ UPP!":"";ft("Ny köksstol placerad framför bordet! ("+C.craftedChairs+"/"+C.maxChairs+" · +"+C.xp+" XP)"+N)}else Gt==="stored_pause"&&(He.setCraftStored(!0),ht.releaseByOccupant("player"),de=null,Gt="none",Pe.setAnim("idle"))}else ht.releaseByOccupant("player"),de=null,on="none",Pe.setAnim("idle");else Pe.setAnim("idle");{const C=ht.get("workbench"),y=!!C&&mt[C.zone]>=C.minTier,w=(de==null?void 0:de.id)==="workbench"||(Mt==null?void 0:Mt.id)==="workbench",N=(je==null?void 0:je.id)==="workbench",q=(qn==null?void 0:qn.id)==="workbench",Y=Gt==="craft"||Gt==="craft_chair",ie=y&&!lo.isDrawerOpen()&&(q||w||Y);es.setVisible(ie),es.setChairProgress(st.getCraftedChairs(),mr,Gt==="craft_chair");const ne=w||Y?Yn:N?rl:Yn,Q=(de==null?void 0:de.id)==="workbench"||(je==null?void 0:je.id)==="workbench";He.setCraftCategoryProps(ne,y&&Q),He.setWorkbenchCrafting(y&&Q),ht.setCraftCategory(ne)}let u=null,h=2.45;for(const C of ht.all()){if(fn(C.id)||C.id==="table_serve"||mt[C.zone]<C.minTier)continue;const y=Math.hypot(Pe.group.position.x-C.standPos.x,Pe.group.position.z-C.standPos.z);y<h&&(h=y,u=C)}if(qn=u,qn&&!de?((qn.id==="counter"||qn.id==="stove")&&(st.get().tableMealServed||_i)?Ps.textContent="Mat står på bordet":Ps.textContent=qn.actionLabel(mt[qn.zone]),Ps.classList.remove("hidden")):Ps.classList.add("hidden"),Rn.length>0){const C=fn(wt==null?void 0:wt.id)?2.85:1.85;ll(Ze,Rn,C,e),Ze.setAnim("walk")}else if(wt)if(fn(wt.id)&&((de==null?void 0:de.id)===wt.id||(Mt==null?void 0:Mt.id)===wt.id)){const C=$c({x:Ze.group.position.x,z:Ze.group.position.z},"erik");C?(wt=C,Rn=Hi({x:Ze.group.position.x,z:Ze.group.position.z},C.standPos)):(wt=null,gi=1.5)}else mt[wt.zone]>=wt.minTier&&ht.reserve(wt.id,"erik")?(je=wt,wt=null,Ze.setFlipX(_u(je)),Ze.setAnim(Ia(je.verb,bu,{tier:mt[je.zone],anchor:je,craftCategory:rl})),fn(je.id)?(gi=9.5,ft("Erik sat down to enjoy the warm stew!")):gi=5.5+Math.random()*2.5):(wt=null,gi=1.2);else if(Ze.setAnim(je?Ia(je.verb,bu,{tier:mt[je.zone],anchor:je,craftCategory:rl}):"idle"),gi-=e,gi<=0){if(je){if(fn(je.id)&&(_i||st.get().tableMealServed)){const y=Jn||fn(de==null?void 0:de.id)||fn(Mt==null?void 0:Mt.id),w=st.eatTableMeal("erik",!y);y||(_i=!1,He.setMealServed(!1)),ft(`Erik åt upp grytan! +${w.hungerGain} Hunger, +${w.humorGain} Humör`)}else if(je.id==="workbench"){const y=st.completeWorkbenchCraft("erik",mt.workshop);ft(`Erik snickrade: +${y.virkeGain} Virke`)}else if(je.id==="well"){const y=st.completeWellDraw("erik",mt.yard);ft(`Erik hämtade vatten: +${y.waterGain} Vatten`)}ht.releaseByOccupant("erik"),je=null}const C=Math.random()<.72?ht.pickNpcAnchor("erik",mt,S1):null;C?(wt=C,Rn=Hi({x:Ze.group.position.x,z:Ze.group.position.z},C.standPos)):(yr=(yr+1)%Gs.length,Rn=Hi({x:Ze.group.position.x,z:Ze.group.position.z},Gs[yr]),gi=3+Math.random()*2.2)}Gt==="stored_pause"&&(de==null?void 0:de.id)==="hall_storage"?(Pe.setAnim("place_box"),Pe.setPlaybackRate(1),Pe.getFrame()>=3&&He.setCraftStored(!0)):Pe.setPlaybackRate(1),He.setStationOccupied("workbench",null);let f=!1,m=!1;for(const C of Ih){const y=(de==null?void 0:de.id)===C&&Bn.length===0?{occupant:"player",variant:"eat"}:(je==null?void 0:je.id)===C&&Rn.length===0?{occupant:"erik",variant:"eat"}:null;He.setStationOccupied(C,y),(y==null?void 0:y.occupant)==="player"&&(f=!0),(y==null?void 0:y.occupant)==="erik"&&(m=!0)}const _=(de==null?void 0:de.id)==="radio"&&Bn.length===0&&mt.bedroom>=1?{occupant:"player",variant:"radio"}:null;He.setStationOccupied("radio",_),_&&(f=!0),ts(),Pe.group.visible=!f,Ze.group.visible=!m;const S=Bn.length===0&&de?He.getWorktopSurface(de.id):null,g=Rn.length===0&&je?He.getWorktopSurface(je.id):null,p=(de==null?void 0:de.id)==="workbench"&&Bn.length===0,L=(je==null?void 0:je.id)==="workbench"&&Rn.length===0,k=Gt==="stored_pause"&&(de==null?void 0:de.id)==="hall_storage"&&Bn.length===0,T=((de==null?void 0:de.id)==="counter"||(de==null?void 0:de.id)==="stove")&&Bn.length===0;du(Pe,p||k||T),du(Ze,L),S&&(p||k||(de==null?void 0:de.id)==="counter"||(de==null?void 0:de.id)==="stove")&&(Pe.group.position.x=S.standPos.x,Pe.group.position.z=S.standPos.z,Pe.setFlipX(S.facingFlipX)),g&&L&&(Ze.group.position.x=g.standPos.x,Ze.group.position.z=g.standPos.z,Ze.setFlipX(g.facingFlipX));{const C=Pe.group.position,y=Ze.group.position,w=y.x-C.x,N=y.z-C.z,q=Math.hypot(w,N);if(q>.001&&q<.72&&Bn.length===0&&Rn.length===0){const ne=(.72-q)*.5,Q=w/q,ue=N/q;je?de||(C.x-=Q*ne,C.z-=ue*ne):(y.x+=Q*ne,y.z+=ue*ne)}const Y=Hs({x:C.x,z:C.z},Tu());C.x=Y.x,C.z=Y.z;const ie=Hs({x:y.x,z:y.z});y.x=ie.x,y.z=ie.z}if(!f&&Bn.length===0&&(de==null?void 0:de.id)==="bed"?(Pe.setAnim("sleep"),He.applyBedRest(Pe,!0),ks=!0):ks&&(He.applyBedRest(Pe,!1),ks=!1,Pe.group.position.y=ao({x:Pe.group.position.x,z:Pe.group.position.z})==="yard"?0:.28,Pe.getAnim()==="sleep"&&Pe.setAnim("idle")),sl.length>0?(ll(si,sl,1.45,e),si.setAnim("walk")):(si.setAnim("idle"),al-=e,al<=0&&(ol=(ol+1)%Eu.length,sl=Hi({x:si.group.position.x,z:si.group.position.z},Eu[ol]),al=2.8+Math.random()*3)),hl(Pe,e),hl(Ze,e),hl(si,e),Pe.update(e,Sn),Ze.update(e,Sn),si.update(e,Sn),He.updateStationStates(e,Sn,F1),He.updateProps(sr,Sn),ht.update(e,sr,mt),window.__hd2dState={currentBaseId:rt.id,currentBaseName:rt.name,playerAnim:Pe.getAnim(),playerFrame:Pe.getFrame(),playerPos:{x:+Pe.group.position.x.toFixed(2),z:+Pe.group.position.z.toFixed(2)},playerWallViolation:hu({x:Pe.group.position.x,z:Pe.group.position.z}),erikPos:{x:+Ze.group.position.x.toFixed(2),z:+Ze.group.position.z.toFixed(2)},erikWallViolation:hu({x:Ze.group.position.x,z:Ze.group.position.z}),zoneTiers:{...mt},isNight:ur,workingStation:(de==null?void 0:de.id)??null,erikStation:(je==null?void 0:je.id)??null,erikAnim:Ze.getAnim(),mealStep:on,mealServed:_i,playerEatingMeal:Jn,playerEatTimer:+xr.toFixed(2),workshopStep:Gt,craftCategory:Yn,craftedChairs:st.getCraftedChairs(),craftPickerVisible:es.isVisible(),activeStations:[...r],stationStates:He.getStationStates(),playerVisible:Pe.group.visible,erikVisible:Ze.group.visible,isTactical:$n,playerIconVisible:Gi.group.visible,erikIconVisible:Xi.group.visible,playerBodyVisible:Pe.group.visible&&(((U=Pe.isBodyVisible)==null?void 0:U.call(Pe))??!0),erikBodyVisible:Ze.group.visible&&(((z=Ze.isBodyVisible)==null?void 0:z.call(Ze))??!0),playerIconPos:{x:+Gi.group.position.x.toFixed(2),z:+Gi.group.position.z.toFixed(2)},erikIconPos:{x:+Xi.group.position.x.toFixed(2),z:+Xi.group.position.z.toFixed(2)},surfaces:He.getSurfacesSummary()},$n&&(He.sightConePivot.rotation.y=Math.PI*.85+Math.sin(sr*.75)*.52),Cs<.55){Cs+=e;const C=Cs/.55;wi.scale.setScalar(.6+C*1.45),wi.material.opacity=(1-C)*.85,Cs>=.55&&(wi.visible=!1)}for(let C=Za.length-1;C>=0;C--){const y=Za[C];if(y.life+=e,y.life>=y.maxLife){$t.remove(y.mesh),y.mesh.material.dispose(),Za.splice(C,1);continue}y.vel.y-=4.2*e,y.mesh.position.addScaledVector(y.vel,e);const w=y.life/y.maxLife;y.mesh.scale.setScalar(1-w*.7),y.mesh.material.opacity=(1-w)*.9}if(Cn){const C=Wc.attributes.position;for(let y=0;y<oo;y++){let w=C.getY(y)-Oh[y]*e,N=C.getX(y)+Math.sin(sr*1.2+y)*.35*e;w<.1&&(w=13.5,N=(Math.random()-.5)*32),C.setXY(y,N,w)}C.needsUpdate=!0}m1(),Ci.render($t,Sn)}window.__hd2dScene=$t;window.__hd2dGoToStation=n=>Qc(n);window.__hd2dStartMealFlow=()=>Xh();window.__hd2dProject=(n,e,t)=>{const i=new B(n,e,t).project(Sn),r=Ai.getBoundingClientRect();return{x:r.left+(i.x+1)/2*r.width,y:r.top+(1-i.y)/2*r.height}};window.__hd2dStartWorkshopFlow=n=>jc(n);window.__hd2dStartChairCraftFlow=()=>Vh();window.__hd2dSetCraftedChairs=n=>{const e=st.setCraftedChairs(n);return fs(),e};window.__hd2dSetCraftCategory=n=>Uh(n)?(Kc(n),!0):!1;window.__hd2dWalkPlayerTo=(n,e)=>kn({x:n,z:e},null);window.__hd2dGameState=()=>st.get();window.__hd2dOpenSheet=n=>lo.open(n);window.__hd2dCloseSheet=()=>lo.close();window.__hd2dAssignErik=n=>{const e=ht.get(n);return!e||mt[e.zone]<e.minTier?!1:(ht.releaseByOccupant("erik"),je=null,wt=e,Rn=Hi({x:Ze.group.position.x,z:Ze.group.position.z},e.standPos),!0)};const pl=document.getElementById("btn-base-prev"),ml=document.getElementById("btn-base-next"),Ei=document.getElementById("btn-base-picker"),Cu=document.getElementById("base-ico"),Pu=document.getElementById("base-idx"),Lu=document.getElementById("base-name"),ni=document.getElementById("base-modal"),gl=document.getElementById("base-modal-body"),xl=document.getElementById("base-modal-close");function qh(){Cu&&(Cu.textContent=rt.icon),Pu&&(Pu.textContent=`${rt.index}/9`),Lu&&(Lu.textContent=rt.name);const n=document.querySelector('.upg-btn[data-zone="yard"] .upg-name');n&&(n.textContent=rt.yardButtonLabel??"Yard")}function N1(){gl&&(gl.innerHTML=B_.map(n=>{const e=n.bases.map(t=>{const i=t.id===rt.id,r=i?'<span class="base-badge active">Aktiv</span>':t.ready?'<span class="base-badge ready">Redo</span>':'<span class="base-badge soon">Kommer snart</span>';return`<button class="base-item${i?" active":""}" type="button" data-base-id="${t.id}"${t.ready?"":" disabled"}>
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
    </section>`}).join(""),gl.querySelectorAll(".base-item[data-base-id]").forEach(n=>{n.addEventListener("click",()=>{const e=n.dataset.baseId;e&&(uo(e),co())})}))}function B1(){ni&&(N1(),ni.classList.remove("hidden"),Ei==null||Ei.setAttribute("aria-expanded","true"))}function co(){ni&&(ni.classList.add("hidden"),Ei==null||Ei.setAttribute("aria-expanded","false"))}function uo(n){const e=Os(n);if(!e.ready)return!1;if(e.id===rt.id)return!0;ks&&(He.applyBedRest(Pe,!1,"bed"),ks=!1),Bn=[],Mt=null,de=null,on="none",Jn=!1,bi=0,ts(),Gt="none",es.setVisible(!1),Rn=[],wt=null,je=null,gi=1.8,ht.clear(),$t.remove(He.root),He.dispose(),rt=e,st.setBaseId(rt.id),rt.mirrorX,Gs=[...rt.spawns.erikSpots],yr=0,He=Dh(Qs,wr,rt.id,st.getBuildingTiers(rt.id),st.getFlexRooms(rt.id)),$t.add(He.root);for(const t of He.anchors)ht.register(t);for(const t of["kitchen","workshop","bedroom","yard"])He.setZoneTier(t,mt[t]);return He.setSnow(Cn),He.setNight(pn),He.tacticalGroup.visible=$n,He.setCraftedChairs(st.getCraftedChairs()),He.setMealServed(st.get().tableMealServed),Pe.group.visible=!0,Pe.setAnim("idle"),Pe.group.position.set(rt.spawns.player.x,.28,rt.spawns.player.z),Ze.group.visible=!0,Ze.setAnim("idle"),Ze.group.position.set(rt.spawns.erik.x,0,rt.spawns.erik.z),si.group.position.set(rt.spawns.cat.x,.28,rt.spawns.cat.z),oi.set(0,0,0),qh(),ft(`${rt.icon} Bytte bas till ${rt.name}`),!0}pl==null||pl.addEventListener("click",n=>{n.stopPropagation(),uo(Eh(rt.id,-1).id)});ml==null||ml.addEventListener("click",n=>{n.stopPropagation(),uo(Eh(rt.id,1).id)});Ei==null||Ei.addEventListener("click",n=>{n.stopPropagation(),ni!=null&&ni.classList.contains("hidden")?B1():co()});xl==null||xl.addEventListener("click",()=>co());ni==null||ni.addEventListener("click",n=>{n.target===ni&&co()});qh();window.__hd2dSwitchBase=n=>uo(n);const _l=document.getElementById("btn-buildings"),On=document.getElementById("buildings-modal"),ku=document.getElementById("buildings-modal-title"),Yr=document.getElementById("buildings-modal-body"),vl=document.getElementById("buildings-modal-close");function ed(){ht.clear();for(const n of He.anchors)ht.register(n)}function yc(n,e,t){const i=st.setFlexRoom(n,{role:e,tier:t},rt.id);He.setFlexRoom(n,i.role,i.tier),ed();const r=F_(i.role),o=Js(rt.id).rooms.find(l=>l.id===n);ft(`🧩 ${(o==null?void 0:o.label)??n}: ${r.icon} ${r.label} (T${i.tier})`),ho()}function $h(n,e){const t=st.setBuildingTier(n,e,rt.id);He.setBuildingTier(n,t),ed();const i=jn.find(s=>s.key===n),r=(i==null?void 0:i.tierLabels[t])??"T"+t;ft(`${(i==null?void 0:i.icon)??"🧱"} ${(i==null?void 0:i.label)??n}: ${r}`),ho()}function Kh(n){st.setAllBuildingTiers(n,rt.id);for(const e of["kitchen","workshop","bedroom","yard"])mt[e]=n;He.setAllBuildingTiers(n),ed(),ft(n===0?"🧱 Alla byggnader & flexrum satta till Bas":`🧱 Alla byggnader & flexrum satta till T${n}`),ho()}function ho(){if(!Yr)return;const n=Js(rt.id);ku&&(ku.textContent=`Byggnader & Flexrum · ${rt.name}`);const e=n.rooms.filter(o=>o.kind==="flex"),t=st.getFlexRooms(rt.id),i=st.getBuildingTiers(rt.id),r=e.map(o=>{const l=t[o.id]??{role:o.defaultRole,tier:2},c=dc.map(h=>`<button class="flex-role-pill${h.role===l.role?" active":""}" type="button" data-flex-room="${o.id}" data-flex-role="${h.role}">${h.icon} ${h.shortLabel}</button>`).join(""),d=l.tier===2?"t2":l.tier===1?"t1":"",u=l.tier===0?"Bas":"T"+l.tier;return`<div class="flex-room-card">
      <div class="flex-room-head">
        <span class="flex-room-name">🧩 ${o.label}</span>
        <button class="tier-pill ${d}" type="button" data-flex-tier-room="${o.id}" title="Byt tier (Bas → T1 → T2)">${u} ↻</button>
      </div>
      <div class="flex-role-pills">${c}</div>
    </div>`}).join(""),s=gh(n).map(o=>{const l=i[o.key]??0,c=l===2?"t2":l===1?"t1":"",d=o.tierLabels[l]??"T"+l;return`<button class="bldg-row" type="button" data-bldg-key="${o.key}">
      <span class="bldg-row-left"><span>${o.icon}</span><span>${o.label}</span></span>
      <span class="tier-pill ${c}">${d}</span>
    </button>`}).join("");Yr.innerHTML=`
    <div class="bldg-shortcuts">
      <button class="bldg-shortcut-btn" type="button" data-all-tier="0">Alla Bas</button>
      <button class="bldg-shortcut-btn" type="button" data-all-tier="1">Alla T1</button>
      <button class="bldg-shortcut-btn primary" type="button" data-all-tier="2">Alla T2</button>
    </div>
    <div class="bldg-sec-title">Flexrum (välj funktion &amp; tier)</div>
    ${r}
    <div class="bldg-sec-title">Byggnader &amp; Utestationer (tryck för Bas → T1 → T2)</div>
    <div class="bldg-grid">${s}</div>
  `,Yr.querySelectorAll("[data-all-tier]").forEach(o=>{o.addEventListener("click",()=>{const l=Number(o.dataset.allTier);Kh(l)})}),Yr.querySelectorAll("[data-flex-room][data-flex-role]").forEach(o=>{o.addEventListener("click",()=>{yc(o.dataset.flexRoom,o.dataset.flexRole)})}),Yr.querySelectorAll("[data-flex-tier-room]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.flexTierRoom,c=st.getFlexRoom(l,rt.id),d=(c.tier+1)%3;yc(l,c.role,d)})}),Yr.querySelectorAll("[data-bldg-key]").forEach(o=>{o.addEventListener("click",()=>{const l=o.dataset.bldgKey,c=jn.find(f=>f.key===l),d=st.getBuildingTier(l,rt.id),u=c?c.maxTier:2,h=(d+1)%(u+1);$h(l,h)})})}function jh(){On&&(ho(),On.classList.remove("hidden"))}function fo(){On==null||On.classList.add("hidden")}_l==null||_l.addEventListener("click",n=>{n.stopPropagation(),On!=null&&On.classList.contains("hidden")?jh():fo()});vl==null||vl.addEventListener("click",()=>fo());On==null||On.addEventListener("click",n=>{n.target===On&&fo()});window.__hd2dSetFlexRoom=(n,e,t)=>yc(n,e,t);window.__hd2dSetBuildingTier=(n,e)=>$h(n,e);window.__hd2dSetAllBuildingTiers=n=>Kh(n);window.__hd2dOpenBuildings=()=>jh();window.__hd2dCloseBuildings=()=>fo();Wh(1);requestAnimationFrame(Yh);
