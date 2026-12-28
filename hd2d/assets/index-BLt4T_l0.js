var qf=Object.defineProperty;var Zf=(i,t,e)=>t in i?qf(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var de=(i,t,e)=>Zf(i,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Lc="175",$f=0,Rh=1,Kf=2,nd=1,id=2,bi=3,Ki=0,Dn=1,Rn=2,Zi=0,lr=1,la=2,Ch=3,Ph=4,Jf=5,_s=100,jf=101,Qf=102,tp=103,ep=104,np=200,ip=201,sp=202,rp=203,Nl=204,Fl=205,op=206,ap=207,lp=208,cp=209,hp=210,up=211,dp=212,fp=213,pp=214,Ol=0,zl=1,Bl=2,fr=3,kl=4,Hl=5,Gl=6,Vl=7,sd=0,mp=1,gp=2,$i=0,_p=1,vp=2,xp=3,rd=4,Mp=5,yp=6,Sp=7,od=300,pr=301,mr=302,Wl=303,Xl=304,Ma=306,ws=1e3,ti=1001,Yl=1002,ii=1003,bp=1004,po=1005,Sn=1006,Fa=1007,ys=1008,Li=1009,ad=1010,ld=1011,Yr=1012,Dc=1013,Ts=1014,Ti=1015,io=1016,Ic=1017,Uc=1018,qr=1020,cd=35902,hd=1021,ud=1022,ei=1023,dd=1024,fd=1025,Zr=1026,$r=1027,pd=1028,Nc=1029,md=1030,Fc=1031,Oc=1033,Qo=33776,ta=33777,ea=33778,na=33779,ql=35840,Zl=35841,$l=35842,Kl=35843,Jl=36196,jl=37492,Ql=37496,tc=37808,ec=37809,nc=37810,ic=37811,sc=37812,rc=37813,oc=37814,ac=37815,lc=37816,cc=37817,hc=37818,uc=37819,dc=37820,fc=37821,ia=36492,pc=36494,mc=36495,gd=36283,gc=36284,_c=36285,vc=36286,Ep=3200,wp=3201,_d=0,Tp=1,Yi="",We="srgb",gr="srgb-linear",ca="linear",ze="srgb",Os=7680,Lh=519,Ap=512,Rp=513,Cp=514,vd=515,Pp=516,Lp=517,Dp=518,Ip=519,xc=35044,Dh="300 es",Ai=2e3,ha=2001;class Sr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ih=1234567;const cr=Math.PI/180,Kr=180/Math.PI;function ci(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]+"-"+xn[t&255]+xn[t>>8&255]+"-"+xn[t>>16&15|64]+xn[t>>24&255]+"-"+xn[e&63|128]+xn[e>>8&255]+"-"+xn[e>>16&255]+xn[e>>24&255]+xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function zc(i,t){return(i%t+t)%t}function Up(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Np(i,t,e){return i!==t?(e-i)/(t-i):0}function Gr(i,t,e){return(1-e)*i+e*t}function Fp(i,t,e,n){return Gr(i,t,1-Math.exp(-e*n))}function Op(i,t=1){return t-Math.abs(zc(i,t*2)-t)}function zp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Bp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function kp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Hp(i,t){return i+Math.random()*(t-i)}function Gp(i){return i*(.5-Math.random())}function Vp(i){i!==void 0&&(Ih=i);let t=Ih+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Wp(i){return i*cr}function Xp(i){return i*Kr}function Yp(i){return(i&i-1)===0&&i!==0}function qp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Zp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $p(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),u=o((t+n)/2),h=r((t-n)/2),f=o((t-n)/2),m=r((n-t)/2),v=o((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*f,a*c);break;case"YZY":i.set(l*f,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*f,a*u,a*c);break;case"XZX":i.set(a*u,l*v,l*m,a*c);break;case"YXY":i.set(l*m,a*u,l*v,a*c);break;case"ZYZ":i.set(l*v,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Vi={DEG2RAD:cr,RAD2DEG:Kr,generateUUID:ci,clamp:ve,euclideanModulo:zc,mapLinear:Up,inverseLerp:Np,lerp:Gr,damp:Fp,pingpong:Op,smoothstep:zp,smootherstep:Bp,randInt:kp,randFloat:Hp,randFloatSpread:Gp,seededRandom:Vp,degToRad:Wp,radToDeg:Xp,isPowerOfTwo:Yp,ceilPowerOfTwo:qp,floorPowerOfTwo:Zp,setQuaternionFromProperEuler:$p,normalize:Oe,denormalize:Qn};class Bt{constructor(t=0,e=0){Bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class pe{constructor(t,e,n,s,r,o,a,l,c){pe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],m=n[5],v=n[8],x=s[0],g=s[3],p=s[6],A=s[1],T=s[4],_=s[7],C=s[2],L=s[5],D=s[8];return r[0]=o*x+a*A+l*C,r[3]=o*g+a*T+l*L,r[6]=o*p+a*_+l*D,r[1]=c*x+u*A+h*C,r[4]=c*g+u*T+h*L,r[7]=c*p+u*_+h*D,r[2]=f*x+m*A+v*C,r[5]=f*g+m*T+v*L,r[8]=f*p+m*_+v*D,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*r*u+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,m=c*r-o*l,v=e*h+n*f+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/v;return t[0]=h*x,t[1]=(s*c-u*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Oa.makeScale(t,e)),this}rotate(t){return this.premultiply(Oa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Oa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Oa=new pe;function xd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kp(){const i=Jr("canvas");return i.style.display="block",i}const Uh={};function sa(i){i in Uh||(Uh[i]=!0,console.warn(i))}function Jp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function jp(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Qp(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Nh=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fh=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function t0(){const i={enabled:!0,workingColorSpace:gr,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ze&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ze&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yi?ca:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[gr]:{primaries:t,whitePoint:n,transfer:ca,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:ze,toXYZ:Nh,fromXYZ:Fh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}const De=t0();function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let zs;class e0{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{zs===void 0&&(zs=Jr("canvas")),zs.width=t.width,zs.height=t.height;const s=zs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Jr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ci(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let n0=0;class Bc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:n0++}),this.uuid=ci(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(za(s[o].image)):r.push(za(s[o]))}else r=za(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function za(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?e0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let i0=0;class En extends Sr{constructor(t=En.DEFAULT_IMAGE,e=En.DEFAULT_MAPPING,n=ti,s=ti,r=Sn,o=ys,a=ei,l=Li,c=En.DEFAULT_ANISOTROPY,u=Yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=ci(),this.name="",this.source=new Bc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==od)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ws:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case Yl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ws:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case Yl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=od;En.DEFAULT_ANISOTROPY=1;class Be{constructor(t=0,e=0,n=0,s=1){Be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],m=l[5],v=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(v+g)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const T=(c+1)/2,_=(m+1)/2,C=(p+1)/2,L=(u+f)/4,D=(h+x)/4,U=(v+g)/4;return T>_&&T>C?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=L/n,r=D/n):_>C?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=L/s,r=U/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=D/r,s=U/r),this.set(n,s,r,e),this}let A=Math.sqrt((g-v)*(g-v)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(A)<.001&&(A=1),this.x=(g-v)/A,this.y=(h-x)/A,this.z=(f-u)/A,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this.w=ve(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this.w=ve(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class s0 extends Sr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new En(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Bc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class As extends s0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Md extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ii,this.minFilter=ii,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class r0 extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ii,this.minFilter=ii,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class so{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const f=r[o+0],m=r[o+1],v=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=v,t[e+3]=x;return}if(h!==x||l!==f||c!==m||u!==v){let g=1-a;const p=l*f+c*m+u*v+h*x,A=p>=0?1:-1,T=1-p*p;if(T>Number.EPSILON){const C=Math.sqrt(T),L=Math.atan2(C,p*A);g=Math.sin(g*L)/C,a=Math.sin(a*L)/C}const _=a*A;if(l=l*g+f*_,c=c*g+m*_,u=u*g+v*_,h=h*g+x*_,g===1-a){const C=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=C,c*=C,u*=C,h*=C}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[o],f=r[o+1],m=r[o+2],v=r[o+3];return t[e]=a*v+u*h+l*m-c*f,t[e+1]=l*v+u*f+c*h-a*m,t[e+2]=c*v+u*m+a*f-l*h,t[e+3]=u*v-a*h-l*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(r/2),f=l(n/2),m=l(s/2),v=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*m*v,this._y=c*m*h-f*u*v,this._z=c*u*v+f*m*h,this._w=c*u*h-f*m*v;break;case"YXZ":this._x=f*u*h+c*m*v,this._y=c*m*h-f*u*v,this._z=c*u*v-f*m*h,this._w=c*u*h+f*m*v;break;case"ZXY":this._x=f*u*h-c*m*v,this._y=c*m*h+f*u*v,this._z=c*u*v+f*m*h,this._w=c*u*h-f*m*v;break;case"ZYX":this._x=f*u*h-c*m*v,this._y=c*m*h+f*u*v,this._z=c*u*v-f*m*h,this._w=c*u*h+f*m*v;break;case"YZX":this._x=f*u*h+c*m*v,this._y=c*m*h+f*u*v,this._z=c*u*v-f*m*h,this._w=c*u*h-f*m*v;break;case"XZY":this._x=f*u*h-c*m*v,this._y=c*m*h-f*u*v,this._z=c*u*v+f*m*h,this._w=c*u*h+f*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=n+a+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(o-s)*m}else if(n>a&&n>h){const m=2*Math.sqrt(1+n-a-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+c)/m}else if(a>h){const m=2*Math.sqrt(1+a-n-h);this._w=(r-c)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-n-a);this._w=(o-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-s*a,this._w=o*u-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),u=2*(a*e-r*s),h=2*(r*n-o*e);return this.x=e+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ve(this.x,t.x,e.x),this.y=ve(this.y,t.y,e.y),this.z=ve(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ve(this.x,t,e),this.y=ve(this.y,t,e),this.z=ve(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ve(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ba.copy(this).projectOnVector(t),this.sub(Ba)}reflect(t){return this.sub(Ba.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ba=new I,Oh=new so;class br{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,qn):qn.fromBufferAttribute(r,o),qn.applyMatrix4(t.matrixWorld),this.expandByPoint(qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(t.matrixWorld),this.union(mo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qn),qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Rr),go.subVectors(this.max,Rr),Bs.subVectors(t.a,Rr),ks.subVectors(t.b,Rr),Hs.subVectors(t.c,Rr),Ni.subVectors(ks,Bs),Fi.subVectors(Hs,ks),as.subVectors(Bs,Hs);let e=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-as.z,as.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,as.z,0,-as.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-as.y,as.x,0];return!ka(e,Bs,ks,Hs,go)||(e=[1,0,0,0,1,0,0,0,1],!ka(e,Bs,ks,Hs,go))?!1:(_o.crossVectors(Ni,Fi),e=[_o.x,_o.y,_o.z],ka(e,Bs,ks,Hs,go))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const vi=[new I,new I,new I,new I,new I,new I,new I,new I],qn=new I,mo=new br,Bs=new I,ks=new I,Hs=new I,Ni=new I,Fi=new I,as=new I,Rr=new I,go=new I,_o=new I,ls=new I;function ka(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ls.fromArray(i,r);const a=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=t.dot(ls),c=e.dot(ls),u=n.dot(ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const o0=new br,Cr=new I,Ha=new I;class ro{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):o0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Cr.subVectors(t,this.center);const e=Cr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ha.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Cr.copy(t.center).add(Ha)),this.expandByPoint(Cr.copy(t.center).sub(Ha))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const xi=new I,Ga=new I,vo=new I,Oi=new I,Va=new I,xo=new I,Wa=new I;class ya{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xi.copy(this.origin).addScaledVector(this.direction,e),xi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ga.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),Oi.copy(this.origin).sub(Ga);const r=t.distanceTo(e)*.5,o=-this.direction.dot(vo),a=Oi.dot(this.direction),l=-Oi.dot(vo),c=Oi.lengthSq(),u=Math.abs(1-o*o);let h,f,m,v;if(u>0)if(h=o*l-a,f=o*a-l,v=r*u,h>=0)if(f>=-v)if(f<=v){const x=1/u;h*=x,f*=x,m=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;else f<=-v?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c):f<=v?(h=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),m=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ga).addScaledVector(vo,f),m}intersectSphere(t,e){xi.subVectors(t.center,this.origin);const n=xi.dot(this.direction),s=xi.dot(xi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xi)!==null}intersectTriangle(t,e,n,s,r){Va.subVectors(e,t),xo.subVectors(n,t),Wa.crossVectors(Va,xo);let o=this.direction.dot(Wa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Oi.subVectors(this.origin,t);const l=a*this.direction.dot(xo.crossVectors(Oi,xo));if(l<0)return null;const c=a*this.direction.dot(Va.cross(Oi));if(c<0||l+c>o)return null;const u=-a*Oi.dot(Wa);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ke{constructor(t,e,n,s,r,o,a,l,c,u,h,f,m,v,x,g){ke.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,u,h,f,m,v,x,g)}set(t,e,n,s,r,o,a,l,c,u,h,f,m,v,x,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=m,p[7]=v,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ke().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Gs.setFromMatrixColumn(t,0).length(),r=1/Gs.setFromMatrixColumn(t,1).length(),o=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,m=o*h,v=a*u,x=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=m+v*c,e[5]=f-x*c,e[9]=-a*l,e[2]=x-f*c,e[6]=v+m*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*u,m=l*h,v=c*u,x=c*h;e[0]=f+x*a,e[4]=v*a-m,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=m*a-v,e[6]=x+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*u,m=l*h,v=c*u,x=c*h;e[0]=f-x*a,e[4]=-o*h,e[8]=v+m*a,e[1]=m+v*a,e[5]=o*u,e[9]=x-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*u,m=o*h,v=a*u,x=a*h;e[0]=l*u,e[4]=v*c-m,e[8]=f*c+x,e[1]=l*h,e[5]=x*c+f,e[9]=m*c-v,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,m=o*c,v=a*l,x=a*c;e[0]=l*u,e[4]=x-f*h,e[8]=v*h+m,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=m*h+v,e[10]=f-x*h}else if(t.order==="XZY"){const f=o*l,m=o*c,v=a*l,x=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+x,e[5]=o*u,e[9]=m*h-v,e[2]=v*h-m,e[6]=a*u,e[10]=x*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(a0,t,l0)}lookAt(t,e,n){const s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),zi.crossVectors(n,Fn),zi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),zi.crossVectors(n,Fn)),zi.normalize(),Mo.crossVectors(Fn,zi),s[0]=zi.x,s[4]=Mo.x,s[8]=Fn.x,s[1]=zi.y,s[5]=Mo.y,s[9]=Fn.y,s[2]=zi.z,s[6]=Mo.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],m=n[13],v=n[2],x=n[6],g=n[10],p=n[14],A=n[3],T=n[7],_=n[11],C=n[15],L=s[0],D=s[4],U=s[8],w=s[12],b=s[1],F=s[5],K=s[9],Z=s[13],rt=s[2],at=s[6],st=s[10],dt=s[14],tt=s[3],Rt=s[7],Ht=s[11],Zt=s[15];return r[0]=o*L+a*b+l*rt+c*tt,r[4]=o*D+a*F+l*at+c*Rt,r[8]=o*U+a*K+l*st+c*Ht,r[12]=o*w+a*Z+l*dt+c*Zt,r[1]=u*L+h*b+f*rt+m*tt,r[5]=u*D+h*F+f*at+m*Rt,r[9]=u*U+h*K+f*st+m*Ht,r[13]=u*w+h*Z+f*dt+m*Zt,r[2]=v*L+x*b+g*rt+p*tt,r[6]=v*D+x*F+g*at+p*Rt,r[10]=v*U+x*K+g*st+p*Ht,r[14]=v*w+x*Z+g*dt+p*Zt,r[3]=A*L+T*b+_*rt+C*tt,r[7]=A*D+T*F+_*at+C*Rt,r[11]=A*U+T*K+_*st+C*Ht,r[15]=A*w+T*Z+_*dt+C*Zt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],m=t[14],v=t[3],x=t[7],g=t[11],p=t[15];return v*(+r*l*h-s*c*h-r*a*f+n*c*f+s*a*m-n*l*m)+x*(+e*l*m-e*c*f+r*o*f-s*o*m+s*c*u-r*l*u)+g*(+e*c*h-e*a*m-r*o*h+n*o*m+r*a*u-n*c*u)+p*(-s*a*u-e*l*h+e*a*f+s*o*h-n*o*f+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],m=t[11],v=t[12],x=t[13],g=t[14],p=t[15],A=h*g*c-x*f*c+x*l*m-a*g*m-h*l*p+a*f*p,T=v*f*c-u*g*c-v*l*m+o*g*m+u*l*p-o*f*p,_=u*x*c-v*h*c+v*a*m-o*x*m-u*a*p+o*h*p,C=v*h*l-u*x*l-v*a*f+o*x*f+u*a*g-o*h*g,L=e*A+n*T+s*_+r*C;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/L;return t[0]=A*D,t[1]=(x*f*r-h*g*r-x*s*m+n*g*m+h*s*p-n*f*p)*D,t[2]=(a*g*r-x*l*r+x*s*c-n*g*c-a*s*p+n*l*p)*D,t[3]=(h*l*r-a*f*r-h*s*c+n*f*c+a*s*m-n*l*m)*D,t[4]=T*D,t[5]=(u*g*r-v*f*r+v*s*m-e*g*m-u*s*p+e*f*p)*D,t[6]=(v*l*r-o*g*r-v*s*c+e*g*c+o*s*p-e*l*p)*D,t[7]=(o*f*r-u*l*r+u*s*c-e*f*c-o*s*m+e*l*m)*D,t[8]=_*D,t[9]=(v*h*r-u*x*r-v*n*m+e*x*m+u*n*p-e*h*p)*D,t[10]=(o*x*r-v*a*r+v*n*c-e*x*c-o*n*p+e*a*p)*D,t[11]=(u*a*r-o*h*r-u*n*c+e*h*c+o*n*m-e*a*m)*D,t[12]=C*D,t[13]=(u*x*s-v*h*s+v*n*f-e*x*f-u*n*g+e*h*g)*D,t[14]=(v*a*s-o*x*s-v*n*l+e*x*l+o*n*g-e*a*g)*D,t[15]=(o*h*s-u*a*s+u*n*l-e*h*l-o*n*f+e*a*f)*D,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,m=r*u,v=r*h,x=o*u,g=o*h,p=a*h,A=l*c,T=l*u,_=l*h,C=n.x,L=n.y,D=n.z;return s[0]=(1-(x+p))*C,s[1]=(m+_)*C,s[2]=(v-T)*C,s[3]=0,s[4]=(m-_)*L,s[5]=(1-(f+p))*L,s[6]=(g+A)*L,s[7]=0,s[8]=(v+T)*D,s[9]=(g-A)*D,s[10]=(1-(f+x))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Gs.set(s[0],s[1],s[2]).length();const o=Gs.set(s[4],s[5],s[6]).length(),a=Gs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Zn.copy(this);const c=1/r,u=1/o,h=1/a;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=u,Zn.elements[5]*=u,Zn.elements[6]*=u,Zn.elements[8]*=h,Zn.elements[9]*=h,Zn.elements[10]*=h,e.setFromRotationMatrix(Zn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ai){const l=this.elements,c=2*r/(e-t),u=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s);let m,v;if(a===Ai)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===ha)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ai){const l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(o-r),f=(e+t)*c,m=(n+s)*u;let v,x;if(a===Ai)v=(o+r)*h,x=-2*h;else if(a===ha)v=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Gs=new I,Zn=new ke,a0=new I(0,0,0),l0=new I(1,1,1),zi=new I,Mo=new I,Fn=new I,zh=new ke,Bh=new so;class hi{constructor(t=0,e=0,n=0,s=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ve(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class kc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let c0=0;const kh=new I,Vs=new so,Mi=new ke,yo=new I,Pr=new I,h0=new I,u0=new so,Hh=new I(1,0,0),Gh=new I(0,1,0),Vh=new I(0,0,1),Wh={type:"added"},d0={type:"removed"},Ws={type:"childadded",child:null},Xa={type:"childremoved",child:null};class rn extends Sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c0++}),this.uuid=ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=rn.DEFAULT_UP.clone();const t=new I,e=new hi,n=new so,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new pe}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=rn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(Hh,t)}rotateY(t){return this.rotateOnAxis(Gh,t)}rotateZ(t){return this.rotateOnAxis(Vh,t)}translateOnAxis(t,e){return kh.copy(t).applyQuaternion(this.quaternion),this.position.add(kh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hh,t)}translateY(t){return this.translateOnAxis(Gh,t)}translateZ(t){return this.translateOnAxis(Vh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yo.copy(t):yo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Pr,yo,this.up):Mi.lookAt(yo,Pr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(Mi),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wh),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(d0),Xa.child=t,this.dispatchEvent(Xa),Xa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wh),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,t,h0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pr,u0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),m=o(t.animations),v=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}rn.DEFAULT_UP=new I(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $n=new I,yi=new I,Ya=new I,Si=new I,Xs=new I,Ys=new I,Xh=new I,qa=new I,Za=new I,$a=new I,Ka=new Be,Ja=new Be,ja=new Be;class kn{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),yi.subVectors(n,e),Ya.subVectors(t,e);const o=$n.dot($n),a=$n.dot(yi),l=$n.dot(Ya),c=yi.dot(yi),u=yi.dot(Ya),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,m=(c*l-a*u)*f,v=(o*u-a*l)*f;return r.set(1-m-v,v,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(o,Si.y),l.addScaledVector(a,Si.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ka.setScalar(0),Ja.setScalar(0),ja.setScalar(0),Ka.fromBufferAttribute(t,e),Ja.fromBufferAttribute(t,n),ja.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ka,r.x),o.addScaledVector(Ja,r.y),o.addScaledVector(ja,r.z),o}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),yi.subVectors(t,e),$n.cross(yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),$n.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return kn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return kn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return kn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return kn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return kn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Xs.subVectors(s,n),Ys.subVectors(r,n),qa.subVectors(t,n);const l=Xs.dot(qa),c=Ys.dot(qa);if(l<=0&&c<=0)return e.copy(n);Za.subVectors(t,s);const u=Xs.dot(Za),h=Ys.dot(Za);if(u>=0&&h<=u)return e.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Xs,o);$a.subVectors(t,r);const m=Xs.dot($a),v=Ys.dot($a);if(v>=0&&m<=v)return e.copy(r);const x=m*c-l*v;if(x<=0&&c>=0&&v<=0)return a=c/(c-v),e.copy(n).addScaledVector(Ys,a);const g=u*v-m*h;if(g<=0&&h-u>=0&&m-v>=0)return Xh.subVectors(r,s),a=(h-u)/(h-u+(m-v)),e.copy(s).addScaledVector(Xh,a);const p=1/(g+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(Xs,o).addScaledVector(Ys,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const yd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},So={h:0,s:0,l:0};function Qa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Yt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=n,De.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=De.workingColorSpace){if(t=zc(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Qa(o,r,t+1/3),this.g=Qa(o,r,t),this.b=Qa(o,r,t-1/3)}return De.toWorkingColorSpace(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){const n=yd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=hr(t.r),this.g=hr(t.g),this.b=hr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return De.fromWorkingColorSpace(Mn.copy(this),t),Math.round(ve(Mn.r*255,0,255))*65536+Math.round(ve(Mn.g*255,0,255))*256+Math.round(ve(Mn.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.fromWorkingColorSpace(Mn.copy(this),e);const n=Mn.r,s=Mn.g,r=Mn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=De.workingColorSpace){return De.fromWorkingColorSpace(Mn.copy(this),e),t.r=Mn.r,t.g=Mn.g,t.b=Mn.b,t}getStyle(t=We){De.fromWorkingColorSpace(Mn.copy(this),t);const e=Mn.r,n=Mn.g,s=Mn.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(So);const n=Gr(Bi.h,So.h,e),s=Gr(Bi.s,So.s,e),r=Gr(Bi.l,So.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Mn=new Yt;Yt.NAMES=yd;let f0=0;class ji extends Sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=ci(),this.name="",this.type="Material",this.blending=lr,this.side=Ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nl,this.blendDst=Fl,this.blendEquation=_s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==lr&&(n.blending=this.blending),this.side!==Ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nl&&(n.blendSrc=this.blendSrc),this.blendDst!==Fl&&(n.blendDst=this.blendDst),this.blendEquation!==_s&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ne extends ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=sd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const sn=new I,bo=new Bt;let p0=0;class In{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:p0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xc,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bo.fromBufferAttribute(this,e),bo.applyMatrix3(t),this.setXY(e,bo.x,bo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Qn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Qn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Qn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Qn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xc&&(t.usage=this.usage),t}}class Sd extends In{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class bd extends In{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ue extends In{constructor(t,e,n){super(new Float32Array(t),e,n)}}let m0=0;const Gn=new ke,tl=new rn,qs=new I,On=new br,Lr=new br,cn=new I;class nn extends Sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xd(t)?bd:Sd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gn.makeRotationFromQuaternion(t),this.applyMatrix4(Gn),this}rotateX(t){return Gn.makeRotationX(t),this.applyMatrix4(Gn),this}rotateY(t){return Gn.makeRotationY(t),this.applyMatrix4(Gn),this}rotateZ(t){return Gn.makeRotationZ(t),this.applyMatrix4(Gn),this}translate(t,e,n){return Gn.makeTranslation(t,e,n),this.applyMatrix4(Gn),this}scale(t,e,n){return Gn.makeScale(t,e,n),this.applyMatrix4(Gn),this}lookAt(t){return tl.lookAt(t),tl.updateMatrix(),this.applyMatrix4(tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ue(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new br);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ro);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Lr.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(On.min,Lr.min),On.expandByPoint(cn),cn.addVectors(On.max,Lr.max),On.expandByPoint(cn)):(On.expandByPoint(Lr.min),On.expandByPoint(Lr.max))}On.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)cn.fromBufferAttribute(a,c),l&&(qs.fromBufferAttribute(t,c),cn.add(qs)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new In(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let U=0;U<n.count;U++)a[U]=new I,l[U]=new I;const c=new I,u=new I,h=new I,f=new Bt,m=new Bt,v=new Bt,x=new I,g=new I;function p(U,w,b){c.fromBufferAttribute(n,U),u.fromBufferAttribute(n,w),h.fromBufferAttribute(n,b),f.fromBufferAttribute(r,U),m.fromBufferAttribute(r,w),v.fromBufferAttribute(r,b),u.sub(c),h.sub(c),m.sub(f),v.sub(f);const F=1/(m.x*v.y-v.x*m.y);isFinite(F)&&(x.copy(u).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(F),g.copy(h).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(F),a[U].add(x),a[w].add(x),a[b].add(x),l[U].add(g),l[w].add(g),l[b].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let U=0,w=A.length;U<w;++U){const b=A[U],F=b.start,K=b.count;for(let Z=F,rt=F+K;Z<rt;Z+=3)p(t.getX(Z+0),t.getX(Z+1),t.getX(Z+2))}const T=new I,_=new I,C=new I,L=new I;function D(U){C.fromBufferAttribute(s,U),L.copy(C);const w=a[U];T.copy(w),T.sub(C.multiplyScalar(C.dot(w))).normalize(),_.crossVectors(L,w);const F=_.dot(l[U])<0?-1:1;o.setXYZW(U,T.x,T.y,T.z,F)}for(let U=0,w=A.length;U<w;++U){const b=A[U],F=b.start,K=b.count;for(let Z=F,rt=F+K;Z<rt;Z+=3)D(t.getX(Z+0)),D(t.getX(Z+1)),D(t.getX(Z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new In(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new I,r=new I,o=new I,a=new I,l=new I,c=new I,u=new I,h=new I;if(t)for(let f=0,m=t.count;f<m;f+=3){const v=t.getX(f+0),x=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,g),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let m=0,v=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?m=l[x]*a.data.stride+a.offset:m=l[x]*u;for(let p=0;p<u;p++)f[v++]=c[m++]}return new In(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new nn,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],m=t(f,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const m=c[h];u.push(m.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yh=new ke,cs=new ya,Eo=new ro,qh=new I,wo=new I,To=new I,Ao=new I,el=new I,Ro=new I,Zh=new I,Co=new I;class Ut extends rn{constructor(t=new nn,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ro.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(el.fromBufferAttribute(h,t),o?Ro.addScaledVector(el,u):Ro.addScaledVector(el.sub(e),u))}e.add(Ro)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(Eo.containsPoint(cs.origin)===!1&&(cs.intersectSphere(Eo,qh)===null||cs.origin.distanceToSquared(qh)>(t.far-t.near)**2))&&(Yh.copy(r).invert(),cs.copy(t.ray).applyMatrix4(Yh),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,x=f.length;v<x;v++){const g=f[v],p=o[g.materialIndex],A=Math.max(g.start,m.start),T=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let _=A,C=T;_<C;_+=3){const L=a.getX(_),D=a.getX(_+1),U=a.getX(_+2);s=Po(this,p,t,n,c,u,h,L,D,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const v=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let g=v,p=x;g<p;g+=3){const A=a.getX(g),T=a.getX(g+1),_=a.getX(g+2);s=Po(this,o,t,n,c,u,h,A,T,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,x=f.length;v<x;v++){const g=f[v],p=o[g.materialIndex],A=Math.max(g.start,m.start),T=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let _=A,C=T;_<C;_+=3){const L=_,D=_+1,U=_+2;s=Po(this,p,t,n,c,u,h,L,D,U),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const v=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let g=v,p=x;g<p;g+=3){const A=g,T=g+1,_=g+2;s=Po(this,o,t,n,c,u,h,A,T,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function g0(i,t,e,n,s,r,o,a){let l;if(t.side===Dn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ki,a),l===null)return null;Co.copy(a),Co.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Co);return c<e.near||c>e.far?null:{distance:c,point:Co.clone(),object:i}}function Po(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,wo),i.getVertexPosition(l,To),i.getVertexPosition(c,Ao);const u=g0(i,t,e,n,wo,To,Ao,Zh);if(u){const h=new I;kn.getBarycoord(Zh,wo,To,Ao,h),s&&(u.uv=kn.getInterpolatedAttribute(s,a,l,c,h,new Bt)),r&&(u.uv1=kn.getInterpolatedAttribute(r,a,l,c,h,new Bt)),o&&(u.normal=kn.getInterpolatedAttribute(o,a,l,c,h,new I),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new I,materialIndex:0};kn.getNormal(wo,To,Ao,f.normal),u.face=f,u.barycoord=h}return u}class Cs extends nn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,m=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ue(c,3)),this.setAttribute("normal",new Ue(u,3)),this.setAttribute("uv",new Ue(h,2));function v(x,g,p,A,T,_,C,L,D,U,w){const b=_/D,F=C/U,K=_/2,Z=C/2,rt=L/2,at=D+1,st=U+1;let dt=0,tt=0;const Rt=new I;for(let Ht=0;Ht<st;Ht++){const Zt=Ht*F-Z;for(let Mt=0;Mt<at;Mt++){const jt=Mt*b-K;Rt[x]=jt*A,Rt[g]=Zt*T,Rt[p]=rt,c.push(Rt.x,Rt.y,Rt.z),Rt[x]=0,Rt[g]=0,Rt[p]=L>0?1:-1,u.push(Rt.x,Rt.y,Rt.z),h.push(Mt/D),h.push(1-Ht/U),dt+=1}}for(let Ht=0;Ht<U;Ht++)for(let Zt=0;Zt<D;Zt++){const Mt=f+Zt+at*Ht,jt=f+Zt+at*(Ht+1),V=f+(Zt+1)+at*(Ht+1),vt=f+(Zt+1)+at*Ht;l.push(Mt,jt,vt),l.push(jt,V,vt),tt+=6}a.addGroup(m,tt,w),m+=tt,f+=dt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function _r(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Tn(i){const t={};for(let e=0;e<i.length;e++){const n=_r(i[e]);for(const s in n)t[s]=n[s]}return t}function _0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ed(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}const v0={clone:_r,merge:Tn};var x0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ji extends ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x0,this.fragmentShader=M0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_r(t.uniforms),this.uniformsGroups=_0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class wd extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ki=new I,$h=new Bt,Kh=new Bt;class Bn extends wd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Kr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(cr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kr*2*Math.atan(Math.tan(cr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,$h,Kh),e.subVectors(Kh,$h)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(cr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Zs=-90,$s=1;class y0 extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Bn(Zs,$s,t,e);s.layers=this.layers,this.add(s);const r=new Bn(Zs,$s,t,e);r.layers=this.layers,this.add(r);const o=new Bn(Zs,$s,t,e);o.layers=this.layers,this.add(o);const a=new Bn(Zs,$s,t,e);a.layers=this.layers,this.add(a);const l=new Bn(Zs,$s,t,e);l.layers=this.layers,this.add(l);const c=new Bn(Zs,$s,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,f,m),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class Td extends En{constructor(t=[],e=pr,n,s,r,o,a,l,c,u){super(t,e,n,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class S0 extends As{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Td(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cs(5,5,5),r=new Ji({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Dn,blending:Zi});r.uniforms.tEquirect.value=e;const o=new Ut(s,r),a=e.minFilter;return e.minFilter===ys&&(e.minFilter=Sn),new y0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class oe extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const b0={type:"move"};class nl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const g=e.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,v=.005;c.inputState.pinching&&f>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(b0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new oe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Hc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Yt(t),this.density=e}clone(){return new Hc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class E0 extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class w0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xc,this.updateRanges=[],this.version=0,this.uuid=ci()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ci()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const wn=new I;class ua{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Qn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Qn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Qn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Qn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Qn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),r=Oe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new In(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ua(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Gc extends ji{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ks;const Dr=new I,Js=new I,js=new I,Qs=new Bt,Ir=new Bt,Ad=new ke,Lo=new I,Ur=new I,Do=new I,Jh=new Bt,il=new Bt,jh=new Bt;class Vc extends rn{constructor(t=new Gc){if(super(),this.isSprite=!0,this.type="Sprite",Ks===void 0){Ks=new nn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new w0(e,5);Ks.setIndex([0,1,2,0,2,3]),Ks.setAttribute("position",new ua(n,3,0,!1)),Ks.setAttribute("uv",new ua(n,2,3,!1))}this.geometry=Ks,this.material=t,this.center=new Bt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),Ad.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-js.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Io(Lo.set(-.5,-.5,0),js,o,Js,s,r),Io(Ur.set(.5,-.5,0),js,o,Js,s,r),Io(Do.set(.5,.5,0),js,o,Js,s,r),Jh.set(0,0),il.set(1,0),jh.set(1,1);let a=t.ray.intersectTriangle(Lo,Ur,Do,!1,Dr);if(a===null&&(Io(Ur.set(-.5,.5,0),js,o,Js,s,r),il.set(0,1),a=t.ray.intersectTriangle(Lo,Do,Ur,!1,Dr),a===null))return;const l=t.ray.origin.distanceTo(Dr);l<t.near||l>t.far||e.push({distance:l,point:Dr.clone(),uv:kn.getInterpolation(Dr,Lo,Ur,Do,Jh,il,jh,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Io(i,t,e,n,s,r){Qs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ir.x=r*Qs.x-s*Qs.y,Ir.y=s*Qs.x+r*Qs.y):Ir.copy(Qs),i.copy(t),i.x+=Ir.x,i.y+=Ir.y,i.applyMatrix4(Ad)}const sl=new I,T0=new I,A0=new pe;class ps{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=sl.subVectors(n,e).cross(T0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(sl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||A0.getNormalMatrix(t),s=this.coplanarPoint(sl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hs=new ro,Uo=new I;class Wc{constructor(t=new ps,e=new ps,n=new ps,s=new ps,r=new ps,o=new ps){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ai){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],m=s[8],v=s[9],x=s[10],g=s[11],p=s[12],A=s[13],T=s[14],_=s[15];if(n[0].setComponents(l-r,f-c,g-m,_-p).normalize(),n[1].setComponents(l+r,f+c,g+m,_+p).normalize(),n[2].setComponents(l+o,f+u,g+v,_+A).normalize(),n[3].setComponents(l-o,f-u,g-v,_-A).normalize(),n[4].setComponents(l-a,f-h,g-x,_-T).normalize(),e===Ai)n[5].setComponents(l+a,f+h,g+x,_+T).normalize();else if(e===ha)n[5].setComponents(a,h,x,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){return hs.center.set(0,0,0),hs.radius=.7071067811865476,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Uo.x=s.normal.x>0?t.max.x:t.min.x,Uo.y=s.normal.y>0?t.max.y:t.min.y,Uo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xc extends ji{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const da=new I,fa=new I,Qh=new ke,Nr=new ya,No=new ro,rl=new I,tu=new I;class Rd extends rn{constructor(t=new nn,e=new Xc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)da.fromBufferAttribute(e,s-1),fa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=da.distanceTo(fa);t.setAttribute("lineDistance",new Ue(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),No.copy(n.boundingSphere),No.applyMatrix4(s),No.radius+=r,t.ray.intersectsSphere(No)===!1)return;Qh.copy(s).invert(),Nr.copy(t.ray).applyMatrix4(Qh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const m=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let x=m,g=v-1;x<g;x+=c){const p=u.getX(x),A=u.getX(x+1),T=Fo(this,t,Nr,l,p,A,x);T&&e.push(T)}if(this.isLineLoop){const x=u.getX(v-1),g=u.getX(m),p=Fo(this,t,Nr,l,x,g,v-1);p&&e.push(p)}}else{const m=Math.max(0,o.start),v=Math.min(f.count,o.start+o.count);for(let x=m,g=v-1;x<g;x+=c){const p=Fo(this,t,Nr,l,x,x+1,x);p&&e.push(p)}if(this.isLineLoop){const x=Fo(this,t,Nr,l,v-1,m,v-1);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Fo(i,t,e,n,s,r,o){const a=i.geometry.attributes.position;if(da.fromBufferAttribute(a,s),fa.fromBufferAttribute(a,r),e.distanceSqToSegment(da,fa,rl,tu)>n)return;rl.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(rl);if(!(c<t.near||c>t.far))return{distance:c,point:tu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}const eu=new I,nu=new I;class R0 extends Rd{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)eu.fromBufferAttribute(e,s),nu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+eu.distanceTo(nu);t.setAttribute("lineDistance",new Ue(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class C0 extends Rd{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class pa extends ji{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const iu=new ke,Mc=new ya,Oo=new ro,zo=new I;class yc extends rn{constructor(t=new nn,e=new pa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(s),Oo.radius+=r,t.ray.intersectsSphere(Oo)===!1)return;iu.copy(s).invert(),Mc.copy(t.ray).applyMatrix4(iu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const f=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let v=f,x=m;v<x;v++){const g=c.getX(v);zo.fromBufferAttribute(h,g),su(zo,g,l,s,t,e,this)}}else{const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=f,x=m;v<x;v++)zo.fromBufferAttribute(h,v),su(zo,v,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function su(i,t,e,n,s,r,o){const a=Mc.distanceSqToPoint(i);if(a<e){const l=new I;Mc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ir extends En{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cd extends En{constructor(t,e,n=Ts,s,r,o,a=ii,l=ii,c,u=Zr){if(u!==Zr&&u!==$r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,s,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class ui{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const u=n[s],f=n[s+1]-u,m=(o-u)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Bt:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new I,s=[],r=[],o=[],a=new I,l=new ke;for(let m=0;m<=t;m++){const v=m/t;s[m]=this.getTangentAt(v,new I)}r[0]=new I,o[0]=new I;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(ve(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(a,v))}o[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(ve(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(m=-m);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],m*v)),o[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Yc extends ui{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Bt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*u-m*h+this.aX,c=f*h+m*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class P0 extends Yc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function qc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let f=(o-r)/c-(a-r)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,m*=u,s(o,a,f,m)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Bo=new I,ol=new qc,al=new qc,ll=new qc;class L0 extends ui{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%r]:(Bo.subVectors(s[0],s[1]).add(s[0]),c=Bo);const h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(Bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let v=Math.pow(c.distanceToSquared(h),m),x=Math.pow(h.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(u),m);x<1e-4&&(x=1),v<1e-4&&(v=x),g<1e-4&&(g=x),ol.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,v,x,g),al.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,v,x,g),ll.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,v,x,g)}else this.curveType==="catmullrom"&&(ol.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),al.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),ll.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return n.set(ol.calc(l),al.calc(l),ll.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ru(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function D0(i,t){const e=1-i;return e*e*t}function I0(i,t){return 2*(1-i)*i*t}function U0(i,t){return i*i*t}function Vr(i,t,e,n){return D0(i,t)+I0(i,e)+U0(i,n)}function N0(i,t){const e=1-i;return e*e*e*t}function F0(i,t){const e=1-i;return 3*e*e*i*t}function O0(i,t){return 3*(1-i)*i*i*t}function z0(i,t){return i*i*i*t}function Wr(i,t,e,n,s){return N0(i,t)+F0(i,e)+O0(i,n)+z0(i,s)}class Pd extends ui{constructor(t=new Bt,e=new Bt,n=new Bt,s=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Bt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(t,s.x,r.x,o.x,a.x),Wr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class B0 extends ui{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(t,s.x,r.x,o.x,a.x),Wr(t,s.y,r.y,o.y,a.y),Wr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ld extends ui{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class k0 extends ui{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dd extends ui{constructor(t=new Bt,e=new Bt,n=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Bt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Vr(t,s.x,r.x,o.x),Vr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class H0 extends ui{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Vr(t,s.x,r.x,o.x),Vr(t,s.y,r.y,o.y),Vr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Id extends ui{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(ru(a,l.x,c.x,u.x,h.x),ru(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Bt().fromArray(s))}return this}}var ou=Object.freeze({__proto__:null,ArcCurve:P0,CatmullRomCurve3:L0,CubicBezierCurve:Pd,CubicBezierCurve3:B0,EllipseCurve:Yc,LineCurve:Ld,LineCurve3:k0,QuadraticBezierCurve:Dd,QuadraticBezierCurve3:H0,SplineCurve:Id});class G0 extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ou[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new ou[s.type]().fromJSON(s))}return this}}class au extends G0{constructor(t){super(),this.type="Path",this.currentPoint=new Bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Ld(this.currentPoint.clone(),new Bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Dd(this.currentPoint.clone(),new Bt(t,e),new Bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Pd(this.currentPoint.clone(),new Bt(t,e),new Bt(n,s),new Bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Id(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new Yc(t,e,n,s,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ma extends nn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new I,u=new Bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){const m=n+h/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/t+1)/2,u.y=(o[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ue(o,3)),this.setAttribute("normal",new Ue(a,3)),this.setAttribute("uv",new Ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ma(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Sa extends nn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const u=[],h=[],f=[],m=[];let v=0;const x=[],g=n/2;let p=0;A(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Ue(h,3)),this.setAttribute("normal",new Ue(f,3)),this.setAttribute("uv",new Ue(m,2));function A(){const _=new I,C=new I;let L=0;const D=(e-t)/n;for(let U=0;U<=r;U++){const w=[],b=U/r,F=b*(e-t)+t;for(let K=0;K<=s;K++){const Z=K/s,rt=Z*l+a,at=Math.sin(rt),st=Math.cos(rt);C.x=F*at,C.y=-b*n+g,C.z=F*st,h.push(C.x,C.y,C.z),_.set(at,D,st).normalize(),f.push(_.x,_.y,_.z),m.push(Z,1-b),w.push(v++)}x.push(w)}for(let U=0;U<s;U++)for(let w=0;w<r;w++){const b=x[w][U],F=x[w+1][U],K=x[w+1][U+1],Z=x[w][U+1];(t>0||w!==0)&&(u.push(b,F,Z),L+=3),(e>0||w!==r-1)&&(u.push(F,K,Z),L+=3)}c.addGroup(p,L,0),p+=L}function T(_){const C=v,L=new Bt,D=new I;let U=0;const w=_===!0?t:e,b=_===!0?1:-1;for(let K=1;K<=s;K++)h.push(0,g*b,0),f.push(0,b,0),m.push(.5,.5),v++;const F=v;for(let K=0;K<=s;K++){const rt=K/s*l+a,at=Math.cos(rt),st=Math.sin(rt);D.x=w*st,D.y=g*b,D.z=w*at,h.push(D.x,D.y,D.z),f.push(0,b,0),L.x=at*.5+.5,L.y=st*.5*b+.5,m.push(L.x,L.y),v++}for(let K=0;K<s;K++){const Z=C+K,rt=F+K;_===!0?u.push(rt,rt+1,Z):u.push(rt+1,rt,Z),U+=3}c.addGroup(p,U,_===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sa(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wi extends Sa{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Wi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zc extends nn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),u(),this.setAttribute("position",new Ue(r,3)),this.setAttribute("normal",new Ue(r.slice(),3)),this.setAttribute("uv",new Ue(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(A){const T=new I,_=new I,C=new I;for(let L=0;L<e.length;L+=3)m(e[L+0],T),m(e[L+1],_),m(e[L+2],C),l(T,_,C,A)}function l(A,T,_,C){const L=C+1,D=[];for(let U=0;U<=L;U++){D[U]=[];const w=A.clone().lerp(_,U/L),b=T.clone().lerp(_,U/L),F=L-U;for(let K=0;K<=F;K++)K===0&&U===L?D[U][K]=w:D[U][K]=w.clone().lerp(b,K/F)}for(let U=0;U<L;U++)for(let w=0;w<2*(L-U)-1;w++){const b=Math.floor(w/2);w%2===0?(f(D[U][b+1]),f(D[U+1][b]),f(D[U][b])):(f(D[U][b+1]),f(D[U+1][b+1]),f(D[U+1][b]))}}function c(A){const T=new I;for(let _=0;_<r.length;_+=3)T.x=r[_+0],T.y=r[_+1],T.z=r[_+2],T.normalize().multiplyScalar(A),r[_+0]=T.x,r[_+1]=T.y,r[_+2]=T.z}function u(){const A=new I;for(let T=0;T<r.length;T+=3){A.x=r[T+0],A.y=r[T+1],A.z=r[T+2];const _=g(A)/2/Math.PI+.5,C=p(A)/Math.PI+.5;o.push(_,1-C)}v(),h()}function h(){for(let A=0;A<o.length;A+=6){const T=o[A+0],_=o[A+2],C=o[A+4],L=Math.max(T,_,C),D=Math.min(T,_,C);L>.9&&D<.1&&(T<.2&&(o[A+0]+=1),_<.2&&(o[A+2]+=1),C<.2&&(o[A+4]+=1))}}function f(A){r.push(A.x,A.y,A.z)}function m(A,T){const _=A*3;T.x=t[_+0],T.y=t[_+1],T.z=t[_+2]}function v(){const A=new I,T=new I,_=new I,C=new I,L=new Bt,D=new Bt,U=new Bt;for(let w=0,b=0;w<r.length;w+=9,b+=6){A.set(r[w+0],r[w+1],r[w+2]),T.set(r[w+3],r[w+4],r[w+5]),_.set(r[w+6],r[w+7],r[w+8]),L.set(o[b+0],o[b+1]),D.set(o[b+2],o[b+3]),U.set(o[b+4],o[b+5]),C.copy(A).add(T).add(_).divideScalar(3);const F=g(C);x(L,b+0,A,F),x(D,b+2,T,F),x(U,b+4,_,F)}}function x(A,T,_,C){C<0&&A.x===1&&(o[T]=A.x-1),_.x===0&&_.z===0&&(o[T]=C/2/Math.PI+.5)}function g(A){return Math.atan2(A.z,-A.x)}function p(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zc(t.vertices,t.indices,t.radius,t.details)}}class oi extends Zc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new oi(t.radius,t.detail)}}const ko=new I,Ho=new I,cl=new I,Go=new kn;class Ud extends nn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(cr*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),f={},m=[];for(let v=0;v<l;v+=3){o?(c[0]=o.getX(v),c[1]=o.getX(v+1),c[2]=o.getX(v+2)):(c[0]=v,c[1]=v+1,c[2]=v+2);const{a:x,b:g,c:p}=Go;if(x.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),p.fromBufferAttribute(a,c[2]),Go.getNormal(cl),h[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,h[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let A=0;A<3;A++){const T=(A+1)%3,_=h[A],C=h[T],L=Go[u[A]],D=Go[u[T]],U=`${_}_${C}`,w=`${C}_${_}`;w in f&&f[w]?(cl.dot(f[w].normal)<=r&&(m.push(L.x,L.y,L.z),m.push(D.x,D.y,D.z)),f[w]=null):U in f||(f[U]={index0:c[A],index1:c[T],normal:cl.clone()})}}for(const v in f)if(f[v]){const{index0:x,index1:g}=f[v];ko.fromBufferAttribute(a,x),Ho.fromBufferAttribute(a,g),m.push(ko.x,ko.y,ko.z),m.push(Ho.x,Ho.y,Ho.z)}this.setAttribute("position",new Ue(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Nd extends au{constructor(t){super(t),this.uuid=ci(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new au().fromJSON(s))}return this}}function V0(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=Fd(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Z0(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=e;f<s;f+=e){const m=i[f],v=i[f+1];m<a&&(a=m),v<l&&(l=v),m>u&&(u=m),v>h&&(h=v)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return jr(r,o,e,a,l,c,0),o}function Fd(i,t,e,n,s){let r;if(s===rm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=lu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=lu(o/n|0,i[o],i[o+1],r);return r&&vr(r,r.next)&&(to(r),r=r.next),r}function Rs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(vr(e,e.next)||Ke(e.prev,e,e.next)===0)){if(to(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function jr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Q0(i,n,s,r);let a=i;for(;i.prev!==i.next;){const l=i.prev,c=i.next;if(r?X0(i,n,s,r):W0(i)){t.push(l.i,i.i,c.i),to(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Y0(Rs(i),t),jr(i,t,e,n,s,r,2)):o===2&&q0(i,t,e,n,s,r):jr(Rs(i),t,e,n,s,r,1);break}}}function W0(i){const t=i.prev,e=i,n=i.next;if(Ke(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,u=Math.min(s,r,o),h=Math.min(a,l,c),f=Math.max(s,r,o),m=Math.max(a,l,c);let v=n.next;for(;v!==t;){if(v.x>=u&&v.x<=f&&v.y>=h&&v.y<=m&&zr(s,a,r,l,o,c,v.x,v.y)&&Ke(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function X0(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Ke(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,u=s.y,h=r.y,f=o.y,m=Math.min(a,l,c),v=Math.min(u,h,f),x=Math.max(a,l,c),g=Math.max(u,h,f),p=Sc(m,v,t,e,n),A=Sc(x,g,t,e,n);let T=i.prevZ,_=i.nextZ;for(;T&&T.z>=p&&_&&_.z<=A;){if(T.x>=m&&T.x<=x&&T.y>=v&&T.y<=g&&T!==s&&T!==o&&zr(a,u,l,h,c,f,T.x,T.y)&&Ke(T.prev,T,T.next)>=0||(T=T.prevZ,_.x>=m&&_.x<=x&&_.y>=v&&_.y<=g&&_!==s&&_!==o&&zr(a,u,l,h,c,f,_.x,_.y)&&Ke(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;T&&T.z>=p;){if(T.x>=m&&T.x<=x&&T.y>=v&&T.y<=g&&T!==s&&T!==o&&zr(a,u,l,h,c,f,T.x,T.y)&&Ke(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;_&&_.z<=A;){if(_.x>=m&&_.x<=x&&_.y>=v&&_.y<=g&&_!==s&&_!==o&&zr(a,u,l,h,c,f,_.x,_.y)&&Ke(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Y0(i,t){let e=i;do{const n=e.prev,s=e.next.next;!vr(n,s)&&zd(n,e,e.next,s)&&Qr(n,s)&&Qr(s,n)&&(t.push(n.i,e.i,s.i),to(e),to(e.next),e=i=s),e=e.next}while(e!==i);return Rs(e)}function q0(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&nm(o,a)){let l=Bd(o,a);o=Rs(o,o.next),l=Rs(l,l.next),jr(o,t,e,n,s,r,0),jr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Z0(i,t,e,n){const s=[];for(let r=0,o=t.length;r<o;r++){const a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Fd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(em(c))}s.sort($0);for(let r=0;r<s.length;r++)e=K0(s[r],e);return e}function $0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function K0(i,t){const e=J0(i,t);if(!e)return t;const n=Bd(e,i);return Rs(n,n.next),Rs(e,e.next)}function J0(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,o;if(vr(i,e))return e;do{if(vr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=n&&h>r&&(r=h,o=e.x<e.next.x?e:e.next,h===n))return o}e=e.next}while(e!==t);if(!o)return null;const a=o,l=o.x,c=o.y;let u=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Od(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){const h=Math.abs(s-e.y)/(n-e.x);Qr(e,i)&&(h<u||h===u&&(e.x>o.x||e.x===o.x&&j0(o,e)))&&(o=e,u=h)}e=e.next}while(e!==a);return o}function j0(i,t){return Ke(i.prev,i,t.prev)<0&&Ke(t.next,i,i.next)<0}function Q0(i,t,e,n){let s=i;do s.z===0&&(s.z=Sc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tm(s)}function tm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Sc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function em(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Od(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function zr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Od(i,t,e,n,s,r,o,a)}function nm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!im(i,t)&&(Qr(i,t)&&Qr(t,i)&&sm(i,t)&&(Ke(i.prev,i,t.prev)||Ke(i,t.prev,t))||vr(i,t)&&Ke(i.prev,i,i.next)>0&&Ke(t.prev,t,t.next)>0)}function Ke(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function vr(i,t){return i.x===t.x&&i.y===t.y}function zd(i,t,e,n){const s=Wo(Ke(i,t,e)),r=Wo(Ke(i,t,n)),o=Wo(Ke(e,n,i)),a=Wo(Ke(e,n,t));return!!(s!==r&&o!==a||s===0&&Vo(i,e,t)||r===0&&Vo(i,n,t)||o===0&&Vo(e,i,n)||a===0&&Vo(e,t,n))}function Vo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Wo(i){return i>0?1:i<0?-1:0}function im(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&zd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Qr(i,t){return Ke(i.prev,i,i.next)<0?Ke(i,t,i.next)>=0&&Ke(i,i.prev,t)>=0:Ke(i,t,i.prev)<0||Ke(i,i.next,t)<0}function sm(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bd(i,t){const e=bc(i.i,i.x,i.y),n=bc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function lu(i,t,e,n){const s=bc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function to(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class om{static triangulate(t,e,n=2){return V0(t,e,n)}}class Xr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Xr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];cu(t),hu(n,t);let o=t.length;e.forEach(cu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,hu(n,e[l]);const a=om.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function cu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function hu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class yn extends nn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,m=[],v=[],x=[],g=[];for(let p=0;p<u;p++){const A=p*f-o;for(let T=0;T<c;T++){const _=T*h-r;v.push(_,-A,0),x.push(0,0,1),g.push(T/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let A=0;A<a;A++){const T=A+c*p,_=A+c*(p+1),C=A+1+c*(p+1),L=A+1+c*p;m.push(T,_,L),m.push(_,C,L)}this.setIndex(m),this.setAttribute("position",new Ue(v,3)),this.setAttribute("normal",new Ue(x,3)),this.setAttribute("uv",new Ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yn(t.width,t.height,t.widthSegments,t.heightSegments)}}class oo extends nn{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],u=[];let h=t;const f=(e-t)/s,m=new I,v=new Bt;for(let x=0;x<=s;x++){for(let g=0;g<=n;g++){const p=r+g/n*o;m.x=h*Math.cos(p),m.y=h*Math.sin(p),l.push(m.x,m.y,m.z),c.push(0,0,1),v.x=(m.x/e+1)/2,v.y=(m.y/e+1)/2,u.push(v.x,v.y)}h+=f}for(let x=0;x<s;x++){const g=x*(n+1);for(let p=0;p<n;p++){const A=p+g,T=A,_=A+n+1,C=A+n+2,L=A+1;a.push(T,_,L),a.push(_,C,L)}}this.setIndex(a),this.setAttribute("position",new Ue(l,3)),this.setAttribute("normal",new Ue(c,3)),this.setAttribute("uv",new Ue(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class $c extends nn{constructor(t=new Nd([new Bt(0,.5),new Bt(-.5,-.5),new Bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],s=[],r=[],o=[];let a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let u=0;u<t.length;u++)c(t[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ue(s,3)),this.setAttribute("normal",new Ue(r,3)),this.setAttribute("uv",new Ue(o,2));function c(u){const h=s.length/3,f=u.extractPoints(e);let m=f.shape;const v=f.holes;Xr.isClockWise(m)===!1&&(m=m.reverse());for(let g=0,p=v.length;g<p;g++){const A=v[g];Xr.isClockWise(A)===!0&&(v[g]=A.reverse())}const x=Xr.triangulateShape(m,v);for(let g=0,p=v.length;g<p;g++){const A=v[g];m=m.concat(A)}for(let g=0,p=m.length;g<p;g++){const A=m[g];s.push(A.x,A.y,0),r.push(0,0,1),o.push(A.x,A.y)}for(let g=0,p=x.length;g<p;g++){const A=x[g],T=A[0]+h,_=A[1]+h,C=A[2]+h;n.push(T,_,C),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return am(e,t)}static fromJSON(t,e){const n=[];for(let s=0,r=t.shapes.length;s<r;s++){const o=e[t.shapes[s]];n.push(o)}return new $c(n,t.curveSegments)}}function am(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){const s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}class en extends nn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new I,f=new I,m=[],v=[],x=[],g=[];for(let p=0;p<=n;p++){const A=[],T=p/n;let _=0;p===0&&o===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let C=0;C<=e;C++){const L=C/e;h.x=-t*Math.cos(s+L*r)*Math.sin(o+T*a),h.y=t*Math.cos(o+T*a),h.z=t*Math.sin(s+L*r)*Math.sin(o+T*a),v.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),g.push(L+_,1-T),A.push(c++)}u.push(A)}for(let p=0;p<n;p++)for(let A=0;A<e;A++){const T=u[p][A+1],_=u[p][A],C=u[p+1][A],L=u[p+1][A+1];(p!==0||o>0)&&m.push(T,_,L),(p!==n-1||l<Math.PI)&&m.push(_,C,L)}this.setIndex(m),this.setAttribute("position",new Ue(v,3)),this.setAttribute("normal",new Ue(x,3)),this.setAttribute("uv",new Ue(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new en(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Vn extends nn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],u=new I,h=new I,f=new I;for(let m=0;m<=n;m++)for(let v=0;v<=s;v++){const x=v/s*r,g=m/n*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(x),h.y=(t+e*Math.cos(g))*Math.sin(x),h.z=e*Math.sin(g),a.push(h.x,h.y,h.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(v/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let v=1;v<=s;v++){const x=(s+1)*m+v-1,g=(s+1)*(m-1)+v-1,p=(s+1)*(m-1)+v,A=(s+1)*m+v;o.push(x,g,A),o.push(g,p,A)}this.setIndex(o),this.setAttribute("position",new Ue(a,3)),this.setAttribute("normal",new Ue(l,3)),this.setAttribute("uv",new Ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ms extends ji{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_d,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class lm extends ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class cm extends ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const uu={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class hm{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const m=c[h],v=c[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return v}return null}}}const um=new hm;class Kc{constructor(t){this.manager=t!==void 0?t:um,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Kc.DEFAULT_MATERIAL_NAME="__DEFAULT";class dm extends Kc{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=uu.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=Jr("img");function l(){u(),uu.add(t,this),e&&e(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class fm extends Kc{constructor(t){super(t)}load(t,e,n,s){const r=new En,o=new dm(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class Jc extends rn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class pm extends Jc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const hl=new ke,du=new I,fu=new I;class kd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wc,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;du.setFromMatrixPosition(t.matrixWorld),e.position.copy(du),fu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fu),e.updateMatrixWorld(),hl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(hl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const pu=new ke,Fr=new I,ul=new I;class mm extends kd{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Bt(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Fr),ul.copy(n.position),ul.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ul),n.updateMatrixWorld(),s.makeTranslation(-Fr.x,-Fr.y,-Fr.z),pu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pu)}}class gm extends Jc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mm}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Hd extends wd{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class _m extends kd{constructor(){super(new Hd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vm extends Jc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rn.DEFAULT_UP),this.updateMatrix(),this.target=new rn,this.shadow=new _m}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class xm extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}const mu=new ke;class Mm{constructor(t,e,n=0,s=1/0){this.ray=new ya(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new kc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return mu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mu),this}intersectObject(t,e=!0,n=[]){return Ec(t,this,n,e),n.sort(gu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ec(t[s],this,n,e);return n.sort(gu),n}}function gu(i,t){return i.distance-t.distance}function Ec(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Ec(r[o],t,e,!0)}}function _u(i,t,e,n){const s=ym(n);switch(e){case hd:return i*t;case dd:return i*t;case fd:return i*t*2;case pd:return i*t/s.components*s.byteLength;case Nc:return i*t/s.components*s.byteLength;case md:return i*t*2/s.components*s.byteLength;case Fc:return i*t*2/s.components*s.byteLength;case ud:return i*t*3/s.components*s.byteLength;case ei:return i*t*4/s.components*s.byteLength;case Oc:return i*t*4/s.components*s.byteLength;case Qo:case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ea:case na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zl:case Kl:return Math.max(i,16)*Math.max(t,8)/4;case ql:case $l:return Math.max(i,8)*Math.max(t,8)/2;case Jl:case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case oc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case lc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case uc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case fc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ia:case pc:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gd:case gc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case _c:case vc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ym(i){switch(i){case Li:case ad:return{byteLength:1,components:1};case Yr:case ld:case io:return{byteLength:2,components:1};case Ic:case Uc:return{byteLength:2,components:4};case Ts:case Dc:case Ti:return{byteLength:4,components:1};case cd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Lc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Lc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Gd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sm(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((m,v)=>m.start-v.start);let f=0;for(let m=1;m<h.length;m++){const v=h[f],x=h[m];x.start<=v.start+v.count+1?v.count=Math.max(v.count,x.start+x.count-v.start):(++f,h[f]=x)}h.length=f+1;for(let m=0,v=h.length;m<v;m++){const x=h[m];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Em=`#ifdef USE_ALPHAHASH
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
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cm=`#ifdef USE_AOMAP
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
#endif`,Pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
#endif`,Dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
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
#endif`,Om=`#ifdef USE_BUMPMAP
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ym=`#define PI 3.141592653589793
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
} // validated`,qm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zm=`vec3 transformedNormal = objectNormal;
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
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",tg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ig=`#ifdef USE_ENVMAP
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
#endif`,sg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hg=`#ifdef USE_GRADIENTMAP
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
}`,ug=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pg=`uniform bool receiveShadow;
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
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mg=`PhysicalMaterial material;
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
#endif`,yg=`struct PhysicalMaterial {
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
}`,Sg=`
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ag=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dg=`#if defined( USE_POINTS_UV )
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
#endif`,Ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Og=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Bg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xg=`#ifdef USE_NORMALMAP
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
#endif`,Yg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,t_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,n_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,i_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,s_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a_=`float getShadowMask() {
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
}`,l_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c_=`#ifdef USE_SKINNING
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
#endif`,h_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u_=`#ifdef USE_SKINNING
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
#endif`,d_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,f_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,p_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,m_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g_=`#ifdef USE_TRANSMISSION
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
#endif`,__=`#ifdef USE_TRANSMISSION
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const S_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,b_=`uniform sampler2D t2D;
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
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,T_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`#include <common>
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
}`,C_=`#if DEPTH_PACKING == 3200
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
}`,P_=`#define DISTANCE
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
}`,L_=`#define DISTANCE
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`uniform float scale;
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
}`,N_=`uniform vec3 diffuse;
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
}`,F_=`#include <common>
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
}`,O_=`uniform vec3 diffuse;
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
}`,z_=`#define LAMBERT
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
}`,B_=`#define LAMBERT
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
}`,k_=`#define MATCAP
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
}`,H_=`#define MATCAP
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
}`,G_=`#define NORMAL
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
}`,V_=`#define NORMAL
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
}`,W_=`#define PHONG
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
}`,X_=`#define PHONG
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
}`,Y_=`#define STANDARD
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
}`,q_=`#define STANDARD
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
}`,Z_=`#define TOON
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
}`,$_=`#define TOON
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
}`,K_=`uniform float size;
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
}`,J_=`uniform vec3 diffuse;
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
}`,j_=`#include <common>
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
}`,Q_=`uniform vec3 color;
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
}`,tv=`uniform float rotation;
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
}`,ev=`uniform vec3 diffuse;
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
}`,ge={alphahash_fragment:bm,alphahash_pars_fragment:Em,alphamap_fragment:wm,alphamap_pars_fragment:Tm,alphatest_fragment:Am,alphatest_pars_fragment:Rm,aomap_fragment:Cm,aomap_pars_fragment:Pm,batching_pars_vertex:Lm,batching_vertex:Dm,begin_vertex:Im,beginnormal_vertex:Um,bsdfs:Nm,iridescence_fragment:Fm,bumpmap_pars_fragment:Om,clipping_planes_fragment:zm,clipping_planes_pars_fragment:Bm,clipping_planes_pars_vertex:km,clipping_planes_vertex:Hm,color_fragment:Gm,color_pars_fragment:Vm,color_pars_vertex:Wm,color_vertex:Xm,common:Ym,cube_uv_reflection_fragment:qm,defaultnormal_vertex:Zm,displacementmap_pars_vertex:$m,displacementmap_vertex:Km,emissivemap_fragment:Jm,emissivemap_pars_fragment:jm,colorspace_fragment:Qm,colorspace_pars_fragment:tg,envmap_fragment:eg,envmap_common_pars_fragment:ng,envmap_pars_fragment:ig,envmap_pars_vertex:sg,envmap_physical_pars_fragment:mg,envmap_vertex:rg,fog_vertex:og,fog_pars_vertex:ag,fog_fragment:lg,fog_pars_fragment:cg,gradientmap_pars_fragment:hg,lightmap_pars_fragment:ug,lights_lambert_fragment:dg,lights_lambert_pars_fragment:fg,lights_pars_begin:pg,lights_toon_fragment:gg,lights_toon_pars_fragment:_g,lights_phong_fragment:vg,lights_phong_pars_fragment:xg,lights_physical_fragment:Mg,lights_physical_pars_fragment:yg,lights_fragment_begin:Sg,lights_fragment_maps:bg,lights_fragment_end:Eg,logdepthbuf_fragment:wg,logdepthbuf_pars_fragment:Tg,logdepthbuf_pars_vertex:Ag,logdepthbuf_vertex:Rg,map_fragment:Cg,map_pars_fragment:Pg,map_particle_fragment:Lg,map_particle_pars_fragment:Dg,metalnessmap_fragment:Ig,metalnessmap_pars_fragment:Ug,morphinstance_vertex:Ng,morphcolor_vertex:Fg,morphnormal_vertex:Og,morphtarget_pars_vertex:zg,morphtarget_vertex:Bg,normal_fragment_begin:kg,normal_fragment_maps:Hg,normal_pars_fragment:Gg,normal_pars_vertex:Vg,normal_vertex:Wg,normalmap_pars_fragment:Xg,clearcoat_normal_fragment_begin:Yg,clearcoat_normal_fragment_maps:qg,clearcoat_pars_fragment:Zg,iridescence_pars_fragment:$g,opaque_fragment:Kg,packing:Jg,premultiplied_alpha_fragment:jg,project_vertex:Qg,dithering_fragment:t_,dithering_pars_fragment:e_,roughnessmap_fragment:n_,roughnessmap_pars_fragment:i_,shadowmap_pars_fragment:s_,shadowmap_pars_vertex:r_,shadowmap_vertex:o_,shadowmask_pars_fragment:a_,skinbase_vertex:l_,skinning_pars_vertex:c_,skinning_vertex:h_,skinnormal_vertex:u_,specularmap_fragment:d_,specularmap_pars_fragment:f_,tonemapping_fragment:p_,tonemapping_pars_fragment:m_,transmission_fragment:g_,transmission_pars_fragment:__,uv_pars_fragment:v_,uv_pars_vertex:x_,uv_vertex:M_,worldpos_vertex:y_,background_vert:S_,background_frag:b_,backgroundCube_vert:E_,backgroundCube_frag:w_,cube_vert:T_,cube_frag:A_,depth_vert:R_,depth_frag:C_,distanceRGBA_vert:P_,distanceRGBA_frag:L_,equirect_vert:D_,equirect_frag:I_,linedashed_vert:U_,linedashed_frag:N_,meshbasic_vert:F_,meshbasic_frag:O_,meshlambert_vert:z_,meshlambert_frag:B_,meshmatcap_vert:k_,meshmatcap_frag:H_,meshnormal_vert:G_,meshnormal_frag:V_,meshphong_vert:W_,meshphong_frag:X_,meshphysical_vert:Y_,meshphysical_frag:q_,meshtoon_vert:Z_,meshtoon_frag:$_,points_vert:K_,points_frag:J_,shadow_vert:j_,shadow_frag:Q_,sprite_vert:tv,sprite_frag:ev},It={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},ai={basic:{uniforms:Tn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ge.meshbasic_vert,fragmentShader:ge.meshbasic_frag},lambert:{uniforms:Tn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ge.meshlambert_vert,fragmentShader:ge.meshlambert_frag},phong:{uniforms:Tn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:ge.meshphong_vert,fragmentShader:ge.meshphong_frag},standard:{uniforms:Tn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag},toon:{uniforms:Tn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ge.meshtoon_vert,fragmentShader:ge.meshtoon_frag},matcap:{uniforms:Tn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ge.meshmatcap_vert,fragmentShader:ge.meshmatcap_frag},points:{uniforms:Tn([It.points,It.fog]),vertexShader:ge.points_vert,fragmentShader:ge.points_frag},dashed:{uniforms:Tn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ge.linedashed_vert,fragmentShader:ge.linedashed_frag},depth:{uniforms:Tn([It.common,It.displacementmap]),vertexShader:ge.depth_vert,fragmentShader:ge.depth_frag},normal:{uniforms:Tn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ge.meshnormal_vert,fragmentShader:ge.meshnormal_frag},sprite:{uniforms:Tn([It.sprite,It.fog]),vertexShader:ge.sprite_vert,fragmentShader:ge.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ge.background_vert,fragmentShader:ge.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:ge.backgroundCube_vert,fragmentShader:ge.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ge.cube_vert,fragmentShader:ge.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ge.equirect_vert,fragmentShader:ge.equirect_frag},distanceRGBA:{uniforms:Tn([It.common,It.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ge.distanceRGBA_vert,fragmentShader:ge.distanceRGBA_frag},shadow:{uniforms:Tn([It.lights,It.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ge.shadow_vert,fragmentShader:ge.shadow_frag}};ai.physical={uniforms:Tn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ge.meshphysical_vert,fragmentShader:ge.meshphysical_frag};const Xo={r:0,b:0,g:0},us=new hi,nv=new ke;function iv(i,t,e,n,s,r,o){const a=new Yt(0);let l=r===!0?0:1,c,u,h=null,f=0,m=null;function v(T){let _=T.isScene===!0?T.background:null;return _&&_.isTexture&&(_=(T.backgroundBlurriness>0?e:t).get(_)),_}function x(T){let _=!1;const C=v(T);C===null?p(a,l):C&&C.isColor&&(p(C,1),_=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(T,_){const C=v(_);C&&(C.isCubeTexture||C.mapping===Ma)?(u===void 0&&(u=new Ut(new Cs(1,1,1),new Ji({name:"BackgroundCubeMaterial",uniforms:_r(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,D,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),us.copy(_.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(nv.makeRotationFromEuler(us)),u.material.toneMapped=De.getTransfer(C.colorSpace)!==ze,(h!==C||f!==C.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,h=C,f=C.version,m=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Ut(new yn(2,2),new Ji({name:"BackgroundMaterial",uniforms:_r(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=De.getTransfer(C.colorSpace)!==ze,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||f!==C.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=C,f=C.version,m=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function p(T,_){T.getRGB(Xo,Ed(i)),n.buffers.color.setClear(Xo.r,Xo.g,Xo.b,_,o)}function A(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,_=1){a.set(T),l=_,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,p(a,l)},render:x,addToRenderList:g,dispose:A}}function sv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,o=!1;function a(b,F,K,Z,rt){let at=!1;const st=h(Z,K,F);r!==st&&(r=st,c(r.object)),at=m(b,Z,K,rt),at&&v(b,Z,K,rt),rt!==null&&t.update(rt,i.ELEMENT_ARRAY_BUFFER),(at||o)&&(o=!1,_(b,F,K,Z),rt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(rt).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function u(b){return i.deleteVertexArray(b)}function h(b,F,K){const Z=K.wireframe===!0;let rt=n[b.id];rt===void 0&&(rt={},n[b.id]=rt);let at=rt[F.id];at===void 0&&(at={},rt[F.id]=at);let st=at[Z];return st===void 0&&(st=f(l()),at[Z]=st),st}function f(b){const F=[],K=[],Z=[];for(let rt=0;rt<e;rt++)F[rt]=0,K[rt]=0,Z[rt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:K,attributeDivisors:Z,object:b,attributes:{},index:null}}function m(b,F,K,Z){const rt=r.attributes,at=F.attributes;let st=0;const dt=K.getAttributes();for(const tt in dt)if(dt[tt].location>=0){const Ht=rt[tt];let Zt=at[tt];if(Zt===void 0&&(tt==="instanceMatrix"&&b.instanceMatrix&&(Zt=b.instanceMatrix),tt==="instanceColor"&&b.instanceColor&&(Zt=b.instanceColor)),Ht===void 0||Ht.attribute!==Zt||Zt&&Ht.data!==Zt.data)return!0;st++}return r.attributesNum!==st||r.index!==Z}function v(b,F,K,Z){const rt={},at=F.attributes;let st=0;const dt=K.getAttributes();for(const tt in dt)if(dt[tt].location>=0){let Ht=at[tt];Ht===void 0&&(tt==="instanceMatrix"&&b.instanceMatrix&&(Ht=b.instanceMatrix),tt==="instanceColor"&&b.instanceColor&&(Ht=b.instanceColor));const Zt={};Zt.attribute=Ht,Ht&&Ht.data&&(Zt.data=Ht.data),rt[tt]=Zt,st++}r.attributes=rt,r.attributesNum=st,r.index=Z}function x(){const b=r.newAttributes;for(let F=0,K=b.length;F<K;F++)b[F]=0}function g(b){p(b,0)}function p(b,F){const K=r.newAttributes,Z=r.enabledAttributes,rt=r.attributeDivisors;K[b]=1,Z[b]===0&&(i.enableVertexAttribArray(b),Z[b]=1),rt[b]!==F&&(i.vertexAttribDivisor(b,F),rt[b]=F)}function A(){const b=r.newAttributes,F=r.enabledAttributes;for(let K=0,Z=F.length;K<Z;K++)F[K]!==b[K]&&(i.disableVertexAttribArray(K),F[K]=0)}function T(b,F,K,Z,rt,at,st){st===!0?i.vertexAttribIPointer(b,F,K,rt,at):i.vertexAttribPointer(b,F,K,Z,rt,at)}function _(b,F,K,Z){x();const rt=Z.attributes,at=K.getAttributes(),st=F.defaultAttributeValues;for(const dt in at){const tt=at[dt];if(tt.location>=0){let Rt=rt[dt];if(Rt===void 0&&(dt==="instanceMatrix"&&b.instanceMatrix&&(Rt=b.instanceMatrix),dt==="instanceColor"&&b.instanceColor&&(Rt=b.instanceColor)),Rt!==void 0){const Ht=Rt.normalized,Zt=Rt.itemSize,Mt=t.get(Rt);if(Mt===void 0)continue;const jt=Mt.buffer,V=Mt.type,vt=Mt.bytesPerElement,Xt=V===i.INT||V===i.UNSIGNED_INT||Rt.gpuType===Dc;if(Rt.isInterleavedBufferAttribute){const Dt=Rt.data,se=Dt.stride,nt=Rt.offset;if(Dt.isInstancedInterleavedBuffer){for(let d=0;d<tt.locationSize;d++)p(tt.location+d,Dt.meshPerAttribute);b.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let d=0;d<tt.locationSize;d++)g(tt.location+d);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let d=0;d<tt.locationSize;d++)T(tt.location+d,Zt/tt.locationSize,V,Ht,se*vt,(nt+Zt/tt.locationSize*d)*vt,Xt)}else{if(Rt.isInstancedBufferAttribute){for(let Dt=0;Dt<tt.locationSize;Dt++)p(tt.location+Dt,Rt.meshPerAttribute);b.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Rt.meshPerAttribute*Rt.count)}else for(let Dt=0;Dt<tt.locationSize;Dt++)g(tt.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,jt);for(let Dt=0;Dt<tt.locationSize;Dt++)T(tt.location+Dt,Zt/tt.locationSize,V,Ht,Zt*vt,Zt/tt.locationSize*Dt*vt,Xt)}}else if(st!==void 0){const Ht=st[dt];if(Ht!==void 0)switch(Ht.length){case 2:i.vertexAttrib2fv(tt.location,Ht);break;case 3:i.vertexAttrib3fv(tt.location,Ht);break;case 4:i.vertexAttrib4fv(tt.location,Ht);break;default:i.vertexAttrib1fv(tt.location,Ht)}}}}A()}function C(){U();for(const b in n){const F=n[b];for(const K in F){const Z=F[K];for(const rt in Z)u(Z[rt].object),delete Z[rt];delete F[K]}delete n[b]}}function L(b){if(n[b.id]===void 0)return;const F=n[b.id];for(const K in F){const Z=F[K];for(const rt in Z)u(Z[rt].object),delete Z[rt];delete F[K]}delete n[b.id]}function D(b){for(const F in n){const K=n[F];if(K[b.id]===void 0)continue;const Z=K[b.id];for(const rt in Z)u(Z[rt].object),delete Z[rt];delete K[b.id]}}function U(){w(),o=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:L,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:g,disableUnusedAttributes:A}}function rv(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v];e.update(m,n,1)}function l(c,u,h,f){if(h===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<c.length;v++)o(c[v],u[v],f[v]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let v=0;for(let x=0;x<h;x++)v+=u[x]*f[x];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ov(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const D=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==ei&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){const U=D===io&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==Li&&n.convert(D)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Ti&&!U)}function l(D){if(D==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=v>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:v,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:A,maxVaryings:T,maxFragmentUniforms:_,vertexTextures:C,maxSamples:L}}function av(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new ps,a=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||n!==0||s;return s=f,n=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,m){const v=h.clippingPlanes,x=h.clipIntersection,g=h.clipShadows,p=i.get(h);if(!s||v===null||v.length===0||r&&!g)r?u(null):c();else{const A=r?0:n,T=A*4;let _=p.clippingState||null;l.value=_,_=u(v,f,T,m);for(let C=0;C!==T;++C)_[C]=e[C];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,m,v){const x=h!==null?h.length:0;let g=null;if(x!==0){if(g=l.value,v!==!0||g===null){const p=m+x*4,A=f.matrixWorldInverse;a.getNormalMatrix(A),(g===null||g.length<p)&&(g=new Float32Array(p));for(let T=0,_=m;T!==x;++T,_+=4)o.copy(h[T]).applyMatrix4(A,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}function lv(i){let t=new WeakMap;function e(o,a){return a===Wl?o.mapping=pr:a===Xl&&(o.mapping=mr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Wl||a===Xl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new S0(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const sr=4,vu=[.125,.215,.35,.446,.526,.582],vs=20,dl=new Hd,xu=new Yt;let fl=null,pl=0,ml=0,gl=!1;const gs=(1+Math.sqrt(5))/2,tr=1/gs,Mu=[new I(-gs,tr,0),new I(gs,tr,0),new I(-tr,0,gs),new I(tr,0,gs),new I(0,gs,-tr),new I(0,gs,tr),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],cv=new I;class yu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=cv}=r;fl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Eu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fl,pl,ml),this._renderer.xr.enabled=gl,t.scissorTest=!1,Yo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===pr||t.mapping===mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:io,format:ei,colorSpace:gr,depthBuffer:!1},s=Su(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Su(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hv(r)),this._blurMaterial=uv(r,t,e)}return s}_compileMaterial(t){const e=new Ut(this._lodPlanes[0],t);this._renderer.compile(e,dl)}_sceneToCubeUV(t,e,n,s,r){const l=new Bn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,m=h.toneMapping;h.getClearColor(xu),h.toneMapping=$i,h.autoClear=!1;const v=new Ne({name:"PMREM.Background",side:Dn,depthWrite:!1,depthTest:!1}),x=new Ut(new Cs,v);let g=!1;const p=t.background;p?p.isColor&&(v.color.copy(p),t.background=null,g=!0):(v.color.copy(xu),g=!0);for(let A=0;A<6;A++){const T=A%3;T===0?(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[A],r.y,r.z)):T===1?(l.up.set(0,0,c[A]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[A],r.z)):(l.up.set(0,c[A],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[A]));const _=this._cubeSize;Yo(s,T*_,A>2?_:0,_,_),h.setRenderTarget(s),g&&h.render(x,l),h.render(t,l)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=m,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===pr||t.mapping===mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Eu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ut(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Yo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,dl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mu[(s-r-1)%Mu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ut(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*vs-1),x=r/v,g=isFinite(r)?1+Math.floor(u*x):vs;g>vs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${vs}`);const p=[];let A=0;for(let D=0;D<vs;++D){const U=D/x,w=Math.exp(-U*U/2);p.push(w),D===0?A+=w:D<g&&(A+=2*w)}for(let D=0;D<p.length;D++)p[D]=p[D]/A;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:T}=this;f.dTheta.value=v,f.mipInt.value=T-n;const _=this._sizeLods[s],C=3*_*(s>T-sr?s-T+sr:0),L=4*(this._cubeSize-_);Yo(e,C,L,3*_,2*_),l.setRenderTarget(e),l.render(h,dl)}}function hv(i){const t=[],e=[],n=[];let s=i;const r=i-sr+1+vu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-sr?l=vu[o-i+sr-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,v=6,x=3,g=2,p=1,A=new Float32Array(x*v*m),T=new Float32Array(g*v*m),_=new Float32Array(p*v*m);for(let L=0;L<m;L++){const D=L%3*2/3-1,U=L>2?0:-1,w=[D,U,0,D+2/3,U,0,D+2/3,U+1,0,D,U,0,D+2/3,U+1,0,D,U+1,0];A.set(w,x*v*L),T.set(f,g*v*L);const b=[L,L,L,L,L,L];_.set(b,p*v*L)}const C=new nn;C.setAttribute("position",new In(A,x)),C.setAttribute("uv",new In(T,g)),C.setAttribute("faceIndex",new In(_,p)),t.push(C),s>sr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Su(i,t,e){const n=new As(i,t,e);return n.texture.mapping=Ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function uv(i,t,e){const n=new Float32Array(vs),s=new I(0,1,0);return new Ji({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:jc(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function bu(){return new Ji({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:jc(),fragmentShader:`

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
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function Eu(){return new Ji({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:jc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zi,depthTest:!1,depthWrite:!1})}function jc(){return`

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
	`}function dv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Wl||l===Xl,u=l===pr||l===mr;if(c||u){let h=t.get(a);const f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new yu(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const m=a.image;return c&&m&&m.height>0||u&&m&&s(m)?(e===null&&(e=new yu(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function fv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&sa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function pv(i,t,e,n){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const v in f.attributes)t.remove(f.attributes[v]);f.removeEventListener("dispose",o),delete s[f.id];const m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const m in f)t.update(f[m],i.ARRAY_BUFFER)}function c(h){const f=[],m=h.index,v=h.attributes.position;let x=0;if(m!==null){const A=m.array;x=m.version;for(let T=0,_=A.length;T<_;T+=3){const C=A[T+0],L=A[T+1],D=A[T+2];f.push(C,L,L,D,D,C)}}else if(v!==void 0){const A=v.array;x=v.version;for(let T=0,_=A.length/3-1;T<_;T+=3){const C=T+0,L=T+1,D=T+2;f.push(C,L,L,D,D,C)}}else return;const g=new(xd(f)?bd:Sd)(f,1);g.version=x;const p=r.get(h);p&&t.remove(p),r.set(h,g)}function u(h){const f=r.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function mv(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*o),e.update(m,n,1)}function c(f,m,v){v!==0&&(i.drawElementsInstanced(n,m,r,f*o,v),e.update(m,n,v))}function u(f,m,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,v);let g=0;for(let p=0;p<v;p++)g+=m[p];e.update(g,n,1)}function h(f,m,v,x){if(v===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/o,m[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,x,0,v);let p=0;for(let A=0;A<v;A++)p+=m[A]*x[A];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function gv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _v(i,t,e){const n=new WeakMap,s=new Be;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==h){let b=function(){U.dispose(),n.delete(a),a.removeEventListener("dispose",b)};var m=b;f!==void 0&&f.texture.dispose();const v=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],T=a.morphAttributes.color||[];let _=0;v===!0&&(_=1),x===!0&&(_=2),g===!0&&(_=3);let C=a.attributes.position.count*_,L=1;C>t.maxTextureSize&&(L=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const D=new Float32Array(C*L*4*h),U=new Md(D,C,L,h);U.type=Ti,U.needsUpdate=!0;const w=_*4;for(let F=0;F<h;F++){const K=p[F],Z=A[F],rt=T[F],at=C*L*4*F;for(let st=0;st<K.count;st++){const dt=st*w;v===!0&&(s.fromBufferAttribute(K,st),D[at+dt+0]=s.x,D[at+dt+1]=s.y,D[at+dt+2]=s.z,D[at+dt+3]=0),x===!0&&(s.fromBufferAttribute(Z,st),D[at+dt+4]=s.x,D[at+dt+5]=s.y,D[at+dt+6]=s.z,D[at+dt+7]=0),g===!0&&(s.fromBufferAttribute(rt,st),D[at+dt+8]=s.x,D[at+dt+9]=s.y,D[at+dt+10]=s.z,D[at+dt+11]=rt.itemSize===4?s.w:1)}}f={count:h,texture:U,size:new Bt(C,L)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let v=0;for(let g=0;g<c.length;g++)v+=c[g];const x=a.morphTargetsRelative?1:1-v;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function vv(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}const Vd=new En,wu=new Cd(1,1),Wd=new Md,Xd=new r0,Yd=new Td,Tu=[],Au=[],Ru=new Float32Array(16),Cu=new Float32Array(9),Pu=new Float32Array(4);function Er(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Tu[s];if(r===void 0&&(r=new Float32Array(s),Tu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function an(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ba(i,t){let e=Au[t];e===void 0&&(e=new Int32Array(t),Au[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),an(e,t)}}function yv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),an(e,t)}}function Sv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),an(e,t)}}function bv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Pu.set(n),i.uniformMatrix2fv(this.addr,!1,Pu),an(e,n)}}function Ev(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Cu.set(n),i.uniformMatrix3fv(this.addr,!1,Cu),an(e,n)}}function wv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Ru.set(n),i.uniformMatrix4fv(this.addr,!1,Ru),an(e,n)}}function Tv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Av(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),an(e,t)}}function Rv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),an(e,t)}}function Cv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),an(e,t)}}function Pv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),an(e,t)}}function Dv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),an(e,t)}}function Iv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),an(e,t)}}function Uv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(wu.compareFunction=vd,r=wu):r=Vd,e.setTexture2D(t||r,s)}function Nv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xd,s)}function Fv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Yd,s)}function Ov(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wd,s)}function zv(i){switch(i){case 5126:return xv;case 35664:return Mv;case 35665:return yv;case 35666:return Sv;case 35674:return bv;case 35675:return Ev;case 35676:return wv;case 5124:case 35670:return Tv;case 35667:case 35671:return Av;case 35668:case 35672:return Rv;case 35669:case 35673:return Cv;case 5125:return Pv;case 36294:return Lv;case 36295:return Dv;case 36296:return Iv;case 35678:case 36198:case 36298:case 36306:case 35682:return Uv;case 35679:case 36299:case 36307:return Nv;case 35680:case 36300:case 36308:case 36293:return Fv;case 36289:case 36303:case 36311:case 36292:return Ov}}function Bv(i,t){i.uniform1fv(this.addr,t)}function kv(i,t){const e=Er(t,this.size,2);i.uniform2fv(this.addr,e)}function Hv(i,t){const e=Er(t,this.size,3);i.uniform3fv(this.addr,e)}function Gv(i,t){const e=Er(t,this.size,4);i.uniform4fv(this.addr,e)}function Vv(i,t){const e=Er(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wv(i,t){const e=Er(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xv(i,t){const e=Er(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Yv(i,t){i.uniform1iv(this.addr,t)}function qv(i,t){i.uniform2iv(this.addr,t)}function Zv(i,t){i.uniform3iv(this.addr,t)}function $v(i,t){i.uniform4iv(this.addr,t)}function Kv(i,t){i.uniform1uiv(this.addr,t)}function Jv(i,t){i.uniform2uiv(this.addr,t)}function jv(i,t){i.uniform3uiv(this.addr,t)}function Qv(i,t){i.uniform4uiv(this.addr,t)}function tx(i,t,e){const n=this.cache,s=t.length,r=ba(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Vd,r[o])}function ex(i,t,e){const n=this.cache,s=t.length,r=ba(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Xd,r[o])}function nx(i,t,e){const n=this.cache,s=t.length,r=ba(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Yd,r[o])}function ix(i,t,e){const n=this.cache,s=t.length,r=ba(e,s);on(n,r)||(i.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Wd,r[o])}function sx(i){switch(i){case 5126:return Bv;case 35664:return kv;case 35665:return Hv;case 35666:return Gv;case 35674:return Vv;case 35675:return Wv;case 35676:return Xv;case 5124:case 35670:return Yv;case 35667:case 35671:return qv;case 35668:case 35672:return Zv;case 35669:case 35673:return $v;case 5125:return Kv;case 36294:return Jv;case 36295:return jv;case 36296:return Qv;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}class rx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zv(e.type)}}class ox{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sx(e.type)}}class ax{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const _l=/(\w+)(\])?(\[|\.)?/g;function Lu(i,t){i.seq.push(t),i.map[t.id]=t}function lx(i,t,e){const n=i.name,s=n.length;for(_l.lastIndex=0;;){const r=_l.exec(n),o=_l.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Lu(e,c===void 0?new rx(a,i,t):new ox(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new ax(a),Lu(e,h)),e=h}}}class ra{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);lx(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Du(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const cx=37297;let hx=0;function ux(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Iu=new pe;function dx(i){De._getMatrix(Iu,De.workingColorSpace,i);const t=`mat3( ${Iu.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(i)){case ca:return[t,"LinearTransferOETF"];case ze:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Uu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ux(i.getShaderSource(t),o)}else return s}function fx(i,t){const e=dx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function px(i,t){let e;switch(t){case _p:e="Linear";break;case vp:e="Reinhard";break;case xp:e="Cineon";break;case rd:e="ACESFilmic";break;case yp:e="AgX";break;case Sp:e="Neutral";break;case Mp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const qo=new I;function mx(){De.getLuminanceCoefficients(qo);const i=qo.x.toFixed(4),t=qo.y.toFixed(4),e=qo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function _x(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Br(i){return i!==""}function Nu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Fu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function wc(i){return i.replace(xx,yx)}const Mx=new Map;function yx(i,t){let e=ge[t];if(e===void 0){const n=Mx.get(t);if(n!==void 0)e=ge[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return wc(e)}const Sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ou(i){return i.replace(Sx,bx)}function bx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ex(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===nd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===id?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function wx(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case pr:case mr:t="ENVMAP_TYPE_CUBE";break;case Ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case mr:t="ENVMAP_MODE_REFRACTION";break}return t}function Ax(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case sd:t="ENVMAP_BLENDING_MULTIPLY";break;case mp:t="ENVMAP_BLENDING_MIX";break;case gp:t="ENVMAP_BLENDING_ADD";break}return t}function Rx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Cx(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=Ex(e),c=wx(e),u=Tx(e),h=Ax(e),f=Rx(e),m=gx(e),v=_x(r),x=s.createProgram();let g,p,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Br).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Br).join(`
`),p.length>0&&(p+=`
`)):(g=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),p=[zu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==$i?"#define TONE_MAPPING":"",e.toneMapping!==$i?ge.tonemapping_pars_fragment:"",e.toneMapping!==$i?px("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ge.colorspace_pars_fragment,fx("linearToOutputTexel",e.outputColorSpace),mx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Br).join(`
`)),o=wc(o),o=Nu(o,e),o=Fu(o,e),a=wc(a),a=Nu(a,e),a=Fu(a,e),o=Ou(o),a=Ou(a),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const T=A+g+o,_=A+p+a,C=Du(s,s.VERTEX_SHADER,T),L=Du(s,s.FRAGMENT_SHADER,_);s.attachShader(x,C),s.attachShader(x,L),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function D(F){if(i.debug.checkShaderErrors){const K=s.getProgramInfoLog(x).trim(),Z=s.getShaderInfoLog(C).trim(),rt=s.getShaderInfoLog(L).trim();let at=!0,st=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(at=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,L);else{const dt=Uu(s,C,"vertex"),tt=Uu(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+K+`
`+dt+`
`+tt)}else K!==""?console.warn("THREE.WebGLProgram: Program Info Log:",K):(Z===""||rt==="")&&(st=!1);st&&(F.diagnostics={runnable:at,programLog:K,vertexShader:{log:Z,prefix:g},fragmentShader:{log:rt,prefix:p}})}s.deleteShader(C),s.deleteShader(L),U=new ra(s,x),w=vx(s,x)}let U;this.getUniforms=function(){return U===void 0&&D(this),U};let w;this.getAttributes=function(){return w===void 0&&D(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,cx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=L,this}let Px=0;class Lx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Dx(t),e.set(t,n)),n}}class Dx{constructor(t){this.id=Px++,this.code=t,this.usedTimes=0}}function Ix(i,t,e,n,s,r,o){const a=new kc,l=new Lx,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,b,F,K,Z){const rt=K.fog,at=Z.geometry,st=w.isMeshStandardMaterial?K.environment:null,dt=(w.isMeshStandardMaterial?e:t).get(w.envMap||st),tt=dt&&dt.mapping===Ma?dt.image.height:null,Rt=v[w.type];w.precision!==null&&(m=s.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));const Ht=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,Zt=Ht!==void 0?Ht.length:0;let Mt=0;at.morphAttributes.position!==void 0&&(Mt=1),at.morphAttributes.normal!==void 0&&(Mt=2),at.morphAttributes.color!==void 0&&(Mt=3);let jt,V,vt,Xt;if(Rt){const Ae=ai[Rt];jt=Ae.vertexShader,V=Ae.fragmentShader}else jt=w.vertexShader,V=w.fragmentShader,l.update(w),vt=l.getVertexShaderID(w),Xt=l.getFragmentShaderID(w);const Dt=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),nt=Z.isInstancedMesh===!0,d=Z.isBatchedMesh===!0,z=!!w.map,N=!!w.matcap,J=!!dt,R=!!w.aoMap,St=!!w.lightMap,_t=!!w.bumpMap,$t=!!w.normalMap,Tt=!!w.displacementMap,Vt=!!w.emissiveMap,Wt=!!w.metalnessMap,P=!!w.roughnessMap,S=w.anisotropy>0,X=w.clearcoat>0,lt=w.dispersion>0,ft=w.iridescence>0,it=w.sheen>0,qt=w.transmission>0,bt=S&&!!w.anisotropyMap,wt=X&&!!w.clearcoatMap,ce=X&&!!w.clearcoatNormalMap,yt=X&&!!w.clearcoatRoughnessMap,Nt=ft&&!!w.iridescenceMap,ee=ft&&!!w.iridescenceThicknessMap,ne=it&&!!w.sheenColorMap,kt=it&&!!w.sheenRoughnessMap,Me=!!w.specularMap,ae=!!w.specularColorMap,ye=!!w.specularIntensityMap,k=qt&&!!w.transmissionMap,At=qt&&!!w.thicknessMap,et=!!w.gradientMap,ct=!!w.alphaMap,zt=w.alphaTest>0,Lt=!!w.alphaHash,he=!!w.extensions;let Xe=$i;w.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(Xe=i.toneMapping);const je={shaderID:Rt,shaderType:w.type,shaderName:w.name,vertexShader:jt,fragmentShader:V,defines:w.defines,customVertexShaderID:vt,customFragmentShaderID:Xt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:d,batchingColor:d&&Z._colorsTexture!==null,instancing:nt,instancingColor:nt&&Z.instanceColor!==null,instancingMorph:nt&&Z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:gr,alphaToCoverage:!!w.alphaToCoverage,map:z,matcap:N,envMap:J,envMapMode:J&&dt.mapping,envMapCubeUVHeight:tt,aoMap:R,lightMap:St,bumpMap:_t,normalMap:$t,displacementMap:f&&Tt,emissiveMap:Vt,normalMapObjectSpace:$t&&w.normalMapType===Tp,normalMapTangentSpace:$t&&w.normalMapType===_d,metalnessMap:Wt,roughnessMap:P,anisotropy:S,anisotropyMap:bt,clearcoat:X,clearcoatMap:wt,clearcoatNormalMap:ce,clearcoatRoughnessMap:yt,dispersion:lt,iridescence:ft,iridescenceMap:Nt,iridescenceThicknessMap:ee,sheen:it,sheenColorMap:ne,sheenRoughnessMap:kt,specularMap:Me,specularColorMap:ae,specularIntensityMap:ye,transmission:qt,transmissionMap:k,thicknessMap:At,gradientMap:et,opaque:w.transparent===!1&&w.blending===lr&&w.alphaToCoverage===!1,alphaMap:ct,alphaTest:zt,alphaHash:Lt,combine:w.combine,mapUv:z&&x(w.map.channel),aoMapUv:R&&x(w.aoMap.channel),lightMapUv:St&&x(w.lightMap.channel),bumpMapUv:_t&&x(w.bumpMap.channel),normalMapUv:$t&&x(w.normalMap.channel),displacementMapUv:Tt&&x(w.displacementMap.channel),emissiveMapUv:Vt&&x(w.emissiveMap.channel),metalnessMapUv:Wt&&x(w.metalnessMap.channel),roughnessMapUv:P&&x(w.roughnessMap.channel),anisotropyMapUv:bt&&x(w.anisotropyMap.channel),clearcoatMapUv:wt&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:ce&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:ne&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:kt&&x(w.sheenRoughnessMap.channel),specularMapUv:Me&&x(w.specularMap.channel),specularColorMapUv:ae&&x(w.specularColorMap.channel),specularIntensityMapUv:ye&&x(w.specularIntensityMap.channel),transmissionMapUv:k&&x(w.transmissionMap.channel),thicknessMapUv:At&&x(w.thicknessMap.channel),alphaMapUv:ct&&x(w.alphaMap.channel),vertexTangents:!!at.attributes.tangent&&($t||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!at.attributes.uv&&(z||ct),fog:!!rt,useFog:w.fog===!0,fogExp2:!!rt&&rt.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:se,skinning:Z.isSkinnedMesh===!0,morphTargets:at.morphAttributes.position!==void 0,morphNormals:at.morphAttributes.normal!==void 0,morphColors:at.morphAttributes.color!==void 0,morphTargetsCount:Zt,morphTextureStride:Mt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Xe,decodeVideoTexture:z&&w.map.isVideoTexture===!0&&De.getTransfer(w.map.colorSpace)===ze,decodeVideoTextureEmissive:Vt&&w.emissiveMap.isVideoTexture===!0&&De.getTransfer(w.emissiveMap.colorSpace)===ze,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Rn,flipSided:w.side===Dn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:he&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(he&&w.extensions.multiDraw===!0||d)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function p(w){const b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(const F in w.defines)b.push(F),b.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(A(b,w),T(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function A(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function T(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function _(w){const b=v[w.type];let F;if(b){const K=ai[b];F=v0.clone(K.uniforms)}else F=w.uniforms;return F}function C(w,b){let F;for(let K=0,Z=u.length;K<Z;K++){const rt=u[K];if(rt.cacheKey===b){F=rt,++F.usedTimes;break}}return F===void 0&&(F=new Cx(i,b,w,r),u.push(F)),F}function L(w){if(--w.usedTimes===0){const b=u.indexOf(w);u[b]=u[u.length-1],u.pop(),w.destroy()}}function D(w){l.remove(w)}function U(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:C,releaseProgram:L,releaseShaderCache:D,programs:u,dispose:U}}function Ux(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Nx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Bu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ku(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(h,f,m,v,x,g){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:m,groupOrder:v,renderOrder:h.renderOrder,z:x,group:g},i[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=m,p.groupOrder=v,p.renderOrder=h.renderOrder,p.z=x,p.group=g),t++,p}function a(h,f,m,v,x,g){const p=o(h,f,m,v,x,g);m.transmission>0?n.push(p):m.transparent===!0?s.push(p):e.push(p)}function l(h,f,m,v,x,g){const p=o(h,f,m,v,x,g);m.transmission>0?n.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,f){e.length>1&&e.sort(h||Nx),n.length>1&&n.sort(f||Bu),s.length>1&&s.sort(f||Bu)}function u(){for(let h=t,f=i.length;h<f;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function Fx(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new ku,i.set(n,[o])):s>=r.length?(o=new ku,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ox(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new Yt};break;case"SpotLight":e={position:new I,direction:new I,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function zx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Bx=0;function kx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Hx(i){const t=new Ox,e=zx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new I);const s=new I,r=new ke,o=new ke;function a(c){let u=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let m=0,v=0,x=0,g=0,p=0,A=0,T=0,_=0,C=0,L=0,D=0;c.sort(kx);for(let w=0,b=c.length;w<b;w++){const F=c[w],K=F.color,Z=F.intensity,rt=F.distance,at=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)u+=K.r*Z,h+=K.g*Z,f+=K.b*Z;else if(F.isLightProbe){for(let st=0;st<9;st++)n.probe[st].addScaledVector(F.sh.coefficients[st],Z);D++}else if(F.isDirectionalLight){const st=t.get(F);if(st.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const dt=F.shadow,tt=e.get(F);tt.shadowIntensity=dt.intensity,tt.shadowBias=dt.bias,tt.shadowNormalBias=dt.normalBias,tt.shadowRadius=dt.radius,tt.shadowMapSize=dt.mapSize,n.directionalShadow[m]=tt,n.directionalShadowMap[m]=at,n.directionalShadowMatrix[m]=F.shadow.matrix,A++}n.directional[m]=st,m++}else if(F.isSpotLight){const st=t.get(F);st.position.setFromMatrixPosition(F.matrixWorld),st.color.copy(K).multiplyScalar(Z),st.distance=rt,st.coneCos=Math.cos(F.angle),st.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),st.decay=F.decay,n.spot[x]=st;const dt=F.shadow;if(F.map&&(n.spotLightMap[C]=F.map,C++,dt.updateMatrices(F),F.castShadow&&L++),n.spotLightMatrix[x]=dt.matrix,F.castShadow){const tt=e.get(F);tt.shadowIntensity=dt.intensity,tt.shadowBias=dt.bias,tt.shadowNormalBias=dt.normalBias,tt.shadowRadius=dt.radius,tt.shadowMapSize=dt.mapSize,n.spotShadow[x]=tt,n.spotShadowMap[x]=at,_++}x++}else if(F.isRectAreaLight){const st=t.get(F);st.color.copy(K).multiplyScalar(Z),st.halfWidth.set(F.width*.5,0,0),st.halfHeight.set(0,F.height*.5,0),n.rectArea[g]=st,g++}else if(F.isPointLight){const st=t.get(F);if(st.color.copy(F.color).multiplyScalar(F.intensity),st.distance=F.distance,st.decay=F.decay,F.castShadow){const dt=F.shadow,tt=e.get(F);tt.shadowIntensity=dt.intensity,tt.shadowBias=dt.bias,tt.shadowNormalBias=dt.normalBias,tt.shadowRadius=dt.radius,tt.shadowMapSize=dt.mapSize,tt.shadowCameraNear=dt.camera.near,tt.shadowCameraFar=dt.camera.far,n.pointShadow[v]=tt,n.pointShadowMap[v]=at,n.pointShadowMatrix[v]=F.shadow.matrix,T++}n.point[v]=st,v++}else if(F.isHemisphereLight){const st=t.get(F);st.skyColor.copy(F.color).multiplyScalar(Z),st.groundColor.copy(F.groundColor).multiplyScalar(Z),n.hemi[p]=st,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const U=n.hash;(U.directionalLength!==m||U.pointLength!==v||U.spotLength!==x||U.rectAreaLength!==g||U.hemiLength!==p||U.numDirectionalShadows!==A||U.numPointShadows!==T||U.numSpotShadows!==_||U.numSpotMaps!==C||U.numLightProbes!==D)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=g,n.point.length=v,n.hemi.length=p,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=_+C-L,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=D,U.directionalLength=m,U.pointLength=v,U.spotLength=x,U.rectAreaLength=g,U.hemiLength=p,U.numDirectionalShadows=A,U.numPointShadows=T,U.numSpotShadows=_,U.numSpotMaps=C,U.numLightProbes=D,n.version=Bx++)}function l(c,u){let h=0,f=0,m=0,v=0,x=0;const g=u.matrixWorldInverse;for(let p=0,A=c.length;p<A;p++){const T=c[p];if(T.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),h++}else if(T.isSpotLight){const _=n.spot[m];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),m++}else if(T.isRectAreaLight){const _=n.rectArea[v];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(g),o.identity(),r.copy(T.matrixWorld),r.premultiply(g),o.extractRotation(r),_.halfWidth.set(T.width*.5,0,0),_.halfHeight.set(0,T.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),v++}else if(T.isPointLight){const _=n.point[f];_.position.setFromMatrixPosition(T.matrixWorld),_.position.applyMatrix4(g),f++}else if(T.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(T.matrixWorld),_.direction.transformDirection(g),x++}}}return{setup:a,setupView:l,state:n}}function Hu(i){const t=new Hx(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function Gx(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Hu(i),t.set(s,[a])):r>=o.length?(a=new Hu(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wx=`uniform sampler2D shadow_pass;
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
}`;function Xx(i,t,e){let n=new Wc;const s=new Bt,r=new Bt,o=new Be,a=new lm({depthPacking:wp}),l=new cm,c={},u=e.maxTextureSize,h={[Ki]:Dn,[Dn]:Ki,[Rn]:Rn},f=new Ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Vx,fragmentShader:Wx}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const v=new nn;v.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ut(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nd;let p=this.type;this.render=function(L,D,U){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||L.length===0)return;const w=i.getRenderTarget(),b=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),K=i.state;K.setBlending(Zi),K.buffers.color.setClear(1,1,1,1),K.buffers.depth.setTest(!0),K.setScissorTest(!1);const Z=p!==bi&&this.type===bi,rt=p===bi&&this.type!==bi;for(let at=0,st=L.length;at<st;at++){const dt=L[at],tt=dt.shadow;if(tt===void 0){console.warn("THREE.WebGLShadowMap:",dt,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);const Rt=tt.getFrameExtents();if(s.multiply(Rt),r.copy(tt.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Rt.x),s.x=r.x*Rt.x,tt.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Rt.y),s.y=r.y*Rt.y,tt.mapSize.y=r.y)),tt.map===null||Z===!0||rt===!0){const Zt=this.type!==bi?{minFilter:ii,magFilter:ii}:{};tt.map!==null&&tt.map.dispose(),tt.map=new As(s.x,s.y,Zt),tt.map.texture.name=dt.name+".shadowMap",tt.camera.updateProjectionMatrix()}i.setRenderTarget(tt.map),i.clear();const Ht=tt.getViewportCount();for(let Zt=0;Zt<Ht;Zt++){const Mt=tt.getViewport(Zt);o.set(r.x*Mt.x,r.y*Mt.y,r.x*Mt.z,r.y*Mt.w),K.viewport(o),tt.updateMatrices(dt,Zt),n=tt.getFrustum(),_(D,U,tt.camera,dt,this.type)}tt.isPointLightShadow!==!0&&this.type===bi&&A(tt,U),tt.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(w,b,F)};function A(L,D){const U=t.update(x);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,m.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new As(s.x,s.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(D,null,U,f,x,null),m.uniforms.shadow_pass.value=L.mapPass.texture,m.uniforms.resolution.value=L.mapSize,m.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(D,null,U,m,x,null)}function T(L,D,U,w){let b=null;const F=U.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(F!==void 0)b=F;else if(b=U.isPointLight===!0?l:a,i.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const K=b.uuid,Z=D.uuid;let rt=c[K];rt===void 0&&(rt={},c[K]=rt);let at=rt[Z];at===void 0&&(at=b.clone(),rt[Z]=at,D.addEventListener("dispose",C)),b=at}if(b.visible=D.visible,b.wireframe=D.wireframe,w===bi?b.side=D.shadowSide!==null?D.shadowSide:D.side:b.side=D.shadowSide!==null?D.shadowSide:h[D.side],b.alphaMap=D.alphaMap,b.alphaTest=D.alphaTest,b.map=D.map,b.clipShadows=D.clipShadows,b.clippingPlanes=D.clippingPlanes,b.clipIntersection=D.clipIntersection,b.displacementMap=D.displacementMap,b.displacementScale=D.displacementScale,b.displacementBias=D.displacementBias,b.wireframeLinewidth=D.wireframeLinewidth,b.linewidth=D.linewidth,U.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const K=i.properties.get(b);K.light=U}return b}function _(L,D,U,w,b){if(L.visible===!1)return;if(L.layers.test(D.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&b===bi)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,L.matrixWorld);const Z=t.update(L),rt=L.material;if(Array.isArray(rt)){const at=Z.groups;for(let st=0,dt=at.length;st<dt;st++){const tt=at[st],Rt=rt[tt.materialIndex];if(Rt&&Rt.visible){const Ht=T(L,Rt,w,b);L.onBeforeShadow(i,L,D,U,Z,Ht,tt),i.renderBufferDirect(U,null,Z,Ht,L,tt),L.onAfterShadow(i,L,D,U,Z,Ht,tt)}}}else if(rt.visible){const at=T(L,rt,w,b);L.onBeforeShadow(i,L,D,U,Z,at,null),i.renderBufferDirect(U,null,Z,at,L,null),L.onAfterShadow(i,L,D,U,Z,at,null)}}const K=L.children;for(let Z=0,rt=K.length;Z<rt;Z++)_(K[Z],D,U,w,b)}function C(L){L.target.removeEventListener("dispose",C);for(const U in c){const w=c[U],b=L.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}const Yx={[Ol]:zl,[Bl]:Gl,[kl]:Vl,[fr]:Hl,[zl]:Ol,[Gl]:Bl,[Vl]:kl,[Hl]:fr};function qx(i,t){function e(){let k=!1;const At=new Be;let et=null;const ct=new Be(0,0,0,0);return{setMask:function(zt){et!==zt&&!k&&(i.colorMask(zt,zt,zt,zt),et=zt)},setLocked:function(zt){k=zt},setClear:function(zt,Lt,he,Xe,je){je===!0&&(zt*=Xe,Lt*=Xe,he*=Xe),At.set(zt,Lt,he,Xe),ct.equals(At)===!1&&(i.clearColor(zt,Lt,he,Xe),ct.copy(At))},reset:function(){k=!1,et=null,ct.set(-1,0,0,0)}}}function n(){let k=!1,At=!1,et=null,ct=null,zt=null;return{setReversed:function(Lt){if(At!==Lt){const he=t.get("EXT_clip_control");Lt?he.clipControlEXT(he.LOWER_LEFT_EXT,he.ZERO_TO_ONE_EXT):he.clipControlEXT(he.LOWER_LEFT_EXT,he.NEGATIVE_ONE_TO_ONE_EXT),At=Lt;const Xe=zt;zt=null,this.setClear(Xe)}},getReversed:function(){return At},setTest:function(Lt){Lt?Dt(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(Lt){et!==Lt&&!k&&(i.depthMask(Lt),et=Lt)},setFunc:function(Lt){if(At&&(Lt=Yx[Lt]),ct!==Lt){switch(Lt){case Ol:i.depthFunc(i.NEVER);break;case zl:i.depthFunc(i.ALWAYS);break;case Bl:i.depthFunc(i.LESS);break;case fr:i.depthFunc(i.LEQUAL);break;case kl:i.depthFunc(i.EQUAL);break;case Hl:i.depthFunc(i.GEQUAL);break;case Gl:i.depthFunc(i.GREATER);break;case Vl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=Lt}},setLocked:function(Lt){k=Lt},setClear:function(Lt){zt!==Lt&&(At&&(Lt=1-Lt),i.clearDepth(Lt),zt=Lt)},reset:function(){k=!1,et=null,ct=null,zt=null,At=!1}}}function s(){let k=!1,At=null,et=null,ct=null,zt=null,Lt=null,he=null,Xe=null,je=null;return{setTest:function(Ae){k||(Ae?Dt(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(Ae){At!==Ae&&!k&&(i.stencilMask(Ae),At=Ae)},setFunc:function(Ae,mn,Un){(et!==Ae||ct!==mn||zt!==Un)&&(i.stencilFunc(Ae,mn,Un),et=Ae,ct=mn,zt=Un)},setOp:function(Ae,mn,Un){(Lt!==Ae||he!==mn||Xe!==Un)&&(i.stencilOp(Ae,mn,Un),Lt=Ae,he=mn,Xe=Un)},setLocked:function(Ae){k=Ae},setClear:function(Ae){je!==Ae&&(i.clearStencil(Ae),je=Ae)},reset:function(){k=!1,At=null,et=null,ct=null,zt=null,Lt=null,he=null,Xe=null,je=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,m=[],v=null,x=!1,g=null,p=null,A=null,T=null,_=null,C=null,L=null,D=new Yt(0,0,0),U=0,w=!1,b=null,F=null,K=null,Z=null,rt=null;const at=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let st=!1,dt=0;const tt=i.getParameter(i.VERSION);tt.indexOf("WebGL")!==-1?(dt=parseFloat(/^WebGL (\d)/.exec(tt)[1]),st=dt>=1):tt.indexOf("OpenGL ES")!==-1&&(dt=parseFloat(/^OpenGL ES (\d)/.exec(tt)[1]),st=dt>=2);let Rt=null,Ht={};const Zt=i.getParameter(i.SCISSOR_BOX),Mt=i.getParameter(i.VIEWPORT),jt=new Be().fromArray(Zt),V=new Be().fromArray(Mt);function vt(k,At,et,ct){const zt=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(k,Lt),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let he=0;he<et;he++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(At+he,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return Lt}const Xt={};Xt[i.TEXTURE_2D]=vt(i.TEXTURE_2D,i.TEXTURE_2D,1),Xt[i.TEXTURE_CUBE_MAP]=vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xt[i.TEXTURE_2D_ARRAY]=vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Xt[i.TEXTURE_3D]=vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Dt(i.DEPTH_TEST),o.setFunc(fr),_t(!1),$t(Rh),Dt(i.CULL_FACE),R(Zi);function Dt(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function se(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function nt(k,At){return h[k]!==At?(i.bindFramebuffer(k,At),h[k]=At,k===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=At),k===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=At),!0):!1}function d(k,At){let et=m,ct=!1;if(k){et=f.get(At),et===void 0&&(et=[],f.set(At,et));const zt=k.textures;if(et.length!==zt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,he=zt.length;Lt<he;Lt++)et[Lt]=i.COLOR_ATTACHMENT0+Lt;et.length=zt.length,ct=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,ct=!0);ct&&i.drawBuffers(et)}function z(k){return v!==k?(i.useProgram(k),v=k,!0):!1}const N={[_s]:i.FUNC_ADD,[jf]:i.FUNC_SUBTRACT,[Qf]:i.FUNC_REVERSE_SUBTRACT};N[tp]=i.MIN,N[ep]=i.MAX;const J={[np]:i.ZERO,[ip]:i.ONE,[sp]:i.SRC_COLOR,[Nl]:i.SRC_ALPHA,[hp]:i.SRC_ALPHA_SATURATE,[lp]:i.DST_COLOR,[op]:i.DST_ALPHA,[rp]:i.ONE_MINUS_SRC_COLOR,[Fl]:i.ONE_MINUS_SRC_ALPHA,[cp]:i.ONE_MINUS_DST_COLOR,[ap]:i.ONE_MINUS_DST_ALPHA,[up]:i.CONSTANT_COLOR,[dp]:i.ONE_MINUS_CONSTANT_COLOR,[fp]:i.CONSTANT_ALPHA,[pp]:i.ONE_MINUS_CONSTANT_ALPHA};function R(k,At,et,ct,zt,Lt,he,Xe,je,Ae){if(k===Zi){x===!0&&(se(i.BLEND),x=!1);return}if(x===!1&&(Dt(i.BLEND),x=!0),k!==Jf){if(k!==g||Ae!==w){if((p!==_s||_!==_s)&&(i.blendEquation(i.FUNC_ADD),p=_s,_=_s),Ae)switch(k){case lr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case la:i.blendFunc(i.ONE,i.ONE);break;case Ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case lr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case la:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}A=null,T=null,C=null,L=null,D.set(0,0,0),U=0,g=k,w=Ae}return}zt=zt||At,Lt=Lt||et,he=he||ct,(At!==p||zt!==_)&&(i.blendEquationSeparate(N[At],N[zt]),p=At,_=zt),(et!==A||ct!==T||Lt!==C||he!==L)&&(i.blendFuncSeparate(J[et],J[ct],J[Lt],J[he]),A=et,T=ct,C=Lt,L=he),(Xe.equals(D)===!1||je!==U)&&(i.blendColor(Xe.r,Xe.g,Xe.b,je),D.copy(Xe),U=je),g=k,w=!1}function St(k,At){k.side===Rn?se(i.CULL_FACE):Dt(i.CULL_FACE);let et=k.side===Dn;At&&(et=!et),_t(et),k.blending===lr&&k.transparent===!1?R(Zi):R(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const ct=k.stencilWrite;a.setTest(ct),ct&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Vt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Dt(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(k){b!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),b=k)}function $t(k){k!==$f?(Dt(i.CULL_FACE),k!==F&&(k===Rh?i.cullFace(i.BACK):k===Kf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),F=k}function Tt(k){k!==K&&(st&&i.lineWidth(k),K=k)}function Vt(k,At,et){k?(Dt(i.POLYGON_OFFSET_FILL),(Z!==At||rt!==et)&&(i.polygonOffset(At,et),Z=At,rt=et)):se(i.POLYGON_OFFSET_FILL)}function Wt(k){k?Dt(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function P(k){k===void 0&&(k=i.TEXTURE0+at-1),Rt!==k&&(i.activeTexture(k),Rt=k)}function S(k,At,et){et===void 0&&(Rt===null?et=i.TEXTURE0+at-1:et=Rt);let ct=Ht[et];ct===void 0&&(ct={type:void 0,texture:void 0},Ht[et]=ct),(ct.type!==k||ct.texture!==At)&&(Rt!==et&&(i.activeTexture(et),Rt=et),i.bindTexture(k,At||Xt[k]),ct.type=k,ct.texture=At)}function X(){const k=Ht[Rt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function lt(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function qt(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function bt(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ee(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(k){jt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),jt.copy(k))}function kt(k){V.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),V.copy(k))}function Me(k,At){let et=c.get(At);et===void 0&&(et=new WeakMap,c.set(At,et));let ct=et.get(k);ct===void 0&&(ct=i.getUniformBlockIndex(At,k.name),et.set(k,ct))}function ae(k,At){const ct=c.get(At).get(k);l.get(At)!==ct&&(i.uniformBlockBinding(At,ct,k.__bindingPointIndex),l.set(At,ct))}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Rt=null,Ht={},h={},f=new WeakMap,m=[],v=null,x=!1,g=null,p=null,A=null,T=null,_=null,C=null,L=null,D=new Yt(0,0,0),U=0,w=!1,b=null,F=null,K=null,Z=null,rt=null,jt.set(0,0,i.canvas.width,i.canvas.height),V.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Dt,disable:se,bindFramebuffer:nt,drawBuffers:d,useProgram:z,setBlending:R,setMaterial:St,setFlipSided:_t,setCullFace:$t,setLineWidth:Tt,setPolygonOffset:Vt,setScissorTest:Wt,activeTexture:P,bindTexture:S,unbindTexture:X,compressedTexImage2D:lt,compressedTexImage3D:ft,texImage2D:Nt,texImage3D:ee,updateUBOMapping:Me,uniformBlockBinding:ae,texStorage2D:ce,texStorage3D:yt,texSubImage2D:it,texSubImage3D:qt,compressedTexSubImage2D:bt,compressedTexSubImage3D:wt,scissor:ne,viewport:kt,reset:ye}}function Zx(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,u=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,S){return m?new OffscreenCanvas(P,S):Jr("canvas")}function x(P,S,X){let lt=1;const ft=Wt(P);if((ft.width>X||ft.height>X)&&(lt=X/Math.max(ft.width,ft.height)),lt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const it=Math.floor(lt*ft.width),qt=Math.floor(lt*ft.height);h===void 0&&(h=v(it,qt));const bt=S?v(it,qt):h;return bt.width=it,bt.height=qt,bt.getContext("2d").drawImage(P,0,0,it,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+it+"x"+qt+")."),bt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),P;return P}function g(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(P,S,X,lt,ft=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let it=S;if(S===i.RED&&(X===i.FLOAT&&(it=i.R32F),X===i.HALF_FLOAT&&(it=i.R16F),X===i.UNSIGNED_BYTE&&(it=i.R8)),S===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.R8UI),X===i.UNSIGNED_SHORT&&(it=i.R16UI),X===i.UNSIGNED_INT&&(it=i.R32UI),X===i.BYTE&&(it=i.R8I),X===i.SHORT&&(it=i.R16I),X===i.INT&&(it=i.R32I)),S===i.RG&&(X===i.FLOAT&&(it=i.RG32F),X===i.HALF_FLOAT&&(it=i.RG16F),X===i.UNSIGNED_BYTE&&(it=i.RG8)),S===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RG8UI),X===i.UNSIGNED_SHORT&&(it=i.RG16UI),X===i.UNSIGNED_INT&&(it=i.RG32UI),X===i.BYTE&&(it=i.RG8I),X===i.SHORT&&(it=i.RG16I),X===i.INT&&(it=i.RG32I)),S===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RGB8UI),X===i.UNSIGNED_SHORT&&(it=i.RGB16UI),X===i.UNSIGNED_INT&&(it=i.RGB32UI),X===i.BYTE&&(it=i.RGB8I),X===i.SHORT&&(it=i.RGB16I),X===i.INT&&(it=i.RGB32I)),S===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),X===i.UNSIGNED_INT&&(it=i.RGBA32UI),X===i.BYTE&&(it=i.RGBA8I),X===i.SHORT&&(it=i.RGBA16I),X===i.INT&&(it=i.RGBA32I)),S===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),S===i.RGBA){const qt=ft?ca:De.getTransfer(lt);X===i.FLOAT&&(it=i.RGBA32F),X===i.HALF_FLOAT&&(it=i.RGBA16F),X===i.UNSIGNED_BYTE&&(it=qt===ze?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function _(P,S){let X;return P?S===null||S===Ts||S===qr?X=i.DEPTH24_STENCIL8:S===Ti?X=i.DEPTH32F_STENCIL8:S===Yr&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ts||S===qr?X=i.DEPTH_COMPONENT24:S===Ti?X=i.DEPTH_COMPONENT32F:S===Yr&&(X=i.DEPTH_COMPONENT16),X}function C(P,S){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==ii&&P.minFilter!==Sn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function L(P){const S=P.target;S.removeEventListener("dispose",L),U(S),S.isVideoTexture&&u.delete(S)}function D(P){const S=P.target;S.removeEventListener("dispose",D),b(S)}function U(P){const S=n.get(P);if(S.__webglInit===void 0)return;const X=P.source,lt=f.get(X);if(lt){const ft=lt[S.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&w(P),Object.keys(lt).length===0&&f.delete(X)}n.remove(P)}function w(P){const S=n.get(P);i.deleteTexture(S.__webglTexture);const X=P.source,lt=f.get(X);delete lt[S.__cacheKey],o.memory.textures--}function b(P){const S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(S.__webglFramebuffer[lt]))for(let ft=0;ft<S.__webglFramebuffer[lt].length;ft++)i.deleteFramebuffer(S.__webglFramebuffer[lt][ft]);else i.deleteFramebuffer(S.__webglFramebuffer[lt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[lt])}else{if(Array.isArray(S.__webglFramebuffer))for(let lt=0;lt<S.__webglFramebuffer.length;lt++)i.deleteFramebuffer(S.__webglFramebuffer[lt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let lt=0;lt<S.__webglColorRenderbuffer.length;lt++)S.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[lt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const X=P.textures;for(let lt=0,ft=X.length;lt<ft;lt++){const it=n.get(X[lt]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(X[lt])}n.remove(P)}let F=0;function K(){F=0}function Z(){const P=F;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),F+=1,P}function rt(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function at(P,S){const X=n.get(P);if(P.isVideoTexture&&Tt(P),P.isRenderTargetTexture===!1&&P.version>0&&X.__version!==P.version){const lt=P.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(X,P,S);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+S)}function st(P,S){const X=n.get(P);if(P.version>0&&X.__version!==P.version){V(X,P,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+S)}function dt(P,S){const X=n.get(P);if(P.version>0&&X.__version!==P.version){V(X,P,S);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+S)}function tt(P,S){const X=n.get(P);if(P.version>0&&X.__version!==P.version){vt(X,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+S)}const Rt={[ws]:i.REPEAT,[ti]:i.CLAMP_TO_EDGE,[Yl]:i.MIRRORED_REPEAT},Ht={[ii]:i.NEAREST,[bp]:i.NEAREST_MIPMAP_NEAREST,[po]:i.NEAREST_MIPMAP_LINEAR,[Sn]:i.LINEAR,[Fa]:i.LINEAR_MIPMAP_NEAREST,[ys]:i.LINEAR_MIPMAP_LINEAR},Zt={[Ap]:i.NEVER,[Ip]:i.ALWAYS,[Rp]:i.LESS,[vd]:i.LEQUAL,[Cp]:i.EQUAL,[Dp]:i.GEQUAL,[Pp]:i.GREATER,[Lp]:i.NOTEQUAL};function Mt(P,S){if(S.type===Ti&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Sn||S.magFilter===Fa||S.magFilter===po||S.magFilter===ys||S.minFilter===Sn||S.minFilter===Fa||S.minFilter===po||S.minFilter===ys)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,Rt[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,Rt[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,Rt[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Ht[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Ht[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,Zt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ii||S.minFilter!==po&&S.minFilter!==ys||S.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function jt(P,S){let X=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",L));const lt=S.source;let ft=f.get(lt);ft===void 0&&(ft={},f.set(lt,ft));const it=rt(S);if(it!==P.__cacheKey){ft[it]===void 0&&(ft[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ft[it].usedTimes++;const qt=ft[P.__cacheKey];qt!==void 0&&(ft[P.__cacheKey].usedTimes--,qt.usedTimes===0&&w(S)),P.__cacheKey=it,P.__webglTexture=ft[it].texture}return X}function V(P,S,X){let lt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(lt=i.TEXTURE_3D);const ft=jt(P,S),it=S.source;e.bindTexture(lt,P.__webglTexture,i.TEXTURE0+X);const qt=n.get(it);if(it.version!==qt.__version||ft===!0){e.activeTexture(i.TEXTURE0+X);const bt=De.getPrimaries(De.workingColorSpace),wt=S.colorSpace===Yi?null:De.getPrimaries(S.colorSpace),ce=S.colorSpace===Yi||bt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let yt=x(S.image,!1,s.maxTextureSize);yt=Vt(S,yt);const Nt=r.convert(S.format,S.colorSpace),ee=r.convert(S.type);let ne=T(S.internalFormat,Nt,ee,S.colorSpace,S.isVideoTexture);Mt(lt,S);let kt;const Me=S.mipmaps,ae=S.isVideoTexture!==!0,ye=qt.__version===void 0||ft===!0,k=it.dataReady,At=C(S,yt);if(S.isDepthTexture)ne=_(S.format===$r,S.type),ye&&(ae?e.texStorage2D(i.TEXTURE_2D,1,ne,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,ne,yt.width,yt.height,0,Nt,ee,null));else if(S.isDataTexture)if(Me.length>0){ae&&ye&&e.texStorage2D(i.TEXTURE_2D,At,ne,Me[0].width,Me[0].height);for(let et=0,ct=Me.length;et<ct;et++)kt=Me[et],ae?k&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,kt.width,kt.height,Nt,ee,kt.data):e.texImage2D(i.TEXTURE_2D,et,ne,kt.width,kt.height,0,Nt,ee,kt.data);S.generateMipmaps=!1}else ae?(ye&&e.texStorage2D(i.TEXTURE_2D,At,ne,yt.width,yt.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt.width,yt.height,Nt,ee,yt.data)):e.texImage2D(i.TEXTURE_2D,0,ne,yt.width,yt.height,0,Nt,ee,yt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ae&&ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,ne,Me[0].width,Me[0].height,yt.depth);for(let et=0,ct=Me.length;et<ct;et++)if(kt=Me[et],S.format!==ei)if(Nt!==null)if(ae){if(k)if(S.layerUpdates.size>0){const zt=_u(kt.width,kt.height,S.format,S.type);for(const Lt of S.layerUpdates){const he=kt.data.subarray(Lt*zt/kt.data.BYTES_PER_ELEMENT,(Lt+1)*zt/kt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,Lt,kt.width,kt.height,1,Nt,he)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,kt.width,kt.height,yt.depth,Nt,kt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,ne,kt.width,kt.height,yt.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,kt.width,kt.height,yt.depth,Nt,ee,kt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,ne,kt.width,kt.height,yt.depth,0,Nt,ee,kt.data)}else{ae&&ye&&e.texStorage2D(i.TEXTURE_2D,At,ne,Me[0].width,Me[0].height);for(let et=0,ct=Me.length;et<ct;et++)kt=Me[et],S.format!==ei?Nt!==null?ae?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,kt.width,kt.height,Nt,kt.data):e.compressedTexImage2D(i.TEXTURE_2D,et,ne,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?k&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,kt.width,kt.height,Nt,ee,kt.data):e.texImage2D(i.TEXTURE_2D,et,ne,kt.width,kt.height,0,Nt,ee,kt.data)}else if(S.isDataArrayTexture)if(ae){if(ye&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,ne,yt.width,yt.height,yt.depth),k)if(S.layerUpdates.size>0){const et=_u(yt.width,yt.height,S.format,S.type);for(const ct of S.layerUpdates){const zt=yt.data.subarray(ct*et/yt.data.BYTES_PER_ELEMENT,(ct+1)*et/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,yt.width,yt.height,1,Nt,ee,zt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Nt,ee,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,yt.width,yt.height,yt.depth,0,Nt,ee,yt.data);else if(S.isData3DTexture)ae?(ye&&e.texStorage3D(i.TEXTURE_3D,At,ne,yt.width,yt.height,yt.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Nt,ee,yt.data)):e.texImage3D(i.TEXTURE_3D,0,ne,yt.width,yt.height,yt.depth,0,Nt,ee,yt.data);else if(S.isFramebufferTexture){if(ye)if(ae)e.texStorage2D(i.TEXTURE_2D,At,ne,yt.width,yt.height);else{let et=yt.width,ct=yt.height;for(let zt=0;zt<At;zt++)e.texImage2D(i.TEXTURE_2D,zt,ne,et,ct,0,Nt,ee,null),et>>=1,ct>>=1}}else if(Me.length>0){if(ae&&ye){const et=Wt(Me[0]);e.texStorage2D(i.TEXTURE_2D,At,ne,et.width,et.height)}for(let et=0,ct=Me.length;et<ct;et++)kt=Me[et],ae?k&&e.texSubImage2D(i.TEXTURE_2D,et,0,0,Nt,ee,kt):e.texImage2D(i.TEXTURE_2D,et,ne,Nt,ee,kt);S.generateMipmaps=!1}else if(ae){if(ye){const et=Wt(yt);e.texStorage2D(i.TEXTURE_2D,At,ne,et.width,et.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Nt,ee,yt)}else e.texImage2D(i.TEXTURE_2D,0,ne,Nt,ee,yt);g(S)&&p(lt),qt.__version=it.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function vt(P,S,X){if(S.image.length!==6)return;const lt=jt(P,S),ft=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+X);const it=n.get(ft);if(ft.version!==it.__version||lt===!0){e.activeTexture(i.TEXTURE0+X);const qt=De.getPrimaries(De.workingColorSpace),bt=S.colorSpace===Yi?null:De.getPrimaries(S.colorSpace),wt=S.colorSpace===Yi||qt===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const ce=S.isCompressedTexture||S.image[0].isCompressedTexture,yt=S.image[0]&&S.image[0].isDataTexture,Nt=[];for(let ct=0;ct<6;ct++)!ce&&!yt?Nt[ct]=x(S.image[ct],!0,s.maxCubemapSize):Nt[ct]=yt?S.image[ct].image:S.image[ct],Nt[ct]=Vt(S,Nt[ct]);const ee=Nt[0],ne=r.convert(S.format,S.colorSpace),kt=r.convert(S.type),Me=T(S.internalFormat,ne,kt,S.colorSpace),ae=S.isVideoTexture!==!0,ye=it.__version===void 0||lt===!0,k=ft.dataReady;let At=C(S,ee);Mt(i.TEXTURE_CUBE_MAP,S);let et;if(ce){ae&&ye&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Me,ee.width,ee.height);for(let ct=0;ct<6;ct++){et=Nt[ct].mipmaps;for(let zt=0;zt<et.length;zt++){const Lt=et[zt];S.format!==ei?ne!==null?ae?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,0,0,Lt.width,Lt.height,ne,Lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,Me,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,0,0,Lt.width,Lt.height,ne,kt,Lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,Me,Lt.width,Lt.height,0,ne,kt,Lt.data)}}}else{if(et=S.mipmaps,ae&&ye){et.length>0&&At++;const ct=Wt(Nt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,Me,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(yt){ae?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Nt[ct].width,Nt[ct].height,ne,kt,Nt[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Me,Nt[ct].width,Nt[ct].height,0,ne,kt,Nt[ct].data);for(let zt=0;zt<et.length;zt++){const he=et[zt].image[ct].image;ae?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,0,0,he.width,he.height,ne,kt,he.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,Me,he.width,he.height,0,ne,kt,he.data)}}else{ae?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,ne,kt,Nt[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Me,ne,kt,Nt[ct]);for(let zt=0;zt<et.length;zt++){const Lt=et[zt];ae?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,0,0,ne,kt,Lt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,Me,ne,kt,Lt.image[ct])}}}g(S)&&p(i.TEXTURE_CUBE_MAP),it.__version=ft.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Xt(P,S,X,lt,ft,it){const qt=r.convert(X.format,X.colorSpace),bt=r.convert(X.type),wt=T(X.internalFormat,qt,bt,X.colorSpace),ce=n.get(S),yt=n.get(X);if(yt.__renderTarget=S,!ce.__hasExternalTextures){const Nt=Math.max(1,S.width>>it),ee=Math.max(1,S.height>>it);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,it,wt,Nt,ee,S.depth,0,qt,bt,null):e.texImage2D(ft,it,wt,Nt,ee,0,qt,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),$t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,ft,yt.__webglTexture,0,_t(S)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,ft,yt.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Dt(P,S,X){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){const lt=S.depthTexture,ft=lt&&lt.isDepthTexture?lt.type:null,it=_(S.stencilBuffer,ft),qt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=_t(S);$t(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,it,S.width,S.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,it,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,it,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,qt,i.RENDERBUFFER,P)}else{const lt=S.textures;for(let ft=0;ft<lt.length;ft++){const it=lt[ft],qt=r.convert(it.format,it.colorSpace),bt=r.convert(it.type),wt=T(it.internalFormat,qt,bt,it.colorSpace),ce=_t(S);X&&$t(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ce,wt,S.width,S.height):$t(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ce,wt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,wt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function se(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const lt=n.get(S.depthTexture);lt.__renderTarget=S,(!lt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),at(S.depthTexture,0);const ft=lt.__webglTexture,it=_t(S);if(S.depthTexture.format===Zr)$t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(S.depthTexture.format===$r)$t(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function nt(P){const S=n.get(P),X=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const lt=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),lt){const ft=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,lt.removeEventListener("dispose",ft)};lt.addEventListener("dispose",ft),S.__depthDisposeCallback=ft}S.__boundDepthTexture=lt}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");se(S.__webglFramebuffer,P)}else if(X){S.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[lt]),S.__webglDepthbuffer[lt]===void 0)S.__webglDepthbuffer[lt]=i.createRenderbuffer(),Dt(S.__webglDepthbuffer[lt],P,!1);else{const ft=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=S.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Dt(S.__webglDepthbuffer,P,!1);else{const lt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function d(P,S,X){const lt=n.get(P);S!==void 0&&Xt(lt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&nt(P)}function z(P){const S=P.texture,X=n.get(P),lt=n.get(S);P.addEventListener("dispose",D);const ft=P.textures,it=P.isWebGLCubeRenderTarget===!0,qt=ft.length>1;if(qt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=S.version,o.memory.textures++),it){X.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer[bt]=[];for(let wt=0;wt<S.mipmaps.length;wt++)X.__webglFramebuffer[bt][wt]=i.createFramebuffer()}else X.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){X.__webglFramebuffer=[];for(let bt=0;bt<S.mipmaps.length;bt++)X.__webglFramebuffer[bt]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(qt)for(let bt=0,wt=ft.length;bt<wt;bt++){const ce=n.get(ft[bt]);ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&$t(P)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let bt=0;bt<ft.length;bt++){const wt=ft[bt];X.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[bt]);const ce=r.convert(wt.format,wt.colorSpace),yt=r.convert(wt.type),Nt=T(wt.internalFormat,ce,yt,wt.colorSpace,P.isXRRenderTarget===!0),ee=_t(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,Nt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,X.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Dt(X.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,S);for(let bt=0;bt<6;bt++)if(S.mipmaps&&S.mipmaps.length>0)for(let wt=0;wt<S.mipmaps.length;wt++)Xt(X.__webglFramebuffer[bt][wt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,wt);else Xt(X.__webglFramebuffer[bt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);g(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(qt){for(let bt=0,wt=ft.length;bt<wt;bt++){const ce=ft[bt],yt=n.get(ce);e.bindTexture(i.TEXTURE_2D,yt.__webglTexture),Mt(i.TEXTURE_2D,ce),Xt(X.__webglFramebuffer,P,ce,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),g(ce)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(bt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,lt.__webglTexture),Mt(bt,S),S.mipmaps&&S.mipmaps.length>0)for(let wt=0;wt<S.mipmaps.length;wt++)Xt(X.__webglFramebuffer[wt],P,S,i.COLOR_ATTACHMENT0,bt,wt);else Xt(X.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,bt,0);g(S)&&p(bt),e.unbindTexture()}P.depthBuffer&&nt(P)}function N(P){const S=P.textures;for(let X=0,lt=S.length;X<lt;X++){const ft=S[X];if(g(ft)){const it=A(P),qt=n.get(ft).__webglTexture;e.bindTexture(it,qt),p(it),e.unbindTexture()}}}const J=[],R=[];function St(P){if(P.samples>0){if($t(P)===!1){const S=P.textures,X=P.width,lt=P.height;let ft=i.COLOR_BUFFER_BIT;const it=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,qt=n.get(P),bt=S.length>1;if(bt)for(let wt=0;wt<S.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let wt=0;wt<S.length;wt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,qt.__webglColorRenderbuffer[wt]);const ce=n.get(S[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ce,0)}i.blitFramebuffer(0,0,X,lt,0,0,X,lt,ft,i.NEAREST),l===!0&&(J.length=0,R.length=0,J.push(i.COLOR_ATTACHMENT0+wt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(J.push(it),R.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let wt=0;wt<S.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,qt.__webglColorRenderbuffer[wt]);const ce=n.get(S[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,qt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,ce,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function _t(P){return Math.min(s.maxSamples,P.samples)}function $t(P){const S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Tt(P){const S=o.render.frame;u.get(P)!==S&&(u.set(P,S),P.update())}function Vt(P,S){const X=P.colorSpace,lt=P.format,ft=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||X!==gr&&X!==Yi&&(De.getTransfer(X)===ze?(lt!==ei||ft!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),S}function Wt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=K,this.setTexture2D=at,this.setTexture2DArray=st,this.setTexture3D=dt,this.setTextureCube=tt,this.rebindTextures=d,this.setupRenderTarget=z,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=nt,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=$t}function $x(i,t){function e(n,s=Yi){let r;const o=De.getTransfer(s);if(n===Li)return i.UNSIGNED_BYTE;if(n===Ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ad)return i.BYTE;if(n===ld)return i.SHORT;if(n===Yr)return i.UNSIGNED_SHORT;if(n===Dc)return i.INT;if(n===Ts)return i.UNSIGNED_INT;if(n===Ti)return i.FLOAT;if(n===io)return i.HALF_FLOAT;if(n===hd)return i.ALPHA;if(n===ud)return i.RGB;if(n===ei)return i.RGBA;if(n===dd)return i.LUMINANCE;if(n===fd)return i.LUMINANCE_ALPHA;if(n===Zr)return i.DEPTH_COMPONENT;if(n===$r)return i.DEPTH_STENCIL;if(n===pd)return i.RED;if(n===Nc)return i.RED_INTEGER;if(n===md)return i.RG;if(n===Fc)return i.RG_INTEGER;if(n===Oc)return i.RGBA_INTEGER;if(n===Qo||n===ta||n===ea||n===na)if(o===ze)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Qo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ql||n===Zl||n===$l||n===Kl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ql)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jl||n===jl||n===Ql)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jl||n===jl)return o===ze?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ql)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===lc||n===cc||n===hc||n===uc||n===dc||n===fc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===tc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ec)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ic)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===cc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===uc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===dc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===fc)return o===ze?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ia||n===pc||n===mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ia)return o===ze?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gd||n===gc||n===_c||n===vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ia)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_c)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Kx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jx=`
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

}`;class jx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new En,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ji({vertexShader:Kx,fragmentShader:Jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ut(new yn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qx extends Sr{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,m=null,v=null;const x=new jx,g=e.getContextAttributes();let p=null,A=null;const T=[],_=[],C=new Bt;let L=null;const D=new Bn;D.viewport=new Be;const U=new Bn;U.viewport=new Be;const w=[D,U],b=new xm;let F=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let vt=T[V];return vt===void 0&&(vt=new nl,T[V]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(V){let vt=T[V];return vt===void 0&&(vt=new nl,T[V]=vt),vt.getGripSpace()},this.getHand=function(V){let vt=T[V];return vt===void 0&&(vt=new nl,T[V]=vt),vt.getHandSpace()};function Z(V){const vt=_.indexOf(V.inputSource);if(vt===-1)return;const Xt=T[vt];Xt!==void 0&&(Xt.update(V.inputSource,V.frame,c||o),Xt.dispatchEvent({type:V.type,data:V.inputSource}))}function rt(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",rt),s.removeEventListener("inputsourceschange",at);for(let V=0;V<T.length;V++){const vt=_[V];vt!==null&&(_[V]=null,T[V].disconnect(vt))}F=null,K=null,x.reset(),t.setRenderTarget(p),m=null,f=null,h=null,s=null,A=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",rt),s.addEventListener("inputsourceschange",at),g.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Xt=null,Dt=null,se=null;g.depth&&(se=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Xt=g.stencil?$r:Zr,Dt=g.stencil?qr:Ts);const nt={colorFormat:e.RGBA8,depthFormat:se,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(nt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),A=new As(f.textureWidth,f.textureHeight,{format:ei,type:Li,depthTexture:new Cd(f.textureWidth,f.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,Xt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Xt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Xt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),A=new As(m.framebufferWidth,m.framebufferHeight,{format:ei,type:Li,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function at(V){for(let vt=0;vt<V.removed.length;vt++){const Xt=V.removed[vt],Dt=_.indexOf(Xt);Dt>=0&&(_[Dt]=null,T[Dt].disconnect(Xt))}for(let vt=0;vt<V.added.length;vt++){const Xt=V.added[vt];let Dt=_.indexOf(Xt);if(Dt===-1){for(let nt=0;nt<T.length;nt++)if(nt>=_.length){_.push(Xt),Dt=nt;break}else if(_[nt]===null){_[nt]=Xt,Dt=nt;break}if(Dt===-1)break}const se=T[Dt];se&&se.connect(Xt)}}const st=new I,dt=new I;function tt(V,vt,Xt){st.setFromMatrixPosition(vt.matrixWorld),dt.setFromMatrixPosition(Xt.matrixWorld);const Dt=st.distanceTo(dt),se=vt.projectionMatrix.elements,nt=Xt.projectionMatrix.elements,d=se[14]/(se[10]-1),z=se[14]/(se[10]+1),N=(se[9]+1)/se[5],J=(se[9]-1)/se[5],R=(se[8]-1)/se[0],St=(nt[8]+1)/nt[0],_t=d*R,$t=d*St,Tt=Dt/(-R+St),Vt=Tt*-R;if(vt.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Vt),V.translateZ(Tt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),se[10]===-1)V.projectionMatrix.copy(vt.projectionMatrix),V.projectionMatrixInverse.copy(vt.projectionMatrixInverse);else{const Wt=d+Tt,P=z+Tt,S=_t-Vt,X=$t+(Dt-Vt),lt=N*z/P*Wt,ft=J*z/P*Wt;V.projectionMatrix.makePerspective(S,X,lt,ft,Wt,P),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function Rt(V,vt){vt===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(vt.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let vt=V.near,Xt=V.far;x.texture!==null&&(x.depthNear>0&&(vt=x.depthNear),x.depthFar>0&&(Xt=x.depthFar)),b.near=U.near=D.near=vt,b.far=U.far=D.far=Xt,(F!==b.near||K!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),F=b.near,K=b.far),D.layers.mask=V.layers.mask|2,U.layers.mask=V.layers.mask|4,b.layers.mask=D.layers.mask|U.layers.mask;const Dt=V.parent,se=b.cameras;Rt(b,Dt);for(let nt=0;nt<se.length;nt++)Rt(se[nt],Dt);se.length===2?tt(b,D,U):b.projectionMatrix.copy(D.projectionMatrix),Ht(V,b,Dt)};function Ht(V,vt,Xt){Xt===null?V.matrix.copy(vt.matrixWorld):(V.matrix.copy(Xt.matrixWorld),V.matrix.invert(),V.matrix.multiply(vt.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(vt.projectionMatrix),V.projectionMatrixInverse.copy(vt.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Kr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(V){l=V,f!==null&&(f.fixedFoveation=V),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=V)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let Zt=null;function Mt(V,vt){if(u=vt.getViewerPose(c||o),v=vt,u!==null){const Xt=u.views;m!==null&&(t.setRenderTargetFramebuffer(A,m.framebuffer),t.setRenderTarget(A));let Dt=!1;Xt.length!==b.cameras.length&&(b.cameras.length=0,Dt=!0);for(let d=0;d<Xt.length;d++){const z=Xt[d];let N=null;if(m!==null)N=m.getViewport(z);else{const R=h.getViewSubImage(f,z);N=R.viewport,d===0&&(t.setRenderTargetTextures(A,R.colorTexture,R.depthStencilTexture),t.setRenderTarget(A))}let J=w[d];J===void 0&&(J=new Bn,J.layers.enable(d),J.viewport=new Be,w[d]=J),J.matrix.fromArray(z.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(z.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(N.x,N.y,N.width,N.height),d===0&&(b.matrix.copy(J.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Dt===!0&&b.cameras.push(J)}const se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&h){const d=h.getDepthInformation(Xt[0]);d&&d.isValid&&d.texture&&x.init(t,d,s.renderState)}}for(let Xt=0;Xt<T.length;Xt++){const Dt=_[Xt],se=T[Xt];Dt!==null&&se!==void 0&&se.update(Dt,vt,c||o)}Zt&&Zt(V,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),v=null}const jt=new Gd;jt.setAnimationLoop(Mt),this.setAnimationLoop=function(V){Zt=V},this.dispose=function(){}}}const ds=new hi,t1=new ke;function e1(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Ed(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,A,T,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),v(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,A,T):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Dn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Dn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const A=t.get(p),T=A.envMap,_=A.envMapRotation;T&&(g.envMap.value=T,ds.copy(_),ds.x*=-1,ds.y*=-1,ds.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),g.envMapRotation.value.setFromMatrix4(t1.makeRotationFromEuler(ds)),g.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,A,T){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*A,g.scale.value=T*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,A){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Dn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){const A=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function n1(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,T){const _=T.program;n.uniformBlockBinding(A,_)}function c(A,T){let _=s[A.id];_===void 0&&(v(A),_=u(A),s[A.id]=_,A.addEventListener("dispose",g));const C=T.program;n.updateUBOMapping(A,C);const L=t.render.frame;r[A.id]!==L&&(f(A),r[A.id]=L)}function u(A){const T=h();A.__bindingPointIndex=T;const _=i.createBuffer(),C=A.__size,L=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,C,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,_),_}function h(){for(let A=0;A<a;A++)if(o.indexOf(A)===-1)return o.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(A){const T=s[A.id],_=A.uniforms,C=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let L=0,D=_.length;L<D;L++){const U=Array.isArray(_[L])?_[L]:[_[L]];for(let w=0,b=U.length;w<b;w++){const F=U[w];if(m(F,L,w,C)===!0){const K=F.__offset,Z=Array.isArray(F.value)?F.value:[F.value];let rt=0;for(let at=0;at<Z.length;at++){const st=Z[at],dt=x(st);typeof st=="number"||typeof st=="boolean"?(F.__data[0]=st,i.bufferSubData(i.UNIFORM_BUFFER,K+rt,F.__data)):st.isMatrix3?(F.__data[0]=st.elements[0],F.__data[1]=st.elements[1],F.__data[2]=st.elements[2],F.__data[3]=0,F.__data[4]=st.elements[3],F.__data[5]=st.elements[4],F.__data[6]=st.elements[5],F.__data[7]=0,F.__data[8]=st.elements[6],F.__data[9]=st.elements[7],F.__data[10]=st.elements[8],F.__data[11]=0):(st.toArray(F.__data,rt),rt+=dt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,K,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(A,T,_,C){const L=A.value,D=T+"_"+_;if(C[D]===void 0)return typeof L=="number"||typeof L=="boolean"?C[D]=L:C[D]=L.clone(),!0;{const U=C[D];if(typeof L=="number"||typeof L=="boolean"){if(U!==L)return C[D]=L,!0}else if(U.equals(L)===!1)return U.copy(L),!0}return!1}function v(A){const T=A.uniforms;let _=0;const C=16;for(let D=0,U=T.length;D<U;D++){const w=Array.isArray(T[D])?T[D]:[T[D]];for(let b=0,F=w.length;b<F;b++){const K=w[b],Z=Array.isArray(K.value)?K.value:[K.value];for(let rt=0,at=Z.length;rt<at;rt++){const st=Z[rt],dt=x(st),tt=_%C,Rt=tt%dt.boundary,Ht=tt+Rt;_+=Rt,Ht!==0&&C-Ht<dt.storage&&(_+=C-Ht),K.__data=new Float32Array(dt.storage/Float32Array.BYTES_PER_ELEMENT),K.__offset=_,_+=dt.storage}}}const L=_%C;return L>0&&(_+=C-L),A.__size=_,A.__cache={},this}function x(A){const T={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(T.boundary=4,T.storage=4):A.isVector2?(T.boundary=8,T.storage=8):A.isVector3||A.isColor?(T.boundary=16,T.storage=12):A.isVector4?(T.boundary=16,T.storage=16):A.isMatrix3?(T.boundary=48,T.storage=48):A.isMatrix4?(T.boundary=64,T.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),T}function g(A){const T=A.target;T.removeEventListener("dispose",g);const _=o.indexOf(T.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(const A in s)i.deleteBuffer(s[A]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class i1{constructor(t={}){const{canvas:e=Kp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;const v=new Uint32Array(4),x=new Int32Array(4);let g=null,p=null;const A=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const _=this;let C=!1;this._outputColorSpace=We;let L=0,D=0,U=null,w=-1,b=null;const F=new Be,K=new Be;let Z=null;const rt=new Yt(0);let at=0,st=e.width,dt=e.height,tt=1,Rt=null,Ht=null;const Zt=new Be(0,0,st,dt),Mt=new Be(0,0,st,dt);let jt=!1;const V=new Wc;let vt=!1,Xt=!1;const Dt=new ke,se=new ke,nt=new I,d=new Be,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let N=!1;function J(){return U===null?tt:1}let R=n;function St(E,H){return e.getContext(E,H)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Lc}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),R===null){const H="webgl2";if(R=St(H,E),R===null)throw St(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let _t,$t,Tt,Vt,Wt,P,S,X,lt,ft,it,qt,bt,wt,ce,yt,Nt,ee,ne,kt,Me,ae,ye,k;function At(){_t=new fv(R),_t.init(),ae=new $x(R,_t),$t=new ov(R,_t,t,ae),Tt=new qx(R,_t),$t.reverseDepthBuffer&&f&&Tt.buffers.depth.setReversed(!0),Vt=new gv(R),Wt=new Ux,P=new Zx(R,_t,Tt,Wt,$t,ae,Vt),S=new lv(_),X=new dv(_),lt=new Sm(R),ye=new sv(R,lt),ft=new pv(R,lt,Vt,ye),it=new vv(R,ft,lt,Vt),ne=new _v(R,$t,P),yt=new av(Wt),qt=new Ix(_,S,X,_t,$t,ye,yt),bt=new e1(_,Wt),wt=new Fx,ce=new Gx(_t),ee=new iv(_,S,X,Tt,it,m,l),Nt=new Xx(_,it,$t),k=new n1(R,Vt,$t,Tt),kt=new rv(R,_t,Vt),Me=new mv(R,_t,Vt),Vt.programs=qt.programs,_.capabilities=$t,_.extensions=_t,_.properties=Wt,_.renderLists=wt,_.shadowMap=Nt,_.state=Tt,_.info=Vt}At();const et=new Qx(_,R);this.xr=et,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const E=_t.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=_t.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(E){E!==void 0&&(tt=E,this.setSize(st,dt,!1))},this.getSize=function(E){return E.set(st,dt)},this.setSize=function(E,H,Y=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}st=E,dt=H,e.width=Math.floor(E*tt),e.height=Math.floor(H*tt),Y===!0&&(e.style.width=E+"px",e.style.height=H+"px"),this.setViewport(0,0,E,H)},this.getDrawingBufferSize=function(E){return E.set(st*tt,dt*tt).floor()},this.setDrawingBufferSize=function(E,H,Y){st=E,dt=H,tt=Y,e.width=Math.floor(E*Y),e.height=Math.floor(H*Y),this.setViewport(0,0,E,H)},this.getCurrentViewport=function(E){return E.copy(F)},this.getViewport=function(E){return E.copy(Zt)},this.setViewport=function(E,H,Y,$){E.isVector4?Zt.set(E.x,E.y,E.z,E.w):Zt.set(E,H,Y,$),Tt.viewport(F.copy(Zt).multiplyScalar(tt).round())},this.getScissor=function(E){return E.copy(Mt)},this.setScissor=function(E,H,Y,$){E.isVector4?Mt.set(E.x,E.y,E.z,E.w):Mt.set(E,H,Y,$),Tt.scissor(K.copy(Mt).multiplyScalar(tt).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(E){Tt.setScissorTest(jt=E)},this.setOpaqueSort=function(E){Rt=E},this.setTransparentSort=function(E){Ht=E},this.getClearColor=function(E){return E.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,Y=!0){let $=0;if(E){let G=!1;if(U!==null){const gt=U.texture.format;G=gt===Oc||gt===Fc||gt===Nc}if(G){const gt=U.texture.type,xt=gt===Li||gt===Ts||gt===Yr||gt===qr||gt===Ic||gt===Uc,Ct=ee.getClearColor(),Gt=ee.getClearAlpha(),Kt=Ct.r,re=Ct.g,Jt=Ct.b;xt?(v[0]=Kt,v[1]=re,v[2]=Jt,v[3]=Gt,R.clearBufferuiv(R.COLOR,0,v)):(x[0]=Kt,x[1]=re,x[2]=Jt,x[3]=Gt,R.clearBufferiv(R.COLOR,0,x))}else $|=R.COLOR_BUFFER_BIT}H&&($|=R.DEPTH_BUFFER_BIT),Y&&($|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),ee.dispose(),wt.dispose(),ce.dispose(),Wt.dispose(),S.dispose(),X.dispose(),it.dispose(),ye.dispose(),k.dispose(),qt.dispose(),et.dispose(),et.removeEventListener("sessionstart",Ps),et.removeEventListener("sessionend",Ls),ut.stop()};function ct(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const E=Vt.autoReset,H=Nt.enabled,Y=Nt.autoUpdate,$=Nt.needsUpdate,G=Nt.type;At(),Vt.autoReset=E,Nt.enabled=H,Nt.autoUpdate=Y,Nt.needsUpdate=$,Nt.type=G}function Lt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function he(E){const H=E.target;H.removeEventListener("dispose",he),Xe(H)}function Xe(E){je(E),Wt.remove(E)}function je(E){const H=Wt.get(E).programs;H!==void 0&&(H.forEach(function(Y){qt.releaseProgram(Y)}),E.isShaderMaterial&&qt.releaseShaderCache(E))}this.renderBufferDirect=function(E,H,Y,$,G,gt){H===null&&(H=z);const xt=G.isMesh&&G.matrixWorld.determinant()<0,Ct=is(E,H,Y,$,G);Tt.setMaterial($,xt);let Gt=Y.index,Kt=1;if($.wireframe===!0){if(Gt=ft.getWireframeAttribute(Y),Gt===void 0)return;Kt=2}const re=Y.drawRange,Jt=Y.attributes.position;let xe=re.start*Kt,Re=(re.start+re.count)*Kt;gt!==null&&(xe=Math.max(xe,gt.start*Kt),Re=Math.min(Re,(gt.start+gt.count)*Kt)),Gt!==null?(xe=Math.max(xe,0),Re=Math.min(Re,Gt.count)):Jt!=null&&(xe=Math.max(xe,0),Re=Math.min(Re,Jt.count));const Ze=Re-xe;if(Ze<0||Ze===1/0)return;ye.setup(G,$,Ct,Y,Gt);let Ye,Ee=kt;if(Gt!==null&&(Ye=lt.get(Gt),Ee=Me,Ee.setIndex(Ye)),G.isMesh)$.wireframe===!0?(Tt.setLineWidth($.wireframeLinewidth*J()),Ee.setMode(R.LINES)):Ee.setMode(R.TRIANGLES);else if(G.isLine){let Qt=$.linewidth;Qt===void 0&&(Qt=1),Tt.setLineWidth(Qt*J()),G.isLineSegments?Ee.setMode(R.LINES):G.isLineLoop?Ee.setMode(R.LINE_LOOP):Ee.setMode(R.LINE_STRIP)}else G.isPoints?Ee.setMode(R.POINTS):G.isSprite&&Ee.setMode(R.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)sa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ee.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(_t.get("WEBGL_multi_draw"))Ee.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Qt=G._multiDrawStarts,Qe=G._multiDrawCounts,Te=G._multiDrawCount,Nn=Gt?lt.get(Gt).bytesPerElement:1,ri=Wt.get($).currentProgram.getUniforms();for(let vn=0;vn<Te;vn++)ri.setValue(R,"_gl_DrawID",vn),Ee.render(Qt[vn]/Nn,Qe[vn])}else if(G.isInstancedMesh)Ee.renderInstances(xe,Ze,G.count);else if(Y.isInstancedBufferGeometry){const Qt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Qe=Math.min(Y.instanceCount,Qt);Ee.renderInstances(xe,Ze,Qe)}else Ee.render(xe,Ze)};function Ae(E,H,Y){E.transparent===!0&&E.side===Rn&&E.forceSinglePass===!1?(E.side=Dn,E.needsUpdate=!0,fi(E,H,Y),E.side=Ki,E.needsUpdate=!0,fi(E,H,Y),E.side=Rn):fi(E,H,Y)}this.compile=function(E,H,Y=null){Y===null&&(Y=E),p=ce.get(Y),p.init(H),T.push(p),Y.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),E!==Y&&E.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const $=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const gt=G.material;if(gt)if(Array.isArray(gt))for(let xt=0;xt<gt.length;xt++){const Ct=gt[xt];Ae(Ct,Y,G),$.add(Ct)}else Ae(gt,Y,G),$.add(gt)}),p=T.pop(),$},this.compileAsync=function(E,H,Y=null){const $=this.compile(E,H,Y);return new Promise(G=>{function gt(){if($.forEach(function(xt){Wt.get(xt).currentProgram.isReady()&&$.delete(xt)}),$.size===0){G(E);return}setTimeout(gt,10)}_t.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let mn=null;function Un(E){mn&&mn(E)}function Ps(){ut.stop()}function Ls(){ut.start()}const ut=new Gd;ut.setAnimationLoop(Un),typeof self<"u"&&ut.setContext(self),this.setAnimationLoop=function(E){mn=E,et.setAnimationLoop(E),E===null?ut.stop():ut.start()},et.addEventListener("sessionstart",Ps),et.addEventListener("sessionend",Ls),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(H),H=et.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,H,U),p=ce.get(E,T.length),p.init(H),T.push(p),se.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),V.setFromProjectionMatrix(se),Xt=this.localClippingEnabled,vt=yt.init(this.clippingPlanes,Xt),g=wt.get(E,A.length),g.init(),A.push(g),et.enabled===!0&&et.isPresenting===!0){const gt=_.xr.getDepthSensingMesh();gt!==null&&Qi(gt,H,-1/0,_.sortObjects)}Qi(E,H,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(Rt,Ht),N=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,N&&ee.addToRenderList(g,E),this.info.render.frame++,vt===!0&&yt.beginShadows();const Y=p.state.shadowsArray;Nt.render(Y,E,H),vt===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=g.opaque,G=g.transmissive;if(p.setupLights(),H.isArrayCamera){const gt=H.cameras;if(G.length>0)for(let xt=0,Ct=gt.length;xt<Ct;xt++){const Gt=gt[xt];gn($,G,E,Gt)}N&&ee.render(E);for(let xt=0,Ct=gt.length;xt<Ct;xt++){const Gt=gt[xt];di(g,E,Gt,Gt.viewport)}}else G.length>0&&gn($,G,E,H),N&&ee.render(E),di(g,E,H);U!==null&&D===0&&(P.updateMultisampleRenderTarget(U),P.updateRenderTargetMipmap(U)),E.isScene===!0&&E.onAfterRender(_,E,H),ye.resetDefaultState(),w=-1,b=null,T.pop(),T.length>0?(p=T[T.length-1],vt===!0&&yt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,A.pop(),A.length>0?g=A[A.length-1]:g=null};function Qi(E,H,Y,$){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)Y=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||V.intersectsSprite(E)){$&&d.setFromMatrixPosition(E.matrixWorld).applyMatrix4(se);const xt=it.update(E),Ct=E.material;Ct.visible&&g.push(E,xt,Ct,Y,d.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||V.intersectsObject(E))){const xt=it.update(E),Ct=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),d.copy(E.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),d.copy(xt.boundingSphere.center)),d.applyMatrix4(E.matrixWorld).applyMatrix4(se)),Array.isArray(Ct)){const Gt=xt.groups;for(let Kt=0,re=Gt.length;Kt<re;Kt++){const Jt=Gt[Kt],xe=Ct[Jt.materialIndex];xe&&xe.visible&&g.push(E,xt,xe,Y,d.z,Jt)}}else Ct.visible&&g.push(E,xt,Ct,Y,d.z,null)}}const gt=E.children;for(let xt=0,Ct=gt.length;xt<Ct;xt++)Qi(gt[xt],H,Y,$)}function di(E,H,Y,$){const G=E.opaque,gt=E.transmissive,xt=E.transparent;p.setupLightsView(Y),vt===!0&&yt.setGlobalState(_.clippingPlanes,Y),$&&Tt.viewport(F.copy($)),G.length>0&&Cn(G,H,Y),gt.length>0&&Cn(gt,H,Y),xt.length>0&&Cn(xt,H,Y),Tt.buffers.depth.setTest(!0),Tt.buffers.depth.setMask(!0),Tt.buffers.color.setMask(!0),Tt.setPolygonOffset(!1)}function gn(E,H,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new As(1,1,{generateMipmaps:!0,type:_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float")?io:Li,minFilter:ys,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:De.workingColorSpace}));const gt=p.state.transmissionRenderTarget[$.id],xt=$.viewport||F;gt.setSize(xt.z*_.transmissionResolutionScale,xt.w*_.transmissionResolutionScale);const Ct=_.getRenderTarget();_.setRenderTarget(gt),_.getClearColor(rt),at=_.getClearAlpha(),at<1&&_.setClearColor(16777215,.5),_.clear(),N&&ee.render(Y);const Gt=_.toneMapping;_.toneMapping=$i;const Kt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),vt===!0&&yt.setGlobalState(_.clippingPlanes,$),Cn(E,Y,$),P.updateMultisampleRenderTarget(gt),P.updateRenderTargetMipmap(gt),_t.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Jt=0,xe=H.length;Jt<xe;Jt++){const Re=H[Jt],Ze=Re.object,Ye=Re.geometry,Ee=Re.material,Qt=Re.group;if(Ee.side===Rn&&Ze.layers.test($.layers)){const Qe=Ee.side;Ee.side=Dn,Ee.needsUpdate=!0,ts(Ze,Y,$,Ye,Ee,Qt),Ee.side=Qe,Ee.needsUpdate=!0,re=!0}}re===!0&&(P.updateMultisampleRenderTarget(gt),P.updateRenderTargetMipmap(gt))}_.setRenderTarget(Ct),_.setClearColor(rt,at),Kt!==void 0&&($.viewport=Kt),_.toneMapping=Gt}function Cn(E,H,Y){const $=H.isScene===!0?H.overrideMaterial:null;for(let G=0,gt=E.length;G<gt;G++){const xt=E[G],Ct=xt.object,Gt=xt.geometry,Kt=xt.group;let re=xt.material;re.allowOverride===!0&&$!==null&&(re=$),Ct.layers.test(Y.layers)&&ts(Ct,H,Y,Gt,re,Kt)}}function ts(E,H,Y,$,G,gt){E.onBeforeRender(_,H,Y,$,G,gt),E.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(_,H,Y,$,E,gt),G.transparent===!0&&G.side===Rn&&G.forceSinglePass===!1?(G.side=Dn,G.needsUpdate=!0,_.renderBufferDirect(Y,H,$,G,E,gt),G.side=Ki,G.needsUpdate=!0,_.renderBufferDirect(Y,H,$,G,E,gt),G.side=Rn):_.renderBufferDirect(Y,H,$,G,E,gt),E.onAfterRender(_,H,Y,$,G,gt)}function fi(E,H,Y){H.isScene!==!0&&(H=z);const $=Wt.get(E),G=p.state.lights,gt=p.state.shadowsArray,xt=G.state.version,Ct=qt.getParameters(E,G.state,gt,H,Y),Gt=qt.getProgramCacheKey(Ct);let Kt=$.programs;$.environment=E.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(E.isMeshStandardMaterial?X:S).get(E.envMap||$.environment),$.envMapRotation=$.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,Kt===void 0&&(E.addEventListener("dispose",he),Kt=new Map,$.programs=Kt);let re=Kt.get(Gt);if(re!==void 0){if($.currentProgram===re&&$.lightsStateVersion===xt)return ns(E,Ct),re}else Ct.uniforms=qt.getUniforms(E),E.onBeforeCompile(Ct,_),re=qt.acquireProgram(Ct,Gt),Kt.set(Gt,re),$.uniforms=Ct.uniforms;const Jt=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Jt.clippingPlanes=yt.uniform),ns(E,Ct),$.needsLights=_n(E),$.lightsStateVersion=xt,$.needsLights&&(Jt.ambientLightColor.value=G.state.ambient,Jt.lightProbe.value=G.state.probe,Jt.directionalLights.value=G.state.directional,Jt.directionalLightShadows.value=G.state.directionalShadow,Jt.spotLights.value=G.state.spot,Jt.spotLightShadows.value=G.state.spotShadow,Jt.rectAreaLights.value=G.state.rectArea,Jt.ltc_1.value=G.state.rectAreaLTC1,Jt.ltc_2.value=G.state.rectAreaLTC2,Jt.pointLights.value=G.state.point,Jt.pointLightShadows.value=G.state.pointShadow,Jt.hemisphereLights.value=G.state.hemi,Jt.directionalShadowMap.value=G.state.directionalShadowMap,Jt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Jt.spotShadowMap.value=G.state.spotShadowMap,Jt.spotLightMatrix.value=G.state.spotLightMatrix,Jt.spotLightMap.value=G.state.spotLightMap,Jt.pointShadowMap.value=G.state.pointShadowMap,Jt.pointShadowMatrix.value=G.state.pointShadowMatrix),$.currentProgram=re,$.uniformsList=null,re}function es(E){if(E.uniformsList===null){const H=E.currentProgram.getUniforms();E.uniformsList=ra.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function ns(E,H){const Y=Wt.get(E);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function is(E,H,Y,$,G){H.isScene!==!0&&(H=z),P.resetTextureUnits();const gt=H.fog,xt=$.isMeshStandardMaterial?H.environment:null,Ct=U===null?_.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:gr,Gt=($.isMeshStandardMaterial?X:S).get($.envMap||xt),Kt=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,re=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Jt=!!Y.morphAttributes.position,xe=!!Y.morphAttributes.normal,Re=!!Y.morphAttributes.color;let Ze=$i;$.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Ze=_.toneMapping);const Ye=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ee=Ye!==void 0?Ye.length:0,Qt=Wt.get($),Qe=p.state.lights;if(vt===!0&&(Xt===!0||E!==b)){const Je=E===b&&$.id===w;yt.setState($,E,Je)}let Te=!1;$.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==Qe.state.version||Qt.outputColorSpace!==Ct||G.isBatchedMesh&&Qt.batching===!1||!G.isBatchedMesh&&Qt.batching===!0||G.isBatchedMesh&&Qt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Qt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Qt.instancing===!1||!G.isInstancedMesh&&Qt.instancing===!0||G.isSkinnedMesh&&Qt.skinning===!1||!G.isSkinnedMesh&&Qt.skinning===!0||G.isInstancedMesh&&Qt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Qt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Qt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Qt.instancingMorph===!1&&G.morphTexture!==null||Qt.envMap!==Gt||$.fog===!0&&Qt.fog!==gt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==yt.numPlanes||Qt.numIntersection!==yt.numIntersection)||Qt.vertexAlphas!==Kt||Qt.vertexTangents!==re||Qt.morphTargets!==Jt||Qt.morphNormals!==xe||Qt.morphColors!==Re||Qt.toneMapping!==Ze||Qt.morphTargetsCount!==Ee)&&(Te=!0):(Te=!0,Qt.__version=$.version);let Nn=Qt.currentProgram;Te===!0&&(Nn=fi($,H,G));let ri=!1,vn=!1,mi=!1;const He=Nn.getUniforms(),Pn=Qt.uniforms;if(Tt.useProgram(Nn.program)&&(ri=!0,vn=!0,mi=!0),$.id!==w&&(w=$.id,vn=!0),ri||b!==E){Tt.buffers.depth.getReversed()?(Dt.copy(E.projectionMatrix),jp(Dt),Qp(Dt),He.setValue(R,"projectionMatrix",Dt)):He.setValue(R,"projectionMatrix",E.projectionMatrix),He.setValue(R,"viewMatrix",E.matrixWorldInverse);const hn=He.map.cameraPosition;hn!==void 0&&hn.setValue(R,nt.setFromMatrixPosition(E.matrixWorld)),$t.logarithmicDepthBuffer&&He.setValue(R,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&He.setValue(R,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,vn=!0,mi=!0)}if(G.isSkinnedMesh){He.setOptional(R,G,"bindMatrix"),He.setOptional(R,G,"bindMatrixInverse");const Je=G.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),He.setValue(R,"boneTexture",Je.boneTexture,P))}G.isBatchedMesh&&(He.setOptional(R,G,"batchingTexture"),He.setValue(R,"batchingTexture",G._matricesTexture,P),He.setOptional(R,G,"batchingIdTexture"),He.setValue(R,"batchingIdTexture",G._indirectTexture,P),He.setOptional(R,G,"batchingColorTexture"),G._colorsTexture!==null&&He.setValue(R,"batchingColorTexture",G._colorsTexture,P));const Ln=Y.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&ne.update(G,Y,Nn),(vn||Qt.receiveShadow!==G.receiveShadow)&&(Qt.receiveShadow=G.receiveShadow,He.setValue(R,"receiveShadow",G.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Pn.envMap.value=Gt,Pn.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(Pn.envMapIntensity.value=H.environmentIntensity),vn&&(He.setValue(R,"toneMappingExposure",_.toneMappingExposure),Qt.needsLights&&pi(Pn,mi),gt&&$.fog===!0&&bt.refreshFogUniforms(Pn,gt),bt.refreshMaterialUniforms(Pn,$,tt,dt,p.state.transmissionRenderTarget[E.id]),ra.upload(R,es(Qt),Pn,P)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(ra.upload(R,es(Qt),Pn,P),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&He.setValue(R,"center",G.center),He.setValue(R,"modelViewMatrix",G.modelViewMatrix),He.setValue(R,"normalMatrix",G.normalMatrix),He.setValue(R,"modelMatrix",G.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Je=$.uniformsGroups;for(let hn=0,Ds=Je.length;hn<Ds;hn++){const gi=Je[hn];k.update(gi,Nn),k.bind(gi,Nn)}}return Nn}function pi(E,H){E.ambientLightColor.needsUpdate=H,E.lightProbe.needsUpdate=H,E.directionalLights.needsUpdate=H,E.directionalLightShadows.needsUpdate=H,E.pointLights.needsUpdate=H,E.pointLightShadows.needsUpdate=H,E.spotLights.needsUpdate=H,E.spotLightShadows.needsUpdate=H,E.rectAreaLights.needsUpdate=H,E.hemisphereLights.needsUpdate=H}function _n(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(E,H,Y){const $=Wt.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Wt.get(E.texture).__webglTexture=H,Wt.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){const Y=Wt.get(E);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0};const ss=R.createFramebuffer();this.setRenderTarget=function(E,H=0,Y=0){U=E,L=H,D=Y;let $=!0,G=null,gt=!1,xt=!1;if(E){const Gt=Wt.get(E);if(Gt.__useDefaultFramebuffer!==void 0)Tt.bindFramebuffer(R.FRAMEBUFFER,null),$=!1;else if(Gt.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(Gt.__hasExternalTextures)P.rebindTextures(E,Wt.get(E.texture).__webglTexture,Wt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Jt=E.depthTexture;if(Gt.__boundDepthTexture!==Jt){if(Jt!==null&&Wt.has(Jt)&&(E.width!==Jt.image.width||E.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}const Kt=E.texture;(Kt.isData3DTexture||Kt.isDataArrayTexture||Kt.isCompressedArrayTexture)&&(xt=!0);const re=Wt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(re[H])?G=re[H][Y]:G=re[H],gt=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?G=Wt.get(E).__webglMultisampledFramebuffer:Array.isArray(re)?G=re[Y]:G=re,F.copy(E.viewport),K.copy(E.scissor),Z=E.scissorTest}else F.copy(Zt).multiplyScalar(tt).floor(),K.copy(Mt).multiplyScalar(tt).floor(),Z=jt;if(Y!==0&&(G=ss),Tt.bindFramebuffer(R.FRAMEBUFFER,G)&&$&&Tt.drawBuffers(E,G),Tt.viewport(F),Tt.scissor(K),Tt.setScissorTest(Z),gt){const Gt=Wt.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+H,Gt.__webglTexture,Y)}else if(xt){const Gt=Wt.get(E.texture),Kt=H;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Gt.__webglTexture,Y,Kt)}else if(E!==null&&Y!==0){const Gt=Wt.get(E.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Gt.__webglTexture,Y)}w=-1},this.readRenderTargetPixels=function(E,H,Y,$,G,gt,xt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xt!==void 0&&(Ct=Ct[xt]),Ct){Tt.bindFramebuffer(R.FRAMEBUFFER,Ct);try{const Gt=E.texture,Kt=Gt.format,re=Gt.type;if(!$t.textureFormatReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$t.textureTypeReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=E.width-$&&Y>=0&&Y<=E.height-G&&R.readPixels(H,Y,$,G,ae.convert(Kt),ae.convert(re),gt)}finally{const Gt=U!==null?Wt.get(U).__webglFramebuffer:null;Tt.bindFramebuffer(R.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(E,H,Y,$,G,gt,xt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xt!==void 0&&(Ct=Ct[xt]),Ct)if(H>=0&&H<=E.width-$&&Y>=0&&Y<=E.height-G){Tt.bindFramebuffer(R.FRAMEBUFFER,Ct);const Gt=E.texture,Kt=Gt.format,re=Gt.type;if(!$t.textureFormatReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$t.textureTypeReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Jt=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,Jt),R.bufferData(R.PIXEL_PACK_BUFFER,gt.byteLength,R.STREAM_READ),R.readPixels(H,Y,$,G,ae.convert(Kt),ae.convert(re),0);const xe=U!==null?Wt.get(U).__webglFramebuffer:null;Tt.bindFramebuffer(R.FRAMEBUFFER,xe);const Re=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Jp(R,Re,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,Jt),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,gt),R.deleteBuffer(Jt),R.deleteSync(Re),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,H=null,Y=0){const $=Math.pow(2,-Y),G=Math.floor(E.image.width*$),gt=Math.floor(E.image.height*$),xt=H!==null?H.x:0,Ct=H!==null?H.y:0;P.setTexture2D(E,0),R.copyTexSubImage2D(R.TEXTURE_2D,Y,0,0,xt,Ct,G,gt),Tt.unbindTexture()};const rs=R.createFramebuffer(),ao=R.createFramebuffer();this.copyTextureToTexture=function(E,H,Y=null,$=null,G=0,gt=null){gt===null&&(G!==0?(sa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=G,G=0):gt=0);let xt,Ct,Gt,Kt,re,Jt,xe,Re,Ze;const Ye=E.isCompressedTexture?E.mipmaps[gt]:E.image;if(Y!==null)xt=Y.max.x-Y.min.x,Ct=Y.max.y-Y.min.y,Gt=Y.isBox3?Y.max.z-Y.min.z:1,Kt=Y.min.x,re=Y.min.y,Jt=Y.isBox3?Y.min.z:0;else{const Ln=Math.pow(2,-G);xt=Math.floor(Ye.width*Ln),Ct=Math.floor(Ye.height*Ln),E.isDataArrayTexture?Gt=Ye.depth:E.isData3DTexture?Gt=Math.floor(Ye.depth*Ln):Gt=1,Kt=0,re=0,Jt=0}$!==null?(xe=$.x,Re=$.y,Ze=$.z):(xe=0,Re=0,Ze=0);const Ee=ae.convert(H.format),Qt=ae.convert(H.type);let Qe;H.isData3DTexture?(P.setTexture3D(H,0),Qe=R.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(P.setTexture2DArray(H,0),Qe=R.TEXTURE_2D_ARRAY):(P.setTexture2D(H,0),Qe=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,H.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,H.unpackAlignment);const Te=R.getParameter(R.UNPACK_ROW_LENGTH),Nn=R.getParameter(R.UNPACK_IMAGE_HEIGHT),ri=R.getParameter(R.UNPACK_SKIP_PIXELS),vn=R.getParameter(R.UNPACK_SKIP_ROWS),mi=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Ye.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Ye.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Kt),R.pixelStorei(R.UNPACK_SKIP_ROWS,re),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Jt);const He=E.isDataArrayTexture||E.isData3DTexture,Pn=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){const Ln=Wt.get(E),Je=Wt.get(H),hn=Wt.get(Ln.__renderTarget),Ds=Wt.get(Je.__renderTarget);Tt.bindFramebuffer(R.READ_FRAMEBUFFER,hn.__webglFramebuffer),Tt.bindFramebuffer(R.DRAW_FRAMEBUFFER,Ds.__webglFramebuffer);for(let gi=0;gi<Gt;gi++)He&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Wt.get(E).__webglTexture,G,Jt+gi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Wt.get(H).__webglTexture,gt,Ze+gi)),R.blitFramebuffer(Kt,re,xt,Ct,xe,Re,xt,Ct,R.DEPTH_BUFFER_BIT,R.NEAREST);Tt.bindFramebuffer(R.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||Wt.has(E)){const Ln=Wt.get(E),Je=Wt.get(H);Tt.bindFramebuffer(R.READ_FRAMEBUFFER,rs),Tt.bindFramebuffer(R.DRAW_FRAMEBUFFER,ao);for(let hn=0;hn<Gt;hn++)He?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ln.__webglTexture,G,Jt+hn):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ln.__webglTexture,G),Pn?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Je.__webglTexture,gt,Ze+hn):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Je.__webglTexture,gt),G!==0?R.blitFramebuffer(Kt,re,xt,Ct,xe,Re,xt,Ct,R.COLOR_BUFFER_BIT,R.NEAREST):Pn?R.copyTexSubImage3D(Qe,gt,xe,Re,Ze+hn,Kt,re,xt,Ct):R.copyTexSubImage2D(Qe,gt,xe,Re,Kt,re,xt,Ct);Tt.bindFramebuffer(R.READ_FRAMEBUFFER,null),Tt.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else Pn?E.isDataTexture||E.isData3DTexture?R.texSubImage3D(Qe,gt,xe,Re,Ze,xt,Ct,Gt,Ee,Qt,Ye.data):H.isCompressedArrayTexture?R.compressedTexSubImage3D(Qe,gt,xe,Re,Ze,xt,Ct,Gt,Ee,Ye.data):R.texSubImage3D(Qe,gt,xe,Re,Ze,xt,Ct,Gt,Ee,Qt,Ye):E.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,gt,xe,Re,xt,Ct,Ee,Qt,Ye.data):E.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,gt,xe,Re,Ye.width,Ye.height,Ee,Ye.data):R.texSubImage2D(R.TEXTURE_2D,gt,xe,Re,xt,Ct,Ee,Qt,Ye);R.pixelStorei(R.UNPACK_ROW_LENGTH,Te),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Nn),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ri),R.pixelStorei(R.UNPACK_SKIP_ROWS,vn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,mi),gt===0&&H.generateMipmaps&&R.generateMipmap(Qe),Tt.unbindTexture()},this.copyTextureToTexture3D=function(E,H,Y=null,$=null,G=0){return sa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,H,Y,$,G)},this.initRenderTarget=function(E){Wt.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),Tt.unbindTexture()},this.resetState=function(){L=0,D=0,U=null,Tt.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}}function Gu(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function me(i,t){const e=document.createElement("canvas");e.width=i,e.height=t;const n=e.getContext("2d");return[e,n]}function Se(i,t,e,n,s=.08){for(let r=0;r<16;r++){const o=n()*t,a=n()*e,l=24+n()*(Math.min(t,e)*.28),c=i.createRadialGradient(o,a,2,o,a,l),u=n()>.45;c.addColorStop(0,u?`rgba(255, 244, 224, ${s*.85})`:`rgba(46, 32, 20, ${s*.7})`),c.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=c,i.fillRect(0,0,t,e)}for(let r=0;r<Math.floor(t*e/140);r++){const o=n()*t,a=n()*e,l=1+n()*1.8;i.fillStyle=n()>.5?`rgba(255,250,240,${s*.5})`:`rgba(42,28,16,${s*.48})`,i.fillRect(o,a,l,l)}}function be(i,t=1,e=1,n=!1){const s=new ir(i);return s.colorSpace=We,s.wrapS=n?ti:ws,s.wrapT=n?ti:ws,s.repeat.set(t,e),s.anisotropy=4,s.needsUpdate=!0,s}function vl(i,t,e,n,s,r){const o=Math.floor(e*.68);i.fillStyle=n,i.fillRect(0,o,t,e-o);const a=16;for(let l=0;l<t;l+=a)i.fillStyle=s,i.fillRect(l,o,2,e-o),i.fillStyle="rgba(255, 250, 240, 0.25)",i.fillRect(l+2,o,2,e-o);i.fillStyle=r,i.fillRect(0,o-8,t,10),i.fillStyle="rgba(54, 34, 18, 0.42)",i.fillRect(0,o+2,t,3),i.fillRect(0,o-9,t,2),i.fillStyle="#6B4C30",i.fillRect(0,e-22,t,22),i.fillStyle="rgba(42, 26, 14, 0.48)",i.fillRect(0,e-23,t,2)}function s1(){const i=Gu(4219),t=(()=>{const[nt,d]=me(256,256);d.fillStyle="#8E3B2E",d.fillRect(0,0,256,256);const z=8,N=256/z;for(let J=0;J<z;J++){const R=(i()-.5)*18;d.fillStyle=`rgb(${142+R}, ${59+R*.45}, ${46+R*.35})`,d.fillRect(J*N,0,N-1,256),d.strokeStyle="rgba(54, 18, 12, 0.24)",d.lineWidth=1.1;for(let St=0;St<6;St++){const _t=J*N+3+i()*(N-6);d.beginPath(),d.moveTo(_t,0),d.bezierCurveTo(_t+(i()-.5)*4,85,_t+(i()-.5)*4,170,_t,256),d.stroke()}d.fillStyle="rgba(42, 16, 12, 0.55)",d.fillRect(J*N+N-2,0,2,256)}return Se(d,256,256,i,.08),be(nt,2,1)})(),e=(()=>{const[nt,d]=me(256,256);d.fillStyle="#C9BCA6",d.fillRect(0,0,256,256);for(let z=0;z<28;z++){const N=i()*256,J=i()*256,R=16+i()*48,St=d.createRadialGradient(N,J,2,N,J,R);St.addColorStop(0,i()>.4?"rgba(112, 96, 76, 0.24)":"rgba(222, 210, 188, 0.26)"),St.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=St,d.fillRect(0,0,256,256)}d.strokeStyle="rgba(84, 68, 52, 0.36)",d.lineWidth=1.1;for(let z=0;z<6;z++){let N=i()*256,J=i()*200;d.beginPath(),d.moveTo(N,J);for(let R=0;R<5;R++)N+=(i()-.5)*22,J+=8+i()*16,d.lineTo(N,J);d.stroke()}return d.fillStyle="#735C44",d.fillRect(0,236,256,20),Se(d,256,256,i,.11),be(nt,2,1)})(),n=(()=>{const[nt,d]=me(256,256),z=d.createLinearGradient(0,0,0,256);return z.addColorStop(0,"#F0E4CE"),z.addColorStop(1,"#E2D2B4"),d.fillStyle=z,d.fillRect(0,0,256,256),d.fillStyle="#7D5C3C",d.fillRect(0,230,256,26),d.fillStyle="rgba(46, 30, 16, 0.4)",d.fillRect(0,229,256,2),Se(d,256,256,i,.08),be(nt,2,1)})(),s=(()=>{const[nt,d]=me(512,512);d.fillStyle="#8F7B64",d.fillRect(0,0,512,512);const z=10,N=512/z;for(let J=0;J<z;J++){const R=J*N,St=(i()-.5)*18;d.fillStyle=`rgb(${142+St}, ${122+St*.8}, ${98+St*.6})`,d.fillRect(0,R,512,N-1),d.fillStyle="rgba(54, 42, 30, 0.5)",d.fillRect(0,R+N-2,512,2)}for(let J=0;J<36;J++){const R=i()*512,St=i()*512,_t=18+i()*52,$t=d.createRadialGradient(R,St,2,R,St,_t);$t.addColorStop(0,"rgba(196, 186, 168, 0.24)"),$t.addColorStop(1,"rgba(0,0,0,0)"),d.fillStyle=$t,d.fillRect(0,0,512,512)}return Se(d,512,512,i,.1),be(nt,2,2)})(),r=(()=>{const[nt,d]=me(256,128);d.fillStyle="#7C8E6E",d.fillRect(0,0,256,128);for(let z=0;z<3;z++){const N=10+z*82;d.fillStyle="#6B7D5E",d.fillRect(N,14,72,98),d.strokeStyle="#DFC89E",d.lineWidth=3,d.strokeRect(N+4,18,64,90),d.fillStyle="#D4A14E",d.beginPath(),d.moveTo(N+36,52),d.lineTo(N+44,63),d.lineTo(N+36,74),d.lineTo(N+28,63),d.closePath(),d.fill(),d.fillStyle="#523620",d.beginPath(),d.arc(N+60,62,4,0,Math.PI*2),d.fill()}return Se(d,256,128,i,.08),be(nt,1,1,!0)})(),o=(()=>{const[nt,d]=me(256,128);d.fillStyle="#5B3E26",d.fillRect(0,0,256,128);const z=["#A44638","#4E6B7B","#C99B4E","#6B8254","#8B5A42","#D4B67A","#5E4B6B"];for(let N=0;N<2;N++){const J=N===0?58:118;d.fillStyle="#7A5434",d.fillRect(6,J,244,8);let R=12;for(;R<236;){const St=10+Math.floor(i()*11),_t=32+Math.floor(i()*16);d.fillStyle=z[Math.floor(i()*z.length)],d.fillRect(R,J-_t,St-1,_t),d.strokeStyle="rgba(34, 22, 12, 0.5)",d.strokeRect(R,J-_t,St-1,_t),R+=St+1}}return Se(d,256,128,i,.07),be(nt,1,1,!0)})(),a=(()=>{const[nt,d]=me(256,256);d.fillStyle="#F0E5CE",d.fillRect(0,0,256,256);const z=32;for(let N=0;N<256;N+=z){d.fillStyle="rgba(132, 149, 108, 0.26)",d.fillRect(N+4,0,12,176),d.fillStyle="rgba(196, 152, 86, 0.24)",d.fillRect(N+19,0,4,176);for(let J=18;J<168;J+=36)d.strokeStyle="rgba(92, 110, 68, 0.58)",d.lineWidth=1.4,d.beginPath(),d.moveTo(N+26,J+12),d.quadraticCurveTo(N+29,J,N+26,J-10),d.stroke(),d.fillStyle="rgba(104, 124, 74, 0.62)",d.beginPath(),d.ellipse(N+23,J+2,3.2,1.8,-.5,0,Math.PI*2),d.ellipse(N+29,J-3,3.2,1.8,.5,0,Math.PI*2),d.fill(),d.fillStyle="rgba(162, 68, 52, 0.72)",d.beginPath(),d.arc(N+26,J-10,2.2,0,Math.PI*2),d.fill()}return vl(d,256,256,"#D5D4BC","rgba(84, 88, 66, 0.34)","#B6A888"),Se(d,256,256,i,.07),be(nt,2,1)})(),l=(()=>{const[nt,d]=me(256,256);d.fillStyle="#EFE4CF",d.fillRect(0,0,256,256),d.strokeStyle="rgba(108, 132, 148, 0.22)",d.lineWidth=1.4;for(let J=-256;J<512;J+=42)d.beginPath(),d.moveTo(J,0),d.lineTo(J+176,176),d.moveTo(J+176,0),d.lineTo(J,176),d.stroke();const z=6,N=4;for(let J=0;J<N;J++)for(let R=0;R<z;R++){const St=(R+J%2*.5)*(256/z),_t=20+J*40;d.fillStyle="rgba(112, 130, 84, 0.65)",d.beginPath(),d.ellipse(St-6,_t+4,5,2.5,-.5,0,Math.PI*2),d.ellipse(St+6,_t+4,5,2.5,.5,0,Math.PI*2),d.fill();const $t=(J+R)%2===0?"rgba(98, 126, 148, 0.78)":"rgba(176, 98, 82, 0.72)";d.fillStyle=$t;for(let Tt=0;Tt<5;Tt++){const Vt=Tt/5*Math.PI*2;d.beginPath(),d.arc(St+Math.cos(Vt)*4.2,_t+Math.sin(Vt)*4.2,2.8,0,Math.PI*2),d.fill()}d.fillStyle="#D8A852",d.beginPath(),d.arc(St,_t,2.4,0,Math.PI*2),d.fill()}return vl(d,256,256,"#DECBA9","rgba(102, 78, 48, 0.34)","#A8865A"),Se(d,256,256,i,.07),be(nt,2,1)})(),c=(()=>{const[nt,d]=me(256,256);d.fillStyle="#B89266",d.fillRect(0,0,256,256);const z=8,N=256/z;for(let J=0;J<z;J++){const R=(i()-.5)*22;d.fillStyle=`rgb(${182+R}, ${144+R*.8}, ${100+R*.6})`,d.fillRect(J*N,0,N-1,256),d.strokeStyle="rgba(72, 46, 22, 0.25)",d.lineWidth=1.1;for(let St=0;St<6;St++){const _t=J*N+4+i()*(N-8);d.beginPath(),d.moveTo(_t,0),d.quadraticCurveTo(_t+(i()-.5)*5,128,_t,256),d.stroke()}i()>.5&&(d.fillStyle="rgba(74, 46, 22, 0.38)",d.beginPath(),d.ellipse(J*N+N*.5,40+i()*170,3.5,6,0,0,Math.PI*2),d.fill()),d.fillStyle="rgba(54, 34, 16, 0.52)",d.fillRect(J*N+N-2,0,2,256)}return d.fillStyle="#624328",d.fillRect(0,232,256,24),Se(d,256,256,i,.08),be(nt,2,1)})(),u=(()=>{const[nt,d]=me(256,256);d.fillStyle="#ECDDC2",d.fillRect(0,0,256,256);for(let z=16;z<170;z+=32)for(let N=16;N<256;N+=32)d.strokeStyle="rgba(154, 114, 62, 0.38)",d.lineWidth=1.4,d.beginPath(),d.moveTo(N,z-10),d.lineTo(N+10,z),d.lineTo(N,z+10),d.lineTo(N-10,z),d.closePath(),d.stroke(),d.fillStyle="rgba(148, 72, 54, 0.45)",d.beginPath(),d.arc(N,z,2.5,0,Math.PI*2),d.fill();return vl(d,256,256,"#D9C5A2","rgba(92, 68, 42, 0.34)","#9A784E"),Se(d,256,256,i,.07),be(nt,2,1)})(),h=(()=>{const[nt,d]=me(512,512);d.fillStyle="#B48A5E",d.fillRect(0,0,512,512);const z=10,N=512/z;for(let J=0;J<z;J++){const R=J*N,St=(i()-.5)*20;d.fillStyle=`rgb(${178+St}, ${136+St*.8}, ${92+St*.6})`,d.fillRect(0,R,512,N-1);const _t=60+i()*390;d.fillStyle="rgba(62, 38, 18, 0.48)",d.fillRect(_t,R,2,N),d.strokeStyle="rgba(84, 54, 28, 0.2)",d.lineWidth=1.2;for(let $t=0;$t<5;$t++){const Tt=R+6+i()*(N-12);d.beginPath(),d.moveTo(0,Tt),d.quadraticCurveTo(256,Tt+(i()-.5)*6,512,Tt),d.stroke()}i()>.55&&(d.fillStyle="rgba(82, 50, 24, 0.36)",d.beginPath(),d.ellipse(40+i()*430,R+N*.5,6,3,0,0,Math.PI*2),d.fill()),d.fillStyle="rgba(58, 36, 18, 0.5)",d.fillRect(0,R+N-2,512,2)}return Se(d,512,512,i,.08),be(nt,3,2)})();function f(nt){return(nt+34)/68*1024}function m(nt){return(nt+29)/58*1024}function v(nt){const[d,z]=me(1024,1024),N=Gu(nt?9921:7713);z.fillStyle=nt?"#E4ECF0":"#6E804B",z.fillRect(0,0,1024,1024);for(let R=0;R<120;R++){const St=N()*1024,_t=N()*1024,$t=45+N()*135,Tt=z.createRadialGradient(St,_t,4,St,_t,$t);if(nt){const Vt=["rgba(202, 216, 228, 0.24)","rgba(252, 253, 255, 0.36)","rgba(182, 198, 212, 0.18)"];Tt.addColorStop(0,Vt[Math.floor(N()*Vt.length)])}else{const Vt=["rgba(134, 150, 82, 0.26)","rgba(84, 102, 54, 0.28)","rgba(166, 150, 88, 0.22)","rgba(104, 124, 68, 0.22)"];Tt.addColorStop(0,Vt[Math.floor(N()*Vt.length)])}Tt.addColorStop(1,"rgba(0,0,0,0)"),z.fillStyle=Tt,z.fillRect(0,0,1024,1024)}function J(R,St,_t,$t,Tt=.92){z.save(),z.translate(f(R),m(St)),z.scale(1,$t/_t*(68/58));const Vt=_t/68*1024,Wt=z.createRadialGradient(0,0,Vt*.38,0,0,Vt);nt?(Wt.addColorStop(0,`rgba(206, 212, 214, ${Tt})`),Wt.addColorStop(.72,`rgba(216, 222, 226, ${Tt*.72})`),Wt.addColorStop(1,"rgba(216, 222, 226, 0)")):(Wt.addColorStop(0,`rgba(192, 170, 138, ${Tt})`),Wt.addColorStop(.7,`rgba(182, 160, 128, ${Tt*.74})`),Wt.addColorStop(1,"rgba(182, 160, 128, 0)")),z.fillStyle=Wt,z.beginPath(),z.arc(0,0,Vt,0,Math.PI*2),z.fill(),z.restore()}J(.4,5.1,8.8,3.6,.95),J(.3,9.8,3.2,4.4,.85),J(-8.6,1,3.2,6.2,.92),J(-6.2,4.8,3.8,2.8,.85);for(let R=0;R<650;R++){const St=-10.5+N()*20.5,_t=-2.5+N()*12;if(!(_t>2.4&&_t<8.4&&St>-8.5&&St<8.2||St>-10.8&&St<-6.4&&_t>-3.5&&_t<6.5))continue;const Tt=f(St),Vt=m(_t),Wt=1+N()*2.2;z.fillStyle=nt?N()>.5?"rgba(156, 164, 170, 0.42)":"rgba(245, 250, 254, 0.55)":N()>.5?"rgba(136, 114, 86, 0.45)":"rgba(222, 206, 178, 0.48)",z.beginPath(),z.ellipse(Tt,Vt,Wt,Wt*.72,N()*Math.PI,0,Math.PI*2),z.fill()}for(let R=0;R<720;R++){const St=N()*1024,_t=N()*1024;if(nt)z.strokeStyle="rgba(148, 146, 138, 0.28)",z.lineWidth=1,z.beginPath(),z.moveTo(St,_t),z.lineTo(St+(N()-.5)*4,_t-3-N()*4),z.stroke();else if(z.strokeStyle=N()>.45?"rgba(66, 82, 40, 0.42)":"rgba(148, 164, 90, 0.42)",z.lineWidth=1.3,z.beginPath(),z.moveTo(St,_t),z.lineTo(St+(N()-.5)*5,_t-4-N()*6),z.stroke(),N()>.9){const $t=["#F6E6A2","#FAF6EC","#9AB4D2","#E29E84"][Math.floor(N()*4)];z.fillStyle=$t,z.beginPath(),z.arc(St,_t-5,1.8,0,Math.PI*2),z.fill()}}return Se(z,1024,1024,N,nt?.05:.07),be(d,1,1,!0)}const x=v(!1),g=v(!0),p=(()=>{const[nt,d]=me(256,128);d.fillStyle="#534F47",d.fillRect(0,0,256,128);for(let z=0;z<3;z++){let N=z%2*-18;for(;N<256;){const J=28+i()*26,R=36+(i()-.5)*6,St=z*42+3,_t=110+Math.floor((i()-.5)*34);d.fillStyle=`rgb(${_t}, ${_t-4}, ${_t-10})`,d.beginPath(),d.roundRect(N+2,St,J-4,R,6),d.fill(),d.strokeStyle="rgba(38, 34, 28, 0.55)",d.lineWidth=2,d.stroke(),N+=J}}return Se(d,256,128,i,.07),be(nt,4,1)})(),A=(()=>{const[nt,d]=me(256,128),z=["#9A4436","#E5D6BC","#4C5F6B","#C79B58","#E5D6BC","#7A8258","#9A4436"],N=256/16;for(let J=0;J<16;J++)d.fillStyle=z[J%z.length],d.fillRect(J*N,0,N+1,128);for(let J=0;J<128;J+=4)d.fillStyle=J%8===0?"rgba(255,248,236,0.18)":"rgba(42,28,18,0.16)",d.fillRect(0,J,256,2);return Se(d,256,128,i,.07),be(nt,1,1)})(),T=(()=>{const[nt,d]=me(256,256);d.fillStyle="#966A42",d.fillRect(0,0,256,256);for(let z=0;z<42;z++){d.strokeStyle=i()>.5?"rgba(54, 34, 16, 0.28)":"rgba(192, 148, 100, 0.22)",d.lineWidth=1.5;const N=i()*256;d.beginPath(),d.moveTo(0,N),d.quadraticCurveTo(128,N+(i()-.5)*10,256,N),d.stroke()}return Se(d,256,256,i,.08),be(nt,1,1)})(),_=(()=>{const[nt,d]=me(256,256);d.fillStyle="#5F422A",d.fillRect(0,0,256,256);for(let z=0;z<36;z++){d.strokeStyle="rgba(28, 16, 8, 0.32)",d.lineWidth=1.6;const N=i()*256;d.beginPath(),d.moveTo(0,N),d.lineTo(256,N+(i()-.5)*6),d.stroke()}return Se(d,256,256,i,.08),be(nt,1,1)})(),C=(()=>{const[nt,d]=me(256,256),z=8,N=256/z,J=["#A54A3A","#EFE3CE","#C98A54","#E5D3B3"];for(let R=0;R<z;R++)for(let St=0;St<z;St++)d.fillStyle=(St+R)%2===0?J[0]:J[(St+R*2)%2===0?1:3],(St*3+R)%5===0&&(d.fillStyle=J[2]),d.fillRect(St*N,R*N,N,N),d.strokeStyle="rgba(65, 36, 24, 0.28)",d.strokeRect(St*N,R*N,N,N);return Se(d,256,256,i,.07),be(nt,1,1)})(),L=(()=>{const[nt,d]=me(128,128);d.fillStyle="#F5EBDA",d.fillRect(0,0,128,128),d.fillStyle="rgba(168, 66, 52, 0.65)";for(let z=0;z<128;z+=16)d.fillRect(z,0,8,128),d.fillRect(0,z,128,8);return Se(d,128,128,i,.06),be(nt,1,1)})(),D=(()=>{const[nt,d]=me(128,256);d.fillStyle="#EAE4D8",d.fillRect(0,0,128,256);for(let z=0;z<48;z++){const N=i()*256,J=i()*110,R=10+i()*28;d.fillStyle=i()>.35?"rgba(54, 48, 42, 0.72)":"rgba(130, 114, 92, 0.45)",d.fillRect(J,N,R,2+i()*3)}return Se(d,128,256,i,.06),be(nt,1,2)})(),U=(()=>{const[nt,d]=me(256,256);d.fillStyle="#6A7D43",d.fillRect(0,0,256,256);const z=["#7E934E","#B4A54E","#566835","#93A259","#C8AC54"];for(let N=0;N<240;N++)d.fillStyle=z[Math.floor(i()*z.length)],d.beginPath(),d.ellipse(i()*256,i()*256,6+i()*10,4+i()*7,i()*Math.PI,0,Math.PI*2),d.fill();return Se(d,256,256,i,.08),be(nt,1,1)})(),w=(()=>{const[nt,d]=me(256,256);d.fillStyle="#CFD9DD",d.fillRect(0,0,256,256);const z=["#EBF2F6","#B7C6CE","#94A39B","#DCE6EB"];for(let N=0;N<200;N++)d.fillStyle=z[Math.floor(i()*z.length)],d.beginPath(),d.ellipse(i()*256,i()*256,7+i()*10,5+i()*7,i()*Math.PI,0,Math.PI*2),d.fill();return Se(d,256,256,i,.06),be(nt,1,1)})(),b=(()=>{const[nt,d]=me(256,256);d.fillStyle="#364A34",d.fillRect(0,0,256,256);const z=["#2B3D2A","#445C3E","#4F6946","#253524"];for(let N=0;N<240;N++)d.fillStyle=z[Math.floor(i()*z.length)],d.beginPath(),d.ellipse(i()*256,i()*256,5+i()*9,3+i()*5,i()*Math.PI,0,Math.PI*2),d.fill();return Se(d,256,256,i,.07),be(nt,1,1)})(),F=(()=>{const[nt,d]=me(256,256);d.fillStyle="#4B5E52",d.fillRect(0,0,256,256);const z=["#DCE6EC","#EFF5F8","#3B4F42","#BACAD2"];for(let N=0;N<240;N++)d.fillStyle=z[Math.floor(i()*z.length)],d.beginPath(),d.ellipse(i()*256,i()*256,6+i()*10,4+i()*6,i()*Math.PI,0,Math.PI*2),d.fill();return Se(d,256,256,i,.06),be(nt,1,1)})(),K=(()=>{const[nt,d]=me(128,128);return d.fillStyle="#333438",d.fillRect(0,0,128,128),Se(d,128,128,i,.12),be(nt,1,1)})(),Z=(()=>{const[nt,d]=me(256,256);d.fillStyle="#4B3E35",d.fillRect(0,0,256,256);for(let z=0;z<8;z++){const N=z*32;for(let J=0;J<8;J++){const R=J*32+z%2*16-16,St=(i()-.5)*18;d.fillStyle=`rgb(${78+St}, ${64+St*.8}, ${55+St*.7})`,d.fillRect(R,N,30,30),d.strokeStyle="rgba(26, 20, 16, 0.52)",d.strokeRect(R,N,30,30)}}return Se(d,256,256,i,.08),be(nt,2,2)})(),rt=(()=>{const[nt,d]=me(256,256);return d.fillStyle="#E6EEF2",d.fillRect(0,0,256,256),Se(d,256,256,i,.06),be(nt,1,1)})(),at=(()=>{const[nt,d]=me(128,128);return d.fillStyle="#B89468",d.fillRect(0,0,128,128),d.fillStyle="#9C7A52",d.fillRect(0,58,128,12),d.strokeStyle="rgba(66, 46, 24, 0.48)",d.lineWidth=3,d.strokeRect(2,2,124,124),Se(d,128,128,i,.1),be(nt,1,1)})(),st=(()=>{const[nt,d]=me(128,96);return d.fillStyle="#D9E4E8",d.fillRect(0,0,128,54),d.fillStyle="#849A5C",d.fillRect(0,54,128,42),d.fillStyle="#963C2E",d.fillRect(46,42,34,24),d.fillStyle="#4A3C32",d.beginPath(),d.moveTo(40,44),d.lineTo(63,26),d.lineTo(86,44),d.fill(),d.fillStyle="#F2E8D5",d.fillRect(58,50,8,8),Se(d,128,96,i,.08),be(nt,1,1,!0)})(),dt=(()=>{const[nt,d]=me(128,128),z=d.createRadialGradient(64,64,6,64,64,58);z.addColorStop(0,"rgba(28, 18, 10, 0.52)"),z.addColorStop(.6,"rgba(28, 18, 10, 0.24)"),z.addColorStop(1,"rgba(28, 18, 10, 0)"),d.fillStyle=z,d.fillRect(0,0,128,128);const N=new ir(nt);return N.colorSpace=We,N})(),tt=(()=>{const[nt,d]=me(256,256);d.fillStyle="#8FA07F",d.fillRect(0,0,256,256),d.strokeStyle="#53432E",d.lineWidth=6,d.strokeRect(18,18,220,220),d.fillStyle="#D5B57B",d.fillRect(28,28,200,200),d.strokeStyle="#6E7F5E",d.lineWidth=4,d.strokeRect(36,36,184,184),d.strokeStyle="#4B3624",d.lineWidth=2.5,d.beginPath(),d.moveTo(128,198),d.quadraticCurveTo(116,140,128,72),d.stroke(),d.fillStyle="#5E784B";for(const[z,N,J]of[[104,154,-.6],[152,154,.6],[96,118,-.5],[160,118,.5]])d.save(),d.translate(z,N),d.rotate(J),d.beginPath(),d.ellipse(0,0,20,9,0,0,Math.PI*2),d.fill(),d.stroke(),d.restore();d.fillStyle="#B8543A";for(let z=0;z<6;z++){const N=z/6*Math.PI*2;d.beginPath(),d.arc(128+Math.cos(N)*16,86+Math.sin(N)*16,12,0,Math.PI*2),d.fill(),d.stroke()}return d.fillStyle="#E5B85B",d.beginPath(),d.arc(128,86,11,0,Math.PI*2),d.fill(),d.stroke(),d.fillStyle="#38312B",d.fillRect(4,52,30,10),d.fillRect(4,192,30,10),Se(d,256,256,i,.1),be(nt,1,1,!0)})(),Rt=(()=>{const[nt,d]=me(256,256);d.fillStyle="#B6844E",d.fillRect(0,0,256,256);for(let z=0;z<5;z++){const N=z*51;d.fillStyle=z%2===0?"rgba(138, 92, 46, 0.25)":"rgba(232, 188, 130, 0.18)",d.fillRect(0,N,256,51),d.strokeStyle="rgba(54, 34, 18, 0.55)",d.lineWidth=2,d.beginPath(),d.moveTo(0,N),d.lineTo(256,N),d.stroke();for(let J=0;J<6;J++){d.strokeStyle="rgba(66, 42, 20, 0.22)",d.lineWidth=1.2,d.beginPath();const R=N+8+J*7;d.moveTo(0,R),d.bezierCurveTo(85,R+(i()-.5)*8,170,R+(i()-.5)*8,256,R),d.stroke()}}for(const[z,N,J]of[[68,84,24],[185,166,18],[142,58,14]])d.strokeStyle="rgba(58, 36, 18, 0.34)",d.lineWidth=3,d.beginPath(),d.arc(z,N,J,0,Math.PI*2),d.stroke();for(let z=0;z<18;z++){d.strokeStyle="rgba(48, 28, 14, 0.38)",d.lineWidth=1.2;const N=20+i()*210,J=15+i()*220;d.beginPath(),d.moveTo(N,J),d.lineTo(N+(i()-.5)*28,J+(i()-.5)*14),d.stroke()}return Se(d,256,256,i,.11),be(nt,1,1)})(),Ht=(()=>{const[nt,d]=me(256,256);d.fillStyle="#332E2A",d.fillRect(0,0,256,256),d.strokeStyle="#534B44",d.lineWidth=5,d.strokeRect(14,14,228,228),d.strokeStyle="#201C19",d.lineWidth=3,d.strokeRect(22,22,212,212);for(let z=0;z<420;z++)d.fillStyle=i()>.5?"rgba(110, 96, 84, 0.16)":"rgba(16, 12, 10, 0.28)",d.fillRect(i()*256,i()*256,2+i()*4,2+i()*4);return d.strokeStyle="rgba(118, 106, 94, 0.42)",d.lineWidth=2.5,d.beginPath(),d.ellipse(128,128,56,36,0,0,Math.PI*2),d.stroke(),Se(d,256,256,i,.08),be(nt,1,1,!0)})(),Zt=(()=>{const[nt,d]=me(256,160);d.fillStyle="#5B3A24",d.fillRect(0,0,256,160),d.strokeStyle="#2D1A0E",d.lineWidth=6,d.strokeRect(4,4,248,152),d.fillStyle="#D8C59E",d.fillRect(18,20,118,92),d.strokeStyle="rgba(92, 68, 42, 0.45)",d.lineWidth=2;for(let N=22;N<136;N+=6)d.beginPath(),d.moveTo(N,20),d.lineTo(N,112),d.stroke();for(let N=24;N<112;N+=6)d.beginPath(),d.moveTo(18,N),d.lineTo(136,N),d.stroke();const z=d.createLinearGradient(148,22,238,96);z.addColorStop(0,"#FFE394"),z.addColorStop(1,"#F2A83B"),d.fillStyle=z,d.fillRect(148,24,90,56),d.strokeStyle="#382212",d.lineWidth=3,d.strokeRect(148,24,90,56),d.strokeStyle="#4E2E14",d.lineWidth=1.5;for(let N=156;N<=230;N+=8)d.beginPath(),d.moveTo(N,48),d.lineTo(N,58),d.stroke();d.strokeStyle="#B83024",d.lineWidth=2.5,d.beginPath(),d.moveTo(192,26),d.lineTo(192,78),d.stroke();for(const N of[46,108,170,218])d.fillStyle="#C99A49",d.beginPath(),d.arc(N,134,11,0,Math.PI*2),d.fill(),d.strokeStyle="#3A2412",d.lineWidth=2,d.stroke();return Se(d,256,160,i,.06),be(nt,1,1,!0)})(),Mt=(()=>{const[nt,d]=me(256,160);d.fillStyle="#5C7485",d.fillRect(0,0,256,160),d.strokeStyle="rgba(32, 42, 50, 0.45)",d.lineWidth=2;for(const z of[40,80,120])d.beginPath(),d.moveTo(0,z),d.lineTo(256,z),d.stroke();return d.strokeStyle="#D5BC88",d.lineWidth=3,d.strokeRect(16,16,224,128),d.fillStyle="#2B2622",d.fillRect(42,0,16,135),d.fillRect(198,0,16,135),d.beginPath(),d.arc(128,48,12,0,Math.PI*2),d.fill(),Se(d,256,160,i,.1),be(nt,1,1,!0)})(),jt=(()=>{const[nt,d]=me(256,160);d.clearRect(0,0,256,160);const z=["#8F3B2E","#D5B57B","#5E7552","#4F697A","#C88D48","#E2D4B8","#8F3B2E","#5E7552"];for(let J=0;J<z.length;J++){const R=120-J*13,St=72-J*7.8;if(R<=6||St<=4)break;d.fillStyle=z[J],d.beginPath(),d.ellipse(128,80,R,St,0,0,Math.PI*2),d.fill(),d.strokeStyle="rgba(54, 34, 18, 0.42)",d.lineWidth=2,d.setLineDash([5,3]),d.stroke(),d.setLineDash([])}const N=new ir(nt);return N.colorSpace=We,N.needsUpdate=!0,N})(),V=(()=>{const[nt,d]=me(128,128);d.fillStyle="#9C4B3B",d.fillRect(0,0,128,128),d.strokeStyle="rgba(242, 224, 198, 0.45)",d.lineWidth=2;for(let z=8;z<128;z+=16)for(let N=0;N<128;N+=16)d.beginPath(),d.moveTo(N,z),d.lineTo(N+8,z+6),d.lineTo(N+16,z),d.stroke();return Se(d,128,128,i,.08),be(nt,2,2)})(),vt=(()=>{const[nt,d]=me(128,160);d.fillStyle="#5C3D24",d.fillRect(0,0,128,160),d.fillStyle="#F2E8D2",d.fillRect(14,14,100,132),d.strokeStyle="#9B8768",d.lineWidth=2,d.strokeRect(20,20,88,120),d.strokeStyle="#4B633C",d.lineWidth=2.5,d.beginPath(),d.moveTo(64,132),d.quadraticCurveTo(56,86,66,38),d.stroke(),d.fillStyle="#658050";for(const[z,N,J]of[[50,102,-.6],[76,94,.6],[48,72,-.5],[78,66,.5]])d.save(),d.translate(z,N),d.rotate(J),d.beginPath(),d.ellipse(0,0,12,5,0,0,Math.PI*2),d.fill(),d.restore();d.fillStyle="#C4503B";for(const[z,N]of[[66,38],[54,48],[76,50],[62,58]])d.beginPath(),d.arc(z,N,6,0,Math.PI*2),d.fill();return Se(d,128,160,i,.08),be(nt,1,1,!0)})(),Xt=(()=>{const[nt,d]=me(256,256);d.fillStyle="#6E695E",d.fillRect(0,0,256,256);for(let z=0;z<8;z++){const N=z*32,J=z%2*20;for(let R=-1;R<7;R++){const St=R*42+J,_t=110+Math.floor(i()*44);d.fillStyle=`rgb(${_t}, ${_t-4}, ${_t-10})`,d.beginPath(),d.roundRect(St+2,N+2,38,28,6),d.fill(),d.strokeStyle="rgba(42, 36, 28, 0.55)",d.lineWidth=2,d.stroke(),i()>.65&&(d.fillStyle="rgba(92, 118, 62, 0.45)",d.beginPath(),d.arc(St+12+i()*18,N+24,6+i()*6,0,Math.PI*2),d.fill())}}return Se(d,256,256,i,.1),be(nt,2,1)})(),Dt=(()=>{const[nt,d]=me(64,64),z=d.createLinearGradient(0,0,0,64);z.addColorStop(0,"rgba(30, 18, 8, 0.42)"),z.addColorStop(.5,"rgba(30, 18, 8, 0.14)"),z.addColorStop(1,"rgba(30, 18, 8, 0)"),d.fillStyle=z,d.fillRect(0,0,64,64);const N=new ir(nt);return N.colorSpace=We,N})(),se=(()=>{const[nt,d]=me(128,128),z=d.createRadialGradient(64,64,2,64,64,60);z.addColorStop(0,"rgba(255, 240, 195, 0.95)"),z.addColorStop(.35,"rgba(255, 192, 92, 0.45)"),z.addColorStop(1,"rgba(255, 160, 60, 0)"),d.fillStyle=z,d.fillRect(0,0,128,128);const N=new ir(nt);return N.colorSpace=We,N})();return{faluRed:t,wornPlaster:e,cleanPlaster:n,dustyFloor:s,allmogeCupboard:r,bookshelfTex:o,kitchenWallpaper:a,bedroomWallpaper:l,workshopWall:c,entryWallpaper:u,pineFloor:h,summerTerrain:x,winterTerrain:g,stoneFoundation:p,ragRug:A,woodFurniture:T,darkWood:_,quilt:C,curtainCheck:L,birchBark:D,birchFoliage:U,snowFoliage:w,spruceFoliage:b,snowSpruce:F,castIron:K,roofShingle:Z,snowRoof:rt,cardboard:at,cottageArt:st,contactShadow:dt,allmogePanel:tt,workbenchTop:Rt,castIronRelief:Ht,radioFront:Zt,hallChestBlue:Mt,braidedRug:jt,knittedThrow:V,botanicalPrint:vt,mossyStone:Xt,aoStrip:Dt,glowHalo:se}}class eo{constructor(t,e,n,s,r,o=.52){de(this,"group",new oe);de(this,"mesh");de(this,"material");de(this,"shadowMesh");de(this,"shadowMat");de(this,"textures",new Map);de(this,"currentKey","");de(this,"frame",0);de(this,"accum",0);de(this,"flipX",!1);de(this,"playbackRate",1);de(this,"craftOnTop",!1);de(this,"seatSandwich",!1);de(this,"currentTint",new Yt(16777215));for(const[u,h]of Object.entries(e)){const f=t.load(h.url);f.colorSpace=We,f.wrapS=ti,f.wrapT=ti,f.minFilter=Sn,f.magFilter=Sn,f.generateMipmaps=!1;const m=.5/(h.frames*256);f.repeat.set(1/h.frames-m*2,1),f.offset.set(m,0),this.textures.set(u,{tex:f,def:h})}const a=new yn(s,s);a.translate(0,s*.43,0);const l=this.textures.get(n);this.currentKey=n,this.material=new Ne({map:l.tex,color:16777215,alphaTest:.35,transparent:!0,depthWrite:!0,side:Rn}),this.mesh=new Ut(a,this.material),this.mesh.castShadow=!1,this.mesh.receiveShadow=!1,this.group.add(this.mesh);const c=new yn(o*2,o*1.38);c.rotateX(-Math.PI/2),this.shadowMat=new Ne({map:r,transparent:!0,depthWrite:!1,opacity:.82,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),this.shadowMesh=new Ut(c,this.shadowMat),this.shadowMesh.position.y=.014,this.group.add(this.shadowMesh)}setPlaybackRate(t){this.playbackRate=t}getAnim(){return this.currentKey}getFrame(){return this.frame}setAnim(t){if(this.currentKey===t)return;const e=this.textures.get(t);e&&(this.currentKey=t,this.frame=0,this.accum=0,this.material.map=e.tex,this.applyUV())}setCraftOnTop(t,e=15){this.craftOnTop===t&&(!t||this.mesh.renderOrder===e)||(this.craftOnTop=t,t?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!0,this.mesh.renderOrder=e):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setSeatSandwichMode(t,e=20){this.seatSandwich===t&&(!t||this.mesh.renderOrder===e)||(this.seatSandwich=t,t?(this.material.transparent=!1,this.material.depthTest=!1,this.material.depthWrite=!1,this.mesh.renderOrder=e):(this.material.transparent=!0,this.material.depthTest=!0,this.material.depthWrite=!0,this.mesh.renderOrder=0),this.material.needsUpdate=!0)}setDrawOnTop(t){this.setSeatSandwichMode(t)}setFlipX(t){this.flipX!==t&&(this.flipX=t,this.mesh.scale.x=t?-1:1)}setLighting(t,e,n){const s=Math.min(1,n*6);this.currentTint.lerp(t,s),this.material.color.copy(this.currentTint),this.shadowMat.opacity+=(e-this.shadowMat.opacity)*s}applyUV(){const t=this.textures.get(this.currentKey);if(!t)return;const e=t.def.frames,n=.5/(e*256);t.tex.repeat.set(1/e-n*2,1),t.tex.offset.set(this.frame/e+n,0)}update(t,e){const n=this.textures.get(this.currentKey);if(n){this.accum+=t*this.playbackRate;const s=1/n.def.fps;this.accum>=s&&(this.accum%=s,!(n.def.loop!==!1)&&this.frame>=n.def.frames-1?this.frame=n.def.frames-1:(this.frame=(this.frame+1)%n.def.frames,this.applyUV()))}this.mesh.quaternion.copy(e.quaternion)}}function Vu(i,t){i.setCraftOnTop(t)}const r1={craft_wood:{url:"./sprites/player-craft-wood-strip.webp",frames:4,fps:6.2},craft_electronics:{url:"./sprites/player-craft-electronics-strip.webp",frames:4,fps:5},craft_textile:{url:"./sprites/player-craft-textile-strip.webp",frames:4,fps:5.2},craft_items:{url:"./sprites/player-craft-items-strip.webp",frames:4,fps:5.4}},Qc=10,qd=20,th=30,Zd=31,$d=10,o1=15,Kd=18;function Ve(i){return Math.round(i*1e3)/1e3}function Tc(i){const t=[];let e=i;for(;e;)t.push(e),e=e.parent;for(let n=t.length-1;n>=0;n--)t[n].updateMatrix(),t[n].updateMatrixWorld(!0);return new br().setFromObject(i)}function Jd(i){return{minX:Ve(i.min.x),maxX:Ve(i.max.x),minY:Ve(i.min.y),maxY:Ve(i.max.y),minZ:Ve(i.min.z),maxZ:Ve(i.max.z)}}function xr(i,t,e=t){for(const n of i)n.traverse(s=>{if(s instanceof Ut){const r=Array.isArray(s.material)?s.material[0]:s.material,o=!!(r&&r.transparent&&(!("alphaTest"in r)||r.alphaTest===0));s.renderOrder=o?e:t}else s instanceof Vc&&(s.renderOrder=e)})}function Zo(i){const t=Tc(i.seatMesh),e={x:Ve((t.min.x+t.max.x)*.5),z:Ve((t.min.z+t.max.z)*.5)},n=Ve(t.max.y),s=Math.max(.25,t.max.x-t.min.x);let r,o=null;i.tableMesh?(o=Tc(i.tableMesh),r={x:Ve((o.min.x+o.max.x)*.5),z:Ve((o.min.z+o.max.z)*.5)}):i.tableCenter?r={x:Ve(i.tableCenter.x),z:Ve(i.tableCenter.z)}:r={x:Ve(e.x+1),z:e.z};const a=r.x<e.x,l=a?-1:1,c=i.tuckFraction??.22;let u=s*c;if(o){const p=a?o.max.x:o.min.x,A=Math.abs(p-e.x);u=Math.min(u,Math.max(0,A-.26))}const h=Ve(l*u),f=i.defaultHipOffset??.44,m=i.zBias??.08,v={x:Ve(e.x+h),y:Ve(n-f),z:Ve(e.z+m)},x=i.backMeshes??[],g=i.tableTopMeshes??[];return xr(x,Qc),xr(g,th,Zd),{kind:"seat",id:i.id,tier:i.tier??0,seatCenter:e,seatTopY:n,tableCenter:r,facingFlipX:a,tuckOffsetX:h,anchorPos:v,standPos:{x:e.x,z:e.z},faceTarget:{x:r.x,z:r.z},bounds:Jd(t),backMeshes:x,tableTopMeshes:g}}function er(i,t,e,n){if(xr(i.backMeshes,Qc),xr(i.tableTopMeshes,th,Zd),t.setSeatSandwichMode(e,qd),!e)return;const s=i.facingFlipX?-1:1,r=(n==null?void 0:n.hipOffset)??.44,o=((n==null?void 0:n.extraTuckX)??0)*s,a=((n==null?void 0:n.backrestRevealX)??0)*s,l=(n==null?void 0:n.extraZ)??0;t.group.position.set(Ve(i.seatCenter.x+i.tuckOffsetX+o+a),Ve(i.seatTopY-r),Ve(i.anchorPos.z+l)),t.setFlipX(i.facingFlipX)}function $o(i){const t=Tc(i.worktopMesh),e={x:Ve((t.min.x+t.max.x)*.5),z:Ve((t.min.z+t.max.z)*.5)},n=Ve(t.max.y),s=i.standClearance??.62,r=i.lateralOffset??0;let o=e.x,a=e.z;switch(i.standSide){case"front":o=e.x+r,a=t.max.z+s;break;case"back":o=e.x+r,a=t.min.z-s;break;case"left":o=t.min.x-s,a=e.z+r;break;case"right":o=t.max.x+s,a=e.z+r;break}i.minStandZ!==void 0&&(a=Math.max(i.minStandZ,a)),i.maxStandZ!==void 0&&(a=Math.min(i.maxStandZ,a));const l={x:Ve(o),z:Ve(a)},c=e.x<l.x,u=i.activeRenderOrder??o1,h=i.backMeshes??[],f=i.frontMeshes??[];return xr(h,$d),xr(f,Kd),{kind:"worktop",id:i.id,tier:i.tier??0,worktopCenter:e,worktopY:n,standSide:i.standSide,standPos:l,faceTarget:{x:e.x,z:e.z},facingFlipX:c,activeRenderOrder:u,bounds:Jd(t),backMeshes:h,frontMeshes:f}}class a1{constructor(){de(this,"seats",new Map);de(this,"worktops",new Map);de(this,"seatCache",new Map);de(this,"worktopCache",new Map);de(this,"activeTierBySurface",new Map)}registerSeatSurface(t){const e=t.tier??0;let n=this.seats.get(t.id);n||(n=new Map,this.seats.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=Zo(t);return this.seatCache.set(`${t.id}:${e}`,s),s}registerWorktopSurface(t){const e=t.tier??0;let n=this.worktops.get(t.id);n||(n=new Map,this.worktops.set(t.id,n)),n.set(e,t),this.activeTierBySurface.has(t.id)||this.activeTierBySurface.set(t.id,e);const s=$o(t);return this.worktopCache.set(`${t.id}:${e}`,s),s}setActiveTierForIds(t,e){for(const n of t){this.activeTierBySurface.set(n,e);const s=this.resolveSeatOpts(n,e);s&&this.seatCache.set(`${n}:${s.tier??0}`,Zo(s));const r=this.resolveWorktopOpts(n,e);r&&this.worktopCache.set(`${n}:${r.tier??0}`,$o(r))}}resolveSeatOpts(t,e){const n=this.seats.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;if(n.has(s))return n.get(s);const r=[...n.keys()].sort((a,l)=>a-l);let o=r[0];for(const a of r)a<=s&&(o=a);return n.get(o)}resolveWorktopOpts(t,e){const n=this.worktops.get(t);if(!n||n.size===0)return null;const s=e??this.activeTierBySurface.get(t)??0;if(n.has(s))return n.get(s);const r=[...n.keys()].sort((a,l)=>a-l);let o=r[0];for(const a of r)a<=s&&(o=a);return n.get(o)}getSeat(t,e){const n=this.resolveSeatOpts(t,e);if(!n)return null;const s=`${t}:${n.tier??0}`;let r=this.seatCache.get(s);return r||(r=Zo(n),this.seatCache.set(s,r)),r}getWorktop(t,e){const n=this.resolveWorktopOpts(t,e);if(!n)return null;const s=`${t}:${n.tier??0}`;let r=this.worktopCache.get(s);return r||(r=$o(n),this.worktopCache.set(s,r)),r}refreshAll(){for(const t of this.seats.keys()){const e=this.resolveSeatOpts(t);e&&this.seatCache.set(`${t}:${e.tier??0}`,Zo(e))}for(const t of this.worktops.keys()){const e=this.resolveWorktopOpts(t);e&&this.worktopCache.set(`${t}:${e.tier??0}`,$o(e))}}getDebugSummary(){const t={};for(const e of this.seats.keys()){const n=this.getSeat(e);n&&(t[e]={kind:"seat",id:n.id,tier:n.tier,seatTopY:n.seatTopY,anchorPos:{...n.anchorPos},standPos:{...n.standPos},facingFlipX:n.facingFlipX,tuckOffsetX:n.tuckOffsetX,bounds:{...n.bounds},layerOrders:{back:Qc,character:qd,front:th}})}for(const e of this.worktops.keys()){const n=this.getWorktop(e);n&&(t[e]={kind:"worktop",id:n.id,tier:n.tier,worktopY:n.worktopY,anchorPos:{x:n.standPos.x,y:n.worktopY,z:n.standPos.z},standPos:{...n.standPos},facingFlipX:n.facingFlipX,standSide:n.standSide,bounds:{...n.bounds},layerOrders:{back:$d,character:n.activeRenderOrder,front:Kd}})}return t}}const l1=new Xc({color:3876632,transparent:!0,opacity:.34});function Ot(i,t=16777215,e=.92,n=.02){return new ms({map:i??void 0,color:t,roughness:e,metalness:n})}function O(i,t,e,n,s=0,r=0,o=0,a=!0,l=!0,c=!0){const u=new Cs(i,t,e),h=new Ut(u,n);return h.position.set(s,r,o),h.castShadow=l,h.receiveShadow=c,a&&h.add(new R0(new Ud(u),l1)),h}function ht(i,t,e,n,s,r=0,o=0,a=0,l=!0){const c=new Ut(new Sa(i,t,e,n),s);return c.position.set(r,o,a),c.castShadow=l,c.receiveShadow=!0,c}function c1(i,t){const e=new oe,n=[],s=[],r=[],o=[],a=[],l=[];let c=null,u=null;const h=[],f=[],m=[],v=[];let x=new Set,g=0,p=0;const A=[];let T=0;function _(M,B=1,y=1){const W=t.load(M);return W.colorSpace=We,W.wrapS=ws,W.wrapT=ws,W.repeat.set(B,y),W.anisotropy=4,W}function C(M,B,y,W,j,q,pt,Pt=0){const ot=t.load(B);ot.colorSpace=We,ot.minFilter=Sn,ot.magFilter=Sn;const Q=new Ut(new yn(q,pt),new ms({map:ot,alphaTest:.25,transparent:!0,roughness:.88,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2}));Q.position.set(y,W,j),Q.rotation.y=Pt,M.add(Q)}const L=_("./sprites/rooms/floor-base.webp",2.4,2.4),D=_("./sprites/rooms/floor-upgraded.webp",2.4,2.4),U=_("./sprites/rooms/wall-base.webp",1.4,1),w=_("./sprites/rooms/wall-t1.webp",1.4,1),b=_("./sprites/rooms/wall-kitchen-t2.webp",1.5,1),F=_("./sprites/rooms/wall-bedroom-t2.webp",1.6,1),K=_("./sprites/rooms/wall-workshop-t2.webp",1.5,1),Z=_("./sprites/rooms/wall-hall-t2.webp",1.3,1),rt=_("./sprites/rooms/wall-exterior-falu.webp",2.2,1),at=t.load("./sprites/props/trasmatta.webp");at.colorSpace=We;const st=new ms({map:at,alphaTest:.2,transparent:!1,roughness:.95,metalness:0}),dt=Ot(i.summerTerrain,16777215,.96,0),tt=Ot(i.stoneFoundation,16777215,.95,0),Rt=Ot(rt,16777215,.92,0),Ht=Ot(null,15722197,.9,0),Zt=Ot(i.woodFurniture,14204569,.92,0),Mt=Ot(i.woodFurniture,16777215,.9,.02),jt=Ot(i.woodFurniture,12100488,.94,0),V=Ot(i.darkWood,16777215,.92,.02),vt=Ot(i.woodFurniture,10070411,.9,0),Xt=Ot(i.hallChestBlue,16777215,.9,0),Dt=Ot(i.allmogePanel,16777215,.88,.02),se=Ot(i.workbenchTop,16777215,.9,.02),nt=Ot(i.castIronRelief,16777215,.82,.12);Ot(i.radioFront,16777215,.82,.04);const d=Ot(i.knittedThrow,16777215,.96,0),z=Ot(i.botanicalPrint,16777215,.88,0),N=Ot(i.mossyStone,16777215,.95,0),J=new ms({map:i.braidedRug,alphaTest:.15,transparent:!0,roughness:.95}),R=new Ne({map:i.aoStrip,transparent:!0,depthWrite:!1,opacity:.85});function St(M,B,y,W,j,q,pt=.56){const Pt=new Ut(new yn(j*2,q*2),new Ne({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:pt}));Pt.rotation.x=-Math.PI/2,Pt.position.set(B,y+.01,W),M.add(Pt)}function _t(M,B,y,W,j,q,pt,Pt=!1,ot){const Q=Pt?.3:.42,mt=new Ne({color:Pt?13946308:16446955,transparent:!0,opacity:Q,depthWrite:!1});for(let Ft=0;Ft<j;Ft++){const te=new Ut(new en(q*(.75+Ft*.12),8,6),mt.clone());te.position.set(B,y,W),M.add(te),l.push({mesh:te,baseX:B,baseY:y,baseZ:W,phase:Ft*(1/j),speed:Pt?.24:.38,maxRise:pt,baseOpacity:Q,tag:ot})}}function $t(M,B,y,W,j=1.6){const q=new Vc(new Gc({map:i.glowHalo,transparent:!0,blending:la,depthWrite:!1,opacity:0}));q.position.set(B,y,W),q.scale.set(j,j,1),M.add(q),A.push(q)}const Tt=Ot(i.woodFurniture,13806702,.9,0),Vt=Ot(i.castIron,16777215,.84,.1),Wt=Ot(i.castIron,9341830,.92,.06),P=Ot(i.quilt,16777215,.94,0),S=Ot(i.curtainCheck,16777215,.92,0),X=Ot(i.birchBark,16777215,.92,0),lt=Ot(i.birchFoliage,16777215,.94,0),ft=Ot(i.spruceFoliage,16777215,.94,0),it=Ot(i.roofShingle,16777215,.93,0),qt=Ot(null,12086587,.68,.18),bt=Ot(null,9344668,.72,.18),wt=Ot(null,13212748,.62,.22),ce=Ot(null,15919576,.94,0),yt=Ot(null,9209724,.96,0),Nt=Ot(null,7570532,.95,0),ee=Ot(null,11952190,.88,.02),ne=Ot(null,4549501,.45,.12),kt=Ot(null,10369582,.84,.08),Me=new ms({color:8825018,roughness:.45,metalness:.04,transparent:!0,opacity:.82}),ae=Ot(U,16777215,.94,0),ye=Ot(U,16777215,.94,0),k=Ot(U,16777215,.94,0),At=Ot(U,16777215,.94,0),et=Ot(L,16777215,.94,0),ct=Ot(L,16777215,.94,0),zt=Ot(L,16777215,.94,0),Lt=new Ut(new yn(68,58),dt);Lt.rotation.x=-Math.PI/2,Lt.receiveShadow=!0,Lt.userData.walkable=!0,e.add(Lt),n.push(Lt);const he=t.load("./sprites/horizon-summer.webp");he.colorSpace=We;const Xe=t.load("./sprites/horizon-winter.webp");Xe.colorSpace=We;const je=new Ne({map:he,fog:!1,color:16777215}),Ae=new Ut(new yn(88,34),je);Ae.position.set(0,5.2,-24.5),Ae.rotation.x=.16,e.add(Ae);const mn=Ot(null,7307854,.96,0),Un=new Ut(new en(18,20,12),mn);Un.scale.set(2,.26,.9),Un.position.set(-19,-1.5,-20),e.add(Un);const Ps=new Ut(new en(20,20,12),mn);Ps.scale.set(2.1,.25,.95),Ps.position.set(0,-1.7,-21.5),e.add(Ps);const Ls=new Ut(new en(19,20,12),mn);Ls.scale.set(2,.27,.9),Ls.position.set(19,-1.5,-20.5),e.add(Ls);const ut=.28;e.add(O(13.3,ut,6.7,tt,0,ut/2,-1,!0,!0,!0));function Qi(M,B,y,W,j){const q=new Ut(new yn(M,B),j);q.rotation.x=-Math.PI/2,q.position.set(y,ut+.005,W),q.receiveShadow=!0,q.userData.walkable=!0,e.add(q),n.push(q)}Qi(6,6.3,-3.5,-1,et),Qi(7,3.6,3,-2.4,ct),Qi(7,2.8,3,.8,zt);function di(M,B,y,W=0){const j=new Ut(new yn(M,.48),R);j.rotation.x=-Math.PI/2,j.rotation.z=W,j.position.set(B,ut+.012,y),e.add(j)}di(12.8,0,-3.86,0),di(6,-6.16,-1,Math.PI/2),di(6,6.16,-1,-Math.PI/2),di(12.6,0,1.88,Math.PI),di(5.6,-.78,-.9,-Math.PI/2),di(5.6,-.22,-.9,Math.PI/2),e.add(O(1.5,.14,.55,V,2.9,.07,2.65)),e.add(O(1.4,.24,.35,Mt,2.9,.12,2.38)),e.add(O(.55,.14,1.5,V,-6.95,.07,-.8)),e.add(O(.35,.24,1.4,Mt,-6.68,.12,-.8));const gn=.22;function Cn(M,B,y,W,j,q,pt){const ot=O(M,B,y,[q==="east"?Rt:pt,q==="west"?Rt:pt,Zt,V,q==="south"?Rt:pt,q==="north"?Rt:pt],W,ut+B/2,j,!0,!0,!0);q==="south"&&(ot.renderOrder=25,ot.traverse(Q=>{Q.renderOrder=25})),e.add(ot)}function ts(M,B,y,W,j,q,pt,Pt,ot){e.add(O(M,B,y,[q,pt,Zt,V,Pt,ot],W,ut+B/2,j,!0,!0,!0))}Cn(6,2.48,gn,-3.5,-4.2,"north",ae),Cn(7,2.48,gn,3,-4.2,"north",ye),Cn(gn,2.28,2.6,-6.5,-2.9,"west",ae),Cn(gn,2.28,2.2,-6.5,1.1,"west",ae),Cn(gn,2.28,3.6,6.5,-2.4,"east",ye),Cn(gn,2.28,2.8,6.5,.8,"east",k),Cn(6,.94,gn,-3.5,2.2,"south",ae),Cn(2.7,.94,gn,.85,2.2,"south",At),Cn(2.9,.94,gn,5.05,2.2,"south",k);for(const[M,B,y]of[[-6.56,-4.26,2.54],[6.56,-4.26,2.54],[-6.56,2.26,1.02],[6.56,2.26,1.02]])e.add(O(.18,y,.18,Ht,M,ut+y/2,B));for(const[M,B]of[[2.2,2.2],[3.6,2.2]]){const y=O(.14,1.04,.28,Ht,M,ut+.52,B);y.renderOrder=25,y.traverse(W=>{W.renderOrder=25}),e.add(y)}ts(gn,2.15,1.8,-.5,-3.3,ye,ae,ye,ye),ts(gn,1.95,3,-.5,.7,At,ae,At,At),e.add(O(.26,2.1,.1,V,-.5,ut+1.05,-2.4)),e.add(O(.26,1.96,.1,V,-.5,ut+.98,-.8)),ts(2.1,1.85,gn,.55,-.6,At,At,At,ye),ts(3.3,1.85,gn,4.85,-.6,k,k,k,ye),e.add(O(.1,1.86,.26,V,1.6,ut+.93,-.6)),e.add(O(.1,1.86,.26,V,3.2,ut+.93,-.6));function fi(M,B,y=1){const W=new oe;W.position.set(M,0,B),W.add(ht(.13*y,.2*y,3.5*y,8,X,0,1.75*y,0));const j=[[0,3.6*y,0,1.4*y],[-.78*y,3.15*y,.42*y,1.05*y],[.75*y,3.2*y,-.35*y,1.1*y],[.15*y,4.35*y,.15*y,.92*y]];for(const[q,pt,Pt,ot]of j){const Q=new Ut(new oi(ot,1),lt);Q.position.set(q,pt,Pt),Q.scale.set(1.08,.84,1.02),Q.castShadow=!0,W.add(Q)}o.push({group:W,phase:M*.7+B*.5}),e.add(W)}function es(M,B,y=1){const W=new oe;W.position.set(M,0,B),W.add(ht(.12*y,.2*y,1.2*y,7,V,0,.6*y,0));const j=[[1.45*y,1.7*y,1.55*y],[1.15*y,1.55*y,2.55*y],[.82*y,1.35*y,3.45*y],[.48*y,1.05*y,4.18*y]];for(const[q,pt,Pt]of j){const ot=new Ut(new Wi(q,pt,8),ft);ot.position.y=Pt,ot.castShadow=!0,W.add(ot)}o.push({group:W,phase:M*.5+B*.8}),e.add(W)}fi(-10.5,-9,1.15),fi(10.2,-8.5,1.08),fi(-12.2,6.2,.98),fi(13.2,3.4,.96),es(-14.5,-13.5,1.25),es(-6.2,-13.8,1.15),es(5.6,-14.2,1.2),es(14.8,-12.8,1.28);function ns(M,B,y,W){const j=y-M,q=W-B,pt=Math.hypot(j,q),Pt=Math.atan2(j,q),ot=new oe;ot.position.set((M+y)/2,0,(B+W)/2),ot.rotation.y=Pt;const Q=Math.max(2,Math.round(pt/2.2)+1);for(let mt=0;mt<Q;mt++){const Ft=-pt/2+pt*mt/(Q-1);ot.add(O(.11,.95,.11,V,0,.475,Ft))}ot.add(O(.06,.08,pt,Mt,.05,.72,0)),ot.add(O(.06,.08,pt,Mt,.05,.38,0)),e.add(ot)}ns(-13,8.8,-2,8.8),ns(3.8,8.8,13.5,8.8),ns(-13,-7.8,-13,8.8),ns(13.5,-7.8,13.5,8.8);const is=t.load("./sprites/chickens-sheet.webp");is.colorSpace=We,is.minFilter=Sn,is.magFilter=Sn,is.generateMipmaps=!1;function pi(M,B,y,W,j=!1,q=.88){const pt=is.clone();pt.needsUpdate=!0,pt.repeat.set(.25,1),pt.offset.set(W%4*.25,0),j&&(pt.repeat.x=-.25,pt.offset.x=(W%4+1)*.25);const Pt=new oe;Pt.position.set(B,0,y);const ot=new yn(.76*q,.76*q);ot.translate(0,.35*q,0);const Q=new Ut(ot,new ms({map:pt,alphaTest:.35,transparent:!0,depthWrite:!0,side:Rn,roughness:.92}));Pt.add(Q);const mt=new yn(.56*q,.38*q);mt.rotateX(-Math.PI/2);const Ft=new Ut(mt,new Ne({map:i.contactShadow,transparent:!0,depthWrite:!1,opacity:.7}));Ft.position.y=.015,Pt.add(Ft),M.add(Pt),r.push({mesh:Q,baseY:0,phase:W*1.7+B})}const _n={kitchen:[new oe,new oe,new oe],workshop:[new oe,new oe,new oe],bedroom:[new oe,new oe,new oe],yard:[new oe,new oe,new oe]};for(const M of Object.keys(_n))for(const B of _n[M])e.add(B);const ss=[],rs=[],ao=[],E=[],H=[],Y=[],$=[],G=[];function gt(M,B,y,W,j,q,pt,Pt,ot,Q,mt){const Ft=new gm(j,0,pt,1.6);Ft.position.set(B,y,W),M.add(Ft),s.push({light:Ft,baseIntensity:q,flicker:Pt,zone:ot,minTier:Q,glowMesh:mt})}const xt=new a1,Ct=new oe,Gt=new oe,Kt=new oe;function re(M,B,y,W,j=0,q=!1){const pt=new oe;pt.position.set(B,y,W),pt.rotation.y=j;const Pt=q?jt:Mt,ot=[],Q=O(.46,.055,.44,Pt,0,.44,0);pt.add(Q);for(const[ue,Ce]of[[-.17,-.16],[.17,-.16],[-.17,.16],[.17,.16]]){const tn=ht(.024,.018,.44,7,V,ue,.22,Ce);pt.add(tn),Ce<0&&ot.push(tn)}const mt=ht(.014,.014,.34,6,V,0,.16,-.16);pt.add(mt),ot.push(mt);const Ft=ht(.014,.014,.32,6,V,-.17,.16,0);Ft.rotation.x=Math.PI/2,pt.add(Ft);const te=ht(.014,.014,.32,6,V,.17,.16,0);te.rotation.x=Math.PI/2,pt.add(te);for(const ue of[-.18,.18]){const Ce=ht(.022,.024,.54,7,V,ue,.7,-.19);Ce.rotation.x=-.1,pt.add(Ce),ot.push(Ce)}const ie=O(.44,.08,.045,Pt,0,.94,-.22);ie.rotation.x=-.1,pt.add(ie),ot.push(ie);for(const ue of[-.09,0,.09]){const Ce=ht(.012,.012,.46,6,Pt,ue,.68,-.19);Ce.rotation.x=-.1,pt.add(Ce),ot.push(Ce)}return M.add(pt),{group:pt,seatMesh:Q,backMeshes:ot}}function Jt(M,B){const y=new oe;y.position.set(-4.65,ut,-3.45);const W=B===0?Wt:nt;St(y,0,0,.05,.95,.68,.58),y.add(O(1.56,.05,1.08,tt,0,.025,.02));for(const[qe,ln]of[[-.56,-.34],[.56,-.34],[-.56,.34],[.56,.34]]){const Ui=ht(.055,.036,.24,7,W,qe,.14,ln);Ui.rotation.z=qe<0?.14:-.14,y.add(Ui)}y.add(O(1.24,.08,.82,W,0,.25,0));const j=O(1.18,.56,.78,W,0,.56,0);j.userData.station="stove",ss.push(j),y.add(j);const q=O(1.3,.07,.88,W,0,.87,0);q.userData.station="stove",ss.push(q),y.add(q),y.add(O(.42,.34,.04,W,.26,.56,.4)),y.add(O(.04,.12,.05,B===2?wt:W,.09,.56,.42,!1)),y.add(O(.38,.24,.04,W,-.26,.62,.4)),y.add(O(.36,.12,.04,W,-.26,.4,.4));for(const[qe,ln,Ui]of[[-.28,.04,.18],[.24,-.04,.15]])y.add(ht(Ui,Ui+.015,.02,14,W,qe,.915,ln,!1));const pt=B===0?1.15:1.78,Pt=ht(.085,.095,pt,12,W,-.36,.9+pt/2,-.22),ot=ht(.13,.13,.05,12,B===2?wt:W,-.36,.93,-.22,!1);y.add(Pt),y.add(ot);const Q=[Pt,ot],mt=B===0?13124630:B===1?15232040:16749629,Ft=new Ne({color:mt});B===0&&(c=Ft),B===1&&(u=Ft);const te=O(.28,.15,.03,Ft,-.26,.62,.425,!1,!1,!1);y.add(te);for(const qe of[-.33,-.26,-.19])y.add(O(.018,.16,.035,W,qe,.62,.435,!1,!1,!1));if(gt(M,-4.65,ut+.85,-2.75,B===0?16738342:B===1?16743984:16749115,B===0?1.65:B===1?2.85:4.4,B===0?4.8:B===1?6.5:8.4,B===0?.24:B===1?.34:.44,"kitchen",B,te),B===0&&(_t(y,-.36,2.06,-.22,4,.08,1.15,!0,"base-stove"),_t(y,-.26,.96,.12,3,.048,.58,!0,"base-stove")),B>=1){const qe=B===2?qt:bt,ln=new Ut(new en(.16,12,10),qe);ln.scale.set(1,.78,1),ln.position.set(-.26,1.03,.04),ln.castShadow=!0,ln.userData.station="stove",ss.push(ln),h.push({mesh:ln,baseY:1.03}),y.add(ln),y.add(ht(.05,.08,.05,10,qe,-.26,1.15,.04,!1));const Ui=new Ut(new en(.025,8,6),V);Ui.position.set(-.26,1.19,.04),y.add(Ui);const Eh=ht(.018,.03,.16,8,qe,-.1,1.08,.04,!1);Eh.rotation.z=-.85,y.add(Eh);const wh=new Ut(new Vn(.14,.015,6,14,Math.PI),V);wh.position.set(-.26,1.1,.04),y.add(wh),B===1?(_t(y,-.34,2.66,-.22,4,.08,1.25,!0,"t1-stove"),_t(y,-.16,1.06,.08,3,.05,.65,!0,"t1-stove")):_t(y,-.1,1.18,.04,4,.065,.95,!1,"t2-stove");const Th=B===2?.92:-.92;y.add(O(.46,.3,.42,B===2?Mt:V,Th,.15,.05));for(const[Xf,Yf]of[[-.1,.32],[.02,.33],[.12,.31],[-.04,.39],[.07,.38]]){const Ah=ht(.045,.048,.36,8,X,Th+Xf,Yf,.05);Ah.rotation.x=Math.PI/2,y.add(Ah)}}const ie=.22,ue=.12,Ce=ht(.165,.145,.17,14,Vt,ie,1.005,ue);Ce.userData.station="stove",ss.push(Ce),y.add(Ce),y.add(ht(.176,.17,.024,14,Vt,ie,1.088,ue,!1));for(const qe of[-.175,.175])y.add(O(.055,.024,.045,Vt,ie+qe,1.05,ue,!1));const tn=Ot(null,13134374,.42,.05);y.add(ht(.145,.145,.016,12,tn,ie,1.082,ue,!1));const un=Ot(null,15242298,.65,0),Fs=Ot(null,5211194,.75,0);for(const[qe,ln]of[[-.04,.03],[.05,-.02],[-.01,-.05]])y.add(ht(.022,.022,.014,7,un,ie+qe,1.092,ue+ln,!1));for(const[qe,ln]of[[.03,.04],[-.05,-.02]])y.add(O(.032,.012,.02,Fs,ie+qe,1.093,ue+ln,!1));if(_t(y,ie,1.13,ue,4,.055,.78,!1,"stove-pot"),B===2){const qe=ht(.014,.014,1.24,8,wt,0,.85,.48,!1);qe.rotation.z=Math.PI/2,y.add(qe),y.add(ht(.14,.125,.045,14,Vt,-.02,.932,-.22));const ln=O(.22,.024,.038,Vt,.17,.95,-.25,!1);ln.rotation.y=.22,y.add(ln),y.add(O(.22,.28,.025,S,.34,.72,.5,!1)),$t(y,-.26,.62,.48,1.35)}M.add(y),xt.registerWorktopSurface({id:"stove",tier:B,worktopMesh:q,backMeshes:Q,standSide:"front",standClearance:.14,lateralOffset:.64})}function xe(M,B){const y=new oe;y.position.set(-2.15,ut,-3.55);let W;const j=[];if(B===0){for(const[ie,ue]of[[-.78,-.28],[.78,-.28],[-.78,.28],[.78,.28]])y.add(O(.08,.12,.08,V,ie,.06,ue));y.add(O(1.75,.72,.68,jt,0,.48,0));const mt=O(1.84,.07,.74,V,0,.86,0);mt.userData.station="counter",rs.push(mt),y.add(mt),W=mt,y.add(O(.68,.56,.03,jt,-.42,.48,.35));const Ft=O(.68,.56,.03,jt,.46,.48,.4);Ft.rotation.y=.22,y.add(Ft);const te=new ms({color:8825018,roughness:.45,metalness:.04});y.add(ht(.07,.07,.18,10,te,.68,.98,-.18,!1))}else if(B===1){for(const[te,ie]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])y.add(O(.09,.12,.09,V,te,.06,ie));y.add(O(1.9,.74,.72,Mt,0,.49,0));const mt=O(2,.075,.78,V,0,.88,0);mt.userData.station="counter",rs.push(mt),y.add(mt),W=mt;for(const te of[-.58,0,.58]){y.add(O(.52,.56,.03,Mt,te,.49,.37));const ie=new Ut(new en(.025,8,6),Vt);ie.position.set(te+.16,.52,.4),y.add(ie)}y.add(O(.46,.035,.3,jt,-.4,.935,.05)),y.add(ht(.08,.12,.28,12,ce,.58,1.05,-.05));const Ft=new Ut(new Vn(.07,.014,6,10,Math.PI),ce);Ft.position.set(.68,1.06,-.05),Ft.rotation.z=-Math.PI/2,y.add(Ft)}else{for(const[ie,ue]of[[-.86,-.3],[.86,-.3],[-.86,.3],[.86,.3]])y.add(ht(.06,.04,.14,8,V,ie,.07,ue));y.add(O(1.9,.78,.72,vt,0,.52,0));const mt=O(2.02,.08,.78,Mt,0,.93,0);mt.userData.station="counter",rs.push(mt),y.add(mt),W=mt,St(y,0,0,.02,1.12,.5,.52);for(const ie of[-.52,.52]){y.add(O(.76,.58,.035,Dt,ie,.52,.37));const ue=new Ut(new en(.03,8,6),wt);ue.position.set(ie>0?.22:-.22,.55,.41),y.add(ue)}const Ft=O(1.84,1.12,.06,vt,0,1.52,-.3);y.add(Ft),j.push(Ft),y.add(O(.08,1.12,.36,vt,-.88,1.52,-.15)),y.add(O(.08,1.12,.36,vt,.88,1.52,-.15)),y.add(O(1.76,.05,.34,Mt,0,1.38,-.15)),y.add(O(1.76,.05,.34,Mt,0,1.76,-.15)),y.add(O(2.02,.12,.44,vt,0,2.1,-.15)),y.add(O(2.08,.05,.48,Tt,0,2.18,-.15));for(const ie of[-.58,-.2,.18,.56]){const ue=ht(.14,.14,.025,14,ce,ie,1.92,-.24,!1);ue.rotation.x=Math.PI/2-.15,y.add(ue);const Ce=ht(.09,.09,.028,12,ne,ie,1.92,-.235,!1);Ce.rotation.x=Math.PI/2-.15,y.add(Ce)}[12143160,14194232,7048022,12143160,13139250].forEach((ie,ue)=>{const Ce=-.64+ue*.31;y.add(ht(.065,.068,.16,10,Ot(null,ie,.4,.05),Ce,1.49,-.12,!1)),y.add(ht(.055,.055,.03,10,ce,Ce,1.58,-.12,!1))}),y.add(ht(.12,.11,.15,12,qt,-.58,1.04,.05)),y.add(ht(.13,.08,.1,12,ee,.45,1.02,.08))}const q=B===0?.905:.935,pt=O(.46,.03,.3,Mt,-.05,q,.12);pt.userData.station="counter",rs.push(pt),y.add(pt);const Pt=Ot(null,14511656,.88,0),ot=Ot(null,5210683,.9,0);for(const[mt,Ft]of[[-.14,.1],[-.08,.15],[-.02,.09]])y.add(ht(.028,.028,.022,8,Pt,mt,q+.026,Ft,!1));for(const[mt,Ft]of[[.05,.14],[.1,.1]])y.add(O(.06,.018,.03,ot,mt,q+.024,Ft,!1));const Q=O(.24,.022,.045,bt,.02,q+.035,.12,!1);Q.rotation.y=.25,f.push({mesh:Q,baseY:q+.035}),y.add(Q),M.add(y),xt.registerWorktopSurface({id:"counter",tier:B,worktopMesh:W,backMeshes:[...j,pt,Q],standSide:"front",standClearance:.16,lateralOffset:-.38})}const Re=[],Ze=[],Ye=[],Ee=[],Qt=[];function Qe(M,B){const y=new oe;y.position.set(-3.35,ut,.78);const W=B===0?jt:Mt,j=B===0?1.48:1.66,q=B===0?.84:.98;for(const[ue,Ce]of[[-j/2+.11,-q/2+.1],[j/2-.11,-q/2+.1],[-j/2+.11,q/2-.1],[j/2-.11,q/2-.1]])y.add(ht(.044,.03,.7,8,V,ue,.35,Ce));y.add(O(j-.2,.09,q-.2,V,0,.65,0,!1)),St(y,0,0,0,j*.56,q*.58,.45);const pt=O(j,.075,q,W,0,.72,0);pt.userData.station="table_serve",ao.push(pt),y.add(pt);const Pt=re(M,-4.46,ut,.78,Math.PI/2,B===0),ot=re(M,-4.53,ut,.81,Math.PI/2-.12,B===0);ot.group.visible=!1,Re.push(Pt.group),Ze.push(ot.group);const Q=re(M,-2.24,ut,.78,-Math.PI/2,B===0),mt=re(M,-2.17,ut,.81,-Math.PI/2+.12,B===0);if(mt.group.visible=!1,Ye.push(Q.group),Ee.push(mt.group),B>=1){const ue=new Ut(new yn(2.55,1.55),st);ue.rotation.x=-Math.PI/2,ue.position.set(.05,.018,-.72),y.add(ue)}const Ft=y.children.length;if(B===2){y.add(O(.56,.015,q+.04,S,0,.765,0,!1)),y.add(O(.56,.18,.015,S,0,.67,q/2+.015,!1)),y.add(O(.56,.18,.015,S,0,.67,-q/2-.015,!1)),y.add(ht(.07,.105,.22,12,ne,.16,.87,-.05));const ue=new Ut(new en(.02,8,6),Vt);ue.position.set(.16,.99,-.05),y.add(ue);const Ce=ht(.014,.024,.12,8,ne,.27,.91,-.05,!1);Ce.rotation.z=-.8,y.add(Ce);const tn=new Ut(new Vn(.06,.012,6,10,Math.PI),Vt);tn.position.set(.07,.88,-.05),tn.rotation.z=Math.PI/2,y.add(tn),y.add(O(.38,.025,.24,jt,-.26,.775,.06));const un=new Ut(new en(.13,10,8),Ot(null,12221506,.92,0));un.scale.set(1.35,.65,.88),un.position.set(-.26,.84,.06),un.castShadow=!0,y.add(un),y.add(ht(.085,.055,.06,12,ce,.44,.79,.16,!1)),y.add(ht(.085,.055,.06,12,ce,-.54,.79,-.14,!1)),y.add(O(.16,.05,.11,Tt,.1,.79,.24,!1)),y.add(O(.24,.015,.03,bt,-.04,.775,.18,!1)),y.add(ht(.042,.038,.08,10,ne,.56,.8,-.08,!1)),y.add(ht(.042,.038,.08,10,ee,-.58,.8,.14,!1))}M.add(y);const te=B===2?y.children.slice(Ft):[],ie=[pt,...te,Ct];xt.registerSeatSurface({id:"table_seat_left",tier:B,seatMesh:ot.seatMesh,backMeshes:ot.backMeshes,tableTopMeshes:ie,tableMesh:pt,tuckFraction:.24,defaultHipOffset:.465,zBias:.14}),xt.registerSeatSurface({id:"table_seat_right",tier:B,seatMesh:mt.seatMesh,backMeshes:mt.backMeshes,tableTopMeshes:ie,tableMesh:pt,tuckFraction:.24,defaultHipOffset:.465,zBias:.14})}function Te(M,B){const y=new oe;y.position.set(5.35,ut,.8);let W;if(B===0){for(const pt of[-.62,.62]){const Pt=O(.08,.78,.08,jt,-.28,.38,pt);Pt.rotation.z=-.16,y.add(Pt);const ot=O(.08,.78,.08,jt,.28,.38,pt);ot.rotation.z=.16,y.add(ot)}const j=O(.92,.08,1.78,jt,0,.76,0);j.userData.station="workbench",E.push(j),y.add(j),W=j;const q=O(.06,1.15,.24,Mt,-.58,.52,-.35);q.rotation.z=.32,y.add(q),y.add(O(.48,.24,.26,kt,-.35,.12,.55)),y.add(O(.22,.04,.03,Vt,-.35,.26,.55,!1))}else{for(const[ot,Q]of[[-.4,-.82],[.4,-.82],[-.4,.82],[.4,.82]])y.add(O(.1,.82,.1,V,ot,.41,Q));y.add(O(.84,.06,1.66,Mt,0,.22,0)),St(y,0,0,0,.68,1.12,.52);const j=O(1.06,.1,2.02,se,0,.84,0);j.userData.station="workbench",E.push(j),y.add(j),W=j,y.add(O(.18,.16,.28,Vt,-.56,.79,.58));const q=ht(.016,.016,.28,8,Vt,-.68,.79,.58,!1);q.rotation.x=Math.PI/2,y.add(q);const pt=new oe;pt.add(O(.12,.02,.55,bt,-.15,.9,-.25,!1)),pt.add(O(.1,.05,.14,V,-.15,.91,-.54));const Pt=ht(.018,.018,.28,6,Mt,.12,.91,.35,!1);if(Pt.rotation.z=Math.PI/2,pt.add(Pt),pt.add(O(.09,.09,.14,V,.26,.92,.35)),y.add(pt),Qt.push(pt),B===1){const ot=ht(.07,.07,.18,10,new Ne({color:16762990}),.22,1,-.72,!1);y.add(ot),y.add(ht(.09,.11,.04,10,wt,.22,.91,-.72,!1)),y.add(ht(.04,.11,.06,10,wt,.22,1.11,-.72,!1)),$t(y,.22,1.02,-.72,1.05),gt(M,5.1,ut+1.25,.15,16757076,3.2,6.8,.2,"workshop",1,ot),y.add(O(.32,.18,.36,Tt,.06,.98,.08)),y.add(O(.28,.04,.32,jt,.06,1.08,.08,!1)),y.add(ht(.055,.06,.11,10,kt,-.22,.94,.44,!1));for(const[mt,Ft,te]of[[-.82,.42,.4],[-.94,-.14,1.2],[-.76,.84,2.1],[-1.1,.26,.8]]){const ie=new Ut(new Vn(.042,.013,5,8,Math.PI*1.4),jt);ie.rotation.x=Math.PI/2,ie.rotation.z=te,ie.position.set(mt,.018,Ft),y.add(ie)}const Q=O(.92,.02,1.56,Nt,-.95,.012,.12,!1,!0);y.add(Q),y.add(O(.4,.1,1.15,jt,.08,.3,-.05));for(let mt=0;mt<3;mt++){const Ft=O(.06,1.08,.22,Mt,6.02+mt*.1,ut+.52,1.9);Ft.rotation.x=-.22,M.add(Ft)}M.add(O(.06,.84,1.62,V,6.35,ut+1.46,.8)),M.add(O(.07,.72,1.48,jt,6.33,ut+1.46,.8,!1));for(let mt=0;mt<4;mt++){const Ft=.28+mt*.34;M.add(O(.04,.36,.06,Vt,6.27,ut+1.46,Ft,!1)),M.add(O(.05,.11,.13,Mt,6.27,ut+1.62,Ft,!1))}}else{const ot=new oe;ot.position.set(.05,.89,.08),ot.rotation.y=-.35,ot.add(O(.28,.28,.26,Tt,0,.14,0));const Q=O(.24,.03,.34,V,-.09,.32,0);Q.rotation.z=.6,ot.add(Q);const mt=O(.24,.03,.34,V,.09,.32,0);mt.rotation.z=-.6,ot.add(mt);const Ft=ht(.045,.045,.03,10,Vt,-.14,.16,0,!1);Ft.rotation.z=Math.PI/2,ot.add(Ft),y.add(ot),y.add(ht(.09,.11,.04,10,wt,.26,.91,-.72));const te=ht(.018,.018,.42,8,wt,.26,1.11,-.72);te.rotation.z=.22,y.add(te);const ie=ht(.05,.16,.14,12,wt,.12,1.28,-.68);ie.rotation.z=.45,y.add(ie);const ue=new Ut(new en(.06,8,6),new Ne({color:16765562}));ue.position.set(.11,1.23,-.66),y.add(ue),gt(M,5.15,ut+1.48,.2,16758876,4,7.8,.12,"workshop",2,ue),$t(y,.11,1.22,-.66,1.25),y.add(ht(.055,.065,.12,10,kt,-.22,.95,.42,!1)),y.add(ht(.008,.018,.12,6,wt,-.22,1.06,.42,!1)),y.add(ht(.06,.06,.11,10,vt,.26,.94,.48,!1));for(const[tn,un,Fs]of[[-.85,.45,.4],[-.95,-.15,1.2],[-.75,.88,2.1],[-1.15,.22,.8],[-.82,-.65,1.7]]){const qe=new Ut(new Vn(.045,.014,5,8,Math.PI*1.4),jt);qe.rotation.x=Math.PI/2,qe.rotation.z=Fs,qe.position.set(tn,.018,un),y.add(qe)}const Ce=new Ut(new Vn(.16,.038,7,14),jt);Ce.rotation.x=Math.PI/2,Ce.position.set(-.78,.04,-.92),y.add(Ce),y.add(O(.46,.22,.28,Mt,-.82,.11,.92)),y.add(O(.05,.28,.05,Vt,-.72,.24,.88,!1));for(let tn=0;tn<3;tn++){const un=O(.06,1.15,.22,Mt,6.02+tn*.1,ut+.54,1.9);un.rotation.x=-.22,M.add(un)}y.add(O(.42,.12,1.2,jt,.1,.31,-.1)),y.add(ht(.08,.08,.18,10,kt,-.22,.34,.45)),y.add(ht(.075,.075,.16,10,vt,-.22,.33,.65)),M.add(O(.06,.96,1.88,V,6.35,ut+1.48,.8)),M.add(O(.07,.84,1.74,jt,6.33,ut+1.48,.8,!1));for(let tn=0;tn<5;tn++){const un=.16+tn*.32;M.add(O(.04,.42,.06,Vt,6.27,ut+1.48,un,!1)),M.add(O(.05,.12,.14,Mt,6.27,ut+1.66,un,!1))}}}M.add(y),xt.registerWorktopSurface({id:"workbench",tier:B,worktopMesh:W,frontMeshes:[Gt],standSide:"left",standClearance:.36,lateralOffset:.3,minStandZ:.96})}function Nn(M){const B=new oe;B.position.set(.55,ut,-.12),St(B,0,0,0,.72,.36,.48),B.add(O(1.12,.44,.48,Xt,0,.22,0));const y=O(1.18,.06,.52,Mt,0,.46,0);B.add(y),B.add(O(.06,.2,.48,Xt,-.54,.54,0)),B.add(O(.06,.2,.48,Xt,.54,.54,0));for(const q of[.72,.86])B.add(ht(.052,.055,.28,8,Nt,q,.14,.06)),B.add(O(.09,.07,.16,Nt,q,.035,.11,!1));M.add(B),M.add(O(.92,.12,.05,V,.35,ut+1.28,-.46));for(let q=0;q<4;q++){const pt=ht(.016,.016,.09,6,wt,.02+q*.22,ut+1.26,-.42,!1);pt.rotation.x=Math.PI/2,M.add(pt)}M.add(O(.44,.58,.05,V,1.15,ut+1.32,-.46)),M.add(O(.34,.46,.06,Me,1.15,ut+1.32,-.45,!1)),M.add(O(.28,.62,.1,Nt,.06,ut+.96,-.38)),M.add(O(.11,.48,.06,kt,.32,ut+1.02,-.37,!1));const W=ht(.18,.18,.02,12,Tt,.66,ut+1.24,-.36,!1);W.rotation.x=Math.PI/2,M.add(W);const j=ht(.09,.1,.08,10,Tt,.66,ut+1.24,-.32,!1);j.rotation.x=Math.PI/2,M.add(j),M.add(O(1.15,.02,.58,jt,2.9,ut+.015,1.65,!1)),xt.registerWorktopSurface({id:"hall_storage",tier:2,worktopMesh:y,frontMeshes:[Kt],standSide:"front",standClearance:.88,lateralOffset:.16,minStandZ:.96})}function ri(M,B){const y=new oe;if(y.position.set(4.7,ut,-3.05),B===0){const W=O(1.92,.13,.96,yt,0,.065,0);W.userData.station="bed",Y.push(W),y.add(W),y.add(O(.9,.06,.98,Nt,-.45,.15,0));const j=new Ut(new en(.24,10,8),ce);j.scale.set(.85,.32,1.4),j.position.set(.68,.17,0),y.add(j)}else if(B===1){for(const[pt,Pt,ot]of[[-1.02,-.58,.62],[-1.02,.58,.62],[1.02,-.58,.98],[1.02,.58,.98]])y.add(O(.09,ot,.09,V,pt,ot/2,Pt));y.add(O(2.04,.18,1.16,Mt,0,.32,0)),y.add(O(.08,.62,1.16,Mt,1.02,.64,0));const W=O(1.92,.18,1.08,ce,0,.48,0);W.userData.station="bed",Y.push(W),y.add(W),y.add(O(1.42,.2,1.12,Nt,-.25,.51,0));const j=new Ut(new en(.26,10,8),ce);j.scale.set(.82,.38,1.45),j.position.set(.68,.62,0),y.add(j),y.add(O(.48,.48,.48,jt,-1.45,.24,-.35));const q=ht(.07,.08,.18,10,new Ne({color:16766346}),-1.45,.58,-.35,!1);y.add(q),gt(M,3.25,ut+.85,-3.2,16760166,2.3,6,.08,"bedroom",1,q)}else{for(const[Ft,te,ie]of[[-1.08,-.62,.72],[-1.08,.62,.72],[1.08,-.62,1.12],[1.08,.62,1.12]]){y.add(ht(.048,.052,ie,8,V,Ft,ie/2,te));const ue=new Ut(new en(.065,8,6),wt);ue.position.set(Ft,ie+.05,te),y.add(ue)}y.add(O(2.14,.2,1.24,Mt,0,.34,0)),y.add(O(.09,.72,1.22,Mt,1.08,.72,0));const W=ht(.48,.48,.09,14,Mt,1.08,1.02,0);W.rotation.z=Math.PI/2,W.scale.set(.45,1,1.15),y.add(W),y.add(O(.08,.38,1.22,Mt,-1.08,.52,0)),St(y,0,0,0,1.25,.78,.52),y.add(O(2.02,.22,1.14,ce,0,.52,0));const j=O(1.52,.24,1.22,P,-.24,.56,0);j.userData.station="bed",Y.push(j),y.add(j),y.add(O(.48,.26,1.26,d,-.78,.57,0));for(const Ft of[-.28,.28]){const te=new Ut(new en(.24,10,8),ce);te.scale.set(.85,.42,1.1),te.position.set(.72,.68,Ft),y.add(te)}y.add(O(.54,.56,.52,Mt,-1.48,.28,-.34)),y.add(O(.44,.16,.03,Tt,-1.48,.4,-.07,!1));const q=new Ut(new en(.022,8,6),wt);q.position.set(-1.48,.4,-.04),y.add(q),y.add(ht(.04,.075,.2,10,ee,-1.48,.66,-.34));const pt=ht(.11,.2,.22,14,new Ne({color:16769180}),-1.48,.84,-.34,!1);y.add(pt),gt(M,3.25,ut+1.05,-3.15,16760166,3.8,7.6,.08,"bedroom",2,pt),$t(y,-1.48,.84,-.34,1.25),y.add(ht(.04,.036,.075,10,ne,-1.32,.6,-.18,!1)),y.add(O(.2,.025,.14,ce,-1.62,.575,-.18,!1));const Pt=new oe;Pt.position.set(2.85,ut,-3.88),Pt.add(O(1.22,.96,.32,Mt,0,.48,0)),Pt.add(O(1.3,.06,.36,V,0,.98,0));const ot=[10108466,4943487,13079110,6061138,8211554,12085306,4152171];for(const Ft of[.28,.66]){Pt.add(O(1.12,.04,.28,V,0,Ft-.12,.02,!1));for(let te=0;te<9;te++){const ie=.2+te*7%4*.025;Pt.add(O(.09,ie,.22,Ot(null,ot[te%ot.length],.9,0),-.46+te*.115,Ft-.1+ie/2,.04,!1))}}M.add(Pt);const Q=new Ut(new yn(2,1.25),J);Q.rotation.x=-Math.PI/2,Q.position.set(4.15,ut+.018,-1.65),M.add(Q),M.add(ht(.055,.075,.18,10,ne,3.22,ut+1.09,-3.86,!1));const mt=new Ut(new oi(.11,0),Ot(null,14195778,.9,0));mt.position.set(3.22,ut+1.24,-3.86),M.add(mt),M.add(O(.52,.64,.04,z,2.85,ut+1.66,-4.06,!0,!1,!1))}M.add(y)}function vn(M,B){const y=new oe;y.position.set(1.35,ut,-3.45);for(const[j,q]of[[-.58,-.26],[.58,-.26],[-.58,.26],[.58,.26]])y.add(ht(.036,.024,.72,8,V,j,.36,q));y.add(O(1.24,.12,.58,Mt,0,.65,0));const W=O(1.36,.06,.68,V,0,.74,0);if(W.userData.station="radio",H.push(W),y.add(W),B===1){const j=O(.42,.24,.24,Nt,-.18,.89,-.05);j.userData.station="radio",H.push(j),y.add(j);const q=new Ne({color:15119450});m.push(q),y.add(O(.16,.08,.02,q,-.18,.91,.08,!1,!1,!1)),y.add(O(.24,.03,.3,ce,.32,.785,.06))}else{y.add(O(.54,.32,.28,V,-.22,.93,-.08)),y.add(O(.46,.04,.24,Mt,-.22,1.1,-.08,!1));const j=new Ne({color:16762467});m.push(j);const q=O(.24,.1,.02,j,-.22,.97,.07,!1,!1,!1);q.userData.station="radio",H.push(q),y.add(q);for(const Pt of[-.36,-.08]){const ot=ht(.026,.026,.03,8,wt,Pt,.86,.07,!1);ot.rotation.x=Math.PI/2,y.add(ot)}const pt=ht(.008,.012,.68,6,Vt,-.44,1.38,-.14,!1);pt.rotation.z=.12,y.add(pt),y.add(O(.38,.03,.28,ce,.3,.785,.06)),y.add(ht(.032,.038,.06,8,wt,.54,.8,-.08,!1)),re(M,1.35,ut,-2.55,Math.PI)}M.add(y)}function mi(M,B,y,W){const j=new oe;j.position.set(B,y,W),j.add(O(.56,.44,.48,jt,0,.22,0));const q=O(.42,.34,.4,V,.46,.17,.18);q.rotation.y=.35,j.add(q);const pt=ht(.09,.09,.85,10,yt,-.34,.38,-.12);pt.rotation.z=.28,j.add(pt),M.add(j)}function He(M,B,y,W,j){const q=new oe;q.position.set(B,0,y),q.add(ht(.24,.3,.16,8,tt,0,.08,0)),q.add(O(.18,2.55,.18,V,0,1.4,0));const pt=O(.12,.85,.12,Mt,.32,.48,0);pt.rotation.z=.68,q.add(pt);const Pt=new Ut(new Wi(.17,.16,4),V);Pt.position.set(0,2.75,0),q.add(Pt),q.add(O(.76,.055,.055,Vt,-.38,2.46,0));const ot=new Ut(new Vn(.22,.022,6,14,Math.PI*.85),Vt);ot.position.set(-.24,2.24,0),ot.rotation.z=.15,q.add(ot);const Q=-.68;q.add(ht(.015,.015,.16,6,Vt,Q,2.36,0,!1));const mt=new Ut(new Wi(.23,.18,4),qt);mt.position.set(Q,2.24,0),q.add(mt);const Ft=ht(.16,.12,.32,4,new Ne({color:16765562}),Q,2.02,0,!1);Ft.rotation.y=Math.PI/4,q.add(Ft);const te=ht(.14,.09,.08,4,Vt,Q,1.84,0,!1);if(te.rotation.y=Math.PI/4,q.add(te),W){q.add(O(.78,.3,.44,kt,-.38,.15,.24));const ie=Ot(null,4943420,.94,0),ue=Ot(null,13187890,.88,0);for(const[Ce,tn]of[[-.6,.24],[-.38,.22],[-.16,.26],[-.48,.34],[-.26,.16]]){const un=new Ut(new oi(.14,1),ie);un.position.set(Ce,.34,tn),q.add(un);const Fs=new Ut(new oi(.075,0),ue);Fs.position.set(Ce,.46,tn),q.add(Fs)}}M.add(q),gt(M,B-.68,2.02,y,16757324,W?4.8:2.8,W?10:7,.22,"yard",j,Ft)}function Pn(M,B,y){const W=new oe;W.position.set(B,0,y),St(W,0,0,0,1.15,1.05,.52);const j=ht(.86,.92,.92,14,N,0,.46,0);j.userData.station="well",$.push(j),W.add(j),W.add(ht(.94,.94,.12,14,tt,0,.95,0)),W.add(ht(.72,.72,.06,12,Ot(null,2504770,.35,.05),0,.98,0,!1));for(const Q of[-.74,.74])W.add(O(.12,1.48,.12,V,Q,1.66,0));const q=O(1.88,.08,.98,it,0,2.52,-.38);q.rotation.x=-.62,W.add(q);const pt=O(1.88,.08,.98,it,0,2.52,.38);pt.rotation.x=.62,W.add(pt);const Pt=ht(.06,.06,1.48,10,Mt,0,1.72,0);Pt.rotation.z=Math.PI/2,W.add(Pt),W.add(ht(.014,.014,.46,6,jt,0,1.46,0,!1));const ot=ht(.18,.14,.28,10,Mt,0,1.18,0);ot.userData.station="well",$.push(ot),v.push({mesh:ot,baseY:1.18}),W.add(ot),M.add(W)}function Ln(M,B,y){const W=new oe;W.position.set(B,0,y),W.add(O(.62,.46,.52,Mt,0,.23,0));const j=O(.5,.38,.46,jt,-.45,.19,.32);j.rotation.y=.38,W.add(j);const q=new Ut(new en(.28,10,8),Ot(null,11046760,.96,0));q.scale.set(.95,1.15,.95),q.position.set(.45,.28,.24),q.castShadow=!0,W.add(q),W.add(ht(.14,.16,.52,12,bt,.78,.26,-.1)),W.add(ht(.09,.12,.14,10,bt,.78,.58,-.1)),M.add(W)}{const M=_n.kitchen[0];C(M,"./sprites/props/window-base.webp",-3.55,ut+1.48,-4.06,1.18,1.38,0),Jt(M,0),xe(M,0),Qe(M,0),mi(M,-5.25,ut,.95)}{const M=_n.kitchen[1];C(M,"./sprites/props/window-base.webp",-3.55,ut+1.48,-4.06,1.18,1.38,0),Jt(M,1),xe(M,1),Qe(M,1)}{const M=_n.kitchen[2];C(M,"./sprites/props/window-t2.webp",-3.55,ut+1.48,-4.06,1.24,1.44,0),Jt(M,2),xe(M,2),Qe(M,2),M.add(O(.05,.05,1.35,Vt,-6.34,ut+1.65,-2.55,!1));for(let y=0;y<3;y++){const W=-2.95+y*.4,j=ht(.14-y*.015,.14-y*.015,.03,12,qt,-6.3,ut+1.38,W,!1);j.rotation.z=Math.PI/2,M.add(j),M.add(O(.03,.22,.03,Vt,-6.3,ut+1.54,W,!1))}for(const[y,W]of[[-5.75,-4.04],[-5.45,-4.04]]){const j=new Ut(new Wi(.09,.34,7),Nt);j.position.set(y,ut+1.72,W),M.add(j)}M.add(O(.24,.05,.95,Mt,-6.24,ut+1.15,-2.6)),[13191736,14393404,6061128,4943490].forEach((y,W)=>{M.add(ht(.045,.048,.13,8,Ot(null,y,.5,.05),-6.24,ut+1.24,-2.9+W*.2,!1))}),M.add(O(.56,.68,.04,z,-1.05,ut+1.62,-4.06,!0,!1,!1)),M.add(ht(.11,.13,.06,12,ee,-1.15,ut+.03,-2.75,!1)),M.add(ht(.11,.13,.06,12,ne,-.88,ut+.03,-2.68,!1)),M.add(O(.45,.02,.85,jt,-6.05,ut+.015,-.8,!1))}Kt.position.set(.55,ut+.48,-.14),Kt.add(O(.38,.22,.28,Tt,-.14,.11,0)),Kt.add(O(.4,.04,.3,V,-.14,.23,0));const Je=new oe;Je.position.set(.24,0,.02),Je.rotation.y=-.35,Je.add(O(.22,.24,.2,vt,0,.12,0));const hn=O(.2,.03,.26,V,-.07,.27,0);hn.rotation.z=.58,Je.add(hn);const Ds=O(.2,.03,.26,V,.07,.27,0);Ds.rotation.z=-.58,Je.add(Ds),Kt.add(Je),Kt.visible=!1,e.add(Kt);function gi(M){Kt.visible=M}Gt.position.set(5.35,ut+.895,.8),e.add(Gt);const Is={wood:new oe,electronics:new oe,textile:new oe,items:new oe};for(const M of Object.values(Is))M.visible=!1,Gt.add(M);const lh=Ot(i.woodFurniture,14728582,.9,0),df=Ot(null,3107653,.7,.05),Ca=Ot(null,13073221,.5,.35),ch=Ot(null,9321266,.98,0),ff=Ot(null,14206880,.98,0),pf=Ot(null,15853256,.9,0),mf=Ot(null,8014376,.9,0),gf=Ot(null,9276036,.95,0),_f=new Ne({color:16762990}),vf=new Ne({color:16751164});{const M=Is.wood;M.add(O(.34,.035,.9,lh,-.22,.018,-.05)),M.add(O(.3,.035,.82,jt,-.2,.053,-.02)),M.add(O(.26,.035,.7,lh,-.18,.088,0));const B=ht(.016,.018,.34,6,Mt,.2,.02,.42,!1);B.rotation.x=Math.PI/2,M.add(B),M.add(O(.06,.05,.16,Vt,.2,.025,.6,!1)),M.add(O(.1,.018,.5,bt,.22,.012,-.42,!1)),M.add(O(.09,.04,.13,V,.22,.022,-.7,!1))}{const M=Is.electronics;M.add(O(.42,.02,.34,df,-.12,.01,.02));for(const[j,q]of[[-.22,-.06],[-.08,.08],[0,-.04],[-.16,.1]])M.add(O(.05,.035,.04,Vt,j,.035,q,!1));M.add(ht(.035,.035,.06,10,Ca,-.02,.04,.12,!1)),M.add(O(.2,.12,.16,Mt,.26,.06,-.36)),M.add(ht(.045,.045,.02,12,wt,.26,.125,-.36,!1));const B=new Ut(new Vn(.06,.018,6,14),Ca);B.rotation.x=Math.PI/2,B.position.set(.24,.02,.3),M.add(B);const y=ht(.018,.022,.3,8,bt,.2,.025,.02,!1);y.rotation.x=Math.PI/2,y.rotation.z=.5,M.add(y);const W=ht(.006,.012,.08,6,vf,.1,.025,-.12,!1);W.rotation.x=Math.PI/2,W.rotation.z=.5,M.add(W);for(const[j,q,pt]of[[-.3,.3,11549230],[-.26,.36,2899536],[-.2,.32,13937722]]){const Pt=ht(.008,.008,.22,5,Ot(null,pt,.8,0),j,.012,q,!1);Pt.rotation.x=Math.PI/2,Pt.rotation.z=j*3,M.add(Pt)}}{const M=Is.textile;M.add(O(.46,.04,.4,ch,-.14,.02,-.02)),M.add(O(.42,.035,.36,ch,-.13,.057,-.01)),M.add(O(.36,.03,.3,ff,-.12,.09,0)),M.add(ht(.05,.05,.12,12,pf,.24,.06,.32,!1)),M.add(ht(.065,.065,.012,12,Mt,.24,.006,.32,!1)),M.add(ht(.065,.065,.012,12,Mt,.24,.12,.32,!1)),M.add(ht(.045,.045,.1,12,Ca,.26,.05,-.36,!1));const B=O(.025,.008,.22,bt,.2,.008,-.02,!1);B.rotation.y=.25,M.add(B);const y=O(.025,.008,.22,bt,.24,.008,-.02,!1);y.rotation.y=-.25,M.add(y)}{const M=Is.items;M.add(ht(.085,.1,.03,10,wt,-.12,.015,0,!1)),M.add(ht(.07,.07,.16,10,_f,-.12,.11,0,!1)),M.add(ht(.05,.09,.05,10,wt,-.12,.215,0,!1));const B=new Ut(new Vn(.06,.008,5,12,Math.PI),wt);B.position.set(-.12,.24,0),M.add(B);for(const[W,j]of[[.36,.2],[.46,-.35]]){const q=O(.5,.012,.06,mf,.12,.008,W,!1);q.rotation.y=j,M.add(q)}M.add(O(.12,.035,.3,gf,.22,.018,-.34,!1));const y=O(.035,.01,.26,bt,.22,.04,-.36,!1);y.rotation.y=.15,M.add(y),M.add(O(.03,.025,.1,V,.25,.04,-.2,!1))}const os=new oe;os.visible=!1,e.add(os);const xf=Ot(i.woodFurniture,15123594,.92,0);Ot(null,14135930,.96,0);function Us(M,B,y,W,j=1){const q=new Ut(new Vn(.038*j,.011*j,5,8,Math.PI*1.45),xf);q.rotation.x=Math.PI/2,q.rotation.z=W,q.position.set(M,B,y),os.add(q)}Us(4.98,ut+.905,1.55,.5,1.05),Us(5.08,ut+.905,1.42,1.7,.85),Us(4.9,ut+.905,1.68,2.4,.75),Us(4.42,ut+.028,1.22,.3,1.1),Us(4.28,ut+.028,.98,1.4,.9),Us(4.52,ut+.028,1.42,2.2,.8);const Pa=new Ut(new ma(.16,12),new Ne({color:14267772,transparent:!0,opacity:.38,depthWrite:!1}));Pa.rotation.x=-Math.PI/2,Pa.position.set(4.4,ut+.022,1.18),os.add(Pa);const La=new Ut(new ma(.11,12),new Ne({color:14729354,transparent:!0,opacity:.34,depthWrite:!1}));La.rotation.x=-Math.PI/2,La.position.set(5,ut+.898,1.52),os.add(La);let hh=!1,uh=!1;function Mf(M){hh=M,M?(uh=!0,os.visible=!0):uh&&(os.visible=!0)}function yf(M,B){for(const[y,W]of Object.entries(Is))W.visible=B&&y===M}const Ns=new Map,dh=new I,fh=new Yt;Ns.set("workbench",{id:"workbench",state:null,apply(){this.state=null;for(const M of Qt)M.visible=!0},update(){}});function ph(M,B,y){const W=new oe;W.visible=!1,e.add(W);const j=new eo(t,{eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6}},"eat",1.88,i.contactShadow,.54);j.group.visible=!1,W.add(j.group);const q=new eo(t,{eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8}},"eat",1.92,i.contactShadow,.54);q.group.visible=!1,W.add(q.group);const pt=Pt=>{const ot=xt.getSeat(M);if(ot){if(!Pt){er(ot,j,!1),er(ot,q,!1);return}Pt.occupant==="player"?(er(ot,q,!1),er(ot,j,!0,{hipOffset:.465,extraTuckX:.04,extraZ:.1})):(er(ot,j,!1),er(ot,q,!0,{hipOffset:.625,extraTuckX:.02,backrestRevealX:.3,extraZ:0}))}};Ns.set(M,{id:M,state:null,apply(Pt){const ot=Pt!==null;for(const Q of B)Q.visible=!ot;for(const Q of y)Q.visible=ot;if(W.visible=ot,!Pt){j.group.visible=!1,q.group.visible=!1,pt(null);return}Pt.occupant==="player"?(j.group.visible=!0,q.group.visible=!1,j.setAnim("eat")):(j.group.visible=!1,q.group.visible=!0,q.setAnim("eat")),pt(Pt)},update(Pt,ot,Q){if(!this.state)return;const mt=this.state.occupant==="player"?j:q;mt.group.getWorldPosition(dh);const Ft=Q(dh,fh);mt.setLighting(fh,Ft,Pt),mt.update(Pt,ot)}})}ph("table_seat_left",Re,Ze),ph("table_seat_right",Ye,Ee);function Sf(M,B){return M===B?!0:!M||!B?!1:M.occupant===B.occupant&&(M.variant??"")===(B.variant??"")}function bf(M,B){const y=M==="table_seat"?"table_seat_left":M,W=Ns.get(y);W&&(Sf(W.state,B)||(W.state=B?{occupant:B.occupant,variant:B.variant}:null,W.apply(W.state)))}function Ef(){const M={};for(const[B,y]of Ns.entries())M[B]=y.state?{occupant:y.state.occupant,variant:y.state.variant}:null;return M}function wf(M,B,y){for(const W of Ns.values())W.state&&W.update(M,B,y)}{const M=_n.workshop[0];Te(M,0),mi(M,.65,ut,1.1)}{const M=_n.workshop[1];Te(M,1),M.add(O(1.06,.44,.46,Xt,.55,ut+.22,-.15));const B=O(1.12,.06,.5,Mt,.55,ut+.46,-.15);M.add(B),xt.registerWorktopSurface({id:"hall_storage",tier:1,worktopMesh:B,frontMeshes:[Kt],standSide:"front",standClearance:.92,lateralOffset:.16,minStandZ:.96}),M.add(O(.84,.1,.05,V,.52,ut+1.24,-.46));for(const y of[1.22,1.36])M.add(ht(.05,.052,.26,8,Nt,y,ut+.13,-.08))}{const M=_n.workshop[2];Te(M,2),Nn(M)}{const M=_n.bedroom[0];C(M,"./sprites/props/window-base.webp",1.3,ut+1.48,-4.06,1.16,1.36,0),C(M,"./sprites/props/window-base.webp",4.6,ut+1.48,-4.06,1.16,1.36,0),C(M,"./sprites/props/window-base.webp",6.36,ut+1.38,-2.3,1.08,1.28,-Math.PI/2),ri(M,0),mi(M,.75,ut,-3.3)}{const M=_n.bedroom[1];C(M,"./sprites/props/window-base.webp",1.3,ut+1.48,-4.06,1.16,1.36,0),C(M,"./sprites/props/window-base.webp",4.6,ut+1.48,-4.06,1.16,1.36,0),C(M,"./sprites/props/window-base.webp",6.36,ut+1.38,-2.3,1.08,1.28,-Math.PI/2),ri(M,1),vn(M,1)}{const M=_n.bedroom[2];C(M,"./sprites/props/window-t2.webp",1.3,ut+1.48,-4.06,1.22,1.42,0),C(M,"./sprites/props/window-t2.webp",4.6,ut+1.48,-4.06,1.22,1.42,0),C(M,"./sprites/props/window-t2.webp",6.36,ut+1.38,-2.3,1.12,1.32,-Math.PI/2),ri(M,2),vn(M,2)}{const M=_n.yard[1];He(M,1.15,5.2,!1,1),M.add(O(1.5,.08,.42,Mt,.5,.44,2.72)),M.add(O(.12,.44,.36,V,-.1,.22,2.72)),M.add(O(.12,.44,.36,V,1.1,.22,2.72));const B=O(1.5,.85,.95,tt,-9.8,.425,-2);B.userData.station="utekok",G.push(B),M.add(B),M.add(ht(.11,.12,1.5,10,Vt,-10.1,1.55,-2.2)),M.add(O(1.6,1.25,1.4,Rt,9.6,.625,-1.8));const y=new Ut(new Wi(1.42,.78,4),it);y.rotation.y=Math.PI/4,y.position.set(9.6,1.62,-1.8),y.castShadow=!0,M.add(y),pi(M,8.2,-.4,0,!1,.92),pi(M,9.3,.1,1,!0,.88),pi(M,10.2,-.6,2,!1,.86),M.add(O(2.1,.35,1.05,V,8.8,.175,4.4)),M.add(O(1.9,.37,.88,Ot(null,4930348,.96,0),8.8,.18,4.4,!1))}{const M=_n.yard[2];He(M,1.15,5.2,!0,2),Pn(M,-9.4,4.6),Ln(M,-3.4,5.3),M.add(O(1.6,.08,.45,Mt,.5,.46,2.75)),M.add(O(1.6,.42,.08,Mt,.5,.72,2.55)),M.add(O(.12,.46,.38,V,-.15,.23,2.75)),M.add(O(.12,.46,.38,V,1.15,.23,2.75));const B=O(2.1,.95,1.35,N,-9.8,.475,-2);B.userData.station="utekok",G.push(B),M.add(B),_t(M,-9.3,1.28,-2,4,.08,1.1,!1,"utekok"),_t(M,-10.1,3.6,-2.2,5,.16,2.2,!0,"utekok"),$t(M,-9.8,.55,-1.25,1.3);const y=O(.45,.25,.05,new Ne({color:16749112}),-9.8,.5,-1.31,!1,!1,!1);M.add(y),gt(M,-9.8,1.1,-1.2,16747318,3.6,7.6,.42,"yard",2,y),M.add(ht(.24,.2,.3,12,qt,-9.3,1.1,-2));for(const[ot,Q]of[[-11,-3.1],[-8.5,-3.1],[-11,-.9],[-8.5,-.9]])M.add(O(.14,2.35,.14,V,ot,1.175,Q));const W=O(3,.16,2.8,it,-9.75,2.4,-2);W.rotation.z=.06,M.add(W),M.add(ht(.13,.14,1.2,10,Vt,-10.1,2.95,-2.2)),M.add(O(2,1.6,1.5,V,-9,.8,-5)),M.add(O(2.3,.15,1.8,it,-9,1.68,-5)),M.add(O(2.2,1.45,1.75,Rt,9.6,.725,-2));const j=new Ut(new Wi(1.9,.92,4),it);j.rotation.y=Math.PI/4,j.position.set(9.6,1.9,-2),j.castShadow=!0,M.add(j);const q=O(.45,.08,.9,Mt,9.6,.25,-.82);q.rotation.x=.45,M.add(q),pi(M,7.8,-.5,0,!1,.96),pi(M,9.1,.2,1,!0,.9),pi(M,10.6,.5,2,!1,.92),pi(M,8.7,.95,3,!0,.86);for(const[ot,Q]of[[8.8,3.6],[9.4,5.4]]){M.add(O(2.3,.4,1.15,V,ot,.2,Q)),M.add(O(2.1,.42,.98,Ot(null,4930348,.96,0),ot,.21,Q,!1));for(let mt=-1;mt<=1;mt++){const Ft=new Ut(new oi(.24,0),Ot(null,6061128,.92,0));Ft.position.set(ot+mt*.65,.52,Q),Ft.scale.set(1.1,.78,1),M.add(Ft)}}for(const ot of[7.8,9.8])M.add(O(.08,1.4,.08,Mt,ot,.7,2.95));M.add(O(2.1,.06,.06,Mt,8.8,1.32,2.95)),M.add(ht(.14,.16,.34,12,bt,7.2,.17,4.1));const pt=ht(.02,.035,.32,8,bt,7.42,.25,4.1,!1);pt.rotation.z=-.8,M.add(pt);for(const[ot,Q,mt]of[[2.85,3.5,.42],[2.45,4.5,.38],[2.75,5.5,.44],[2.25,6.5,.4]])M.add(ht(mt,mt*1.05,.05,9,N,ot,.025,Q,!1));const Pt=[15123277,13193796,15262416,9282768];for(const[ot,Q,mt]of[[-5.6,3.2,0],[-4.9,3.5,1],[5.8,3.3,2],[6.4,3.1,0],[7.3,2.6,3],[-7.2,1.8,0]]){const Ft=new Ut(new oi(.15,0),Nt);Ft.position.set(ot,.08,Q),Ft.scale.set(1.2,.65,1.2),M.add(Ft);const te=new Ut(new oi(.06,0),Ot(null,Pt[mt],.9,0));te.position.set(ot,.17,Q),M.add(te)}for(let ot=0;ot<3;ot++)for(let Q=0;Q<5;Q++){const mt=ht(.055,.058,.48,8,X,-5.8+Q*.13,.12+ot*.11,2.55);mt.rotation.x=Math.PI/2,M.add(mt)}}const wr=new oe;wr.visible=!1,e.add(wr);const Tr=new oe;Tr.position.set(-7.5,.08,6);const lo=new Nd;lo.moveTo(0,0);const Tf=8.4,mh=.38;lo.absarc(0,0,Tf,-mh,mh,!1),lo.lineTo(0,0);const Da=new $c(lo,18);Da.rotateX(-Math.PI/2);const Af=new Ut(Da,new Ne({color:15100482,transparent:!0,opacity:.24,side:Rn,depthWrite:!1}));Tr.add(Af);const Rf=new C0(new Ud(Da),new Xc({color:16027752,transparent:!0,opacity:.75}));Tr.add(Rf),wr.add(Tr);const Cf=new Ne({color:6731992,transparent:!0,opacity:.55,side:Rn,depthWrite:!1});for(const[M,B]of[[-4.8,2.6],[.5,3.3],[6.8,2.8],[-7.2,-1.8]]){const y=new Ut(new oo(.45,.62,18),Cf);y.rotation.x=-Math.PI/2,y.position.set(M,.09,B),wr.add(y)}let gh=!1;function _h(){if(!gh)return;for(const y of bh){const W=xt.getSeat(y.id);if(W){y.standPos.x=W.standPos.x,y.standPos.z=W.standPos.z,y.faceTarget.x=W.faceTarget.x,y.faceTarget.z=W.faceTarget.z;continue}const j=xt.getWorktop(y.id);j&&(y.standPos.x=j.standPos.x,y.standPos.z=j.standPos.z,y.faceTarget.x=j.faceTarget.x,y.faceTarget.z=j.faceTarget.z)}const M=xt.getWorktop("workbench");M&&Gt.position.set(M.worktopCenter.x,M.worktopY+.005,M.worktopCenter.z);const B=xt.getWorktop("hall_storage");B&&Kt.position.set(B.worktopCenter.x,B.worktopY,B.worktopCenter.z);for(const y of["table_seat_left","table_seat_right"]){const W=Ns.get(y);W!=null&&W.state&&W.apply(W.state)}}function Ar(M,B){_n[M].forEach((y,W)=>{y.visible=W===B}),M==="kitchen"?(ae.map=B===0?U:B===1?w:b,ae.needsUpdate=!0,et.map=B===0?L:D,et.needsUpdate=!0,xt.setActiveTierForIds(["counter","stove","table_seat_left","table_seat_right"],B)):M==="bedroom"?(ye.map=B===0?U:B===1?w:F,ye.needsUpdate=!0,ct.map=B===0?L:D,ct.needsUpdate=!0):M==="workshop"&&(k.map=B===0?U:B===1?w:K,k.needsUpdate=!0,At.map=B===0?U:B===1?w:Z,At.needsUpdate=!0,zt.map=B===0?L:D,zt.needsUpdate=!0,xt.setActiveTierForIds(["workbench","hall_storage"],B)),_h()}Ar("kitchen",0),Ar("workshop",0),Ar("bedroom",0),Ar("yard",0);function Pf(M){dt.map=M?i.winterTerrain:i.summerTerrain,dt.needsUpdate=!0,lt.map=M?i.snowFoliage:i.birchFoliage,lt.needsUpdate=!0,ft.map=M?i.snowSpruce:i.spruceFoliage,ft.needsUpdate=!0,it.map=M?i.snowRoof:i.roofShingle,it.needsUpdate=!0,mn.color.setHex(M?14279656:7307854),je.map=M?Xe:he,je.needsUpdate=!0}const co=38,ho=new Float32Array(co*3),vh=new Float32Array(co);for(let M=0;M<co;M++)ho[M*3]=(Math.random()-.5)*11.5,ho[M*3+1]=ut+.5+Math.random()*1.9,ho[M*3+2]=-3.6+Math.random()*5.2,vh[M]=Math.random()*Math.PI*2;const Ia=new nn;Ia.setAttribute("position",new In(ho,3));const xh=new pa({color:16774096,size:.09,transparent:!0,opacity:.55,depthWrite:!1}),Lf=new yc(Ia,xh);e.add(Lf);const uo=18,fo=new Float32Array(uo*3),_i=new Float32Array(uo*3);for(let M=0;M<uo;M++)_i[M*3]=(Math.random()-.5)*18,_i[M*3+1]=.5+Math.random()*1.8,_i[M*3+2]=3+Math.random()*5.5,fo[M*3]=_i[M*3],fo[M*3+1]=_i[M*3+1],fo[M*3+2]=_i[M*3+2];const Ua=new nn;Ua.setAttribute("position",new In(fo,3));const Mh=new pa({color:16770168,size:.16,transparent:!0,opacity:0,blending:la,depthWrite:!1}),Df=new yc(Ua,Mh);e.add(Df);const yh=new Yt,If=new Yt(13124630),Uf=new Yt(16743726),Nf=new Yt(15232040),Ff=new Yt(16753738),Of=new Yt(15119450),zf=new Yt(16773286);Ct.position.set(-3.35,ut+.76,.78),Ct.visible=!1;const Sh=Ot(null,13136942,.75,0),Bf=Ot(null,15918799,.72,.05),Na=new Ut(new en(.145,12,10),ee);Na.scale.set(1,.72,1),Na.position.set(.08,.09,-.06),Ct.add(Na),Ct.add(ht(.11,.11,.03,12,Sh,.08,.16,-.06,!1));for(const[M,B]of[[-.42,.02],[.42,.06]]){Ct.add(ht(.115,.072,.08,12,Bf,M,.042,B)),Ct.add(ht(.095,.095,.018,12,Sh,M,.076,B,!1));const y=O(.16,.016,.026,Mt,M+.08,.09,B+.05,!1);y.rotation.y=.45,y.rotation.z=.18,Ct.add(y)}_t(Ct,-.42,.14,.02,3,.055,.62,!1,"served-meal"),_t(Ct,.08,.22,-.06,3,.062,.72,!1,"served-meal"),_t(Ct,.42,.14,.06,3,.052,.58,!1,"served-meal"),e.add(Ct);function kf(M){Ct.visible=M}function Hf(M){x=M}function Gf(M){T=M,je.color.setRGB(1-M*.65,1-M*.62,1-M*.45),yh.setRGB(1-M*.55,.98-M*.48,.95-M*.3);for(const B of r)B.mesh.material.color.copy(yh);xh.opacity=(1-M)*.52,Mh.opacity=M*.85;for(const B of A)B.material.opacity=M*.55}function Vf(M,B){for(const Q of r)Q.mesh.quaternion.copy(B.quaternion),Q.mesh.position.y=Q.baseY+Math.max(0,Math.sin(M*4.2+Q.phase))*.04;for(const Q of o)Q.group.rotation.z=Math.sin(M*.9+Q.phase)*.018,Q.group.rotation.x=Math.cos(M*.7+Q.phase)*.012;for(const Q of a)Q.group.rotation.z=Math.sin(M*1.3+Q.phase)*.035;for(const Q of s){if(Q.zone!=="workshop"||!Q.glowMesh)continue;const mt=Q.glowMesh.material;Q.glowMesh.userData.baseGlow||(Q.glowMesh.userData.baseGlow=mt.color.clone(),Q.glowMesh.userData.baseScale=Q.glowMesh.scale.x);const Ft=Q.glowMesh.userData.baseGlow,te=Q.glowMesh.userData.baseScale;if(hh){const ie=.5+.5*Math.sin(M*3.4);mt.color.copy(Ft).lerp(new Yt(1,.92,.62),.18+ie*.28),Q.glowMesh.scale.setScalar(te*(1+ie*.08))}else mt.color.copy(Ft),Q.glowMesh.scale.setScalar(te)}const y=x.has("stove"),W=x.has("utekok"),j=x.has("radio"),q=x.has("well");g+=((y?1:0)-g)*.08,p+=((W?1:0)-p)*.08;const pt=.5+.5*Math.sin(M*4.2);c&&c.color.copy(If).lerp(Uf,Math.min(1,g*.82+pt*.18)),u&&u.color.copy(Nf).lerp(Ff,Math.min(1,g*.72+pt*.2));const Pt=x.has("counter");for(const Q of f)Q.mesh.visible=!Pt,Q.mesh.position.y=Q.baseY,Q.mesh.rotation.z=0;for(const Q of h)Q.mesh.position.y=Q.baseY+(g>.05?Math.abs(Math.sin(M*14))*.016*g:0);const ot=j?.45+.55*(.5+.5*Math.sin(M*6.5)):.15;for(const Q of m)Q.color.copy(Of).lerp(zf,ot);for(const Q of v){const mt=Q.baseY+(q?Math.sin(M*3.8)*.16:0);Q.mesh.position.y+=(mt-Q.mesh.position.y)*.12}for(const Q of l){const mt=Q.tag==="base-stove"||Q.tag==="t1-stove"||Q.tag==="t2-stove"||Q.tag==="stove-pot"?g:Q.tag==="utekok"?p:0,Ft=Q.tag==="served-meal"?.22:0,te=(M*(Q.speed+mt*.1)+Q.phase)%1;Q.mesh.position.set(Q.baseX+Math.sin(te*Math.PI*2+Q.phase*6)*.14*te,Q.baseY+te*Q.maxRise*(1+mt*.25),Q.baseZ+Math.cos(te*Math.PI*2+Q.phase*5)*.08*te);const ie=(.65+te*1.35)*(1+mt*.28);Q.mesh.scale.setScalar(ie),Q.mesh.material.opacity=Math.sin(te*Math.PI)*(Q.baseOpacity+mt*.18+Ft)}if(T<.95){const Q=Ia.attributes.position;for(let mt=0;mt<co;mt++)Q.setY(mt,ut+.55+(vh[mt]+M*.08)%1.8);Q.needsUpdate=!0}if(T>.05){const Q=Ua.attributes.position;for(let mt=0;mt<uo;mt++)Q.setXYZ(mt,_i[mt*3]+Math.sin(M*.8+mt*1.7)*.55,_i[mt*3+1]+Math.sin(M*1.5+mt*2.3)*.28,_i[mt*3+2]+Math.cos(M*.7+mt*1.3)*.45);Q.needsUpdate=!0}}const bh=[{id:"counter",zone:"kitchen",minTier:0,label:"Kitchen Counter",actionLabel:()=>"Prepare Meal",activeToast:()=>"Chopping ingredients at the counter",coldMessage:"Kitchen counter",verb:"chop",icon:"chop",standPos:{x:-2.42,z:-2.28},faceTarget:{x:-2.05,z:-3.55},iconPos:{x:-2.15,y:2.45,z:-3.45},hitMeshes:rs,occupantId:null},{id:"stove",zone:"kitchen",minTier:0,label:"Stove",actionLabel:()=>"Prepare Meal",activeToast:M=>M===0?"Cooking over the low stove embers":M===1?"Cooking at the hearth stove":"Cooking at the cozy stove",coldMessage:"Stove embers",verb:"cook",icon:"pot",standPos:{x:-4.22,z:-2.18},faceTarget:{x:-4.75,z:-3.45},iconPos:{x:-4.65,y:2.55,z:-3.35},hitMeshes:ss,occupantId:null},{id:"table_serve",zone:"kitchen",minTier:0,label:"Kitchen Table",actionLabel:()=>"Serve Meal",activeToast:()=>"Meal served on the kitchen table!",coldMessage:"Kitchen table",verb:"warm",icon:"meal",standPos:{x:-3.35,z:-.25},faceTarget:{x:-3.35,z:.78},iconPos:{x:-3.35,y:2.15,z:.78},hitMeshes:ao,occupantId:null},{id:"table_seat_left",zone:"kitchen",minTier:0,label:"Kitchen Chair (Left)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-4.46,z:.78},faceTarget:{x:-3.35,z:.78},iconPos:{x:-4.12,y:2.35,z:.78},hitMeshes:[],occupantId:null},{id:"table_seat_right",zone:"kitchen",minTier:0,label:"Kitchen Chair (Right)",actionLabel:()=>"Sit & Eat",activeToast:()=>"Enjoying a warm meal at the table",coldMessage:"Kitchen chair",verb:"eat",icon:"meal",standPos:{x:-2.24,z:.78},faceTarget:{x:-3.35,z:.78},iconPos:{x:-2.58,y:2.35,z:.78},hitMeshes:[],occupantId:null},{id:"workbench",zone:"workshop",minTier:1,label:"Workbench",actionLabel:()=>"Tinker at Bench",activeToast:()=>"Sawing & crafting at the workbench",coldMessage:"Battered sawhorse — upgrade Workshop to T1 to craft",verb:"tinker",icon:"tools",standPos:{x:4.18,z:1.08},faceTarget:{x:5.25,z:.85},iconPos:{x:5.05,y:2.45,z:.72},hitMeshes:E,occupantId:null},{id:"hall_storage",zone:"workshop",minTier:1,label:"Hallway Chest",actionLabel:()=>"Store Crafted Goods",activeToast:()=>"Storing finished woodworking on the hall chest",coldMessage:"Upgrade Workshop to T1 to store crafted goods",verb:"warm",icon:"tools",standPos:{x:.72,z:1.02},faceTarget:{x:.55,z:-.15},iconPos:{x:.55,y:2.15,z:-.15},hitMeshes:[],occupantId:null},{id:"radio",zone:"bedroom",minTier:1,label:"Vintage Radio",actionLabel:()=>"Tune Radio",activeToast:()=>"Tuning the Swedish shortwave radio",coldMessage:"No radio yet — upgrade Bedroom to T1",verb:"radio",icon:"radio",standPos:{x:1.72,z:-2.42},faceTarget:{x:1.15,z:-3.35},iconPos:{x:1.25,y:2.48,z:-3.35},hitMeshes:H,occupantId:null},{id:"bed",zone:"bedroom",minTier:0,label:"Bed",actionLabel:()=>"Rest by Bed",activeToast:()=>"Taking a quiet breather",coldMessage:"Simple floor mattress",verb:"rest",icon:"rest",standPos:{x:3.35,z:-2.15},faceTarget:{x:4.7,z:-3.05},iconPos:{x:4.4,y:2.15,z:-3},hitMeshes:Y,occupantId:null},{id:"well",zone:"yard",minTier:2,label:"Stone Well",actionLabel:()=>"Draw Water",activeToast:()=>"Drawing fresh water from the stone well",coldMessage:"Upgrade Yard to T2 to build the stone well",verb:"warm",icon:"water",standPos:{x:-7.95,z:4.65},faceTarget:{x:-9.4,z:4.6},iconPos:{x:-9.4,y:3.15,z:4.6},hitMeshes:$,occupantId:null},{id:"utekok",zone:"yard",minTier:1,label:"Outdoor Kitchen",actionLabel:()=>"Cook Outdoors",activeToast:()=>"Simmering soup at the outdoor kitchen",coldMessage:"Upgrade Yard to T1 to build the outdoor kitchen",verb:"cook",icon:"pot",standPos:{x:-8.15,z:-1.65},faceTarget:{x:-9.8,z:-2},iconPos:{x:-9.6,y:2.75,z:-2},hitMeshes:G,occupantId:null}];gh=!0,_h();const Wf={kitchen:new I(-3.5,1,-1),workshop:new I(4.5,1,.8),bedroom:new I(3.2,1,-2.5),yard:new I(.5,.8,5.2)};return{root:e,walkableMeshes:n,anchors:bh,warmLights:s,tacticalGroup:wr,sightConePivot:Tr,setZoneTier:Ar,setSnow:Pf,setNight:Gf,setActiveStations:Hf,setMealServed:kf,setCraftStored:gi,setCraftCategoryProps:yf,setWorkbenchCrafting:Mf,setStationOccupied:bf,getStationStates:Ef,updateStationStates:wf,updateProps:Vf,getSeatSurface:M=>xt.getSeat(M),getWorktopSurface:M=>xt.getWorktop(M),getSurfacesSummary:()=>xt.getDebugSummary(),zoneCenters:Wf}}const jd=["table_seat_left","table_seat_right"];function zn(i){return i==="table_seat"||i==="table_seat_left"||i==="table_seat_right"}const rr={wood:{id:"wood",shortLabel:"Trä",label:"Trä & Snickeri",icon:"🪚",benchPropHint:"Plankor, hammare & såg",animKey:"craft_wood",xp:24,rewardText:"Virke",startToast:"Går till hyvelbänken för att snickra...",workToast:"Hamrar & sågar vid hyvelbänken",carryToast:"Bär färdigt snickeri till hallkistan...",doneToast:"Snickeri klart & undanställt!"},electronics:{id:"electronics",shortLabel:"Elektronik",label:"Elektronik",icon:"📻",benchPropHint:"Kretskort, radiodelar & lödkolv",animKey:"craft_electronics",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att löda elektronik...",workToast:"Löder & kopplar radiodelar vid bänken",carryToast:"Bär den färdiga elektroniken till hallkistan...",doneToast:"Elektronik klar & undanställd!"},textile:{id:"textile",shortLabel:"Kläder",label:"Kläder & Textil",icon:"🧵",benchPropHint:"Vikt ylletyg & trådrulle",animKey:"craft_textile",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att sy kläder...",workToast:"Syr & lappar tyg vid bänken",carryToast:"Bär de färdiga kläderna till hallkistan...",doneToast:"Kläder klara & undanställda!"},items:{id:"items",shortLabel:"Prylar",label:"Prylar & Verktyg",icon:"🏮",benchPropHint:"Lykta, läderremmar & bryne",animKey:"craft_items",xp:24,rewardText:"Virke",startToast:"Går till arbetsbänken för att fixa prylar...",workToast:"Sätter ihop & slipar prylar vid bänken",carryToast:"Bär de färdiga prylarna till hallkistan...",doneToast:"Prylar klara & undanställda!"}},h1=["wood","electronics","textile","items"];function Qd(i){return i==="wood"||i==="electronics"||i==="textile"||i==="items"}function Ko(i,t,e){var c;const n=e==null?void 0:e.tier,s=e==null?void 0:e.anchor,r=(e==null?void 0:e.baseId)??(s==null?void 0:s.baseId)??"bondgarden",o=(e==null?void 0:e.buildingId)??(s==null?void 0:s.buildingId)??((s==null?void 0:s.zone)==="yard"?"yard":"torp");if(n!==void 0&&((c=s==null?void 0:s.animOverrides)!=null&&c[n])){const u=s.animOverrides[n];if(t.has(u))return u}if(n!==void 0){const u=`${r}_${o}_${i}_t${n}`;if(t.has(u))return u}const a=`${o}_${i}`;if(t.has(a))return a;const l=e==null?void 0:e.craftCategory;if(i==="tinker"&&l){if(n!==void 0){const f=`${r}_${o}_craft_${l}_t${n}`;if(t.has(f))return f}const u=`${o}_craft_${l}`;if(t.has(u))return u;const h=`craft_${l}`;if(t.has(h))return h}return i==="chop"&&t.has("chop")?"chop":i==="tinker"&&t.has("craft_wood")?"craft_wood":i==="cook"&&t.has("cook")?"cook":i==="tinker"&&t.has("craft")?"craft":i==="radio"&&t.has("radio")?"radio":i==="eat"&&t.has("eat")?"eat":"idle"}function Wu(i){return i.faceTarget.x<i.standPos.x-.05}function u1(i){const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,34,64,64,60);if(n.addColorStop(0,"rgba(255, 224, 158, 0.42)"),n.addColorStop(1,"rgba(255, 224, 158, 0)"),e.fillStyle=n,e.beginPath(),e.arc(64,64,60,0,Math.PI*2),e.fill(),e.fillStyle="#f6ecd6",e.strokeStyle="#4a321f",e.lineWidth=4.5,e.beginPath(),e.arc(64,58,39,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="rgba(168, 126, 76, 0.45)",e.lineWidth=2,e.beginPath(),e.arc(64,58,33,0,Math.PI*2),e.stroke(),e.lineCap="round",e.lineJoin="round",i==="chop")e.fillStyle="#c89b62",e.strokeStyle="#4a301a",e.lineWidth=3,e.beginPath(),e.roundRect(42,62,44,16,4),e.fill(),e.stroke(),e.fillStyle="#d96b27",e.beginPath(),e.arc(54,62,5,0,Math.PI*2),e.fill(),e.fillStyle="#5c8c42",e.beginPath(),e.arc(64,61,4.5,0,Math.PI*2),e.fill(),e.fillStyle="#cbd2d6",e.strokeStyle="#3b2818",e.beginPath(),e.moveTo(54,54),e.lineTo(79,40),e.lineTo(82,46),e.lineTo(58,59),e.closePath(),e.fill(),e.stroke();else if(i==="meal"){e.fillStyle="#b95c34",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.arc(64,58,20,0,Math.PI),e.closePath(),e.fill(),e.stroke(),e.fillStyle="#e09b4a",e.beginPath(),e.ellipse(64,58,19,6,0,0,Math.PI*2),e.fill(),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=2.8;for(const r of[56,65,73])e.beginPath(),e.moveTo(r,48),e.quadraticCurveTo(r-3,41,r+2,35),e.stroke()}else if(i==="pot"||i==="warm"){e.fillStyle="#b96534",e.strokeStyle="#3f2616",e.lineWidth=3.2,e.beginPath(),e.roundRect(44,56,40,22,7),e.fill(),e.stroke(),e.beginPath(),e.moveTo(41,56),e.lineTo(87,56),e.stroke(),e.strokeStyle="#8b6d52",e.lineWidth=3;for(const r of[54,64,74])e.beginPath(),e.moveTo(r,49),e.quadraticCurveTo(r-4,42,r+2,35),e.stroke()}else if(i==="tools")e.strokeStyle="#5a3a22",e.lineWidth=5,e.beginPath(),e.moveTo(47,74),e.lineTo(75,46),e.stroke(),e.fillStyle="#6b6762",e.strokeStyle="#3b2818",e.lineWidth=3,e.save(),e.translate(73,48),e.rotate(Math.PI/4),e.beginPath(),e.roundRect(-13,-7,26,13,3),e.fill(),e.stroke(),e.restore(),e.strokeStyle="#c28d4b",e.lineWidth=3,e.beginPath(),e.arc(54,46,7,.3,Math.PI*1.6),e.stroke();else if(i==="radio"){e.fillStyle="#c97b2c",e.beginPath(),e.arc(64,66,6,0,Math.PI*2),e.fill(),e.strokeStyle="#8c521c",e.lineWidth=3.4;for(const r of[14,23,31])e.beginPath(),e.arc(64,66,r,-Math.PI*.78,-Math.PI*.22),e.stroke()}else i==="water"?(e.fillStyle="#5b96b8",e.strokeStyle="#2d4b5e",e.lineWidth=3.2,e.beginPath(),e.moveTo(64,34),e.bezierCurveTo(80,54,82,74,64,77),e.bezierCurveTo(46,74,48,54,64,34),e.fill(),e.stroke(),e.fillStyle="rgba(255,255,255,0.65)",e.beginPath(),e.ellipse(58,58,3.5,6,-.3,0,Math.PI*2),e.fill()):i==="rest"&&(e.fillStyle="#73829e",e.strokeStyle="#364154",e.lineWidth=3,e.beginPath(),e.arc(60,58,17,.4,Math.PI*1.75),e.quadraticCurveTo(54,58,66,44),e.fill(),e.stroke(),e.fillStyle="#524030",e.font="bold 20px Georgia, serif",e.fillText("z",72,54));const s=new ir(t);return s.colorSpace=We,s.needsUpdate=!0,s}class d1{constructor(){de(this,"fxGroup",new oe);de(this,"anchors",new Map);de(this,"iconSprites",new Map);de(this,"iconTextures",new Map);de(this,"particles",[]);de(this,"radioRings",[]);de(this,"sawdustGeo",new Cs(.055,.025,.035));de(this,"dropletGeo",new en(.042,6,5));de(this,"ringGeo",new oo(.1,.145,22));de(this,"fxTimers",{counter:0,workbench:0,radio:0,well:0});de(this,"craftCategory","wood")}setCraftCategory(t){this.craftCategory=t}register(t){this.anchors.set(t.id,t);let e=this.iconTextures.get(t.icon);e||(e=u1(t.icon),this.iconTextures.set(t.icon,e));const n=new Gc({map:e,transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),s=new Vc(n);s.position.set(t.iconPos.x,t.iconPos.y,t.iconPos.z),s.scale.set(.68,.68,1),s.renderOrder=10,this.fxGroup.add(s),this.iconSprites.set(t.id,s)}get(t){return this.anchors.get(t)}all(){return[...this.anchors.values()]}isUnlocked(t,e){const n=this.anchors.get(t);return n?e[n.zone]>=n.minTier:!1}reserve(t,e){const n=this.anchors.get(t);return!n||n.occupantId&&n.occupantId!==e?!1:(this.releaseByOccupant(e),n.occupantId=e,!0)}releaseByOccupant(t){for(const e of this.anchors.values())e.occupantId===t&&(e.occupantId=null)}getAnchorOf(t){for(const e of this.anchors.values())if(e.occupantId===t)return e;return null}getActiveStationIds(){const t=new Set;for(const e of this.anchors.values())e.occupantId&&t.add(e.id);return t}pickNpcAnchor(t,e,n){const s=[];for(const r of n){const o=this.anchors.get(r);o&&(e[o.zone]<o.minTier||o.occupantId&&o.occupantId!==t||s.push(o))}return s.length===0?null:s[Math.floor(Math.random()*s.length)]}update(t,e,n){for(const l of this.anchors.values()){const c=this.iconSprites.get(l.id);if(!c)continue;const u=l.occupantId!==null&&n[l.zone]>=l.minTier,h=c.material,f=u?.94:0;h.opacity+=(f-h.opacity)*Math.min(1,t*7),c.visible=h.opacity>.02,c.visible&&(c.position.y=l.iconPos.y+Math.sin(e*3.1+l.iconPos.x)*.09)}const s=this.anchors.get("counter");if(s&&s.occupantId&&n[s.zone]>=s.minTier&&(this.fxTimers.counter+=t,this.fxTimers.counter>=.22)){this.fxTimers.counter=0;const l=[14709803,6066498,15913364];for(let c=0;c<2;c++){const u=new Ne({color:l[Math.floor(Math.random()*l.length)],transparent:!0,opacity:.94}),h=new Ut(this.sawdustGeo,u);h.position.set(s.faceTarget.x-.05+(Math.random()-.5)*.24,1.23,s.faceTarget.z+.06+(Math.random()-.5)*.16),this.fxGroup.add(h),this.particles.push({mesh:h,vel:new I((Math.random()-.5)*.9,.85+Math.random()*.55,(Math.random()-.5)*.6),age:0,maxAge:.55+Math.random()*.2,kind:"sawdust"})}}const r=this.anchors.get("workbench");if(r&&r.occupantId&&n[r.zone]>=r.minTier&&(this.fxTimers.workbench+=t,this.fxTimers.workbench>=.24)){this.fxTimers.workbench=0;for(let l=0;l<2;l++){const c=r.occupantId==="erik"?"wood":this.craftCategory,u={wood:[15056514,13211220],electronics:[16757575,16769162],textile:[14272419,11030591],items:[14212578,11569738]},h=new Ne({color:u[c][l%2],transparent:!0,opacity:.92}),f=new Ut(c==="electronics"?this.dropletGeo:this.sawdustGeo,h);c==="electronics"&&f.scale.setScalar(.55+Math.random()*.35),f.position.set(r.faceTarget.x+(Math.random()-.5)*.7,1.15,r.faceTarget.z+(Math.random()-.5)*.4),f.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),this.fxGroup.add(f),this.particles.push({mesh:f,vel:c==="electronics"?new I((Math.random()-.5)*1.4,1.3+Math.random()*.8,(Math.random()-.5)*1):new I((Math.random()-.5)*1.1,.9+Math.random()*.65,(Math.random()-.5)*.8),age:0,maxAge:c==="electronics"?.4+Math.random()*.2:.65+Math.random()*.25,kind:"sawdust"})}}const o=this.anchors.get("radio");if(o&&o.occupantId&&n[o.zone]>=o.minTier&&(this.fxTimers.radio+=t,this.fxTimers.radio>=.45)){this.fxTimers.radio=0;const l=new Ne({color:16766586,transparent:!0,opacity:.85,side:Rn,depthWrite:!1}),c=new Ut(this.ringGeo,l);c.position.set(o.faceTarget.x,1.55,o.faceTarget.z+.08),c.rotation.x=-.35,this.fxGroup.add(c),this.particles.push({mesh:c,vel:new I(0,.32,.05),age:0,maxAge:1.05,kind:"ring"})}const a=this.anchors.get("well");if(a&&a.occupantId&&n[a.zone]>=a.minTier&&(this.fxTimers.well+=t,this.fxTimers.well>=.28)){this.fxTimers.well=0;for(let l=0;l<2;l++){const c=new Ne({color:10147051,transparent:!0,opacity:.88}),u=new Ut(this.dropletGeo,c);u.position.set(a.faceTarget.x+(Math.random()-.5)*.45,1.15,a.faceTarget.z+(Math.random()-.5)*.45),this.fxGroup.add(u),this.particles.push({mesh:u,vel:new I((Math.random()-.5)*.8,1.15+Math.random()*.55,(Math.random()-.5)*.8),age:0,maxAge:.65,kind:"droplet"})}}for(let l=this.particles.length-1;l>=0;l--){const c=this.particles[l];if(c.age+=t,c.age>=c.maxAge){this.fxGroup.remove(c.mesh),c.mesh.material.dispose(),this.particles.splice(l,1);continue}const u=c.age/c.maxAge;c.mesh.position.addScaledVector(c.vel,t),c.kind==="sawdust"||c.kind==="droplet"||c.kind==="chop"?c.vel.y-=3.6*t:c.kind==="ring"&&c.mesh.scale.setScalar(1+u*2.8),c.mesh.material.opacity=Math.max(0,(1-u)*.9)}}}const f1={kitchen:{minX:-5.55,maxX:-1.15,minZ:-3.05,maxZ:1.42},bedroom:{minX:.25,maxX:5.45,minZ:-3.05,maxZ:-1.28},workshop:{minX:.25,maxX:5.35,minZ:.92,maxZ:1.48}},nr={minX:-.55,maxX:1.68,minZ:-.75,maxZ:.88},tf=[{name:"workshop-north-wall-east",rect:{minX:3.05,maxX:6.65,minZ:-.95,maxZ:.78}},{name:"workshop-north-wall-west",rect:{minX:-.65,maxX:1.75,minZ:-.95,maxZ:.78}},{name:"kitchen-divider-south",rect:{minX:-1.02,maxX:.08,minZ:-.92,maxZ:2.35}},{name:"kitchen-divider-north",rect:{minX:-1.02,maxX:.08,minZ:-4.35,maxZ:-2.28}},{name:"ext-north-wall",rect:{minX:-6.65,maxX:6.65,minZ:-4.55,maxZ:-3.22}},{name:"ext-east-wall",rect:{minX:5.65,maxX:6.85,minZ:-4.35,maxZ:2.35}},{name:"ext-south-wall-west",rect:{minX:-6.95,maxX:2.25,minZ:1.65,maxZ:3.78}},{name:"ext-south-wall-east",rect:{minX:3.55,maxX:6.95,minZ:1.65,maxZ:3.78}}],Kn={minX:-6.95,maxX:6.95,minZ:-4.65,maxZ:3.85},p1={minX:-12,maxX:11.8,minZ:-7.5,maxZ:9},m1=[{id:"kitchen-bedroom",a:"kitchen",b:"bedroom",pointA:{x:-1.25,z:-1.65},mid:{x:-.5,z:-1.65},pointB:{x:.32,z:-1.65}},{id:"bedroom-workshop",a:"bedroom",b:"workshop",pointA:{x:2.4,z:-1.32},mid:{x:2.4,z:-.6},pointB:{x:2.4,z:.96}},{id:"kitchen-yard",a:"kitchen",b:"yard",pointA:{x:-5.55,z:-.8},mid:{x:-6.5,z:-.8},pointB:{x:-7.5,z:-.8}},{id:"workshop-yard",a:"workshop",b:"yard",pointA:{x:2.9,z:1.45},mid:{x:2.9,z:2.2},pointB:{x:2.9,z:3.92}}];function ga(i,t){return i.x>=t.minX&&i.x<=t.maxX&&i.z>=t.minZ&&i.z<=t.maxZ}function Xu(i,t){return{x:Math.max(t.minX,Math.min(t.maxX,i.x)),z:Math.max(t.minZ,Math.min(t.maxZ,i.z))}}function Ac(i,t,e){for(let n=1;n<16;n++){const s=n/16;if(ga({x:i.x+(t.x-i.x)*s,z:i.z+(t.z-i.z)*s},e))return!0}return!1}function Ea(i){return i.x>=-6.5&&i.x<=-.5&&i.z>=-4.2&&i.z<=2.2?"kitchen":i.x>-.5&&i.x<=6.5&&i.z>=-4.2&&i.z<=-.6?"bedroom":i.x>-.5&&i.x<=6.5&&i.z>-.6&&i.z<=2.2?"workshop":"yard"}function Yu(i){for(const t of tf)if(ga(i,t.rect))return t.name;return null}function _a(i){let t=i.x,e=i.z;for(const n of tf){const s=n.rect;if(t>=s.minX&&t<=s.maxX&&e>=s.minZ&&e<=s.maxZ){const r=Math.abs(t-s.minX),o=Math.abs(s.maxX-t),a=Math.abs(e-s.minZ),l=Math.abs(s.maxZ-e),c=Math.min(r,o,a,l);c===l?e=s.maxZ+.04:c===a?e=s.minZ-.04:c===r?t=s.minX-.04:t=s.maxX+.04}}return{x:t,z:e}}function qu(i){const t=Ea(i);if(t!=="yard"){let n=Xu(i,f1[t]);if(t==="workshop"&&ga(n,nr)){const s=Math.abs(nr.maxX-n.x);Math.abs(nr.maxZ-n.z)<=s?n.z=nr.maxZ+.06:n.x=nr.maxX+.06}return n=_a(n),{point:n,region:t}}const e=Xu(i,p1);if(ga(e,Kn)){const n=Math.abs(e.x-Kn.minX),s=Math.abs(Kn.maxX-e.x),r=Math.abs(e.z-Kn.minZ),o=Math.abs(Kn.maxZ-e.z),a=Math.min(n,s,r,o);a===n?e.x=Kn.minX-.1:a===s?e.x=Kn.maxX+.1:a===r?e.z=Kn.minZ-.1:e.z=Kn.maxZ+.1}return{point:e,region:"yard"}}function g1(i,t){if(!Ac(i,t,Kn))return[t];const n=[i,...[{x:-7.5,z:-5.2},{x:7.5,z:-5.2},{x:-7.5,z:4.05},{x:7.5,z:4.05}],t],s=n.length,r=new Array(s).fill(1/0),o=new Array(s).fill(-1),a=new Array(s).fill(!1);r[0]=0;for(let u=0;u<s;u++){let h=-1;for(let f=0;f<s;f++)!a[f]&&(h===-1||r[f]<r[h])&&(h=f);if(h===-1||r[h]===1/0)break;a[h]=!0;for(let f=0;f<s;f++){if(a[f]||h===f||Ac(n[h],n[f],Kn))continue;const m=Math.hypot(n[h].x-n[f].x,n[h].z-n[f].z);r[h]+m<r[f]&&(r[f]=r[h]+m,o[f]=h)}}if(o[s-1]===-1)return[t];const l=[];let c=s-1;for(;c!==0&&c!==-1;)l.push(n[c]),c=o[c];return l.reverse()}function xl(i,t,e,n){if(n==="yard"){i.push(...g1(t,e));return}n==="workshop"&&Ac(t,e,nr)&&i.push({x:1.95,z:1.15}),i.push(e)}function qi(i,t){const e=qu(i),n=qu(t),s=e.point,r=n.point;if(e.region===n.region){const f=[];return xl(f,s,r,e.region),f}const o=[{region:e.region,portals:[]}],a=new Set([e.region]);let l=null;for(;o.length>0;){const f=o.shift();for(const m of m1){let v=null,x=!0;if(m.a===f.region?(v=m.b,x=!0):m.b===f.region&&(v=m.a,x=!1),!v||a.has(v))continue;const g=[...f.portals,{portal:m,forward:x}];if(v===n.region){l=g;break}a.add(v),o.push({region:v,portals:g})}if(l)break}if(!l)return[r];const c=[];let u=s,h=e.region;for(const f of l){const m=f.forward?f.portal.pointA:f.portal.pointB,v=f.forward?f.portal.pointB:f.portal.pointA;xl(c,u,m,h),c.push(f.portal.mid),c.push(v),u=v,h=f.forward?f.portal.b:f.portal.a}return xl(c,u,r,h),c}const va={kitchen:{1:{virke:4,ved:3},2:{virke:8,ved:6}},workshop:{1:{virke:5,ved:2},2:{virke:10,ved:4}},bedroom:{1:{virke:4,ved:3},2:{virke:8,ved:5}},yard:{1:{virke:5,ved:2,vatten:2},2:{virke:10,ved:5,vatten:4}}},Zu="solstorm_hd2d_state_v2";function dn(i){return Math.max(0,Math.min(100,Math.round(i)))}function Jo(){return{day:1,freeUpgrades:!0,tableMealServed:!1,mealsCookedTotal:0,resources:{ved:10,ravaror:6,vatten:8,virke:6,maltider:2,radioSignal:0},zoneTiers:{kitchen:0,workshop:0,bedroom:0,yard:0},characters:{player:{id:"player",name:"Spelaren",role:"Överlevare · Bas 1",portraitUrl:"../assets/animations/life/player-idle-strip.webp",needs:{hunger:76,energi:84,varme:74,humor:78},skills:{matlagning:{level:1,xp:15,xpToNext:100},snickeri:{level:1,xp:10,xpToNext:100},overlevnad:{level:1,xp:20,xpToNext:100}},equipment:[{id:"knife",name:"Skärkniv",slot:"Verktyg",bonus:"+15% matlagning",icon:"🔪"},{id:"sweater",name:"Ylletröja",slot:"Kläder",bonus:"+12 värme",icon:"🧶"},{id:"pack",name:"Fältryggsäck",slot:"Bärsäck",bonus:"+4 bärkapacitet",icon:"🎒"}]},erik:{id:"erik",name:"Erik",role:"Gårdshjälp · Snickare",portraitUrl:"../assets/animations/life/erik-idle-strip.webp",needs:{hunger:56,energi:76,varme:70,humor:72},skills:{matlagning:{level:1,xp:5,xpToNext:100},snickeri:{level:2,xp:35,xpToNext:140},overlevnad:{level:1,xp:40,xpToNext:100}},equipment:[{id:"belt",name:"Snickarbälte",slot:"Verktyg",bonus:"+15% snickeri",icon:"🔨"},{id:"boots",name:"Gummistövlar",slot:"Skor",bonus:"Tålig på gården",icon:"🥾"}]}}}}class _1{constructor(){de(this,"state");de(this,"listeners",new Set);this.state=this.load()}load(){var t,e;try{const n=window.localStorage.getItem(Zu);if(!n)return Jo();const s=JSON.parse(n),r=Jo();return{day:typeof s.day=="number"?s.day:r.day,freeUpgrades:typeof s.freeUpgrades=="boolean"?s.freeUpgrades:!0,tableMealServed:typeof s.tableMealServed=="boolean"?s.tableMealServed:!1,mealsCookedTotal:typeof s.mealsCookedTotal=="number"?s.mealsCookedTotal:0,resources:{...r.resources,...s.resources||{}},zoneTiers:{...r.zoneTiers,...s.zoneTiers||{}},characters:{player:(t=s.characters)!=null&&t.player?{...r.characters.player,...s.characters.player}:r.characters.player,erik:(e=s.characters)!=null&&e.erik?{...r.characters.erik,...s.characters.erik}:r.characters.erik}}}catch{return Jo()}}save(){try{window.localStorage.setItem(Zu,JSON.stringify(this.state))}catch{}for(const t of this.listeners)t()}subscribe(t){return this.listeners.add(t),()=>this.listeners.delete(t)}get(){return this.state}reset(){this.state=Jo(),this.save()}setFreeUpgrades(t){this.state.freeUpgrades=t,this.save()}setTableMealServed(t){this.state.tableMealServed=t,this.save()}setZoneTier(t,e){this.state.zoneTiers[t]=e,this.save()}canAffordUpgrade(t,e){if(this.state.freeUpgrades||e===0)return!0;const n=va[t][e],s=this.state.resources;return s.virke>=n.virke&&s.ved>=n.ved&&s.vatten>=(n.vatten??0)}payUpgradeIfEnabled(t,e){if(this.state.freeUpgrades||e===0)return!0;if(!this.canAffordUpgrade(t,e))return!1;const n=va[t][e];return this.state.resources.virke-=n.virke,this.state.resources.ved-=n.ved,n.vatten&&(this.state.resources.vatten-=n.vatten),this.save(),!0}addXp(t,e,n){const s=this.state.characters[t].skills[e];s.xp+=n;let r=!1;for(;s.xp>=s.xpToNext;)s.xp-=s.xpToNext,s.level+=1,s.xpToNext=Math.round(s.xpToNext*1.38),r=!0;return r}completeMealCook(t){const e=this.state.resources;e.ravaror>0&&(e.ravaror-=1),e.vatten>0&&(e.vatten-=1),e.ved>0&&(e.ved-=1);const n=this.state.characters.player.skills.matlagning.level>=2?1:0,s=(t===0?1:t===1?2:3)+n;e.maltider+=s,this.state.mealsCookedTotal+=1,this.state.tableMealServed=!0;const r=this.state.characters.player.needs;r.varme=dn(r.varme+8),r.humor=dn(r.humor+6),r.energi=dn(r.energi-4);const o=this.addXp("player","matlagning",28);return this.save(),{yieldMeals:s,leveledUp:o}}eatTableMeal(t,e=!0){e&&this.state.resources.maltider>0&&(this.state.resources.maltider-=1),e&&(this.state.tableMealServed=!1);const n=this.state.characters[t].needs,s=n.hunger,r=n.humor;return n.hunger=dn(n.hunger+34),n.humor=dn(n.humor+18),n.energi=dn(n.energi+10),n.varme=dn(n.varme+8),this.save(),{hungerGain:n.hunger-s,humorGain:n.humor-r}}completeWellDraw(t,e){const n=e===2?4:e===1?3:2;this.state.resources.vatten+=n,this.state.characters[t].needs.energi=dn(this.state.characters[t].needs.energi-4);const s=this.addXp(t,"overlevnad",18);return this.save(),{waterGain:n,leveledUp:s}}completeWorkbenchCraft(t,e){const n=this.state.characters.player.equipment.some(l=>l.id==="toolbox"),s=(e===2?4:e===1?3:2)+(n?1:0);this.state.resources.virke+=s,this.state.characters[t].needs.energi=dn(this.state.characters[t].needs.energi-5);const r=this.addXp(t,"snickeri",24);let o=null;const a=this.state.characters.player.equipment;return e>=1&&!n&&(a.push({id:"toolbox",name:"Verktygslåda",slot:"Verktyg",bonus:"+1 Virke vid snickeri",icon:"🧰"}),o="Verktygslåda"),this.save(),{virkeGain:s,leveledUp:r,unlockedGear:o}}completeRadioScan(t){this.state.resources.radioSignal+=1,this.state.characters[t].needs.humor=dn(this.state.characters[t].needs.humor+10);const e=this.addXp(t,"overlevnad",25);return this.save(),{signals:this.state.resources.radioSignal,leveledUp:e}}completeBedRest(t,e){const n=this.state.characters[t].needs;n.energi=dn(n.energi+(e===2?32:e===1?24:18)),n.varme=dn(n.varme+(e===2?14:8)),n.humor=dn(n.humor+8),this.save()}advanceDay(t){this.state.day+=1;const e=this.state.resources,n=this.state.zoneTiers,s=Math.max(1,3-n.kitchen+(t?1:0));e.ved=Math.max(0,e.ved-s),e.vatten=Math.max(0,e.vatten-2),e.maltider>0&&(e.maltider-=1);const r=n.yard===2?4:n.yard===1?2:0,o=n.yard===2?2:1;e.ravaror+=r,e.ved+=o;for(const l of["player","erik"]){const c=this.state.characters[l].needs;c.hunger=dn(c.hunger-14),c.energi=dn(c.energi+10);const u=(n.kitchen+n.bedroom)*3-(t?12:4);c.varme=dn(c.varme+u),c.humor=dn(c.humor+(n.kitchen>=2?4:0)-(c.hunger<30?8:0))}this.save();const a=r>0?" · +"+r+" Råvaror från gården":"";return{summary:"Dag "+this.state.day+" · -"+s+" Ved, -2 Vatten"+a}}getMilestones(){const t=this.state,e=t.zoneTiers,n=t.resources,s=["kitchen","workshop","bedroom","yard"].filter(a=>e[a]===2).length,r=[{id:"m1",title:"Laga första måltiden i köket",done:t.mealsCookedTotal>=1,progressText:Math.min(1,t.mealsCookedTotal)+"/1"},{id:"m2",title:"Uppgradera Köket till T1",done:e.kitchen>=1,progressText:e.kitchen>=1?"Klar":"Bas"},{id:"m3",title:"Samla förråd (10 Vatten & 8 Virke)",done:n.vatten>=10&&n.virke>=8,progressText:n.vatten+"/10 V · "+n.virke+"/8 Vi"},{id:"m4",title:"Lyssna på radion (1 signal)",done:n.radioSignal>=1,progressText:Math.min(1,n.radioSignal)+"/1"},{id:"m5",title:"Bygg ut hela Bondgården (alla 4 rum T2)",done:s===4,progressText:s+"/4 T2"}],o=r.filter(a=>a.done).length;return{milestones:r,readinessPct:Math.round(o/r.length*100)}}}const v1={matlagning:{name:"Matlagning",ico:"🍲"},snickeri:{name:"Snickeri",ico:"🪚"},overlevnad:{name:"Överlevnad",ico:"🧭"}},x1={kitchen:"Köket",workshop:"Verkstaden",bedroom:"Sovrum & Radio",yard:"Gården"};function jo(i,t,e,n){return'<div class="need-row'+(e<35?" need-low":"")+'"><div class="need-head"><span>'+t+" "+i+"</span><strong>"+e+'%</strong></div><div class="bar-track"><div class="bar-fill '+n+'" style="width:'+e+'%"></div></div></div>'}function M1(i){const t=["matlagning","snickeri","overlevnad"].map(n=>{const s=i.skills[n],r=Math.min(100,Math.round(s.xp/Math.max(1,s.xpToNext)*100)),o=v1[n];return'<div class="skill-row"><div class="skill-head"><span>'+o.ico+" "+o.name+'</span><span class="lv-pill">Nivå '+s.level+" · "+s.xp+"/"+s.xpToNext+' XP</span></div><div class="bar-track xp-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></div>'}).join(""),e=i.equipment.map(n=>'<div class="gear-card"><span class="gear-ico">'+n.icon+'</span><div class="gear-meta"><strong>'+n.name+"</strong><span>"+n.slot+" · "+n.bonus+"</span></div></div>").join("");return'<div class="char-hero"><div class="char-portrait" style="background-image:url('+i.portraitUrl+')"></div><div class="char-intro"><h3>'+i.name+"</h3><p>"+i.role+'</p></div></div><section class="sheet-sec"><h4>Behov</h4><div class="needs-grid">'+jo("Hunger","🍲",i.needs.hunger,"fill-hunger")+jo("Energi","⚡",i.needs.energi,"fill-energy")+jo("Värme","🔥",i.needs.varme,"fill-warmth")+jo("Humör","☀",i.needs.humor,"fill-morale")+'</div></section><section class="sheet-sec"><h4>Färdigheter</h4>'+t+'</section><section class="sheet-sec"><h4>Utrustning</h4><div class="gear-grid">'+e+"</div></section>"}class y1{constructor(t,e){de(this,"activeTab","player");de(this,"isOpen",!1);de(this,"resBarEl");de(this,"dayBadgeEl");de(this,"modalEl");de(this,"bodyEl");de(this,"tabBtns");var n,s;this.store=t,this.cb=e,this.resBarEl=document.getElementById("res-bar"),this.dayBadgeEl=document.getElementById("day-badge"),this.modalEl=document.getElementById("sheet-modal"),this.bodyEl=document.getElementById("sheet-body"),this.tabBtns=document.querySelectorAll(".sheet-tab"),(n=document.getElementById("btn-sheet"))==null||n.addEventListener("click",()=>this.open("player")),(s=document.getElementById("sheet-close"))==null||s.addEventListener("click",()=>this.close()),this.modalEl.addEventListener("click",r=>{r.target===this.modalEl&&this.close()}),this.tabBtns.forEach(r=>{r.addEventListener("click",()=>{const o=r.dataset.tab;o&&this.setTab(o)})}),this.store.subscribe(()=>this.render()),this.render()}open(t="player"){this.isOpen=!0,this.activeTab=t,this.modalEl.classList.remove("hidden"),this.render()}close(){this.isOpen=!1,this.modalEl.classList.add("hidden")}setTab(t){this.activeTab=t,this.render()}isDrawerOpen(){return this.isOpen}render(){var l,c,u;const t=this.store.get(),e=t.resources;this.dayBadgeEl.textContent="Dag "+t.day;const n=t.tableMealServed?'<span class="res-chip res-waiting" title="Mat står på bordet">🍽 På bordet</span>':"";if(this.resBarEl.innerHTML='<span class="res-chip" title="Ved">🪵 <b>'+e.ved+'</b><small>Ved</small></span><span class="res-chip" title="Råvaror">🥕 <b>'+e.ravaror+'</b><small>Råv</small></span><span class="res-chip" title="Vatten">💧 <b>'+e.vatten+'</b><small>Vat</small></span><span class="res-chip" title="Virke">🪚 <b>'+e.virke+'</b><small>Virke</small></span><span class="res-chip" title="Måltider">🍲 <b>'+e.maltider+"</b><small>Mat</small></span>"+n+'<button id="btn-next-day" class="next-day-btn" type="button">+1 Dag</button>',(l=document.getElementById("btn-next-day"))==null||l.addEventListener("click",()=>this.cb.onAdvanceDay()),!this.isOpen)return;if(this.tabBtns.forEach(h=>h.classList.toggle("active",h.dataset.tab===this.activeTab)),this.activeTab==="player"||this.activeTab==="erik"){this.bodyEl.innerHTML=M1(t.characters[this.activeTab]);return}const{milestones:s,readinessPct:r}=this.store.getMilestones(),o=s.map(h=>'<div class="ms-row'+(h.done?" ms-done":"")+'"><span class="ms-check">'+(h.done?"✓":"○")+'</span><span class="ms-title">'+h.title+'</span><span class="ms-prog">'+h.progressText+"</span></div>").join(""),a=["kitchen","workshop","bedroom","yard"].map(h=>{const f=t.zoneTiers[h],m=f===0?"Bas":"T"+f,v=va[h][1],x=va[h][2],g=f===2?"Fullt utbyggd (T2)":(()=>{const p=f===0?v:x,A=p.vatten?", "+p.vatten+" Vatten":"";return"Nästa (T"+(f+1)+"): "+p.virke+" Virke, "+p.ved+" Ved"+A})();return'<div class="cost-row"><div><strong>'+x1[h]+'</strong> <span class="tier-tag">'+m+'</span><div class="cost-sub">'+g+'</div></div><span class="free-badge">'+(t.freeUpgrades?"Gratis i testläge":"Kostnad aktiv")+"</span></div>"}).join("");this.bodyEl.innerHTML='<div class="base-banner"><div><strong>Bas 1: Bondgården</strong><span>1 / 9 baser · Radiosignaler: '+e.radioSignal+'</span></div><span class="free-badge big">'+(t.freeUpgrades?"Gratis i testläge":"Betalningsläge")+'</span></div><section class="sheet-sec"><div class="need-head"><span>Bas-beredskap</span><strong>'+r+'%</strong></div><div class="bar-track"><div class="bar-fill fill-xp" style="width:'+r+'%"></div></div></section><section class="sheet-sec"><h4>Milstolpar</h4>'+o+'</section><section class="sheet-sec"><h4>Planerade uppgraderingskostnader</h4>'+a+'</section><div class="sheet-footer"><label class="free-toggle"><input id="chk-free-upg" type="checkbox" '+(t.freeUpgrades?"checked":"")+' /> Gratis uppgraderingar (testläge)</label><button id="btn-reset-save" class="reset-btn" type="button">Nollställ</button></div>',(c=document.getElementById("chk-free-upg"))==null||c.addEventListener("change",h=>{this.store.setFreeUpgrades(h.target.checked)}),(u=document.getElementById("btn-reset-save"))==null||u.addEventListener("click",()=>this.cb.onResetState())}}class S1{constructor(t){de(this,"root");de(this,"selected","wood");de(this,"visible",!1);const e=document.createElement("div");e.id="craft-picker",e.className="craft-picker hidden",e.setAttribute("role","toolbar"),e.setAttribute("aria-label","Välj vad du vill tillverka");const n=document.createElement("span");n.className="craft-picker-title",n.textContent="Tillverka",e.appendChild(n);for(const s of h1){const r=rr[s],o=document.createElement("button");o.type="button",o.className="craft-cat-btn"+(s===this.selected?" active":""),o.dataset.craft=s,o.title=r.label+" · "+r.benchPropHint,o.setAttribute("aria-label",r.label),o.innerHTML='<span class="craft-cat-ico">'+r.icon+'</span><span class="craft-cat-lbl">'+r.shortLabel+"</span>",o.addEventListener("click",a=>{a.stopPropagation(),t(s)}),e.appendChild(o)}for(const s of["pointerdown","pointerup","click"])e.addEventListener(s,r=>r.stopPropagation());document.getElementById("app").appendChild(e),this.root=e}setSelected(t){this.selected=t,this.root.querySelectorAll(".craft-cat-btn").forEach(e=>{const n=e.dataset.craft===t;e.classList.toggle("active",n),e.setAttribute("aria-pressed",n?"true":"false")})}getSelected(){return this.selected}setVisible(t){t!==this.visible&&(this.visible=t,this.root.classList.toggle("hidden",!t))}isVisible(){return this.visible}}const Mr="../assets/animations/",Di=document.getElementById("scene"),Ii=new i1({canvas:Di,antialias:!0,powerPreference:"high-performance"});Ii.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Ii.setSize(window.innerWidth,window.innerHeight);Ii.outputColorSpace=We;Ii.toneMapping=rd;Ii.toneMappingExposure=1.06;Ii.shadowMap.enabled=!0;Ii.shadowMap.type=id;const bn=new E0,ef=new Yt("#d8cdb8"),b1=new Yt("#cfdbe3"),E1=new Yt("#121b2a");bn.background=ef.clone();bn.fog=new Hc("#d8cdb8",.014);const Yn=new Bn(34,window.innerWidth/window.innerHeight,.5,95),nf=new pm(16774366,7037e3,.92);bn.add(nf);const Hn=new vm(16770749,1.55);Hn.position.set(14,21,12);Hn.castShadow=!0;Hn.shadow.mapSize.set(1024,1024);Hn.shadow.camera.left=-18;Hn.shadow.camera.right=18;Hn.shadow.camera.top=16;Hn.shadow.camera.bottom=-16;Hn.shadow.camera.near=2;Hn.shadow.camera.far=52;Hn.shadow.bias=-8e-4;bn.add(Hn);const wa=new fm,Ta=s1(),Ie=c1(Ta,wa);bn.add(Ie.root);const Le=new d1;for(const i of Ie.anchors)Le.register(i);bn.add(Le.fxGroup);const $u=new Set(["idle","walk","chop","cook","carry","carry_slow","carry_box","place_box","eat","craft","radio","craft_wood","craft_electronics","craft_textile","craft_items"]),Ku=new Set(["idle","walk","eat","craft"]),fe=new eo(wa,{idle:{url:Mr+"life/player-idle-strip.webp",frames:6,fps:4.5},walk:{url:Mr+"life/player-walk-strip.webp",frames:6,fps:8},chop:{url:"./sprites/player-chop-strip.webp",frames:4,fps:6.5},cook:{url:"./sprites/player-stove-strip.webp",frames:4,fps:4.8},carry:{url:"./sprites/player-carry-strip.webp",frames:4,fps:7.5},carry_slow:{url:"./sprites/player-carry-strip.webp",frames:4,fps:5.4},carry_box:{url:"./sprites/player-carry-box-strip.webp",frames:8,fps:6.5},place_box:{url:"./sprites/player-place-box-strip.webp",frames:6,fps:3.6,loop:!1},eat:{url:"./sprites/player-eat-strip.webp",frames:4,fps:3.6},craft:{url:"./sprites/player-workshop-strip.webp",frames:4,fps:5.5},...r1,radio:{url:"./sprites/player-radio-strip.webp",frames:4,fps:4.2}},"idle",1.88,Ta.contactShadow,.54);fe.group.position.set(-3.1,.28,-1.35);bn.add(fe.group);const _e=new eo(wa,{idle:{url:Mr+"life/erik-idle-strip.webp",frames:6,fps:4.5},walk:{url:Mr+"life/erik-walk-strip.webp",frames:6,fps:8},eat:{url:"./sprites/erik-eat-strip.webp",frames:4,fps:3.8},craft:{url:"./sprites/erik-workshop-strip.webp",frames:4,fps:5.5}},"idle",1.92,Ta.contactShadow,.54);_e.group.position.set(1.2,0,5.2);bn.add(_e.group);const Ei=new eo(wa,{idle:{url:Mr+"life/cat-tabby-idle-strip.webp",frames:6,fps:3.5},walk:{url:Mr+"life/cat-tabby-roam-strip.webp",frames:8,fps:8}},"idle",.86,Ta.contactShadow,.28);Ei.group.position.set(2.4,.28,-1.8);bn.add(Ei.group);const Pi=new Ut(new oo(.18,.34,24),new Ne({color:16770227,transparent:!0,opacity:0,side:Rn,depthWrite:!1}));Pi.rotation.x=-Math.PI/2;Pi.visible=!1;bn.add(Pi);let kr=99;function w1(i,t,e){Pi.position.set(i,t+.04,e),Pi.scale.setScalar(.5),Pi.visible=!0,kr=0}const oa=[],T1=new oi(.12,0);function A1(i){const t=[16768931,15906155,16774624,14187594];for(let e=0;e<16;e++){const n=new Ut(T1,new Ne({color:t[e%t.length],transparent:!0,opacity:.9})),s=e/16*Math.PI*2+Math.random()*.4,r=1.4+Math.random()*2.1;n.position.copy(i).add(new I((Math.random()-.5)*1.6,.2,(Math.random()-.5)*1.6)),bn.add(n),oa.push({mesh:n,vel:new I(Math.cos(s)*r,1.8+Math.random()*1.8,Math.sin(s)*r),life:0,maxLife:.65+Math.random()*.35})}}const Aa=260,aa=new Float32Array(Aa*3),sf=new Float32Array(Aa);for(let i=0;i<Aa;i++)aa[i*3]=(Math.random()-.5)*32,aa[i*3+1]=Math.random()*14,aa[i*3+2]=(Math.random()-.5)*28,sf[i]=1.1+Math.random()*1.3;const eh=new nn;eh.setAttribute("position",new In(aa,3));const nh=new yc(eh,new pa({color:16251903,size:.22,transparent:!0,opacity:.85,depthWrite:!1}));nh.visible=!1;bn.add(nh);let xs=!1,Xn=!1,Xi=!1,An=0,Ml=0;const $e=new _1,or=$e.get(),we={kitchen:or.zoneTiers.kitchen,workshop:or.zoneTiers.workshop,bedroom:or.zoneTiers.bedroom,yard:or.zoneTiers.yard},Rc=["Base","T1","T2"],R1={kitchen:"Kitchen",workshop:"Workshop",bedroom:"Bedroom & Radio",yard:"Yard"},yl=document.getElementById("toast"),rf=document.getElementById("hint"),Hr=document.getElementById("btn-action");let Ju=0;function Fe(i){yl.textContent=i,yl.classList.add("show"),rf.classList.add("faded"),window.clearTimeout(Ju),Ju=window.setTimeout(()=>yl.classList.remove("show"),2e3)}function of(){document.querySelectorAll(".upg-btn").forEach(i=>{const t=i.dataset.zone,e=we[t];Ie.setZoneTier(t,e),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=Rc[e])})}const Ra=new y1($e,{onAdvanceDay:()=>{const{summary:i}=$e.advanceDay(Xn);Fe(i)},onResetState:()=>{$e.reset();const i=$e.get();for(const t of["kitchen","workshop","bedroom","yard"])we[t]=i.zoneTiers[t];wi=!1,li=!1,Ie.setMealServed(!1),of(),Fe("Testdata nollställd (Dag 1)")}}),Cc=new S1(i=>{rh(i)});of();Ie.setMealServed(or.tableMealServed);document.querySelectorAll(".upg-btn").forEach(i=>{i.addEventListener("click",()=>{const t=i.dataset.zone,e=(we[t]+1)%3;if(!$e.payUpgradeIfEnabled(t,e)){Fe("För lite resurser (slå på Gratis i testläge i Bas-fliken)");return}we[t]=e,$e.setZoneTier(t,e),Ie.setZoneTier(t,e),Et&&Et.zone===t&&e<Et.minTier&&(Le.releaseByOccupant("player"),Et=null,fe.setAnim("idle")),Ge&&Ge.zone===t&&e<Ge.minTier&&(Ge=null),le&&le.zone===t&&e<le.minTier&&(Le.releaseByOccupant("erik"),le=null,_e.setAnim("idle")),Pe&&Pe.zone===t&&e<Pe.minTier&&(Pe=null),i.dataset.tier=String(e);const n=i.querySelector("[data-tier-label]");n&&(n.textContent=Rc[e]),A1(Ie.zoneCenters[t]),Fe(`${R1[t]} → ${Rc[e]}`)})});const Sl=document.getElementById("btn-night"),bl=document.getElementById("btn-snow"),El=document.getElementById("btn-cam");Sl.addEventListener("click",()=>{xs=!xs,Sl.setAttribute("aria-pressed",String(xs)),Sl.innerHTML=xs?'<span class="ico">☾</span><span class="lbl">Night</span>':'<span class="ico">☀</span><span class="lbl">Day</span>',Fe(xs?"Night · Warm lanterns lit":"Swedish afternoon sun")});bl.addEventListener("click",()=>{Xn=!Xn,bl.setAttribute("aria-pressed",String(Xn)),bl.innerHTML=Xn?'<span class="ico">❄</span><span class="lbl">Winter</span>':'<span class="ico">❄</span><span class="lbl">Summer</span>',Ie.setSnow(Xn),nh.visible=Xn,Fe(Xn?"Winter snow settled":"Summer meadow restored")});El.addEventListener("click",()=>{Xi=!Xi,El.setAttribute("aria-pressed",String(Xi)),El.innerHTML=Xi?'<span class="ico">◎</span><span class="lbl">Tactical</span>':'<span class="ico">⌂</span><span class="lbl">Base Cam</span>',Ie.tacticalGroup.visible=Xi,Fe(Xi?"Tactical Cam · Sight cone & cover":"Base Cam · 2.5D cutaway")});let Hi=[],Ge=null,Et=null;const ju=3.6;let fn="none",Ms=0,wi=or.tableMealServed,li=!1,Ss=0;const C1=2.8;let pn="none",ar=0,Jn="wood",wl="wood",Or=0;const xa=[{x:1.4,z:5.2},{x:-2.2,z:4.5},{x:6.2,z:4.6},{x:-4.2,z:4.2}],P1=["workbench","well","utekok"],L1=.72,D1=2.5;let Wn=[],Pe=null,le=null,Gi=1.6,ur=0;function ih(i){((le==null?void 0:le.id)===i||(Pe==null?void 0:Pe.id)===i)&&(Le.releaseByOccupant("erik"),le=null,Pe=null,ur=(ur+1)%xa.length,Wn=qi({x:_e.group.position.x,z:_e.group.position.z},xa[ur]),Gi=2.6)}function sh(i,t){let e=null,n=1/0;for(const s of jd){const r=Le.get(s);if(!r)continue;const o=t!=="player"&&((Et==null?void 0:Et.id)===s||(Ge==null?void 0:Ge.id)===s),a=t!=="erik"&&((le==null?void 0:le.id)===s||(Pe==null?void 0:Pe.id)===s);if(o||a)continue;const l=Math.hypot(i.x-r.standPos.x,i.z-r.standPos.z);l<n&&(n=l,e=r)}return e}function I1(){return zn(le==null?void 0:le.id)||zn(Pe==null?void 0:Pe.id)}function U1(){const i=sh({x:_e.group.position.x,z:_e.group.position.z},"erik");i&&(Le.releaseByOccupant("erik"),le=null,Pe=i,Wn=qi({x:_e.group.position.x,z:_e.group.position.z},i.standPos))}function af(){if($e.get().tableMealServed||wi)return Fe("Mat står redan på bordet — ät upp den först!"),!1;const i=Le.get("counter");return i?(fn="chop",Ms=0,si(i.standPos,i,!0),Fe("Går till bänken för att laga mat..."),!0):!1}function lf(i){Jn=i,Cc.setSelected(i)}function rh(i){i&&Qd(i)&&lf(i);const t=Le.get("workbench");return t?we[t.zone]<t.minTier?(si(t.standPos,null),Fe(t.coldMessage),!1):(pn="craft",ar=0,si(t.standPos,t,!1,!0),Fe(rr[Jn].startToast),!0):!1}function oh(){return wi||$e.get().tableMealServed}function N1(){if(!oh())return!1;if(li)return!0;let i=sh({x:fe.group.position.x,z:fe.group.position.z},"player");if(!i){if(i=Le.get("table_seat_left")??null,!i)return!1;ih(i.id)}return si(i.standPos,i),li=!0,Ss=0,Fe("Sätter sig och äter varm gryta"),!0}function F1(){if(li=!1,Ss=0,oh()){const i=I1();$e.eatTableMeal("player",!i),i||(wi=!1,Ie.setMealServed(!1)),Fe("Mätt & varm (+Hunger, +Energi)")}Le.releaseByOccupant("player"),Et=null,fe.setAnim("idle")}function si(i,t=null,e=!1,n=!1){li=!1,Ss=0,e||(fn="none",Ms=0),n||(pn="none",ar=0),Le.releaseByOccupant("player"),Et=null,Ge=t,t&&ih(t.id),Hi=qi({x:fe.group.position.x,z:fe.group.position.z},i);const s=Ea(i)==="yard"?0:.28;w1(i.x,s,i.z),rf.classList.add("faded")}function ah(i){if(i==="counter"||i==="stove")return af();if(i==="workbench")return rh();if((i==="table_serve"||zn(i))&&oh())return N1();const t=Le.get(i);return t?we[t.zone]<t.minTier?(si(t.standPos,null),Fe(t.coldMessage),!1):(si(t.standPos,t),Fe(`Walking to ${t.label}`),!0):!1}let jn=null;Hr.addEventListener("click",()=>{jn&&ah(jn.id)});const Qu=[{x:-3.2,z:-.7},{x:4.1,z:-1.7},{x:1.8,z:.8},{x:-1.4,z:3.9}];let Tl=[],Al=1.6,Rl=0;function Cl(i,t,e,n){if(t.length===0)return!1;const s=t[0],r=s.x-i.group.position.x,o=s.z-i.group.position.z,a=Math.hypot(r,o);Math.abs(r)>.04&&i.setFlipX(r<0),a<=e*n+.04?(i.group.position.x=s.x,i.group.position.z=s.z,t.shift()):(i.group.position.x+=r/a*e*n,i.group.position.z+=o/a*e*n);const l=_a({x:i.group.position.x,z:i.group.position.z});i.group.position.x=l.x,i.group.position.z=l.z;const c=Ea(l)==="yard"?0:.28;return i.group.position.y+=(c-i.group.position.y)*Math.min(1,n*12),t.length>0}const Ri=new I(0,.4,.3);let yr=window.innerWidth<520?1.38:.96;function Pc(){Ri.x=Math.max(-7.5,Math.min(7.5,Ri.x)),Ri.z=Math.max(-5,Math.min(6.5,Ri.z)),yr=Math.max(.68,Math.min(1.9,yr))}function cf(i){Ml+=((Xi?1:0)-Ml)*Math.min(1,i*5.5);const e=new I(0,14.5,16.5),n=new I(0,22,6.2),s=e.lerp(n,Ml).multiplyScalar(yr);Yn.position.copy(Ri).add(s),Yn.lookAt(Ri.x,.2,Ri.z)}const Pl=new Mm,Ll=new Bt,ni=new Map;let Es=null,bs=null,no=!1,dr=0;function O1(i,t){const e=Di.getBoundingClientRect();Ll.x=(i-e.left)/e.width*2-1,Ll.y=-((t-e.top)/e.height)*2+1,Pl.setFromCamera(Ll,Yn);const n=[];for(const o of Le.all())for(const a of o.hitMeshes){let l=!0,c=a;for(;c;){if(!c.visible){l=!1;break}c=c.parent}l&&n.push(a)}const s=Pl.intersectObjects(n,!1);if(s.length>0){const o=s[0].object.userData.station;if(Le.get(o)){ah(o);return}}const r=Pl.intersectObjects(Ie.walkableMeshes,!1);if(r.length>0){const o=r[0].point;si({x:o.x,z:o.z},null)}}Di.addEventListener("pointerdown",i=>{if(!Ra.isDrawerOpen()){if(Di.setPointerCapture(i.pointerId),ni.set(i.pointerId,{x:i.clientX,y:i.clientY}),ni.size===1)Es={x:i.clientX,y:i.clientY},bs={x:i.clientX,y:i.clientY},no=!1;else if(ni.size===2){const t=[...ni.values()];dr=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y),no=!0}}});Di.addEventListener("pointermove",i=>{if(ni.has(i.pointerId)){if(ni.set(i.pointerId,{x:i.clientX,y:i.clientY}),ni.size===2){const t=[...ni.values()],e=Math.hypot(t[0].x-t[1].x,t[0].y-t[1].y);dr>0&&(yr*=dr/Math.max(10,e),Pc()),dr=e;return}if(Es&&bs){if(Math.hypot(i.clientX-Es.x,i.clientY-Es.y)>9&&(no=!0),no){const e=i.clientX-bs.x,n=i.clientY-bs.y,s=.024*yr;Ri.x-=e*s,Ri.z-=n*s,Pc()}bs={x:i.clientX,y:i.clientY}}}});Di.addEventListener("pointerup",i=>{ni.delete(i.pointerId),ni.size===0&&(!no&&Es&&O1(i.clientX,i.clientY),Es=null,bs=null,dr=0)});Di.addEventListener("pointercancel",i=>{ni.delete(i.pointerId),Es=null,bs=null,dr=0});Di.addEventListener("wheel",i=>{i.preventDefault(),yr*=i.deltaY>0?1.07:.93,Pc()},{passive:!1});window.addEventListener("resize",()=>{Yn.aspect=window.innerWidth/window.innerHeight,Yn.updateProjectionMatrix(),Ii.setSize(window.innerWidth,window.innerHeight)});const z1={0:new Yt(11708828),1:new Yt(14143166),2:new Yt(15590095)},B1={0:new Yt(4871531),1:new Yt(6581373),2:new Yt(8156786)},k1=new Yt(16578282),H1=new Yt(14542576),G1=new Yt(6190745),V1=new Yt(16754773),W1=new Yt(16743994),Dl=new Yt,td=new Yt;function hf(i,t,e){const n=Ea({x:i,z:t});if(n==="yard")Dl.copy(Xn?H1:k1).lerp(G1,An);else{const o=we[n];Dl.copy(z1[o]).lerp(B1[o],An)}let s=0,r=!1;for(const o of Ie.warmLights){if(o.light.intensity<=.05||o.light.parent&&!o.light.parent.visible||o.zone==="yard"!==(n==="yard"))continue;const l=i-o.light.position.x,c=t-o.light.position.z,u=l*l+c*c,h=Math.max(3.2,o.light.distance*.85);if(u<h*h){const f=Math.sqrt(u),v=Math.pow(1-f/h,1.5)*Math.min(1,o.light.intensity/3);o.zone==="kitchen"&&we.kitchen===0&&v>s&&(r=!0),s=Math.min(.78,s+v*(.42+An*.36))}}if(e.copy(Dl),s>.01){const o=r?W1:V1;e.lerp(o,s*.55),e.r=Math.min(1.08,e.r+s*.22),e.g=Math.min(1.02,e.g+s*.13),e.b=Math.min(.96,e.b+s*.04)}return n==="yard"?Vi.lerp(.78,.42,An):Vi.lerp(.72,.48,An)}function X1(i,t){return hf(i.x,i.z,t)}function Il(i,t){const e=hf(i.group.position.x,i.group.position.z,td);i.setLighting(td,e,t)}let ed=performance.now(),fs=0;const Ul=new Yt;function uf(i){requestAnimationFrame(uf);const t=Math.min(.05,(i-ed)/1e3);ed=i,fs+=t,cf(t),An+=((xs?1:0)-An)*Math.min(1,t*3.8);const n=Xn?b1:ef;Ul.copy(n).lerp(E1,An),bn.background.copy(Ul),bn.fog.color.copy(Ul),Hn.intensity=Vi.lerp(Xn?1.45:1.55,.14,An),Hn.color.setRGB(Vi.lerp(1,.48,An),Vi.lerp(.9,.58,An),Vi.lerp(.75,.85,An)),nf.intensity=Vi.lerp(.92,.21,An),Ie.setNight(An);const s=Le.getActiveStationIds();Ie.setActiveStations(s);const r=s.has("stove"),o=s.has("workbench"),a=s.has("utekok");for(const _ of Ie.warmLights){const L=(!_.light.parent||_.light.parent.visible)&&we[_.zone]>=_.minTier,D=1+Math.sin(fs*7.5+_.light.position.x*2)*_.flicker*.25+Math.sin(fs*13.2)*_.flicker*.12,U=_.zone==="kitchen"?we.kitchen===0?.48:we.kitchen===1?.54:.6:_.zone==="workshop"&&o?.55:.18,w=Vi.lerp(U,1.35,An);let b=1;_.zone==="kitchen"&&r&&(b=we.kitchen===0?1.48:1.25),_.zone==="workshop"&&o&&(b=1.38),_.zone==="yard"&&a&&_.light.position.x<-5&&(b=1.32),_.light.intensity=L?_.baseIntensity*w*D*b:0}const l=pn==="carry_store";if(Cl(fe,Hi,l?ju*L1:ju,t))fe.setAnim(l?"carry_box":fn==="carry_serve"?"carry":"walk");else if(Ge)if(we[Ge.zone]>=Ge.minTier)if(ih(Ge.id),Le.reserve(Ge.id,"player"),Et=Ge,Ge=null,fe.setFlipX(Wu(Et)),fe.setAnim(Ko(Et.verb,$u,{tier:we[Et.zone],anchor:Et,craftCategory:Jn})),Fe(Et.id==="workbench"?rr[Jn].workToast:Et.activeToast(we[Et.zone])),fn==="chop"&&Et.id==="counter")Ms=3.4;else if(fn==="cook"&&Et.id==="stove")Ms=3.8;else if(li&&zn(Et.id))Ss=C1,fe.setAnim("eat");else if(fn==="carry_serve"&&Et.id==="table_serve"){const _=$e.completeMealCook(we.kitchen);wi=!0,Ie.setMealServed(!0);const C=_.leveledUp?" · Matlagning NIVA UPP!":"";Fe(`Mat serverad! +${_.yieldMeals} Måltid (+28 XP)${C}`),U1(),fn="served_pause",Ms=1.1}else if(pn==="craft"&&Et.id==="workbench")ar=3.6;else if(pn==="carry_store"&&Et.id==="hall_storage"){const _=$e.completeWorkbenchCraft("player",we.workshop);Ie.setCraftStored(!1),fe.setAnim("place_box");const C=_.unlockedGear?` · Ny: ${_.unlockedGear}!`:"";Fe(`${rr[Jn].doneToast} +${_.virkeGain} Virke (+${rr[Jn].xp} XP)${C}`),pn="stored_pause",ar=D1}else(Et.id==="well"||Et.id==="radio"||Et.id==="bed"||Et.id==="utekok")&&(Or=2.8);else Fe(Ge.coldMessage),Ge=null,Et=null,fn="none",fe.setAnim("idle");else if(Et)if(we[Et.zone]>=Et.minTier){if(pn==="stored_pause"&&Et.id==="hall_storage"?fe.setAnim("place_box"):fe.setAnim(li&&zn(Et.id)?"eat":Ko(Et.verb,$u,{tier:we[Et.zone],anchor:Et,craftCategory:Jn})),li&&zn(Et.id)&&(Ss-=t,Ss<=0&&F1()),Or>0&&(Or-=t,Or<=0&&Et)){const _=Et.id;if(_==="workbench"){const C=$e.completeWorkbenchCraft("player",we.workshop),L=C.unlockedGear?` · Ny: ${C.unlockedGear}!`:"";Fe(`+${C.virkeGain} Virke (+24 Snickeri XP)${L}`)}else if(_==="well"){const C=$e.completeWellDraw("player",we.yard);Fe(`+${C.waterGain} Vatten (+18 Överlevnad XP)`)}else if(_==="radio"){const C=$e.completeRadioScan("player");Fe(`Radiosignal #${C.signals} mottagen! (+25 Överlevnad XP)`)}else if(_==="bed")$e.completeBedRest("player",we.bedroom),Fe("Utvilad! +Energi & +Värme");else if(_==="utekok"){const C=$e.completeMealCook(we.yard);Fe(`Utekök klart! +${C.yieldMeals} Måltider (+28 XP)`)}Or=4.2}if(fn!=="none"&&(Ms-=t,Ms<=0))if(fn==="chop"){const _=Le.get("stove");_&&(fn="cook",si(_.standPos,_,!0))}else if(fn==="cook"){const _=Le.get("table_serve");_&&(fn="carry_serve",si(_.standPos,_,!0),Fe("Carrying hot stew to the kitchen table..."))}else fn==="served_pause"&&(Le.releaseByOccupant("player"),Et=null,fn="none",fe.setAnim("idle"));if(pn!=="none"&&(ar-=t,ar<=0))if(pn==="craft"){const _=Le.get("hall_storage");_&&(pn="carry_store",si(_.standPos,_,!1,!0),Fe(rr[Jn].carryToast))}else pn==="stored_pause"&&(Ie.setCraftStored(!0),Le.releaseByOccupant("player"),Et=null,pn="none",fe.setAnim("idle"))}else Le.releaseByOccupant("player"),Et=null,fn="none",fe.setAnim("idle");else fe.setAnim("idle");{const _=Le.get("workbench"),C=!!_&&we[_.zone]>=_.minTier,L=(Et==null?void 0:Et.id)==="workbench"||(Ge==null?void 0:Ge.id)==="workbench",D=(le==null?void 0:le.id)==="workbench",U=(jn==null?void 0:jn.id)==="workbench",w=C&&!Ra.isDrawerOpen()&&(U||L||pn==="craft");Cc.setVisible(w);const b=L||pn==="craft"?Jn:D?wl:Jn,F=(Et==null?void 0:Et.id)==="workbench"||(le==null?void 0:le.id)==="workbench";Ie.setCraftCategoryProps(b,C&&F),Ie.setWorkbenchCrafting(C&&F),Le.setCraftCategory(b)}let u=null,h=2.45;for(const _ of Le.all()){if(zn(_.id)||_.id==="table_serve"||we[_.zone]<_.minTier)continue;const C=Math.hypot(fe.group.position.x-_.standPos.x,fe.group.position.z-_.standPos.z);C<h&&(h=C,u=_)}if(jn=u,jn&&!Et?((jn.id==="counter"||jn.id==="stove")&&($e.get().tableMealServed||wi)?Hr.textContent="Mat står på bordet":Hr.textContent=jn.actionLabel(we[jn.zone]),Hr.classList.remove("hidden")):Hr.classList.add("hidden"),Wn.length>0){const _=zn(Pe==null?void 0:Pe.id)?2.85:1.85;Cl(_e,Wn,_,t),_e.setAnim("walk")}else if(Pe)if(zn(Pe.id)&&((Et==null?void 0:Et.id)===Pe.id||(Ge==null?void 0:Ge.id)===Pe.id)){const _=sh({x:_e.group.position.x,z:_e.group.position.z},"erik");_?(Pe=_,Wn=qi({x:_e.group.position.x,z:_e.group.position.z},_.standPos)):(Pe=null,Gi=1.5)}else we[Pe.zone]>=Pe.minTier&&Le.reserve(Pe.id,"erik")?(le=Pe,Pe=null,_e.setFlipX(Wu(le)),_e.setAnim(Ko(le.verb,Ku,{tier:we[le.zone],anchor:le,craftCategory:wl})),zn(le.id)?(Gi=9.5,Fe("Erik sat down to enjoy the warm stew!")):Gi=5.5+Math.random()*2.5):(Pe=null,Gi=1.2);else if(_e.setAnim(le?Ko(le.verb,Ku,{tier:we[le.zone],anchor:le,craftCategory:wl}):"idle"),Gi-=t,Gi<=0){if(le){if(zn(le.id)&&(wi||$e.get().tableMealServed)){const C=li||zn(Et==null?void 0:Et.id)||zn(Ge==null?void 0:Ge.id),L=$e.eatTableMeal("erik",!C);C||(wi=!1,Ie.setMealServed(!1)),Fe(`Erik åt upp grytan! +${L.hungerGain} Hunger, +${L.humorGain} Humör`)}else if(le.id==="workbench"){const C=$e.completeWorkbenchCraft("erik",we.workshop);Fe(`Erik snickrade: +${C.virkeGain} Virke`)}else if(le.id==="well"){const C=$e.completeWellDraw("erik",we.yard);Fe(`Erik hämtade vatten: +${C.waterGain} Vatten`)}Le.releaseByOccupant("erik"),le=null}const _=Math.random()<.72?Le.pickNpcAnchor("erik",we,P1):null;_?(Pe=_,Wn=qi({x:_e.group.position.x,z:_e.group.position.z},_.standPos)):(ur=(ur+1)%xa.length,Wn=qi({x:_e.group.position.x,z:_e.group.position.z},xa[ur]),Gi=3+Math.random()*2.2)}pn==="stored_pause"&&(Et==null?void 0:Et.id)==="hall_storage"?(fe.setAnim("place_box"),fe.setPlaybackRate(1),fe.getFrame()>=3&&Ie.setCraftStored(!0)):fe.setPlaybackRate(1),Ie.setStationOccupied("workbench",null);let f=!1,m=!1;for(const _ of jd){const C=(Et==null?void 0:Et.id)===_&&Hi.length===0?{occupant:"player",variant:"eat"}:(le==null?void 0:le.id)===_&&Wn.length===0?{occupant:"erik",variant:"eat"}:null;Ie.setStationOccupied(_,C),(C==null?void 0:C.occupant)==="player"&&(f=!0),(C==null?void 0:C.occupant)==="erik"&&(m=!0)}fe.group.visible=!f,_e.group.visible=!m;const v=Hi.length===0&&Et?Ie.getWorktopSurface(Et.id):null,x=Wn.length===0&&le?Ie.getWorktopSurface(le.id):null,g=(Et==null?void 0:Et.id)==="workbench"&&Hi.length===0,p=(le==null?void 0:le.id)==="workbench"&&Wn.length===0,A=pn==="stored_pause"&&(Et==null?void 0:Et.id)==="hall_storage"&&Hi.length===0,T=((Et==null?void 0:Et.id)==="counter"||(Et==null?void 0:Et.id)==="stove")&&Hi.length===0;Vu(fe,g||A||T),Vu(_e,p),v&&(g||A||(Et==null?void 0:Et.id)==="counter"||(Et==null?void 0:Et.id)==="stove")&&(fe.group.position.x=v.standPos.x,fe.group.position.z=v.standPos.z,fe.setFlipX(v.facingFlipX)),x&&p&&(_e.group.position.x=x.standPos.x,_e.group.position.z=x.standPos.z,_e.setFlipX(x.facingFlipX));{const _=fe.group.position,C=_e.group.position,L=C.x-_.x,D=C.z-_.z,U=Math.hypot(L,D);if(U>.001&&U<.72&&Hi.length===0&&Wn.length===0){const F=(.72-U)*.5,K=L/U,Z=D/U;le?Et||(_.x-=K*F,_.z-=Z*F):(C.x+=K*F,C.z+=Z*F)}const w=_a({x:_.x,z:_.z});_.x=w.x,_.z=w.z;const b=_a({x:C.x,z:C.z});C.x=b.x,C.z=b.z}if(Tl.length>0?(Cl(Ei,Tl,1.45,t),Ei.setAnim("walk")):(Ei.setAnim("idle"),Al-=t,Al<=0&&(Rl=(Rl+1)%Qu.length,Tl=qi({x:Ei.group.position.x,z:Ei.group.position.z},Qu[Rl]),Al=2.8+Math.random()*3)),Il(fe,t),Il(_e,t),Il(Ei,t),fe.update(t,Yn),_e.update(t,Yn),Ei.update(t,Yn),Ie.updateStationStates(t,Yn,X1),Ie.updateProps(fs,Yn),Le.update(t,fs,we),window.__hd2dState={playerAnim:fe.getAnim(),playerFrame:fe.getFrame(),playerPos:{x:+fe.group.position.x.toFixed(2),z:+fe.group.position.z.toFixed(2)},playerWallViolation:Yu({x:fe.group.position.x,z:fe.group.position.z}),erikPos:{x:+_e.group.position.x.toFixed(2),z:+_e.group.position.z.toFixed(2)},erikWallViolation:Yu({x:_e.group.position.x,z:_e.group.position.z}),zoneTiers:{...we},isNight:xs,workingStation:(Et==null?void 0:Et.id)??null,erikStation:(le==null?void 0:le.id)??null,erikAnim:_e.getAnim(),mealStep:fn,mealServed:wi,playerEatingMeal:li,playerEatTimer:+Ss.toFixed(2),workshopStep:pn,craftCategory:Jn,craftPickerVisible:Cc.isVisible(),activeStations:[...s],stationStates:Ie.getStationStates(),playerVisible:fe.group.visible,erikVisible:_e.group.visible,surfaces:Ie.getSurfacesSummary()},Xi&&(Ie.sightConePivot.rotation.y=Math.PI*.85+Math.sin(fs*.75)*.52),kr<.55){kr+=t;const _=kr/.55;Pi.scale.setScalar(.6+_*1.45),Pi.material.opacity=(1-_)*.85,kr>=.55&&(Pi.visible=!1)}for(let _=oa.length-1;_>=0;_--){const C=oa[_];if(C.life+=t,C.life>=C.maxLife){bn.remove(C.mesh),C.mesh.material.dispose(),oa.splice(_,1);continue}C.vel.y-=4.2*t,C.mesh.position.addScaledVector(C.vel,t);const L=C.life/C.maxLife;C.mesh.scale.setScalar(1-L*.7),C.mesh.material.opacity=(1-L)*.9}if(Xn){const _=eh.attributes.position;for(let C=0;C<Aa;C++){let L=_.getY(C)-sf[C]*t,D=_.getX(C)+Math.sin(fs*1.2+C)*.35*t;L<.1&&(L=13.5,D=(Math.random()-.5)*32),_.setXY(C,D,L)}_.needsUpdate=!0}Ii.render(bn,Yn)}window.__hd2dGoToStation=i=>ah(i);window.__hd2dStartMealFlow=()=>af();window.__hd2dProject=(i,t,e)=>{const n=new I(i,t,e).project(Yn),s=Di.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}};window.__hd2dStartWorkshopFlow=i=>rh(i);window.__hd2dSetCraftCategory=i=>Qd(i)?(lf(i),!0):!1;window.__hd2dWalkPlayerTo=(i,t)=>si({x:i,z:t},null);window.__hd2dGameState=()=>$e.get();window.__hd2dOpenSheet=i=>Ra.open(i);window.__hd2dCloseSheet=()=>Ra.close();window.__hd2dAssignErik=i=>{const t=Le.get(i);return!t||we[t.zone]<t.minTier?!1:(Le.releaseByOccupant("erik"),le=null,Pe=t,Wn=qi({x:_e.group.position.x,z:_e.group.position.z},t.standPos),!0)};cf(1);requestAnimationFrame(uf);
