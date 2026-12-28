var Lf=Object.defineProperty;var If=(i,t,e)=>t in i?Lf(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var Gt=(i,t,e)=>If(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Tc="175",Df=0,fh=1,Uf=2,Wd=1,Xd=2,Ti=3,Qi=0,Pn=1,Rn=2,Ji=0,sr=1,sa=2,ph=3,mh=4,Nf=5,gs=100,Ff=101,Of=102,Bf=103,zf=104,kf=200,Gf=201,Hf=202,Vf=203,Ll=204,Il=205,Wf=206,Xf=207,Yf=208,qf=209,Zf=210,$f=211,Kf=212,Jf=213,jf=214,Dl=0,Ul=1,Nl=2,cr=3,Fl=4,Ol=5,Bl=6,zl=7,Yd=0,Qf=1,tp=2,ji=0,ep=1,np=2,ip=3,qd=4,sp=5,rp=6,op=7,Zd=300,hr=301,dr=302,kl=303,Gl=304,_a=306,Ui=1e3,Cn=1001,Hl=1002,Ln=1003,ap=1004,lo=1005,vn=1006,La=1007,Ms=1008,Ni=1009,$d=1010,Kd=1011,Gr=1012,Ac=1013,ws=1014,Ci=1015,Jr=1016,Rc=1017,Cc=1018,Hr=1020,Jd=35902,jd=1021,Qd=1022,Zn=1023,tu=1024,eu=1025,Vr=1026,Wr=1027,nu=1028,Pc=1029,iu=1030,Lc=1031,Ic=1033,$o=33776,Ko=33777,Jo=33778,jo=33779,Vl=35840,Wl=35841,Xl=35842,Yl=35843,ql=36196,Zl=37492,$l=37496,Kl=37808,Jl=37809,jl=37810,Ql=37811,tc=37812,ec=37813,nc=37814,ic=37815,sc=37816,rc=37817,oc=37818,ac=37819,lc=37820,cc=37821,Qo=36492,hc=36494,dc=36495,su=36283,uc=36284,fc=36285,pc=36286,lp=3200,cp=3201,Dc=0,hp=1,$i="",ke="srgb",ur="srgb-linear",ra="linear",Fe="srgb",Ds=7680,gh=519,dp=512,up=513,fp=514,ru=515,pp=516,mp=517,gp=518,_p=519,mc=35044,_h="300 es",Pi=2e3,oa=2001;class gr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vh=1234567;const rr=Math.PI/180,Xr=180/Math.PI;function pi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]+"-"+gn[t&255]+gn[t>>8&255]+"-"+gn[t>>16&15|64]+gn[t>>24&255]+"-"+gn[e&63|128]+gn[e>>8&255]+"-"+gn[e>>16&255]+gn[e>>24&255]+gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function Uc(i,t){return(i%t+t)%t}function vp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function xp(i,t,e){return i!==t?(e-i)/(t-i):0}function Or(i,t,e){return(1-e)*i+e*t}function Mp(i,t,e,n){return Or(i,t,1-Math.exp(-e*n))}function yp(i,t=1){return t-Math.abs(Uc(i,t*2)-t)}function Sp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function bp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ep(i,t){return i+Math.floor(Math.random()*(t-i+1))}function wp(i,t){return i+Math.random()*(t-i)}function Tp(i){return i*(.5-Math.random())}function Ap(i){i!==void 0&&(vh=i);let t=vh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rp(i){return i*rr}function Cp(i){return i*Xr}function Pp(i){return(i&i-1)===0&&i!==0}function Lp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ip(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dp(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),h=r((t+n)/2),c=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),m=r((n-t)/2),_=o((n-t)/2);switch(s){case"XYX":i.set(a*c,l*d,l*f,a*h);break;case"YZY":i.set(l*f,a*c,l*d,a*h);break;case"ZXZ":i.set(l*d,l*f,a*c,a*h);break;case"XZX":i.set(a*c,l*_,l*m,a*h);break;case"YXY":i.set(l*m,a*c,l*_,a*h);break;case"ZYZ":i.set(l*_,l*m,a*c,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ni(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ne(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const qi={DEG2RAD:rr,RAD2DEG:Xr,generateUUID:pi,clamp:ge,euclideanModulo:Uc,mapLinear:vp,inverseLerp:xp,lerp:Or,damp:Mp,pingpong:yp,smoothstep:Sp,smootherstep:bp,randInt:Ep,randFloat:wp,randFloatSpread:Tp,seededRandom:Ap,degToRad:Rp,radToDeg:Cp,isPowerOfTwo:Pp,ceilPowerOfTwo:Lp,floorPowerOfTwo:Ip,setQuaternionFromProperEuler:Dp,normalize:Ne,denormalize:ni};class kt{constructor(t=0,e=0){kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ue{constructor(t,e,n,s,r,o,a,l,h){ue.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h)}set(t,e,n,s,r,o,a,l,h){const c=this.elements;return c[0]=t,c[1]=s,c[2]=a,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=o,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],c=n[4],d=n[7],f=n[2],m=n[5],_=n[8],x=s[0],g=s[3],u=s[6],v=s[1],E=s[4],M=s[7],U=s[2],L=s[5],P=s[8];return r[0]=o*x+a*v+l*U,r[3]=o*g+a*E+l*L,r[6]=o*u+a*M+l*P,r[1]=h*x+c*v+d*U,r[4]=h*g+c*E+d*L,r[7]=h*u+c*M+d*P,r[2]=f*x+m*v+_*U,r[5]=f*g+m*E+_*L,r[8]=f*u+m*M+_*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8];return e*o*c-e*a*h-n*r*c+n*a*l+s*r*h-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],d=c*o-a*h,f=a*l-c*r,m=h*r-o*l,_=e*d+n*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return t[0]=d*x,t[1]=(s*h-c*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(c*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(n*l-h*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ia.makeScale(t,e)),this}rotate(t){return this.premultiply(Ia.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ia.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ia=new ue;function ou(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Up(){const i=Yr("canvas");return i.style.display="block",i}const xh={};function ta(i){i in xh||(xh[i]=!0,console.warn(i))}function Np(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Fp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Op(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Mh=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yh=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bp(){const i={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Fe&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Fe&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$i?ra:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ur]:{primaries:t,whitePoint:n,transfer:ra,toXYZ:Mh,fromXYZ:yh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:n,transfer:Fe,toXYZ:Mh,fromXYZ:yh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),i}const Le=Bp();function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Us;class zp{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Us===void 0&&(Us=Yr("canvas")),Us.width=t.width,Us.height=t.height;const s=Us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Yr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ii(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let kp=0;class Nc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=pi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Da(s[o].image)):r.push(Da(s[o]))}else r=Da(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Da(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gp=0;class dn extends gr{constructor(t=dn.DEFAULT_IMAGE,e=dn.DEFAULT_MAPPING,n=Cn,s=Cn,r=vn,o=Ms,a=Zn,l=Ni,h=dn.DEFAULT_ANISOTROPY,c=$i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=pi(),this.name="",this.source=new Nc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ui:t.x=t.x-Math.floor(t.x);break;case Cn:t.x=t.x<0?0:1;break;case Hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ui:t.y=t.y-Math.floor(t.y);break;case Cn:t.y=t.y<0?0:1;break;case Hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Zd;dn.DEFAULT_ANISOTROPY=1;class Be{constructor(t=0,e=0,n=0,s=1){Be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,h=l[0],c=l[4],d=l[8],f=l[1],m=l[5],_=l[9],x=l[2],g=l[6],u=l[10];if(Math.abs(c-f)<.01&&Math.abs(d-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(c+f)<.1&&Math.abs(d+x)<.1&&Math.abs(_+g)<.1&&Math.abs(h+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(h+1)/2,M=(m+1)/2,U=(u+1)/2,L=(c+f)/4,P=(d+x)/4,N=(_+g)/4;return E>M&&E>U?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=L/n,r=P/n):M>U?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=L/s,r=N/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=P/r,s=N/r),this.set(n,s,r,e),this}let v=Math.sqrt((g-_)*(g-_)+(d-x)*(d-x)+(f-c)*(f-c));return Math.abs(v)<.001&&(v=1),this.x=(g-_)/v,this.y=(d-x)/v,this.z=(f-c)/v,this.w=Math.acos((h+m+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hp extends gr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new dn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Nc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ts extends Hp{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class au extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vp extends dn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ln,this.minFilter=Ln,this.wrapR=Cn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jr{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],h=n[s+1],c=n[s+2],d=n[s+3];const f=r[o+0],m=r[o+1],_=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=_,t[e+3]=x;return}if(d!==x||l!==f||h!==m||c!==_){let g=1-a;const u=l*f+h*m+c*_+d*x,v=u>=0?1:-1,E=1-u*u;if(E>Number.EPSILON){const U=Math.sqrt(E),L=Math.atan2(U,u*v);g=Math.sin(g*L)/U,a=Math.sin(a*L)/U}const M=a*v;if(l=l*g+f*M,h=h*g+m*M,c=c*g+_*M,d=d*g+x*M,g===1-a){const U=1/Math.sqrt(l*l+h*h+c*c+d*d);l*=U,h*=U,c*=U,d*=U}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],h=n[s+2],c=n[s+3],d=r[o],f=r[o+1],m=r[o+2],_=r[o+3];return t[e]=a*_+c*d+l*m-h*f,t[e+1]=l*_+c*f+h*d-a*m,t[e+2]=h*_+c*m+a*f-l*d,t[e+3]=c*_-a*d-l*f-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),c=a(s/2),d=a(r/2),f=l(n/2),m=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=f*c*d+h*m*_,this._y=h*m*d-f*c*_,this._z=h*c*_+f*m*d,this._w=h*c*d-f*m*_;break;case"YXZ":this._x=f*c*d+h*m*_,this._y=h*m*d-f*c*_,this._z=h*c*_-f*m*d,this._w=h*c*d+f*m*_;break;case"ZXY":this._x=f*c*d-h*m*_,this._y=h*m*d+f*c*_,this._z=h*c*_+f*m*d,this._w=h*c*d-f*m*_;break;case"ZYX":this._x=f*c*d-h*m*_,this._y=h*m*d+f*c*_,this._z=h*c*_-f*m*d,this._w=h*c*d+f*m*_;break;case"YZX":this._x=f*c*d+h*m*_,this._y=h*m*d+f*c*_,this._z=h*c*_-f*m*d,this._w=h*c*d-f*m*_;break;case"XZY":this._x=f*c*d-h*m*_,this._y=h*m*d-f*c*_,this._z=h*c*_+f*m*d,this._w=h*c*d+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],c=e[6],d=e[10],f=n+a+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(c-l)*m,this._y=(r-h)*m,this._z=(o-s)*m}else if(n>a&&n>d){const m=2*Math.sqrt(1+n-a-d);this._w=(c-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+h)/m}else if(a>d){const m=2*Math.sqrt(1+a-n-d);this._w=(r-h)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+c)/m}else{const m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+h)/m,this._y=(l+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+o*a+s*h-r*l,this._y=s*c+o*l+r*a-n*h,this._z=r*c+o*h+n*l-s*a,this._w=o*c-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,a),d=Math.sin((1-e)*c)/h,f=Math.sin(e*c)/h;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Sh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Sh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*n),c=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+l*h+o*d-a*c,this.y=n+l*c+a*h-r*d,this.z=s+l*d+r*c-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ua.copy(this).projectOnVector(t),this.sub(Ua)}reflect(t){return this.sub(Ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ua=new I,Sh=new jr;class Qr{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=$n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,$n):$n.fromBufferAttribute(r,o),$n.applyMatrix4(t.matrixWorld),this.expandByPoint($n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),co.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),co.copy(n.boundingBox)),co.applyMatrix4(t.matrixWorld),this.union(co)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$n),$n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(br),ho.subVectors(this.max,br),Ns.subVectors(t.a,br),Fs.subVectors(t.b,br),Os.subVectors(t.c,br),ki.subVectors(Fs,Ns),Gi.subVectors(Os,Fs),as.subVectors(Ns,Os);let e=[0,-ki.z,ki.y,0,-Gi.z,Gi.y,0,-as.z,as.y,ki.z,0,-ki.x,Gi.z,0,-Gi.x,as.z,0,-as.x,-ki.y,ki.x,0,-Gi.y,Gi.x,0,-as.y,as.x,0];return!Na(e,Ns,Fs,Os,ho)||(e=[1,0,0,0,1,0,0,0,1],!Na(e,Ns,Fs,Os,ho))?!1:(uo.crossVectors(ki,Gi),e=[uo.x,uo.y,uo.z],Na(e,Ns,Fs,Os,ho))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const yi=[new I,new I,new I,new I,new I,new I,new I,new I],$n=new I,co=new Qr,Ns=new I,Fs=new I,Os=new I,ki=new I,Gi=new I,as=new I,br=new I,ho=new I,uo=new I,ls=new I;function Na(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ls.fromArray(i,r);const a=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=t.dot(ls),h=e.dot(ls),c=n.dot(ls);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>a)return!1}return!0}const Wp=new Qr,Er=new I,Fa=new I;class to{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Wp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Er.subVectors(t,this.center);const e=Er.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Er,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Er.copy(t.center).add(Fa)),this.expandByPoint(Er.copy(t.center).sub(Fa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Si=new I,Oa=new I,fo=new I,Hi=new I,Ba=new I,po=new I,za=new I;class va{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oa.copy(t).add(e).multiplyScalar(.5),fo.copy(e).sub(t).normalize(),Hi.copy(this.origin).sub(Oa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(fo),a=Hi.dot(this.direction),l=-Hi.dot(fo),h=Hi.lengthSq(),c=Math.abs(1-o*o);let d,f,m,_;if(c>0)if(d=o*l-a,f=o*a-l,_=r*c,d>=0)if(f>=-_)if(f<=_){const x=1/c;d*=x,f*=x,m=d*(d+o*f+2*a)+f*(o*d+f+2*l)+h}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+h;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+h;else f<=-_?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+h):f<=_?(d=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+h):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),m=-d*d+f*(f+2*l)+h);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Oa).addScaledVector(fo,f),m}intersectSphere(t,e){Si.subVectors(t.center,this.origin);const n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const h=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),c>=0?(r=(t.min.y-f.y)*c,o=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,o=(t.min.y-f.y)*c),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,n,s,r){Ba.subVectors(e,t),po.subVectors(n,t),za.crossVectors(Ba,po);let o=this.direction.dot(za),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Hi.subVectors(this.origin,t);const l=a*this.direction.dot(po.crossVectors(Hi,po));if(l<0)return null;const h=a*this.direction.dot(Ba.cross(Hi));if(h<0||l+h>o)return null;const c=-a*Hi.dot(za);return c<0?null:this.at(c/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ze{constructor(t,e,n,s,r,o,a,l,h,c,d,f,m,_,x,g){ze.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h,c,d,f,m,_,x,g)}set(t,e,n,s,r,o,a,l,h,c,d,f,m,_,x,g){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=h,u[6]=c,u[10]=d,u[14]=f,u[3]=m,u[7]=_,u[11]=x,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ze().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Bs.setFromMatrixColumn(t,0).length(),r=1/Bs.setFromMatrixColumn(t,1).length(),o=1/Bs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=o*c,m=o*d,_=a*c,x=a*d;e[0]=l*c,e[4]=-l*d,e[8]=h,e[1]=m+_*h,e[5]=f-x*h,e[9]=-a*l,e[2]=x-f*h,e[6]=_+m*h,e[10]=o*l}else if(t.order==="YXZ"){const f=l*c,m=l*d,_=h*c,x=h*d;e[0]=f+x*a,e[4]=_*a-m,e[8]=o*h,e[1]=o*d,e[5]=o*c,e[9]=-a,e[2]=m*a-_,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*c,m=l*d,_=h*c,x=h*d;e[0]=f-x*a,e[4]=-o*d,e[8]=_+m*a,e[1]=m+_*a,e[5]=o*c,e[9]=x-f*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*c,m=o*d,_=a*c,x=a*d;e[0]=l*c,e[4]=_*h-m,e[8]=f*h+x,e[1]=l*d,e[5]=x*h+f,e[9]=m*h-_,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,m=o*h,_=a*l,x=a*h;e[0]=l*c,e[4]=x-f*d,e[8]=_*d+m,e[1]=d,e[5]=o*c,e[9]=-a*c,e[2]=-h*c,e[6]=m*d+_,e[10]=f-x*d}else if(t.order==="XZY"){const f=o*l,m=o*h,_=a*l,x=a*h;e[0]=l*c,e[4]=-d,e[8]=h*c,e[1]=f*d+x,e[5]=o*c,e[9]=m*d-_,e[2]=_*d-m,e[6]=a*c,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xp,t,Yp)}lookAt(t,e,n){const s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),Vi.crossVectors(n,On),Vi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Vi.crossVectors(n,On)),Vi.normalize(),mo.crossVectors(On,Vi),s[0]=Vi.x,s[4]=mo.x,s[8]=On.x,s[1]=Vi.y,s[5]=mo.y,s[9]=On.y,s[2]=Vi.z,s[6]=mo.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],c=n[1],d=n[5],f=n[9],m=n[13],_=n[2],x=n[6],g=n[10],u=n[14],v=n[3],E=n[7],M=n[11],U=n[15],L=s[0],P=s[4],N=s[8],A=s[12],b=s[1],D=s[5],K=s[9],Z=s[13],rt=s[2],at=s[6],it=s[10],ft=s[14],j=s[3],Rt=s[7],bt=s[11],Mt=s[15];return r[0]=o*L+a*b+l*rt+h*j,r[4]=o*P+a*D+l*at+h*Rt,r[8]=o*N+a*K+l*it+h*bt,r[12]=o*A+a*Z+l*ft+h*Mt,r[1]=c*L+d*b+f*rt+m*j,r[5]=c*P+d*D+f*at+m*Rt,r[9]=c*N+d*K+f*it+m*bt,r[13]=c*A+d*Z+f*ft+m*Mt,r[2]=_*L+x*b+g*rt+u*j,r[6]=_*P+x*D+g*at+u*Rt,r[10]=_*N+x*K+g*it+u*bt,r[14]=_*A+x*Z+g*ft+u*Mt,r[3]=v*L+E*b+M*rt+U*j,r[7]=v*P+E*D+M*at+U*Rt,r[11]=v*N+E*K+M*it+U*bt,r[15]=v*A+E*Z+M*ft+U*Mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],c=t[2],d=t[6],f=t[10],m=t[14],_=t[3],x=t[7],g=t[11],u=t[15];return _*(+r*l*d-s*h*d-r*a*f+n*h*f+s*a*m-n*l*m)+x*(+e*l*m-e*h*f+r*o*f-s*o*m+s*h*c-r*l*c)+g*(+e*h*d-e*a*m-r*o*d+n*o*m+r*a*c-n*h*c)+u*(-s*a*c-e*l*d+e*a*f+s*o*d-n*o*f+n*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],c=t[8],d=t[9],f=t[10],m=t[11],_=t[12],x=t[13],g=t[14],u=t[15],v=d*g*h-x*f*h+x*l*m-a*g*m-d*l*u+a*f*u,E=_*f*h-c*g*h-_*l*m+o*g*m+c*l*u-o*f*u,M=c*x*h-_*d*h+_*a*m-o*x*m-c*a*u+o*d*u,U=_*d*l-c*x*l-_*a*f+o*x*f+c*a*g-o*d*g,L=e*v+n*E+s*M+r*U;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/L;return t[0]=v*P,t[1]=(x*f*r-d*g*r-x*s*m+n*g*m+d*s*u-n*f*u)*P,t[2]=(a*g*r-x*l*r+x*s*h-n*g*h-a*s*u+n*l*u)*P,t[3]=(d*l*r-a*f*r-d*s*h+n*f*h+a*s*m-n*l*m)*P,t[4]=E*P,t[5]=(c*g*r-_*f*r+_*s*m-e*g*m-c*s*u+e*f*u)*P,t[6]=(_*l*r-o*g*r-_*s*h+e*g*h+o*s*u-e*l*u)*P,t[7]=(o*f*r-c*l*r+c*s*h-e*f*h-o*s*m+e*l*m)*P,t[8]=M*P,t[9]=(_*d*r-c*x*r-_*n*m+e*x*m+c*n*u-e*d*u)*P,t[10]=(o*x*r-_*a*r+_*n*h-e*x*h-o*n*u+e*a*u)*P,t[11]=(c*a*r-o*d*r-c*n*h+e*d*h+o*n*m-e*a*m)*P,t[12]=U*P,t[13]=(c*x*s-_*d*s+_*n*f-e*x*f-c*n*g+e*d*g)*P,t[14]=(_*a*s-o*x*s-_*n*l+e*x*l+o*n*g-e*a*g)*P,t[15]=(o*d*s-c*a*s+c*n*l-e*d*l-o*n*f+e*a*f)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,c=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,c*a+n,c*l-s*o,0,h*l-s*a,c*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,c=o+o,d=a+a,f=r*h,m=r*c,_=r*d,x=o*c,g=o*d,u=a*d,v=l*h,E=l*c,M=l*d,U=n.x,L=n.y,P=n.z;return s[0]=(1-(x+u))*U,s[1]=(m+M)*U,s[2]=(_-E)*U,s[3]=0,s[4]=(m-M)*L,s[5]=(1-(f+u))*L,s[6]=(g+v)*L,s[7]=0,s[8]=(_+E)*P,s[9]=(g-v)*P,s[10]=(1-(f+x))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Bs.set(s[0],s[1],s[2]).length();const o=Bs.set(s[4],s[5],s[6]).length(),a=Bs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Kn.copy(this);const h=1/r,c=1/o,d=1/a;return Kn.elements[0]*=h,Kn.elements[1]*=h,Kn.elements[2]*=h,Kn.elements[4]*=c,Kn.elements[5]*=c,Kn.elements[6]*=c,Kn.elements[8]*=d,Kn.elements[9]*=d,Kn.elements[10]*=d,e.setFromRotationMatrix(Kn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Pi){const l=this.elements,h=2*r/(e-t),c=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let m,_;if(a===Pi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===oa)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=c,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Pi){const l=this.elements,h=1/(e-t),c=1/(n-s),d=1/(o-r),f=(e+t)*h,m=(n+s)*c;let _,x;if(a===Pi)_=(o+r)*d,x=-2*d;else if(a===oa)_=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Bs=new I,Kn=new ze,Xp=new I(0,0,0),Yp=new I(1,1,1),Vi=new I,mo=new I,On=new I,bh=new ze,Eh=new jr;class mi{constructor(t=0,e=0,n=0,s=mi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],c=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-c,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Eh.setFromEuler(this),this.setFromQuaternion(Eh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mi.DEFAULT_ORDER="XYZ";class Fc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let qp=0;const wh=new I,zs=new jr,bi=new ze,go=new I,wr=new I,Zp=new I,$p=new jr,Th=new I(1,0,0),Ah=new I(0,1,0),Rh=new I(0,0,1),Ch={type:"added"},Kp={type:"removed"},ks={type:"childadded",child:null},ka={type:"childremoved",child:null};class je extends gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=je.DEFAULT_UP.clone();const t=new I,e=new mi,n=new jr,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new ue}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=je.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(Th,t)}rotateY(t){return this.rotateOnAxis(Ah,t)}rotateZ(t){return this.rotateOnAxis(Rh,t)}translateOnAxis(t,e){return wh.copy(t).applyQuaternion(this.quaternion),this.position.add(wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Th,t)}translateY(t){return this.translateOnAxis(Ah,t)}translateZ(t){return this.translateOnAxis(Rh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?go.copy(t):go.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(wr,go,this.up):bi.lookAt(go,wr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(bi),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ch),ks.child=t,this.dispatchEvent(ks),ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kp),ka.child=t,this.dispatchEvent(ka),ka.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ch),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,Zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,$p,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const d=l[h];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),h=o(t.textures),c=o(t.images),d=o(t.shapes),f=o(t.skeletons),m=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){const l=[];for(const h in a){const c=a[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}je.DEFAULT_UP=new I(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jn=new I,Ei=new I,Ga=new I,wi=new I,Gs=new I,Hs=new I,Ph=new I,Ha=new I,Va=new I,Wa=new I,Xa=new Be,Ya=new Be,qa=new Be;class Gn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Jn.subVectors(t,e),s.cross(Jn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Jn.subVectors(s,e),Ei.subVectors(n,e),Ga.subVectors(t,e);const o=Jn.dot(Jn),a=Jn.dot(Ei),l=Jn.dot(Ga),h=Ei.dot(Ei),c=Ei.dot(Ga),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,m=(h*l-a*c)*f,_=(o*c-a*l)*f;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Xa.setScalar(0),Ya.setScalar(0),qa.setScalar(0),Xa.fromBufferAttribute(t,e),Ya.fromBufferAttribute(t,n),qa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Xa,r.x),o.addScaledVector(Ya,r.y),o.addScaledVector(qa,r.z),o}static isFrontFacing(t,e,n,s){return Jn.subVectors(n,e),Ei.subVectors(t,e),Jn.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),Jn.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Gn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Gs.subVectors(s,n),Hs.subVectors(r,n),Ha.subVectors(t,n);const l=Gs.dot(Ha),h=Hs.dot(Ha);if(l<=0&&h<=0)return e.copy(n);Va.subVectors(t,s);const c=Gs.dot(Va),d=Hs.dot(Va);if(c>=0&&d<=c)return e.copy(s);const f=l*d-c*h;if(f<=0&&l>=0&&c<=0)return o=l/(l-c),e.copy(n).addScaledVector(Gs,o);Wa.subVectors(t,r);const m=Gs.dot(Wa),_=Hs.dot(Wa);if(_>=0&&m<=_)return e.copy(r);const x=m*h-l*_;if(x<=0&&h>=0&&_<=0)return a=h/(h-_),e.copy(n).addScaledVector(Hs,a);const g=c*_-m*d;if(g<=0&&d-c>=0&&m-_>=0)return Ph.subVectors(r,s),a=(d-c)/(d-c+(m-_)),e.copy(s).addScaledVector(Ph,a);const u=1/(g+x+f);return o=x*u,a=f*u,e.copy(n).addScaledVector(Gs,o).addScaledVector(Hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},_o={h:0,s:0,l:0};function Za(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Kt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=n,Le.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Le.workingColorSpace){if(t=Uc(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Za(o,r,t+1/3),this.g=Za(o,r,t),this.b=Za(o,r,t-1/3)}return Le.toWorkingColorSpace(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){const n=lu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=or(t.r),this.g=or(t.g),this.b=or(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return Le.fromWorkingColorSpace(_n.copy(this),t),Math.round(ge(_n.r*255,0,255))*65536+Math.round(ge(_n.g*255,0,255))*256+Math.round(ge(_n.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.fromWorkingColorSpace(_n.copy(this),e);const n=_n.r,s=_n.g,r=_n.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,h;const c=(a+o)/2;if(a===o)l=0,h=0;else{const d=o-a;switch(h=c<=.5?d/(o+a):d/(2-o-a),o){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Le.workingColorSpace){return Le.fromWorkingColorSpace(_n.copy(this),e),t.r=_n.r,t.g=_n.g,t.b=_n.b,t}getStyle(t=ke){Le.fromWorkingColorSpace(_n.copy(this),t);const e=_n.r,n=_n.g,s=_n.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wi),this.setHSL(Wi.h+t,Wi.s+e,Wi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wi),t.getHSL(_o);const n=Or(Wi.h,_o.h,e),s=Or(Wi.s,_o.s,e),r=Or(Wi.l,_o.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new Kt;Kt.NAMES=lu;let Jp=0;class Oi extends gr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=pi(),this.name="",this.type="Material",this.blending=sr,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Il,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==sr&&(n.blending=this.blending),this.side!==Qi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ll&&(n.blendSrc=this.blendSrc),this.blendDst!==Il&&(n.blendDst=this.blendDst),this.blendEquation!==gs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ae extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Je=new I,vo=new kt;let jp=0;class Un{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mc,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vo.fromBufferAttribute(this,e),vo.applyMatrix3(t),this.setXY(e,vo.x,vo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ni(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ni(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ni(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ni(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ni(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==mc&&(t.usage=this.usage),t}}class cu extends Un{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class hu extends Un{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class De extends Un{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Qp=0;const Xn=new ze,$a=new je,Vs=new I,Bn=new Qr,Tr=new Qr,nn=new I;class $e extends gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ou(t)?hu:cu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return $a.lookAt(t),$a.updateMatrix(),this.applyMatrix4($a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new De(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new to);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Tr.setFromBufferAttribute(a),this.morphTargetsRelative?(nn.addVectors(Bn.min,Tr.min),Bn.expandByPoint(nn),nn.addVectors(Bn.max,Tr.max),Bn.expandByPoint(nn)):(Bn.expandByPoint(Tr.min),Bn.expandByPoint(Tr.max))}Bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(nn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let h=0,c=a.count;h<c;h++)nn.fromBufferAttribute(a,h),l&&(Vs.fromBufferAttribute(t,h),nn.add(Vs)),s=Math.max(s,n.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Un(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let N=0;N<n.count;N++)a[N]=new I,l[N]=new I;const h=new I,c=new I,d=new I,f=new kt,m=new kt,_=new kt,x=new I,g=new I;function u(N,A,b){h.fromBufferAttribute(n,N),c.fromBufferAttribute(n,A),d.fromBufferAttribute(n,b),f.fromBufferAttribute(r,N),m.fromBufferAttribute(r,A),_.fromBufferAttribute(r,b),c.sub(h),d.sub(h),m.sub(f),_.sub(f);const D=1/(m.x*_.y-_.x*m.y);isFinite(D)&&(x.copy(c).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(D),g.copy(d).multiplyScalar(m.x).addScaledVector(c,-_.x).multiplyScalar(D),a[N].add(x),a[A].add(x),a[b].add(x),l[N].add(g),l[A].add(g),l[b].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let N=0,A=v.length;N<A;++N){const b=v[N],D=b.start,K=b.count;for(let Z=D,rt=D+K;Z<rt;Z+=3)u(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}const E=new I,M=new I,U=new I,L=new I;function P(N){U.fromBufferAttribute(s,N),L.copy(U);const A=a[N];E.copy(A),E.sub(U.multiplyScalar(U.dot(A))).normalize(),M.crossVectors(L,A);const D=M.dot(l[N])<0?-1:1;o.setXYZW(N,E.x,E.y,E.z,D)}for(let N=0,A=v.length;N<A;++N){const b=v[N],D=b.start,K=b.count;for(let Z=D,rt=D+K;Z<rt;Z+=3)P(t.getX(Z+0)),P(t.getX(Z+1)),P(t.getX(Z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new I,r=new I,o=new I,a=new I,l=new I,h=new I,c=new I,d=new I;if(t)for(let f=0,m=t.count;f<m;f+=3){const _=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),c.subVectors(o,r),d.subVectors(s,r),c.cross(d),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,g),a.add(c),l.add(c),h.add(c),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),c.subVectors(o,r),d.subVectors(s,r),c.cross(d),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(a,l){const h=a.array,c=a.itemSize,d=a.normalized,f=new h.constructor(l.length*c);let m=0,_=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*c;for(let u=0;u<c;u++)f[_++]=h[m++]}return new Un(f,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new $e,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],h=t(l,n);e.setAttribute(a,h)}const r=this.morphAttributes;for(const a in r){const l=[],h=r[a];for(let c=0,d=h.length;c<d;c++){const f=h[c],m=t(f,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let d=0,f=h.length;d<f;d++){const m=h[d];c.push(m.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const h in s){const c=s[h];this.setAttribute(h,c.clone(e))}const r=t.morphAttributes;for(const h in r){const c=[],d=r[h];for(let f=0,m=d.length;f<m;f++)c.push(d[f].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let h=0,c=o.length;h<c;h++){const d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Lh=new ze,cs=new va,xo=new to,Ih=new I,Mo=new I,yo=new I,So=new I,Ka=new I,bo=new I,Dh=new I,Eo=new I;class Ut extends je{constructor(t=new $e,e=new Ae){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){bo.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const c=a[l],d=r[l];c!==0&&(Ka.fromBufferAttribute(d,t),o?bo.addScaledVector(Ka,c):bo.addScaledVector(Ka.sub(e),c))}e.add(bo)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xo.copy(n.boundingSphere),xo.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(xo.containsPoint(cs.origin)===!1&&(cs.intersectSphere(xo,Ih)===null||cs.origin.distanceToSquared(Ih)>(t.far-t.near)**2))&&(Lh.copy(r).invert(),cs.copy(t.ray).applyMatrix4(Lh),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=f.length;_<x;_++){const g=f[_],u=o[g.materialIndex],v=Math.max(g.start,m.start),E=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let M=v,U=E;M<U;M+=3){const L=a.getX(M),P=a.getX(M+1),N=a.getX(M+2);s=wo(this,u,t,n,h,c,d,L,P,N),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let g=_,u=x;g<u;g+=3){const v=a.getX(g),E=a.getX(g+1),M=a.getX(g+2);s=wo(this,o,t,n,h,c,d,v,E,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,x=f.length;_<x;_++){const g=f[_],u=o[g.materialIndex],v=Math.max(g.start,m.start),E=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let M=v,U=E;M<U;M+=3){const L=M,P=M+1,N=M+2;s=wo(this,u,t,n,h,c,d,L,P,N),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const _=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let g=_,u=x;g<u;g+=3){const v=g,E=g+1,M=g+2;s=wo(this,o,t,n,h,c,d,v,E,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function t0(i,t,e,n,s,r,o,a){let l;if(t.side===Pn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Qi,a),l===null)return null;Eo.copy(a),Eo.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(Eo);return h<e.near||h>e.far?null:{distance:h,point:Eo.clone(),object:i}}function wo(i,t,e,n,s,r,o,a,l,h){i.getVertexPosition(a,Mo),i.getVertexPosition(l,yo),i.getVertexPosition(h,So);const c=t0(i,t,e,n,Mo,yo,So,Dh);if(c){const d=new I;Gn.getBarycoord(Dh,Mo,yo,So,d),s&&(c.uv=Gn.getInterpolatedAttribute(s,a,l,h,d,new kt)),r&&(c.uv1=Gn.getInterpolatedAttribute(r,a,l,h,d,new kt)),o&&(c.normal=Gn.getInterpolatedAttribute(o,a,l,h,d,new I),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const f={a,b:l,c:h,normal:new I,materialIndex:0};Gn.getNormal(Mo,yo,So,f.normal),c.face=f,c.barycoord=d}return c}class sn extends $e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],h=[],c=[],d=[];let f=0,m=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new De(h,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(d,2));function _(x,g,u,v,E,M,U,L,P,N,A){const b=M/P,D=U/N,K=M/2,Z=U/2,rt=L/2,at=P+1,it=N+1;let ft=0,j=0;const Rt=new I;for(let bt=0;bt<it;bt++){const Mt=bt*D-Z;for(let ot=0;ot<at;ot++){const Wt=ot*b-K;Rt[x]=Wt*v,Rt[g]=Mt*E,Rt[u]=rt,h.push(Rt.x,Rt.y,Rt.z),Rt[x]=0,Rt[g]=0,Rt[u]=L>0?1:-1,c.push(Rt.x,Rt.y,Rt.z),d.push(ot/P),d.push(1-bt/N),ft+=1}}for(let bt=0;bt<N;bt++)for(let Mt=0;Mt<P;Mt++){const ot=f+Mt+at*bt,Wt=f+Mt+at*(bt+1),k=f+(Mt+1)+at*(bt+1),_t=f+(Mt+1)+at*bt;l.push(ot,Wt,_t),l.push(Wt,k,_t),j+=6}a.addGroup(m,j,A),m+=j,f+=ft}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function fr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function wn(i){const t={};for(let e=0;e<i.length;e++){const n=fr(i[e]);for(const s in n)t[s]=n[s]}return t}function e0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function du(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}const n0={clone:fr,merge:wn};var i0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ts extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=i0,this.fragmentShader=s0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fr(t.uniforms),this.uniformsGroups=e0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class uu extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Pi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xi=new I,Uh=new kt,Nh=new kt;class kn extends uu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(rr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(rr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z),Xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xi.x,Xi.y).multiplyScalar(-t/Xi.z)}getViewSize(t,e){return this.getViewBounds(t,Uh,Nh),e.subVectors(Nh,Uh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(rr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ws=-90,Xs=1;class r0 extends je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new kn(Ws,Xs,t,e);s.layers=this.layers,this.add(s);const r=new kn(Ws,Xs,t,e);r.layers=this.layers,this.add(r);const o=new kn(Ws,Xs,t,e);o.layers=this.layers,this.add(o);const a=new kn(Ws,Xs,t,e);a.layers=this.layers,this.add(a);const l=new kn(Ws,Xs,t,e);l.layers=this.layers,this.add(l);const h=new kn(Ws,Xs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const h of e)this.remove(h);if(t===Pi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,h,c]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(d,f,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class fu extends dn{constructor(t=[],e=hr,n,s,r,o,a,l,h,c){super(t,e,n,s,r,o,a,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class o0 extends Ts{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sn(5,5,5),r=new ts({name:"CubemapFromEquirect",uniforms:fr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pn,blending:Ji});r.uniforms.tEquirect.value=e;const o=new Ut(s,r),a=e.minFilter;return e.minFilter===Ms&&(e.minFilter=vn),new r0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class $t extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}}const a0={type:"move"};class Ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),u=this._getHandJoint(h,x);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}const c=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=c.position.distanceTo(d.position),m=.02,_=.005;h.inputState.pinching&&f>m+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=m-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(a0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Oc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Kt(t),this.density=e}clone(){return new Oc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class l0 extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class c0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mc,this.updateRanges=[],this.version=0,this.uuid=pi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=pi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const En=new I;class aa{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyMatrix4(t),this.setXYZ(e,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.applyNormalMatrix(t),this.setXYZ(e,En.x,En.y,En.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)En.fromBufferAttribute(this,e),En.transformDirection(t),this.setXYZ(e,En.x,En.y,En.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ni(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ne(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ni(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ni(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ni(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ni(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ne(e,this.array),n=Ne(n,this.array),s=Ne(s,this.array),r=Ne(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new aa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Bc extends Oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ys;const Ar=new I,qs=new I,Zs=new I,$s=new kt,Rr=new kt,pu=new ze,To=new I,Cr=new I,Ao=new I,Fh=new kt,ja=new kt,Oh=new kt;class mu extends je{constructor(t=new Bc){if(super(),this.isSprite=!0,this.type="Sprite",Ys===void 0){Ys=new $e;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new c0(e,5);Ys.setIndex([0,1,2,0,2,3]),Ys.setAttribute("position",new aa(n,3,0,!1)),Ys.setAttribute("uv",new aa(n,2,3,!1))}this.geometry=Ys,this.material=t,this.center=new kt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),pu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Zs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Ro(To.set(-.5,-.5,0),Zs,o,qs,s,r),Ro(Cr.set(.5,-.5,0),Zs,o,qs,s,r),Ro(Ao.set(.5,.5,0),Zs,o,qs,s,r),Fh.set(0,0),ja.set(1,0),Oh.set(1,1);let a=t.ray.intersectTriangle(To,Cr,Ao,!1,Ar);if(a===null&&(Ro(Cr.set(-.5,.5,0),Zs,o,qs,s,r),ja.set(0,1),a=t.ray.intersectTriangle(To,Ao,Cr,!1,Ar),a===null))return;const l=t.ray.origin.distanceTo(Ar);l<t.near||l>t.far||e.push({distance:l,point:Ar.clone(),uv:Gn.getInterpolation(Ar,To,Cr,Ao,Fh,ja,Oh,new kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ro(i,t,e,n,s,r){$s.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Rr.x=r*$s.x-s*$s.y,Rr.y=s*$s.x+r*$s.y):Rr.copy($s),i.copy(t),i.x+=Rr.x,i.y+=Rr.y,i.applyMatrix4(pu)}class h0 extends dn{constructor(t=null,e=1,n=1,s,r,o,a,l,h=Ln,c=Ln,d,f){super(null,o,a,l,h,c,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Qa=new I,d0=new I,u0=new ue;class ps{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Qa.subVectors(n,e).cross(d0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Qa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||u0.getNormalMatrix(t),s=this.coplanarPoint(Qa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hs=new to,Co=new I;class zc{constructor(t=new ps,e=new ps,n=new ps,s=new ps,r=new ps,o=new ps){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Pi){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],c=s[5],d=s[6],f=s[7],m=s[8],_=s[9],x=s[10],g=s[11],u=s[12],v=s[13],E=s[14],M=s[15];if(n[0].setComponents(l-r,f-h,g-m,M-u).normalize(),n[1].setComponents(l+r,f+h,g+m,M+u).normalize(),n[2].setComponents(l+o,f+c,g+_,M+v).normalize(),n[3].setComponents(l-o,f-c,g-_,M-v).normalize(),n[4].setComponents(l-a,f-d,g-x,M-E).normalize(),e===Pi)n[5].setComponents(l+a,f+d,g+x,M+E).normalize();else if(e===oa)n[5].setComponents(a,d,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){return hs.center.set(0,0,0),hs.radius=.7071067811865476,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Co.x=s.normal.x>0?t.max.x:t.min.x,Co.y=s.normal.y>0?t.max.y:t.min.y,Co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class kc extends Oi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const la=new I,ca=new I,Bh=new ze,Pr=new va,Po=new to,tl=new I,zh=new I;class gu extends je{constructor(t=new $e,e=new kc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)la.fromBufferAttribute(e,s-1),ca.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=la.distanceTo(ca);t.setAttribute("lineDistance",new De(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Po.copy(n.boundingSphere),Po.applyMatrix4(s),Po.radius+=r,t.ray.intersectsSphere(Po)===!1)return;Bh.copy(s).invert(),Pr.copy(t.ray).applyMatrix4(Bh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=this.isLineSegments?2:1,c=n.index,f=n.attributes.position;if(c!==null){const m=Math.max(0,o.start),_=Math.min(c.count,o.start+o.count);for(let x=m,g=_-1;x<g;x+=h){const u=c.getX(x),v=c.getX(x+1),E=Lo(this,t,Pr,l,u,v,x);E&&e.push(E)}if(this.isLineLoop){const x=c.getX(_-1),g=c.getX(m),u=Lo(this,t,Pr,l,x,g,_-1);u&&e.push(u)}}else{const m=Math.max(0,o.start),_=Math.min(f.count,o.start+o.count);for(let x=m,g=_-1;x<g;x+=h){const u=Lo(this,t,Pr,l,x,x+1,x);u&&e.push(u)}if(this.isLineLoop){const x=Lo(this,t,Pr,l,_-1,m,_-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Lo(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(la.fromBufferAttribute(a,s),ca.fromBufferAttribute(a,r),e.distanceSqToSegment(la,ca,tl,zh)>n)return;tl.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(tl);if(!(h<t.near||h>t.far))return{distance:h,point:zh.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const kh=new I,Gh=new I;class f0 extends gu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)kh.fromBufferAttribute(e,s),Gh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+kh.distanceTo(Gh);t.setAttribute("lineDistance",new De(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class p0 extends gu{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class ha extends Oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Hh=new ze,gc=new va,Io=new to,Do=new I;class _c extends je{constructor(t=new $e,e=new ha){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,t.ray.intersectsSphere(Io)===!1)return;Hh.copy(s).invert(),gc.copy(t.ray).applyMatrix4(Hh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,x=m;_<x;_++){const g=h.getX(_);Do.fromBufferAttribute(d,g),Vh(Do,g,l,s,t,e,this)}}else{const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,x=m;_<x;_++)Do.fromBufferAttribute(d,_),Vh(Do,_,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Vh(i,t,e,n,s,r,o){const a=gc.distanceSqToPoint(i);if(a<e){const l=new I;gc.closestPointToPoint(i,l),l.applyMatrix4(n);const h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ys extends dn{constructor(t,e,n,s,r,o,a,l,h){super(t,e,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class _u extends dn{constructor(t,e,n=ws,s,r,o,a=Ln,l=Ln,h,c=Vr){if(c!==Vr&&c!==Wr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,o,a,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Nc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class gi{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const c=n[s],f=n[s+1]-c,m=(o-c)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new kt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,s=[],r=[],o=[],a=new I,l=new ze;for(let m=0;m<=t;m++){const _=m/t;s[m]=this.getTangentAt(_,new I)}r[0]=new I,o[0]=new I;let h=Number.MAX_VALUE;const c=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),f<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(ge(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,_))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ge(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],m*_)),o[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Gc extends gi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new kt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const c=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,m=h-this.aY;l=f*c-m*d+this.aX,h=f*d+m*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class m0 extends Gc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Hc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,c,d){let f=(o-r)/h-(a-r)/(h+c)+(a-o)/c,m=(a-o)/c-(l-o)/(c+d)+(l-a)/d;f*=c,m*=c,s(o,a,f,m)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Uo=new I,el=new Hc,nl=new Hc,il=new Hc;class g0 extends gi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,c;this.closed||a>0?h=s[(a-1)%r]:(Uo.subVectors(s[0],s[1]).add(s[0]),h=Uo);const d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?c=s[(a+2)%r]:(Uo.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Uo),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let _=Math.pow(h.distanceToSquared(d),m),x=Math.pow(d.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(c),m);x<1e-4&&(x=1),_<1e-4&&(_=x),g<1e-4&&(g=x),el.initNonuniformCatmullRom(h.x,d.x,f.x,c.x,_,x,g),nl.initNonuniformCatmullRom(h.y,d.y,f.y,c.y,_,x,g),il.initNonuniformCatmullRom(h.z,d.z,f.z,c.z,_,x,g)}else this.curveType==="catmullrom"&&(el.initCatmullRom(h.x,d.x,f.x,c.x,this.tension),nl.initCatmullRom(h.y,d.y,f.y,c.y,this.tension),il.initCatmullRom(h.z,d.z,f.z,c.z,this.tension));return n.set(el.calc(l),nl.calc(l),il.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Wh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function _0(i,t){const e=1-i;return e*e*t}function v0(i,t){return 2*(1-i)*i*t}function x0(i,t){return i*i*t}function Br(i,t,e,n){return _0(i,t)+v0(i,e)+x0(i,n)}function M0(i,t){const e=1-i;return e*e*e*t}function y0(i,t){const e=1-i;return 3*e*e*i*t}function S0(i,t){return 3*(1-i)*i*i*t}function b0(i,t){return i*i*i*t}function zr(i,t,e,n,s){return M0(i,t)+y0(i,e)+S0(i,n)+b0(i,s)}class vu extends gi{constructor(t=new kt,e=new kt,n=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new kt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zr(t,s.x,r.x,o.x,a.x),zr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class E0 extends gi{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(zr(t,s.x,r.x,o.x,a.x),zr(t,s.y,r.y,o.y,a.y),zr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xu extends gi{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class w0 extends gi{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mu extends gi{constructor(t=new kt,e=new kt,n=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new kt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Br(t,s.x,r.x,o.x),Br(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class T0 extends gi{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Br(t,s.x,r.x,o.x),Br(t,s.y,r.y,o.y),Br(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yu extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],c=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Wh(a,l.x,h.x,c.x,d.x),Wh(a,l.y,h.y,c.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new kt().fromArray(s))}return this}}var Xh=Object.freeze({__proto__:null,ArcCurve:m0,CatmullRomCurve3:g0,CubicBezierCurve:vu,CubicBezierCurve3:E0,EllipseCurve:Gc,LineCurve:xu,LineCurve3:w0,QuadraticBezierCurve:Mu,QuadraticBezierCurve3:T0,SplineCurve:yu});class A0 extends gi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xh[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let h=0;h<l.length;h++){const c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Xh[s.type]().fromJSON(s))}return this}}class Yh extends A0{constructor(t){super(),this.type="Path",this.currentPoint=new kt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new xu(this.currentPoint.clone(),new kt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Mu(this.currentPoint.clone(),new kt(t,e),new kt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new vu(this.currentPoint.clone(),new kt(t,e),new kt(n,s),new kt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new yu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const h=new Gc(t,e,n,s,r,o,a,l);if(this.curves.length>0){const d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class da extends $e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],h=new I,c=new kt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const m=n+d/e*s;h.x=t*Math.cos(m),h.y=t*Math.sin(m),o.push(h.x,h.y,h.z),a.push(0,0,1),c.x=(o[f]/t+1)/2,c.y=(o[f+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(a,3)),this.setAttribute("uv",new De(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new da(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class cn extends $e{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const h=this;s=Math.floor(s),r=Math.floor(r);const c=[],d=[],f=[],m=[];let _=0;const x=[],g=n/2;let u=0;v(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(c),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(m,2));function v(){const M=new I,U=new I;let L=0;const P=(e-t)/n;for(let N=0;N<=r;N++){const A=[],b=N/r,D=b*(e-t)+t;for(let K=0;K<=s;K++){const Z=K/s,rt=Z*l+a,at=Math.sin(rt),it=Math.cos(rt);U.x=D*at,U.y=-b*n+g,U.z=D*it,d.push(U.x,U.y,U.z),M.set(at,P,it).normalize(),f.push(M.x,M.y,M.z),m.push(Z,1-b),A.push(_++)}x.push(A)}for(let N=0;N<s;N++)for(let A=0;A<r;A++){const b=x[A][N],D=x[A+1][N],K=x[A+1][N+1],Z=x[A][N+1];(t>0||A!==0)&&(c.push(b,D,Z),L+=3),(e>0||A!==r-1)&&(c.push(D,K,Z),L+=3)}h.addGroup(u,L,0),u+=L}function E(M){const U=_,L=new kt,P=new I;let N=0;const A=M===!0?t:e,b=M===!0?1:-1;for(let K=1;K<=s;K++)d.push(0,g*b,0),f.push(0,b,0),m.push(.5,.5),_++;const D=_;for(let K=0;K<=s;K++){const rt=K/s*l+a,at=Math.cos(rt),it=Math.sin(rt);P.x=A*it,P.y=g*b,P.z=A*at,d.push(P.x,P.y,P.z),f.push(0,b,0),L.x=at*.5+.5,L.y=it*.5*b+.5,m.push(L.x,L.y),_++}for(let K=0;K<s;K++){const Z=U+K,rt=D+K;M===!0?c.push(rt,rt+1,Z):c.push(rt+1,rt,Z),N+=3}h.addGroup(u,N,M===!0?1:2),u+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class di extends cn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new di(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vc extends $e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),h(n),c(),this.setAttribute("position",new De(r,3)),this.setAttribute("normal",new De(r.slice(),3)),this.setAttribute("uv",new De(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const E=new I,M=new I,U=new I;for(let L=0;L<e.length;L+=3)m(e[L+0],E),m(e[L+1],M),m(e[L+2],U),l(E,M,U,v)}function l(v,E,M,U){const L=U+1,P=[];for(let N=0;N<=L;N++){P[N]=[];const A=v.clone().lerp(M,N/L),b=E.clone().lerp(M,N/L),D=L-N;for(let K=0;K<=D;K++)K===0&&N===L?P[N][K]=A:P[N][K]=A.clone().lerp(b,K/D)}for(let N=0;N<L;N++)for(let A=0;A<2*(L-N)-1;A++){const b=Math.floor(A/2);A%2===0?(f(P[N][b+1]),f(P[N+1][b]),f(P[N][b])):(f(P[N][b+1]),f(P[N+1][b+1]),f(P[N+1][b]))}}function h(v){const E=new I;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(v),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function c(){const v=new I;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];const M=g(v)/2/Math.PI+.5,U=u(v)/Math.PI+.5;o.push(M,1-U)}_(),d()}function d(){for(let v=0;v<o.length;v+=6){const E=o[v+0],M=o[v+2],U=o[v+4],L=Math.max(E,M,U),P=Math.min(E,M,U);L>.9&&P<.1&&(E<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),U<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function m(v,E){const M=v*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function _(){const v=new I,E=new I,M=new I,U=new I,L=new kt,P=new kt,N=new kt;for(let A=0,b=0;A<r.length;A+=9,b+=6){v.set(r[A+0],r[A+1],r[A+2]),E.set(r[A+3],r[A+4],r[A+5]),M.set(r[A+6],r[A+7],r[A+8]),L.set(o[b+0],o[b+1]),P.set(o[b+2],o[b+3]),N.set(o[b+4],o[b+5]),U.copy(v).add(E).add(M).divideScalar(3);const D=g(U);x(L,b+0,v,D),x(P,b+2,E,D),x(N,b+4,M,D)}}function x(v,E,M,U){U<0&&v.x===1&&(o[E]=v.x-1),M.x===0&&M.z===0&&(o[E]=U/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function u(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vc(t.vertices,t.indices,t.radius,t.details)}}class hi extends Vc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new hi(t.radius,t.detail)}}const No=new I,Fo=new I,sl=new I,Oo=new Gn;class Su extends $e{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(rr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,h=[0,0,0],c=["a","b","c"],d=new Array(3),f={},m=[];for(let _=0;_<l;_+=3){o?(h[0]=o.getX(_),h[1]=o.getX(_+1),h[2]=o.getX(_+2)):(h[0]=_,h[1]=_+1,h[2]=_+2);const{a:x,b:g,c:u}=Oo;if(x.fromBufferAttribute(a,h[0]),g.fromBufferAttribute(a,h[1]),u.fromBufferAttribute(a,h[2]),Oo.getNormal(sl),d[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(u.x*s)},${Math.round(u.y*s)},${Math.round(u.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let v=0;v<3;v++){const E=(v+1)%3,M=d[v],U=d[E],L=Oo[c[v]],P=Oo[c[E]],N=`${M}_${U}`,A=`${U}_${M}`;A in f&&f[A]?(sl.dot(f[A].normal)<=r&&(m.push(L.x,L.y,L.z),m.push(P.x,P.y,P.z)),f[A]=null):N in f||(f[N]={index0:h[v],index1:h[E],normal:sl.clone()})}}for(const _ in f)if(f[_]){const{index0:x,index1:g}=f[_];No.fromBufferAttribute(a,x),Fo.fromBufferAttribute(a,g),m.push(No.x,No.y,No.z),m.push(Fo.x,Fo.y,Fo.z)}this.setAttribute("position",new De(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class bu extends Yh{constructor(t){super(t),this.uuid=pi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Yh().fromJSON(s))}return this}}function R0(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Eu(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,h;if(n&&(r=D0(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let c=-1/0,d=-1/0;for(let f=e;f<s;f+=e){const m=i[f],_=i[f+1];m<a&&(a=m),_<l&&(l=_),m>c&&(c=m),_>d&&(d=_)}h=Math.max(c-a,d-l),h=h!==0?32767/h:0}return qr(r,o,e,a,l,h,0),o}function Eu(i,t,e,n,s){let r;if(s===W0(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=qh(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=qh(o/n|0,i[o],i[o+1],r);return r&&pr(r,r.next)&&($r(r),r=r.next),r}function As(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(pr(e,e.next)||qe(e.prev,e,e.next)===0)){if($r(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function qr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&B0(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,h=i.next;if(r?P0(i,n,s,r):C0(i)){t.push(l.i,i.i,h.i),$r(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=L0(As(i),t),qr(i,t,e,n,s,r,2)):o===2&&I0(i,t,e,n,s,r):qr(As(i),t,e,n,s,r,1);break}}}function C0(i){const t=i.prev,e=i,n=i.next;if(qe(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,h=n.y,c=Math.min(s,r,o),d=Math.min(a,l,h),f=Math.max(s,r,o),m=Math.max(a,l,h);let _=n.next;for(;_!==t;){if(_.x>=c&&_.x<=f&&_.y>=d&&_.y<=m&&Dr(s,a,r,l,o,h,_.x,_.y)&&qe(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function P0(i,t,e,n){const s=i.prev,r=i,o=i.next;if(qe(s,r,o)>=0)return!1;const a=s.x,l=r.x,h=o.x,c=s.y,d=r.y,f=o.y,m=Math.min(a,l,h),_=Math.min(c,d,f),x=Math.max(a,l,h),g=Math.max(c,d,f),u=vc(m,_,t,e,n),v=vc(x,g,t,e,n);let E=i.prevZ,M=i.nextZ;for(;E&&E.z>=u&&M&&M.z<=v;){if(E.x>=m&&E.x<=x&&E.y>=_&&E.y<=g&&E!==s&&E!==o&&Dr(a,c,l,d,h,f,E.x,E.y)&&qe(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=m&&M.x<=x&&M.y>=_&&M.y<=g&&M!==s&&M!==o&&Dr(a,c,l,d,h,f,M.x,M.y)&&qe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=u;){if(E.x>=m&&E.x<=x&&E.y>=_&&E.y<=g&&E!==s&&E!==o&&Dr(a,c,l,d,h,f,E.x,E.y)&&qe(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=v;){if(M.x>=m&&M.x<=x&&M.y>=_&&M.y<=g&&M!==s&&M!==o&&Dr(a,c,l,d,h,f,M.x,M.y)&&qe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function L0(i,t){let e=i;do{const n=e.prev,s=e.next.next;!pr(n,s)&&Tu(n,e,e.next,s)&&Zr(n,s)&&Zr(s,n)&&(t.push(n.i,e.i,s.i),$r(e),$r(e.next),e=i=s),e=e.next}while(e!==i);return As(e)}function I0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&G0(o,a)){let l=Au(o,a);o=As(o,o.next),l=As(l,l.next),qr(o,t,e,n,s,r,0),qr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function D0(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,h=Eu(i,a,l,n,!1);h===h.next&&(h.steiner=!0),s.push(k0(h))}s.sort(U0);for(let r=0;r<s.length;r++)e=N0(s[r],e);return e}function U0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function N0(i,t){const e=F0(i,t);if(!e)return t;const n=Au(e,i);return As(n,n.next),As(e,e.next)}function F0(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(pr(i,e))return e;do{if(pr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,h=o.y;let c=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&wu(s<h?n:r,s,l,h,s<h?r:n,s,e.x,e.y)){const d=Math.abs(s-e.y)/(n-e.x);Zr(e,i)&&(d<c||d===c&&(e.x>o.x||e.x===o.x&&O0(o,e)))&&(o=e,c=d)}e=e.next}while(e!==a);return o}function O0(i,t){return qe(i.prev,i,t.prev)<0&&qe(t.next,i,i.next)<0}function B0(i,t,e,n){let s=i;do s.z===0&&(s.z=vc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,z0(s)}function z0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let h=0;h<e&&(a++,o=o.nextZ,!!o);h++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function vc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function k0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function wu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Dr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&wu(i,t,e,n,s,r,o,a)}function G0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!H0(i,t)&&(Zr(i,t)&&Zr(t,i)&&V0(i,t)&&(qe(i.prev,i,t.prev)||qe(i,t.prev,t))||pr(i,t)&&qe(i.prev,i,i.next)>0&&qe(t.prev,t,t.next)>0)}function qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function pr(i,t){return i.x===t.x&&i.y===t.y}function Tu(i,t,e,n){const s=zo(qe(i,t,e)),r=zo(qe(i,t,n)),o=zo(qe(e,n,i)),a=zo(qe(e,n,t));return!!(s!==r&&o!==a||s===0&&Bo(i,e,t)||r===0&&Bo(i,n,t)||o===0&&Bo(e,i,n)||a===0&&Bo(e,t,n))}function Bo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function zo(i){return i>0?1:i<0?-1:0}function H0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Tu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Zr(i,t){return qe(i.prev,i,i.next)<0?qe(i,t,i.next)>=0&&qe(i,i.prev,t)>=0:qe(i,t,i.prev)<0||qe(i,i.next,t)<0}function V0(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Au(i,t){const e=xc(i.i,i.x,i.y),n=xc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function qh(i,t,e,n){const s=xc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $r(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function W0(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class X0{static triangulate(t,e,n=2){return R0(t,e,n)}}class kr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return kr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Zh(t),$h(n,t);let o=t.length;e.forEach(Zh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,$h(n,e[l]);const a=X0.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function Zh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $h(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class hn extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,c=l+1,d=t/a,f=e/l,m=[],_=[],x=[],g=[];for(let u=0;u<c;u++){const v=u*f-o;for(let E=0;E<h;E++){const M=E*d-r;_.push(M,-v,0),x.push(0,0,1),g.push(E/a),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let v=0;v<a;v++){const E=v+h*u,M=v+h*(u+1),U=v+1+h*(u+1),L=v+1+h*u;m.push(E,M,L),m.push(M,U,L)}this.setIndex(m),this.setAttribute("position",new De(_,3)),this.setAttribute("normal",new De(x,3)),this.setAttribute("uv",new De(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hn(t.width,t.height,t.widthSegments,t.heightSegments)}}class eo extends $e{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],h=[],c=[];let d=t;const f=(e-t)/s,m=new I,_=new kt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){const u=r+g/n*o;m.x=d*Math.cos(u),m.y=d*Math.sin(u),l.push(m.x,m.y,m.z),h.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,c.push(_.x,_.y)}d+=f}for(let x=0;x<s;x++){const g=x*(n+1);for(let u=0;u<n;u++){const v=u+g,E=v,M=v+n+1,U=v+n+2,L=v+1;a.push(E,M,L),a.push(M,U,L)}}this.setIndex(a),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new eo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Wc extends $e{constructor(t=new bu([new kt(0,.5),new kt(-.5,-.5),new kt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let c=0;c<t.length;c++)h(t[c]),this.addGroup(a,l,c),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(r,3)),this.setAttribute("uv",new De(o,2));function h(c){const d=s.length/3,f=c.extractPoints(e);let m=f.shape;const _=f.holes;kr.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,u=_.length;g<u;g++){const v=_[g];kr.isClockWise(v)===!0&&(_[g]=v.reverse())}const x=kr.triangulateShape(m,_);for(let g=0,u=_.length;g<u;g++){const v=_[g];m=m.concat(v)}for(let g=0,u=m.length;g<u;g++){const v=m[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,u=x.length;g<u;g++){const v=x[g],E=v[0]+d,M=v[1]+d,U=v[2]+d;n.push(E,M,U),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Y0(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new Wc(n,t.curveSegments)}}function Y0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class Re extends $e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let h=0;const c=[],d=new I,f=new I,m=[],_=[],x=[],g=[];for(let u=0;u<=n;u++){const v=[],E=u/n;let M=0;u===0&&o===0?M=.5/e:u===n&&l===Math.PI&&(M=-.5/e);for(let U=0;U<=e;U++){const L=U/e;d.x=-t*Math.cos(s+L*r)*Math.sin(o+E*a),d.y=t*Math.cos(o+E*a),d.z=t*Math.sin(s+L*r)*Math.sin(o+E*a),_.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),g.push(L+M,1-E),v.push(h++)}c.push(v)}for(let u=0;u<n;u++)for(let v=0;v<e;v++){const E=c[u][v+1],M=c[u][v],U=c[u+1][v],L=c[u+1][v+1];(u!==0||o>0)&&m.push(E,M,L),(u!==n-1||l<Math.PI)&&m.push(M,U,L)}this.setIndex(m),this.setAttribute("position",new De(_,3)),this.setAttribute("normal",new De(x,3)),this.setAttribute("uv",new De(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Re(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Tn extends $e{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],h=[],c=new I,d=new I,f=new I;for(let m=0;m<=n;m++)for(let _=0;_<=s;_++){const x=_/s*r,g=m/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(x),d.y=(t+e*Math.cos(g))*Math.sin(x),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),c.x=t*Math.cos(x),c.y=t*Math.sin(x),f.subVectors(d,c).normalize(),l.push(f.x,f.y,f.z),h.push(_/s),h.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=s;_++){const x=(s+1)*m+_-1,g=(s+1)*(m-1)+_-1,u=(s+1)*(m-1)+_,v=(s+1)*m+_;o.push(x,g,v),o.push(g,u,v)}this.setIndex(o),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Js extends Oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dc,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class q0 extends Oi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Kt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dc,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class Z0 extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class $0 extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Kh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class K0{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){a++,r===!1&&s.onStart!==void 0&&s.onStart(c,o,a),r=!0},this.itemEnd=function(c){o++,s.onProgress!==void 0&&s.onProgress(c,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return h.push(c,d),this},this.removeHandler=function(c){const d=h.indexOf(c);return d!==-1&&h.splice(d,2),this},this.getHandler=function(c){for(let d=0,f=h.length;d<f;d+=2){const m=h[d],_=h[d+1];if(m.global&&(m.lastIndex=0),m.test(c))return _}return null}}}const J0=new K0;class Xc{constructor(t){this.manager=t!==void 0?t:J0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Xc.DEFAULT_MATERIAL_NAME="__DEFAULT";class j0 extends Xc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Kh.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=Yr("img");function l(){c(),Kh.add(t,this),e&&e(this),r.manager.itemEnd(t)}function h(d){c(),s&&s(d),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class Q0 extends Xc{constructor(t){super(t)}load(t,e,n,s){const r=new dn,o=new j0(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Yc extends je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class tm extends Yc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const rl=new ze,Jh=new I,jh=new I;class Ru{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zc,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Jh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jh),jh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jh),e.updateMatrixWorld(),rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Qh=new ze,Lr=new I,ol=new I;class em extends Ru{constructor(){super(new kn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new kt(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Lr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Lr),ol.copy(n.position),ol.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ol),n.updateMatrixWorld(),s.makeTranslation(-Lr.x,-Lr.y,-Lr.z),Qh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qh)}}class nm extends Yc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new em}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Cu extends uu{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class im extends Ru{constructor(){super(new Cu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sm extends Yc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new im}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class rm extends kn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const td=new ze;class om{constructor(t,e,n=0,s=1/0){this.ray=new va(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Fc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return td.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(td),this}intersectObject(t,e=!0,n=[]){return Mc(t,this,n,e),n.sort(ed),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Mc(t[s],this,n,e);return n.sort(ed),n}}function ed(i,t){return i.distance-t.distance}function Mc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Mc(r[o],t,e,!0)}}function nd(i,t,e,n){const s=am(n);switch(e){case jd:return i*t;case tu:return i*t;case eu:return i*t*2;case nu:return i*t/s.components*s.byteLength;case Pc:return i*t/s.components*s.byteLength;case iu:return i*t*2/s.components*s.byteLength;case Lc:return i*t*2/s.components*s.byteLength;case Qd:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case Ic:return i*t*4/s.components*s.byteLength;case $o:case Ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jo:case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wl:case Yl:return Math.max(i,16)*Math.max(t,8)/4;case Vl:case Xl:return Math.max(i,8)*Math.max(t,8)/2;case ql:case Zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case jl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Qo:case hc:case dc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case su:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fc:case pc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function am(i){switch(i){case Ni:case $d:return{byteLength:1,components:1};case Gr:case Kd:case Jr:return{byteLength:2,components:1};case Rc:case Cc:return{byteLength:2,components:4};case ws:case Ac:case Ci:return{byteLength:4,components:1};case Jd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Pu(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function lm(i){const t=new WeakMap;function e(a,l){const h=a.array,c=a.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,c),a.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,h){const c=l.array,d=l.updateRanges;if(i.bindBuffer(h,a),d.length===0)i.bufferSubData(h,0,c);else{d.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<d.length;m++){const _=d[f],x=d[m];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,d[f]=x)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){const x=d[m];i.bufferSubData(h,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=t.get(a);(!c||c.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var cm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hm=`#ifdef USE_ALPHAHASH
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
#endif`,dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mm=`#ifdef USE_AOMAP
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
#endif`,gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_m=`#ifdef USE_BATCHING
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
#endif`,vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sm=`#ifdef USE_IRIDESCENCE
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
#endif`,bm=`#ifdef USE_BUMPMAP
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Lm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Im=`#define PI 3.141592653589793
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
} // validated`,Dm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Um=`vec3 transformedNormal = objectNormal;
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
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Hm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Km=`#ifdef USE_GRADIENTMAP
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
}`,Jm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tg=`uniform bool receiveShadow;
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
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,og=`PhysicalMaterial material;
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
#endif`,ag=`struct PhysicalMaterial {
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
}`,lg=`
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,mg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,gg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vg=`#if defined( USE_POINTS_UV )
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
#endif`,xg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`#ifdef USE_MORPHTARGETS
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
#endif`,wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ag=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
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
#endif`,Ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qg=`float getShadowMask() {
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
}`,Zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,e_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n_=`#ifdef USE_TRANSMISSION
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
#endif`,i_=`#ifdef USE_TRANSMISSION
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const l_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c_=`uniform sampler2D t2D;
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`#include <common>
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
}`,m_=`#if DEPTH_PACKING == 3200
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
}`,g_=`#define DISTANCE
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
}`,__=`#define DISTANCE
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`uniform float scale;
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
}`,y_=`uniform vec3 diffuse;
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
}`,S_=`#include <common>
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
}`,b_=`uniform vec3 diffuse;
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
}`,E_=`#define LAMBERT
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
}`,w_=`#define LAMBERT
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
}`,T_=`#define MATCAP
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
}`,A_=`#define MATCAP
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
}`,R_=`#define NORMAL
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
}`,C_=`#define NORMAL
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
}`,P_=`#define PHONG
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
}`,L_=`#define PHONG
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
}`,I_=`#define STANDARD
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
}`,D_=`#define STANDARD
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
}`,U_=`#define TOON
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
}`,N_=`#define TOON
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
}`,F_=`uniform float size;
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
}`,O_=`uniform vec3 diffuse;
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
}`,B_=`#include <common>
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
}`,z_=`uniform vec3 color;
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
}`,k_=`uniform float rotation;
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
}`,G_=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:cm,alphahash_pars_fragment:hm,alphamap_fragment:dm,alphamap_pars_fragment:um,alphatest_fragment:fm,alphatest_pars_fragment:pm,aomap_fragment:mm,aomap_pars_fragment:gm,batching_pars_vertex:_m,batching_vertex:vm,begin_vertex:xm,beginnormal_vertex:Mm,bsdfs:ym,iridescence_fragment:Sm,bumpmap_pars_fragment:bm,clipping_planes_fragment:Em,clipping_planes_pars_fragment:wm,clipping_planes_pars_vertex:Tm,clipping_planes_vertex:Am,color_fragment:Rm,color_pars_fragment:Cm,color_pars_vertex:Pm,color_vertex:Lm,common:Im,cube_uv_reflection_fragment:Dm,defaultnormal_vertex:Um,displacementmap_pars_vertex:Nm,displacementmap_vertex:Fm,emissivemap_fragment:Om,emissivemap_pars_fragment:Bm,colorspace_fragment:zm,colorspace_pars_fragment:km,envmap_fragment:Gm,envmap_common_pars_fragment:Hm,envmap_pars_fragment:Vm,envmap_pars_vertex:Wm,envmap_physical_pars_fragment:eg,envmap_vertex:Xm,fog_vertex:Ym,fog_pars_vertex:qm,fog_fragment:Zm,fog_pars_fragment:$m,gradientmap_pars_fragment:Km,lightmap_pars_fragment:Jm,lights_lambert_fragment:jm,lights_lambert_pars_fragment:Qm,lights_pars_begin:tg,lights_toon_fragment:ng,lights_toon_pars_fragment:ig,lights_phong_fragment:sg,lights_phong_pars_fragment:rg,lights_physical_fragment:og,lights_physical_pars_fragment:ag,lights_fragment_begin:lg,lights_fragment_maps:cg,lights_fragment_end:hg,logdepthbuf_fragment:dg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:pg,map_fragment:mg,map_pars_fragment:gg,map_particle_fragment:_g,map_particle_pars_fragment:vg,metalnessmap_fragment:xg,metalnessmap_pars_fragment:Mg,morphinstance_vertex:yg,morphcolor_vertex:Sg,morphnormal_vertex:bg,morphtarget_pars_vertex:Eg,morphtarget_vertex:wg,normal_fragment_begin:Tg,normal_fragment_maps:Ag,normal_pars_fragment:Rg,normal_pars_vertex:Cg,normal_vertex:Pg,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Ig,clearcoat_normal_fragment_maps:Dg,clearcoat_pars_fragment:Ug,iridescence_pars_fragment:Ng,opaque_fragment:Fg,packing:Og,premultiplied_alpha_fragment:Bg,project_vertex:zg,dithering_fragment:kg,dithering_pars_fragment:Gg,roughnessmap_fragment:Hg,roughnessmap_pars_fragment:Vg,shadowmap_pars_fragment:Wg,shadowmap_pars_vertex:Xg,shadowmap_vertex:Yg,shadowmask_pars_fragment:qg,skinbase_vertex:Zg,skinning_pars_vertex:$g,skinning_vertex:Kg,skinnormal_vertex:Jg,specularmap_fragment:jg,specularmap_pars_fragment:Qg,tonemapping_fragment:t_,tonemapping_pars_fragment:e_,transmission_fragment:n_,transmission_pars_fragment:i_,uv_pars_fragment:s_,uv_pars_vertex:r_,uv_vertex:o_,worldpos_vertex:a_,background_vert:l_,background_frag:c_,backgroundCube_vert:h_,backgroundCube_frag:d_,cube_vert:u_,cube_frag:f_,depth_vert:p_,depth_frag:m_,distanceRGBA_vert:g_,distanceRGBA_frag:__,equirect_vert:v_,equirect_frag:x_,linedashed_vert:M_,linedashed_frag:y_,meshbasic_vert:S_,meshbasic_frag:b_,meshlambert_vert:E_,meshlambert_frag:w_,meshmatcap_vert:T_,meshmatcap_frag:A_,meshnormal_vert:R_,meshnormal_frag:C_,meshphong_vert:P_,meshphong_frag:L_,meshphysical_vert:I_,meshphysical_frag:D_,meshtoon_vert:U_,meshtoon_frag:N_,points_vert:F_,points_frag:O_,shadow_vert:B_,shadow_frag:z_,sprite_vert:k_,sprite_frag:G_},Nt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},ui={basic:{uniforms:wn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:wn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:wn([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:wn([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:wn([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:wn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:wn([Nt.points,Nt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:wn([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:wn([Nt.common,Nt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:wn([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:wn([Nt.sprite,Nt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:wn([Nt.common,Nt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:wn([Nt.lights,Nt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};ui.physical={uniforms:wn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const ko={r:0,b:0,g:0},ds=new mi,H_=new ze;function V_(i,t,e,n,s,r,o){const a=new Kt(0);let l=r===!0?0:1,h,c,d=null,f=0,m=null;function _(E){let M=E.isScene===!0?E.background:null;return M&&M.isTexture&&(M=(E.backgroundBlurriness>0?e:t).get(M)),M}function x(E){let M=!1;const U=_(E);U===null?u(a,l):U&&U.isColor&&(u(U,1),M=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(E,M){const U=_(M);U&&(U.isCubeTexture||U.mapping===_a)?(c===void 0&&(c=new Ut(new sn(1,1,1),new ts({name:"BackgroundCubeMaterial",uniforms:fr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(L,P,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),ds.copy(M.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),c.material.uniforms.envMap.value=U,c.material.uniforms.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(H_.makeRotationFromEuler(ds)),c.material.toneMapped=Le.getTransfer(U.colorSpace)!==Fe,(d!==U||f!==U.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=U,f=U.version,m=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):U&&U.isTexture&&(h===void 0&&(h=new Ut(new hn(2,2),new ts({name:"BackgroundMaterial",uniforms:fr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=U,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=Le.getTransfer(U.colorSpace)!==Fe,U.matrixAutoUpdate===!0&&U.updateMatrix(),h.material.uniforms.uvTransform.value.copy(U.matrix),(d!==U||f!==U.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=U,f=U.version,m=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null))}function u(E,M){E.getRGB(ko,du(i)),n.buffers.color.setClear(ko.r,ko.g,ko.b,M,o)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,M=1){a.set(E),l=M,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,u(a,l)},render:x,addToRenderList:g,dispose:v}}function W_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(b,D,K,Z,rt){let at=!1;const it=d(Z,K,D);r!==it&&(r=it,h(r.object)),at=m(b,Z,K,rt),at&&_(b,Z,K,rt),rt!==null&&t.update(rt,i.ELEMENT_ARRAY_BUFFER),(at||o)&&(o=!1,M(b,D,K,Z),rt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(rt).buffer))}function l(){return i.createVertexArray()}function h(b){return i.bindVertexArray(b)}function c(b){return i.deleteVertexArray(b)}function d(b,D,K){const Z=K.wireframe===!0;let rt=n[b.id];rt===void 0&&(rt={},n[b.id]=rt);let at=rt[D.id];at===void 0&&(at={},rt[D.id]=at);let it=at[Z];return it===void 0&&(it=f(l()),at[Z]=it),it}function f(b){const D=[],K=[],Z=[];for(let rt=0;rt<e;rt++)D[rt]=0,K[rt]=0,Z[rt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:K,attributeDivisors:Z,object:b,attributes:{},index:null}}function m(b,D,K,Z){const rt=r.attributes,at=D.attributes;let it=0;const ft=K.getAttributes();for(const j in ft)if(ft[j].location>=0){const bt=rt[j];let Mt=at[j];if(Mt===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(Mt=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(Mt=b.instanceColor)),bt===void 0||bt.attribute!==Mt||Mt&&bt.data!==Mt.data)return!0;it++}return r.attributesNum!==it||r.index!==Z}function _(b,D,K,Z){const rt={},at=D.attributes;let it=0;const ft=K.getAttributes();for(const j in ft)if(ft[j].location>=0){let bt=at[j];bt===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(bt=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(bt=b.instanceColor));const Mt={};Mt.attribute=bt,bt&&bt.data&&(Mt.data=bt.data),rt[j]=Mt,it++}r.attributes=rt,r.attributesNum=it,r.index=Z}function x(){const b=r.newAttributes;for(let D=0,K=b.length;D<K;D++)b[D]=0}function g(b){u(b,0)}function u(b,D){const K=r.newAttributes,Z=r.enabledAttributes,rt=r.attributeDivisors;K[b]=1,Z[b]===0&&(i.enableVertexAttribArray(b),Z[b]=1),rt[b]!==D&&(i.vertexAttribDivisor(b,D),rt[b]=D)}function v(){const b=r.newAttributes,D=r.enabledAttributes;for(let K=0,Z=D.length;K<Z;K++)D[K]!==b[K]&&(i.disableVertexAttribArray(K),D[K]=0)}function E(b,D,K,Z,rt,at,it){it===!0?i.vertexAttribIPointer(b,D,K,rt,at):i.vertexAttribPointer(b,D,K,Z,rt,at)}function M(b,D,K,Z){x();const rt=Z.attributes,at=K.getAttributes(),it=D.defaultAttributeValues;for(const ft in at){const j=at[ft];if(j.location>=0){let Rt=rt[ft];if(Rt===void 0&&(ft==="instanceMatrix"&&b.instanceMatrix&&(Rt=b.instanceMatrix),ft==="instanceColor"&&b.instanceColor&&(Rt=b.instanceColor)),Rt!==void 0){const bt=Rt.normalized,Mt=Rt.itemSize,ot=t.get(Rt);if(ot===void 0)continue;const Wt=ot.buffer,k=ot.type,_t=ot.bytesPerElement,Bt=k===i.INT||k===i.UNSIGNED_INT||Rt.gpuType===Ac;if(Rt.isInterleavedBufferAttribute){const Pt=Rt.data,Qt=Pt.stride,et=Rt.offset;if(Pt.isInstancedInterleavedBuffer){for(let p=0;p<j.locationSize;p++)u(j.location+p,Pt.meshPerAttribute);b.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let p=0;p<j.locationSize;p++)g(j.location+p);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let p=0;p<j.locationSize;p++)E(j.location+p,Mt/j.locationSize,k,bt,Qt*_t,(et+Mt/j.locationSize*p)*_t,Bt)}else{if(Rt.isInstancedBufferAttribute){for(let Pt=0;Pt<j.locationSize;Pt++)u(j.location+Pt,Rt.meshPerAttribute);b.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let Pt=0;Pt<j.locationSize;Pt++)g(j.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let Pt=0;Pt<j.locationSize;Pt++)E(j.location+Pt,Mt/j.locationSize,k,bt,Mt*_t,Mt/j.locationSize*Pt*_t,Bt)}}else if(it!==void 0){const bt=it[ft];if(bt!==void 0)switch(bt.length){case 2:i.vertexAttrib2fv(j.location,bt);break;case 3:i.vertexAttrib3fv(j.location,bt);break;case 4:i.vertexAttrib4fv(j.location,bt);break;default:i.vertexAttrib1fv(j.location,bt)}}}}v()}function U(){N();for(const b in n){const D=n[b];for(const K in D){const Z=D[K];for(const rt in Z)c(Z[rt].object),delete Z[rt];delete D[K]}delete n[b]}}function L(b){if(n[b.id]===void 0)return;const D=n[b.id];for(const K in D){const Z=D[K];for(const rt in Z)c(Z[rt].object),delete Z[rt];delete D[K]}delete n[b.id]}function P(b){for(const D in n){const K=n[D];if(K[b.id]===void 0)continue;const Z=K[b.id];for(const rt in Z)c(Z[rt].object),delete Z[rt];delete K[b.id]}}function N(){A(),o=!0,r!==s&&(r=s,h(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:A,dispose:U,releaseStatesOfGeometry:L,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:g,disableUnusedAttributes:v}}function X_(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function o(h,c,d){d!==0&&(i.drawArraysInstanced(n,h,c,d),e.update(c,n,d))}function a(h,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,d);let m=0;for(let _=0;_<d;_++)m+=c[_];e.update(m,n,1)}function l(h,c,d,f){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<h.length;_++)o(h[_],c[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(n,h,0,c,0,f,0,d);let _=0;for(let x=0;x<d;x++)_+=c[x]*f[x];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Y_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Zn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const N=P===Jr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Ni&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Ci&&!N)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=_>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:U,maxSamples:L}}function q_(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new ps,a=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=c(d,f,0)},this.setState=function(d,f,m){const _=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,u=i.get(d);if(!s||_===null||_.length===0||r&&!g)r?c(null):h();else{const v=r?0:n,E=v*4;let M=u.clippingState||null;l.value=M,M=c(_,f,E,m);for(let U=0;U!==E;++U)M[U]=e[U];u.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,f,m,_){const x=d!==null?d.length:0;let g=null;if(x!==0){if(g=l.value,_!==!0||g===null){const u=m+x*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<u)&&(g=new Float32Array(u));for(let E=0,M=m;E!==x;++E,M+=4)o.copy(d[E]).applyMatrix4(v,a),o.normal.toArray(g,M),g[M+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function Z_(i){let t=new WeakMap;function e(o,a){return a===kl?o.mapping=hr:a===Gl&&(o.mapping=dr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===kl||a===Gl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const h=new o0(l.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const tr=4,id=[.125,.215,.35,.446,.526,.582],_s=20,al=new Cu,sd=new Kt;let ll=null,cl=0,hl=0,dl=!1;const ms=(1+Math.sqrt(5))/2,Ks=1/ms,rd=[new I(-ms,Ks,0),new I(ms,Ks,0),new I(-Ks,0,ms),new I(Ks,0,ms),new I(0,ms,-Ks),new I(0,ms,Ks),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],$_=new I;class od{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=$_}=r;ll=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ld(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ll,cl,hl),this._renderer.xr.enabled=dl,t.scissorTest=!1,Go(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===hr||t.mapping===dr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ll=this._renderer.getRenderTarget(),cl=this._renderer.getActiveCubeFace(),hl=this._renderer.getActiveMipmapLevel(),dl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Jr,format:Zn,colorSpace:ur,depthBuffer:!1},s=ad(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ad(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=K_(r)),this._blurMaterial=J_(r,t,e)}return s}_compileMaterial(t){const e=new Ut(this._lodPlanes[0],t);this._renderer.compile(e,al)}_sceneToCubeUV(t,e,n,s,r){const l=new kn(90,1,e,n),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,m=d.toneMapping;d.getClearColor(sd),d.toneMapping=ji,d.autoClear=!1;const _=new Ae({name:"PMREM.Background",side:Pn,depthWrite:!1,depthTest:!1}),x=new Ut(new sn,_);let g=!1;const u=t.background;u?u.isColor&&(_.color.copy(u),t.background=null,g=!0):(_.color.copy(sd),g=!0);for(let v=0;v<6;v++){const E=v%3;E===0?(l.up.set(0,h[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+c[v],r.y,r.z)):E===1?(l.up.set(0,0,h[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+c[v],r.z)):(l.up.set(0,h[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+c[v]));const M=this._cubeSize;Go(s,E*M,v>2?M:0,M,M),d.setRenderTarget(s),g&&d.render(x,l),d.render(t,l)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=m,d.autoClear=f,t.background=u}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===hr||t.mapping===dr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ld());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Go(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,al)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=rd[(s-r-1)%rd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,d=new Ut(this._lodPlanes[s],h),f=h.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*_s-1),x=r/_,g=isFinite(r)?1+Math.floor(c*x):_s;g>_s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${_s}`);const u=[];let v=0;for(let P=0;P<_s;++P){const N=P/x,A=Math.exp(-N*N/2);u.push(A),P===0?v+=A:P<g&&(v+=2*A)}for(let P=0;P<u.length;P++)u[P]=u[P]/v;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:E}=this;f.dTheta.value=_,f.mipInt.value=E-n;const M=this._sizeLods[s],U=3*M*(s>E-tr?s-E+tr:0),L=4*(this._cubeSize-M);Go(e,U,L,3*M,2*M),l.setRenderTarget(e),l.render(d,al)}}function K_(i){const t=[],e=[],n=[];let s=i;const r=i-tr+1+id.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-tr?l=id[o-i+tr-1]:o===0&&(l=0),n.push(l);const h=1/(a-2),c=-h,d=1+h,f=[c,c,d,c,d,d,c,c,d,d,c,d],m=6,_=6,x=3,g=2,u=1,v=new Float32Array(x*_*m),E=new Float32Array(g*_*m),M=new Float32Array(u*_*m);for(let L=0;L<m;L++){const P=L%3*2/3-1,N=L>2?0:-1,A=[P,N,0,P+2/3,N,0,P+2/3,N+1,0,P,N,0,P+2/3,N+1,0,P,N+1,0];v.set(A,x*_*L),E.set(f,g*_*L);const b=[L,L,L,L,L,L];M.set(b,u*_*L)}const U=new $e;U.setAttribute("position",new Un(v,x)),U.setAttribute("uv",new Un(E,g)),U.setAttribute("faceIndex",new Un(M,u)),t.push(U),s>tr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ad(i,t,e){const n=new Ts(i,t,e);return n.texture.mapping=_a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Go(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function J_(i,t,e){const n=new Float32Array(_s),s=new I(0,1,0);return new ts({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qc(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function ld(){return new ts({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qc(),fragmentShader:`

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
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function cd(){return new ts({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ji,depthTest:!1,depthWrite:!1})}function qc(){return`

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
	`}function j_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,h=l===kl||l===Gl,c=l===hr||l===dr;if(h||c){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new od(i)),d=h?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const m=a.image;return h&&m&&m.height>0||c&&m&&s(m)?(e===null&&(e=new od(i)),d=h?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let l=0;const h=6;for(let c=0;c<h;c++)a[c]!==void 0&&l++;return l===h}function r(a){const l=a.target;l.removeEventListener("dispose",r);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Q_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ta("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function t1(i,t,e,n){const s={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);f.removeEventListener("dispose",o),delete s[f.id];const m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(d){const f=d.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER)}function h(d){const f=[],m=d.index,_=d.attributes.position;let x=0;if(m!==null){const v=m.array;x=m.version;for(let E=0,M=v.length;E<M;E+=3){const U=v[E+0],L=v[E+1],P=v[E+2];f.push(U,L,L,P,P,U)}}else if(_!==void 0){const v=_.array;x=_.version;for(let E=0,M=v.length/3-1;E<M;E+=3){const U=E+0,L=E+1,P=E+2;f.push(U,L,L,P,P,U)}}else return;const g=new(ou(f)?hu:cu)(f,1);g.version=x;const u=r.get(d);u&&t.remove(u),r.set(d,g)}function c(d){const f=r.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&h(d)}else h(d);return r.get(d)}return{get:a,update:l,getWireframeAttribute:c}}function e1(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*o),e.update(m,n,1)}function h(f,m,_){_!==0&&(i.drawElementsInstanced(n,m,r,f*o,_),e.update(m,n,_))}function c(f,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,_);let g=0;for(let u=0;u<_;u++)g+=m[u];e.update(g,n,1)}function d(f,m,_,x){if(_===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<f.length;u++)h(f[u]/o,m[u],x[u]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,x,0,_);let u=0;for(let v=0;v<_;v++)u+=m[v]*x[v];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function n1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function i1(i,t,e){const n=new WeakMap,s=new Be;function r(o,a,l){const h=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=c!==void 0?c.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let b=function(){N.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var m=b;f!==void 0&&f.texture.dispose();const _=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let M=0;_===!0&&(M=1),x===!0&&(M=2),g===!0&&(M=3);let U=a.attributes.position.count*M,L=1;U>t.maxTextureSize&&(L=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const P=new Float32Array(U*L*4*d),N=new au(P,U,L,d);N.type=Ci,N.needsUpdate=!0;const A=M*4;for(let D=0;D<d;D++){const K=u[D],Z=v[D],rt=E[D],at=U*L*4*D;for(let it=0;it<K.count;it++){const ft=it*A;_===!0&&(s.fromBufferAttribute(K,it),P[at+ft+0]=s.x,P[at+ft+1]=s.y,P[at+ft+2]=s.z,P[at+ft+3]=0),x===!0&&(s.fromBufferAttribute(Z,it),P[at+ft+4]=s.x,P[at+ft+5]=s.y,P[at+ft+6]=s.z,P[at+ft+7]=0),g===!0&&(s.fromBufferAttribute(rt,it),P[at+ft+8]=s.x,P[at+ft+9]=s.y,P[at+ft+10]=s.z,P[at+ft+11]=rt.itemSize===4?s.w:1)}}f={count:d,texture:N,size:new kt(U,L)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let _=0;for(let g=0;g<h.length;g++)_+=h[g];const x=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function s1(i,t,e,n){let s=new WeakMap;function r(l){const h=n.render.frame,c=l.geometry,d=t.get(l,c);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function o(){s=new WeakMap}function a(l){const h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}const Lu=new dn,hd=new _u(1,1),Iu=new au,Du=new Vp,Uu=new fu,dd=[],ud=[],fd=new Float32Array(16),pd=new Float32Array(9),md=new Float32Array(4);function _r(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=dd[s];if(r===void 0&&(r=new Float32Array(s),dd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function tn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xa(i,t){let e=ud[t];e===void 0&&(e=new Int32Array(t),ud[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function r1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function o1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),tn(e,t)}}function a1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),tn(e,t)}}function l1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),tn(e,t)}}function c1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;md.set(n),i.uniformMatrix2fv(this.addr,!1,md),tn(e,n)}}function h1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;pd.set(n),i.uniformMatrix3fv(this.addr,!1,pd),tn(e,n)}}function d1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),tn(e,t)}else{if(Qe(e,n))return;fd.set(n),i.uniformMatrix4fv(this.addr,!1,fd),tn(e,n)}}function u1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function f1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),tn(e,t)}}function p1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),tn(e,t)}}function m1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),tn(e,t)}}function g1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),tn(e,t)}}function v1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),tn(e,t)}}function x1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),tn(e,t)}}function M1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hd.compareFunction=ru,r=hd):r=Lu,e.setTexture2D(t||r,s)}function y1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Du,s)}function S1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Uu,s)}function b1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Iu,s)}function E1(i){switch(i){case 5126:return r1;case 35664:return o1;case 35665:return a1;case 35666:return l1;case 35674:return c1;case 35675:return h1;case 35676:return d1;case 5124:case 35670:return u1;case 35667:case 35671:return f1;case 35668:case 35672:return p1;case 35669:case 35673:return m1;case 5125:return g1;case 36294:return _1;case 36295:return v1;case 36296:return x1;case 35678:case 36198:case 36298:case 36306:case 35682:return M1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return b1}}function w1(i,t){i.uniform1fv(this.addr,t)}function T1(i,t){const e=_r(t,this.size,2);i.uniform2fv(this.addr,e)}function A1(i,t){const e=_r(t,this.size,3);i.uniform3fv(this.addr,e)}function R1(i,t){const e=_r(t,this.size,4);i.uniform4fv(this.addr,e)}function C1(i,t){const e=_r(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function P1(i,t){const e=_r(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function L1(i,t){const e=_r(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function I1(i,t){i.uniform1iv(this.addr,t)}function D1(i,t){i.uniform2iv(this.addr,t)}function U1(i,t){i.uniform3iv(this.addr,t)}function N1(i,t){i.uniform4iv(this.addr,t)}function F1(i,t){i.uniform1uiv(this.addr,t)}function O1(i,t){i.uniform2uiv(this.addr,t)}function B1(i,t){i.uniform3uiv(this.addr,t)}function z1(i,t){i.uniform4uiv(this.addr,t)}function k1(i,t,e){const n=this.cache,s=t.length,r=xa(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Lu,r[o])}function G1(i,t,e){const n=this.cache,s=t.length,r=xa(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Du,r[o])}function H1(i,t,e){const n=this.cache,s=t.length,r=xa(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Uu,r[o])}function V1(i,t,e){const n=this.cache,s=t.length,r=xa(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),tn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Iu,r[o])}function W1(i){switch(i){case 5126:return w1;case 35664:return T1;case 35665:return A1;case 35666:return R1;case 35674:return C1;case 35675:return P1;case 35676:return L1;case 5124:case 35670:return I1;case 35667:case 35671:return D1;case 35668:case 35672:return U1;case 35669:case 35673:return N1;case 5125:return F1;case 36294:return O1;case 36295:return B1;case 36296:return z1;case 35678:case 36198:case 36298:case 36306:case 35682:return k1;case 35679:case 36299:case 36307:return G1;case 35680:case 36300:case 36308:case 36293:return H1;case 36289:case 36303:case 36311:case 36292:return V1}}class X1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=E1(e.type)}}class Y1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W1(e.type)}}class q1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const ul=/(\w+)(\])?(\[|\.)?/g;function gd(i,t){i.seq.push(t),i.map[t.id]=t}function Z1(i,t,e){const n=i.name,s=n.length;for(ul.lastIndex=0;;){const r=ul.exec(n),o=ul.lastIndex;let a=r[1];const l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){gd(e,h===void 0?new X1(a,i,t):new Y1(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new q1(a),gd(e,d)),e=d}}}class ea{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Z1(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function _d(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const $1=37297;let K1=0;function J1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const vd=new ue;function j1(i){Le._getMatrix(vd,Le.workingColorSpace,i);const t=`mat3( ${vd.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(i)){case ra:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function xd(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+J1(i.getShaderSource(t),o)}else return s}function Q1(i,t){const e=j1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tv(i,t){let e;switch(t){case ep:e="Linear";break;case np:e="Reinhard";break;case ip:e="Cineon";break;case qd:e="ACESFilmic";break;case rp:e="AgX";break;case op:e="Neutral";break;case sp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ho=new I;function ev(){Le.getLuminanceCoefficients(Ho);const i=Ho.x.toFixed(4),t=Ho.y.toFixed(4),e=Ho.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ur).join(`
`)}function iv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ur(i){return i!==""}function Md(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function yc(i){return i.replace(rv,av)}const ov=new Map;function av(i,t){let e=pe[t];if(e===void 0){const n=ov.get(t);if(n!==void 0)e=pe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return yc(e)}const lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sd(i){return i.replace(lv,cv)}function cv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function hv(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Wd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ti&&(t="SHADOWMAP_TYPE_VSM"),t}function dv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hr:case dr:t="ENVMAP_TYPE_CUBE";break;case _a:t="ENVMAP_TYPE_CUBE_UV";break}return t}function uv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case dr:t="ENVMAP_MODE_REFRACTION";break}return t}function fv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Yd:t="ENVMAP_BLENDING_MULTIPLY";break;case Qf:t="ENVMAP_BLENDING_MIX";break;case tp:t="ENVMAP_BLENDING_ADD";break}return t}function pv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function mv(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=hv(e),h=dv(e),c=uv(e),d=fv(e),f=pv(e),m=nv(e),_=iv(r),x=s.createProgram();let g,u,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ur).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ur).join(`
`),u.length>0&&(u+=`
`)):(g=[bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ur).join(`
`),u=[bd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ji?"#define TONE_MAPPING":"",e.toneMapping!==ji?pe.tonemapping_pars_fragment:"",e.toneMapping!==ji?tv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,Q1("linearToOutputTexel",e.outputColorSpace),ev(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ur).join(`
`)),o=yc(o),o=Md(o,e),o=yd(o,e),a=yc(a),a=Md(a,e),a=yd(a,e),o=Sd(o),a=Sd(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",e.glslVersion===_h?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_h?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const E=v+g+o,M=v+u+a,U=_d(s,s.VERTEX_SHADER,E),L=_d(s,s.FRAGMENT_SHADER,M);s.attachShader(x,U),s.attachShader(x,L),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(D){if(i.debug.checkShaderErrors){const K=s.getProgramInfoLog(x).trim(),Z=s.getShaderInfoLog(U).trim(),rt=s.getShaderInfoLog(L).trim();let at=!0,it=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(at=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,U,L);else{const ft=xd(s,U,"vertex"),j=xd(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+K+`
`+ft+`
`+j)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(Z===""||rt==="")&&(it=!1);it&&(D.diagnostics={runnable:at,programLog:K,vertexShader:{log:Z,prefix:g},fragmentShader:{log:rt,prefix:u}})}s.deleteShader(U),s.deleteShader(L),N=new ea(s,x),A=sv(s,x)}let N;this.getUniforms=function(){return N===void 0&&P(this),N};let A;this.getAttributes=function(){return A===void 0&&P(this),A};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,$1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=L,this}let gv=0;class _v{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new vv(t),e.set(t,n)),n}}class vv{constructor(t){this.id=gv++,this.code=t,this.usedTimes=0}}function xv(i,t,e,n,s,r,o){const a=new Fc,l=new _v,h=new Set,c=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(A){return h.add(A),A===0?"uv":`uv${A}`}function g(A,b,D,K,Z){const rt=K.fog,at=Z.geometry,it=A.isMeshStandardMaterial?K.environment:null,ft=(A.isMeshStandardMaterial?e:t).get(A.envMap||it),j=ft&&ft.mapping===_a?ft.image.height:null,Rt=_[A.type];A.precision!==null&&(m=s.getMaxPrecision(A.precision),m!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",m,"instead."));const bt=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Mt=bt!==void 0?bt.length:0;let ot=0;at.morphAttributes.position!==void 0&&(ot=1),at.morphAttributes.normal!==void 0&&(ot=2),at.morphAttributes.color!==void 0&&(ot=3);let Wt,k,_t,Bt;if(Rt){const we=ui[Rt];Wt=we.vertexShader,k=we.fragmentShader}else Wt=A.vertexShader,k=A.fragmentShader,l.update(A),_t=l.getVertexShaderID(A),Bt=l.getFragmentShaderID(A);const Pt=i.getRenderTarget(),Qt=i.state.buffers.depth.getReversed(),et=Z.isInstancedMesh===!0,p=Z.isBatchedMesh===!0,O=!!A.map,F=!!A.matcap,J=!!ft,R=!!A.aoMap,Et=!!A.lightMap,vt=!!A.bumpMap,te=!!A.normalMap,Ct=!!A.displacementMap,Jt=!!A.emissiveMap,Yt=!!A.metalnessMap,C=!!A.roughnessMap,y=A.anisotropy>0,Y=A.clearcoat>0,lt=A.dispersion>0,mt=A.iridescence>0,st=A.sheen>0,jt=A.transmission>0,Tt=y&&!!A.anisotropyMap,At=Y&&!!A.clearcoatMap,le=Y&&!!A.clearcoatNormalMap,yt=Y&&!!A.clearcoatRoughnessMap,Ft=mt&&!!A.iridescenceMap,ie=mt&&!!A.iridescenceThicknessMap,se=st&&!!A.sheenColorMap,Vt=st&&!!A.sheenRoughnessMap,_e=!!A.specularMap,oe=!!A.specularColorMap,ve=!!A.specularIntensityMap,z=jt&&!!A.transmissionMap,Lt=jt&&!!A.thicknessMap,tt=!!A.gradientMap,ct=!!A.alphaMap,zt=A.alphaTest>0,Dt=!!A.alphaHash,he=!!A.extensions;let We=ji;A.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(We=i.toneMapping);const Ze={shaderID:Rt,shaderType:A.type,shaderName:A.name,vertexShader:Wt,fragmentShader:k,defines:A.defines,customVertexShaderID:_t,customFragmentShaderID:Bt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:m,batching:p,batchingColor:p&&Z._colorsTexture!==null,instancing:et,instancingColor:et&&Z.instanceColor!==null,instancingMorph:et&&Z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:ur,alphaToCoverage:!!A.alphaToCoverage,map:O,matcap:F,envMap:J,envMapMode:J&&ft.mapping,envMapCubeUVHeight:j,aoMap:R,lightMap:Et,bumpMap:vt,normalMap:te,displacementMap:f&&Ct,emissiveMap:Jt,normalMapObjectSpace:te&&A.normalMapType===hp,normalMapTangentSpace:te&&A.normalMapType===Dc,metalnessMap:Yt,roughnessMap:C,anisotropy:y,anisotropyMap:Tt,clearcoat:Y,clearcoatMap:At,clearcoatNormalMap:le,clearcoatRoughnessMap:yt,dispersion:lt,iridescence:mt,iridescenceMap:Ft,iridescenceThicknessMap:ie,sheen:st,sheenColorMap:se,sheenRoughnessMap:Vt,specularMap:_e,specularColorMap:oe,specularIntensityMap:ve,transmission:jt,transmissionMap:z,thicknessMap:Lt,gradientMap:tt,opaque:A.transparent===!1&&A.blending===sr&&A.alphaToCoverage===!1,alphaMap:ct,alphaTest:zt,alphaHash:Dt,combine:A.combine,mapUv:O&&x(A.map.channel),aoMapUv:R&&x(A.aoMap.channel),lightMapUv:Et&&x(A.lightMap.channel),bumpMapUv:vt&&x(A.bumpMap.channel),normalMapUv:te&&x(A.normalMap.channel),displacementMapUv:Ct&&x(A.displacementMap.channel),emissiveMapUv:Jt&&x(A.emissiveMap.channel),metalnessMapUv:Yt&&x(A.metalnessMap.channel),roughnessMapUv:C&&x(A.roughnessMap.channel),anisotropyMapUv:Tt&&x(A.anisotropyMap.channel),clearcoatMapUv:At&&x(A.clearcoatMap.channel),clearcoatNormalMapUv:le&&x(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&x(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Ft&&x(A.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&x(A.iridescenceThicknessMap.channel),sheenColorMapUv:se&&x(A.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&x(A.sheenRoughnessMap.channel),specularMapUv:_e&&x(A.specularMap.channel),specularColorMapUv:oe&&x(A.specularColorMap.channel),specularIntensityMapUv:ve&&x(A.specularIntensityMap.channel),transmissionMapUv:z&&x(A.transmissionMap.channel),thicknessMapUv:Lt&&x(A.thicknessMap.channel),alphaMapUv:ct&&x(A.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&(te||y),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!at.attributes.uv&&(O||ct),fog:!!rt,useFog:A.fog===!0,fogExp2:!!rt&&rt.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Qt,skinning:Z.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:ot,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:We,decodeVideoTexture:O&&A.map.isVideoTexture===!0&&Le.getTransfer(A.map.colorSpace)===Fe,decodeVideoTextureEmissive:Jt&&A.emissiveMap.isVideoTexture===!0&&Le.getTransfer(A.emissiveMap.colorSpace)===Fe,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Rn,flipSided:A.side===Pn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:he&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&A.extensions.multiDraw===!0||p)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Ze.vertexUv1s=h.has(1),Ze.vertexUv2s=h.has(2),Ze.vertexUv3s=h.has(3),h.clear(),Ze}function u(A){const b=[];if(A.shaderID?b.push(A.shaderID):(b.push(A.customVertexShaderID),b.push(A.customFragmentShaderID)),A.defines!==void 0)for(const D in A.defines)b.push(D),b.push(A.defines[D]);return A.isRawShaderMaterial===!1&&(v(b,A),E(b,A),b.push(i.outputColorSpace)),b.push(A.customProgramCacheKey),b.join()}function v(A,b){A.push(b.precision),A.push(b.outputColorSpace),A.push(b.envMapMode),A.push(b.envMapCubeUVHeight),A.push(b.mapUv),A.push(b.alphaMapUv),A.push(b.lightMapUv),A.push(b.aoMapUv),A.push(b.bumpMapUv),A.push(b.normalMapUv),A.push(b.displacementMapUv),A.push(b.emissiveMapUv),A.push(b.metalnessMapUv),A.push(b.roughnessMapUv),A.push(b.anisotropyMapUv),A.push(b.clearcoatMapUv),A.push(b.clearcoatNormalMapUv),A.push(b.clearcoatRoughnessMapUv),A.push(b.iridescenceMapUv),A.push(b.iridescenceThicknessMapUv),A.push(b.sheenColorMapUv),A.push(b.sheenRoughnessMapUv),A.push(b.specularMapUv),A.push(b.specularColorMapUv),A.push(b.specularIntensityMapUv),A.push(b.transmissionMapUv),A.push(b.thicknessMapUv),A.push(b.combine),A.push(b.fogExp2),A.push(b.sizeAttenuation),A.push(b.morphTargetsCount),A.push(b.morphAttributeCount),A.push(b.numDirLights),A.push(b.numPointLights),A.push(b.numSpotLights),A.push(b.numSpotLightMaps),A.push(b.numHemiLights),A.push(b.numRectAreaLights),A.push(b.numDirLightShadows),A.push(b.numPointLightShadows),A.push(b.numSpotLightShadows),A.push(b.numSpotLightShadowsWithMaps),A.push(b.numLightProbes),A.push(b.shadowMapType),A.push(b.toneMapping),A.push(b.numClippingPlanes),A.push(b.numClipIntersection),A.push(b.depthPacking)}function E(A,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),A.push(a.mask)}function M(A){const b=_[A.type];let D;if(b){const K=ui[b];D=n0.clone(K.uniforms)}else D=A.uniforms;return D}function U(A,b){let D;for(let K=0,Z=c.length;K<Z;K++){const rt=c[K];if(rt.cacheKey===b){D=rt,++D.usedTimes;break}}return D===void 0&&(D=new mv(i,b,A,r),c.push(D)),D}function L(A){if(--A.usedTimes===0){const b=c.indexOf(A);c[b]=c[c.length-1],c.pop(),A.destroy()}}function P(A){l.remove(A)}function N(){l.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:M,acquireProgram:U,releaseProgram:L,releaseShaderCache:P,programs:c,dispose:N}}function Mv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function yv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ed(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function wd(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,m,_,x,g){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:m,groupOrder:_,renderOrder:d.renderOrder,z:x,group:g},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=m,u.groupOrder=_,u.renderOrder=d.renderOrder,u.z=x,u.group=g),t++,u}function a(d,f,m,_,x,g){const u=o(d,f,m,_,x,g);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):e.push(u)}function l(d,f,m,_,x,g){const u=o(d,f,m,_,x,g);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function h(d,f){e.length>1&&e.sort(d||yv),n.length>1&&n.sort(f||Ed),s.length>1&&s.sort(f||Ed)}function c(){for(let d=t,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:c,sort:h}}function Sv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new wd,i.set(n,[o])):s>=r.length?(o=new wd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function bv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Kt};break;case"SpotLight":e={position:new I,direction:new I,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function Ev(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let wv=0;function Tv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Av(i){const t=new bv,e=Ev(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new I);const s=new I,r=new ze,o=new ze;function a(h){let c=0,d=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let m=0,_=0,x=0,g=0,u=0,v=0,E=0,M=0,U=0,L=0,P=0;h.sort(Tv);for(let A=0,b=h.length;A<b;A++){const D=h[A],K=D.color,Z=D.intensity,rt=D.distance,at=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)c+=K.r*Z,d+=K.g*Z,f+=K.b*Z;else if(D.isLightProbe){for(let it=0;it<9;it++)n.probe[it].addScaledVector(D.sh.coefficients[it],Z);P++}else if(D.isDirectionalLight){const it=t.get(D);if(it.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const ft=D.shadow,j=e.get(D);j.shadowIntensity=ft.intensity,j.shadowBias=ft.bias,j.shadowNormalBias=ft.normalBias,j.shadowRadius=ft.radius,j.shadowMapSize=ft.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=at,n.directionalShadowMatrix[m]=D.shadow.matrix,v++}n.directional[m]=it,m++}else if(D.isSpotLight){const it=t.get(D);it.position.setFromMatrixPosition(D.matrixWorld),it.color.copy(K).multiplyScalar(Z),it.distance=rt,it.coneCos=Math.cos(D.angle),it.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),it.decay=D.decay,n.spot[x]=it;const ft=D.shadow;if(D.map&&(n.spotLightMap[U]=D.map,U++,ft.updateMatrices(D),D.castShadow&&L++),n.spotLightMatrix[x]=ft.matrix,D.castShadow){const j=e.get(D);j.shadowIntensity=ft.intensity,j.shadowBias=ft.bias,j.shadowNormalBias=ft.normalBias,j.shadowRadius=ft.radius,j.shadowMapSize=ft.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=at,M++}x++}else if(D.isRectAreaLight){const it=t.get(D);it.color.copy(K).multiplyScalar(Z),it.halfWidth.set(D.width*.5,0,0),it.halfHeight.set(0,D.height*.5,0),n.rectArea[g]=it,g++}else if(D.isPointLight){const it=t.get(D);if(it.color.copy(D.color).multiplyScalar(D.intensity),it.distance=D.distance,it.decay=D.decay,D.castShadow){const ft=D.shadow,j=e.get(D);j.shadowIntensity=ft.intensity,j.shadowBias=ft.bias,j.shadowNormalBias=ft.normalBias,j.shadowRadius=ft.radius,j.shadowMapSize=ft.mapSize,j.shadowCameraNear=ft.camera.near,j.shadowCameraFar=ft.camera.far,n.pointShadow[_]=j,n.pointShadowMap[_]=at,n.pointShadowMatrix[_]=D.shadow.matrix,E++}n.point[_]=it,_++}else if(D.isHemisphereLight){const it=t.get(D);it.skyColor.copy(D.color).multiplyScalar(Z),it.groundColor.copy(D.groundColor).multiplyScalar(Z),n.hemi[u]=it,u++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=f;const N=n.hash;(N.directionalLength!==m||N.pointLength!==_||N.spotLength!==x||N.rectAreaLength!==g||N.hemiLength!==u||N.numDirectionalShadows!==v||N.numPointShadows!==E||N.numSpotShadows!==M||N.numSpotMaps!==U||N.numLightProbes!==P)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=g,n.point.length=_,n.hemi.length=u,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=M+U-L,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=P,N.directionalLength=m,N.pointLength=_,N.spotLength=x,N.rectAreaLength=g,N.hemiLength=u,N.numDirectionalShadows=v,N.numPointShadows=E,N.numSpotShadows=M,N.numSpotMaps=U,N.numLightProbes=P,n.version=wv++)}function l(h,c){let d=0,f=0,m=0,_=0,x=0;const g=c.matrixWorldInverse;for(let u=0,v=h.length;u<v;u++){const E=h[u];if(E.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),d++}else if(E.isSpotLight){const M=n.spot[m];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(g),M.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(g),m++}else if(E.isRectAreaLight){const M=n.rectArea[_];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(E.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){const M=n.hemi[x];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Td(i){const t=new Av(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function o(c){n.push(c)}function a(){t.setup(e)}function l(c){t.setupView(e,c)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Rv(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Td(i),t.set(s,[a])):r>=o.length?(a=new Td(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Cv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pv=`uniform sampler2D shadow_pass;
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
}`;function Lv(i,t,e){let n=new zc;const s=new kt,r=new kt,o=new Be,a=new Z0({depthPacking:cp}),l=new $0,h={},c=e.maxTextureSize,d={[Qi]:Pn,[Pn]:Qi,[Rn]:Rn},f=new ts({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:Cv,fragmentShader:Pv}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new $e;_.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ut(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wd;let u=this.type;this.render=function(L,P,N){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;const A=i.getRenderTarget(),b=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),K=i.state;K.setBlending(Ji),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const Z=u!==Ti&&this.type===Ti,rt=u===Ti&&this.type!==Ti;for(let at=0,it=L.length;at<it;at++){const ft=L[at],j=ft.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ft,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);const Rt=j.getFrameExtents();if(s.multiply(Rt),r.copy(j.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/Rt.x),s.x=r.x*Rt.x,j.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/Rt.y),s.y=r.y*Rt.y,j.mapSize.y=r.y)),j.map===null||Z===!0||rt===!0){const Mt=this.type!==Ti?{minFilter:Ln,magFilter:Ln}:{};j.map!==null&&j.map.dispose(),j.map=new Ts(s.x,s.y,Mt),j.map.texture.name=ft.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();const bt=j.getViewportCount();for(let Mt=0;Mt<bt;Mt++){const ot=j.getViewport(Mt);o.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),K.viewport(o),j.updateMatrices(ft,Mt),n=j.getFrustum(),M(P,N,j.camera,ft,this.type)}j.isPointLightShadow!==!0&&this.type===Ti&&v(j,N),j.needsUpdate=!1}u=this.type,g.needsUpdate=!1,i.setRenderTarget(A,b,D)};function v(L,P){const N=t.update(x);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,m.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Ts(s.x,s.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(P,null,N,f,x,null),m.uniforms.shadow_pass.value=L.mapPass.texture,m.uniforms.resolution.value=L.mapSize,m.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(P,null,N,m,x,null)}function E(L,P,N,A){let b=null;const D=N.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(D!==void 0)b=D;else if(b=N.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const K=b.uuid,Z=P.uuid;let rt=h[K];rt===void 0&&(rt={},h[K]=rt);let at=rt[Z];at===void 0&&(at=b.clone(),rt[Z]=at,P.addEventListener("dispose",U)),b=at}if(b.visible=P.visible,b.wireframe=P.wireframe,A===Ti?b.side=P.shadowSide!==null?P.shadowSide:P.side:b.side=P.shadowSide!==null?P.shadowSide:d[P.side],b.alphaMap=P.alphaMap,b.alphaTest=P.alphaTest,b.map=P.map,b.clipShadows=P.clipShadows,b.clippingPlanes=P.clippingPlanes,b.clipIntersection=P.clipIntersection,b.displacementMap=P.displacementMap,b.displacementScale=P.displacementScale,b.displacementBias=P.displacementBias,b.wireframeLinewidth=P.wireframeLinewidth,b.linewidth=P.linewidth,N.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const K=i.properties.get(b);K.light=N}return b}function M(L,P,N,A,b){if(L.visible===!1)return;if(L.layers.test(P.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&b===Ti)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,L.matrixWorld);const Z=t.update(L),rt=L.material;if(Array.isArray(rt)){const at=Z.groups;for(let it=0,ft=at.length;it<ft;it++){const j=at[it],Rt=rt[j.materialIndex];if(Rt&&Rt.visible){const bt=E(L,Rt,A,b);L.onBeforeShadow(i,L,P,N,Z,bt,j),i.renderBufferDirect(N,null,Z,bt,L,j),L.onAfterShadow(i,L,P,N,Z,bt,j)}}}else if(rt.visible){const at=E(L,rt,A,b);L.onBeforeShadow(i,L,P,N,Z,at,null),i.renderBufferDirect(N,null,Z,at,L,null),L.onAfterShadow(i,L,P,N,Z,at,null)}}const K=L.children;for(let Z=0,rt=K.length;Z<rt;Z++)M(K[Z],P,N,A,b)}function U(L){L.target.removeEventListener("dispose",U);for(const N in h){const A=h[N],b=L.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}const Iv={[Dl]:Ul,[Nl]:Bl,[Fl]:zl,[cr]:Ol,[Ul]:Dl,[Bl]:Nl,[zl]:Fl,[Ol]:cr};function Dv(i,t){function e(){let z=!1;const Lt=new Be;let tt=null;const ct=new Be(0,0,0,0);return{setMask:function(zt){tt!==zt&&!z&&(i.colorMask(zt,zt,zt,zt),tt=zt)},setLocked:function(zt){z=zt},setClear:function(zt,Dt,he,We,Ze){Ze===!0&&(zt*=We,Dt*=We,he*=We),Lt.set(zt,Dt,he,We),ct.equals(Lt)===!1&&(i.clearColor(zt,Dt,he,We),ct.copy(Lt))},reset:function(){z=!1,tt=null,ct.set(-1,0,0,0)}}}function n(){let z=!1,Lt=!1,tt=null,ct=null,zt=null;return{setReversed:function(Dt){if(Lt!==Dt){const he=t.get("EXT_clip_control");Dt?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT),Lt=Dt;const We=zt;zt=null,this.setClear(We)}},getReversed:function(){return Lt},setTest:function(Dt){Dt?Pt(i.DEPTH_TEST):Qt(i.DEPTH_TEST)},setMask:function(Dt){tt!==Dt&&!z&&(i.depthMask(Dt),tt=Dt)},setFunc:function(Dt){if(Lt&&(Dt=Iv[Dt]),ct!==Dt){switch(Dt){case Dl:i.depthFunc(i.NEVER);break;case Ul:i.depthFunc(i.ALWAYS);break;case Nl:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case Fl:i.depthFunc(i.EQUAL);break;case Ol:i.depthFunc(i.GEQUAL);break;case Bl:i.depthFunc(i.GREATER);break;case zl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Dt}},setLocked:function(Dt){z=Dt},setClear:function(Dt){zt!==Dt&&(Lt&&(Dt=1-Dt),i.clearDepth(Dt),zt=Dt)},reset:function(){z=!1,tt=null,ct=null,zt=null,Lt=!1}}}function s(){let z=!1,Lt=null,tt=null,ct=null,zt=null,Dt=null,he=null,We=null,Ze=null;return{setTest:function(we){z||(we?Pt(i.STENCIL_TEST):Qt(i.STENCIL_TEST))},setMask:function(we){Lt!==we&&!z&&(i.stencilMask(we),Lt=we)},setFunc:function(we,un,Nn){(tt!==we||ct!==un||zt!==Nn)&&(i.stencilFunc(we,un,Nn),tt=we,ct=un,zt=Nn)},setOp:function(we,un,Nn){(Dt!==we||he!==un||We!==Nn)&&(i.stencilOp(we,un,Nn),Dt=we,he=un,We=Nn)},setLocked:function(we){z=we},setClear:function(we){Ze!==we&&(i.clearStencil(we),Ze=we)},reset:function(){z=!1,Lt=null,tt=null,ct=null,zt=null,Dt=null,he=null,We=null,Ze=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,h=new WeakMap;let c={},d={},f=new WeakMap,m=[],_=null,x=!1,g=null,u=null,v=null,E=null,M=null,U=null,L=null,P=new Kt(0,0,0),N=0,A=!1,b=null,D=null,K=null,Z=null,rt=null;const at=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let it=!1,ft=0;const j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ft=parseFloat(/^WebGL (\d)/.exec(j)[1]),it=ft>=1):j.indexOf("OpenGL ES")!==-1&&(ft=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),it=ft>=2);let Rt=null,bt={};const Mt=i.getParameter(i.SCISSOR_BOX),ot=i.getParameter(i.VIEWPORT),Wt=new Be().fromArray(Mt),k=new Be().fromArray(ot);function _t(z,Lt,tt,ct){const zt=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(z,Dt),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let he=0;he<tt;he++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(Lt,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(Lt+he,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return Dt}const Bt={};Bt[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),Bt[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Bt[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Pt(i.DEPTH_TEST),o.setFunc(cr),vt(!1),te(fh),Pt(i.CULL_FACE),R(Ji);function Pt(z){c[z]!==!0&&(i.enable(z),c[z]=!0)}function Qt(z){c[z]!==!1&&(i.disable(z),c[z]=!1)}function et(z,Lt){return d[z]!==Lt?(i.bindFramebuffer(z,Lt),d[z]=Lt,z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Lt),z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Lt),!0):!1}function p(z,Lt){let tt=m,ct=!1;if(z){tt=f.get(Lt),tt===void 0&&(tt=[],f.set(Lt,tt));const zt=z.textures;if(tt.length!==zt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,he=zt.length;Dt<he;Dt++)tt[Dt]=i.COLOR_ATTACHMENT0+Dt;tt.length=zt.length,ct=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,ct=!0);ct&&i.drawBuffers(tt)}function O(z){return _!==z?(i.useProgram(z),_=z,!0):!1}const F={[gs]:i.FUNC_ADD,[Ff]:i.FUNC_SUBTRACT,[Of]:i.FUNC_REVERSE_SUBTRACT};F[Bf]=i.MIN,F[zf]=i.MAX;const J={[kf]:i.ZERO,[Gf]:i.ONE,[Hf]:i.SRC_COLOR,[Ll]:i.SRC_ALPHA,[Zf]:i.SRC_ALPHA_SATURATE,[Yf]:i.DST_COLOR,[Wf]:i.DST_ALPHA,[Vf]:i.ONE_MINUS_SRC_COLOR,[Il]:i.ONE_MINUS_SRC_ALPHA,[qf]:i.ONE_MINUS_DST_COLOR,[Xf]:i.ONE_MINUS_DST_ALPHA,[$f]:i.CONSTANT_COLOR,[Kf]:i.ONE_MINUS_CONSTANT_COLOR,[Jf]:i.CONSTANT_ALPHA,[jf]:i.ONE_MINUS_CONSTANT_ALPHA};function R(z,Lt,tt,ct,zt,Dt,he,We,Ze,we){if(z===Ji){x===!0&&(Qt(i.BLEND),x=!1);return}if(x===!1&&(Pt(i.BLEND),x=!0),z!==Nf){if(z!==g||we!==A){if((u!==gs||M!==gs)&&(i.blendEquation(i.FUNC_ADD),u=gs,M=gs),we)switch(z){case sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sa:i.blendFunc(i.ONE,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sa:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ph:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}v=null,E=null,U=null,L=null,P.set(0,0,0),N=0,g=z,A=we}return}zt=zt||Lt,Dt=Dt||tt,he=he||ct,(Lt!==u||zt!==M)&&(i.blendEquationSeparate(F[Lt],F[zt]),u=Lt,M=zt),(tt!==v||ct!==E||Dt!==U||he!==L)&&(i.blendFuncSeparate(J[tt],J[ct],J[Dt],J[he]),v=tt,E=ct,U=Dt,L=he),(We.equals(P)===!1||Ze!==N)&&(i.blendColor(We.r,We.g,We.b,Ze),P.copy(We),N=Ze),g=z,A=!1}function Et(z,Lt){z.side===Rn?Qt(i.CULL_FACE):Pt(i.CULL_FACE);let tt=z.side===Pn;Lt&&(tt=!tt),vt(tt),z.blending===sr&&z.transparent===!1?R(Ji):R(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);const ct=z.stencilWrite;a.setTest(ct),ct&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Jt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Pt(i.SAMPLE_ALPHA_TO_COVERAGE):Qt(i.SAMPLE_ALPHA_TO_COVERAGE)}function vt(z){b!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),b=z)}function te(z){z!==Df?(Pt(i.CULL_FACE),z!==D&&(z===fh?i.cullFace(i.BACK):z===Uf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Qt(i.CULL_FACE),D=z}function Ct(z){z!==K&&(it&&i.lineWidth(z),K=z)}function Jt(z,Lt,tt){z?(Pt(i.POLYGON_OFFSET_FILL),(Z!==Lt||rt!==tt)&&(i.polygonOffset(Lt,tt),Z=Lt,rt=tt)):Qt(i.POLYGON_OFFSET_FILL)}function Yt(z){z?Pt(i.SCISSOR_TEST):Qt(i.SCISSOR_TEST)}function C(z){z===void 0&&(z=i.TEXTURE0+at-1),Rt!==z&&(i.activeTexture(z),Rt=z)}function y(z,Lt,tt){tt===void 0&&(Rt===null?tt=i.TEXTURE0+at-1:tt=Rt);let ct=bt[tt];ct===void 0&&(ct={type:void 0,texture:void 0},bt[tt]=ct),(ct.type!==z||ct.texture!==Lt)&&(Rt!==tt&&(i.activeTexture(tt),Rt=tt),i.bindTexture(z,Lt||Bt[z]),ct.type=z,ct.texture=Lt)}function Y(){const z=bt[Rt];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function lt(){try{i.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function mt(){try{i.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{i.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function jt(){try{i.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Tt(){try{i.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{i.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function yt(){try{i.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ft(){try{i.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ie(){try{i.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function se(z){Wt.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),Wt.copy(z))}function Vt(z){k.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),k.copy(z))}function _e(z,Lt){let tt=h.get(Lt);tt===void 0&&(tt=new WeakMap,h.set(Lt,tt));let ct=tt.get(z);ct===void 0&&(ct=i.getUniformBlockIndex(Lt,z.name),tt.set(z,ct))}function oe(z,Lt){const ct=h.get(Lt).get(z);l.get(Lt)!==ct&&(i.uniformBlockBinding(Lt,ct,z.__bindingPointIndex),l.set(Lt,ct))}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},Rt=null,bt={},d={},f=new WeakMap,m=[],_=null,x=!1,g=null,u=null,v=null,E=null,M=null,U=null,L=null,P=new Kt(0,0,0),N=0,A=!1,b=null,D=null,K=null,Z=null,rt=null,Wt.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Pt,disable:Qt,bindFramebuffer:et,drawBuffers:p,useProgram:O,setBlending:R,setMaterial:Et,setFlipSided:vt,setCullFace:te,setLineWidth:Ct,setPolygonOffset:Jt,setScissorTest:Yt,activeTexture:C,bindTexture:y,unbindTexture:Y,compressedTexImage2D:lt,compressedTexImage3D:mt,texImage2D:Ft,texImage3D:ie,updateUBOMapping:_e,uniformBlockBinding:oe,texStorage2D:le,texStorage3D:yt,texSubImage2D:st,texSubImage3D:jt,compressedTexSubImage2D:Tt,compressedTexSubImage3D:At,scissor:se,viewport:Vt,reset:ve}}function Uv(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new kt,c=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,y){return m?new OffscreenCanvas(C,y):Yr("canvas")}function x(C,y,Y){let lt=1;const mt=Yt(C);if((mt.width>Y||mt.height>Y)&&(lt=Y/Math.max(mt.width,mt.height)),lt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const st=Math.floor(lt*mt.width),jt=Math.floor(lt*mt.height);d===void 0&&(d=_(st,jt));const Tt=y?_(st,jt):d;return Tt.width=st,Tt.height=jt,Tt.getContext("2d").drawImage(C,0,0,st,jt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+st+"x"+jt+")."),Tt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),C;return C}function g(C){return C.generateMipmaps}function u(C){i.generateMipmap(C)}function v(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,y,Y,lt,mt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let st=y;if(y===i.RED&&(Y===i.FLOAT&&(st=i.R32F),Y===i.HALF_FLOAT&&(st=i.R16F),Y===i.UNSIGNED_BYTE&&(st=i.R8)),y===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.R8UI),Y===i.UNSIGNED_SHORT&&(st=i.R16UI),Y===i.UNSIGNED_INT&&(st=i.R32UI),Y===i.BYTE&&(st=i.R8I),Y===i.SHORT&&(st=i.R16I),Y===i.INT&&(st=i.R32I)),y===i.RG&&(Y===i.FLOAT&&(st=i.RG32F),Y===i.HALF_FLOAT&&(st=i.RG16F),Y===i.UNSIGNED_BYTE&&(st=i.RG8)),y===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RG8UI),Y===i.UNSIGNED_SHORT&&(st=i.RG16UI),Y===i.UNSIGNED_INT&&(st=i.RG32UI),Y===i.BYTE&&(st=i.RG8I),Y===i.SHORT&&(st=i.RG16I),Y===i.INT&&(st=i.RG32I)),y===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(st=i.RGB16UI),Y===i.UNSIGNED_INT&&(st=i.RGB32UI),Y===i.BYTE&&(st=i.RGB8I),Y===i.SHORT&&(st=i.RGB16I),Y===i.INT&&(st=i.RGB32I)),y===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),Y===i.UNSIGNED_INT&&(st=i.RGBA32UI),Y===i.BYTE&&(st=i.RGBA8I),Y===i.SHORT&&(st=i.RGBA16I),Y===i.INT&&(st=i.RGBA32I)),y===i.RGB&&Y===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),y===i.RGBA){const jt=mt?ra:Le.getTransfer(lt);Y===i.FLOAT&&(st=i.RGBA32F),Y===i.HALF_FLOAT&&(st=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(st=jt===Fe?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function M(C,y){let Y;return C?y===null||y===ws||y===Hr?Y=i.DEPTH24_STENCIL8:y===Ci?Y=i.DEPTH32F_STENCIL8:y===Gr&&(Y=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ws||y===Hr?Y=i.DEPTH_COMPONENT24:y===Ci?Y=i.DEPTH_COMPONENT32F:y===Gr&&(Y=i.DEPTH_COMPONENT16),Y}function U(C,y){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ln&&C.minFilter!==vn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function L(C){const y=C.target;y.removeEventListener("dispose",L),N(y),y.isVideoTexture&&c.delete(y)}function P(C){const y=C.target;y.removeEventListener("dispose",P),b(y)}function N(C){const y=n.get(C);if(y.__webglInit===void 0)return;const Y=C.source,lt=f.get(Y);if(lt){const mt=lt[y.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&A(C),Object.keys(lt).length===0&&f.delete(Y)}n.remove(C)}function A(C){const y=n.get(C);i.deleteTexture(y.__webglTexture);const Y=C.source,lt=f.get(Y);delete lt[y.__cacheKey],o.memory.textures--}function b(C){const y=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(y.__webglFramebuffer[lt]))for(let mt=0;mt<y.__webglFramebuffer[lt].length;mt++)i.deleteFramebuffer(y.__webglFramebuffer[lt][mt]);else i.deleteFramebuffer(y.__webglFramebuffer[lt]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[lt])}else{if(Array.isArray(y.__webglFramebuffer))for(let lt=0;lt<y.__webglFramebuffer.length;lt++)i.deleteFramebuffer(y.__webglFramebuffer[lt]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let lt=0;lt<y.__webglColorRenderbuffer.length;lt++)y.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[lt]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const Y=C.textures;for(let lt=0,mt=Y.length;lt<mt;lt++){const st=n.get(Y[lt]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),o.memory.textures--),n.remove(Y[lt])}n.remove(C)}let D=0;function K(){D=0}function Z(){const C=D;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),D+=1,C}function rt(C){const y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function at(C,y){const Y=n.get(C);if(C.isVideoTexture&&Ct(C),C.isRenderTargetTexture===!1&&C.version>0&&Y.__version!==C.version){const lt=C.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k(Y,C,y);return}}e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+y)}function it(C,y){const Y=n.get(C);if(C.version>0&&Y.__version!==C.version){k(Y,C,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+y)}function ft(C,y){const Y=n.get(C);if(C.version>0&&Y.__version!==C.version){k(Y,C,y);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+y)}function j(C,y){const Y=n.get(C);if(C.version>0&&Y.__version!==C.version){_t(Y,C,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+y)}const Rt={[Ui]:i.REPEAT,[Cn]:i.CLAMP_TO_EDGE,[Hl]:i.MIRRORED_REPEAT},bt={[Ln]:i.NEAREST,[ap]:i.NEAREST_MIPMAP_NEAREST,[lo]:i.NEAREST_MIPMAP_LINEAR,[vn]:i.LINEAR,[La]:i.LINEAR_MIPMAP_NEAREST,[Ms]:i.LINEAR_MIPMAP_LINEAR},Mt={[dp]:i.NEVER,[_p]:i.ALWAYS,[up]:i.LESS,[ru]:i.LEQUAL,[fp]:i.EQUAL,[gp]:i.GEQUAL,[pp]:i.GREATER,[mp]:i.NOTEQUAL};function ot(C,y){if(y.type===Ci&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===vn||y.magFilter===La||y.magFilter===lo||y.magFilter===Ms||y.minFilter===vn||y.minFilter===La||y.minFilter===lo||y.minFilter===Ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Rt[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Rt[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Rt[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,bt[y.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,bt[y.minFilter]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Mt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ln||y.minFilter!==lo&&y.minFilter!==Ms||y.type===Ci&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Wt(C,y){let Y=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",L));const lt=y.source;let mt=f.get(lt);mt===void 0&&(mt={},f.set(lt,mt));const st=rt(y);if(st!==C.__cacheKey){mt[st]===void 0&&(mt[st]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),mt[st].usedTimes++;const jt=mt[C.__cacheKey];jt!==void 0&&(mt[C.__cacheKey].usedTimes--,jt.usedTimes===0&&A(y)),C.__cacheKey=st,C.__webglTexture=mt[st].texture}return Y}function k(C,y,Y){let lt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(lt=i.TEXTURE_3D);const mt=Wt(C,y),st=y.source;e.bindTexture(lt,C.__webglTexture,i.TEXTURE0+Y);const jt=n.get(st);if(st.version!==jt.__version||mt===!0){e.activeTexture(i.TEXTURE0+Y);const Tt=Le.getPrimaries(Le.workingColorSpace),At=y.colorSpace===$i?null:Le.getPrimaries(y.colorSpace),le=y.colorSpace===$i||Tt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let yt=x(y.image,!1,s.maxTextureSize);yt=Jt(y,yt);const Ft=r.convert(y.format,y.colorSpace),ie=r.convert(y.type);let se=E(y.internalFormat,Ft,ie,y.colorSpace,y.isVideoTexture);ot(lt,y);let Vt;const _e=y.mipmaps,oe=y.isVideoTexture!==!0,ve=jt.__version===void 0||mt===!0,z=st.dataReady,Lt=U(y,yt);if(y.isDepthTexture)se=M(y.format===Wr,y.type),ve&&(oe?e.texStorage2D(i.TEXTURE_2D,1,se,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,se,yt.width,yt.height,0,Ft,ie,null));else if(y.isDataTexture)if(_e.length>0){oe&&ve&&e.texStorage2D(i.TEXTURE_2D,Lt,se,_e[0].width,_e[0].height);for(let tt=0,ct=_e.length;tt<ct;tt++)Vt=_e[tt],oe?z&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Vt.width,Vt.height,Ft,ie,Vt.data):e.texImage2D(i.TEXTURE_2D,tt,se,Vt.width,Vt.height,0,Ft,ie,Vt.data);y.generateMipmaps=!1}else oe?(ve&&e.texStorage2D(i.TEXTURE_2D,Lt,se,yt.width,yt.height),z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt.width,yt.height,Ft,ie,yt.data)):e.texImage2D(i.TEXTURE_2D,0,se,yt.width,yt.height,0,Ft,ie,yt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){oe&&ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,se,_e[0].width,_e[0].height,yt.depth);for(let tt=0,ct=_e.length;tt<ct;tt++)if(Vt=_e[tt],y.format!==Zn)if(Ft!==null)if(oe){if(z)if(y.layerUpdates.size>0){const zt=nd(Vt.width,Vt.height,y.format,y.type);for(const Dt of y.layerUpdates){const he=Vt.data.subarray(Dt*zt/Vt.data.BYTES_PER_ELEMENT,(Dt+1)*zt/Vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,Dt,Vt.width,Vt.height,1,Ft,he)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,Vt.width,Vt.height,yt.depth,Ft,Vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,se,Vt.width,Vt.height,yt.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,Vt.width,Vt.height,yt.depth,Ft,ie,Vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,se,Vt.width,Vt.height,yt.depth,0,Ft,ie,Vt.data)}else{oe&&ve&&e.texStorage2D(i.TEXTURE_2D,Lt,se,_e[0].width,_e[0].height);for(let tt=0,ct=_e.length;tt<ct;tt++)Vt=_e[tt],y.format!==Zn?Ft!==null?oe?z&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,Vt.width,Vt.height,Ft,Vt.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,se,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?z&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Vt.width,Vt.height,Ft,ie,Vt.data):e.texImage2D(i.TEXTURE_2D,tt,se,Vt.width,Vt.height,0,Ft,ie,Vt.data)}else if(y.isDataArrayTexture)if(oe){if(ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,se,yt.width,yt.height,yt.depth),z)if(y.layerUpdates.size>0){const tt=nd(yt.width,yt.height,y.format,y.type);for(const ct of y.layerUpdates){const zt=yt.data.subarray(ct*tt/yt.data.BYTES_PER_ELEMENT,(ct+1)*tt/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,yt.width,yt.height,1,Ft,ie,zt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Ft,ie,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,se,yt.width,yt.height,yt.depth,0,Ft,ie,yt.data);else if(y.isData3DTexture)oe?(ve&&e.texStorage3D(i.TEXTURE_3D,Lt,se,yt.width,yt.height,yt.depth),z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Ft,ie,yt.data)):e.texImage3D(i.TEXTURE_3D,0,se,yt.width,yt.height,yt.depth,0,Ft,ie,yt.data);else if(y.isFramebufferTexture){if(ve)if(oe)e.texStorage2D(i.TEXTURE_2D,Lt,se,yt.width,yt.height);else{let tt=yt.width,ct=yt.height;for(let zt=0;zt<Lt;zt++)e.texImage2D(i.TEXTURE_2D,zt,se,tt,ct,0,Ft,ie,null),tt>>=1,ct>>=1}}else if(_e.length>0){if(oe&&ve){const tt=Yt(_e[0]);e.texStorage2D(i.TEXTURE_2D,Lt,se,tt.width,tt.height)}for(let tt=0,ct=_e.length;tt<ct;tt++)Vt=_e[tt],oe?z&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Ft,ie,Vt):e.texImage2D(i.TEXTURE_2D,tt,se,Ft,ie,Vt);y.generateMipmaps=!1}else if(oe){if(ve){const tt=Yt(yt);e.texStorage2D(i.TEXTURE_2D,Lt,se,tt.width,tt.height)}z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ft,ie,yt)}else e.texImage2D(i.TEXTURE_2D,0,se,Ft,ie,yt);g(y)&&u(lt),jt.__version=st.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function _t(C,y,Y){if(y.image.length!==6)return;const lt=Wt(C,y),mt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+Y);const st=n.get(mt);if(mt.version!==st.__version||lt===!0){e.activeTexture(i.TEXTURE0+Y);const jt=Le.getPrimaries(Le.workingColorSpace),Tt=y.colorSpace===$i?null:Le.getPrimaries(y.colorSpace),At=y.colorSpace===$i||jt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);const le=y.isCompressedTexture||y.image[0].isCompressedTexture,yt=y.image[0]&&y.image[0].isDataTexture,Ft=[];for(let ct=0;ct<6;ct++)!le&&!yt?Ft[ct]=x(y.image[ct],!0,s.maxCubemapSize):Ft[ct]=yt?y.image[ct].image:y.image[ct],Ft[ct]=Jt(y,Ft[ct]);const ie=Ft[0],se=r.convert(y.format,y.colorSpace),Vt=r.convert(y.type),_e=E(y.internalFormat,se,Vt,y.colorSpace),oe=y.isVideoTexture!==!0,ve=st.__version===void 0||lt===!0,z=mt.dataReady;let Lt=U(y,ie);ot(i.TEXTURE_CUBE_MAP,y);let tt;if(le){oe&&ve&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,_e,ie.width,ie.height);for(let ct=0;ct<6;ct++){tt=Ft[ct].mipmaps;for(let zt=0;zt<tt.length;zt++){const Dt=tt[zt];y.format!==Zn?se!==null?oe?z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,0,0,Dt.width,Dt.height,se,Dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,_e,Dt.width,Dt.height,0,Dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,0,0,Dt.width,Dt.height,se,Vt,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,_e,Dt.width,Dt.height,0,se,Vt,Dt.data)}}}else{if(tt=y.mipmaps,oe&&ve){tt.length>0&&Lt++;const ct=Yt(Ft[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,_e,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(yt){oe?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Ft[ct].width,Ft[ct].height,se,Vt,Ft[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,_e,Ft[ct].width,Ft[ct].height,0,se,Vt,Ft[ct].data);for(let zt=0;zt<tt.length;zt++){const he=tt[zt].image[ct].image;oe?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,0,0,he.width,he.height,se,Vt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,_e,he.width,he.height,0,se,Vt,he.data)}}else{oe?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,se,Vt,Ft[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,_e,se,Vt,Ft[ct]);for(let zt=0;zt<tt.length;zt++){const Dt=tt[zt];oe?z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,0,0,se,Vt,Dt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,_e,se,Vt,Dt.image[ct])}}}g(y)&&u(i.TEXTURE_CUBE_MAP),st.__version=mt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function Bt(C,y,Y,lt,mt,st){const jt=r.convert(Y.format,Y.colorSpace),Tt=r.convert(Y.type),At=E(Y.internalFormat,jt,Tt,Y.colorSpace),le=n.get(y),yt=n.get(Y);if(yt.__renderTarget=y,!le.__hasExternalTextures){const Ft=Math.max(1,y.width>>st),ie=Math.max(1,y.height>>st);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,st,At,Ft,ie,y.depth,0,jt,Tt,null):e.texImage2D(mt,st,At,Ft,ie,0,jt,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),te(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,mt,yt.__webglTexture,0,vt(y)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,mt,yt.__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(C,y,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){const lt=y.depthTexture,mt=lt&&lt.isDepthTexture?lt.type:null,st=M(y.stencilBuffer,mt),jt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=vt(y);te(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,st,y.width,y.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,st,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,st,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,jt,i.RENDERBUFFER,C)}else{const lt=y.textures;for(let mt=0;mt<lt.length;mt++){const st=lt[mt],jt=r.convert(st.format,st.colorSpace),Tt=r.convert(st.type),At=E(st.internalFormat,jt,Tt,st.colorSpace),le=vt(y);Y&&te(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,At,y.width,y.height):te(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,At,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,At,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qt(C,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const lt=n.get(y.depthTexture);lt.__renderTarget=y,(!lt.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),at(y.depthTexture,0);const mt=lt.__webglTexture,st=vt(y);if(y.depthTexture.format===Vr)te(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,mt,0);else if(y.depthTexture.format===Wr)te(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,mt,0);else throw new Error("Unknown depthTexture format")}function et(C){const y=n.get(C),Y=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){const lt=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),lt){const mt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,lt.removeEventListener("dispose",mt)};lt.addEventListener("dispose",mt),y.__depthDisposeCallback=mt}y.__boundDepthTexture=lt}if(C.depthTexture&&!y.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Qt(y.__webglFramebuffer,C)}else if(Y){y.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[lt]),y.__webglDepthbuffer[lt]===void 0)y.__webglDepthbuffer[lt]=i.createRenderbuffer(),Pt(y.__webglDepthbuffer[lt],C,!1);else{const mt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=y.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,st)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Pt(y.__webglDepthbuffer,C,!1);else{const lt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function p(C,y,Y){const lt=n.get(C);y!==void 0&&Bt(lt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&et(C)}function O(C){const y=C.texture,Y=n.get(C),lt=n.get(y);C.addEventListener("dispose",P);const mt=C.textures,st=C.isWebGLCubeRenderTarget===!0,jt=mt.length>1;if(jt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=y.version,o.memory.textures++),st){Y.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(y.mipmaps&&y.mipmaps.length>0){Y.__webglFramebuffer[Tt]=[];for(let At=0;At<y.mipmaps.length;At++)Y.__webglFramebuffer[Tt][At]=i.createFramebuffer()}else Y.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Tt=0;Tt<y.mipmaps.length;Tt++)Y.__webglFramebuffer[Tt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(jt)for(let Tt=0,At=mt.length;Tt<At;Tt++){const le=n.get(mt[Tt]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&te(C)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Tt=0;Tt<mt.length;Tt++){const At=mt[Tt];Y.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[Tt]);const le=r.convert(At.format,At.colorSpace),yt=r.convert(At.type),Ft=E(At.internalFormat,le,yt,At.colorSpace,C.isXRRenderTarget===!0),ie=vt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,Ft,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(Y.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),ot(i.TEXTURE_CUBE_MAP,y);for(let Tt=0;Tt<6;Tt++)if(y.mipmaps&&y.mipmaps.length>0)for(let At=0;At<y.mipmaps.length;At++)Bt(Y.__webglFramebuffer[Tt][At],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,At);else Bt(Y.__webglFramebuffer[Tt],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);g(y)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(jt){for(let Tt=0,At=mt.length;Tt<At;Tt++){const le=mt[Tt],yt=n.get(le);e.bindTexture(i.TEXTURE_2D,yt.__webglTexture),ot(i.TEXTURE_2D,le),Bt(Y.__webglFramebuffer,C,le,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,0),g(le)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Tt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,lt.__webglTexture),ot(Tt,y),y.mipmaps&&y.mipmaps.length>0)for(let At=0;At<y.mipmaps.length;At++)Bt(Y.__webglFramebuffer[At],C,y,i.COLOR_ATTACHMENT0,Tt,At);else Bt(Y.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,Tt,0);g(y)&&u(Tt),e.unbindTexture()}C.depthBuffer&&et(C)}function F(C){const y=C.textures;for(let Y=0,lt=y.length;Y<lt;Y++){const mt=y[Y];if(g(mt)){const st=v(C),jt=n.get(mt).__webglTexture;e.bindTexture(st,jt),u(st),e.unbindTexture()}}}const J=[],R=[];function Et(C){if(C.samples>0){if(te(C)===!1){const y=C.textures,Y=C.width,lt=C.height;let mt=i.COLOR_BUFFER_BIT;const st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,jt=n.get(C),Tt=y.length>1;if(Tt)for(let At=0;At<y.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,jt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let At=0;At<y.length;At++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,jt.__webglColorRenderbuffer[At]);const le=n.get(y[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,Y,lt,0,0,Y,lt,mt,i.NEAREST),l===!0&&(J.length=0,R.length=0,J.push(i.COLOR_ATTACHMENT0+At),C.depthBuffer&&C.resolveDepthBuffer===!1&&(J.push(st),R.push(st),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let At=0;At<y.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,jt.__webglColorRenderbuffer[At]);const le=n.get(y[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,jt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,le,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,jt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function vt(C){return Math.min(s.maxSamples,C.samples)}function te(C){const y=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ct(C){const y=o.render.frame;c.get(C)!==y&&(c.set(C,y),C.update())}function Jt(C,y){const Y=C.colorSpace,lt=C.format,mt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||Y!==ur&&Y!==$i&&(Le.getTransfer(Y)===Fe?(lt!==Zn||mt!==Ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),y}function Yt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=Z,this.resetTextureUnits=K,this.setTexture2D=at,this.setTexture2DArray=it,this.setTexture3D=ft,this.setTextureCube=j,this.rebindTextures=p,this.setupRenderTarget=O,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=te}function Nv(i,t){function e(n,s=$i){let r;const o=Le.getTransfer(s);if(n===Ni)return i.UNSIGNED_BYTE;if(n===Rc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$d)return i.BYTE;if(n===Kd)return i.SHORT;if(n===Gr)return i.UNSIGNED_SHORT;if(n===Ac)return i.INT;if(n===ws)return i.UNSIGNED_INT;if(n===Ci)return i.FLOAT;if(n===Jr)return i.HALF_FLOAT;if(n===jd)return i.ALPHA;if(n===Qd)return i.RGB;if(n===Zn)return i.RGBA;if(n===tu)return i.LUMINANCE;if(n===eu)return i.LUMINANCE_ALPHA;if(n===Vr)return i.DEPTH_COMPONENT;if(n===Wr)return i.DEPTH_STENCIL;if(n===nu)return i.RED;if(n===Pc)return i.RED_INTEGER;if(n===iu)return i.RG;if(n===Lc)return i.RG_INTEGER;if(n===Ic)return i.RGBA_INTEGER;if(n===$o||n===Ko||n===Jo||n===jo)if(o===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$o)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===jo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vl||n===Wl||n===Xl||n===Yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ql||n===Zl||n===$l)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ql||n===Zl)return o===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$l)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Kl||n===Jl||n===jl||n===Ql||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jl)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ql)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ec)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ic)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===oc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ac)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return o===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qo||n===hc||n===dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qo)return o===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===su||n===uc||n===fc||n===pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Fv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ov=`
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

}`;class Bv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new dn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ts({vertexShader:Fv,fragmentShader:Ov,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ut(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zv extends gr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,h=null,c=null,d=null,f=null,m=null,_=null;const x=new Bv,g=e.getContextAttributes();let u=null,v=null;const E=[],M=[],U=new kt;let L=null;const P=new kn;P.viewport=new Be;const N=new kn;N.viewport=new Be;const A=[P,N],b=new rm;let D=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let _t=E[k];return _t===void 0&&(_t=new Ja,E[k]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(k){let _t=E[k];return _t===void 0&&(_t=new Ja,E[k]=_t),_t.getGripSpace()},this.getHand=function(k){let _t=E[k];return _t===void 0&&(_t=new Ja,E[k]=_t),_t.getHandSpace()};function Z(k){const _t=M.indexOf(k.inputSource);if(_t===-1)return;const Bt=E[_t];Bt!==void 0&&(Bt.update(k.inputSource,k.frame,h||o),Bt.dispatchEvent({type:k.type,data:k.inputSource}))}function rt(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",rt),s.removeEventListener("inputsourceschange",at);for(let k=0;k<E.length;k++){const _t=M[k];_t!==null&&(M[k]=null,E[k].disconnect(_t))}D=null,K=null,x.reset(),t.setRenderTarget(u),m=null,f=null,d=null,s=null,v=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(k){h=k},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",rt),s.addEventListener("inputsourceschange",at),g.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(U),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Bt=null,Pt=null,Qt=null;g.depth&&(Qt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Bt=g.stencil?Wr:Vr,Pt=g.stencil?Hr:ws);const et={colorFormat:e.RGBA8,depthFormat:Qt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(et),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Ts(f.textureWidth,f.textureHeight,{format:Zn,type:Ni,depthTexture:new _u(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,Bt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Bt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Bt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),v=new Ts(m.framebufferWidth,m.framebufferHeight,{format:Zn,type:Ni,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function at(k){for(let _t=0;_t<k.removed.length;_t++){const Bt=k.removed[_t],Pt=M.indexOf(Bt);Pt>=0&&(M[Pt]=null,E[Pt].disconnect(Bt))}for(let _t=0;_t<k.added.length;_t++){const Bt=k.added[_t];let Pt=M.indexOf(Bt);if(Pt===-1){for(let et=0;et<E.length;et++)if(et>=M.length){M.push(Bt),Pt=et;break}else if(M[et]===null){M[et]=Bt,Pt=et;break}if(Pt===-1)break}const Qt=E[Pt];Qt&&Qt.connect(Bt)}}const it=new I,ft=new I;function j(k,_t,Bt){it.setFromMatrixPosition(_t.matrixWorld),ft.setFromMatrixPosition(Bt.matrixWorld);const Pt=it.distanceTo(ft),Qt=_t.projectionMatrix.elements,et=Bt.projectionMatrix.elements,p=Qt[14]/(Qt[10]-1),O=Qt[14]/(Qt[10]+1),F=(Qt[9]+1)/Qt[5],J=(Qt[9]-1)/Qt[5],R=(Qt[8]-1)/Qt[0],Et=(et[8]+1)/et[0],vt=p*R,te=p*Et,Ct=Pt/(-R+Et),Jt=Ct*-R;if(_t.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(Jt),k.translateZ(Ct),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),Qt[10]===-1)k.projectionMatrix.copy(_t.projectionMatrix),k.projectionMatrixInverse.copy(_t.projectionMatrixInverse);else{const Yt=p+Ct,C=O+Ct,y=vt-Jt,Y=te+(Pt-Jt),lt=F*O/C*Yt,mt=J*O/C*Yt;k.projectionMatrix.makePerspective(y,Y,lt,mt,Yt,C),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function Rt(k,_t){_t===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(_t.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let _t=k.near,Bt=k.far;x.texture!==null&&(x.depthNear>0&&(_t=x.depthNear),x.depthFar>0&&(Bt=x.depthFar)),b.near=N.near=P.near=_t,b.far=N.far=P.far=Bt,(D!==b.near||K!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),D=b.near,K=b.far),P.layers.mask=k.layers.mask|2,N.layers.mask=k.layers.mask|4,b.layers.mask=P.layers.mask|N.layers.mask;const Pt=k.parent,Qt=b.cameras;Rt(b,Pt);for(let et=0;et<Qt.length;et++)Rt(Qt[et],Pt);Qt.length===2?j(b,P,N):b.projectionMatrix.copy(P.projectionMatrix),bt(k,b,Pt)};function bt(k,_t,Bt){Bt===null?k.matrix.copy(_t.matrixWorld):(k.matrix.copy(Bt.matrixWorld),k.matrix.invert(),k.matrix.multiply(_t.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(_t.projectionMatrix),k.projectionMatrixInverse.copy(_t.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Xr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(k){l=k,f!==null&&(f.fixedFoveation=k),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=k)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let Mt=null;function ot(k,_t){if(c=_t.getViewerPose(h||o),_=_t,c!==null){const Bt=c.views;m!==null&&(t.setRenderTargetFramebuffer(v,m.framebuffer),t.setRenderTarget(v));let Pt=!1;Bt.length!==b.cameras.length&&(b.cameras.length=0,Pt=!0);for(let p=0;p<Bt.length;p++){const O=Bt[p];let F=null;if(m!==null)F=m.getViewport(O);else{const R=d.getViewSubImage(f,O);F=R.viewport,p===0&&(t.setRenderTargetTextures(v,R.colorTexture,R.depthStencilTexture),t.setRenderTarget(v))}let J=A[p];J===void 0&&(J=new kn,J.layers.enable(p),J.viewport=new Be,A[p]=J),J.matrix.fromArray(O.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(O.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(F.x,F.y,F.width,F.height),p===0&&(b.matrix.copy(J.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Pt===!0&&b.cameras.push(J)}const Qt=s.enabledFeatures;if(Qt&&Qt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&d){const p=d.getDepthInformation(Bt[0]);p&&p.isValid&&p.texture&&x.init(t,p,s.renderState)}}for(let Bt=0;Bt<E.length;Bt++){const Pt=M[Bt],Qt=E[Bt];Pt!==null&&Qt!==void 0&&Qt.update(Pt,_t,h||o)}Mt&&Mt(k,_t),_t.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_t}),_=null}const Wt=new Pu;Wt.setAnimationLoop(ot),this.setAnimationLoop=function(k){Mt=k},this.dispose=function(){}}}const us=new mi,kv=new ze;function Gv(i,t){function e(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function n(g,u){u.color.getRGB(g.fogColor.value,du(i)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,v,E,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(g,u):u.isMeshToonMaterial?(r(g,u),d(g,u)):u.isMeshPhongMaterial?(r(g,u),c(g,u)):u.isMeshStandardMaterial?(r(g,u),f(g,u),u.isMeshPhysicalMaterial&&m(g,u,M)):u.isMeshMatcapMaterial?(r(g,u),_(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),x(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(o(g,u),u.isLineDashedMaterial&&a(g,u)):u.isPointsMaterial?l(g,u,v,E):u.isSpriteMaterial?h(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,e(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Pn&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,e(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Pn&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,e(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,e(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);const v=t.get(u),E=v.envMap,M=v.envMapRotation;E&&(g.envMap.value=E,us.copy(M),us.x*=-1,us.y*=-1,us.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),g.envMapRotation.value.setFromMatrix4(kv.makeRotationFromEuler(us)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,g.aoMapTransform))}function o(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform))}function a(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,v,E){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*v,g.scale.value=E*.5,u.map&&(g.map.value=u.map,e(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function h(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function d(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function f(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function m(g,u,v){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Pn&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,u){u.matcap&&(g.matcap.value=u.matcap)}function x(g,u){const v=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Hv(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,E){const M=E.program;n.uniformBlockBinding(v,M)}function h(v,E){let M=s[v.id];M===void 0&&(_(v),M=c(v),s[v.id]=M,v.addEventListener("dispose",g));const U=E.program;n.updateUBOMapping(v,U);const L=t.render.frame;r[v.id]!==L&&(f(v),r[v.id]=L)}function c(v){const E=d();v.__bindingPointIndex=E;const M=i.createBuffer(),U=v.__size,L=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,U,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,M),M}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const E=s[v.id],M=v.uniforms,U=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let L=0,P=M.length;L<P;L++){const N=Array.isArray(M[L])?M[L]:[M[L]];for(let A=0,b=N.length;A<b;A++){const D=N[A];if(m(D,L,A,U)===!0){const K=D.__offset,Z=Array.isArray(D.value)?D.value:[D.value];let rt=0;for(let at=0;at<Z.length;at++){const it=Z[at],ft=x(it);typeof it=="number"||typeof it=="boolean"?(D.__data[0]=it,i.bufferSubData(i.UNIFORM_BUFFER,K+rt,D.__data)):it.isMatrix3?(D.__data[0]=it.elements[0],D.__data[1]=it.elements[1],D.__data[2]=it.elements[2],D.__data[3]=0,D.__data[4]=it.elements[3],D.__data[5]=it.elements[4],D.__data[6]=it.elements[5],D.__data[7]=0,D.__data[8]=it.elements[6],D.__data[9]=it.elements[7],D.__data[10]=it.elements[8],D.__data[11]=0):(it.toArray(D.__data,rt),rt+=ft.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,K,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(v,E,M,U){const L=v.value,P=E+"_"+M;if(U[P]===void 0)return typeof L=="number"||typeof L=="boolean"?U[P]=L:U[P]=L.clone(),!0;{const N=U[P];if(typeof L=="number"||typeof L=="boolean"){if(N!==L)return U[P]=L,!0}else if(N.equals(L)===!1)return N.copy(L),!0}return!1}function _(v){const E=v.uniforms;let M=0;const U=16;for(let P=0,N=E.length;P<N;P++){const A=Array.isArray(E[P])?E[P]:[E[P]];for(let b=0,D=A.length;b<D;b++){const K=A[b],Z=Array.isArray(K.value)?K.value:[K.value];for(let rt=0,at=Z.length;rt<at;rt++){const it=Z[rt],ft=x(it),j=M%U,Rt=j%ft.boundary,bt=j+Rt;M+=Rt,bt!==0&&U-bt<ft.storage&&(M+=U-bt),K.__data=new Float32Array(ft.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=M,M+=ft.storage}}}const L=M%U;return L>0&&(M+=U-L),v.__size=M,v.__cache={},this}function x(v){const E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=48,E.storage=48):v.isMatrix4?(E.boundary=64,E.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),E}function g(v){const E=v.target;E.removeEventListener("dispose",g);const M=o.indexOf(E.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function u(){for(const v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:h,dispose:u}}class Vv{constructor(t={}){const{canvas:e=Up(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const _=new Uint32Array(4),x=new Int32Array(4);let g=null,u=null;const v=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let U=!1;this._outputColorSpace=ke;let L=0,P=0,N=null,A=-1,b=null;const D=new Be,K=new Be;let Z=null;const rt=new Kt(0);let at=0,it=e.width,ft=e.height,j=1,Rt=null,bt=null;const Mt=new Be(0,0,it,ft),ot=new Be(0,0,it,ft);let Wt=!1;const k=new zc;let _t=!1,Bt=!1;const Pt=new ze,Qt=new ze,et=new I,p=new Be,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let F=!1;function J(){return N===null?j:1}let R=n;function Et(T,G){return e.getContext(T,G)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Tc}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),R===null){const G="webgl2";if(R=Et(G,T),R===null)throw Et(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let vt,te,Ct,Jt,Yt,C,y,Y,lt,mt,st,jt,Tt,At,le,yt,Ft,ie,se,Vt,_e,oe,ve,z;function Lt(){vt=new Q_(R),vt.init(),oe=new Nv(R,vt),te=new Y_(R,vt,t,oe),Ct=new Dv(R,vt),te.reverseDepthBuffer&&f&&Ct.buffers.depth.setReversed(!0),Jt=new n1(R),Yt=new Mv,C=new Uv(R,vt,Ct,Yt,te,oe,Jt),y=new Z_(M),Y=new j_(M),lt=new lm(R),ve=new W_(R,lt),mt=new t1(R,lt,Jt,ve),st=new s1(R,mt,lt,Jt),se=new i1(R,te,C),yt=new q_(Yt),jt=new xv(M,y,Y,vt,te,ve,yt),Tt=new Gv(M,Yt),At=new Sv,le=new Rv(vt),ie=new V_(M,y,Y,Ct,st,m,l),Ft=new Lv(M,st,te),z=new Hv(R,Jt,te,Ct),Vt=new X_(R,vt,Jt),_e=new e1(R,vt,Jt),Jt.programs=jt.programs,M.capabilities=te,M.extensions=vt,M.properties=Yt,M.renderLists=At,M.shadowMap=Ft,M.state=Ct,M.info=Jt}Lt();const tt=new zv(M,R);this.xr=tt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const T=vt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=vt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(T){T!==void 0&&(j=T,this.setSize(it,ft,!1))},this.getSize=function(T){return T.set(it,ft)},this.setSize=function(T,G,q=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}it=T,ft=G,e.width=Math.floor(T*j),e.height=Math.floor(G*j),q===!0&&(e.style.width=T+"px",e.style.height=G+"px"),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(it*j,ft*j).floor()},this.setDrawingBufferSize=function(T,G,q){it=T,ft=G,j=q,e.width=Math.floor(T*q),e.height=Math.floor(G*q),this.setViewport(0,0,T,G)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(Mt)},this.setViewport=function(T,G,q,$){T.isVector4?Mt.set(T.x,T.y,T.z,T.w):Mt.set(T,G,q,$),Ct.viewport(D.copy(Mt).multiplyScalar(j).round())},this.getScissor=function(T){return T.copy(ot)},this.setScissor=function(T,G,q,$){T.isVector4?ot.set(T.x,T.y,T.z,T.w):ot.set(T,G,q,$),Ct.scissor(K.copy(ot).multiplyScalar(j).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(T){Ct.setScissorTest(Wt=T)},this.setOpaqueSort=function(T){Rt=T},this.setTransparentSort=function(T){bt=T},this.getClearColor=function(T){return T.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor(...arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha(...arguments)},this.clear=function(T=!0,G=!0,q=!0){let $=0;if(T){let V=!1;if(N!==null){const gt=N.texture.format;V=gt===Ic||gt===Lc||gt===Pc}if(V){const gt=N.texture.type,It=gt===Ni||gt===ws||gt===Gr||gt===Hr||gt===Rc||gt===Cc,Xt=ie.getClearColor(),qt=ie.getClearAlpha(),ce=Xt.r,ae=Xt.g,ee=Xt.b;It?(_[0]=ce,_[1]=ae,_[2]=ee,_[3]=qt,R.clearBufferuiv(R.COLOR,0,_)):(x[0]=ce,x[1]=ae,x[2]=ee,x[3]=qt,R.clearBufferiv(R.COLOR,0,x))}else $|=R.COLOR_BUFFER_BIT}G&&($|=R.DEPTH_BUFFER_BIT),q&&($|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),ie.dispose(),At.dispose(),le.dispose(),Yt.dispose(),y.dispose(),Y.dispose(),st.dispose(),ve.dispose(),z.dispose(),jt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",Rs),tt.removeEventListener("sessionend",Cs),pt.stop()};function ct(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const T=Jt.autoReset,G=Ft.enabled,q=Ft.autoUpdate,$=Ft.needsUpdate,V=Ft.type;Lt(),Jt.autoReset=T,Ft.enabled=G,Ft.autoUpdate=q,Ft.needsUpdate=$,Ft.type=V}function Dt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function he(T){const G=T.target;G.removeEventListener("dispose",he),We(G)}function We(T){Ze(T),Yt.remove(T)}function Ze(T){const G=Yt.get(T).programs;G!==void 0&&(G.forEach(function(q){jt.releaseProgram(q)}),T.isShaderMaterial&&jt.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,q,$,V,gt){G===null&&(G=O);const It=V.isMesh&&V.matrixWorld.determinant()<0,Xt=rs(T,G,q,$,V);Ct.setMaterial($,It);let qt=q.index,ce=1;if($.wireframe===!0){if(qt=mt.getWireframeAttribute(q),qt===void 0)return;ce=2}const ae=q.drawRange,ee=q.attributes.position;let xe=ae.start*ce,Te=(ae.start+ae.count)*ce;gt!==null&&(xe=Math.max(xe,gt.start*ce),Te=Math.min(Te,(gt.start+gt.count)*ce)),qt!==null?(xe=Math.max(xe,0),Te=Math.min(Te,qt.count)):ee!=null&&(xe=Math.max(xe,0),Te=Math.min(Te,ee.count));const Xe=Te-xe;if(Xe<0||Xe===1/0)return;ve.setup(V,$,Xt,q,qt);let Ge,be=Vt;if(qt!==null&&(Ge=lt.get(qt),be=_e,be.setIndex(Ge)),V.isMesh)$.wireframe===!0?(Ct.setLineWidth($.wireframeLinewidth*J()),be.setMode(R.LINES)):be.setMode(R.TRIANGLES);else if(V.isLine){let ne=$.linewidth;ne===void 0&&(ne=1),Ct.setLineWidth(ne*J()),V.isLineSegments?be.setMode(R.LINES):V.isLineLoop?be.setMode(R.LINE_LOOP):be.setMode(R.LINE_STRIP)}else V.isPoints?be.setMode(R.POINTS):V.isSprite&&be.setMode(R.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ta("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),be.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(vt.get("WEBGL_multi_draw"))be.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const ne=V._multiDrawStarts,Ke=V._multiDrawCounts,Ee=V._multiDrawCount,Dn=qt?lt.get(qt).bytesPerElement:1,zi=Yt.get($).currentProgram.getUniforms();for(let Mn=0;Mn<Ee;Mn++)zi.setValue(R,"_gl_DrawID",Mn),be.render(ne[Mn]/Dn,Ke[Mn])}else if(V.isInstancedMesh)be.renderInstances(xe,Xe,V.count);else if(q.isInstancedBufferGeometry){const ne=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Ke=Math.min(q.instanceCount,ne);be.renderInstances(xe,Xe,Ke)}else be.render(xe,Xe)};function we(T,G,q){T.transparent===!0&&T.side===Rn&&T.forceSinglePass===!1?(T.side=Pn,T.needsUpdate=!0,vi(T,G,q),T.side=Qi,T.needsUpdate=!0,vi(T,G,q),T.side=Rn):vi(T,G,q)}this.compile=function(T,G,q=null){q===null&&(q=T),u=le.get(q),u.init(G),E.push(u),q.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),T!==q&&T.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),u.setupLights();const $=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const gt=V.material;if(gt)if(Array.isArray(gt))for(let It=0;It<gt.length;It++){const Xt=gt[It];we(Xt,q,V),$.add(Xt)}else we(gt,q,V),$.add(gt)}),u=E.pop(),$},this.compileAsync=function(T,G,q=null){const $=this.compile(T,G,q);return new Promise(V=>{function gt(){if($.forEach(function(It){Yt.get(It).currentProgram.isReady()&&$.delete(It)}),$.size===0){V(T);return}setTimeout(gt,10)}vt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let un=null;function Nn(T){un&&un(T)}function Rs(){pt.stop()}function Cs(){pt.start()}const pt=new Pu;pt.setAnimationLoop(Nn),typeof self<"u"&&pt.setContext(self),this.setAnimationLoop=function(T){un=T,tt.setAnimationLoop(T),T===null?pt.stop():pt.start()},tt.addEventListener("sessionstart",Rs),tt.addEventListener("sessionend",Cs),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(G),G=tt.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,G,N),u=le.get(T,E.length),u.init(G),E.push(u),Qt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),k.setFromProjectionMatrix(Qt),Bt=this.localClippingEnabled,_t=yt.init(this.clippingPlanes,Bt),g=At.get(T,v.length),g.init(),v.push(g),tt.enabled===!0&&tt.isPresenting===!0){const gt=M.xr.getDepthSensingMesh();gt!==null&&es(gt,G,-1/0,M.sortObjects)}es(T,G,0,M.sortObjects),g.finish(),M.sortObjects===!0&&g.sort(Rt,bt),F=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,F&&ie.addToRenderList(g,T),this.info.render.frame++,_t===!0&&yt.beginShadows();const q=u.state.shadowsArray;Ft.render(q,T,G),_t===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,V=g.transmissive;if(u.setupLights(),G.isArrayCamera){const gt=G.cameras;if(V.length>0)for(let It=0,Xt=gt.length;It<Xt;It++){const qt=gt[It];fn($,V,T,qt)}F&&ie.render(T);for(let It=0,Xt=gt.length;It<Xt;It++){const qt=gt[It];_i(g,T,qt,qt.viewport)}}else V.length>0&&fn($,V,T,G),F&&ie.render(T),_i(g,T,G);N!==null&&P===0&&(C.updateMultisampleRenderTarget(N),C.updateRenderTargetMipmap(N)),T.isScene===!0&&T.onAfterRender(M,T,G),ve.resetDefaultState(),A=-1,b=null,E.pop(),E.length>0?(u=E[E.length-1],_t===!0&&yt.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function es(T,G,q,$){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)u.pushLight(T),T.castShadow&&u.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||k.intersectsSprite(T)){$&&p.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Qt);const It=st.update(T),Xt=T.material;Xt.visible&&g.push(T,It,Xt,q,p.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||k.intersectsObject(T))){const It=st.update(T),Xt=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),p.copy(T.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),p.copy(It.boundingSphere.center)),p.applyMatrix4(T.matrixWorld).applyMatrix4(Qt)),Array.isArray(Xt)){const qt=It.groups;for(let ce=0,ae=qt.length;ce<ae;ce++){const ee=qt[ce],xe=Xt[ee.materialIndex];xe&&xe.visible&&g.push(T,It,xe,q,p.z,ee)}}else Xt.visible&&g.push(T,It,Xt,q,p.z,null)}}const gt=T.children;for(let It=0,Xt=gt.length;It<Xt;It++)es(gt[It],G,q,$)}function _i(T,G,q,$){const V=T.opaque,gt=T.transmissive,It=T.transparent;u.setupLightsView(q),_t===!0&&yt.setGlobalState(M.clippingPlanes,q),$&&Ct.viewport(D.copy($)),V.length>0&&In(V,G,q),gt.length>0&&In(gt,G,q),It.length>0&&In(It,G,q),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function fn(T,G,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[$.id]===void 0&&(u.state.transmissionRenderTarget[$.id]=new Ts(1,1,{generateMipmaps:!0,type:vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float")?Jr:Ni,minFilter:Ms,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Le.workingColorSpace}));const gt=u.state.transmissionRenderTarget[$.id],It=$.viewport||D;gt.setSize(It.z*M.transmissionResolutionScale,It.w*M.transmissionResolutionScale);const Xt=M.getRenderTarget();M.setRenderTarget(gt),M.getClearColor(rt),at=M.getClearAlpha(),at<1&&M.setClearColor(16777215,.5),M.clear(),F&&ie.render(q);const qt=M.toneMapping;M.toneMapping=ji;const ce=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),u.setupLightsView($),_t===!0&&yt.setGlobalState(M.clippingPlanes,$),In(T,q,$),C.updateMultisampleRenderTarget(gt),C.updateRenderTargetMipmap(gt),vt.has("WEBGL_multisampled_render_to_texture")===!1){let ae=!1;for(let ee=0,xe=G.length;ee<xe;ee++){const Te=G[ee],Xe=Te.object,Ge=Te.geometry,be=Te.material,ne=Te.group;if(be.side===Rn&&Xe.layers.test($.layers)){const Ke=be.side;be.side=Pn,be.needsUpdate=!0,ns(Xe,q,$,Ge,be,ne),be.side=Ke,be.needsUpdate=!0,ae=!0}}ae===!0&&(C.updateMultisampleRenderTarget(gt),C.updateRenderTargetMipmap(gt))}M.setRenderTarget(Xt),M.setClearColor(rt,at),ce!==void 0&&($.viewport=ce),M.toneMapping=qt}function In(T,G,q){const $=G.isScene===!0?G.overrideMaterial:null;for(let V=0,gt=T.length;V<gt;V++){const It=T[V],Xt=It.object,qt=It.geometry,ce=It.group;let ae=It.material;ae.allowOverride===!0&&$!==null&&(ae=$),Xt.layers.test(q.layers)&&ns(Xt,G,q,qt,ae,ce)}}function ns(T,G,q,$,V,gt){T.onBeforeRender(M,G,q,$,V,gt),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(M,G,q,$,T,gt),V.transparent===!0&&V.side===Rn&&V.forceSinglePass===!1?(V.side=Pn,V.needsUpdate=!0,M.renderBufferDirect(q,G,$,V,T,gt),V.side=Qi,V.needsUpdate=!0,M.renderBufferDirect(q,G,$,V,T,gt),V.side=Rn):M.renderBufferDirect(q,G,$,V,T,gt),T.onAfterRender(M,G,q,$,V,gt)}function vi(T,G,q){G.isScene!==!0&&(G=O);const $=Yt.get(T),V=u.state.lights,gt=u.state.shadowsArray,It=V.state.version,Xt=jt.getParameters(T,V.state,gt,G,q),qt=jt.getProgramCacheKey(Xt);let ce=$.programs;$.environment=T.isMeshStandardMaterial?G.environment:null,$.fog=G.fog,$.envMap=(T.isMeshStandardMaterial?Y:y).get(T.envMap||$.environment),$.envMapRotation=$.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,ce===void 0&&(T.addEventListener("dispose",he),ce=new Map,$.programs=ce);let ae=ce.get(qt);if(ae!==void 0){if($.currentProgram===ae&&$.lightsStateVersion===It)return ss(T,Xt),ae}else Xt.uniforms=jt.getUniforms(T),T.onBeforeCompile(Xt,M),ae=jt.acquireProgram(Xt,qt),ce.set(qt,ae),$.uniforms=Xt.uniforms;const ee=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ee.clippingPlanes=yt.uniform),ss(T,Xt),$.needsLights=pn(T),$.lightsStateVersion=It,$.needsLights&&(ee.ambientLightColor.value=V.state.ambient,ee.lightProbe.value=V.state.probe,ee.directionalLights.value=V.state.directional,ee.directionalLightShadows.value=V.state.directionalShadow,ee.spotLights.value=V.state.spot,ee.spotLightShadows.value=V.state.spotShadow,ee.rectAreaLights.value=V.state.rectArea,ee.ltc_1.value=V.state.rectAreaLTC1,ee.ltc_2.value=V.state.rectAreaLTC2,ee.pointLights.value=V.state.point,ee.pointLightShadows.value=V.state.pointShadow,ee.hemisphereLights.value=V.state.hemi,ee.directionalShadowMap.value=V.state.directionalShadowMap,ee.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ee.spotShadowMap.value=V.state.spotShadowMap,ee.spotLightMatrix.value=V.state.spotLightMatrix,ee.spotLightMap.value=V.state.spotLightMap,ee.pointShadowMap.value=V.state.pointShadowMap,ee.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=ae,$.uniformsList=null,ae}function is(T){if(T.uniformsList===null){const G=T.currentProgram.getUniforms();T.uniformsList=ea.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function ss(T,G){const q=Yt.get(T);q.outputColorSpace=G.outputColorSpace,q.batching=G.batching,q.batchingColor=G.batchingColor,q.instancing=G.instancing,q.instancingColor=G.instancingColor,q.instancingMorph=G.instancingMorph,q.skinning=G.skinning,q.morphTargets=G.morphTargets,q.morphNormals=G.morphNormals,q.morphColors=G.morphColors,q.morphTargetsCount=G.morphTargetsCount,q.numClippingPlanes=G.numClippingPlanes,q.numIntersection=G.numClipIntersection,q.vertexAlphas=G.vertexAlphas,q.vertexTangents=G.vertexTangents,q.toneMapping=G.toneMapping}function rs(T,G,q,$,V){G.isScene!==!0&&(G=O),C.resetTextureUnits();const gt=G.fog,It=$.isMeshStandardMaterial?G.environment:null,Xt=N===null?M.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:ur,qt=($.isMeshStandardMaterial?Y:y).get($.envMap||It),ce=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,ae=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),ee=!!q.morphAttributes.position,xe=!!q.morphAttributes.normal,Te=!!q.morphAttributes.color;let Xe=ji;$.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(Xe=M.toneMapping);const Ge=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,be=Ge!==void 0?Ge.length:0,ne=Yt.get($),Ke=u.state.lights;if(_t===!0&&(Bt===!0||T!==b)){const rn=T===b&&$.id===A;yt.setState($,T,rn)}let Ee=!1;$.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==Ke.state.version||ne.outputColorSpace!==Xt||V.isBatchedMesh&&ne.batching===!1||!V.isBatchedMesh&&ne.batching===!0||V.isBatchedMesh&&ne.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&ne.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&ne.instancing===!1||!V.isInstancedMesh&&ne.instancing===!0||V.isSkinnedMesh&&ne.skinning===!1||!V.isSkinnedMesh&&ne.skinning===!0||V.isInstancedMesh&&ne.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&ne.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&ne.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&ne.instancingMorph===!1&&V.morphTexture!==null||ne.envMap!==qt||$.fog===!0&&ne.fog!==gt||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==yt.numPlanes||ne.numIntersection!==yt.numIntersection)||ne.vertexAlphas!==ce||ne.vertexTangents!==ae||ne.morphTargets!==ee||ne.morphNormals!==xe||ne.morphColors!==Te||ne.toneMapping!==Xe||ne.morphTargetsCount!==be)&&(Ee=!0):(Ee=!0,ne.__version=$.version);let Dn=ne.currentProgram;Ee===!0&&(Dn=vi($,G,V));let zi=!1,Mn=!1,Fn=!1;const Ie=Dn.getUniforms(),yn=ne.uniforms;if(Ct.useProgram(Dn.program)&&(zi=!0,Mn=!0,Fn=!0),$.id!==A&&(A=$.id,Mn=!0),zi||b!==T){Ct.buffers.depth.getReversed()?(Pt.copy(T.projectionMatrix),Fp(Pt),Op(Pt),Ie.setValue(R,"projectionMatrix",Pt)):Ie.setValue(R,"projectionMatrix",T.projectionMatrix),Ie.setValue(R,"viewMatrix",T.matrixWorldInverse);const en=Ie.map.cameraPosition;en!==void 0&&en.setValue(R,et.setFromMatrixPosition(T.matrixWorld)),te.logarithmicDepthBuffer&&Ie.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ie.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),b!==T&&(b=T,Mn=!0,Fn=!0)}if(V.isSkinnedMesh){Ie.setOptional(R,V,"bindMatrix"),Ie.setOptional(R,V,"bindMatrixInverse");const rn=V.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Ie.setValue(R,"boneTexture",rn.boneTexture,C))}V.isBatchedMesh&&(Ie.setOptional(R,V,"batchingTexture"),Ie.setValue(R,"batchingTexture",V._matricesTexture,C),Ie.setOptional(R,V,"batchingIdTexture"),Ie.setValue(R,"batchingIdTexture",V._indirectTexture,C),Ie.setOptional(R,V,"batchingColorTexture"),V._colorsTexture!==null&&Ie.setValue(R,"batchingColorTexture",V._colorsTexture,C));const Sn=q.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&se.update(V,q,Dn),(Mn||ne.receiveShadow!==V.receiveShadow)&&(ne.receiveShadow=V.receiveShadow,Ie.setValue(R,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(yn.envMap.value=qt,yn.flipEnvMap.value=qt.isCubeTexture&&qt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&G.environment!==null&&(yn.envMapIntensity.value=G.environmentIntensity),Mn&&(Ie.setValue(R,"toneMappingExposure",M.toneMappingExposure),ne.needsLights&&xi(yn,Fn),gt&&$.fog===!0&&Tt.refreshFogUniforms(yn,gt),Tt.refreshMaterialUniforms(yn,$,j,ft,u.state.transmissionRenderTarget[T.id]),ea.upload(R,is(ne),yn,C)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ea.upload(R,is(ne),yn,C),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ie.setValue(R,"center",V.center),Ie.setValue(R,"modelViewMatrix",V.modelViewMatrix),Ie.setValue(R,"normalMatrix",V.normalMatrix),Ie.setValue(R,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const rn=$.uniformsGroups;for(let en=0,ri=rn.length;en<ri;en++){const oi=rn[en];z.update(oi,Dn),z.bind(oi,Dn)}}return Dn}function xi(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function pn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(T,G,q){const $=Yt.get(T);$.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Yt.get(T.texture).__webglTexture=G,Yt.get(T.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:q,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,G){const q=Yt.get(T);q.__webglFramebuffer=G,q.__useDefaultFramebuffer=G===void 0};const Ps=R.createFramebuffer();this.setRenderTarget=function(T,G=0,q=0){N=T,L=G,P=q;let $=!0,V=null,gt=!1,It=!1;if(T){const qt=Yt.get(T);if(qt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(R.FRAMEBUFFER,null),$=!1;else if(qt.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(qt.__hasExternalTextures)C.rebindTextures(T,Yt.get(T.texture).__webglTexture,Yt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const ee=T.depthTexture;if(qt.__boundDepthTexture!==ee){if(ee!==null&&Yt.has(ee)&&(T.width!==ee.image.width||T.height!==ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}const ce=T.texture;(ce.isData3DTexture||ce.isDataArrayTexture||ce.isCompressedArrayTexture)&&(It=!0);const ae=Yt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ae[G])?V=ae[G][q]:V=ae[G],gt=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?V=Yt.get(T).__webglMultisampledFramebuffer:Array.isArray(ae)?V=ae[q]:V=ae,D.copy(T.viewport),K.copy(T.scissor),Z=T.scissorTest}else D.copy(Mt).multiplyScalar(j).floor(),K.copy(ot).multiplyScalar(j).floor(),Z=Wt;if(q!==0&&(V=Ps),Ct.bindFramebuffer(R.FRAMEBUFFER,V)&&$&&Ct.drawBuffers(T,V),Ct.viewport(D),Ct.scissor(K),Ct.setScissorTest(Z),gt){const qt=Yt.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+G,qt.__webglTexture,q)}else if(It){const qt=Yt.get(T.texture),ce=G;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,qt.__webglTexture,q,ce)}else if(T!==null&&q!==0){const qt=Yt.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,qt.__webglTexture,q)}A=-1},this.readRenderTargetPixels=function(T,G,q,$,V,gt,It){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=Yt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&It!==void 0&&(Xt=Xt[It]),Xt){Ct.bindFramebuffer(R.FRAMEBUFFER,Xt);try{const qt=T.texture,ce=qt.format,ae=qt.type;if(!te.textureFormatReadable(ce)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!te.textureTypeReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-$&&q>=0&&q<=T.height-V&&R.readPixels(G,q,$,V,oe.convert(ce),oe.convert(ae),gt)}finally{const qt=N!==null?Yt.get(N).__webglFramebuffer:null;Ct.bindFramebuffer(R.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(T,G,q,$,V,gt,It){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=Yt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&It!==void 0&&(Xt=Xt[It]),Xt)if(G>=0&&G<=T.width-$&&q>=0&&q<=T.height-V){Ct.bindFramebuffer(R.FRAMEBUFFER,Xt);const qt=T.texture,ce=qt.format,ae=qt.type;if(!te.textureFormatReadable(ce))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!te.textureTypeReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ee=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ee),R.bufferData(R.PIXEL_PACK_BUFFER,gt.byteLength,R.STREAM_READ),R.readPixels(G,q,$,V,oe.convert(ce),oe.convert(ae),0);const xe=N!==null?Yt.get(N).__webglFramebuffer:null;Ct.bindFramebuffer(R.FRAMEBUFFER,xe);const Te=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Np(R,Te,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ee),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,gt),R.deleteBuffer(ee),R.deleteSync(Te),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,G=null,q=0){const $=Math.pow(2,-q),V=Math.floor(T.image.width*$),gt=Math.floor(T.image.height*$),It=G!==null?G.x:0,Xt=G!==null?G.y:0;C.setTexture2D(T,0),R.copyTexSubImage2D(R.TEXTURE_2D,q,0,0,It,Xt,V,gt),Ct.unbindTexture()};const vr=R.createFramebuffer(),no=R.createFramebuffer();this.copyTextureToTexture=function(T,G,q=null,$=null,V=0,gt=null){gt===null&&(V!==0?(ta("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=V,V=0):gt=0);let It,Xt,qt,ce,ae,ee,xe,Te,Xe;const Ge=T.isCompressedTexture?T.mipmaps[gt]:T.image;if(q!==null)It=q.max.x-q.min.x,Xt=q.max.y-q.min.y,qt=q.isBox3?q.max.z-q.min.z:1,ce=q.min.x,ae=q.min.y,ee=q.isBox3?q.min.z:0;else{const Sn=Math.pow(2,-V);It=Math.floor(Ge.width*Sn),Xt=Math.floor(Ge.height*Sn),T.isDataArrayTexture?qt=Ge.depth:T.isData3DTexture?qt=Math.floor(Ge.depth*Sn):qt=1,ce=0,ae=0,ee=0}$!==null?(xe=$.x,Te=$.y,Xe=$.z):(xe=0,Te=0,Xe=0);const be=oe.convert(G.format),ne=oe.convert(G.type);let Ke;G.isData3DTexture?(C.setTexture3D(G,0),Ke=R.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(C.setTexture2DArray(G,0),Ke=R.TEXTURE_2D_ARRAY):(C.setTexture2D(G,0),Ke=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,G.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,G.unpackAlignment);const Ee=R.getParameter(R.UNPACK_ROW_LENGTH),Dn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),zi=R.getParameter(R.UNPACK_SKIP_PIXELS),Mn=R.getParameter(R.UNPACK_SKIP_ROWS),Fn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ge.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ge.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ce),R.pixelStorei(R.UNPACK_SKIP_ROWS,ae),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ee);const Ie=T.isDataArrayTexture||T.isData3DTexture,yn=G.isDataArrayTexture||G.isData3DTexture;if(T.isDepthTexture){const Sn=Yt.get(T),rn=Yt.get(G),en=Yt.get(Sn.__renderTarget),ri=Yt.get(rn.__renderTarget);Ct.bindFramebuffer(R.READ_FRAMEBUFFER,en.__webglFramebuffer),Ct.bindFramebuffer(R.DRAW_FRAMEBUFFER,ri.__webglFramebuffer);for(let oi=0;oi<qt;oi++)Ie&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Yt.get(T).__webglTexture,V,ee+oi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Yt.get(G).__webglTexture,gt,Xe+oi)),R.blitFramebuffer(ce,ae,It,Xt,xe,Te,It,Xt,R.DEPTH_BUFFER_BIT,R.NEAREST);Ct.bindFramebuffer(R.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(V!==0||T.isRenderTargetTexture||Yt.has(T)){const Sn=Yt.get(T),rn=Yt.get(G);Ct.bindFramebuffer(R.READ_FRAMEBUFFER,vr),Ct.bindFramebuffer(R.DRAW_FRAMEBUFFER,no);for(let en=0;en<qt;en++)Ie?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Sn.__webglTexture,V,ee+en):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Sn.__webglTexture,V),yn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,rn.__webglTexture,gt,Xe+en):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,rn.__webglTexture,gt),V!==0?R.blitFramebuffer(ce,ae,It,Xt,xe,Te,It,Xt,R.COLOR_BUFFER_BIT,R.NEAREST):yn?R.copyTexSubImage3D(Ke,gt,xe,Te,Xe+en,ce,ae,It,Xt):R.copyTexSubImage2D(Ke,gt,xe,Te,ce,ae,It,Xt);Ct.bindFramebuffer(R.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else yn?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(Ke,gt,xe,Te,Xe,It,Xt,qt,be,ne,Ge.data):G.isCompressedArrayTexture?R.compressedTexSubImage3D(Ke,gt,xe,Te,Xe,It,Xt,qt,be,Ge.data):R.texSubImage3D(Ke,gt,xe,Te,Xe,It,Xt,qt,be,ne,Ge):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,gt,xe,Te,It,Xt,be,ne,Ge.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,gt,xe,Te,Ge.width,Ge.height,be,Ge.data):R.texSubImage2D(R.TEXTURE_2D,gt,xe,Te,It,Xt,be,ne,Ge);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ee),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Dn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,zi),R.pixelStorei(R.UNPACK_SKIP_ROWS,Mn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Fn),gt===0&&G.generateMipmaps&&R.generateMipmap(Ke),Ct.unbindTexture()},this.copyTextureToTexture3D=function(T,G,q=null,$=null,V=0){return ta('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,G,q,$,V)},this.initRenderTarget=function(T){Yt.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),Ct.unbindTexture()},this.resetState=function(){L=0,P=0,N=null,Ct.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}}function Ad(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function fe(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");return[e,n]}function Me(i,t,e,n,s=.08){for(let r=0;r<16;r++){const o=n()*t,a=n()*e,l=24+n()*(Math.min(t,e)*.28),h=i.createRadialGradient(o,a,2,o,a,l),c=n()>.45;h.addColorStop(0,c?`rgba(255, 244, 224, ${s*.85})`:`rgba(46, 32, 20, ${s*.7})`),h.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=h,i.fillRect(0,0,t,e)}for(let r=0;r<Math.floor(t*e/140);r++){const o=n()*t,a=n()*e,l=1+n()*1.8;i.fillStyle=n()>.5?`rgba(255,250,240,${s*.5})`:`rgba(42,28,16,${s*.48})`,i.fillRect(o,a,l,l)}}function ye(i,t=1,e=1,n=!1){const s=new ys(i);return s.colorSpace=ke,s.wrapS=n?Cn:Ui,s.wrapT=n?Cn:Ui,s.repeat.set(t,e),s.anisotropy=4,s.needsUpdate=!0,s}function fl(i,t,e,n,s,r){const o=Math.floor(e*.68);i.fillStyle=n,i.fillRect(0,o,t,e-o);const a=16;for(let l=0;l<t;l+=a)i.fillStyle=s,i.fillRect(l,o,2,e-o),i.fillStyle="rgba(255, 250, 240, 0.25)",i.fillRect(l+2,o,2,e-o);i.fillStyle=r,i.fillRect(0,o-8,t,10),i.fillStyle="rgba(54, 34, 18, 0.42)",i.fillRect(0,o+2,t,3),i.fillRect(0,o-9,t,2),i.fillStyle="#6B4C30",i.fillRect(0,e-22,t,22),i.fillStyle="rgba(42, 26, 14, 0.48)",i.fillRect(0,e-23,t,2)}function Wv(){const i=Ad(4219),t=(()=>{const[et,p]=fe(256,256);p.fillStyle="#8E3B2E",p.fillRect(0,0,256,256);const O=8,F=256/O;for(let J=0;J<O;J++){const R=(i()-.5)*18;p.fillStyle=`rgb(${142+R}, ${59+R*.45}, ${46+R*.35})`,p.fillRect(J*F,0,F-1,256),p.strokeStyle="rgba(54, 18, 12, 0.24)",p.lineWidth=1.1;for(let Et=0;Et<6;Et++){const vt=J*F+3+i()*(F-6);p.beginPath(),p.moveTo(vt,0),p.bezierCurveTo(vt+(i()-.5)*4,85,vt+(i()-.5)*4,170,vt,256),p.stroke()}p.fillStyle="rgba(42, 16, 12, 0.55)",p.fillRect(J*F+F-2,0,2,256)}return Me(p,256,256,i,.08),ye(et,2,1)})(),e=(()=>{const[et,p]=fe(256,256);p.fillStyle="#C9BCA6",p.fillRect(0,0,256,256);for(let O=0;O<28;O++){const F=i()*256,J=i()*256,R=16+i()*48,Et=p.createRadialGradient(F,J,2,F,J,R);Et.addColorStop(0,i()>.4?"rgba(112, 96, 76, 0.24)":"rgba(222, 210, 188, 0.26)"),Et.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=Et,p.fillRect(0,0,256,256)}p.strokeStyle="rgba(84, 68, 52, 0.36)",p.lineWidth=1.1;for(let O=0;O<6;O++){let F=i()*256,J=i()*200;p.beginPath(),p.moveTo(F,J);for(let R=0;R<5;R++)F+=(i()-.5)*22,J+=8+i()*16,p.lineTo(F,J);p.stroke()}return p.fillStyle="#735C44",p.fillRect(0,236,256,20),Me(p,256,256,i,.11),ye(et,2,1)})(),n=(()=>{const[et,p]=fe(256,256),O=p.createLinearGradient(0,0,0,256);return O.addColorStop(0,"#F0E4CE"),O.addColorStop(1,"#E2D2B4"),p.fillStyle=O,p.fillRect(0,0,256,256),p.fillStyle="#7D5C3C",p.fillRect(0,230,256,26),p.fillStyle="rgba(46, 30, 16, 0.4)",p.fillRect(0,229,256,2),Me(p,256,256,i,.08),ye(et,2,1)})(),s=(()=>{const[et,p]=fe(512,512);p.fillStyle="#8F7B64",p.fillRect(0,0,512,512);const O=10,F=512/O;for(let J=0;J<O;J++){const R=J*F,Et=(i()-.5)*18;p.fillStyle=`rgb(${142+Et}, ${122+Et*.8}, ${98+Et*.6})`,p.fillRect(0,R,512,F-1),p.fillStyle="rgba(54, 42, 30, 0.5)",p.fillRect(0,R+F-2,512,2)}for(let J=0;J<36;J++){const R=i()*512,Et=i()*512,vt=18+i()*52,te=p.createRadialGradient(R,Et,2,R,Et,vt);te.addColorStop(0,"rgba(196, 186, 168, 0.24)"),te.addColorStop(1,"rgba(0,0,0,0)"),p.fillStyle=te,p.fillRect(0,0,512,512)}return Me(p,512,512,i,.1),ye(et,2,2)})(),r=(()=>{const[et,p]=fe(256,128);p.fillStyle="#7C8E6E",p.fillRect(0,0,256,128);for(let O=0;O<3;O++){const F=10+O*82;p.fillStyle="#6B7D5E",p.fillRect(F,14,72,98),p.strokeStyle="#DFC89E",p.lineWidth=3,p.strokeRect(F+4,18,64,90),p.fillStyle="#D4A14E",p.beginPath(),p.moveTo(F+36,52),p.lineTo(F+44,63),p.lineTo(F+36,74),p.lineTo(F+28,63),p.closePath(),p.fill(),p.fillStyle="#523620",p.beginPath(),p.arc(F+60,62,4,0,Math.PI*2),p.fill()}return Me(p,256,128,i,.08),ye(et,1,1,!0)})(),o=(()=>{const[et,p]=fe(256,128);p.fillStyle="#5B3E26",p.fillRect(0,0,256,128);const O=["#A44638","#4E6B7B","#C99B4E","#6B8254","#8B5A42","#D4B67A","#5E4B6B"];for(let F=0;F<2;F++){const J=F===0?58:118;p.fillStyle="#7A5434",p.fillRect(6,J,244,8);let R=12;for(;R<236;){const Et=10+Math.floor(i()*11),vt=32+Math.floor(i()*16);p.fillStyle=O[Math.floor(i()*O.length)],p.fillRect(R,J-vt,Et-1,vt),p.strokeStyle="rgba(34, 22, 12, 0.5)",p.strokeRect(R,J-vt,Et-1,vt),R+=Et+1}}return Me(p,256,128,i,.07),ye(et,1,1,!0)})(),a=(()=>{const[et,p]=fe(256,256);p.fillStyle="#F0E5CE",p.fillRect(0,0,256,256);const O=32;for(let F=0;F<256;F+=O){p.fillStyle="rgba(132, 149, 108, 0.26)",p.fillRect(F+4,0,12,176),p.fillStyle="rgba(196, 152, 86, 0.24)",p.fillRect(F+19,0,4,176);for(let J=18;J<168;J+=36)p.strokeStyle="rgba(92, 110, 68, 0.58)",p.lineWidth=1.4,p.beginPath(),p.moveTo(F+26,J+12),p.quadraticCurveTo(F+29,J,F+26,J-10),p.stroke(),p.fillStyle="rgba(104, 124, 74, 0.62)",p.beginPath(),p.ellipse(F+23,J+2,3.2,1.8,-.5,0,Math.PI*2),p.ellipse(F+29,J-3,3.2,1.8,.5,0,Math.PI*2),p.fill(),p.fillStyle="rgba(162, 68, 52, 0.72)",p.beginPath(),p.arc(F+26,J-10,2.2,0,Math.PI*2),p.fill()}return fl(p,256,256,"#D5D4BC","rgba(84, 88, 66, 0.34)","#B6A888"),Me(p,256,256,i,.07),ye(et,2,1)})(),l=(()=>{const[et,p]=fe(256,256);p.fillStyle="#EFE4CF",p.fillRect(0,0,256,256),p.strokeStyle="rgba(108, 132, 148, 0.22)",p.lineWidth=1.4;for(let J=-256;J<512;J+=42)p.beginPath(),p.moveTo(J,0),p.lineTo(J+176,176),p.moveTo(J+176,0),p.lineTo(J,176),p.stroke();const O=6,F=4;for(let J=0;J<F;J++)for(let R=0;R<O;R++){const Et=(R+J%2*.5)*(256/O),vt=20+J*40;p.fillStyle="rgba(112, 130, 84, 0.65)",p.beginPath(),p.ellipse(Et-6,vt+4,5,2.5,-.5,0,Math.PI*2),p.ellipse(Et+6,vt+4,5,2.5,.5,0,Math.PI*2),p.fill();const te=(J+R)%2===0?"rgba(98, 126, 148, 0.78)":"rgba(176, 98, 82, 0.72)";p.fillStyle=te;for(let Ct=0;Ct<5;Ct++){const Jt=Ct/5*Math.PI*2;p.beginPath(),p.arc(Et+Math.cos(Jt)*4.2,vt+Math.sin(Jt)*4.2,2.8,0,Math.PI*2),p.fill()}p.fillStyle="#D8A852",p.beginPath(),p.arc(Et,vt,2.4,0,Math.PI*2),p.fill()}return fl(p,256,256,"#DECBA9","rgba(102, 78, 48, 0.34)","#A8865A"),Me(p,256,256,i,.07),ye(et,2,1)})(),h=(()=>{const[et,p]=fe(256,256);p.fillStyle="#B89266",p.fillRect(0,0,256,256);const O=8,F=256/O;for(let J=0;J<O;J++){const R=(i()-.5)*22;p.fillStyle=`rgb(${182+R}, ${144+R*.8}, ${100+R*.6})`,p.fillRect(J*F,0,F-1,256),p.strokeStyle="rgba(72, 46, 22, 0.25)",p.lineWidth=1.1;for(let Et=0;Et<6;Et++){const vt=J*F+4+i()*(F-8);p.beginPath(),p.moveTo(vt,0),p.quadraticCurveTo(vt+(i()-.5)*5,128,vt,256),p.stroke()}i()>.5&&(p.fillStyle="rgba(74, 46, 22, 0.38)",p.beginPath(),p.ellipse(J*F+F*.5,40+i()*170,3.5,6,0,0,Math.PI*2),p.fill()),p.fillStyle="rgba(54, 34, 16, 0.52)",p.fillRect(J*F+F-2,0,2,256)}return p.fillStyle="#624328",p.fillRect(0,232,256,24),Me(p,256,256,i,.08),ye(et,2,1)})(),c=(()=>{const[et,p]=fe(256,256);p.fillStyle="#ECDDC2",p.fillRect(0,0,256,256);for(let O=16;O<170;O+=32)for(let F=16;F<256;F+=32)p.strokeStyle="rgba(154, 114, 62, 0.38)",p.lineWidth=1.4,p.beginPath(),p.moveTo(F,O-10),p.lineTo(F+10,O),p.lineTo(F,O+10),p.lineTo(F-10,O),p.closePath(),p.stroke(),p.fillStyle="rgba(148, 72, 54, 0.45)",p.beginPath(),p.arc(F,O,2.5,0,Math.PI*2),p.fill();return fl(p,256,256,"#D9C5A2","rgba(92, 68, 42, 0.34)","#9A784E"),Me(p,256,256,i,.07),ye(et,2,1)})(),d=(()=>{const[et,p]=fe(512,512);p.fillStyle="#B48A5E",p.fillRect(0,0,512,512);const O=10,F=512/O;for(let J=0;J<O;J++){const R=J*F,Et=(i()-.5)*20;p.fillStyle=`rgb(${178+Et}, ${136+Et*.8}, ${92+Et*.6})`,p.fillRect(0,R,512,F-1);const vt=60+i()*390;p.fillStyle="rgba(62, 38, 18, 0.48)",p.fillRect(vt,R,2,F),p.strokeStyle="rgba(84, 54, 28, 0.2)",p.lineWidth=1.2;for(let te=0;te<5;te++){const Ct=R+6+i()*(F-12);p.beginPath(),p.moveTo(0,Ct),p.quadraticCurveTo(256,Ct+(i()-.5)*6,512,Ct),p.stroke()}i()>.55&&(p.fillStyle="rgba(82, 50, 24, 0.36)",p.beginPath(),p.ellipse(40+i()*430,R+F*.5,6,3,0,0,Math.PI*2),p.fill()),p.fillStyle="rgba(58, 36, 18, 0.5)",p.fillRect(0,R+F-2,512,2)}return Me(p,512,512,i,.08),ye(et,3,2)})();function f(et){return(et+34)/68*1024}function m(et){return(et+29)/58*1024}function _(et){const[p,O]=fe(1024,1024),F=Ad(et?9921:7713);O.fillStyle=et?"#E4ECF0":"#6E804B",O.fillRect(0,0,1024,1024);for(let R=0;R<120;R++){const Et=F()*1024,vt=F()*1024,te=45+F()*135,Ct=O.createRadialGradient(Et,vt,4,Et,vt,te);if(et){const Jt=["rgba(202, 216, 228, 0.24)","rgba(252, 253, 255, 0.36)","rgba(182, 198, 212, 0.18)"];Ct.addColorStop(0,Jt[Math.floor(F()*Jt.length)])}else{const Jt=["rgba(134, 150, 82, 0.26)","rgba(84, 102, 54, 0.28)","rgba(166, 150, 88, 0.22)","rgba(104, 124, 68, 0.22)"];Ct.addColorStop(0,Jt[Math.floor(F()*Jt.length)])}Ct.addColorStop(1,"rgba(0,0,0,0)"),O.fillStyle=Ct,O.fillRect(0,0,1024,1024)}function J(R,Et,vt,te,Ct=.92){O.save(),O.translate(f(R),m(Et)),O.scale(1,te/vt*(68/58));const Jt=vt/68*1024,Yt=O.createRadialGradient(0,0,Jt*.38,0,0,Jt);et?(Yt.addColorStop(0,`rgba(206, 212, 214, ${Ct})`),Yt.addColorStop(.72,`rgba(216, 222, 226, ${Ct*.72})`),Yt.addColorStop(1,"rgba(216, 222, 226, 0)")):(Yt.addColorStop(0,`rgba(192, 170, 138, ${Ct})`),Yt.addColorStop(.7,`rgba(182, 160, 128, ${Ct*.74})`),Yt.addColorStop(1,"rgba(182, 160, 128, 0)")),O.fillStyle=Yt,O.beginPath(),O.arc(0,0,Jt,0,Math.PI*2),O.fill(),O.restore()}J(.4,5.1,8.8,3.6,.95),J(.3,9.8,3.2,4.4,.85),J(-8.6,1,3.2,6.2,.92),J(-6.2,4.8,3.8,2.8,.85);for(let R=0;R<650;R++){const Et=-10.5+F()*20.5,vt=-2.5+F()*12;if(!(vt>2.4&&vt<8.4&&Et>-8.5&&Et<8.2||Et>-10.8&&Et<-6.4&&vt>-3.5&&vt<6.5))continue;const Ct=f(Et),Jt=m(vt),Yt=1+F()*2.2;O.fillStyle=et?F()>.5?"rgba(156, 164, 170, 0.42)":"rgba(245, 250, 254, 0.55)":F()>.5?"rgba(136, 114, 86, 0.45)":"rgba(222, 206, 178, 0.48)",O.beginPath(),O.ellipse(Ct,Jt,Yt,Yt*.72,F()*Math.PI,0,Math.PI*2),O.fill()}for(let R=0;R<720;R++){const Et=F()*1024,vt=F()*1024;if(et)O.strokeStyle="rgba(148, 146, 138, 0.28)",O.lineWidth=1,O.beginPath(),O.moveTo(Et,vt),O.lineTo(Et+(F()-.5)*4,vt-3-F()*4),O.stroke();else if(O.strokeStyle=F()>.45?"rgba(66, 82, 40, 0.42)":"rgba(148, 164, 90, 0.42)",O.lineWidth=1.3,O.beginPath(),O.moveTo(Et,vt),O.lineTo(Et+(F()-.5)*5,vt-4-F()*6),O.stroke(),F()>.9){const te=["#F6E6A2","#FAF6EC","#9AB4D2","#E29E84"][Math.floor(F()*4)];O.fillStyle=te,O.beginPath(),O.arc(Et,vt-5,1.8,0,Math.PI*2),O.fill()}}return Me(O,1024,1024,F,et?.05:.07),ye(p,1,1,!0)}const x=_(!1),g=_(!0),u=(()=>{const[et,p]=fe(256,128);p.fillStyle="#534F47",p.fillRect(0,0,256,128);for(let O=0;O<3;O++){let F=O%2*-18;for(;F<256;){const J=28+i()*26,R=36+(i()-.5)*6,Et=O*42+3,vt=110+Math.floor((i()-.5)*34);p.fillStyle=`rgb(${vt}, ${vt-4}, ${vt-10})`,p.beginPath(),p.roundRect(F+2,Et,J-4,R,6),p.fill(),p.strokeStyle="rgba(38, 34, 28, 0.55)",p.lineWidth=2,p.stroke(),F+=J}}return Me(p,256,128,i,.07),ye(et,4,1)})(),v=(()=>{const[et,p]=fe(256,128),O=["#9A4436","#E5D6BC","#4C5F6B","#C79B58","#E5D6BC","#7A8258","#9A4436"],F=256/16;for(let J=0;J<16;J++)p.fillStyle=O[J%O.length],p.fillRect(J*F,0,F+1,128);for(let J=0;J<128;J+=4)p.fillStyle=J%8===0?"rgba(255,248,236,0.18)":"rgba(42,28,18,0.16)",p.fillRect(0,J,256,2);return Me(p,256,128,i,.07),ye(et,1,1)})(),E=(()=>{const[et,p]=fe(256,256);p.fillStyle="#966A42",p.fillRect(0,0,256,256);for(let O=0;O<42;O++){p.strokeStyle=i()>.5?"rgba(54, 34, 16, 0.28)":"rgba(192, 148, 100, 0.22)",p.lineWidth=1.5;const F=i()*256;p.beginPath(),p.moveTo(0,F),p.quadraticCurveTo(128,F+(i()-.5)*10,256,F),p.stroke()}return Me(p,256,256,i,.08),ye(et,1,1)})(),M=(()=>{const[et,p]=fe(256,256);p.fillStyle="#5F422A",p.fillRect(0,0,256,256);for(let O=0;O<36;O++){p.strokeStyle="rgba(28, 16, 8, 0.32)",p.lineWidth=1.6;const F=i()*256;p.beginPath(),p.moveTo(0,F),p.lineTo(256,F+(i()-.5)*6),p.stroke()}return Me(p,256,256,i,.08),ye(et,1,1)})(),U=(()=>{const[et,p]=fe(256,256),O=8,F=256/O,J=["#A54A3A","#EFE3CE","#C98A54","#E5D3B3"];for(let R=0;R<O;R++)for(let Et=0;Et<O;Et++)p.fillStyle=(Et+R)%2===0?J[0]:J[(Et+R*2)%2===0?1:3],(Et*3+R)%5===0&&(p.fillStyle=J[2]),p.fillRect(Et*F,R*F,F,F),p.strokeStyle="rgba(65, 36, 24, 0.28)",p.strokeRect(Et*F,R*F,F,F);return Me(p,256,256,i,.07),ye(et,1,1)})(),L=(()=>{const[et,p]=fe(128,128);p.fillStyle="#F5EBDA",p.fillRect(0,0,128,128),p.fillStyle="rgba(168, 66, 52, 0.65)";for(let O=0;O<128;O+=16)p.fillRect(O,0,8,128),p.fillRect(0,O,128,8);return Me(p,128,128,i,.06),ye(et,1,1)})(),P=(()=>{const[et,p]=fe(128,256);p.fillStyle="#EAE4D8",p.fillRect(0,0,128,256);for(let O=0;O<48;O++){const F=i()*256,J=i()*110,R=10+i()*28;p.fillStyle=i()>.35?"rgba(54, 48, 42, 0.72)":"rgba(130, 114, 92, 0.45)",p.fillRect(J,F,R,2+i()*3)}return Me(p,128,256,i,.06),ye(et,1,2)})(),N=(()=>{const[et,p]=fe(256,256);p.fillStyle="#6A7D43",p.fillRect(0,0,256,256);const O=["#7E934E","#B4A54E","#566835","#93A259","#C8AC54"];for(let F=0;F<240;F++)p.fillStyle=O[Math.floor(i()*O.length)],p.beginPath(),p.ellipse(i()*256,i()*256,6+i()*10,4+i()*7,i()*Math.PI,0,Math.PI*2),p.fill();return Me(p,256,256,i,.08),ye(et,1,1)})(),A=(()=>{const[et,p]=fe(256,256);p.fillStyle="#CFD9DD",p.fillRect(0,0,256,256);const O=["#EBF2F6","#B7C6CE","#94A39B","#DCE6EB"];for(let F=0;F<200;F++)p.fillStyle=O[Math.floor(i()*O.length)],p.beginPath(),p.ellipse(i()*256,i()*256,7+i()*10,5+i()*7,i()*Math.PI,0,Math.PI*2),p.fill();return Me(p,256,256,i,.06),ye(et,1,1)})(),b=(()=>{const[et,p]=fe(256,256);p.fillStyle="#364A34",p.fillRect(0,0,256,256);const O=["#2B3D2A","#445C3E","#4F6946","#253524"];for(let F=0;F<240;F++)p.fillStyle=O[Math.floor(i()*O.length)],p.beginPath(),p.ellipse(i()*256,i()*256,5+i()*9,3+i()*5,i()*Math.PI,0,Math.PI*2),p.fill();return Me(p,256,256,i,.07),ye(et,1,1)})(),D=(()=>{const[et,p]=fe(256,256);p.fillStyle="#4B5E52",p.fillRect(0,0,256,256);const O=["#DCE6EC","#EFF5F8","#3B4F42","#BACAD2"];for(let F=0;F<240;F++)p.fillStyle=O[Math.floor(i()*O.length)],p.beginPath(),p.ellipse(i()*256,i()*256,6+i()*10,4+i()*6,i()*Math.PI,0,Math.PI*2),p.fill();return Me(p,256,256,i,.06),ye(et,1,1)})(),K=(()=>{const[et,p]=fe(128,128);return p.fillStyle="#333438",p.fillRect(0,0,128,128),Me(p,128,128,i,.12),ye(et,1,1)})(),Z=(()=>{const[et,p]=fe(256,256);p.fillStyle="#4B3E35",p.fillRect(0,0,256,256);for(let O=0;O<8;O++){const F=O*32;for(let J=0;J<8;J++){const R=J*32+O%2*16-16,Et=(i()-.5)*18;p.fillStyle=`rgb(${78+Et}, ${64+Et*.8}, ${55+Et*.7})`,p.fillRect(R,F,30,30),p.strokeStyle="rgba(26, 20, 16, 0.52)",p.strokeRect(R,F,30,30)}}return Me(p,256,256,i,.08),ye(et,2,2)})(),rt=(()=>{const[et,p]=fe(256,256);return p.fillStyle="#E6EEF2",p.fillRect(0,0,256,256),Me(p,256,256,i,.06),ye(et,1,1)})(),at=(()=>{const[et,p]=fe(128,128);return p.fillStyle="#B89468",p.fillRect(0,0,128,128),p.fillStyle="#9C7A52",p.fillRect(0,58,128,12),p.strokeStyle="rgba(66, 46, 24, 0.48)",p.lineWidth=3,p.strokeRect(2,2,124,124),Me(p,128,128,i,.1),ye(et,1,1)})(),it=(()=>{const[et,p]=fe(128,96);return p.fillStyle="#D9E4E8",p.fillRect(0,0,128,54),p.fillStyle="#849A5C",p.fillRect(0,54,128,42),p.fillStyle="#963C2E",p.fillRect(46,42,34,24),p.fillStyle="#4A3C32",p.beginPath(),p.moveTo(40,44),p.lineTo(63,26),p.lineTo(86,44),p.fill(),p.fillStyle="#F2E8D5",p.fillRect(58,50,8,8),Me(p,128,96,i,.08),ye(et,1,1,!0)})(),ft=(()=>{const[et,p]=fe(128,128),O=p.createRadialGradient(64,64,6,64,64,58);O.addColorStop(0,"rgba(28, 18, 10, 0.52)"),O.addColorStop(.6,"rgba(28, 18, 10, 0.24)"),O.addColorStop(1,"rgba(28, 18, 10, 0)"),p.fillStyle=O,p.fillRect(0,0,128,128);const F=new ys(et);return F.colorSpace=ke,F})(),j=(()=>{const[et,p]=fe(256,256);p.fillStyle="#8FA07F",p.fillRect(0,0,256,256),p.strokeStyle="#53432E",p.lineWidth=6,p.strokeRect(18,18,220,220),p.fillStyle="#D5B57B",p.fillRect(28,28,200,200),p.strokeStyle="#6E7F5E",p.lineWidth=4,p.strokeRect(36,36,184,184),p.strokeStyle="#4B3624",p.lineWidth=2.5,p.beginPath(),p.moveTo(128,198),p.quadraticCurveTo(116,140,128,72),p.stroke(),p.fillStyle="#5E784B";for(const[O,F,J]of[[104,154,-.6],[152,154,.6],[96,118,-.5],[160,118,.5]])p.save(),p.translate(O,F),p.rotate(J),p.beginPath(),p.ellipse(0,0,20,9,0,0,Math.PI*2),p.fill(),p.stroke(),p.restore();p.fillStyle="#B8543A";for(let O=0;O<6;O++){const F=O/6*Math.PI*2;p.beginPath(),p.arc(128+Math.cos(F)*16,86+Math.sin(F)*16,12,0,Math.PI*2),p.fill(),p.stroke()}return p.fillStyle="#E5B85B",p.beginPath(),p.arc(128,86,11,0,Math.PI*2),p.fill(),p.stroke(),p.fillStyle="#38312B",p.fillRect(4,52,30,10),p.fillRect(4,192,30,10),Me(p,256,256,i,.1),ye(et,1,1,!0)})(),Rt=(()=>{const[et,p]=fe(256,256);p.fillStyle="#B6844E",p.fillRect(0,0,256,256);for(let O=0;O<5;O++){const F=O*51;p.fillStyle=O%2===0?"rgba(138, 92, 46, 0.25)":"rgba(232, 188, 130, 0.18)",p.fillRect(0,F,256,51),p.strokeStyle="rgba(54, 34, 18, 0.55)",p.lineWidth=2,p.beginPath(),p.moveTo(0,F),p.lineTo(256,F),p.stroke();for(let J=0;J<6;J++){p.strokeStyle="rgba(66, 42, 20, 0.22)",p.lineWidth=1.2,p.beginPath();const R=F+8+J*7;p.moveTo(0,R),p.bezierCurveTo(85,R+(i()-.5)*8,170,R+(i()-.5)*8,256,R),p.stroke()}}for(const[O,F,J]of[[68,84,24],[185,166,18],[142,58,14]])p.strokeStyle="rgba(58, 36, 18, 0.34)",p.lineWidth=3,p.beginPath(),p.arc(O,F,J,0,Math.PI*2),p.stroke();for(let O=0;O<18;O++){p.strokeStyle="rgba(48, 28, 14, 0.38)",p.lineWidth=1.2;const F=20+i()*210,J=15+i()*220;p.beginPath(),p.moveTo(F,J),p.lineTo(F+(i()-.5)*28,J+(i()-.5)*14),p.stroke()}return Me(p,256,256,i,.11),ye(et,1,1)})(),bt=(()=>{const[et,p]=fe(256,256);p.fillStyle="#332E2A",p.fillRect(0,0,256,256),p.strokeStyle="#534B44",p.lineWidth=5,p.strokeRect(14,14,228,228),p.strokeStyle="#201C19",p.lineWidth=3,p.strokeRect(22,22,212,212);for(let O=0;O<420;O++)p.fillStyle=i()>.5?"rgba(110, 96, 84, 0.16)":"rgba(16, 12, 10, 0.28)",p.fillRect(i()*256,i()*256,2+i()*4,2+i()*4);return p.strokeStyle="rgba(118, 106, 94, 0.42)",p.lineWidth=2.5,p.beginPath(),p.ellipse(128,128,56,36,0,0,Math.PI*2),p.stroke(),Me(p,256,256,i,.08),ye(et,1,1,!0)})(),Mt=(()=>{const[et,p]=fe(256,160);p.fillStyle="#5B3A24",p.fillRect(0,0,256,160),p.strokeStyle="#2D1A0E",p.lineWidth=6,p.strokeRect(4,4,248,152),p.fillStyle="#D8C59E",p.fillRect(18,20,118,92),p.strokeStyle="rgba(92, 68, 42, 0.45)",p.lineWidth=2;for(let F=22;F<136;F+=6)p.beginPath(),p.moveTo(F,20),p.lineTo(F,112),p.stroke();for(let F=24;F<112;F+=6)p.beginPath(),p.moveTo(18,F),p.lineTo(136,F),p.stroke();const O=p.createLinearGradient(148,22,238,96);O.addColorStop(0,"#FFE394"),O.addColorStop(1,"#F2A83B"),p.fillStyle=O,p.fillRect(148,24,90,56),p.strokeStyle="#382212",p.lineWidth=3,p.strokeRect(148,24,90,56),p.strokeStyle="#4E2E14",p.lineWidth=1.5;for(let F=156;F<=230;F+=8)p.beginPath(),p.moveTo(F,48),p.lineTo(F,58),p.stroke();p.strokeStyle="#B83024",p.lineWidth=2.5,p.beginPath(),p.moveTo(192,26),p.lineTo(192,78),p.stroke();for(const F of[46,108,170,218])p.fillStyle="#C99A49",p.beginPath(),p.arc(F,134,11,0,Math.PI*2),p.fill(),p.strokeStyle="#3A2412",p.lineWidth=2,p.stroke();return Me(p,256,160,i,.06),ye(et,1,1,!0)})(),ot=(()=>{const[et,p]=fe(256,160);p.fillStyle="#5C7485",p.fillRect(0,0,256,160),p.strokeStyle="rgba(32, 42, 50, 0.45)",p.lineWidth=2;for(const O of[40,80,120])p.beginPath(),p.moveTo(0,O),p.lineTo(256,O),p.stroke();return p.strokeStyle="#D5BC88",p.lineWidth=3,p.strokeRect(16,16,224,128),p.fillStyle="#2B2622",p.fillRect(42,0,16,135),p.fillRect(198,0,16,135),p.beginPath(),p.arc(128,48,12,0,Math.PI*2),p.fill(),Me(p,256,160,i,.1),ye(et,1,1,!0)})(),Wt=(()=>{const[et,p]=fe(256,160);p.clearRect(0,0,256,160);const O=["#8F3B2E","#D5B57B","#5E7552","#4F697A","#C88D48","#E2D4B8","#8F3B2E","#5E7552"];for(let J=0;J<O.length;J++){const R=120-J*13,Et=72-J*7.8;if(R<=6||Et<=4)break;p.fillStyle=O[J],p.beginPath(),p.ellipse(128,80,R,Et,0,0,Math.PI*2),p.fill(),p.strokeStyle="rgba(54, 34, 18, 0.42)",p.lineWidth=2,p.setLineDash([5,3]),p.stroke(),p.setLineDash([])}const F=new ys(et);return F.colorSpace=ke,F.needsUpdate=!0,F})(),k=(()=>{const[et,p]=fe(128,128);p.fillStyle="#9C4B3B",p.fillRect(0,0,128,128),p.strokeStyle="rgba(242, 224, 198, 0.45)",p.lineWidth=2;for(let O=8;O<128;O+=16)for(let F=0;F<128;F+=16)p.beginPath(),p.moveTo(F,O),p.lineTo(F+8,O+6),p.lineTo(F+16,O),p.stroke();return Me(p,128,128,i,.08),ye(et,2,2)})(),_t=(()=>{const[et,p]=fe(128,160);p.fillStyle="#5C3D24",p.fillRect(0,0,128,160),p.fillStyle="#F2E8D2",p.fillRect(14,14,100,132),p.strokeStyle="#9B8768",p.lineWidth=2,p.strokeRect(20,20,88,120),p.strokeStyle="#4B633C",p.lineWidth=2.5,p.beginPath(),p.moveTo(64,132),p.quadraticCurveTo(56,86,66,38),p.stroke(),p.fillStyle="#658050";for(const[O,F,J]of[[50,102,-.6],[76,94,.6],[48,72,-.5],[78,66,.5]])p.save(),p.translate(O,F),p.rotate(J),p.beginPath(),p.ellipse(0,0,12,5,0,0,Math.PI*2),p.fill(),p.restore();p.fillStyle="#C4503B";for(const[O,F]of[[66,38],[54,48],[76,50],[62,58]])p.beginPath(),p.arc(O,F,6,0,Math.PI*2),p.fill();return Me(p,128,160,i,.08),ye(et,1,1,!0)})(),Bt=(()=>{const[et,p]=fe(256,256);p.fillStyle="#6E695E",p.fillRect(0,0,256,256);for(let O=0;O<8;O++){const F=O*32,J=O%2*20;for(let R=-1;R<7;R++){const Et=R*42+J,vt=110+Math.floor(i()*44);p.fillStyle=`rgb(${vt}, ${vt-4}, ${vt-10})`,p.beginPath(),p.roundRect(Et+2,F+2,38,28,6),p.fill(),p.strokeStyle="rgba(42, 36, 28, 0.55)",p.lineWidth=2,p.stroke(),i()>.65&&(p.fillStyle="rgba(92, 118, 62, 0.45)",p.beginPath(),p.arc(Et+12+i()*18,F+24,6+i()*6,0,Math.PI*2),p.fill())}}return Me(p,256,256,i,.1),ye(et,2,1)})(),Pt=(()=>{const[et,p]=fe(64,64),O=p.createLinearGradient(0,0,0,64);O.addColorStop(0,"rgba(30, 18, 8, 0.42)"),O.addColorStop(.5,"rgba(30, 18, 8, 0.14)"),O.addColorStop(1,"rgba(30, 18, 8, 0)"),p.fillStyle=O,p.fillRect(0,0,64,64);const F=new ys(et);return F.colorSpace=ke,F})(),Qt=(()=>{const[et,p]=fe(128,128),O=p.createRadialGradient(64,64,2,64,64,60);O.addColorStop(0,"rgba(255, 240, 195, 0.95)"),O.addColorStop(.35,"rgba(255, 192, 92, 0.45)"),O.addColorStop(1,"rgba(255, 160, 60, 0)"),p.fillStyle=O,p.fillRect(0,0,128,128);const F=new ys(et);return F.colorSpace=ke,F})();return{faluRed:t,wornPlaster:e,cleanPlaster:n,dustyFloor:s,allmogeCupboard:r,bookshelfTex:o,kitchenWallpaper:a,bedroomWallpaper:l,workshopWall:h,entryWallpaper:c,pineFloor:d,summerTerrain:x,winterTerrain:g,stoneFoundation:u,ragRug:v,woodFurniture:E,darkWood:M,quilt:U,curtainCheck:L,birchBark:P,birchFoliage:N,snowFoliage:A,spruceFoliage:b,snowSpruce:D,castIron:K,roofShingle:Z,snowRoof:rt,cardboard:at,cottageArt:it,contactShadow:ft,allmogePanel:j,workbenchTop:Rt,castIronRelief:bt,radioFront:Mt,hallChestBlue:ot,braidedRug:Wt,knittedThrow:k,botanicalPrint:_t,mossyStone:Bt,aoStrip:Pt,glowHalo:Qt}}class Xv{constructor(t,e,n,s,r,o=.52){Gt(this,"group",new $t);Gt(this,"mesh");Gt(this,"material");Gt(this,"shadowMesh");Gt(this,"shadowMat");Gt(this,"textures",new Map);Gt(this,"currentKey","");Gt(this,"frame",0);Gt(this,"accum",0);Gt(this,"flipX",!1);Gt(this,"playbackRate",1);Gt(this,"craftOnTop",!1);Gt(this,"currentTint",new Kt(16777215));for(const[c,d]of Object.entries(e)){const f=t.load(d.url);f.colorSpace=ke,f.wrapS=Cn,f.wrapT=Cn,f.minFilter=vn,f.magFilter=vn,f.generateMipmaps=!1;const m=.5/(d.frames*256);f.repeat.set(1/d.frames-m*2,1),f.offset.set(m,0),this.textures.set(c,{tex:f,def:d})}const a=new hn(s,s);a.translate(0,s*.43,0);const l=this.textures.get(n);this.currentKey=n,this.material=new Ae({map:l.tex,color:16777215,alphaTest:.35,transparent:!0,depthWrite:!0,side:Rn}),this.mesh=new Ut(a,this.material),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.group.add(this.mesh);const h=new hn(o*2,o*1.38);h.rotateX(-Math.PI/2),this.shadowMat=new Ae({map:r,transparent:!0,depthWrite:!1,opacity:.82,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.shadowMesh=new Ut(h,this.shadowMat),this.shadowMesh.position.y=.014,this.group.add(this.shadowMesh)}setPlaybackRate(t){this.playbackRate=t}getAnim(){return this.currentKey}getFrame(){return this.frame}setAnim(t){if(this.currentKey===t)return;const e=this.textures.get(t);e&&(this.currentKey=t,this.frame=0,this.accum=0,this.material.map=e.tex,this.applyUV())}setCraftOnTop(t){this.craftOnTop!==t&&(this.craftOnTop=t,t?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!0,this.mesh.renderOrder=15):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setDrawOnTop(t){this.material.depthTest===!t&&this.mesh.renderOrder===(t?6:0)||(this.material.depthTest=!t,this.mesh.renderOrder=t?6:0)}setFlipX(t){this.flipX!==t&&(this.flipX=t,this.mesh.scale.x=t?-1:1)}setLighting(t,e,n){const s=Math.min(1,n*6);this.currentTint.lerp(t,s),this.material.color.copy(this.currentTint),this.shadowMat.opacity+=(e-this.shadowMat.opacity)*s}applyUV(){const t=this.textures.get(this.currentKey);if(!t)return;const e=t.def.frames,n=.5/(e*256);t.tex.repeat.set(1/e-n*2,1),t.tex.offset.set(this.frame/e+n,0)}update(t,e){const n=this.textures.get(this.currentKey);if(n){this.accum+=t*this.playbackRate;const s=1/n.def.fps;this.accum>=s&&(this.accum%=s,!(n.def.loop!==!1)&&this.frame>=n.def.frames-1?this.frame=n.def.frames-1:(this.frame=(this.frame+1)%n.def.frames,this.applyUV()))}this.mesh.quaternion.copy(e.quaternion)}}function Rd(i,t){i.setCraftOnTop(t)}let pl=null,Vo=null;function Yv(){if(pl)return pl;const i=new Uint8Array([196,186,174,255,224,218,210,255,244,241,236,255,255,255,255,255]),t=new h0(i,4,1,Zn);return t.minFilter=Ln,t.magFilter=Ln,t.generateMipmaps=!1,t.needsUpdate=!0,pl=t,t}function qv(){return Vo||(Vo=new Ae({color:2825750,side:Pn}),Vo)}function Nu(i){let t=i>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function li(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t;const s=n.getContext("2d");e(s,i,t);const r=new ys(n);return r.colorSpace=ke,r.wrapS=Ui,r.wrapT=Ui,r.needsUpdate=!0,r}function ci(i,t,e,n,s=.09){const r=Nu(n);for(let o=0;o<420;o++){const a=r()*t,l=r()*e,h=2+r()*10,c=r()>.45;i.fillStyle=c?`rgba(43,30,22,${(r()*s).toFixed(3)})`:`rgba(255,246,230,${(r()*s*.9).toFixed(3)})`,i.beginPath(),i.arc(a,l,h,0,Math.PI*2),i.fill()}}function Wo(i,t,e,n,s,r,o=0){i.save(),i.translate(t+n/2,e+s/2),i.rotate(o),i.fillStyle=r,i.fillRect(-n/2,-s/2,n,s),i.strokeStyle="rgba(43,30,22,0.55)",i.lineWidth=1.6,i.strokeRect(-n/2,-s/2,n,s),i.strokeStyle="rgba(244,232,205,0.72)",i.lineWidth=1.3;const a=6;for(let l=-n/2+3;l<=n/2-3;l+=a)i.beginPath(),i.moveTo(l,-s/2-2),i.lineTo(l,-s/2+3),i.moveTo(l,s/2-3),i.lineTo(l,s/2+2),i.stroke();for(let l=-s/2+3;l<=s/2-3;l+=a)i.beginPath(),i.moveTo(-n/2-2,l),i.lineTo(-n/2+3,l),i.moveTo(n/2-3,l),i.lineTo(n/2+2,l),i.stroke();i.restore()}let Xo=null;function Zv(){if(Xo)return Xo;const i=li(256,256,(c,d,f)=>{c.fillStyle="#f2d5b8",c.fillRect(0,0,d,f),ci(c,d,f,101,.055);const m=c.createLinearGradient(0,0,0,f);m.addColorStop(0,"rgba(120,82,56,0.12)"),m.addColorStop(.55,"rgba(255,244,228,0.0)"),m.addColorStop(1,"rgba(155,102,72,0.14)"),c.fillStyle=m,c.fillRect(0,0,d,f);const _=d*.5,x=f*.53;for(const g of[-1,1]){const u=c.createRadialGradient(_+g*24,x+12,2,_+g*24,x+12,16);u.addColorStop(0,"rgba(220,118,96,0.48)"),u.addColorStop(1,"rgba(220,118,96,0)"),c.fillStyle=u,c.beginPath(),c.arc(_+g*24,x+12,16,0,Math.PI*2),c.fill()}for(const g of[-1,1]){const u=_+g*14.5,v=x-4;c.fillStyle="#261a12",c.beginPath(),c.ellipse(u,v,5.2,6.2,0,0,Math.PI*2),c.fill(),c.fillStyle="#fff9f0",c.beginPath(),c.arc(u-1.3,v-1.6,1.5,0,Math.PI*2),c.fill(),c.strokeStyle="#4a3322",c.lineWidth=2.4,c.lineCap="round",c.beginPath(),c.arc(u,v-8,7,Math.PI*1.15,Math.PI*1.85),c.stroke()}c.strokeStyle="#4a2c20",c.lineWidth=2.4,c.lineCap="round",c.beginPath(),c.arc(_,x+10,13,.16*Math.PI,.84*Math.PI),c.stroke(),c.fillStyle="rgba(166,104,70,0.38)";for(const[g,u]of[[-21,9],[-26,13],[-18,14],[21,9],[26,13],[18,14]])c.beginPath(),c.arc(_+g,x+u,1.1,0,Math.PI*2),c.fill()});i.wrapS=Cn,i.wrapT=Cn;const t=li(256,256,(c,d,f)=>{c.fillStyle="#ecc7a4",c.fillRect(0,0,d,f),ci(c,d,f,202,.06);const m=d*.5,_=f*.52,x=Nu(777);c.fillStyle="rgba(128,96,62,0.22)";for(let g=0;g<140;g++){const u=m+(x()-.5)*62,v=_+18+x()*34;c.fillRect(u,v,1.4,1.4)}for(const g of[-1,1]){const u=c.createRadialGradient(m+g*22,_+10,2,m+g*22,_+10,15);u.addColorStop(0,"rgba(210,112,86,0.42)"),u.addColorStop(1,"rgba(210,112,86,0)"),c.fillStyle=u,c.beginPath(),c.arc(m+g*22,_+10,15,0,Math.PI*2),c.fill()}for(const g of[-1,1]){const u=m+g*12.5,v=_-7;c.fillStyle="#fbf4ea",c.beginPath(),c.ellipse(u,v,4.6,5.4,0,0,Math.PI*2),c.fill(),c.strokeStyle="rgba(56,38,26,0.55)",c.lineWidth=1.2,c.stroke(),c.fillStyle="#2a1d14",c.beginPath(),c.arc(u,v+.3,3.6,0,Math.PI*2),c.fill(),c.fillStyle="#ffffff",c.beginPath(),c.arc(u-.9,v-1.1,1,0,Math.PI*2),c.fill(),c.strokeStyle="#99753c",c.lineWidth=3.6,c.lineCap="round",c.beginPath(),c.moveTo(u-6.5,v-8.5),c.quadraticCurveTo(u,v-12.5,u+6.5,v-8.5),c.stroke()}c.strokeStyle="#4c2f20",c.lineWidth=2.5,c.lineCap="round",c.beginPath(),c.moveTo(m-14,_+14),c.quadraticCurveTo(m+1,_+25,m+16,_+12),c.stroke()});t.wrapS=Cn,t.wrapT=Cn;const e=li(128,128,(c,d,f)=>{c.fillStyle="#c99636",c.fillRect(0,0,d,f);for(let m=0;m<d;m+=8)c.fillStyle="rgba(130,86,20,0.34)",c.fillRect(m,0,3,f),c.fillStyle="rgba(240,202,108,0.28)",c.fillRect(m+3,0,2,f);for(let m=0;m<f;m+=6)c.strokeStyle="rgba(84,54,14,0.16)",c.beginPath(),c.moveTo(0,m),c.lineTo(d,m),c.stroke();ci(c,d,f,303,.08)}),n=li(256,256,(c,d,f)=>{c.fillStyle="#6c7349",c.fillRect(0,0,d,f),ci(c,d,f,404,.11),c.strokeStyle="rgba(43,30,22,0.08)";for(let m=0;m<d;m+=6)c.beginPath(),c.moveTo(m,0),c.lineTo(m,f),c.moveTo(0,m),c.lineTo(d,m),c.stroke();c.fillStyle="#bfa67e",c.fillRect(d*.43,0,d*.14,f*.88),c.strokeStyle="#33261b",c.lineWidth=2.4,c.strokeRect(d*.43,0,d*.14,f*.88);for(let m=40;m<200;m+=36)c.fillStyle="#4e3723",c.beginPath(),c.arc(d*.41,m,3.2,0,Math.PI*2),c.fill();Wo(c,28,128,42,46,"#55687a",-.06),Wo(c,182,74,38,42,"#8b6644",.08),c.strokeStyle="rgba(43,30,22,0.5)",c.lineWidth=2,c.strokeRect(d*.25,f*.62,34,38),c.strokeRect(d*.62,f*.62,34,38)}),s=li(128,128,(c,d,f)=>{c.fillStyle="#4d657f",c.fillRect(0,0,d,f),c.strokeStyle="rgba(255,248,236,0.08)";for(let m=0;m<f;m+=3)c.beginPath(),c.moveTo(0,m),c.lineTo(d,m),c.stroke();ci(c,d,f,505,.1),Wo(c,24,48,32,36,"#8f6c4a",.05),Wo(c,78,56,28,30,"#627991",-.06)}),r=li(128,128,(c,d,f)=>{c.fillStyle="#9c3d2e",c.fillRect(0,0,d,f);for(let m=0;m<d;m+=24)c.fillStyle="rgba(38,26,22,0.52)",c.fillRect(m,0,9,f),c.fillRect(0,m,d,9),c.fillStyle="rgba(220,152,96,0.22)",c.fillRect(m+12,0,2,f),c.fillRect(0,m+12,d,2);ci(c,d,f,606,.09)}),o=li(256,256,(c,d,f)=>{c.fillStyle="#9c3d2e",c.fillRect(0,0,d,f);for(let m=0;m<d;m+=24)c.fillStyle="rgba(38,26,22,0.50)",c.fillRect(m,0,8,f),c.fillRect(0,m,d,8);c.fillStyle="#516780",c.fillRect(0,f*.56,d,f*.44),c.fillStyle="#516780",c.fillRect(d*.34,f*.22,d*.32,f*.4),c.fillRect(d*.35,0,d*.07,f*.25),c.fillRect(d*.58,0,d*.07,f*.25),c.fillStyle="#cca03e",c.fillRect(d*.36,f*.22,d*.05,10),c.fillRect(d*.59,f*.22,d*.05,10),c.strokeStyle="rgba(235,214,174,0.65)",c.lineWidth=2,c.strokeRect(d*.41,f*.32,d*.18,f*.16),c.strokeStyle="#2b1e16",c.lineWidth=2,c.strokeRect(d*.34,f*.22,d*.32,f*.36),ci(c,d,f,707,.09)}),a=li(128,128,(c,d,f)=>{c.fillStyle="#734f30",c.fillRect(0,0,d,f),ci(c,d,f,808,.14);const m=c.createLinearGradient(0,f*.65,0,f);m.addColorStop(0,"rgba(62,44,28,0)"),m.addColorStop(1,"rgba(54,38,24,0.45)"),c.fillStyle=m,c.fillRect(0,0,d,f)}),l=li(128,128,(c,d,f)=>{c.fillStyle="#846747",c.fillRect(0,0,d,f),ci(c,d,f,909,.12),c.strokeStyle="rgba(43,30,22,0.45)",c.lineWidth=3,c.strokeRect(8,10,d-16,f*.42),c.fillStyle="#c89e40",c.fillRect(d*.44,f*.46,16,14)}),h=li(128,128,(c,d,f)=>{c.fillStyle="#b98952",c.fillRect(0,0,d,f),c.strokeStyle="rgba(72,46,24,0.3)",c.lineWidth=2;for(let m=8;m<f;m+=14)c.beginPath(),c.moveTo(0,m),c.bezierCurveTo(d*.35,m+3,d*.65,m-3,d,m),c.stroke();ci(c,d,f,1010,.08)});return Xo={playerFace:i,erikFace:t,mustardKnit:e,oliveParka:n,patchedDenim:s,plaidFlannel:r,erikOveralls:o,brownLeather:a,canvasPack:l,woodProp:h},Xo}class ua{constructor(t,e,n=.5){Gt(this,"group",new $t);Gt(this,"kind");Gt(this,"rigRoot",new $t);Gt(this,"pelvisPivot",new $t);Gt(this,"torsoGroup",new $t);Gt(this,"headPivot",new $t);Gt(this,"leftArmPivot",new $t);Gt(this,"leftElbowPivot",new $t);Gt(this,"rightArmPivot",new $t);Gt(this,"rightElbowPivot",new $t);Gt(this,"leftLegPivot",new $t);Gt(this,"leftKneePivot",new $t);Gt(this,"rightLegPivot",new $t);Gt(this,"rightKneePivot",new $t);Gt(this,"spoonProp",new $t);Gt(this,"hammerProp",new $t);Gt(this,"crateProp",new $t);Gt(this,"shadowMesh");Gt(this,"shadowMat");Gt(this,"tintedMaterials",[]);Gt(this,"currentTint",new Kt(16777215));Gt(this,"hipY");Gt(this,"seatPelvisY");Gt(this,"thighLen");Gt(this,"shinLen");Gt(this,"currentAnim","idle");Gt(this,"animTime",0);Gt(this,"playbackRate",1);Gt(this,"targetFacingY",0);Gt(this,"currentFacingY",0);Gt(this,"facingLocked",!1);Gt(this,"lastPosX",0);Gt(this,"lastPosZ",0);Gt(this,"posInitialized",!1);this.kind=t;const s=Zv(),r=Yv(),o=(bt,Mt=16777215)=>{const ot=new q0({map:bt??void 0,color:Mt,gradientMap:r});return this.tintedMaterials.push({mat:ot,baseColor:new Kt(Mt)}),ot},a=(bt,Mt,ot,Wt,k,_t,Bt=1.045,Pt=1,Qt=1,et=1)=>{const p=new Ut(Mt,ot);if(p.position.set(Wt,k,_t),p.scale.set(Pt,Qt,et),p.castShadow=!0,p.receiveShadow=!0,Bt>1){const O=new Ut(Mt,qv());O.scale.setScalar(Bt),O.castShadow=!1,O.receiveShadow=!1,p.add(O)}return bt.add(p),p},l=t==="player";this.thighLen=l?.26:.29,this.shinLen=l?.34:.38;const h=l?.11:.12;this.hipY=this.thighLen+this.shinLen+h,this.seatPelvisY=.4675+(l?.056:.062);const c=l?.48:.56,d=l?.205:.245,f=l?.105:.12,m=l?.22:.25,_=l?.2:.23,x=new hn(n*2,n*1.45);x.rotateX(-Math.PI/2),this.shadowMat=new Ae({map:e,transparent:!0,depthWrite:!1,opacity:.78,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.shadowMesh=new Ut(x,this.shadowMat),this.shadowMesh.position.y=.015,this.group.add(this.shadowMesh),this.group.add(this.rigRoot),this.pelvisPivot.position.set(0,this.hipY,0),this.rigRoot.add(this.pelvisPivot),this.pelvisPivot.add(this.torsoGroup);const g=o(null,l?15914424:15517604),u=o(null,l?15185047:14658184),v=o(null,l?4863269:13083491),E=o(s.patchedDenim,16777215),M=o(s.brownLeather,l?16777215:14668998),U=o(null,3876890),L=o(null,9347766),P=o(s.woodProp,16777215),N=o(null,6053990),A=o(null,13607486);if(l){const bt=o(s.oliveParka,16777215),Mt=a(this.torsoGroup,new cn(.155,.205,c,14),bt,0,c*.5,0,1.045,1.08,1,.86);Mt.rotation.y=Math.PI;const ot=a(this.torsoGroup,new Tn(.125,.042,8,14),o(null,5989180),0,c-.01,-.01,1.04);ot.rotation.x=Math.PI/2+.14;const Wt=o(s.canvasPack,16777215);a(this.torsoGroup,new sn(.25,.3,.13),Wt,0,c*.54,-.19,1.05),a(this.torsoGroup,new sn(.26,.09,.145),o(null,7361592),0,c*.72,-.19,1.04)}else{const bt=o(s.erikOveralls,16777215),Mt=a(this.torsoGroup,new cn(.195,.185,c,14),bt,0,c*.5,0,1.042,1.12,1,.84);Mt.rotation.y=Math.PI;const ot=a(this.torsoGroup,new Tn(.115,.032,8,12),o(s.plaidFlannel,16777215),0,c-.005,0,1.04);ot.rotation.x=Math.PI/2,a(this.torsoGroup,new cn(.196,.198,.065,14),M,0,.1,0,1.03,1.12,1,.87),a(this.torsoGroup,new sn(.065,.06,.03),A,0,.1,.175,1),a(this.torsoGroup,new sn(.075,.12,.095),M,-.21,.07,.03,1.04),a(this.torsoGroup,new sn(.075,.12,.095),M,.21,.07,.03,1.04);const Wt=a(this.torsoGroup,new sn(.025,.13,.02),N,.22,.16,.04,1);Wt.rotation.z=-.22}this.headPivot.position.set(0,c+.04,0),this.torsoGroup.add(this.headPivot),a(this.headPivot,new cn(.058,.068,.1,10),g,0,.02,0,1);const b=l?.172:.168,D=l?.19:.21,K=o(l?s.playerFace:s.erikFace,16777215),Z=a(this.headPivot,new Re(b,18,14),K,0,D,0,1.045,l?1.04:.9,l?.97:1.15,l?.96:.95);Z.rotation.y=-Math.PI/2,a(this.headPivot,new Re(l?.028:.031,10,8),u,0,D-(l?.012:.008),b*(l?.94:.96),1.05,l?.95:.88,l?.85:1.02,l?1.1:1.18);for(const bt of[-1,1])a(this.headPivot,new Re(.034,8,8),g,bt*b*(l?.98:.88),D-.01,-.01,1.04,.55,1,.75);if(l){const bt=o(s.mustardKnit,16777215),Mt=new $t;Mt.position.set(0,D+.03,-.015),Mt.rotation.x=-.24,this.headPivot.add(Mt),a(Mt,new Re(b*1.02,16,12,0,Math.PI*2,0,Math.PI*.58),bt,0,.025,0,1.04,.99,1.18,.99);const ot=a(Mt,new Tn(b*.93,.03,8,18),bt,0,.04,0,1.035,1,1,.98);ot.rotation.x=Math.PI/2,a(this.headPivot,new Re(.16,12,10),v,0,D+.02,-.055,1.04,1.08,.95,.92);for(const[Wt,k,_t,Bt,Pt,Qt,et]of[[-.14,D-.04,.06,.2,0,.3,.065],[.14,D-.04,.06,.2,0,-.3,.062],[-.18,D-.01,-.05,0,0,.5,.075],[-.23,D-.04,-.08,.2,0,.8,.062],[.16,D-.02,-.06,0,0,-.4,.065],[-.06,D+.11,.12,-.4,0,.2,.045],[.05,D+.11,.12,-.4,0,-.2,.042]])a(this.headPivot,new di(et,et*2.1,7),v,Wt,k,_t,1.05).rotation.set(Bt,Pt,Qt)}else{a(this.headPivot,new Re(.165,14,10),v,0,D+.07,-.02,1.04,.98,.94,.98);for(const[bt,Mt,ot,Wt,k,_t,Bt,Pt]of[[0,D+.22,.05,.45,0,.18,.064,.17],[-.09,D+.2,.06,.35,0,.62,.06,.16],[.09,D+.2,.05,.32,0,-.65,.06,.16],[-.15,D+.13,.01,-.05,0,1.12,.056,.15],[.15,D+.13,.01,-.05,0,-1.12,.056,.15],[-.14,D+.04,-.07,-.35,0,1.18,.056,.14],[.14,D+.04,-.07,-.35,0,-1.18,.056,.14],[0,D+.15,-.12,-.75,0,0,.068,.16],[.03,D+.17,.12,.85,0,-.25,.046,.12]])a(this.headPivot,new di(Bt,Pt,7),v,bt,Mt,ot,1.05).rotation.set(Wt,k,_t)}const rt=l?o(null,6778694):o(s.plaidFlannel,16777215),at=l?o(null,6383938):g,it=(bt,Mt,ot)=>{Mt.position.set(bt*d,c-.07,0),this.torsoGroup.add(Mt),a(Mt,new Re(l?.062:.068,10,8),rt,0,0,0,1.04),a(Mt,new cn(l?.056:.062,l?.05:.056,m,10),rt,0,-m*.5,0,1.045),l||a(Mt,new cn(.062,.06,.05,10),rt,0,-m+.015,0,1.04),ot.position.set(0,-m,0),Mt.add(ot),a(ot,new cn(l?.048:.046,l?.042:.04,_,10),at,0,-_*.5,0,1.045),a(ot,new Re(l?.046:.05,10,8),g,0,-_-.025,.01,1.05,1,.95,1.1)};it(-1,this.leftArmPivot,this.leftElbowPivot),it(1,this.rightArmPivot,this.rightElbowPivot),this.spoonProp.position.set(0,-_-.02,.04),this.spoonProp.visible=!1,this.rightElbowPivot.add(this.spoonProp);const ft=a(this.spoonProp,new cn(.014,.018,.28,7),P,0,.02,.11,1.05);ft.rotation.x=Math.PI/2,a(this.spoonProp,new Re(.046,9,7),P,0,.02,.26,1.05,.92,.45,1.28),this.hammerProp.position.set(0,-_-.02,.04),this.hammerProp.visible=!1,this.rightElbowPivot.add(this.hammerProp);const j=a(this.hammerProp,new cn(.018,.022,.34,8),P,0,.02,.15,1.05);j.rotation.x=Math.PI/2,a(this.hammerProp,new sn(.068,.075,.17),N,0,.055,.31,1.05),this.crateProp.position.set(0,c*.44,.34),this.crateProp.visible=!1,this.torsoGroup.add(this.crateProp),a(this.crateProp,new sn(.32,.24,.26),P,0,0,0,1.04),a(this.crateProp,new sn(.335,.045,.275),o(null,9068852),0,.08,0,1),a(this.crateProp,new sn(.335,.045,.275),o(null,9068852),0,-.08,0,1);const Rt=(bt,Mt,ot)=>{Mt.position.set(bt*f,0,0),this.pelvisPivot.add(Mt),a(Mt,new Re(l?.068:.076,10,8),E,0,0,0,1.04),a(Mt,new cn(l?.068:.076,l?.06:.068,this.thighLen,10),E,0,-this.thighLen*.5,0,1.045),ot.position.set(0,-this.thighLen,0),Mt.add(ot),a(ot,new cn(l?.058:.066,l?.052:.06,this.shinLen,10),E,0,-this.shinLen*.5,0,1.045),l&&a(ot,new cn(.062,.06,.055,10),L,0,-this.shinLen+.03,0,1.04);const Wt=-this.shinLen;a(ot,new cn(l?.056:.064,l?.062:.07,h*.85,10),M,0,Wt-h*.42,0,1.045),a(ot,new Re(l?.066:.076,10,8),M,0,Wt-h*.62,l?.062:.072,1.045,1,.72,1.25),a(ot,new sn(l?.125:.145,.032,l?.21:.24),U,0,Wt-h+.016,l?.036:.044,1)};Rt(-1,this.leftLegPivot,this.leftKneePivot),Rt(1,this.rightLegPivot,this.rightKneePivot)}setPlaybackRate(t){this.playbackRate=t}getAnim(){return this.currentAnim}getFrame(){return this.currentAnim==="place_box"?Math.min(5,Math.floor(this.animTime*3.6)):Math.floor(this.animTime*6)%6}setAnim(t){this.currentAnim!==t&&(this.currentAnim=t,this.animTime=0)}setFacingAngle(t,e=!1){this.targetFacingY=t,this.facingLocked=!0,e&&(this.currentFacingY=t,this.rigRoot.rotation.y=t)}setFlipX(t){this.targetFacingY=t?-Math.PI/2:Math.PI/2,this.facingLocked=!0}setCraftOnTop(t){}setDrawOnTop(t){}setLighting(t,e,n){const s=Math.min(1,n*6),r=.75+t.r*.25,o=.75+t.g*.25,a=.75+t.b*.25;this.currentTint.r+=(r-this.currentTint.r)*s,this.currentTint.g+=(o-this.currentTint.g)*s,this.currentTint.b+=(a-this.currentTint.b)*s;for(const l of this.tintedMaterials)l.mat.color.copy(l.baseColor).multiply(this.currentTint);this.shadowMat.opacity+=(e*.85-this.shadowMat.opacity)*s}update(t,e){this.animTime+=t*this.playbackRate;const n=this.group.position.x,s=this.group.position.z;if(!this.posInitialized)this.lastPosX=n,this.lastPosZ=s,this.posInitialized=!0;else{const a=n-this.lastPosX,l=s-this.lastPosZ;Math.hypot(a,l)>.002&&(this.currentAnim==="walk"||this.currentAnim==="carry"||this.currentAnim==="carry_slow"||this.currentAnim==="carry_box")&&(this.targetFacingY=Math.atan2(a,l),this.facingLocked=!1),this.lastPosX=n,this.lastPosZ=s}let r=this.targetFacingY-this.currentFacingY;for(;r>Math.PI;)r-=Math.PI*2;for(;r<-Math.PI;)r+=Math.PI*2;const o=this.currentAnim==="eat"?18:11;this.currentFacingY+=r*Math.min(1,t*o),this.rigRoot.rotation.y=this.currentFacingY,this.applyPose(this.animTime)}resetPose(){this.pelvisPivot.position.set(0,this.hipY,0),this.pelvisPivot.rotation.set(0,0,0),this.torsoGroup.rotation.set(0,0,0),this.headPivot.rotation.set(0,0,0),this.leftArmPivot.rotation.set(0,0,.14),this.leftElbowPivot.rotation.set(-.18,0,0),this.rightArmPivot.rotation.set(0,0,-.14),this.rightElbowPivot.rotation.set(-.18,0,0),this.leftLegPivot.rotation.set(0,0,0),this.leftKneePivot.rotation.set(0,0,0),this.rightLegPivot.rotation.set(0,0,0),this.rightKneePivot.rotation.set(0,0,0),this.spoonProp.visible=!1,this.hammerProp.visible=!1,this.crateProp.visible=!1,this.crateProp.position.set(0,(this.kind==="player"?.48:.56)*.44,.34),this.shadowMesh.visible=!0}applyPose(t){this.resetPose();const e=this.currentAnim;if(e==="idle"){const n=Math.sin(t*2.2);this.pelvisPivot.position.y=this.hipY+n*.008,this.torsoGroup.rotation.x=n*.025,this.headPivot.rotation.y=Math.sin(t*.85)*.14,this.headPivot.rotation.z=Math.sin(t*1.1)*.04,this.leftArmPivot.rotation.x=Math.sin(t*1.6)*.04,this.rightArmPivot.rotation.x=-Math.sin(t*1.6)*.04;return}if(e==="walk"){const n=t*8.2,s=Math.sin(n),r=Math.abs(Math.cos(n))*.042;this.pelvisPivot.position.y=this.hipY+r,this.torsoGroup.rotation.x=.09,this.torsoGroup.rotation.y=s*.08,this.headPivot.rotation.y=-s*.06,this.leftLegPivot.rotation.x=s*.62,this.leftKneePivot.rotation.x=Math.max(0,-s)*.55,this.rightLegPivot.rotation.x=-s*.62,this.rightKneePivot.rotation.x=Math.max(0,s)*.55,this.leftArmPivot.rotation.x=-s*.56,this.leftElbowPivot.rotation.x=-.25-Math.max(0,s)*.35,this.rightArmPivot.rotation.x=s*.56,this.rightElbowPivot.rotation.x=-.25-Math.max(0,-s)*.35;return}if(e==="eat"){this.pelvisPivot.position.set(0,this.seatPelvisY,-.04),this.torsoGroup.rotation.x=.08+Math.sin(t*2.4)*.025;const n=-Math.PI/2+(this.kind==="player"?.16:.14),s=Math.PI/2-(this.kind==="player"?.14:.16);this.leftLegPivot.rotation.set(n,.08,0),this.leftKneePivot.rotation.set(s,0,0),this.rightLegPivot.rotation.set(n,-.08,0),this.rightKneePivot.rotation.set(s,0,0),this.leftArmPivot.rotation.set(-.62,.18,.12),this.leftElbowPivot.rotation.set(-.78,0,0);const r=(Math.sin(t*3.1)+1)*.5;this.rightArmPivot.rotation.set(-.68-r*.42,-.24-r*.18,-.12),this.rightElbowPivot.rotation.set(-.62-r*.92,0,0),this.headPivot.rotation.x=.14-r*.08,this.headPivot.rotation.y=Math.sin(t*1.4)*.06,this.spoonProp.visible=!0,this.shadowMesh.visible=!1;return}if(e==="cook"||e==="chop"||e==="radio"){const n=Math.sin(t*5.2),s=Math.cos(t*5.2);this.pelvisPivot.position.y=this.hipY+Math.abs(n)*.012,this.torsoGroup.rotation.x=.12,this.headPivot.rotation.x=.16,this.leftArmPivot.rotation.set(-.75,.15,.12),this.leftElbowPivot.rotation.set(-.65,0,0),this.rightArmPivot.rotation.set(-.88+n*.16,-.12+s*.18,-.1),this.rightElbowPivot.rotation.set(-.72+n*.15,0,0),e==="cook"&&(this.spoonProp.visible=!0);return}if(e==="craft"||e.startsWith("craft_")||e==="workshop"){const n=t*2.2%1,s=n<.65?Math.sin(n/.65*Math.PI*.5):1-Math.pow((n-.65)/.35,2);this.torsoGroup.rotation.x=.16-s*.08,this.torsoGroup.rotation.y=-.08+s*.14,this.headPivot.rotation.x=.22-s*.06,this.leftArmPivot.rotation.set(-.92,.22,.12),this.leftElbowPivot.rotation.set(-.52,0,0),this.rightArmPivot.rotation.set(-.85-s*.95,-.12,-.08),this.rightElbowPivot.rotation.set(-.28-s*.72,0,0),this.hammerProp.visible=!0;return}if(e==="carry"||e==="carry_slow"||e==="carry_box"){const s=t*(e==="carry_slow"?5.6:6.6),r=Math.sin(s);this.pelvisPivot.position.y=this.hipY-.02+Math.abs(Math.cos(s))*.032,this.torsoGroup.rotation.x=-.04,this.leftLegPivot.rotation.x=r*.48,this.leftKneePivot.rotation.x=Math.max(0,-r)*.42,this.rightLegPivot.rotation.x=-r*.48,this.rightKneePivot.rotation.x=Math.max(0,r)*.42,this.leftArmPivot.rotation.set(-.88,.22,.06),this.leftElbowPivot.rotation.set(-.68,0,0),this.rightArmPivot.rotation.set(-.88,-.22,-.06),this.rightElbowPivot.rotation.set(-.68,0,0),this.crateProp.visible=!0;return}if(e==="place_box"){const n=Math.min(1,t/1.65);if(n<.6){const s=n/.6;this.pelvisPivot.position.y=this.hipY-s*.1,this.torsoGroup.rotation.x=.1+s*.42,this.leftLegPivot.rotation.x=-s*.25,this.leftKneePivot.rotation.x=s*.45,this.rightLegPivot.rotation.x=-s*.25,this.rightKneePivot.rotation.x=s*.45,this.leftArmPivot.rotation.set(-.88-s*.22,.2,.06),this.leftElbowPivot.rotation.set(-.62+s*.25,0,0),this.rightArmPivot.rotation.set(-.88-s*.22,-.2,-.06),this.rightElbowPivot.rotation.set(-.62+s*.25,0,0),this.crateProp.visible=!0,this.crateProp.position.set(0,(this.kind==="player"?.48:.56)*.44-s*.14,.36+s*.06)}else{const s=(n-.6)/.4;this.pelvisPivot.position.y=this.hipY-(1-s)*.1,this.torsoGroup.rotation.x=(1-s)*.52,this.leftArmPivot.rotation.set(-(1-s)*.7,.1,.12),this.rightArmPivot.rotation.set(-(1-s)*.7,-.1,-.12),this.crateProp.visible=!1}return}}}const $v=new kc({color:3876632,transparent:!0,opacity:.34});function Ht(i,t=16777215,e=.92,n=.02){return new Js({map:i??void 0,color:t,roughness:e,metalness:n})}function B(i,t,e,n,s=0,r=0,o=0,a=!0,l=!0,h=!0){const c=new sn(i,t,e),d=new Ut(c,n);return d.position.set(s,r,o),d.castShadow=l,d.receiveShadow=h,a&&d.add(new f0(new Su(c),$v)),d}function ut(i,t,e,n,s,r=0,o=0,a=0,l=!0){const h=new Ut(new cn(i,t,e,n),s);return h.position.set(r,o,a),h.castShadow=l,h.receiveShadow=!0,h}function Kv(i,t){const e=new $t,n=[],s=[],r=[],o=[],a=[],l=[];let h=null,c=null;const d=[],f=[],m=[],_=[];let x=new Set,g=0,u=0;const v=[];let E=0;function M(S,H=1,w=1){const X=t.load(S);return X.colorSpace=ke,X.wrapS=Ui,X.wrapT=Ui,X.repeat.set(H,w),X.anisotropy=4,X}function U(S,H,w,X,nt,Q,xt,St=0){const dt=t.load(H);dt.colorSpace=ke,dt.minFilter=vn,dt.magFilter=vn;const W=new Ut(new hn(Q,xt),new Js({map:dt,alphaTest:.25,transparent:!0,roughness:.88,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2}));W.position.set(w,X,nt),W.rotation.y=St,S.add(W)}const L=M("./sprites/rooms/floor-base.webp",2.4,2.4),P=M("./sprites/rooms/floor-upgraded.webp",2.4,2.4),N=M("./sprites/rooms/wall-base.webp",1.4,1),A=M("./sprites/rooms/wall-t1.webp",1.4,1),b=M("./sprites/rooms/wall-kitchen-t2.webp",1.5,1),D=M("./sprites/rooms/wall-bedroom-t2.webp",1.6,1),K=M("./sprites/rooms/wall-workshop-t2.webp",1.5,1),Z=M("./sprites/rooms/wall-hall-t2.webp",1.3,1),rt=M("./sprites/rooms/wall-exterior-falu.webp",2.2,1),at=t.load("./sprites/props/trasmatta.webp");at.colorSpace=ke;const it=new Js({map:at,alphaTest:.2,transparent:!0,roughness:.95,metalness:0}),ft=Ht(i.summerTerrain,16777215,.96,0),j=Ht(i.stoneFoundation,16777215,.95,0),Rt=Ht(rt,16777215,.92,0),bt=Ht(null,15722197,.9,0),Mt=Ht(i.woodFurniture,14204569,.92,0),ot=Ht(i.woodFurniture,16777215,.9,.02),Wt=Ht(i.woodFurniture,12100488,.94,0),k=Ht(i.darkWood,16777215,.92,.02),_t=Ht(i.woodFurniture,10070411,.9,0),Bt=Ht(i.hallChestBlue,16777215,.9,0),Pt=Ht(i.allmogePanel,16777215,.88,.02),Qt=Ht(i.workbenchTop,16777215,.9,.02),et=Ht(i.castIronRelief,16777215,.82,.12);Ht(i.radioFront,16777215,.82,.04);const p=Ht(i.knittedThrow,16777215,.96,0),O=Ht(i.botanicalPrint,16777215,.88,0),F=Ht(i.mossyStone,16777215,.95,0),J=new Js({map:i.braidedRug,alphaTest:.15,transparent:!0,roughness:.95}),R=new Ae({map:i.aoStrip,transparent:!0,depthWrite:!1,opacity:.85});function Et(S,H,w,X,nt,Q,xt=.56){const St=new Ut(new hn(nt*2,Q*2),new Ae({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:xt}));St.rotation.x=-Math.PI/2,St.position.set(H,w+.01,X),S.add(St)}function vt(S,H,w,X,nt,Q,xt,St=!1,dt){const W=St?.3:.42,ht=new Ae({color:St?13946308:16446955,transparent:!0,opacity:W,depthWrite:!1});for(let wt=0;wt<nt;wt++){const Zt=new Ut(new Re(Q*(.75+wt*.12),8,6),ht.clone());Zt.position.set(H,w,X),S.add(Zt),l.push({mesh:Zt,baseX:H,baseY:w,baseZ:X,phase:wt*(1/nt),speed:St?.24:.38,maxRise:xt,baseOpacity:W,tag:dt})}}function te(S,H,w,X,nt=1.6){const Q=new mu(new Bc({map:i.glowHalo,transparent:!0,blending:sa,depthWrite:!1,opacity:0}));Q.position.set(H,w,X),Q.scale.set(nt,nt,1),S.add(Q),v.push(Q)}const Ct=Ht(i.woodFurniture,13806702,.9,0),Jt=Ht(i.castIron,16777215,.84,.1),Yt=Ht(i.castIron,9341830,.92,.06),C=Ht(i.quilt,16777215,.94,0),y=Ht(i.curtainCheck,16777215,.92,0),Y=Ht(i.birchBark,16777215,.92,0),lt=Ht(i.birchFoliage,16777215,.94,0),mt=Ht(i.spruceFoliage,16777215,.94,0),st=Ht(i.roofShingle,16777215,.93,0),jt=Ht(null,12086587,.68,.18),Tt=Ht(null,9344668,.72,.18),At=Ht(null,13212748,.62,.22),le=Ht(null,15919576,.94,0),yt=Ht(null,9209724,.96,0),Ft=Ht(null,7570532,.95,0),ie=Ht(null,11952190,.88,.02),se=Ht(null,4549501,.45,.12),Vt=Ht(null,10369582,.84,.08),_e=new Js({color:8825018,roughness:.45,metalness:.04,transparent:!0,opacity:.82}),oe=Ht(N,16777215,.94,0),ve=Ht(N,16777215,.94,0),z=Ht(N,16777215,.94,0),Lt=Ht(N,16777215,.94,0),tt=Ht(L,16777215,.94,0),ct=Ht(L,16777215,.94,0),zt=Ht(L,16777215,.94,0),Dt=new Ut(new hn(68,58),ft);Dt.rotation.x=-Math.PI/2,Dt.receiveShadow=!0,Dt.userData.walkable=!0,e.add(Dt),n.push(Dt);const he=t.load("./sprites/horizon-summer.webp");he.colorSpace=ke;const We=t.load("./sprites/horizon-winter.webp");We.colorSpace=ke;const Ze=new Ae({map:he,fog:!1,color:16777215}),we=new Ut(new hn(88,34),Ze);we.position.set(0,5.2,-24.5),we.rotation.x=.16,e.add(we);const un=Ht(null,7307854,.96,0),Nn=new Ut(new Re(18,20,12),un);Nn.scale.set(2,.26,.9),Nn.position.set(-19,-1.5,-20),e.add(Nn);const Rs=new Ut(new Re(20,20,12),un);Rs.scale.set(2.1,.25,.95),Rs.position.set(0,-1.7,-21.5),e.add(Rs);const Cs=new Ut(new Re(19,20,12),un);Cs.scale.set(2,.27,.9),Cs.position.set(19,-1.5,-20.5),e.add(Cs);const pt=.28;e.add(B(13.3,pt,6.7,j,0,pt/2,-1,!0,!0,!0));function es(S,H,w,X,nt){const Q=new Ut(new hn(S,H),nt);Q.rotation.x=-Math.PI/2,Q.position.set(w,pt+.005,X),Q.receiveShadow=!0,Q.userData.walkable=!0,e.add(Q),n.push(Q)}es(6,6.3,-3.5,-1,tt),es(7,3.6,3,-2.4,ct),es(7,2.8,3,.8,zt);function _i(S,H,w,X=0){const nt=new Ut(new hn(S,.48),R);nt.rotation.x=-Math.PI/2,nt.rotation.z=X,nt.position.set(H,pt+.012,w),e.add(nt)}_i(12.8,0,-3.86,0),_i(6,-6.16,-1,Math.PI/2),_i(6,6.16,-1,-Math.PI/2),_i(12.6,0,1.88,Math.PI),_i(5.6,-.78,-.9,-Math.PI/2),_i(5.6,-.22,-.9,Math.PI/2),e.add(B(1.5,.14,.55,k,2.9,.07,2.65)),e.add(B(1.4,.24,.35,ot,2.9,.12,2.38)),e.add(B(.55,.14,1.5,k,-6.95,.07,-.8)),e.add(B(.35,.24,1.4,ot,-6.68,.12,-.8));const fn=.22;function In(S,H,w,X,nt,Q,xt){const dt=B(S,H,w,[Q==="east"?Rt:xt,Q==="west"?Rt:xt,Mt,k,Q==="south"?Rt:xt,Q==="north"?Rt:xt],X,pt+H/2,nt,!0,!0,!0);Q==="south"&&(dt.renderOrder=25,dt.traverse(W=>{W.renderOrder=25})),e.add(dt)}function ns(S,H,w,X,nt,Q,xt,St,dt){e.add(B(S,H,w,[Q,xt,Mt,k,St,dt],X,pt+H/2,nt,!0,!0,!0))}In(6,2.48,fn,-3.5,-4.2,"north",oe),In(7,2.48,fn,3,-4.2,"north",ve),In(fn,2.28,2.6,-6.5,-2.9,"west",oe),In(fn,2.28,2.2,-6.5,1.1,"west",oe),In(fn,2.28,3.6,6.5,-2.4,"east",ve),In(fn,2.28,2.8,6.5,.8,"east",z),In(6,.94,fn,-3.5,2.2,"south",oe),In(2.7,.94,fn,.85,2.2,"south",Lt),In(2.9,.94,fn,5.05,2.2,"south",z);for(const[S,H,w]of[[-6.56,-4.26,2.54],[6.56,-4.26,2.54],[-6.56,2.26,1.02],[6.56,2.26,1.02]])e.add(B(.18,w,.18,bt,S,pt+w/2,H));for(const[S,H]of[[2.2,2.2],[3.6,2.2]]){const w=B(.14,1.04,.28,bt,S,pt+.52,H);w.renderOrder=25,w.traverse(X=>{X.renderOrder=25}),e.add(w)}ns(fn,2.15,1.8,-.5,-3.3,ve,oe,ve,ve),ns(fn,1.95,3,-.5,.7,Lt,oe,Lt,Lt),e.add(B(.26,2.1,.1,k,-.5,pt+1.05,-2.4)),e.add(B(.26,1.96,.1,k,-.5,pt+.98,-.8)),ns(2.1,1.85,fn,.55,-.6,Lt,Lt,Lt,ve),ns(3.3,1.85,fn,4.85,-.6,z,z,z,ve),e.add(B(.1,1.86,.26,k,1.6,pt+.93,-.6)),e.add(B(.1,1.86,.26,k,3.2,pt+.93,-.6));function vi(S,H,w=1){const X=new $t;X.position.set(S,0,H),X.add(ut(.13*w,.2*w,3.5*w,8,Y,0,1.75*w,0));const nt=[[0,3.6*w,0,1.4*w],[-.78*w,3.15*w,.42*w,1.05*w],[.75*w,3.2*w,-.35*w,1.1*w],[.15*w,4.35*w,.15*w,.92*w]];for(const[Q,xt,St,dt]of nt){const W=new Ut(new hi(dt,1),lt);W.position.set(Q,xt,St),W.scale.set(1.08,.84,1.02),W.castShadow=!0,X.add(W)}o.push({group:X,phase:S*.7+H*.5}),e.add(X)}function is(S,H,w=1){const X=new $t;X.position.set(S,0,H),X.add(ut(.12*w,.2*w,1.2*w,7,k,0,.6*w,0));const nt=[[1.45*w,1.7*w,1.55*w],[1.15*w,1.55*w,2.55*w],[.82*w,1.35*w,3.45*w],[.48*w,1.05*w,4.18*w]];for(const[Q,xt,St]of nt){const dt=new Ut(new di(Q,xt,8),mt);dt.position.y=St,dt.castShadow=!0,X.add(dt)}o.push({group:X,phase:S*.5+H*.8}),e.add(X)}vi(-10.5,-9,1.15),vi(10.2,-8.5,1.08),vi(-12.2,6.2,.98),vi(13.2,3.4,.96),is(-14.5,-13.5,1.25),is(-6.2,-13.8,1.15),is(5.6,-14.2,1.2),is(14.8,-12.8,1.28);function ss(S,H,w,X){const nt=w-S,Q=X-H,xt=Math.hypot(nt,Q),St=Math.atan2(nt,Q),dt=new $t;dt.position.set((S+w)/2,0,(H+X)/2),dt.rotation.y=St;const W=Math.max(2,Math.round(xt/2.2)+1);for(let ht=0;ht<W;ht++){const wt=-xt/2+xt*ht/(W-1);dt.add(B(.11,.95,.11,k,0,.475,wt))}dt.add(B(.06,.08,xt,ot,.05,.72,0)),dt.add(B(.06,.08,xt,ot,.05,.38,0)),e.add(dt)}ss(-13,8.8,-2,8.8),ss(3.8,8.8,13.5,8.8),ss(-13,-7.8,-13,8.8),ss(13.5,-7.8,13.5,8.8);const rs=t.load("./sprites/chickens-sheet.webp");rs.colorSpace=ke,rs.minFilter=vn,rs.magFilter=vn,rs.generateMipmaps=!1;function xi(S,H,w,X,nt=!1,Q=.88){const xt=rs.clone();xt.needsUpdate=!0,xt.repeat.set(.25,1),xt.offset.set(X%4*.25,0),nt&&(xt.repeat.x=-.25,xt.offset.x=(X%4+1)*.25);const St=new $t;St.position.set(H,0,w);const dt=new hn(.76*Q,.76*Q);dt.translate(0,.35*Q,0);const W=new Ut(dt,new Js({map:xt,alphaTest:.35,transparent:!0,depthWrite:!0,side:Rn,roughness:.92}));St.add(W);const ht=new hn(.56*Q,.38*Q);ht.rotateX(-Math.PI/2);const wt=new Ut(ht,new Ae({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:.7}));wt.position.y=.015,St.add(wt),S.add(St),r.push({mesh:W,baseY:0,phase:X*1.7+H})}const pn={kitchen:[new $t,new $t,new $t],workshop:[new $t,new $t,new $t],bedroom:[new $t,new $t,new $t],yard:[new $t,new $t,new $t]};for(const S of Object.keys(pn))for(const H of pn[S])e.add(H);const Ps=[],vr=[],no=[],T=[],G=[],q=[],$=[],V=[];function gt(S,H,w,X,nt,Q,xt,St,dt,W,ht){const wt=new nm(nt,0,xt,1.6);wt.position.set(H,w,X),S.add(wt),s.push({light:wt,baseIntensity:Q,flicker:St,zone:dt,minTier:W,glowMesh:ht})}function It(S,H,w,X,nt=0,Q=!1){const xt=new $t;xt.position.set(H,w,X),xt.rotation.y=nt;const St=Q?Wt:ot;xt.add(B(.46,.055,.44,St,0,.44,0));for(const[wt,Zt]of[[-.17,-.16],[.17,-.16],[-.17,.16],[.17,.16]])xt.add(ut(.024,.018,.44,7,k,wt,.22,Zt));xt.add(ut(.014,.014,.34,6,k,0,.16,-.16));const dt=ut(.014,.014,.32,6,k,-.17,.16,0);dt.rotation.x=Math.PI/2,xt.add(dt);const W=ut(.014,.014,.32,6,k,.17,.16,0);W.rotation.x=Math.PI/2,xt.add(W);for(const wt of[-.18,.18]){const Zt=ut(.022,.024,.54,7,k,wt,.7,-.19);Zt.rotation.x=-.1,xt.add(Zt)}const ht=B(.44,.08,.045,St,0,.94,-.22);ht.rotation.x=-.1,xt.add(ht);for(const wt of[-.09,0,.09]){const Zt=ut(.012,.012,.46,6,St,wt,.68,-.19);Zt.rotation.x=-.1,xt.add(Zt)}return S.add(xt),xt}function Xt(S,H){const w=new $t;w.position.set(-4.65,pt,-3.45);const X=H===0?Yt:et;Et(w,0,0,.05,.95,.68,.58),w.add(B(1.56,.05,1.08,j,0,.025,.02));for(const[ht,wt]of[[-.56,-.34],[.56,-.34],[-.56,.34],[.56,.34]]){const Zt=ut(.055,.036,.24,7,X,ht,.14,wt);Zt.rotation.z=ht<0?.14:-.14,w.add(Zt)}w.add(B(1.24,.08,.82,X,0,.25,0));const nt=B(1.18,.56,.78,X,0,.56,0);nt.userData.station="stove",Ps.push(nt),w.add(nt);const Q=B(1.3,.07,.88,X,0,.87,0);Q.userData.station="stove",Ps.push(Q),w.add(Q),w.add(B(.42,.34,.04,X,.26,.56,.4)),w.add(B(.04,.12,.05,H===2?At:X,.09,.56,.42,!1)),w.add(B(.38,.24,.04,X,-.26,.62,.4)),w.add(B(.36,.12,.04,X,-.26,.4,.4));for(const[ht,wt,Zt]of[[-.28,.04,.18],[.24,-.04,.15]])w.add(ut(Zt,Zt+.015,.02,14,X,ht,.915,wt,!1));const xt=H===0?1.15:1.78;w.add(ut(.085,.095,xt,12,X,-.36,.9+xt/2,-.22)),w.add(ut(.13,.13,.05,12,H===2?At:X,-.36,.93,-.22,!1));const St=H===0?13124630:H===1?15232040:16749629,dt=new Ae({color:St});H===0&&(h=dt),H===1&&(c=dt);const W=B(.28,.15,.03,dt,-.26,.62,.425,!1,!1,!1);w.add(W);for(const ht of[-.33,-.26,-.19])w.add(B(.018,.16,.035,X,ht,.62,.435,!1,!1,!1));if(gt(S,-4.65,pt+.85,-2.75,H===0?16738342:H===1?16743984:16749115,H===0?1.65:H===1?2.85:4.4,H===0?4.8:H===1?6.5:8.4,H===0?.24:H===1?.34:.44,"kitchen",H,W),H===0&&(vt(w,-.36,2.06,-.22,4,.08,1.15,!0,"base-stove"),vt(w,-.26,.96,.12,3,.048,.58,!0,"base-stove")),H>=1){const ht=H===2?jt:Tt,wt=new Ut(new Re(.16,12,10),ht);wt.scale.set(1,.78,1),wt.position.set(-.26,1.03,.04),wt.castShadow=!0,wt.userData.station="stove",Ps.push(wt),d.push({mesh:wt,baseY:1.03}),w.add(wt),w.add(ut(.05,.08,.05,10,ht,-.26,1.15,.04,!1));const Zt=new Ut(new Re(.025,8,6),k);Zt.position.set(-.26,1.19,.04),w.add(Zt);const He=ut(.018,.03,.16,8,ht,-.1,1.08,.04,!1);He.rotation.z=-.85,w.add(He);const mn=new Ut(new Tn(.14,.015,6,14,Math.PI),k);mn.position.set(-.26,1.1,.04),w.add(mn),H===1?(vt(w,-.34,2.66,-.22,4,.08,1.25,!0,"t1-stove"),vt(w,-.16,1.06,.08,3,.05,.65,!0,"t1-stove")):vt(w,-.1,1.18,.04,4,.065,.95,!1,"t2-stove");const bn=H===2?.92:-.92;w.add(B(.46,.3,.42,H===2?ot:k,bn,.15,.05));for(const[Wn,Is]of[[-.1,.32],[.02,.33],[.12,.31],[-.04,.39],[.07,.38]]){const ai=ut(.045,.048,.36,8,Y,bn+Wn,Is,.05);ai.rotation.x=Math.PI/2,w.add(ai)}}if(H===2){const ht=ut(.014,.014,1.24,8,At,0,.85,.48,!1);ht.rotation.z=Math.PI/2,w.add(ht),w.add(ut(.16,.14,.05,14,Jt,.24,.935,-.04));const wt=B(.24,.025,.04,Jt,.46,.955,.05,!1);wt.rotation.y=-.35,w.add(wt),w.add(B(.22,.28,.025,y,.34,.72,.5,!1)),te(w,-.26,.62,.48,1.35)}S.add(w)}function qt(S,H){const w=new $t;if(w.position.set(-2.15,pt,-3.55),H===0){for(const[ht,wt]of[[-.78,-.28],[.78,-.28],[-.78,.28],[.78,.28]])w.add(B(.08,.12,.08,k,ht,.06,wt));w.add(B(1.75,.72,.68,Wt,0,.48,0));const dt=B(1.84,.07,.74,k,0,.86,0);dt.userData.station="counter",vr.push(dt),w.add(dt),w.add(B(.68,.56,.03,Wt,-.42,.48,.35));const W=B(.68,.56,.03,Wt,.46,.48,.4);W.rotation.y=.22,w.add(W),w.add(ut(.07,.07,.18,10,_e,-.5,.98,.05,!1))}else if(H===1){for(const[W,ht]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])w.add(B(.09,.12,.09,k,W,.06,ht));w.add(B(1.9,.74,.72,ot,0,.49,0)),w.add(B(2,.075,.78,k,0,.88,0));for(const W of[-.58,0,.58]){w.add(B(.52,.56,.03,ot,W,.49,.37));const ht=new Ut(new Re(.025,8,6),Jt);ht.position.set(W+.16,.52,.4),w.add(ht)}w.add(B(.46,.035,.3,Wt,-.4,.935,.05)),w.add(ut(.08,.12,.28,12,le,.58,1.05,-.05));const dt=new Ut(new Tn(.07,.014,6,10,Math.PI),le);dt.position.set(.68,1.06,-.05),dt.rotation.z=-Math.PI/2,w.add(dt)}else{for(const[W,ht]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])w.add(ut(.06,.04,.14,8,k,W,.07,ht));w.add(B(1.9,.78,.72,_t,0,.52,0)),w.add(B(2.02,.08,.78,ot,0,.93,0)),Et(w,0,0,.02,1.12,.5,.52);for(const W of[-.52,.52]){w.add(B(.76,.58,.035,Pt,W,.52,.37));const ht=new Ut(new Re(.03,8,6),At);ht.position.set(W>0?.22:-.22,.55,.41),w.add(ht)}w.add(B(1.84,1.12,.06,_t,0,1.52,-.3)),w.add(B(.08,1.12,.36,_t,-.88,1.52,-.15)),w.add(B(.08,1.12,.36,_t,.88,1.52,-.15)),w.add(B(1.76,.05,.34,ot,0,1.38,-.15)),w.add(B(1.76,.05,.34,ot,0,1.76,-.15)),w.add(B(2.02,.12,.44,_t,0,2.1,-.15)),w.add(B(2.08,.05,.48,Ct,0,2.18,-.15));for(const W of[-.58,-.2,.18,.56]){const ht=ut(.14,.14,.025,14,le,W,1.92,-.24,!1);ht.rotation.x=Math.PI/2-.15,w.add(ht);const wt=ut(.09,.09,.028,12,se,W,1.92,-.235,!1);wt.rotation.x=Math.PI/2-.15,w.add(wt)}[12143160,14194232,7048022,12143160,13139250].forEach((W,ht)=>{const wt=-.64+ht*.31;w.add(ut(.065,.068,.16,10,Ht(null,W,.4,.05),wt,1.49,-.12,!1)),w.add(ut(.055,.055,.03,10,le,wt,1.58,-.12,!1))}),w.add(ut(.12,.11,.15,12,jt,-.58,1.04,.05)),w.add(ut(.13,.08,.1,12,ie,.45,1.02,.08))}const X=H===0?.905:.935,nt=B(.46,.03,.3,ot,-.05,X,.06);nt.userData.station="counter",vr.push(nt),w.add(nt);const Q=Ht(null,14511656,.88,0),xt=Ht(null,5210683,.9,0);for(const[dt,W]of[[-.14,.04],[-.08,.09],[-.02,.03]])w.add(ut(.028,.028,.022,8,Q,dt,X+.026,W,!1));for(const[dt,W]of[[.05,.08],[.1,.04]])w.add(B(.06,.018,.03,xt,dt,X+.024,W,!1));const St=B(.24,.022,.045,Tt,.02,X+.035,.06,!1);St.rotation.y=.25,f.push({mesh:St,baseY:X+.035}),w.add(St),S.add(w)}const ce=[],ae=[],ee=[],xe=[],Te=[];function Xe(S,H){const w=new $t;w.position.set(-3.35,pt,.78);const X=H===0?Wt:ot,nt=H===0?1.48:1.66,Q=H===0?.84:.98;for(const[wt,Zt]of[[-nt/2+.11,-Q/2+.1],[nt/2-.11,-Q/2+.1],[-nt/2+.11,Q/2-.1],[nt/2-.11,Q/2-.1]])w.add(ut(.044,.03,.7,8,k,wt,.35,Zt));w.add(B(nt-.2,.09,Q-.2,k,0,.65,0,!1)),Et(w,0,0,0,nt*.56,Q*.58,.45);const xt=B(nt,.075,Q,X,0,.72,0);xt.userData.station="table_serve",no.push(xt),w.add(xt);const St=It(S,-4.46,pt,.78,Math.PI/2,H===0),dt=It(S,-4.53,pt,.81,Math.PI/2-.12,H===0);dt.visible=!1,ce.push(St),ae.push(dt);const W=It(S,-2.24,pt,.78,-Math.PI/2,H===0),ht=It(S,-2.17,pt,.81,-Math.PI/2+.12,H===0);if(ht.visible=!1,ee.push(W),xe.push(ht),H>=1){const wt=new Ut(new hn(2.55,1.55),it);wt.rotation.x=-Math.PI/2,wt.position.set(.05,.018,-.72),w.add(wt)}if(H===2){w.add(B(.56,.015,Q+.04,y,0,.765,0,!1)),w.add(B(.56,.18,.015,y,0,.67,Q/2+.015,!1)),w.add(B(.56,.18,.015,y,0,.67,-Q/2-.015,!1)),w.add(ut(.07,.105,.22,12,se,.16,.87,-.05));const wt=new Ut(new Re(.02,8,6),Jt);wt.position.set(.16,.99,-.05),w.add(wt);const Zt=ut(.014,.024,.12,8,se,.27,.91,-.05,!1);Zt.rotation.z=-.8,w.add(Zt);const He=new Ut(new Tn(.06,.012,6,10,Math.PI),Jt);He.position.set(.07,.88,-.05),He.rotation.z=Math.PI/2,w.add(He),w.add(B(.38,.025,.24,Wt,-.26,.775,.06));const mn=new Ut(new Re(.13,10,8),Ht(null,12221506,.92,0));mn.scale.set(1.35,.65,.88),mn.position.set(-.26,.84,.06),mn.castShadow=!0,w.add(mn),w.add(ut(.085,.055,.06,12,le,.44,.79,.16,!1)),w.add(ut(.085,.055,.06,12,le,-.54,.79,-.14,!1)),w.add(B(.16,.05,.11,Ct,.1,.79,.24,!1)),w.add(B(.24,.015,.03,Tt,-.04,.775,.18,!1)),w.add(ut(.042,.038,.08,10,se,.56,.8,-.08,!1)),w.add(ut(.042,.038,.08,10,ie,-.58,.8,.14,!1))}S.add(w)}function Ge(S,H){const w=new $t;if(w.position.set(5.35,pt,.8),H===0){for(const Q of[-.62,.62]){const xt=B(.08,.78,.08,Wt,-.28,.38,Q);xt.rotation.z=-.16,w.add(xt);const St=B(.08,.78,.08,Wt,.28,.38,Q);St.rotation.z=.16,w.add(St)}const X=B(.92,.08,1.78,Wt,0,.76,0);X.userData.station="workbench",T.push(X),w.add(X);const nt=B(.06,1.15,.24,ot,-.58,.52,-.35);nt.rotation.z=.32,w.add(nt),w.add(B(.48,.24,.26,Vt,-.35,.12,.55)),w.add(B(.22,.04,.03,Jt,-.35,.26,.55,!1))}else{for(const[St,dt]of[[-.4,-.82],[.4,-.82],[-.4,.82],[.4,.82]])w.add(B(.1,.82,.1,k,St,.41,dt));w.add(B(.84,.06,1.66,ot,0,.22,0)),Et(w,0,0,0,.68,1.12,.52);const X=B(1.06,.1,2.02,Qt,0,.84,0);X.userData.station="workbench",T.push(X),w.add(X),w.add(B(.18,.16,.28,Jt,-.56,.79,.58));const nt=ut(.016,.016,.28,8,Jt,-.68,.79,.58,!1);nt.rotation.x=Math.PI/2,w.add(nt);const Q=new $t;Q.add(B(.12,.02,.55,Tt,-.15,.9,-.25,!1)),Q.add(B(.1,.05,.14,k,-.15,.91,-.54));const xt=ut(.018,.018,.28,6,ot,.12,.91,.35,!1);if(xt.rotation.z=Math.PI/2,Q.add(xt),Q.add(B(.09,.09,.14,k,.26,.92,.35)),w.add(Q),Te.push(Q),H===1){const St=ut(.07,.07,.18,10,new Ae({color:16762990}),.22,1,-.72,!1);w.add(St),w.add(ut(.09,.11,.04,10,At,.22,.91,-.72,!1)),w.add(ut(.04,.11,.06,10,At,.22,1.11,-.72,!1)),te(w,.22,1.02,-.72,1.05),gt(S,5.1,pt+1.25,.15,16757076,3.2,6.8,.2,"workshop",1,St),w.add(B(.32,.18,.36,Ct,.06,.98,.08)),w.add(B(.28,.04,.32,Wt,.06,1.08,.08,!1)),w.add(ut(.055,.06,.11,10,Vt,-.22,.94,.44,!1));for(const[W,ht,wt]of[[-.82,.42,.4],[-.94,-.14,1.2],[-.76,.84,2.1],[-1.1,.26,.8]]){const Zt=new Ut(new Tn(.042,.013,5,8,Math.PI*1.4),Wt);Zt.rotation.x=Math.PI/2,Zt.rotation.z=wt,Zt.position.set(W,.018,ht),w.add(Zt)}const dt=B(.92,.02,1.56,Ft,-.95,.012,.12,!1,!0);w.add(dt),w.add(B(.4,.1,1.15,Wt,.08,.3,-.05));for(let W=0;W<3;W++){const ht=B(.06,1.08,.22,ot,6.02+W*.1,pt+.52,1.9);ht.rotation.x=-.22,S.add(ht)}S.add(B(.06,.84,1.62,k,6.35,pt+1.46,.8)),S.add(B(.07,.72,1.48,Wt,6.33,pt+1.46,.8,!1));for(let W=0;W<4;W++){const ht=.28+W*.34;S.add(B(.04,.36,.06,Jt,6.27,pt+1.46,ht,!1)),S.add(B(.05,.11,.13,ot,6.27,pt+1.62,ht,!1))}}else{const St=new $t;St.position.set(.05,.89,.08),St.rotation.y=-.35,St.add(B(.28,.28,.26,Ct,0,.14,0));const dt=B(.24,.03,.34,k,-.09,.32,0);dt.rotation.z=.6,St.add(dt);const W=B(.24,.03,.34,k,.09,.32,0);W.rotation.z=-.6,St.add(W);const ht=ut(.045,.045,.03,10,Jt,-.14,.16,0,!1);ht.rotation.z=Math.PI/2,St.add(ht),w.add(St),w.add(ut(.09,.11,.04,10,At,.26,.91,-.72));const wt=ut(.018,.018,.42,8,At,.26,1.11,-.72);wt.rotation.z=.22,w.add(wt);const Zt=ut(.05,.16,.14,12,At,.12,1.28,-.68);Zt.rotation.z=.45,w.add(Zt);const He=new Ut(new Re(.06,8,6),new Ae({color:16765562}));He.position.set(.11,1.23,-.66),w.add(He),gt(S,5.15,pt+1.48,.2,16758876,4,7.8,.12,"workshop",2,He),te(w,.11,1.22,-.66,1.25),w.add(ut(.055,.065,.12,10,Vt,-.22,.95,.42,!1)),w.add(ut(.008,.018,.12,6,At,-.22,1.06,.42,!1)),w.add(ut(.06,.06,.11,10,_t,.26,.94,.48,!1));for(const[bn,Wn,Is]of[[-.85,.45,.4],[-.95,-.15,1.2],[-.75,.88,2.1],[-1.15,.22,.8],[-.82,-.65,1.7]]){const ai=new Ut(new Tn(.045,.014,5,8,Math.PI*1.4),Wt);ai.rotation.x=Math.PI/2,ai.rotation.z=Is,ai.position.set(bn,.018,Wn),w.add(ai)}const mn=new Ut(new Tn(.16,.038,7,14),Wt);mn.rotation.x=Math.PI/2,mn.position.set(-.78,.04,-.92),w.add(mn),w.add(B(.46,.22,.28,ot,-.82,.11,.92)),w.add(B(.05,.28,.05,Jt,-.72,.24,.88,!1));for(let bn=0;bn<3;bn++){const Wn=B(.06,1.15,.22,ot,6.02+bn*.1,pt+.54,1.9);Wn.rotation.x=-.22,S.add(Wn)}w.add(B(.42,.12,1.2,Wt,.1,.31,-.1)),w.add(ut(.08,.08,.18,10,Vt,-.22,.34,.45)),w.add(ut(.075,.075,.16,10,_t,-.22,.33,.65)),S.add(B(.06,.96,1.88,k,6.35,pt+1.48,.8)),S.add(B(.07,.84,1.74,Wt,6.33,pt+1.48,.8,!1));for(let bn=0;bn<5;bn++){const Wn=.16+bn*.32;S.add(B(.04,.42,.06,Jt,6.27,pt+1.48,Wn,!1)),S.add(B(.05,.12,.14,ot,6.27,pt+1.66,Wn,!1))}}}S.add(w)}function be(S){const H=new $t;H.position.set(.55,pt,-.12),Et(H,0,0,0,.72,.36,.48),H.add(B(1.12,.44,.48,Bt,0,.22,0)),H.add(B(1.18,.06,.52,ot,0,.46,0)),H.add(B(.06,.2,.48,Bt,-.54,.54,0)),H.add(B(.06,.2,.48,Bt,.54,.54,0));for(const nt of[.72,.86])H.add(ut(.052,.055,.28,8,Ft,nt,.14,.06)),H.add(B(.09,.07,.16,Ft,nt,.035,.11,!1));S.add(H),S.add(B(.92,.12,.05,k,.35,pt+1.28,-.46));for(let nt=0;nt<4;nt++){const Q=ut(.016,.016,.09,6,At,.02+nt*.22,pt+1.26,-.42,!1);Q.rotation.x=Math.PI/2,S.add(Q)}S.add(B(.44,.58,.05,k,1.15,pt+1.32,-.46)),S.add(B(.34,.46,.06,_e,1.15,pt+1.32,-.45,!1)),S.add(B(.28,.62,.1,Ft,.06,pt+.96,-.38)),S.add(B(.11,.48,.06,Vt,.32,pt+1.02,-.37,!1));const w=ut(.18,.18,.02,12,Ct,.66,pt+1.24,-.36,!1);w.rotation.x=Math.PI/2,S.add(w);const X=ut(.09,.1,.08,10,Ct,.66,pt+1.24,-.32,!1);X.rotation.x=Math.PI/2,S.add(X),S.add(B(1.15,.02,.58,Wt,2.9,pt+.015,1.65,!1))}function ne(S,H){const w=new $t;if(w.position.set(4.7,pt,-3.05),H===0){const X=B(1.92,.13,.96,yt,0,.065,0);X.userData.station="bed",q.push(X),w.add(X),w.add(B(.9,.06,.98,Ft,-.45,.15,0));const nt=new Ut(new Re(.24,10,8),le);nt.scale.set(.85,.32,1.4),nt.position.set(.68,.17,0),w.add(nt)}else if(H===1){for(const[xt,St,dt]of[[-1.02,-.58,.62],[-1.02,.58,.62],[1.02,-.58,.98],[1.02,.58,.98]])w.add(B(.09,dt,.09,k,xt,dt/2,St));w.add(B(2.04,.18,1.16,ot,0,.32,0)),w.add(B(.08,.62,1.16,ot,1.02,.64,0));const X=B(1.92,.18,1.08,le,0,.48,0);X.userData.station="bed",q.push(X),w.add(X),w.add(B(1.42,.2,1.12,Ft,-.25,.51,0));const nt=new Ut(new Re(.26,10,8),le);nt.scale.set(.82,.38,1.45),nt.position.set(.68,.62,0),w.add(nt),w.add(B(.48,.48,.48,Wt,-1.45,.24,-.35));const Q=ut(.07,.08,.18,10,new Ae({color:16766346}),-1.45,.58,-.35,!1);w.add(Q),gt(S,3.25,pt+.85,-3.2,16760166,2.3,6,.08,"bedroom",1,Q)}else{for(const[wt,Zt,He]of[[-1.08,-.62,.72],[-1.08,.62,.72],[1.08,-.62,1.12],[1.08,.62,1.12]]){w.add(ut(.048,.052,He,8,k,wt,He/2,Zt));const mn=new Ut(new Re(.065,8,6),At);mn.position.set(wt,He+.05,Zt),w.add(mn)}w.add(B(2.14,.2,1.24,ot,0,.34,0)),w.add(B(.09,.72,1.22,ot,1.08,.72,0));const X=ut(.48,.48,.09,14,ot,1.08,1.02,0);X.rotation.z=Math.PI/2,X.scale.set(.45,1,1.15),w.add(X),w.add(B(.08,.38,1.22,ot,-1.08,.52,0)),Et(w,0,0,0,1.25,.78,.52),w.add(B(2.02,.22,1.14,le,0,.52,0));const nt=B(1.52,.24,1.22,C,-.24,.56,0);nt.userData.station="bed",q.push(nt),w.add(nt),w.add(B(.48,.26,1.26,p,-.78,.57,0));for(const wt of[-.28,.28]){const Zt=new Ut(new Re(.24,10,8),le);Zt.scale.set(.85,.42,1.1),Zt.position.set(.72,.68,wt),w.add(Zt)}w.add(B(.54,.56,.52,ot,-1.48,.28,-.34)),w.add(B(.44,.16,.03,Ct,-1.48,.4,-.07,!1));const Q=new Ut(new Re(.022,8,6),At);Q.position.set(-1.48,.4,-.04),w.add(Q),w.add(ut(.04,.075,.2,10,ie,-1.48,.66,-.34));const xt=ut(.11,.2,.22,14,new Ae({color:16769180}),-1.48,.84,-.34,!1);w.add(xt),gt(S,3.25,pt+1.05,-3.15,16760166,3.8,7.6,.08,"bedroom",2,xt),te(w,-1.48,.84,-.34,1.25),w.add(ut(.04,.036,.075,10,se,-1.32,.6,-.18,!1)),w.add(B(.2,.025,.14,le,-1.62,.575,-.18,!1));const St=new $t;St.position.set(2.85,pt,-3.88),St.add(B(1.22,.96,.32,ot,0,.48,0)),St.add(B(1.3,.06,.36,k,0,.98,0));const dt=[10108466,4943487,13079110,6061138,8211554,12085306,4152171];for(const wt of[.28,.66]){St.add(B(1.12,.04,.28,k,0,wt-.12,.02,!1));for(let Zt=0;Zt<9;Zt++){const He=.2+Zt*7%4*.025;St.add(B(.09,He,.22,Ht(null,dt[Zt%dt.length],.9,0),-.46+Zt*.115,wt-.1+He/2,.04,!1))}}S.add(St);const W=new Ut(new hn(2,1.25),J);W.rotation.x=-Math.PI/2,W.position.set(4.15,pt+.018,-1.65),S.add(W),S.add(ut(.055,.075,.18,10,se,3.22,pt+1.09,-3.86,!1));const ht=new Ut(new hi(.11,0),Ht(null,14195778,.9,0));ht.position.set(3.22,pt+1.24,-3.86),S.add(ht),S.add(B(.52,.64,.04,O,2.85,pt+1.66,-4.06,!0,!1,!1))}S.add(w)}function Ke(S,H){const w=new $t;w.position.set(1.35,pt,-3.45);for(const[nt,Q]of[[-.58,-.26],[.58,-.26],[-.58,.26],[.58,.26]])w.add(ut(.036,.024,.72,8,k,nt,.36,Q));w.add(B(1.24,.12,.58,ot,0,.65,0));const X=B(1.36,.06,.68,k,0,.74,0);if(X.userData.station="radio",G.push(X),w.add(X),H===1){const nt=B(.42,.24,.24,Ft,-.18,.89,-.05);nt.userData.station="radio",G.push(nt),w.add(nt);const Q=new Ae({color:15119450});m.push(Q),w.add(B(.16,.08,.02,Q,-.18,.91,.08,!1,!1,!1)),w.add(B(.24,.03,.3,le,.32,.785,.06))}else{w.add(B(.54,.32,.28,k,-.22,.93,-.08)),w.add(B(.46,.04,.24,ot,-.22,1.1,-.08,!1));const nt=new Ae({color:16762467});m.push(nt);const Q=B(.24,.1,.02,nt,-.22,.97,.07,!1,!1,!1);Q.userData.station="radio",G.push(Q),w.add(Q);for(const St of[-.36,-.08]){const dt=ut(.026,.026,.03,8,At,St,.86,.07,!1);dt.rotation.x=Math.PI/2,w.add(dt)}const xt=ut(.008,.012,.68,6,Jt,-.44,1.38,-.14,!1);xt.rotation.z=.12,w.add(xt),w.add(B(.38,.03,.28,le,.3,.785,.06)),w.add(ut(.032,.038,.06,8,At,.54,.8,-.08,!1)),It(S,1.35,pt,-2.55,Math.PI)}S.add(w)}function Ee(S,H,w,X){const nt=new $t;nt.position.set(H,w,X),nt.add(B(.56,.44,.48,Wt,0,.22,0));const Q=B(.42,.34,.4,k,.46,.17,.18);Q.rotation.y=.35,nt.add(Q);const xt=ut(.09,.09,.85,10,yt,-.34,.38,-.12);xt.rotation.z=.28,nt.add(xt),S.add(nt)}function Dn(S,H,w,X,nt){const Q=new $t;Q.position.set(H,0,w),Q.add(ut(.24,.3,.16,8,j,0,.08,0)),Q.add(B(.18,2.55,.18,k,0,1.4,0));const xt=B(.12,.85,.12,ot,.32,.48,0);xt.rotation.z=.68,Q.add(xt);const St=new Ut(new di(.17,.16,4),k);St.position.set(0,2.75,0),Q.add(St),Q.add(B(.76,.055,.055,Jt,-.38,2.46,0));const dt=new Ut(new Tn(.22,.022,6,14,Math.PI*.85),Jt);dt.position.set(-.24,2.24,0),dt.rotation.z=.15,Q.add(dt);const W=-.68;Q.add(ut(.015,.015,.16,6,Jt,W,2.36,0,!1));const ht=new Ut(new di(.23,.18,4),jt);ht.position.set(W,2.24,0),Q.add(ht);const wt=ut(.16,.12,.32,4,new Ae({color:16765562}),W,2.02,0,!1);wt.rotation.y=Math.PI/4,Q.add(wt);const Zt=ut(.14,.09,.08,4,Jt,W,1.84,0,!1);if(Zt.rotation.y=Math.PI/4,Q.add(Zt),X){Q.add(B(.78,.3,.44,Vt,-.38,.15,.24));const He=Ht(null,4943420,.94,0),mn=Ht(null,13187890,.88,0);for(const[bn,Wn]of[[-.6,.24],[-.38,.22],[-.16,.26],[-.48,.34],[-.26,.16]]){const Is=new Ut(new hi(.14,1),He);Is.position.set(bn,.34,Wn),Q.add(Is);const ai=new Ut(new hi(.075,0),mn);ai.position.set(bn,.46,Wn),Q.add(ai)}}S.add(Q),gt(S,H-.68,2.02,w,16757324,X?4.8:2.8,X?10:7,.22,"yard",nt,wt)}function zi(S,H,w){const X=new $t;X.position.set(H,0,w),Et(X,0,0,0,1.15,1.05,.52);const nt=ut(.86,.92,.92,14,F,0,.46,0);nt.userData.station="well",$.push(nt),X.add(nt),X.add(ut(.94,.94,.12,14,j,0,.95,0)),X.add(ut(.72,.72,.06,12,Ht(null,2504770,.35,.05),0,.98,0,!1));for(const W of[-.74,.74])X.add(B(.12,1.48,.12,k,W,1.66,0));const Q=B(1.88,.08,.98,st,0,2.52,-.38);Q.rotation.x=-.62,X.add(Q);const xt=B(1.88,.08,.98,st,0,2.52,.38);xt.rotation.x=.62,X.add(xt);const St=ut(.06,.06,1.48,10,ot,0,1.72,0);St.rotation.z=Math.PI/2,X.add(St),X.add(ut(.014,.014,.46,6,Wt,0,1.46,0,!1));const dt=ut(.18,.14,.28,10,ot,0,1.18,0);dt.userData.station="well",$.push(dt),_.push({mesh:dt,baseY:1.18}),X.add(dt),S.add(X)}function Mn(S,H,w){const X=new $t;X.position.set(H,0,w),X.add(B(.62,.46,.52,ot,0,.23,0));const nt=B(.5,.38,.46,Wt,-.45,.19,.32);nt.rotation.y=.38,X.add(nt);const Q=new Ut(new Re(.28,10,8),Ht(null,11046760,.96,0));Q.scale.set(.95,1.15,.95),Q.position.set(.45,.28,.24),Q.castShadow=!0,X.add(Q),X.add(ut(.14,.16,.52,12,Tt,.78,.26,-.1)),X.add(ut(.09,.12,.14,10,Tt,.78,.58,-.1)),S.add(X)}{const S=pn.kitchen[0];U(S,"./sprites/props/window-base.webp",-3.55,pt+1.48,-4.06,1.18,1.38,0),Xt(S,0),qt(S,0),Xe(S,0),Ee(S,-5.25,pt,.95)}{const S=pn.kitchen[1];U(S,"./sprites/props/window-base.webp",-3.55,pt+1.48,-4.06,1.18,1.38,0),Xt(S,1),qt(S,1),Xe(S,1)}{const S=pn.kitchen[2];U(S,"./sprites/props/window-t2.webp",-3.55,pt+1.48,-4.06,1.24,1.44,0),Xt(S,2),qt(S,2),Xe(S,2),S.add(B(.05,.05,1.35,Jt,-6.34,pt+1.65,-2.55,!1));for(let w=0;w<3;w++){const X=-2.95+w*.4,nt=ut(.14-w*.015,.14-w*.015,.03,12,jt,-6.3,pt+1.38,X,!1);nt.rotation.z=Math.PI/2,S.add(nt),S.add(B(.03,.22,.03,Jt,-6.3,pt+1.54,X,!1))}for(const[w,X]of[[-5.75,-4.04],[-5.45,-4.04]]){const nt=new Ut(new di(.09,.34,7),Ft);nt.position.set(w,pt+1.72,X),S.add(nt)}S.add(B(.24,.05,.95,ot,-6.24,pt+1.15,-2.6)),[13191736,14393404,6061128,4943490].forEach((w,X)=>{S.add(ut(.045,.048,.13,8,Ht(null,w,.5,.05),-6.24,pt+1.24,-2.9+X*.2,!1))}),S.add(B(.56,.68,.04,O,-1.05,pt+1.62,-4.06,!0,!1,!1)),S.add(ut(.11,.13,.06,12,ie,-1.15,pt+.03,-2.75,!1)),S.add(ut(.11,.13,.06,12,se,-.88,pt+.03,-2.68,!1)),S.add(B(.45,.02,.85,Wt,-6.05,pt+.015,-.8,!1))}const Fn=new $t;Fn.position.set(.55,pt+.48,-.14),Fn.add(B(.38,.22,.28,Ct,-.14,.11,0)),Fn.add(B(.4,.04,.3,k,-.14,.23,0));const Ie=new $t;Ie.position.set(.24,0,.02),Ie.rotation.y=-.35,Ie.add(B(.22,.24,.2,_t,0,.12,0));const yn=B(.2,.03,.26,k,-.07,.27,0);yn.rotation.z=.58,Ie.add(yn);const Sn=B(.2,.03,.26,k,.07,.27,0);Sn.rotation.z=-.58,Ie.add(Sn),Fn.add(Ie),Fn.visible=!1,e.add(Fn);function rn(S){Fn.visible=S}const en=new $t;en.position.set(5.35,pt+.895,.8),e.add(en);const ri={wood:new $t,electronics:new $t,textile:new $t,items:new $t};for(const S of Object.values(ri))S.visible=!1,en.add(S);const oi=Ht(i.woodFurniture,14728582,.9,0),Ku=Ht(null,3107653,.7,.05),Ea=Ht(null,13073221,.5,.35),eh=Ht(null,9321266,.98,0),Ju=Ht(null,14206880,.98,0),ju=Ht(null,15853256,.9,0),Qu=Ht(null,8014376,.9,0),tf=Ht(null,9276036,.95,0),ef=new Ae({color:16762990}),nf=new Ae({color:16751164});{const S=ri.wood;S.add(B(.34,.035,.9,oi,-.22,.018,-.05)),S.add(B(.3,.035,.82,Wt,-.2,.053,-.02)),S.add(B(.26,.035,.7,oi,-.18,.088,0));const H=ut(.016,.018,.34,6,ot,.2,.02,.42,!1);H.rotation.x=Math.PI/2,S.add(H),S.add(B(.06,.05,.16,Jt,.2,.025,.6,!1)),S.add(B(.1,.018,.5,Tt,.22,.012,-.42,!1)),S.add(B(.09,.04,.13,k,.22,.022,-.7,!1))}{const S=ri.electronics;S.add(B(.42,.02,.34,Ku,-.12,.01,.02));for(const[nt,Q]of[[-.22,-.06],[-.08,.08],[0,-.04],[-.16,.1]])S.add(B(.05,.035,.04,Jt,nt,.035,Q,!1));S.add(ut(.035,.035,.06,10,Ea,-.02,.04,.12,!1)),S.add(B(.2,.12,.16,ot,.26,.06,-.36)),S.add(ut(.045,.045,.02,12,At,.26,.125,-.36,!1));const H=new Ut(new Tn(.06,.018,6,14),Ea);H.rotation.x=Math.PI/2,H.position.set(.24,.02,.3),S.add(H);const w=ut(.018,.022,.3,8,Tt,.2,.025,.02,!1);w.rotation.x=Math.PI/2,w.rotation.z=.5,S.add(w);const X=ut(.006,.012,.08,6,nf,.1,.025,-.12,!1);X.rotation.x=Math.PI/2,X.rotation.z=.5,S.add(X);for(const[nt,Q,xt]of[[-.3,.3,11549230],[-.26,.36,2899536],[-.2,.32,13937722]]){const St=ut(.008,.008,.22,5,Ht(null,xt,.8,0),nt,.012,Q,!1);St.rotation.x=Math.PI/2,St.rotation.z=nt*3,S.add(St)}}{const S=ri.textile;S.add(B(.46,.04,.4,eh,-.14,.02,-.02)),S.add(B(.42,.035,.36,eh,-.13,.057,-.01)),S.add(B(.36,.03,.3,Ju,-.12,.09,0)),S.add(ut(.05,.05,.12,12,ju,.24,.06,.32,!1)),S.add(ut(.065,.065,.012,12,ot,.24,.006,.32,!1)),S.add(ut(.065,.065,.012,12,ot,.24,.12,.32,!1)),S.add(ut(.045,.045,.1,12,Ea,.26,.05,-.36,!1));const H=B(.025,.008,.22,Tt,.2,.008,-.02,!1);H.rotation.y=.25,S.add(H);const w=B(.025,.008,.22,Tt,.24,.008,-.02,!1);w.rotation.y=-.25,S.add(w)}{const S=ri.items;S.add(ut(.085,.1,.03,10,At,-.12,.015,0,!1)),S.add(ut(.07,.07,.16,10,ef,-.12,.11,0,!1)),S.add(ut(.05,.09,.05,10,At,-.12,.215,0,!1));const H=new Ut(new Tn(.06,.008,5,12,Math.PI),At);H.position.set(-.12,.24,0),S.add(H);for(const[X,nt]of[[.36,.2],[.46,-.35]]){const Q=B(.5,.012,.06,Qu,.12,.008,X,!1);Q.rotation.y=nt,S.add(Q)}S.add(B(.12,.035,.3,tf,.22,.018,-.34,!1));const w=B(.035,.01,.26,Tt,.22,.04,-.36,!1);w.rotation.y=.15,S.add(w),S.add(B(.03,.025,.1,k,.25,.04,-.2,!1))}const os=new $t;os.visible=!1,e.add(os);const sf=Ht(i.woodFurniture,15123594,.92,0);Ht(null,14135930,.96,0);function Ls(S,H,w,X,nt=1){const Q=new Ut(new Tn(.038*nt,.011*nt,5,8,Math.PI*1.45),sf);Q.rotation.x=Math.PI/2,Q.rotation.z=X,Q.position.set(S,H,w),os.add(Q)}Ls(4.98,pt+.905,1.55,.5,1.05),Ls(5.08,pt+.905,1.42,1.7,.85),Ls(4.9,pt+.905,1.68,2.4,.75),Ls(4.42,pt+.028,1.22,.3,1.1),Ls(4.28,pt+.028,.98,1.4,.9),Ls(4.52,pt+.028,1.42,2.2,.8);const wa=new Ut(new da(.16,12),new Ae({color:14267772,transparent:!0,opacity:.38,depthWrite:!1}));wa.rotation.x=-Math.PI/2,wa.position.set(4.4,pt+.022,1.18),os.add(wa);const Ta=new Ut(new da(.11,12),new Ae({color:14729354,transparent:!0,opacity:.34,depthWrite:!1}));Ta.rotation.x=-Math.PI/2,Ta.position.set(5,pt+.898,1.52),os.add(Ta);let nh=!1,ih=!1;function rf(S){nh=S,S?(ih=!0,os.visible=!0):ih&&(os.visible=!0)}function of(S,H){for(const[w,X]of Object.entries(ri))X.visible=H&&w===S}const xr=new Map,sh=new I,rh=new Kt;xr.set("workbench",{id:"workbench",state:null,apply(){this.state=null;for(const S of Te)S.visible=!0},update(){}});function oh(S,H,w,X,nt,Q){const xt=new $t;xt.position.set(H,pt,w),xt.rotation.y=X,xt.visible=!1,e.add(xt);const St=new ua("player",i.contactShadow,.5);St.setFacingAngle(0,!0),St.setAnim("eat"),St.group.visible=!1,xt.add(St.group);const dt=new ua("erik",i.contactShadow,.52);dt.setFacingAngle(0,!0),dt.setAnim("eat"),dt.group.visible=!1,xt.add(dt.group),xr.set(S,{id:S,state:null,apply(W){const ht=W!==null;for(const wt of nt)wt.visible=!ht;for(const wt of Q)wt.visible=ht;if(xt.visible=ht,!W){St.group.visible=!1,dt.group.visible=!1;return}W.occupant==="player"?(St.group.visible=!0,dt.group.visible=!1,St.setAnim("eat")):(St.group.visible=!1,dt.group.visible=!0,dt.setAnim("eat"))},update(W,ht,wt){if(!this.state)return;const Zt=this.state.occupant==="player"?St:dt;Zt.group.getWorldPosition(sh);const He=wt(sh,rh);Zt.setLighting(rh,He,W),Zt.update(W,ht)}})}oh("table_seat_left",-4.53,.81,Math.PI/2-.12,ce,ae),oh("table_seat_right",-2.17,.81,-Math.PI/2+.12,ee,xe);function af(S,H){return S===H?!0:!S||!H?!1:S.occupant===H.occupant&&(S.variant??"")===(H.variant??"")}function lf(S,H){const w=S==="table_seat"?"table_seat_left":S,X=xr.get(w);X&&(af(X.state,H)||(X.state=H?{occupant:H.occupant,variant:H.variant}:null,X.apply(X.state)))}function cf(){const S={};for(const[H,w]of xr.entries())S[H]=w.state?{occupant:w.state.occupant,variant:w.state.variant}:null;return S}function hf(S,H,w){for(const X of xr.values())X.state&&X.update(S,H,w)}{const S=pn.workshop[0];Ge(S,0),Ee(S,.65,pt,1.1)}{const S=pn.workshop[1];Ge(S,1),S.add(B(1.06,.44,.46,Bt,.55,pt+.22,-.15)),S.add(B(1.12,.06,.5,ot,.55,pt+.46,-.15)),S.add(B(.84,.1,.05,k,.52,pt+1.24,-.46));for(const H of[1.22,1.36])S.add(ut(.05,.052,.26,8,Ft,H,pt+.13,-.08))}{const S=pn.workshop[2];Ge(S,2),be(S)}{const S=pn.bedroom[0];U(S,"./sprites/props/window-base.webp",1.3,pt+1.48,-4.06,1.16,1.36,0),U(S,"./sprites/props/window-base.webp",4.6,pt+1.48,-4.06,1.16,1.36,0),U(S,"./sprites/props/window-base.webp",6.36,pt+1.38,-2.3,1.08,1.28,-Math.PI/2),ne(S,0),Ee(S,.75,pt,-3.3)}{const S=pn.bedroom[1];U(S,"./sprites/props/window-base.webp",1.3,pt+1.48,-4.06,1.16,1.36,0),U(S,"./sprites/props/window-base.webp",4.6,pt+1.48,-4.06,1.16,1.36,0),U(S,"./sprites/props/window-base.webp",6.36,pt+1.38,-2.3,1.08,1.28,-Math.PI/2),ne(S,1),Ke(S,1)}{const S=pn.bedroom[2];U(S,"./sprites/props/window-t2.webp",1.3,pt+1.48,-4.06,1.22,1.42,0),U(S,"./sprites/props/window-t2.webp",4.6,pt+1.48,-4.06,1.22,1.42,0),U(S,"./sprites/props/window-t2.webp",6.36,pt+1.38,-2.3,1.12,1.32,-Math.PI/2),ne(S,2),Ke(S,2)}{const S=pn.yard[1];Dn(S,1.15,5.2,!1,1),S.add(B(1.5,.08,.42,ot,.5,.44,2.72)),S.add(B(.12,.44,.36,k,-.1,.22,2.72)),S.add(B(.12,.44,.36,k,1.1,.22,2.72));const H=B(1.5,.85,.95,j,-9.8,.425,-2);H.userData.station="utekok",V.push(H),S.add(H),S.add(ut(.11,.12,1.5,10,Jt,-10.1,1.55,-2.2)),S.add(B(1.6,1.25,1.4,Rt,9.6,.625,-1.8));const w=new Ut(new di(1.42,.78,4),st);w.rotation.y=Math.PI/4,w.position.set(9.6,1.62,-1.8),w.castShadow=!0,S.add(w),xi(S,8.2,-.4,0,!1,.92),xi(S,9.3,.1,1,!0,.88),xi(S,10.2,-.6,2,!1,.86),S.add(B(2.1,.35,1.05,k,8.8,.175,4.4)),S.add(B(1.9,.37,.88,Ht(null,4930348,.96,0),8.8,.18,4.4,!1))}{const S=pn.yard[2];Dn(S,1.15,5.2,!0,2),zi(S,-9.4,4.6),Mn(S,-3.4,5.3),S.add(B(1.6,.08,.45,ot,.5,.46,2.75)),S.add(B(1.6,.42,.08,ot,.5,.72,2.55)),S.add(B(.12,.46,.38,k,-.15,.23,2.75)),S.add(B(.12,.46,.38,k,1.15,.23,2.75));const H=B(2.1,.95,1.35,F,-9.8,.475,-2);H.userData.station="utekok",V.push(H),S.add(H),vt(S,-9.3,1.28,-2,4,.08,1.1,!1,"utekok"),vt(S,-10.1,3.6,-2.2,5,.16,2.2,!0,"utekok"),te(S,-9.8,.55,-1.25,1.3);const w=B(.45,.25,.05,new Ae({color:16749112}),-9.8,.5,-1.31,!1,!1,!1);S.add(w),gt(S,-9.8,1.1,-1.2,16747318,3.6,7.6,.42,"yard",2,w),S.add(ut(.24,.2,.3,12,jt,-9.3,1.1,-2));for(const[dt,W]of[[-11,-3.1],[-8.5,-3.1],[-11,-.9],[-8.5,-.9]])S.add(B(.14,2.35,.14,k,dt,1.175,W));const X=B(3,.16,2.8,st,-9.75,2.4,-2);X.rotation.z=.06,S.add(X),S.add(ut(.13,.14,1.2,10,Jt,-10.1,2.95,-2.2)),S.add(B(2,1.6,1.5,k,-9,.8,-5)),S.add(B(2.3,.15,1.8,st,-9,1.68,-5)),S.add(B(2.2,1.45,1.75,Rt,9.6,.725,-2));const nt=new Ut(new di(1.9,.92,4),st);nt.rotation.y=Math.PI/4,nt.position.set(9.6,1.9,-2),nt.castShadow=!0,S.add(nt);const Q=B(.45,.08,.9,ot,9.6,.25,-.82);Q.rotation.x=.45,S.add(Q),xi(S,7.8,-.5,0,!1,.96),xi(S,9.1,.2,1,!0,.9),xi(S,10.6,.5,2,!1,.92),xi(S,8.7,.95,3,!0,.86);for(const[dt,W]of[[8.8,3.6],[9.4,5.4]]){S.add(B(2.3,.4,1.15,k,dt,.2,W)),S.add(B(2.1,.42,.98,Ht(null,4930348,.96,0),dt,.21,W,!1));for(let ht=-1;ht<=1;ht++){const wt=new Ut(new hi(.24,0),Ht(null,6061128,.92,0));wt.position.set(dt+ht*.65,.52,W),wt.scale.set(1.1,.78,1),S.add(wt)}}for(const dt of[7.8,9.8])S.add(B(.08,1.4,.08,ot,dt,.7,2.95));S.add(B(2.1,.06,.06,ot,8.8,1.32,2.95)),S.add(ut(.14,.16,.34,12,Tt,7.2,.17,4.1));const xt=ut(.02,.035,.32,8,Tt,7.42,.25,4.1,!1);xt.rotation.z=-.8,S.add(xt);for(const[dt,W,ht]of[[2.85,3.5,.42],[2.45,4.5,.38],[2.75,5.5,.44],[2.25,6.5,.4]])S.add(ut(ht,ht*1.05,.05,9,F,dt,.025,W,!1));const St=[15123277,13193796,15262416,9282768];for(const[dt,W,ht]of[[-5.6,3.2,0],[-4.9,3.5,1],[5.8,3.3,2],[6.4,3.1,0],[7.3,2.6,3],[-7.2,1.8,0]]){const wt=new Ut(new hi(.15,0),Ft);wt.position.set(dt,.08,W),wt.scale.set(1.2,.65,1.2),S.add(wt);const Zt=new Ut(new hi(.06,0),Ht(null,St[ht],.9,0));Zt.position.set(dt,.17,W),S.add(Zt)}for(let dt=0;dt<3;dt++)for(let W=0;W<5;W++){const ht=ut(.055,.058,.48,8,Y,-5.8+W*.13,.12+dt*.11,2.55);ht.rotation.x=Math.PI/2,S.add(ht)}}const Mr=new $t;Mr.visible=!1,e.add(Mr);const yr=new $t;yr.position.set(-7.5,.08,6);const io=new bu;io.moveTo(0,0);const df=8.4,ah=.38;io.absarc(0,0,df,-ah,ah,!1),io.lineTo(0,0);const Aa=new Wc(io,18);Aa.rotateX(-Math.PI/2);const uf=new Ut(Aa,new Ae({color:15100482,transparent:!0,opacity:.24,side:Rn,depthWrite:!1}));yr.add(uf);const ff=new p0(new Su(Aa),new kc({color:16027752,transparent:!0,opacity:.75}));yr.add(ff),Mr.add(yr);const pf=new Ae({color:6731992,transparent:!0,opacity:.55,side:Rn,depthWrite:!1});for(const[S,H]of[[-4.8,2.6],[.5,3.3],[6.8,2.8],[-7.2,-1.8]]){const w=new Ut(new eo(.45,.62,18),pf);w.rotation.x=-Math.PI/2,w.position.set(S,.09,H),Mr.add(w)}function Sr(S,H){pn[S].forEach((w,X)=>{w.visible=X===H}),S==="kitchen"?(oe.map=H===0?N:H===1?A:b,oe.needsUpdate=!0,tt.map=H===0?L:P,tt.needsUpdate=!0):S==="bedroom"?(ve.map=H===0?N:H===1?A:D,ve.needsUpdate=!0,ct.map=H===0?L:P,ct.needsUpdate=!0):S==="workshop"&&(z.map=H===0?N:H===1?A:K,z.needsUpdate=!0,Lt.map=H===0?N:H===1?A:Z,Lt.needsUpdate=!0,zt.map=H===0?L:P,zt.needsUpdate=!0)}Sr("kitchen",0),Sr("workshop",0),Sr("bedroom",0),Sr("yard",0);function mf(S){ft.map=S?i.winterTerrain:i.summerTerrain,ft.needsUpdate=!0,lt.map=S?i.snowFoliage:i.birchFoliage,lt.needsUpdate=!0,mt.map=S?i.snowSpruce:i.spruceFoliage,mt.needsUpdate=!0,st.map=S?i.snowRoof:i.roofShingle,st.needsUpdate=!0,un.color.setHex(S?14279656:7307854),Ze.map=S?We:he,Ze.needsUpdate=!0}const so=38,ro=new Float32Array(so*3),lh=new Float32Array(so);for(let S=0;S<so;S++)ro[S*3]=(Math.random()-.5)*11.5,ro[S*3+1]=pt+.5+Math.random()*1.9,ro[S*3+2]=-3.6+Math.random()*5.2,lh[S]=Math.random()*Math.PI*2;const Ra=new $e;Ra.setAttribute("position",new Un(ro,3));const ch=new ha({color:16774096,size:.09,transparent:!0,opacity:.55,depthWrite:!1}),gf=new _c(Ra,ch);e.add(gf);const oo=18,ao=new Float32Array(oo*3),Mi=new Float32Array(oo*3);for(let S=0;S<oo;S++)Mi[S*3]=(Math.random()-.5)*18,Mi[S*3+1]=.5+Math.random()*1.8,Mi[S*3+2]=3+Math.random()*5.5,ao[S*3]=Mi[S*3],ao[S*3+1]=Mi[S*3+1],ao[S*3+2]=Mi[S*3+2];const Ca=new $e;Ca.setAttribute("position",new Un(ao,3));const hh=new ha({color:16770168,size:.16,transparent:!0,opacity:0,blending:sa,depthWrite:!1}),_f=new _c(Ca,hh);e.add(_f);const dh=new Kt,vf=new Kt(13124630),xf=new Kt(16743726),Mf=new Kt(15232040),yf=new Kt(16753738),Sf=new Kt(15119450),bf=new Kt(16773286),Vn=new $t;Vn.position.set(-3.35,pt+.76,.78),Vn.visible=!1;const uh=Ht(null,13136942,.75,0),Ef=Ht(null,15918799,.72,.05),Pa=new Ut(new Re(.145,12,10),ie);Pa.scale.set(1,.72,1),Pa.position.set(.08,.09,-.06),Vn.add(Pa),Vn.add(ut(.11,.11,.03,12,uh,.08,.16,-.06,!1));for(const[S,H]of[[-.42,.02],[.42,.06]]){Vn.add(ut(.115,.072,.08,12,Ef,S,.042,H)),Vn.add(ut(.095,.095,.018,12,uh,S,.076,H,!1));const w=B(.16,.016,.026,ot,S+.08,.09,H+.05,!1);w.rotation.y=.45,w.rotation.z=.18,Vn.add(w)}vt(Vn,-.42,.14,.02,3,.055,.62,!1,"served-meal"),vt(Vn,.08,.22,-.06,3,.062,.72,!1,"served-meal"),vt(Vn,.42,.14,.06,3,.052,.58,!1,"served-meal"),e.add(Vn);function wf(S){Vn.visible=S}function Tf(S){x=S}function Af(S){E=S,Ze.color.setRGB(1-S*.65,1-S*.62,1-S*.45),dh.setRGB(1-S*.55,.98-S*.48,.95-S*.3);for(const H of r)H.mesh.material.color.copy(dh);ch.opacity=(1-S)*.52,hh.opacity=S*.85;for(const H of v)H.material.opacity=S*.55}function Rf(S,H){for(const W of r)W.mesh.quaternion.copy(H.quaternion),W.mesh.position.y=W.baseY+Math.max(0,Math.sin(S*4.2+W.phase))*.04;for(const W of o)W.group.rotation.z=Math.sin(S*.9+W.phase)*.018,W.group.rotation.x=Math.cos(S*.7+W.phase)*.012;for(const W of a)W.group.rotation.z=Math.sin(S*1.3+W.phase)*.035;for(const W of s){if(W.zone!=="workshop"||!W.glowMesh)continue;const ht=W.glowMesh.material;W.glowMesh.userData.baseGlow||(W.glowMesh.userData.baseGlow=ht.color.clone(),W.glowMesh.userData.baseScale=W.glowMesh.scale.x);const wt=W.glowMesh.userData.baseGlow,Zt=W.glowMesh.userData.baseScale;if(nh){const He=.5+.5*Math.sin(S*3.4);ht.color.copy(wt).lerp(new Kt(1,.92,.62),.18+He*.28),W.glowMesh.scale.setScalar(Zt*(1+He*.08))}else ht.color.copy(wt),W.glowMesh.scale.setScalar(Zt)}const w=x.has("stove"),X=x.has("utekok"),nt=x.has("radio"),Q=x.has("well");g+=((w?1:0)-g)*.08,u+=((X?1:0)-u)*.08;const xt=.5+.5*Math.sin(S*4.2);h&&h.color.copy(vf).lerp(xf,Math.min(1,g*.82+xt*.18)),c&&c.color.copy(Mf).lerp(yf,Math.min(1,g*.72+xt*.2));const St=x.has("counter");for(const W of f)W.mesh.position.y=W.baseY+(St?Math.abs(Math.sin(S*13))*.065:0),W.mesh.rotation.z=St?Math.sin(S*13)*.22:0;for(const W of d)W.mesh.position.y=W.baseY+(g>.05?Math.abs(Math.sin(S*14))*.016*g:0);const dt=nt?.45+.55*(.5+.5*Math.sin(S*6.5)):.15;for(const W of m)W.color.copy(Sf).lerp(bf,dt);for(const W of _){const ht=W.baseY+(Q?Math.sin(S*3.8)*.16:0);W.mesh.position.y+=(ht-W.mesh.position.y)*.12}for(const W of l){const ht=W.tag==="base-stove"||W.tag==="t1-stove"||W.tag==="t2-stove"?g:W.tag==="utekok"?u:0,wt=W.tag==="served-meal"?.22:0,Zt=(S*(W.speed+ht*.1)+W.phase)%1;W.mesh.position.set(W.baseX+Math.sin(Zt*Math.PI*2+W.phase*6)*.14*Zt,W.baseY+Zt*W.maxRise*(1+ht*.25),W.baseZ+Math.cos(Zt*Math.PI*2+W.phase*5)*.08*Zt);const He=(.65+Zt*1.35)*(1+ht*.28);W.mesh.scale.setScalar(He),W.mesh.material.opacity=Math.sin(Zt*Math.PI)*(W.baseOpacity+ht*.18+wt)}if(E<.95){const W=Ra.attributes.position;for(let ht=0;ht<so;ht++)W.setY(ht,pt+.55+(lh[ht]+S*.08)%1.8);W.needsUpdate=!0}if(E>.05){const W=Ca.attributes.position;for(let ht=0;ht<oo;ht++)W.setXYZ(ht,Mi[ht*3]+Math.sin(S*.8+ht*1.7)*.55,Mi[ht*3+1]+Math.sin(S*1.5+ht*2.3)*.28,Mi[ht*3+2]+Math.cos(S*.7+ht*1.3)*.45);W.needsUpdate=!0}}const Cf=[{id:"counter",zone:"kitchen",minTier:0,label:"Kitchen Counter",actionLabel:()=>"Prepare Meal",activeToast:()=>"Chopping ingredients at the counter",coldMessage:"Kitchen counter",verb:"chop",icon:"chop",standPos:{x:-2.42,z:-2.28},faceTarget:{x:-2.05,z:-3.55},iconPos:{x:-2.15,y:2.45,z:-3.45},hitMeshes:vr,occupantId:null},{id:"stove",zone:"kitchen",minTier:0,label:"Stove",actionLabel:()=>"Prepare Meal",activeToast:S=>S===0?"Cooking over the low stove embers":S===1?"Cooking at the hearth stove":"Cooking at the cozy stove",coldMessage:"Stove embers",verb:"cook",icon:"pot",standPos:{x:-4.22,z:-2.18},faceTarget:{x:-4.75,z:-3.45},iconPos:{x:-4.65,y:2.55,z:-3.35},hitMeshes:Ps,occupantId:null},{id:"table_serve",zone:"kitchen",minTier:0,label:"Kitchen Table",actionLabel:()=>"Serve Meal",activeToast:()=>"Meal served on the kitchen table!",coldMessage:"Kitchen table",verb:"warm",icon:"meal",standPos:{x:-3.35,z:-.25},faceTarget:{x:-3.35,z:.78},iconPos:{x:-3.35,y:2.15,z:.78},hitMeshes:no,occupantId:null},{id:"table_seat_left",zone:"kitchen",minTier:0,label:"Kitchen Chair (Left)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-4.46,z:.78},faceTarget:{x:-3.35,z:.78},iconPos:{x:-4.12,y:2.35,z:.78},hitMeshes:[],occupantId:null},{id:"table_seat_right",zone:"kitchen",minTier:0,label:"Kitchen Chair (Right)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-2.24,z:.78},faceTarget:{x:-3.35,z:.78},iconPos:{x:-2.58,y:2.35,z:.78},hitMeshes:[],occupantId:null},{id:"workbench",zone:"workshop",minTier:1,label:"Workbench",actionLabel:()=>"Tinker at Bench",activeToast:()=>"Sawing & crafting at the workbench",coldMessage:"Battered sawhorse — upgrade Workshop to T1 to craft",verb:"tinker",icon:"tools",standPos:{x:4.18,z:1.08},faceTarget:{x:5.25,z:.85},iconPos:{x:5.05,y:2.45,z:.72},hitMeshes:T,occupantId:null},{id:"hall_storage",zone:"workshop",minTier:1,label:"Hallway Chest",actionLabel:()=>"Store Crafted Goods",activeToast:()=>"Storing finished woodworking on the hall chest",coldMessage:"Upgrade Workshop to T1 to store crafted goods",verb:"warm",icon:"tools",standPos:{x:.72,z:1.02},faceTarget:{x:.55,z:-.15},iconPos:{x:.55,y:2.15,z:-.15},hitMeshes:[],occupantId:null},{id:"radio",zone:"bedroom",minTier:1,label:"Vintage Radio",actionLabel:()=>"Tune Radio",activeToast:()=>"Tuning the Swedish shortwave radio",coldMessage:"No radio yet — upgrade Bedroom to T1",verb:"radio",icon:"radio",standPos:{x:1.72,z:-2.42},faceTarget:{x:1.15,z:-3.35},iconPos:{x:1.25,y:2.48,z:-3.35},hitMeshes:G,occupantId:null},{id:"bed",zone:"bedroom",minTier:0,label:"Bed",actionLabel:()=>"Rest by Bed",activeToast:()=>"Taking a quiet breather",coldMessage:"Simple floor mattress",verb:"rest",icon:"rest",standPos:{x:3.35,z:-2.15},faceTarget:{x:4.7,z:-3.05},iconPos:{x:4.4,y:2.15,z:-3},hitMeshes:q,occupantId:null},{id:"well",zone:"yard",minTier:2,label:"Stone Well",actionLabel:()=>"Draw Water",activeToast:()=>"Drawing fresh water from the stone well",coldMessage:"Upgrade Yard to T2 to build the stone well",verb:"warm",icon:"water",standPos:{x:-7.95,z:4.65},faceTarget:{x:-9.4,z:4.6},iconPos:{x:-9.4,y:3.15,z:4.6},hitMeshes:$,occupantId:null},{id:"utekok",zone:"yard",minTier:1,label:"Outdoor Kitchen",actionLabel:()=>"Cook Outdoors",activeToast:()=>"Simmering soup at the outdoor kitchen",coldMessage:"Upgrade Yard to T1 to build the outdoor kitchen",verb:"cook",icon:"pot",standPos:{x:-8.15,z:-1.65},faceTarget:{x:-9.8,z:-2},iconPos:{x:-9.6,y:2.75,z:-2},hitMeshes:V,occupantId:null}],Pf={kitchen:new I(-3.5,1,-1),workshop:new I(4.5,1,.8),bedroom:new I(3.2,1,-2.5),yard:new I(.5,.8,5.2)};return{root:e,walkableMeshes:n,anchors:Cf,warmLights:s,tacticalGroup:Mr,sightConePivot:yr,setZoneTier:Sr,setSnow:mf,setNight:Af,setActiveStations:Tf,setMealServed:wf,setCraftStored:rn,setCraftCategoryProps:of,setWorkbenchCrafting:rf,setStationOccupied:lf,getStationStates:cf,updateStationStates:hf,updateProps:Rf,zoneCenters:Pf}}const Fu=["table_seat_left","table_seat_right"];function zn(i){return i==="table_seat"||i==="table_seat_left"||i==="table_seat_right"}const er={wood:{id:"wood",shortLabel:"Trä",label:"Trä & Snickeri",icon:"🪚",benchPropHint:"Plankor, hammare & såg",animKey:"craft_wood",xp:24,rewardText:"Virke",startToast:"Går till hyvelbänken för att snickra...",workToast:"Hamrar & sågar vid hyvelbänken",carryToast:"Bär färdigt snickeri till hallkistan...",doneToast:"Snickeri klart & undanställt!"},electronics:{id:"electronics",shortLabel:"Elektronik",label:"Elektronik",icon:"📻",benchPropHint:"Kretskort, radiodelar & lödkolv",animKey:"craft_electronics",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att löda elektronik...",workToast:"Löder & kopplar radiodelar vid bänken",carryToast:"Bär den färdiga elektroniken till hallkistan...",doneToast:"Elektronik klar & undanställd!"},textile:{id:"textile",shortLabel:"Kläder",label:"Kläder & Textil",icon:"🧵",benchPropHint:"Vikt ylletyg & trådrulle",animKey:"craft_textile",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att sy kläder...",workToast:"Syr & lappar tyg vid bänken",carryToast:"Bär de färdiga kläderna till hallkistan...",doneToast:"Kläder klara & undanställda!"},items:{id:"items",shortLabel:"Prylar",label:"Prylar & Verktyg",icon:"🏮",benchPropHint:"Lykta, läderremmar & bryne",animKey:"craft_items",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att fixa prylar...",workToast:"Sätter ihop & slipar prylar vid bänken",carryToast:"Bär de färdiga prylarna till hallkistan...",doneToast:"Prylar klara & undanställda!"}},Jv=["wood","electronics","textile","items"];function Ou(i){return i==="wood"||i==="electronics"||i==="textile"||i==="items"}function Yo(i,t,e){var h;const n=e==null?void 0:e.tier,s=e==null?void 0:e.anchor,r=(e==null?void 0:e.baseId)??(s==null?void 0:s.baseId)??"bondgarden",o=(e==null?void 0:e.buildingId)??(s==null?void 0:s.buildingId)??((s==null?void 0:s.zone)==="yard"?"yard":"torp");if(n!==void 0&&((h=s==null?void 0:s.animOverrides)!=null&&h[n])){const c=s.animOverrides[n];if(t.has(c))return c}if(n!==void 0){const c=`${r}_${o}_${i}_t${n}`;if(t.has(c))return c}const a=`${o}_${i}`;if(t.has(a))return a;const l=e==null?void 0:e.craftCategory;if(i==="tinker"&&l){if(n!==void 0){const f=`${r}_${o}_craft_${l}_t${n}`;if(t.has(f))return f}const c=`${o}_craft_${l}`;if(t.has(c))return c;const d=`craft_${l}`;if(t.has(d))return d}return i==="chop"&&t.has("chop")?"chop":i==="tinker"&&t.has("craft_wood")?"craft_wood":i==="cook"&&t.has("cook")?"cook":i==="tinker"&&t.has("craft")?"craft":i==="radio"&&t.has("radio")?"radio":i==="eat"&&t.has("eat")?"eat":"idle"}function Cd(i){return i.faceTarget.x<i.standPos.x-.05}function jv(i){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,34,64,64,60);if(n.addColorStop(0,"rgba(255, 224, 158, 0.42)"),n.addColorStop(1,"rgba(255, 224, 158, 0)"),e.fillStyle=n,e.beginPath(),e.arc(64,64,60,0,Math.PI*2),e.fill(),e.fillStyle="#f6ecd6",e.strokeStyle="#4a321f",e.lineWidth=4.5,e.beginPath(),e.arc(64,58,39,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="rgba(168, 126, 76, 0.45)",e.lineWidth=2,e.beginPath(),e.arc(64,58,33,0,Math.PI*2),e.stroke(),e.lineCap="round",e.lineJoin="round",i==="chop")e.fillStyle="#c89b62",e.strokeStyle="#4a301a",e.lineWidth=3,e.beginPath(),e.roundRect(42,62,44,16,4),e.fill(),e.stroke(),e.fillStyle="#d96b27",e.beginPath(),e.arc(54,62,5,0,Math.PI*2),e.fill(),e.fillStyle="#5c8c42",e.beginPath(),e.arc(64,61,4.5,0,Math.PI*2),e.fill(),e.fillStyle="#cbd2d6",e.strokeStyle="#3b2818",e.beginPath(),e.moveTo(54,54),e.lineTo(79,40),e.lineTo(82,46),e.lineTo(58,59),e.closePath(),e.fill(),e.stroke();else if(i==="meal"){e.fillStyle="#b95c34",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.arc(64,58,20,0,Math.PI),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#e09b4a",e.beginPath(),e.ellipse(64,58,19,6,0,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=2.8;for(const r of[56,65,73])e.beginPath(),e.moveTo(r,48),e.quadraticCurveTo(r-3,41,r+2,35),e.stroke()}else if(i==="pot"||i==="warm"){e.fillStyle="#b96534",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.roundRect(44,56,40,22,7),e.fill(),e.stroke(),e.beginPath(),e.moveTo(41,56),e.lineTo(87,56),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=3;for(const r of[54,64,74])e.beginPath(),e.moveTo(r,49),e.quadraticCurveTo(r-4,42,r+2,35),e.stroke()}else if(i==="tools")e.strokeStyle="#5a3a22",e.lineWidth=5,e.beginPath(),e.moveTo(47,74),e.lineTo(75,46),e.stroke(),e.fillStyle="#6b6762",e.strokeStyle="#3b2818",e.lineWidth=3,e.save(),e.translate(73,48),e.rotate(Math.PI/4),e.beginPath(),e.roundRect(-13,-7,26,13,3),e.fill(),e.stroke(),e.restore(),e.strokeStyle="#c28d4b",e.lineWidth=3,e.beginPath(),e.arc(54,46,7,.3,Math.PI*1.6),e.stroke();else if(i==="radio"){e.fillStyle="#c97b2c",e.beginPath(),e.arc(64,66,6,0,Math.PI*2),e.fill(),e.strokeStyle="#8c521c",e.lineWidth=3.4;for(const r of[14,23,31])e.beginPath(),e.arc(64,66,r,-Math.PI*.78,-Math.PI*.22),e.stroke()}else i==="water"?(e.fillStyle="#5b96b8",e.strokeStyle="#2d4b5e",e.lineWidth=3.2,e.beginPath(),e.moveTo(64,34),e.bezierCurveTo(80,54,82,74,64,77),e.bezierCurveTo(46,74,48,54,64,34),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.65)",e.beginPath(),e.ellipse(58,58,3.5,6,-.3,0,Math.PI*2),e.fill()):i==="rest"&&(e.fillStyle="#73829e",e.strokeStyle="#364154",e.lineWidth=3,e.beginPath(),e.arc(60,58,17,.4,Math.PI*1.75),e.quadraticCurveTo(54,58,66,44),e.fill(),e.stroke(),e.fillStyle="#524030",e.font="bold 20px Georgia, serif",e.fillText("z",72,54));const s=new ys(t);return s.colorSpace=ke,s.needsUpdate=!0,s}class Qv{constructor(){Gt(this,"fxGroup",new $t);Gt(this,"anchors",new Map);Gt(this,"iconSprites",new Map);Gt(this,"iconTextures",new Map);Gt(this,"particles",[]);Gt(this,"radioRings",[]);Gt(this,"sawdustGeo",new sn(.055,.025,.035));Gt(this,"dropletGeo",new Re(.042,6,5));Gt(this,"ringGeo",new eo(.1,.145,22));Gt(this,"fxTimers",{counter:0,workbench:0,radio:0,well:0});Gt(this,"craftCategory","wood")}setCraftCategory(t){this.craftCategory=t}register(t){this.anchors.set(t.id,t);let e=this.iconTextures.get(t.icon);e||(e=jv(t.icon),this.iconTextures.set(t.icon,e));const n=new Bc({map:e,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),s=new mu(n);s.position.set(t.iconPos.x,t.iconPos.y,t.iconPos.z),s.scale.set(.68,.68,1),s.renderOrder=10,this.fxGroup.add(s),this.iconSprites.set(t.id,s)}get(t){return this.anchors.get(t)}all(){return[...this.anchors.values()]}isUnlocked(t,e){const n=this.anchors.get(t);return n?e[n.zone]>=n.minTier:!1}reserve(t,e){const n=this.anchors.get(t);return!n||n.occupantId&&n.occupantId!==e?!1:(this.releaseByOccupant(e),n.occupantId=e,!0)}releaseByOccupant(t){for(const e of this.anchors.values())e.occupantId===t&&(e.occupantId=null)}getAnchorOf(t){for(const e of this.anchors.values())if(e.occupantId===t)return e;return null}getActiveStationIds(){const t=new Set;for(const e of this.anchors.values())e.occupantId&&t.add(e.id);return t}pickNpcAnchor(t,e,n){const s=[];for(const r of n){const o=this.anchors.get(r);o&&(e[o.zone]<o.minTier||o.occupantId&&o.occupantId!==t||s.push(o))}return s.length===0?null:s[Math.floor(Math.random()*s.length)]}update(t,e,n){for(const l of this.anchors.values()){const h=this.iconSprites.get(l.id);if(!h)continue;const c=l.occupantId!==null&&n[l.zone]>=l.minTier,d=h.material,f=c?.94:0;d.opacity+=(f-d.opacity)*Math.min(1,t*7),h.visible=d.opacity>.02,h.visible&&(h.position.y=l.iconPos.y+Math.sin(e*3.1+l.iconPos.x)*.09)}const s=this.anchors.get("counter");if(s&&s.occupantId&&n[s.zone]>=s.minTier&&(this.fxTimers.counter+=t,this.fxTimers.counter>=.22)){this.fxTimers.counter=0;const l=[14709803,6066498,15913364];for(let h=0;h<2;h++){const c=new Ae({color:l[Math.floor(Math.random()*l.length)],transparent:!0,opacity:.94}),d=new Ut(this.sawdustGeo,c);d.position.set(s.faceTarget.x+(Math.random()-.5)*.45,1.22,s.faceTarget.z+(Math.random()-.5)*.28),this.fxGroup.add(d),this.particles.push({mesh:d,vel:new I((Math.random()-.5)*.9,.85+Math.random()*.55,(Math.random()-.5)*.6),age:0,maxAge:.55+Math.random()*.2,kind:"sawdust"})}}const r=this.anchors.get("workbench");if(r&&r.occupantId&&n[r.zone]>=r.minTier&&(this.fxTimers.workbench+=t,this.fxTimers.workbench>=.24)){this.fxTimers.workbench=0;for(let l=0;l<2;l++){const h=r.occupantId==="erik"?"wood":this.craftCategory,c={wood:[15056514,13211220],electronics:[16757575,16769162],textile:[14272419,11030591],items:[14212578,11569738]},d=new Ae({color:c[h][l%2],transparent:!0,opacity:.92}),f=new Ut(h==="electronics"?this.dropletGeo:this.sawdustGeo,d);h==="electronics"&&f.scale.setScalar(.55+Math.random()*.35),f.position.set(r.faceTarget.x+(Math.random()-.5)*.7,1.15,r.faceTarget.z+(Math.random()-.5)*.4),f.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.fxGroup.add(f),this.particles.push({mesh:f,vel:h==="electronics"?new I((Math.random()-.5)*1.4,1.3+Math.random()*.8,(Math.random()-.5)*1):new I((Math.random()-.5)*1.1,.9+Math.random()*.65,(Math.random()-.5)*.8),age:0,maxAge:h==="electronics"?.4+Math.random()*.2:.65+Math.random()*.25,kind:"sawdust"})}}const o=this.anchors.get("radio");if(o&&o.occupantId&&n[o.zone]>=o.minTier&&(this.fxTimers.radio+=t,this.fxTimers.radio>=.45)){this.fxTimers.radio=0;const l=new Ae({color:16766586,transparent:!0,opacity:.85,side:Rn,depthWrite:!1}),h=new Ut(this.ringGeo,l);h.position.set(o.faceTarget.x,1.55,o.faceTarget.z+.08),h.rotation.x=-.35,this.fxGroup.add(h),this.particles.push({mesh:h,vel:new I(0,.32,.05),age:0,maxAge:1.05,kind:"ring"})}const a=this.anchors.get("well");if(a&&a.occupantId&&n[a.zone]>=a.minTier&&(this.fxTimers.well+=t,this.fxTimers.well>=.28)){this.fxTimers.well=0;for(let l=0;l<2;l++){const h=new Ae({color:10147051,transparent:!0,opacity:.88}),c=new Ut(this.dropletGeo,h);c.position.set(a.faceTarget.x+(Math.random()-.5)*.45,1.15,a.faceTarget.z+(Math.random()-.5)*.45),this.fxGroup.add(c),this.particles.push({mesh:c,vel:new I((Math.random()-.5)*.8,1.15+Math.random()*.55,(Math.random()-.5)*.8),age:0,maxAge:.65,kind:"droplet"})}}for(let l=this.particles.length-1;l>=0;l--){const h=this.particles[l];if(h.age+=t,h.age>=h.maxAge){this.fxGroup.remove(h.mesh),h.mesh.material.dispose(),this.particles.splice(l,1);continue}const c=h.age/h.maxAge;h.mesh.position.addScaledVector(h.vel,t),h.kind==="sawdust"||h.kind==="droplet"||h.kind==="chop"?h.vel.y-=3.6*t:h.kind==="ring"&&h.mesh.scale.setScalar(1+c*2.8),h.mesh.material.opacity=Math.max(0,(1-c)*.9)}}}const t2={kitchen:{minX:-5.55,maxX:-1.15,minZ:-3.05,maxZ:1.42},bedroom:{minX:.25,maxX:5.45,minZ:-3.05,maxZ:-1.28},workshop:{minX:.25,maxX:5.35,minZ:.92,maxZ:1.48}},js={minX:-.55,maxX:1.68,minZ:-.75,maxZ:.88},Bu=[{name:"workshop-north-wall-east",rect:{minX:3.05,maxX:6.65,minZ:-.95,maxZ:.78}},{name:"workshop-north-wall-west",rect:{minX:-.65,maxX:1.75,minZ:-.95,maxZ:.78}},{name:"kitchen-divider-south",rect:{minX:-1.02,maxX:.08,minZ:-.92,maxZ:2.35}},{name:"kitchen-divider-north",rect:{minX:-1.02,maxX:.08,minZ:-4.35,maxZ:-2.28}},{name:"ext-north-wall",rect:{minX:-6.65,maxX:6.65,minZ:-4.55,maxZ:-3.22}},{name:"ext-east-wall",rect:{minX:5.65,maxX:6.85,minZ:-4.35,maxZ:2.35}},{name:"ext-south-wall-west",rect:{minX:-6.95,maxX:2.25,minZ:1.65,maxZ:3.78}},{name:"ext-south-wall-east",rect:{minX:3.55,maxX:6.95,minZ:1.65,maxZ:3.78}}],jn={minX:-6.95,maxX:6.95,minZ:-4.65,maxZ:3.85},e2={minX:-12,maxX:11.8,minZ:-7.5,maxZ:9},n2=[{id:"kitchen-bedroom",a:"kitchen",b:"bedroom",pointA:{x:-1.25,z:-1.65},mid:{x:-.5,z:-1.65},pointB:{x:.32,z:-1.65}},{id:"bedroom-workshop",a:"bedroom",b:"workshop",pointA:{x:2.4,z:-1.32},mid:{x:2.4,z:-.6},pointB:{x:2.4,z:.96}},{id:"kitchen-yard",a:"kitchen",b:"yard",pointA:{x:-5.55,z:-.8},mid:{x:-6.5,z:-.8},pointB:{x:-7.5,z:-.8}},{id:"workshop-yard",a:"workshop",b:"yard",pointA:{x:2.9,z:1.45},mid:{x:2.9,z:2.2},pointB:{x:2.9,z:3.92}}];function fa(i,t){return i.x>=t.minX&&i.x<=t.maxX&&i.z>=t.minZ&&i.z<=t.maxZ}function Pd(i,t){return{x:Math.max(t.minX,Math.min(t.maxX,i.x)),z:Math.max(t.minZ,Math.min(t.maxZ,i.z))}}function Sc(i,t,e){for(let n=1;n<16;n++){const s=n/16;if(fa({x:i.x+(t.x-i.x)*s,z:i.z+(t.z-i.z)*s},e))return!0}return!1}function Ma(i){return i.x>=-6.5&&i.x<=-.5&&i.z>=-4.2&&i.z<=2.2?"kitchen":i.x>-.5&&i.x<=6.5&&i.z>=-4.2&&i.z<=-.6?"bedroom":i.x>-.5&&i.x<=6.5&&i.z>-.6&&i.z<=2.2?"workshop":"yard"}function Ld(i){for(const t of Bu)if(fa(i,t.rect))return t.name;return null}function pa(i){let t=i.x,e=i.z;for(const n of Bu){const s=n.rect;if(t>=s.minX&&t<=s.maxX&&e>=s.minZ&&e<=s.maxZ){const r=Math.abs(t-s.minX),o=Math.abs(s.maxX-t),a=Math.abs(e-s.minZ),l=Math.abs(s.maxZ-e),h=Math.min(r,o,a,l);h===l?e=s.maxZ+.04:h===a?e=s.minZ-.04:h===r?t=s.minX-.04:t=s.maxX+.04}}return{x:t,z:e}}function Id(i){const t=Ma(i);if(t!=="yard"){let n=Pd(i,t2[t]);if(t==="workshop"&&fa(n,js)){const s=Math.abs(js.maxX-n.x);Math.abs(js.maxZ-n.z)<=s?n.z=js.maxZ+.06:n.x=js.maxX+.06}return n=pa(n),{point:n,region:t}}const e=Pd(i,e2);if(fa(e,jn)){const n=Math.abs(e.x-jn.minX),s=Math.abs(jn.maxX-e.x),r=Math.abs(e.z-jn.minZ),o=Math.abs(jn.maxZ-e.z),a=Math.min(n,s,r,o);a===n?e.x=jn.minX-.1:a===s?e.x=jn.maxX+.1:a===r?e.z=jn.minZ-.1:e.z=jn.maxZ+.1}return{point:e,region:"yard"}}function i2(i,t){if(!Sc(i,t,jn))return[t];const n=[i,...[{x:-7.5,z:-5.2},{x:7.5,z:-5.2},{x:-7.5,z:4.05},{x:7.5,z:4.05}],t],s=n.length,r=new Array(s).fill(1/0),o=new Array(s).fill(-1),a=new Array(s).fill(!1);r[0]=0;for(let c=0;c<s;c++){let d=-1;for(let f=0;f<s;f++)!a[f]&&(d===-1||r[f]<r[d])&&(d=f);if(d===-1||r[d]===1/0)break;a[d]=!0;for(let f=0;f<s;f++){if(a[f]||d===f||Sc(n[d],n[f],jn))continue;const m=Math.hypot(n[d].x-n[f].x,n[d].z-n[f].z);r[d]+m<r[f]&&(r[f]=r[d]+m,o[f]=d)}}if(o[s-1]===-1)return[t];const l=[];let h=s-1;for(;h!==0&&h!==-1;)l.push(n[h]),h=o[h];return l.reverse()}function ml(i,t,e,n){if(n==="yard"){i.push(...i2(t,e));return}n==="workshop"&&Sc(t,e,js)&&i.push({x:1.95,z:1.15}),i.push(e)}function Ki(i,t){const e=Id(i),n=Id(t),s=e.point,r=n.point;if(e.region===n.region){const f=[];return ml(f,s,r,e.region),f}const o=[{region:e.region,portals:[]}],a=new Set([e.region]);let l=null;for(;o.length>0;){const f=o.shift();for(const m of n2){let _=null,x=!0;if(m.a===f.region?(_=m.b,x=!0):m.b===f.region&&(_=m.a,x=!1),!_||a.has(_))continue;const g=[...f.portals,{portal:m,forward:x}];if(_===n.region){l=g;break}a.add(_),o.push({region:_,portals:g})}if(l)break}if(!l)return[r];const h=[];let c=s,d=e.region;for(const f of l){const m=f.forward?f.portal.pointA:f.portal.pointB,_=f.forward?f.portal.pointB:f.portal.pointA;ml(h,c,m,d),h.push(f.portal.mid),h.push(_),c=_,d=f.forward?f.portal.b:f.portal.a}return ml(h,c,r,d),h}const ma={kitchen:{1:{virke:4,ved:3},2:{virke:8,ved:6}},workshop:{1:{virke:5,ved:2},2:{virke:10,ved:4}},bedroom:{1:{virke:4,ved:3},2:{virke:8,ved:5}},yard:{1:{virke:5,ved:2,vatten:2},2:{virke:10,ved:5,vatten:4}}},Dd="solstorm_hd2d_state_v2";function on(i){return Math.max(0,Math.min(100,Math.round(i)))}function qo(){return{day:1,freeUpgrades:!0,tableMealServed:!1,mealsCookedTotal:0,resources:{ved:10,ravaror:6,vatten:8,virke:6,maltider:2,radioSignal:0},zoneTiers:{kitchen:0,workshop:0,bedroom:0,yard:0},characters:{player:{id:"player",name:"Spelaren",role:"Överlevare · Bas 1",portraitUrl:"../assets/animations/life/player-idle-strip.webp",needs:{hunger:76,energi:84,varme:74,humor:78},skills:{matlagning:{level:1,xp:15,xpToNext:100},snickeri:{level:1,xp:10,xpToNext:100},overlevnad:{level:1,xp:20,xpToNext:100}},equipment:[{id:"knife",name:"Skärkniv",slot:"Verktyg",bonus:"+15% matlagning",icon:"🔪"},{id:"sweater",name:"Ylletröja",slot:"Kläder",bonus:"+12 värme",icon:"🧶"},{id:"pack",name:"Fältryggsäck",slot:"Bärsäck",bonus:"+4 bärkapacitet",icon:"🎒"}]},erik:{id:"erik",name:"Erik",role:"Gårdshjälp · Snickare",portraitUrl:"../assets/animations/life/erik-idle-strip.webp",needs:{hunger:56,energi:76,varme:70,humor:72},skills:{matlagning:{level:1,xp:5,xpToNext:100},snickeri:{level:2,xp:35,xpToNext:140},overlevnad:{level:1,xp:40,xpToNext:100}},equipment:[{id:"belt",name:"Snickarbälte",slot:"Verktyg",bonus:"+15% snickeri",icon:"🔨"},{id:"boots",name:"Gummistövlar",slot:"Skor",bonus:"Tålig på gården",icon:"🥾"}]}}}}class s2{constructor(){Gt(this,"state");Gt(this,"listeners",new Set);this.state=this.load()}load(){var t,e;try{const n=window.localStorage.getItem(Dd);if(!n)return qo();const s=JSON.parse(n),r=qo();return{day:typeof s.day=="number"?s.day:r.day,freeUpgrades:typeof s.freeUpgrades=="boolean"?s.freeUpgrades:!0,tableMealServed:typeof s.tableMealServed=="boolean"?s.tableMealServed:!1,mealsCookedTotal:typeof s.mealsCookedTotal=="number"?s.mealsCookedTotal:0,resources:{...r.resources,...s.resources||{}},zoneTiers:{...r.zoneTiers,...s.zoneTiers||{}},characters:{player:(t=s.characters)!=null&&t.player?{...r.characters.player,...s.characters.player}:r.characters.player,erik:(e=s.characters)!=null&&e.erik?{...r.characters.erik,...s.characters.erik}:r.characters.erik}}}catch{return qo()}}save(){try{window.localStorage.setItem(Dd,JSON.stringify(this.state))}catch{}for(const t of this.listeners)t()}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}get(){return this.state}reset(){this.state=qo(),this.save()}setFreeUpgrades(t){this.state.freeUpgrades=t,this.save()}setTableMealServed(t){this.state.tableMealServed=t,this.save()}setZoneTier(t,e){this.state.zoneTiers[t]=e,this.save()}canAffordUpgrade(t,e){if(this.state.freeUpgrades||e===0)return!0;const n=ma[t][e],s=this.state.resources;return s.virke>=n.virke&&s.ved>=n.ved&&s.vatten>=(n.vatten??0)}payUpgradeIfEnabled(t,e){if(this.state.freeUpgrades||e===0)return!0;if(!this.canAffordUpgrade(t,e))return!1;const n=ma[t][e];return this.state.resources.virke-=n.virke,this.state.resources.ved-=n.ved,n.vatten&&(this.state.resources.vatten-=n.vatten),this.save(),!0}addXp(t,e,n){const s=this.state.characters[t].skills[e];s.xp+=n;let r=!1;for(;s.xp>=s.xpToNext;)s.xp-=s.xpToNext,s.level+=1,s.xpToNext=Math.round(s.xpToNext*1.38),r=!0;return r}completeMealCook(t){const e=this.state.resources;e.ravaror>0&&(e.ravaror-=1),e.vatten>0&&(e.vatten-=1),e.ved>0&&(e.ved-=1);const n=this.state.characters.player.skills.matlagning.level>=2?1:0,s=(t===0?1:t===1?2:3)+n;e.maltider+=s,this.state.mealsCookedTotal+=1,this.state.tableMealServed=!0;const r=this.state.characters.player.needs;r.varme=on(r.varme+8),r.humor=on(r.humor+6),r.energi=on(r.energi-4);const o=this.addXp("player","matlagning",28);return this.save(),{yieldMeals:s,leveledUp:o}}eatTableMeal(t,e=!0){e&&this.state.resources.maltider>0&&(this.state.resources.maltider-=1),e&&(this.state.tableMealServed=!1);const n=this.state.characters[t].needs,s=n.hunger,r=n.humor;return n.hunger=on(n.hunger+34),n.humor=on(n.humor+18),n.energi=on(n.energi+10),n.varme=on(n.varme+8),this.save(),{hungerGain:n.hunger-s,humorGain:n.humor-r}}completeWellDraw(t,e){const n=e===2?4:e===1?3:2;this.state.resources.vatten+=n,this.state.characters[t].needs.energi=on(this.state.characters[t].needs.energi-4);const s=this.addXp(t,"overlevnad",18);return this.save(),{waterGain:n,leveledUp:s}}completeWorkbenchCraft(t,e){const n=this.state.characters.player.equipment.some(l=>l.id==="toolbox"),s=(e===2?4:e===1?3:2)+(n?1:0);this.state.resources.virke+=s,this.state.characters[t].needs.energi=on(this.state.characters[t].needs.energi-5);const r=this.addXp(t,"snickeri",24);let o=null;const a=this.state.characters.player.equipment;return e>=1&&!n&&(a.push({id:"toolbox",name:"Verktygslåda",slot:"Verktyg",bonus:"+1 Virke vid snickeri",icon:"🧰"}),o="Verktygslåda"),this.save(),{virkeGain:s,leveledUp:r,unlockedGear:o}}completeRadioScan(t){this.state.resources.radioSignal+=1,this.state.characters[t].needs.humor=on(this.state.characters[t].needs.humor+10);const e=this.addXp(t,"overlevnad",25);return this.save(),{signals:this.state.resources.radioSignal,leveledUp:e}}completeBedRest(t,e){const n=this.state.characters[t].needs;n.energi=on(n.energi+(e===2?32:e===1?24:18)),n.varme=on(n.varme+(e===2?14:8)),n.humor=on(n.humor+8),this.save()}advanceDay(t){this.state.day+=1;const e=this.state.resources,n=this.state.zoneTiers,s=Math.max(1,3-n.kitchen+(t?1:0));e.ved=Math.max(0,e.ved-s),e.vatten=Math.max(0,e.vatten-2),e.maltider>0&&(e.maltider-=1);const r=n.yard===2?4:n.yard===1?2:0,o=n.yard===2?2:1;e.ravaror+=r,e.ved+=o;for(const l of["player","erik"]){const h=this.state.characters[l].needs;h.hunger=on(h.hunger-14),h.energi=on(h.energi+10);const c=(n.kitchen+n.bedroom)*3-(t?12:4);h.varme=on(h.varme+c),h.humor=on(h.humor+(n.kitchen>=2?4:0)-(h.hunger<30?8:0))}this.save();const a=r>0?" · +"+r+" Råvaror från gården":"";return{summary:"Dag "+this.state.day+" · -"+s+" Ved, -2 Vatten"+a}}getMilestones(){const t=this.state,e=t.zoneTiers,n=t.resources,s=["kitchen","workshop","bedroom","yard"].filter(a=>e[a]===2).length,r=[{id:"m1",title:"Laga första måltiden i köket",done:t.mealsCookedTotal>=1,progressText:Math.min(1,t.mealsCookedTotal)+"/1"},{id:"m2",title:"Uppgradera Köket till T1",done:e.kitchen>=1,progressText:e.kitchen>=1?"Klar":"Bas"},{id:"m3",title:"Samla förråd (10 Vatten & 8 Virke)",done:n.vatten>=10&&n.virke>=8,progressText:n.vatten+"/10 V · "+n.virke+"/8 Vi"},{id:"m4",title:"Lyssna på radion (1 signal)",done:n.radioSignal>=1,progressText:Math.min(1,n.radioSignal)+"/1"},{id:"m5",title:"Bygg ut hela Bondgården (alla 4 rum T2)",done:s===4,progressText:s+"/4 T2"}],o=r.filter(a=>a.done).length;return{milestones:r,readinessPct:Math.round(o/r.length*100)}}}const r2={matlagning:{name:"Matlagning",ico:"🍲"},snickeri:{name:"Snickeri",ico:"🪚"},overlevnad:{name:"Överlevnad",ico:"🧭"}},o2={kitchen:"Köket",workshop:"Verkstaden",bedroom:"Sovrum & Radio",yard:"Gården"};function Zo(i,t,e,n){return'<div class="need-row'+(e<35?" need-low":"")+'"><div class="need-head"><span>'+t+" "+i+"</span><strong>"+e+'%</strong></div><div class="bar-track"><div class="bar-fill '+n+'" style="width:'+e+'%"></div></div></div>'}function a2(i){const t=["matlagning","snickeri","overlevnad"].map(n=>{const s=i.skills[n],r=Math.min(100,Math.round(s.xp/Math.max(1,s.xpToNext)*100)),o=r2[n];return'<div class="skill-row"><div class="skill-head"><span>'+o.ico+" "+o.name+'</span><span class="lv-pill">Nivå '+s.level+" · "+s.xp+"/"+s.xpToNext+' XP</span></div><div class="bar-track xp-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></div>'}).join(""),e=i.equipment.map(n=>'<div class="gear-card"><span class="gear-ico">'+n.icon+'</span><div class="gear-meta"><strong>'+n.name+"</strong><span>"+n.slot+" · "+n.bonus+"</span></div></div>").join("");return'<div class="char-hero"><div class="char-portrait" style="background-image:url('+i.portraitUrl+')"></div><div class="char-intro"><h3>'+i.name+"</h3><p>"+i.role+'</p></div></div><section class="sheet-sec"><h4>Behov</h4><div class="needs-grid">'+Zo("Hunger","🍲",i.needs.hunger,"fill-hunger")+Zo("Energi","⚡",i.needs.energi,"fill-energy")+Zo("Värme","🔥",i.needs.varme,"fill-warmth")+Zo("Humör","☀",i.needs.humor,"fill-morale")+'</div></section><section class="sheet-sec"><h4>Färdigheter</h4>'+t+'</section><section class="sheet-sec"><h4>Utrustning</h4><div class="gear-grid">'+e+"</div></section>"}class l2{constructor(t,e){Gt(this,"activeTab","player");Gt(this,"isOpen",!1);Gt(this,"resBarEl");Gt(this,"dayBadgeEl");Gt(this,"modalEl");Gt(this,"bodyEl");Gt(this,"tabBtns");var n,s;this.store=t,this.cb=e,this.resBarEl=document.getElementById("res-bar"),this.dayBadgeEl=document.getElementById("day-badge"),this.modalEl=document.getElementById("sheet-modal"),this.bodyEl=document.getElementById("sheet-body"),this.tabBtns=document.querySelectorAll(".sheet-tab"),(n=document.getElementById("btn-sheet"))==null||n.addEventListener("click",()=>this.open("player")),(s=document.getElementById("sheet-close"))==null||s.addEventListener("click",()=>this.close()),this.modalEl.addEventListener("click",r=>{r.target===this.modalEl&&this.close()}),this.tabBtns.forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.tab;o&&this.setTab(o)})}),this.store.subscribe(()=>this.render()),this.render()}open(t="player"){this.isOpen=!0,this.activeTab=t,this.modalEl.classList.remove("hidden"),this.render()}close(){this.isOpen=!1,this.modalEl.classList.add("hidden")}setTab(t){this.activeTab=t,this.render()}isDrawerOpen(){return this.isOpen}render(){var l,h,c;const t=this.store.get(),e=t.resources;this.dayBadgeEl.textContent="Dag "+t.day;const n=t.tableMealServed?'<span class="res-chip res-waiting" title="Mat står på bordet">🍽 På bordet</span>':"";if(this.resBarEl.innerHTML='<span class="res-chip" title="Ved">🪵 <b>'+e.ved+'</b><small>Ved</small></span><span class="res-chip" title="Råvaror">🥕 <b>'+e.ravaror+'</b><small>Råv</small></span><span class="res-chip" title="Vatten">💧 <b>'+e.vatten+'</b><small>Vat</small></span><span class="res-chip" title="Virke">🪚 <b>'+e.virke+'</b><small>Virke</small></span><span class="res-chip" title="Måltider">🍲 <b>'+e.maltider+"</b><small>Mat</small></span>"+n+'<button id="btn-next-day" class="next-day-btn" type="button">+1 Dag</button>',(l=document.getElementById("btn-next-day"))==null||l.addEventListener("click",()=>this.cb.onAdvanceDay()),!this.isOpen)return;if(this.tabBtns.forEach(d=>d.classList.toggle("active",d.dataset.tab===this.activeTab)),this.activeTab==="player"||this.activeTab==="erik"){this.bodyEl.innerHTML=a2(t.characters[this.activeTab]);return}const{milestones:s,readinessPct:r}=this.store.getMilestones(),o=s.map(d=>'<div class="ms-row'+(d.done?" ms-done":"")+'"><span class="ms-check">'+(d.done?"✓":"○")+'</span><span class="ms-title">'+d.title+'</span><span class="ms-prog">'+d.progressText+"</span></div>").join(""),a=["kitchen","workshop","bedroom","yard"].map(d=>{const f=t.zoneTiers[d],m=f===0?"Bas":"T"+f,_=ma[d][1],x=ma[d][2],g=f===2?"Fullt utbyggd (T2)":(()=>{const u=f===0?_:x,v=u.vatten?", "+u.vatten+" Vatten":"";return"Nästa (T"+(f+1)+"): "+u.virke+" Virke, "+u.ved+" Ved"+v})();return'<div class="cost-row"><div><strong>'+o2[d]+'</strong> <span class="tier-tag">'+m+'</span><div class="cost-sub">'+g+'</div></div><span class="free-badge">'+(t.freeUpgrades?"Gratis i testläge":"Kostnad aktiv")+"</span></div>"}).join("");this.bodyEl.innerHTML='<div class="base-banner"><div><strong>Bas 1: Bondgården</strong><span>1 / 9 baser · Radiosignaler: '+e.radioSignal+'</span></div><span class="free-badge big">'+(t.freeUpgrades?"Gratis i testläge":"Betalningsläge")+'</span></div><section class="sheet-sec"><div class="need-head"><span>Bas-beredskap</span><strong>'+r+'%</strong></div><div class="bar-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></section><section class="sheet-sec"><h4>Milstolpar</h4>'+o+'</section><section class="sheet-sec"><h4>Planerade uppgraderingskostnader</h4>'+a+'</section><div class="sheet-footer"><label class="free-toggle"><input id="chk-free-upg" type="checkbox" '+(t.freeUpgrades?"checked":"")+' /> Gratis uppgraderingar (testläge)</label><button id="btn-reset-save" class="reset-btn" type="button">Nollställ</button></div>',(h=document.getElementById("chk-free-upg"))==null||h.addEventListener("change",d=>{this.store.setFreeUpgrades(d.target.checked)}),(c=document.getElementById("btn-reset-save"))==null||c.addEventListener("click",()=>this.cb.onResetState())}}class c2{constructor(t){Gt(this,"root");Gt(this,"selected","wood");Gt(this,"visible",!1);const e=document.createElement("div");e.id="craft-picker",e.className="craft-picker hidden",e.setAttribute("role","toolbar"),e.setAttribute("aria-label","Välj vad du vill tillverka");const n=document.createElement("span");n.className="craft-picker-title",n.textContent="Tillverka",e.appendChild(n);for(const s of Jv){const r=er[s],o=document.createElement("button");o.type="button",o.className="craft-cat-btn"+(s===this.selected?" active":""),o.dataset.craft=s,o.title=r.label+" · "+r.benchPropHint,o.setAttribute("aria-label",r.label),o.innerHTML='<span class="craft-cat-ico">'+r.icon+'</span><span class="craft-cat-lbl">'+r.shortLabel+"</span>",o.addEventListener("click",a=>{a.stopPropagation(),t(s)}),e.appendChild(o)}for(const s of["pointerdown","pointerup","click"])e.addEventListener(s,r=>r.stopPropagation());document.getElementById("app").appendChild(e),this.root=e}setSelected(t){this.selected=t,this.root.querySelectorAll(".craft-cat-btn").forEach(e=>{const n=e.dataset.craft===t;e.classList.toggle("active",n),e.setAttribute("aria-pressed",n?"true":"false")})}getSelected(){return this.selected}setVisible(t){t!==this.visible&&(this.visible=t,this.root.classList.toggle("hidden",!t))}isVisible(){return this.visible}}const Ud="../assets/animations/",Fi=document.getElementById("scene"),Bi=new Vv({canvas:Fi,antialias:!0,powerPreference:"high-performance"});Bi.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Bi.setSize(window.innerWidth,window.innerHeight);Bi.outputColorSpace=ke;Bi.toneMapping=qd;Bi.toneMappingExposure=1.06;Bi.shadowMap.enabled=!0;Bi.shadowMap.type=Xd;const xn=new l0,zu=new Kt("#d8cdb8"),h2=new Kt("#cfdbe3"),d2=new Kt("#121b2a");xn.background=zu.clone();xn.fog=new Oc("#d8cdb8",.014);const qn=new kn(34,window.innerWidth/window.innerHeight,.5,95),ku=new tm(16774366,7037e3,.92);xn.add(ku);const Hn=new sm(16770749,1.55);Hn.position.set(14,21,12);Hn.castShadow=!0;Hn.shadow.mapSize.set(1024,1024);Hn.shadow.camera.left=-18;Hn.shadow.camera.right=18;Hn.shadow.camera.top=16;Hn.shadow.camera.bottom=-16;Hn.shadow.camera.near=2;Hn.shadow.camera.far=52;Hn.shadow.bias=-8e-4;xn.add(Hn);const Gu=new Q0,ya=Wv(),Oe=Kv(ya,Gu);xn.add(Oe.root);const Pe=new Qv;for(const i of Oe.anchors)Pe.register(i);xn.add(Pe.fxGroup);const Nd=new Set(["idle","walk","chop","cook","carry","carry_slow","carry_box","place_box","eat","craft","radio","craft_wood","craft_electronics","craft_textile","craft_items"]),Fd=new Set(["idle","walk","eat","craft"]),de=new ua("player",ya.contactShadow,.5);de.group.position.set(-3.1,.28,-1.35);de.setFacingAngle(.35,!0);xn.add(de.group);const me=new ua("erik",ya.contactShadow,.52);me.group.position.set(1.2,0,5.2);me.setFacingAngle(-.3,!0);xn.add(me.group);const Ai=new Xv(Gu,{idle:{url:Ud+"life/cat-tabby-idle-strip.webp",frames:6,fps:3.5},walk:{url:Ud+"life/cat-tabby-roam-strip.webp",frames:8,fps:8}},"idle",.86,ya.contactShadow,.28);Ai.group.position.set(2.4,.28,-1.8);xn.add(Ai.group);const Di=new Ut(new eo(.18,.34,24),new Ae({color:16770227,transparent:!0,opacity:0,side:Rn,depthWrite:!1}));Di.rotation.x=-Math.PI/2;Di.visible=!1;xn.add(Di);let Nr=99;function u2(i,t,e){Di.position.set(i,t+.04,e),Di.scale.setScalar(.5),Di.visible=!0,Nr=0}const na=[],f2=new hi(.12,0);function p2(i){const t=[16768931,15906155,16774624,14187594];for(let e=0;e<16;e++){const n=new Ut(f2,new Ae({color:t[e%t.length],transparent:!0,opacity:.9})),s=e/16*Math.PI*2+Math.random()*.4,r=1.4+Math.random()*2.1;n.position.copy(i).add(new I((Math.random()-.5)*1.6,.2,(Math.random()-.5)*1.6)),xn.add(n),na.push({mesh:n,vel:new I(Math.cos(s)*r,1.8+Math.random()*1.8,Math.sin(s)*r),life:0,maxLife:.65+Math.random()*.35})}}const Sa=260,ia=new Float32Array(Sa*3),Hu=new Float32Array(Sa);for(let i=0;i<Sa;i++)ia[i*3]=(Math.random()-.5)*32,ia[i*3+1]=Math.random()*14,ia[i*3+2]=(Math.random()-.5)*28,Hu[i]=1.1+Math.random()*1.3;const Zc=new $e;Zc.setAttribute("position",new Un(ia,3));const $c=new _c(Zc,new ha({color:16251903,size:.22,transparent:!0,opacity:.85,depthWrite:!1}));$c.visible=!1;xn.add($c);let vs=!1,Yn=!1,Zi=!1,An=0,gl=0;const Ye=new s2,nr=Ye.get(),Se={kitchen:nr.zoneTiers.kitchen,workshop:nr.zoneTiers.workshop,bedroom:nr.zoneTiers.bedroom,yard:nr.zoneTiers.yard},bc=["Base","T1","T2"],m2={kitchen:"Kitchen",workshop:"Workshop",bedroom:"Bedroom & Radio",yard:"Yard"},_l=document.getElementById("toast"),Vu=document.getElementById("hint"),Fr=document.getElementById("btn-action");let Od=0;function Ue(i){_l.textContent=i,_l.classList.add("show"),Vu.classList.add("faded"),window.clearTimeout(Od),Od=window.setTimeout(()=>_l.classList.remove("show"),2e3)}function Wu(){document.querySelectorAll(".upg-btn").forEach(i=>{const t=i.dataset.zone,e=Se[t];Oe.setZoneTier(t,e),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=bc[e])})}const ba=new l2(Ye,{onAdvanceDay:()=>{const{summary:i}=Ye.advanceDay(Yn);Ue(i)},onResetState:()=>{Ye.reset();const i=Ye.get();for(const t of["kitchen","workshop","bedroom","yard"])Se[t]=i.zoneTiers[t];Ri=!1,fi=!1,Oe.setMealServed(!1),Wu(),Ue("Testdata nollställd (Dag 1)")}}),Ec=new c2(i=>{jc(i)});Wu();Oe.setMealServed(nr.tableMealServed);document.querySelectorAll(".upg-btn").forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.zone,e=(Se[t]+1)%3;if(!Ye.payUpgradeIfEnabled(t,e)){Ue("För lite resurser (slå på Gratis i testläge i Bas-fliken)");return}Se[t]=e,Ye.setZoneTier(t,e),Oe.setZoneTier(t,e),Ot&&Ot.zone===t&&e<Ot.minTier&&(Pe.releaseByOccupant("player"),Ot=null,de.setAnim("idle")),Ve&&Ve.zone===t&&e<Ve.minTier&&(Ve=null),re&&re.zone===t&&e<re.minTier&&(Pe.releaseByOccupant("erik"),re=null,me.setAnim("idle")),Ce&&Ce.zone===t&&e<Ce.minTier&&(Ce=null),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=bc[e]),p2(Oe.zoneCenters[t]),Ue(`${m2[t]} → ${bc[e]}`)})});const vl=document.getElementById("btn-night"),xl=document.getElementById("btn-snow"),Ml=document.getElementById("btn-cam");vl.addEventListener("click",()=>{vs=!vs,vl.setAttribute("aria-pressed",String(vs)),vl.innerHTML=vs?'<span class="ico">☾</span><span class="lbl">Night</span>':'<span class="ico">☀</span><span class="lbl">Day</span>',Ue(vs?"Night · Warm lanterns lit":"Swedish afternoon sun")});xl.addEventListener("click",()=>{Yn=!Yn,xl.setAttribute("aria-pressed",String(Yn)),xl.innerHTML=Yn?'<span class="ico">❄</span><span class="lbl">Winter</span>':'<span class="ico">❄</span><span class="lbl">Summer</span>',Oe.setSnow(Yn),$c.visible=Yn,Ue(Yn?"Winter snow settled":"Summer meadow restored")});Ml.addEventListener("click",()=>{Zi=!Zi,Ml.setAttribute("aria-pressed",String(Zi)),Ml.innerHTML=Zi?'<span class="ico">◎</span><span class="lbl">Tactical</span>':'<span class="ico">⌂</span><span class="lbl">Base Cam</span>',Oe.tacticalGroup.visible=Zi,Ue(Zi?"Tactical Cam · Sight cone & cover":"Base Cam · 2.5D cutaway")});let Qs=[],Ve=null,Ot=null;const Bd=3.6;let an="none",xs=0,Ri=nr.tableMealServed,fi=!1,Ss=0;const g2=2.8;let ln="none",ir=0,Qn="wood",yl="wood",Ir=0;const ga=[{x:1.4,z:5.2},{x:-2.2,z:4.5},{x:6.2,z:4.6},{x:-4.2,z:4.2}],_2=["workbench","well","utekok"],zd={x:.28,z:.04},kd={x:.28,z:.04},v2=.72,x2=2.5;let ei=[],Ce=null,re=null,Yi=1.6,ar=0;function Kc(i){((re==null?void 0:re.id)===i||(Ce==null?void 0:Ce.id)===i)&&(Pe.releaseByOccupant("erik"),re=null,Ce=null,ar=(ar+1)%ga.length,ei=Ki({x:me.group.position.x,z:me.group.position.z},ga[ar]),Yi=2.6)}function Jc(i,t){let e=null,n=1/0;for(const s of Fu){const r=Pe.get(s);if(!r)continue;const o=t!=="player"&&((Ot==null?void 0:Ot.id)===s||(Ve==null?void 0:Ve.id)===s),a=t!=="erik"&&((re==null?void 0:re.id)===s||(Ce==null?void 0:Ce.id)===s);if(o||a)continue;const l=Math.hypot(i.x-r.standPos.x,i.z-r.standPos.z);l<n&&(n=l,e=r)}return e}function M2(){return zn(re==null?void 0:re.id)||zn(Ce==null?void 0:Ce.id)}function y2(){const i=Jc({x:me.group.position.x,z:me.group.position.z},"erik");i&&(Pe.releaseByOccupant("erik"),re=null,Ce=i,ei=Ki({x:me.group.position.x,z:me.group.position.z},i.standPos))}function Xu(){if(Ye.get().tableMealServed||Ri)return Ue("Mat står redan på bordet — ät upp den först!"),!1;const i=Pe.get("counter");return i?(an="chop",xs=0,si(i.standPos,i,!0),Ue("Går till bänken för att laga mat..."),!0):!1}function Yu(i){Qn=i,Ec.setSelected(i)}function jc(i){i&&Ou(i)&&Yu(i);const t=Pe.get("workbench");return t?Se[t.zone]<t.minTier?(si(t.standPos,null),Ue(t.coldMessage),!1):(ln="craft",ir=0,si(t.standPos,t,!1,!0),Ue(er[Qn].startToast),!0):!1}function Qc(){return Ri||Ye.get().tableMealServed}function S2(){if(!Qc())return!1;if(fi)return!0;let i=Jc({x:de.group.position.x,z:de.group.position.z},"player");if(!i){if(i=Pe.get("table_seat_left")??null,!i)return!1;Kc(i.id)}return si(i.standPos,i),fi=!0,Ss=0,Ue("Sätter sig och äter varm gryta"),!0}function b2(){if(fi=!1,Ss=0,Qc()){const i=M2();Ye.eatTableMeal("player",!i),i||(Ri=!1,Oe.setMealServed(!1)),Ue("Mätt & varm (+Hunger, +Energi)")}Pe.releaseByOccupant("player"),Ot=null,de.setAnim("idle")}function si(i,t=null,e=!1,n=!1){fi=!1,Ss=0,e||(an="none",xs=0),n||(ln="none",ir=0),Pe.releaseByOccupant("player"),Ot=null,Ve=t,t&&Kc(t.id),Qs=Ki({x:de.group.position.x,z:de.group.position.z},i);const s=Ma(i)==="yard"?0:.28;u2(i.x,s,i.z),Vu.classList.add("faded")}function th(i){if(i==="counter"||i==="stove")return Xu();if(i==="workbench")return jc();if((i==="table_serve"||zn(i))&&Qc())return S2();const t=Pe.get(i);return t?Se[t.zone]<t.minTier?(si(t.standPos,null),Ue(t.coldMessage),!1):(si(t.standPos,t),Ue(`Walking to ${t.label}`),!0):!1}let ti=null;Fr.addEventListener("click",()=>{ti&&th(ti.id)});const Gd=[{x:-3.2,z:-.7},{x:4.1,z:-1.7},{x:1.8,z:.8},{x:-1.4,z:3.9}];let Sl=[],bl=1.6,El=0;function wl(i,t,e,n){if(t.length===0)return!1;const s=t[0],r=s.x-i.group.position.x,o=s.z-i.group.position.z,a=Math.hypot(r,o);Math.abs(r)>.04&&i.setFlipX(r<0),a<=e*n+.04?(i.group.position.x=s.x,i.group.position.z=s.z,t.shift()):(i.group.position.x+=r/a*e*n,i.group.position.z+=o/a*e*n);const l=pa({x:i.group.position.x,z:i.group.position.z});i.group.position.x=l.x,i.group.position.z=l.z;const h=Ma(l)==="yard"?0:.28;return i.group.position.y+=(h-i.group.position.y)*Math.min(1,n*12),t.length>0}const Li=new I(0,.4,.3);let mr=window.innerWidth<520?1.38:.96;function wc(){Li.x=Math.max(-7.5,Math.min(7.5,Li.x)),Li.z=Math.max(-5,Math.min(6.5,Li.z)),mr=Math.max(.68,Math.min(1.9,mr))}function qu(i){gl+=((Zi?1:0)-gl)*Math.min(1,i*5.5);const e=new I(0,14.5,16.5),n=new I(0,22,6.2),s=e.lerp(n,gl).multiplyScalar(mr);qn.position.copy(Li).add(s),qn.lookAt(Li.x,.2,Li.z)}const Tl=new om,Al=new kt,ii=new Map;let Es=null,bs=null,Kr=!1,lr=0;function E2(i,t){const e=Fi.getBoundingClientRect();Al.x=(i-e.left)/e.width*2-1,Al.y=-((t-e.top)/e.height)*2+1,Tl.setFromCamera(Al,qn);const n=[];for(const o of Pe.all())for(const a of o.hitMeshes){let l=!0,h=a;for(;h;){if(!h.visible){l=!1;break}h=h.parent}l&&n.push(a)}const s=Tl.intersectObjects(n,!1);if(s.length>0){const o=s[0].object.userData.station;if(Pe.get(o)){th(o);return}}const r=Tl.intersectObjects(Oe.walkableMeshes,!1);if(r.length>0){const o=r[0].point;si({x:o.x,z:o.z},null)}}Fi.addEventListener("pointerdown",i=>{if(!ba.isDrawerOpen()){if(Fi.setPointerCapture(i.pointerId),ii.set(i.pointerId,{x:i.clientX,y:i.clientY}),ii.size===1)Es={x:i.clientX,y:i.clientY},bs={x:i.clientX,y:i.clientY},Kr=!1;else if(ii.size===2){const t=[...ii.values()];lr=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y),Kr=!0}}});Fi.addEventListener("pointermove",i=>{if(ii.has(i.pointerId)){if(ii.set(i.pointerId,{x:i.clientX,y:i.clientY}),ii.size===2){const t=[...ii.values()],e=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y);lr>0&&(mr*=lr/Math.max(10,e),wc()),lr=e;return}if(Es&&bs){if(Math.hypot(i.clientX-Es.x,i.clientY-Es.y)>9&&(Kr=!0),Kr){const e=i.clientX-bs.x,n=i.clientY-bs.y,s=.024*mr;Li.x-=e*s,Li.z-=n*s,wc()}bs={x:i.clientX,y:i.clientY}}}});Fi.addEventListener("pointerup",i=>{ii.delete(i.pointerId),ii.size===0&&(!Kr&&Es&&E2(i.clientX,i.clientY),Es=null,bs=null,lr=0)});Fi.addEventListener("pointercancel",i=>{ii.delete(i.pointerId),Es=null,bs=null,lr=0});Fi.addEventListener("wheel",i=>{i.preventDefault(),mr*=i.deltaY>0?1.07:.93,wc()},{passive:!1});window.addEventListener("resize",()=>{qn.aspect=window.innerWidth/window.innerHeight,qn.updateProjectionMatrix(),Bi.setSize(window.innerWidth,window.innerHeight)});const w2={0:new Kt(11708828),1:new Kt(14143166),2:new Kt(15590095)},T2={0:new Kt(4871531),1:new Kt(6581373),2:new Kt(8156786)},A2=new Kt(16578282),R2=new Kt(14542576),C2=new Kt(6190745),P2=new Kt(16754773),L2=new Kt(16743994),Rl=new Kt,Hd=new Kt;function Zu(i,t,e){const n=Ma({x:i,z:t});if(n==="yard")Rl.copy(Yn?R2:A2).lerp(C2,An);else{const o=Se[n];Rl.copy(w2[o]).lerp(T2[o],An)}let s=0,r=!1;for(const o of Oe.warmLights){if(o.light.intensity<=.05||o.light.parent&&!o.light.parent.visible||o.zone==="yard"!==(n==="yard"))continue;const l=i-o.light.position.x,h=t-o.light.position.z,c=l*l+h*h,d=Math.max(3.2,o.light.distance*.85);if(c<d*d){const f=Math.sqrt(c),_=Math.pow(1-f/d,1.5)*Math.min(1,o.light.intensity/3);o.zone==="kitchen"&&Se.kitchen===0&&_>s&&(r=!0),s=Math.min(.78,s+_*(.42+An*.36))}}if(e.copy(Rl),s>.01){const o=r?L2:P2;e.lerp(o,s*.55),e.r=Math.min(1.08,e.r+s*.22),e.g=Math.min(1.02,e.g+s*.13),e.b=Math.min(.96,e.b+s*.04)}return n==="yard"?qi.lerp(.78,.42,An):qi.lerp(.72,.48,An)}function I2(i,t){return Zu(i.x,i.z,t)}function Cl(i,t){const e=Zu(i.group.position.x,i.group.position.z,Hd);i.setLighting(Hd,e,t)}let Vd=performance.now(),fs=0;const Pl=new Kt;function $u(i){requestAnimationFrame($u);const t=Math.min(.05,(i-Vd)/1e3);Vd=i,fs+=t,qu(t),An+=((vs?1:0)-An)*Math.min(1,t*3.8);const n=Yn?h2:zu;Pl.copy(n).lerp(d2,An),xn.background.copy(Pl),xn.fog.color.copy(Pl),Hn.intensity=qi.lerp(Yn?1.45:1.55,.14,An),Hn.color.setRGB(qi.lerp(1,.48,An),qi.lerp(.9,.58,An),qi.lerp(.75,.85,An)),ku.intensity=qi.lerp(.92,.21,An),Oe.setNight(An);const s=Pe.getActiveStationIds();Oe.setActiveStations(s);const r=s.has("stove"),o=s.has("workbench"),a=s.has("utekok");for(const u of Oe.warmLights){const E=(!u.light.parent||u.light.parent.visible)&&Se[u.zone]>=u.minTier,M=1+Math.sin(fs*7.5+u.light.position.x*2)*u.flicker*.25+Math.sin(fs*13.2)*u.flicker*.12,U=u.zone==="kitchen"?Se.kitchen===0?.48:Se.kitchen===1?.54:.6:u.zone==="workshop"&&o?.55:.18,L=qi.lerp(U,1.35,An);let P=1;u.zone==="kitchen"&&r&&(P=Se.kitchen===0?1.48:1.25),u.zone==="workshop"&&o&&(P=1.38),u.zone==="yard"&&a&&u.light.position.x<-5&&(P=1.32),u.light.intensity=E?u.baseIntensity*L*M*P:0}const l=ln==="carry_store";if(wl(de,Qs,l?Bd*v2:Bd,t))de.setAnim(l?"carry_box":an==="carry_serve"?"carry":"walk");else if(Ve)if(Se[Ve.zone]>=Ve.minTier)if(Kc(Ve.id),Pe.reserve(Ve.id,"player"),Ot=Ve,Ve=null,de.setFlipX(Cd(Ot)),de.setAnim(Yo(Ot.verb,Nd,{tier:Se[Ot.zone],anchor:Ot,craftCategory:Qn})),Ue(Ot.id==="workbench"?er[Qn].workToast:Ot.activeToast(Se[Ot.zone])),an==="chop"&&Ot.id==="counter")xs=3.4;else if(an==="cook"&&Ot.id==="stove")xs=3.8;else if(fi&&zn(Ot.id))Ss=g2,de.setAnim("eat");else if(an==="carry_serve"&&Ot.id==="table_serve"){const u=Ye.completeMealCook(Se.kitchen);Ri=!0,Oe.setMealServed(!0);const v=u.leveledUp?" · Matlagning NIVA UPP!":"";Ue(`Mat serverad! +${u.yieldMeals} Måltid (+28 XP)${v}`),y2(),an="served_pause",xs=1.1}else if(ln==="craft"&&Ot.id==="workbench")ir=3.6;else if(ln==="carry_store"&&Ot.id==="hall_storage"){const u=Ye.completeWorkbenchCraft("player",Se.workshop);Oe.setCraftStored(!1),de.setAnim("place_box");const v=u.unlockedGear?` · Ny: ${u.unlockedGear}!`:"";Ue(`${er[Qn].doneToast} +${u.virkeGain} Virke (+${er[Qn].xp} XP)${v}`),ln="stored_pause",ir=x2}else(Ot.id==="well"||Ot.id==="radio"||Ot.id==="bed"||Ot.id==="utekok")&&(Ir=2.8);else Ue(Ve.coldMessage),Ve=null,Ot=null,an="none",de.setAnim("idle");else if(Ot)if(Se[Ot.zone]>=Ot.minTier){if(ln==="stored_pause"&&Ot.id==="hall_storage"?de.setAnim("place_box"):de.setAnim(fi&&zn(Ot.id)?"eat":Yo(Ot.verb,Nd,{tier:Se[Ot.zone],anchor:Ot,craftCategory:Qn})),fi&&zn(Ot.id)&&(Ss-=t,Ss<=0&&b2()),Ir>0&&(Ir-=t,Ir<=0&&Ot)){const u=Ot.id;if(u==="workbench"){const v=Ye.completeWorkbenchCraft("player",Se.workshop),E=v.unlockedGear?` · Ny: ${v.unlockedGear}!`:"";Ue(`+${v.virkeGain} Virke (+24 Snickeri XP)${E}`)}else if(u==="well"){const v=Ye.completeWellDraw("player",Se.yard);Ue(`+${v.waterGain} Vatten (+18 Överlevnad XP)`)}else if(u==="radio"){const v=Ye.completeRadioScan("player");Ue(`Radiosignal #${v.signals} mottagen! (+25 Överlevnad XP)`)}else if(u==="bed")Ye.completeBedRest("player",Se.bedroom),Ue("Utvilad! +Energi & +Värme");else if(u==="utekok"){const v=Ye.completeMealCook(Se.yard);Ue(`Utekök klart! +${v.yieldMeals} Måltider (+28 XP)`)}Ir=4.2}if(an!=="none"&&(xs-=t,xs<=0))if(an==="chop"){const u=Pe.get("stove");u&&(an="cook",si(u.standPos,u,!0))}else if(an==="cook"){const u=Pe.get("table_serve");u&&(an="carry_serve",si(u.standPos,u,!0),Ue("Carrying hot stew to the kitchen table..."))}else an==="served_pause"&&(Pe.releaseByOccupant("player"),Ot=null,an="none",de.setAnim("idle"));if(ln!=="none"&&(ir-=t,ir<=0))if(ln==="craft"){const u=Pe.get("hall_storage");u&&(ln="carry_store",si(u.standPos,u,!1,!0),Ue(er[Qn].carryToast))}else ln==="stored_pause"&&(Oe.setCraftStored(!0),Pe.releaseByOccupant("player"),Ot=null,ln="none",de.setAnim("idle"))}else Pe.releaseByOccupant("player"),Ot=null,an="none",de.setAnim("idle");else de.setAnim("idle");{const u=Pe.get("workbench"),v=!!u&&Se[u.zone]>=u.minTier,E=(Ot==null?void 0:Ot.id)==="workbench"||(Ve==null?void 0:Ve.id)==="workbench",M=(re==null?void 0:re.id)==="workbench",U=(ti==null?void 0:ti.id)==="workbench",L=v&&!ba.isDrawerOpen()&&(U||E||ln==="craft");Ec.setVisible(L);const P=E||ln==="craft"?Qn:M?yl:Qn,N=(Ot==null?void 0:Ot.id)==="workbench"||(re==null?void 0:re.id)==="workbench";Oe.setCraftCategoryProps(P,v&&N),Oe.setWorkbenchCrafting(v&&N),Pe.setCraftCategory(P)}let c=null,d=2.45;for(const u of Pe.all()){if(zn(u.id)||u.id==="table_serve"||Se[u.zone]<u.minTier)continue;const v=Math.hypot(de.group.position.x-u.standPos.x,de.group.position.z-u.standPos.z);v<d&&(d=v,c=u)}if(ti=c,ti&&!Ot?((ti.id==="counter"||ti.id==="stove")&&(Ye.get().tableMealServed||Ri)?Fr.textContent="Mat står på bordet":Fr.textContent=ti.actionLabel(Se[ti.zone]),Fr.classList.remove("hidden")):Fr.classList.add("hidden"),ei.length>0){const u=zn(Ce==null?void 0:Ce.id)?2.85:1.85;wl(me,ei,u,t),me.setAnim("walk")}else if(Ce)if(zn(Ce.id)&&((Ot==null?void 0:Ot.id)===Ce.id||(Ve==null?void 0:Ve.id)===Ce.id)){const u=Jc({x:me.group.position.x,z:me.group.position.z},"erik");u?(Ce=u,ei=Ki({x:me.group.position.x,z:me.group.position.z},u.standPos)):(Ce=null,Yi=1.5)}else Se[Ce.zone]>=Ce.minTier&&Pe.reserve(Ce.id,"erik")?(re=Ce,Ce=null,me.setFlipX(Cd(re)),me.setAnim(Yo(re.verb,Fd,{tier:Se[re.zone],anchor:re,craftCategory:yl})),zn(re.id)?(Yi=9.5,Ue("Erik sat down to enjoy the warm stew!")):Yi=5.5+Math.random()*2.5):(Ce=null,Yi=1.2);else if(me.setAnim(re?Yo(re.verb,Fd,{tier:Se[re.zone],anchor:re,craftCategory:yl}):"idle"),Yi-=t,Yi<=0){if(re){if(zn(re.id)&&(Ri||Ye.get().tableMealServed)){const v=fi||zn(Ot==null?void 0:Ot.id)||zn(Ve==null?void 0:Ve.id),E=Ye.eatTableMeal("erik",!v);v||(Ri=!1,Oe.setMealServed(!1)),Ue(`Erik åt upp grytan! +${E.hungerGain} Hunger, +${E.humorGain} Humör`)}else if(re.id==="workbench"){const v=Ye.completeWorkbenchCraft("erik",Se.workshop);Ue(`Erik snickrade: +${v.virkeGain} Virke`)}else if(re.id==="well"){const v=Ye.completeWellDraw("erik",Se.yard);Ue(`Erik hämtade vatten: +${v.waterGain} Vatten`)}Pe.releaseByOccupant("erik"),re=null}const u=Math.random()<.72?Pe.pickNpcAnchor("erik",Se,_2):null;u?(Ce=u,ei=Ki({x:me.group.position.x,z:me.group.position.z},u.standPos)):(ar=(ar+1)%ga.length,ei=Ki({x:me.group.position.x,z:me.group.position.z},ga[ar]),Yi=3+Math.random()*2.2)}ln==="stored_pause"&&(Ot==null?void 0:Ot.id)==="hall_storage"?(de.setAnim("place_box"),de.setFacingAngle(Math.PI),de.setPlaybackRate(1),de.getFrame()>=3&&Oe.setCraftStored(!0)):de.setPlaybackRate(1),Oe.setStationOccupied("workbench",null);let f=!1,m=!1;for(const u of Fu){const v=(Ot==null?void 0:Ot.id)===u&&Qs.length===0?{occupant:"player",variant:"eat"}:(re==null?void 0:re.id)===u&&ei.length===0?{occupant:"erik",variant:"eat"}:null;Oe.setStationOccupied(u,v),(v==null?void 0:v.occupant)==="player"&&(f=!0),(v==null?void 0:v.occupant)==="erik"&&(m=!0)}de.group.visible=!f,me.group.visible=!m;const _=(Ot==null?void 0:Ot.id)==="workbench"&&Qs.length===0,x=(re==null?void 0:re.id)==="workbench"&&ei.length===0,g=ln==="stored_pause"&&(Ot==null?void 0:Ot.id)==="hall_storage"&&Qs.length===0;Rd(de,_||g),Rd(me,x),_&&Ot&&(de.group.position.x=Ot.standPos.x+kd.x,de.group.position.z=Ot.standPos.z+kd.z,de.setFlipX(!1)),x&&re&&(me.group.position.x=re.standPos.x+zd.x,me.group.position.z=re.standPos.z+zd.z,me.setFlipX(!1));{const u=de.group.position,v=me.group.position,E=v.x-u.x,M=v.z-u.z,U=Math.hypot(E,M);if(U>.001&&U<.72&&Qs.length===0&&ei.length===0){const N=(.72-U)*.5,A=E/U,b=M/U;re?Ot||(u.x-=A*N,u.z-=b*N):(v.x+=A*N,v.z+=b*N)}const L=pa({x:u.x,z:u.z});u.x=L.x,u.z=L.z;const P=pa({x:v.x,z:v.z});v.x=P.x,v.z=P.z}if(Sl.length>0?(wl(Ai,Sl,1.45,t),Ai.setAnim("walk")):(Ai.setAnim("idle"),bl-=t,bl<=0&&(El=(El+1)%Gd.length,Sl=Ki({x:Ai.group.position.x,z:Ai.group.position.z},Gd[El]),bl=2.8+Math.random()*3)),Cl(de,t),Cl(me,t),Cl(Ai,t),de.update(t,qn),me.update(t,qn),Ai.update(t,qn),Oe.updateStationStates(t,qn,I2),Oe.updateProps(fs,qn),Pe.update(t,fs,Se),window.__hd2dState={playerAnim:de.getAnim(),playerFrame:de.getFrame(),playerPos:{x:+de.group.position.x.toFixed(2),z:+de.group.position.z.toFixed(2)},playerWallViolation:Ld({x:de.group.position.x,z:de.group.position.z}),erikPos:{x:+me.group.position.x.toFixed(2),z:+me.group.position.z.toFixed(2)},erikWallViolation:Ld({x:me.group.position.x,z:me.group.position.z}),zoneTiers:{...Se},isNight:vs,workingStation:(Ot==null?void 0:Ot.id)??null,erikStation:(re==null?void 0:re.id)??null,erikAnim:me.getAnim(),mealStep:an,mealServed:Ri,playerEatingMeal:fi,playerEatTimer:+Ss.toFixed(2),workshopStep:ln,craftCategory:Qn,craftPickerVisible:Ec.isVisible(),activeStations:[...s],stationStates:Oe.getStationStates(),playerVisible:de.group.visible,erikVisible:me.group.visible},Zi&&(Oe.sightConePivot.rotation.y=Math.PI*.85+Math.sin(fs*.75)*.52),Nr<.55){Nr+=t;const u=Nr/.55;Di.scale.setScalar(.6+u*1.45),Di.material.opacity=(1-u)*.85,Nr>=.55&&(Di.visible=!1)}for(let u=na.length-1;u>=0;u--){const v=na[u];if(v.life+=t,v.life>=v.maxLife){xn.remove(v.mesh),v.mesh.material.dispose(),na.splice(u,1);continue}v.vel.y-=4.2*t,v.mesh.position.addScaledVector(v.vel,t);const E=v.life/v.maxLife;v.mesh.scale.setScalar(1-E*.7),v.mesh.material.opacity=(1-E)*.9}if(Yn){const u=Zc.attributes.position;for(let v=0;v<Sa;v++){let E=u.getY(v)-Hu[v]*t,M=u.getX(v)+Math.sin(fs*1.2+v)*.35*t;E<.1&&(E=13.5,M=(Math.random()-.5)*32),u.setXY(v,M,E)}u.needsUpdate=!0}Bi.render(xn,qn)}window.__hd2dGoToStation=i=>th(i);window.__hd2dStartMealFlow=()=>Xu();window.__hd2dProject=(i,t,e)=>{const n=new I(i,t,e).project(qn),s=Fi.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}};window.__hd2dStartWorkshopFlow=i=>jc(i);window.__hd2dSetCraftCategory=i=>Ou(i)?(Yu(i),!0):!1;window.__hd2dWalkPlayerTo=(i,t)=>si({x:i,z:t},null);window.__hd2dGameState=()=>Ye.get();window.__hd2dOpenSheet=i=>ba.open(i);window.__hd2dCloseSheet=()=>ba.close();window.__hd2dAssignErik=i=>{const t=Pe.get(i);return!t||Se[t.zone]<t.minTier?!1:(Pe.releaseByOccupant("erik"),re=null,Ce=t,ei=Ki({x:me.group.position.x,z:me.group.position.z},t.standPos),!0)};qu(1);requestAnimationFrame($u);
