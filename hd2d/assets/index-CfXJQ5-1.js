var Ef=Object.defineProperty;var wf=(i,t,e)=>t in i?Ef(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var _e=(i,t,e)=>wf(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Sc="175",Tf=0,lh=1,Af=2,Bu=1,zu=2,yi=3,qi=0,Rn=1,wn=2,Xi=0,er=1,ta=2,ch=3,hh=4,Rf=5,us=100,Cf=101,Pf=102,Lf=103,Df=104,If=200,Uf=201,Nf=202,Ff=203,Al=204,Rl=205,Of=206,Bf=207,zf=208,kf=209,Hf=210,Gf=211,Vf=212,Wf=213,Xf=214,Cl=0,Pl=1,Ll=2,or=3,Dl=4,Il=5,Ul=6,Nl=7,ku=0,Yf=1,qf=2,Yi=0,Zf=1,$f=2,Kf=3,Hu=4,Jf=5,jf=6,Qf=7,Gu=300,ar=301,lr=302,Fl=303,Ol=304,da=306,xs=1e3,jn=1001,Bl=1002,ei=1003,tp=1004,ao=1005,mn=1006,Ra=1007,ms=1008,Ci=1009,Vu=1010,Wu=1011,zr=1012,bc=1013,Ms=1014,Ei=1015,Kr=1016,Ec=1017,wc=1018,kr=1020,Xu=35902,Yu=1021,qu=1022,Qn=1023,Zu=1024,$u=1025,Hr=1026,Gr=1027,Ku=1028,Tc=1029,Ju=1030,Ac=1031,Rc=1033,Xo=33776,Yo=33777,qo=33778,Zo=33779,zl=35840,kl=35841,Hl=35842,Gl=35843,Vl=36196,Wl=37492,Xl=37496,Yl=37808,ql=37809,Zl=37810,$l=37811,Kl=37812,Jl=37813,jl=37814,Ql=37815,tc=37816,ec=37817,nc=37818,ic=37819,sc=37820,rc=37821,$o=36492,oc=36494,ac=36495,ju=36283,lc=36284,cc=36285,hc=36286,ep=3200,np=3201,Qu=0,ip=1,Vi="",Ge="srgb",cr="srgb-linear",ea="linear",Fe="srgb",Cs=7680,uh=519,sp=512,rp=513,op=514,td=515,ap=516,lp=517,cp=518,hp=519,uc=35044,dh="300 es",wi=2e3,na=2001;class pr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let fh=1234567;const nr=Math.PI/180,Vr=180/Math.PI;function ci(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function me(i,t,e){return Math.max(t,Math.min(e,i))}function Cc(i,t){return(i%t+t)%t}function up(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function dp(i,t,e){return i!==t?(e-i)/(t-i):0}function Nr(i,t,e){return(1-e)*i+e*t}function fp(i,t,e,n){return Nr(i,t,1-Math.exp(-e*n))}function pp(i,t=1){return t-Math.abs(Cc(i,t*2)-t)}function mp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function gp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function _p(i,t){return i+Math.floor(Math.random()*(t-i+1))}function vp(i,t){return i+Math.random()*(t-i)}function xp(i){return i*(.5-Math.random())}function Mp(i){i!==void 0&&(fh=i);let t=fh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yp(i){return i*nr}function Sp(i){return i*Vr}function bp(i){return(i&i-1)===0&&i!==0}function Ep(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Tp(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),d=o((t+n)/2),u=r((t-n)/2),p=o((t-n)/2),m=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*d,l*u,l*p,a*c);break;case"YZY":i.set(l*p,a*d,l*u,a*c);break;case"ZXZ":i.set(l*u,l*p,a*d,a*c);break;case"XZX":i.set(a*d,l*_,l*m,a*c);break;case"YXY":i.set(l*m,a*d,l*_,a*c);break;case"ZYZ":i.set(l*_,l*m,a*d,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ki={DEG2RAD:nr,RAD2DEG:Vr,generateUUID:ci,clamp:me,euclideanModulo:Cc,mapLinear:up,inverseLerp:dp,lerp:Nr,damp:fp,pingpong:pp,smoothstep:mp,smootherstep:gp,randInt:_p,randFloat:vp,randFloatSpread:xp,seededRandom:Mp,degToRad:yp,radToDeg:Sp,isPowerOfTwo:bp,ceilPowerOfTwo:Ep,floorPowerOfTwo:wp,setQuaternionFromProperEuler:Tp,normalize:Ue,denormalize:Jn};class Ot{constructor(t=0,e=0){Ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ue{constructor(t,e,n,s,r,o,a,l,c){ue.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],u=n[7],p=n[2],m=n[5],_=n[8],M=s[0],g=s[3],h=s[6],v=s[1],E=s[4],x=s[7],I=s[2],L=s[5],P=s[8];return r[0]=o*M+a*v+l*I,r[3]=o*g+a*E+l*L,r[6]=o*h+a*x+l*P,r[1]=c*M+d*v+u*I,r[4]=c*g+d*E+u*L,r[7]=c*h+d*x+u*P,r[2]=p*M+m*v+_*I,r[5]=p*g+m*E+_*L,r[8]=p*h+m*x+_*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],u=d*o-a*c,p=a*l-d*r,m=c*r-o*l,_=e*u+n*p+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/_;return t[0]=u*M,t[1]=(s*c-d*n)*M,t[2]=(a*n-s*o)*M,t[3]=p*M,t[4]=(d*e-s*l)*M,t[5]=(s*r-a*e)*M,t[6]=m*M,t[7]=(n*l-c*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ca.makeScale(t,e)),this}rotate(t){return this.premultiply(Ca.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ca.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ca=new ue;function ed(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ap(){const i=Wr("canvas");return i.style.display="block",i}const ph={};function Ko(i){i in ph||(ph[i]=!0,console.warn(i))}function Rp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Cp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Pp(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const mh=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gh=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lp(){const i={enabled:!0,workingColorSpace:cr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Fe&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Fe&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?ea:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cr]:{primaries:t,whitePoint:n,transfer:ea,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:Fe,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),i}const Ce=Lp();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ps;class Dp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ps===void 0&&(Ps=Wr("canvas")),Ps.width=t.width,Ps.height=t.height;const s=Ps.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ps}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Wr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ai(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Ip=0;class Pc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ci(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Pa(s[o].image)):r.push(Pa(s[o]))}else r=Pa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Pa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Up=0;class _n extends pr{constructor(t=_n.DEFAULT_IMAGE,e=_n.DEFAULT_MAPPING,n=jn,s=jn,r=mn,o=ms,a=Qn,l=Ci,c=_n.DEFAULT_ANISOTROPY,d=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=ci(),this.name="",this.source=new Pc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xs:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case Bl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xs:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case Bl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}_n.DEFAULT_IMAGE=null;_n.DEFAULT_MAPPING=Gu;_n.DEFAULT_ANISOTROPY=1;class Be{constructor(t=0,e=0,n=0,s=1){Be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],d=l[4],u=l[8],p=l[1],m=l[5],_=l[9],M=l[2],g=l[6],h=l[10];if(Math.abs(d-p)<.01&&Math.abs(u-M)<.01&&Math.abs(_-g)<.01){if(Math.abs(d+p)<.1&&Math.abs(u+M)<.1&&Math.abs(_+g)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(c+1)/2,x=(m+1)/2,I=(h+1)/2,L=(d+p)/4,P=(u+M)/4,U=(_+g)/4;return E>x&&E>I?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=L/n,r=P/n):x>I?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=L/s,r=U/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=P/r,s=U/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-_)*(g-_)+(u-M)*(u-M)+(p-d)*(p-d));return Math.abs(v)<.001&&(v=1),this.x=(g-_)/v,this.y=(u-M)/v,this.z=(p-d)/v,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this.w=me(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this.w=me(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Np extends pr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new _n(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Pc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ys extends Np{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class nd extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Fp extends _n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Jr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],u=n[s+3];const p=r[o+0],m=r[o+1],_=r[o+2],M=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u;return}if(a===1){t[e+0]=p,t[e+1]=m,t[e+2]=_,t[e+3]=M;return}if(u!==M||l!==p||c!==m||d!==_){let g=1-a;const h=l*p+c*m+d*_+u*M,v=h>=0?1:-1,E=1-h*h;if(E>Number.EPSILON){const I=Math.sqrt(E),L=Math.atan2(I,h*v);g=Math.sin(g*L)/I,a=Math.sin(a*L)/I}const x=a*v;if(l=l*g+p*x,c=c*g+m*x,d=d*g+_*x,u=u*g+M*x,g===1-a){const I=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=I,c*=I,d*=I,u*=I}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],u=r[o],p=r[o+1],m=r[o+2],_=r[o+3];return t[e]=a*_+d*u+l*m-c*p,t[e+1]=l*_+d*p+c*u-a*m,t[e+2]=c*_+d*m+a*p-l*u,t[e+3]=d*_-a*u-l*p-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),u=a(r/2),p=l(n/2),m=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=p*d*u+c*m*_,this._y=c*m*u-p*d*_,this._z=c*d*_+p*m*u,this._w=c*d*u-p*m*_;break;case"YXZ":this._x=p*d*u+c*m*_,this._y=c*m*u-p*d*_,this._z=c*d*_-p*m*u,this._w=c*d*u+p*m*_;break;case"ZXY":this._x=p*d*u-c*m*_,this._y=c*m*u+p*d*_,this._z=c*d*_+p*m*u,this._w=c*d*u-p*m*_;break;case"ZYX":this._x=p*d*u-c*m*_,this._y=c*m*u+p*d*_,this._z=c*d*_-p*m*u,this._w=c*d*u+p*m*_;break;case"YZX":this._x=p*d*u+c*m*_,this._y=c*m*u+p*d*_,this._z=c*d*_-p*m*u,this._w=c*d*u-p*m*_;break;case"XZY":this._x=p*d*u-c*m*_,this._y=c*m*u-p*d*_,this._z=c*d*_+p*m*u,this._w=c*d*u+p*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],d=e[6],u=e[10],p=n+a+u;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(d-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>u){const m=2*Math.sqrt(1+n-a-u);this._w=(d-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>u){const m=2*Math.sqrt(1+a-n-u);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+d)/m}else{const m=2*Math.sqrt(1+u-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(me(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),u=Math.sin((1-e)*d)/c,p=Math.sin(e*d)/c;return this._w=o*u+this._w*p,this._x=n*u+this._x*p,this._y=s*u+this._y*p,this._z=r*u+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(_h.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(_h.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),d=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*d,this.y=n+l*d+a*c-r*u,this.z=s+l*u+r*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=me(this.x,t.x,e.x),this.y=me(this.y,t.y,e.y),this.z=me(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=me(this.x,t,e),this.y=me(this.y,t,e),this.z=me(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(me(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return La.copy(this).projectOnVector(t),this.sub(La)}reflect(t){return this.sub(La.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(me(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const La=new D,_h=new Jr;class jr{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Wn):Wn.fromBufferAttribute(r,o),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)),lo.applyMatrix4(t.matrixWorld),this.union(lo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yr),co.subVectors(this.max,yr),Ls.subVectors(t.a,yr),Ds.subVectors(t.b,yr),Is.subVectors(t.c,yr),Ii.subVectors(Ds,Ls),Ui.subVectors(Is,Ds),ns.subVectors(Ls,Is);let e=[0,-Ii.z,Ii.y,0,-Ui.z,Ui.y,0,-ns.z,ns.y,Ii.z,0,-Ii.x,Ui.z,0,-Ui.x,ns.z,0,-ns.x,-Ii.y,Ii.x,0,-Ui.y,Ui.x,0,-ns.y,ns.x,0];return!Da(e,Ls,Ds,Is,co)||(e=[1,0,0,0,1,0,0,0,1],!Da(e,Ls,Ds,Is,co))?!1:(ho.crossVectors(Ii,Ui),e=[ho.x,ho.y,ho.z],Da(e,Ls,Ds,Is,co))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const gi=[new D,new D,new D,new D,new D,new D,new D,new D],Wn=new D,lo=new jr,Ls=new D,Ds=new D,Is=new D,Ii=new D,Ui=new D,ns=new D,yr=new D,co=new D,ho=new D,is=new D;function Da(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){is.fromArray(i,r);const a=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),l=t.dot(is),c=e.dot(is),d=n.dot(is);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const Op=new jr,Sr=new D,Ia=new D;class Qr{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Op.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Sr.subVectors(t,this.center);const e=Sr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ia.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Sr.copy(t.center).add(Ia)),this.expandByPoint(Sr.copy(t.center).sub(Ia))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _i=new D,Ua=new D,uo=new D,Ni=new D,Na=new D,fo=new D,Fa=new D;class fa{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ua.copy(t).add(e).multiplyScalar(.5),uo.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(Ua);const r=t.distanceTo(e)*.5,o=-this.direction.dot(uo),a=Ni.dot(this.direction),l=-Ni.dot(uo),c=Ni.lengthSq(),d=Math.abs(1-o*o);let u,p,m,_;if(d>0)if(u=o*l-a,p=o*a-l,_=r*d,u>=0)if(p>=-_)if(p<=_){const M=1/d;u*=M,p*=M,m=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+c;else p<=-_?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+c):p<=_?(u=0,p=Math.min(Math.max(-r,-l),r),m=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),m=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ua).addScaledVector(uo,p),m}intersectSphere(t,e){_i.subVectors(t.center,this.origin);const n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),d>=0?(r=(t.min.y-p.y)*d,o=(t.max.y-p.y)*d):(r=(t.max.y-p.y)*d,o=(t.min.y-p.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,s,r){Na.subVectors(e,t),fo.subVectors(n,t),Fa.crossVectors(Na,fo);let o=this.direction.dot(Fa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ni.subVectors(this.origin,t);const l=a*this.direction.dot(fo.crossVectors(Ni,fo));if(l<0)return null;const c=a*this.direction.dot(Na.cross(Ni));if(c<0||l+c>o)return null;const d=-a*Ni.dot(Fa);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ze{constructor(t,e,n,s,r,o,a,l,c,d,u,p,m,_,M,g){ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,d,u,p,m,_,M,g)}set(t,e,n,s,r,o,a,l,c,d,u,p,m,_,M,g){const h=this.elements;return h[0]=t,h[4]=e,h[8]=n,h[12]=s,h[1]=r,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=d,h[10]=u,h[14]=p,h[3]=m,h[7]=_,h[11]=M,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ze().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),o=1/Us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const p=o*d,m=o*u,_=a*d,M=a*u;e[0]=l*d,e[4]=-l*u,e[8]=c,e[1]=m+_*c,e[5]=p-M*c,e[9]=-a*l,e[2]=M-p*c,e[6]=_+m*c,e[10]=o*l}else if(t.order==="YXZ"){const p=l*d,m=l*u,_=c*d,M=c*u;e[0]=p+M*a,e[4]=_*a-m,e[8]=o*c,e[1]=o*u,e[5]=o*d,e[9]=-a,e[2]=m*a-_,e[6]=M+p*a,e[10]=o*l}else if(t.order==="ZXY"){const p=l*d,m=l*u,_=c*d,M=c*u;e[0]=p-M*a,e[4]=-o*u,e[8]=_+m*a,e[1]=m+_*a,e[5]=o*d,e[9]=M-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const p=o*d,m=o*u,_=a*d,M=a*u;e[0]=l*d,e[4]=_*c-m,e[8]=p*c+M,e[1]=l*u,e[5]=M*c+p,e[9]=m*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const p=o*l,m=o*c,_=a*l,M=a*c;e[0]=l*d,e[4]=M-p*u,e[8]=_*u+m,e[1]=u,e[5]=o*d,e[9]=-a*d,e[2]=-c*d,e[6]=m*u+_,e[10]=p-M*u}else if(t.order==="XZY"){const p=o*l,m=o*c,_=a*l,M=a*c;e[0]=l*d,e[4]=-u,e[8]=c*d,e[1]=p*u+M,e[5]=o*d,e[9]=m*u-_,e[2]=_*u-m,e[6]=a*d,e[10]=M*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bp,t,zp)}lookAt(t,e,n){const s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Fi.crossVectors(n,Dn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Fi.crossVectors(n,Dn)),Fi.normalize(),po.crossVectors(Dn,Fi),s[0]=Fi.x,s[4]=po.x,s[8]=Dn.x,s[1]=Fi.y,s[5]=po.y,s[9]=Dn.y,s[2]=Fi.z,s[6]=po.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],u=n[5],p=n[9],m=n[13],_=n[2],M=n[6],g=n[10],h=n[14],v=n[3],E=n[7],x=n[11],I=n[15],L=s[0],P=s[4],U=s[8],A=s[12],b=s[1],F=s[5],J=s[9],$=s[13],rt=s[2],ot=s[6],st=s[10],ft=s[14],Q=s[3],Rt=s[7],kt=s[11],$t=s[15];return r[0]=o*L+a*b+l*rt+c*Q,r[4]=o*P+a*F+l*ot+c*Rt,r[8]=o*U+a*J+l*st+c*kt,r[12]=o*A+a*$+l*ft+c*$t,r[1]=d*L+u*b+p*rt+m*Q,r[5]=d*P+u*F+p*ot+m*Rt,r[9]=d*U+u*J+p*st+m*kt,r[13]=d*A+u*$+p*ft+m*$t,r[2]=_*L+M*b+g*rt+h*Q,r[6]=_*P+M*F+g*ot+h*Rt,r[10]=_*U+M*J+g*st+h*kt,r[14]=_*A+M*$+g*ft+h*$t,r[3]=v*L+E*b+x*rt+I*Q,r[7]=v*P+E*F+x*ot+I*Rt,r[11]=v*U+E*J+x*st+I*kt,r[15]=v*A+E*$+x*ft+I*$t,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],d=t[2],u=t[6],p=t[10],m=t[14],_=t[3],M=t[7],g=t[11],h=t[15];return _*(+r*l*u-s*c*u-r*a*p+n*c*p+s*a*m-n*l*m)+M*(+e*l*m-e*c*p+r*o*p-s*o*m+s*c*d-r*l*d)+g*(+e*c*u-e*a*m-r*o*u+n*o*m+r*a*d-n*c*d)+h*(-s*a*d-e*l*u+e*a*p+s*o*u-n*o*p+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],u=t[9],p=t[10],m=t[11],_=t[12],M=t[13],g=t[14],h=t[15],v=u*g*c-M*p*c+M*l*m-a*g*m-u*l*h+a*p*h,E=_*p*c-d*g*c-_*l*m+o*g*m+d*l*h-o*p*h,x=d*M*c-_*u*c+_*a*m-o*M*m-d*a*h+o*u*h,I=_*u*l-d*M*l-_*a*p+o*M*p+d*a*g-o*u*g,L=e*v+n*E+s*x+r*I;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/L;return t[0]=v*P,t[1]=(M*p*r-u*g*r-M*s*m+n*g*m+u*s*h-n*p*h)*P,t[2]=(a*g*r-M*l*r+M*s*c-n*g*c-a*s*h+n*l*h)*P,t[3]=(u*l*r-a*p*r-u*s*c+n*p*c+a*s*m-n*l*m)*P,t[4]=E*P,t[5]=(d*g*r-_*p*r+_*s*m-e*g*m-d*s*h+e*p*h)*P,t[6]=(_*l*r-o*g*r-_*s*c+e*g*c+o*s*h-e*l*h)*P,t[7]=(o*p*r-d*l*r+d*s*c-e*p*c-o*s*m+e*l*m)*P,t[8]=x*P,t[9]=(_*u*r-d*M*r-_*n*m+e*M*m+d*n*h-e*u*h)*P,t[10]=(o*M*r-_*a*r+_*n*c-e*M*c-o*n*h+e*a*h)*P,t[11]=(d*a*r-o*u*r-d*n*c+e*u*c+o*n*m-e*a*m)*P,t[12]=I*P,t[13]=(d*M*s-_*u*s+_*n*p-e*M*p-d*n*g+e*u*g)*P,t[14]=(_*a*s-o*M*s-_*n*l+e*M*l+o*n*g-e*a*g)*P,t[15]=(o*u*s-d*a*s+d*n*l-e*u*l-o*n*p+e*a*p)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,d=o+o,u=a+a,p=r*c,m=r*d,_=r*u,M=o*d,g=o*u,h=a*u,v=l*c,E=l*d,x=l*u,I=n.x,L=n.y,P=n.z;return s[0]=(1-(M+h))*I,s[1]=(m+x)*I,s[2]=(_-E)*I,s[3]=0,s[4]=(m-x)*L,s[5]=(1-(p+h))*L,s[6]=(g+v)*L,s[7]=0,s[8]=(_+E)*P,s[9]=(g-v)*P,s[10]=(1-(p+M))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Us.set(s[0],s[1],s[2]).length();const o=Us.set(s[4],s[5],s[6]).length(),a=Us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Xn.copy(this);const c=1/r,d=1/o,u=1/a;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=d,Xn.elements[5]*=d,Xn.elements[6]*=d,Xn.elements[8]*=u,Xn.elements[9]*=u,Xn.elements[10]*=u,e.setFromRotationMatrix(Xn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=wi){const l=this.elements,c=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s);let m,_;if(a===wi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===na)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=wi){const l=this.elements,c=1/(e-t),d=1/(n-s),u=1/(o-r),p=(e+t)*c,m=(n+s)*d;let _,M;if(a===wi)_=(o+r)*u,M=-2*u;else if(a===na)_=r*u,M=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=M,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Us=new D,Xn=new ze,Bp=new D(0,0,0),zp=new D(1,1,1),Fi=new D,po=new D,Dn=new D,vh=new ze,xh=new Jr;class hi{constructor(t=0,e=0,n=0,s=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],u=s[2],p=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(me(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-me(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(me(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-me(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(me(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-me(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xh.setFromEuler(this),this.setFromQuaternion(xh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class Lc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let kp=0;const Mh=new D,Ns=new Jr,vi=new ze,mo=new D,br=new D,Hp=new D,Gp=new Jr,yh=new D(1,0,0),Sh=new D(0,1,0),bh=new D(0,0,1),Eh={type:"added"},Vp={type:"removed"},Fs={type:"childadded",child:null},Oa={type:"childremoved",child:null};class je extends pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=je.DEFAULT_UP.clone();const t=new D,e=new hi,n=new Jr,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new ue}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(yh,t)}rotateY(t){return this.rotateOnAxis(Sh,t)}rotateZ(t){return this.rotateOnAxis(bh,t)}translateOnAxis(t,e){return Mh.copy(t).applyQuaternion(this.quaternion),this.position.add(Mh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yh,t)}translateY(t){return this.translateOnAxis(Sh,t)}translateZ(t){return this.translateOnAxis(bh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?mo.copy(t):mo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(br,mo,this.up):vi.lookAt(mo,br,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(vi),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Eh),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vp),Oa.child=t,this.dispatchEvent(Oa),Oa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Eh),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,t,Hp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(br,Gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),u=o(t.shapes),p=o(t.skeletons),m=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}je.DEFAULT_UP=new D(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Yn=new D,xi=new D,Ba=new D,Mi=new D,Os=new D,Bs=new D,wh=new D,za=new D,ka=new D,Ha=new D,Ga=new Be,Va=new Be,Wa=new Be;class Fn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Yn.subVectors(t,e),s.cross(Yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Yn.subVectors(s,e),xi.subVectors(n,e),Ba.subVectors(t,e);const o=Yn.dot(Yn),a=Yn.dot(xi),l=Yn.dot(Ba),c=xi.dot(xi),d=xi.dot(Ba),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const p=1/u,m=(c*l-a*d)*p,_=(o*d-a*l)*p;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ga.setScalar(0),Va.setScalar(0),Wa.setScalar(0),Ga.fromBufferAttribute(t,e),Va.fromBufferAttribute(t,n),Wa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ga,r.x),o.addScaledVector(Va,r.y),o.addScaledVector(Wa,r.z),o}static isFrontFacing(t,e,n,s){return Yn.subVectors(n,e),xi.subVectors(t,e),Yn.cross(xi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),Yn.cross(xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Fn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Fn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Fn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Fn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Fn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Os.subVectors(s,n),Bs.subVectors(r,n),za.subVectors(t,n);const l=Os.dot(za),c=Bs.dot(za);if(l<=0&&c<=0)return e.copy(n);ka.subVectors(t,s);const d=Os.dot(ka),u=Bs.dot(ka);if(d>=0&&u<=d)return e.copy(s);const p=l*u-d*c;if(p<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(Os,o);Ha.subVectors(t,r);const m=Os.dot(Ha),_=Bs.dot(Ha);if(_>=0&&m<=_)return e.copy(r);const M=m*c-l*_;if(M<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(n).addScaledVector(Bs,a);const g=d*_-m*u;if(g<=0&&u-d>=0&&m-_>=0)return wh.subVectors(r,s),a=(u-d)/(u-d+(m-_)),e.copy(s).addScaledVector(wh,a);const h=1/(g+M+p);return o=M*h,a=p*h,e.copy(n).addScaledVector(Os,o).addScaledVector(Bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},go={h:0,s:0,l:0};function Xa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ce.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ce.workingColorSpace){if(t=Cc(t,1),e=me(e,0,1),n=me(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Xa(o,r,t+1/3),this.g=Xa(o,r,t),this.b=Xa(o,r,t-1/3)}return Ce.toWorkingColorSpace(this,s),this}setStyle(t,e=Ge){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=id[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return Ce.fromWorkingColorSpace(fn.copy(this),t),Math.round(me(fn.r*255,0,255))*65536+Math.round(me(fn.g*255,0,255))*256+Math.round(me(fn.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.fromWorkingColorSpace(fn.copy(this),e);const n=fn.r,s=fn.g,r=fn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=d<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Ce.workingColorSpace){return Ce.fromWorkingColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Ge){Ce.fromWorkingColorSpace(fn.copy(this),t);const e=fn.r,n=fn.g,s=fn.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(go);const n=Nr(Oi.h,go.h,e),s=Nr(Oi.s,go.s,e),r=Nr(Oi.l,go.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fn=new qt;qt.NAMES=id;let Wp=0;class $i extends pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wp++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=er,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Al,this.blendDst=Rl,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cs,this.stencilZFail=Cs,this.stencilZPass=Cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==er&&(n.blending=this.blending),this.side!==qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Al&&(n.blendSrc=this.blendSrc),this.blendDst!==Rl&&(n.blendDst=this.blendDst),this.blendEquation!==us&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class De extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=ku,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Je=new D,_o=new Ot;let Xp=0;class Cn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uc,this.updateRanges=[],this.gpuType=Ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_o.fromBufferAttribute(this,e),_o.applyMatrix3(t),this.setXY(e,_o.x,_o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Jn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Jn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Jn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Jn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==uc&&(t.usage=this.usage),t}}class sd extends Cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class rd extends Cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Le extends Cn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Yp=0;const kn=new ze,Ya=new je,zs=new D,In=new jr,Er=new jr,sn=new D;class $e extends pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ed(t)?rd:sd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return Ya.lookAt(t),Ya.updateMatrix(),this.applyMatrix4(Ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Le(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(In.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Er.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(In.min,Er.min),In.expandByPoint(sn),sn.addVectors(In.max,Er.max),In.expandByPoint(sn)):(In.expandByPoint(Er.min),In.expandByPoint(Er.max))}In.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)sn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(sn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)sn.fromBufferAttribute(a,c),l&&(zs.fromBufferAttribute(t,c),sn.add(zs)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Cn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<n.count;U++)a[U]=new D,l[U]=new D;const c=new D,d=new D,u=new D,p=new Ot,m=new Ot,_=new Ot,M=new D,g=new D;function h(U,A,b){c.fromBufferAttribute(n,U),d.fromBufferAttribute(n,A),u.fromBufferAttribute(n,b),p.fromBufferAttribute(r,U),m.fromBufferAttribute(r,A),_.fromBufferAttribute(r,b),d.sub(c),u.sub(c),m.sub(p),_.sub(p);const F=1/(m.x*_.y-_.x*m.y);isFinite(F)&&(M.copy(d).multiplyScalar(_.y).addScaledVector(u,-m.y).multiplyScalar(F),g.copy(u).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(F),a[U].add(M),a[A].add(M),a[b].add(M),l[U].add(g),l[A].add(g),l[b].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let U=0,A=v.length;U<A;++U){const b=v[U],F=b.start,J=b.count;for(let $=F,rt=F+J;$<rt;$+=3)h(t.getX($+0),t.getX($+1),t.getX($+2))}const E=new D,x=new D,I=new D,L=new D;function P(U){I.fromBufferAttribute(s,U),L.copy(I);const A=a[U];E.copy(A),E.sub(I.multiplyScalar(I.dot(A))).normalize(),x.crossVectors(L,A);const F=x.dot(l[U])<0?-1:1;o.setXYZW(U,E.x,E.y,E.z,F)}for(let U=0,A=v.length;U<A;++U){const b=v[U],F=b.start,J=b.count;for(let $=F,rt=F+J;$<rt;$+=3)P(t.getX($+0)),P(t.getX($+1)),P(t.getX($+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);const s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,d=new D,u=new D;if(t)for(let p=0,m=t.count;p<m;p+=3){const _=t.getX(p+0),M=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,g),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,g),a.add(d),l.add(d),c.add(d),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,m=e.count;p<m;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)sn.fromBufferAttribute(t,e),sn.normalize(),t.setXYZ(e,sn.x,sn.y,sn.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,u=a.normalized,p=new c.constructor(l.length*d);let m=0,_=0;for(let M=0,g=l.length;M<g;M++){a.isInterleavedBufferAttribute?m=l[M]*a.data.stride+a.offset:m=l[M]*d;for(let h=0;h<d;h++)p[_++]=c[m++]}return new Cn(p,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new $e,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,u=c.length;d<u;d++){const p=c[d],m=t(p,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,p=c.length;u<p;u++){const m=c[u];d.push(m.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const r=t.morphAttributes;for(const c in r){const d=[],u=r[c];for(let p=0,m=u.length;p<m;p++)d.push(u[p].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,d=o.length;c<d;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Th=new ze,ss=new fa,vo=new Qr,Ah=new D,xo=new D,Mo=new D,yo=new D,qa=new D,So=new D,Rh=new D,bo=new D;class Nt extends je{constructor(t=new $e,e=new De){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){So.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],u=r[l];d!==0&&(qa.fromBufferAttribute(u,t),o?So.addScaledVector(qa,d):So.addScaledVector(qa.sub(e),d))}e.add(So)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere),vo.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(vo.containsPoint(ss.origin)===!1&&(ss.intersectSphere(vo,Ah)===null||ss.origin.distanceToSquared(Ah)>(t.far-t.near)**2))&&(Th.copy(r).invert(),ss.copy(t.ray).applyMatrix4(Th),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,p=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,M=p.length;_<M;_++){const g=p[_],h=o[g.materialIndex],v=Math.max(g.start,m.start),E=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let x=v,I=E;x<I;x+=3){const L=a.getX(x),P=a.getX(x+1),U=a.getX(x+2);s=Eo(this,h,t,n,c,d,u,L,P,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),M=Math.min(a.count,m.start+m.count);for(let g=_,h=M;g<h;g+=3){const v=a.getX(g),E=a.getX(g+1),x=a.getX(g+2);s=Eo(this,o,t,n,c,d,u,v,E,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,M=p.length;_<M;_++){const g=p[_],h=o[g.materialIndex],v=Math.max(g.start,m.start),E=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let x=v,I=E;x<I;x+=3){const L=x,P=x+1,U=x+2;s=Eo(this,h,t,n,c,d,u,L,P,U),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),M=Math.min(l.count,m.start+m.count);for(let g=_,h=M;g<h;g+=3){const v=g,E=g+1,x=g+2;s=Eo(this,o,t,n,c,d,u,v,E,x),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function qp(i,t,e,n,s,r,o,a){let l;if(t.side===Rn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===qi,a),l===null)return null;bo.copy(a),bo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(bo);return c<e.near||c>e.far?null:{distance:c,point:bo.clone(),object:i}}function Eo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,xo),i.getVertexPosition(l,Mo),i.getVertexPosition(c,yo);const d=qp(i,t,e,n,xo,Mo,yo,Rh);if(d){const u=new D;Fn.getBarycoord(Rh,xo,Mo,yo,u),s&&(d.uv=Fn.getInterpolatedAttribute(s,a,l,c,u,new Ot)),r&&(d.uv1=Fn.getInterpolatedAttribute(r,a,l,c,u,new Ot)),o&&(d.normal=Fn.getInterpolatedAttribute(o,a,l,c,u,new D),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const p={a,b:l,c,normal:new D,materialIndex:0};Fn.getNormal(xo,Mo,yo,p.normal),d.face=p,d.barycoord=u}return d}class bs extends $e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],u=[];let p=0,m=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(u,2));function _(M,g,h,v,E,x,I,L,P,U,A){const b=x/P,F=I/U,J=x/2,$=I/2,rt=L/2,ot=P+1,st=U+1;let ft=0,Q=0;const Rt=new D;for(let kt=0;kt<st;kt++){const $t=kt*F-$;for(let vt=0;vt<ot;vt++){const Jt=vt*b-J;Rt[M]=Jt*v,Rt[g]=$t*E,Rt[h]=rt,c.push(Rt.x,Rt.y,Rt.z),Rt[M]=0,Rt[g]=0,Rt[h]=L>0?1:-1,d.push(Rt.x,Rt.y,Rt.z),u.push(vt/P),u.push(1-kt/U),ft+=1}}for(let kt=0;kt<U;kt++)for(let $t=0;$t<P;$t++){const vt=p+$t+ot*kt,Jt=p+$t+ot*(kt+1),V=p+($t+1)+ot*(kt+1),_t=p+($t+1)+ot*kt;l.push(vt,Jt,_t),l.push(Jt,V,_t),Q+=6}a.addGroup(m,Q,A),m+=Q,p+=ft}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function hr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function bn(i){const t={};for(let e=0;e<i.length;e++){const n=hr(i[e]);for(const s in n)t[s]=n[s]}return t}function Zp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function od(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}const $p={clone:hr,merge:bn};var Kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zi extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kp,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=Zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ad extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=wi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Bi=new D,Ch=new Ot,Ph=new Ot;class Nn extends ad{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Vr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vr*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,Ch,Ph),e.subVectors(Ph,Ch)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(nr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ks=-90,Hs=1;class jp extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Nn(ks,Hs,t,e);s.layers=this.layers,this.add(s);const r=new Nn(ks,Hs,t,e);r.layers=this.layers,this.add(r);const o=new Nn(ks,Hs,t,e);o.layers=this.layers,this.add(o);const a=new Nn(ks,Hs,t,e);a.layers=this.layers,this.add(a);const l=new Nn(ks,Hs,t,e);l.layers=this.layers,this.add(l);const c=new Nn(ks,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===na)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(u,p,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class ld extends _n{constructor(t=[],e=ar,n,s,r,o,a,l,c,d){super(t,e,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Qp extends ys{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ld(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bs(5,5,5),r=new Zi({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Xi});r.uniforms.tEquirect.value=e;const o=new Nt(s,r),a=e.minFilter;return e.minFilter===ms&&(e.minFilter=mn),new jp(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class ie extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const t0={type:"move"};class Za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const M of t.hand.values()){const g=e.getJointPose(M,n),h=this._getHandJoint(c,M);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=d.position.distanceTo(u.position),m=.02,_=.005;c.inputState.pinching&&p>m+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=m-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(t0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Dc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=e}clone(){return new Dc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class e0 extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class n0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=uc,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Sn=new D;class ia{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Jn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Jn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Jn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Jn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Jn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ue(e,this.array),n=Ue(n,this.array),s=Ue(s,this.array),r=Ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ia(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ic extends $i{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Gs;const wr=new D,Vs=new D,Ws=new D,Xs=new Ot,Tr=new Ot,cd=new ze,wo=new D,Ar=new D,To=new D,Lh=new Ot,$a=new Ot,Dh=new Ot;class hd extends je{constructor(t=new Ic){if(super(),this.isSprite=!0,this.type="Sprite",Gs===void 0){Gs=new $e;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new n0(e,5);Gs.setIndex([0,1,2,0,2,3]),Gs.setAttribute("position",new ia(n,3,0,!1)),Gs.setAttribute("uv",new ia(n,2,3,!1))}this.geometry=Gs,this.material=t,this.center=new Ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vs.setFromMatrixScale(this.matrixWorld),cd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vs.multiplyScalar(-Ws.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Ao(wo.set(-.5,-.5,0),Ws,o,Vs,s,r),Ao(Ar.set(.5,-.5,0),Ws,o,Vs,s,r),Ao(To.set(.5,.5,0),Ws,o,Vs,s,r),Lh.set(0,0),$a.set(1,0),Dh.set(1,1);let a=t.ray.intersectTriangle(wo,Ar,To,!1,wr);if(a===null&&(Ao(Ar.set(-.5,.5,0),Ws,o,Vs,s,r),$a.set(0,1),a=t.ray.intersectTriangle(wo,To,Ar,!1,wr),a===null))return;const l=t.ray.origin.distanceTo(wr);l<t.near||l>t.far||e.push({distance:l,point:wr.clone(),uv:Fn.getInterpolation(wr,wo,Ar,To,Lh,$a,Dh,new Ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ao(i,t,e,n,s,r){Xs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Tr.x=r*Xs.x-s*Xs.y,Tr.y=s*Xs.x+r*Xs.y):Tr.copy(Xs),i.copy(t),i.x+=Tr.x,i.y+=Tr.y,i.applyMatrix4(cd)}const Ka=new D,i0=new D,s0=new ue;class cs{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ka.subVectors(n,e).cross(i0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ka),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||s0.getNormalMatrix(t),s=this.coplanarPoint(Ka).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const rs=new Qr,Ro=new D;class Uc{constructor(t=new cs,e=new cs,n=new cs,s=new cs,r=new cs,o=new cs){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wi){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],d=s[5],u=s[6],p=s[7],m=s[8],_=s[9],M=s[10],g=s[11],h=s[12],v=s[13],E=s[14],x=s[15];if(n[0].setComponents(l-r,p-c,g-m,x-h).normalize(),n[1].setComponents(l+r,p+c,g+m,x+h).normalize(),n[2].setComponents(l+o,p+d,g+_,x+v).normalize(),n[3].setComponents(l-o,p-d,g-_,x-v).normalize(),n[4].setComponents(l-a,p-u,g-M,x-E).normalize(),e===wi)n[5].setComponents(l+a,p+u,g+M,x+E).normalize();else if(e===na)n[5].setComponents(a,u,M,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){return rs.center.set(0,0,0),rs.radius=.7071067811865476,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Ro.x=s.normal.x>0?t.max.x:t.min.x,Ro.y=s.normal.y>0?t.max.y:t.min.y,Ro.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Nc extends $i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const sa=new D,ra=new D,Ih=new ze,Rr=new fa,Co=new Qr,Ja=new D,Uh=new D;class ud extends je{constructor(t=new $e,e=new Nc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)sa.fromBufferAttribute(e,s-1),ra.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=sa.distanceTo(ra);t.setAttribute("lineDistance",new Le(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Co.copy(n.boundingSphere),Co.applyMatrix4(s),Co.radius+=r,t.ray.intersectsSphere(Co)===!1)return;Ih.copy(s).invert(),Rr.copy(t.ray).applyMatrix4(Ih);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,d=n.index,p=n.attributes.position;if(d!==null){const m=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let M=m,g=_-1;M<g;M+=c){const h=d.getX(M),v=d.getX(M+1),E=Po(this,t,Rr,l,h,v,M);E&&e.push(E)}if(this.isLineLoop){const M=d.getX(_-1),g=d.getX(m),h=Po(this,t,Rr,l,M,g,_-1);h&&e.push(h)}}else{const m=Math.max(0,o.start),_=Math.min(p.count,o.start+o.count);for(let M=m,g=_-1;M<g;M+=c){const h=Po(this,t,Rr,l,M,M+1,M);h&&e.push(h)}if(this.isLineLoop){const M=Po(this,t,Rr,l,_-1,m,_-1);M&&e.push(M)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Po(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(sa.fromBufferAttribute(a,s),ra.fromBufferAttribute(a,r),e.distanceSqToSegment(sa,ra,Ja,Uh)>n)return;Ja.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Ja);if(!(c<t.near||c>t.far))return{distance:c,point:Uh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const Nh=new D,Fh=new D;class r0 extends ud{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Nh.fromBufferAttribute(e,s),Fh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Nh.distanceTo(Fh);t.setAttribute("lineDistance",new Le(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class o0 extends ud{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class oa extends $i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Oh=new ze,dc=new fa,Lo=new Qr,Do=new D;class fc extends je{constructor(t=new $e,e=new oa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(s),Lo.radius+=r,t.ray.intersectsSphere(Lo)===!1)return;Oh.copy(s).invert(),dc.copy(t.ray).applyMatrix4(Oh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const p=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let _=p,M=m;_<M;_++){const g=c.getX(_);Do.fromBufferAttribute(u,g),Bh(Do,g,l,s,t,e,this)}}else{const p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=p,M=m;_<M;_++)Do.fromBufferAttribute(u,_),Bh(Do,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Bh(i,t,e,n,s,r,o){const a=dc.distanceSqToPoint(i);if(a<e){const l=new D;dc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Ks extends _n{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class dd extends _n{constructor(t,e,n=Ms,s,r,o,a=ei,l=ei,c,d=Hr){if(d!==Hr&&d!==Gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Pc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ui{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const d=n[s],p=n[s+1]-d,m=(o-d)/p;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Ot:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new D,s=[],r=[],o=[],a=new D,l=new ze;for(let m=0;m<=t;m++){const _=m/t;s[m]=this.getTangentAt(_,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),p=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(me(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,_))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(me(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Fc extends ui{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Ot){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,m=c-this.aY;l=p*d-m*u+this.aX,c=p*u+m*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class a0 extends Fc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Oc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,u){let p=(o-r)/c-(a-r)/(c+d)+(a-o)/d,m=(a-o)/d-(l-o)/(d+u)+(l-a)/u;p*=d,m*=d,s(o,a,p,m)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Io=new D,ja=new Oc,Qa=new Oc,tl=new Oc;class l0 extends ui{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%r]:(Io.subVectors(s[0],s[1]).add(s[0]),c=Io);const u=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(Io.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Io),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(u),m),M=Math.pow(u.distanceToSquared(p),m),g=Math.pow(p.distanceToSquared(d),m);M<1e-4&&(M=1),_<1e-4&&(_=M),g<1e-4&&(g=M),ja.initNonuniformCatmullRom(c.x,u.x,p.x,d.x,_,M,g),Qa.initNonuniformCatmullRom(c.y,u.y,p.y,d.y,_,M,g),tl.initNonuniformCatmullRom(c.z,u.z,p.z,d.z,_,M,g)}else this.curveType==="catmullrom"&&(ja.initCatmullRom(c.x,u.x,p.x,d.x,this.tension),Qa.initCatmullRom(c.y,u.y,p.y,d.y,this.tension),tl.initCatmullRom(c.z,u.z,p.z,d.z,this.tension));return n.set(ja.calc(l),Qa.calc(l),tl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function zh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function c0(i,t){const e=1-i;return e*e*t}function h0(i,t){return 2*(1-i)*i*t}function u0(i,t){return i*i*t}function Fr(i,t,e,n){return c0(i,t)+h0(i,e)+u0(i,n)}function d0(i,t){const e=1-i;return e*e*e*t}function f0(i,t){const e=1-i;return 3*e*e*i*t}function p0(i,t){return 3*(1-i)*i*i*t}function m0(i,t){return i*i*i*t}function Or(i,t,e,n,s){return d0(i,t)+f0(i,e)+p0(i,n)+m0(i,s)}class fd extends ui{constructor(t=new Ot,e=new Ot,n=new Ot,s=new Ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ot){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Or(t,s.x,r.x,o.x,a.x),Or(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class g0 extends ui{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Or(t,s.x,r.x,o.x,a.x),Or(t,s.y,r.y,o.y,a.y),Or(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class pd extends ui{constructor(t=new Ot,e=new Ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _0 extends ui{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class md extends ui{constructor(t=new Ot,e=new Ot,n=new Ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ot){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Fr(t,s.x,r.x,o.x),Fr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class v0 extends ui{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Fr(t,s.x,r.x,o.x),Fr(t,s.y,r.y,o.y),Fr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gd extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ot){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],d=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(zh(a,l.x,c.x,d.x,u.x),zh(a,l.y,c.y,d.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ot().fromArray(s))}return this}}var kh=Object.freeze({__proto__:null,ArcCurve:a0,CatmullRomCurve3:l0,CubicBezierCurve:fd,CubicBezierCurve3:g0,EllipseCurve:Fc,LineCurve:pd,LineCurve3:_0,QuadraticBezierCurve:md,QuadraticBezierCurve3:v0,SplineCurve:gd});class x0 extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kh[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const d=l[c];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new kh[s.type]().fromJSON(s))}return this}}class Hh extends x0{constructor(t){super(),this.type="Path",this.currentPoint=new Ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new pd(this.currentPoint.clone(),new Ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new md(this.currentPoint.clone(),new Ot(t,e),new Ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new fd(this.currentPoint.clone(),new Ot(t,e),new Ot(n,s),new Ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new gd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Fc(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class aa extends $e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new D,d=new Ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){const m=n+u/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[p]/t+1)/2,d.y=(o[p+1]/t+1)/2,l.push(d.x,d.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(a,3)),this.setAttribute("uv",new Le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new aa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class pa extends $e{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],p=[],m=[];let _=0;const M=[],g=n/2;let h=0;v(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(d),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(p,3)),this.setAttribute("uv",new Le(m,2));function v(){const x=new D,I=new D;let L=0;const P=(e-t)/n;for(let U=0;U<=r;U++){const A=[],b=U/r,F=b*(e-t)+t;for(let J=0;J<=s;J++){const $=J/s,rt=$*l+a,ot=Math.sin(rt),st=Math.cos(rt);I.x=F*ot,I.y=-b*n+g,I.z=F*st,u.push(I.x,I.y,I.z),x.set(ot,P,st).normalize(),p.push(x.x,x.y,x.z),m.push($,1-b),A.push(_++)}M.push(A)}for(let U=0;U<s;U++)for(let A=0;A<r;A++){const b=M[A][U],F=M[A+1][U],J=M[A+1][U+1],$=M[A][U+1];(t>0||A!==0)&&(d.push(b,F,$),L+=3),(e>0||A!==r-1)&&(d.push(F,J,$),L+=3)}c.addGroup(h,L,0),h+=L}function E(x){const I=_,L=new Ot,P=new D;let U=0;const A=x===!0?t:e,b=x===!0?1:-1;for(let J=1;J<=s;J++)u.push(0,g*b,0),p.push(0,b,0),m.push(.5,.5),_++;const F=_;for(let J=0;J<=s;J++){const rt=J/s*l+a,ot=Math.cos(rt),st=Math.sin(rt);P.x=A*st,P.y=g*b,P.z=A*ot,u.push(P.x,P.y,P.z),p.push(0,b,0),L.x=ot*.5+.5,L.y=st*.5*b+.5,m.push(L.x,L.y),_++}for(let J=0;J<s;J++){const $=I+J,rt=F+J;x===!0?d.push(rt,rt+1,$):d.push(rt+1,rt,$),U+=3}c.addGroup(h,U,x===!0?1:2),h+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pa(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Hi extends pa{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Hi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Bc extends $e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),d(),this.setAttribute("position",new Le(r,3)),this.setAttribute("normal",new Le(r.slice(),3)),this.setAttribute("uv",new Le(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const E=new D,x=new D,I=new D;for(let L=0;L<e.length;L+=3)m(e[L+0],E),m(e[L+1],x),m(e[L+2],I),l(E,x,I,v)}function l(v,E,x,I){const L=I+1,P=[];for(let U=0;U<=L;U++){P[U]=[];const A=v.clone().lerp(x,U/L),b=E.clone().lerp(x,U/L),F=L-U;for(let J=0;J<=F;J++)J===0&&U===L?P[U][J]=A:P[U][J]=A.clone().lerp(b,J/F)}for(let U=0;U<L;U++)for(let A=0;A<2*(L-U)-1;A++){const b=Math.floor(A/2);A%2===0?(p(P[U][b+1]),p(P[U+1][b]),p(P[U][b])):(p(P[U][b+1]),p(P[U+1][b+1]),p(P[U+1][b]))}}function c(v){const E=new D;for(let x=0;x<r.length;x+=3)E.x=r[x+0],E.y=r[x+1],E.z=r[x+2],E.normalize().multiplyScalar(v),r[x+0]=E.x,r[x+1]=E.y,r[x+2]=E.z}function d(){const v=new D;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];const x=g(v)/2/Math.PI+.5,I=h(v)/Math.PI+.5;o.push(x,1-I)}_(),u()}function u(){for(let v=0;v<o.length;v+=6){const E=o[v+0],x=o[v+2],I=o[v+4],L=Math.max(E,x,I),P=Math.min(E,x,I);L>.9&&P<.1&&(E<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),I<.2&&(o[v+4]+=1))}}function p(v){r.push(v.x,v.y,v.z)}function m(v,E){const x=v*3;E.x=t[x+0],E.y=t[x+1],E.z=t[x+2]}function _(){const v=new D,E=new D,x=new D,I=new D,L=new Ot,P=new Ot,U=new Ot;for(let A=0,b=0;A<r.length;A+=9,b+=6){v.set(r[A+0],r[A+1],r[A+2]),E.set(r[A+3],r[A+4],r[A+5]),x.set(r[A+6],r[A+7],r[A+8]),L.set(o[b+0],o[b+1]),P.set(o[b+2],o[b+3]),U.set(o[b+4],o[b+5]),I.copy(v).add(E).add(x).divideScalar(3);const F=g(I);M(L,b+0,v,F),M(P,b+2,E,F),M(U,b+4,x,F)}}function M(v,E,x,I){I<0&&v.x===1&&(o[E]=v.x-1),x.x===0&&x.z===0&&(o[E]=I/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function h(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bc(t.vertices,t.indices,t.radius,t.details)}}class oi extends Bc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new oi(t.radius,t.detail)}}const Uo=new D,No=new D,el=new D,Fo=new Fn;class _d extends $e{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(nr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],d=["a","b","c"],u=new Array(3),p={},m=[];for(let _=0;_<l;_+=3){o?(c[0]=o.getX(_),c[1]=o.getX(_+1),c[2]=o.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);const{a:M,b:g,c:h}=Fo;if(M.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),h.fromBufferAttribute(a,c[2]),Fo.getNormal(el),u[0]=`${Math.round(M.x*s)},${Math.round(M.y*s)},${Math.round(M.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(h.x*s)},${Math.round(h.y*s)},${Math.round(h.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let v=0;v<3;v++){const E=(v+1)%3,x=u[v],I=u[E],L=Fo[d[v]],P=Fo[d[E]],U=`${x}_${I}`,A=`${I}_${x}`;A in p&&p[A]?(el.dot(p[A].normal)<=r&&(m.push(L.x,L.y,L.z),m.push(P.x,P.y,P.z)),p[A]=null):U in p||(p[U]={index0:c[v],index1:c[E],normal:el.clone()})}}for(const _ in p)if(p[_]){const{index0:M,index1:g}=p[_];Uo.fromBufferAttribute(a,M),No.fromBufferAttribute(a,g),m.push(Uo.x,Uo.y,Uo.z),m.push(No.x,No.y,No.z)}this.setAttribute("position",new Le(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class vd extends Hh{constructor(t){super(t),this.uuid=ci(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Hh().fromJSON(s))}return this}}function M0(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=xd(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=w0(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let d=-1/0,u=-1/0;for(let p=e;p<s;p+=e){const m=i[p],_=i[p+1];m<a&&(a=m),_<l&&(l=_),m>d&&(d=m),_>u&&(u=_)}c=Math.max(d-a,u-l),c=c!==0?32767/c:0}return Xr(r,o,e,a,l,c,0),o}function xd(i,t,e,n,s){let r;if(s===F0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Gh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Gh(o/n|0,i[o],i[o+1],r);return r&&ur(r,r.next)&&(qr(r),r=r.next),r}function Ss(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ur(e,e.next)||Ye(e.prev,e,e.next)===0)){if(qr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&P0(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?S0(i,n,s,r):y0(i)){t.push(l.i,i.i,c.i),qr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=b0(Ss(i),t),Xr(i,t,e,n,s,r,2)):o===2&&E0(i,t,e,n,s,r):Xr(Ss(i),t,e,n,s,r,1);break}}}function y0(i){const t=i.prev,e=i,n=i.next;if(Ye(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,d=Math.min(s,r,o),u=Math.min(a,l,c),p=Math.max(s,r,o),m=Math.max(a,l,c);let _=n.next;for(;_!==t;){if(_.x>=d&&_.x<=p&&_.y>=u&&_.y<=m&&Lr(s,a,r,l,o,c,_.x,_.y)&&Ye(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function S0(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ye(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,d=s.y,u=r.y,p=o.y,m=Math.min(a,l,c),_=Math.min(d,u,p),M=Math.max(a,l,c),g=Math.max(d,u,p),h=pc(m,_,t,e,n),v=pc(M,g,t,e,n);let E=i.prevZ,x=i.nextZ;for(;E&&E.z>=h&&x&&x.z<=v;){if(E.x>=m&&E.x<=M&&E.y>=_&&E.y<=g&&E!==s&&E!==o&&Lr(a,d,l,u,c,p,E.x,E.y)&&Ye(E.prev,E,E.next)>=0||(E=E.prevZ,x.x>=m&&x.x<=M&&x.y>=_&&x.y<=g&&x!==s&&x!==o&&Lr(a,d,l,u,c,p,x.x,x.y)&&Ye(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;E&&E.z>=h;){if(E.x>=m&&E.x<=M&&E.y>=_&&E.y<=g&&E!==s&&E!==o&&Lr(a,d,l,u,c,p,E.x,E.y)&&Ye(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;x&&x.z<=v;){if(x.x>=m&&x.x<=M&&x.y>=_&&x.y<=g&&x!==s&&x!==o&&Lr(a,d,l,u,c,p,x.x,x.y)&&Ye(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function b0(i,t){let e=i;do{const n=e.prev,s=e.next.next;!ur(n,s)&&yd(n,e,e.next,s)&&Yr(n,s)&&Yr(s,n)&&(t.push(n.i,e.i,s.i),qr(e),qr(e.next),e=i=s),e=e.next}while(e!==i);return Ss(e)}function E0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&I0(o,a)){let l=Sd(o,a);o=Ss(o,o.next),l=Ss(l,l.next),Xr(o,t,e,n,s,r,0),Xr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function w0(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=xd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(D0(c))}s.sort(T0);for(let r=0;r<s.length;r++)e=A0(s[r],e);return e}function T0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function A0(i,t){const e=R0(i,t);if(!e)return t;const n=Sd(e,i);return Ss(n,n.next),Ss(e,e.next)}function R0(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(ur(i,e))return e;do{if(ur(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let d=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Md(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Yr(e,i)&&(u<d||u===d&&(e.x>o.x||e.x===o.x&&C0(o,e)))&&(o=e,d=u)}e=e.next}while(e!==a);return o}function C0(i,t){return Ye(i.prev,i,t.prev)<0&&Ye(t.next,i,i.next)<0}function P0(i,t,e,n){let s=i;do s.z===0&&(s.z=pc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,L0(s)}function L0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function pc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function D0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Md(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Lr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Md(i,t,e,n,s,r,o,a)}function I0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!U0(i,t)&&(Yr(i,t)&&Yr(t,i)&&N0(i,t)&&(Ye(i.prev,i,t.prev)||Ye(i,t.prev,t))||ur(i,t)&&Ye(i.prev,i,i.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ur(i,t){return i.x===t.x&&i.y===t.y}function yd(i,t,e,n){const s=Bo(Ye(i,t,e)),r=Bo(Ye(i,t,n)),o=Bo(Ye(e,n,i)),a=Bo(Ye(e,n,t));return!!(s!==r&&o!==a||s===0&&Oo(i,e,t)||r===0&&Oo(i,n,t)||o===0&&Oo(e,i,n)||a===0&&Oo(e,t,n))}function Oo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Bo(i){return i>0?1:i<0?-1:0}function U0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&yd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Yr(i,t){return Ye(i.prev,i,i.next)<0?Ye(i,t,i.next)>=0&&Ye(i,i.prev,t)>=0:Ye(i,t,i.prev)<0||Ye(i,i.next,t)<0}function N0(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Sd(i,t){const e=mc(i.i,i.x,i.y),n=mc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gh(i,t,e,n){const s=mc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function F0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class O0{static triangulate(t,e,n=2){return M0(t,e,n)}}class Br{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Br.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Vh(t),Wh(n,t);let o=t.length;e.forEach(Vh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Wh(n,e[l]);const a=O0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Vh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Wh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class pn extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,u=t/a,p=e/l,m=[],_=[],M=[],g=[];for(let h=0;h<d;h++){const v=h*p-o;for(let E=0;E<c;E++){const x=E*u-r;_.push(x,-v,0),M.push(0,0,1),g.push(E/a),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let v=0;v<a;v++){const E=v+c*h,x=v+c*(h+1),I=v+1+c*(h+1),L=v+1+c*h;m.push(E,x,L),m.push(x,I,L)}this.setIndex(m),this.setAttribute("position",new Le(_,3)),this.setAttribute("normal",new Le(M,3)),this.setAttribute("uv",new Le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pn(t.width,t.height,t.widthSegments,t.heightSegments)}}class to extends $e{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],d=[];let u=t;const p=(e-t)/s,m=new D,_=new Ot;for(let M=0;M<=s;M++){for(let g=0;g<=n;g++){const h=r+g/n*o;m.x=u*Math.cos(h),m.y=u*Math.sin(h),l.push(m.x,m.y,m.z),c.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,d.push(_.x,_.y)}u+=p}for(let M=0;M<s;M++){const g=M*(n+1);for(let h=0;h<n;h++){const v=h+g,E=v,x=v+n+1,I=v+n+2,L=v+1;a.push(E,x,L),a.push(x,I,L)}}this.setIndex(a),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new to(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class zc extends $e{constructor(t=new vd([new Ot(0,.5),new Ot(-.5,-.5),new Ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let d=0;d<t.length;d++)c(t[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Le(s,3)),this.setAttribute("normal",new Le(r,3)),this.setAttribute("uv",new Le(o,2));function c(d){const u=s.length/3,p=d.extractPoints(e);let m=p.shape;const _=p.holes;Br.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,h=_.length;g<h;g++){const v=_[g];Br.isClockWise(v)===!0&&(_[g]=v.reverse())}const M=Br.triangulateShape(m,_);for(let g=0,h=_.length;g<h;g++){const v=_[g];m=m.concat(v)}for(let g=0,h=m.length;g<h;g++){const v=m[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,h=M.length;g<h;g++){const v=M[g],E=v[0]+u,x=v[1]+u,I=v[2]+u;n.push(E,x,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return B0(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new zc(n,t.curveSegments)}}function B0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Ze extends $e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const d=[],u=new D,p=new D,m=[],_=[],M=[],g=[];for(let h=0;h<=n;h++){const v=[],E=h/n;let x=0;h===0&&o===0?x=.5/e:h===n&&l===Math.PI&&(x=-.5/e);for(let I=0;I<=e;I++){const L=I/e;u.x=-t*Math.cos(s+L*r)*Math.sin(o+E*a),u.y=t*Math.cos(o+E*a),u.z=t*Math.sin(s+L*r)*Math.sin(o+E*a),_.push(u.x,u.y,u.z),p.copy(u).normalize(),M.push(p.x,p.y,p.z),g.push(L+x,1-E),v.push(c++)}d.push(v)}for(let h=0;h<n;h++)for(let v=0;v<e;v++){const E=d[h][v+1],x=d[h][v],I=d[h+1][v],L=d[h+1][v+1];(h!==0||o>0)&&m.push(E,x,L),(h!==n-1||l<Math.PI)&&m.push(x,I,L)}this.setIndex(m),this.setAttribute("position",new Le(_,3)),this.setAttribute("normal",new Le(M,3)),this.setAttribute("uv",new Le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Hn extends $e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],d=new D,u=new D,p=new D;for(let m=0;m<=n;m++)for(let _=0;_<=s;_++){const M=_/s*r,g=m/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(M),u.y=(t+e*Math.cos(g))*Math.sin(M),u.z=e*Math.sin(g),a.push(u.x,u.y,u.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),p.subVectors(u,d).normalize(),l.push(p.x,p.y,p.z),c.push(_/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=s;_++){const M=(s+1)*m+_-1,g=(s+1)*(m-1)+_-1,h=(s+1)*(m-1)+_,v=(s+1)*m+_;o.push(M,g,v),o.push(g,h,v)}this.setIndex(o),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class qs extends $i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qu,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class z0 extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class k0 extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Xh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class H0{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,u){return c.push(d,u),this},this.removeHandler=function(d){const u=c.indexOf(d);return u!==-1&&c.splice(u,2),this},this.getHandler=function(d){for(let u=0,p=c.length;u<p;u+=2){const m=c[u],_=c[u+1];if(m.global&&(m.lastIndex=0),m.test(d))return _}return null}}}const G0=new H0;class kc{constructor(t){this.manager=t!==void 0?t:G0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}kc.DEFAULT_MATERIAL_NAME="__DEFAULT";class V0 extends kc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Xh.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=Wr("img");function l(){d(),Xh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(u){d(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class W0 extends kc{constructor(t){super(t)}load(t,e,n,s){const r=new _n,o=new V0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Hc extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class X0 extends Hc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const nl=new ze,Yh=new D,qh=new D;class bd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uc,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Yh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yh),qh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qh),e.updateMatrixWorld(),nl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(nl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(nl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Zh=new ze,Cr=new D,il=new D;class Y0 extends bd{constructor(){super(new Nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ot(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Cr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Cr),il.copy(n.position),il.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(il),n.updateMatrixWorld(),s.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Zh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zh)}}class q0 extends Hc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Y0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ed extends ad{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Z0 extends bd{constructor(){super(new Ed(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class $0 extends Hc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Z0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class K0 extends Nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const $h=new ze;class J0{constructor(t,e,n=0,s=1/0){this.ray=new fa(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Lc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $h.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($h),this}intersectObject(t,e=!0,n=[]){return gc(t,this,n,e),n.sort(Kh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)gc(t[s],this,n,e);return n.sort(Kh),n}}function Kh(i,t){return i.distance-t.distance}function gc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)gc(r[o],t,e,!0)}}function Jh(i,t,e,n){const s=j0(n);switch(e){case Yu:return i*t;case Zu:return i*t;case $u:return i*t*2;case Ku:return i*t/s.components*s.byteLength;case Tc:return i*t/s.components*s.byteLength;case Ju:return i*t*2/s.components*s.byteLength;case Ac:return i*t*2/s.components*s.byteLength;case qu:return i*t*3/s.components*s.byteLength;case Qn:return i*t*4/s.components*s.byteLength;case Rc:return i*t*4/s.components*s.byteLength;case Xo:case Yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:case Zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kl:case Gl:return Math.max(i,16)*Math.max(t,8)/4;case zl:case Hl:return Math.max(i,8)*Math.max(t,8)/2;case Vl:case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Zl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $o:case oc:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ju:case lc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case cc:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function j0(i){switch(i){case Ci:case Vu:return{byteLength:1,components:1};case zr:case Wu:case Kr:return{byteLength:2,components:1};case Ec:case wc:return{byteLength:2,components:4};case Ms:case bc:case Ei:return{byteLength:4,components:1};case Xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Q0(i){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,u=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,d),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const d=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,d);else{u.sort((m,_)=>m.start-_.start);let p=0;for(let m=1;m<u.length;m++){const _=u[p],M=u[m];M.start<=_.start+_.count+1?_.count=Math.max(_.count,M.start+M.count-_.start):(++p,u[p]=M)}u.length=p+1;for(let m=0,_=u.length;m<_;m++){const M=u[m];i.bufferSubData(c,M.start*d.BYTES_PER_ELEMENT,d,M.start,M.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,em=`#ifdef USE_ALPHAHASH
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
#endif`,nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,om=`#ifdef USE_AOMAP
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
#endif`,am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lm=`#ifdef USE_BATCHING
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
#endif`,cm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fm=`#ifdef USE_IRIDESCENCE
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
#endif`,pm=`#ifdef USE_BUMPMAP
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bm=`#define PI 3.141592653589793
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
} // validated`,Em=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Im=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hm=`#ifdef USE_GRADIENTMAP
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
}`,Gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xm=`uniform bool receiveShadow;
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
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,qm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jm=`PhysicalMaterial material;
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
#endif`,jm=`struct PhysicalMaterial {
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
}`,Qm=`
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,eg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ng=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ig=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cg=`#if defined( USE_POINTS_UV )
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
#endif`,hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`#ifdef USE_MORPHTARGETS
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
#endif`,gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Sg=`#ifdef USE_NORMALMAP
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
#endif`,bg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Eg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bg=`float getShadowMask() {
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
}`,zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kg=`#ifdef USE_SKINNING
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
#endif`,Hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gg=`#ifdef USE_SKINNING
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
#endif`,Vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qg=`#ifdef USE_TRANSMISSION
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
#endif`,Zg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t_=`uniform sampler2D t2D;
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
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r_=`#include <common>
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
}`,o_=`#if DEPTH_PACKING == 3200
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
}`,a_=`#define DISTANCE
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
}`,l_=`#define DISTANCE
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`uniform float scale;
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
}`,d_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#define LAMBERT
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
}`,g_=`#define LAMBERT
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
}`,__=`#define MATCAP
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
}`,v_=`#define MATCAP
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
}`,x_=`#define NORMAL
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
}`,M_=`#define NORMAL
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
}`,y_=`#define PHONG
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
}`,S_=`#define PHONG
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
}`,b_=`#define STANDARD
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
}`,E_=`#define STANDARD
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
}`,w_=`#define TOON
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
}`,T_=`#define TOON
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
}`,A_=`uniform float size;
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
}`,R_=`uniform vec3 diffuse;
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
}`,C_=`#include <common>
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
}`,P_=`uniform vec3 color;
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
}`,L_=`uniform float rotation;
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
}`,D_=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:tm,alphahash_pars_fragment:em,alphamap_fragment:nm,alphamap_pars_fragment:im,alphatest_fragment:sm,alphatest_pars_fragment:rm,aomap_fragment:om,aomap_pars_fragment:am,batching_pars_vertex:lm,batching_vertex:cm,begin_vertex:hm,beginnormal_vertex:um,bsdfs:dm,iridescence_fragment:fm,bumpmap_pars_fragment:pm,clipping_planes_fragment:mm,clipping_planes_pars_fragment:gm,clipping_planes_pars_vertex:_m,clipping_planes_vertex:vm,color_fragment:xm,color_pars_fragment:Mm,color_pars_vertex:ym,color_vertex:Sm,common:bm,cube_uv_reflection_fragment:Em,defaultnormal_vertex:wm,displacementmap_pars_vertex:Tm,displacementmap_vertex:Am,emissivemap_fragment:Rm,emissivemap_pars_fragment:Cm,colorspace_fragment:Pm,colorspace_pars_fragment:Lm,envmap_fragment:Dm,envmap_common_pars_fragment:Im,envmap_pars_fragment:Um,envmap_pars_vertex:Nm,envmap_physical_pars_fragment:Ym,envmap_vertex:Fm,fog_vertex:Om,fog_pars_vertex:Bm,fog_fragment:zm,fog_pars_fragment:km,gradientmap_pars_fragment:Hm,lightmap_pars_fragment:Gm,lights_lambert_fragment:Vm,lights_lambert_pars_fragment:Wm,lights_pars_begin:Xm,lights_toon_fragment:qm,lights_toon_pars_fragment:Zm,lights_phong_fragment:$m,lights_phong_pars_fragment:Km,lights_physical_fragment:Jm,lights_physical_pars_fragment:jm,lights_fragment_begin:Qm,lights_fragment_maps:tg,lights_fragment_end:eg,logdepthbuf_fragment:ng,logdepthbuf_pars_fragment:ig,logdepthbuf_pars_vertex:sg,logdepthbuf_vertex:rg,map_fragment:og,map_pars_fragment:ag,map_particle_fragment:lg,map_particle_pars_fragment:cg,metalnessmap_fragment:hg,metalnessmap_pars_fragment:ug,morphinstance_vertex:dg,morphcolor_vertex:fg,morphnormal_vertex:pg,morphtarget_pars_vertex:mg,morphtarget_vertex:gg,normal_fragment_begin:_g,normal_fragment_maps:vg,normal_pars_fragment:xg,normal_pars_vertex:Mg,normal_vertex:yg,normalmap_pars_fragment:Sg,clearcoat_normal_fragment_begin:bg,clearcoat_normal_fragment_maps:Eg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:Tg,opaque_fragment:Ag,packing:Rg,premultiplied_alpha_fragment:Cg,project_vertex:Pg,dithering_fragment:Lg,dithering_pars_fragment:Dg,roughnessmap_fragment:Ig,roughnessmap_pars_fragment:Ug,shadowmap_pars_fragment:Ng,shadowmap_pars_vertex:Fg,shadowmap_vertex:Og,shadowmask_pars_fragment:Bg,skinbase_vertex:zg,skinning_pars_vertex:kg,skinning_vertex:Hg,skinnormal_vertex:Gg,specularmap_fragment:Vg,specularmap_pars_fragment:Wg,tonemapping_fragment:Xg,tonemapping_pars_fragment:Yg,transmission_fragment:qg,transmission_pars_fragment:Zg,uv_pars_fragment:$g,uv_pars_vertex:Kg,uv_vertex:Jg,worldpos_vertex:jg,background_vert:Qg,background_frag:t_,backgroundCube_vert:e_,backgroundCube_frag:n_,cube_vert:i_,cube_frag:s_,depth_vert:r_,depth_frag:o_,distanceRGBA_vert:a_,distanceRGBA_frag:l_,equirect_vert:c_,equirect_frag:h_,linedashed_vert:u_,linedashed_frag:d_,meshbasic_vert:f_,meshbasic_frag:p_,meshlambert_vert:m_,meshlambert_frag:g_,meshmatcap_vert:__,meshmatcap_frag:v_,meshnormal_vert:x_,meshnormal_frag:M_,meshphong_vert:y_,meshphong_frag:S_,meshphysical_vert:b_,meshphysical_frag:E_,meshtoon_vert:w_,meshtoon_frag:T_,points_vert:A_,points_frag:R_,shadow_vert:C_,shadow_frag:P_,sprite_vert:L_,sprite_frag:D_},Dt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},ai={basic:{uniforms:bn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:bn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new qt(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:bn([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:bn([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:bn([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new qt(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:bn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:bn([Dt.points,Dt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:bn([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:bn([Dt.common,Dt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:bn([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:bn([Dt.sprite,Dt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:bn([Dt.common,Dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:bn([Dt.lights,Dt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};ai.physical={uniforms:bn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};const zo={r:0,b:0,g:0},os=new hi,I_=new ze;function U_(i,t,e,n,s,r,o){const a=new qt(0);let l=r===!0?0:1,c,d,u=null,p=0,m=null;function _(E){let x=E.isScene===!0?E.background:null;return x&&x.isTexture&&(x=(E.backgroundBlurriness>0?e:t).get(x)),x}function M(E){let x=!1;const I=_(E);I===null?h(a,l):I&&I.isColor&&(h(I,1),x=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(E,x){const I=_(x);I&&(I.isCubeTexture||I.mapping===da)?(d===void 0&&(d=new Nt(new bs(1,1,1),new Zi({name:"BackgroundCubeMaterial",uniforms:hr(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(L,P,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),os.copy(x.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),d.material.uniforms.envMap.value=I,d.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(I_.makeRotationFromEuler(os)),d.material.toneMapped=Ce.getTransfer(I.colorSpace)!==Fe,(u!==I||p!==I.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,u=I,p=I.version,m=i.toneMapping),d.layers.enableAll(),E.unshift(d,d.geometry,d.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new Nt(new pn(2,2),new Zi({name:"BackgroundMaterial",uniforms:hr(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Ce.getTransfer(I.colorSpace)!==Fe,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||p!==I.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=I,p=I.version,m=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function h(E,x){E.getRGB(zo,od(i)),n.buffers.color.setClear(zo.r,zo.g,zo.b,x,o)}function v(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,x=1){a.set(E),l=x,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,h(a,l)},render:M,addToRenderList:g,dispose:v}}function N_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let r=s,o=!1;function a(b,F,J,$,rt){let ot=!1;const st=u($,J,F);r!==st&&(r=st,c(r.object)),ot=m(b,$,J,rt),ot&&_(b,$,J,rt),rt!==null&&t.update(rt,i.ELEMENT_ARRAY_BUFFER),(ot||o)&&(o=!1,x(b,F,J,$),rt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(rt).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function d(b){return i.deleteVertexArray(b)}function u(b,F,J){const $=J.wireframe===!0;let rt=n[b.id];rt===void 0&&(rt={},n[b.id]=rt);let ot=rt[F.id];ot===void 0&&(ot={},rt[F.id]=ot);let st=ot[$];return st===void 0&&(st=p(l()),ot[$]=st),st}function p(b){const F=[],J=[],$=[];for(let rt=0;rt<e;rt++)F[rt]=0,J[rt]=0,$[rt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:J,attributeDivisors:$,object:b,attributes:{},index:null}}function m(b,F,J,$){const rt=r.attributes,ot=F.attributes;let st=0;const ft=J.getAttributes();for(const Q in ft)if(ft[Q].location>=0){const kt=rt[Q];let $t=ot[Q];if($t===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&($t=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&($t=b.instanceColor)),kt===void 0||kt.attribute!==$t||$t&&kt.data!==$t.data)return!0;st++}return r.attributesNum!==st||r.index!==$}function _(b,F,J,$){const rt={},ot=F.attributes;let st=0;const ft=J.getAttributes();for(const Q in ft)if(ft[Q].location>=0){let kt=ot[Q];kt===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(kt=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(kt=b.instanceColor));const $t={};$t.attribute=kt,kt&&kt.data&&($t.data=kt.data),rt[Q]=$t,st++}r.attributes=rt,r.attributesNum=st,r.index=$}function M(){const b=r.newAttributes;for(let F=0,J=b.length;F<J;F++)b[F]=0}function g(b){h(b,0)}function h(b,F){const J=r.newAttributes,$=r.enabledAttributes,rt=r.attributeDivisors;J[b]=1,$[b]===0&&(i.enableVertexAttribArray(b),$[b]=1),rt[b]!==F&&(i.vertexAttribDivisor(b,F),rt[b]=F)}function v(){const b=r.newAttributes,F=r.enabledAttributes;for(let J=0,$=F.length;J<$;J++)F[J]!==b[J]&&(i.disableVertexAttribArray(J),F[J]=0)}function E(b,F,J,$,rt,ot,st){st===!0?i.vertexAttribIPointer(b,F,J,rt,ot):i.vertexAttribPointer(b,F,J,$,rt,ot)}function x(b,F,J,$){M();const rt=$.attributes,ot=J.getAttributes(),st=F.defaultAttributeValues;for(const ft in ot){const Q=ot[ft];if(Q.location>=0){let Rt=rt[ft];if(Rt===void 0&&(ft==="instanceMatrix"&&b.instanceMatrix&&(Rt=b.instanceMatrix),ft==="instanceColor"&&b.instanceColor&&(Rt=b.instanceColor)),Rt!==void 0){const kt=Rt.normalized,$t=Rt.itemSize,vt=t.get(Rt);if(vt===void 0)continue;const Jt=vt.buffer,V=vt.type,_t=vt.bytesPerElement,Xt=V===i.INT||V===i.UNSIGNED_INT||Rt.gpuType===bc;if(Rt.isInterleavedBufferAttribute){const Lt=Rt.data,ne=Lt.stride,et=Rt.offset;if(Lt.isInstancedInterleavedBuffer){for(let f=0;f<Q.locationSize;f++)h(Q.location+f,Lt.meshPerAttribute);b.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Lt.meshPerAttribute*Lt.count)}else for(let f=0;f<Q.locationSize;f++)g(Q.location+f);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let f=0;f<Q.locationSize;f++)E(Q.location+f,$t/Q.locationSize,V,kt,ne*_t,(et+$t/Q.locationSize*f)*_t,Xt)}else{if(Rt.isInstancedBufferAttribute){for(let Lt=0;Lt<Q.locationSize;Lt++)h(Q.location+Lt,Rt.meshPerAttribute);b.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let Lt=0;Lt<Q.locationSize;Lt++)g(Q.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let Lt=0;Lt<Q.locationSize;Lt++)E(Q.location+Lt,$t/Q.locationSize,V,kt,$t*_t,$t/Q.locationSize*Lt*_t,Xt)}}else if(st!==void 0){const kt=st[ft];if(kt!==void 0)switch(kt.length){case 2:i.vertexAttrib2fv(Q.location,kt);break;case 3:i.vertexAttrib3fv(Q.location,kt);break;case 4:i.vertexAttrib4fv(Q.location,kt);break;default:i.vertexAttrib1fv(Q.location,kt)}}}}v()}function I(){U();for(const b in n){const F=n[b];for(const J in F){const $=F[J];for(const rt in $)d($[rt].object),delete $[rt];delete F[J]}delete n[b]}}function L(b){if(n[b.id]===void 0)return;const F=n[b.id];for(const J in F){const $=F[J];for(const rt in $)d($[rt].object),delete $[rt];delete F[J]}delete n[b.id]}function P(b){for(const F in n){const J=n[F];if(J[b.id]===void 0)continue;const $=J[b.id];for(const rt in $)d($[rt].object),delete $[rt];delete J[b.id]}}function U(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:A,dispose:I,releaseStatesOfGeometry:L,releaseStatesOfProgram:P,initAttributes:M,enableAttribute:g,disableUnusedAttributes:v}}function F_(i,t,e){let n;function s(c){n=c}function r(c,d){i.drawArrays(n,c,d),e.update(d,n,1)}function o(c,d,u){u!==0&&(i.drawArraysInstanced(n,c,d,u),e.update(d,n,u))}function a(c,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,u);let m=0;for(let _=0;_<u;_++)m+=d[_];e.update(m,n,1)}function l(c,d,u,p){if(u===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<c.length;_++)o(c[_],d[_],p[_]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,d,0,p,0,u);let _=0;for(let M=0;M<u;M++)_+=d[M]*p[M];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function O_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Qn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const U=P===Kr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Ci&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ei&&!U)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=_>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:_,maxTextureSize:M,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:x,vertexTextures:I,maxSamples:L}}function B_(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new cs,a=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){const m=u.length!==0||p||n!==0||s;return s=p,n=u.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=d(u,p,0)},this.setState=function(u,p,m){const _=u.clippingPlanes,M=u.clipIntersection,g=u.clipShadows,h=i.get(u);if(!s||_===null||_.length===0||r&&!g)r?d(null):c();else{const v=r?0:n,E=v*4;let x=h.clippingState||null;l.value=x,x=d(_,p,E,m);for(let I=0;I!==E;++I)x[I]=e[I];h.clippingState=x,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,p,m,_){const M=u!==null?u.length:0;let g=null;if(M!==0){if(g=l.value,_!==!0||g===null){const h=m+M*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<h)&&(g=new Float32Array(h));for(let E=0,x=m;E!==M;++E,x+=4)o.copy(u[E]).applyMatrix4(v,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,g}}function z_(i){let t=new WeakMap;function e(o,a){return a===Fl?o.mapping=ar:a===Ol&&(o.mapping=lr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Fl||a===Ol)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Qp(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Js=4,jh=[.125,.215,.35,.446,.526,.582],ds=20,sl=new Ed,Qh=new qt;let rl=null,ol=0,al=0,ll=!1;const hs=(1+Math.sqrt(5))/2,Ys=1/hs,tu=[new D(-hs,Ys,0),new D(hs,Ys,0),new D(-Ys,0,hs),new D(Ys,0,hs),new D(0,hs,-Ys),new D(0,hs,Ys),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],k_=new D;class eu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=k_}=r;rl=this._renderer.getRenderTarget(),ol=this._renderer.getActiveCubeFace(),al=this._renderer.getActiveMipmapLevel(),ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=su(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=iu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rl,ol,al),this._renderer.xr.enabled=ll,t.scissorTest=!1,ko(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ar||t.mapping===lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rl=this._renderer.getRenderTarget(),ol=this._renderer.getActiveCubeFace(),al=this._renderer.getActiveMipmapLevel(),ll=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Kr,format:Qn,colorSpace:cr,depthBuffer:!1},s=nu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nu(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=H_(r)),this._blurMaterial=G_(r,t,e)}return s}_compileMaterial(t){const e=new Nt(this._lodPlanes[0],t);this._renderer.compile(e,sl)}_sceneToCubeUV(t,e,n,s,r){const l=new Nn(90,1,e,n),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,p=u.autoClear,m=u.toneMapping;u.getClearColor(Qh),u.toneMapping=Yi,u.autoClear=!1;const _=new De({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),M=new Nt(new bs,_);let g=!1;const h=t.background;h?h.isColor&&(_.color.copy(h),t.background=null,g=!0):(_.color.copy(Qh),g=!0);for(let v=0;v<6;v++){const E=v%3;E===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[v],r.y,r.z)):E===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[v]));const x=this._cubeSize;ko(s,E*x,v>2?x:0,x,x),u.setRenderTarget(s),g&&u.render(M,l),u.render(t,l)}M.geometry.dispose(),M.material.dispose(),u.toneMapping=m,u.autoClear=p,t.background=h}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ar||t.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=su()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=iu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;ko(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,sl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=tu[(s-r-1)%tu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new Nt(this._lodPlanes[s],c),p=c.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ds-1),M=r/_,g=isFinite(r)?1+Math.floor(d*M):ds;g>ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ds}`);const h=[];let v=0;for(let P=0;P<ds;++P){const U=P/M,A=Math.exp(-U*U/2);h.push(A),P===0?v+=A:P<g&&(v+=2*A)}for(let P=0;P<h.length;P++)h[P]=h[P]/v;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=h,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);const{_lodMax:E}=this;p.dTheta.value=_,p.mipInt.value=E-n;const x=this._sizeLods[s],I=3*x*(s>E-Js?s-E+Js:0),L=4*(this._cubeSize-x);ko(e,I,L,3*x,2*x),l.setRenderTarget(e),l.render(u,sl)}}function H_(i){const t=[],e=[],n=[];let s=i;const r=i-Js+1+jh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Js?l=jh[o-i+Js-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),d=-c,u=1+c,p=[d,d,u,d,u,u,d,d,u,u,d,u],m=6,_=6,M=3,g=2,h=1,v=new Float32Array(M*_*m),E=new Float32Array(g*_*m),x=new Float32Array(h*_*m);for(let L=0;L<m;L++){const P=L%3*2/3-1,U=L>2?0:-1,A=[P,U,0,P+2/3,U,0,P+2/3,U+1,0,P,U,0,P+2/3,U+1,0,P,U+1,0];v.set(A,M*_*L),E.set(p,g*_*L);const b=[L,L,L,L,L,L];x.set(b,h*_*L)}const I=new $e;I.setAttribute("position",new Cn(v,M)),I.setAttribute("uv",new Cn(E,g)),I.setAttribute("faceIndex",new Cn(x,h)),t.push(I),s>Js&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nu(i,t,e){const n=new ys(i,t,e);return n.texture.mapping=da,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ko(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function G_(i,t,e){const n=new Float32Array(ds),s=new D(0,1,0);return new Zi({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Gc(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function iu(){return new Zi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Gc(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function su(){return new Zi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Gc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Gc(){return`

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
	`}function V_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Fl||l===Ol,d=l===ar||l===lr;if(c||d){let u=t.get(a);const p=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return e===null&&(e=new eu(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const m=a.image;return c&&m&&m.height>0||d&&m&&s(m)?(e===null&&(e=new eu(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function W_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ko("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function X_(i,t,e,n){const s={},r=new WeakMap;function o(u){const p=u.target;p.index!==null&&t.remove(p.index);for(const _ in p.attributes)t.remove(p.attributes[_]);p.removeEventListener("dispose",o),delete s[p.id];const m=r.get(p);m&&(t.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function a(u,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(u){const p=u.attributes;for(const m in p)t.update(p[m],i.ARRAY_BUFFER)}function c(u){const p=[],m=u.index,_=u.attributes.position;let M=0;if(m!==null){const v=m.array;M=m.version;for(let E=0,x=v.length;E<x;E+=3){const I=v[E+0],L=v[E+1],P=v[E+2];p.push(I,L,L,P,P,I)}}else if(_!==void 0){const v=_.array;M=_.version;for(let E=0,x=v.length/3-1;E<x;E+=3){const I=E+0,L=E+1,P=E+2;p.push(I,L,L,P,P,I)}}else return;const g=new(ed(p)?rd:sd)(p,1);g.version=M;const h=r.get(u);h&&t.remove(h),r.set(u,g)}function d(u){const p=r.get(u);if(p){const m=u.index;m!==null&&p.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:d}}function Y_(i,t,e){let n;function s(p){n=p}let r,o;function a(p){r=p.type,o=p.bytesPerElement}function l(p,m){i.drawElements(n,m,r,p*o),e.update(m,n,1)}function c(p,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,p*o,_),e.update(m,n,_))}function d(p,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,p,0,_);let g=0;for(let h=0;h<_;h++)g+=m[h];e.update(g,n,1)}function u(p,m,_,M){if(_===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let h=0;h<p.length;h++)c(p[h]/o,m[h],M[h]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,p,0,M,0,_);let h=0;for(let v=0;v<_;v++)h+=m[v]*M[v];e.update(h,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function q_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Z_(i,t,e){const n=new WeakMap,s=new Be;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0;let p=n.get(a);if(p===void 0||p.count!==u){let b=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var m=b;p!==void 0&&p.texture.dispose();const _=a.morphAttributes.position!==void 0,M=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let x=0;_===!0&&(x=1),M===!0&&(x=2),g===!0&&(x=3);let I=a.attributes.position.count*x,L=1;I>t.maxTextureSize&&(L=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const P=new Float32Array(I*L*4*u),U=new nd(P,I,L,u);U.type=Ei,U.needsUpdate=!0;const A=x*4;for(let F=0;F<u;F++){const J=h[F],$=v[F],rt=E[F],ot=I*L*4*F;for(let st=0;st<J.count;st++){const ft=st*A;_===!0&&(s.fromBufferAttribute(J,st),P[ot+ft+0]=s.x,P[ot+ft+1]=s.y,P[ot+ft+2]=s.z,P[ot+ft+3]=0),M===!0&&(s.fromBufferAttribute($,st),P[ot+ft+4]=s.x,P[ot+ft+5]=s.y,P[ot+ft+6]=s.z,P[ot+ft+7]=0),g===!0&&(s.fromBufferAttribute(rt,st),P[ot+ft+8]=s.x,P[ot+ft+9]=s.y,P[ot+ft+10]=s.z,P[ot+ft+11]=rt.itemSize===4?s.w:1)}}p={count:u,texture:U,size:new Ot(I,L)},n.set(a,p),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let _=0;for(let g=0;g<c.length;g++)_+=c[g];const M=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",M),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function $_(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,d=l.geometry,u=t.get(l,d);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Td=new _n,ru=new dd(1,1),Ad=new nd,Rd=new Fp,Cd=new ld,ou=[],au=[],lu=new Float32Array(16),cu=new Float32Array(9),hu=new Float32Array(4);function mr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=ou[s];if(r===void 0&&(r=new Float32Array(s),ou[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ma(i,t){let e=au[t];e===void 0&&(e=new Int32Array(t),au[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function K_(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function J_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function j_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function Q_(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function tv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;hu.set(n),i.uniformMatrix2fv(this.addr,!1,hu),tn(e,n)}}function ev(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;cu.set(n),i.uniformMatrix3fv(this.addr,!1,cu),tn(e,n)}}function nv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;lu.set(n),i.uniformMatrix4fv(this.addr,!1,lu),tn(e,n)}}function iv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function sv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function rv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function ov(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function av(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function lv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function cv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function hv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function uv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ru.compareFunction=td,r=ru):r=Td,e.setTexture2D(t||r,s)}function dv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rd,s)}function fv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Cd,s)}function pv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ad,s)}function mv(i){switch(i){case 5126:return K_;case 35664:return J_;case 35665:return j_;case 35666:return Q_;case 35674:return tv;case 35675:return ev;case 35676:return nv;case 5124:case 35670:return iv;case 35667:case 35671:return sv;case 35668:case 35672:return rv;case 35669:case 35673:return ov;case 5125:return av;case 36294:return lv;case 36295:return cv;case 36296:return hv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return dv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return pv}}function gv(i,t){i.uniform1fv(this.addr,t)}function _v(i,t){const e=mr(t,this.size,2);i.uniform2fv(this.addr,e)}function vv(i,t){const e=mr(t,this.size,3);i.uniform3fv(this.addr,e)}function xv(i,t){const e=mr(t,this.size,4);i.uniform4fv(this.addr,e)}function Mv(i,t){const e=mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function yv(i,t){const e=mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Sv(i,t){const e=mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function bv(i,t){i.uniform1iv(this.addr,t)}function Ev(i,t){i.uniform2iv(this.addr,t)}function wv(i,t){i.uniform3iv(this.addr,t)}function Tv(i,t){i.uniform4iv(this.addr,t)}function Av(i,t){i.uniform1uiv(this.addr,t)}function Rv(i,t){i.uniform2uiv(this.addr,t)}function Cv(i,t){i.uniform3uiv(this.addr,t)}function Pv(i,t){i.uniform4uiv(this.addr,t)}function Lv(i,t,e){const n=this.cache,s=t.length,r=ma(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Td,r[o])}function Dv(i,t,e){const n=this.cache,s=t.length,r=ma(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Rd,r[o])}function Iv(i,t,e){const n=this.cache,s=t.length,r=ma(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Cd,r[o])}function Uv(i,t,e){const n=this.cache,s=t.length,r=ma(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ad,r[o])}function Nv(i){switch(i){case 5126:return gv;case 35664:return _v;case 35665:return vv;case 35666:return xv;case 35674:return Mv;case 35675:return yv;case 35676:return Sv;case 5124:case 35670:return bv;case 35667:case 35671:return Ev;case 35668:case 35672:return wv;case 35669:case 35673:return Tv;case 5125:return Av;case 36294:return Rv;case 36295:return Cv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Lv;case 35679:case 36299:case 36307:return Dv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Uv}}class Fv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=mv(e.type)}}class Ov{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nv(e.type)}}class Bv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const cl=/(\w+)(\])?(\[|\.)?/g;function uu(i,t){i.seq.push(t),i.map[t.id]=t}function zv(i,t,e){const n=i.name,s=n.length;for(cl.lastIndex=0;;){const r=cl.exec(n),o=cl.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){uu(e,c===void 0?new Fv(a,i,t):new Ov(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Bv(a),uu(e,u)),e=u}}}class Jo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);zv(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function du(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const kv=37297;let Hv=0;function Gv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const fu=new ue;function Vv(i){Ce._getMatrix(fu,Ce.workingColorSpace,i);const t=`mat3( ${fu.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(i)){case ea:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function pu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Gv(i.getShaderSource(t),o)}else return s}function Wv(i,t){const e=Vv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Xv(i,t){let e;switch(t){case Zf:e="Linear";break;case $f:e="Reinhard";break;case Kf:e="Cineon";break;case Hu:e="ACESFilmic";break;case jf:e="AgX";break;case Qf:e="Neutral";break;case Jf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ho=new D;function Yv(){Ce.getLuminanceCoefficients(Ho);const i=Ho.x.toFixed(4),t=Ho.y.toFixed(4),e=Ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function Zv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $v(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Dr(i){return i!==""}function mu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Kv=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(i){return i.replace(Kv,jv)}const Jv=new Map;function jv(i,t){let e=fe[t];if(e===void 0){const n=Jv.get(t);if(n!==void 0)e=fe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return _c(e)}const Qv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _u(i){return i.replace(Qv,t1)}function t1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function e1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Bu?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===zu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===yi&&(t="SHADOWMAP_TYPE_VSM"),t}function n1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ar:case lr:t="ENVMAP_TYPE_CUBE";break;case da:t="ENVMAP_TYPE_CUBE_UV";break}return t}function i1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case lr:t="ENVMAP_MODE_REFRACTION";break}return t}function s1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ku:t="ENVMAP_BLENDING_MULTIPLY";break;case Yf:t="ENVMAP_BLENDING_MIX";break;case qf:t="ENVMAP_BLENDING_ADD";break}return t}function r1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function o1(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=e1(e),c=n1(e),d=i1(e),u=s1(e),p=r1(e),m=qv(e),_=Zv(r),M=s.createProgram();let g,h,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Dr).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Dr).join(`
`),h.length>0&&(h+=`
`)):(g=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),h=[vu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?fe.tonemapping_pars_fragment:"",e.toneMapping!==Yi?Xv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,Wv("linearToOutputTexel",e.outputColorSpace),Yv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),o=_c(o),o=mu(o,e),o=gu(o,e),a=_c(a),a=mu(a,e),a=gu(a,e),o=_u(o),a=_u(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",e.glslVersion===dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const E=v+g+o,x=v+h+a,I=du(s,s.VERTEX_SHADER,E),L=du(s,s.FRAGMENT_SHADER,x);s.attachShader(M,I),s.attachShader(M,L),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function P(F){if(i.debug.checkShaderErrors){const J=s.getProgramInfoLog(M).trim(),$=s.getShaderInfoLog(I).trim(),rt=s.getShaderInfoLog(L).trim();let ot=!0,st=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(ot=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,I,L);else{const ft=pu(s,I,"vertex"),Q=pu(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+J+`
`+ft+`
`+Q)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):($===""||rt==="")&&(st=!1);st&&(F.diagnostics={runnable:ot,programLog:J,vertexShader:{log:$,prefix:g},fragmentShader:{log:rt,prefix:h}})}s.deleteShader(I),s.deleteShader(L),U=new Jo(s,M),A=$v(s,M)}let U;this.getUniforms=function(){return U===void 0&&P(this),U};let A;this.getAttributes=function(){return A===void 0&&P(this),A};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(M,kv)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Hv++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=I,this.fragmentShader=L,this}let a1=0;class l1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new c1(t),e.set(t,n)),n}}class c1{constructor(t){this.id=a1++,this.code=t,this.usedTimes=0}}function h1(i,t,e,n,s,r,o){const a=new Lc,l=new l1,c=new Set,d=[],u=s.logarithmicDepthBuffer,p=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(A){return c.add(A),A===0?"uv":`uv${A}`}function g(A,b,F,J,$){const rt=J.fog,ot=$.geometry,st=A.isMeshStandardMaterial?J.environment:null,ft=(A.isMeshStandardMaterial?e:t).get(A.envMap||st),Q=ft&&ft.mapping===da?ft.image.height:null,Rt=_[A.type];A.precision!==null&&(m=s.getMaxPrecision(A.precision),m!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",m,"instead."));const kt=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,$t=kt!==void 0?kt.length:0;let vt=0;ot.morphAttributes.position!==void 0&&(vt=1),ot.morphAttributes.normal!==void 0&&(vt=2),ot.morphAttributes.color!==void 0&&(vt=3);let Jt,V,_t,Xt;if(Rt){const we=ai[Rt];Jt=we.vertexShader,V=we.fragmentShader}else Jt=A.vertexShader,V=A.fragmentShader,l.update(A),_t=l.getVertexShaderID(A),Xt=l.getFragmentShaderID(A);const Lt=i.getRenderTarget(),ne=i.state.buffers.depth.getReversed(),et=$.isInstancedMesh===!0,f=$.isBatchedMesh===!0,O=!!A.map,N=!!A.matcap,K=!!ft,R=!!A.aoMap,Mt=!!A.lightMap,gt=!!A.bumpMap,Kt=!!A.normalMap,Tt=!!A.displacementMap,Yt=!!A.emissiveMap,Vt=!!A.metalnessMap,C=!!A.roughnessMap,y=A.anisotropy>0,Y=A.clearcoat>0,at=A.dispersion>0,pt=A.iridescence>0,it=A.sheen>0,Zt=A.transmission>0,Et=y&&!!A.anisotropyMap,wt=Y&&!!A.clearcoatMap,ae=Y&&!!A.clearcoatNormalMap,xt=Y&&!!A.clearcoatRoughnessMap,It=pt&&!!A.iridescenceMap,te=pt&&!!A.iridescenceThicknessMap,ee=it&&!!A.sheenColorMap,zt=it&&!!A.sheenRoughnessMap,ge=!!A.specularMap,re=!!A.specularColorMap,ve=!!A.specularIntensityMap,z=Zt&&!!A.transmissionMap,At=Zt&&!!A.thicknessMap,tt=!!A.gradientMap,lt=!!A.alphaMap,Ft=A.alphaTest>0,Pt=!!A.alphaHash,ce=!!A.extensions;let Ve=Yi;A.toneMapped&&(Lt===null||Lt.isXRRenderTarget===!0)&&(Ve=i.toneMapping);const qe={shaderID:Rt,shaderType:A.type,shaderName:A.name,vertexShader:Jt,fragmentShader:V,defines:A.defines,customVertexShaderID:_t,customFragmentShaderID:Xt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:m,batching:f,batchingColor:f&&$._colorsTexture!==null,instancing:et,instancingColor:et&&$.instanceColor!==null,instancingMorph:et&&$.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:Lt===null?i.outputColorSpace:Lt.isXRRenderTarget===!0?Lt.texture.colorSpace:cr,alphaToCoverage:!!A.alphaToCoverage,map:O,matcap:N,envMap:K,envMapMode:K&&ft.mapping,envMapCubeUVHeight:Q,aoMap:R,lightMap:Mt,bumpMap:gt,normalMap:Kt,displacementMap:p&&Tt,emissiveMap:Yt,normalMapObjectSpace:Kt&&A.normalMapType===ip,normalMapTangentSpace:Kt&&A.normalMapType===Qu,metalnessMap:Vt,roughnessMap:C,anisotropy:y,anisotropyMap:Et,clearcoat:Y,clearcoatMap:wt,clearcoatNormalMap:ae,clearcoatRoughnessMap:xt,dispersion:at,iridescence:pt,iridescenceMap:It,iridescenceThicknessMap:te,sheen:it,sheenColorMap:ee,sheenRoughnessMap:zt,specularMap:ge,specularColorMap:re,specularIntensityMap:ve,transmission:Zt,transmissionMap:z,thicknessMap:At,gradientMap:tt,opaque:A.transparent===!1&&A.blending===er&&A.alphaToCoverage===!1,alphaMap:lt,alphaTest:Ft,alphaHash:Pt,combine:A.combine,mapUv:O&&M(A.map.channel),aoMapUv:R&&M(A.aoMap.channel),lightMapUv:Mt&&M(A.lightMap.channel),bumpMapUv:gt&&M(A.bumpMap.channel),normalMapUv:Kt&&M(A.normalMap.channel),displacementMapUv:Tt&&M(A.displacementMap.channel),emissiveMapUv:Yt&&M(A.emissiveMap.channel),metalnessMapUv:Vt&&M(A.metalnessMap.channel),roughnessMapUv:C&&M(A.roughnessMap.channel),anisotropyMapUv:Et&&M(A.anisotropyMap.channel),clearcoatMapUv:wt&&M(A.clearcoatMap.channel),clearcoatNormalMapUv:ae&&M(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&M(A.clearcoatRoughnessMap.channel),iridescenceMapUv:It&&M(A.iridescenceMap.channel),iridescenceThicknessMapUv:te&&M(A.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&M(A.sheenColorMap.channel),sheenRoughnessMapUv:zt&&M(A.sheenRoughnessMap.channel),specularMapUv:ge&&M(A.specularMap.channel),specularColorMapUv:re&&M(A.specularColorMap.channel),specularIntensityMapUv:ve&&M(A.specularIntensityMap.channel),transmissionMapUv:z&&M(A.transmissionMap.channel),thicknessMapUv:At&&M(A.thicknessMap.channel),alphaMapUv:lt&&M(A.alphaMap.channel),vertexTangents:!!ot.attributes.tangent&&(Kt||y),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!ot.attributes.uv&&(O||lt),fog:!!rt,useFog:A.fog===!0,fogExp2:!!rt&&rt.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:ne,skinning:$.isSkinnedMesh===!0,morphTargets:ot.morphAttributes.position!==void 0,morphNormals:ot.morphAttributes.normal!==void 0,morphColors:ot.morphAttributes.color!==void 0,morphTargetsCount:$t,morphTextureStride:vt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ve,decodeVideoTexture:O&&A.map.isVideoTexture===!0&&Ce.getTransfer(A.map.colorSpace)===Fe,decodeVideoTextureEmissive:Yt&&A.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(A.emissiveMap.colorSpace)===Fe,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===wn,flipSided:A.side===Rn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:ce&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&A.extensions.multiDraw===!0||f)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return qe.vertexUv1s=c.has(1),qe.vertexUv2s=c.has(2),qe.vertexUv3s=c.has(3),c.clear(),qe}function h(A){const b=[];if(A.shaderID?b.push(A.shaderID):(b.push(A.customVertexShaderID),b.push(A.customFragmentShaderID)),A.defines!==void 0)for(const F in A.defines)b.push(F),b.push(A.defines[F]);return A.isRawShaderMaterial===!1&&(v(b,A),E(b,A),b.push(i.outputColorSpace)),b.push(A.customProgramCacheKey),b.join()}function v(A,b){A.push(b.precision),A.push(b.outputColorSpace),A.push(b.envMapMode),A.push(b.envMapCubeUVHeight),A.push(b.mapUv),A.push(b.alphaMapUv),A.push(b.lightMapUv),A.push(b.aoMapUv),A.push(b.bumpMapUv),A.push(b.normalMapUv),A.push(b.displacementMapUv),A.push(b.emissiveMapUv),A.push(b.metalnessMapUv),A.push(b.roughnessMapUv),A.push(b.anisotropyMapUv),A.push(b.clearcoatMapUv),A.push(b.clearcoatNormalMapUv),A.push(b.clearcoatRoughnessMapUv),A.push(b.iridescenceMapUv),A.push(b.iridescenceThicknessMapUv),A.push(b.sheenColorMapUv),A.push(b.sheenRoughnessMapUv),A.push(b.specularMapUv),A.push(b.specularColorMapUv),A.push(b.specularIntensityMapUv),A.push(b.transmissionMapUv),A.push(b.thicknessMapUv),A.push(b.combine),A.push(b.fogExp2),A.push(b.sizeAttenuation),A.push(b.morphTargetsCount),A.push(b.morphAttributeCount),A.push(b.numDirLights),A.push(b.numPointLights),A.push(b.numSpotLights),A.push(b.numSpotLightMaps),A.push(b.numHemiLights),A.push(b.numRectAreaLights),A.push(b.numDirLightShadows),A.push(b.numPointLightShadows),A.push(b.numSpotLightShadows),A.push(b.numSpotLightShadowsWithMaps),A.push(b.numLightProbes),A.push(b.shadowMapType),A.push(b.toneMapping),A.push(b.numClippingPlanes),A.push(b.numClipIntersection),A.push(b.depthPacking)}function E(A,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),A.push(a.mask)}function x(A){const b=_[A.type];let F;if(b){const J=ai[b];F=$p.clone(J.uniforms)}else F=A.uniforms;return F}function I(A,b){let F;for(let J=0,$=d.length;J<$;J++){const rt=d[J];if(rt.cacheKey===b){F=rt,++F.usedTimes;break}}return F===void 0&&(F=new o1(i,b,A,r),d.push(F)),F}function L(A){if(--A.usedTimes===0){const b=d.indexOf(A);d[b]=d[d.length-1],d.pop(),A.destroy()}}function P(A){l.remove(A)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:h,getUniforms:x,acquireProgram:I,releaseProgram:L,releaseShaderCache:P,programs:d,dispose:U}}function u1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function d1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function xu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Mu(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,p,m,_,M,g){let h=i[t];return h===void 0?(h={id:u.id,object:u,geometry:p,material:m,groupOrder:_,renderOrder:u.renderOrder,z:M,group:g},i[t]=h):(h.id=u.id,h.object=u,h.geometry=p,h.material=m,h.groupOrder=_,h.renderOrder=u.renderOrder,h.z=M,h.group=g),t++,h}function a(u,p,m,_,M,g){const h=o(u,p,m,_,M,g);m.transmission>0?n.push(h):m.transparent===!0?s.push(h):e.push(h)}function l(u,p,m,_,M,g){const h=o(u,p,m,_,M,g);m.transmission>0?n.unshift(h):m.transparent===!0?s.unshift(h):e.unshift(h)}function c(u,p){e.length>1&&e.sort(u||d1),n.length>1&&n.sort(p||xu),s.length>1&&s.sort(p||xu)}function d(){for(let u=t,p=i.length;u<p;u++){const m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:d,sort:c}}function f1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Mu,i.set(n,[o])):s>=r.length?(o=new Mu,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function p1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new qt};break;case"SpotLight":e={position:new D,direction:new D,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function m1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let g1=0;function _1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function v1(i){const t=new p1,e=m1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,r=new ze,o=new ze;function a(c){let d=0,u=0,p=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let m=0,_=0,M=0,g=0,h=0,v=0,E=0,x=0,I=0,L=0,P=0;c.sort(_1);for(let A=0,b=c.length;A<b;A++){const F=c[A],J=F.color,$=F.intensity,rt=F.distance,ot=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)d+=J.r*$,u+=J.g*$,p+=J.b*$;else if(F.isLightProbe){for(let st=0;st<9;st++)n.probe[st].addScaledVector(F.sh.coefficients[st],$);P++}else if(F.isDirectionalLight){const st=t.get(F);if(st.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const ft=F.shadow,Q=e.get(F);Q.shadowIntensity=ft.intensity,Q.shadowBias=ft.bias,Q.shadowNormalBias=ft.normalBias,Q.shadowRadius=ft.radius,Q.shadowMapSize=ft.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=ot,n.directionalShadowMatrix[m]=F.shadow.matrix,v++}n.directional[m]=st,m++}else if(F.isSpotLight){const st=t.get(F);st.position.setFromMatrixPosition(F.matrixWorld),st.color.copy(J).multiplyScalar($),st.distance=rt,st.coneCos=Math.cos(F.angle),st.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),st.decay=F.decay,n.spot[M]=st;const ft=F.shadow;if(F.map&&(n.spotLightMap[I]=F.map,I++,ft.updateMatrices(F),F.castShadow&&L++),n.spotLightMatrix[M]=ft.matrix,F.castShadow){const Q=e.get(F);Q.shadowIntensity=ft.intensity,Q.shadowBias=ft.bias,Q.shadowNormalBias=ft.normalBias,Q.shadowRadius=ft.radius,Q.shadowMapSize=ft.mapSize,n.spotShadow[M]=Q,n.spotShadowMap[M]=ot,x++}M++}else if(F.isRectAreaLight){const st=t.get(F);st.color.copy(J).multiplyScalar($),st.halfWidth.set(F.width*.5,0,0),st.halfHeight.set(0,F.height*.5,0),n.rectArea[g]=st,g++}else if(F.isPointLight){const st=t.get(F);if(st.color.copy(F.color).multiplyScalar(F.intensity),st.distance=F.distance,st.decay=F.decay,F.castShadow){const ft=F.shadow,Q=e.get(F);Q.shadowIntensity=ft.intensity,Q.shadowBias=ft.bias,Q.shadowNormalBias=ft.normalBias,Q.shadowRadius=ft.radius,Q.shadowMapSize=ft.mapSize,Q.shadowCameraNear=ft.camera.near,Q.shadowCameraFar=ft.camera.far,n.pointShadow[_]=Q,n.pointShadowMap[_]=ot,n.pointShadowMatrix[_]=F.shadow.matrix,E++}n.point[_]=st,_++}else if(F.isHemisphereLight){const st=t.get(F);st.skyColor.copy(F.color).multiplyScalar($),st.groundColor.copy(F.groundColor).multiplyScalar($),n.hemi[h]=st,h++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=p;const U=n.hash;(U.directionalLength!==m||U.pointLength!==_||U.spotLength!==M||U.rectAreaLength!==g||U.hemiLength!==h||U.numDirectionalShadows!==v||U.numPointShadows!==E||U.numSpotShadows!==x||U.numSpotMaps!==I||U.numLightProbes!==P)&&(n.directional.length=m,n.spot.length=M,n.rectArea.length=g,n.point.length=_,n.hemi.length=h,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=x+I-L,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=P,U.directionalLength=m,U.pointLength=_,U.spotLength=M,U.rectAreaLength=g,U.hemiLength=h,U.numDirectionalShadows=v,U.numPointShadows=E,U.numSpotShadows=x,U.numSpotMaps=I,U.numLightProbes=P,n.version=g1++)}function l(c,d){let u=0,p=0,m=0,_=0,M=0;const g=d.matrixWorldInverse;for(let h=0,v=c.length;h<v;h++){const E=c[h];if(E.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),u++}else if(E.isSpotLight){const x=n.spot[m];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(g),m++}else if(E.isRectAreaLight){const x=n.rectArea[_];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(E.width*.5,0,0),x.halfHeight.set(0,E.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),_++}else if(E.isPointLight){const x=n.point[p];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(g),p++}else if(E.isHemisphereLight){const x=n.hemi[M];x.direction.setFromMatrixPosition(E.matrixWorld),x.direction.transformDirection(g),M++}}}return{setup:a,setupView:l,state:n}}function yu(i){const t=new v1(i),e=[],n=[];function s(d){c.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function x1(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new yu(i),t.set(s,[a])):r>=o.length?(a=new yu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const M1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y1=`uniform sampler2D shadow_pass;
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
}`;function S1(i,t,e){let n=new Uc;const s=new Ot,r=new Ot,o=new Be,a=new z0({depthPacking:np}),l=new k0,c={},d=e.maxTextureSize,u={[qi]:Rn,[Rn]:qi,[wn]:wn},p=new Zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:M1,fragmentShader:y1}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const _=new $e;_.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new Nt(_,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bu;let h=this.type;this.render=function(L,P,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;const A=i.getRenderTarget(),b=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),J=i.state;J.setBlending(Xi),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const $=h!==yi&&this.type===yi,rt=h===yi&&this.type!==yi;for(let ot=0,st=L.length;ot<st;ot++){const ft=L[ot],Q=ft.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",ft,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);const Rt=Q.getFrameExtents();if(s.multiply(Rt),r.copy(Q.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Rt.x),s.x=r.x*Rt.x,Q.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Rt.y),s.y=r.y*Rt.y,Q.mapSize.y=r.y)),Q.map===null||$===!0||rt===!0){const $t=this.type!==yi?{minFilter:ei,magFilter:ei}:{};Q.map!==null&&Q.map.dispose(),Q.map=new ys(s.x,s.y,$t),Q.map.texture.name=ft.name+".shadowMap",Q.camera.updateProjectionMatrix()}i.setRenderTarget(Q.map),i.clear();const kt=Q.getViewportCount();for(let $t=0;$t<kt;$t++){const vt=Q.getViewport($t);o.set(r.x*vt.x,r.y*vt.y,r.x*vt.z,r.y*vt.w),J.viewport(o),Q.updateMatrices(ft,$t),n=Q.getFrustum(),x(P,U,Q.camera,ft,this.type)}Q.isPointLightShadow!==!0&&this.type===yi&&v(Q,U),Q.needsUpdate=!1}h=this.type,g.needsUpdate=!1,i.setRenderTarget(A,b,F)};function v(L,P){const U=t.update(M);p.defines.VSM_SAMPLES!==L.blurSamples&&(p.defines.VSM_SAMPLES=L.blurSamples,m.defines.VSM_SAMPLES=L.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new ys(s.x,s.y)),p.uniforms.shadow_pass.value=L.map.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(P,null,U,p,M,null),m.uniforms.shadow_pass.value=L.mapPass.texture,m.uniforms.resolution.value=L.mapSize,m.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(P,null,U,m,M,null)}function E(L,P,U,A){let b=null;const F=U.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(F!==void 0)b=F;else if(b=U.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const J=b.uuid,$=P.uuid;let rt=c[J];rt===void 0&&(rt={},c[J]=rt);let ot=rt[$];ot===void 0&&(ot=b.clone(),rt[$]=ot,P.addEventListener("dispose",I)),b=ot}if(b.visible=P.visible,b.wireframe=P.wireframe,A===yi?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:u[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const J=i.properties.get(b);J.light=U}return b}function x(L,P,U,A,b){if(L.visible===!1)return;if(L.layers.test(P.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&b===yi)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,L.matrixWorld);const $=t.update(L),rt=L.material;if(Array.isArray(rt)){const ot=$.groups;for(let st=0,ft=ot.length;st<ft;st++){const Q=ot[st],Rt=rt[Q.materialIndex];if(Rt&&Rt.visible){const kt=E(L,Rt,A,b);L.onBeforeShadow(i,L,P,U,$,kt,Q),i.renderBufferDirect(U,null,$,kt,L,Q),L.onAfterShadow(i,L,P,U,$,kt,Q)}}}else if(rt.visible){const ot=E(L,rt,A,b);L.onBeforeShadow(i,L,P,U,$,ot,null),i.renderBufferDirect(U,null,$,ot,L,null),L.onAfterShadow(i,L,P,U,$,ot,null)}}const J=L.children;for(let $=0,rt=J.length;$<rt;$++)x(J[$],P,U,A,b)}function I(L){L.target.removeEventListener("dispose",I);for(const U in c){const A=c[U],b=L.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}const b1={[Cl]:Pl,[Ll]:Ul,[Dl]:Nl,[or]:Il,[Pl]:Cl,[Ul]:Ll,[Nl]:Dl,[Il]:or};function E1(i,t){function e(){let z=!1;const At=new Be;let tt=null;const lt=new Be(0,0,0,0);return{setMask:function(Ft){tt!==Ft&&!z&&(i.colorMask(Ft,Ft,Ft,Ft),tt=Ft)},setLocked:function(Ft){z=Ft},setClear:function(Ft,Pt,ce,Ve,qe){qe===!0&&(Ft*=Ve,Pt*=Ve,ce*=Ve),At.set(Ft,Pt,ce,Ve),lt.equals(At)===!1&&(i.clearColor(Ft,Pt,ce,Ve),lt.copy(At))},reset:function(){z=!1,tt=null,lt.set(-1,0,0,0)}}}function n(){let z=!1,At=!1,tt=null,lt=null,Ft=null;return{setReversed:function(Pt){if(At!==Pt){const ce=t.get("EXT_clip_control");Pt?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),At=Pt;const Ve=Ft;Ft=null,this.setClear(Ve)}},getReversed:function(){return At},setTest:function(Pt){Pt?Lt(i.DEPTH_TEST):ne(i.DEPTH_TEST)},setMask:function(Pt){tt!==Pt&&!z&&(i.depthMask(Pt),tt=Pt)},setFunc:function(Pt){if(At&&(Pt=b1[Pt]),lt!==Pt){switch(Pt){case Cl:i.depthFunc(i.NEVER);break;case Pl:i.depthFunc(i.ALWAYS);break;case Ll:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case Dl:i.depthFunc(i.EQUAL);break;case Il:i.depthFunc(i.GEQUAL);break;case Ul:i.depthFunc(i.GREATER);break;case Nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=Pt}},setLocked:function(Pt){z=Pt},setClear:function(Pt){Ft!==Pt&&(At&&(Pt=1-Pt),i.clearDepth(Pt),Ft=Pt)},reset:function(){z=!1,tt=null,lt=null,Ft=null,At=!1}}}function s(){let z=!1,At=null,tt=null,lt=null,Ft=null,Pt=null,ce=null,Ve=null,qe=null;return{setTest:function(we){z||(we?Lt(i.STENCIL_TEST):ne(i.STENCIL_TEST))},setMask:function(we){At!==we&&!z&&(i.stencilMask(we),At=we)},setFunc:function(we,cn,Pn){(tt!==we||lt!==cn||Ft!==Pn)&&(i.stencilFunc(we,cn,Pn),tt=we,lt=cn,Ft=Pn)},setOp:function(we,cn,Pn){(Pt!==we||ce!==cn||Ve!==Pn)&&(i.stencilOp(we,cn,Pn),Pt=we,ce=cn,Ve=Pn)},setLocked:function(we){z=we},setClear:function(we){qe!==we&&(i.clearStencil(we),qe=we)},reset:function(){z=!1,At=null,tt=null,lt=null,Ft=null,Pt=null,ce=null,Ve=null,qe=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let d={},u={},p=new WeakMap,m=[],_=null,M=!1,g=null,h=null,v=null,E=null,x=null,I=null,L=null,P=new qt(0,0,0),U=0,A=!1,b=null,F=null,J=null,$=null,rt=null;const ot=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let st=!1,ft=0;const Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(Q)[1]),st=ft>=1):Q.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),st=ft>=2);let Rt=null,kt={};const $t=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),Jt=new Be().fromArray($t),V=new Be().fromArray(vt);function _t(z,At,tt,lt){const Ft=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(z,Pt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ce=0;ce<tt;ce++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(At+ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return Pt}const Xt={};Xt[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),Xt[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xt[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Xt[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Lt(i.DEPTH_TEST),o.setFunc(or),gt(!1),Kt(lh),Lt(i.CULL_FACE),R(Xi);function Lt(z){d[z]!==!0&&(i.enable(z),d[z]=!0)}function ne(z){d[z]!==!1&&(i.disable(z),d[z]=!1)}function et(z,At){return u[z]!==At?(i.bindFramebuffer(z,At),u[z]=At,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=At),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=At),!0):!1}function f(z,At){let tt=m,lt=!1;if(z){tt=p.get(At),tt===void 0&&(tt=[],p.set(At,tt));const Ft=z.textures;if(tt.length!==Ft.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,ce=Ft.length;Pt<ce;Pt++)tt[Pt]=i.COLOR_ATTACHMENT0+Pt;tt.length=Ft.length,lt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,lt=!0);lt&&i.drawBuffers(tt)}function O(z){return _!==z?(i.useProgram(z),_=z,!0):!1}const N={[us]:i.FUNC_ADD,[Cf]:i.FUNC_SUBTRACT,[Pf]:i.FUNC_REVERSE_SUBTRACT};N[Lf]=i.MIN,N[Df]=i.MAX;const K={[If]:i.ZERO,[Uf]:i.ONE,[Nf]:i.SRC_COLOR,[Al]:i.SRC_ALPHA,[Hf]:i.SRC_ALPHA_SATURATE,[zf]:i.DST_COLOR,[Of]:i.DST_ALPHA,[Ff]:i.ONE_MINUS_SRC_COLOR,[Rl]:i.ONE_MINUS_SRC_ALPHA,[kf]:i.ONE_MINUS_DST_COLOR,[Bf]:i.ONE_MINUS_DST_ALPHA,[Gf]:i.CONSTANT_COLOR,[Vf]:i.ONE_MINUS_CONSTANT_COLOR,[Wf]:i.CONSTANT_ALPHA,[Xf]:i.ONE_MINUS_CONSTANT_ALPHA};function R(z,At,tt,lt,Ft,Pt,ce,Ve,qe,we){if(z===Xi){M===!0&&(ne(i.BLEND),M=!1);return}if(M===!1&&(Lt(i.BLEND),M=!0),z!==Rf){if(z!==g||we!==A){if((h!==us||x!==us)&&(i.blendEquation(i.FUNC_ADD),h=us,x=us),we)switch(z){case er:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ta:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case er:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ta:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}v=null,E=null,I=null,L=null,P.set(0,0,0),U=0,g=z,A=we}return}Ft=Ft||At,Pt=Pt||tt,ce=ce||lt,(At!==h||Ft!==x)&&(i.blendEquationSeparate(N[At],N[Ft]),h=At,x=Ft),(tt!==v||lt!==E||Pt!==I||ce!==L)&&(i.blendFuncSeparate(K[tt],K[lt],K[Pt],K[ce]),v=tt,E=lt,I=Pt,L=ce),(Ve.equals(P)===!1||qe!==U)&&(i.blendColor(Ve.r,Ve.g,Ve.b,qe),P.copy(Ve),U=qe),g=z,A=!1}function Mt(z,At){z.side===wn?ne(i.CULL_FACE):Lt(i.CULL_FACE);let tt=z.side===Rn;At&&(tt=!tt),gt(tt),z.blending===er&&z.transparent===!1?R(Xi):R(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const lt=z.stencilWrite;a.setTest(lt),lt&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Yt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Lt(i.SAMPLE_ALPHA_TO_COVERAGE):ne(i.SAMPLE_ALPHA_TO_COVERAGE)}function gt(z){b!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),b=z)}function Kt(z){z!==Tf?(Lt(i.CULL_FACE),z!==F&&(z===lh?i.cullFace(i.BACK):z===Af?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ne(i.CULL_FACE),F=z}function Tt(z){z!==J&&(st&&i.lineWidth(z),J=z)}function Yt(z,At,tt){z?(Lt(i.POLYGON_OFFSET_FILL),($!==At||rt!==tt)&&(i.polygonOffset(At,tt),$=At,rt=tt)):ne(i.POLYGON_OFFSET_FILL)}function Vt(z){z?Lt(i.SCISSOR_TEST):ne(i.SCISSOR_TEST)}function C(z){z===void 0&&(z=i.TEXTURE0+ot-1),Rt!==z&&(i.activeTexture(z),Rt=z)}function y(z,At,tt){tt===void 0&&(Rt===null?tt=i.TEXTURE0+ot-1:tt=Rt);let lt=kt[tt];lt===void 0&&(lt={type:void 0,texture:void 0},kt[tt]=lt),(lt.type!==z||lt.texture!==At)&&(Rt!==tt&&(i.activeTexture(tt),Rt=tt),i.bindTexture(z,At||Xt[z]),lt.type=z,lt.texture=At)}function Y(){const z=kt[Rt];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function at(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pt(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function it(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Zt(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Et(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ae(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function xt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function It(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function te(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(z){Jt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Jt.copy(z))}function zt(z){V.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),V.copy(z))}function ge(z,At){let tt=c.get(At);tt===void 0&&(tt=new WeakMap,c.set(At,tt));let lt=tt.get(z);lt===void 0&&(lt=i.getUniformBlockIndex(At,z.name),tt.set(z,lt))}function re(z,At){const lt=c.get(At).get(z);l.get(At)!==lt&&(i.uniformBlockBinding(At,lt,z.__bindingPointIndex),l.set(At,lt))}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},Rt=null,kt={},u={},p=new WeakMap,m=[],_=null,M=!1,g=null,h=null,v=null,E=null,x=null,I=null,L=null,P=new qt(0,0,0),U=0,A=!1,b=null,F=null,J=null,$=null,rt=null,Jt.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Lt,disable:ne,bindFramebuffer:et,drawBuffers:f,useProgram:O,setBlending:R,setMaterial:Mt,setFlipSided:gt,setCullFace:Kt,setLineWidth:Tt,setPolygonOffset:Yt,setScissorTest:Vt,activeTexture:C,bindTexture:y,unbindTexture:Y,compressedTexImage2D:at,compressedTexImage3D:pt,texImage2D:It,texImage3D:te,updateUBOMapping:ge,uniformBlockBinding:re,texStorage2D:ae,texStorage3D:xt,texSubImage2D:it,texSubImage3D:Zt,compressedTexSubImage2D:Et,compressedTexSubImage3D:wt,scissor:ee,viewport:zt,reset:ve}}function w1(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ot,d=new WeakMap;let u;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,y){return m?new OffscreenCanvas(C,y):Wr("canvas")}function M(C,y,Y){let at=1;const pt=Vt(C);if((pt.width>Y||pt.height>Y)&&(at=Y/Math.max(pt.width,pt.height)),at<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const it=Math.floor(at*pt.width),Zt=Math.floor(at*pt.height);u===void 0&&(u=_(it,Zt));const Et=y?_(it,Zt):u;return Et.width=it,Et.height=Zt,Et.getContext("2d").drawImage(C,0,0,it,Zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+it+"x"+Zt+")."),Et}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),C;return C}function g(C){return C.generateMipmaps}function h(C){i.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,y,Y,at,pt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let it=y;if(y===i.RED&&(Y===i.FLOAT&&(it=i.R32F),Y===i.HALF_FLOAT&&(it=i.R16F),Y===i.UNSIGNED_BYTE&&(it=i.R8)),y===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.R8UI),Y===i.UNSIGNED_SHORT&&(it=i.R16UI),Y===i.UNSIGNED_INT&&(it=i.R32UI),Y===i.BYTE&&(it=i.R8I),Y===i.SHORT&&(it=i.R16I),Y===i.INT&&(it=i.R32I)),y===i.RG&&(Y===i.FLOAT&&(it=i.RG32F),Y===i.HALF_FLOAT&&(it=i.RG16F),Y===i.UNSIGNED_BYTE&&(it=i.RG8)),y===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RG8UI),Y===i.UNSIGNED_SHORT&&(it=i.RG16UI),Y===i.UNSIGNED_INT&&(it=i.RG32UI),Y===i.BYTE&&(it=i.RG8I),Y===i.SHORT&&(it=i.RG16I),Y===i.INT&&(it=i.RG32I)),y===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(it=i.RGB16UI),Y===i.UNSIGNED_INT&&(it=i.RGB32UI),Y===i.BYTE&&(it=i.RGB8I),Y===i.SHORT&&(it=i.RGB16I),Y===i.INT&&(it=i.RGB32I)),y===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),Y===i.UNSIGNED_INT&&(it=i.RGBA32UI),Y===i.BYTE&&(it=i.RGBA8I),Y===i.SHORT&&(it=i.RGBA16I),Y===i.INT&&(it=i.RGBA32I)),y===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),y===i.RGBA){const Zt=pt?ea:Ce.getTransfer(at);Y===i.FLOAT&&(it=i.RGBA32F),Y===i.HALF_FLOAT&&(it=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(it=Zt===Fe?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(C,y){let Y;return C?y===null||y===Ms||y===kr?Y=i.DEPTH24_STENCIL8:y===Ei?Y=i.DEPTH32F_STENCIL8:y===zr&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ms||y===kr?Y=i.DEPTH_COMPONENT24:y===Ei?Y=i.DEPTH_COMPONENT32F:y===zr&&(Y=i.DEPTH_COMPONENT16),Y}function I(C,y){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==ei&&C.minFilter!==mn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function L(C){const y=C.target;y.removeEventListener("dispose",L),U(y),y.isVideoTexture&&d.delete(y)}function P(C){const y=C.target;y.removeEventListener("dispose",P),b(y)}function U(C){const y=n.get(C);if(y.__webglInit===void 0)return;const Y=C.source,at=p.get(Y);if(at){const pt=at[y.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&A(C),Object.keys(at).length===0&&p.delete(Y)}n.remove(C)}function A(C){const y=n.get(C);i.deleteTexture(y.__webglTexture);const Y=C.source,at=p.get(Y);delete at[y.__cacheKey],o.memory.textures--}function b(C){const y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(y.__webglFramebuffer[at]))for(let pt=0;pt<y.__webglFramebuffer[at].length;pt++)i.deleteFramebuffer(y.__webglFramebuffer[at][pt]);else i.deleteFramebuffer(y.__webglFramebuffer[at]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[at])}else{if(Array.isArray(y.__webglFramebuffer))for(let at=0;at<y.__webglFramebuffer.length;at++)i.deleteFramebuffer(y.__webglFramebuffer[at]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let at=0;at<y.__webglColorRenderbuffer.length;at++)y.__webglColorRenderbuffer[at]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[at]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const Y=C.textures;for(let at=0,pt=Y.length;at<pt;at++){const it=n.get(Y[at]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(Y[at])}n.remove(C)}let F=0;function J(){F=0}function $(){const C=F;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),F+=1,C}function rt(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function ot(C,y){const Y=n.get(C);if(C.isVideoTexture&&Tt(C),C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){const at=C.image;if(at===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(Y,C,y);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+y)}function st(C,y){const Y=n.get(C);if(C.version>0&&Y.__version!==C.version){V(Y,C,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+y)}function ft(C,y){const Y=n.get(C);if(C.version>0&&Y.__version!==C.version){V(Y,C,y);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+y)}function Q(C,y){const Y=n.get(C);if(C.version>0&&Y.__version!==C.version){_t(Y,C,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+y)}const Rt={[xs]:i.REPEAT,[jn]:i.CLAMP_TO_EDGE,[Bl]:i.MIRRORED_REPEAT},kt={[ei]:i.NEAREST,[tp]:i.NEAREST_MIPMAP_NEAREST,[ao]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[Ra]:i.LINEAR_MIPMAP_NEAREST,[ms]:i.LINEAR_MIPMAP_LINEAR},$t={[sp]:i.NEVER,[hp]:i.ALWAYS,[rp]:i.LESS,[td]:i.LEQUAL,[op]:i.EQUAL,[cp]:i.GEQUAL,[ap]:i.GREATER,[lp]:i.NOTEQUAL};function vt(C,y){if(y.type===Ei&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===mn||y.magFilter===Ra||y.magFilter===ao||y.magFilter===ms||y.minFilter===mn||y.minFilter===Ra||y.minFilter===ao||y.minFilter===ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Rt[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Rt[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Rt[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,kt[y.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,kt[y.minFilter]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,$t[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===ei||y.minFilter!==ao&&y.minFilter!==ms||y.type===Ei&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Jt(C,y){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",L));const at=y.source;let pt=p.get(at);pt===void 0&&(pt={},p.set(at,pt));const it=rt(y);if(it!==C.__cacheKey){pt[it]===void 0&&(pt[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),pt[it].usedTimes++;const Zt=pt[C.__cacheKey];Zt!==void 0&&(pt[C.__cacheKey].usedTimes--,Zt.usedTimes===0&&A(y)),C.__cacheKey=it,C.__webglTexture=pt[it].texture}return Y}function V(C,y,Y){let at=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(at=i.TEXTURE_3D);const pt=Jt(C,y),it=y.source;e.bindTexture(at,C.__webglTexture,i.TEXTURE0+Y);const Zt=n.get(it);if(it.version!==Zt.__version||pt===!0){e.activeTexture(i.TEXTURE0+Y);const Et=Ce.getPrimaries(Ce.workingColorSpace),wt=y.colorSpace===Vi?null:Ce.getPrimaries(y.colorSpace),ae=y.colorSpace===Vi||Et===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let xt=M(y.image,!1,s.maxTextureSize);xt=Yt(y,xt);const It=r.convert(y.format,y.colorSpace),te=r.convert(y.type);let ee=E(y.internalFormat,It,te,y.colorSpace,y.isVideoTexture);vt(at,y);let zt;const ge=y.mipmaps,re=y.isVideoTexture!==!0,ve=Zt.__version===void 0||pt===!0,z=it.dataReady,At=I(y,xt);if(y.isDepthTexture)ee=x(y.format===Gr,y.type),ve&&(re?e.texStorage2D(i.TEXTURE_2D,1,ee,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,ee,xt.width,xt.height,0,It,te,null));else if(y.isDataTexture)if(ge.length>0){re&&ve&&e.texStorage2D(i.TEXTURE_2D,At,ee,ge[0].width,ge[0].height);for(let tt=0,lt=ge.length;tt<lt;tt++)zt=ge[tt],re?z&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,zt.width,zt.height,It,te,zt.data):e.texImage2D(i.TEXTURE_2D,tt,ee,zt.width,zt.height,0,It,te,zt.data);y.generateMipmaps=!1}else re?(ve&&e.texStorage2D(i.TEXTURE_2D,At,ee,xt.width,xt.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt.width,xt.height,It,te,xt.data)):e.texImage2D(i.TEXTURE_2D,0,ee,xt.width,xt.height,0,It,te,xt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){re&&ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,ee,ge[0].width,ge[0].height,xt.depth);for(let tt=0,lt=ge.length;tt<lt;tt++)if(zt=ge[tt],y.format!==Qn)if(It!==null)if(re){if(z)if(y.layerUpdates.size>0){const Ft=Jh(zt.width,zt.height,y.format,y.type);for(const Pt of y.layerUpdates){const ce=zt.data.subarray(Pt*Ft/zt.data.BYTES_PER_ELEMENT,(Pt+1)*Ft/zt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,Pt,zt.width,zt.height,1,It,ce)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,zt.width,zt.height,xt.depth,It,zt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,ee,zt.width,zt.height,xt.depth,0,zt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,zt.width,zt.height,xt.depth,It,te,zt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,ee,zt.width,zt.height,xt.depth,0,It,te,zt.data)}else{re&&ve&&e.texStorage2D(i.TEXTURE_2D,At,ee,ge[0].width,ge[0].height);for(let tt=0,lt=ge.length;tt<lt;tt++)zt=ge[tt],y.format!==Qn?It!==null?re?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,zt.width,zt.height,It,zt.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,ee,zt.width,zt.height,0,zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?z&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,zt.width,zt.height,It,te,zt.data):e.texImage2D(i.TEXTURE_2D,tt,ee,zt.width,zt.height,0,It,te,zt.data)}else if(y.isDataArrayTexture)if(re){if(ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,ee,xt.width,xt.height,xt.depth),z)if(y.layerUpdates.size>0){const tt=Jh(xt.width,xt.height,y.format,y.type);for(const lt of y.layerUpdates){const Ft=xt.data.subarray(lt*tt/xt.data.BYTES_PER_ELEMENT,(lt+1)*tt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,xt.width,xt.height,1,It,te,Ft)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,It,te,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,xt.width,xt.height,xt.depth,0,It,te,xt.data);else if(y.isData3DTexture)re?(ve&&e.texStorage3D(i.TEXTURE_3D,At,ee,xt.width,xt.height,xt.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,It,te,xt.data)):e.texImage3D(i.TEXTURE_3D,0,ee,xt.width,xt.height,xt.depth,0,It,te,xt.data);else if(y.isFramebufferTexture){if(ve)if(re)e.texStorage2D(i.TEXTURE_2D,At,ee,xt.width,xt.height);else{let tt=xt.width,lt=xt.height;for(let Ft=0;Ft<At;Ft++)e.texImage2D(i.TEXTURE_2D,Ft,ee,tt,lt,0,It,te,null),tt>>=1,lt>>=1}}else if(ge.length>0){if(re&&ve){const tt=Vt(ge[0]);e.texStorage2D(i.TEXTURE_2D,At,ee,tt.width,tt.height)}for(let tt=0,lt=ge.length;tt<lt;tt++)zt=ge[tt],re?z&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,It,te,zt):e.texImage2D(i.TEXTURE_2D,tt,ee,It,te,zt);y.generateMipmaps=!1}else if(re){if(ve){const tt=Vt(xt);e.texStorage2D(i.TEXTURE_2D,At,ee,tt.width,tt.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,It,te,xt)}else e.texImage2D(i.TEXTURE_2D,0,ee,It,te,xt);g(y)&&h(at),Zt.__version=it.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function _t(C,y,Y){if(y.image.length!==6)return;const at=Jt(C,y),pt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Y);const it=n.get(pt);if(pt.version!==it.__version||at===!0){e.activeTexture(i.TEXTURE0+Y);const Zt=Ce.getPrimaries(Ce.workingColorSpace),Et=y.colorSpace===Vi?null:Ce.getPrimaries(y.colorSpace),wt=y.colorSpace===Vi||Zt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const ae=y.isCompressedTexture||y.image[0].isCompressedTexture,xt=y.image[0]&&y.image[0].isDataTexture,It=[];for(let lt=0;lt<6;lt++)!ae&&!xt?It[lt]=M(y.image[lt],!0,s.maxCubemapSize):It[lt]=xt?y.image[lt].image:y.image[lt],It[lt]=Yt(y,It[lt]);const te=It[0],ee=r.convert(y.format,y.colorSpace),zt=r.convert(y.type),ge=E(y.internalFormat,ee,zt,y.colorSpace),re=y.isVideoTexture!==!0,ve=it.__version===void 0||at===!0,z=pt.dataReady;let At=I(y,te);vt(i.TEXTURE_CUBE_MAP,y);let tt;if(ae){re&&ve&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,ge,te.width,te.height);for(let lt=0;lt<6;lt++){tt=It[lt].mipmaps;for(let Ft=0;Ft<tt.length;Ft++){const Pt=tt[Ft];y.format!==Qn?ee!==null?re?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft,0,0,Pt.width,Pt.height,ee,Pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft,ge,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft,0,0,Pt.width,Pt.height,ee,zt,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft,ge,Pt.width,Pt.height,0,ee,zt,Pt.data)}}}else{if(tt=y.mipmaps,re&&ve){tt.length>0&&At++;const lt=Vt(It[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,ge,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(xt){re?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,It[lt].width,It[lt].height,ee,zt,It[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ge,It[lt].width,It[lt].height,0,ee,zt,It[lt].data);for(let Ft=0;Ft<tt.length;Ft++){const ce=tt[Ft].image[lt].image;re?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft+1,0,0,ce.width,ce.height,ee,zt,ce.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft+1,ge,ce.width,ce.height,0,ee,zt,ce.data)}}else{re?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,ee,zt,It[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,ge,ee,zt,It[lt]);for(let Ft=0;Ft<tt.length;Ft++){const Pt=tt[Ft];re?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft+1,0,0,ee,zt,Pt.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ft+1,ge,ee,zt,Pt.image[lt])}}}g(y)&&h(i.TEXTURE_CUBE_MAP),it.__version=pt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Xt(C,y,Y,at,pt,it){const Zt=r.convert(Y.format,Y.colorSpace),Et=r.convert(Y.type),wt=E(Y.internalFormat,Zt,Et,Y.colorSpace),ae=n.get(y),xt=n.get(Y);if(xt.__renderTarget=y,!ae.__hasExternalTextures){const It=Math.max(1,y.width>>it),te=Math.max(1,y.height>>it);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,it,wt,It,te,y.depth,0,Zt,Et,null):e.texImage2D(pt,it,wt,It,te,0,Zt,Et,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Kt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,pt,xt.__webglTexture,0,gt(y)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,pt,xt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(C,y,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){const at=y.depthTexture,pt=at&&at.isDepthTexture?at.type:null,it=x(y.stencilBuffer,pt),Zt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=gt(y);Kt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et,it,y.width,y.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et,it,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,it,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Zt,i.RENDERBUFFER,C)}else{const at=y.textures;for(let pt=0;pt<at.length;pt++){const it=at[pt],Zt=r.convert(it.format,it.colorSpace),Et=r.convert(it.type),wt=E(it.internalFormat,Zt,Et,it.colorSpace),ae=gt(y);Y&&Kt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,wt,y.width,y.height):Kt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,wt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,wt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ne(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const at=n.get(y.depthTexture);at.__renderTarget=y,(!at.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),ot(y.depthTexture,0);const pt=at.__webglTexture,it=gt(y);if(y.depthTexture.format===Hr)Kt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pt,0);else if(y.depthTexture.format===Gr)Kt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pt,0);else throw new Error("Unknown depthTexture format")}function et(C){const y=n.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const at=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),at){const pt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,at.removeEventListener("dispose",pt)};at.addEventListener("dispose",pt),y.__depthDisposeCallback=pt}y.__boundDepthTexture=at}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");ne(y.__webglFramebuffer,C)}else if(Y){y.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[at]),y.__webglDepthbuffer[at]===void 0)y.__webglDepthbuffer[at]=i.createRenderbuffer(),Lt(y.__webglDepthbuffer[at],C,!1);else{const pt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=y.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Lt(y.__webglDepthbuffer,C,!1);else{const at=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function f(C,y,Y){const at=n.get(C);y!==void 0&&Xt(at.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&et(C)}function O(C){const y=C.texture,Y=n.get(C),at=n.get(y);C.addEventListener("dispose",P);const pt=C.textures,it=C.isWebGLCubeRenderTarget===!0,Zt=pt.length>1;if(Zt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=y.version,o.memory.textures++),it){Y.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(y.mipmaps&&y.mipmaps.length>0){Y.__webglFramebuffer[Et]=[];for(let wt=0;wt<y.mipmaps.length;wt++)Y.__webglFramebuffer[Et][wt]=i.createFramebuffer()}else Y.__webglFramebuffer[Et]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Et=0;Et<y.mipmaps.length;Et++)Y.__webglFramebuffer[Et]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Zt)for(let Et=0,wt=pt.length;Et<wt;Et++){const ae=n.get(pt[Et]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&Kt(C)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Et=0;Et<pt.length;Et++){const wt=pt[Et];Y.__webglColorRenderbuffer[Et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Et]);const ae=r.convert(wt.format,wt.colorSpace),xt=r.convert(wt.type),It=E(wt.internalFormat,ae,xt,wt.colorSpace,C.isXRRenderTarget===!0),te=gt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,It,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Et])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(Y.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),vt(i.TEXTURE_CUBE_MAP,y);for(let Et=0;Et<6;Et++)if(y.mipmaps&&y.mipmaps.length>0)for(let wt=0;wt<y.mipmaps.length;wt++)Xt(Y.__webglFramebuffer[Et][wt],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,wt);else Xt(Y.__webglFramebuffer[Et],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);g(y)&&h(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Zt){for(let Et=0,wt=pt.length;Et<wt;Et++){const ae=pt[Et],xt=n.get(ae);e.bindTexture(i.TEXTURE_2D,xt.__webglTexture),vt(i.TEXTURE_2D,ae),Xt(Y.__webglFramebuffer,C,ae,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,0),g(ae)&&h(i.TEXTURE_2D)}e.unbindTexture()}else{let Et=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Et=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Et,at.__webglTexture),vt(Et,y),y.mipmaps&&y.mipmaps.length>0)for(let wt=0;wt<y.mipmaps.length;wt++)Xt(Y.__webglFramebuffer[wt],C,y,i.COLOR_ATTACHMENT0,Et,wt);else Xt(Y.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,Et,0);g(y)&&h(Et),e.unbindTexture()}C.depthBuffer&&et(C)}function N(C){const y=C.textures;for(let Y=0,at=y.length;Y<at;Y++){const pt=y[Y];if(g(pt)){const it=v(C),Zt=n.get(pt).__webglTexture;e.bindTexture(it,Zt),h(it),e.unbindTexture()}}}const K=[],R=[];function Mt(C){if(C.samples>0){if(Kt(C)===!1){const y=C.textures,Y=C.width,at=C.height;let pt=i.COLOR_BUFFER_BIT;const it=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Zt=n.get(C),Et=y.length>1;if(Et)for(let wt=0;wt<y.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let wt=0;wt<y.length;wt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),Et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Zt.__webglColorRenderbuffer[wt]);const ae=n.get(y[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ae,0)}i.blitFramebuffer(0,0,Y,at,0,0,Y,at,pt,i.NEAREST),l===!0&&(K.length=0,R.length=0,K.push(i.COLOR_ATTACHMENT0+wt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(K.push(it),R.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,K))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Et)for(let wt=0;wt<y.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Zt.__webglColorRenderbuffer[wt]);const ae=n.get(y[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,ae,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Zt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function gt(C){return Math.min(s.maxSamples,C.samples)}function Kt(C){const y=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Tt(C){const y=o.render.frame;d.get(C)!==y&&(d.set(C,y),C.update())}function Yt(C,y){const Y=C.colorSpace,at=C.format,pt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==cr&&Y!==Vi&&(Ce.getTransfer(Y)===Fe?(at!==Qn||pt!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),y}function Vt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=J,this.setTexture2D=ot,this.setTexture2DArray=st,this.setTexture3D=ft,this.setTextureCube=Q,this.rebindTextures=f,this.setupRenderTarget=O,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=Kt}function T1(i,t){function e(n,s=Vi){let r;const o=Ce.getTransfer(s);if(n===Ci)return i.UNSIGNED_BYTE;if(n===Ec)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vu)return i.BYTE;if(n===Wu)return i.SHORT;if(n===zr)return i.UNSIGNED_SHORT;if(n===bc)return i.INT;if(n===Ms)return i.UNSIGNED_INT;if(n===Ei)return i.FLOAT;if(n===Kr)return i.HALF_FLOAT;if(n===Yu)return i.ALPHA;if(n===qu)return i.RGB;if(n===Qn)return i.RGBA;if(n===Zu)return i.LUMINANCE;if(n===$u)return i.LUMINANCE_ALPHA;if(n===Hr)return i.DEPTH_COMPONENT;if(n===Gr)return i.DEPTH_STENCIL;if(n===Ku)return i.RED;if(n===Tc)return i.RED_INTEGER;if(n===Ju)return i.RG;if(n===Ac)return i.RG_INTEGER;if(n===Rc)return i.RGBA_INTEGER;if(n===Xo||n===Yo||n===qo||n===Zo)if(o===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Yo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zl||n===kl||n===Hl||n===Gl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vl||n===Wl||n===Xl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vl||n===Wl)return o===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yl||n===ql||n===Zl||n===$l||n===Kl||n===Jl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ql)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$l)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Jl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ql)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ec)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ic)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$o||n===oc||n===ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$o)return o===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ju||n===lc||n===cc||n===hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===$o)return r.COMPRESSED_RED_RGTC1_EXT;if(n===lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const A1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R1=`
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

}`;class C1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new _n,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Zi({vertexShader:A1,fragmentShader:R1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new pn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class P1 extends pr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,u=null,p=null,m=null,_=null;const M=new C1,g=e.getContextAttributes();let h=null,v=null;const E=[],x=[],I=new Ot;let L=null;const P=new Nn;P.viewport=new Be;const U=new Nn;U.viewport=new Be;const A=[P,U],b=new K0;let F=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let _t=E[V];return _t===void 0&&(_t=new Za,E[V]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(V){let _t=E[V];return _t===void 0&&(_t=new Za,E[V]=_t),_t.getGripSpace()},this.getHand=function(V){let _t=E[V];return _t===void 0&&(_t=new Za,E[V]=_t),_t.getHandSpace()};function $(V){const _t=x.indexOf(V.inputSource);if(_t===-1)return;const Xt=E[_t];Xt!==void 0&&(Xt.update(V.inputSource,V.frame,c||o),Xt.dispatchEvent({type:V.type,data:V.inputSource}))}function rt(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",rt),s.removeEventListener("inputsourceschange",ot);for(let V=0;V<E.length;V++){const _t=x[V];_t!==null&&(x[V]=null,E[V].disconnect(_t))}F=null,J=null,M.reset(),t.setRenderTarget(h),m=null,p=null,u=null,s=null,v=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(h=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",rt),s.addEventListener("inputsourceschange",ot),g.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(I),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Xt=null,Lt=null,ne=null;g.depth&&(ne=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Xt=g.stencil?Gr:Hr,Lt=g.stencil?kr:Ms);const et={colorFormat:e.RGBA8,depthFormat:ne,scaleFactor:r};u=new XRWebGLBinding(s,e),p=u.createProjectionLayer(et),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new ys(p.textureWidth,p.textureHeight,{format:Qn,type:Ci,depthTexture:new dd(p.textureWidth,p.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,Xt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const Xt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Xt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new ys(m.framebufferWidth,m.framebufferHeight,{format:Qn,type:Ci,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ot(V){for(let _t=0;_t<V.removed.length;_t++){const Xt=V.removed[_t],Lt=x.indexOf(Xt);Lt>=0&&(x[Lt]=null,E[Lt].disconnect(Xt))}for(let _t=0;_t<V.added.length;_t++){const Xt=V.added[_t];let Lt=x.indexOf(Xt);if(Lt===-1){for(let et=0;et<E.length;et++)if(et>=x.length){x.push(Xt),Lt=et;break}else if(x[et]===null){x[et]=Xt,Lt=et;break}if(Lt===-1)break}const ne=E[Lt];ne&&ne.connect(Xt)}}const st=new D,ft=new D;function Q(V,_t,Xt){st.setFromMatrixPosition(_t.matrixWorld),ft.setFromMatrixPosition(Xt.matrixWorld);const Lt=st.distanceTo(ft),ne=_t.projectionMatrix.elements,et=Xt.projectionMatrix.elements,f=ne[14]/(ne[10]-1),O=ne[14]/(ne[10]+1),N=(ne[9]+1)/ne[5],K=(ne[9]-1)/ne[5],R=(ne[8]-1)/ne[0],Mt=(et[8]+1)/et[0],gt=f*R,Kt=f*Mt,Tt=Lt/(-R+Mt),Yt=Tt*-R;if(_t.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Yt),V.translateZ(Tt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),ne[10]===-1)V.projectionMatrix.copy(_t.projectionMatrix),V.projectionMatrixInverse.copy(_t.projectionMatrixInverse);else{const Vt=f+Tt,C=O+Tt,y=gt-Yt,Y=Kt+(Lt-Yt),at=N*O/C*Vt,pt=K*O/C*Vt;V.projectionMatrix.makePerspective(y,Y,at,pt,Vt,C),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function Rt(V,_t){_t===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(_t.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let _t=V.near,Xt=V.far;M.texture!==null&&(M.depthNear>0&&(_t=M.depthNear),M.depthFar>0&&(Xt=M.depthFar)),b.near=U.near=P.near=_t,b.far=U.far=P.far=Xt,(F!==b.near||J!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),F=b.near,J=b.far),P.layers.mask=V.layers.mask|2,U.layers.mask=V.layers.mask|4,b.layers.mask=P.layers.mask|U.layers.mask;const Lt=V.parent,ne=b.cameras;Rt(b,Lt);for(let et=0;et<ne.length;et++)Rt(ne[et],Lt);ne.length===2?Q(b,P,U):b.projectionMatrix.copy(P.projectionMatrix),kt(V,b,Lt)};function kt(V,_t,Xt){Xt===null?V.matrix.copy(_t.matrixWorld):(V.matrix.copy(Xt.matrixWorld),V.matrix.invert(),V.matrix.multiply(_t.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(_t.projectionMatrix),V.projectionMatrixInverse.copy(_t.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Vr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&m===null))return l},this.setFoveation=function(V){l=V,p!==null&&(p.fixedFoveation=V),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=V)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(b)};let $t=null;function vt(V,_t){if(d=_t.getViewerPose(c||o),_=_t,d!==null){const Xt=d.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let Lt=!1;Xt.length!==b.cameras.length&&(b.cameras.length=0,Lt=!0);for(let f=0;f<Xt.length;f++){const O=Xt[f];let N=null;if(m!==null)N=m.getViewport(O);else{const R=u.getViewSubImage(p,O);N=R.viewport,f===0&&(t.setRenderTargetTextures(v,R.colorTexture,R.depthStencilTexture),t.setRenderTarget(v))}let K=A[f];K===void 0&&(K=new Nn,K.layers.enable(f),K.viewport=new Be,A[f]=K),K.matrix.fromArray(O.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(O.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(N.x,N.y,N.width,N.height),f===0&&(b.matrix.copy(K.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Lt===!0&&b.cameras.push(K)}const ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&u){const f=u.getDepthInformation(Xt[0]);f&&f.isValid&&f.texture&&M.init(t,f,s.renderState)}}for(let Xt=0;Xt<E.length;Xt++){const Lt=x[Xt],ne=E[Xt];Lt!==null&&ne!==void 0&&ne.update(Lt,_t,c||o)}$t&&$t(V,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),_=null}const Jt=new wd;Jt.setAnimationLoop(vt),this.setAnimationLoop=function(V){$t=V},this.dispose=function(){}}}const as=new hi,L1=new ze;function D1(i,t){function e(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function n(g,h){h.color.getRGB(g.fogColor.value,od(i)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function s(g,h,v,E,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(g,h):h.isMeshToonMaterial?(r(g,h),u(g,h)):h.isMeshPhongMaterial?(r(g,h),d(g,h)):h.isMeshStandardMaterial?(r(g,h),p(g,h),h.isMeshPhysicalMaterial&&m(g,h,x)):h.isMeshMatcapMaterial?(r(g,h),_(g,h)):h.isMeshDepthMaterial?r(g,h):h.isMeshDistanceMaterial?(r(g,h),M(g,h)):h.isMeshNormalMaterial?r(g,h):h.isLineBasicMaterial?(o(g,h),h.isLineDashedMaterial&&a(g,h)):h.isPointsMaterial?l(g,h,v,E):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,e(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,e(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,e(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===Rn&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,e(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===Rn&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,e(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,e(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,e(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);const v=t.get(h),E=v.envMap,x=v.envMapRotation;E&&(g.envMap.value=E,as.copy(x),as.x*=-1,as.y*=-1,as.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),g.envMapRotation.value.setFromMatrix4(L1.makeRotationFromEuler(as)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,e(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,e(h.aoMap,g.aoMapTransform))}function o(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,e(h.map,g.mapTransform))}function a(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,v,E){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*v,g.scale.value=E*.5,h.map&&(g.map.value=h.map,e(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,e(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,e(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,e(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function d(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function u(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function p(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,e(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,e(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function m(g,h,v){g.ior.value=h.ior,h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,e(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,e(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,e(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,e(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,e(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Rn&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,e(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,e(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,e(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,e(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,e(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,e(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,e(h.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,h){h.matcap&&(g.matcap.value=h.matcap)}function M(g,h){const v=t.get(h).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function I1(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,E){const x=E.program;n.uniformBlockBinding(v,x)}function c(v,E){let x=s[v.id];x===void 0&&(_(v),x=d(v),s[v.id]=x,v.addEventListener("dispose",g));const I=E.program;n.updateUBOMapping(v,I);const L=t.render.frame;r[v.id]!==L&&(p(v),r[v.id]=L)}function d(v){const E=u();v.__bindingPointIndex=E;const x=i.createBuffer(),I=v.__size,L=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,I,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,x),x}function u(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){const E=s[v.id],x=v.uniforms,I=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let L=0,P=x.length;L<P;L++){const U=Array.isArray(x[L])?x[L]:[x[L]];for(let A=0,b=U.length;A<b;A++){const F=U[A];if(m(F,L,A,I)===!0){const J=F.__offset,$=Array.isArray(F.value)?F.value:[F.value];let rt=0;for(let ot=0;ot<$.length;ot++){const st=$[ot],ft=M(st);typeof st=="number"||typeof st=="boolean"?(F.__data[0]=st,i.bufferSubData(i.UNIFORM_BUFFER,J+rt,F.__data)):st.isMatrix3?(F.__data[0]=st.elements[0],F.__data[1]=st.elements[1],F.__data[2]=st.elements[2],F.__data[3]=0,F.__data[4]=st.elements[3],F.__data[5]=st.elements[4],F.__data[6]=st.elements[5],F.__data[7]=0,F.__data[8]=st.elements[6],F.__data[9]=st.elements[7],F.__data[10]=st.elements[8],F.__data[11]=0):(st.toArray(F.__data,rt),rt+=ft.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,J,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(v,E,x,I){const L=v.value,P=E+"_"+x;if(I[P]===void 0)return typeof L=="number"||typeof L=="boolean"?I[P]=L:I[P]=L.clone(),!0;{const U=I[P];if(typeof L=="number"||typeof L=="boolean"){if(U!==L)return I[P]=L,!0}else if(U.equals(L)===!1)return U.copy(L),!0}return!1}function _(v){const E=v.uniforms;let x=0;const I=16;for(let P=0,U=E.length;P<U;P++){const A=Array.isArray(E[P])?E[P]:[E[P]];for(let b=0,F=A.length;b<F;b++){const J=A[b],$=Array.isArray(J.value)?J.value:[J.value];for(let rt=0,ot=$.length;rt<ot;rt++){const st=$[rt],ft=M(st),Q=x%I,Rt=Q%ft.boundary,kt=Q+Rt;x+=Rt,kt!==0&&I-kt<ft.storage&&(x+=I-kt),J.__data=new Float32Array(ft.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=x,x+=ft.storage}}}const L=x%I;return L>0&&(x+=I-L),v.__size=x,v.__cache={},this}function M(v){const E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=48,E.storage=48):v.isMatrix4?(E.boundary=64,E.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),E}function g(v){const E=v.target;E.removeEventListener("dispose",g);const x=o.indexOf(E.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function h(){for(const v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:c,dispose:h}}class U1{constructor(t={}){const{canvas:e=Ap(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const _=new Uint32Array(4),M=new Int32Array(4);let g=null,h=null;const v=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let I=!1;this._outputColorSpace=Ge;let L=0,P=0,U=null,A=-1,b=null;const F=new Be,J=new Be;let $=null;const rt=new qt(0);let ot=0,st=e.width,ft=e.height,Q=1,Rt=null,kt=null;const $t=new Be(0,0,st,ft),vt=new Be(0,0,st,ft);let Jt=!1;const V=new Uc;let _t=!1,Xt=!1;const Lt=new ze,ne=new ze,et=new D,f=new Be,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let N=!1;function K(){return U===null?Q:1}let R=n;function Mt(T,k){return e.getContext(T,k)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Sc}`),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),R===null){const k="webgl2";if(R=Mt(k,T),R===null)throw Mt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let gt,Kt,Tt,Yt,Vt,C,y,Y,at,pt,it,Zt,Et,wt,ae,xt,It,te,ee,zt,ge,re,ve,z;function At(){gt=new W_(R),gt.init(),re=new T1(R,gt),Kt=new O_(R,gt,t,re),Tt=new E1(R,gt),Kt.reverseDepthBuffer&&p&&Tt.buffers.depth.setReversed(!0),Yt=new q_(R),Vt=new u1,C=new w1(R,gt,Tt,Vt,Kt,re,Yt),y=new z_(x),Y=new V_(x),at=new Q0(R),ve=new N_(R,at),pt=new X_(R,at,Yt,ve),it=new $_(R,pt,at,Yt),ee=new Z_(R,Kt,C),xt=new B_(Vt),Zt=new h1(x,y,Y,gt,Kt,ve,xt),Et=new D1(x,Vt),wt=new f1,ae=new x1(gt),te=new U_(x,y,Y,Tt,it,m,l),It=new S1(x,it,Kt),z=new I1(R,Yt,Kt,Tt),zt=new F_(R,gt,Yt),ge=new Y_(R,gt,Yt),Yt.programs=Zt.programs,x.capabilities=Kt,x.extensions=gt,x.properties=Vt,x.renderLists=wt,x.shadowMap=It,x.state=Tt,x.info=Yt}At();const tt=new P1(x,R);this.xr=tt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const T=gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(T){T!==void 0&&(Q=T,this.setSize(st,ft,!1))},this.getSize=function(T){return T.set(st,ft)},this.setSize=function(T,k,q=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}st=T,ft=k,e.width=Math.floor(T*Q),e.height=Math.floor(k*Q),q===!0&&(e.style.width=T+"px",e.style.height=k+"px"),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(st*Q,ft*Q).floor()},this.setDrawingBufferSize=function(T,k,q){st=T,ft=k,Q=q,e.width=Math.floor(T*q),e.height=Math.floor(k*q),this.setViewport(0,0,T,k)},this.getCurrentViewport=function(T){return T.copy(F)},this.getViewport=function(T){return T.copy($t)},this.setViewport=function(T,k,q,Z){T.isVector4?$t.set(T.x,T.y,T.z,T.w):$t.set(T,k,q,Z),Tt.viewport(F.copy($t).multiplyScalar(Q).round())},this.getScissor=function(T){return T.copy(vt)},this.setScissor=function(T,k,q,Z){T.isVector4?vt.set(T.x,T.y,T.z,T.w):vt.set(T,k,q,Z),Tt.scissor(J.copy(vt).multiplyScalar(Q).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(T){Tt.setScissorTest(Jt=T)},this.setOpaqueSort=function(T){Rt=T},this.setTransparentSort=function(T){kt=T},this.getClearColor=function(T){return T.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor(...arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,q=!0){let Z=0;if(T){let G=!1;if(U!==null){const mt=U.texture.format;G=mt===Rc||mt===Ac||mt===Tc}if(G){const mt=U.texture.type,Ct=mt===Ci||mt===Ms||mt===zr||mt===kr||mt===Ec||mt===wc,Ht=te.getClearColor(),Wt=te.getClearAlpha(),le=Ht.r,oe=Ht.g,jt=Ht.b;Ct?(_[0]=le,_[1]=oe,_[2]=jt,_[3]=Wt,R.clearBufferuiv(R.COLOR,0,_)):(M[0]=le,M[1]=oe,M[2]=jt,M[3]=Wt,R.clearBufferiv(R.COLOR,0,M))}else Z|=R.COLOR_BUFFER_BIT}k&&(Z|=R.DEPTH_BUFFER_BIT),q&&(Z|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),te.dispose(),wt.dispose(),ae.dispose(),Vt.dispose(),y.dispose(),Y.dispose(),it.dispose(),ve.dispose(),z.dispose(),Zt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",Es),tt.removeEventListener("sessionend",ws),dt.stop()};function lt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Ft(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const T=Yt.autoReset,k=It.enabled,q=It.autoUpdate,Z=It.needsUpdate,G=It.type;At(),Yt.autoReset=T,It.enabled=k,It.autoUpdate=q,It.needsUpdate=Z,It.type=G}function Pt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ce(T){const k=T.target;k.removeEventListener("dispose",ce),Ve(k)}function Ve(T){qe(T),Vt.remove(T)}function qe(T){const k=Vt.get(T).programs;k!==void 0&&(k.forEach(function(q){Zt.releaseProgram(q)}),T.isShaderMaterial&&Zt.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,q,Z,G,mt){k===null&&(k=O);const Ct=G.isMesh&&G.matrixWorld.determinant()<0,Ht=ts(T,k,q,Z,G);Tt.setMaterial(Z,Ct);let Wt=q.index,le=1;if(Z.wireframe===!0){if(Wt=pt.getWireframeAttribute(q),Wt===void 0)return;le=2}const oe=q.drawRange,jt=q.attributes.position;let xe=oe.start*le,Te=(oe.start+oe.count)*le;mt!==null&&(xe=Math.max(xe,mt.start*le),Te=Math.min(Te,(mt.start+mt.count)*le)),Wt!==null?(xe=Math.max(xe,0),Te=Math.min(Te,Wt.count)):jt!=null&&(xe=Math.max(xe,0),Te=Math.min(Te,jt.count));const We=Te-xe;if(We<0||We===1/0)return;ve.setup(G,Z,Ht,q,Wt);let ke,be=zt;if(Wt!==null&&(ke=at.get(Wt),be=ge,be.setIndex(ke)),G.isMesh)Z.wireframe===!0?(Tt.setLineWidth(Z.wireframeLinewidth*K()),be.setMode(R.LINES)):be.setMode(R.TRIANGLES);else if(G.isLine){let Qt=Z.linewidth;Qt===void 0&&(Qt=1),Tt.setLineWidth(Qt*K()),G.isLineSegments?be.setMode(R.LINES):G.isLineLoop?be.setMode(R.LINE_LOOP):be.setMode(R.LINE_STRIP)}else G.isPoints?be.setMode(R.POINTS):G.isSprite&&be.setMode(R.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Ko("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(gt.get("WEBGL_multi_draw"))be.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Qt=G._multiDrawStarts,Ke=G._multiDrawCounts,Ee=G._multiDrawCount,An=Wt?at.get(Wt).bytesPerElement:1,Di=Vt.get(Z).currentProgram.getUniforms();for(let vn=0;vn<Ee;vn++)Di.setValue(R,"_gl_DrawID",vn),be.render(Qt[vn]/An,Ke[vn])}else if(G.isInstancedMesh)be.renderInstances(xe,We,G.count);else if(q.isInstancedBufferGeometry){const Qt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ke=Math.min(q.instanceCount,Qt);be.renderInstances(xe,We,Ke)}else be.render(xe,We)};function we(T,k,q){T.transparent===!0&&T.side===wn&&T.forceSinglePass===!1?(T.side=Rn,T.needsUpdate=!0,fi(T,k,q),T.side=qi,T.needsUpdate=!0,fi(T,k,q),T.side=wn):fi(T,k,q)}this.compile=function(T,k,q=null){q===null&&(q=T),h=ae.get(q),h.init(k),E.push(h),q.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(h.pushLight(G),G.castShadow&&h.pushShadow(G))}),T!==q&&T.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(h.pushLight(G),G.castShadow&&h.pushShadow(G))}),h.setupLights();const Z=new Set;return T.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const mt=G.material;if(mt)if(Array.isArray(mt))for(let Ct=0;Ct<mt.length;Ct++){const Ht=mt[Ct];we(Ht,q,G),Z.add(Ht)}else we(mt,q,G),Z.add(mt)}),h=E.pop(),Z},this.compileAsync=function(T,k,q=null){const Z=this.compile(T,k,q);return new Promise(G=>{function mt(){if(Z.forEach(function(Ct){Vt.get(Ct).currentProgram.isReady()&&Z.delete(Ct)}),Z.size===0){G(T);return}setTimeout(mt,10)}gt.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let cn=null;function Pn(T){cn&&cn(T)}function Es(){dt.stop()}function ws(){dt.start()}const dt=new wd;dt.setAnimationLoop(Pn),typeof self<"u"&&dt.setContext(self),this.setAnimationLoop=function(T){cn=T,tt.setAnimationLoop(T),T===null?dt.stop():dt.start()},tt.addEventListener("sessionstart",Es),tt.addEventListener("sessionend",ws),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(k),k=tt.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,k,U),h=ae.get(T,E.length),h.init(k),E.push(h),ne.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),V.setFromProjectionMatrix(ne),Xt=this.localClippingEnabled,_t=xt.init(this.clippingPlanes,Xt),g=wt.get(T,v.length),g.init(),v.push(g),tt.enabled===!0&&tt.isPresenting===!0){const mt=x.xr.getDepthSensingMesh();mt!==null&&Ki(mt,k,-1/0,x.sortObjects)}Ki(T,k,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(Rt,kt),N=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,N&&te.addToRenderList(g,T),this.info.render.frame++,_t===!0&&xt.beginShadows();const q=h.state.shadowsArray;It.render(q,T,k),_t===!0&&xt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=g.opaque,G=g.transmissive;if(h.setupLights(),k.isArrayCamera){const mt=k.cameras;if(G.length>0)for(let Ct=0,Ht=mt.length;Ct<Ht;Ct++){const Wt=mt[Ct];hn(Z,G,T,Wt)}N&&te.render(T);for(let Ct=0,Ht=mt.length;Ct<Ht;Ct++){const Wt=mt[Ct];di(g,T,Wt,Wt.viewport)}}else G.length>0&&hn(Z,G,T,k),N&&te.render(T),di(g,T,k);U!==null&&P===0&&(C.updateMultisampleRenderTarget(U),C.updateRenderTargetMipmap(U)),T.isScene===!0&&T.onAfterRender(x,T,k),ve.resetDefaultState(),A=-1,b=null,E.pop(),E.length>0?(h=E[E.length-1],_t===!0&&xt.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Ki(T,k,q,Z){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)h.pushLight(T),T.castShadow&&h.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||V.intersectsSprite(T)){Z&&f.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ne);const Ct=it.update(T),Ht=T.material;Ht.visible&&g.push(T,Ct,Ht,q,f.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||V.intersectsObject(T))){const Ct=it.update(T),Ht=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),f.copy(T.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),f.copy(Ct.boundingSphere.center)),f.applyMatrix4(T.matrixWorld).applyMatrix4(ne)),Array.isArray(Ht)){const Wt=Ct.groups;for(let le=0,oe=Wt.length;le<oe;le++){const jt=Wt[le],xe=Ht[jt.materialIndex];xe&&xe.visible&&g.push(T,Ct,xe,q,f.z,jt)}}else Ht.visible&&g.push(T,Ct,Ht,q,f.z,null)}}const mt=T.children;for(let Ct=0,Ht=mt.length;Ct<Ht;Ct++)Ki(mt[Ct],k,q,Z)}function di(T,k,q,Z){const G=T.opaque,mt=T.transmissive,Ct=T.transparent;h.setupLightsView(q),_t===!0&&xt.setGlobalState(x.clippingPlanes,q),Z&&Tt.viewport(F.copy(Z)),G.length>0&&Tn(G,k,q),mt.length>0&&Tn(mt,k,q),Ct.length>0&&Tn(Ct,k,q),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function hn(T,k,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[Z.id]===void 0&&(h.state.transmissionRenderTarget[Z.id]=new ys(1,1,{generateMipmaps:!0,type:gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float")?Kr:Ci,minFilter:ms,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ce.workingColorSpace}));const mt=h.state.transmissionRenderTarget[Z.id],Ct=Z.viewport||F;mt.setSize(Ct.z*x.transmissionResolutionScale,Ct.w*x.transmissionResolutionScale);const Ht=x.getRenderTarget();x.setRenderTarget(mt),x.getClearColor(rt),ot=x.getClearAlpha(),ot<1&&x.setClearColor(16777215,.5),x.clear(),N&&te.render(q);const Wt=x.toneMapping;x.toneMapping=Yi;const le=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),h.setupLightsView(Z),_t===!0&&xt.setGlobalState(x.clippingPlanes,Z),Tn(T,q,Z),C.updateMultisampleRenderTarget(mt),C.updateRenderTargetMipmap(mt),gt.has("WEBGL_multisampled_render_to_texture")===!1){let oe=!1;for(let jt=0,xe=k.length;jt<xe;jt++){const Te=k[jt],We=Te.object,ke=Te.geometry,be=Te.material,Qt=Te.group;if(be.side===wn&&We.layers.test(Z.layers)){const Ke=be.side;be.side=Rn,be.needsUpdate=!0,Ji(We,q,Z,ke,be,Qt),be.side=Ke,be.needsUpdate=!0,oe=!0}}oe===!0&&(C.updateMultisampleRenderTarget(mt),C.updateRenderTargetMipmap(mt))}x.setRenderTarget(Ht),x.setClearColor(rt,ot),le!==void 0&&(Z.viewport=le),x.toneMapping=Wt}function Tn(T,k,q){const Z=k.isScene===!0?k.overrideMaterial:null;for(let G=0,mt=T.length;G<mt;G++){const Ct=T[G],Ht=Ct.object,Wt=Ct.geometry,le=Ct.group;let oe=Ct.material;oe.allowOverride===!0&&Z!==null&&(oe=Z),Ht.layers.test(q.layers)&&Ji(Ht,k,q,Wt,oe,le)}}function Ji(T,k,q,Z,G,mt){T.onBeforeRender(x,k,q,Z,G,mt),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),G.onBeforeRender(x,k,q,Z,T,mt),G.transparent===!0&&G.side===wn&&G.forceSinglePass===!1?(G.side=Rn,G.needsUpdate=!0,x.renderBufferDirect(q,k,Z,G,T,mt),G.side=qi,G.needsUpdate=!0,x.renderBufferDirect(q,k,Z,G,T,mt),G.side=wn):x.renderBufferDirect(q,k,Z,G,T,mt),T.onAfterRender(x,k,q,Z,G,mt)}function fi(T,k,q){k.isScene!==!0&&(k=O);const Z=Vt.get(T),G=h.state.lights,mt=h.state.shadowsArray,Ct=G.state.version,Ht=Zt.getParameters(T,G.state,mt,k,q),Wt=Zt.getProgramCacheKey(Ht);let le=Z.programs;Z.environment=T.isMeshStandardMaterial?k.environment:null,Z.fog=k.fog,Z.envMap=(T.isMeshStandardMaterial?Y:y).get(T.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,le===void 0&&(T.addEventListener("dispose",ce),le=new Map,Z.programs=le);let oe=le.get(Wt);if(oe!==void 0){if(Z.currentProgram===oe&&Z.lightsStateVersion===Ct)return Qi(T,Ht),oe}else Ht.uniforms=Zt.getUniforms(T),T.onBeforeCompile(Ht,x),oe=Zt.acquireProgram(Ht,Wt),le.set(Wt,oe),Z.uniforms=Ht.uniforms;const jt=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(jt.clippingPlanes=xt.uniform),Qi(T,Ht),Z.needsLights=un(T),Z.lightsStateVersion=Ct,Z.needsLights&&(jt.ambientLightColor.value=G.state.ambient,jt.lightProbe.value=G.state.probe,jt.directionalLights.value=G.state.directional,jt.directionalLightShadows.value=G.state.directionalShadow,jt.spotLights.value=G.state.spot,jt.spotLightShadows.value=G.state.spotShadow,jt.rectAreaLights.value=G.state.rectArea,jt.ltc_1.value=G.state.rectAreaLTC1,jt.ltc_2.value=G.state.rectAreaLTC2,jt.pointLights.value=G.state.point,jt.pointLightShadows.value=G.state.pointShadow,jt.hemisphereLights.value=G.state.hemi,jt.directionalShadowMap.value=G.state.directionalShadowMap,jt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,jt.spotShadowMap.value=G.state.spotShadowMap,jt.spotLightMatrix.value=G.state.spotLightMatrix,jt.spotLightMap.value=G.state.spotLightMap,jt.pointShadowMap.value=G.state.pointShadowMap,jt.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=oe,Z.uniformsList=null,oe}function ji(T){if(T.uniformsList===null){const k=T.currentProgram.getUniforms();T.uniformsList=Jo.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function Qi(T,k){const q=Vt.get(T);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.batchingColor=k.batchingColor,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function ts(T,k,q,Z,G){k.isScene!==!0&&(k=O),C.resetTextureUnits();const mt=k.fog,Ct=Z.isMeshStandardMaterial?k.environment:null,Ht=U===null?x.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:cr,Wt=(Z.isMeshStandardMaterial?Y:y).get(Z.envMap||Ct),le=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,oe=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),jt=!!q.morphAttributes.position,xe=!!q.morphAttributes.normal,Te=!!q.morphAttributes.color;let We=Yi;Z.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(We=x.toneMapping);const ke=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,be=ke!==void 0?ke.length:0,Qt=Vt.get(Z),Ke=h.state.lights;if(_t===!0&&(Xt===!0||T!==b)){const rn=T===b&&Z.id===A;xt.setState(Z,T,rn)}let Ee=!1;Z.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==Ke.state.version||Qt.outputColorSpace!==Ht||G.isBatchedMesh&&Qt.batching===!1||!G.isBatchedMesh&&Qt.batching===!0||G.isBatchedMesh&&Qt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Qt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Qt.instancing===!1||!G.isInstancedMesh&&Qt.instancing===!0||G.isSkinnedMesh&&Qt.skinning===!1||!G.isSkinnedMesh&&Qt.skinning===!0||G.isInstancedMesh&&Qt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Qt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Qt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Qt.instancingMorph===!1&&G.morphTexture!==null||Qt.envMap!==Wt||Z.fog===!0&&Qt.fog!==mt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==xt.numPlanes||Qt.numIntersection!==xt.numIntersection)||Qt.vertexAlphas!==le||Qt.vertexTangents!==oe||Qt.morphTargets!==jt||Qt.morphNormals!==xe||Qt.morphColors!==Te||Qt.toneMapping!==We||Qt.morphTargetsCount!==be)&&(Ee=!0):(Ee=!0,Qt.__version=Z.version);let An=Qt.currentProgram;Ee===!0&&(An=fi(Z,k,G));let Di=!1,vn=!1,Ln=!1;const Pe=An.getUniforms(),xn=Qt.uniforms;if(Tt.useProgram(An.program)&&(Di=!0,vn=!0,Ln=!0),Z.id!==A&&(A=Z.id,vn=!0),Di||b!==T){Tt.buffers.depth.getReversed()?(Lt.copy(T.projectionMatrix),Cp(Lt),Pp(Lt),Pe.setValue(R,"projectionMatrix",Lt)):Pe.setValue(R,"projectionMatrix",T.projectionMatrix),Pe.setValue(R,"viewMatrix",T.matrixWorldInverse);const en=Pe.map.cameraPosition;en!==void 0&&en.setValue(R,et.setFromMatrixPosition(T.matrixWorld)),Kt.logarithmicDepthBuffer&&Pe.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Pe.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,vn=!0,Ln=!0)}if(G.isSkinnedMesh){Pe.setOptional(R,G,"bindMatrix"),Pe.setOptional(R,G,"bindMatrixInverse");const rn=G.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Pe.setValue(R,"boneTexture",rn.boneTexture,C))}G.isBatchedMesh&&(Pe.setOptional(R,G,"batchingTexture"),Pe.setValue(R,"batchingTexture",G._matricesTexture,C),Pe.setOptional(R,G,"batchingIdTexture"),Pe.setValue(R,"batchingIdTexture",G._indirectTexture,C),Pe.setOptional(R,G,"batchingColorTexture"),G._colorsTexture!==null&&Pe.setValue(R,"batchingColorTexture",G._colorsTexture,C));const Mn=q.morphAttributes;if((Mn.position!==void 0||Mn.normal!==void 0||Mn.color!==void 0)&&ee.update(G,q,An),(vn||Qt.receiveShadow!==G.receiveShadow)&&(Qt.receiveShadow=G.receiveShadow,Pe.setValue(R,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(xn.envMap.value=Wt,xn.flipEnvMap.value=Wt.isCubeTexture&&Wt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&k.environment!==null&&(xn.envMapIntensity.value=k.environmentIntensity),vn&&(Pe.setValue(R,"toneMappingExposure",x.toneMappingExposure),Qt.needsLights&&pi(xn,Ln),mt&&Z.fog===!0&&Et.refreshFogUniforms(xn,mt),Et.refreshMaterialUniforms(xn,Z,Q,ft,h.state.transmissionRenderTarget[T.id]),Jo.upload(R,ji(Qt),xn,C)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Jo.upload(R,ji(Qt),xn,C),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Pe.setValue(R,"center",G.center),Pe.setValue(R,"modelViewMatrix",G.modelViewMatrix),Pe.setValue(R,"normalMatrix",G.normalMatrix),Pe.setValue(R,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const rn=Z.uniformsGroups;for(let en=0,ii=rn.length;en<ii;en++){const si=rn[en];z.update(si,An),z.bind(si,An)}}return An}function pi(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function un(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(T,k,q){const Z=Vt.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Vt.get(T.texture).__webglTexture=k,Vt.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){const q=Vt.get(T);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0};const Ts=R.createFramebuffer();this.setRenderTarget=function(T,k=0,q=0){U=T,L=k,P=q;let Z=!0,G=null,mt=!1,Ct=!1;if(T){const Wt=Vt.get(T);if(Wt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(R.FRAMEBUFFER,null),Z=!1;else if(Wt.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(Wt.__hasExternalTextures)C.rebindTextures(T,Vt.get(T.texture).__webglTexture,Vt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const jt=T.depthTexture;if(Wt.__boundDepthTexture!==jt){if(jt!==null&&Vt.has(jt)&&(T.width!==jt.image.width||T.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}const le=T.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(Ct=!0);const oe=Vt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(oe[k])?G=oe[k][q]:G=oe[k],mt=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?G=Vt.get(T).__webglMultisampledFramebuffer:Array.isArray(oe)?G=oe[q]:G=oe,F.copy(T.viewport),J.copy(T.scissor),$=T.scissorTest}else F.copy($t).multiplyScalar(Q).floor(),J.copy(vt).multiplyScalar(Q).floor(),$=Jt;if(q!==0&&(G=Ts),Tt.bindFramebuffer(R.FRAMEBUFFER,G)&&Z&&Tt.drawBuffers(T,G),Tt.viewport(F),Tt.scissor(J),Tt.setScissorTest($),mt){const Wt=Vt.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+k,Wt.__webglTexture,q)}else if(Ct){const Wt=Vt.get(T.texture),le=k;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Wt.__webglTexture,q,le)}else if(T!==null&&q!==0){const Wt=Vt.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Wt.__webglTexture,q)}A=-1},this.readRenderTargetPixels=function(T,k,q,Z,G,mt,Ct){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=Vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ht=Ht[Ct]),Ht){Tt.bindFramebuffer(R.FRAMEBUFFER,Ht);try{const Wt=T.texture,le=Wt.format,oe=Wt.type;if(!Kt.textureFormatReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-Z&&q>=0&&q<=T.height-G&&R.readPixels(k,q,Z,G,re.convert(le),re.convert(oe),mt)}finally{const Wt=U!==null?Vt.get(U).__webglFramebuffer:null;Tt.bindFramebuffer(R.FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(T,k,q,Z,G,mt,Ct){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=Vt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ht=Ht[Ct]),Ht)if(k>=0&&k<=T.width-Z&&q>=0&&q<=T.height-G){Tt.bindFramebuffer(R.FRAMEBUFFER,Ht);const Wt=T.texture,le=Wt.format,oe=Wt.type;if(!Kt.textureFormatReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const jt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,jt),R.bufferData(R.PIXEL_PACK_BUFFER,mt.byteLength,R.STREAM_READ),R.readPixels(k,q,Z,G,re.convert(le),re.convert(oe),0);const xe=U!==null?Vt.get(U).__webglFramebuffer:null;Tt.bindFramebuffer(R.FRAMEBUFFER,xe);const Te=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Rp(R,Te,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,jt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,mt),R.deleteBuffer(jt),R.deleteSync(Te),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,q=0){const Z=Math.pow(2,-q),G=Math.floor(T.image.width*Z),mt=Math.floor(T.image.height*Z),Ct=k!==null?k.x:0,Ht=k!==null?k.y:0;C.setTexture2D(T,0),R.copyTexSubImage2D(R.TEXTURE_2D,q,0,0,Ct,Ht,G,mt),Tt.unbindTexture()};const gr=R.createFramebuffer(),eo=R.createFramebuffer();this.copyTextureToTexture=function(T,k,q=null,Z=null,G=0,mt=null){mt===null&&(G!==0?(Ko("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),mt=G,G=0):mt=0);let Ct,Ht,Wt,le,oe,jt,xe,Te,We;const ke=T.isCompressedTexture?T.mipmaps[mt]:T.image;if(q!==null)Ct=q.max.x-q.min.x,Ht=q.max.y-q.min.y,Wt=q.isBox3?q.max.z-q.min.z:1,le=q.min.x,oe=q.min.y,jt=q.isBox3?q.min.z:0;else{const Mn=Math.pow(2,-G);Ct=Math.floor(ke.width*Mn),Ht=Math.floor(ke.height*Mn),T.isDataArrayTexture?Wt=ke.depth:T.isData3DTexture?Wt=Math.floor(ke.depth*Mn):Wt=1,le=0,oe=0,jt=0}Z!==null?(xe=Z.x,Te=Z.y,We=Z.z):(xe=0,Te=0,We=0);const be=re.convert(k.format),Qt=re.convert(k.type);let Ke;k.isData3DTexture?(C.setTexture3D(k,0),Ke=R.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(C.setTexture2DArray(k,0),Ke=R.TEXTURE_2D_ARRAY):(C.setTexture2D(k,0),Ke=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,k.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,k.unpackAlignment);const Ee=R.getParameter(R.UNPACK_ROW_LENGTH),An=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Di=R.getParameter(R.UNPACK_SKIP_PIXELS),vn=R.getParameter(R.UNPACK_SKIP_ROWS),Ln=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,ke.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ke.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,le),R.pixelStorei(R.UNPACK_SKIP_ROWS,oe),R.pixelStorei(R.UNPACK_SKIP_IMAGES,jt);const Pe=T.isDataArrayTexture||T.isData3DTexture,xn=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){const Mn=Vt.get(T),rn=Vt.get(k),en=Vt.get(Mn.__renderTarget),ii=Vt.get(rn.__renderTarget);Tt.bindFramebuffer(R.READ_FRAMEBUFFER,en.__webglFramebuffer),Tt.bindFramebuffer(R.DRAW_FRAMEBUFFER,ii.__webglFramebuffer);for(let si=0;si<Wt;si++)Pe&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Vt.get(T).__webglTexture,G,jt+si),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Vt.get(k).__webglTexture,mt,We+si)),R.blitFramebuffer(le,oe,Ct,Ht,xe,Te,Ct,Ht,R.DEPTH_BUFFER_BIT,R.NEAREST);Tt.bindFramebuffer(R.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(G!==0||T.isRenderTargetTexture||Vt.has(T)){const Mn=Vt.get(T),rn=Vt.get(k);Tt.bindFramebuffer(R.READ_FRAMEBUFFER,gr),Tt.bindFramebuffer(R.DRAW_FRAMEBUFFER,eo);for(let en=0;en<Wt;en++)Pe?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Mn.__webglTexture,G,jt+en):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Mn.__webglTexture,G),xn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,rn.__webglTexture,mt,We+en):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,rn.__webglTexture,mt),G!==0?R.blitFramebuffer(le,oe,Ct,Ht,xe,Te,Ct,Ht,R.COLOR_BUFFER_BIT,R.NEAREST):xn?R.copyTexSubImage3D(Ke,mt,xe,Te,We+en,le,oe,Ct,Ht):R.copyTexSubImage2D(Ke,mt,xe,Te,le,oe,Ct,Ht);Tt.bindFramebuffer(R.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else xn?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(Ke,mt,xe,Te,We,Ct,Ht,Wt,be,Qt,ke.data):k.isCompressedArrayTexture?R.compressedTexSubImage3D(Ke,mt,xe,Te,We,Ct,Ht,Wt,be,ke.data):R.texSubImage3D(Ke,mt,xe,Te,We,Ct,Ht,Wt,be,Qt,ke):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,mt,xe,Te,Ct,Ht,be,Qt,ke.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,mt,xe,Te,ke.width,ke.height,be,ke.data):R.texSubImage2D(R.TEXTURE_2D,mt,xe,Te,Ct,Ht,be,Qt,ke);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ee),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,An),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Di),R.pixelStorei(R.UNPACK_SKIP_ROWS,vn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Ln),mt===0&&k.generateMipmaps&&R.generateMipmap(Ke),Tt.unbindTexture()},this.copyTextureToTexture3D=function(T,k,q=null,Z=null,G=0){return Ko('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,k,q,Z,G)},this.initRenderTarget=function(T){Vt.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),Tt.unbindTexture()},this.resetState=function(){L=0,P=0,U=null,Tt.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}}function Su(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function de(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");return[e,n]}function Me(i,t,e,n,s=.08){for(let r=0;r<16;r++){const o=n()*t,a=n()*e,l=24+n()*(Math.min(t,e)*.28),c=i.createRadialGradient(o,a,2,o,a,l),d=n()>.45;c.addColorStop(0,d?`rgba(255, 244, 224, ${s*.85})`:`rgba(46, 32, 20, ${s*.7})`),c.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=c,i.fillRect(0,0,t,e)}for(let r=0;r<Math.floor(t*e/140);r++){const o=n()*t,a=n()*e,l=1+n()*1.8;i.fillStyle=n()>.5?`rgba(255,250,240,${s*.5})`:`rgba(42,28,16,${s*.48})`,i.fillRect(o,a,l,l)}}function ye(i,t=1,e=1,n=!1){const s=new Ks(i);return s.colorSpace=Ge,s.wrapS=n?jn:xs,s.wrapT=n?jn:xs,s.repeat.set(t,e),s.anisotropy=4,s.needsUpdate=!0,s}function hl(i,t,e,n,s,r){const o=Math.floor(e*.68);i.fillStyle=n,i.fillRect(0,o,t,e-o);const a=16;for(let l=0;l<t;l+=a)i.fillStyle=s,i.fillRect(l,o,2,e-o),i.fillStyle="rgba(255, 250, 240, 0.25)",i.fillRect(l+2,o,2,e-o);i.fillStyle=r,i.fillRect(0,o-8,t,10),i.fillStyle="rgba(54, 34, 18, 0.42)",i.fillRect(0,o+2,t,3),i.fillRect(0,o-9,t,2),i.fillStyle="#6B4C30",i.fillRect(0,e-22,t,22),i.fillStyle="rgba(42, 26, 14, 0.48)",i.fillRect(0,e-23,t,2)}function N1(){const i=Su(4219),t=(()=>{const[et,f]=de(256,256);f.fillStyle="#8E3B2E",f.fillRect(0,0,256,256);const O=8,N=256/O;for(let K=0;K<O;K++){const R=(i()-.5)*18;f.fillStyle=`rgb(${142+R}, ${59+R*.45}, ${46+R*.35})`,f.fillRect(K*N,0,N-1,256),f.strokeStyle="rgba(54, 18, 12, 0.24)",f.lineWidth=1.1;for(let Mt=0;Mt<6;Mt++){const gt=K*N+3+i()*(N-6);f.beginPath(),f.moveTo(gt,0),f.bezierCurveTo(gt+(i()-.5)*4,85,gt+(i()-.5)*4,170,gt,256),f.stroke()}f.fillStyle="rgba(42, 16, 12, 0.55)",f.fillRect(K*N+N-2,0,2,256)}return Me(f,256,256,i,.08),ye(et,2,1)})(),e=(()=>{const[et,f]=de(256,256);f.fillStyle="#C9BCA6",f.fillRect(0,0,256,256);for(let O=0;O<28;O++){const N=i()*256,K=i()*256,R=16+i()*48,Mt=f.createRadialGradient(N,K,2,N,K,R);Mt.addColorStop(0,i()>.4?"rgba(112, 96, 76, 0.24)":"rgba(222, 210, 188, 0.26)"),Mt.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=Mt,f.fillRect(0,0,256,256)}f.strokeStyle="rgba(84, 68, 52, 0.36)",f.lineWidth=1.1;for(let O=0;O<6;O++){let N=i()*256,K=i()*200;f.beginPath(),f.moveTo(N,K);for(let R=0;R<5;R++)N+=(i()-.5)*22,K+=8+i()*16,f.lineTo(N,K);f.stroke()}return f.fillStyle="#735C44",f.fillRect(0,236,256,20),Me(f,256,256,i,.11),ye(et,2,1)})(),n=(()=>{const[et,f]=de(256,256),O=f.createLinearGradient(0,0,0,256);return O.addColorStop(0,"#F0E4CE"),O.addColorStop(1,"#E2D2B4"),f.fillStyle=O,f.fillRect(0,0,256,256),f.fillStyle="#7D5C3C",f.fillRect(0,230,256,26),f.fillStyle="rgba(46, 30, 16, 0.4)",f.fillRect(0,229,256,2),Me(f,256,256,i,.08),ye(et,2,1)})(),s=(()=>{const[et,f]=de(512,512);f.fillStyle="#8F7B64",f.fillRect(0,0,512,512);const O=10,N=512/O;for(let K=0;K<O;K++){const R=K*N,Mt=(i()-.5)*18;f.fillStyle=`rgb(${142+Mt}, ${122+Mt*.8}, ${98+Mt*.6})`,f.fillRect(0,R,512,N-1),f.fillStyle="rgba(54, 42, 30, 0.5)",f.fillRect(0,R+N-2,512,2)}for(let K=0;K<36;K++){const R=i()*512,Mt=i()*512,gt=18+i()*52,Kt=f.createRadialGradient(R,Mt,2,R,Mt,gt);Kt.addColorStop(0,"rgba(196, 186, 168, 0.24)"),Kt.addColorStop(1,"rgba(0,0,0,0)"),f.fillStyle=Kt,f.fillRect(0,0,512,512)}return Me(f,512,512,i,.1),ye(et,2,2)})(),r=(()=>{const[et,f]=de(256,128);f.fillStyle="#7C8E6E",f.fillRect(0,0,256,128);for(let O=0;O<3;O++){const N=10+O*82;f.fillStyle="#6B7D5E",f.fillRect(N,14,72,98),f.strokeStyle="#DFC89E",f.lineWidth=3,f.strokeRect(N+4,18,64,90),f.fillStyle="#D4A14E",f.beginPath(),f.moveTo(N+36,52),f.lineTo(N+44,63),f.lineTo(N+36,74),f.lineTo(N+28,63),f.closePath(),f.fill(),f.fillStyle="#523620",f.beginPath(),f.arc(N+60,62,4,0,Math.PI*2),f.fill()}return Me(f,256,128,i,.08),ye(et,1,1,!0)})(),o=(()=>{const[et,f]=de(256,128);f.fillStyle="#5B3E26",f.fillRect(0,0,256,128);const O=["#A44638","#4E6B7B","#C99B4E","#6B8254","#8B5A42","#D4B67A","#5E4B6B"];for(let N=0;N<2;N++){const K=N===0?58:118;f.fillStyle="#7A5434",f.fillRect(6,K,244,8);let R=12;for(;R<236;){const Mt=10+Math.floor(i()*11),gt=32+Math.floor(i()*16);f.fillStyle=O[Math.floor(i()*O.length)],f.fillRect(R,K-gt,Mt-1,gt),f.strokeStyle="rgba(34, 22, 12, 0.5)",f.strokeRect(R,K-gt,Mt-1,gt),R+=Mt+1}}return Me(f,256,128,i,.07),ye(et,1,1,!0)})(),a=(()=>{const[et,f]=de(256,256);f.fillStyle="#F0E5CE",f.fillRect(0,0,256,256);const O=32;for(let N=0;N<256;N+=O){f.fillStyle="rgba(132, 149, 108, 0.26)",f.fillRect(N+4,0,12,176),f.fillStyle="rgba(196, 152, 86, 0.24)",f.fillRect(N+19,0,4,176);for(let K=18;K<168;K+=36)f.strokeStyle="rgba(92, 110, 68, 0.58)",f.lineWidth=1.4,f.beginPath(),f.moveTo(N+26,K+12),f.quadraticCurveTo(N+29,K,N+26,K-10),f.stroke(),f.fillStyle="rgba(104, 124, 74, 0.62)",f.beginPath(),f.ellipse(N+23,K+2,3.2,1.8,-.5,0,Math.PI*2),f.ellipse(N+29,K-3,3.2,1.8,.5,0,Math.PI*2),f.fill(),f.fillStyle="rgba(162, 68, 52, 0.72)",f.beginPath(),f.arc(N+26,K-10,2.2,0,Math.PI*2),f.fill()}return hl(f,256,256,"#D5D4BC","rgba(84, 88, 66, 0.34)","#B6A888"),Me(f,256,256,i,.07),ye(et,2,1)})(),l=(()=>{const[et,f]=de(256,256);f.fillStyle="#EFE4CF",f.fillRect(0,0,256,256),f.strokeStyle="rgba(108, 132, 148, 0.22)",f.lineWidth=1.4;for(let K=-256;K<512;K+=42)f.beginPath(),f.moveTo(K,0),f.lineTo(K+176,176),f.moveTo(K+176,0),f.lineTo(K,176),f.stroke();const O=6,N=4;for(let K=0;K<N;K++)for(let R=0;R<O;R++){const Mt=(R+K%2*.5)*(256/O),gt=20+K*40;f.fillStyle="rgba(112, 130, 84, 0.65)",f.beginPath(),f.ellipse(Mt-6,gt+4,5,2.5,-.5,0,Math.PI*2),f.ellipse(Mt+6,gt+4,5,2.5,.5,0,Math.PI*2),f.fill();const Kt=(K+R)%2===0?"rgba(98, 126, 148, 0.78)":"rgba(176, 98, 82, 0.72)";f.fillStyle=Kt;for(let Tt=0;Tt<5;Tt++){const Yt=Tt/5*Math.PI*2;f.beginPath(),f.arc(Mt+Math.cos(Yt)*4.2,gt+Math.sin(Yt)*4.2,2.8,0,Math.PI*2),f.fill()}f.fillStyle="#D8A852",f.beginPath(),f.arc(Mt,gt,2.4,0,Math.PI*2),f.fill()}return hl(f,256,256,"#DECBA9","rgba(102, 78, 48, 0.34)","#A8865A"),Me(f,256,256,i,.07),ye(et,2,1)})(),c=(()=>{const[et,f]=de(256,256);f.fillStyle="#B89266",f.fillRect(0,0,256,256);const O=8,N=256/O;for(let K=0;K<O;K++){const R=(i()-.5)*22;f.fillStyle=`rgb(${182+R}, ${144+R*.8}, ${100+R*.6})`,f.fillRect(K*N,0,N-1,256),f.strokeStyle="rgba(72, 46, 22, 0.25)",f.lineWidth=1.1;for(let Mt=0;Mt<6;Mt++){const gt=K*N+4+i()*(N-8);f.beginPath(),f.moveTo(gt,0),f.quadraticCurveTo(gt+(i()-.5)*5,128,gt,256),f.stroke()}i()>.5&&(f.fillStyle="rgba(74, 46, 22, 0.38)",f.beginPath(),f.ellipse(K*N+N*.5,40+i()*170,3.5,6,0,0,Math.PI*2),f.fill()),f.fillStyle="rgba(54, 34, 16, 0.52)",f.fillRect(K*N+N-2,0,2,256)}return f.fillStyle="#624328",f.fillRect(0,232,256,24),Me(f,256,256,i,.08),ye(et,2,1)})(),d=(()=>{const[et,f]=de(256,256);f.fillStyle="#ECDDC2",f.fillRect(0,0,256,256);for(let O=16;O<170;O+=32)for(let N=16;N<256;N+=32)f.strokeStyle="rgba(154, 114, 62, 0.38)",f.lineWidth=1.4,f.beginPath(),f.moveTo(N,O-10),f.lineTo(N+10,O),f.lineTo(N,O+10),f.lineTo(N-10,O),f.closePath(),f.stroke(),f.fillStyle="rgba(148, 72, 54, 0.45)",f.beginPath(),f.arc(N,O,2.5,0,Math.PI*2),f.fill();return hl(f,256,256,"#D9C5A2","rgba(92, 68, 42, 0.34)","#9A784E"),Me(f,256,256,i,.07),ye(et,2,1)})(),u=(()=>{const[et,f]=de(512,512);f.fillStyle="#B48A5E",f.fillRect(0,0,512,512);const O=10,N=512/O;for(let K=0;K<O;K++){const R=K*N,Mt=(i()-.5)*20;f.fillStyle=`rgb(${178+Mt}, ${136+Mt*.8}, ${92+Mt*.6})`,f.fillRect(0,R,512,N-1);const gt=60+i()*390;f.fillStyle="rgba(62, 38, 18, 0.48)",f.fillRect(gt,R,2,N),f.strokeStyle="rgba(84, 54, 28, 0.2)",f.lineWidth=1.2;for(let Kt=0;Kt<5;Kt++){const Tt=R+6+i()*(N-12);f.beginPath(),f.moveTo(0,Tt),f.quadraticCurveTo(256,Tt+(i()-.5)*6,512,Tt),f.stroke()}i()>.55&&(f.fillStyle="rgba(82, 50, 24, 0.36)",f.beginPath(),f.ellipse(40+i()*430,R+N*.5,6,3,0,0,Math.PI*2),f.fill()),f.fillStyle="rgba(58, 36, 18, 0.5)",f.fillRect(0,R+N-2,512,2)}return Me(f,512,512,i,.08),ye(et,3,2)})();function p(et){return(et+34)/68*1024}function m(et){return(et+29)/58*1024}function _(et){const[f,O]=de(1024,1024),N=Su(et?9921:7713);O.fillStyle=et?"#E4ECF0":"#6E804B",O.fillRect(0,0,1024,1024);for(let R=0;R<120;R++){const Mt=N()*1024,gt=N()*1024,Kt=45+N()*135,Tt=O.createRadialGradient(Mt,gt,4,Mt,gt,Kt);if(et){const Yt=["rgba(202, 216, 228, 0.24)","rgba(252, 253, 255, 0.36)","rgba(182, 198, 212, 0.18)"];Tt.addColorStop(0,Yt[Math.floor(N()*Yt.length)])}else{const Yt=["rgba(134, 150, 82, 0.26)","rgba(84, 102, 54, 0.28)","rgba(166, 150, 88, 0.22)","rgba(104, 124, 68, 0.22)"];Tt.addColorStop(0,Yt[Math.floor(N()*Yt.length)])}Tt.addColorStop(1,"rgba(0,0,0,0)"),O.fillStyle=Tt,O.fillRect(0,0,1024,1024)}function K(R,Mt,gt,Kt,Tt=.92){O.save(),O.translate(p(R),m(Mt)),O.scale(1,Kt/gt*(68/58));const Yt=gt/68*1024,Vt=O.createRadialGradient(0,0,Yt*.38,0,0,Yt);et?(Vt.addColorStop(0,`rgba(206, 212, 214, ${Tt})`),Vt.addColorStop(.72,`rgba(216, 222, 226, ${Tt*.72})`),Vt.addColorStop(1,"rgba(216, 222, 226, 0)")):(Vt.addColorStop(0,`rgba(192, 170, 138, ${Tt})`),Vt.addColorStop(.7,`rgba(182, 160, 128, ${Tt*.74})`),Vt.addColorStop(1,"rgba(182, 160, 128, 0)")),O.fillStyle=Vt,O.beginPath(),O.arc(0,0,Yt,0,Math.PI*2),O.fill(),O.restore()}K(.4,5.1,8.8,3.6,.95),K(.3,9.8,3.2,4.4,.85),K(-8.6,1,3.2,6.2,.92),K(-6.2,4.8,3.8,2.8,.85);for(let R=0;R<650;R++){const Mt=-10.5+N()*20.5,gt=-2.5+N()*12;if(!(gt>2.4&&gt<8.4&&Mt>-8.5&&Mt<8.2||Mt>-10.8&&Mt<-6.4&&gt>-3.5&&gt<6.5))continue;const Tt=p(Mt),Yt=m(gt),Vt=1+N()*2.2;O.fillStyle=et?N()>.5?"rgba(156, 164, 170, 0.42)":"rgba(245, 250, 254, 0.55)":N()>.5?"rgba(136, 114, 86, 0.45)":"rgba(222, 206, 178, 0.48)",O.beginPath(),O.ellipse(Tt,Yt,Vt,Vt*.72,N()*Math.PI,0,Math.PI*2),O.fill()}for(let R=0;R<720;R++){const Mt=N()*1024,gt=N()*1024;if(et)O.strokeStyle="rgba(148, 146, 138, 0.28)",O.lineWidth=1,O.beginPath(),O.moveTo(Mt,gt),O.lineTo(Mt+(N()-.5)*4,gt-3-N()*4),O.stroke();else if(O.strokeStyle=N()>.45?"rgba(66, 82, 40, 0.42)":"rgba(148, 164, 90, 0.42)",O.lineWidth=1.3,O.beginPath(),O.moveTo(Mt,gt),O.lineTo(Mt+(N()-.5)*5,gt-4-N()*6),O.stroke(),N()>.9){const Kt=["#F6E6A2","#FAF6EC","#9AB4D2","#E29E84"][Math.floor(N()*4)];O.fillStyle=Kt,O.beginPath(),O.arc(Mt,gt-5,1.8,0,Math.PI*2),O.fill()}}return Me(O,1024,1024,N,et?.05:.07),ye(f,1,1,!0)}const M=_(!1),g=_(!0),h=(()=>{const[et,f]=de(256,128);f.fillStyle="#534F47",f.fillRect(0,0,256,128);for(let O=0;O<3;O++){let N=O%2*-18;for(;N<256;){const K=28+i()*26,R=36+(i()-.5)*6,Mt=O*42+3,gt=110+Math.floor((i()-.5)*34);f.fillStyle=`rgb(${gt}, ${gt-4}, ${gt-10})`,f.beginPath(),f.roundRect(N+2,Mt,K-4,R,6),f.fill(),f.strokeStyle="rgba(38, 34, 28, 0.55)",f.lineWidth=2,f.stroke(),N+=K}}return Me(f,256,128,i,.07),ye(et,4,1)})(),v=(()=>{const[et,f]=de(256,128),O=["#9A4436","#E5D6BC","#4C5F6B","#C79B58","#E5D6BC","#7A8258","#9A4436"],N=256/16;for(let K=0;K<16;K++)f.fillStyle=O[K%O.length],f.fillRect(K*N,0,N+1,128);for(let K=0;K<128;K+=4)f.fillStyle=K%8===0?"rgba(255,248,236,0.18)":"rgba(42,28,18,0.16)",f.fillRect(0,K,256,2);return Me(f,256,128,i,.07),ye(et,1,1)})(),E=(()=>{const[et,f]=de(256,256);f.fillStyle="#966A42",f.fillRect(0,0,256,256);for(let O=0;O<42;O++){f.strokeStyle=i()>.5?"rgba(54, 34, 16, 0.28)":"rgba(192, 148, 100, 0.22)",f.lineWidth=1.5;const N=i()*256;f.beginPath(),f.moveTo(0,N),f.quadraticCurveTo(128,N+(i()-.5)*10,256,N),f.stroke()}return Me(f,256,256,i,.08),ye(et,1,1)})(),x=(()=>{const[et,f]=de(256,256);f.fillStyle="#5F422A",f.fillRect(0,0,256,256);for(let O=0;O<36;O++){f.strokeStyle="rgba(28, 16, 8, 0.32)",f.lineWidth=1.6;const N=i()*256;f.beginPath(),f.moveTo(0,N),f.lineTo(256,N+(i()-.5)*6),f.stroke()}return Me(f,256,256,i,.08),ye(et,1,1)})(),I=(()=>{const[et,f]=de(256,256),O=8,N=256/O,K=["#A54A3A","#EFE3CE","#C98A54","#E5D3B3"];for(let R=0;R<O;R++)for(let Mt=0;Mt<O;Mt++)f.fillStyle=(Mt+R)%2===0?K[0]:K[(Mt+R*2)%2===0?1:3],(Mt*3+R)%5===0&&(f.fillStyle=K[2]),f.fillRect(Mt*N,R*N,N,N),f.strokeStyle="rgba(65, 36, 24, 0.28)",f.strokeRect(Mt*N,R*N,N,N);return Me(f,256,256,i,.07),ye(et,1,1)})(),L=(()=>{const[et,f]=de(128,128);f.fillStyle="#F5EBDA",f.fillRect(0,0,128,128),f.fillStyle="rgba(168, 66, 52, 0.65)";for(let O=0;O<128;O+=16)f.fillRect(O,0,8,128),f.fillRect(0,O,128,8);return Me(f,128,128,i,.06),ye(et,1,1)})(),P=(()=>{const[et,f]=de(128,256);f.fillStyle="#EAE4D8",f.fillRect(0,0,128,256);for(let O=0;O<48;O++){const N=i()*256,K=i()*110,R=10+i()*28;f.fillStyle=i()>.35?"rgba(54, 48, 42, 0.72)":"rgba(130, 114, 92, 0.45)",f.fillRect(K,N,R,2+i()*3)}return Me(f,128,256,i,.06),ye(et,1,2)})(),U=(()=>{const[et,f]=de(256,256);f.fillStyle="#6A7D43",f.fillRect(0,0,256,256);const O=["#7E934E","#B4A54E","#566835","#93A259","#C8AC54"];for(let N=0;N<240;N++)f.fillStyle=O[Math.floor(i()*O.length)],f.beginPath(),f.ellipse(i()*256,i()*256,6+i()*10,4+i()*7,i()*Math.PI,0,Math.PI*2),f.fill();return Me(f,256,256,i,.08),ye(et,1,1)})(),A=(()=>{const[et,f]=de(256,256);f.fillStyle="#CFD9DD",f.fillRect(0,0,256,256);const O=["#EBF2F6","#B7C6CE","#94A39B","#DCE6EB"];for(let N=0;N<200;N++)f.fillStyle=O[Math.floor(i()*O.length)],f.beginPath(),f.ellipse(i()*256,i()*256,7+i()*10,5+i()*7,i()*Math.PI,0,Math.PI*2),f.fill();return Me(f,256,256,i,.06),ye(et,1,1)})(),b=(()=>{const[et,f]=de(256,256);f.fillStyle="#364A34",f.fillRect(0,0,256,256);const O=["#2B3D2A","#445C3E","#4F6946","#253524"];for(let N=0;N<240;N++)f.fillStyle=O[Math.floor(i()*O.length)],f.beginPath(),f.ellipse(i()*256,i()*256,5+i()*9,3+i()*5,i()*Math.PI,0,Math.PI*2),f.fill();return Me(f,256,256,i,.07),ye(et,1,1)})(),F=(()=>{const[et,f]=de(256,256);f.fillStyle="#4B5E52",f.fillRect(0,0,256,256);const O=["#DCE6EC","#EFF5F8","#3B4F42","#BACAD2"];for(let N=0;N<240;N++)f.fillStyle=O[Math.floor(i()*O.length)],f.beginPath(),f.ellipse(i()*256,i()*256,6+i()*10,4+i()*6,i()*Math.PI,0,Math.PI*2),f.fill();return Me(f,256,256,i,.06),ye(et,1,1)})(),J=(()=>{const[et,f]=de(128,128);return f.fillStyle="#333438",f.fillRect(0,0,128,128),Me(f,128,128,i,.12),ye(et,1,1)})(),$=(()=>{const[et,f]=de(256,256);f.fillStyle="#4B3E35",f.fillRect(0,0,256,256);for(let O=0;O<8;O++){const N=O*32;for(let K=0;K<8;K++){const R=K*32+O%2*16-16,Mt=(i()-.5)*18;f.fillStyle=`rgb(${78+Mt}, ${64+Mt*.8}, ${55+Mt*.7})`,f.fillRect(R,N,30,30),f.strokeStyle="rgba(26, 20, 16, 0.52)",f.strokeRect(R,N,30,30)}}return Me(f,256,256,i,.08),ye(et,2,2)})(),rt=(()=>{const[et,f]=de(256,256);return f.fillStyle="#E6EEF2",f.fillRect(0,0,256,256),Me(f,256,256,i,.06),ye(et,1,1)})(),ot=(()=>{const[et,f]=de(128,128);return f.fillStyle="#B89468",f.fillRect(0,0,128,128),f.fillStyle="#9C7A52",f.fillRect(0,58,128,12),f.strokeStyle="rgba(66, 46, 24, 0.48)",f.lineWidth=3,f.strokeRect(2,2,124,124),Me(f,128,128,i,.1),ye(et,1,1)})(),st=(()=>{const[et,f]=de(128,96);return f.fillStyle="#D9E4E8",f.fillRect(0,0,128,54),f.fillStyle="#849A5C",f.fillRect(0,54,128,42),f.fillStyle="#963C2E",f.fillRect(46,42,34,24),f.fillStyle="#4A3C32",f.beginPath(),f.moveTo(40,44),f.lineTo(63,26),f.lineTo(86,44),f.fill(),f.fillStyle="#F2E8D5",f.fillRect(58,50,8,8),Me(f,128,96,i,.08),ye(et,1,1,!0)})(),ft=(()=>{const[et,f]=de(128,128),O=f.createRadialGradient(64,64,6,64,64,58);O.addColorStop(0,"rgba(28, 18, 10, 0.52)"),O.addColorStop(.6,"rgba(28, 18, 10, 0.24)"),O.addColorStop(1,"rgba(28, 18, 10, 0)"),f.fillStyle=O,f.fillRect(0,0,128,128);const N=new Ks(et);return N.colorSpace=Ge,N})(),Q=(()=>{const[et,f]=de(256,256);f.fillStyle="#8FA07F",f.fillRect(0,0,256,256),f.strokeStyle="#53432E",f.lineWidth=6,f.strokeRect(18,18,220,220),f.fillStyle="#D5B57B",f.fillRect(28,28,200,200),f.strokeStyle="#6E7F5E",f.lineWidth=4,f.strokeRect(36,36,184,184),f.strokeStyle="#4B3624",f.lineWidth=2.5,f.beginPath(),f.moveTo(128,198),f.quadraticCurveTo(116,140,128,72),f.stroke(),f.fillStyle="#5E784B";for(const[O,N,K]of[[104,154,-.6],[152,154,.6],[96,118,-.5],[160,118,.5]])f.save(),f.translate(O,N),f.rotate(K),f.beginPath(),f.ellipse(0,0,20,9,0,0,Math.PI*2),f.fill(),f.stroke(),f.restore();f.fillStyle="#B8543A";for(let O=0;O<6;O++){const N=O/6*Math.PI*2;f.beginPath(),f.arc(128+Math.cos(N)*16,86+Math.sin(N)*16,12,0,Math.PI*2),f.fill(),f.stroke()}return f.fillStyle="#E5B85B",f.beginPath(),f.arc(128,86,11,0,Math.PI*2),f.fill(),f.stroke(),f.fillStyle="#38312B",f.fillRect(4,52,30,10),f.fillRect(4,192,30,10),Me(f,256,256,i,.1),ye(et,1,1,!0)})(),Rt=(()=>{const[et,f]=de(256,256);f.fillStyle="#B6844E",f.fillRect(0,0,256,256);for(let O=0;O<5;O++){const N=O*51;f.fillStyle=O%2===0?"rgba(138, 92, 46, 0.25)":"rgba(232, 188, 130, 0.18)",f.fillRect(0,N,256,51),f.strokeStyle="rgba(54, 34, 18, 0.55)",f.lineWidth=2,f.beginPath(),f.moveTo(0,N),f.lineTo(256,N),f.stroke();for(let K=0;K<6;K++){f.strokeStyle="rgba(66, 42, 20, 0.22)",f.lineWidth=1.2,f.beginPath();const R=N+8+K*7;f.moveTo(0,R),f.bezierCurveTo(85,R+(i()-.5)*8,170,R+(i()-.5)*8,256,R),f.stroke()}}for(const[O,N,K]of[[68,84,24],[185,166,18],[142,58,14]])f.strokeStyle="rgba(58, 36, 18, 0.34)",f.lineWidth=3,f.beginPath(),f.arc(O,N,K,0,Math.PI*2),f.stroke();for(let O=0;O<18;O++){f.strokeStyle="rgba(48, 28, 14, 0.38)",f.lineWidth=1.2;const N=20+i()*210,K=15+i()*220;f.beginPath(),f.moveTo(N,K),f.lineTo(N+(i()-.5)*28,K+(i()-.5)*14),f.stroke()}return Me(f,256,256,i,.11),ye(et,1,1)})(),kt=(()=>{const[et,f]=de(256,256);f.fillStyle="#332E2A",f.fillRect(0,0,256,256),f.strokeStyle="#534B44",f.lineWidth=5,f.strokeRect(14,14,228,228),f.strokeStyle="#201C19",f.lineWidth=3,f.strokeRect(22,22,212,212);for(let O=0;O<420;O++)f.fillStyle=i()>.5?"rgba(110, 96, 84, 0.16)":"rgba(16, 12, 10, 0.28)",f.fillRect(i()*256,i()*256,2+i()*4,2+i()*4);return f.strokeStyle="rgba(118, 106, 94, 0.42)",f.lineWidth=2.5,f.beginPath(),f.ellipse(128,128,56,36,0,0,Math.PI*2),f.stroke(),Me(f,256,256,i,.08),ye(et,1,1,!0)})(),$t=(()=>{const[et,f]=de(256,160);f.fillStyle="#5B3A24",f.fillRect(0,0,256,160),f.strokeStyle="#2D1A0E",f.lineWidth=6,f.strokeRect(4,4,248,152),f.fillStyle="#D8C59E",f.fillRect(18,20,118,92),f.strokeStyle="rgba(92, 68, 42, 0.45)",f.lineWidth=2;for(let N=22;N<136;N+=6)f.beginPath(),f.moveTo(N,20),f.lineTo(N,112),f.stroke();for(let N=24;N<112;N+=6)f.beginPath(),f.moveTo(18,N),f.lineTo(136,N),f.stroke();const O=f.createLinearGradient(148,22,238,96);O.addColorStop(0,"#FFE394"),O.addColorStop(1,"#F2A83B"),f.fillStyle=O,f.fillRect(148,24,90,56),f.strokeStyle="#382212",f.lineWidth=3,f.strokeRect(148,24,90,56),f.strokeStyle="#4E2E14",f.lineWidth=1.5;for(let N=156;N<=230;N+=8)f.beginPath(),f.moveTo(N,48),f.lineTo(N,58),f.stroke();f.strokeStyle="#B83024",f.lineWidth=2.5,f.beginPath(),f.moveTo(192,26),f.lineTo(192,78),f.stroke();for(const N of[46,108,170,218])f.fillStyle="#C99A49",f.beginPath(),f.arc(N,134,11,0,Math.PI*2),f.fill(),f.strokeStyle="#3A2412",f.lineWidth=2,f.stroke();return Me(f,256,160,i,.06),ye(et,1,1,!0)})(),vt=(()=>{const[et,f]=de(256,160);f.fillStyle="#5C7485",f.fillRect(0,0,256,160),f.strokeStyle="rgba(32, 42, 50, 0.45)",f.lineWidth=2;for(const O of[40,80,120])f.beginPath(),f.moveTo(0,O),f.lineTo(256,O),f.stroke();return f.strokeStyle="#D5BC88",f.lineWidth=3,f.strokeRect(16,16,224,128),f.fillStyle="#2B2622",f.fillRect(42,0,16,135),f.fillRect(198,0,16,135),f.beginPath(),f.arc(128,48,12,0,Math.PI*2),f.fill(),Me(f,256,160,i,.1),ye(et,1,1,!0)})(),Jt=(()=>{const[et,f]=de(256,160);f.clearRect(0,0,256,160);const O=["#8F3B2E","#D5B57B","#5E7552","#4F697A","#C88D48","#E2D4B8","#8F3B2E","#5E7552"];for(let K=0;K<O.length;K++){const R=120-K*13,Mt=72-K*7.8;if(R<=6||Mt<=4)break;f.fillStyle=O[K],f.beginPath(),f.ellipse(128,80,R,Mt,0,0,Math.PI*2),f.fill(),f.strokeStyle="rgba(54, 34, 18, 0.42)",f.lineWidth=2,f.setLineDash([5,3]),f.stroke(),f.setLineDash([])}const N=new Ks(et);return N.colorSpace=Ge,N.needsUpdate=!0,N})(),V=(()=>{const[et,f]=de(128,128);f.fillStyle="#9C4B3B",f.fillRect(0,0,128,128),f.strokeStyle="rgba(242, 224, 198, 0.45)",f.lineWidth=2;for(let O=8;O<128;O+=16)for(let N=0;N<128;N+=16)f.beginPath(),f.moveTo(N,O),f.lineTo(N+8,O+6),f.lineTo(N+16,O),f.stroke();return Me(f,128,128,i,.08),ye(et,2,2)})(),_t=(()=>{const[et,f]=de(128,160);f.fillStyle="#5C3D24",f.fillRect(0,0,128,160),f.fillStyle="#F2E8D2",f.fillRect(14,14,100,132),f.strokeStyle="#9B8768",f.lineWidth=2,f.strokeRect(20,20,88,120),f.strokeStyle="#4B633C",f.lineWidth=2.5,f.beginPath(),f.moveTo(64,132),f.quadraticCurveTo(56,86,66,38),f.stroke(),f.fillStyle="#658050";for(const[O,N,K]of[[50,102,-.6],[76,94,.6],[48,72,-.5],[78,66,.5]])f.save(),f.translate(O,N),f.rotate(K),f.beginPath(),f.ellipse(0,0,12,5,0,0,Math.PI*2),f.fill(),f.restore();f.fillStyle="#C4503B";for(const[O,N]of[[66,38],[54,48],[76,50],[62,58]])f.beginPath(),f.arc(O,N,6,0,Math.PI*2),f.fill();return Me(f,128,160,i,.08),ye(et,1,1,!0)})(),Xt=(()=>{const[et,f]=de(256,256);f.fillStyle="#6E695E",f.fillRect(0,0,256,256);for(let O=0;O<8;O++){const N=O*32,K=O%2*20;for(let R=-1;R<7;R++){const Mt=R*42+K,gt=110+Math.floor(i()*44);f.fillStyle=`rgb(${gt}, ${gt-4}, ${gt-10})`,f.beginPath(),f.roundRect(Mt+2,N+2,38,28,6),f.fill(),f.strokeStyle="rgba(42, 36, 28, 0.55)",f.lineWidth=2,f.stroke(),i()>.65&&(f.fillStyle="rgba(92, 118, 62, 0.45)",f.beginPath(),f.arc(Mt+12+i()*18,N+24,6+i()*6,0,Math.PI*2),f.fill())}}return Me(f,256,256,i,.1),ye(et,2,1)})(),Lt=(()=>{const[et,f]=de(64,64),O=f.createLinearGradient(0,0,0,64);O.addColorStop(0,"rgba(30, 18, 8, 0.42)"),O.addColorStop(.5,"rgba(30, 18, 8, 0.14)"),O.addColorStop(1,"rgba(30, 18, 8, 0)"),f.fillStyle=O,f.fillRect(0,0,64,64);const N=new Ks(et);return N.colorSpace=Ge,N})(),ne=(()=>{const[et,f]=de(128,128),O=f.createRadialGradient(64,64,2,64,64,60);O.addColorStop(0,"rgba(255, 240, 195, 0.95)"),O.addColorStop(.35,"rgba(255, 192, 92, 0.45)"),O.addColorStop(1,"rgba(255, 160, 60, 0)"),f.fillStyle=O,f.fillRect(0,0,128,128);const N=new Ks(et);return N.colorSpace=Ge,N})();return{faluRed:t,wornPlaster:e,cleanPlaster:n,dustyFloor:s,allmogeCupboard:r,bookshelfTex:o,kitchenWallpaper:a,bedroomWallpaper:l,workshopWall:c,entryWallpaper:d,pineFloor:u,summerTerrain:M,winterTerrain:g,stoneFoundation:h,ragRug:v,woodFurniture:E,darkWood:x,quilt:I,curtainCheck:L,birchBark:P,birchFoliage:U,snowFoliage:A,spruceFoliage:b,snowSpruce:F,castIron:J,roofShingle:$,snowRoof:rt,cardboard:ot,cottageArt:st,contactShadow:ft,allmogePanel:Q,workbenchTop:Rt,castIronRelief:kt,radioFront:$t,hallChestBlue:vt,braidedRug:Jt,knittedThrow:V,botanicalPrint:_t,mossyStone:Xt,aoStrip:Lt,glowHalo:ne}}class Zr{constructor(t,e,n,s,r,o=.52){_e(this,"group",new ie);_e(this,"mesh");_e(this,"material");_e(this,"shadowMesh");_e(this,"shadowMat");_e(this,"textures",new Map);_e(this,"currentKey","");_e(this,"frame",0);_e(this,"accum",0);_e(this,"flipX",!1);_e(this,"playbackRate",1);_e(this,"craftOnTop",!1);_e(this,"currentTint",new qt(16777215));for(const[d,u]of Object.entries(e)){const p=t.load(u.url);p.colorSpace=Ge,p.wrapS=jn,p.wrapT=jn,p.minFilter=mn,p.magFilter=mn,p.generateMipmaps=!1;const m=.5/(u.frames*256);p.repeat.set(1/u.frames-m*2,1),p.offset.set(m,0),this.textures.set(d,{tex:p,def:u})}const a=new pn(s,s);a.translate(0,s*.43,0);const l=this.textures.get(n);this.currentKey=n,this.material=new De({map:l.tex,color:16777215,alphaTest:.35,transparent:!0,depthWrite:!0,side:wn}),this.mesh=new Nt(a,this.material),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.group.add(this.mesh);const c=new pn(o*2,o*1.38);c.rotateX(-Math.PI/2),this.shadowMat=new De({map:r,transparent:!0,depthWrite:!1,opacity:.82,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.shadowMesh=new Nt(c,this.shadowMat),this.shadowMesh.position.y=.014,this.group.add(this.shadowMesh)}setPlaybackRate(t){this.playbackRate=t}getAnim(){return this.currentKey}getFrame(){return this.frame}setAnim(t){if(this.currentKey===t)return;const e=this.textures.get(t);e&&(this.currentKey=t,this.frame=0,this.accum=0,this.material.map=e.tex,this.applyUV())}setCraftOnTop(t){this.craftOnTop!==t&&(this.craftOnTop=t,t?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!0,this.mesh.renderOrder=15):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setDrawOnTop(t){this.material.depthTest===!t&&this.mesh.renderOrder===(t?6:0)||(this.material.depthTest=!t,this.mesh.renderOrder=t?6:0)}setFlipX(t){this.flipX!==t&&(this.flipX=t,this.mesh.scale.x=t?-1:1)}setLighting(t,e,n){const s=Math.min(1,n*6);this.currentTint.lerp(t,s),this.material.color.copy(this.currentTint),this.shadowMat.opacity+=(e-this.shadowMat.opacity)*s}applyUV(){const t=this.textures.get(this.currentKey);if(!t)return;const e=t.def.frames,n=.5/(e*256);t.tex.repeat.set(1/e-n*2,1),t.tex.offset.set(this.frame/e+n,0)}update(t,e){const n=this.textures.get(this.currentKey);if(n){this.accum+=t*this.playbackRate;const s=1/n.def.fps;this.accum>=s&&(this.accum%=s,!(n.def.loop!==!1)&&this.frame>=n.def.frames-1?this.frame=n.def.frames-1:(this.frame=(this.frame+1)%n.def.frames,this.applyUV()))}this.mesh.quaternion.copy(e.quaternion)}}function bu(i,t){i.setCraftOnTop(t)}const F1={craft_wood:{url:"./sprites/player-craft-wood-strip.webp",frames:4,fps:6.2},craft_electronics:{url:"./sprites/player-craft-electronics-strip.webp",frames:4,fps:5},craft_textile:{url:"./sprites/player-craft-textile-strip.webp",frames:4,fps:5.2},craft_items:{url:"./sprites/player-craft-items-strip.webp",frames:4,fps:5.4}},O1=new Nc({color:3876632,transparent:!0,opacity:.34});function Bt(i,t=16777215,e=.92,n=.02){return new qs({map:i??void 0,color:t,roughness:e,metalness:n})}function B(i,t,e,n,s=0,r=0,o=0,a=!0,l=!0,c=!0){const d=new bs(i,t,e),u=new Nt(d,n);return u.position.set(s,r,o),u.castShadow=l,u.receiveShadow=c,a&&u.add(new r0(new _d(d),O1)),u}function ut(i,t,e,n,s,r=0,o=0,a=0,l=!0){const c=new Nt(new pa(i,t,e,n),s);return c.position.set(r,o,a),c.castShadow=l,c.receiveShadow=!0,c}function B1(i,t){const e=new ie,n=[],s=[],r=[],o=[],a=[],l=[];let c=null,d=null;const u=[],p=[],m=[],_=[];let M=new Set,g=0,h=0;const v=[];let E=0;function x(S,H=1,w=1){const X=t.load(S);return X.colorSpace=Ge,X.wrapS=xs,X.wrapT=xs,X.repeat.set(H,w),X.anisotropy=4,X}function I(S,H,w,X,nt,j,yt,bt=0){const ht=t.load(H);ht.colorSpace=Ge,ht.minFilter=mn,ht.magFilter=mn;const W=new Nt(new pn(j,yt),new qs({map:ht,alphaTest:.25,transparent:!0,roughness:.88,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2}));W.position.set(w,X,nt),W.rotation.y=bt,S.add(W)}const L=x("./sprites/rooms/floor-base.webp",2.4,2.4),P=x("./sprites/rooms/floor-upgraded.webp",2.4,2.4),U=x("./sprites/rooms/wall-base.webp",1.4,1),A=x("./sprites/rooms/wall-t1.webp",1.4,1),b=x("./sprites/rooms/wall-kitchen-t2.webp",1.5,1),F=x("./sprites/rooms/wall-bedroom-t2.webp",1.6,1),J=x("./sprites/rooms/wall-workshop-t2.webp",1.5,1),$=x("./sprites/rooms/wall-hall-t2.webp",1.3,1),rt=x("./sprites/rooms/wall-exterior-falu.webp",2.2,1),ot=t.load("./sprites/props/trasmatta.webp");ot.colorSpace=Ge;const st=new qs({map:ot,alphaTest:.2,transparent:!0,roughness:.95,metalness:0}),ft=Bt(i.summerTerrain,16777215,.96,0),Q=Bt(i.stoneFoundation,16777215,.95,0),Rt=Bt(rt,16777215,.92,0),kt=Bt(null,15722197,.9,0),$t=Bt(i.woodFurniture,14204569,.92,0),vt=Bt(i.woodFurniture,16777215,.9,.02),Jt=Bt(i.woodFurniture,12100488,.94,0),V=Bt(i.darkWood,16777215,.92,.02),_t=Bt(i.woodFurniture,10070411,.9,0),Xt=Bt(i.hallChestBlue,16777215,.9,0),Lt=Bt(i.allmogePanel,16777215,.88,.02),ne=Bt(i.workbenchTop,16777215,.9,.02),et=Bt(i.castIronRelief,16777215,.82,.12);Bt(i.radioFront,16777215,.82,.04);const f=Bt(i.knittedThrow,16777215,.96,0),O=Bt(i.botanicalPrint,16777215,.88,0),N=Bt(i.mossyStone,16777215,.95,0),K=new qs({map:i.braidedRug,alphaTest:.15,transparent:!0,roughness:.95}),R=new De({map:i.aoStrip,transparent:!0,depthWrite:!1,opacity:.85});function Mt(S,H,w,X,nt,j,yt=.56){const bt=new Nt(new pn(nt*2,j*2),new De({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:yt}));bt.rotation.x=-Math.PI/2,bt.position.set(H,w+.01,X),S.add(bt)}function gt(S,H,w,X,nt,j,yt,bt=!1,ht){const W=bt?.3:.42,ct=new De({color:bt?13946308:16446955,transparent:!0,opacity:W,depthWrite:!1});for(let St=0;St<nt;St++){const Gt=new Nt(new Ze(j*(.75+St*.12),8,6),ct.clone());Gt.position.set(H,w,X),S.add(Gt),l.push({mesh:Gt,baseX:H,baseY:w,baseZ:X,phase:St*(1/nt),speed:bt?.24:.38,maxRise:yt,baseOpacity:W,tag:ht})}}function Kt(S,H,w,X,nt=1.6){const j=new hd(new Ic({map:i.glowHalo,transparent:!0,blending:ta,depthWrite:!1,opacity:0}));j.position.set(H,w,X),j.scale.set(nt,nt,1),S.add(j),v.push(j)}const Tt=Bt(i.woodFurniture,13806702,.9,0),Yt=Bt(i.castIron,16777215,.84,.1),Vt=Bt(i.castIron,9341830,.92,.06),C=Bt(i.quilt,16777215,.94,0),y=Bt(i.curtainCheck,16777215,.92,0),Y=Bt(i.birchBark,16777215,.92,0),at=Bt(i.birchFoliage,16777215,.94,0),pt=Bt(i.spruceFoliage,16777215,.94,0),it=Bt(i.roofShingle,16777215,.93,0),Zt=Bt(null,12086587,.68,.18),Et=Bt(null,9344668,.72,.18),wt=Bt(null,13212748,.62,.22),ae=Bt(null,15919576,.94,0),xt=Bt(null,9209724,.96,0),It=Bt(null,7570532,.95,0),te=Bt(null,11952190,.88,.02),ee=Bt(null,4549501,.45,.12),zt=Bt(null,10369582,.84,.08),ge=new qs({color:8825018,roughness:.45,metalness:.04,transparent:!0,opacity:.82}),re=Bt(U,16777215,.94,0),ve=Bt(U,16777215,.94,0),z=Bt(U,16777215,.94,0),At=Bt(U,16777215,.94,0),tt=Bt(L,16777215,.94,0),lt=Bt(L,16777215,.94,0),Ft=Bt(L,16777215,.94,0),Pt=new Nt(new pn(68,58),ft);Pt.rotation.x=-Math.PI/2,Pt.receiveShadow=!0,Pt.userData.walkable=!0,e.add(Pt),n.push(Pt);const ce=t.load("./sprites/horizon-summer.webp");ce.colorSpace=Ge;const Ve=t.load("./sprites/horizon-winter.webp");Ve.colorSpace=Ge;const qe=new De({map:ce,fog:!1,color:16777215}),we=new Nt(new pn(88,34),qe);we.position.set(0,5.2,-24.5),we.rotation.x=.16,e.add(we);const cn=Bt(null,7307854,.96,0),Pn=new Nt(new Ze(18,20,12),cn);Pn.scale.set(2,.26,.9),Pn.position.set(-19,-1.5,-20),e.add(Pn);const Es=new Nt(new Ze(20,20,12),cn);Es.scale.set(2.1,.25,.95),Es.position.set(0,-1.7,-21.5),e.add(Es);const ws=new Nt(new Ze(19,20,12),cn);ws.scale.set(2,.27,.9),ws.position.set(19,-1.5,-20.5),e.add(ws);const dt=.28;e.add(B(13.3,dt,6.7,Q,0,dt/2,-1,!0,!0,!0));function Ki(S,H,w,X,nt){const j=new Nt(new pn(S,H),nt);j.rotation.x=-Math.PI/2,j.position.set(w,dt+.005,X),j.receiveShadow=!0,j.userData.walkable=!0,e.add(j),n.push(j)}Ki(6,6.3,-3.5,-1,tt),Ki(7,3.6,3,-2.4,lt),Ki(7,2.8,3,.8,Ft);function di(S,H,w,X=0){const nt=new Nt(new pn(S,.48),R);nt.rotation.x=-Math.PI/2,nt.rotation.z=X,nt.position.set(H,dt+.012,w),e.add(nt)}di(12.8,0,-3.86,0),di(6,-6.16,-1,Math.PI/2),di(6,6.16,-1,-Math.PI/2),di(12.6,0,1.88,Math.PI),di(5.6,-.78,-.9,-Math.PI/2),di(5.6,-.22,-.9,Math.PI/2),e.add(B(1.5,.14,.55,V,2.9,.07,2.65)),e.add(B(1.4,.24,.35,vt,2.9,.12,2.38)),e.add(B(.55,.14,1.5,V,-6.95,.07,-.8)),e.add(B(.35,.24,1.4,vt,-6.68,.12,-.8));const hn=.22;function Tn(S,H,w,X,nt,j,yt){const ht=B(S,H,w,[j==="east"?Rt:yt,j==="west"?Rt:yt,$t,V,j==="south"?Rt:yt,j==="north"?Rt:yt],X,dt+H/2,nt,!0,!0,!0);j==="south"&&(ht.renderOrder=25,ht.traverse(W=>{W.renderOrder=25})),e.add(ht)}function Ji(S,H,w,X,nt,j,yt,bt,ht){e.add(B(S,H,w,[j,yt,$t,V,bt,ht],X,dt+H/2,nt,!0,!0,!0))}Tn(6,2.48,hn,-3.5,-4.2,"north",re),Tn(7,2.48,hn,3,-4.2,"north",ve),Tn(hn,2.28,2.6,-6.5,-2.9,"west",re),Tn(hn,2.28,2.2,-6.5,1.1,"west",re),Tn(hn,2.28,3.6,6.5,-2.4,"east",ve),Tn(hn,2.28,2.8,6.5,.8,"east",z),Tn(6,.94,hn,-3.5,2.2,"south",re),Tn(2.7,.94,hn,.85,2.2,"south",At),Tn(2.9,.94,hn,5.05,2.2,"south",z);for(const[S,H,w]of[[-6.56,-4.26,2.54],[6.56,-4.26,2.54],[-6.56,2.26,1.02],[6.56,2.26,1.02]])e.add(B(.18,w,.18,kt,S,dt+w/2,H));for(const[S,H]of[[2.2,2.2],[3.6,2.2]]){const w=B(.14,1.04,.28,kt,S,dt+.52,H);w.renderOrder=25,w.traverse(X=>{X.renderOrder=25}),e.add(w)}Ji(hn,2.15,1.8,-.5,-3.3,ve,re,ve,ve),Ji(hn,1.95,3,-.5,.7,At,re,At,At),e.add(B(.26,2.1,.1,V,-.5,dt+1.05,-2.4)),e.add(B(.26,1.96,.1,V,-.5,dt+.98,-.8)),Ji(2.1,1.85,hn,.55,-.6,At,At,At,ve),Ji(3.3,1.85,hn,4.85,-.6,z,z,z,ve),e.add(B(.1,1.86,.26,V,1.6,dt+.93,-.6)),e.add(B(.1,1.86,.26,V,3.2,dt+.93,-.6));function fi(S,H,w=1){const X=new ie;X.position.set(S,0,H),X.add(ut(.13*w,.2*w,3.5*w,8,Y,0,1.75*w,0));const nt=[[0,3.6*w,0,1.4*w],[-.78*w,3.15*w,.42*w,1.05*w],[.75*w,3.2*w,-.35*w,1.1*w],[.15*w,4.35*w,.15*w,.92*w]];for(const[j,yt,bt,ht]of nt){const W=new Nt(new oi(ht,1),at);W.position.set(j,yt,bt),W.scale.set(1.08,.84,1.02),W.castShadow=!0,X.add(W)}o.push({group:X,phase:S*.7+H*.5}),e.add(X)}function ji(S,H,w=1){const X=new ie;X.position.set(S,0,H),X.add(ut(.12*w,.2*w,1.2*w,7,V,0,.6*w,0));const nt=[[1.45*w,1.7*w,1.55*w],[1.15*w,1.55*w,2.55*w],[.82*w,1.35*w,3.45*w],[.48*w,1.05*w,4.18*w]];for(const[j,yt,bt]of nt){const ht=new Nt(new Hi(j,yt,8),pt);ht.position.y=bt,ht.castShadow=!0,X.add(ht)}o.push({group:X,phase:S*.5+H*.8}),e.add(X)}fi(-10.5,-9,1.15),fi(10.2,-8.5,1.08),fi(-12.2,6.2,.98),fi(13.2,3.4,.96),ji(-14.5,-13.5,1.25),ji(-6.2,-13.8,1.15),ji(5.6,-14.2,1.2),ji(14.8,-12.8,1.28);function Qi(S,H,w,X){const nt=w-S,j=X-H,yt=Math.hypot(nt,j),bt=Math.atan2(nt,j),ht=new ie;ht.position.set((S+w)/2,0,(H+X)/2),ht.rotation.y=bt;const W=Math.max(2,Math.round(yt/2.2)+1);for(let ct=0;ct<W;ct++){const St=-yt/2+yt*ct/(W-1);ht.add(B(.11,.95,.11,V,0,.475,St))}ht.add(B(.06,.08,yt,vt,.05,.72,0)),ht.add(B(.06,.08,yt,vt,.05,.38,0)),e.add(ht)}Qi(-13,8.8,-2,8.8),Qi(3.8,8.8,13.5,8.8),Qi(-13,-7.8,-13,8.8),Qi(13.5,-7.8,13.5,8.8);const ts=t.load("./sprites/chickens-sheet.webp");ts.colorSpace=Ge,ts.minFilter=mn,ts.magFilter=mn,ts.generateMipmaps=!1;function pi(S,H,w,X,nt=!1,j=.88){const yt=ts.clone();yt.needsUpdate=!0,yt.repeat.set(.25,1),yt.offset.set(X%4*.25,0),nt&&(yt.repeat.x=-.25,yt.offset.x=(X%4+1)*.25);const bt=new ie;bt.position.set(H,0,w);const ht=new pn(.76*j,.76*j);ht.translate(0,.35*j,0);const W=new Nt(ht,new qs({map:yt,alphaTest:.35,transparent:!0,depthWrite:!0,side:wn,roughness:.92}));bt.add(W);const ct=new pn(.56*j,.38*j);ct.rotateX(-Math.PI/2);const St=new Nt(ct,new De({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:.7}));St.position.y=.015,bt.add(St),S.add(bt),r.push({mesh:W,baseY:0,phase:X*1.7+H})}const un={kitchen:[new ie,new ie,new ie],workshop:[new ie,new ie,new ie],bedroom:[new ie,new ie,new ie],yard:[new ie,new ie,new ie]};for(const S of Object.keys(un))for(const H of un[S])e.add(H);const Ts=[],gr=[],eo=[],T=[],k=[],q=[],Z=[],G=[];function mt(S,H,w,X,nt,j,yt,bt,ht,W,ct){const St=new q0(nt,0,yt,1.6);St.position.set(H,w,X),S.add(St),s.push({light:St,baseIntensity:j,flicker:bt,zone:ht,minTier:W,glowMesh:ct})}function Ct(S,H,w,X,nt=0,j=!1){const yt=new ie;yt.position.set(H,w,X),yt.rotation.y=nt;const bt=j?Jt:vt;yt.add(B(.46,.055,.44,bt,0,.44,0));for(const[St,Gt]of[[-.17,-.16],[.17,-.16],[-.17,.16],[.17,.16]])yt.add(ut(.024,.018,.44,7,V,St,.22,Gt));yt.add(ut(.014,.014,.34,6,V,0,.16,-.16));const ht=ut(.014,.014,.32,6,V,-.17,.16,0);ht.rotation.x=Math.PI/2,yt.add(ht);const W=ut(.014,.014,.32,6,V,.17,.16,0);W.rotation.x=Math.PI/2,yt.add(W);for(const St of[-.18,.18]){const Gt=ut(.022,.024,.54,7,V,St,.7,-.19);Gt.rotation.x=-.1,yt.add(Gt)}const ct=B(.44,.08,.045,bt,0,.94,-.22);ct.rotation.x=-.1,yt.add(ct);for(const St of[-.09,0,.09]){const Gt=ut(.012,.012,.46,6,bt,St,.68,-.19);Gt.rotation.x=-.1,yt.add(Gt)}return S.add(yt),yt}function Ht(S,H){const w=new ie;w.position.set(-4.65,dt,-3.45);const X=H===0?Vt:et;Mt(w,0,0,.05,.95,.68,.58),w.add(B(1.56,.05,1.08,Q,0,.025,.02));for(const[ct,St]of[[-.56,-.34],[.56,-.34],[-.56,.34],[.56,.34]]){const Gt=ut(.055,.036,.24,7,X,ct,.14,St);Gt.rotation.z=ct<0?.14:-.14,w.add(Gt)}w.add(B(1.24,.08,.82,X,0,.25,0));const nt=B(1.18,.56,.78,X,0,.56,0);nt.userData.station="stove",Ts.push(nt),w.add(nt);const j=B(1.3,.07,.88,X,0,.87,0);j.userData.station="stove",Ts.push(j),w.add(j),w.add(B(.42,.34,.04,X,.26,.56,.4)),w.add(B(.04,.12,.05,H===2?wt:X,.09,.56,.42,!1)),w.add(B(.38,.24,.04,X,-.26,.62,.4)),w.add(B(.36,.12,.04,X,-.26,.4,.4));for(const[ct,St,Gt]of[[-.28,.04,.18],[.24,-.04,.15]])w.add(ut(Gt,Gt+.015,.02,14,X,ct,.915,St,!1));const yt=H===0?1.15:1.78;w.add(ut(.085,.095,yt,12,X,-.36,.9+yt/2,-.22)),w.add(ut(.13,.13,.05,12,H===2?wt:X,-.36,.93,-.22,!1));const bt=H===0?13124630:H===1?15232040:16749629,ht=new De({color:bt});H===0&&(c=ht),H===1&&(d=ht);const W=B(.28,.15,.03,ht,-.26,.62,.425,!1,!1,!1);w.add(W);for(const ct of[-.33,-.26,-.19])w.add(B(.018,.16,.035,X,ct,.62,.435,!1,!1,!1));if(mt(S,-4.65,dt+.85,-2.75,H===0?16738342:H===1?16743984:16749115,H===0?1.65:H===1?2.85:4.4,H===0?4.8:H===1?6.5:8.4,H===0?.24:H===1?.34:.44,"kitchen",H,W),H===0&&(gt(w,-.36,2.06,-.22,4,.08,1.15,!0,"base-stove"),gt(w,-.26,.96,.12,3,.048,.58,!0,"base-stove")),H>=1){const ct=H===2?Zt:Et,St=new Nt(new Ze(.16,12,10),ct);St.scale.set(1,.78,1),St.position.set(-.26,1.03,.04),St.castShadow=!0,St.userData.station="stove",Ts.push(St),u.push({mesh:St,baseY:1.03}),w.add(St),w.add(ut(.05,.08,.05,10,ct,-.26,1.15,.04,!1));const Gt=new Nt(new Ze(.025,8,6),V);Gt.position.set(-.26,1.19,.04),w.add(Gt);const Ne=ut(.018,.03,.16,8,ct,-.1,1.08,.04,!1);Ne.rotation.z=-.85,w.add(Ne);const nn=new Nt(new Hn(.14,.015,6,14,Math.PI),V);nn.position.set(-.26,1.1,.04),w.add(nn),H===1?(gt(w,-.34,2.66,-.22,4,.08,1.25,!0,"t1-stove"),gt(w,-.16,1.06,.08,3,.05,.65,!0,"t1-stove")):gt(w,-.1,1.18,.04,4,.065,.95,!1,"t2-stove");const yn=H===2?.92:-.92;w.add(B(.46,.3,.42,H===2?vt:V,yn,.15,.05));for(const[zn,Rs]of[[-.1,.32],[.02,.33],[.12,.31],[-.04,.39],[.07,.38]]){const ri=ut(.045,.048,.36,8,Y,yn+zn,Rs,.05);ri.rotation.x=Math.PI/2,w.add(ri)}}if(H===2){const ct=ut(.014,.014,1.24,8,wt,0,.85,.48,!1);ct.rotation.z=Math.PI/2,w.add(ct),w.add(ut(.16,.14,.05,14,Yt,.24,.935,-.04));const St=B(.24,.025,.04,Yt,.46,.955,.05,!1);St.rotation.y=-.35,w.add(St),w.add(B(.22,.28,.025,y,.34,.72,.5,!1)),Kt(w,-.26,.62,.48,1.35)}S.add(w)}function Wt(S,H){const w=new ie;if(w.position.set(-2.15,dt,-3.55),H===0){for(const[ct,St]of[[-.78,-.28],[.78,-.28],[-.78,.28],[.78,.28]])w.add(B(.08,.12,.08,V,ct,.06,St));w.add(B(1.75,.72,.68,Jt,0,.48,0));const ht=B(1.84,.07,.74,V,0,.86,0);ht.userData.station="counter",gr.push(ht),w.add(ht),w.add(B(.68,.56,.03,Jt,-.42,.48,.35));const W=B(.68,.56,.03,Jt,.46,.48,.4);W.rotation.y=.22,w.add(W),w.add(ut(.07,.07,.18,10,ge,-.5,.98,.05,!1))}else if(H===1){for(const[W,ct]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])w.add(B(.09,.12,.09,V,W,.06,ct));w.add(B(1.9,.74,.72,vt,0,.49,0)),w.add(B(2,.075,.78,V,0,.88,0));for(const W of[-.58,0,.58]){w.add(B(.52,.56,.03,vt,W,.49,.37));const ct=new Nt(new Ze(.025,8,6),Yt);ct.position.set(W+.16,.52,.4),w.add(ct)}w.add(B(.46,.035,.3,Jt,-.4,.935,.05)),w.add(ut(.08,.12,.28,12,ae,.58,1.05,-.05));const ht=new Nt(new Hn(.07,.014,6,10,Math.PI),ae);ht.position.set(.68,1.06,-.05),ht.rotation.z=-Math.PI/2,w.add(ht)}else{for(const[W,ct]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])w.add(ut(.06,.04,.14,8,V,W,.07,ct));w.add(B(1.9,.78,.72,_t,0,.52,0)),w.add(B(2.02,.08,.78,vt,0,.93,0)),Mt(w,0,0,.02,1.12,.5,.52);for(const W of[-.52,.52]){w.add(B(.76,.58,.035,Lt,W,.52,.37));const ct=new Nt(new Ze(.03,8,6),wt);ct.position.set(W>0?.22:-.22,.55,.41),w.add(ct)}w.add(B(1.84,1.12,.06,_t,0,1.52,-.3)),w.add(B(.08,1.12,.36,_t,-.88,1.52,-.15)),w.add(B(.08,1.12,.36,_t,.88,1.52,-.15)),w.add(B(1.76,.05,.34,vt,0,1.38,-.15)),w.add(B(1.76,.05,.34,vt,0,1.76,-.15)),w.add(B(2.02,.12,.44,_t,0,2.1,-.15)),w.add(B(2.08,.05,.48,Tt,0,2.18,-.15));for(const W of[-.58,-.2,.18,.56]){const ct=ut(.14,.14,.025,14,ae,W,1.92,-.24,!1);ct.rotation.x=Math.PI/2-.15,w.add(ct);const St=ut(.09,.09,.028,12,ee,W,1.92,-.235,!1);St.rotation.x=Math.PI/2-.15,w.add(St)}[12143160,14194232,7048022,12143160,13139250].forEach((W,ct)=>{const St=-.64+ct*.31;w.add(ut(.065,.068,.16,10,Bt(null,W,.4,.05),St,1.49,-.12,!1)),w.add(ut(.055,.055,.03,10,ae,St,1.58,-.12,!1))}),w.add(ut(.12,.11,.15,12,Zt,-.58,1.04,.05)),w.add(ut(.13,.08,.1,12,te,.45,1.02,.08))}const X=H===0?.905:.935,nt=B(.46,.03,.3,vt,-.05,X,.06);nt.userData.station="counter",gr.push(nt),w.add(nt);const j=Bt(null,14511656,.88,0),yt=Bt(null,5210683,.9,0);for(const[ht,W]of[[-.14,.04],[-.08,.09],[-.02,.03]])w.add(ut(.028,.028,.022,8,j,ht,X+.026,W,!1));for(const[ht,W]of[[.05,.08],[.1,.04]])w.add(B(.06,.018,.03,yt,ht,X+.024,W,!1));const bt=B(.24,.022,.045,Et,.02,X+.035,.06,!1);bt.rotation.y=.25,p.push({mesh:bt,baseY:X+.035}),w.add(bt),S.add(w)}const le=[],oe=[],jt=[],xe=[],Te=[];function We(S,H){const w=new ie;w.position.set(-3.35,dt,.78);const X=H===0?Jt:vt,nt=H===0?1.48:1.66,j=H===0?.84:.98;for(const[St,Gt]of[[-nt/2+.11,-j/2+.1],[nt/2-.11,-j/2+.1],[-nt/2+.11,j/2-.1],[nt/2-.11,j/2-.1]])w.add(ut(.044,.03,.7,8,V,St,.35,Gt));w.add(B(nt-.2,.09,j-.2,V,0,.65,0,!1)),Mt(w,0,0,0,nt*.56,j*.58,.45);const yt=B(nt,.075,j,X,0,.72,0);yt.userData.station="table_serve",eo.push(yt),w.add(yt);const bt=Ct(S,-4.46,dt,.78,Math.PI/2,H===0),ht=Ct(S,-4.53,dt,.81,Math.PI/2-.12,H===0);ht.visible=!1,le.push(bt),oe.push(ht);const W=Ct(S,-2.24,dt,.78,-Math.PI/2,H===0),ct=Ct(S,-2.17,dt,.81,-Math.PI/2+.12,H===0);if(ct.visible=!1,jt.push(W),xe.push(ct),H>=1){const St=new Nt(new pn(2.55,1.55),st);St.rotation.x=-Math.PI/2,St.position.set(.05,.018,-.72),w.add(St)}if(H===2){w.add(B(.56,.015,j+.04,y,0,.765,0,!1)),w.add(B(.56,.18,.015,y,0,.67,j/2+.015,!1)),w.add(B(.56,.18,.015,y,0,.67,-j/2-.015,!1)),w.add(ut(.07,.105,.22,12,ee,.16,.87,-.05));const St=new Nt(new Ze(.02,8,6),Yt);St.position.set(.16,.99,-.05),w.add(St);const Gt=ut(.014,.024,.12,8,ee,.27,.91,-.05,!1);Gt.rotation.z=-.8,w.add(Gt);const Ne=new Nt(new Hn(.06,.012,6,10,Math.PI),Yt);Ne.position.set(.07,.88,-.05),Ne.rotation.z=Math.PI/2,w.add(Ne),w.add(B(.38,.025,.24,Jt,-.26,.775,.06));const nn=new Nt(new Ze(.13,10,8),Bt(null,12221506,.92,0));nn.scale.set(1.35,.65,.88),nn.position.set(-.26,.84,.06),nn.castShadow=!0,w.add(nn),w.add(ut(.085,.055,.06,12,ae,.44,.79,.16,!1)),w.add(ut(.085,.055,.06,12,ae,-.54,.79,-.14,!1)),w.add(B(.16,.05,.11,Tt,.1,.79,.24,!1)),w.add(B(.24,.015,.03,Et,-.04,.775,.18,!1)),w.add(ut(.042,.038,.08,10,ee,.56,.8,-.08,!1)),w.add(ut(.042,.038,.08,10,te,-.58,.8,.14,!1))}S.add(w)}function ke(S,H){const w=new ie;if(w.position.set(5.35,dt,.8),H===0){for(const j of[-.62,.62]){const yt=B(.08,.78,.08,Jt,-.28,.38,j);yt.rotation.z=-.16,w.add(yt);const bt=B(.08,.78,.08,Jt,.28,.38,j);bt.rotation.z=.16,w.add(bt)}const X=B(.92,.08,1.78,Jt,0,.76,0);X.userData.station="workbench",T.push(X),w.add(X);const nt=B(.06,1.15,.24,vt,-.58,.52,-.35);nt.rotation.z=.32,w.add(nt),w.add(B(.48,.24,.26,zt,-.35,.12,.55)),w.add(B(.22,.04,.03,Yt,-.35,.26,.55,!1))}else{for(const[bt,ht]of[[-.4,-.82],[.4,-.82],[-.4,.82],[.4,.82]])w.add(B(.1,.82,.1,V,bt,.41,ht));w.add(B(.84,.06,1.66,vt,0,.22,0)),Mt(w,0,0,0,.68,1.12,.52);const X=B(1.06,.1,2.02,ne,0,.84,0);X.userData.station="workbench",T.push(X),w.add(X),w.add(B(.18,.16,.28,Yt,-.56,.79,.58));const nt=ut(.016,.016,.28,8,Yt,-.68,.79,.58,!1);nt.rotation.x=Math.PI/2,w.add(nt);const j=new ie;j.add(B(.12,.02,.55,Et,-.15,.9,-.25,!1)),j.add(B(.1,.05,.14,V,-.15,.91,-.54));const yt=ut(.018,.018,.28,6,vt,.12,.91,.35,!1);if(yt.rotation.z=Math.PI/2,j.add(yt),j.add(B(.09,.09,.14,V,.26,.92,.35)),w.add(j),Te.push(j),H===1){const bt=ut(.07,.07,.18,10,new De({color:16762990}),.22,1,-.72,!1);w.add(bt),w.add(ut(.09,.11,.04,10,wt,.22,.91,-.72,!1)),w.add(ut(.04,.11,.06,10,wt,.22,1.11,-.72,!1)),Kt(w,.22,1.02,-.72,1.05),mt(S,5.1,dt+1.25,.15,16757076,3.2,6.8,.2,"workshop",1,bt),w.add(B(.32,.18,.36,Tt,.06,.98,.08)),w.add(B(.28,.04,.32,Jt,.06,1.08,.08,!1)),w.add(ut(.055,.06,.11,10,zt,-.22,.94,.44,!1));for(const[W,ct,St]of[[-.82,.42,.4],[-.94,-.14,1.2],[-.76,.84,2.1],[-1.1,.26,.8]]){const Gt=new Nt(new Hn(.042,.013,5,8,Math.PI*1.4),Jt);Gt.rotation.x=Math.PI/2,Gt.rotation.z=St,Gt.position.set(W,.018,ct),w.add(Gt)}const ht=B(.92,.02,1.56,It,-.95,.012,.12,!1,!0);w.add(ht),w.add(B(.4,.1,1.15,Jt,.08,.3,-.05));for(let W=0;W<3;W++){const ct=B(.06,1.08,.22,vt,6.02+W*.1,dt+.52,1.9);ct.rotation.x=-.22,S.add(ct)}S.add(B(.06,.84,1.62,V,6.35,dt+1.46,.8)),S.add(B(.07,.72,1.48,Jt,6.33,dt+1.46,.8,!1));for(let W=0;W<4;W++){const ct=.28+W*.34;S.add(B(.04,.36,.06,Yt,6.27,dt+1.46,ct,!1)),S.add(B(.05,.11,.13,vt,6.27,dt+1.62,ct,!1))}}else{const bt=new ie;bt.position.set(.05,.89,.08),bt.rotation.y=-.35,bt.add(B(.28,.28,.26,Tt,0,.14,0));const ht=B(.24,.03,.34,V,-.09,.32,0);ht.rotation.z=.6,bt.add(ht);const W=B(.24,.03,.34,V,.09,.32,0);W.rotation.z=-.6,bt.add(W);const ct=ut(.045,.045,.03,10,Yt,-.14,.16,0,!1);ct.rotation.z=Math.PI/2,bt.add(ct),w.add(bt),w.add(ut(.09,.11,.04,10,wt,.26,.91,-.72));const St=ut(.018,.018,.42,8,wt,.26,1.11,-.72);St.rotation.z=.22,w.add(St);const Gt=ut(.05,.16,.14,12,wt,.12,1.28,-.68);Gt.rotation.z=.45,w.add(Gt);const Ne=new Nt(new Ze(.06,8,6),new De({color:16765562}));Ne.position.set(.11,1.23,-.66),w.add(Ne),mt(S,5.15,dt+1.48,.2,16758876,4,7.8,.12,"workshop",2,Ne),Kt(w,.11,1.22,-.66,1.25),w.add(ut(.055,.065,.12,10,zt,-.22,.95,.42,!1)),w.add(ut(.008,.018,.12,6,wt,-.22,1.06,.42,!1)),w.add(ut(.06,.06,.11,10,_t,.26,.94,.48,!1));for(const[yn,zn,Rs]of[[-.85,.45,.4],[-.95,-.15,1.2],[-.75,.88,2.1],[-1.15,.22,.8],[-.82,-.65,1.7]]){const ri=new Nt(new Hn(.045,.014,5,8,Math.PI*1.4),Jt);ri.rotation.x=Math.PI/2,ri.rotation.z=Rs,ri.position.set(yn,.018,zn),w.add(ri)}const nn=new Nt(new Hn(.16,.038,7,14),Jt);nn.rotation.x=Math.PI/2,nn.position.set(-.78,.04,-.92),w.add(nn),w.add(B(.46,.22,.28,vt,-.82,.11,.92)),w.add(B(.05,.28,.05,Yt,-.72,.24,.88,!1));for(let yn=0;yn<3;yn++){const zn=B(.06,1.15,.22,vt,6.02+yn*.1,dt+.54,1.9);zn.rotation.x=-.22,S.add(zn)}w.add(B(.42,.12,1.2,Jt,.1,.31,-.1)),w.add(ut(.08,.08,.18,10,zt,-.22,.34,.45)),w.add(ut(.075,.075,.16,10,_t,-.22,.33,.65)),S.add(B(.06,.96,1.88,V,6.35,dt+1.48,.8)),S.add(B(.07,.84,1.74,Jt,6.33,dt+1.48,.8,!1));for(let yn=0;yn<5;yn++){const zn=.16+yn*.32;S.add(B(.04,.42,.06,Yt,6.27,dt+1.48,zn,!1)),S.add(B(.05,.12,.14,vt,6.27,dt+1.66,zn,!1))}}}S.add(w)}function be(S){const H=new ie;H.position.set(.55,dt,-.12),Mt(H,0,0,0,.72,.36,.48),H.add(B(1.12,.44,.48,Xt,0,.22,0)),H.add(B(1.18,.06,.52,vt,0,.46,0)),H.add(B(.06,.2,.48,Xt,-.54,.54,0)),H.add(B(.06,.2,.48,Xt,.54,.54,0));for(const nt of[.72,.86])H.add(ut(.052,.055,.28,8,It,nt,.14,.06)),H.add(B(.09,.07,.16,It,nt,.035,.11,!1));S.add(H),S.add(B(.92,.12,.05,V,.35,dt+1.28,-.46));for(let nt=0;nt<4;nt++){const j=ut(.016,.016,.09,6,wt,.02+nt*.22,dt+1.26,-.42,!1);j.rotation.x=Math.PI/2,S.add(j)}S.add(B(.44,.58,.05,V,1.15,dt+1.32,-.46)),S.add(B(.34,.46,.06,ge,1.15,dt+1.32,-.45,!1)),S.add(B(.28,.62,.1,It,.06,dt+.96,-.38)),S.add(B(.11,.48,.06,zt,.32,dt+1.02,-.37,!1));const w=ut(.18,.18,.02,12,Tt,.66,dt+1.24,-.36,!1);w.rotation.x=Math.PI/2,S.add(w);const X=ut(.09,.1,.08,10,Tt,.66,dt+1.24,-.32,!1);X.rotation.x=Math.PI/2,S.add(X),S.add(B(1.15,.02,.58,Jt,2.9,dt+.015,1.65,!1))}function Qt(S,H){const w=new ie;if(w.position.set(4.7,dt,-3.05),H===0){const X=B(1.92,.13,.96,xt,0,.065,0);X.userData.station="bed",q.push(X),w.add(X),w.add(B(.9,.06,.98,It,-.45,.15,0));const nt=new Nt(new Ze(.24,10,8),ae);nt.scale.set(.85,.32,1.4),nt.position.set(.68,.17,0),w.add(nt)}else if(H===1){for(const[yt,bt,ht]of[[-1.02,-.58,.62],[-1.02,.58,.62],[1.02,-.58,.98],[1.02,.58,.98]])w.add(B(.09,ht,.09,V,yt,ht/2,bt));w.add(B(2.04,.18,1.16,vt,0,.32,0)),w.add(B(.08,.62,1.16,vt,1.02,.64,0));const X=B(1.92,.18,1.08,ae,0,.48,0);X.userData.station="bed",q.push(X),w.add(X),w.add(B(1.42,.2,1.12,It,-.25,.51,0));const nt=new Nt(new Ze(.26,10,8),ae);nt.scale.set(.82,.38,1.45),nt.position.set(.68,.62,0),w.add(nt),w.add(B(.48,.48,.48,Jt,-1.45,.24,-.35));const j=ut(.07,.08,.18,10,new De({color:16766346}),-1.45,.58,-.35,!1);w.add(j),mt(S,3.25,dt+.85,-3.2,16760166,2.3,6,.08,"bedroom",1,j)}else{for(const[St,Gt,Ne]of[[-1.08,-.62,.72],[-1.08,.62,.72],[1.08,-.62,1.12],[1.08,.62,1.12]]){w.add(ut(.048,.052,Ne,8,V,St,Ne/2,Gt));const nn=new Nt(new Ze(.065,8,6),wt);nn.position.set(St,Ne+.05,Gt),w.add(nn)}w.add(B(2.14,.2,1.24,vt,0,.34,0)),w.add(B(.09,.72,1.22,vt,1.08,.72,0));const X=ut(.48,.48,.09,14,vt,1.08,1.02,0);X.rotation.z=Math.PI/2,X.scale.set(.45,1,1.15),w.add(X),w.add(B(.08,.38,1.22,vt,-1.08,.52,0)),Mt(w,0,0,0,1.25,.78,.52),w.add(B(2.02,.22,1.14,ae,0,.52,0));const nt=B(1.52,.24,1.22,C,-.24,.56,0);nt.userData.station="bed",q.push(nt),w.add(nt),w.add(B(.48,.26,1.26,f,-.78,.57,0));for(const St of[-.28,.28]){const Gt=new Nt(new Ze(.24,10,8),ae);Gt.scale.set(.85,.42,1.1),Gt.position.set(.72,.68,St),w.add(Gt)}w.add(B(.54,.56,.52,vt,-1.48,.28,-.34)),w.add(B(.44,.16,.03,Tt,-1.48,.4,-.07,!1));const j=new Nt(new Ze(.022,8,6),wt);j.position.set(-1.48,.4,-.04),w.add(j),w.add(ut(.04,.075,.2,10,te,-1.48,.66,-.34));const yt=ut(.11,.2,.22,14,new De({color:16769180}),-1.48,.84,-.34,!1);w.add(yt),mt(S,3.25,dt+1.05,-3.15,16760166,3.8,7.6,.08,"bedroom",2,yt),Kt(w,-1.48,.84,-.34,1.25),w.add(ut(.04,.036,.075,10,ee,-1.32,.6,-.18,!1)),w.add(B(.2,.025,.14,ae,-1.62,.575,-.18,!1));const bt=new ie;bt.position.set(2.85,dt,-3.88),bt.add(B(1.22,.96,.32,vt,0,.48,0)),bt.add(B(1.3,.06,.36,V,0,.98,0));const ht=[10108466,4943487,13079110,6061138,8211554,12085306,4152171];for(const St of[.28,.66]){bt.add(B(1.12,.04,.28,V,0,St-.12,.02,!1));for(let Gt=0;Gt<9;Gt++){const Ne=.2+Gt*7%4*.025;bt.add(B(.09,Ne,.22,Bt(null,ht[Gt%ht.length],.9,0),-.46+Gt*.115,St-.1+Ne/2,.04,!1))}}S.add(bt);const W=new Nt(new pn(2,1.25),K);W.rotation.x=-Math.PI/2,W.position.set(4.15,dt+.018,-1.65),S.add(W),S.add(ut(.055,.075,.18,10,ee,3.22,dt+1.09,-3.86,!1));const ct=new Nt(new oi(.11,0),Bt(null,14195778,.9,0));ct.position.set(3.22,dt+1.24,-3.86),S.add(ct),S.add(B(.52,.64,.04,O,2.85,dt+1.66,-4.06,!0,!1,!1))}S.add(w)}function Ke(S,H){const w=new ie;w.position.set(1.35,dt,-3.45);for(const[nt,j]of[[-.58,-.26],[.58,-.26],[-.58,.26],[.58,.26]])w.add(ut(.036,.024,.72,8,V,nt,.36,j));w.add(B(1.24,.12,.58,vt,0,.65,0));const X=B(1.36,.06,.68,V,0,.74,0);if(X.userData.station="radio",k.push(X),w.add(X),H===1){const nt=B(.42,.24,.24,It,-.18,.89,-.05);nt.userData.station="radio",k.push(nt),w.add(nt);const j=new De({color:15119450});m.push(j),w.add(B(.16,.08,.02,j,-.18,.91,.08,!1,!1,!1)),w.add(B(.24,.03,.3,ae,.32,.785,.06))}else{w.add(B(.54,.32,.28,V,-.22,.93,-.08)),w.add(B(.46,.04,.24,vt,-.22,1.1,-.08,!1));const nt=new De({color:16762467});m.push(nt);const j=B(.24,.1,.02,nt,-.22,.97,.07,!1,!1,!1);j.userData.station="radio",k.push(j),w.add(j);for(const bt of[-.36,-.08]){const ht=ut(.026,.026,.03,8,wt,bt,.86,.07,!1);ht.rotation.x=Math.PI/2,w.add(ht)}const yt=ut(.008,.012,.68,6,Yt,-.44,1.38,-.14,!1);yt.rotation.z=.12,w.add(yt),w.add(B(.38,.03,.28,ae,.3,.785,.06)),w.add(ut(.032,.038,.06,8,wt,.54,.8,-.08,!1)),Ct(S,1.35,dt,-2.55,Math.PI)}S.add(w)}function Ee(S,H,w,X){const nt=new ie;nt.position.set(H,w,X),nt.add(B(.56,.44,.48,Jt,0,.22,0));const j=B(.42,.34,.4,V,.46,.17,.18);j.rotation.y=.35,nt.add(j);const yt=ut(.09,.09,.85,10,xt,-.34,.38,-.12);yt.rotation.z=.28,nt.add(yt),S.add(nt)}function An(S,H,w,X,nt){const j=new ie;j.position.set(H,0,w),j.add(ut(.24,.3,.16,8,Q,0,.08,0)),j.add(B(.18,2.55,.18,V,0,1.4,0));const yt=B(.12,.85,.12,vt,.32,.48,0);yt.rotation.z=.68,j.add(yt);const bt=new Nt(new Hi(.17,.16,4),V);bt.position.set(0,2.75,0),j.add(bt),j.add(B(.76,.055,.055,Yt,-.38,2.46,0));const ht=new Nt(new Hn(.22,.022,6,14,Math.PI*.85),Yt);ht.position.set(-.24,2.24,0),ht.rotation.z=.15,j.add(ht);const W=-.68;j.add(ut(.015,.015,.16,6,Yt,W,2.36,0,!1));const ct=new Nt(new Hi(.23,.18,4),Zt);ct.position.set(W,2.24,0),j.add(ct);const St=ut(.16,.12,.32,4,new De({color:16765562}),W,2.02,0,!1);St.rotation.y=Math.PI/4,j.add(St);const Gt=ut(.14,.09,.08,4,Yt,W,1.84,0,!1);if(Gt.rotation.y=Math.PI/4,j.add(Gt),X){j.add(B(.78,.3,.44,zt,-.38,.15,.24));const Ne=Bt(null,4943420,.94,0),nn=Bt(null,13187890,.88,0);for(const[yn,zn]of[[-.6,.24],[-.38,.22],[-.16,.26],[-.48,.34],[-.26,.16]]){const Rs=new Nt(new oi(.14,1),Ne);Rs.position.set(yn,.34,zn),j.add(Rs);const ri=new Nt(new oi(.075,0),nn);ri.position.set(yn,.46,zn),j.add(ri)}}S.add(j),mt(S,H-.68,2.02,w,16757324,X?4.8:2.8,X?10:7,.22,"yard",nt,St)}function Di(S,H,w){const X=new ie;X.position.set(H,0,w),Mt(X,0,0,0,1.15,1.05,.52);const nt=ut(.86,.92,.92,14,N,0,.46,0);nt.userData.station="well",Z.push(nt),X.add(nt),X.add(ut(.94,.94,.12,14,Q,0,.95,0)),X.add(ut(.72,.72,.06,12,Bt(null,2504770,.35,.05),0,.98,0,!1));for(const W of[-.74,.74])X.add(B(.12,1.48,.12,V,W,1.66,0));const j=B(1.88,.08,.98,it,0,2.52,-.38);j.rotation.x=-.62,X.add(j);const yt=B(1.88,.08,.98,it,0,2.52,.38);yt.rotation.x=.62,X.add(yt);const bt=ut(.06,.06,1.48,10,vt,0,1.72,0);bt.rotation.z=Math.PI/2,X.add(bt),X.add(ut(.014,.014,.46,6,Jt,0,1.46,0,!1));const ht=ut(.18,.14,.28,10,vt,0,1.18,0);ht.userData.station="well",Z.push(ht),_.push({mesh:ht,baseY:1.18}),X.add(ht),S.add(X)}function vn(S,H,w){const X=new ie;X.position.set(H,0,w),X.add(B(.62,.46,.52,vt,0,.23,0));const nt=B(.5,.38,.46,Jt,-.45,.19,.32);nt.rotation.y=.38,X.add(nt);const j=new Nt(new Ze(.28,10,8),Bt(null,11046760,.96,0));j.scale.set(.95,1.15,.95),j.position.set(.45,.28,.24),j.castShadow=!0,X.add(j),X.add(ut(.14,.16,.52,12,Et,.78,.26,-.1)),X.add(ut(.09,.12,.14,10,Et,.78,.58,-.1)),S.add(X)}{const S=un.kitchen[0];I(S,"./sprites/props/window-base.webp",-3.55,dt+1.48,-4.06,1.18,1.38,0),Ht(S,0),Wt(S,0),We(S,0),Ee(S,-5.25,dt,.95)}{const S=un.kitchen[1];I(S,"./sprites/props/window-base.webp",-3.55,dt+1.48,-4.06,1.18,1.38,0),Ht(S,1),Wt(S,1),We(S,1)}{const S=un.kitchen[2];I(S,"./sprites/props/window-t2.webp",-3.55,dt+1.48,-4.06,1.24,1.44,0),Ht(S,2),Wt(S,2),We(S,2),S.add(B(.05,.05,1.35,Yt,-6.34,dt+1.65,-2.55,!1));for(let w=0;w<3;w++){const X=-2.95+w*.4,nt=ut(.14-w*.015,.14-w*.015,.03,12,Zt,-6.3,dt+1.38,X,!1);nt.rotation.z=Math.PI/2,S.add(nt),S.add(B(.03,.22,.03,Yt,-6.3,dt+1.54,X,!1))}for(const[w,X]of[[-5.75,-4.04],[-5.45,-4.04]]){const nt=new Nt(new Hi(.09,.34,7),It);nt.position.set(w,dt+1.72,X),S.add(nt)}S.add(B(.24,.05,.95,vt,-6.24,dt+1.15,-2.6)),[13191736,14393404,6061128,4943490].forEach((w,X)=>{S.add(ut(.045,.048,.13,8,Bt(null,w,.5,.05),-6.24,dt+1.24,-2.9+X*.2,!1))}),S.add(B(.56,.68,.04,O,-1.05,dt+1.62,-4.06,!0,!1,!1)),S.add(ut(.11,.13,.06,12,te,-1.15,dt+.03,-2.75,!1)),S.add(ut(.11,.13,.06,12,ee,-.88,dt+.03,-2.68,!1)),S.add(B(.45,.02,.85,Jt,-6.05,dt+.015,-.8,!1))}const Ln=new ie;Ln.position.set(.55,dt+.48,-.14),Ln.add(B(.38,.22,.28,Tt,-.14,.11,0)),Ln.add(B(.4,.04,.3,V,-.14,.23,0));const Pe=new ie;Pe.position.set(.24,0,.02),Pe.rotation.y=-.35,Pe.add(B(.22,.24,.2,_t,0,.12,0));const xn=B(.2,.03,.26,V,-.07,.27,0);xn.rotation.z=.58,Pe.add(xn);const Mn=B(.2,.03,.26,V,.07,.27,0);Mn.rotation.z=-.58,Pe.add(Mn),Ln.add(Pe),Ln.visible=!1,e.add(Ln);function rn(S){Ln.visible=S}const en=new ie;en.position.set(5.35,dt+.895,.8),e.add(en);const ii={wood:new ie,electronics:new ie,textile:new ie,items:new ie};for(const S of Object.values(ii))S.visible=!1,en.add(S);const si=Bt(i.woodFurniture,14728582,.9,0),Vd=Bt(null,3107653,.7,.05),ya=Bt(null,13073221,.5,.35),Kc=Bt(null,9321266,.98,0),Wd=Bt(null,14206880,.98,0),Xd=Bt(null,15853256,.9,0),Yd=Bt(null,8014376,.9,0),qd=Bt(null,9276036,.95,0),Zd=new De({color:16762990}),$d=new De({color:16751164});{const S=ii.wood;S.add(B(.34,.035,.9,si,-.22,.018,-.05)),S.add(B(.3,.035,.82,Jt,-.2,.053,-.02)),S.add(B(.26,.035,.7,si,-.18,.088,0));const H=ut(.016,.018,.34,6,vt,.2,.02,.42,!1);H.rotation.x=Math.PI/2,S.add(H),S.add(B(.06,.05,.16,Yt,.2,.025,.6,!1)),S.add(B(.1,.018,.5,Et,.22,.012,-.42,!1)),S.add(B(.09,.04,.13,V,.22,.022,-.7,!1))}{const S=ii.electronics;S.add(B(.42,.02,.34,Vd,-.12,.01,.02));for(const[nt,j]of[[-.22,-.06],[-.08,.08],[0,-.04],[-.16,.1]])S.add(B(.05,.035,.04,Yt,nt,.035,j,!1));S.add(ut(.035,.035,.06,10,ya,-.02,.04,.12,!1)),S.add(B(.2,.12,.16,vt,.26,.06,-.36)),S.add(ut(.045,.045,.02,12,wt,.26,.125,-.36,!1));const H=new Nt(new Hn(.06,.018,6,14),ya);H.rotation.x=Math.PI/2,H.position.set(.24,.02,.3),S.add(H);const w=ut(.018,.022,.3,8,Et,.2,.025,.02,!1);w.rotation.x=Math.PI/2,w.rotation.z=.5,S.add(w);const X=ut(.006,.012,.08,6,$d,.1,.025,-.12,!1);X.rotation.x=Math.PI/2,X.rotation.z=.5,S.add(X);for(const[nt,j,yt]of[[-.3,.3,11549230],[-.26,.36,2899536],[-.2,.32,13937722]]){const bt=ut(.008,.008,.22,5,Bt(null,yt,.8,0),nt,.012,j,!1);bt.rotation.x=Math.PI/2,bt.rotation.z=nt*3,S.add(bt)}}{const S=ii.textile;S.add(B(.46,.04,.4,Kc,-.14,.02,-.02)),S.add(B(.42,.035,.36,Kc,-.13,.057,-.01)),S.add(B(.36,.03,.3,Wd,-.12,.09,0)),S.add(ut(.05,.05,.12,12,Xd,.24,.06,.32,!1)),S.add(ut(.065,.065,.012,12,vt,.24,.006,.32,!1)),S.add(ut(.065,.065,.012,12,vt,.24,.12,.32,!1)),S.add(ut(.045,.045,.1,12,ya,.26,.05,-.36,!1));const H=B(.025,.008,.22,Et,.2,.008,-.02,!1);H.rotation.y=.25,S.add(H);const w=B(.025,.008,.22,Et,.24,.008,-.02,!1);w.rotation.y=-.25,S.add(w)}{const S=ii.items;S.add(ut(.085,.1,.03,10,wt,-.12,.015,0,!1)),S.add(ut(.07,.07,.16,10,Zd,-.12,.11,0,!1)),S.add(ut(.05,.09,.05,10,wt,-.12,.215,0,!1));const H=new Nt(new Hn(.06,.008,5,12,Math.PI),wt);H.position.set(-.12,.24,0),S.add(H);for(const[X,nt]of[[.36,.2],[.46,-.35]]){const j=B(.5,.012,.06,Yd,.12,.008,X,!1);j.rotation.y=nt,S.add(j)}S.add(B(.12,.035,.3,qd,.22,.018,-.34,!1));const w=B(.035,.01,.26,Et,.22,.04,-.36,!1);w.rotation.y=.15,S.add(w),S.add(B(.03,.025,.1,V,.25,.04,-.2,!1))}const es=new ie;es.visible=!1,e.add(es);const Kd=Bt(i.woodFurniture,15123594,.92,0);Bt(null,14135930,.96,0);function As(S,H,w,X,nt=1){const j=new Nt(new Hn(.038*nt,.011*nt,5,8,Math.PI*1.45),Kd);j.rotation.x=Math.PI/2,j.rotation.z=X,j.position.set(S,H,w),es.add(j)}As(4.98,dt+.905,1.55,.5,1.05),As(5.08,dt+.905,1.42,1.7,.85),As(4.9,dt+.905,1.68,2.4,.75),As(4.42,dt+.028,1.22,.3,1.1),As(4.28,dt+.028,.98,1.4,.9),As(4.52,dt+.028,1.42,2.2,.8);const Sa=new Nt(new aa(.16,12),new De({color:14267772,transparent:!0,opacity:.38,depthWrite:!1}));Sa.rotation.x=-Math.PI/2,Sa.position.set(4.4,dt+.022,1.18),es.add(Sa);const ba=new Nt(new aa(.11,12),new De({color:14729354,transparent:!0,opacity:.34,depthWrite:!1}));ba.rotation.x=-Math.PI/2,ba.position.set(5,dt+.898,1.52),es.add(ba);let Jc=!1,jc=!1;function Jd(S){Jc=S,S?(jc=!0,es.visible=!0):jc&&(es.visible=!0)}function jd(S,H){for(const[w,X]of Object.entries(ii))X.visible=H&&w===S}const _r=new Map,Qc=new D,th=new qt;_r.set("workbench",{id:"workbench",state:null,apply(){this.state=null;for(const S of Te)S.visible=!0},update(){}});function eh(S,H,w,X,nt,j,yt){const bt=new ie;bt.position.set(H,dt,w),bt.visible=!1,e.add(bt);const ht=new Zr(t,{eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6}},"eat",1.88,i.contactShadow,.54);ht.group.position.set(yt,0,.02),ht.setFlipX(j),ht.setDrawOnTop(!0),ht.group.visible=!1,bt.add(ht.group);const W=new Zr(t,{eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8}},"eat",1.92,i.contactShadow,.54);W.group.position.set(yt,S==="table_seat_right"?-.08:0,S==="table_seat_right"?.16:.02),W.setFlipX(j),W.setDrawOnTop(!0),W.group.visible=!1,bt.add(W.group),_r.set(S,{id:S,state:null,apply(ct){const St=ct!==null;for(const Gt of X)Gt.visible=!St;for(const Gt of nt)Gt.visible=St;if(bt.visible=St,!ct){ht.group.visible=!1,W.group.visible=!1;return}ct.occupant==="player"?(ht.group.visible=!0,W.group.visible=!1,ht.setAnim("eat")):(ht.group.visible=!1,W.group.visible=!0,W.setAnim("eat"))},update(ct,St,Gt){if(!this.state)return;const Ne=this.state.occupant==="player"?ht:W;Ne.group.getWorldPosition(Qc);const nn=Gt(Qc,th);Ne.setLighting(th,nn,ct),Ne.update(ct,St)}})}eh("table_seat_left",-4.46,.78,le,oe,!1,-.1),eh("table_seat_right",-2.24,.78,jt,xe,!0,.12);function Qd(S,H){return S===H?!0:!S||!H?!1:S.occupant===H.occupant&&(S.variant??"")===(H.variant??"")}function tf(S,H){const w=S==="table_seat"?"table_seat_left":S,X=_r.get(w);X&&(Qd(X.state,H)||(X.state=H?{occupant:H.occupant,variant:H.variant}:null,X.apply(X.state)))}function ef(){const S={};for(const[H,w]of _r.entries())S[H]=w.state?{occupant:w.state.occupant,variant:w.state.variant}:null;return S}function nf(S,H,w){for(const X of _r.values())X.state&&X.update(S,H,w)}{const S=un.workshop[0];ke(S,0),Ee(S,.65,dt,1.1)}{const S=un.workshop[1];ke(S,1),S.add(B(1.06,.44,.46,Xt,.55,dt+.22,-.15)),S.add(B(1.12,.06,.5,vt,.55,dt+.46,-.15)),S.add(B(.84,.1,.05,V,.52,dt+1.24,-.46));for(const H of[1.22,1.36])S.add(ut(.05,.052,.26,8,It,H,dt+.13,-.08))}{const S=un.workshop[2];ke(S,2),be(S)}{const S=un.bedroom[0];I(S,"./sprites/props/window-base.webp",1.3,dt+1.48,-4.06,1.16,1.36,0),I(S,"./sprites/props/window-base.webp",4.6,dt+1.48,-4.06,1.16,1.36,0),I(S,"./sprites/props/window-base.webp",6.36,dt+1.38,-2.3,1.08,1.28,-Math.PI/2),Qt(S,0),Ee(S,.75,dt,-3.3)}{const S=un.bedroom[1];I(S,"./sprites/props/window-base.webp",1.3,dt+1.48,-4.06,1.16,1.36,0),I(S,"./sprites/props/window-base.webp",4.6,dt+1.48,-4.06,1.16,1.36,0),I(S,"./sprites/props/window-base.webp",6.36,dt+1.38,-2.3,1.08,1.28,-Math.PI/2),Qt(S,1),Ke(S,1)}{const S=un.bedroom[2];I(S,"./sprites/props/window-t2.webp",1.3,dt+1.48,-4.06,1.22,1.42,0),I(S,"./sprites/props/window-t2.webp",4.6,dt+1.48,-4.06,1.22,1.42,0),I(S,"./sprites/props/window-t2.webp",6.36,dt+1.38,-2.3,1.12,1.32,-Math.PI/2),Qt(S,2),Ke(S,2)}{const S=un.yard[1];An(S,1.15,5.2,!1,1),S.add(B(1.5,.08,.42,vt,.5,.44,2.72)),S.add(B(.12,.44,.36,V,-.1,.22,2.72)),S.add(B(.12,.44,.36,V,1.1,.22,2.72));const H=B(1.5,.85,.95,Q,-9.8,.425,-2);H.userData.station="utekok",G.push(H),S.add(H),S.add(ut(.11,.12,1.5,10,Yt,-10.1,1.55,-2.2)),S.add(B(1.6,1.25,1.4,Rt,9.6,.625,-1.8));const w=new Nt(new Hi(1.42,.78,4),it);w.rotation.y=Math.PI/4,w.position.set(9.6,1.62,-1.8),w.castShadow=!0,S.add(w),pi(S,8.2,-.4,0,!1,.92),pi(S,9.3,.1,1,!0,.88),pi(S,10.2,-.6,2,!1,.86),S.add(B(2.1,.35,1.05,V,8.8,.175,4.4)),S.add(B(1.9,.37,.88,Bt(null,4930348,.96,0),8.8,.18,4.4,!1))}{const S=un.yard[2];An(S,1.15,5.2,!0,2),Di(S,-9.4,4.6),vn(S,-3.4,5.3),S.add(B(1.6,.08,.45,vt,.5,.46,2.75)),S.add(B(1.6,.42,.08,vt,.5,.72,2.55)),S.add(B(.12,.46,.38,V,-.15,.23,2.75)),S.add(B(.12,.46,.38,V,1.15,.23,2.75));const H=B(2.1,.95,1.35,N,-9.8,.475,-2);H.userData.station="utekok",G.push(H),S.add(H),gt(S,-9.3,1.28,-2,4,.08,1.1,!1,"utekok"),gt(S,-10.1,3.6,-2.2,5,.16,2.2,!0,"utekok"),Kt(S,-9.8,.55,-1.25,1.3);const w=B(.45,.25,.05,new De({color:16749112}),-9.8,.5,-1.31,!1,!1,!1);S.add(w),mt(S,-9.8,1.1,-1.2,16747318,3.6,7.6,.42,"yard",2,w),S.add(ut(.24,.2,.3,12,Zt,-9.3,1.1,-2));for(const[ht,W]of[[-11,-3.1],[-8.5,-3.1],[-11,-.9],[-8.5,-.9]])S.add(B(.14,2.35,.14,V,ht,1.175,W));const X=B(3,.16,2.8,it,-9.75,2.4,-2);X.rotation.z=.06,S.add(X),S.add(ut(.13,.14,1.2,10,Yt,-10.1,2.95,-2.2)),S.add(B(2,1.6,1.5,V,-9,.8,-5)),S.add(B(2.3,.15,1.8,it,-9,1.68,-5)),S.add(B(2.2,1.45,1.75,Rt,9.6,.725,-2));const nt=new Nt(new Hi(1.9,.92,4),it);nt.rotation.y=Math.PI/4,nt.position.set(9.6,1.9,-2),nt.castShadow=!0,S.add(nt);const j=B(.45,.08,.9,vt,9.6,.25,-.82);j.rotation.x=.45,S.add(j),pi(S,7.8,-.5,0,!1,.96),pi(S,9.1,.2,1,!0,.9),pi(S,10.6,.5,2,!1,.92),pi(S,8.7,.95,3,!0,.86);for(const[ht,W]of[[8.8,3.6],[9.4,5.4]]){S.add(B(2.3,.4,1.15,V,ht,.2,W)),S.add(B(2.1,.42,.98,Bt(null,4930348,.96,0),ht,.21,W,!1));for(let ct=-1;ct<=1;ct++){const St=new Nt(new oi(.24,0),Bt(null,6061128,.92,0));St.position.set(ht+ct*.65,.52,W),St.scale.set(1.1,.78,1),S.add(St)}}for(const ht of[7.8,9.8])S.add(B(.08,1.4,.08,vt,ht,.7,2.95));S.add(B(2.1,.06,.06,vt,8.8,1.32,2.95)),S.add(ut(.14,.16,.34,12,Et,7.2,.17,4.1));const yt=ut(.02,.035,.32,8,Et,7.42,.25,4.1,!1);yt.rotation.z=-.8,S.add(yt);for(const[ht,W,ct]of[[2.85,3.5,.42],[2.45,4.5,.38],[2.75,5.5,.44],[2.25,6.5,.4]])S.add(ut(ct,ct*1.05,.05,9,N,ht,.025,W,!1));const bt=[15123277,13193796,15262416,9282768];for(const[ht,W,ct]of[[-5.6,3.2,0],[-4.9,3.5,1],[5.8,3.3,2],[6.4,3.1,0],[7.3,2.6,3],[-7.2,1.8,0]]){const St=new Nt(new oi(.15,0),It);St.position.set(ht,.08,W),St.scale.set(1.2,.65,1.2),S.add(St);const Gt=new Nt(new oi(.06,0),Bt(null,bt[ct],.9,0));Gt.position.set(ht,.17,W),S.add(Gt)}for(let ht=0;ht<3;ht++)for(let W=0;W<5;W++){const ct=ut(.055,.058,.48,8,Y,-5.8+W*.13,.12+ht*.11,2.55);ct.rotation.x=Math.PI/2,S.add(ct)}}const vr=new ie;vr.visible=!1,e.add(vr);const xr=new ie;xr.position.set(-7.5,.08,6);const no=new vd;no.moveTo(0,0);const sf=8.4,nh=.38;no.absarc(0,0,sf,-nh,nh,!1),no.lineTo(0,0);const Ea=new zc(no,18);Ea.rotateX(-Math.PI/2);const rf=new Nt(Ea,new De({color:15100482,transparent:!0,opacity:.24,side:wn,depthWrite:!1}));xr.add(rf);const of=new o0(new _d(Ea),new Nc({color:16027752,transparent:!0,opacity:.75}));xr.add(of),vr.add(xr);const af=new De({color:6731992,transparent:!0,opacity:.55,side:wn,depthWrite:!1});for(const[S,H]of[[-4.8,2.6],[.5,3.3],[6.8,2.8],[-7.2,-1.8]]){const w=new Nt(new to(.45,.62,18),af);w.rotation.x=-Math.PI/2,w.position.set(S,.09,H),vr.add(w)}function Mr(S,H){un[S].forEach((w,X)=>{w.visible=X===H}),S==="kitchen"?(re.map=H===0?U:H===1?A:b,re.needsUpdate=!0,tt.map=H===0?L:P,tt.needsUpdate=!0):S==="bedroom"?(ve.map=H===0?U:H===1?A:F,ve.needsUpdate=!0,lt.map=H===0?L:P,lt.needsUpdate=!0):S==="workshop"&&(z.map=H===0?U:H===1?A:J,z.needsUpdate=!0,At.map=H===0?U:H===1?A:$,At.needsUpdate=!0,Ft.map=H===0?L:P,Ft.needsUpdate=!0)}Mr("kitchen",0),Mr("workshop",0),Mr("bedroom",0),Mr("yard",0);function lf(S){ft.map=S?i.winterTerrain:i.summerTerrain,ft.needsUpdate=!0,at.map=S?i.snowFoliage:i.birchFoliage,at.needsUpdate=!0,pt.map=S?i.snowSpruce:i.spruceFoliage,pt.needsUpdate=!0,it.map=S?i.snowRoof:i.roofShingle,it.needsUpdate=!0,cn.color.setHex(S?14279656:7307854),qe.map=S?Ve:ce,qe.needsUpdate=!0}const io=38,so=new Float32Array(io*3),ih=new Float32Array(io);for(let S=0;S<io;S++)so[S*3]=(Math.random()-.5)*11.5,so[S*3+1]=dt+.5+Math.random()*1.9,so[S*3+2]=-3.6+Math.random()*5.2,ih[S]=Math.random()*Math.PI*2;const wa=new $e;wa.setAttribute("position",new Cn(so,3));const sh=new oa({color:16774096,size:.09,transparent:!0,opacity:.55,depthWrite:!1}),cf=new fc(wa,sh);e.add(cf);const ro=18,oo=new Float32Array(ro*3),mi=new Float32Array(ro*3);for(let S=0;S<ro;S++)mi[S*3]=(Math.random()-.5)*18,mi[S*3+1]=.5+Math.random()*1.8,mi[S*3+2]=3+Math.random()*5.5,oo[S*3]=mi[S*3],oo[S*3+1]=mi[S*3+1],oo[S*3+2]=mi[S*3+2];const Ta=new $e;Ta.setAttribute("position",new Cn(oo,3));const rh=new oa({color:16770168,size:.16,transparent:!0,opacity:0,blending:ta,depthWrite:!1}),hf=new fc(Ta,rh);e.add(hf);const oh=new qt,uf=new qt(13124630),df=new qt(16743726),ff=new qt(15232040),pf=new qt(16753738),mf=new qt(15119450),gf=new qt(16773286),Bn=new ie;Bn.position.set(-3.35,dt+.76,.78),Bn.visible=!1;const ah=Bt(null,13136942,.75,0),_f=Bt(null,15918799,.72,.05),Aa=new Nt(new Ze(.145,12,10),te);Aa.scale.set(1,.72,1),Aa.position.set(.08,.09,-.06),Bn.add(Aa),Bn.add(ut(.11,.11,.03,12,ah,.08,.16,-.06,!1));for(const[S,H]of[[-.42,.02],[.42,.06]]){Bn.add(ut(.115,.072,.08,12,_f,S,.042,H)),Bn.add(ut(.095,.095,.018,12,ah,S,.076,H,!1));const w=B(.16,.016,.026,vt,S+.08,.09,H+.05,!1);w.rotation.y=.45,w.rotation.z=.18,Bn.add(w)}gt(Bn,-.42,.14,.02,3,.055,.62,!1,"served-meal"),gt(Bn,.08,.22,-.06,3,.062,.72,!1,"served-meal"),gt(Bn,.42,.14,.06,3,.052,.58,!1,"served-meal"),e.add(Bn);function vf(S){Bn.visible=S}function xf(S){M=S}function Mf(S){E=S,qe.color.setRGB(1-S*.65,1-S*.62,1-S*.45),oh.setRGB(1-S*.55,.98-S*.48,.95-S*.3);for(const H of r)H.mesh.material.color.copy(oh);sh.opacity=(1-S)*.52,rh.opacity=S*.85;for(const H of v)H.material.opacity=S*.55}function yf(S,H){for(const W of r)W.mesh.quaternion.copy(H.quaternion),W.mesh.position.y=W.baseY+Math.max(0,Math.sin(S*4.2+W.phase))*.04;for(const W of o)W.group.rotation.z=Math.sin(S*.9+W.phase)*.018,W.group.rotation.x=Math.cos(S*.7+W.phase)*.012;for(const W of a)W.group.rotation.z=Math.sin(S*1.3+W.phase)*.035;for(const W of s){if(W.zone!=="workshop"||!W.glowMesh)continue;const ct=W.glowMesh.material;W.glowMesh.userData.baseGlow||(W.glowMesh.userData.baseGlow=ct.color.clone(),W.glowMesh.userData.baseScale=W.glowMesh.scale.x);const St=W.glowMesh.userData.baseGlow,Gt=W.glowMesh.userData.baseScale;if(Jc){const Ne=.5+.5*Math.sin(S*3.4);ct.color.copy(St).lerp(new qt(1,.92,.62),.18+Ne*.28),W.glowMesh.scale.setScalar(Gt*(1+Ne*.08))}else ct.color.copy(St),W.glowMesh.scale.setScalar(Gt)}const w=M.has("stove"),X=M.has("utekok"),nt=M.has("radio"),j=M.has("well");g+=((w?1:0)-g)*.08,h+=((X?1:0)-h)*.08;const yt=.5+.5*Math.sin(S*4.2);c&&c.color.copy(uf).lerp(df,Math.min(1,g*.82+yt*.18)),d&&d.color.copy(ff).lerp(pf,Math.min(1,g*.72+yt*.2));const bt=M.has("counter");for(const W of p)W.mesh.position.y=W.baseY+(bt?Math.abs(Math.sin(S*13))*.065:0),W.mesh.rotation.z=bt?Math.sin(S*13)*.22:0;for(const W of u)W.mesh.position.y=W.baseY+(g>.05?Math.abs(Math.sin(S*14))*.016*g:0);const ht=nt?.45+.55*(.5+.5*Math.sin(S*6.5)):.15;for(const W of m)W.color.copy(mf).lerp(gf,ht);for(const W of _){const ct=W.baseY+(j?Math.sin(S*3.8)*.16:0);W.mesh.position.y+=(ct-W.mesh.position.y)*.12}for(const W of l){const ct=W.tag==="base-stove"||W.tag==="t1-stove"||W.tag==="t2-stove"?g:W.tag==="utekok"?h:0,St=W.tag==="served-meal"?.22:0,Gt=(S*(W.speed+ct*.1)+W.phase)%1;W.mesh.position.set(W.baseX+Math.sin(Gt*Math.PI*2+W.phase*6)*.14*Gt,W.baseY+Gt*W.maxRise*(1+ct*.25),W.baseZ+Math.cos(Gt*Math.PI*2+W.phase*5)*.08*Gt);const Ne=(.65+Gt*1.35)*(1+ct*.28);W.mesh.scale.setScalar(Ne),W.mesh.material.opacity=Math.sin(Gt*Math.PI)*(W.baseOpacity+ct*.18+St)}if(E<.95){const W=wa.attributes.position;for(let ct=0;ct<io;ct++)W.setY(ct,dt+.55+(ih[ct]+S*.08)%1.8);W.needsUpdate=!0}if(E>.05){const W=Ta.attributes.position;for(let ct=0;ct<ro;ct++)W.setXYZ(ct,mi[ct*3]+Math.sin(S*.8+ct*1.7)*.55,mi[ct*3+1]+Math.sin(S*1.5+ct*2.3)*.28,mi[ct*3+2]+Math.cos(S*.7+ct*1.3)*.45);W.needsUpdate=!0}}const Sf=[{id:"counter",zone:"kitchen",minTier:0,label:"Kitchen Counter",actionLabel:()=>"Prepare Meal",activeToast:()=>"Chopping ingredients at the counter",coldMessage:"Kitchen counter",verb:"chop",icon:"chop",standPos:{x:-2.42,z:-2.28},faceTarget:{x:-2.05,z:-3.55},iconPos:{x:-2.15,y:2.45,z:-3.45},hitMeshes:gr,occupantId:null},{id:"stove",zone:"kitchen",minTier:0,label:"Stove",actionLabel:()=>"Prepare Meal",activeToast:S=>S===0?"Cooking over the low stove embers":S===1?"Cooking at the hearth stove":"Cooking at the cozy stove",coldMessage:"Stove embers",verb:"cook",icon:"pot",standPos:{x:-4.22,z:-2.18},faceTarget:{x:-4.75,z:-3.45},iconPos:{x:-4.65,y:2.55,z:-3.35},hitMeshes:Ts,occupantId:null},{id:"table_serve",zone:"kitchen",minTier:0,label:"Kitchen Table",actionLabel:()=>"Serve Meal",activeToast:()=>"Meal served on the kitchen table!",coldMessage:"Kitchen table",verb:"warm",icon:"meal",standPos:{x:-3.35,z:-.25},faceTarget:{x:-3.35,z:.78},iconPos:{x:-3.35,y:2.15,z:.78},hitMeshes:eo,occupantId:null},{id:"table_seat_left",zone:"kitchen",minTier:0,label:"Kitchen Chair (Left)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-4.46,z:.78},faceTarget:{x:-3.35,z:.78},iconPos:{x:-4.12,y:2.35,z:.78},hitMeshes:[],occupantId:null},{id:"table_seat_right",zone:"kitchen",minTier:0,label:"Kitchen Chair (Right)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-2.24,z:.78},faceTarget:{x:-3.35,z:.78},iconPos:{x:-2.58,y:2.35,z:.78},hitMeshes:[],occupantId:null},{id:"workbench",zone:"workshop",minTier:1,label:"Workbench",actionLabel:()=>"Tinker at Bench",activeToast:()=>"Sawing & crafting at the workbench",coldMessage:"Battered sawhorse — upgrade Workshop to T1 to craft",verb:"tinker",icon:"tools",standPos:{x:4.18,z:1.08},faceTarget:{x:5.25,z:.85},iconPos:{x:5.05,y:2.45,z:.72},hitMeshes:T,occupantId:null},{id:"hall_storage",zone:"workshop",minTier:1,label:"Hallway Chest",actionLabel:()=>"Store Crafted Goods",activeToast:()=>"Storing finished woodworking on the hall chest",coldMessage:"Upgrade Workshop to T1 to store crafted goods",verb:"warm",icon:"tools",standPos:{x:.72,z:1.02},faceTarget:{x:.55,z:-.15},iconPos:{x:.55,y:2.15,z:-.15},hitMeshes:[],occupantId:null},{id:"radio",zone:"bedroom",minTier:1,label:"Vintage Radio",actionLabel:()=>"Tune Radio",activeToast:()=>"Tuning the Swedish shortwave radio",coldMessage:"No radio yet — upgrade Bedroom to T1",verb:"radio",icon:"radio",standPos:{x:1.72,z:-2.42},faceTarget:{x:1.15,z:-3.35},iconPos:{x:1.25,y:2.48,z:-3.35},hitMeshes:k,occupantId:null},{id:"bed",zone:"bedroom",minTier:0,label:"Bed",actionLabel:()=>"Rest by Bed",activeToast:()=>"Taking a quiet breather",coldMessage:"Simple floor mattress",verb:"rest",icon:"rest",standPos:{x:3.35,z:-2.15},faceTarget:{x:4.7,z:-3.05},iconPos:{x:4.4,y:2.15,z:-3},hitMeshes:q,occupantId:null},{id:"well",zone:"yard",minTier:2,label:"Stone Well",actionLabel:()=>"Draw Water",activeToast:()=>"Drawing fresh water from the stone well",coldMessage:"Upgrade Yard to T2 to build the stone well",verb:"warm",icon:"water",standPos:{x:-7.95,z:4.65},faceTarget:{x:-9.4,z:4.6},iconPos:{x:-9.4,y:3.15,z:4.6},hitMeshes:Z,occupantId:null},{id:"utekok",zone:"yard",minTier:1,label:"Outdoor Kitchen",actionLabel:()=>"Cook Outdoors",activeToast:()=>"Simmering soup at the outdoor kitchen",coldMessage:"Upgrade Yard to T1 to build the outdoor kitchen",verb:"cook",icon:"pot",standPos:{x:-8.15,z:-1.65},faceTarget:{x:-9.8,z:-2},iconPos:{x:-9.6,y:2.75,z:-2},hitMeshes:G,occupantId:null}],bf={kitchen:new D(-3.5,1,-1),workshop:new D(4.5,1,.8),bedroom:new D(3.2,1,-2.5),yard:new D(.5,.8,5.2)};return{root:e,walkableMeshes:n,anchors:Sf,warmLights:s,tacticalGroup:vr,sightConePivot:xr,setZoneTier:Mr,setSnow:lf,setNight:Mf,setActiveStations:xf,setMealServed:vf,setCraftStored:rn,setCraftCategoryProps:jd,setWorkbenchCrafting:Jd,setStationOccupied:tf,getStationStates:ef,updateStationStates:nf,updateProps:yf,zoneCenters:bf}}const Pd=["table_seat_left","table_seat_right"];function Un(i){return i==="table_seat"||i==="table_seat_left"||i==="table_seat_right"}const js={wood:{id:"wood",shortLabel:"Trä",label:"Trä & Snickeri",icon:"🪚",benchPropHint:"Plankor, hammare & såg",animKey:"craft_wood",xp:24,rewardText:"Virke",startToast:"Går till hyvelbänken för att snickra...",workToast:"Hamrar & sågar vid hyvelbänken",carryToast:"Bär färdigt snickeri till hallkistan...",doneToast:"Snickeri klart & undanställt!"},electronics:{id:"electronics",shortLabel:"Elektronik",label:"Elektronik",icon:"📻",benchPropHint:"Kretskort, radiodelar & lödkolv",animKey:"craft_electronics",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att löda elektronik...",workToast:"Löder & kopplar radiodelar vid bänken",carryToast:"Bär den färdiga elektroniken till hallkistan...",doneToast:"Elektronik klar & undanställd!"},textile:{id:"textile",shortLabel:"Kläder",label:"Kläder & Textil",icon:"🧵",benchPropHint:"Vikt ylletyg & trådrulle",animKey:"craft_textile",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att sy kläder...",workToast:"Syr & lappar tyg vid bänken",carryToast:"Bär de färdiga kläderna till hallkistan...",doneToast:"Kläder klara & undanställda!"},items:{id:"items",shortLabel:"Prylar",label:"Prylar & Verktyg",icon:"🏮",benchPropHint:"Lykta, läderremmar & bryne",animKey:"craft_items",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att fixa prylar...",workToast:"Sätter ihop & slipar prylar vid bänken",carryToast:"Bär de färdiga prylarna till hallkistan...",doneToast:"Prylar klara & undanställda!"}},z1=["wood","electronics","textile","items"];function Ld(i){return i==="wood"||i==="electronics"||i==="textile"||i==="items"}function Go(i,t,e){var c;const n=e==null?void 0:e.tier,s=e==null?void 0:e.anchor,r=(e==null?void 0:e.baseId)??(s==null?void 0:s.baseId)??"bondgarden",o=(e==null?void 0:e.buildingId)??(s==null?void 0:s.buildingId)??((s==null?void 0:s.zone)==="yard"?"yard":"torp");if(n!==void 0&&((c=s==null?void 0:s.animOverrides)!=null&&c[n])){const d=s.animOverrides[n];if(t.has(d))return d}if(n!==void 0){const d=`${r}_${o}_${i}_t${n}`;if(t.has(d))return d}const a=`${o}_${i}`;if(t.has(a))return a;const l=e==null?void 0:e.craftCategory;if(i==="tinker"&&l){if(n!==void 0){const p=`${r}_${o}_craft_${l}_t${n}`;if(t.has(p))return p}const d=`${o}_craft_${l}`;if(t.has(d))return d;const u=`craft_${l}`;if(t.has(u))return u}return i==="chop"&&t.has("chop")?"chop":i==="tinker"&&t.has("craft_wood")?"craft_wood":i==="cook"&&t.has("cook")?"cook":i==="tinker"&&t.has("craft")?"craft":i==="radio"&&t.has("radio")?"radio":i==="eat"&&t.has("eat")?"eat":"idle"}function Eu(i){return i.faceTarget.x<i.standPos.x-.05}function k1(i){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,34,64,64,60);if(n.addColorStop(0,"rgba(255, 224, 158, 0.42)"),n.addColorStop(1,"rgba(255, 224, 158, 0)"),e.fillStyle=n,e.beginPath(),e.arc(64,64,60,0,Math.PI*2),e.fill(),e.fillStyle="#f6ecd6",e.strokeStyle="#4a321f",e.lineWidth=4.5,e.beginPath(),e.arc(64,58,39,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="rgba(168, 126, 76, 0.45)",e.lineWidth=2,e.beginPath(),e.arc(64,58,33,0,Math.PI*2),e.stroke(),e.lineCap="round",e.lineJoin="round",i==="chop")e.fillStyle="#c89b62",e.strokeStyle="#4a301a",e.lineWidth=3,e.beginPath(),e.roundRect(42,62,44,16,4),e.fill(),e.stroke(),e.fillStyle="#d96b27",e.beginPath(),e.arc(54,62,5,0,Math.PI*2),e.fill(),e.fillStyle="#5c8c42",e.beginPath(),e.arc(64,61,4.5,0,Math.PI*2),e.fill(),e.fillStyle="#cbd2d6",e.strokeStyle="#3b2818",e.beginPath(),e.moveTo(54,54),e.lineTo(79,40),e.lineTo(82,46),e.lineTo(58,59),e.closePath(),e.fill(),e.stroke();else if(i==="meal"){e.fillStyle="#b95c34",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.arc(64,58,20,0,Math.PI),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#e09b4a",e.beginPath(),e.ellipse(64,58,19,6,0,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=2.8;for(const r of[56,65,73])e.beginPath(),e.moveTo(r,48),e.quadraticCurveTo(r-3,41,r+2,35),e.stroke()}else if(i==="pot"||i==="warm"){e.fillStyle="#b96534",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.roundRect(44,56,40,22,7),e.fill(),e.stroke(),e.beginPath(),e.moveTo(41,56),e.lineTo(87,56),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=3;for(const r of[54,64,74])e.beginPath(),e.moveTo(r,49),e.quadraticCurveTo(r-4,42,r+2,35),e.stroke()}else if(i==="tools")e.strokeStyle="#5a3a22",e.lineWidth=5,e.beginPath(),e.moveTo(47,74),e.lineTo(75,46),e.stroke(),e.fillStyle="#6b6762",e.strokeStyle="#3b2818",e.lineWidth=3,e.save(),e.translate(73,48),e.rotate(Math.PI/4),e.beginPath(),e.roundRect(-13,-7,26,13,3),e.fill(),e.stroke(),e.restore(),e.strokeStyle="#c28d4b",e.lineWidth=3,e.beginPath(),e.arc(54,46,7,.3,Math.PI*1.6),e.stroke();else if(i==="radio"){e.fillStyle="#c97b2c",e.beginPath(),e.arc(64,66,6,0,Math.PI*2),e.fill(),e.strokeStyle="#8c521c",e.lineWidth=3.4;for(const r of[14,23,31])e.beginPath(),e.arc(64,66,r,-Math.PI*.78,-Math.PI*.22),e.stroke()}else i==="water"?(e.fillStyle="#5b96b8",e.strokeStyle="#2d4b5e",e.lineWidth=3.2,e.beginPath(),e.moveTo(64,34),e.bezierCurveTo(80,54,82,74,64,77),e.bezierCurveTo(46,74,48,54,64,34),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.65)",e.beginPath(),e.ellipse(58,58,3.5,6,-.3,0,Math.PI*2),e.fill()):i==="rest"&&(e.fillStyle="#73829e",e.strokeStyle="#364154",e.lineWidth=3,e.beginPath(),e.arc(60,58,17,.4,Math.PI*1.75),e.quadraticCurveTo(54,58,66,44),e.fill(),e.stroke(),e.fillStyle="#524030",e.font="bold 20px Georgia, serif",e.fillText("z",72,54));const s=new Ks(t);return s.colorSpace=Ge,s.needsUpdate=!0,s}class H1{constructor(){_e(this,"fxGroup",new ie);_e(this,"anchors",new Map);_e(this,"iconSprites",new Map);_e(this,"iconTextures",new Map);_e(this,"particles",[]);_e(this,"radioRings",[]);_e(this,"sawdustGeo",new bs(.055,.025,.035));_e(this,"dropletGeo",new Ze(.042,6,5));_e(this,"ringGeo",new to(.1,.145,22));_e(this,"fxTimers",{counter:0,workbench:0,radio:0,well:0});_e(this,"craftCategory","wood")}setCraftCategory(t){this.craftCategory=t}register(t){this.anchors.set(t.id,t);let e=this.iconTextures.get(t.icon);e||(e=k1(t.icon),this.iconTextures.set(t.icon,e));const n=new Ic({map:e,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),s=new hd(n);s.position.set(t.iconPos.x,t.iconPos.y,t.iconPos.z),s.scale.set(.68,.68,1),s.renderOrder=10,this.fxGroup.add(s),this.iconSprites.set(t.id,s)}get(t){return this.anchors.get(t)}all(){return[...this.anchors.values()]}isUnlocked(t,e){const n=this.anchors.get(t);return n?e[n.zone]>=n.minTier:!1}reserve(t,e){const n=this.anchors.get(t);return!n||n.occupantId&&n.occupantId!==e?!1:(this.releaseByOccupant(e),n.occupantId=e,!0)}releaseByOccupant(t){for(const e of this.anchors.values())e.occupantId===t&&(e.occupantId=null)}getAnchorOf(t){for(const e of this.anchors.values())if(e.occupantId===t)return e;return null}getActiveStationIds(){const t=new Set;for(const e of this.anchors.values())e.occupantId&&t.add(e.id);return t}pickNpcAnchor(t,e,n){const s=[];for(const r of n){const o=this.anchors.get(r);o&&(e[o.zone]<o.minTier||o.occupantId&&o.occupantId!==t||s.push(o))}return s.length===0?null:s[Math.floor(Math.random()*s.length)]}update(t,e,n){for(const l of this.anchors.values()){const c=this.iconSprites.get(l.id);if(!c)continue;const d=l.occupantId!==null&&n[l.zone]>=l.minTier,u=c.material,p=d?.94:0;u.opacity+=(p-u.opacity)*Math.min(1,t*7),c.visible=u.opacity>.02,c.visible&&(c.position.y=l.iconPos.y+Math.sin(e*3.1+l.iconPos.x)*.09)}const s=this.anchors.get("counter");if(s&&s.occupantId&&n[s.zone]>=s.minTier&&(this.fxTimers.counter+=t,this.fxTimers.counter>=.22)){this.fxTimers.counter=0;const l=[14709803,6066498,15913364];for(let c=0;c<2;c++){const d=new De({color:l[Math.floor(Math.random()*l.length)],transparent:!0,opacity:.94}),u=new Nt(this.sawdustGeo,d);u.position.set(s.faceTarget.x+(Math.random()-.5)*.45,1.22,s.faceTarget.z+(Math.random()-.5)*.28),this.fxGroup.add(u),this.particles.push({mesh:u,vel:new D((Math.random()-.5)*.9,.85+Math.random()*.55,(Math.random()-.5)*.6),age:0,maxAge:.55+Math.random()*.2,kind:"sawdust"})}}const r=this.anchors.get("workbench");if(r&&r.occupantId&&n[r.zone]>=r.minTier&&(this.fxTimers.workbench+=t,this.fxTimers.workbench>=.24)){this.fxTimers.workbench=0;for(let l=0;l<2;l++){const c=r.occupantId==="erik"?"wood":this.craftCategory,d={wood:[15056514,13211220],electronics:[16757575,16769162],textile:[14272419,11030591],items:[14212578,11569738]},u=new De({color:d[c][l%2],transparent:!0,opacity:.92}),p=new Nt(c==="electronics"?this.dropletGeo:this.sawdustGeo,u);c==="electronics"&&p.scale.setScalar(.55+Math.random()*.35),p.position.set(r.faceTarget.x+(Math.random()-.5)*.7,1.15,r.faceTarget.z+(Math.random()-.5)*.4),p.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.fxGroup.add(p),this.particles.push({mesh:p,vel:c==="electronics"?new D((Math.random()-.5)*1.4,1.3+Math.random()*.8,(Math.random()-.5)*1):new D((Math.random()-.5)*1.1,.9+Math.random()*.65,(Math.random()-.5)*.8),age:0,maxAge:c==="electronics"?.4+Math.random()*.2:.65+Math.random()*.25,kind:"sawdust"})}}const o=this.anchors.get("radio");if(o&&o.occupantId&&n[o.zone]>=o.minTier&&(this.fxTimers.radio+=t,this.fxTimers.radio>=.45)){this.fxTimers.radio=0;const l=new De({color:16766586,transparent:!0,opacity:.85,side:wn,depthWrite:!1}),c=new Nt(this.ringGeo,l);c.position.set(o.faceTarget.x,1.55,o.faceTarget.z+.08),c.rotation.x=-.35,this.fxGroup.add(c),this.particles.push({mesh:c,vel:new D(0,.32,.05),age:0,maxAge:1.05,kind:"ring"})}const a=this.anchors.get("well");if(a&&a.occupantId&&n[a.zone]>=a.minTier&&(this.fxTimers.well+=t,this.fxTimers.well>=.28)){this.fxTimers.well=0;for(let l=0;l<2;l++){const c=new De({color:10147051,transparent:!0,opacity:.88}),d=new Nt(this.dropletGeo,c);d.position.set(a.faceTarget.x+(Math.random()-.5)*.45,1.15,a.faceTarget.z+(Math.random()-.5)*.45),this.fxGroup.add(d),this.particles.push({mesh:d,vel:new D((Math.random()-.5)*.8,1.15+Math.random()*.55,(Math.random()-.5)*.8),age:0,maxAge:.65,kind:"droplet"})}}for(let l=this.particles.length-1;l>=0;l--){const c=this.particles[l];if(c.age+=t,c.age>=c.maxAge){this.fxGroup.remove(c.mesh),c.mesh.material.dispose(),this.particles.splice(l,1);continue}const d=c.age/c.maxAge;c.mesh.position.addScaledVector(c.vel,t),c.kind==="sawdust"||c.kind==="droplet"||c.kind==="chop"?c.vel.y-=3.6*t:c.kind==="ring"&&c.mesh.scale.setScalar(1+d*2.8),c.mesh.material.opacity=Math.max(0,(1-d)*.9)}}}const G1={kitchen:{minX:-5.55,maxX:-1.15,minZ:-3.05,maxZ:1.42},bedroom:{minX:.25,maxX:5.45,minZ:-3.05,maxZ:-1.28},workshop:{minX:.25,maxX:5.35,minZ:.92,maxZ:1.48}},Zs={minX:-.55,maxX:1.68,minZ:-.75,maxZ:.88},Dd=[{name:"workshop-north-wall-east",rect:{minX:3.05,maxX:6.65,minZ:-.95,maxZ:.78}},{name:"workshop-north-wall-west",rect:{minX:-.65,maxX:1.75,minZ:-.95,maxZ:.78}},{name:"kitchen-divider-south",rect:{minX:-1.02,maxX:.08,minZ:-.92,maxZ:2.35}},{name:"kitchen-divider-north",rect:{minX:-1.02,maxX:.08,minZ:-4.35,maxZ:-2.28}},{name:"ext-north-wall",rect:{minX:-6.65,maxX:6.65,minZ:-4.55,maxZ:-3.22}},{name:"ext-east-wall",rect:{minX:5.65,maxX:6.85,minZ:-4.35,maxZ:2.35}},{name:"ext-south-wall-west",rect:{minX:-6.95,maxX:2.25,minZ:1.65,maxZ:3.78}},{name:"ext-south-wall-east",rect:{minX:3.55,maxX:6.95,minZ:1.65,maxZ:3.78}}],qn={minX:-6.95,maxX:6.95,minZ:-4.65,maxZ:3.85},V1={minX:-12,maxX:11.8,minZ:-7.5,maxZ:9},W1=[{id:"kitchen-bedroom",a:"kitchen",b:"bedroom",pointA:{x:-1.25,z:-1.65},mid:{x:-.5,z:-1.65},pointB:{x:.32,z:-1.65}},{id:"bedroom-workshop",a:"bedroom",b:"workshop",pointA:{x:2.4,z:-1.32},mid:{x:2.4,z:-.6},pointB:{x:2.4,z:.96}},{id:"kitchen-yard",a:"kitchen",b:"yard",pointA:{x:-5.55,z:-.8},mid:{x:-6.5,z:-.8},pointB:{x:-7.5,z:-.8}},{id:"workshop-yard",a:"workshop",b:"yard",pointA:{x:2.9,z:1.45},mid:{x:2.9,z:2.2},pointB:{x:2.9,z:3.92}}];function la(i,t){return i.x>=t.minX&&i.x<=t.maxX&&i.z>=t.minZ&&i.z<=t.maxZ}function wu(i,t){return{x:Math.max(t.minX,Math.min(t.maxX,i.x)),z:Math.max(t.minZ,Math.min(t.maxZ,i.z))}}function vc(i,t,e){for(let n=1;n<16;n++){const s=n/16;if(la({x:i.x+(t.x-i.x)*s,z:i.z+(t.z-i.z)*s},e))return!0}return!1}function ga(i){return i.x>=-6.5&&i.x<=-.5&&i.z>=-4.2&&i.z<=2.2?"kitchen":i.x>-.5&&i.x<=6.5&&i.z>=-4.2&&i.z<=-.6?"bedroom":i.x>-.5&&i.x<=6.5&&i.z>-.6&&i.z<=2.2?"workshop":"yard"}function Tu(i){for(const t of Dd)if(la(i,t.rect))return t.name;return null}function ca(i){let t=i.x,e=i.z;for(const n of Dd){const s=n.rect;if(t>=s.minX&&t<=s.maxX&&e>=s.minZ&&e<=s.maxZ){const r=Math.abs(t-s.minX),o=Math.abs(s.maxX-t),a=Math.abs(e-s.minZ),l=Math.abs(s.maxZ-e),c=Math.min(r,o,a,l);c===l?e=s.maxZ+.04:c===a?e=s.minZ-.04:c===r?t=s.minX-.04:t=s.maxX+.04}}return{x:t,z:e}}function Au(i){const t=ga(i);if(t!=="yard"){let n=wu(i,G1[t]);if(t==="workshop"&&la(n,Zs)){const s=Math.abs(Zs.maxX-n.x);Math.abs(Zs.maxZ-n.z)<=s?n.z=Zs.maxZ+.06:n.x=Zs.maxX+.06}return n=ca(n),{point:n,region:t}}const e=wu(i,V1);if(la(e,qn)){const n=Math.abs(e.x-qn.minX),s=Math.abs(qn.maxX-e.x),r=Math.abs(e.z-qn.minZ),o=Math.abs(qn.maxZ-e.z),a=Math.min(n,s,r,o);a===n?e.x=qn.minX-.1:a===s?e.x=qn.maxX+.1:a===r?e.z=qn.minZ-.1:e.z=qn.maxZ+.1}return{point:e,region:"yard"}}function X1(i,t){if(!vc(i,t,qn))return[t];const n=[i,...[{x:-7.5,z:-5.2},{x:7.5,z:-5.2},{x:-7.5,z:4.05},{x:7.5,z:4.05}],t],s=n.length,r=new Array(s).fill(1/0),o=new Array(s).fill(-1),a=new Array(s).fill(!1);r[0]=0;for(let d=0;d<s;d++){let u=-1;for(let p=0;p<s;p++)!a[p]&&(u===-1||r[p]<r[u])&&(u=p);if(u===-1||r[u]===1/0)break;a[u]=!0;for(let p=0;p<s;p++){if(a[p]||u===p||vc(n[u],n[p],qn))continue;const m=Math.hypot(n[u].x-n[p].x,n[u].z-n[p].z);r[u]+m<r[p]&&(r[p]=r[u]+m,o[p]=u)}}if(o[s-1]===-1)return[t];const l=[];let c=s-1;for(;c!==0&&c!==-1;)l.push(n[c]),c=o[c];return l.reverse()}function ul(i,t,e,n){if(n==="yard"){i.push(...X1(t,e));return}n==="workshop"&&vc(t,e,Zs)&&i.push({x:1.95,z:1.15}),i.push(e)}function Wi(i,t){const e=Au(i),n=Au(t),s=e.point,r=n.point;if(e.region===n.region){const p=[];return ul(p,s,r,e.region),p}const o=[{region:e.region,portals:[]}],a=new Set([e.region]);let l=null;for(;o.length>0;){const p=o.shift();for(const m of W1){let _=null,M=!0;if(m.a===p.region?(_=m.b,M=!0):m.b===p.region&&(_=m.a,M=!1),!_||a.has(_))continue;const g=[...p.portals,{portal:m,forward:M}];if(_===n.region){l=g;break}a.add(_),o.push({region:_,portals:g})}if(l)break}if(!l)return[r];const c=[];let d=s,u=e.region;for(const p of l){const m=p.forward?p.portal.pointA:p.portal.pointB,_=p.forward?p.portal.pointB:p.portal.pointA;ul(c,d,m,u),c.push(p.portal.mid),c.push(_),d=_,u=p.forward?p.portal.b:p.portal.a}return ul(c,d,r,u),c}const ha={kitchen:{1:{virke:4,ved:3},2:{virke:8,ved:6}},workshop:{1:{virke:5,ved:2},2:{virke:10,ved:4}},bedroom:{1:{virke:4,ved:3},2:{virke:8,ved:5}},yard:{1:{virke:5,ved:2,vatten:2},2:{virke:10,ved:5,vatten:4}}},Ru="solstorm_hd2d_state_v2";function on(i){return Math.max(0,Math.min(100,Math.round(i)))}function Vo(){return{day:1,freeUpgrades:!0,tableMealServed:!1,mealsCookedTotal:0,resources:{ved:10,ravaror:6,vatten:8,virke:6,maltider:2,radioSignal:0},zoneTiers:{kitchen:0,workshop:0,bedroom:0,yard:0},characters:{player:{id:"player",name:"Spelaren",role:"Överlevare · Bas 1",portraitUrl:"../assets/animations/life/player-idle-strip.webp",needs:{hunger:76,energi:84,varme:74,humor:78},skills:{matlagning:{level:1,xp:15,xpToNext:100},snickeri:{level:1,xp:10,xpToNext:100},overlevnad:{level:1,xp:20,xpToNext:100}},equipment:[{id:"knife",name:"Skärkniv",slot:"Verktyg",bonus:"+15% matlagning",icon:"🔪"},{id:"sweater",name:"Ylletröja",slot:"Kläder",bonus:"+12 värme",icon:"🧶"},{id:"pack",name:"Fältryggsäck",slot:"Bärsäck",bonus:"+4 bärkapacitet",icon:"🎒"}]},erik:{id:"erik",name:"Erik",role:"Gårdshjälp · Snickare",portraitUrl:"../assets/animations/life/erik-idle-strip.webp",needs:{hunger:56,energi:76,varme:70,humor:72},skills:{matlagning:{level:1,xp:5,xpToNext:100},snickeri:{level:2,xp:35,xpToNext:140},overlevnad:{level:1,xp:40,xpToNext:100}},equipment:[{id:"belt",name:"Snickarbälte",slot:"Verktyg",bonus:"+15% snickeri",icon:"🔨"},{id:"boots",name:"Gummistövlar",slot:"Skor",bonus:"Tålig på gården",icon:"🥾"}]}}}}class Y1{constructor(){_e(this,"state");_e(this,"listeners",new Set);this.state=this.load()}load(){var t,e;try{const n=window.localStorage.getItem(Ru);if(!n)return Vo();const s=JSON.parse(n),r=Vo();return{day:typeof s.day=="number"?s.day:r.day,freeUpgrades:typeof s.freeUpgrades=="boolean"?s.freeUpgrades:!0,tableMealServed:typeof s.tableMealServed=="boolean"?s.tableMealServed:!1,mealsCookedTotal:typeof s.mealsCookedTotal=="number"?s.mealsCookedTotal:0,resources:{...r.resources,...s.resources||{}},zoneTiers:{...r.zoneTiers,...s.zoneTiers||{}},characters:{player:(t=s.characters)!=null&&t.player?{...r.characters.player,...s.characters.player}:r.characters.player,erik:(e=s.characters)!=null&&e.erik?{...r.characters.erik,...s.characters.erik}:r.characters.erik}}}catch{return Vo()}}save(){try{window.localStorage.setItem(Ru,JSON.stringify(this.state))}catch{}for(const t of this.listeners)t()}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}get(){return this.state}reset(){this.state=Vo(),this.save()}setFreeUpgrades(t){this.state.freeUpgrades=t,this.save()}setTableMealServed(t){this.state.tableMealServed=t,this.save()}setZoneTier(t,e){this.state.zoneTiers[t]=e,this.save()}canAffordUpgrade(t,e){if(this.state.freeUpgrades||e===0)return!0;const n=ha[t][e],s=this.state.resources;return s.virke>=n.virke&&s.ved>=n.ved&&s.vatten>=(n.vatten??0)}payUpgradeIfEnabled(t,e){if(this.state.freeUpgrades||e===0)return!0;if(!this.canAffordUpgrade(t,e))return!1;const n=ha[t][e];return this.state.resources.virke-=n.virke,this.state.resources.ved-=n.ved,n.vatten&&(this.state.resources.vatten-=n.vatten),this.save(),!0}addXp(t,e,n){const s=this.state.characters[t].skills[e];s.xp+=n;let r=!1;for(;s.xp>=s.xpToNext;)s.xp-=s.xpToNext,s.level+=1,s.xpToNext=Math.round(s.xpToNext*1.38),r=!0;return r}completeMealCook(t){const e=this.state.resources;e.ravaror>0&&(e.ravaror-=1),e.vatten>0&&(e.vatten-=1),e.ved>0&&(e.ved-=1);const n=this.state.characters.player.skills.matlagning.level>=2?1:0,s=(t===0?1:t===1?2:3)+n;e.maltider+=s,this.state.mealsCookedTotal+=1,this.state.tableMealServed=!0;const r=this.state.characters.player.needs;r.varme=on(r.varme+8),r.humor=on(r.humor+6),r.energi=on(r.energi-4);const o=this.addXp("player","matlagning",28);return this.save(),{yieldMeals:s,leveledUp:o}}eatTableMeal(t,e=!0){e&&this.state.resources.maltider>0&&(this.state.resources.maltider-=1),e&&(this.state.tableMealServed=!1);const n=this.state.characters[t].needs,s=n.hunger,r=n.humor;return n.hunger=on(n.hunger+34),n.humor=on(n.humor+18),n.energi=on(n.energi+10),n.varme=on(n.varme+8),this.save(),{hungerGain:n.hunger-s,humorGain:n.humor-r}}completeWellDraw(t,e){const n=e===2?4:e===1?3:2;this.state.resources.vatten+=n,this.state.characters[t].needs.energi=on(this.state.characters[t].needs.energi-4);const s=this.addXp(t,"overlevnad",18);return this.save(),{waterGain:n,leveledUp:s}}completeWorkbenchCraft(t,e){const n=this.state.characters.player.equipment.some(l=>l.id==="toolbox"),s=(e===2?4:e===1?3:2)+(n?1:0);this.state.resources.virke+=s,this.state.characters[t].needs.energi=on(this.state.characters[t].needs.energi-5);const r=this.addXp(t,"snickeri",24);let o=null;const a=this.state.characters.player.equipment;return e>=1&&!n&&(a.push({id:"toolbox",name:"Verktygslåda",slot:"Verktyg",bonus:"+1 Virke vid snickeri",icon:"🧰"}),o="Verktygslåda"),this.save(),{virkeGain:s,leveledUp:r,unlockedGear:o}}completeRadioScan(t){this.state.resources.radioSignal+=1,this.state.characters[t].needs.humor=on(this.state.characters[t].needs.humor+10);const e=this.addXp(t,"overlevnad",25);return this.save(),{signals:this.state.resources.radioSignal,leveledUp:e}}completeBedRest(t,e){const n=this.state.characters[t].needs;n.energi=on(n.energi+(e===2?32:e===1?24:18)),n.varme=on(n.varme+(e===2?14:8)),n.humor=on(n.humor+8),this.save()}advanceDay(t){this.state.day+=1;const e=this.state.resources,n=this.state.zoneTiers,s=Math.max(1,3-n.kitchen+(t?1:0));e.ved=Math.max(0,e.ved-s),e.vatten=Math.max(0,e.vatten-2),e.maltider>0&&(e.maltider-=1);const r=n.yard===2?4:n.yard===1?2:0,o=n.yard===2?2:1;e.ravaror+=r,e.ved+=o;for(const l of["player","erik"]){const c=this.state.characters[l].needs;c.hunger=on(c.hunger-14),c.energi=on(c.energi+10);const d=(n.kitchen+n.bedroom)*3-(t?12:4);c.varme=on(c.varme+d),c.humor=on(c.humor+(n.kitchen>=2?4:0)-(c.hunger<30?8:0))}this.save();const a=r>0?" · +"+r+" Råvaror från gården":"";return{summary:"Dag "+this.state.day+" · -"+s+" Ved, -2 Vatten"+a}}getMilestones(){const t=this.state,e=t.zoneTiers,n=t.resources,s=["kitchen","workshop","bedroom","yard"].filter(a=>e[a]===2).length,r=[{id:"m1",title:"Laga första måltiden i köket",done:t.mealsCookedTotal>=1,progressText:Math.min(1,t.mealsCookedTotal)+"/1"},{id:"m2",title:"Uppgradera Köket till T1",done:e.kitchen>=1,progressText:e.kitchen>=1?"Klar":"Bas"},{id:"m3",title:"Samla förråd (10 Vatten & 8 Virke)",done:n.vatten>=10&&n.virke>=8,progressText:n.vatten+"/10 V · "+n.virke+"/8 Vi"},{id:"m4",title:"Lyssna på radion (1 signal)",done:n.radioSignal>=1,progressText:Math.min(1,n.radioSignal)+"/1"},{id:"m5",title:"Bygg ut hela Bondgården (alla 4 rum T2)",done:s===4,progressText:s+"/4 T2"}],o=r.filter(a=>a.done).length;return{milestones:r,readinessPct:Math.round(o/r.length*100)}}}const q1={matlagning:{name:"Matlagning",ico:"🍲"},snickeri:{name:"Snickeri",ico:"🪚"},overlevnad:{name:"Överlevnad",ico:"🧭"}},Z1={kitchen:"Köket",workshop:"Verkstaden",bedroom:"Sovrum & Radio",yard:"Gården"};function Wo(i,t,e,n){return'<div class="need-row'+(e<35?" need-low":"")+'"><div class="need-head"><span>'+t+" "+i+"</span><strong>"+e+'%</strong></div><div class="bar-track"><div class="bar-fill '+n+'" style="width:'+e+'%"></div></div></div>'}function $1(i){const t=["matlagning","snickeri","overlevnad"].map(n=>{const s=i.skills[n],r=Math.min(100,Math.round(s.xp/Math.max(1,s.xpToNext)*100)),o=q1[n];return'<div class="skill-row"><div class="skill-head"><span>'+o.ico+" "+o.name+'</span><span class="lv-pill">Nivå '+s.level+" · "+s.xp+"/"+s.xpToNext+' XP</span></div><div class="bar-track xp-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></div>'}).join(""),e=i.equipment.map(n=>'<div class="gear-card"><span class="gear-ico">'+n.icon+'</span><div class="gear-meta"><strong>'+n.name+"</strong><span>"+n.slot+" · "+n.bonus+"</span></div></div>").join("");return'<div class="char-hero"><div class="char-portrait" style="background-image:url('+i.portraitUrl+')"></div><div class="char-intro"><h3>'+i.name+"</h3><p>"+i.role+'</p></div></div><section class="sheet-sec"><h4>Behov</h4><div class="needs-grid">'+Wo("Hunger","🍲",i.needs.hunger,"fill-hunger")+Wo("Energi","⚡",i.needs.energi,"fill-energy")+Wo("Värme","🔥",i.needs.varme,"fill-warmth")+Wo("Humör","☀",i.needs.humor,"fill-morale")+'</div></section><section class="sheet-sec"><h4>Färdigheter</h4>'+t+'</section><section class="sheet-sec"><h4>Utrustning</h4><div class="gear-grid">'+e+"</div></section>"}class K1{constructor(t,e){_e(this,"activeTab","player");_e(this,"isOpen",!1);_e(this,"resBarEl");_e(this,"dayBadgeEl");_e(this,"modalEl");_e(this,"bodyEl");_e(this,"tabBtns");var n,s;this.store=t,this.cb=e,this.resBarEl=document.getElementById("res-bar"),this.dayBadgeEl=document.getElementById("day-badge"),this.modalEl=document.getElementById("sheet-modal"),this.bodyEl=document.getElementById("sheet-body"),this.tabBtns=document.querySelectorAll(".sheet-tab"),(n=document.getElementById("btn-sheet"))==null||n.addEventListener("click",()=>this.open("player")),(s=document.getElementById("sheet-close"))==null||s.addEventListener("click",()=>this.close()),this.modalEl.addEventListener("click",r=>{r.target===this.modalEl&&this.close()}),this.tabBtns.forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.tab;o&&this.setTab(o)})}),this.store.subscribe(()=>this.render()),this.render()}open(t="player"){this.isOpen=!0,this.activeTab=t,this.modalEl.classList.remove("hidden"),this.render()}close(){this.isOpen=!1,this.modalEl.classList.add("hidden")}setTab(t){this.activeTab=t,this.render()}isDrawerOpen(){return this.isOpen}render(){var l,c,d;const t=this.store.get(),e=t.resources;this.dayBadgeEl.textContent="Dag "+t.day;const n=t.tableMealServed?'<span class="res-chip res-waiting" title="Mat står på bordet">🍽 På bordet</span>':"";if(this.resBarEl.innerHTML='<span class="res-chip" title="Ved">🪵 <b>'+e.ved+'</b><small>Ved</small></span><span class="res-chip" title="Råvaror">🥕 <b>'+e.ravaror+'</b><small>Råv</small></span><span class="res-chip" title="Vatten">💧 <b>'+e.vatten+'</b><small>Vat</small></span><span class="res-chip" title="Virke">🪚 <b>'+e.virke+'</b><small>Virke</small></span><span class="res-chip" title="Måltider">🍲 <b>'+e.maltider+"</b><small>Mat</small></span>"+n+'<button id="btn-next-day" class="next-day-btn" type="button">+1 Dag</button>',(l=document.getElementById("btn-next-day"))==null||l.addEventListener("click",()=>this.cb.onAdvanceDay()),!this.isOpen)return;if(this.tabBtns.forEach(u=>u.classList.toggle("active",u.dataset.tab===this.activeTab)),this.activeTab==="player"||this.activeTab==="erik"){this.bodyEl.innerHTML=$1(t.characters[this.activeTab]);return}const{milestones:s,readinessPct:r}=this.store.getMilestones(),o=s.map(u=>'<div class="ms-row'+(u.done?" ms-done":"")+'"><span class="ms-check">'+(u.done?"✓":"○")+'</span><span class="ms-title">'+u.title+'</span><span class="ms-prog">'+u.progressText+"</span></div>").join(""),a=["kitchen","workshop","bedroom","yard"].map(u=>{const p=t.zoneTiers[u],m=p===0?"Bas":"T"+p,_=ha[u][1],M=ha[u][2],g=p===2?"Fullt utbyggd (T2)":(()=>{const h=p===0?_:M,v=h.vatten?", "+h.vatten+" Vatten":"";return"Nästa (T"+(p+1)+"): "+h.virke+" Virke, "+h.ved+" Ved"+v})();return'<div class="cost-row"><div><strong>'+Z1[u]+'</strong> <span class="tier-tag">'+m+'</span><div class="cost-sub">'+g+'</div></div><span class="free-badge">'+(t.freeUpgrades?"Gratis i testläge":"Kostnad aktiv")+"</span></div>"}).join("");this.bodyEl.innerHTML='<div class="base-banner"><div><strong>Bas 1: Bondgården</strong><span>1 / 9 baser · Radiosignaler: '+e.radioSignal+'</span></div><span class="free-badge big">'+(t.freeUpgrades?"Gratis i testläge":"Betalningsläge")+'</span></div><section class="sheet-sec"><div class="need-head"><span>Bas-beredskap</span><strong>'+r+'%</strong></div><div class="bar-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></section><section class="sheet-sec"><h4>Milstolpar</h4>'+o+'</section><section class="sheet-sec"><h4>Planerade uppgraderingskostnader</h4>'+a+'</section><div class="sheet-footer"><label class="free-toggle"><input id="chk-free-upg" type="checkbox" '+(t.freeUpgrades?"checked":"")+' /> Gratis uppgraderingar (testläge)</label><button id="btn-reset-save" class="reset-btn" type="button">Nollställ</button></div>',(c=document.getElementById("chk-free-upg"))==null||c.addEventListener("change",u=>{this.store.setFreeUpgrades(u.target.checked)}),(d=document.getElementById("btn-reset-save"))==null||d.addEventListener("click",()=>this.cb.onResetState())}}class J1{constructor(t){_e(this,"root");_e(this,"selected","wood");_e(this,"visible",!1);const e=document.createElement("div");e.id="craft-picker",e.className="craft-picker hidden",e.setAttribute("role","toolbar"),e.setAttribute("aria-label","Välj vad du vill tillverka");const n=document.createElement("span");n.className="craft-picker-title",n.textContent="Tillverka",e.appendChild(n);for(const s of z1){const r=js[s],o=document.createElement("button");o.type="button",o.className="craft-cat-btn"+(s===this.selected?" active":""),o.dataset.craft=s,o.title=r.label+" · "+r.benchPropHint,o.setAttribute("aria-label",r.label),o.innerHTML='<span class="craft-cat-ico">'+r.icon+'</span><span class="craft-cat-lbl">'+r.shortLabel+"</span>",o.addEventListener("click",a=>{a.stopPropagation(),t(s)}),e.appendChild(o)}for(const s of["pointerdown","pointerup","click"])e.addEventListener(s,r=>r.stopPropagation());document.getElementById("app").appendChild(e),this.root=e}setSelected(t){this.selected=t,this.root.querySelectorAll(".craft-cat-btn").forEach(e=>{const n=e.dataset.craft===t;e.classList.toggle("active",n),e.setAttribute("aria-pressed",n?"true":"false")})}getSelected(){return this.selected}setVisible(t){t!==this.visible&&(this.visible=t,this.root.classList.toggle("hidden",!t))}isVisible(){return this.visible}}const dr="../assets/animations/",Pi=document.getElementById("scene"),Li=new U1({canvas:Pi,antialias:!0,powerPreference:"high-performance"});Li.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Li.setSize(window.innerWidth,window.innerHeight);Li.outputColorSpace=Ge;Li.toneMapping=Hu;Li.toneMappingExposure=1.06;Li.shadowMap.enabled=!0;Li.shadowMap.type=zu;const gn=new e0,Id=new qt("#d8cdb8"),j1=new qt("#cfdbe3"),Q1=new qt("#121b2a");gn.background=Id.clone();gn.fog=new Dc("#d8cdb8",.014);const Vn=new Nn(34,window.innerWidth/window.innerHeight,.5,95),Ud=new X0(16774366,7037e3,.92);gn.add(Ud);const On=new $0(16770749,1.55);On.position.set(14,21,12);On.castShadow=!0;On.shadow.mapSize.set(1024,1024);On.shadow.camera.left=-18;On.shadow.camera.right=18;On.shadow.camera.top=16;On.shadow.camera.bottom=-16;On.shadow.camera.near=2;On.shadow.camera.far=52;On.shadow.bias=-8e-4;gn.add(On);const _a=new W0,va=N1(),Oe=B1(va,_a);gn.add(Oe.root);const Re=new H1;for(const i of Oe.anchors)Re.register(i);gn.add(Re.fxGroup);const Cu=new Set(["idle","walk","chop","cook","carry","carry_slow","carry_box","place_box","eat","craft","radio","craft_wood","craft_electronics","craft_textile","craft_items"]),Pu=new Set(["idle","walk","eat","craft"]),he=new Zr(_a,{idle:{url:dr+"life/player-idle-strip.webp",frames:6,fps:4.5},walk:{url:dr+"life/player-walk-strip.webp",frames:6,fps:8},chop:{url:"./sprites/player-chop-strip.webp",frames:4,fps:6.5},cook:{url:"./sprites/player-stove-strip.webp",frames:4,fps:4.8},carry:{url:"./sprites/player-carry-strip.webp",frames:4,fps:7.5},carry_slow:{url:"./sprites/player-carry-strip.webp",frames:4,fps:5.4},carry_box:{url:"./sprites/player-carry-box-strip.webp",frames:8,fps:6.5},place_box:{url:"./sprites/player-place-box-strip.webp",frames:6,fps:3.6,loop:!1},eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6},craft:{url:"./sprites/player-workshop-strip.webp",frames:4,fps:5.5},...F1,radio:{url:"./sprites/player-radio-strip.webp",frames:4,fps:4.2}},"idle",1.88,va.contactShadow,.54);he.group.position.set(-3.1,.28,-1.35);gn.add(he.group);const pe=new Zr(_a,{idle:{url:dr+"life/erik-idle-strip.webp",frames:6,fps:4.5},walk:{url:dr+"life/erik-walk-strip.webp",frames:6,fps:8},eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8},craft:{url:"./sprites/erik-workshop-strip.webp",frames:4,fps:5.5}},"idle",1.92,va.contactShadow,.54);pe.group.position.set(1.2,0,5.2);gn.add(pe.group);const Si=new Zr(_a,{idle:{url:dr+"life/cat-tabby-idle-strip.webp",frames:6,fps:3.5},walk:{url:dr+"life/cat-tabby-roam-strip.webp",frames:8,fps:8}},"idle",.86,va.contactShadow,.28);Si.group.position.set(2.4,.28,-1.8);gn.add(Si.group);const Ri=new Nt(new to(.18,.34,24),new De({color:16770227,transparent:!0,opacity:0,side:wn,depthWrite:!1}));Ri.rotation.x=-Math.PI/2;Ri.visible=!1;gn.add(Ri);let Ir=99;function tx(i,t,e){Ri.position.set(i,t+.04,e),Ri.scale.setScalar(.5),Ri.visible=!0,Ir=0}const jo=[],ex=new oi(.12,0);function nx(i){const t=[16768931,15906155,16774624,14187594];for(let e=0;e<16;e++){const n=new Nt(ex,new De({color:t[e%t.length],transparent:!0,opacity:.9})),s=e/16*Math.PI*2+Math.random()*.4,r=1.4+Math.random()*2.1;n.position.copy(i).add(new D((Math.random()-.5)*1.6,.2,(Math.random()-.5)*1.6)),gn.add(n),jo.push({mesh:n,vel:new D(Math.cos(s)*r,1.8+Math.random()*1.8,Math.sin(s)*r),life:0,maxLife:.65+Math.random()*.35})}}const xa=260,Qo=new Float32Array(xa*3),Nd=new Float32Array(xa);for(let i=0;i<xa;i++)Qo[i*3]=(Math.random()-.5)*32,Qo[i*3+1]=Math.random()*14,Qo[i*3+2]=(Math.random()-.5)*28,Nd[i]=1.1+Math.random()*1.3;const Vc=new $e;Vc.setAttribute("position",new Cn(Qo,3));const Wc=new fc(Vc,new oa({color:16251903,size:.22,transparent:!0,opacity:.85,depthWrite:!1}));Wc.visible=!1;gn.add(Wc);let fs=!1,Gn=!1,Gi=!1,En=0,dl=0;const Xe=new Y1,Qs=Xe.get(),Se={kitchen:Qs.zoneTiers.kitchen,workshop:Qs.zoneTiers.workshop,bedroom:Qs.zoneTiers.bedroom,yard:Qs.zoneTiers.yard},xc=["Base","T1","T2"],ix={kitchen:"Kitchen",workshop:"Workshop",bedroom:"Bedroom & Radio",yard:"Yard"},fl=document.getElementById("toast"),Fd=document.getElementById("hint"),Ur=document.getElementById("btn-action");let Lu=0;function Ie(i){fl.textContent=i,fl.classList.add("show"),Fd.classList.add("faded"),window.clearTimeout(Lu),Lu=window.setTimeout(()=>fl.classList.remove("show"),2e3)}function Od(){document.querySelectorAll(".upg-btn").forEach(i=>{const t=i.dataset.zone,e=Se[t];Oe.setZoneTier(t,e),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=xc[e])})}const Ma=new K1(Xe,{onAdvanceDay:()=>{const{summary:i}=Xe.advanceDay(Gn);Ie(i)},onResetState:()=>{Xe.reset();const i=Xe.get();for(const t of["kitchen","workshop","bedroom","yard"])Se[t]=i.zoneTiers[t];bi=!1,li=!1,Oe.setMealServed(!1),Od(),Ie("Testdata nollställd (Dag 1)")}}),Mc=new J1(i=>{qc(i)});Od();Oe.setMealServed(Qs.tableMealServed);document.querySelectorAll(".upg-btn").forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.zone,e=(Se[t]+1)%3;if(!Xe.payUpgradeIfEnabled(t,e)){Ie("För lite resurser (slå på Gratis i testläge i Bas-fliken)");return}Se[t]=e,Xe.setZoneTier(t,e),Oe.setZoneTier(t,e),Ut&&Ut.zone===t&&e<Ut.minTier&&(Re.releaseByOccupant("player"),Ut=null,he.setAnim("idle")),He&&He.zone===t&&e<He.minTier&&(He=null),se&&se.zone===t&&e<se.minTier&&(Re.releaseByOccupant("erik"),se=null,pe.setAnim("idle")),Ae&&Ae.zone===t&&e<Ae.minTier&&(Ae=null),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=xc[e]),nx(Oe.zoneCenters[t]),Ie(`${ix[t]} → ${xc[e]}`)})});const pl=document.getElementById("btn-night"),ml=document.getElementById("btn-snow"),gl=document.getElementById("btn-cam");pl.addEventListener("click",()=>{fs=!fs,pl.setAttribute("aria-pressed",String(fs)),pl.innerHTML=fs?'<span class="ico">☾</span><span class="lbl">Night</span>':'<span class="ico">☀</span><span class="lbl">Day</span>',Ie(fs?"Night · Warm lanterns lit":"Swedish afternoon sun")});ml.addEventListener("click",()=>{Gn=!Gn,ml.setAttribute("aria-pressed",String(Gn)),ml.innerHTML=Gn?'<span class="ico">❄</span><span class="lbl">Winter</span>':'<span class="ico">❄</span><span class="lbl">Summer</span>',Oe.setSnow(Gn),Wc.visible=Gn,Ie(Gn?"Winter snow settled":"Summer meadow restored")});gl.addEventListener("click",()=>{Gi=!Gi,gl.setAttribute("aria-pressed",String(Gi)),gl.innerHTML=Gi?'<span class="ico">◎</span><span class="lbl">Tactical</span>':'<span class="ico">⌂</span><span class="lbl">Base Cam</span>',Oe.tacticalGroup.visible=Gi,Ie(Gi?"Tactical Cam · Sight cone & cover":"Base Cam · 2.5D cutaway")});let $s=[],He=null,Ut=null;const Du=3.6;let an="none",ps=0,bi=Qs.tableMealServed,li=!1,gs=0;const sx=2.8;let ln="none",tr=0,Zn="wood",_l="wood",Pr=0;const ua=[{x:1.4,z:5.2},{x:-2.2,z:4.5},{x:6.2,z:4.6},{x:-4.2,z:4.2}],rx=["workbench","well","utekok"],Iu={x:.28,z:.04},Uu={x:.28,z:.04},ox=.72,ax=2.5;let Kn=[],Ae=null,se=null,zi=1.6,sr=0;function Xc(i){((se==null?void 0:se.id)===i||(Ae==null?void 0:Ae.id)===i)&&(Re.releaseByOccupant("erik"),se=null,Ae=null,sr=(sr+1)%ua.length,Kn=Wi({x:pe.group.position.x,z:pe.group.position.z},ua[sr]),zi=2.6)}function Yc(i,t){let e=null,n=1/0;for(const s of Pd){const r=Re.get(s);if(!r)continue;const o=t!=="player"&&((Ut==null?void 0:Ut.id)===s||(He==null?void 0:He.id)===s),a=t!=="erik"&&((se==null?void 0:se.id)===s||(Ae==null?void 0:Ae.id)===s);if(o||a)continue;const l=Math.hypot(i.x-r.standPos.x,i.z-r.standPos.z);l<n&&(n=l,e=r)}return e}function lx(){return Un(se==null?void 0:se.id)||Un(Ae==null?void 0:Ae.id)}function cx(){const i=Yc({x:pe.group.position.x,z:pe.group.position.z},"erik");i&&(Re.releaseByOccupant("erik"),se=null,Ae=i,Kn=Wi({x:pe.group.position.x,z:pe.group.position.z},i.standPos))}function Bd(){if(Xe.get().tableMealServed||bi)return Ie("Mat står redan på bordet — ät upp den först!"),!1;const i=Re.get("counter");return i?(an="chop",ps=0,ni(i.standPos,i,!0),Ie("Går till bänken för att laga mat..."),!0):!1}function zd(i){Zn=i,Mc.setSelected(i)}function qc(i){i&&Ld(i)&&zd(i);const t=Re.get("workbench");return t?Se[t.zone]<t.minTier?(ni(t.standPos,null),Ie(t.coldMessage),!1):(ln="craft",tr=0,ni(t.standPos,t,!1,!0),Ie(js[Zn].startToast),!0):!1}function Zc(){return bi||Xe.get().tableMealServed}function hx(){if(!Zc())return!1;if(li)return!0;let i=Yc({x:he.group.position.x,z:he.group.position.z},"player");if(!i){if(i=Re.get("table_seat_left")??null,!i)return!1;Xc(i.id)}return ni(i.standPos,i),li=!0,gs=0,Ie("Sätter sig och äter varm gryta"),!0}function ux(){if(li=!1,gs=0,Zc()){const i=lx();Xe.eatTableMeal("player",!i),i||(bi=!1,Oe.setMealServed(!1)),Ie("Mätt & varm (+Hunger, +Energi)")}Re.releaseByOccupant("player"),Ut=null,he.setAnim("idle")}function ni(i,t=null,e=!1,n=!1){li=!1,gs=0,e||(an="none",ps=0),n||(ln="none",tr=0),Re.releaseByOccupant("player"),Ut=null,He=t,t&&Xc(t.id),$s=Wi({x:he.group.position.x,z:he.group.position.z},i);const s=ga(i)==="yard"?0:.28;tx(i.x,s,i.z),Fd.classList.add("faded")}function $c(i){if(i==="counter"||i==="stove")return Bd();if(i==="workbench")return qc();if((i==="table_serve"||Un(i))&&Zc())return hx();const t=Re.get(i);return t?Se[t.zone]<t.minTier?(ni(t.standPos,null),Ie(t.coldMessage),!1):(ni(t.standPos,t),Ie(`Walking to ${t.label}`),!0):!1}let $n=null;Ur.addEventListener("click",()=>{$n&&$c($n.id)});const Nu=[{x:-3.2,z:-.7},{x:4.1,z:-1.7},{x:1.8,z:.8},{x:-1.4,z:3.9}];let vl=[],xl=1.6,Ml=0;function yl(i,t,e,n){if(t.length===0)return!1;const s=t[0],r=s.x-i.group.position.x,o=s.z-i.group.position.z,a=Math.hypot(r,o);Math.abs(r)>.04&&i.setFlipX(r<0),a<=e*n+.04?(i.group.position.x=s.x,i.group.position.z=s.z,t.shift()):(i.group.position.x+=r/a*e*n,i.group.position.z+=o/a*e*n);const l=ca({x:i.group.position.x,z:i.group.position.z});i.group.position.x=l.x,i.group.position.z=l.z;const c=ga(l)==="yard"?0:.28;return i.group.position.y+=(c-i.group.position.y)*Math.min(1,n*12),t.length>0}const Ti=new D(0,.4,.3);let fr=window.innerWidth<520?1.38:.96;function yc(){Ti.x=Math.max(-7.5,Math.min(7.5,Ti.x)),Ti.z=Math.max(-5,Math.min(6.5,Ti.z)),fr=Math.max(.68,Math.min(1.9,fr))}function kd(i){dl+=((Gi?1:0)-dl)*Math.min(1,i*5.5);const e=new D(0,14.5,16.5),n=new D(0,22,6.2),s=e.lerp(n,dl).multiplyScalar(fr);Vn.position.copy(Ti).add(s),Vn.lookAt(Ti.x,.2,Ti.z)}const Sl=new J0,bl=new Ot,ti=new Map;let vs=null,_s=null,$r=!1,rr=0;function dx(i,t){const e=Pi.getBoundingClientRect();bl.x=(i-e.left)/e.width*2-1,bl.y=-((t-e.top)/e.height)*2+1,Sl.setFromCamera(bl,Vn);const n=[];for(const o of Re.all())for(const a of o.hitMeshes){let l=!0,c=a;for(;c;){if(!c.visible){l=!1;break}c=c.parent}l&&n.push(a)}const s=Sl.intersectObjects(n,!1);if(s.length>0){const o=s[0].object.userData.station;if(Re.get(o)){$c(o);return}}const r=Sl.intersectObjects(Oe.walkableMeshes,!1);if(r.length>0){const o=r[0].point;ni({x:o.x,z:o.z},null)}}Pi.addEventListener("pointerdown",i=>{if(!Ma.isDrawerOpen()){if(Pi.setPointerCapture(i.pointerId),ti.set(i.pointerId,{x:i.clientX,y:i.clientY}),ti.size===1)vs={x:i.clientX,y:i.clientY},_s={x:i.clientX,y:i.clientY},$r=!1;else if(ti.size===2){const t=[...ti.values()];rr=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y),$r=!0}}});Pi.addEventListener("pointermove",i=>{if(ti.has(i.pointerId)){if(ti.set(i.pointerId,{x:i.clientX,y:i.clientY}),ti.size===2){const t=[...ti.values()],e=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y);rr>0&&(fr*=rr/Math.max(10,e),yc()),rr=e;return}if(vs&&_s){if(Math.hypot(i.clientX-vs.x,i.clientY-vs.y)>9&&($r=!0),$r){const e=i.clientX-_s.x,n=i.clientY-_s.y,s=.024*fr;Ti.x-=e*s,Ti.z-=n*s,yc()}_s={x:i.clientX,y:i.clientY}}}});Pi.addEventListener("pointerup",i=>{ti.delete(i.pointerId),ti.size===0&&(!$r&&vs&&dx(i.clientX,i.clientY),vs=null,_s=null,rr=0)});Pi.addEventListener("pointercancel",i=>{ti.delete(i.pointerId),vs=null,_s=null,rr=0});Pi.addEventListener("wheel",i=>{i.preventDefault(),fr*=i.deltaY>0?1.07:.93,yc()},{passive:!1});window.addEventListener("resize",()=>{Vn.aspect=window.innerWidth/window.innerHeight,Vn.updateProjectionMatrix(),Li.setSize(window.innerWidth,window.innerHeight)});const fx={0:new qt(11708828),1:new qt(14143166),2:new qt(15590095)},px={0:new qt(4871531),1:new qt(6581373),2:new qt(8156786)},mx=new qt(16578282),gx=new qt(14542576),_x=new qt(6190745),vx=new qt(16754773),xx=new qt(16743994),El=new qt,Fu=new qt;function Hd(i,t,e){const n=ga({x:i,z:t});if(n==="yard")El.copy(Gn?gx:mx).lerp(_x,En);else{const o=Se[n];El.copy(fx[o]).lerp(px[o],En)}let s=0,r=!1;for(const o of Oe.warmLights){if(o.light.intensity<=.05||o.light.parent&&!o.light.parent.visible||o.zone==="yard"!==(n==="yard"))continue;const l=i-o.light.position.x,c=t-o.light.position.z,d=l*l+c*c,u=Math.max(3.2,o.light.distance*.85);if(d<u*u){const p=Math.sqrt(d),_=Math.pow(1-p/u,1.5)*Math.min(1,o.light.intensity/3);o.zone==="kitchen"&&Se.kitchen===0&&_>s&&(r=!0),s=Math.min(.78,s+_*(.42+En*.36))}}if(e.copy(El),s>.01){const o=r?xx:vx;e.lerp(o,s*.55),e.r=Math.min(1.08,e.r+s*.22),e.g=Math.min(1.02,e.g+s*.13),e.b=Math.min(.96,e.b+s*.04)}return n==="yard"?ki.lerp(.78,.42,En):ki.lerp(.72,.48,En)}function Mx(i,t){return Hd(i.x,i.z,t)}function wl(i,t){const e=Hd(i.group.position.x,i.group.position.z,Fu);i.setLighting(Fu,e,t)}let Ou=performance.now(),ls=0;const Tl=new qt;function Gd(i){requestAnimationFrame(Gd);const t=Math.min(.05,(i-Ou)/1e3);Ou=i,ls+=t,kd(t),En+=((fs?1:0)-En)*Math.min(1,t*3.8);const n=Gn?j1:Id;Tl.copy(n).lerp(Q1,En),gn.background.copy(Tl),gn.fog.color.copy(Tl),On.intensity=ki.lerp(Gn?1.45:1.55,.14,En),On.color.setRGB(ki.lerp(1,.48,En),ki.lerp(.9,.58,En),ki.lerp(.75,.85,En)),Ud.intensity=ki.lerp(.92,.21,En),Oe.setNight(En);const s=Re.getActiveStationIds();Oe.setActiveStations(s);const r=s.has("stove"),o=s.has("workbench"),a=s.has("utekok");for(const h of Oe.warmLights){const E=(!h.light.parent||h.light.parent.visible)&&Se[h.zone]>=h.minTier,x=1+Math.sin(ls*7.5+h.light.position.x*2)*h.flicker*.25+Math.sin(ls*13.2)*h.flicker*.12,I=h.zone==="kitchen"?Se.kitchen===0?.48:Se.kitchen===1?.54:.6:h.zone==="workshop"&&o?.55:.18,L=ki.lerp(I,1.35,En);let P=1;h.zone==="kitchen"&&r&&(P=Se.kitchen===0?1.48:1.25),h.zone==="workshop"&&o&&(P=1.38),h.zone==="yard"&&a&&h.light.position.x<-5&&(P=1.32),h.light.intensity=E?h.baseIntensity*L*x*P:0}const l=ln==="carry_store";if(yl(he,$s,l?Du*ox:Du,t))he.setAnim(l?"carry_box":an==="carry_serve"?"carry":"walk");else if(He)if(Se[He.zone]>=He.minTier)if(Xc(He.id),Re.reserve(He.id,"player"),Ut=He,He=null,he.setFlipX(Eu(Ut)),he.setAnim(Go(Ut.verb,Cu,{tier:Se[Ut.zone],anchor:Ut,craftCategory:Zn})),Ie(Ut.id==="workbench"?js[Zn].workToast:Ut.activeToast(Se[Ut.zone])),an==="chop"&&Ut.id==="counter")ps=3.4;else if(an==="cook"&&Ut.id==="stove")ps=3.8;else if(li&&Un(Ut.id))gs=sx,he.setAnim("eat");else if(an==="carry_serve"&&Ut.id==="table_serve"){const h=Xe.completeMealCook(Se.kitchen);bi=!0,Oe.setMealServed(!0);const v=h.leveledUp?" · Matlagning NIVA UPP!":"";Ie(`Mat serverad! +${h.yieldMeals} Måltid (+28 XP)${v}`),cx(),an="served_pause",ps=1.1}else if(ln==="craft"&&Ut.id==="workbench")tr=3.6;else if(ln==="carry_store"&&Ut.id==="hall_storage"){const h=Xe.completeWorkbenchCraft("player",Se.workshop);Oe.setCraftStored(!1),he.setAnim("place_box");const v=h.unlockedGear?` · Ny: ${h.unlockedGear}!`:"";Ie(`${js[Zn].doneToast} +${h.virkeGain} Virke (+${js[Zn].xp} XP)${v}`),ln="stored_pause",tr=ax}else(Ut.id==="well"||Ut.id==="radio"||Ut.id==="bed"||Ut.id==="utekok")&&(Pr=2.8);else Ie(He.coldMessage),He=null,Ut=null,an="none",he.setAnim("idle");else if(Ut)if(Se[Ut.zone]>=Ut.minTier){if(ln==="stored_pause"&&Ut.id==="hall_storage"?he.setAnim("place_box"):he.setAnim(li&&Un(Ut.id)?"eat":Go(Ut.verb,Cu,{tier:Se[Ut.zone],anchor:Ut,craftCategory:Zn})),li&&Un(Ut.id)&&(gs-=t,gs<=0&&ux()),Pr>0&&(Pr-=t,Pr<=0&&Ut)){const h=Ut.id;if(h==="workbench"){const v=Xe.completeWorkbenchCraft("player",Se.workshop),E=v.unlockedGear?` · Ny: ${v.unlockedGear}!`:"";Ie(`+${v.virkeGain} Virke (+24 Snickeri XP)${E}`)}else if(h==="well"){const v=Xe.completeWellDraw("player",Se.yard);Ie(`+${v.waterGain} Vatten (+18 Överlevnad XP)`)}else if(h==="radio"){const v=Xe.completeRadioScan("player");Ie(`Radiosignal #${v.signals} mottagen! (+25 Överlevnad XP)`)}else if(h==="bed")Xe.completeBedRest("player",Se.bedroom),Ie("Utvilad! +Energi & +Värme");else if(h==="utekok"){const v=Xe.completeMealCook(Se.yard);Ie(`Utekök klart! +${v.yieldMeals} Måltider (+28 XP)`)}Pr=4.2}if(an!=="none"&&(ps-=t,ps<=0))if(an==="chop"){const h=Re.get("stove");h&&(an="cook",ni(h.standPos,h,!0))}else if(an==="cook"){const h=Re.get("table_serve");h&&(an="carry_serve",ni(h.standPos,h,!0),Ie("Carrying hot stew to the kitchen table..."))}else an==="served_pause"&&(Re.releaseByOccupant("player"),Ut=null,an="none",he.setAnim("idle"));if(ln!=="none"&&(tr-=t,tr<=0))if(ln==="craft"){const h=Re.get("hall_storage");h&&(ln="carry_store",ni(h.standPos,h,!1,!0),Ie(js[Zn].carryToast))}else ln==="stored_pause"&&(Oe.setCraftStored(!0),Re.releaseByOccupant("player"),Ut=null,ln="none",he.setAnim("idle"))}else Re.releaseByOccupant("player"),Ut=null,an="none",he.setAnim("idle");else he.setAnim("idle");{const h=Re.get("workbench"),v=!!h&&Se[h.zone]>=h.minTier,E=(Ut==null?void 0:Ut.id)==="workbench"||(He==null?void 0:He.id)==="workbench",x=(se==null?void 0:se.id)==="workbench",I=($n==null?void 0:$n.id)==="workbench",L=v&&!Ma.isDrawerOpen()&&(I||E||ln==="craft");Mc.setVisible(L);const P=E||ln==="craft"?Zn:x?_l:Zn,U=(Ut==null?void 0:Ut.id)==="workbench"||(se==null?void 0:se.id)==="workbench";Oe.setCraftCategoryProps(P,v&&U),Oe.setWorkbenchCrafting(v&&U),Re.setCraftCategory(P)}let d=null,u=2.45;for(const h of Re.all()){if(Un(h.id)||h.id==="table_serve"||Se[h.zone]<h.minTier)continue;const v=Math.hypot(he.group.position.x-h.standPos.x,he.group.position.z-h.standPos.z);v<u&&(u=v,d=h)}if($n=d,$n&&!Ut?(($n.id==="counter"||$n.id==="stove")&&(Xe.get().tableMealServed||bi)?Ur.textContent="Mat står på bordet":Ur.textContent=$n.actionLabel(Se[$n.zone]),Ur.classList.remove("hidden")):Ur.classList.add("hidden"),Kn.length>0){const h=Un(Ae==null?void 0:Ae.id)?2.85:1.85;yl(pe,Kn,h,t),pe.setAnim("walk")}else if(Ae)if(Un(Ae.id)&&((Ut==null?void 0:Ut.id)===Ae.id||(He==null?void 0:He.id)===Ae.id)){const h=Yc({x:pe.group.position.x,z:pe.group.position.z},"erik");h?(Ae=h,Kn=Wi({x:pe.group.position.x,z:pe.group.position.z},h.standPos)):(Ae=null,zi=1.5)}else Se[Ae.zone]>=Ae.minTier&&Re.reserve(Ae.id,"erik")?(se=Ae,Ae=null,pe.setFlipX(Eu(se)),pe.setAnim(Go(se.verb,Pu,{tier:Se[se.zone],anchor:se,craftCategory:_l})),Un(se.id)?(zi=9.5,Ie("Erik sat down to enjoy the warm stew!")):zi=5.5+Math.random()*2.5):(Ae=null,zi=1.2);else if(pe.setAnim(se?Go(se.verb,Pu,{tier:Se[se.zone],anchor:se,craftCategory:_l}):"idle"),zi-=t,zi<=0){if(se){if(Un(se.id)&&(bi||Xe.get().tableMealServed)){const v=li||Un(Ut==null?void 0:Ut.id)||Un(He==null?void 0:He.id),E=Xe.eatTableMeal("erik",!v);v||(bi=!1,Oe.setMealServed(!1)),Ie(`Erik åt upp grytan! +${E.hungerGain} Hunger, +${E.humorGain} Humör`)}else if(se.id==="workbench"){const v=Xe.completeWorkbenchCraft("erik",Se.workshop);Ie(`Erik snickrade: +${v.virkeGain} Virke`)}else if(se.id==="well"){const v=Xe.completeWellDraw("erik",Se.yard);Ie(`Erik hämtade vatten: +${v.waterGain} Vatten`)}Re.releaseByOccupant("erik"),se=null}const h=Math.random()<.72?Re.pickNpcAnchor("erik",Se,rx):null;h?(Ae=h,Kn=Wi({x:pe.group.position.x,z:pe.group.position.z},h.standPos)):(sr=(sr+1)%ua.length,Kn=Wi({x:pe.group.position.x,z:pe.group.position.z},ua[sr]),zi=3+Math.random()*2.2)}ln==="stored_pause"&&(Ut==null?void 0:Ut.id)==="hall_storage"?(he.setAnim("place_box"),he.setPlaybackRate(1),he.getFrame()>=3&&Oe.setCraftStored(!0)):he.setPlaybackRate(1),Oe.setStationOccupied("workbench",null);let p=!1,m=!1;for(const h of Pd){const v=(Ut==null?void 0:Ut.id)===h&&$s.length===0?{occupant:"player",variant:"eat"}:(se==null?void 0:se.id)===h&&Kn.length===0?{occupant:"erik",variant:"eat"}:null;Oe.setStationOccupied(h,v),(v==null?void 0:v.occupant)==="player"&&(p=!0),(v==null?void 0:v.occupant)==="erik"&&(m=!0)}he.group.visible=!p,pe.group.visible=!m;const _=(Ut==null?void 0:Ut.id)==="workbench"&&$s.length===0,M=(se==null?void 0:se.id)==="workbench"&&Kn.length===0,g=ln==="stored_pause"&&(Ut==null?void 0:Ut.id)==="hall_storage"&&$s.length===0;bu(he,_||g),bu(pe,M),_&&Ut&&(he.group.position.x=Ut.standPos.x+Uu.x,he.group.position.z=Ut.standPos.z+Uu.z,he.setFlipX(!1)),M&&se&&(pe.group.position.x=se.standPos.x+Iu.x,pe.group.position.z=se.standPos.z+Iu.z,pe.setFlipX(!1));{const h=he.group.position,v=pe.group.position,E=v.x-h.x,x=v.z-h.z,I=Math.hypot(E,x);if(I>.001&&I<.72&&$s.length===0&&Kn.length===0){const U=(.72-I)*.5,A=E/I,b=x/I;se?Ut||(h.x-=A*U,h.z-=b*U):(v.x+=A*U,v.z+=b*U)}const L=ca({x:h.x,z:h.z});h.x=L.x,h.z=L.z;const P=ca({x:v.x,z:v.z});v.x=P.x,v.z=P.z}if(vl.length>0?(yl(Si,vl,1.45,t),Si.setAnim("walk")):(Si.setAnim("idle"),xl-=t,xl<=0&&(Ml=(Ml+1)%Nu.length,vl=Wi({x:Si.group.position.x,z:Si.group.position.z},Nu[Ml]),xl=2.8+Math.random()*3)),wl(he,t),wl(pe,t),wl(Si,t),he.update(t,Vn),pe.update(t,Vn),Si.update(t,Vn),Oe.updateStationStates(t,Vn,Mx),Oe.updateProps(ls,Vn),Re.update(t,ls,Se),window.__hd2dState={playerAnim:he.getAnim(),playerFrame:he.getFrame(),playerPos:{x:+he.group.position.x.toFixed(2),z:+he.group.position.z.toFixed(2)},playerWallViolation:Tu({x:he.group.position.x,z:he.group.position.z}),erikPos:{x:+pe.group.position.x.toFixed(2),z:+pe.group.position.z.toFixed(2)},erikWallViolation:Tu({x:pe.group.position.x,z:pe.group.position.z}),zoneTiers:{...Se},isNight:fs,workingStation:(Ut==null?void 0:Ut.id)??null,erikStation:(se==null?void 0:se.id)??null,erikAnim:pe.getAnim(),mealStep:an,mealServed:bi,playerEatingMeal:li,playerEatTimer:+gs.toFixed(2),workshopStep:ln,craftCategory:Zn,craftPickerVisible:Mc.isVisible(),activeStations:[...s],stationStates:Oe.getStationStates(),playerVisible:he.group.visible,erikVisible:pe.group.visible},Gi&&(Oe.sightConePivot.rotation.y=Math.PI*.85+Math.sin(ls*.75)*.52),Ir<.55){Ir+=t;const h=Ir/.55;Ri.scale.setScalar(.6+h*1.45),Ri.material.opacity=(1-h)*.85,Ir>=.55&&(Ri.visible=!1)}for(let h=jo.length-1;h>=0;h--){const v=jo[h];if(v.life+=t,v.life>=v.maxLife){gn.remove(v.mesh),v.mesh.material.dispose(),jo.splice(h,1);continue}v.vel.y-=4.2*t,v.mesh.position.addScaledVector(v.vel,t);const E=v.life/v.maxLife;v.mesh.scale.setScalar(1-E*.7),v.mesh.material.opacity=(1-E)*.9}if(Gn){const h=Vc.attributes.position;for(let v=0;v<xa;v++){let E=h.getY(v)-Nd[v]*t,x=h.getX(v)+Math.sin(ls*1.2+v)*.35*t;E<.1&&(E=13.5,x=(Math.random()-.5)*32),h.setXY(v,x,E)}h.needsUpdate=!0}Li.render(gn,Vn)}window.__hd2dGoToStation=i=>$c(i);window.__hd2dStartMealFlow=()=>Bd();window.__hd2dProject=(i,t,e)=>{const n=new D(i,t,e).project(Vn),s=Pi.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}};window.__hd2dStartWorkshopFlow=i=>qc(i);window.__hd2dSetCraftCategory=i=>Ld(i)?(zd(i),!0):!1;window.__hd2dWalkPlayerTo=(i,t)=>ni({x:i,z:t},null);window.__hd2dGameState=()=>Xe.get();window.__hd2dOpenSheet=i=>Ma.open(i);window.__hd2dCloseSheet=()=>Ma.close();window.__hd2dAssignErik=i=>{const t=Re.get(i);return!t||Se[t.zone]<t.minTier?!1:(Re.releaseByOccupant("erik"),se=null,Ae=t,Kn=Wi({x:pe.group.position.x,z:pe.group.position.z},t.standPos),!0)};kd(1);requestAnimationFrame(Gd);
